export const id = 181;
export const ids = [181];
export const modules = {
  43712: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Xx,
      e: () => Sx,
      f: () => ox,
      g: () => Dx,
      k: () => ix
    });
    var rx = Ox(1399),
      Kx = Ox(3316),
      hx = Ox(39515),
      cx = Ox(39892);
    class Jx {
      constructor(xx, Hx) {
        this.pose = xx, this.nodes = void 0, this.nodes = xx.boneNames.map((xx => Hx.get(xx)))
      }
      write(xx) {
        this.pose.pose(xx), (0, cx.q)(this.pose, this.nodes)
      }
    }

    function tx(xx) {
      xx.unfreezeWorldMatrix();
      for (const Hx of xx.getChildren()) tx(Hx)
    }
    async function Sx(xx, Hx, Ox, rx) {
      let {
        keepTransforms: Kx,
        backFaceCulling: cx
      } = rx;
      const Jx = await (0, hx.q)(Hx, xx),
        Sx = (0, hx.i)(null !== Ox && void 0 !== Ox ? Ox : Hx, xx, void 0, cx);
      (0, hx.s)(Jx, Sx, {
        keepTransforms: Kx,
        backFaceCulling: cx,
        onProcessedMesh: Hx => {
          xx.Khx(Hx, !1), Hx.isVisible = !1
        }
      });
      for (const hx of Jx.rootNodes) tx(hx);
      return Jx
    }

    function Dx(xx, Hx) {
      for (const Ox of [xx, ...xx.getChildMeshes()]) "isVisible" in Ox && (Ox.isVisible = Hx)
    }

    function ox(xx) {
      const Hx = new Map;
      for (const Ox of xx.getNodes()) Hx.set(Ox.name, Ox);
      return Hx
    }

    function ix(xx, Hx, Ox, rx) {
      Dx(xx, !0), (0, hx.u)(xx, Hx.overlayColour), Ox.attachTransformNode(xx, rx, Ox.getNamedNode(rx, Hx.destNode))
    }
    class Xx {
      constructor(xx, Hx, Ox) {
        this.oN = xx, this.thinInstMgr = Hx, this.KV = Ox, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(xx, Hx, Ox) {
        const rx = (0, hx.m)(xx, Hx);
        return rx in this.modelCache || (this.modelCache[rx] = (async () => {
          try {
            const rx = ox(await Sx(this.oN, xx, Hx, {
                keepTransforms: void 0 !== Ox,
                backFaceCulling: !1
              })),
              Kx = void 0 === Ox ? null : (0, cx.k)(Ox, (xx => {
                const Hx = rx.get(xx);
                return Hx ? (0, cx.j)(Hx) : null
              }));
            return {
              nodesByName: rx,
              bones: null === Kx ? null : new Jx(Kx, rx)
            }
          } catch (Kx) {
            throw delete this.modelCache[rx], console.error(`Failed to load preview attachment ${rx}:`, Kx), Kx
          }
        })()), this.modelCache[rx]
      }
      async update(xx, Hx) {
        var Ox;
        const {
          thinInstMgr: hx,
          KV: cx
        } = this;
        this.cosmeticNames[xx] = Hx;
        const Jx = this.attachmentsByType[xx];
        if (Jx)
          for (const {
              mesh: Kx,
              destNode: Sx,
              bones: ox
            }
            of Jx) {
            null !== ox && (0, rx.hb)(this.shownBones, ox), Dx(Kx, !1);
            const xx = hx.getNamedNode(cx, Sx);
            hx.detachTransformNodeIfFound(Kx, cx, xx)
          }
        this.attachmentsByType[xx] = [];
        const tx = (0, Kx.f)(xx, Hx);
        if (null !== tx && void 0 !== tx && null !== (Ox = tx.attachments) && void 0 !== Ox && Ox.length)
          for (const rx of tx.attachments) {
            let Ox;
            try {
              Ox = await this.loadModel(rx.modelGlb, rx.texture, rx.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[xx] !== Hx) return;
            const Kx = Ox.nodesByName.get(rx.modelNode);
            Kx ? (ix(Kx, rx, hx, cx), this.attachmentsByType[xx].push({
              mesh: Kx,
              destNode: rx.destNode,
              bones: Ox.bones
            }), null !== Ox.bones && this.shownBones.push(Ox.bones)) : console.error(`Preview attachment node ${rx.modelNode} not found in ${rx.modelGlb}`)
          }
      }
      writePoses(xx) {
        for (const Hx of this.shownBones) Hx.write(xx)
      }
    }
  },
  43679: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      openMobLineupPreview: () => Bx,
      openMobPreview: () => wx,
      openPetPreview: () => Zx
    });
    var rx = Ox(42528),
      Kx = Ox(42841),
      hx = Ox(43685),
      cx = Ox(39549),
      Jx = Ox(39424),
      tx = Ox(43009),
      Sx = Ox(43704),
      Dx = Ox(40805),
      ox = Ox(39512),
      ix = Ox(39487),
      Xx = Ox(39417),
      Ix = Ox(40707),
      jx = Ox(40704),
      Nx = Ox(40454),
      Ax = Ox(39515),
      fx = Ox(2650),
      Tx = Ox(43712),
      ax = Ox(3316);
    const Px = new Map;

    function zx(xx, Hx) {
      const Ox = function(xx) {
        return xx.flatMap((xx => {
          var Hx;
          let [Ox, rx] = xx;
          const Kx = void 0 === rx || null === (Hx = (0, ax.f)(Ox, rx)) || void 0 === Hx ? void 0 : Hx.attachments;
          return null !== Kx && void 0 !== Kx ? Kx : []
        }))
      }(Hx).map((Hx => function(xx, Hx) {
        let {
          modelGlb: Ox,
          texture: rx,
          animation: Kx
        } = Hx;
        const hx = void 0 !== Kx,
          cx = `${(0,Ax.m)(Ox,rx)}|${hx}`;
        let Jx = Px.get(cx);
        return Jx || (Jx = (0, Tx.e)(xx, Ox, rx, {
          keepTransforms: hx,
          backFaceCulling: !1
        }).then(Tx.f, (xx => {
          throw Px.delete(cx), xx
        })), Px.set(cx, Jx)), Jx
      }(xx, Hx).then((xx => ({
        attachment: Hx,
        nodes: xx
      })), (xx => (console.error(`Mob preview: could not load ${Hx.modelGlb}`, xx), null)))));
      return Promise.all(Ox).then((xx => xx.filter((xx => null !== xx))))
    }
    var Wx = Ox(40497),
      Yx = Ox(40474),
      Fx = Ox(40133),
      ux = Ox(39983);
    Ox(43719), Ox(43233), Ox(43721);
    const dx = 22,
      Gx = 13,
      bx = Math.PI - Math.PI / 16,
      Mx = 6,
      Qx = Math.PI / 4;
    let mx = null;
    const sx = {},
      nx = new Map;

    function lx() {
      if (null !== mx) return mx;
      const xx = document.createElement("canvas");
      xx.classList.add("MobPreviewCanvas");
      const Hx = new rx.e(xx, !0, {
        preserveDrawingBuffer: !0
      });
      Hx.hhx = (0, fx.f)().yo.engine.hhx;
      const Ox = new Kx.c(Hx);
      Ox.clearColor = new cx.e(0, 0, 0, 0), Ox.ambientColor = new cx.Color3(1, 1, 1);
      const Sx = new hx.d("AA", Math.PI / 2, Math.PI / 2, dx, Jx.hj.Zero(), Ox),
        Dx = new tx.e("light", new Jx.hj(-.1, 1, -.3), Ox);
      return Dx.diffuse = new cx.Color3(1, 1, 1), Dx.specular = new cx.Color3(1, 1, 1), Dx.groundColor = new cx.Color3(.5, .5, .5), mx = {
        engine: Hx,
        oN: Ox,
        canvas: xx,
        camera: Sx
      }, mx
    }

    function ex(xx) {
      return sx[xx] ??= (0, Nx.x)(xx, lx().oN, !0).catch((Hx => {
        throw delete sx[xx], Hx
      })), sx[xx]
    }

    function px(xx) {
      let Hx = nx.get(xx);
      return Hx || (Hx = Fx.u[xx].loadModel(lx().oN, !1).then((xx => (xx.aY(!1), xx)), (Hx => {
        throw nx.delete(xx), Hx
      })), nx.set(xx, Hx)), Hx
    }

    function Ex() {
      return 2 * dx * Math.tan(lx().camera.fov / 2)
    }

    function Rx(xx) {
      var Hx, Ox, rx;
      let {
        mobType: Kx,
        variation: hx,
        animation: cx
      } = xx, tx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, ax = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Px = null !== (Hx = null === tx || void 0 === tx ? void 0 : tx.size) && void 0 !== Hx ? Hx : 1,
        dx = null !== (Ox = null === tx || void 0 === tx ? void 0 : tx.cosmetics) && void 0 !== Ox ? Ox : [],
        Mx = null !== (rx = null === tx || void 0 === tx ? void 0 : tx.jF) && void 0 !== rx ? rx : null;
      let Qx = !1,
        mx = null,
        sx = null;
      const {
        engine: nx,
        oN: Rx
      } = lx(), Ux = Rx.onBeforeRenderObservable.add((() => {
        var xx;
        null === (xx = sx) || void 0 === xx || xx.render(nx.getDeltaTime())
      })), qx = null === Mx ? null : px(Mx).catch((xx => (console.error(`Mob preview: could not load ${Mx}`, xx), null)));
      return Promise.all([ex(Kx), qx, zx(lx().oN, dx)]).then((xx => {
        var Hx, Ox, rx, zx;
        let [nx, ex, px] = xx;
        if (Qx) return;
        const Rx = (0, fx.f)().yo.rV,
          {
            hitBoxDimensions: Ux
          } = (0, Dx.e)(Kx),
          qx = Gx / Math.max(Ux.height, Ux.width);
        if (mx = (0, Nx.m)(Kx, qx * Px, !0, !0), Rx.setPosition(mx, ax, -Ux.height * qx / 2 + (null !== (Hx = null === tx || void 0 === tx ? void 0 : tx.lift) && void 0 !== Hx ? Hx : 0) * Ex(), 0), Rx.setRotationEulerY(mx, bx), nx.meshApi instanceof Yx.d && dx.length > 0) {
          for (const [xx, Hx] of dx) nx.meshApi.updatePlayerCosmetic(null, mx, xx, Hx, !0);
          ! function(xx, Hx) {
            const Ox = (0, fx.f)().yo.rV;
            for (const {
                attachment: hx,
                nodes: cx
              }
              of xx) {
              const xx = cx.get(hx.modelNode);
              if (!xx) {
                console.error(`Mob preview: attachment node ${hx.modelNode} not found in ${hx.modelGlb}`);
                continue
              }
              let Jx = null;
              try {
                Jx = (0, Ax.e)(xx, `${xx.name}Worn`), (0, Tx.k)(Jx, hx, Ox, Hx)
              } catch (Kx) {
                var rx;
                console.error(`Mob preview: could not wear ${hx.modelNode} of ${hx.modelGlb}`, Kx), null === (rx = Jx) || void 0 === rx || rx.dispose()
              }
            }
          }(px, mx)
        } else nx.meshApi.updateVariation(mx, Kx, null !== hx && void 0 !== hx ? hx : "default");
        null !== Mx && null !== ex && function(xx, Hx, Ox, rx) {
          var Kx;
          const hx = Fx.u[xx],
            cx = (0, Ix.l)();
          (0, Ix.g)(hx, null === (Kx = (0, Wx.c)(Ox).meshMetadata.heldItemPositionParams) || void 0 === Kx ? void 0 : Kx.itemOffset, cx);
          const tx = ux.d * cx.Co.y,
            Dx = cx.usesQuaternion ? cx.quaternion : Jx.Quaternion.FromEulerVector(cx.rotation),
            ox = new Sx.e(`${Hx.name}Hand`, lx().oN);
          ox.position.xR((0, jx.c)(cx.position, Dx, tx, hx.heldModelOffsetY())), ox.rotationQuaternion = Dx, ox.Co.set(cx.Co.x, tx, cx.Co.z), Hx.clone(`${Hx.name}Held`, ox).aY(!0);
          const ix = (0, fx.f)().yo.rV;
          ix.attachTransformNode(ox, rx, ix.getNamedNode(rx, "ArmRightMesh"))
        }(Mx, ex, Kx, mx), Rx.set(mx, "aOpacity", 1);
        const Lx = null !== (Ox = (0, Wx.c)(Kx).meshMetadata.lifeformTypeForModelOverride) && void 0 !== Ox ? Ox : Kx;
        sx = new Xx.AnimatorState, sx.thinInstMgr = Rx, sx.KV = mx, sx.dKx = Rx.qKx(mx, 0), sx.modelLifeformType = Lx, sx.nodeNameAliases = null !== (rx = null === (zx = (0, ox.d)(Lx)) || void 0 === zx ? void 0 : zx.nodeNameAliases) && void 0 !== rx ? rx : null, sx.startAnimation(cx, ix.d.Movement)
      })).catch((xx => {
        console.error(`Mob preview: could not load ${Kx}`, xx)
      })), () => {
        Qx = !0, Rx.onBeforeRenderObservable.remove(Ux), null !== mx && (0, fx.f)().yo.rV.delete(mx)
      }
    }

    function Ux(xx, Hx) {
      return Rx({
        mobType: "NPC",
        variation: null,
        animation: xx.animation
      }, xx, Hx)
    }

    function qx(xx) {
      let {
        mobType: Hx,
        variation: Ox,
        metaInfo: rx,
        tamed: Kx
      } = xx, hx = !1, cx = null, Jx = 0;
      const tx = (0, fx.f)(),
        Sx = tx.yo.rV,
        Dx = xx => {
          Jx += Qx * (xx / 1e3) % (2 * Math.PI), Sx.setRotationEulerY(cx, Jx)
        };
      return ex(Hx).then((xx => {
        if (hx) return;
        cx = (0, Nx.m)(Hx, Mx, !0, !0), Sx.setPosition(cx, 0, -Mx, 0), xx.meshApi.updateVariation(cx, Hx, Ox);
        const Jx = {
          wool: "Sheared" !== rx,
          saddle: "Saddled" === rx,
          antlers: "Antlers" === rx,
          collar: Kx
        };
        for (const [Hx, Ox] of Object.entries(Jx)) Sx.hasGroup(cx, Hx) && xx.meshApi.setMeshGroupVisibility(cx, Hx, Ox);
        Sx.set(cx, "aOpacity", 1), tx.on("renderTickBegin", Dx)
      })).catch((xx => {
        console.error(`Pet preview: could not load ${Hx}`, xx)
      })), () => {
        hx = !0, tx.off("renderTickBegin", Dx), null !== cx && Sx.delete(cx)
      }
    }
    class Lx {
      constructor(xx, Hx) {
        this.place = Hx, this.remove = null;
        const {
          engine: Ox,
          oN: rx,
          canvas: Kx
        } = lx();
        xx.appendChild(Kx), Ox.resize(), Ox.runRenderLoop((() => {
          rx.render()
        }))
      }
      show(xx) {
        var Hx;
        null === (Hx = this.remove) || void 0 === Hx || Hx.call(this), this.remove = this.place(xx)
      }
      resize(xx, Hx) {
        const {
          engine: Ox,
          canvas: rx
        } = lx();
        rx.width = xx, rx.height = Hx, Ox.resize()
      }
      close() {
        var xx;
        lx().engine.stopRenderLoop(), null === (xx = this.remove) || void 0 === xx || xx.call(this), this.remove = null
      }
    }
    class Vx {
      constructor(xx) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new Lx(xx, (() => () => {}))
      }
      show(xx) {
        xx.figures !== this.view.figures && this.preload(xx.figures), this.view = xx, this.place()
      }
      resize(xx, Hx) {
        this.preview.resize(xx, Hx), this.aspect = xx / Hx, this.place()
      }
      close() {
        this.preview.close();
        for (const xx of this.placed) null === xx || void 0 === xx || xx.remove();
        this.placed = []
      }
      preload(xx) {
        const Hx = () => {};
        ex("NPC").catch(Hx);
        for (const {
            jF: Ox,
            cosmetics: rx
          }
          of xx) null !== Ox && px(Ox).catch(Hx), zx(lx().oN, rx).catch(Hx)
      }
      place() {
        const {
          figures: xx,
          shown: Hx
        } = this.view, Ox = xx.map(((Ox, rx) => {
          var Kx;
          const hx = null !== (Kx = this.placed[rx]) && void 0 !== Kx ? Kx : null;
          if (!Hx[rx]) return null === hx || void 0 === hx || hx.remove(), null;
          const cx = (Jx = (rx + .5) / xx.length, tx = this.aspect, (.5 - Jx) * Ex() * tx);
          var Jx, tx;
          return null !== hx && hx.figure === Ox && hx.x === cx ? hx : (null === hx || void 0 === hx || hx.remove(), {
            figure: Ox,
            x: cx,
            remove: Ux(Ox, cx)
          })
        }));
        for (const rx of this.placed.slice(xx.length)) null === rx || void 0 === rx || rx.remove();
        this.placed = Ox
      }
    }

    function wx(xx) {
      return new Lx(xx, Rx)
    }

    function Bx(xx) {
      return new Vx(xx)
    }

    function Zx(xx) {
      return new Lx(xx, qx)
    }
  },
  41178: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => ix
    });
    var rx = Ox(39569),
      Kx = Ox(39682),
      hx = Ox(39663),
      cx = Ox(39585),
      Jx = Ox(39576);

    function tx(xx) {
      return `\n\t\t\t\t${(0,Jx.v)(xx,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Jx.C)(xx, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Jx.C)(xx, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Jx.l)(xx, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function Sx(xx, Hx) {
      let Ox = (0, Jx.Ab)(xx, "skele" + (Hx - 1));
      for (let Kx = Hx - 2; Kx >= 0; Kx--) Ox = (0, Jx.pb)(xx, `boneIdx == ${Kx}`, (0, Jx.Ab)(xx, `skele${Kx}`), Ox);
      const rx = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Jx.C)(xx,"int","boneIdx",(0,Jx.tb)(xx,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Jx.C)(xx,"vec3","bone",Ox)}\n\t\t\t\t${(0,Jx.C)(xx,"vec2","pivot",(0,Jx.l)(xx,"vec2","0.0",`${(0,Jx.Gb)(xx,"position")}.z`))}\n\t\t\t\t${(0,Jx.ab)(xx)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${rx}));`:`positionUpdated.yz += ${rx};`}\n\t\t`
    }

    function Dx(xx) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Jx.l)(xx,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const ox = {
        x: 0,
        y: 0,
        z: 0,
        zo(xx, Hx) {
          return this.x = xx[Hx], this.y = xx[Hx + 1], this.z = xx[Hx + 2], this
        }
      },
      ix = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (xx, Hx) => ({
          ...(0, rx.d)("CAPE"),
          BLOXD_CAPE_BONES: `${xx}`,
          BLOXD_CAPE_MAX_Y: (0, Kx.vb)(Hx)
        }),
        getUniforms(xx) {
          return (0, hx.d)(function(xx) {
            const Hx = [];
            for (let Ox = 0; Ox < xx; Ox++) Hx.push({
              name: `skele${Ox}`,
              type: "highp vec3"
            });
            return Hx
          }(this.skeleLen), "vertex", xx)
        },
        bind(xx) {
          for (let Hx = 0; Hx < this.skeleLen; Hx++) xx.updateVector3(`skele${Hx}`, ox.zo(this.skele, 3 * Hx))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(xx, Hx) {
          return "vertex" !== xx ? null : {
            CUSTOM_VERTEX_DEFINITIONS: tx(Hx),
            CUSTOM_VERTEX_UPDATE_POSITION: Sx(Hx, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: Dx(Hx)
          }
        }
      };
    (0, cx.r)(ix)
  },
  41076: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Dx,
      f: () => ox
    });
    var rx = Ox(39569),
      Kx = Ox(39663),
      hx = Ox(39576),
      cx = Ox(39585);
    const Jx = "bloxdTextLodBias",
      tx = [{
        name: Jx,
        type: "float"
      }],
      Sx = "bloxdTextSample",
      Dx = {
        planes: -.5,
        boards: -.5
      },
      ox = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, rx.d)("TEXT_SAMPLER"),
        getUniforms: xx => (0, Kx.d)(tx, "fragment", xx),
        bind(xx) {
          xx.updateFloat(Jx, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(xx, Hx) {
          if ("fragment" !== xx) return null;
          const Ox = (0, hx.K)(Hx, `vec4 ${Sx}(sampler2D s, vec2 uv, float bias)`, `fn ${Sx}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            rx = (0, hx.K)(Hx, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            Kx = `${(0,hx.W)(Hx,"vDiffuseUV")} + uvOffset`,
            cx = (0, hx.K)(Hx, `${Sx}(diffuseSampler, ${Kx}, ${(0,hx.Ab)(Hx,Jx)})`, `${Sx}(diffuseSampler, diffuseSamplerSampler, ${Kx}, ${(0,hx.Ab)(Hx,Jx)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${Ox} {\n\t\t\t\t\t${(0,hx.C)(Hx,"vec4","texel",rx)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,hx.l)(Hx,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,hx.l)(Hx,"vec3","0.0")}, ${(0,hx.l)(Hx,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, hx.D)(Hx)]: `baseColor = ${cx};`
          }
        }
      };
    (0, cx.r)(ox)
  },
  43721: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      CapeMaterialPlugin: () => ax,
      HueTintMaterialPlugin: () => Px,
      LifeformMaterialPlugin: () => zx,
      OverlayMaterialPlugin: () => Wx
    });
    var rx = Ox(43726),
      Kx = Ox(40366);
    class hx extends((0, rx.g)(Kx.e)) {}(0, rx.j)(Kx.e, hx);
    var cx = Ox(39676);
    class Jx extends((0, rx.g)(cx.e)) {}(0, rx.j)(cx.e, Jx);
    var tx = Ox(40204);
    class Sx extends((0, rx.g)(tx.f)) {}(0, rx.j)(tx.f, Sx);
    var Dx = Ox(39699),
      ox = Ox(43021),
      ix = Ox(39691);
    class Xx extends((0, rx.g)(ix.i)) {
      constructor(xx, Hx, Ox) {
        super(xx, Hx, Ox), (0, Dx.j)(xx)
      }
      dispose(xx) {
        (0, Dx.l)(this._material), super.dispose(xx)
      }
    }(0, rx.j)(ix.i, Xx), (0, ix.k)({
      disableUnusedSpecularTerm: rx.c,
      isLightingDisabled: xx => xx instanceof ox.StandardMaterial && xx.disableLighting
    });
    var Ix = Ox(41076);
    class jx extends((0, rx.g)(Ix.f)) {}(0, rx.j)(Ix.f, jx);
    var Nx = Ox(41178),
      Ax = Ox(39560),
      fx = Ox(40478),
      Tx = Ox(39686);
    class ax extends((0, rx.g)(Nx.b)) {}(0, rx.j)(Nx.b, ax);
    class Px extends((0, rx.g)(Ax.c)) {}(0, rx.j)(Ax.c, Px);
    class zx extends((0, rx.g)(fx.p)) {}(0, rx.j)(fx.p, zx);
    class Wx extends((0, rx.g)(Tx.e)) {}(0, rx.j)(Tx.e, Wx)
  },
  10354: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      f: () => cx,
      i: () => Jx,
      m: () => tx
    });
    var rx = Ox(21);
    const Kx = "touchSprintChanged";
    let hx = !0;

    function cx() {
      return hx
    }

    function Jx(xx) {
      xx !== hx && (hx = xx, rx.j.ao(Kx, xx))
    }

    function tx(xx, Hx) {
      return null !== xx && null !== Hx && xx > Hx
    }
  },
  43726: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => qx,
      g: () => Tx,
      j: () => Cx
    });
    var rx = Ox(43021),
      Kx = Ox(43731),
      hx = Ox(43772),
      cx = Ox(43736),
      Jx = Ox(40176),
      tx = Ox(40179),
      Sx = Ox(40188),
      Dx = Ox(40192),
      ox = Ox(39654),
      ix = Ox(39610),
      Xx = Ox(39612),
      Ix = Ox(43742),
      jx = Ox(39585),
      Nx = Ox(39600),
      Ax = Ox(39576);

    function fx(xx, Hx) {
      return Object.assign((function(xx, Ox, rx, Kx) {
        return Hx(this.featureState, xx, Ox, rx, Kx)
      }), {
        Go: xx
      })
    }

    function Tx(xx) {
      const Hx = class extends Ix.b {
          constructor(Hx, Ox) {
            const rx = (0, Nx.fb)(Hx),
              Kx = rx && (0, Nx.A)(rx, xx.name);
            for (var hx = arguments.length, cx = new Array(hx > 2 ? hx - 2 : 0), Jx = 2; Jx < hx; Jx++) cx[Jx - 2] = arguments[Jx];
            super(Hx, xx.name, xx.priority, Kx ? Kx.defines : xx.defines(...cx), !1), this.featureState = void 0, this.featureState = Ox, this._pluginManager._addPlugin(this), this._enable(!0), (0, Nx.D)(this._material, xx, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return xx.className
          }
          isCompatible(xx) {
            return xx === Ax.b.GLSL || xx === Ax.b.WGSL
          }
        },
        Ox = (0, jx.m)(xx);
      for (const [rx, Kx] of Object.entries(jx.e)) {
        const hx = xx[rx];
        if (hx) {
          const xx = Ox[rx];
          Object.defineProperty(Hx.prototype, Kx, {
            value: fx(hx, xx),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Hx
    }
    class ax extends(Tx(Jx.b)) {}
    var Px = Ox(42528),
      zx = Ox(43747),
      Wx = Ox(43754);

    function Yx(xx, Hx, Ox) {
      return (0, Wx.c)(Ox, Hx.urls, (() => async function(xx, Hx, Ox) {
        const {
          width: rx
        } = xx[0].getSize(), Kx = xx.map(((xx, Ox) => {
          var Kx;
          const hx = Math.round(xx.getSize().height / rx),
            cx = null === Hx || void 0 === Hx ? void 0 : Hx[Ox];
          return {
            pixels: cx && cx.byteLength === rx * rx * hx * 4 ? cx : null !== (Kx = Fx.get(xx.getInternalTexture())) && void 0 !== Kx ? Kx : xx._readPixelsSync(),
            layers: hx
          }
        })), hx = Math.min(Ox.rj().getCaps().texture2DArrayMaxLayerCount, 256), Jx = (0, Wx.b)(Kx, rx, hx).map((xx => {
          let {
            pixels: Hx,
            layers: Kx
          } = xx;
          return {
            atlas: new zx.d(Hx, rx, rx, Kx, Px.e.TEXTUREFORMAT_RGBA, Ox, !0, !1, cx.d.NEAREST_NEAREST_MIPLINEAR),
            layers: Kx
          }
        }));
        return xx.forEach(((xx, Hx) => {
          const rx = xx.getInternalTexture();
          Fx.has(rx) || (! function(xx, Hx) {
            const Ox = Hx.createRawTexture(new Uint8Array(4), 1, 1, Px.e.TEXTUREFORMAT_RGBA, !1, !1, cx.d.NEAREST_SAMPLINGMODE);
            xx._hardwareTexture.release(), Hx.unbindAllTextures(), Ox._swapAndDie(xx, !1)
          }(rx, Ox.rj()), Fx.set(rx, Kx[Hx].pixels))
        })), Jx
      }(xx, Hx.pixels, Ox)))
    }
    const Fx = new WeakMap;
    var ux = Ox(40197);
    class dx extends(Tx(tx.g)) {
      constructor(xx, Hx) {
        super(xx, Hx), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Hx.textures.map((xx => xx.mirror)), Hx.useWebGL2 && !Hx.imagesPerAtlas.length && Hx.textureAtlases.splice(0, Hx.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((xx, Hx) => {
          xx.onLoadObservable.add((xx => {
            this.setTextureArrayData(xx, Hx).catch((xx => {
              console.error(`Failed to build the texture arrays, at atlas ${Hx}`, xx)
            }))
          }))
        })), (0, ux.p)(Hx, xx.shaderLanguage)
      }
      async setTextureArrayData(xx, Hx) {
        const Ox = this.featureState,
          {
            width: rx,
            height: Kx
          } = xx.getSize(),
          hx = this._material.shaderLanguage;
        if (!Ox.useWebGL2) return void(0, ux.i)(this._material, Ox, Hx, rx, Math.round(Kx / rx), hx);
        if (this.loaded.add(Hx), this.loaded.size < this.mirrors.length) return;
        const cx = await Yx(this.mirrors, Ox.sources, this._material.qL());
        (0, ux.e)(this._material, Ox, cx, rx, hx)
      }
    }
    var Gx = Ox(43756),
      bx = Ox(43059),
      Mx = Ox(39424),
      Qx = Ox(43763),
      mx = Ox(43165),
      sx = Ox(43047),
      nx = Ox(43704),
      lx = Ox(39859),
      ex = Ox(43767);
    class px extends Gx.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const Ex = {
      Mesh: Qx.e,
      TransformNode: nx.e,
      Po: Gx.c,
      VertexBuffer: Gx.g,
      BoundingInfo: bx.c,
      hj: Mx.hj,
      ArenaBuffer: px,
      SubMesh: sx.e,
      VertexData: mx.d,
      MirroredGeometry: ex.e,
      meshFromArrays: ex.f,
      plainMeshFromArrays: ex.h
    };
    (0, lx.e)(Ex);
    var Rx = Ox(39699);
    class Ux extends(Tx(Dx.g)) {
      constructor(xx, Hx) {
        if (super(xx, Hx), xx instanceof rx.StandardMaterial && Hx.dirLightCount > 0) {
          const Hx = xx,
            Ox = Hx._blockDirtyMechanism;
          Hx._blockDirtyMechanism = !0, xx.disableLighting = !0, Hx._blockDirtyMechanism = Ox;
          const rx = (0, Nx.fb)(xx);
          rx && (rx.disableLighting = !0, (0, Nx.db)(rx))
        }(0, Rx.j)(xx)
      }
      dispose(xx) {
        (0, Rx.l)(this._material), super.dispose(xx)
      }
    }

    function qx(xx, Hx) {
      if (!(Hx instanceof rx.StandardMaterial) || Hx.specularTexture) return;
      const {
        r: Ox,
        g: Kx,
        b: hx
      } = Hx.specularColor;
      0 === Ox && 0 === Kx && 0 === hx && (xx.SPECULARTERM = !1)
    }(0, Dx.c)({
      disableUnusedSpecularTerm: qx
    });
    var Lx = Ox(39621),
      Vx = Ox(39873);
    const wx = new RegExp(`^#define ${Sx.e}\\s*$`, "m");
    class Bx extends(Tx(Sx.m)) {
      constructor(xx, Hx) {
        super(xx, Hx), this.wI = !1, Hx.ditherOnlyWhileFading && (Vx.g.add(xx), this.prewarmDitherTwins(xx))
      }
      prewarmDitherTwins(xx) {
        const Hx = new WeakSet;
        xx.onEffectCreatedObservable.add((Ox => {
          let {
            effect: rx,
            subMesh: Kx
          } = Ox;
          if (this.featureState.prewarmingDither || Hx.has(rx)) return;
          Hx.add(rx);
          const hx = null === Kx || void 0 === Kx ? void 0 : Kx.getMesh();
          hx && !wx.test(rx.defines) && xx.qL().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(hx) || Hx.delete(rx)
          }))
        }))
      }
      prewarmDither(xx) {
        if (this.wI || xx.pM()) return !1;
        const Hx = new sx.e(0, 0, 0, 0, 0, xx, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(xx, Hx)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Hx.effect
      }
      dispose(xx) {
        this.wI = !0, super.dispose(xx)
      }
    }
    class Zx extends(Tx(ox.b)) {}
    const gx = new Map;

    function Cx(xx, Hx) {
      gx.set(xx, Hx)
    }
    Cx(Jx.b, ax), Cx(tx.g, dx), Cx(Sx.m, Bx), Cx(Dx.g, Ux), Cx(ox.b, Zx), (0, ix.b)({
      create: (xx, Hx) => {
        const Ox = new rx.StandardMaterial(xx.name, Hx);
        return (0, Lx.p)(xx, Ox), Ox.detailMap._pluginDefineNames
      },
      write: (xx, Hx, Ox) => {
        (0, Lx.Z)(xx.mirror, Hx, Ox)
      },
      addFeature: (xx, Hx, Ox) => {
        const rx = gx.get(Hx.feature);
        if (!rx) throw new Error(`${Hx.feature.name} has no plugin class (registerPluginClass)`);
        new rx(xx.mirror, Hx.state, ...Ox)
      },
      texture: (xx, Hx, Ox) => {
        let {
          url: rx,
          noMipmap: Kx,
          invertY: hx,
          samplingMode: Jx,
          data: tx,
          sets: Sx
        } = Ox;
        if (!tx) {
          const Ox = new cx.d(rx, Hx, Kx, hx, Jx);
          return Object.assign(Ox, Sx), void(0, Xx.I)(xx, Ox)
        }
        const Dx = {},
          ox = new Promise(((xx, Hx) => {
            Dx.onLoad = xx, Dx.onError = (xx, Ox) => {
              Hx(new Error(`${tx.context}: ${(null===Ox||void 0===Ox?void 0:Ox.message)||xx||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: ix,
            bytes: Ix,
            label: jx
          } = tx,
          Nx = {
            noMipmap: Kx,
            invertY: !1,
            samplingMode: Jx,
            ...Dx,
            mimeType: ix,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Ax = new cx.d(null, Hx, Nx);
        Lx.s.set(Ax, ox), Object.assign(Ax, Sx), Ax.updateURL(rx, Ix);
        const fx = Ax.getInternalTexture();
        fx && (fx.label = jx), xx.uvSet = Ax.coordinatesIndex, xx.matrix.set((0, Lx.R)(Ax)), (0, Xx.I)(xx, Ax)
      },
      cube: (xx, Hx, Ox) => {
        let {
          rootUrl: rx,
          files: hx,
          noMipmap: Jx,
          luminance: tx
        } = Ox;
        const {
          samplingMode: Sx
        } = xx.sampler, Dx = Sx === (0, Xx.C)(Jx) ? null : () => {
          (0, Lx.N)(ox, Sx)
        }, ox = new Kx.d(rx, Hx, null, Jx, hx, Dx, null, (0, Xx.B)(tx));
        ox.coordinatesMode = cx.d.SKYBOX_MODE, (0, Xx.I)(xx, ox)
      },
      canvas: (xx, Hx, Ox) => {
        let {
          width: rx,
          height: Kx,
          mipmaps: Jx,
          samplingMode: tx,
          hasAlpha: Sx = !1,
          wrap: Dx = cx.d.CLAMP_ADDRESSMODE
        } = Ox;
        const ox = new hx.e(Hx, {
          width: rx,
          height: Kx
        }, xx, Jx, tx);
        ox.hasAlpha = Sx, ox.wrapU = Dx, ox.wrapV = Dx;
        const ix = (0, Lx.B)(ox);
        return (0, Lx.E)(ix, ox), ix
      }
    })
  },
  43767: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Dx,
      f: () => ox,
      h: () => ix
    });
    var rx = Ox(43756),
      Kx = Ox(42811),
      hx = Ox(43059),
      cx = Ox(43170),
      Jx = Ox(43763),
      tx = Ox(43165),
      Sx = Ox(39739);
    class Dx extends cx.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (xx, Hx) => {
          this.releaseUnlessInstanced(Hx)
        }, this.onLinked = null
      }
      link(xx) {
        var Hx;
        (0, Sx.n)(xx), this.model = xx, null === (Hx = this.onLinked) || void 0 === Hx || Hx.call(this, xx)
      }
      relink() {
        this.release();
        const xx = [];
        for (const Kx of Object.values(this._vertexBuffers))
          if (!Kx.getIsInstanced()) {
            const {
              byteOffset: Hx,
              byteStride: Ox,
              type: rx,
              normalized: hx
            } = Kx;
            xx.push({
              kind: Kx.getKind(),
              data: Kx.getData(),
              offset: Hx,
              stride: Ox,
              components: Kx.getSize(),
              glType: rx,
              isNormalized: hx
            })
          } const Hx = this._indices.length ? this._indices : null,
          {
            minimum: Ox,
            maximum: rx
          } = this.extend;
        this.link(new Sx.c(xx, Hx, this.getTotalVertices(), new Float64Array(Ox.Jhx()), new Float64Array(rx.Jhx())))
      }
      copy(xx) {
        if (!this.model) return super.copy(xx);
        const Hx = new Dx(xx, this.qL()),
          Ox = this.thx(void 0, !0);
        Ox && Hx.setIndices(Ox);
        let cx = !1;
        for (const hx in this._vertexBuffers) {
          const xx = this._vertexBuffers[hx],
            Ox = xx.getData();
          if (!Ox) continue;
          const Jx = xx.getSize(),
            {
              type: tx,
              byteOffset: Sx,
              byteStride: Dx,
              normalized: ox
            } = xx;
          cx ||= xx.isUpdatable();
          const ix = xx.getIsInstanced() ? (Ox instanceof Array ? 4 * Ox.length : Ox.byteLength) / Dx : this.getTotalVertices(),
            Xx = (0, Kx.w)(Ox, Jx, tx, Sx, Dx, ix, !0),
            Ix = {
              updatable: xx.isUpdatable(),
              stride: Jx,
              type: tx,
              normalized: ox,
              takeBufferOwnership: !0,
              instanced: xx.getIsInstanced()
            };
          Hx.setVerticesBuffer(new rx.g(this.rj(), Xx, hx, Ix), ix)
        }
        return Hx._updatable = cx, Hx._boundingInfo = new hx.c(this.extend.minimum, this.extend.maximum), Hx.relink(), Hx
      }
      static mergeMeshes(xx, Hx, Ox, rx, Kx, hx) {
        const tx = xx[0].qL(),
          Sx = new Jx.e(xx[0].name + "_merged", tx),
          ox = new Dx(cx.d.RandomId(), tx, void 0, !1, Sx);
        try {
          if (!Jx.e.MergeMeshes(xx, Hx, Ox, Sx, Kx, hx)) return Sx.dispose(), null
        } catch (ix) {
          throw Sx.dispose(), ix
        }
        return ox.relink(), Sx
      }
      removeVerticesData(xx) {
        this.releaseUnlessInstanced(xx), super.removeVerticesData(xx)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(xx) {
        var Hx;
        xx && null !== (Hx = this.getVertexBuffer(xx)) && void 0 !== Hx && Hx.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, Sx.x)(this.model), this.model = null)
      }
    }

    function ox(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Jx.e(xx, Ox);
      const Kx = (0, Sx.k)(Hx),
        {
          positions: hx,
          normals: ox,
          uvs: ix,
          indices: Xx,
          named: Ix = {}
        } = Hx,
        jx = new tx.d;
      jx.positions = hx, jx.normals = null !== ox && void 0 !== ox ? ox : null, jx.uvs = null !== ix && void 0 !== ix ? ix : null, jx.indices = Xx;
      const Nx = new Dx(cx.d.RandomId(), Ox, jx, !1, rx);
      for (const {
          kind: cx,
          components: Jx
        }
        of Kx.vertexAttributes) cx in Ix && rx.setVerticesData(cx, Ix[cx], !1, Jx);
      return Nx.link(Kx), rx
    }

    function ix(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Kx = new Jx.e(xx, Ox),
        {
          positions: hx,
          normals: cx,
          uvs: Sx,
          indices: Dx
        } = Hx;
      return Object.assign(new tx.d, {
        positions: hx,
        normals: cx,
        uvs: Sx,
        indices: Dx
      }).applyToMesh(Kx, rx), Kx
    }
  },
  43754: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox) {
      const rx = Hx * Hx * 4,
        Kx = xx[0].layers,
        hx = Kx * (xx.length - 1) + xx[xx.length - 1].layers,
        cx = new Uint8Array(hx * rx);
      xx.forEach(((Hx, Ox) => {
        const hx = Ox + 1 < xx.length ? Math.min(Hx.layers, Kx) : Hx.layers;
        cx.set(new Uint8Array(Hx.pixels.buffer, Hx.pixels.byteOffset, hx * rx), Ox * Kx * rx)
      }));
      const Jx = Math.max(1, Math.min(hx, Ox || hx));
      if (Jx === hx) return [{
        pixels: cx,
        layers: hx
      }];
      const tx = [];
      for (let Sx = 0; Sx < hx; Sx += Jx) {
        const xx = Math.min(hx, Sx + Jx);
        tx.push({
          pixels: cx.slice(Sx * rx, xx * rx),
          layers: xx - Sx
        })
      }
      return tx
    }
    Ox.d(Hx, {
      b: () => rx,
      c: () => hx
    });
    const Kx = new WeakMap;

    function hx(xx, Hx, Ox) {
      var rx, hx;
      const cx = null !== (rx = Kx.get(xx)) && void 0 !== rx ? rx : new Map;
      Kx.set(xx, cx);
      const Jx = null !== (hx = cx.get(Hx[0])) && void 0 !== hx ? hx : [];
      cx.set(Hx[0], Jx);
      const tx = Jx.find((xx => xx.urls.length === Hx.length && xx.urls.every(((xx, Ox) => xx === Hx[Ox]))));
      if (tx) return tx.built;
      const Sx = {
        urls: [...Hx],
        built: Ox()
      };
      return Jx.push(Sx), Sx.built.catch((() => {
        Jx.splice(Jx.indexOf(Sx), 1)
      })), Sx.built
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);