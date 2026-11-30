export const id = 181;
export const ids = [181];
export const modules = {
  43333: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Bs,
      e: () => vs,
      f: () => Hs,
      g: () => Us,
      k: () => as
    });
    var Ts = fs(1303),
      ws = fs(3174),
      Ds = fs(39133),
      Ks = fs(39539);
    class ls {
      constructor(ss, Qs) {
        this.pose = ss, this.nodes = void 0, this.nodes = ss.boneNames.map((ss => Qs.get(ss)))
      }
      write(ss) {
        this.pose.pose(ss), (0, Ks.t)(this.pose, this.nodes)
      }
    }

    function Fs(ss) {
      ss.unfreezeWorldMatrix();
      for (const Qs of ss.getChildren()) Fs(Qs)
    }
    async function vs(ss, Qs, fs, Ts) {
      let {
        keepTransforms: ws,
        backFaceCulling: Ks
      } = Ts;
      const ls = await (0, Ds.l)(Qs, ss),
        vs = (0, Ds.d)(null !== fs && void 0 !== fs ? fs : Qs, ss, void 0, Ks);
      (0, Ds.o)(ls, vs, {
        keepTransforms: ws,
        backFaceCulling: Ks,
        onProcessedMesh: Qs => {
          ss.vDs(Qs, !1), Qs.isVisible = !1
        }
      });
      for (const Ds of ls.rootNodes) Fs(Ds);
      return ls
    }

    function Us(ss, Qs) {
      for (const fs of [ss, ...ss.getChildMeshes()]) "isVisible" in fs && (fs.isVisible = Qs)
    }

    function Hs(ss) {
      const Qs = new Map;
      for (const fs of ss.getNodes()) Qs.set(fs.name, fs);
      return Qs
    }

    function as(ss, Qs, fs, Ts) {
      Us(ss, !0), (0, Ds.s)(ss, Qs.overlayColour), fs.attachTransformNode(ss, Ts, fs.getNamedNode(Ts, Qs.destNode))
    }
    class Bs {
      constructor(ss, Qs, fs) {
        this.qA = ss, this.thinInstMgr = Qs, this.lV = fs, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(ss, Qs, fs) {
        const Ts = (0, Ds.h)(ss, Qs);
        return Ts in this.modelCache || (this.modelCache[Ts] = (async () => {
          try {
            const Ts = Hs(await vs(this.qA, ss, Qs, {
                keepTransforms: void 0 !== fs,
                backFaceCulling: !1
              })),
              ws = void 0 === fs ? null : (0, Ks.n)(fs, (ss => {
                const Qs = Ts.get(ss);
                return Qs ? (0, Ks.j)(Qs) : null
              }));
            return {
              nodesByName: Ts,
              bones: null === ws ? null : new ls(ws, Ts)
            }
          } catch (ws) {
            throw delete this.modelCache[Ts], console.error(`Failed to load preview attachment ${Ts}:`, ws), ws
          }
        })()), this.modelCache[Ts]
      }
      async update(ss, Qs) {
        var fs;
        const {
          thinInstMgr: Ds,
          lV: Ks
        } = this;
        this.cosmeticNames[ss] = Qs;
        const ls = this.attachmentsByType[ss];
        if (ls)
          for (const {
              mesh: ws,
              destNode: vs,
              bones: Hs
            }
            of ls) {
            null !== Hs && (0, Ts.kb)(this.shownBones, Hs), Us(ws, !1);
            const ss = Ds.getNamedNode(Ks, vs);
            Ds.detachTransformNodeIfFound(ws, Ks, ss)
          }
        this.attachmentsByType[ss] = [];
        const Fs = (0, ws.p)(ss, Qs);
        if (null !== Fs && void 0 !== Fs && null !== (fs = Fs.attachments) && void 0 !== fs && fs.length)
          for (const Ts of Fs.attachments) {
            let fs;
            try {
              fs = await this.loadModel(Ts.modelGlb, Ts.texture, Ts.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[ss] !== Qs) return;
            const ws = fs.nodesByName.get(Ts.modelNode);
            ws ? (as(ws, Ts, Ds, Ks), this.attachmentsByType[ss].push({
              mesh: ws,
              destNode: Ts.destNode,
              bones: fs.bones
            }), null !== fs.bones && this.shownBones.push(fs.bones)) : console.error(`Preview attachment node ${Ts.modelNode} not found in ${Ts.modelGlb}`)
          }
      }
      writePoses(ss) {
        for (const Qs of this.shownBones) Qs.write(ss)
      }
    }
  },
  43307: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      openMobLineupPreview: () => Xs,
      openMobPreview: () => Ws,
      openPetPreview: () => Rs
    });
    var Ts = fs(42227),
      ws = fs(42484),
      Ds = fs(43311),
      Ks = fs(39164),
      ls = fs(39044),
      Fs = fs(42632),
      vs = fs(43327),
      Us = fs(40483),
      Hs = fs(39125),
      as = fs(39106),
      Bs = fs(39038),
      Os = fs(40382),
      As = fs(40374),
      Ms = fs(40118),
      ys = fs(39133),
      es = fs(2438),
      ns = fs(43333),
      Ns = fs(3174);
    const cs = new Map;

    function Gs(ss, Qs) {
      const fs = function(ss) {
        return ss.flatMap((ss => {
          var Qs;
          let [fs, Ts] = ss;
          const ws = void 0 === Ts || null === (Qs = (0, Ns.p)(fs, Ts)) || void 0 === Qs ? void 0 : Qs.attachments;
          return null !== ws && void 0 !== ws ? ws : []
        }))
      }(Qs).map((Qs => function(ss, Qs) {
        let {
          modelGlb: fs,
          texture: Ts,
          animation: ws
        } = Qs;
        const Ds = void 0 !== ws,
          Ks = `${(0,ys.h)(fs,Ts)}|${Ds}`;
        let ls = cs.get(Ks);
        return ls || (ls = (0, ns.e)(ss, fs, Ts, {
          keepTransforms: Ds,
          backFaceCulling: !1
        }).then(ns.f, (ss => {
          throw cs.delete(Ks), ss
        })), cs.set(Ks, ls)), ls
      }(ss, Qs).then((ss => ({
        attachment: Qs,
        nodes: ss
      })), (ss => (console.error(`Mob preview: could not load ${Qs.modelGlb}`, ss), null)))));
      return Promise.all(fs).then((ss => ss.filter((ss => null !== ss))))
    }
    var Cs = fs(40177),
      ks = fs(40139),
      hs = fs(39795),
      Zs = fs(39626);
    fs(43335), fs(42871), fs(43341);
    const Ls = 22,
      ds = 13,
      ts = Math.PI - Math.PI / 16,
      rs = 6,
      us = Math.PI / 4;
    let Is = null;
    const ps = {},
      xs = new Map;

    function qs() {
      if (null !== Is) return Is;
      const ss = document.createElement("canvas");
      ss.classList.add("MobPreviewCanvas");
      const Qs = new Ts.e(ss, !0, {
        preserveDrawingBuffer: !0
      });
      Qs.UDs = (0, es.h)().jH.engine.UDs;
      const fs = new ws.d(Qs);
      fs.clearColor = new Ks.e(0, 0, 0, 0), fs.ambientColor = new Ks.Color3(1, 1, 1);
      const vs = new Ds.c("oM", Math.PI / 2, Math.PI / 2, Ls, ls.rO.Zero(), fs),
        Us = new Fs.b("light", new ls.rO(-.1, 1, -.3), fs);
      return Us.diffuse = new Ks.Color3(1, 1, 1), Us.specular = new Ks.Color3(1, 1, 1), Us.groundColor = new Ks.Color3(.5, .5, .5), Is = {
        engine: Qs,
        qA: fs,
        canvas: ss,
        camera: vs
      }, Is
    }

    function ms(ss) {
      return ps[ss] ??= (0, Ms.v)(ss, qs().qA, !0).catch((Qs => {
        throw delete ps[ss], Qs
      })), ps[ss]
    }

    function is(ss) {
      let Qs = xs.get(ss);
      return Qs || (Qs = hs.C[ss].loadModel(qs().qA, !1).then((ss => (ss.JG(!1), ss)), (Qs => {
        throw xs.delete(ss), Qs
      })), xs.set(ss, Qs)), Qs
    }

    function Vs() {
      return 2 * Ls * Math.tan(qs().camera.fov / 2)
    }

    function Es(ss) {
      var Qs, fs, Ts;
      let {
        mobType: ws,
        variation: Ds,
        animation: Ks
      } = ss, Fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Ns = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const cs = null !== (Qs = null === Fs || void 0 === Fs ? void 0 : Fs.size) && void 0 !== Qs ? Qs : 1,
        Ls = null !== (fs = null === Fs || void 0 === Fs ? void 0 : Fs.cosmetics) && void 0 !== fs ? fs : [],
        rs = null !== (Ts = null === Fs || void 0 === Fs ? void 0 : Fs.uC) && void 0 !== Ts ? Ts : null;
      let us = !1,
        Is = null,
        ps = null;
      const {
        engine: xs,
        qA: Es
      } = qs(), zs = Es.onBeforeRenderObservable.add((() => {
        var ss;
        null === (ss = ps) || void 0 === ss || ss.render(xs.getDeltaTime())
      })), Ys = null === rs ? null : is(rs).catch((ss => (console.error(`Mob preview: could not load ${rs}`, ss), null)));
      return Promise.all([ms(ws), Ys, Gs(qs().qA, Ls)]).then((ss => {
        var Qs, fs, Ts, Gs;
        let [xs, ms, is] = ss;
        if (us) return;
        const Es = (0, es.h)().jH.KV,
          {
            hitBoxDimensions: zs
          } = (0, Us.b)(ws),
          Ys = ds / Math.max(zs.height, zs.width);
        if (Is = (0, Ms.l)(ws, Ys * cs, !0, !0), Es.setPosition(Is, Ns, -zs.height * Ys / 2 + (null !== (Qs = null === Fs || void 0 === Fs ? void 0 : Fs.lift) && void 0 !== Qs ? Qs : 0) * Vs(), 0), Es.setRotationEulerY(Is, ts), xs.meshApi instanceof ks.e && Ls.length > 0) {
          for (const [ss, Qs] of Ls) xs.meshApi.updatePlayerCosmetic(null, Is, ss, Qs, !0);
          ! function(ss, Qs) {
            const fs = (0, es.h)().jH.KV;
            for (const {
                attachment: Ds,
                nodes: Ks
              }
              of ss) {
              const ss = Ks.get(Ds.modelNode);
              if (!ss) {
                console.error(`Mob preview: attachment node ${Ds.modelNode} not found in ${Ds.modelGlb}`);
                continue
              }
              let ls = null;
              try {
                ls = (0, ys.c)(ss, `${ss.name}Worn`), (0, ns.k)(ls, Ds, fs, Qs)
              } catch (ws) {
                var Ts;
                console.error(`Mob preview: could not wear ${Ds.modelNode} of ${Ds.modelGlb}`, ws), null === (Ts = ls) || void 0 === Ts || Ts.dispose()
              }
            }
          }(is, Is)
        } else xs.meshApi.updateVariation(Is, ws, null !== Ds && void 0 !== Ds ? Ds : "default");
        null !== rs && null !== ms && function(ss, Qs, fs, Ts) {
          var ws;
          const Ds = hs.C[ss],
            Ks = (0, Os.o)();
          (0, Os.g)(Ds, null === (ws = (0, Cs.b)(fs).meshMetadata.heldItemPositionParams) || void 0 === ws ? void 0 : ws.itemOffset, Ks);
          const Fs = Zs.e * Ks.cH.y,
            Us = Ks.usesQuaternion ? Ks.quaternion : ls.Quaternion.FromEulerVector(Ks.rotation),
            Hs = new vs.e(`${Qs.name}Hand`, qs().qA);
          Hs.position.RJ((0, As.e)(Ks.position, Us, Fs, Ds.heldModelOffsetY())), Hs.rotationQuaternion = Us, Hs.cH.set(Ks.cH.x, Fs, Ks.cH.z), Qs.clone(`${Qs.name}Held`, Hs).JG(!0);
          const as = (0, es.h)().jH.KV;
          as.attachTransformNode(Hs, Ts, as.getNamedNode(Ts, "ArmRightMesh"))
        }(rs, ms, ws, Is), Es.set(Is, "aOpacity", 1);
        const gs = null !== (fs = (0, Cs.b)(ws).meshMetadata.lifeformTypeForModelOverride) && void 0 !== fs ? fs : ws;
        ps = new Bs.AnimatorState, ps.thinInstMgr = Es, ps.lV = Is, ps.rws = Es.Wws(Is, 0), ps.modelLifeformType = gs, ps.nodeNameAliases = null !== (Ts = null === (Gs = (0, Hs.e)(gs)) || void 0 === Gs ? void 0 : Gs.nodeNameAliases) && void 0 !== Ts ? Ts : null, ps.startAnimation(Ks, as.d.Movement)
      })).catch((ss => {
        console.error(`Mob preview: could not load ${ws}`, ss)
      })), () => {
        us = !0, Es.onBeforeRenderObservable.remove(zs), null !== Is && (0, es.h)().jH.KV.delete(Is)
      }
    }

    function zs(ss, Qs) {
      return Es({
        mobType: "NPC",
        variation: null,
        animation: ss.animation
      }, ss, Qs)
    }

    function Ys(ss) {
      let {
        mobType: Qs,
        variation: fs,
        metaInfo: Ts,
        tamed: ws
      } = ss, Ds = !1, Ks = null, ls = 0;
      const Fs = (0, es.h)(),
        vs = Fs.jH.KV,
        Us = ss => {
          ls += us * (ss / 1e3) % (2 * Math.PI), vs.setRotationEulerY(Ks, ls)
        };
      return ms(Qs).then((ss => {
        if (Ds) return;
        Ks = (0, Ms.l)(Qs, rs, !0, !0), vs.setPosition(Ks, 0, -rs, 0), ss.meshApi.updateVariation(Ks, Qs, fs);
        const ls = {
          wool: "Sheared" !== Ts,
          saddle: "Saddled" === Ts,
          antlers: "Antlers" === Ts,
          collar: ws
        };
        for (const [Qs, fs] of Object.entries(ls)) vs.hasGroup(Ks, Qs) && ss.meshApi.setMeshGroupVisibility(Ks, Qs, fs);
        vs.set(Ks, "aOpacity", 1), Fs.on("renderTickBegin", Us)
      })).catch((ss => {
        console.error(`Pet preview: could not load ${Qs}`, ss)
      })), () => {
        Ds = !0, Fs.off("renderTickBegin", Us), null !== Ks && vs.delete(Ks)
      }
    }
    class gs {
      constructor(ss, Qs) {
        this.place = Qs, this.remove = null;
        const {
          engine: fs,
          qA: Ts,
          canvas: ws
        } = qs();
        ss.appendChild(ws), fs.resize(), fs.runRenderLoop((() => {
          Ts.render()
        }))
      }
      show(ss) {
        var Qs;
        null === (Qs = this.remove) || void 0 === Qs || Qs.call(this), this.remove = this.place(ss)
      }
      resize(ss, Qs) {
        const {
          engine: fs,
          canvas: Ts
        } = qs();
        Ts.width = ss, Ts.height = Qs, fs.resize()
      }
      close() {
        var ss;
        qs().engine.stopRenderLoop(), null === (ss = this.remove) || void 0 === ss || ss.call(this), this.remove = null
      }
    }
    class bs {
      constructor(ss) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new gs(ss, (() => () => {}))
      }
      show(ss) {
        ss.figures !== this.view.figures && this.preload(ss.figures), this.view = ss, this.place()
      }
      resize(ss, Qs) {
        this.preview.resize(ss, Qs), this.aspect = ss / Qs, this.place()
      }
      close() {
        this.preview.close();
        for (const ss of this.placed) null === ss || void 0 === ss || ss.remove();
        this.placed = []
      }
      preload(ss) {
        const Qs = () => {};
        ms("NPC").catch(Qs);
        for (const {
            uC: fs,
            cosmetics: Ts
          }
          of ss) null !== fs && is(fs).catch(Qs), Gs(qs().qA, Ts).catch(Qs)
      }
      place() {
        const {
          figures: ss,
          shown: Qs
        } = this.view, fs = ss.map(((fs, Ts) => {
          var ws;
          const Ds = null !== (ws = this.placed[Ts]) && void 0 !== ws ? ws : null;
          if (!Qs[Ts]) return null === Ds || void 0 === Ds || Ds.remove(), null;
          const Ks = (ls = (Ts + .5) / ss.length, Fs = this.aspect, (.5 - ls) * Vs() * Fs);
          var ls, Fs;
          return null !== Ds && Ds.figure === fs && Ds.x === Ks ? Ds : (null === Ds || void 0 === Ds || Ds.remove(), {
            figure: fs,
            x: Ks,
            remove: zs(fs, Ks)
          })
        }));
        for (const Ts of this.placed.slice(ss.length)) null === Ts || void 0 === Ts || Ts.remove();
        this.placed = fs
      }
    }

    function Ws(ss) {
      return new gs(ss, Es)
    }

    function Xs(ss) {
      return new bs(ss)
    }

    function Rs(ss) {
      return new gs(ss, Ys)
    }
  },
  40871: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => as
    });
    var Ts = fs(39178),
      ws = fs(39291),
      Ds = fs(39274),
      Ks = fs(39195),
      ls = fs(39181);

    function Fs(ss) {
      return `\n\t\t\t\t${(0,ls.z)(ss,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, ls.F)(ss, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, ls.F)(ss, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, ls.o)(ss, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function vs(ss, Qs) {
      let fs = (0, ls.Gb)(ss, "skele" + (Qs - 1));
      for (let ws = Qs - 2; ws >= 0; ws--) fs = (0, ls.xb)(ss, `boneIdx == ${ws}`, (0, ls.Gb)(ss, `skele${ws}`), fs);
      const Ts = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,ls.F)(ss,"int","boneIdx",(0,ls.Cb)(ss,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,ls.F)(ss,"vec3","bone",fs)}\n\t\t\t\t${(0,ls.F)(ss,"vec2","pivot",(0,ls.o)(ss,"vec2","0.0",`${(0,ls.Mb)(ss,"position")}.z`))}\n\t\t\t\t${(0,ls.fb)(ss)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${Ts}));`:`positionUpdated.yz += ${Ts};`}\n\t\t`
    }

    function Us(ss) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,ls.o)(ss,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Hs = {
        x: 0,
        y: 0,
        z: 0,
        sH(ss, Qs) {
          return this.x = ss[Qs], this.y = ss[Qs + 1], this.z = ss[Qs + 2], this
        }
      },
      as = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (ss, Qs) => ({
          ...(0, Ts.c)("CAPE"),
          BLOXD_CAPE_BONES: `${ss}`,
          BLOXD_CAPE_MAX_Y: (0, ws.rb)(Qs)
        }),
        getUniforms(ss) {
          return (0, Ds.b)(function(ss) {
            const Qs = [];
            for (let fs = 0; fs < ss; fs++) Qs.push({
              name: `skele${fs}`,
              type: "highp vec3"
            });
            return Qs
          }(this.skeleLen), "vertex", ss)
        },
        bind(ss) {
          for (let Qs = 0; Qs < this.skeleLen; Qs++) ss.updateVector3(`skele${Qs}`, Hs.sH(this.skele, 3 * Qs))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(ss, Qs) {
          return "vertex" !== ss ? null : {
            CUSTOM_VERTEX_DEFINITIONS: Fs(Qs),
            CUSTOM_VERTEX_UPDATE_POSITION: vs(Qs, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: Us(Qs)
          }
        }
      };
    (0, Ks.n)(as)
  },
  40766: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Us,
      f: () => Hs
    });
    var Ts = fs(39178),
      ws = fs(39274),
      Ds = fs(39181),
      Ks = fs(39195);
    const ls = "bloxdTextLodBias",
      Fs = [{
        name: ls,
        type: "float"
      }],
      vs = "bloxdTextSample",
      Us = {
        planes: -.5,
        boards: -.5
      },
      Hs = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, Ts.c)("TEXT_SAMPLER"),
        getUniforms: ss => (0, ws.b)(Fs, "fragment", ss),
        bind(ss) {
          ss.updateFloat(ls, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(ss, Qs) {
          if ("fragment" !== ss) return null;
          const fs = (0, Ds.O)(Qs, `vec4 ${vs}(sampler2D s, vec2 uv, float bias)`, `fn ${vs}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            Ts = (0, Ds.O)(Qs, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            ws = `${(0,Ds.bb)(Qs,"vDiffuseUV")} + uvOffset`,
            Ks = (0, Ds.O)(Qs, `${vs}(diffuseSampler, ${ws}, ${(0,Ds.Gb)(Qs,ls)})`, `${vs}(diffuseSampler, diffuseSamplerSampler, ${ws}, ${(0,Ds.Gb)(Qs,ls)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${fs} {\n\t\t\t\t\t${(0,Ds.F)(Qs,"vec4","texel",Ts)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Ds.o)(Qs,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Ds.o)(Qs,"vec3","0.0")}, ${(0,Ds.o)(Qs,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Ds.J)(Qs)]: `baseColor = ${Ks};`
          }
        }
      };
    (0, Ks.n)(Hs)
  },
  43341: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      CapeMaterialPlugin: () => Ns,
      HueTintMaterialPlugin: () => cs,
      LifeformMaterialPlugin: () => Gs,
      OverlayMaterialPlugin: () => Cs
    });
    var Ts = fs(43345),
      ws = fs(40025);
    class Ds extends((0, Ts.h)(ws.e)) {}(0, Ts.l)(ws.e, Ds);
    var Ks = fs(39283);
    class ls extends((0, Ts.h)(Ks.f)) {}(0, Ts.l)(Ks.f, ls);
    var Fs = fs(39858);
    class vs extends((0, Ts.h)(Fs.g)) {}(0, Ts.l)(Fs.g, vs);
    var Us = fs(39310),
      Hs = fs(42650),
      as = fs(39307);
    class Bs extends((0, Ts.h)(as.d)) {
      constructor(ss, Qs, fs) {
        super(ss, Qs, fs), (0, Us.j)(ss)
      }
      dispose(ss) {
        (0, Us.l)(this._material), super.dispose(ss)
      }
    }(0, Ts.l)(as.d, Bs), (0, as.e)({
      disableUnusedSpecularTerm: Ts.d,
      isLightingDisabled: ss => ss instanceof Hs.StandardMaterial && ss.disableLighting
    });
    var Os = fs(40766);
    class As extends((0, Ts.h)(Os.f)) {}(0, Ts.l)(Os.f, As);
    var Ms = fs(40871),
      ys = fs(39170),
      es = fs(40152),
      ns = fs(39298);
    class Ns extends((0, Ts.h)(Ms.e)) {}(0, Ts.l)(Ms.e, Ns);
    class cs extends((0, Ts.h)(ys.b)) {}(0, Ts.l)(ys.b, cs);
    class Gs extends((0, Ts.h)(es.i)) {}(0, Ts.l)(es.i, Gs);
    class Cs extends((0, Ts.h)(ns.c)) {}(0, Ts.l)(ns.c, Cs)
  },
  10266: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws,
      g: () => Ks,
      h: () => ls,
      l: () => Fs
    });
    var Ts = fs(28);
    const ws = "touchSprintChanged";
    let Ds = !0;

    function Ks() {
      return Ds
    }

    function ls(ss) {
      ss !== Ds && (Ds = ss, Ts.k.oU(ws, ss))
    }

    function Fs(ss, Qs) {
      return null !== ss && null !== Qs && ss > Qs
    }
  },
  43345: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ys,
      h: () => ns,
      l: () => os
    });
    var Ts = fs(42650),
      ws = fs(43347),
      Ds = fs(43387),
      Ks = fs(43352),
      ls = fs(39828),
      Fs = fs(39835),
      vs = fs(39839),
      Us = fs(39841),
      Hs = fs(39267),
      as = fs(39228),
      Bs = fs(39230),
      Os = fs(43356),
      As = fs(39195),
      Ms = fs(39212),
      ys = fs(39181);

    function es(ss, Qs) {
      return Object.assign((function(ss, fs, Ts, ws) {
        return Qs(this.featureState, ss, fs, Ts, ws)
      }), {
        DH: ss
      })
    }

    function ns(ss) {
      const Qs = class extends Os.b {
          constructor(Qs, fs) {
            const Ts = (0, Ms.ab)(Qs),
              ws = Ts && (0, Ms.y)(Ts, ss.name);
            for (var Ds = arguments.length, Ks = new Array(Ds > 2 ? Ds - 2 : 0), ls = 2; ls < Ds; ls++) Ks[ls - 2] = arguments[ls];
            super(Qs, ss.name, ss.priority, ws ? ws.defines : ss.defines(...Ks), !1), this.featureState = void 0, this.featureState = fs, this._pluginManager._addPlugin(this), this._enable(!0), (0, Ms.A)(this._material, ss, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ss.className
          }
          isCompatible(ss) {
            return ss === ys.e.GLSL || ss === ys.e.WGSL
          }
        },
        fs = (0, As.g)(ss);
      for (const [Ts, ws] of Object.entries(As.b)) {
        const Ds = ss[Ts];
        if (Ds) {
          const ss = fs[Ts];
          Object.defineProperty(Qs.prototype, ws, {
            value: es(Ds, ss),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Qs
    }
    class Ns extends(ns(ls.c)) {}
    var cs = fs(42227),
      Gs = fs(43364),
      Cs = fs(43368);

    function ks(ss, Qs, fs) {
      return (0, Cs.i)(fs, Qs.urls, (() => async function(ss, Qs, fs) {
        const {
          width: Ts
        } = ss[0].getSize(), ws = ss.map(((ss, fs) => {
          var ws;
          const Ds = Math.round(ss.getSize().height / Ts),
            Ks = null === Qs || void 0 === Qs ? void 0 : Qs[fs];
          return {
            pixels: Ks && Ks.byteLength === Ts * Ts * Ds * 4 ? Ks : null !== (ws = hs.get(ss.getInternalTexture())) && void 0 !== ws ? ws : ss._readPixelsSync(),
            layers: Ds
          }
        })), Ds = Math.min(fs.tO().getCaps().texture2DArrayMaxLayerCount, 256), ls = (0, Cs.e)(ws, Ts, Ds).map((ss => {
          let {
            pixels: Qs,
            layers: ws
          } = ss;
          return {
            atlas: new Gs.c(Qs, Ts, Ts, ws, cs.e.TEXTUREFORMAT_RGBA, fs, !0, !1, Ks.b.NEAREST_NEAREST_MIPLINEAR),
            layers: ws
          }
        }));
        return ss.forEach(((ss, Qs) => {
          const Ts = ss.getInternalTexture();
          hs.has(Ts) || (! function(ss, Qs) {
            const fs = Qs.createRawTexture(new Uint8Array(4), 1, 1, cs.e.TEXTUREFORMAT_RGBA, !1, !1, Ks.b.NEAREST_SAMPLINGMODE);
            ss._hardwareTexture.release(), Qs.unbindAllTextures(), fs._swapAndDie(ss, !1)
          }(Ts, fs.tO()), hs.set(Ts, ws[Qs].pixels))
        })), ls
      }(ss, Qs.pixels, fs)))
    }
    const hs = new WeakMap;
    var Zs = fs(39849);
    class Ls extends(ns(Fs.h)) {
      constructor(ss, Qs) {
        super(ss, Qs), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Qs.textures.map((ss => ss.mirror)), Qs.useWebGL2 && !Qs.imagesPerAtlas.length && Qs.textureAtlases.splice(0, Qs.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ss, Qs) => {
          ss.onLoadObservable.add((ss => {
            this.setTextureArrayData(ss, Qs).catch((ss => {
              console.error(`Failed to build the texture arrays, at atlas ${Qs}`, ss)
            }))
          }))
        })), (0, Zs.o)(Qs, ss.shaderLanguage)
      }
      async setTextureArrayData(ss, Qs) {
        const fs = this.featureState,
          {
            width: Ts,
            height: ws
          } = ss.getSize(),
          Ds = this._material.shaderLanguage;
        if (!fs.useWebGL2) return void(0, Zs.i)(this._material, fs, Qs, Ts, Math.round(ws / Ts), Ds);
        if (this.loaded.add(Qs), this.loaded.size < this.mirrors.length) return;
        const Ks = await ks(this.mirrors, fs.sources, this._material.Rm());
        (0, Zs.e)(this._material, fs, Ks, Ts, Ds)
      }
    }
    var ds = fs(43371),
      ts = fs(42691),
      rs = fs(39044),
      us = fs(43375),
      Is = fs(42802),
      ps = fs(42679),
      xs = fs(43327),
      qs = fs(39493),
      ms = fs(43383);
    class is extends ds.b {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const Vs = {
      Mesh: us.d,
      TransformNode: xs.e,
      SU: ds.b,
      VertexBuffer: ds.c,
      BoundingInfo: ts.b,
      rO: rs.rO,
      ArenaBuffer: is,
      SubMesh: ps.c,
      VertexData: Is.d,
      MirroredGeometry: ms.d,
      meshFromArrays: ms.g,
      plainMeshFromArrays: ms.i
    };
    (0, qs.f)(Vs);
    var Es = fs(39310);
    class zs extends(ns(Us.j)) {
      constructor(ss, Qs) {
        if (super(ss, Qs), ss instanceof Ts.StandardMaterial && Qs.dirLightCount > 0) {
          const Qs = ss,
            fs = Qs._blockDirtyMechanism;
          Qs._blockDirtyMechanism = !0, ss.disableLighting = !0, Qs._blockDirtyMechanism = fs;
          const Ts = (0, Ms.ab)(ss);
          Ts && (Ts.disableLighting = !0, (0, Ms.Y)(Ts))
        }(0, Es.j)(ss)
      }
      dispose(ss) {
        (0, Es.l)(this._material), super.dispose(ss)
      }
    }

    function Ys(ss, Qs) {
      if (!(Qs instanceof Ts.StandardMaterial) || Qs.specularTexture) return;
      const {
        r: fs,
        g: ws,
        b: Ds
      } = Qs.specularColor;
      0 === fs && 0 === ws && 0 === Ds && (ss.SPECULARTERM = !1)
    }(0, Us.g)({
      disableUnusedSpecularTerm: Ys
    });
    var gs = fs(39237),
      bs = fs(39510);
    const Ws = new RegExp(`^#define ${vs.e}\\s*$`, "m");
    class Xs extends(ns(vs.j)) {
      constructor(ss, Qs) {
        super(ss, Qs), this.nO = !1, Qs.ditherOnlyWhileFading && (bs.g.add(ss), this.prewarmDitherTwins(ss))
      }
      prewarmDitherTwins(ss) {
        const Qs = new WeakSet;
        ss.onEffectCreatedObservable.add((fs => {
          let {
            effect: Ts,
            subMesh: ws
          } = fs;
          if (this.featureState.prewarmingDither || Qs.has(Ts)) return;
          Qs.add(Ts);
          const Ds = null === ws || void 0 === ws ? void 0 : ws.getMesh();
          Ds && !Ws.test(Ts.defines) && ss.Rm().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Ds) || Qs.delete(Ts)
          }))
        }))
      }
      prewarmDither(ss) {
        if (this.nO || ss.bZ()) return !1;
        const Qs = new ps.c(0, 0, 0, 0, 0, ss, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ss, Qs)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Qs.effect
      }
      dispose(ss) {
        this.nO = !0, super.dispose(ss)
      }
    }
    class Rs extends(ns(Hs.c)) {}
    const Ps = new Map;

    function os(ss, Qs) {
      Ps.set(ss, Qs)
    }
    os(ls.c, Ns), os(Fs.h, Ls), os(vs.j, Xs), os(Us.j, zs), os(Hs.c, Rs), (0, as.d)({
      create: (ss, Qs) => {
        const fs = new Ts.StandardMaterial(ss.name, Qs);
        return (0, gs.q)(ss, fs), fs.detailMap._pluginDefineNames
      },
      write: (ss, Qs, fs) => {
        (0, gs.J)(ss.mirror, Qs, fs)
      },
      addFeature: (ss, Qs, fs) => {
        const Ts = Ps.get(Qs.feature);
        if (!Ts) throw new Error(`${Qs.feature.name} has no plugin class (registerPluginClass)`);
        new Ts(ss.mirror, Qs.state, ...fs)
      },
      texture: (ss, Qs, fs) => {
        let {
          url: Ts,
          noMipmap: ws,
          invertY: Ds,
          samplingMode: ls,
          data: Fs,
          sets: vs
        } = fs;
        if (!Fs) {
          const fs = new Ks.b(Ts, Qs, ws, Ds, ls);
          return Object.assign(fs, vs), void(0, Bs.L)(ss, fs)
        }
        const Us = {},
          Hs = new Promise(((ss, Qs) => {
            Us.onLoad = ss, Us.onError = (ss, fs) => {
              Qs(new Error(`${Fs.context}: ${(null===fs||void 0===fs?void 0:fs.message)||ss||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: as,
            bytes: Os,
            label: As
          } = Fs,
          Ms = {
            noMipmap: ws,
            invertY: !1,
            samplingMode: ls,
            ...Us,
            mimeType: as,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          ys = new Ks.b(null, Qs, Ms);
        gs.r.set(ys, Hs), Object.assign(ys, vs), ys.updateURL(Ts, Os);
        const es = ys.getInternalTexture();
        es && (es.label = As), ss.uvSet = ys.coordinatesIndex, ss.matrix.set((0, gs.E)(ys)), (0, Bs.L)(ss, ys)
      },
      cube: (ss, Qs, fs) => {
        let {
          rootUrl: Ts,
          files: Ds,
          noMipmap: ls,
          luminance: Fs
        } = fs;
        const {
          samplingMode: vs
        } = ss.sampler, Us = vs === (0, Bs.E)(ls) ? null : () => {
          (0, gs.D)(Hs, vs)
        }, Hs = new ws.c(Ts, Qs, null, ls, Ds, Us, null, (0, Bs.B)(Fs));
        Hs.coordinatesMode = Ks.b.SKYBOX_MODE, (0, Bs.L)(ss, Hs)
      },
      canvas: (ss, Qs, fs) => {
        let {
          width: Ts,
          height: ws,
          mipmaps: ls,
          samplingMode: Fs,
          hasAlpha: vs = !1,
          wrap: Us = Ks.b.CLAMP_ADDRESSMODE
        } = fs;
        const Hs = new Ds.d(Qs, {
          width: Ts,
          height: ws
        }, ss, ls, Fs);
        Hs.hasAlpha = vs, Hs.wrapU = Us, Hs.wrapV = Us;
        const as = (0, gs.u)(Hs);
        return (0, gs.x)(as, Hs), as
      }
    })
  },
  43383: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Us,
      g: () => Hs,
      i: () => as
    });
    var Ts = fs(43371),
      ws = fs(42466),
      Ds = fs(42691),
      Ks = fs(42808),
      ls = fs(43375),
      Fs = fs(42802),
      vs = fs(39357);
    class Us extends Ks.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ss, Qs) => {
          this.releaseUnlessInstanced(Qs)
        }, this.onLinked = null
      }
      link(ss) {
        var Qs;
        (0, vs.q)(ss), this.model = ss, null === (Qs = this.onLinked) || void 0 === Qs || Qs.call(this, ss)
      }
      relink() {
        this.release();
        const ss = [];
        for (const ws of Object.values(this._vertexBuffers))
          if (!ws.getIsInstanced()) {
            const {
              byteOffset: Qs,
              byteStride: fs,
              type: Ts,
              normalized: Ds
            } = ws;
            ss.push({
              kind: ws.getKind(),
              data: ws.getData(),
              offset: Qs,
              stride: fs,
              components: ws.getSize(),
              glType: Ts,
              isNormalized: Ds
            })
          } const Qs = this._indices.length ? this._indices : null,
          {
            minimum: fs,
            maximum: Ts
          } = this.extend;
        this.link(new vs.i(ss, Qs, this.getTotalVertices(), new Float64Array(fs.aDs()), new Float64Array(Ts.aDs())))
      }
      copy(ss) {
        if (!this.model) return super.copy(ss);
        const Qs = new Us(ss, this.Rm()),
          fs = this.BDs(void 0, !0);
        fs && Qs.setIndices(fs);
        let Ks = !1;
        for (const Ds in this._vertexBuffers) {
          const ss = this._vertexBuffers[Ds],
            fs = ss.getData();
          if (!fs) continue;
          const ls = ss.getSize(),
            {
              type: Fs,
              byteOffset: vs,
              byteStride: Us,
              normalized: Hs
            } = ss;
          Ks ||= ss.isUpdatable();
          const as = ss.getIsInstanced() ? (fs instanceof Array ? 4 * fs.length : fs.byteLength) / Us : this.getTotalVertices(),
            Bs = (0, ws.r)(fs, ls, Fs, vs, Us, as, !0),
            Os = {
              updatable: ss.isUpdatable(),
              stride: ls,
              type: Fs,
              normalized: Hs,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            };
          Qs.setVerticesBuffer(new Ts.c(this.tO(), Bs, Ds, Os), as)
        }
        return Qs._updatable = Ks, Qs._boundingInfo = new Ds.b(this.extend.minimum, this.extend.maximum), Qs.relink(), Qs
      }
      static mergeMeshes(ss, Qs, fs, Ts, ws, Ds) {
        const Fs = ss[0].Rm(),
          vs = new ls.d(ss[0].name + "_merged", Fs),
          Hs = new Us(Ks.d.RandomId(), Fs, void 0, !1, vs);
        try {
          if (!ls.d.MergeMeshes(ss, Qs, fs, vs, ws, Ds)) return vs.dispose(), null
        } catch (as) {
          throw vs.dispose(), as
        }
        return Hs.relink(), vs
      }
      removeVerticesData(ss) {
        this.releaseUnlessInstanced(ss), super.removeVerticesData(ss)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ss) {
        var Qs;
        ss && null !== (Qs = this.getVertexBuffer(ss)) && void 0 !== Qs && Qs.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, vs.w)(this.model), this.model = null)
      }
    }

    function Hs(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ls.d(ss, fs);
      const ws = (0, vs.o)(Qs),
        {
          positions: Ds,
          normals: Hs,
          uvs: as,
          indices: Bs,
          named: Os = {}
        } = Qs,
        As = new Fs.d;
      As.positions = Ds, As.normals = null !== Hs && void 0 !== Hs ? Hs : null, As.uvs = null !== as && void 0 !== as ? as : null, As.indices = Bs;
      const Ms = new Us(Ks.d.RandomId(), fs, As, !1, Ts);
      for (const {
          kind: Ks,
          components: ls
        }
        of ws.vertexAttributes) Ks in Os && Ts.setVerticesData(Ks, Os[Ks], !1, ls);
      return Ms.link(ws), Ts
    }

    function as(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ws = new ls.d(ss, fs),
        {
          positions: Ds,
          normals: Ks,
          uvs: vs,
          indices: Us
        } = Qs;
      return Object.assign(new Fs.d, {
        positions: Ds,
        normals: Ks,
        uvs: vs,
        indices: Us
      }).applyToMesh(ws, Ts), ws
    }
  },
  43368: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs) {
      const Ts = Qs * Qs * 4,
        ws = ss[0].layers,
        Ds = ws * (ss.length - 1) + ss[ss.length - 1].layers,
        Ks = new Uint8Array(Ds * Ts);
      ss.forEach(((Qs, fs) => {
        const Ds = fs + 1 < ss.length ? Math.min(Qs.layers, ws) : Qs.layers;
        Ks.set(new Uint8Array(Qs.pixels.buffer, Qs.pixels.byteOffset, Ds * Ts), fs * ws * Ts)
      }));
      const ls = Math.max(1, Math.min(Ds, fs || Ds));
      if (ls === Ds) return [{
        pixels: Ks,
        layers: Ds
      }];
      const Fs = [];
      for (let vs = 0; vs < Ds; vs += ls) {
        const ss = Math.min(Ds, vs + ls);
        Fs.push({
          pixels: Ks.slice(vs * Ts, ss * Ts),
          layers: ss - vs
        })
      }
      return Fs
    }
    fs.d(Qs, {
      e: () => Ts,
      i: () => Ds
    });
    const ws = new WeakMap;

    function Ds(ss, Qs, fs) {
      var Ts, Ds;
      const Ks = null !== (Ts = ws.get(ss)) && void 0 !== Ts ? Ts : new Map;
      ws.set(ss, Ks);
      const ls = null !== (Ds = Ks.get(Qs[0])) && void 0 !== Ds ? Ds : [];
      Ks.set(Qs[0], ls);
      const Fs = ls.find((ss => ss.urls.length === Qs.length && ss.urls.every(((ss, fs) => ss === Qs[fs]))));
      if (Fs) return Fs.built;
      const vs = {
        urls: [...Qs],
        built: fs()
      };
      return ls.push(vs), vs.built.catch((() => {
        ls.splice(ls.indexOf(vs), 1)
      })), vs.built
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);