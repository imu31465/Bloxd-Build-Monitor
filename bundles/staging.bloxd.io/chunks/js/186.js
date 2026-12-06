export const id = 186;
export const ids = [186];
export const modules = {
  44640: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => qs,
      f: () => hs,
      g: () => xs,
      k: () => ps,
      o: () => Ds
    });
    var ks = ts(380),
      os = ts(3507),
      Es = ts(40240),
      Ps = ts(40589);
    class Os {
      constructor(ss, Cs) {
        this.pose = ss, this.nodes = void 0, this.nodes = ss.boneNames.map((ss => Cs.get(ss)))
      }
      write(ss) {
        this.pose.pose(ss), (0, Ps.m)(this.pose, this.nodes)
      }
    }

    function zs(ss) {
      ss.unfreezeWorldMatrix();
      for (const Cs of ss.getChildren()) zs(Cs)
    }
    async function hs(ss, Cs, ts, ks) {
      let {
        keepTransforms: os,
        backFaceCulling: Ps
      } = ks;
      const Os = await (0, Es.e)(Cs, ss),
        hs = (0, Es.c)(null !== ts && void 0 !== ts ? ts : Cs, ss, void 0, Ps);
      (0, Es.f)(Os, hs, {
        keepTransforms: os,
        backFaceCulling: Ps,
        onProcessedMesh: Cs => {
          ss.zOs(Cs, !1), Cs.isVisible = !1
        }
      });
      for (const Es of Os.rootNodes) zs(Es);
      return Os
    }

    function ps(ss, Cs) {
      for (const ts of [ss, ...ss.getChildMeshes()]) "isVisible" in ts && (ts.isVisible = Cs)
    }

    function xs(ss) {
      const Cs = new Map;
      for (const ts of ss.getNodes()) Cs.set(ts.name, ts);
      return Cs
    }

    function Ds(ss, Cs, ts, ks) {
      ps(ss, !0), (0, Es.k)(ss, Cs.overlayColour), ts.attachTransformNode(ss, ks, ts.getNamedNode(ks, Cs.destNode))
    }
    class qs {
      constructor(ss, Cs, ts) {
        this.fT = ss, this.thinInstMgr = Cs, this.zN = ts, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(ss, Cs, ts) {
        const ks = (0, Es.d)(ss, Cs);
        return ks in this.modelCache || (this.modelCache[ks] = (async () => {
          try {
            const ks = xs(await hs(this.fT, ss, Cs, {
                keepTransforms: void 0 !== ts,
                backFaceCulling: !1
              })),
              os = void 0 === ts ? null : (0, Ps.g)(ts, (ss => {
                const Cs = ks.get(ss);
                return Cs ? (0, Ps.f)(Cs) : null
              }));
            return {
              nodesByName: ks,
              bones: null === os ? null : new Os(os, ks)
            }
          } catch (os) {
            throw delete this.modelCache[ks], console.error(`Failed to load preview attachment ${ks}:`, os), os
          }
        })()), this.modelCache[ks]
      }
      async update(ss, Cs) {
        var ts;
        const {
          thinInstMgr: Es,
          zN: Ps
        } = this;
        this.cosmeticNames[ss] = Cs;
        const Os = this.attachmentsByType[ss];
        if (Os)
          for (const {
              mesh: os,
              destNode: hs,
              bones: xs
            }
            of Os) {
            null !== xs && (0, ks.cb)(this.shownBones, xs), ps(os, !1);
            const ss = Es.getNamedNode(Ps, hs);
            Es.detachTransformNodeIfFound(os, Ps, ss)
          }
        this.attachmentsByType[ss] = [];
        const zs = (0, os.j)(ss, Cs);
        if (null !== zs && void 0 !== zs && null !== (ts = zs.attachments) && void 0 !== ts && ts.length)
          for (const ks of zs.attachments) {
            let ts;
            try {
              ts = await this.loadModel(ks.modelGlb, ks.texture, ks.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[ss] !== Cs) return;
            const os = ts.nodesByName.get(ks.modelNode);
            os ? (Ds(os, ks, Es, Ps), this.attachmentsByType[ss].push({
              mesh: os,
              destNode: ks.destNode,
              bones: ts.bones
            }), null !== ts.bones && this.shownBones.push(ts.bones)) : console.error(`Preview attachment node ${ks.modelNode} not found in ${ks.modelGlb}`)
          }
      }
      writePoses(ss) {
        for (const Cs of this.shownBones) Cs.write(ss)
      }
    }
  },
  44609: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      openMobLineupPreview: () => Ys,
      openMobPreview: () => Is,
      openPetPreview: () => ds
    });
    var ks = ts(43406),
      os = ts(43675),
      Es = ts(44618),
      Ps = ts(40275),
      Os = ts(40163),
      zs = ts(43803),
      hs = ts(44637),
      ps = ts(41576),
      xs = ts(40237),
      Ds = ts(40224),
      qs = ts(40158),
      fs = ts(41480),
      Hs = ts(41472),
      Ts = ts(41189),
      Ms = ts(40240),
      ws = ts(2808),
      Xs = ts(44640),
      As = ts(3507);
    const Ss = new Map;

    function us(ss, Cs) {
      const ts = function(ss) {
        return ss.flatMap((ss => {
          var Cs;
          let [ts, ks] = ss;
          const os = void 0 === ks || null === (Cs = (0, As.j)(ts, ks)) || void 0 === Cs ? void 0 : Cs.attachments;
          return null !== os && void 0 !== os ? os : []
        }))
      }(Cs).map((Cs => function(ss, Cs) {
        let {
          modelGlb: ts,
          texture: ks,
          animation: os
        } = Cs;
        const Es = void 0 !== os,
          Ps = `${(0,Ms.d)(ts,ks)}|${Es}`;
        let Os = Ss.get(Ps);
        return Os || (Os = (0, Xs.f)(ss, ts, ks, {
          keepTransforms: Es,
          backFaceCulling: !1
        }).then(Xs.g, (ss => {
          throw Ss.delete(Ps), ss
        })), Ss.set(Ps, Os)), Os
      }(ss, Cs).then((ss => ({
        attachment: Cs,
        nodes: ss
      })), (ss => (console.error(`Mob preview: could not load ${Cs.modelGlb}`, ss), null)))));
      return Promise.all(ts).then((ss => ss.filter((ss => null !== ss))))
    }
    var ns = ts(41238),
      vs = ts(41218),
      ls = ts(40873),
      Vs = ts(40685);
    ts(44649), ts(44041), ts(44658);
    const Gs = 22,
      as = 13,
      Fs = Math.PI - Math.PI / 16,
      Bs = 6,
      bs = Math.PI / 4;
    let cs = null;
    const Ks = {},
      Rs = new Map;

    function Ls() {
      if (null !== cs) return cs;
      const ss = document.createElement("canvas");
      ss.classList.add("MobPreviewCanvas");
      const Cs = new ks.d(ss, !0, {
        preserveDrawingBuffer: !0
      });
      Cs.hOs = (0, ws.e)().CD.engine.hOs;
      const ts = new os.e(Cs);
      ts.clearColor = new Ps.d(0, 0, 0, 0), ts.ambientColor = new Ps.Color3(1, 1, 1);
      const hs = new Es.c("aM", Math.PI / 2, Math.PI / 2, Gs, Os.pH.Zero(), ts),
        ps = new zs.d("light", new Os.pH(-.1, 1, -.3), ts);
      return ps.diffuse = new Ps.Color3(1, 1, 1), ps.specular = new Ps.Color3(1, 1, 1), ps.groundColor = new Ps.Color3(.5, .5, .5), cs = {
        engine: Cs,
        fT: ts,
        canvas: ss,
        camera: hs
      }, cs
    }

    function gs(ss) {
      return Ks[ss] ??= (0, Ts.n)(ss, Ls().fT, !0).catch((Cs => {
        throw delete Ks[ss], Cs
      })), Ks[ss]
    }

    function Us(ss) {
      let Cs = Rs.get(ss);
      return Cs || (Cs = ls.s[ss].loadModel(Ls().fT, !1).then((ss => (ss.wG(!1), ss)), (Cs => {
        throw Rs.delete(ss), Cs
      })), Rs.set(ss, Cs)), Cs
    }

    function ys() {
      return 2 * Gs * Math.tan(Ls().camera.fov / 2)
    }

    function Ws(ss) {
      var Cs, ts, ks;
      let {
        mobType: os,
        variation: Es,
        animation: Ps
      } = ss, zs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, As = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Ss = null !== (Cs = null === zs || void 0 === zs ? void 0 : zs.size) && void 0 !== Cs ? Cs : 1,
        Gs = null !== (ts = null === zs || void 0 === zs ? void 0 : zs.cosmetics) && void 0 !== ts ? ts : [],
        Bs = null !== (ks = null === zs || void 0 === zs ? void 0 : zs.uF) && void 0 !== ks ? ks : null;
      let bs = !1,
        cs = null,
        Ks = null;
      const {
        engine: Rs,
        fT: Ws
      } = Ls(), is = Ws.onBeforeRenderObservable.add((() => {
        var ss;
        null === (ss = Ks) || void 0 === ss || ss.render(Rs.getDeltaTime())
      })), rs = null === Bs ? null : Us(Bs).catch((ss => (console.error(`Mob preview: could not load ${Bs}`, ss), null)));
      return Promise.all([gs(os), rs, us(Ls().fT, Gs)]).then((ss => {
        var Cs, ts, ks, us;
        let [Rs, gs, Us] = ss;
        if (bs) return;
        const Ws = (0, ws.e)().CD.oN,
          {
            hitBoxDimensions: is
          } = (0, ps.f)(os),
          rs = as / Math.max(is.height, is.width);
        if (cs = (0, Ts.g)(os, rs * Ss, !0, !0), Ws.setPosition(cs, As, -is.height * rs / 2 + (null !== (Cs = null === zs || void 0 === zs ? void 0 : zs.lift) && void 0 !== Cs ? Cs : 0) * ys(), 0), Ws.setRotationEulerY(cs, Fs), Rs.meshApi instanceof vs.e && Gs.length > 0) {
          for (const [ss, Cs] of Gs) Rs.meshApi.updatePlayerCosmetic(null, cs, ss, Cs, !0);
          ! function(ss, Cs) {
            const ts = (0, ws.e)().CD.oN;
            for (const {
                attachment: Es,
                nodes: Ps
              }
              of ss) {
              const ss = Ps.get(Es.modelNode);
              if (!ss) {
                console.error(`Mob preview: attachment node ${Es.modelNode} not found in ${Es.modelGlb}`);
                continue
              }
              let Os = null;
              try {
                Os = (0, Ms.b)(ss, `${ss.name}Worn`), (0, Xs.o)(Os, Es, ts, Cs)
              } catch (os) {
                var ks;
                console.error(`Mob preview: could not wear ${Es.modelNode} of ${Es.modelGlb}`, os), null === (ks = Os) || void 0 === ks || ks.dispose()
              }
            }
          }(Us, cs)
        } else Rs.meshApi.updateVariation(cs, os, null !== Es && void 0 !== Es ? Es : "default");
        null !== Bs && null !== gs && function(ss, Cs, ts, ks) {
          var os;
          const Es = ls.s[ss],
            Ps = (0, fs.k)();
          (0, fs.c)(Es, null === (os = (0, ns.e)(ts).meshMetadata.heldItemPositionParams) || void 0 === os ? void 0 : os.itemOffset, Ps);
          const zs = Vs.e * Ps.jx.y,
            ps = Ps.usesQuaternion ? Ps.quaternion : Os.Quaternion.FromEulerVector(Ps.rotation),
            xs = new hs.c(`${Cs.name}Hand`, Ls().fT);
          xs.position.UW((0, Hs.e)(Ps.position, ps, zs, Es.heldModelOffsetY())), xs.rotationQuaternion = ps, xs.jx.set(Ps.jx.x, zs, Ps.jx.z), Cs.clone(`${Cs.name}Held`, xs).wG(!0);
          const Ds = (0, ws.e)().CD.oN;
          Ds.attachTransformNode(xs, ks, Ds.getNamedNode(ks, "ArmRightMesh"))
        }(Bs, gs, os, cs), Ws.set(cs, "aOpacity", 1);
        const Zs = null !== (ts = (0, ns.e)(os).meshMetadata.lifeformTypeForModelOverride) && void 0 !== ts ? ts : os;
        Ks = new qs.AnimatorState, Ks.thinInstMgr = Ws, Ks.zN = cs, Ks.XPs = Ws.RPs(cs, 0), Ks.modelLifeformType = Zs, Ks.nodeNameAliases = null !== (ks = null === (us = (0, xs.b)(Zs)) || void 0 === us ? void 0 : us.nodeNameAliases) && void 0 !== ks ? ks : null, Ks.startAnimation(Ps, Ds.c.Movement)
      })).catch((ss => {
        console.error(`Mob preview: could not load ${os}`, ss)
      })), () => {
        bs = !0, Ws.onBeforeRenderObservable.remove(is), null !== cs && (0, ws.e)().CD.oN.delete(cs)
      }
    }

    function is(ss, Cs) {
      return Ws({
        mobType: "NPC",
        variation: null,
        animation: ss.animation
      }, ss, Cs)
    }

    function rs(ss) {
      let {
        mobType: Cs,
        variation: ts,
        metaInfo: ks,
        tamed: os
      } = ss, Es = !1, Ps = null, Os = 0;
      const zs = (0, ws.e)(),
        hs = zs.CD.oN,
        ps = ss => {
          Os += bs * (ss / 1e3) % (2 * Math.PI), hs.setRotationEulerY(Ps, Os)
        };
      return gs(Cs).then((ss => {
        if (Es) return;
        Ps = (0, Ts.g)(Cs, Bs, !0, !0), hs.setPosition(Ps, 0, -Bs, 0), ss.meshApi.updateVariation(Ps, Cs, ts);
        const Os = {
          wool: "Sheared" !== ks,
          saddle: "Saddled" === ks,
          antlers: "Antlers" === ks,
          collar: os
        };
        for (const [Cs, ts] of Object.entries(Os)) hs.hasGroup(Ps, Cs) && ss.meshApi.setMeshGroupVisibility(Ps, Cs, ts);
        hs.set(Ps, "aOpacity", 1), zs.on("renderTickBegin", ps)
      })).catch((ss => {
        console.error(`Pet preview: could not load ${Cs}`, ss)
      })), () => {
        Es = !0, zs.off("renderTickBegin", ps), null !== Ps && hs.delete(Ps)
      }
    }
    class Zs {
      constructor(ss, Cs) {
        this.place = Cs, this.remove = null;
        const {
          engine: ts,
          fT: ks,
          canvas: os
        } = Ls();
        ss.appendChild(os), ts.resize(), ts.runRenderLoop((() => {
          ks.render()
        }))
      }
      show(ss) {
        var Cs;
        null === (Cs = this.remove) || void 0 === Cs || Cs.call(this), this.remove = this.place(ss)
      }
      resize(ss, Cs) {
        const {
          engine: ts,
          canvas: ks
        } = Ls();
        ks.width = ss, ks.height = Cs, ts.resize()
      }
      close() {
        var ss;
        Ls().engine.stopRenderLoop(), null === (ss = this.remove) || void 0 === ss || ss.call(this), this.remove = null
      }
    }
    class Qs {
      constructor(ss) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new Zs(ss, (() => () => {}))
      }
      show(ss) {
        ss.figures !== this.view.figures && this.preload(ss.figures), this.view = ss, this.place()
      }
      resize(ss, Cs) {
        this.preview.resize(ss, Cs), this.aspect = ss / Cs, this.place()
      }
      close() {
        this.preview.close();
        for (const ss of this.placed) null === ss || void 0 === ss || ss.remove();
        this.placed = []
      }
      preload(ss) {
        const Cs = () => {};
        gs("NPC").catch(Cs);
        for (const {
            uF: ts,
            cosmetics: ks
          }
          of ss) null !== ts && Us(ts).catch(Cs), us(Ls().fT, ks).catch(Cs)
      }
      place() {
        const {
          figures: ss,
          shown: Cs
        } = this.view, ts = ss.map(((ts, ks) => {
          var os;
          const Es = null !== (os = this.placed[ks]) && void 0 !== os ? os : null;
          if (!Cs[ks]) return null === Es || void 0 === Es || Es.remove(), null;
          const Ps = (Os = (ks + .5) / ss.length, zs = this.aspect, (.5 - Os) * ys() * zs);
          var Os, zs;
          return null !== Es && Es.figure === ts && Es.x === Ps ? Es : (null === Es || void 0 === Es || Es.remove(), {
            figure: ts,
            x: Ps,
            remove: is(ts, Ps)
          })
        }));
        for (const ks of this.placed.slice(ss.length)) null === ks || void 0 === ks || ks.remove();
        this.placed = ts
      }
    }

    function Is(ss) {
      return new Zs(ss, Ws)
    }

    function Ys(ss) {
      return new Qs(ss)
    }

    function ds(ss) {
      return new Zs(ss, rs)
    }
  },
  41988: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ds
    });
    var ks = ts(40287),
      os = ts(40382),
      Es = ts(40370),
      Ps = ts(40304),
      Os = ts(40294);

    function zs(ss) {
      return `\n\t\t\t\t${(0,Os.y)(ss,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Os.D)(ss, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Os.D)(ss, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Os.q)(ss, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function hs(ss, Cs) {
      let ts = (0, Os.Db)(ss, "skele" + (Cs - 1));
      for (let os = Cs - 2; os >= 0; os--) ts = (0, Os.rb)(ss, `boneIdx == ${os}`, (0, Os.Db)(ss, `skele${os}`), ts);
      const ks = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Os.D)(ss,"int","boneIdx",(0,Os.wb)(ss,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Os.D)(ss,"vec3","bone",ts)}\n\t\t\t\t${(0,Os.D)(ss,"vec2","pivot",(0,Os.q)(ss,"vec2","0.0",`${(0,Os.Nb)(ss,"position")}.z`))}\n\t\t\t\t${(0,Os.$)(ss)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${ks}));`:`positionUpdated.yz += ${ks};`}\n\t\t`
    }

    function ps(ss) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Os.q)(ss,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const xs = {
        x: 0,
        y: 0,
        z: 0,
        Vx(ss, Cs) {
          return this.x = ss[Cs], this.y = ss[Cs + 1], this.z = ss[Cs + 2], this
        }
      },
      Ds = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (ss, Cs) => ({
          ...(0, ks.d)("CAPE"),
          BLOXD_CAPE_BONES: `${ss}`,
          BLOXD_CAPE_MAX_Y: (0, os.wb)(Cs)
        }),
        getUniforms(ss) {
          return (0, Es.e)(function(ss) {
            const Cs = [];
            for (let ts = 0; ts < ss; ts++) Cs.push({
              name: `skele${ts}`,
              type: "highp vec3"
            });
            return Cs
          }(this.skeleLen), "vertex", ss)
        },
        bind(ss) {
          for (let Cs = 0; Cs < this.skeleLen; Cs++) ss.updateVector3(`skele${Cs}`, xs.Vx(this.skele, 3 * Cs))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(ss, Cs) {
          return "vertex" !== ss ? null : {
            CUSTOM_VERTEX_DEFINITIONS: zs(Cs),
            CUSTOM_VERTEX_UPDATE_POSITION: hs(Cs, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: ps(Cs)
          }
        }
      };
    (0, Ps.l)(Ds)
  },
  41877: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ps,
      e: () => xs
    });
    var ks = ts(40287),
      os = ts(40370),
      Es = ts(40294),
      Ps = ts(40304);
    const Os = "bloxdTextLodBias",
      zs = [{
        name: Os,
        type: "float"
      }],
      hs = "bloxdTextSample",
      ps = {
        planes: -.5,
        boards: -.5
      },
      xs = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, ks.d)("TEXT_SAMPLER"),
        getUniforms: ss => (0, os.e)(zs, "fragment", ss),
        bind(ss) {
          ss.updateFloat(Os, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(ss, Cs) {
          if ("fragment" !== ss) return null;
          const ts = (0, Es.J)(Cs, `vec4 ${hs}(sampler2D s, vec2 uv, float bias)`, `fn ${hs}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            ks = (0, Es.J)(Cs, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            os = `${(0,Es.T)(Cs,"vDiffuseUV")} + uvOffset`,
            Ps = (0, Es.J)(Cs, `${hs}(diffuseSampler, ${os}, ${(0,Es.Db)(Cs,Os)})`, `${hs}(diffuseSampler, diffuseSamplerSampler, ${os}, ${(0,Es.Db)(Cs,Os)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${ts} {\n\t\t\t\t\t${(0,Es.D)(Cs,"vec4","texel",ks)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Es.q)(Cs,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Es.q)(Cs,"vec3","0.0")}, ${(0,Es.q)(Cs,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Es.F)(Cs)]: `baseColor = ${Ps};`
          }
        }
      };
    (0, Ps.l)(xs)
  },
  44658: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      CapeMaterialPlugin: () => As,
      HueTintMaterialPlugin: () => Ss,
      LifeformMaterialPlugin: () => us,
      OverlayMaterialPlugin: () => ns
    });
    var ks = ts(44663),
      os = ts(41090);
    class Es extends((0, ks.e)(os.b)) {}(0, ks.h)(os.b, Es);
    var Ps = ts(40378);
    class Os extends((0, ks.e)(Ps.f)) {}(0, ks.h)(Ps.f, Os);
    var zs = ts(40915);
    class hs extends((0, ks.e)(zs.e)) {}(0, ks.h)(zs.e, hs);
    var ps = ts(40400),
      xs = ts(43819),
      Ds = ts(40393);
    class qs extends((0, ks.e)(Ds.g)) {
      constructor(ss, Cs, ts) {
        super(ss, Cs, ts), (0, ps.g)(ss)
      }
      dispose(ss) {
        (0, ps.k)(this._material), super.dispose(ss)
      }
    }(0, ks.h)(Ds.g, qs), (0, Ds.k)({
      disableUnusedSpecularTerm: ks.d,
      isLightingDisabled: ss => ss instanceof xs.StandardMaterial && ss.disableLighting
    });
    var fs = ts(41877);
    class Hs extends((0, ks.e)(fs.e)) {}(0, ks.h)(fs.e, Hs);
    var Ts = ts(41988),
      Ms = ts(40285),
      ws = ts(41232),
      Xs = ts(40386);
    class As extends((0, ks.e)(Ts.d)) {}(0, ks.h)(Ts.d, As);
    class Ss extends((0, ks.e)(Ms.d)) {}(0, ks.h)(Ms.d, Ss);
    class us extends((0, ks.e)(ws.p)) {}(0, ks.h)(ws.p, us);
    class ns extends((0, ks.e)(Xs.b)) {}(0, ks.h)(Xs.b, ns)
  },
  11079: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      h: () => Ps,
      i: () => Os,
      l: () => zs
    });
    var ks = ts(14);
    const os = "touchSprintChanged";
    let Es = !0;

    function Ps() {
      return Es
    }

    function Os(ss) {
      ss !== Es && (Es = ss, ks.j.vx(os, ss))
    }

    function zs(ss, Cs) {
      return null !== ss && null !== Cs && ss > Cs
    }
  },
  44663: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => rs,
      e: () => Xs,
      h: () => Ns
    });
    var ks = ts(43819),
      os = ts(44666),
      Es = ts(44707),
      Ps = ts(44674),
      Os = ts(40893),
      zs = ts(40896),
      hs = ts(40899),
      ps = ts(40902),
      xs = ts(40360),
      Ds = ts(40323),
      qs = ts(40328),
      fs = ts(44678),
      Hs = ts(40304),
      Ts = ts(40317),
      Ms = ts(40294);

    function ws(ss, Cs) {
      return Object.assign((function(ss, ts, ks, os) {
        return Cs(this.featureState, ss, ts, ks, os)
      }), {
        Kx: ss
      })
    }

    function Xs(ss) {
      const Cs = class extends fs.b {
          constructor(Cs, ts) {
            const ks = (0, Ts.kb)(Cs),
              os = ks && (0, Ts.z)(ks, ss.name);
            for (var Es = arguments.length, Ps = new Array(Es > 2 ? Es - 2 : 0), Os = 2; Os < Es; Os++) Ps[Os - 2] = arguments[Os];
            super(Cs, ss.name, ss.priority, os ? os.defines : ss.defines(...Ps), !1), this.featureState = void 0, this.featureState = ts, this._pluginManager._addPlugin(this), this._enable(!0), (0, Ts.D)(this._material, ss, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ss.className
          }
          isCompatible(ss) {
            return ss === Ms.d.GLSL || ss === Ms.d.WGSL
          }
        },
        ts = (0, Hs.i)(ss);
      for (const [ks, os] of Object.entries(Hs.b)) {
        const Es = ss[ks];
        if (Es) {
          const ss = ts[ks];
          Object.defineProperty(Cs.prototype, os, {
            value: ws(Es, ss),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Cs
    }
    class As extends(Xs(Os.d)) {}
    var Ss = ts(43406),
      us = ts(44681),
      ns = ts(44683);

    function vs(ss, Cs, ts) {
      return (0, ns.h)(ts, Cs.urls, (() => async function(ss, Cs, ts) {
        const {
          width: ks
        } = ss[0].getSize(), os = ss.map(((ss, ts) => {
          var os;
          const Es = Math.round(ss.getSize().height / ks),
            Ps = null === Cs || void 0 === Cs ? void 0 : Cs[ts];
          return {
            pixels: Ps && Ps.byteLength === ks * ks * Es * 4 ? Ps : null !== (os = ls.get(ss.getInternalTexture())) && void 0 !== os ? os : ss._readPixelsSync(),
            layers: Es
          }
        })), Es = Math.min(ts.zH().getCaps().texture2DArrayMaxLayerCount, 256), Os = (0, ns.e)(os, ks, Es).map((ss => {
          let {
            pixels: Cs,
            layers: os
          } = ss;
          return {
            atlas: new us.c(Cs, ks, ks, os, Ss.d.TEXTUREFORMAT_RGBA, ts, !0, !1, Ps.e.NEAREST_NEAREST_MIPLINEAR),
            layers: os
          }
        }));
        return ss.forEach(((ss, Cs) => {
          const ks = ss.getInternalTexture();
          ls.has(ks) || (! function(ss, Cs) {
            const ts = Cs.createRawTexture(new Uint8Array(4), 1, 1, Ss.d.TEXTUREFORMAT_RGBA, !1, !1, Ps.e.NEAREST_SAMPLINGMODE);
            ss._hardwareTexture.release(), Cs.unbindAllTextures(), ts._swapAndDie(ss, !1)
          }(ks, ts.zH()), ls.set(ks, os[Cs].pixels))
        })), Os
      }(ss, Cs.pixels, ts)))
    }
    const ls = new WeakMap;
    var Vs = ts(40909);
    class Gs extends(Xs(zs.g)) {
      constructor(ss, Cs) {
        super(ss, Cs), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Cs.textures.map((ss => ss.mirror)), Cs.useWebGL2 && !Cs.imagesPerAtlas.length && Cs.textureAtlases.splice(0, Cs.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ss, Cs) => {
          ss.onLoadObservable.add((ss => {
            this.setTextureArrayData(ss, Cs).catch((ss => {
              console.error(`Failed to build the texture arrays, at atlas ${Cs}`, ss)
            }))
          }))
        })), (0, Vs.n)(Cs, ss.shaderLanguage)
      }
      async setTextureArrayData(ss, Cs) {
        const ts = this.featureState,
          {
            width: ks,
            height: os
          } = ss.getSize(),
          Es = this._material.shaderLanguage;
        if (!ts.useWebGL2) return void(0, Vs.i)(this._material, ts, Cs, ks, Math.round(os / ks), Es);
        if (this.loaded.add(Cs), this.loaded.size < this.mirrors.length) return;
        const Ps = await vs(this.mirrors, ts.sources, this._material.JY());
        (0, Vs.e)(this._material, ts, Ps, ks, Es)
      }
    }
    var as = ts(44690),
      Fs = ts(43860),
      Bs = ts(40163),
      bs = ts(44692),
      cs = ts(43967),
      Ks = ts(43852),
      Rs = ts(44637),
      Ls = ts(40556),
      gs = ts(44699);
    class Us extends as.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const ys = {
      Mesh: bs.b,
      TransformNode: Rs.c,
      lx: as.e,
      VertexBuffer: as.h,
      BoundingInfo: Fs.b,
      pH: Bs.pH,
      ArenaBuffer: Us,
      SubMesh: Ks.d,
      VertexData: cs.e,
      MirroredGeometry: gs.e,
      meshFromArrays: gs.i,
      plainMeshFromArrays: gs.j
    };
    (0, Ls.f)(ys);
    var Ws = ts(40400);
    class is extends(Xs(ps.g)) {
      constructor(ss, Cs) {
        if (super(ss, Cs), ss instanceof ks.StandardMaterial && Cs.dirLightCount > 0) {
          const Cs = ss,
            ts = Cs._blockDirtyMechanism;
          Cs._blockDirtyMechanism = !0, ss.disableLighting = !0, Cs._blockDirtyMechanism = ts;
          const ks = (0, Ts.kb)(ss);
          ks && (ks.disableLighting = !0, (0, Ts.ib)(ks))
        }(0, Ws.g)(ss)
      }
      dispose(ss) {
        (0, Ws.k)(this._material), super.dispose(ss)
      }
    }

    function rs(ss, Cs) {
      if (!(Cs instanceof ks.StandardMaterial) || Cs.specularTexture) return;
      const {
        r: ts,
        g: os,
        b: Es
      } = Cs.specularColor;
      0 === ts && 0 === os && 0 === Es && (ss.SPECULARTERM = !1)
    }(0, ps.e)({
      disableUnusedSpecularTerm: rs
    });
    var Zs = ts(40335),
      Qs = ts(40562);
    const Is = new RegExp(`^#define ${hs.b}\\s*$`, "m");
    class Ys extends(Xs(hs.h)) {
      constructor(ss, Cs) {
        super(ss, Cs), this.Nf = !1, Cs.ditherOnlyWhileFading && (Qs.f.add(ss), this.prewarmDitherTwins(ss))
      }
      prewarmDitherTwins(ss) {
        const Cs = new WeakSet;
        ss.onEffectCreatedObservable.add((ts => {
          let {
            effect: ks,
            subMesh: os
          } = ts;
          if (this.featureState.prewarmingDither || Cs.has(ks)) return;
          Cs.add(ks);
          const Es = null === os || void 0 === os ? void 0 : os.getMesh();
          Es && !Is.test(ks.defines) && ss.JY().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Es) || Cs.delete(ks)
          }))
        }))
      }
      prewarmDither(ss) {
        if (this.Nf || ss.gR()) return !1;
        const Cs = new Ks.d(0, 0, 0, 0, 0, ss, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ss, Cs)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Cs.effect
      }
      dispose(ss) {
        this.Nf = !0, super.dispose(ss)
      }
    }
    class ds extends(Xs(xs.b)) {}
    const es = new Map;

    function Ns(ss, Cs) {
      es.set(ss, Cs)
    }
    Ns(Os.d, As), Ns(zs.g, Gs), Ns(hs.h, Ys), Ns(ps.g, is), Ns(xs.b, ds), (0, Ds.c)({
      create: (ss, Cs) => {
        const ts = new ks.StandardMaterial(ss.name, Cs);
        return (0, Zs.o)(ss, ts), ts.detailMap._pluginDefineNames
      },
      write: (ss, Cs, ts) => {
        (0, Zs.W)(ss.mirror, Cs, ts)
      },
      addFeature: (ss, Cs, ts) => {
        const ks = es.get(Cs.feature);
        if (!ks) throw new Error(`${Cs.feature.name} has no plugin class (registerPluginClass)`);
        new ks(ss.mirror, Cs.state, ...ts)
      },
      texture: (ss, Cs, ts) => {
        let {
          url: ks,
          noMipmap: os,
          invertY: Es,
          samplingMode: Os,
          data: zs,
          sets: hs
        } = ts;
        if (!zs) {
          const ts = new Ps.e(ks, Cs, os, Es, Os);
          return Object.assign(ts, hs), void(0, qs.L)(ss, ts)
        }
        const ps = {},
          xs = new Promise(((ss, Cs) => {
            ps.onLoad = ss, ps.onError = (ss, ts) => {
              Cs(new Error(`${zs.context}: ${(null===ts||void 0===ts?void 0:ts.message)||ss||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: Ds,
            bytes: fs,
            label: Hs
          } = zs,
          Ts = {
            noMipmap: os,
            invertY: !1,
            samplingMode: Os,
            ...ps,
            mimeType: Ds,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Ms = new Ps.e(null, Cs, Ts);
        Zs.p.set(Ms, xs), Object.assign(Ms, hs), Ms.updateURL(ks, fs);
        const ws = Ms.getInternalTexture();
        ws && (ws.label = Hs), ss.uvSet = Ms.coordinatesIndex, ss.matrix.set((0, Zs.M)(Ms)), (0, qs.L)(ss, Ms)
      },
      cube: (ss, Cs, ts) => {
        let {
          rootUrl: ks,
          files: Es,
          noMipmap: Os,
          luminance: zs
        } = ts;
        const {
          samplingMode: hs
        } = ss.sampler, ps = hs === (0, qs.z)(Os) ? null : () => {
          (0, Zs.I)(xs, hs)
        }, xs = new os.d(ks, Cs, null, Os, Es, ps, null, (0, qs.y)(zs));
        xs.coordinatesMode = Ps.e.SKYBOX_MODE, (0, qs.L)(ss, xs)
      },
      canvas: (ss, Cs, ts) => {
        let {
          width: ks,
          height: os,
          mipmaps: Os,
          samplingMode: zs,
          hasAlpha: hs = !1,
          wrap: ps = Ps.e.CLAMP_ADDRESSMODE
        } = ts;
        const xs = new Es.b(Cs, {
          width: ks,
          height: os
        }, ss, Os, zs);
        xs.hasAlpha = hs, xs.wrapU = ps, xs.wrapV = ps;
        const Ds = (0, Zs.w)(xs);
        return (0, Zs.A)(Ds, xs), Ds
      }
    })
  },
  44699: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      i: () => xs,
      j: () => Ds
    });
    var ks = ts(44690),
      os = ts(43659),
      Es = ts(43860),
      Ps = ts(43975),
      Os = ts(44692),
      zs = ts(43967),
      hs = ts(40451);
    class ps extends Ps.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ss, Cs) => {
          this.releaseUnlessInstanced(Cs)
        }, this.onLinked = null
      }
      link(ss) {
        var Cs;
        (0, hs.n)(ss), this.model = ss, null === (Cs = this.onLinked) || void 0 === Cs || Cs.call(this, ss)
      }
      relink() {
        this.release();
        const ss = [];
        for (const os of Object.values(this._vertexBuffers))
          if (!os.getIsInstanced()) {
            const {
              byteOffset: Cs,
              byteStride: ts,
              type: ks,
              normalized: Es
            } = os;
            ss.push({
              kind: os.getKind(),
              data: os.getData(),
              offset: Cs,
              stride: ts,
              components: os.getSize(),
              glType: ks,
              isNormalized: Es
            })
          } const Cs = this._indices.length ? this._indices : null,
          {
            minimum: ts,
            maximum: ks
          } = this.extend;
        this.link(new hs.e(ss, Cs, this.getTotalVertices(), new Float64Array(ts.xOs()), new Float64Array(ks.xOs())))
      }
      copy(ss) {
        if (!this.model) return super.copy(ss);
        const Cs = new ps(ss, this.JY()),
          ts = this.DOs(void 0, !0);
        ts && Cs.setIndices(ts);
        let Ps = !1;
        for (const Es in this._vertexBuffers) {
          const ss = this._vertexBuffers[Es],
            ts = ss.getData();
          if (!ts) continue;
          const Os = ss.getSize(),
            {
              type: zs,
              byteOffset: hs,
              byteStride: ps,
              normalized: xs
            } = ss;
          Ps ||= ss.isUpdatable();
          const Ds = ss.getIsInstanced() ? (ts instanceof Array ? 4 * ts.length : ts.byteLength) / ps : this.getTotalVertices(),
            qs = (0, os.r)(ts, Os, zs, hs, ps, Ds, !0),
            fs = {
              updatable: ss.isUpdatable(),
              stride: Os,
              type: zs,
              normalized: xs,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            };
          Cs.setVerticesBuffer(new ks.h(this.zH(), qs, Es, fs), Ds)
        }
        return Cs._updatable = Ps, Cs._boundingInfo = new Es.b(this.extend.minimum, this.extend.maximum), Cs.relink(), Cs
      }
      static mergeMeshes(ss, Cs, ts, ks, os, Es) {
        const zs = ss[0].JY(),
          hs = new Os.b(ss[0].name + "_merged", zs),
          xs = new ps(Ps.b.RandomId(), zs, void 0, !1, hs);
        try {
          if (!Os.b.MergeMeshes(ss, Cs, ts, hs, os, Es)) return hs.dispose(), null
        } catch (Ds) {
          throw hs.dispose(), Ds
        }
        return xs.relink(), hs
      }
      removeVerticesData(ss) {
        this.releaseUnlessInstanced(ss), super.removeVerticesData(ss)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ss) {
        var Cs;
        ss && null !== (Cs = this.getVertexBuffer(ss)) && void 0 !== Cs && Cs.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, hs.v)(this.model), this.model = null)
      }
    }

    function xs(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Os.b(ss, ts);
      const os = (0, hs.j)(Cs),
        {
          positions: Es,
          normals: xs,
          uvs: Ds,
          indices: qs,
          named: fs = {}
        } = Cs,
        Hs = new zs.e;
      Hs.positions = Es, Hs.normals = null !== xs && void 0 !== xs ? xs : null, Hs.uvs = null !== Ds && void 0 !== Ds ? Ds : null, Hs.indices = qs;
      const Ts = new ps(Ps.b.RandomId(), ts, Hs, !1, ks);
      for (const {
          kind: Ps,
          components: Os
        }
        of os.vertexAttributes) Ps in fs && ks.setVerticesData(Ps, fs[Ps], !1, Os);
      return Ts.link(os), ks
    }

    function Ds(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const os = new Os.b(ss, ts),
        {
          positions: Es,
          normals: Ps,
          uvs: hs,
          indices: ps
        } = Cs;
      return Object.assign(new zs.e, {
        positions: Es,
        normals: Ps,
        uvs: hs,
        indices: ps
      }).applyToMesh(os, ks), os
    }
  },
  44683: (ss, Cs, ts) => {
    function ks(ss, Cs, ts) {
      const ks = Cs * Cs * 4,
        os = ss[0].layers,
        Es = os * (ss.length - 1) + ss[ss.length - 1].layers,
        Ps = new Uint8Array(Es * ks);
      ss.forEach(((Cs, ts) => {
        const Es = ts + 1 < ss.length ? Math.min(Cs.layers, os) : Cs.layers;
        Ps.set(new Uint8Array(Cs.pixels.buffer, Cs.pixels.byteOffset, Es * ks), ts * os * ks)
      }));
      const Os = Math.max(1, Math.min(Es, ts || Es));
      if (Os === Es) return [{
        pixels: Ps,
        layers: Es
      }];
      const zs = [];
      for (let hs = 0; hs < Es; hs += Os) {
        const ss = Math.min(Es, hs + Os);
        zs.push({
          pixels: Ps.slice(hs * ks, ss * ks),
          layers: ss - hs
        })
      }
      return zs
    }
    ts.d(Cs, {
      e: () => ks,
      h: () => Es
    });
    const os = new WeakMap;

    function Es(ss, Cs, ts) {
      var ks, Es;
      const Ps = null !== (ks = os.get(ss)) && void 0 !== ks ? ks : new Map;
      os.set(ss, Ps);
      const Os = null !== (Es = Ps.get(Cs[0])) && void 0 !== Es ? Es : [];
      Ps.set(Cs[0], Os);
      const zs = Os.find((ss => ss.urls.length === Cs.length && ss.urls.every(((ss, ts) => ss === Cs[ts]))));
      if (zs) return zs.built;
      const hs = {
        urls: [...Cs],
        built: ts()
      };
      return Os.push(hs), hs.built.catch((() => {
        Os.splice(Os.indexOf(hs), 1)
      })), hs.built
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);