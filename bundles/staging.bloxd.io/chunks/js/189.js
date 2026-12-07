export const id = 189;
export const ids = [189];
export const modules = {
  11177: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      g: () => zx,
      h: () => sx,
      i: () => kx,
      k: () => fx,
      l: () => wx
    });
    var Zx = gx(32),
      Px = gx(2404),
      Ux = gx(1727),
      bx = gx(1715);
    const Fx = xx => {
        var px, gx;
        return (0, bx.j)() && null !== (px = null === (gx = (0, Ux.f)()) || void 0 === gx ? void 0 : gx.getGlyphForNoaAction(xx)) && void 0 !== px ? px : null
      },
      fx = "controllerGlyph:",
      zx = xx => {
        var px, gx;
        return null !== (px = null === (gx = (0, Ux.f)()) || void 0 === gx ? void 0 : gx.getPadGlyphIconName(xx)) && void 0 !== px ? px : `${fx}xbox/${xx}`
      },
      kx = xx => xx.startsWith(fx),
      sx = xx => {
        var px, gx;
        return kx(xx) && null !== (px = null === (gx = (0, Ux.f)()) || void 0 === gx ? void 0 : gx.getPadGlyphIconUrl(xx)) && void 0 !== px ? px : null
      },
      ax = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", bx.d, Px.c, Px.b],
      wx = xx => {
        const px = ax.map((px => Zx.m.subscribe(px, xx)));
        return () => {
          for (const xx of px) Zx.m.unsubscribe(xx)
        }
      }
  },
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
  45266: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      openCharacterPreview: () => Xp
    });
    var Zx = gx(41729),
      Px = gx(3009),
      Ux = gx(734),
      bx = gx(40735),
      Fx = gx(2942),
      fx = gx(40724),
      zx = gx(43953),
      kx = gx(44206),
      sx = gx(45161),
      ax = gx(40660),
      wx = gx(44353),
      Nx = gx(40777),
      lx = gx(44367),
      Ix = gx(45213),
      cx = gx(40656),
      vx = gx(45188),
      dx = gx(45179),
      Yx = gx(40835),
      qx = gx(42469),
      hx = gx(40861),
      nx = gx(42876),
      ox = gx(42889),
      Lx = gx(42864),
      Tx = gx(5206),
      Cx = gx(41132);
    const Hx = [0, 1, 0];
    class Bx {
      constructor(xx) {
        this.node = xx, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const px of xx.getChildTransformNodes()) this.nodesByName.set(px.name, px), this.rests.set(px.name, (0, Cx.i)(px))
      }
      play(xx, px) {
        const gx = this.clip(xx);
        gx && (gx.pose.pose(px), (0, Cx.o)(gx.pose, gx.nodes))
      }
      clip(xx) {
        let px = this.clips.get(xx);
        if (void 0 === px) {
          const gx = (0, Cx.j)(xx, (xx => {
            var px;
            return null !== (px = this.rests.get(xx)) && void 0 !== px ? px : null
          }));
          px = gx && {
            pose: gx,
            nodes: gx.boneNames.map((xx => this.nodesByName.get(xx)))
          }, this.clips.set(xx, px)
        }
        return px
      }
    }

    function ex(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new ax.rN(xx[0] * px, xx[1] * px, xx[2] * px)
    }
    class Xx {
      constructor(xx, px) {
        this.Rl = xx, this.scale = px, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(xx) {
        var px;
        this.petName = xx, null === (px = this.shownPet) || void 0 === px || px.node.pT(!1), this.shownPet = null;
        const gx = (0, hx.k)(xx);
        if (!gx) return;
        let Zx;
        try {
          Zx = await this.petNode(gx.model)
        } catch {
          return
        }
        this.petName === xx && (Zx.node.pT(!0), this.shownPet = Zx)
      }
      setAura(xx) {
        const px = (0, hx.h)(xx);
        return xx === this.auraName && px === this.auraTuning || (this.auraName = xx, this.auraTuning = px, this.auraDrawn = this.showAura(xx, px)), this.auraDrawn
      }
      async showAura(xx, px) {
        var gx, Zx, Px;
        const Ux = ++this.auraSeq;
        if (null === (gx = this.aura) || void 0 === gx || gx.dispose(!1), this.aura = null, !px) return;
        const bx = await (0, qx.i)().catch((px => (console.error(`Couldn't load the preview's particles for ${xx}:`, px), null)));
        if (!bx || Ux !== this.auraSeq) return;
        const {
          scale: Fx
        } = this, {
          opts: fx,
          half: zx
        } = (0, ox.e)(px), kx = bx(this.Rl, `aura|${xx}`, fx.capacity), sx = this.particleTexture(px.particles.texture);
        kx.texture = sx, (0, Lx.b)(kx, {
          ...fx,
          minSize: fx.minSize * Fx,
          maxSize: fx.maxSize * Fx,
          minEmitPower: fx.minEmitPower * Fx,
          maxEmitPower: fx.maxEmitPower * Fx,
          gravity: fx.gravity && [fx.gravity[0] * Fx, fx.gravity[1] * Fx, fx.gravity[2] * Fx]
        }), kx.emitRate = fx.emitRate, kx.createBoxEmitter(ex(null !== (Zx = fx.dir1) && void 0 !== Zx ? Zx : Hx), ex(null !== (Px = fx.dir2) && void 0 !== Px ? Px : Hx), ex(zx, -Fx), ex(zx, Fx));
        const [wx, Nx, lx] = px.offset;
        kx.emitter = new ax.rN(wx * Fx, (Nx - 1) * Fx, lx * Fx), kx.start(), this.aura = kx;
        const Ix = sx.mirror;
        Ix.isReady() || Ix.loadingError || await new Promise((px => {
          Ix.onLoadObservable.addOnce((() => {
            px()
          })), Ix.getInternalTexture().onErrorObservable.addOnce((gx => {
            let {
              message: Zx
            } = gx;
            console.error(`Preview aura ${xx}'s texture failed to load: ${Zx}`), px()
          }))
        }))
      }
      writePose(xx) {
        var px;
        if (!this.shownPet) return;
        const gx = (0, hx.k)(this.petName),
          {
            scale: Zx
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, gx);
        const [Px, Ux, bx] = gx.followOffset, {
          node: Fx
        } = this.shownPet;
        Fx.position.set(Px * Zx, (Ux + (0, nx.k)(gx, xx) - 1) * Zx, bx * Zx), Fx.rotation.y = gx.yawOffset, Fx.os.dgx(gx.scale * Zx), null !== (px = gx.clips) && void 0 !== px && px.fly && this.shownPet.play(gx.clips.fly, xx)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(xx, px) {
        var gx, Zx, Px;
        const {
          node: Ux
        } = xx;
        Ux.position.dgx(0), Ux.rotation.y = px.yawOffset, Ux.os.dgx(1);
        const bx = null !== (gx = null === (Zx = px.clips) || void 0 === Zx ? void 0 : Zx.perch) && void 0 !== gx ? gx : null === (Px = px.clips) || void 0 === Px ? void 0 : Px.fly;
        bx && xx.play(bx, 0);
        const {
          min: Fx,
          max: fx
        } = Ux.getHierarchyBoundingVectors(!0), zx = 2 * this.scale / (fx.y - Fx.y);
        Ux.os.dgx(zx), Ux.position.set(-(Fx.x + fx.x) / 2 * zx, -(Fx.y + fx.y) / 2 * zx, -(Fx.z + fx.z) / 2 * zx)
      }
      petNode(xx) {
        let px = this.petNodes.get(xx);
        return px || (px = (0, vx.h)(this.Rl, xx, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((px => {
          const gx = new dx.d(`pet|${xx}`, this.Rl);
          gx.pT(!1);
          for (const xx of px.rootNodes) xx.parent = gx, (0, vx.m)(xx, !0);
          return new Bx(gx)
        }), (px => {
          throw this.petNodes.delete(xx), console.error(`Failed to load preview pet ${xx}:`, px), px
        })), this.petNodes.set(xx, px)), px
      }
      particleTexture(xx) {
        let px = this.particleTextures.get(xx);
        return px || (px = (0, Yx.p)(this.Rl, (0, Tx.e)(xx)), this.particleTextures.set(xx, px)), px
      }
    }
    var yx = gx(44508),
      Dx = gx(44517),
      Jx = gx(44533);

    function Qx(xx) {
      const px = [],
        gx = [],
        Zx = [],
        Px = [],
        Ux = void 0 !== xx.width ? xx.width : void 0 !== xx.size ? xx.size : 1,
        bx = void 0 !== xx.height ? xx.height : void 0 !== xx.size ? xx.size : 1,
        Fx = 0 === xx.sideOrientation ? 0 : xx.sideOrientation || Dx.b.DEFAULTSIDE,
        fx = Ux / 2,
        zx = bx / 2;
      gx.push(-fx, -zx, 0), Zx.push(0, 0, -1), Px.push(0, Jx.e ? 1 : 0), gx.push(fx, -zx, 0), Zx.push(0, 0, -1), Px.push(1, Jx.e ? 1 : 0), gx.push(fx, zx, 0), Zx.push(0, 0, -1), Px.push(1, Jx.e ? 0 : 1), gx.push(-fx, zx, 0), Zx.push(0, 0, -1), Px.push(0, Jx.e ? 0 : 1), px.push(0), px.push(1), px.push(2), px.push(0), px.push(2), px.push(3), Dx.b._ComputeSides(Fx, gx, px, Zx, Px, xx.frontUVs, xx.backUVs);
      const kx = new Dx.b;
      return kx.indices = px, kx.positions = gx, kx.normals = Zx, kx.uvs = Px, kx
    }

    function Kx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Zx = new yx.b(xx, gx);
      px.sideOrientation = yx.b._GetDefaultSideOrientation(px.sideOrientation), Zx._originalBuilderSideOrientation = px.sideOrientation;
      return Qx(px).applyToMesh(Zx, px.updatable), px.sourcePlane && (Zx.translate(px.sourcePlane.normal, -px.sourcePlane.d), Zx.setDirection(px.sourcePlane.normal.scale(-1))), Zx
    }
    let Wx = !1;
    Wx || (Wx = !0, Dx.b.CreatePlane = Qx, yx.b.CreatePlane = (xx, px, gx, Zx, Px) => Kx(xx, {
      size: px,
      width: px,
      height: px,
      sideOrientation: Px,
      updatable: Zx
    }, gx));
    var tx = gx(45262),
      Ox = gx(45247),
      Vx = gx(39295),
      Mx = gx(39322),
      Gx = gx(39391),
      Sx = gx(42582),
      ux = gx(42601),
      ix = gx(42584);
    class rx {
      constructor(xx, px) {
        this.scale = px, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new tx.c("previewNametag", this.canvas, xx, !1, Ix.b.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const gx = new lx.StandardMaterial("previewNametag", xx);
        gx.diffuseTexture = this.texture, gx.useAlphaFromDiffuseTexture = !0, gx.emissiveColor = Nx.Color3.White(), gx.disableLighting = !0, this.plane = Kx("previewNametag", {
          size: 1
        }, xx), this.plane.material = gx, this.plane.billboardMode = Ox.d.BILLBOARDMODE_ALL, this.plane.renderingGroupId = ix.b, this.plane.xI = !1, this.plane.pT(!1)
      }
      set(xx) {
        var px;
        if (xx !== this.shown) {
          if (this.shown = xx, null === (px = this.stopRedrawing) || void 0 === px || px.call(this), this.stopRedrawing = null, null === xx || void 0 === xx || !xx.name) return this.heightPx = 0, void this.plane.pT(!1);
          Gx.l.untilLoadedFor(xx.name).then((() => {
            this.shown === xx && (this.draw(xx), this.stopRedrawing = (0, Gx.h)((() => {
              this.draw(xx)
            })))
          }))
        }
      }
      update(xx, px) {
        if (0 === this.heightPx) return;
        const gx = -this.scale,
          Zx = ux.c + px,
          Px = Zx * this.scale + gx,
          Ux = xx.position,
          bx = Math.hypot(Ux.x, Ux.y - Px, Ux.z) / this.scale,
          Fx = 2 * bx * Math.tan(xx.fov / 2) * xx.uN().getAspectRatio(xx),
          fx = Math.min((0, ux.e)(bx), .9 * Fx / (Sx.c.TEXT_PLANE_RATIO * this.widthPx)),
          zx = fx * Sx.c.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, gx + (Zx + .5 * zx - .05) * this.scale, 0);
        const kx = fx * Sx.c.TEXT_PLANE_RATIO * this.scale;
        this.plane.os.set(kx * this.widthPx, kx * this.heightPx, 1)
      }
      draw(xx) {
        const px = (0, Vx.e)(this.canvas),
          gx = (0, Mx.c)({
            name: xx.name,
            ranks: xx.ranks,
            colour: xx.nameColour,
            mesh: !0
          }, px, Gx.r);
        if (null === gx) return this.heightPx = 0, void this.plane.pT(!1);
        this.texture.scaleTo(Math.ceil(2 * gx.width), Math.ceil(2 * gx.height)), px.scale(2, 2), gx.draw(px), this.texture.update(), this.widthPx = gx.width, this.heightPx = gx.height, this.plane.pT(!0)
      }
    }
    var mx = gx(142),
      Ex = gx(42881);
    const jx = ux.c - .05;
    class Rx {
      constructor(xx, px, gx) {
        this.camera = xx, this.scale = px, this.pitch = gx, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(xx, px) {
        this.worn.set(xx, px), this.raise()
      }
      setFits(xx) {
        this.fits = xx, this.raise()
      }
      orbit(xx) {
        this.raiseTo(0), xx(), this.raise()
      }
      raise() {
        let xx = 0;
        for (const [gx, Zx] of this.worn) {
          var px;
          xx = Math.max(xx, null !== (px = (0, mx.d)(Ex.e[gx], Zx)) && void 0 !== px ? px : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, xx / 64 + .1 - jx) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(xx) {
        const {
          fov: px
        } = this.camera, gx = this.pitch, Zx = xx => Math.cos(gx) + Math.sin(gx) * Math.tan(gx - Math.PI / 2 + xx), Px = (xx - this.applied) / (Zx(px / 2) - Zx(-px / 2));
        this.camera.radius += Px, this.camera.target.y -= Px * Zx(-px / 2), this.applied = xx
      }
    }
    var Ax = gx(42102),
      xp = gx(41387);
    const pp = (0, xp.g)(xp.b, Ax.w);
    class gp {
      constructor(xx, px) {
        this.animator = xx, this.attachments = px, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(xx) {
        xx !== this.walk && (this.release(), this.walk = xx, this.cycle = 0)
      }
      write(xx) {
        const {
          walk: px,
          animator: gx
        } = this;
        null !== px && (gx.isAnimationPlaying(fx.g.Emote) ? this.release() : (this.cycle = (this.cycle + xx * pp) % 1, px.bodyPose(gx).apply(gx, px.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(px, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var Zp = gx(41768),
      Pp = gx(40746),
      Up = (gx(45191), gx(44574), gx(45194), gx(37019)),
      bp = gx(39257),
      Fp = gx(45273);
    let fp, zp, kp, sp, ap, wp, Np, lp, Ip, cp, vp, dp, Yp, qp;
    const hp = 8.33,
      np = document.createElement("canvas");
    async function op() {
      await new Promise((xx => {
        setTimeout((() => {
          xx()
        }), 100)
      }))
    }
    np.classList.add("CharCustomisationPreviewCanvas");
    const Lp = {};

    function Tp(xx, px) {
      if (!sp) return;
      const bx = (0, Px.g)();
      if (bx.bK(!1), Zx.c.Player.meshApi.updatePlayerCosmetic(bx.rM, Np, xx, px, !0), dp.wear(xx, px), "cape" === xx)
        if (px === Ux.f) ap.pT(!1);
        else {
          ap.pT(!0);
          ap.material.diffuseTexture = new Ix.b(gx(42533)(`./cape_${px}.png`), ap.pG(), {
            invertY: !1,
            samplingMode: Ix.b.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== xx ? "pet" === xx ? Lp.pet = cp.setPet(px) : "aura" === xx ? Lp.aura = cp.setAura(px) : Lp[xx] = Ip.update(xx, px) : qp.set((0, Zp.b)(px))
    }

    function Cp(xx, px) {
      const [gx, Zx] = (0, bp.i)(xx, px, window.devicePixelRatio);
      fp.setSize(Math.max(gx, Math.floor(xx)), Math.max(Zx, Math.floor(px)))
    }
    let Hp = 0;
    class Bp {
      constructor(xx, px) {
        var gx;
        this.framing = px, this.ready = Yp, this.dev = {
          canvas: () => np,
          captureFrame: xx => (0, Fp.c)((() => this.closed ? null : np), (xx => {
            const px = kp.onAfterRenderObservable.addOnce(xx);
            return () => {
              kp.onAfterRenderObservable.remove(px)
            }
          }), xx),
          isolateHead(xx) {
            const px = wp.getNodeNames(Np);
            for (let gx = 0; gx < px.length; gx++) "HeadMesh" !== px[gx] && "__root__" !== px[gx] && "TorsoNode" !== px[gx] && wp.setNodeEnabled(Np, gx, !1);
            if (xx) {
              const xx = wp.getNamedNode(Np, "HeadMesh");
              wp.setNodeDisableColorWrite(Np, xx, !0, (xx => {
                const px = new lx.StandardMaterial(`${xx.name}_depthOnly`, xx.pG());
                return px.disableColorWrite = !0, px
              }))
            }
            wp.setPosition(Np, 0, -12, 0), vp.set(null), Tp("pet", "pet_none"), Tp("aura", "aura_none"), Tp("walk", "walk_none")
          },
          fitOutfit: xx => {
            dp.setFits(xx && "player" === this.framing)
          },
          isolatePet() {
            const xx = wp.getNodeNames(Np).length;
            for (let px = 0; px < xx; px++) wp.setNodeEnabled(Np, px, !1);
            ap.pT(!1), Tp("aura", "aura_none"), vp.set(null), cp.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (gx = vp) || void 0 === gx || gx.set(null);
        const Zx = xx.getBoundingClientRect();
        Cp(Zx.width, Zx.height), Hp++, fp.stopRenderLoop(), fp.runRenderLoop((() => {
          var xx, px, gx, Zx, Px;
          const Ux = fp.getDeltaTime();
          null === (xx = qp) || void 0 === xx || xx.write(Ux), null === (px = lp) || void 0 === px || px.render(Ux);
          const bx = performance.now() / 1e3;
          null === (gx = Ip) || void 0 === gx || gx.writePoses(bx), null === (Zx = cp) || void 0 === Zx || Zx.writePose(bx), null === (Px = vp) || void 0 === Px || Px.update(zp, dp.rise), kp.render()
        }))
      }
      isReady() {
        return !!sp
      }
      setCosmetic(xx, px) {
        Tp(xx, px)
      }
      setArmour(xx) {}
      setParked(xx) {}
      setStill(xx) {}
      setNametag(xx) {
        var px;
        null === (px = vp) || void 0 === px || px.set(xx)
      }
      playEmote(xx) {
        if (!lp) return;
        if (!xx) return void lp.stopAnimation(fx.g.Emote);
        const px = (0, bx.g)((0, Fx.h)(xx).animation);
        lp.startAnimation(px, fx.g.Emote, 0, Fx.d)
      }
      async untilDrawn(xx) {
        if (await op(), "cape" === xx && ap) {
          const xx = ap.material,
            px = null === xx || void 0 === xx ? void 0 : xx.diffuseTexture;
          px && !px.isReady() && (await new Promise((xx => {
            px.onLoadObservable.addOnce((() => {
              xx()
            }))
          })), await op())
        }
        Lp[xx] && (await Lp[xx], await op()), await kp.whenReadyAsync(), await new Promise((xx => {
          kp.onAfterRenderObservable.addOnce((() => {
            xx()
          }))
        }))
      }
      setOrbit(xx) {
        ep(xx)
      }
      resetCamera() {
        zp.inertialAlphaOffset = 0, zp.inertialBetaOffset = 0, zp.inertialRadiusOffset = 0, dp.setFits("player" === this.framing), ep(Up.d[this.framing])
      }
      resize(xx, px) {
        Cp(xx, px)
      }
      close() {
        var xx;
        this.closed || (this.closed = !0, Hp--, 0 === Hp && (fp.stopRenderLoop(), null === (xx = vp) || void 0 === xx || xx.set(null)))
      }
    }

    function ep(xx) {
      let {
        yaw: px,
        pitch: gx,
        radius: Zx,
        target: Px
      } = xx;
      dp.orbit((() => {
        zp.alpha = px, zp.beta = gx, Zx && (zp.radius = Zx), Px && zp.target.set(Px[0], Px[1], Px[2])
      }))
    }

    function Xp(xx, px) {
      return xx.appendChild(np), fp || function() {
        fp = new zx.c(np, !0, {
          preserveDrawingBuffer: !0
        });
        const xx = (0, Px.g)();
        fp.cbx = xx.Ts.engine.cbx, kp = new kx.c(fp), kp.clearColor = new Nx.b(0, 0, 0, 0), kp.ambientColor = new Nx.Color3(1, 1, 1), zp = new sx.b("Ic", 0, 0, 1, ax.rN.Zero(), kp), zp.attachControl(np, !0), zp.panningSensibility = 0, dp = new Rx(zp, hp, Up.d.player.pitch), Yp = (0, Zx.w)("Player", kp, !0).then((px => {
          sp = px.meshApi, ap = px.capeMesh, wp = xx.Ts.lG, Np = (0, Zx.m)("Player", hp, !0, !0), wp.setPosition(Np, 0, -hp, 0);
          const gx = wp.getNamedNode(Np, "BodyMesh");
          wp.attachTransformNode(ap, Np, gx), wp.set(Np, "aOpacity", 1), wp.Rm(Np, "aOpacity", 1), Ip = new vx.d(kp, wp, Np), cp = new Xx(kp, hp), vp = new rx(kp, hp), lp = new cx.AnimatorState, lp.Va = xx, lp.thinInstMgr = wp, lp.vG = Np, lp.CUx = wp.VUx(Np, 0), lp.modelLifeformType = "Player", lp.nodeNameAliases = (0, Pp.e)("Player").nodeNameAliases, qp = new gp(lp, Ip);
          const Px = ap.Wm().boundingBox;
          ap.position.y = ((24 - Px.maximum.y + Px.minimum.y) / 2 - 1 / 32) / hp, ap.position.z = -1 / hp, ap.rotationQuaternion = null;
          const Ux = Math.PI / 18,
            bx = Px.maximum.y / hp;
          ap.rotation.x = Ux;
          const Fx = Math.cos(Ux),
            fx = Math.sin(Ux);
          ap.position.y += bx * (1 - Fx) + 0 * fx, ap.position.z -= bx * fx + 0 * (1 - Fx);
          const zx = new lx.StandardMaterial("capeMaterial", ap.pG());
          ap.material = zx;
          const kx = new Nx.Color3(1, 1, 1);
          zx.diffuseColor = new Nx.Color3, zx.specularColor = new Nx.Color3, zx.emissiveColor = new Nx.Color3, zx.ambientColor = new Nx.Color3, kx.scaleToRef(.43, zx.diffuseColor), kx.scaleToRef(1.75, zx.ambientColor), zx.freeze();
          const sx = new wx.d("light", new ax.rN(-.1, 1, -.3), kp);
          sx.diffuse = new Nx.Color3(1, 1, 1), sx.specular = new Nx.Color3(1, 1, 1), sx.groundColor = new Nx.Color3(.5, .5, .5)
        }))
      }(), new Bp(xx, px)
    }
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
  36855: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(1551);

    function Px() {
      var xx, px;
      return null !== (xx = null === (px = screen.orientation) || void 0 === px ? void 0 : px.type) && void 0 !== xx ? xx : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Ux = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Px() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Px(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Zx.Jl)(new Error("Game view size held for 60 s"))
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
        let px = !1;
        return () => {
          if (px && this.isHeld()) return null;
          const gx = xx();
          return px ||= null !== gx, gx
        }
      }
      onRelease(xx) {
        return this.resizers.add(xx), () => {
          this.resizers.delete(xx)
        }
      }
    }
  },
  45273: (xx, px, gx) => {
    function Zx(xx, px, gx) {
      return new Promise((Zx => {
        const Px = setTimeout((() => {
            Ux(), Zx(null)
          }), gx),
          Ux = px((() => {
            clearTimeout(Px);
            const px = xx();
            Zx(null === px ? null : function(xx) {
              if (0 === xx.width || 0 === xx.height) return null;
              const px = document.createElement("canvas");
              px.width = xx.width, px.height = xx.height;
              const gx = px.getContext("2d");
              return gx ? (gx.drawImage(xx, 0, 0), px) : null
            }(px))
          }))
      }))
    }
    gx.d(px, {
      c: () => Zx
    })
  },
  39257: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx,
      i: () => Ux
    });
    const Zx = 4e5,
      Px = 2;

    function Ux(xx, px, gx) {
      let [Ux, bx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, px], Fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Zx, fx = Math.min(Number.isFinite(gx) && gx > 0 ? gx : 1, Px);
      const zx = Math.max(0, Ux, xx) * Math.max(0, bx, px) * fx * fx;
      return zx > Fx && (fx *= Math.sqrt(Fx / zx)), [Math.max(1, Math.floor(Math.max(0, xx) * fx)), Math.max(1, Math.floor(Math.max(0, px) * fx))]
    }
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