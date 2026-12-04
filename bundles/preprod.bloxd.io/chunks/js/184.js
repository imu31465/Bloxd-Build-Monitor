export const id = 184;
export const ids = [184];
export const modules = {
  10876: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      e: () => Es,
      i: () => Ns,
      m: () => qs,
      o: () => rs,
      p: () => ws
    });
    var fs = xs(19),
      Bs = xs(2364),
      Gs = xs(1725),
      Ys = xs(1704);
    const Xs = ss => {
        var ds, xs;
        return (0, Ys.j)() && null !== (ds = null === (xs = (0, Gs.f)()) || void 0 === xs ? void 0 : xs.getGlyphForNoaAction(ss)) && void 0 !== ds ? ds : null
      },
      rs = "controllerGlyph:",
      Es = ss => {
        var ds, xs;
        return null !== (ds = null === (xs = (0, Gs.f)()) || void 0 === xs ? void 0 : xs.getPadGlyphIconName(ss)) && void 0 !== ds ? ds : `${rs}xbox/${ss}`
      },
      qs = ss => ss.startsWith(rs),
      Ns = ss => {
        var ds, xs;
        return qs(ss) && null !== (ds = null === (xs = (0, Gs.f)()) || void 0 === xs ? void 0 : xs.getPadGlyphIconUrl(ss)) && void 0 !== ds ? ds : null
      },
      Ks = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Ys.d, Bs.d, Bs.b],
      ws = ss => {
        const ds = Ks.map((ds => fs.k.subscribe(ds, ss)));
        return () => {
          for (const ss of ds) fs.k.unsubscribe(ss)
        }
      }
  },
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
  44916: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      openCharacterPreview: () => bj
    });
    var fs = xs(41338),
      Bs = xs(2807),
      Gs = xs(721),
      Ys = xs(40337),
      Xs = xs(3505),
      rs = xs(40330),
      Es = xs(43550),
      qs = xs(43812),
      Ns = xs(44804),
      Ks = xs(40271),
      ws = xs(43965),
      Ls = xs(40387),
      Vs = xs(43983),
      Fs = xs(44870),
      is = xs(40264),
      Os = xs(44833),
      ps = xs(44827),
      us = xs(40451),
      gs = xs(42052),
      es = xs(42455),
      Rs = xs(42483),
      Ss = xs(42491),
      bs = xs(42457),
      Ws = xs(5046),
      cs = xs(40745);
    const Hs = [0, 1, 0];
    class vs {
      constructor(ss) {
        this.node = ss, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const ds of ss.getChildTransformNodes()) this.nodesByName.set(ds.name, ds), this.rests.set(ds.name, (0, cs.d)(ds))
      }
      play(ss, ds) {
        const xs = this.clip(ss);
        xs && (xs.pose.pose(ds), (0, cs.k)(xs.pose, xs.nodes))
      }
      clip(ss) {
        let ds = this.clips.get(ss);
        if (void 0 === ds) {
          const xs = (0, cs.g)(ss, (ss => {
            var ds;
            return null !== (ds = this.rests.get(ss)) && void 0 !== ds ? ds : null
          }));
          ds = xs && {
            pose: xs,
            nodes: xs.boneNames.map((ss => this.nodesByName.get(ss)))
          }, this.clips.set(ss, ds)
        }
        return ds
      }
    }

    function Us(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new Ks.kK(ss[0] * ds, ss[1] * ds, ss[2] * ds)
    }
    class Ts {
      constructor(ss, ds) {
        this.Dw = ss, this.scale = ds, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(ss) {
        var ds;
        this.petName = ss, null === (ds = this.shownPet) || void 0 === ds || ds.node.dW(!1), this.shownPet = null;
        const xs = (0, es.g)(ss);
        if (!xs) return;
        let fs;
        try {
          fs = await this.petNode(xs.model)
        } catch {
          return
        }
        this.petName === ss && (fs.node.dW(!0), this.shownPet = fs)
      }
      setAura(ss) {
        const ds = (0, es.d)(ss);
        return ss === this.auraName && ds === this.auraTuning || (this.auraName = ss, this.auraTuning = ds, this.auraDrawn = this.showAura(ss, ds)), this.auraDrawn
      }
      async showAura(ss, ds) {
        var xs, fs, Bs;
        const Gs = ++this.auraSeq;
        if (null === (xs = this.aura) || void 0 === xs || xs.dispose(!1), this.aura = null, !ds) return;
        const Ys = await (0, gs.j)().catch((ds => (console.error(`Couldn't load the preview's particles for ${ss}:`, ds), null)));
        if (!Ys || Gs !== this.auraSeq) return;
        const {
          scale: Xs
        } = this, {
          opts: rs,
          half: Es
        } = (0, Ss.d)(ds), qs = Ys(this.Dw, `aura|${ss}`, rs.capacity), Ns = this.particleTexture(ds.particles.texture);
        qs.texture = Ns, (0, bs.e)(qs, {
          ...rs,
          minSize: rs.minSize * Xs,
          maxSize: rs.maxSize * Xs,
          minEmitPower: rs.minEmitPower * Xs,
          maxEmitPower: rs.maxEmitPower * Xs,
          gravity: rs.gravity && [rs.gravity[0] * Xs, rs.gravity[1] * Xs, rs.gravity[2] * Xs]
        }), qs.emitRate = rs.emitRate, qs.createBoxEmitter(Us(null !== (fs = rs.dir1) && void 0 !== fs ? fs : Hs), Us(null !== (Bs = rs.dir2) && void 0 !== Bs ? Bs : Hs), Us(Es, -Xs), Us(Es, Xs));
        const [ws, Ls, Vs] = ds.offset;
        qs.emitter = new Ks.kK(ws * Xs, (Ls - 1) * Xs, Vs * Xs), qs.start(), this.aura = qs;
        const Fs = Ns.mirror;
        Fs.isReady() || Fs.loadingError || await new Promise((ds => {
          Fs.onLoadObservable.addOnce((() => {
            ds()
          })), Fs.getInternalTexture().onErrorObservable.addOnce((xs => {
            let {
              message: fs
            } = xs;
            console.error(`Preview aura ${ss}'s texture failed to load: ${fs}`), ds()
          }))
        }))
      }
      writePose(ss) {
        var ds;
        if (!this.shownPet) return;
        const xs = (0, es.g)(this.petName),
          {
            scale: fs
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, xs);
        const [Bs, Gs, Ys] = xs.followOffset, {
          node: Xs
        } = this.shownPet;
        Xs.position.set(Bs * fs, (Gs + (0, Rs.h)(xs, ss) - 1) * fs, Ys * fs), Xs.rotation.y = xs.yawOffset, Xs.yE.vxs(xs.scale * fs), null !== (ds = xs.clips) && void 0 !== ds && ds.fly && this.shownPet.play(xs.clips.fly, ss)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(ss, ds) {
        var xs, fs, Bs;
        const {
          node: Gs
        } = ss;
        Gs.position.vxs(0), Gs.rotation.y = ds.yawOffset, Gs.yE.vxs(1);
        const Ys = null !== (xs = null === (fs = ds.clips) || void 0 === fs ? void 0 : fs.perch) && void 0 !== xs ? xs : null === (Bs = ds.clips) || void 0 === Bs ? void 0 : Bs.fly;
        Ys && ss.play(Ys, 0);
        const {
          min: Xs,
          max: rs
        } = Gs.getHierarchyBoundingVectors(!0), Es = 2 * this.scale / (rs.y - Xs.y);
        Gs.yE.vxs(Es), Gs.position.set(-(Xs.x + rs.x) / 2 * Es, -(Xs.y + rs.y) / 2 * Es, -(Xs.z + rs.z) / 2 * Es)
      }
      petNode(ss) {
        let ds = this.petNodes.get(ss);
        return ds || (ds = (0, Os.f)(this.Dw, ss, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((ds => {
          const xs = new ps.d(`pet|${ss}`, this.Dw);
          xs.dW(!1);
          for (const ss of ds.rootNodes) ss.parent = xs, (0, Os.l)(ss, !0);
          return new vs(xs)
        }), (ds => {
          throw this.petNodes.delete(ss), console.error(`Failed to load preview pet ${ss}:`, ds), ds
        })), this.petNodes.set(ss, ds)), ds
      }
      particleTexture(ss) {
        let ds = this.particleTextures.get(ss);
        return ds || (ds = (0, us.o)(this.Dw, (0, Ws.f)(ss)), this.particleTextures.set(ss, ds)), ds
      }
    }
    var ys = xs(44140),
      Zs = xs(44152),
      Cs = xs(44170);

    function As(ss) {
      const ds = [],
        xs = [],
        fs = [],
        Bs = [],
        Gs = void 0 !== ss.width ? ss.width : void 0 !== ss.size ? ss.size : 1,
        Ys = void 0 !== ss.height ? ss.height : void 0 !== ss.size ? ss.size : 1,
        Xs = 0 === ss.sideOrientation ? 0 : ss.sideOrientation || Zs.d.DEFAULTSIDE,
        rs = Gs / 2,
        Es = Ys / 2;
      xs.push(-rs, -Es, 0), fs.push(0, 0, -1), Bs.push(0, Cs.b ? 1 : 0), xs.push(rs, -Es, 0), fs.push(0, 0, -1), Bs.push(1, Cs.b ? 1 : 0), xs.push(rs, Es, 0), fs.push(0, 0, -1), Bs.push(1, Cs.b ? 0 : 1), xs.push(-rs, Es, 0), fs.push(0, 0, -1), Bs.push(0, Cs.b ? 0 : 1), ds.push(0), ds.push(1), ds.push(2), ds.push(0), ds.push(2), ds.push(3), Zs.d._ComputeSides(Xs, xs, ds, fs, Bs, ss.frontUVs, ss.backUVs);
      const qs = new Zs.d;
      return qs.indices = ds, qs.positions = xs, qs.normals = fs, qs.uvs = Bs, qs
    }

    function zs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const fs = new ys.b(ss, xs);
      ds.sideOrientation = ys.b._GetDefaultSideOrientation(ds.sideOrientation), fs._originalBuilderSideOrientation = ds.sideOrientation;
      return As(ds).applyToMesh(fs, ds.updatable), ds.sourcePlane && (fs.translate(ds.sourcePlane.normal, -ds.sourcePlane.d), fs.setDirection(ds.sourcePlane.normal.scale(-1))), fs
    }
    let as = !1;
    as || (as = !0, Zs.d.CreatePlane = As, ys.b.CreatePlane = (ss, ds, xs, fs, Bs) => zs(ss, {
      size: ds,
      width: ds,
      height: ds,
      sideOrientation: Bs,
      updatable: fs
    }, xs));
    var ls = xs(44909),
      os = xs(44904),
      ms = xs(38959),
      Is = xs(38987),
      Qs = xs(39059),
      ks = xs(42176),
      Ps = xs(42198),
      ns = xs(42182);
    class Ms {
      constructor(ss, ds) {
        this.scale = ds, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new ls.b("previewNametag", this.canvas, ss, !1, Fs.e.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const xs = new Vs.StandardMaterial("previewNametag", ss);
        xs.diffuseTexture = this.texture, xs.useAlphaFromDiffuseTexture = !0, xs.emissiveColor = Ls.Color3.White(), xs.disableLighting = !0, this.plane = zs("previewNametag", {
          size: 1
        }, ss), this.plane.material = xs, this.plane.billboardMode = os.e.BILLBOARDMODE_ALL, this.plane.renderingGroupId = ns.e, this.plane.jL = !1, this.plane.dW(!1)
      }
      set(ss) {
        var ds;
        if (ss !== this.shown) {
          if (this.shown = ss, null === (ds = this.stopRedrawing) || void 0 === ds || ds.call(this), this.stopRedrawing = null, null === ss || void 0 === ss || !ss.name) return this.heightPx = 0, void this.plane.dW(!1);
          Qs.h.untilLoadedFor(ss.name).then((() => {
            this.shown === ss && (this.draw(ss), this.stopRedrawing = (0, Qs.f)((() => {
              this.draw(ss)
            })))
          }))
        }
      }
      update(ss, ds) {
        if (0 === this.heightPx) return;
        const xs = -this.scale,
          fs = Ps.e + ds,
          Bs = fs * this.scale + xs,
          Gs = ss.position,
          Ys = Math.hypot(Gs.x, Gs.y - Bs, Gs.z) / this.scale,
          Xs = 2 * Ys * Math.tan(ss.fov / 2) * ss.IK().getAspectRatio(ss),
          rs = Math.min((0, Ps.i)(Ys), .9 * Xs / (ks.d.TEXT_PLANE_RATIO * this.widthPx)),
          Es = rs * ks.d.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, xs + (fs + .5 * Es - .05) * this.scale, 0);
        const qs = rs * ks.d.TEXT_PLANE_RATIO * this.scale;
        this.plane.yE.set(qs * this.widthPx, qs * this.heightPx, 1)
      }
      draw(ss) {
        const ds = (0, ms.b)(this.canvas),
          xs = (0, Is.d)({
            name: ss.name,
            ranks: ss.ranks,
            colour: ss.nameColour,
            mesh: !0
          }, ds, Qs.p);
        if (null === xs) return this.heightPx = 0, void this.plane.dW(!1);
        this.texture.scaleTo(Math.ceil(2 * xs.width), Math.ceil(2 * xs.height)), ds.scale(2, 2), xs.draw(ds), this.texture.update(), this.widthPx = xs.width, this.heightPx = xs.height, this.plane.dW(!0)
      }
    }
    var ts = xs(139),
      hs = xs(42485);
    const Ds = Ps.e - .05;
    class sj {
      constructor(ss, ds, xs) {
        this.camera = ss, this.scale = ds, this.pitch = xs, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(ss, ds) {
        this.worn.set(ss, ds), this.raise()
      }
      setFits(ss) {
        this.fits = ss, this.raise()
      }
      orbit(ss) {
        this.raiseTo(0), ss(), this.raise()
      }
      raise() {
        let ss = 0;
        for (const [xs, fs] of this.worn) {
          var ds;
          ss = Math.max(ss, null !== (ds = (0, ts.b)(hs.c[xs], fs)) && void 0 !== ds ? ds : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, ss / 64 + .1 - Ds) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(ss) {
        const {
          fov: ds
        } = this.camera, xs = this.pitch, fs = ss => Math.cos(xs) + Math.sin(xs) * Math.tan(xs - Math.PI / 2 + ss), Bs = (ss - this.applied) / (fs(ds / 2) - fs(-ds / 2));
        this.camera.radius += Bs, this.camera.target.y -= Bs * fs(-ds / 2), this.applied = ss
      }
    }
    var jj = xs(40344),
      dj = (xs(44842), xs(44231), xs(44847), xs(36742)),
      xj = xs(38941),
      fj = xs(44922);
    let Jj, Bj, Gj, Yj, Xj, rj, Ej, qj, Nj, Kj, wj, Lj, Vj;
    const Fj = 8.33,
      ij = document.createElement("canvas");
    async function Oj() {
      await new Promise((ss => {
        setTimeout((() => {
          ss()
        }), 100)
      }))
    }
    ij.classList.add("CharCustomisationPreviewCanvas");
    const pj = {};

    function uj(ss, ds) {
      if (!Yj) return;
      const Ys = (0, Bs.e)();
      if (Ys.Rk(!1), fs.b.Player.meshApi.updatePlayerCosmetic(Ys.I5, Ej, ss, ds, !0), Lj.wear(ss, ds), "cape" === ss)
        if (ds === Gs.g) Xj.dW(!1);
        else {
          Xj.dW(!0);
          Xj.material.diffuseTexture = new Fs.e(xs(42123)(`./cape_${ds}.png`), Xj.x_(), {
            invertY: !1,
            samplingMode: Fs.e.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === ss ? pj.pet = Kj.setPet(ds) : "aura" === ss ? pj.aura = Kj.setAura(ds) : pj[ss] = Nj.update(ss, ds)
    }

    function gj(ss, ds) {
      const [xs, fs] = (0, xj.i)(ss, ds, window.devicePixelRatio);
      Jj.setSize(Math.max(xs, Math.floor(ss)), Math.max(fs, Math.floor(ds)))
    }
    let ej = 0;
    class Rj {
      constructor(ss, ds) {
        var xs;
        this.framing = ds, this.ready = Vj, this.dev = {
          canvas: () => ij,
          captureFrame: ss => (0, fj.d)((() => this.closed ? null : ij), (ss => {
            const ds = Gj.onAfterRenderObservable.addOnce(ss);
            return () => {
              Gj.onAfterRenderObservable.remove(ds)
            }
          }), ss),
          isolateHead(ss) {
            const ds = rj.getNodeNames(Ej);
            for (let xs = 0; xs < ds.length; xs++) "HeadMesh" !== ds[xs] && "__root__" !== ds[xs] && "TorsoNode" !== ds[xs] && rj.setNodeEnabled(Ej, xs, !1);
            if (ss) {
              const ss = rj.getNamedNode(Ej, "HeadMesh");
              rj.setNodeDisableColorWrite(Ej, ss, !0, (ss => {
                const ds = new Vs.StandardMaterial(`${ss.name}_depthOnly`, ss.x_());
                return ds.disableColorWrite = !0, ds
              }))
            }
            rj.setPosition(Ej, 0, -12, 0), wj.set(null), uj("pet", "pet_none"), uj("aura", "aura_none")
          },
          fitOutfit: ss => {
            Lj.setFits(ss && "player" === this.framing)
          },
          isolatePet() {
            const ss = rj.getNodeNames(Ej).length;
            for (let ds = 0; ds < ss; ds++) rj.setNodeEnabled(Ej, ds, !1);
            Xj.dW(!1), uj("aura", "aura_none"), wj.set(null), Kj.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (xs = wj) || void 0 === xs || xs.set(null);
        const fs = ss.getBoundingClientRect();
        gj(fs.width, fs.height), ej++, Jj.stopRenderLoop(), Jj.runRenderLoop((() => {
          var ss, ds, xs, fs;
          null === (ss = qj) || void 0 === ss || ss.render(Jj.getDeltaTime());
          const Bs = performance.now() / 1e3;
          null === (ds = Nj) || void 0 === ds || ds.writePoses(Bs), null === (xs = Kj) || void 0 === xs || xs.writePose(Bs), null === (fs = wj) || void 0 === fs || fs.update(Bj, Lj.rise), Gj.render()
        }))
      }
      isReady() {
        return !!Yj
      }
      setCosmetic(ss, ds) {
        uj(ss, ds)
      }
      setNametag(ss) {
        var ds;
        null === (ds = wj) || void 0 === ds || ds.set(ss)
      }
      playEmote(ss) {
        if (!qj) return;
        if (!ss) return void qj.stopAnimation(rs.f.Emote);
        const ds = (0, Ys.e)((0, Xs.l)(ss).animation);
        qj.startAnimation(ds, rs.f.Emote, 0, Xs.e)
      }
      async untilDrawn(ss) {
        if (await Oj(), "cape" === ss && Xj) {
          const ss = Xj.material,
            ds = null === ss || void 0 === ss ? void 0 : ss.diffuseTexture;
          ds && !ds.isReady() && (await new Promise((ss => {
            ds.onLoadObservable.addOnce((() => {
              ss()
            }))
          })), await Oj())
        }
        pj[ss] && (await pj[ss], await Oj()), await Gj.whenReadyAsync(), await new Promise((ss => {
          Gj.onAfterRenderObservable.addOnce((() => {
            ss()
          }))
        }))
      }
      setOrbit(ss) {
        Sj(ss)
      }
      resetCamera() {
        Bj.inertialAlphaOffset = 0, Bj.inertialBetaOffset = 0, Bj.inertialRadiusOffset = 0, Lj.setFits("player" === this.framing), Sj(dj.e[this.framing])
      }
      resize(ss, ds) {
        gj(ss, ds)
      }
      close() {
        var ss;
        this.closed || (this.closed = !0, ej--, 0 === ej && (Jj.stopRenderLoop(), null === (ss = wj) || void 0 === ss || ss.set(null)))
      }
    }

    function Sj(ss) {
      let {
        yaw: ds,
        pitch: xs,
        radius: fs,
        target: Bs
      } = ss;
      Lj.orbit((() => {
        Bj.alpha = ds, Bj.beta = xs, fs && (Bj.radius = fs), Bs && Bj.target.set(Bs[0], Bs[1], Bs[2])
      }))
    }

    function bj(ss, ds) {
      return ss.appendChild(ij), Jj || function() {
        Jj = new Es.b(ij, !0, {
          preserveDrawingBuffer: !0
        });
        const ss = (0, Bs.e)();
        Jj.bGs = ss.CE.engine.bGs, Gj = new qs.d(Jj), Gj.clearColor = new Ls.b(0, 0, 0, 0), Gj.ambientColor = new Ls.Color3(1, 1, 1), Bj = new Ns.c("VV", 0, 0, 1, Ks.kK.Zero(), Gj), Bj.attachControl(ij, !0), Bj.panningSensibility = 0, Lj = new sj(Bj, Fj, dj.e.player.pitch), Vj = (0, fs.u)("Player", Gj, !0).then((ds => {
          Yj = ds.meshApi, Xj = ds.capeMesh, rj = ss.CE.B_, Ej = (0, fs.i)("Player", Fj, !0, !0), rj.setPosition(Ej, 0, -Fj, 0);
          const xs = rj.getNamedNode(Ej, "BodyMesh");
          rj.attachTransformNode(Xj, Ej, xs), rj.set(Ej, "aOpacity", 1), rj.l_(Ej, "aOpacity", 1), Nj = new Os.c(Gj, rj, Ej), Kj = new Ts(Gj, Fj), wj = new Ms(Gj, Fj), qj = new is.AnimatorState, qj.lq = ss, qj.thinInstMgr = rj, qj.Y_ = Ej, qj.zBs = rj.dGs(Ej, 0), qj.modelLifeformType = "Player", qj.nodeNameAliases = (0, jj.e)("Player").nodeNameAliases;
          const Bs = Xj.A_().boundingBox;
          Xj.position.y = ((24 - Bs.maximum.y + Bs.minimum.y) / 2 - 1 / 32) / Fj, Xj.position.z = -1 / Fj, Xj.rotationQuaternion = null;
          const Gs = Math.PI / 18,
            Ys = Bs.maximum.y / Fj;
          Xj.rotation.x = Gs;
          const Xs = Math.cos(Gs),
            rs = Math.sin(Gs);
          Xj.position.y += Ys * (1 - Xs) + 0 * rs, Xj.position.z -= Ys * rs + 0 * (1 - Xs);
          const Es = new Vs.StandardMaterial("capeMaterial", Xj.x_());
          Xj.material = Es;
          const qs = new Ls.Color3(1, 1, 1);
          Es.diffuseColor = new Ls.Color3, Es.specularColor = new Ls.Color3, Es.emissiveColor = new Ls.Color3, Es.ambientColor = new Ls.Color3, qs.scaleToRef(.43, Es.diffuseColor), qs.scaleToRef(1.75, Es.ambientColor), Es.freeze();
          const Ns = new ws.e("light", new Ks.kK(-.1, 1, -.3), Gj);
          Ns.diffuse = new Ls.Color3(1, 1, 1), Ns.specular = new Ls.Color3(1, 1, 1), Ns.groundColor = new Ls.Color3(.5, .5, .5)
        }))
      }(), new Rj(ss, ds)
    }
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
  36572: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(1538);

    function Bs() {
      var ss, ds;
      return null !== (ss = null === (ds = screen.orientation) || void 0 === ds ? void 0 : ds.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Gs = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Bs() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Bs(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, fs.Zw)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const ss of this.resizers) ss()
          }
        }), 1e3)
      }
      heldSizer(ss) {
        let ds = !1;
        return () => {
          if (ds && this.isHeld()) return null;
          const xs = ss();
          return ds ||= null !== xs, xs
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  38959: (ss, ds, xs) => {
    function fs(ss, ds, xs) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ss, ds).getContext("2d", xs);
      const fs = document.createElement("canvas");
      return fs.width = ss, fs.height = ds, fs.getContext("2d", xs)
    }

    function Bs(ss, ds) {
      return ss.getContext("2d", ds)
    }
    xs.d(ds, {
      b: () => Bs,
      f: () => fs
    })
  },
  44922: (ss, ds, xs) => {
    function fs(ss, ds, xs) {
      return new Promise((fs => {
        const Bs = setTimeout((() => {
            Gs(), fs(null)
          }), xs),
          Gs = ds((() => {
            clearTimeout(Bs);
            const ds = ss();
            fs(null === ds ? null : function(ss) {
              if (0 === ss.width || 0 === ss.height) return null;
              const ds = document.createElement("canvas");
              ds.width = ss.width, ds.height = ss.height;
              const xs = ds.getContext("2d");
              return xs ? (xs.drawImage(ss, 0, 0), ds) : null
            }(ds))
          }))
      }))
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  38941: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      i: () => Gs
    });
    const fs = 4e5,
      Bs = 2;

    function Gs(ss, ds, xs) {
      let [Gs, Ys] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, ds], Xs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fs, rs = Math.min(Number.isFinite(xs) && xs > 0 ? xs : 1, Bs);
      const Es = Math.max(0, Gs, ss) * Math.max(0, Ys, ds) * rs * rs;
      return Es > Xs && (rs *= Math.sqrt(Xs / Es)), [Math.max(1, Math.floor(Math.max(0, ss) * rs)), Math.max(1, Math.floor(Math.max(0, ds) * rs))]
    }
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
  39070: (ss, ds, xs) => {
    function fs() {
      return xs(39076)
    }

    function Bs() {
      return xs(39078)
    }

    function Gs(ss) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ss)
    }
    xs.d(ds, {
      b: () => Gs,
      f: () => fs,
      h: () => Bs
    })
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
  },
  39076: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39078: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);