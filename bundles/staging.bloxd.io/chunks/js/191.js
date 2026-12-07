export const id = 191;
export const ids = [191];
export const modules = {
  45188: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ix,
      h: () => ax,
      j: () => Nx,
      m: () => wx,
      n: () => lx
    });
    var Zx = gx(462),
      Px = gx(2935),
      Ux = gx(142),
      bx = gx(40660),
      Fx = gx(40893),
      fx = gx(40750),
      zx = gx(41132);
    class kx {
      constructor(xx, px) {
        this.pose = xx, this.nodes = void 0, this.nodes = xx.boneNames.map((xx => px.get(xx)))
      }
      get lengthSeconds() {
        return this.pose.clip.lengthSeconds
      }
      write(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.pose.pose(xx, px), (0, zx.o)(this.pose, this.nodes)
      }
    }

    function sx(xx) {
      xx.unfreezeWorldMatrix();
      for (const px of xx.getChildren()) sx(px)
    }
    async function ax(xx, px, gx, Zx) {
      let {
        keepTransforms: Px,
        backFaceCulling: Ux
      } = Zx;
      const bx = await (0, fx.l)(px, xx),
        Fx = (0, fx.d)(null !== gx && void 0 !== gx ? gx : px, xx, void 0, Ux);
      (0, fx.m)(bx, Fx, {
        keepTransforms: Px,
        backFaceCulling: Ux,
        onProcessedMesh: px => {
          xx.Ibx(px, !1), px.isVisible = !1
        }
      });
      for (const fx of bx.rootNodes) sx(fx);
      return bx
    }

    function wx(xx, px) {
      for (const gx of [xx, ...xx.getChildMeshes()]) "isVisible" in gx && (gx.isVisible = px)
    }

    function Nx(xx) {
      const px = new Map;
      for (const gx of xx.getNodes()) px.set(gx.name, gx);
      return px
    }

    function lx(xx, px, gx, Zx) {
      wx(xx, !0), (0, fx.p)(xx, px.overlayColour), gx.attachTransformNode(xx, Zx, gx.getNamedNode(Zx, px.destNode))
    }
    class Ix {
      constructor(xx, px, gx) {
        this.Rl = xx, this.thinInstMgr = px, this.vG = gx, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(xx) {
        const {
          modelGlb: px,
          texture: gx,
          animation: Zx
        } = xx, Px = (0, fx.h)(px, gx);
        return Px in this.modelCache || (this.modelCache[Px] = (async () => {
          try {
            const Px = Nx(await ax(this.Rl, px, gx, (0, Fx.c)(xx))),
              Ux = void 0 === Zx ? null : (0, zx.j)(Zx, (xx => {
                const px = Px.get(xx);
                return px ? (0, zx.i)(px) : null
              }));
            return {
              nodesByName: Px,
              bones: null === Ux ? null : new kx(Ux, Px)
            }
          } catch (Ux) {
            throw delete this.modelCache[Px], console.error(`Failed to load preview attachment ${Px}:`, Ux), Ux
          }
        })()), this.modelCache[Px]
      }
      async update(xx, px) {
        var gx;
        const {
          thinInstMgr: Ux,
          vG: bx
        } = this;
        this.cosmeticNames[xx] = px;
        const Fx = this.attachmentsByType[xx];
        if (Fx)
          for (const {
              mesh: Px,
              destNode: zx,
              bones: kx,
              walkPosed: sx
            }
            of Fx) {
            null !== kx && (0, Zx.nb)(this.shownBones, kx), null === sx || void 0 === sx || sx.write(0, 0), wx(Px, !1);
            const xx = Ux.getNamedNode(bx, zx);
            Ux.detachTransformNodeIfFound(Px, bx, xx)
          }
        this.attachmentsByType[xx] = [];
        const fx = (0, Px.l)(xx, px);
        if (null !== fx && void 0 !== fx && null !== (gx = fx.attachments) && void 0 !== gx && gx.length)
          for (const Zx of fx.attachments) {
            let gx;
            try {
              gx = await this.loadModel(Zx)
            } catch {
              continue
            }
            if (this.cosmeticNames[xx] !== px) return;
            const Px = gx.nodesByName.get(Zx.modelNode);
            Px ? (lx(Px, Zx, Ux, bx), this.attachmentsByType[xx].push({
              mesh: Px,
              modelGlb: Zx.modelGlb,
              destNode: Zx.destNode,
              nodesByName: gx.nodesByName,
              bones: gx.bones,
              walkBones: new Map,
              walkPosed: null
            }), null !== gx.bones && this.shownBones.push(gx.bones)) : console.error(`Preview attachment node ${Zx.modelNode} not found in ${Zx.modelGlb}`)
          }
      }
      writeWalk(xx, px, gx) {
        for (const Zx in this.attachmentsByType)
          for (const Px of this.attachmentsByType[Zx]) {
            const Zx = null === Px.bones ? (0, Ux.d)(xx.attachmentClips, Px.modelGlb) : void 0,
              bx = void 0 === Zx ? null : cx(Px, Zx);
            null !== bx && (bx.write(px * bx.lengthSeconds, gx), Px.walkPosed = 0 === gx ? null : bx)
          }
      }
      writePoses(xx) {
        for (const px of this.shownBones) px.write(xx)
      }
    }

    function cx(xx, px) {
      let gx = xx.walkBones.get(px);
      if (void 0 === gx) {
        const {
          nodesByName: Zx
        } = xx, Px = (0, zx.j)(px, (xx => {
          const px = Zx.get(xx);
          return px ? (px.rotationQuaternion ??= bx.Quaternion.FromEulerVector(px.rotation), (0, zx.i)(px)) : null
        }));
        gx = null === Px ? null : new kx(Px, Zx), xx.walkBones.set(px, gx)
      }
      return gx
    }
  },
  45152: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      openMobLineupPreview: () => rx,
      openMobPreview: () => ix,
      openPetPreview: () => mx
    });
    var Zx = gx(43953),
      Px = gx(44206),
      Ux = gx(45161),
      bx = gx(40777),
      Fx = gx(40660),
      fx = gx(44353),
      zx = gx(45179),
      kx = gx(42111),
      sx = gx(40746),
      ax = gx(40724),
      wx = gx(40656),
      Nx = gx(42002),
      lx = gx(41998),
      Ix = gx(41729),
      cx = gx(40893),
      vx = gx(40750),
      dx = gx(3009),
      Yx = gx(45188),
      qx = gx(2935);
    const hx = new Map;

    function nx(xx, px) {
      const gx = function(xx) {
        return xx.flatMap((xx => {
          var px;
          let [gx, Zx] = xx;
          const Px = void 0 === Zx || null === (px = (0, qx.l)(gx, Zx)) || void 0 === px ? void 0 : px.attachments;
          return null !== Px && void 0 !== Px ? Px : []
        }))
      }(px).map((px => function(xx, px) {
        const {
          modelGlb: gx,
          texture: Zx
        } = px, Px = (0, cx.c)(px), Ux = `${(0,vx.h)(gx,Zx)}|${Px.keepTransforms}`;
        let bx = hx.get(Ux);
        return bx || (bx = (0, Yx.h)(xx, gx, Zx, Px).then(Yx.j, (xx => {
          throw hx.delete(Ux), xx
        })), hx.set(Ux, bx)), bx
      }(xx, px).then((xx => ({
        attachment: px,
        nodes: xx
      })), (xx => (console.error(`Mob preview: could not load ${px.modelGlb}`, xx), null)))));
      return Promise.all(gx).then((xx => xx.filter((xx => null !== xx))))
    }
    var ox = gx(41781),
      Lx = gx(41749),
      Tx = gx(41404),
      Cx = gx(41227);
    gx(45191), gx(44574), gx(45194);
    const Hx = 22,
      Bx = 13,
      ex = Math.PI - Math.PI / 16,
      Xx = 6,
      yx = Math.PI / 4;
    let Dx = null;
    const Jx = {},
      Qx = new Map;

    function Kx() {
      if (null !== Dx) return Dx;
      const xx = document.createElement("canvas");
      xx.classList.add("MobPreviewCanvas");
      const px = new Zx.c(xx, !0, {
        preserveDrawingBuffer: !0
      });
      px.cbx = (0, dx.g)().Ts.engine.cbx;
      const gx = new Px.c(px);
      gx.clearColor = new bx.b(0, 0, 0, 0), gx.ambientColor = new bx.Color3(1, 1, 1);
      const zx = new Ux.b("Ic", Math.PI / 2, Math.PI / 2, Hx, Fx.rN.Zero(), gx),
        kx = new fx.d("light", new Fx.rN(-.1, 1, -.3), gx);
      return kx.diffuse = new bx.Color3(1, 1, 1), kx.specular = new bx.Color3(1, 1, 1), kx.groundColor = new bx.Color3(.5, .5, .5), Dx = {
        engine: px,
        Rl: gx,
        canvas: xx,
        camera: zx
      }, Dx
    }

    function Wx(xx) {
      return Jx[xx] ??= (0, Ix.w)(xx, Kx().Rl, !0).catch((px => {
        throw delete Jx[xx], px
      })), Jx[xx]
    }

    function tx(xx) {
      let px = Qx.get(xx);
      return px || (px = Tx.v[xx].loadModel(Kx().Rl, !1).then((xx => (xx.pT(!1), xx)), (px => {
        throw Qx.delete(xx), px
      })), Qx.set(xx, px)), px
    }

    function Ox() {
      return 2 * Hx * Math.tan(Kx().camera.fov / 2)
    }

    function Vx(xx) {
      var px, gx, Zx;
      let {
        mobType: Px,
        variation: Ux,
        animation: bx
      } = xx, fx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, cx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const qx = null !== (px = null === fx || void 0 === fx ? void 0 : fx.size) && void 0 !== px ? px : 1,
        hx = null !== (gx = null === fx || void 0 === fx ? void 0 : fx.cosmetics) && void 0 !== gx ? gx : [],
        Hx = null !== (Zx = null === fx || void 0 === fx ? void 0 : fx.WC) && void 0 !== Zx ? Zx : null;
      let Xx = !1,
        yx = null,
        Dx = null;
      const {
        engine: Jx,
        Rl: Qx
      } = Kx(), Vx = Qx.onBeforeRenderObservable.add((() => {
        var xx;
        null === (xx = Dx) || void 0 === xx || xx.render(Jx.getDeltaTime())
      })), Mx = null === Hx ? null : tx(Hx).catch((xx => (console.error(`Mob preview: could not load ${Hx}`, xx), null)));
      return Promise.all([Wx(Px), Mx, nx(Kx().Rl, hx)]).then((xx => {
        var px, gx, Zx, nx;
        let [Jx, Qx, Wx] = xx;
        if (Xx) return;
        const tx = (0, dx.g)().Ts.lG,
          {
            hitBoxDimensions: Vx
          } = (0, kx.g)(Px),
          Mx = Bx / Math.max(Vx.height, Vx.width);
        if (yx = (0, Ix.m)(Px, Mx * qx, !0, !0), tx.setPosition(yx, cx, -Vx.height * Mx / 2 + (null !== (px = null === fx || void 0 === fx ? void 0 : fx.lift) && void 0 !== px ? px : 0) * Ox(), 0), tx.setRotationEulerY(yx, ex), Jx.meshApi instanceof Lx.c && hx.length > 0) {
          for (const [xx, px] of hx) Jx.meshApi.updatePlayerCosmetic(null, yx, xx, px, !0);
          ! function(xx, px) {
            const gx = (0, dx.g)().Ts.lG;
            for (const {
                attachment: Ux,
                nodes: bx
              }
              of xx) {
              const xx = bx.get(Ux.modelNode);
              if (!xx) {
                console.error(`Mob preview: attachment node ${Ux.modelNode} not found in ${Ux.modelGlb}`);
                continue
              }
              let Fx = null;
              try {
                Fx = (0, vx.b)(xx, `${xx.name}Worn`), (0, Yx.n)(Fx, Ux, gx, px)
              } catch (Px) {
                var Zx;
                console.error(`Mob preview: could not wear ${Ux.modelNode} of ${Ux.modelGlb}`, Px), null === (Zx = Fx) || void 0 === Zx || Zx.dispose()
              }
            }
          }(Wx, yx)
        } else Jx.meshApi.updateVariation(yx, Px, null !== Ux && void 0 !== Ux ? Ux : "default");
        null !== Hx && null !== Qx && function(xx, px, gx, Zx) {
          var Px;
          const Ux = Tx.v[xx],
            bx = (0, Nx.m)();
          (0, Nx.h)(Ux, null === (Px = (0, ox.b)(gx).meshMetadata.heldItemPositionParams) || void 0 === Px ? void 0 : Px.itemOffset, bx);
          const fx = Cx.c * bx.os.y,
            kx = bx.usesQuaternion ? bx.quaternion : Fx.Quaternion.FromEulerVector(bx.rotation),
            sx = new zx.d(`${px.name}Hand`, Kx().Rl);
          sx.position.iJ((0, lx.d)(bx.position, kx, fx, Ux.heldModelOffsetY())), sx.rotationQuaternion = kx, sx.os.set(bx.os.x, fx, bx.os.z), px.clone(`${px.name}Held`, sx).pT(!0);
          const ax = (0, dx.g)().Ts.lG;
          ax.attachTransformNode(sx, Zx, ax.getNamedNode(Zx, "ArmRightMesh"))
        }(Hx, Qx, Px, yx), tx.set(yx, "aOpacity", 1);
        const Gx = null !== (gx = (0, ox.b)(Px).meshMetadata.lifeformTypeForModelOverride) && void 0 !== gx ? gx : Px;
        Dx = new wx.AnimatorState, Dx.thinInstMgr = tx, Dx.vG = yx, Dx.CUx = tx.VUx(yx, 0), Dx.modelLifeformType = Gx, Dx.nodeNameAliases = null !== (Zx = null === (nx = (0, sx.e)(Gx)) || void 0 === nx ? void 0 : nx.nodeNameAliases) && void 0 !== Zx ? Zx : null, Dx.startAnimation(bx, ax.g.Movement)
      })).catch((xx => {
        console.error(`Mob preview: could not load ${Px}`, xx)
      })), () => {
        Xx = !0, Qx.onBeforeRenderObservable.remove(Vx), null !== yx && (0, dx.g)().Ts.lG.delete(yx)
      }
    }

    function Mx(xx, px) {
      return Vx({
        mobType: "NPC",
        variation: null,
        animation: xx.animation
      }, xx, px)
    }

    function Gx(xx) {
      let {
        mobType: px,
        variation: gx,
        metaInfo: Zx,
        tamed: Px
      } = xx, Ux = !1, bx = null, Fx = 0;
      const fx = (0, dx.g)(),
        zx = fx.Ts.lG,
        kx = xx => {
          Fx += yx * (xx / 1e3) % (2 * Math.PI), zx.setRotationEulerY(bx, Fx)
        };
      return Wx(px).then((xx => {
        if (Ux) return;
        bx = (0, Ix.m)(px, Xx, !0, !0), zx.setPosition(bx, 0, -Xx, 0), xx.meshApi.updateVariation(bx, px, gx);
        const Fx = {
          wool: "Sheared" !== Zx,
          saddle: "Saddled" === Zx,
          antlers: "Antlers" === Zx,
          collar: Px
        };
        for (const [px, gx] of Object.entries(Fx)) zx.hasGroup(bx, px) && xx.meshApi.setMeshGroupVisibility(bx, px, gx);
        zx.set(bx, "aOpacity", 1), fx.on("renderTickBegin", kx)
      })).catch((xx => {
        console.error(`Pet preview: could not load ${px}`, xx)
      })), () => {
        Ux = !0, fx.off("renderTickBegin", kx), null !== bx && zx.delete(bx)
      }
    }
    class Sx {
      constructor(xx, px) {
        this.place = px, this.remove = null;
        const {
          engine: gx,
          Rl: Zx,
          canvas: Px
        } = Kx();
        xx.appendChild(Px), gx.resize(), gx.runRenderLoop((() => {
          Zx.render()
        }))
      }
      show(xx) {
        var px;
        null === (px = this.remove) || void 0 === px || px.call(this), this.remove = this.place(xx)
      }
      resize(xx, px) {
        const {
          engine: gx,
          canvas: Zx
        } = Kx();
        Zx.width = xx, Zx.height = px, gx.resize()
      }
      close() {
        var xx;
        Kx().engine.stopRenderLoop(), null === (xx = this.remove) || void 0 === xx || xx.call(this), this.remove = null
      }
    }
    class ux {
      constructor(xx) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new Sx(xx, (() => () => {}))
      }
      show(xx) {
        xx.figures !== this.view.figures && this.preload(xx.figures), this.view = xx, this.place()
      }
      resize(xx, px) {
        this.preview.resize(xx, px), this.aspect = xx / px, this.place()
      }
      close() {
        this.preview.close();
        for (const xx of this.placed) null === xx || void 0 === xx || xx.remove();
        this.placed = []
      }
      preload(xx) {
        const px = () => {};
        Wx("NPC").catch(px);
        for (const {
            WC: gx,
            cosmetics: Zx
          }
          of xx) null !== gx && tx(gx).catch(px), nx(Kx().Rl, Zx).catch(px)
      }
      place() {
        const {
          figures: xx,
          shown: px
        } = this.view, gx = xx.map(((gx, Zx) => {
          var Px;
          const Ux = null !== (Px = this.placed[Zx]) && void 0 !== Px ? Px : null;
          if (!px[Zx]) return null === Ux || void 0 === Ux || Ux.remove(), null;
          const bx = (Fx = (Zx + .5) / xx.length, fx = this.aspect, (.5 - Fx) * Ox() * fx);
          var Fx, fx;
          return null !== Ux && Ux.figure === gx && Ux.x === bx ? Ux : (null === Ux || void 0 === Ux || Ux.remove(), {
            figure: gx,
            x: bx,
            remove: Mx(gx, bx)
          })
        }));
        for (const Zx of this.placed.slice(xx.length)) null === Zx || void 0 === Zx || Zx.remove();
        this.placed = gx
      }
    }

    function ix(xx) {
      return new Sx(xx, Vx)
    }

    function rx(xx) {
      return new ux(xx)
    }

    function mx(xx) {
      return new Sx(xx, Gx)
    }
  },
  42529: (xx, px, gx) => {
    gx.d(px, {
      e: () => ax
    });
    var Zx = gx(40787),
      Px = gx(40908),
      Ux = gx(40887),
      bx = gx(40803),
      Fx = gx(40791);

    function fx(xx) {
      return `\n\t\t\t\t${(0,Fx.v)(xx,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Fx.A)(xx, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Fx.A)(xx, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Fx.n)(xx, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function zx(xx, px) {
      let gx = (0, Fx.Cb)(xx, "skele" + (px - 1));
      for (let Px = px - 2; Px >= 0; Px--) gx = (0, Fx.tb)(xx, `boneIdx == ${Px}`, (0, Fx.Cb)(xx, `skele${Px}`), gx);
      const Zx = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Fx.A)(xx,"int","boneIdx",(0,Fx.xb)(xx,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Fx.A)(xx,"vec3","bone",gx)}\n\t\t\t\t${(0,Fx.A)(xx,"vec2","pivot",(0,Fx.n)(xx,"vec2","0.0",`${(0,Fx.Kb)(xx,"position")}.z`))}\n\t\t\t\t${(0,Fx.bb)(xx)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${Zx}));`:`positionUpdated.yz += ${Zx};`}\n\t\t`
    }

    function kx(xx) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Fx.n)(xx,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const sx = {
        x: 0,
        y: 0,
        z: 0,
        ps(xx, px) {
          return this.x = xx[px], this.y = xx[px + 1], this.z = xx[px + 2], this
        }
      },
      ax = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (xx, px) => ({
          ...(0, Zx.b)("CAPE"),
          BLOXD_CAPE_BONES: `${xx}`,
          BLOXD_CAPE_MAX_Y: (0, Px.Cb)(px)
        }),
        getUniforms(xx) {
          return (0, Ux.c)(function(xx) {
            const px = [];
            for (let gx = 0; gx < xx; gx++) px.push({
              name: `skele${gx}`,
              type: "highp vec3"
            });
            return px
          }(this.skeleLen), "vertex", xx)
        },
        bind(xx) {
          for (let px = 0; px < this.skeleLen; px++) xx.updateVector3(`skele${px}`, sx.ps(this.skele, 3 * px))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(xx, px) {
          return "vertex" !== xx ? null : {
            CUSTOM_VERTEX_DEFINITIONS: fx(px),
            CUSTOM_VERTEX_UPDATE_POSITION: zx(px, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: kx(px)
          }
        }
      };
    (0, bx.k)(ax)
  },
  42416: (xx, px, gx) => {
    gx.d(px, {
      b: () => kx,
      d: () => sx
    });
    var Zx = gx(40787),
      Px = gx(40887),
      Ux = gx(40791),
      bx = gx(40803);
    const Fx = "bloxdTextLodBias",
      fx = [{
        name: Fx,
        type: "float"
      }],
      zx = "bloxdTextSample",
      kx = {
        planes: -.5,
        boards: -.5
      },
      sx = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, Zx.b)("TEXT_SAMPLER"),
        getUniforms: xx => (0, Px.c)(fx, "fragment", xx),
        bind(xx) {
          xx.updateFloat(Fx, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(xx, px) {
          if ("fragment" !== xx) return null;
          const gx = (0, Ux.K)(px, `vec4 ${zx}(sampler2D s, vec2 uv, float bias)`, `fn ${zx}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            Zx = (0, Ux.K)(px, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            Px = `${(0,Ux.W)(px,"vDiffuseUV")} + uvOffset`,
            bx = (0, Ux.K)(px, `${zx}(diffuseSampler, ${Px}, ${(0,Ux.Cb)(px,Fx)})`, `${zx}(diffuseSampler, diffuseSamplerSampler, ${Px}, ${(0,Ux.Cb)(px,Fx)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${gx} {\n\t\t\t\t\t${(0,Ux.A)(px,"vec4","texel",Zx)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Ux.n)(px,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Ux.n)(px,"vec3","0.0")}, ${(0,Ux.n)(px,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Ux.E)(px)]: `baseColor = ${bx};`
          }
        }
      };
    (0, bx.k)(sx)
  },
  45194: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      CapeMaterialPlugin: () => Yx,
      HueTintMaterialPlugin: () => qx,
      LifeformMaterialPlugin: () => hx,
      OverlayMaterialPlugin: () => nx
    });
    var Zx = gx(45202),
      Px = gx(41641);
    class Ux extends((0, Zx.c)(Px.c)) {}(0, Zx.e)(Px.c, Ux);
    var bx = gx(40900);
    class Fx extends((0, Zx.c)(bx.f)) {}(0, Zx.e)(bx.f, Fx);
    var fx = gx(41465);
    class zx extends((0, Zx.c)(fx.f)) {}(0, Zx.e)(fx.f, zx);
    var kx = gx(40926),
      sx = gx(44367),
      ax = gx(40919);
    class wx extends((0, Zx.c)(ax.f)) {
      constructor(xx, px, gx) {
        super(xx, px, gx), (0, kx.k)(xx)
      }
      dispose(xx) {
        (0, kx.n)(this._material), super.dispose(xx)
      }
    }(0, Zx.e)(ax.f, wx), (0, ax.g)({
      disableUnusedSpecularTerm: Zx.b,
      isLightingDisabled: xx => xx instanceof sx.StandardMaterial && xx.disableLighting
    });
    var Nx = gx(42416);
    class lx extends((0, Zx.c)(Nx.d)) {}(0, Zx.e)(Nx.d, lx);
    var Ix = gx(42529),
      cx = gx(40785),
      vx = gx(41759),
      dx = gx(40911);
    class Yx extends((0, Zx.c)(Ix.e)) {}(0, Zx.e)(Ix.e, Yx);
    class qx extends((0, Zx.c)(cx.b)) {}(0, Zx.e)(cx.b, qx);
    class hx extends((0, Zx.c)(vx.l)) {}(0, Zx.e)(vx.l, hx);
    class nx extends((0, Zx.c)(dx.b)) {}(0, Zx.e)(dx.b, nx)
  },
  11221: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      d: () => bx,
      g: () => Fx,
      j: () => fx
    });
    var Zx = gx(32);
    const Px = "touchSprintChanged";
    let Ux = !0;

    function bx() {
      return Ux
    }

    function Fx(xx) {
      xx !== Ux && (Ux = xx, Zx.m.Ak(Px, xx))
    }

    function fx(xx, px) {
      return null !== xx && null !== px && xx > px
    }
  },
  45202: (xx, px, gx) => {
    gx.d(px, {
      b: () => Mx,
      c: () => dx,
      e: () => Ex
    });
    var Zx = gx(44367),
      Px = gx(45208),
      Ux = gx(45262),
      bx = gx(45213),
      Fx = gx(41434),
      fx = gx(41442),
      zx = gx(41447),
      kx = gx(41455),
      sx = gx(40881),
      ax = gx(40833),
      wx = gx(40835),
      Nx = gx(45219),
      lx = gx(40803),
      Ix = gx(40822),
      cx = gx(40791);

    function vx(xx, px) {
      return Object.assign((function(xx, gx, Zx, Px) {
        return px(this.featureState, xx, gx, Zx, Px)
      }), {
        bs: xx
      })
    }

    function dx(xx) {
      const px = class extends Nx.d {
          constructor(px, gx) {
            const Zx = (0, Ix.db)(px),
              Px = Zx && (0, Ix.z)(Zx, xx.name);
            for (var Ux = arguments.length, bx = new Array(Ux > 2 ? Ux - 2 : 0), Fx = 2; Fx < Ux; Fx++) bx[Fx - 2] = arguments[Fx];
            super(px, xx.name, xx.priority, Px ? Px.defines : xx.defines(...bx), !1), this.featureState = void 0, this.featureState = gx, this._pluginManager._addPlugin(this), this._enable(!0), (0, Ix.C)(this._material, xx, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return xx.className
          }
          isCompatible(xx) {
            return xx === cx.e.GLSL || xx === cx.e.WGSL
          }
        },
        gx = (0, lx.h)(xx);
      for (const [Zx, Px] of Object.entries(lx.c)) {
        const Ux = xx[Zx];
        if (Ux) {
          const xx = gx[Zx];
          Object.defineProperty(px.prototype, Px, {
            value: vx(Ux, xx),
            writable: !0,
            configurable: !0
          })
        }
      }
      return px
    }
    class Yx extends(dx(Fx.d)) {}
    var qx = gx(43953),
      hx = gx(45228),
      nx = gx(45235);

    function ox(xx, px, gx) {
      return (0, nx.f)(gx, px.urls, (() => async function(xx, px, gx) {
        const {
          width: Zx
        } = xx[0].getSize(), Px = xx.map(((xx, gx) => {
          var Px;
          const Ux = Math.round(xx.getSize().height / Zx),
            bx = null === px || void 0 === px ? void 0 : px[gx];
          return {
            pixels: bx && bx.byteLength === Zx * Zx * Ux * 4 ? bx : null !== (Px = Lx.get(xx.getInternalTexture())) && void 0 !== Px ? Px : xx._readPixelsSync(),
            layers: Ux
          }
        })), Ux = Math.min(gx.uN().getCaps().texture2DArrayMaxLayerCount, 256), Fx = (0, nx.e)(Px, Zx, Ux).map((xx => {
          let {
            pixels: px,
            layers: Px
          } = xx;
          return {
            atlas: new hx.d(px, Zx, Zx, Px, qx.c.TEXTUREFORMAT_RGBA, gx, !0, !1, bx.b.NEAREST_NEAREST_MIPLINEAR),
            layers: Px
          }
        }));
        return xx.forEach(((xx, px) => {
          const Zx = xx.getInternalTexture();
          Lx.has(Zx) || (! function(xx, px) {
            const gx = px.createRawTexture(new Uint8Array(4), 1, 1, qx.c.TEXTUREFORMAT_RGBA, !1, !1, bx.b.NEAREST_SAMPLINGMODE);
            xx._hardwareTexture.release(), px.unbindAllTextures(), gx._swapAndDie(xx, !1)
          }(Zx, gx.uN()), Lx.set(Zx, Px[px].pixels))
        })), Fx
      }(xx, px.pixels, gx)))
    }
    const Lx = new WeakMap;
    var Tx = gx(41460);
    class Cx extends(dx(fx.g)) {
      constructor(xx, px) {
        super(xx, px), this.loaded = new Set, this.mirrors = void 0, this.mirrors = px.textures.map((xx => xx.mirror)), px.useWebGL2 && !px.imagesPerAtlas.length && px.textureAtlases.splice(0, px.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((xx, px) => {
          xx.onLoadObservable.add((xx => {
            this.setTextureArrayData(xx, px).catch((xx => {
              console.error(`Failed to build the texture arrays, at atlas ${px}`, xx)
            }))
          }))
        })), (0, Tx.i)(px, xx.shaderLanguage)
      }
      async setTextureArrayData(xx, px) {
        const gx = this.featureState,
          {
            width: Zx,
            height: Px
          } = xx.getSize(),
          Ux = this._material.shaderLanguage;
        if (!gx.useWebGL2) return void(0, Tx.f)(this._material, gx, px, Zx, Math.round(Px / Zx), Ux);
        if (this.loaded.add(px), this.loaded.size < this.mirrors.length) return;
        const bx = await ox(this.mirrors, gx.sources, this._material.pG());
        (0, Tx.d)(this._material, gx, bx, Zx, Ux)
      }
    }
    var Hx = gx(45242),
      Bx = gx(44403),
      ex = gx(40660),
      Xx = gx(45247),
      yx = gx(44517),
      Dx = gx(44397),
      Jx = gx(45179),
      Qx = gx(41103),
      Kx = gx(45256);
    class Wx extends Hx.d {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const tx = {
      Mesh: Xx.d,
      TransformNode: Jx.d,
      xs: Hx.d,
      VertexBuffer: Hx.g,
      BoundingInfo: Bx.d,
      rN: ex.rN,
      ArenaBuffer: Wx,
      SubMesh: Dx.e,
      VertexData: yx.b,
      MirroredGeometry: Kx.d,
      meshFromArrays: Kx.e,
      plainMeshFromArrays: Kx.g
    };
    (0, Qx.i)(tx);
    var Ox = gx(40926);
    class Vx extends(dx(kx.j)) {
      constructor(xx, px) {
        if (super(xx, px), xx instanceof Zx.StandardMaterial && px.dirLightCount > 0) {
          const px = xx,
            gx = px._blockDirtyMechanism;
          px._blockDirtyMechanism = !0, xx.disableLighting = !0, px._blockDirtyMechanism = gx;
          const Zx = (0, Ix.db)(xx);
          Zx && (Zx.disableLighting = !0, (0, Ix.$)(Zx))
        }(0, Ox.k)(xx)
      }
      dispose(xx) {
        (0, Ox.n)(this._material), super.dispose(xx)
      }
    }

    function Mx(xx, px) {
      if (!(px instanceof Zx.StandardMaterial) || px.specularTexture) return;
      const {
        r: gx,
        g: Px,
        b: Ux
      } = px.specularColor;
      0 === gx && 0 === Px && 0 === Ux && (xx.SPECULARTERM = !1)
    }(0, kx.h)({
      disableUnusedSpecularTerm: Mx
    });
    var Gx = gx(40844),
      Sx = gx(41115);
    const ux = new RegExp(`^#define ${zx.b}\\s*$`, "m");
    class ix extends(dx(zx.g)) {
      constructor(xx, px) {
        super(xx, px), this.DN = !1, px.ditherOnlyWhileFading && (Sx.g.add(xx), this.prewarmDitherTwins(xx))
      }
      prewarmDitherTwins(xx) {
        const px = new WeakSet;
        xx.onEffectCreatedObservable.add((gx => {
          let {
            effect: Zx,
            subMesh: Px
          } = gx;
          if (this.featureState.prewarmingDither || px.has(Zx)) return;
          px.add(Zx);
          const Ux = null === Px || void 0 === Px ? void 0 : Px.getMesh();
          Ux && !ux.test(Zx.defines) && xx.pG().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Ux) || px.delete(Zx)
          }))
        }))
      }
      prewarmDither(xx) {
        if (this.DN || xx.Iy()) return !1;
        const px = new Dx.e(0, 0, 0, 0, 0, xx, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(xx, px)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== px.effect
      }
      dispose(xx) {
        this.DN = !0, super.dispose(xx)
      }
    }
    class rx extends(dx(sx.c)) {}
    const mx = new Map;

    function Ex(xx, px) {
      mx.set(xx, px)
    }
    Ex(Fx.d, Yx), Ex(fx.g, Cx), Ex(zx.g, ix), Ex(kx.j, Vx), Ex(sx.c, rx), (0, ax.d)({
      create: (xx, px) => {
        const gx = new Zx.StandardMaterial(xx.name, px);
        return (0, Gx.p)(xx, gx), gx.detailMap._pluginDefineNames
      },
      write: (xx, px, gx) => {
        (0, Gx.Q)(xx.mirror, px, gx)
      },
      addFeature: (xx, px, gx) => {
        const Zx = mx.get(px.feature);
        if (!Zx) throw new Error(`${px.feature.name} has no plugin class (registerPluginClass)`);
        new Zx(xx.mirror, px.state, ...gx)
      },
      texture: (xx, px, gx) => {
        let {
          url: Zx,
          noMipmap: Px,
          invertY: Ux,
          samplingMode: Fx,
          data: fx,
          sets: zx
        } = gx;
        if (!fx) {
          const gx = new bx.b(Zx, px, Px, Ux, Fx, null, ((xx, px) => {
            (0, wx.Y)(Zx, (0, wx.jb)(xx, px))
          }));
          return Object.assign(gx, zx), void(0, wx.L)(xx, gx)
        }
        const kx = {},
          sx = new Promise(((xx, px) => {
            kx.onLoad = xx, kx.onError = (xx, gx) => {
              px(new Error(`${fx.context}: ${(null===gx||void 0===gx?void 0:gx.message)||xx||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: ax,
            bytes: Nx,
            label: lx
          } = fx,
          Ix = {
            noMipmap: Px,
            invertY: !1,
            samplingMode: Fx,
            ...kx,
            mimeType: ax,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          cx = new bx.b(null, px, Ix);
        Gx.s.set(cx, sx), Object.assign(cx, zx), cx.updateURL(Zx, Nx);
        const vx = cx.getInternalTexture();
        vx && (vx.label = lx), xx.uvSet = cx.coordinatesIndex, xx.matrix.set((0, Gx.J)(cx)), (0, wx.L)(xx, cx)
      },
      cube: (xx, px, gx) => {
        let {
          rootUrl: Zx,
          files: Ux,
          noMipmap: Fx,
          luminance: fx
        } = gx;
        const {
          samplingMode: zx
        } = xx.sampler, kx = zx === (0, wx.A)(Fx) ? null : () => {
          (0, Gx.G)(sx, zx)
        }, sx = new Px.d(Zx, px, null, Fx, Ux, kx, null, (0, wx.w)(fx));
        sx.coordinatesMode = bx.b.SKYBOX_MODE, (0, wx.L)(xx, sx)
      },
      canvas: (xx, px, gx) => {
        let {
          width: Zx,
          height: Px,
          mipmaps: Fx,
          samplingMode: fx,
          hasAlpha: zx = !1,
          wrap: kx = bx.b.CLAMP_ADDRESSMODE
        } = gx;
        const sx = new Ux.c(px, {
          width: Zx,
          height: Px
        }, xx, Fx, fx);
        sx.hasAlpha = zx, sx.wrapU = kx, sx.wrapV = kx;
        const ax = (0, Gx.y)(sx);
        return (0, Gx.z)(ax, sx), ax
      }
    })
  },
  45256: (xx, px, gx) => {
    gx.d(px, {
      d: () => kx,
      e: () => sx,
      g: () => ax
    });
    var Zx = gx(45242),
      Px = gx(44181),
      Ux = gx(44403),
      bx = gx(44521),
      Fx = gx(45247),
      fx = gx(44517),
      zx = gx(40989);
    class kx extends bx.c {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (xx, px) => {
          this.releaseUnlessInstanced(px)
        }, this.onLinked = null
      }
      link(xx) {
        var px;
        (0, zx.n)(xx), this.model = xx, null === (px = this.onLinked) || void 0 === px || px.call(this, xx)
      }
      relink() {
        this.release();
        const xx = [];
        for (const Px of Object.values(this._vertexBuffers))
          if (!Px.getIsInstanced()) {
            const {
              byteOffset: px,
              byteStride: gx,
              type: Zx,
              normalized: Ux
            } = Px;
            xx.push({
              kind: Px.getKind(),
              data: Px.getData(),
              offset: px,
              stride: gx,
              components: Px.getSize(),
              glType: Zx,
              isNormalized: Ux
            })
          } const px = this._indices.length ? this._indices : null,
          {
            minimum: gx,
            maximum: Zx
          } = this.extend;
        this.link(new zx.i(xx, px, this.getTotalVertices(), new Float64Array(gx.dbx()), new Float64Array(Zx.dbx())))
      }
      copy(xx) {
        if (!this.model) return super.copy(xx);
        const px = new kx(xx, this.pG()),
          gx = this.qbx(void 0, !0);
        gx && px.setIndices(gx);
        let bx = !1;
        for (const Ux in this._vertexBuffers) {
          const xx = this._vertexBuffers[Ux],
            gx = xx.getData();
          if (!gx) continue;
          const Fx = xx.getSize(),
            {
              type: fx,
              byteOffset: zx,
              byteStride: kx,
              normalized: sx
            } = xx;
          bx ||= xx.isUpdatable();
          const ax = xx.getIsInstanced() ? (gx instanceof Array ? 4 * gx.length : gx.byteLength) / kx : this.getTotalVertices(),
            wx = (0, Px.p)(gx, Fx, fx, zx, kx, ax, !0),
            Nx = {
              updatable: xx.isUpdatable(),
              stride: Fx,
              type: fx,
              normalized: sx,
              takeBufferOwnership: !0,
              instanced: xx.getIsInstanced()
            };
          px.setVerticesBuffer(new Zx.g(this.uN(), wx, Ux, Nx), ax)
        }
        return px._updatable = bx, px._boundingInfo = new Ux.d(this.extend.minimum, this.extend.maximum), px.relink(), px
      }
      static mergeMeshes(xx, px, gx, Zx, Px, Ux) {
        const fx = xx[0].pG(),
          zx = new Fx.d(xx[0].name + "_merged", fx),
          sx = new kx(bx.c.RandomId(), fx, void 0, !1, zx);
        try {
          if (!Fx.d.MergeMeshes(xx, px, gx, zx, Px, Ux)) return zx.dispose(), null
        } catch (ax) {
          throw zx.dispose(), ax
        }
        return sx.relink(), zx
      }
      removeVerticesData(xx) {
        this.releaseUnlessInstanced(xx), super.removeVerticesData(xx)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(xx) {
        var px;
        xx && null !== (px = this.getVertexBuffer(xx)) && void 0 !== px && px.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, zx.s)(this.model), this.model = null)
      }
    }

    function sx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Fx.d(xx, gx);
      const Px = (0, zx.m)(px),
        {
          positions: Ux,
          normals: sx,
          uvs: ax,
          indices: wx,
          named: Nx = {}
        } = px,
        lx = new fx.b;
      lx.positions = Ux, lx.normals = null !== sx && void 0 !== sx ? sx : null, lx.uvs = null !== ax && void 0 !== ax ? ax : null, lx.indices = wx;
      const Ix = new kx(bx.c.RandomId(), gx, lx, !1, Zx);
      for (const {
          kind: bx,
          components: Fx
        }
        of Px.vertexAttributes) bx in Nx && Zx.setVerticesData(bx, Nx[bx], !1, Fx);
      return Ix.link(Px), Zx
    }

    function ax(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Px = new Fx.d(xx, gx),
        {
          positions: Ux,
          normals: bx,
          uvs: zx,
          indices: kx
        } = px;
      return Object.assign(new fx.b, {
        positions: Ux,
        normals: bx,
        uvs: zx,
        indices: kx
      }).applyToMesh(Px, Zx), Px
    }
  },
  45235: (xx, px, gx) => {
    function Zx(xx, px, gx) {
      const Zx = px * px * 4,
        Px = xx[0].layers,
        Ux = Px * (xx.length - 1) + xx[xx.length - 1].layers,
        bx = new Uint8Array(Ux * Zx);
      xx.forEach(((px, gx) => {
        const Ux = gx + 1 < xx.length ? Math.min(px.layers, Px) : px.layers;
        bx.set(new Uint8Array(px.pixels.buffer, px.pixels.byteOffset, Ux * Zx), gx * Px * Zx)
      }));
      const Fx = Math.max(1, Math.min(Ux, gx || Ux));
      if (Fx === Ux) return [{
        pixels: bx,
        layers: Ux
      }];
      const fx = [];
      for (let zx = 0; zx < Ux; zx += Fx) {
        const xx = Math.min(Ux, zx + Fx);
        fx.push({
          pixels: bx.slice(zx * Zx, xx * Zx),
          layers: xx - zx
        })
      }
      return fx
    }
    gx.d(px, {
      e: () => Zx,
      f: () => Ux
    });
    const Px = new WeakMap;

    function Ux(xx, px, gx) {
      var Zx, Ux;
      const bx = null !== (Zx = Px.get(xx)) && void 0 !== Zx ? Zx : new Map;
      Px.set(xx, bx);
      const Fx = null !== (Ux = bx.get(px[0])) && void 0 !== Ux ? Ux : [];
      bx.set(px[0], Fx);
      const fx = Fx.find((xx => xx.urls.length === px.length && xx.urls.every(((xx, gx) => xx === px[gx]))));
      if (fx) return fx.built;
      const zx = {
        urls: [...px],
        built: gx()
      };
      return Fx.push(zx), zx.built.catch((() => {
        Fx.splice(Fx.indexOf(zx), 1)
      })), zx.built
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);