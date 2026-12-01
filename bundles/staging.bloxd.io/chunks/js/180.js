export const id = 180;
export const ids = [180];
export const modules = {
  10309: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx,
      d: () => Sx,
      g: () => ox,
      i: () => Dx,
      m: () => tx,
      o: () => Xx
    });
    var rx = Ox(21),
      Kx = Ox(2407),
      hx = Ox(1723),
      cx = Ox(1703);
    const Jx = xx => {
        var Hx, Ox;
        return (0, cx.j)() && null !== (Hx = null === (Ox = (0, hx.h)()) || void 0 === Ox ? void 0 : Ox.getGlyphForNoaAction(xx)) && void 0 !== Hx ? Hx : null
      },
      tx = "controllerGlyph:",
      Sx = xx => {
        var Hx, Ox;
        return null !== (Hx = null === (Ox = (0, hx.h)()) || void 0 === Ox ? void 0 : Ox.getPadGlyphIconName(xx)) && void 0 !== Hx ? Hx : `${tx}xbox/${xx}`
      },
      Dx = xx => xx.startsWith(tx),
      ox = xx => {
        var Hx, Ox;
        return Dx(xx) && null !== (Hx = null === (Ox = (0, hx.h)()) || void 0 === Ox ? void 0 : Ox.getPadGlyphIconUrl(xx)) && void 0 !== Hx ? Hx : null
      },
      ix = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", cx.d, Kx.e, Kx.d],
      Xx = xx => {
        const Hx = ix.map((Hx => rx.j.subscribe(Hx, xx)));
        return () => {
          for (const xx of Hx) rx.j.unsubscribe(xx)
        }
      }
  },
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
  43778: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      openCharacterPreview: () => FH
    });
    var rx = Ox(40454),
      Kx = Ox(2650),
      hx = Ox(716),
      cx = Ox(39501),
      Jx = Ox(3319),
      tx = Ox(39487),
      Sx = Ox(42528),
      Dx = Ox(42841),
      ox = Ox(43685),
      ix = Ox(39424),
      Xx = Ox(43009),
      Ix = Ox(39549),
      jx = Ox(43021),
      Nx = Ox(43736),
      Ax = Ox(39417),
      fx = Ox(43712),
      Tx = Ox(43704),
      ax = Ox(39612),
      Px = Ox(41129),
      zx = Ox(41511),
      Wx = Ox(41544),
      Yx = Ox(41538),
      Fx = Ox(41515),
      ux = Ox(4662),
      dx = Ox(39892);
    const Gx = [0, 1, 0];
    class bx {
      constructor(xx) {
        this.node = xx, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const Hx of xx.getChildTransformNodes()) this.nodesByName.set(Hx.name, Hx), this.rests.set(Hx.name, (0, dx.j)(Hx))
      }
      play(xx, Hx) {
        const Ox = this.clip(xx);
        Ox && (Ox.pose.pose(Hx), (0, dx.q)(Ox.pose, Ox.nodes))
      }
      clip(xx) {
        let Hx = this.clips.get(xx);
        if (void 0 === Hx) {
          const Ox = (0, dx.k)(xx, (xx => {
            var Hx;
            return null !== (Hx = this.rests.get(xx)) && void 0 !== Hx ? Hx : null
          }));
          Hx = Ox && {
            pose: Ox,
            nodes: Ox.boneNames.map((xx => this.nodesByName.get(xx)))
          }, this.clips.set(xx, Hx)
        }
        return Hx
      }
    }

    function Mx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new ix.hj(xx[0] * Hx, xx[1] * Hx, xx[2] * Hx)
    }
    class Qx {
      constructor(xx, Hx) {
        this.oN = xx, this.scale = Hx, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(xx) {
        var Hx;
        this.petName = xx, null === (Hx = this.shownPet) || void 0 === Hx || Hx.node.aY(!1), this.shownPet = null;
        const Ox = (0, zx.h)(xx);
        if (!Ox) return;
        let rx;
        try {
          rx = await this.petNode(Ox.model)
        } catch {
          return
        }
        this.petName === xx && (rx.node.aY(!0), this.shownPet = rx)
      }
      setAura(xx) {
        const Hx = (0, zx.f)(xx);
        return xx === this.auraName && Hx === this.auraTuning || (this.auraName = xx, this.auraTuning = Hx, this.auraDrawn = this.showAura(xx, Hx)), this.auraDrawn
      }
      async showAura(xx, Hx) {
        var Ox, rx, Kx;
        const hx = ++this.auraSeq;
        if (null === (Ox = this.aura) || void 0 === Ox || Ox.dispose(!1), this.aura = null, !Hx) return;
        const cx = await (0, Px.i)().catch((Hx => (console.error(`Couldn't load the preview's particles for ${xx}:`, Hx), null)));
        if (!cx || hx !== this.auraSeq) return;
        const {
          scale: Jx
        } = this, {
          opts: tx,
          half: Sx
        } = (0, Yx.d)(Hx), Dx = cx(this.oN, `aura|${xx}`, tx.ji), ox = this.particleTexture(Hx.particles.texture);
        Dx.texture = ox, (0, Fx.c)(Dx, {
          ...tx,
          minSize: tx.minSize * Jx,
          maxSize: tx.maxSize * Jx,
          minEmitPower: tx.minEmitPower * Jx,
          maxEmitPower: tx.maxEmitPower * Jx,
          gravity: tx.gravity && [tx.gravity[0] * Jx, tx.gravity[1] * Jx, tx.gravity[2] * Jx]
        }), Dx.emitRate = tx.emitRate, Dx.createBoxEmitter(Mx(null !== (rx = tx.dir1) && void 0 !== rx ? rx : Gx), Mx(null !== (Kx = tx.dir2) && void 0 !== Kx ? Kx : Gx), Mx(Sx, -Jx), Mx(Sx, Jx));
        const [Xx, Ix, jx] = Hx.offset;
        Dx.emitter = new ix.hj(Xx * Jx, (Ix - 1) * Jx, jx * Jx), Dx.start(), this.aura = Dx;
        const Nx = ox.mirror;
        Nx.isReady() || Nx.loadingError || await new Promise((Hx => {
          Nx.onLoadObservable.addOnce((() => {
            Hx()
          })), Nx.getInternalTexture().onErrorObservable.addOnce((Ox => {
            let {
              message: rx
            } = Ox;
            console.error(`Preview aura ${xx}'s texture failed to load: ${rx}`), Hx()
          }))
        }))
      }
      writePose(xx) {
        var Hx;
        if (!this.shownPet) return;
        const Ox = (0, zx.h)(this.petName),
          {
            scale: rx
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, Ox);
        const [Kx, hx, cx] = Ox.followOffset, {
          node: Jx
        } = this.shownPet;
        Jx.position.set(Kx * rx, (hx + (0, Wx.f)(Ox, xx) - 1) * rx, cx * rx), Jx.rotation.y = Ox.yawOffset, Jx.Co.NHx(Ox.scale * rx), null !== (Hx = Ox.clips) && void 0 !== Hx && Hx.fly && this.shownPet.play(Ox.clips.fly, xx)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(xx, Hx) {
        var Ox, rx, Kx;
        const {
          node: hx
        } = xx;
        hx.position.NHx(0), hx.rotation.y = Hx.yawOffset, hx.Co.NHx(1);
        const cx = null !== (Ox = null === (rx = Hx.clips) || void 0 === rx ? void 0 : rx.perch) && void 0 !== Ox ? Ox : null === (Kx = Hx.clips) || void 0 === Kx ? void 0 : Kx.fly;
        cx && xx.play(cx, 0);
        const {
          min: Jx,
          max: tx
        } = hx.getHierarchyBoundingVectors(!0), Sx = 2 * this.scale / (tx.y - Jx.y);
        hx.Co.NHx(Sx), hx.position.set(-(Jx.x + tx.x) / 2 * Sx, -(Jx.y + tx.y) / 2 * Sx, -(Jx.z + tx.z) / 2 * Sx)
      }
      petNode(xx) {
        let Hx = this.petNodes.get(xx);
        return Hx || (Hx = (0, fx.e)(this.oN, xx, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((Hx => {
          const Ox = new Tx.e(`pet|${xx}`, this.oN);
          Ox.aY(!1);
          for (const xx of Hx.rootNodes) xx.parent = Ox, (0, fx.g)(xx, !0);
          return new bx(Ox)
        }), (Hx => {
          throw this.petNodes.delete(xx), console.error(`Failed to load preview pet ${xx}:`, Hx), Hx
        })), this.petNodes.set(xx, Hx)), Hx
      }
      particleTexture(xx) {
        let Hx = this.particleTextures.get(xx);
        return Hx || (Hx = (0, ax.w)(this.oN, (0, ux.f)(xx)), this.particleTextures.set(xx, Hx)), Hx
      }
    }
    var mx = Ox(43156),
      sx = Ox(43165),
      nx = Ox(43179);

    function lx(xx) {
      const Hx = [],
        Ox = [],
        rx = [],
        Kx = [],
        hx = void 0 !== xx.width ? xx.width : void 0 !== xx.size ? xx.size : 1,
        cx = void 0 !== xx.height ? xx.height : void 0 !== xx.size ? xx.size : 1,
        Jx = 0 === xx.sideOrientation ? 0 : xx.sideOrientation || sx.d.DEFAULTSIDE,
        tx = hx / 2,
        Sx = cx / 2;
      Ox.push(-tx, -Sx, 0), rx.push(0, 0, -1), Kx.push(0, nx.c ? 1 : 0), Ox.push(tx, -Sx, 0), rx.push(0, 0, -1), Kx.push(1, nx.c ? 1 : 0), Ox.push(tx, Sx, 0), rx.push(0, 0, -1), Kx.push(1, nx.c ? 0 : 1), Ox.push(-tx, Sx, 0), rx.push(0, 0, -1), Kx.push(0, nx.c ? 0 : 1), Hx.push(0), Hx.push(1), Hx.push(2), Hx.push(0), Hx.push(2), Hx.push(3), sx.d._ComputeSides(Jx, Ox, Hx, rx, Kx, xx.frontUVs, xx.backUVs);
      const Dx = new sx.d;
      return Dx.indices = Hx, Dx.positions = Ox, Dx.normals = rx, Dx.uvs = Kx, Dx
    }

    function ex(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const rx = new mx.c(xx, Ox);
      Hx.sideOrientation = mx.c._GetDefaultSideOrientation(Hx.sideOrientation), rx._originalBuilderSideOrientation = Hx.sideOrientation;
      return lx(Hx).applyToMesh(rx, Hx.updatable), Hx.sourcePlane && (rx.translate(Hx.sourcePlane.normal, -Hx.sourcePlane.d), rx.setDirection(Hx.sourcePlane.normal.scale(-1))), rx
    }
    let px = !1;
    px || (px = !0, sx.d.CreatePlane = lx, mx.c.CreatePlane = (xx, Hx, Ox, rx, Kx) => ex(xx, {
      size: Hx,
      width: Hx,
      height: Hx,
      sideOrientation: Kx,
      updatable: rx
    }, Ox));
    var Ex = Ox(43772),
      Rx = Ox(43763),
      Ux = Ox(38304),
      qx = Ox(38315),
      Lx = Ox(38395),
      Vx = Ox(41240),
      wx = Ox(41256),
      Bx = Ox(41248);
    class Zx {
      constructor(xx, Hx) {
        this.scale = Hx, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new Ex.e("previewNametag", this.canvas, xx, !1, Nx.d.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const Ox = new jx.StandardMaterial("previewNametag", xx);
        Ox.diffuseTexture = this.texture, Ox.useAlphaFromDiffuseTexture = !0, Ox.emissiveColor = Ix.Color3.White(), Ox.disableLighting = !0, this.plane = ex("previewNametag", {
          size: 1
        }, xx), this.plane.material = Ox, this.plane.billboardMode = Rx.e.BILLBOARDMODE_ALL, this.plane.renderingGroupId = Bx.c, this.plane.XN = !1, this.plane.aY(!1)
      }
      set(xx) {
        var Hx;
        if (xx !== this.shown) {
          if (this.shown = xx, null === (Hx = this.stopRedrawing) || void 0 === Hx || Hx.call(this), this.stopRedrawing = null, null === xx || void 0 === xx || !xx.name) return this.heightPx = 0, void this.plane.aY(!1);
          Lx.n.untilLoadedFor(xx.name).then((() => {
            this.shown === xx && (this.draw(xx), this.stopRedrawing = (0, Lx.j)((() => {
              this.draw(xx)
            })))
          }))
        }
      }
      update(xx, Hx) {
        if (0 === this.heightPx) return;
        const Ox = -this.scale,
          rx = wx.b + Hx,
          Kx = rx * this.scale + Ox,
          hx = xx.position,
          cx = Math.hypot(hx.x, hx.y - Kx, hx.z) / this.scale,
          Jx = 2 * cx * Math.tan(xx.fov / 2) * xx.rj().getAspectRatio(xx),
          tx = Math.min((0, wx.d)(cx), .9 * Jx / (Vx.e.TEXT_PLANE_RATIO * this.widthPx)),
          Sx = tx * Vx.e.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, Ox + (rx + .5 * Sx - .05) * this.scale, 0);
        const Dx = tx * Vx.e.TEXT_PLANE_RATIO * this.scale;
        this.plane.Co.set(Dx * this.widthPx, Dx * this.heightPx, 1)
      }
      draw(xx) {
        const Hx = (0, Ux.e)(this.canvas),
          Ox = (0, qx.c)({
            name: xx.name,
            ranks: xx.ranks,
            colour: xx.nameColour,
            mesh: !0
          }, Hx, Lx.z);
        if (null === Ox) return this.heightPx = 0, void this.plane.aY(!1);
        this.texture.scaleTo(Math.ceil(2 * Ox.width), Math.ceil(2 * Ox.height)), Hx.scale(2, 2), Ox.draw(Hx), this.texture.update(), this.widthPx = Ox.width, this.heightPx = Ox.height, this.plane.aY(!0)
      }
    }
    var gx = Ox(224);
    const Cx = {
        hat: {
          hat_0_0: 141,
          hat_0_1: 141,
          hat_0_2: 141,
          hat_0_3: 141,
          hat_0_4: 141,
          hat_0_5: 141,
          hat_0_6: 141,
          hat_13_0: 148,
          hat_13_1: 148,
          hat_13_2: 148,
          hat_13_3: 148,
          hat_13_4: 148,
          hat_13_5: 148,
          hat_13_6: 148,
          hat_14_0: 170,
          hat_14_1: 170,
          hat_14_2: 170,
          hat_14_3: 170,
          hat_14_4: 170,
          hat_14_5: 170,
          hat_14_6: 170,
          hat_15_0: 137,
          hat_15_1: 137,
          hat_15_2: 137,
          hat_15_3: 137,
          hat_15_4: 137,
          hat_15_5: 137,
          hat_15_6: 137,
          hat_16_0: 138,
          hat_16_1: 138,
          hat_16_2: 138,
          hat_16_3: 138,
          hat_16_4: 138,
          hat_16_5: 138,
          hat_17_0: 164,
          hat_17_1: 164,
          hat_17_2: 164,
          hat_17_3: 164,
          hat_17_4: 164,
          hat_18_0: 131,
          hat_18_1: 131,
          hat_18_2: 131,
          hat_18_3: 131,
          hat_18_4: 131,
          hat_18_5: 131,
          hat_19_0: 150,
          hat_19_1: 150,
          hat_19_2: 150,
          hat_19_3: 150,
          hat_19_4: 150,
          hat_1_0: 133,
          hat_1_1: 133,
          hat_1_2: 133,
          hat_1_3: 133,
          hat_1_4: 133,
          hat_1_5: 133,
          hat_1_6: 133,
          hat_20_0: 132,
          hat_20_1: 132,
          hat_20_2: 132,
          hat_20_3: 132,
          hat_20_4: 132,
          hat_20_5: 132,
          hat_22_0: 139,
          hat_22_1: 139,
          hat_22_2: 139,
          hat_22_3: 139,
          hat_22_4: 139,
          hat_22_5: 139,
          hat_22_6: 139,
          hat_22_7: 139,
          hat_23_0: 160,
          hat_24_0: 136,
          hat_24_1: 136,
          hat_24_2: 136,
          hat_25_0: 136,
          hat_25_1: 136,
          hat_25_2: 136,
          hat_26_0: 147,
          hat_27_0: 199,
          hat_27_1: 199,
          hat_27_2: 199,
          hat_27_3: 199,
          hat_27_4: 199,
          hat_28_0: 161,
          hat_28_1: 161,
          hat_28_2: 161,
          hat_29_0: 161,
          hat_29_1: 161,
          hat_29_2: 161,
          hat_29_3: 161,
          hat_2_0: 134,
          hat_2_1: 134,
          hat_2_2: 134,
          hat_2_3: 134,
          hat_2_4: 134,
          hat_2_5: 134,
          hat_2_6: 134,
          hat_30_0: 172,
          hat_30_1: 172,
          hat_30_2: 172,
          hat_31: 142,
          hat_32: 154,
          hat_33: 154,
          hat_34: 153,
          hat_35: 151,
          hat_36: 170,
          hat_37: 151
        },
        head: {
          head_10_0: 139,
          head_10_1: 139,
          head_10_2: 139,
          head_10_3: 139,
          head_10_4: 139,
          head_10_5: 139,
          head_10_6: 139,
          head_11_0: 156,
          head_11_1: 156,
          head_11_2: 156,
          head_11_3: 156,
          head_11_4: 156,
          head_11_5: 156,
          head_11_6: 156,
          head_14_0: 141,
          head_14_1: 141,
          head_14_2: 141,
          head_14_3: 141,
          head_14_4: 141,
          head_14_5: 141,
          head_15_0: 137,
          head_15_1: 137,
          head_15_2: 137,
          head_15_3: 137,
          head_15_4: 137,
          head_15_5: 137,
          head_21_0: 131,
          head_21_1: 131,
          head_21_2: 131,
          head_21_3: 131,
          head_21_4: 131
        },
        back: {
          back_11: 135
        }
      },
      kx = wx.b - .05;
    class yx {
      constructor(xx, Hx, Ox) {
        this.camera = xx, this.scale = Hx, this.pitch = Ox, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(xx, Hx) {
        this.worn.set(xx, Hx), this.raise()
      }
      setFits(xx) {
        this.fits = xx, this.raise()
      }
      orbit(xx) {
        this.raiseTo(0), xx(), this.raise()
      }
      raise() {
        let xx = 0;
        for (const [Ox, rx] of this.worn) {
          var Hx;
          xx = Math.max(xx, null !== (Hx = (0, gx.b)(Cx[Ox], rx)) && void 0 !== Hx ? Hx : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, xx / 64 + .1 - kx) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(xx) {
        const {
          fov: Hx
        } = this.camera, Ox = this.pitch, rx = xx => Math.cos(Ox) + Math.sin(Ox) * Math.tan(Ox - Math.PI / 2 + xx), Kx = (xx - this.applied) / (rx(Hx / 2) - rx(-Hx / 2));
        this.camera.radius += Kx, this.camera.target.y -= Kx * rx(-Hx / 2), this.applied = xx
      }
    }
    var vx = Ox(39512),
      xH = (Ox(43719), Ox(43233), Ox(43721), Ox(36047)),
      HH = Ox(38296),
      OH = Ox(43782);
    let rH, KH, hH, cH, JH, tH, SH, DH, oH, iH, XH, IH, jH;
    const NH = 8.33,
      AH = document.createElement("canvas");
    async function fH() {
      await new Promise((xx => {
        setTimeout((() => {
          xx()
        }), 100)
      }))
    }
    AH.classList.add("CharCustomisationPreviewCanvas");
    const TH = {};

    function aH(xx, Hx) {
      if (!cH) return;
      const cx = (0, Kx.f)();
      if (cx.bR(!1), rx.d.Player.meshApi.updatePlayerCosmetic(cx.sL, SH, xx, Hx, !0), IH.wear(xx, Hx), "cape" === xx)
        if (Hx === hx.d) JH.aY(!1);
        else {
          JH.aY(!0);
          JH.material.diffuseTexture = new Nx.d(Ox(41182)(`./cape_${Hx}.png`), JH.qL(), {
            invertY: !1,
            samplingMode: Nx.d.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === xx ? TH.pet = iH.setPet(Hx) : "aura" === xx ? TH.aura = iH.setAura(Hx) : TH[xx] = oH.update(xx, Hx)
    }

    function PH(xx, Hx) {
      const [Ox, rx] = (0, HH.i)(xx, Hx, window.devicePixelRatio);
      rH.setSize(Math.max(Ox, Math.floor(xx)), Math.max(rx, Math.floor(Hx)))
    }
    let zH = 0;
    class WH {
      constructor(xx, Hx) {
        var Ox;
        this.framing = Hx, this.ready = jH, this.dev = {
          canvas: () => AH,
          captureFrame: xx => (0, OH.b)((() => this.closed ? null : AH), (xx => {
            const Hx = hH.onAfterRenderObservable.addOnce(xx);
            return () => {
              hH.onAfterRenderObservable.remove(Hx)
            }
          }), xx),
          isolateHead(xx) {
            const Hx = tH.getNodeNames(SH);
            for (let Ox = 0; Ox < Hx.length; Ox++) "HeadMesh" !== Hx[Ox] && "__root__" !== Hx[Ox] && "TorsoNode" !== Hx[Ox] && tH.setNodeEnabled(SH, Ox, !1);
            if (xx) {
              const xx = tH.getNamedNode(SH, "HeadMesh");
              tH.setNodeDisableColorWrite(SH, xx, !0, (xx => {
                const Hx = new jx.StandardMaterial(`${xx.name}_depthOnly`, xx.qL());
                return Hx.disableColorWrite = !0, Hx
              }))
            }
            tH.setPosition(SH, 0, -12, 0), XH.set(null), aH("pet", "pet_none"), aH("aura", "aura_none")
          },
          fitOutfit: xx => {
            IH.setFits(xx && "player" === this.framing)
          },
          isolatePet() {
            const xx = tH.getNodeNames(SH).length;
            for (let Hx = 0; Hx < xx; Hx++) tH.setNodeEnabled(SH, Hx, !1);
            JH.aY(!1), aH("aura", "aura_none"), XH.set(null), iH.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (Ox = XH) || void 0 === Ox || Ox.set(null);
        const rx = xx.getBoundingClientRect();
        PH(rx.width, rx.height), zH++, rH.stopRenderLoop(), rH.runRenderLoop((() => {
          var xx, Hx, Ox, rx;
          null === (xx = DH) || void 0 === xx || xx.render(rH.getDeltaTime());
          const Kx = performance.now() / 1e3;
          null === (Hx = oH) || void 0 === Hx || Hx.writePoses(Kx), null === (Ox = iH) || void 0 === Ox || Ox.writePose(Kx), null === (rx = XH) || void 0 === rx || rx.update(KH, IH.rise), hH.render()
        }))
      }
      isReady() {
        return !!cH
      }
      setCosmetic(xx, Hx) {
        aH(xx, Hx)
      }
      setNametag(xx) {
        var Hx;
        null === (Hx = XH) || void 0 === Hx || Hx.set(xx)
      }
      playEmote(xx) {
        if (!DH) return;
        if (!xx) return void DH.stopAnimation(tx.d.Emote);
        const Hx = (0, cx.e)((0, Jx.m)(xx).animation);
        DH.startAnimation(Hx, tx.d.Emote, 0, Jx.e)
      }
      async untilDrawn(xx) {
        if (await fH(), "cape" === xx && JH) {
          const xx = JH.material,
            Hx = null === xx || void 0 === xx ? void 0 : xx.diffuseTexture;
          Hx && !Hx.isReady() && (await new Promise((xx => {
            Hx.onLoadObservable.addOnce((() => {
              xx()
            }))
          })), await fH())
        }
        TH[xx] && (await TH[xx], await fH()), await hH.whenReadyAsync(), await new Promise((xx => {
          hH.onAfterRenderObservable.addOnce((() => {
            xx()
          }))
        }))
      }
      setOrbit(xx) {
        YH(xx)
      }
      resetCamera() {
        KH.inertialAlphaOffset = 0, KH.inertialBetaOffset = 0, KH.inertialRadiusOffset = 0, IH.setFits("player" === this.framing), YH(xH.e[this.framing])
      }
      resize(xx, Hx) {
        PH(xx, Hx)
      }
      close() {
        var xx;
        this.closed || (this.closed = !0, zH--, 0 === zH && (rH.stopRenderLoop(), null === (xx = XH) || void 0 === xx || xx.set(null)))
      }
    }

    function YH(xx) {
      let {
        yaw: Hx,
        pitch: Ox,
        radius: rx,
        target: Kx
      } = xx;
      IH.orbit((() => {
        KH.alpha = Hx, KH.beta = Ox, rx && (KH.radius = rx), Kx && KH.target.set(Kx[0], Kx[1], Kx[2])
      }))
    }

    function FH(xx, Hx) {
      return xx.appendChild(AH), rH || function() {
        rH = new Sx.e(AH, !0, {
          preserveDrawingBuffer: !0
        });
        const xx = (0, Kx.f)();
        rH.hhx = xx.yo.engine.hhx, hH = new Dx.c(rH), hH.clearColor = new Ix.e(0, 0, 0, 0), hH.ambientColor = new Ix.Color3(1, 1, 1), KH = new ox.d("AA", 0, 0, 1, ix.hj.Zero(), hH), KH.attachControl(AH, !0), KH.panningSensibility = 0, IH = new yx(KH, NH, xH.e.player.pitch), jH = (0, rx.x)("Player", hH, !0).then((Hx => {
          cH = Hx.meshApi, JH = Hx.capeMesh, tH = xx.yo.rV, SH = (0, rx.m)("Player", NH, !0, !0), tH.setPosition(SH, 0, -NH, 0);
          const Ox = tH.getNamedNode(SH, "BodyMesh");
          tH.attachTransformNode(JH, SH, Ox), tH.set(SH, "aOpacity", 1), tH.Xw(SH, "aOpacity", 1), oH = new fx.c(hH, tH, SH), iH = new Qx(hH, NH), XH = new Zx(hH, NH), DH = new Ax.AnimatorState, DH.xX = xx, DH.thinInstMgr = tH, DH.KV = SH, DH.dKx = tH.qKx(SH, 0), DH.modelLifeformType = "Player", DH.nodeNameAliases = (0, vx.d)("Player").nodeNameAliases;
          const Kx = JH.Kw().boundingBox;
          JH.position.y = ((24 - Kx.maximum.y + Kx.minimum.y) / 2 - 1 / 32) / NH, JH.position.z = -1 / NH, JH.rotationQuaternion = null;
          const hx = Math.PI / 18,
            cx = Kx.maximum.y / NH;
          JH.rotation.x = hx;
          const Jx = Math.cos(hx),
            tx = Math.sin(hx);
          JH.position.y += cx * (1 - Jx) + 0 * tx, JH.position.z -= cx * tx + 0 * (1 - Jx);
          const Sx = new jx.StandardMaterial("capeMaterial", JH.qL());
          JH.material = Sx;
          const Dx = new Ix.Color3(1, 1, 1);
          Sx.diffuseColor = new Ix.Color3, Sx.specularColor = new Ix.Color3, Sx.emissiveColor = new Ix.Color3, Sx.ambientColor = new Ix.Color3, Dx.scaleToRef(.43, Sx.diffuseColor), Dx.scaleToRef(1.75, Sx.ambientColor), Sx.freeze();
          const ox = new Xx.e("light", new ix.hj(-.1, 1, -.3), hH);
          ox.diffuse = new Ix.Color3(1, 1, 1), ox.specular = new Ix.Color3(1, 1, 1), ox.groundColor = new Ix.Color3(.5, .5, .5)
        }))
      }(), new WH(xx, Hx)
    }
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
  38420: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      e: () => cx
    });
    var rx = Ox(4792);
    let Kx = null,
      hx = null;

    function cx() {
      return hx ??= Ox.e(248).then((() => Ox(38275))).then((xx => {
        let {
          ITEM_SPRITES: Hx,
          ITEM_SPRITES_WITHOUT_FILE: Ox,
          ITEM_FILES_WITHOUT_SPRITE: hx
        } = xx;
        Kx = function(xx, Hx, Ox) {
          const Kx = new Set,
            hx = (0, rx.z)(Hx);
          let cx = 0;
          for (const [rx, Jx] of xx.entries()) rx === hx[cx] ? cx++ : Kx.add(Jx);
          if ("" !== Ox)
            for (const Jx of Ox.split(rx.s)) Kx.add(Jx);
          return Kx
        }(Hx.split(rx.s), Ox, hx)
      }), (xx => {
        throw hx = null, xx
      })), hx
    }

    function Jx(xx) {
      var Hx, Ox;
      return null !== (Hx = null === (Ox = Kx) || void 0 === Ox ? void 0 : Ox.has(xx)) && void 0 !== Hx && Hx
    }
  },
  35895: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(1518);

    function Kx() {
      var xx, Hx;
      return null !== (xx = null === (Hx = screen.orientation) || void 0 === Hx ? void 0 : Hx.type) && void 0 !== xx ? xx : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const hx = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Kx() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Kx(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, rx.gj)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const xx of this.resizers) xx()
          }
        }), 1e3)
      }
      heldSizer(xx) {
        let Hx = !1;
        return () => {
          if (Hx && this.isHeld()) return null;
          const Ox = xx();
          return Hx ||= null !== Ox, Ox
        }
      }
      onRelease(xx) {
        return this.resizers.add(xx), () => {
          this.resizers.delete(xx)
        }
      }
    }
  },
  38304: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(xx, Hx).getContext("2d", Ox);
      const rx = document.createElement("canvas");
      return rx.width = xx, rx.height = Hx, rx.getContext("2d", Ox)
    }

    function Kx(xx, Hx) {
      return xx.getContext("2d", Hx)
    }
    Ox.d(Hx, {
      e: () => Kx,
      f: () => rx
    })
  },
  43782: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox) {
      return new Promise((rx => {
        const Kx = setTimeout((() => {
            hx(), rx(null)
          }), Ox),
          hx = Hx((() => {
            clearTimeout(Kx);
            const Hx = xx();
            rx(null === Hx ? null : function(xx) {
              if (0 === xx.width || 0 === xx.height) return null;
              const Hx = document.createElement("canvas");
              Hx.width = xx.width, Hx.height = xx.height;
              const Ox = Hx.getContext("2d");
              return Ox ? (Ox.drawImage(xx, 0, 0), Hx) : null
            }(Hx))
          }))
      }))
    }
    Ox.d(Hx, {
      b: () => rx
    })
  },
  38296: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx,
      i: () => hx
    });
    const rx = 4e5,
      Kx = 2;

    function hx(xx, Hx, Ox) {
      let [hx, cx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, Hx], Jx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rx, tx = Math.min(Number.isFinite(Ox) && Ox > 0 ? Ox : 1, Kx);
      const Sx = Math.max(0, hx, xx) * Math.max(0, cx, Hx) * tx * tx;
      return Sx > Jx && (tx *= Math.sqrt(Jx / Sx)), [Math.max(1, Math.floor(Math.max(0, xx) * tx)), Math.max(1, Math.floor(Math.max(0, Hx) * tx))]
    }
  },
  38324: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => zx,
      f: () => dx,
      h: () => Gx,
      l: () => bx
    });
    var rx = Ox(38332),
      Kx = Ox(8244),
      hx = Ox(8336),
      cx = Ox(38339),
      Jx = Ox(38344),
      tx = Ox(38348),
      Sx = Ox(8640),
      Dx = Ox(8760),
      ox = Ox(38355),
      ix = Ox(8967),
      Xx = Ox(8099),
      Ix = Ox(9215),
      jx = Ox(38363),
      Nx = Ox(38365),
      Ax = Ox(9235),
      fx = Ox(38368),
      Tx = Ox(38376),
      ax = Ox(409);
    const Px = {
        redTeam: hx.g,
        blueTeam: Nx.g,
        greenTeam: Tx.i,
        yellowTeam: Ax.h,
        cyanTeam: tx.d,
        whiteTeam: Xx.faPlus,
        pinkTeam: Dx.c,
        grayTeam: ox.h,
        blackTeam: jx.d,
        orangeTeam: fx.h,
        lilacTeam: cx.e,
        purpleTeam: ix.f,
        magentaTeam: Jx.d,
        brownTeam: rx.e,
        limeTeam: Kx.faBolt,
        lightGrayTeam: Sx.f,
        lightBlueTeam: Ix.e
      },
      zx = Object.fromEntries(Object.values(Px).map((xx => [Wx(xx), xx])));

    function Wx(xx) {
      return `team-${xx.iconName}`
    }
    const Yx = new Map;
    for (const [Mx, Qx] of Object.entries(Px)) {
      const xx = Wx(Qx),
        Hx = ax.H[Mx];
      Hx && Yx.set(Hx.toLowerCase(), {
        icon: xx,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Fx = !1;
    const ux = new Set;

    function dx(xx) {
      if (xx !== Fx) {
        Fx = xx;
        for (const xx of ux) xx()
      }
    }

    function Gx(xx) {
      var Hx;
      return "string" === typeof xx && Fx && null !== (Hx = Yx.get(xx.toLowerCase())) && void 0 !== Hx ? Hx : null
    }

    function bx(xx) {
      return ux.add(xx), () => {
        ux.delete(xx)
      }
    }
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
  38403: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Dx,
      d: () => tx,
      h: () => Jx,
      l: () => Sx
    });
    var rx = Ox(2322);
    let Kx = null,
      hx = 0;
    const cx = new Set;

    function Jx() {
      return Kx
    }

    function tx() {
      return hx
    }

    function Sx(xx) {
      Kx = xx, hx++, (0, rx.e)();
      for (const Hx of cx) Hx()
    }

    function Dx(xx) {
      cx.add(xx)
    }
  },
  38412: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      e: () => Jx
    });
    var rx = Ox(38420);
    let Kx = null,
      hx = null;

    function cx() {
      return Kx ??= Ox.e(75).then((() => Ox(43791))).catch((xx => {
        throw Kx = null, xx
      })), Kx
    }

    function Jx() {
      return hx ??= Promise.all([cx(), (0, rx.e)()]).then((xx => {
        let [Hx] = xx;
        return Hx
      }), (xx => {
        throw hx = null, xx
      })), hx
    }
  },
  38315: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => zx
    });
    var rx = Ox(5566),
      Kx = Ox(1452),
      hx = Ox(716),
      cx = Ox(2432),
      Jx = Ox(38324),
      tx = Ox(38311);
    const Sx = 10,
      Dx = 3,
      ox = 3,
      ix = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      Xx = 64,
      Ix = 69,
      jx = {
        icon: cx.b,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function Nx(xx) {
      return "object" !== typeof xx || null === xx || Array.isArray(xx) ? void 0 : xx
    }
    const Ax = new Set(rx.e);

    function fx(xx, Hx) {
      return "string" === typeof xx ? (0, tx.u)(xx, Hx) : Hx
    }

    function Tx(xx) {
      return fx(xx.width, Dx)
    }

    function ax(xx, Hx) {
      var Ox;
      const rx = null !== (Ox = xx.applyTo) && void 0 !== Ox ? Ox : "both";
      return "both" === rx || rx === Hx
    }

    function Px(xx) {
      const Hx = Tx(xx);
      return "glow" === xx.style ? Hx * ox : Math.ceil(Hx / 2) + 1
    }

    function zx(xx, Hx, Ox) {
      var rx, cx;
      const Dx = null !== (rx = Nx(xx.info)) && void 0 !== rx ? rx : {},
        zx = "string" === typeof xx.name ? xx.name : "",
        Wx = Dx.subtitle;
      if (Array.isArray(Dx.content) && 0 === Dx.content.length && !(Array.isArray(Wx) && Wx.length > 0)) return null;
      const Yx = "number" === typeof xx.hideNameSeed ? xx.hideNameSeed : null,
        Fx = "" === zx || !0 === xx.mesh ? zx : (0, Kx.e)(zx, !Ox.canSeeRealPlayerNames, Yx);
      if (!Fx && !Dx.content) return null;
      const ux = "string" === typeof xx.colour ? xx.colour : "default",
        dx = Object.hasOwn(hx.r, ux) ? hx.r[ux] : void 0,
        Gx = Dx.content ? (0, tx.i)(Dx.content, tx.d.DEFAULT_FONT_SIZE, Ox, dx) : [{
          kind: "text",
          text: Fx,
          size: tx.d.DEFAULT_FONT_SIZE,
          colour: dx
        }],
        bx = [],
        Mx = "boolean" === typeof xx.player ? xx.player : Array.isArray(xx.ranks),
        Qx = Mx ? (0, Jx.h)(Dx.backgroundColor) : null;
      Qx && bx.push({
        kind: "rank",
        rank: Qx
      });
      for (const Kx of Array.isArray(xx.ranks) ? xx.ranks : []) {
        const xx = (0, tx.w)(Kx);
        null !== xx && void 0 !== xx && xx.nameTag && xx.visible && bx.push({
          kind: "rank",
          rank: xx
        })
      }
      bx.push(...Gx), Mx && "" !== zx && Ox.isFriend(zx) && bx.push({
        kind: "rank",
        rank: jx
      }), "number" === typeof xx.Wt && bx.push({
        kind: "text",
        text: ` ${xx.Wt}m`,
        size: tx.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const mx = Wx ? (0, tx.i)(Wx, tx.d.DEFAULT_SUBTITLE_FONT_SIZE, Ox) : null,
        sx = "string" === typeof Dx.backgroundColor ? Dx.backgroundColor : "#22283b",
        nx = "string" === typeof Dx.subtitleBackgroundColor ? Dx.subtitleBackgroundColor : "#1a1e2d",
        lx = Nx(Dx.healthbar),
        ex = Nx(Dx.border),
        px = Array.isArray(xx.effects) ? xx.effects.filter((xx => "string" === typeof xx && Ax.has(xx))) : [],
        Ex = "number" === typeof xx.health ? Math.max(0, Math.min(1, xx.health)) : null,
        Rx = (0, tx.g)(bx, Hx, Ox),
        Ux = (0, tx.g)(null !== mx && void 0 !== mx ? mx : [], Hx, Ox),
        qx = {
          width: tx.d.EFFECT_ICON_SIZE * px.length,
          height: px.length > 0 ? tx.d.EFFECT_ICON_SIZE : 0
        },
        Lx = ex && ax(ex, "nametag") ? Px(ex) : 0,
        Vx = fx(null === lx || void 0 === lx ? void 0 : lx.height, Sx),
        wx = ex && ax(ex, "healthbar") ? Px(ex) : 0,
        Bx = "never" === (null !== (cx = null === lx || void 0 === lx ? void 0 : lx.display) && void 0 !== cx ? cx : "onDamage") ? 0 : Vx + wx,
        Zx = Math.max(qx.height, Lx),
        gx = Math.max(tx.d.VERTICAL_PADDING, Bx, Lx);
      let Cx = Math.max(Rx.width, Ux.width, qx.width);
      if (ex) {
        const xx = Px(ex) + tx.d.HORIZONTAL_PADDING / 2;
        Cx = Math.max(Cx, Math.max(Rx.width, Ux.width) + tx.d.HORIZONTAL_PADDING + 2 * xx)
      }
      const kx = Rx.height + Ux.height + Zx + gx,
        yx = Rx.width + tx.d.HORIZONTAL_PADDING,
        vx = Ux.width + tx.d.HORIZONTAL_PADDING,
        xH = Math.max(yx, vx),
        HH = (Cx - xH) / 2,
        OH = Math.max(qx.height, Lx);
      return {
        width: Cx,
        height: kx,
        draw: xx => {
          const Hx = [];
          if (xx.fillStyle = sx, xx.fillRect(HH, OH, xH, Rx.height), (0, tx.r)(bx, (Cx - yx) / 2 + tx.d.HORIZONTAL_PADDING / 2, OH, Rx.height, xx, Ox, Hx), mx) {
            const rx = OH + Rx.height;
            xx.fillStyle = nx, xx.fillRect(HH, rx, xH, Ux.height), (0, tx.r)(mx, (Cx - vx) / 2 + tx.d.HORIZONTAL_PADDING / 2, rx, Ux.height, xx, Ox, Hx)
          }
          let rx = null;
          if (null !== Ex) {
            const Hx = kx - Vx - wx;
            null !== lx && void 0 !== lx && lx.backgroundColour && (xx.fillStyle = lx.backgroundColour, xx.fillRect(HH, Hx, xH, Vx)), xx.fillStyle = function(xx, Hx) {
              const Ox = null === xx || void 0 === xx ? void 0 : xx.foregroundColour;
              if ("string" === typeof Ox) return Ox;
              const rx = [...Array.isArray(Ox) && Ox.length > 0 ? Ox : ix].sort(((xx, Hx) => xx.healthFraction - Hx.healthFraction)),
                Kx = rx.find((xx => Hx <= xx.healthFraction));
              return (null !== Kx && void 0 !== Kx ? Kx : rx[rx.length - 1]).colour
            }(lx, Ex), xx.fillRect(HH, Hx, Math.round(xH * Ex), Vx), rx = {
              x: HH,
              y: Hx,
              width: xH,
              height: Vx
            }
          }
          if (ex) {
            const Hx = [];
            ax(ex, "nametag") && Hx.push({
              x: HH,
              y: OH,
              width: xH,
              height: Rx.height + (mx ? Ux.height : 0)
            }), rx && ax(ex, "healthbar") && Hx.push(rx), Hx.length > 0 && function(xx, Hx, Ox) {
              const rx = Tx(Hx),
                Kx = rx / 2,
                hx = xx => xx.width > 0 && xx.height > 0,
                cx = Ox.map((xx => ({
                  x: xx.x + Kx,
                  y: xx.y + Kx,
                  width: xx.width - rx,
                  height: xx.height - rx
                }))).filter(hx);
              if (0 === cx.length) return;
              const Jx = Hx => {
                const Ox = Hx.filter(hx);
                if (0 !== Ox.length) {
                  xx.beginPath();
                  for (const Hx of Ox) xx.rect(Hx.x, Hx.y, Hx.width, Hx.height);
                  xx.stroke()
                }
              };
              if (xx.save(), xx.strokeStyle = Hx.colour, xx.lineWidth = rx, xx.lineJoin = "round", "glow" === Hx.style) xx.shadowColor = Hx.colour, xx.shadowBlur = rx * ox, Jx(cx), Jx(cx);
              else if ("double" === Hx.style) {
                Jx(cx);
                const xx = rx + 2;
                Jx(cx.map((Hx => ({
                  x: Hx.x + xx,
                  y: Hx.y + xx,
                  width: Hx.width - 2 * xx,
                  height: Hx.height - 2 * xx
                }))))
              } else Jx(cx);
              xx.restore()
            }(xx, ex, Hx)
          }(0, tx.k)(Hx, xx);
          for (let Kx = 0; Kx < px.length; Kx++) {
            const Hx = Ox.effectImage(px[Kx]);
            Hx && (xx.imageSmoothingEnabled = !1, xx.drawImage(Hx, 5 + Ix * Kx, 5, Xx, Xx))
          }
        }
      }
    }
  },
  38311: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      g: () => fx,
      i: () => Xx,
      k: () => Px,
      n: () => ax,
      r: () => Tx,
      u: () => Sx,
      w: () => ox
    });
    var rx = Ox(716),
      Kx = Ox(390);
    const hx = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      cx = 41;

    function Jx(xx) {
      return `bolder ${xx}px 'Jetbrains Mono'`
    }

    function tx(xx) {
      return "object" === typeof xx && null !== xx
    }

    function Sx(xx, Hx) {
      const Ox = "number" === typeof xx ? xx : "string" === typeof xx ? Number(xx.replace("px", "")) : NaN;
      return Number.isFinite(Ox) && Ox > 0 ? Ox : Hx
    }

    function Dx(xx) {
      return tx(xx) ? xx : void 0
    }

    function ox(xx) {
      const Hx = "number" === typeof xx ? rx.s[xx] : xx;
      return "string" === typeof Hx && Object.hasOwn(rx.i, Hx) ? rx.i[Hx] : void 0
    }

    function ix(xx, Hx) {
      return "string" === typeof xx ? xx : tx(xx) ? "string" === typeof xx.translationKey ? Hx.translate(xx.translationKey, xx.params).map((xx => "string" === typeof xx ? xx : xx.icon)).join("") : "string" === typeof xx.entityName ? Hx.shownPlayerName(xx.entityName) : "" : void 0 === xx || null === xx ? "" : String(xx)
    }

    function Xx(xx, Hx, Ox, rx) {
      if (!Array.isArray(xx)) return [];
      const cx = [];
      for (const Ix of xx) {
        var Jx, ox;
        if (tx(Ix) && "chatTag" in Ix) {
          cx.push({
            kind: "rank",
            rank: Ix
          });
          continue
        }
        if (tx(Ix) && "icon" in Ix && !("mainRGB" in Ix)) {
          var Xx;
          cx.push({
            kind: "icon",
            icon: String(Ix.icon),
            size: Sx(null === (Xx = Dx(Ix.style)) || void 0 === Xx ? void 0 : Xx.fontSize, hx.DEFAULT_FONT_SIZE)
          });
          continue
        }
        if (tx(Ix) && (0, Kx.xb)(Ix)) {
          cx.push({
            kind: "text",
            text: "",
            size: Hx,
            colour: rx
          });
          continue
        }
        let xx, jx;
        tx(Ix) && (0, Kx.tb)(Ix) ? (xx = Ox.keyBindingText(String(Ix.action)), jx = Dx(Ix.style)) : tx(Ix) && "str" in Ix ? (xx = Ix.str, jx = Dx(Ix.style)) : xx = Ix;
        const Nx = Sx(null === (Jx = jx) || void 0 === Jx ? void 0 : Jx.fontSize, Hx),
          Ax = null !== (ox = (0, Kx.Ub)(jx)) && void 0 !== ox ? ox : rx;
        if (tx(xx) && "string" === typeof xx.translationKey) {
          const Hx = Ox.translate(xx.translationKey, xx.params);
          if (Hx.some((xx => "string" !== typeof xx))) {
            for (const xx of Hx) cx.push("string" === typeof xx ? {
              kind: "text",
              text: xx,
              size: Nx,
              colour: Ax
            } : {
              kind: "icon",
              icon: xx.icon,
              size: Nx
            });
            continue
          }
        }
        cx.push({
          kind: "text",
          text: ix(xx, Ox),
          size: Nx,
          colour: Ax
        })
      }
      return cx
    }

    function Ix(xx) {
      return void 0 !== xx && "rank" !== xx.kind
    }

    function jx(xx, Hx) {
      const Ox = Ix(xx),
        rx = Ix(Hx);
      return void 0 === xx && !rx || !Ox && void 0 === Hx ? 0 : Ox !== rx ? .5 * hx.HORIZONTAL_PADDING : 0
    }

    function Nx(xx) {
      return "rank" === xx.kind ? hx.DEFAULT_FONT_SIZE : xx.size
    }

    function Ax(xx, Hx, Ox) {
      return "icon" === xx.kind ? xx.size : "rank" === xx.kind ? function(xx, Hx) {
        const Ox = Hx.rankIcon(xx.rank.icon);
        return Ox ? cx * (Ox.width / Ox.height) : cx
      }(xx, Ox) + hx.HORIZONTAL_PADDING : (Ox.glyphsShown(xx.text), Hx.font = Jx(xx.size), Hx.measureText(xx.text).width)
    }

    function fx(xx, Hx, Ox) {
      if (0 === xx.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let rx = 0;
      for (const hx of xx) rx = Math.max(rx, Nx(hx));
      const Kx = [];
      let cx = jx(void 0, xx[0]);
      for (let hx = 0; hx < xx.length; hx++) {
        const rx = cx;
        cx += Ax(xx[hx], Hx, Ox), cx += jx(xx[hx], xx[hx + 1]), Kx.push({
          x: rx,
          width: cx - rx
        })
      }
      return {
        width: cx,
        height: rx + hx.VERTICAL_PADDING,
        sizes: Kx
      }
    }

    function Tx(xx, Hx, Ox, rx, Kx, hx, cx) {
      Hx += jx(void 0, xx[0]);
      for (let Jx = 0; Jx < xx.length; Jx++) {
        const tx = ax(xx[Jx], Hx, Ox, rx, Kx, hx, cx);
        Hx += 0 === tx ? 0 : tx + jx(xx[Jx], xx[Jx + 1])
      }
    }

    function ax(xx, Hx, Ox, rx, Kx, tx, Sx, Dx) {
      var ox;
      if ("icon" === xx.kind) {
        const rx = tx.iconImage(xx.icon);
        return rx && Sx.push({
          image: rx,
          x: Hx,
          y: Ox + hx.VERTICAL_PADDING / 2,
          size: xx.size
        }), xx.size
      }
      if ("rank" === xx.kind) {
        const Jx = null !== Dx && void 0 !== Dx ? Dx : Ax(xx, Kx, tx);
        return function(xx, Hx, Ox, rx, Kx, Jx, tx) {
          var Sx, Dx;
          const {
            rank: ox
          } = xx;
          Jx.fillStyle = ox.mainRGB, Jx.fillRect(Hx, Ox, rx, Kx);
          const ix = tx.rankIcon(ox.icon);
          if (!ix) return;
          const Xx = cx / ix.height,
            Ix = Hx + (rx - ix.width * Xx) / 2,
            jx = Ox + (Kx - cx) / 2,
            Nx = new Path2D(ix.path),
            Ax = hx.TEXT_SHADOW_WIDTH,
            fx = (null === (Sx = ox.nameTag) || void 0 === Sx ? void 0 : Sx.iconShadowRGB) || "black";
          for (const hx of [-1, 1])
            for (const xx of [-1, 1]) zx(Jx, Nx, Ix + Ax * hx, jx + Ax * xx, Xx, fx);
          zx(Jx, Nx, Ix, jx, Xx, (null === (Dx = ox.nameTag) || void 0 === Dx ? void 0 : Dx.iconRGB) || "white")
        }(xx, Hx, Ox, Jx, rx, Kx, tx), Jx
      }
      if (0 === xx.text.length) return 0;
      const ix = Jx(xx.size);
      Kx.font = ix;
      const Xx = null !== Dx && void 0 !== Dx ? Dx : Kx.measureText(xx.text).width;
      return function(xx, Hx, Ox, rx, Kx, cx) {
        const Jx = hx.TEXT_SHADOW_WIDTH;
        cx.font = rx, cx.fillStyle = "black";
        for (const hx of [-1, 1])
          for (const rx of [-1, 1]) cx.fillText(xx, Hx + Jx * hx, Ox + Jx * rx);
        cx.fillStyle = Kx, cx.fillText(xx, Hx, Ox)
      }(xx.text, Hx, Ox + rx - hx.VERTICAL_PADDING + 5, ix, null !== (ox = xx.colour) && void 0 !== ox ? ox : "white", Kx), Xx
    }

    function Px(xx, Hx) {
      for (const {
          image: Ox,
          x: rx,
          y: Kx,
          size: hx
        }
        of xx) Hx.imageSmoothingEnabled = !1, Hx.drawImage(Ox, rx, Kx, hx, hx)
    }

    function zx(xx, Hx, Ox, rx, Kx, hx) {
      xx.save(), xx.translate(Ox, rx), xx.scale(Kx, Kx), xx.fillStyle = hx, xx.fill(Hx), xx.restore()
    }
  },
  38395: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => gx,
      g: () => HH,
      j: () => Lx,
      n: () => wx,
      r: () => Bx,
      v: () => Zx,
      z: () => KH,
      B: () => Vx,
      F: () => Ux
    });
    var rx = Ox(5566),
      Kx = Ox(5591),
      hx = Ox(35985),
      cx = Ox(4787),
      Jx = Ox(4778),
      tx = Ox(1652),
      Sx = Ox(38304),
      Dx = Ox(99),
      ox = Ox(1444),
      ix = Ox(38324),
      Xx = Ox(38403),
      Ix = Ox(38412),
      jx = Ox(9606),
      Nx = Ox(9053),
      Ax = Ox(9225),
      fx = Ox(9332),
      Tx = Ox(9471),
      ax = Ox(9490);
    const Px = {
      youtube: jx.h,
      "person-military-pointing": Nx.f,
      sparkle: Ax.e,
      user: fx.e,
      wrench: Tx.d,
      zap: ax.c,
      ...ix.d
    };

    function zx(xx) {
      const [Hx, Ox, , , rx] = xx.icon;
      return {
        width: Hx,
        height: Ox,
        path: "string" === typeof rx ? rx : rx.join(" ")
      }
    }
    const Wx = new Map(Object.entries(Px).map((xx => {
      let [Hx, Ox] = xx;
      return [Hx, zx(Ox)]
    })));
    let Yx = !1;
    const Fx = new Set;
    var ux = Ox(38424);
    const dx = "Jetbrains Mono",
      Gx = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      bx = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function Mx(xx) {
      return xx.split(",").map((xx => {
        const [Hx, Ox = Hx] = xx.slice(2).split("-");
        return [parseInt(Hx, 16), parseInt(Ox, 16)]
      }))
    }
    const Qx = {
        latin: Mx(Gx),
        rest: Mx(bx)
      },
      mx = new RegExp(`[${Qx.rest.map((xx=>{let[Hx,Ox]=xx;return`\\u{${Hx.toString(16)}}-\\u{${Ox.toString(16)}}`})).join("")}]`, "u");

    function sx(xx) {
      return Hx => {
        console.warn(`[bloxd-wasm-client] the text font's ${xx} file did not load`, Hx)
      }
    }
    const nx = 397,
      lx = 1,
      ex = {
        translate: xx => [xx],
        keyBindingText: xx => xx,
        isFriend: () => !1,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let px = null,
      Ex = 0,
      Rx = "none";

    function Ux() {
      return Ex
    }
    const qx = new Set;

    function Lx(xx) {
      return qx.add(xx), () => {
        qx.delete(xx)
      }
    }

    function Vx() {
      Ex++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? Rx = "all" : "none" === Rx && (Rx = "notBoards");
      for (const xx of qx) xx()
    }(0, ix.l)((() => {
      Vx(!1)
    })), (0, tx.o)((() => {
      (function() {
        const xx = Yx;
        return Yx = !1, xx
      })() && Vx(!1)
    }));
    const wx = new class {
      constructor(xx) {
        this.loaded = xx, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(dx, `url(${(0,ux.f)()}) format("woff2")`, {
            unicodeRange: Gx
          }).load().then((xx => {
            document.fonts.add(xx), this.loaded()
          }), sx("Latin"));
          const xx = new FontFace(dx, `url(${(0,ux.i)()}) format("woff2")`, {
            unicodeRange: bx,
            display: "swap"
          });
          document.fonts.add(xx), xx.loaded.then((() => {
            this.loaded()
          }), sx("rest")), this.rest = xx, this.restWanted && xx.load()
        }
        return this.latin
      }
      loadRest() {
        var xx;
        this.restWanted || (this.restWanted = !0, null === (xx = this.rest) || void 0 === xx || xx.load())
      }
      async untilLoadedFor(xx) {
        await this.load(), this.loadFor(xx), await document.fonts.load(`16px '${dx}'`, xx).catch((Hx => {
          console.warn("[bloxd-wasm-client] the text font did not load for", xx, Hx)
        }))
      }
      loadFor(xx) {
        !this.restWanted && mx.test(xx) && this.loadRest()
      }
    }(Vx);

    function Bx(xx) {
      Object.assign(ex, xx), ex.loadsFontRest && wx.loadRest(), Vx(!1)
    }

    function Zx(xx) {
      xx !== px && (px = xx, Vx())
    }

    function gx(xx) {
      if ("none" === Rx || null === xx) return;
      xx(nx, "all" === Rx ? 0 : lx, new Uint8Array(0)) && (Rx = "none")
    }
    const Cx = new Map,
      kx = new Map;

    function yx(xx, Hx, Ox) {
      var rx;
      const Kx = Ox ? `${xx}#${Ox.join(",")}` : xx,
        hx = Cx.get(Kx);
      if (hx) return hx.image;
      const cx = {
        image: null !== (rx = kx.get(Kx)) && void 0 !== rx ? rx : null
      };
      return Cx.set(Kx, cx), Hx().then((async xx => {
        if (null === xx) return null;
        const Hx = new Image;
        Hx.crossOrigin = "anonymous", Hx.src = xx, await Hx.decode();
        const rx = await createImageBitmap(Hx);
        if (!Ox) return rx;
        try {
          return function(xx, Hx) {
            let [Ox, rx, Kx] = Hx;
            const hx = (0, Sx.f)(xx.width, xx.height),
              {
                canvas: cx
              } = hx;
            return hx.drawImage(xx, 0, 0), hx.globalCompositeOperation = "multiply", hx.fillStyle = `rgb(${Ox}, ${rx}, ${Kx})`, hx.fillRect(0, 0, cx.width, cx.height), hx.globalCompositeOperation = "destination-in", hx.drawImage(xx, 0, 0), cx
          }(rx, Ox)
        } finally {
          rx.close()
        }
      })).then((xx => {
        Cx.get(Kx) === cx && kx.delete(Kx), xx !== cx.image && (cx.image = xx, Vx(!1))
      }), (Hx => {
        console.warn(`[bloxd-wasm-client] text icon ${xx} did not load`, Hx), Cx.get(Kx) === cx && (Cx.delete(Kx), kx.delete(Kx), null !== cx.image && Vx(!1))
      })), cx.image
    }(0, Xx.b)((() => {
      kx.clear();
      for (const [xx, {
          image: Hx
        }] of Cx) null !== Hx && kx.set(xx, Hx);
      Cx.clear(), Vx(!1)
    }));
    const vx = new Set(rx.e),
      xH = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function HH() {
      (0, Ix.e)().catch((() => {}))
    }

    function OH(xx) {
      return vx.has(xx) ? yx(`icon:${xx}`, (async () => {
        var Hx, Ox;
        return null !== (Hx = null === (Ox = (0, Xx.h)()) || void 0 === Ox ? void 0 : Ox.textureUrl(xx)) && void 0 !== Hx ? Hx : (await (0, Ix.c)()).ingameIconUrl(xx)
      })) : null
    }
    let rH = "unasked";
    const KH = {
      get canSeeRealPlayerNames() {
        return Dx.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Dx.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return px
      },
      shownPlayerName: xx => (0, ox.f)(xx, ex.hiddenNames),
      translate: (xx, Hx) => {
        const Ox = "object" === typeof Hx && null !== Hx ? Hx : void 0;
        return ex.translate(xx, (0, ox.h)(Ox, ex.hiddenNames))
      },
      keyBindingText: xx => ex.keyBindingText(xx),
      isFriend: xx => ex.isFriend(xx, ex.hiddenNames),
      iconImage: function(xx) {
        if (vx.has(xx)) return OH(xx);
        if ("unasked" === rH && (rH = "loading", (0, Jx.e)().then((() => {
            rH = "in", Vx(!1)
          }), (xx => {
            rH = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", xx)
          }))), "in" !== rH) return null;
        const Hx = (0, cx.e)(xx),
          Ox = void 0 === Hx ? void 0 : (0, hx.itemTypeNameOf)(Hx);
        if ("Gun" === Ox) return null;
        const rx = (0, Jx.b)(xx),
          tx = void 0 !== Ox && xH.has(Ox);
        if (tx && void 0 === rx) return null;
        const Sx = void 0 !== Hx && "GrayscaleArmour" === (0, hx.itemTypeOf)(Hx) || Object.hasOwn(Kx.d, xx),
          Dx = null !== rx && void 0 !== rx ? rx : xx;
        return yx(tx ? `block:${Dx}` : `item:${Dx}`, (async () => {
          var xx, Hx;
          const Ox = (0, Xx.h)(),
            rx = await (0, Ix.e)();
          return null !== (xx = null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.textureUrl(Dx)) && void 0 !== Hx ? Hx : rx.itemSpriteUrl(Dx)) && void 0 !== xx ? xx : tx ? null : rx.notFoundUrl()
        }), Sx ? (0, Kx.g)(xx) : void 0)
      },
      effectImage: OH,
      rankIcon: function(xx) {
        const Hx = Wx.get(xx);
        if (Hx) return Hx;
        const Ox = (0, tx.e)(xx, (0, tx.g)(xx));
        if (!Ox) return (0, tx.f)("brands") && (0, tx.f)("solid") ? Fx.has(xx) || (Fx.add(xx), console.warn(`[bloxd-wasm-client] unknown rank icon "${xx}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : Yx = !0, null;
        const rx = zx(Ox);
        return Wx.set(xx, rx), rx
      },
      glyphsShown: xx => {
        wx.loadFor(xx)
      }
    }
  },
  38424: (xx, Hx, Ox) => {
    function rx() {
      return Ox(38432)
    }

    function Kx() {
      return Ox(38438)
    }

    function hx(xx) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
    }
    Ox.d(Hx, {
      c: () => hx,
      f: () => rx,
      i: () => Kx
    })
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
  },
  38432: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38438: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);