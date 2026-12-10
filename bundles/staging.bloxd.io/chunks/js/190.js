export const id = 190;
export const ids = [190];
export const modules = {
  11374: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      e: () => os,
      h: () => Us,
      l: () => Zs,
      p: () => bs,
      r: () => xs
    });
    var us = Gs(25),
      ns = Gs(2307),
      cs = Gs(1690),
      Es = Gs(1675);
    const Ks = ss => {
        var ws, Gs;
        return (0, Es.n)() && null !== (ws = null === (Gs = (0, cs.d)()) || void 0 === Gs ? void 0 : Gs.getGlyphForNoaAction(ss)) && void 0 !== ws ? ws : null
      },
      bs = "controllerGlyph:",
      os = ss => {
        var ws, Gs;
        return null !== (ws = null === (Gs = (0, cs.d)()) || void 0 === Gs ? void 0 : Gs.getPadGlyphIconName(ss)) && void 0 !== ws ? ws : `${bs}xbox/${ss}`
      },
      Zs = ss => ss.startsWith(bs),
      Us = ss => {
        var ws, Gs;
        return Zs(ss) && null !== (ws = null === (Gs = (0, cs.d)()) || void 0 === Gs ? void 0 : Gs.getPadGlyphIconUrl(ss)) && void 0 !== ws ? ws : null
      },
      Ps = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Es.e, ns.h, ns.e],
      xs = ss => {
        const ws = Ps.map((ws => us.j.subscribe(ws, ss)));
        return () => {
          for (const ss of ws) us.j.unsubscribe(ss)
        }
      }
  },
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
  45625: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      openCharacterPreview: () => Tw
    });
    var us = Gs(42075),
      ns = Gs(2998),
      cs = Gs(674),
      Es = Gs(40317),
      Ks = Gs(2936),
      bs = Gs(40331),
      os = Gs(44346),
      Zs = Gs(44588),
      Us = Gs(45528),
      Ps = Gs(41090),
      xs = Gs(44764),
      qs = Gs(41189),
      ks = Gs(44775),
      Qs = Gs(45578),
      Ms = Gs(41084),
      ls = Gs(45552),
      Cs = Gs(45547),
      ms = Gs(41242),
      gs = Gs(42783),
      rs = Gs(41264),
      Ds = Gs(43215),
      ys = Gs(43224),
      Fs = Gs(43197),
      zs = Gs(5490),
      Os = Gs(41510);
    const Is = [0, 1, 0];
    class es {
      constructor(ss) {
        this.node = ss, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const ws of ss.getChildTransformNodes()) this.nodesByName.set(ws.name, ws), this.rests.set(ws.name, (0, Os.j)(ws))
      }
      play(ss, ws) {
        const Gs = this.clip(ss);
        Gs && (Gs.pose.pose(ws), (0, Os.p)(Gs.pose, Gs.nodes))
      }
      clip(ss) {
        let ws = this.clips.get(ss);
        if (void 0 === ws) {
          const Gs = (0, Os.l)(ss, (ss => {
            var ws;
            return null !== (ws = this.rests.get(ss)) && void 0 !== ws ? ws : null
          }));
          ws = Gs && {
            pose: Gs,
            nodes: Gs.boneNames.map((ss => this.nodesByName.get(ss)))
          }, this.clips.set(ss, ws)
        }
        return ws
      }
    }

    function Bs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new Ps.AP(ss[0] * ws, ss[1] * ws, ss[2] * ws)
    }
    class Hs {
      constructor(ss, ws) {
        this.Zq = ss, this.scale = ws, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(ss) {
        var ws;
        this.petName = ss, null === (ws = this.shownPet) || void 0 === ws || ws.node.Rm(!1), this.shownPet = null;
        const Gs = (0, rs.j)(ss);
        if (!Gs) return;
        let us;
        try {
          us = await this.petNode(Gs.model)
        } catch {
          return
        }
        this.petName === ss && (us.node.Rm(!0), this.shownPet = us)
      }
      setAura(ss) {
        const ws = (0, rs.i)(ss);
        return ss === this.auraName && ws === this.auraTuning || (this.auraName = ss, this.auraTuning = ws, this.auraDrawn = this.showAura(ss, ws)), this.auraDrawn
      }
      async showAura(ss, ws) {
        var Gs, us, ns;
        const cs = ++this.auraSeq;
        if (null === (Gs = this.aura) || void 0 === Gs || Gs.dispose(!1), this.aura = null, !ws) return;
        const Es = await (0, gs.h)().catch((ws => (console.error(`Couldn't load the preview's particles for ${ss}:`, ws), null)));
        if (!Es || cs !== this.auraSeq) return;
        const {
          scale: Ks
        } = this, {
          opts: bs,
          half: os
        } = (0, ys.d)(ws), Zs = Es(this.Zq, `aura|${ss}`, bs.capacity), Us = this.particleTexture(ws.particles.texture);
        Zs.texture = Us, (0, Fs.c)(Zs, {
          ...bs,
          minSize: bs.minSize * Ks,
          maxSize: bs.maxSize * Ks,
          minEmitPower: bs.minEmitPower * Ks,
          maxEmitPower: bs.maxEmitPower * Ks,
          gravity: bs.gravity && [bs.gravity[0] * Ks, bs.gravity[1] * Ks, bs.gravity[2] * Ks]
        }), Zs.emitRate = bs.emitRate, Zs.createBoxEmitter(Bs(null !== (us = bs.dir1) && void 0 !== us ? us : Is), Bs(null !== (ns = bs.dir2) && void 0 !== ns ? ns : Is), Bs(os, -Ks), Bs(os, Ks));
        const [xs, qs, ks] = ws.offset;
        Zs.emitter = new Ps.AP(xs * Ks, (qs - 1) * Ks, ks * Ks), Zs.start(), this.aura = Zs;
        const Qs = Us.mirror;
        Qs.isReady() || Qs.loadingError || await new Promise((ws => {
          Qs.onLoadObservable.addOnce((() => {
            ws()
          })), Qs.getInternalTexture().onErrorObservable.addOnce((Gs => {
            let {
              message: us
            } = Gs;
            console.error(`Preview aura ${ss}'s texture failed to load: ${us}`), ws()
          }))
        }))
      }
      writePose(ss) {
        var ws;
        if (!this.shownPet) return;
        const Gs = (0, rs.j)(this.petName),
          {
            scale: us
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, Gs);
        const [ns, cs, Es] = Gs.followOffset, {
          node: Ks
        } = this.shownPet;
        Ks.position.set(ns * us, (cs + (0, Ds.i)(Gs, ss) - 1) * us, Es * us), Ks.rotation.y = Gs.yawOffset, Ks.Ro.wus(Gs.scale * us), null !== (ws = Gs.clips) && void 0 !== ws && ws.fly && this.shownPet.play(Gs.clips.fly, ss)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(ss, ws) {
        var Gs, us, ns;
        const {
          node: cs
        } = ss;
        cs.position.wus(0), cs.rotation.y = ws.yawOffset, cs.Ro.wus(1);
        const Es = null !== (Gs = null === (us = ws.clips) || void 0 === us ? void 0 : us.perch) && void 0 !== Gs ? Gs : null === (ns = ws.clips) || void 0 === ns ? void 0 : ns.fly;
        Es && ss.play(Es, 0);
        const {
          min: Ks,
          max: bs
        } = cs.getHierarchyBoundingVectors(!0), os = 2 * this.scale / (bs.y - Ks.y);
        cs.Ro.wus(os), cs.position.set(-(Ks.x + bs.x) / 2 * os, -(Ks.y + bs.y) / 2 * os, -(Ks.z + bs.z) / 2 * os)
      }
      petNode(ss) {
        let ws = this.petNodes.get(ss);
        return ws || (ws = (0, ls.f)(this.Zq, ss, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((ws => {
          const Gs = new Cs.b(`pet|${ss}`, this.Zq);
          Gs.Rm(!1);
          for (const ss of ws.rootNodes) ss.parent = Gs, (0, ls.l)(ss, !0);
          return new es(Gs)
        }), (ws => {
          throw this.petNodes.delete(ss), console.error(`Failed to load preview pet ${ss}:`, ws), ws
        })), this.petNodes.set(ss, ws)), ws
      }
      particleTexture(ss) {
        let ws = this.particleTextures.get(ss);
        return ws || (ws = (0, ms.r)(this.Zq, (0, zs.g)(ss)), this.particleTextures.set(ss, ws)), ws
      }
    }
    var Ts = Gs(44907),
      hs = Gs(44917),
      Ss = Gs(44935);

    function ts(ss) {
      const ws = [],
        Gs = [],
        us = [],
        ns = [],
        cs = void 0 !== ss.width ? ss.width : void 0 !== ss.size ? ss.size : 1,
        Es = void 0 !== ss.height ? ss.height : void 0 !== ss.size ? ss.size : 1,
        Ks = 0 === ss.sideOrientation ? 0 : ss.sideOrientation || hs.e.DEFAULTSIDE,
        bs = cs / 2,
        os = Es / 2;
      Gs.push(-bs, -os, 0), us.push(0, 0, -1), ns.push(0, Ss.d ? 1 : 0), Gs.push(bs, -os, 0), us.push(0, 0, -1), ns.push(1, Ss.d ? 1 : 0), Gs.push(bs, os, 0), us.push(0, 0, -1), ns.push(1, Ss.d ? 0 : 1), Gs.push(-bs, os, 0), us.push(0, 0, -1), ns.push(0, Ss.d ? 0 : 1), ws.push(0), ws.push(1), ws.push(2), ws.push(0), ws.push(2), ws.push(3), hs.e._ComputeSides(Ks, Gs, ws, us, ns, ss.frontUVs, ss.backUVs);
      const Zs = new hs.e;
      return Zs.indices = ws, Zs.positions = Gs, Zs.normals = us, Zs.uvs = ns, Zs
    }

    function Rs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const us = new Ts.d(ss, Gs);
      ws.sideOrientation = Ts.d._GetDefaultSideOrientation(ws.sideOrientation), us._originalBuilderSideOrientation = ws.sideOrientation;
      return ts(ws).applyToMesh(us, ws.updatable), ws.sourcePlane && (us.translate(ws.sourcePlane.normal, -ws.sourcePlane.d), us.setDirection(ws.sourcePlane.normal.scale(-1))), us
    }
    let Ws = !1;
    Ws || (Ws = !0, hs.e.CreatePlane = ts, Ts.d.CreatePlane = (ss, ws, Gs, us, ns) => Rs(ss, {
      size: ws,
      width: ws,
      height: ws,
      sideOrientation: ns,
      updatable: us
    }, Gs));
    var Vs = Gs(45616),
      Ls = Gs(45604),
      ps = Gs(39644),
      vs = Gs(39672),
      Ys = Gs(39735),
      as = Gs(42892),
      fs = Gs(42920),
      Ns = Gs(42900);
    class Xs {
      constructor(ss, ws) {
        this.scale = ws, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new Vs.e("previewNametag", this.canvas, ss, !1, Qs.b.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const Gs = new ks.StandardMaterial("previewNametag", ss);
        Gs.diffuseTexture = this.texture, Gs.useAlphaFromDiffuseTexture = !0, Gs.emissiveColor = qs.Color3.White(), Gs.disableLighting = !0, this.plane = Rs("previewNametag", {
          size: 1
        }, ss), this.plane.material = Gs, this.plane.billboardMode = Ls.b.BILLBOARDMODE_ALL, this.plane.renderingGroupId = Ns.c, this.plane.Pq = !1, this.plane.Rm(!1)
      }
      set(ss) {
        var ws;
        if (ss !== this.shown) {
          if (this.shown = ss, null === (ws = this.stopRedrawing) || void 0 === ws || ws.call(this), this.stopRedrawing = null, null === ss || void 0 === ss || !ss.name) return this.heightPx = 0, void this.plane.Rm(!1);
          Ys.n.untilLoadedFor(ss.name).then((() => {
            this.shown === ss && (this.draw(ss), this.stopRedrawing = (0, Ys.l)((() => {
              this.draw(ss)
            })))
          }))
        }
      }
      update(ss, ws) {
        if (0 === this.heightPx) return;
        const Gs = -this.scale,
          us = fs.d + ws,
          ns = us * this.scale + Gs,
          cs = ss.position,
          Es = Math.hypot(cs.x, cs.y - ns, cs.z) / this.scale,
          Ks = 2 * Es * Math.tan(ss.fov / 2) * ss.NP().getAspectRatio(ss),
          bs = Math.min((0, fs.h)(Es), .9 * Ks / (as.d.TEXT_PLANE_RATIO * this.widthPx)),
          os = bs * as.d.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, Gs + (us + .5 * os - .05) * this.scale, 0);
        const Zs = bs * as.d.TEXT_PLANE_RATIO * this.scale;
        this.plane.Ro.set(Zs * this.widthPx, Zs * this.heightPx, 1)
      }
      draw(ss) {
        const ws = (0, ps.e)(this.canvas),
          Gs = (0, vs.e)({
            name: ss.name,
            ranks: ss.ranks,
            colour: ss.nameColour,
            mesh: !0
          }, ws, Ys.u);
        if (null === Gs) return this.heightPx = 0, void this.plane.Rm(!1);
        this.texture.scaleTo(Math.ceil(2 * Gs.width), Math.ceil(2 * Gs.height)), ws.scale(2, 2), Gs.draw(ws), this.texture.update(), this.widthPx = Gs.width, this.heightPx = Gs.height, this.plane.Rm(!0)
      }
    }
    var As = Gs(129),
      ds = Gs(43218);
    const is = fs.d - .05;
    class sw {
      constructor(ss, ws, Gs) {
        this.camera = ss, this.scale = ws, this.pitch = Gs, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(ss, ws) {
        this.worn.set(ss, ws), this.raise()
      }
      setFits(ss) {
        this.fits = ss, this.raise()
      }
      orbit(ss) {
        this.raiseTo(0), ss(), this.raise()
      }
      raise() {
        let ss = 0;
        for (const [Gs, us] of this.worn) {
          var ws;
          ss = Math.max(ss, null !== (ws = (0, As.b)(ds.c[Gs], us)) && void 0 !== ws ? ws : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, ss / 64 + .1 - is) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(ss) {
        const {
          fov: ws
        } = this.camera, Gs = this.pitch, us = ss => Math.cos(Gs) + Math.sin(Gs) * Math.tan(Gs - Math.PI / 2 + ss), ns = (ss - this.applied) / (us(ws / 2) - us(-ws / 2));
        this.camera.radius += ns, this.camera.target.y -= ns * us(-ws / 2), this.applied = ss
      }
    }
    var ww = Gs(42428),
      Gw = Gs(41755);
    const uw = (0, Gw.f)(Gw.b, ww.r);
    class nw {
      constructor(ss, ws) {
        this.animator = ss, this.attachments = ws, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(ss) {
        ss !== this.walk && (this.release(), this.walk = ss, this.cycle = 0)
      }
      write(ss) {
        const {
          walk: ws,
          animator: Gs
        } = this;
        null !== ws && (Gs.isAnimationPlaying(bs.g.Emote) ? this.release() : (this.cycle = (this.cycle + ss * uw) % 1, ws.bodyPose(Gs).apply(Gs, ws.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(ws, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var Ew = Gs(42111),
      Jw = Gs(41150),
      Kw = (Gs(45560), Gs(44991), Gs(45563), Gs(37408)),
      jw = Gs(39592),
      bw = Gs(45627);
    let ow, Zw, Uw, Pw, xw, qw, kw, Qw, Mw, lw, Cw, mw, gw, rw;
    const Dw = 8.33,
      yw = document.createElement("canvas");
    async function Fw() {
      await new Promise((ss => {
        setTimeout((() => {
          ss()
        }), 100)
      }))
    }
    yw.classList.add("CharCustomisationPreviewCanvas");
    const zw = {};

    function Ow(ss, ws) {
      if (!Pw) return;
      const Es = (0, ns.i)();
      if (Es.KV(!1), us.e.Player.meshApi.updatePlayerCosmetic(Es.FY, kw, ss, ws, !0), mw.wear(ss, ws), "cape" === ss)
        if (ws === cs.f) xw.Rm(!1);
        else {
          xw.Rm(!0);
          xw.material.diffuseTexture = new Qs.b(Gs(42842)(`./cape_${ws}.png`), xw.RY(), {
            invertY: !1,
            samplingMode: Qs.b.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== ss ? "pet" === ss ? zw.pet = lw.setPet(ws) : "aura" === ss ? zw.aura = lw.setAura(ws) : zw[ss] = Mw.update(ss, ws) : rw.set((0, Ew.c)(ws))
    }

    function Iw(ss, ws) {
      const [Gs, us] = (0, jw.h)(ss, ws, window.devicePixelRatio);
      ow.setSize(Math.max(Gs, Math.floor(ss)), Math.max(us, Math.floor(ws)))
    }
    let ew = 0;
    class Bw {
      constructor(ss, ws) {
        var Gs;
        this.framing = ws, this.ready = gw, this.dev = {
          canvas: () => yw,
          captureFrame: ss => (0, bw.b)((() => this.closed ? null : yw), (ss => {
            const ws = Uw.onAfterRenderObservable.addOnce(ss);
            return () => {
              Uw.onAfterRenderObservable.remove(ws)
            }
          }), ss),
          isolateHead(ss) {
            const ws = qw.getNodeNames(kw);
            for (let Gs = 0; Gs < ws.length; Gs++) "HeadMesh" !== ws[Gs] && "__root__" !== ws[Gs] && "TorsoNode" !== ws[Gs] && qw.setNodeEnabled(kw, Gs, !1);
            if (ss) {
              const ss = qw.getNamedNode(kw, "HeadMesh");
              qw.setNodeDisableColorWrite(kw, ss, !0, (ss => {
                const ws = new ks.StandardMaterial(`${ss.name}_depthOnly`, ss.RY());
                return ws.disableColorWrite = !0, ws
              }))
            }
            qw.setPosition(kw, 0, -12, 0), Cw.set(null), Ow("pet", "pet_none"), Ow("aura", "aura_none"), Ow("walk", "walk_none")
          },
          fitOutfit: ss => {
            mw.setFits(ss && "player" === this.framing)
          },
          isolatePet() {
            const ss = qw.getNodeNames(kw).length;
            for (let ws = 0; ws < ss; ws++) qw.setNodeEnabled(kw, ws, !1);
            xw.Rm(!1), Ow("aura", "aura_none"), Cw.set(null), lw.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (Gs = Cw) || void 0 === Gs || Gs.set(null);
        const us = ss.getBoundingClientRect();
        Iw(us.width, us.height), ew++, ow.stopRenderLoop(), ow.runRenderLoop((() => {
          var ss, ws, Gs, us, ns;
          const cs = ow.getDeltaTime();
          null === (ss = rw) || void 0 === ss || ss.write(cs), null === (ws = Qw) || void 0 === ws || ws.render(cs);
          const Es = performance.now() / 1e3;
          null === (Gs = Mw) || void 0 === Gs || Gs.writePoses(Es), null === (us = lw) || void 0 === us || us.writePose(Es), null === (ns = Cw) || void 0 === ns || ns.update(Zw, mw.rise), Uw.render()
        }))
      }
      isReady() {
        return !!Pw
      }
      setCosmetic(ss, ws) {
        Ow(ss, ws)
      }
      setArmour(ss) {}
      setParked(ss) {}
      setStill(ss) {}
      setNametag(ss) {
        var ws;
        null === (ws = Cw) || void 0 === ws || ws.set(ss)
      }
      playEmote(ss) {
        if (!Qw) return;
        if (!ss) return void Qw.stopAnimation(bs.g.Emote);
        const ws = (0, Es.g)((0, Ks.k)(ss).animation);
        Qw.startAnimation(ws, bs.g.Emote, 0, Ks.c)
      }
      async untilDrawn(ss) {
        if (await Fw(), "cape" === ss && xw) {
          const ss = xw.material,
            ws = null === ss || void 0 === ss ? void 0 : ss.diffuseTexture;
          ws && !ws.isReady() && (await new Promise((ss => {
            ws.onLoadObservable.addOnce((() => {
              ss()
            }))
          })), await Fw())
        }
        zw[ss] && (await zw[ss], await Fw()), await Uw.whenReadyAsync(), await new Promise((ss => {
          Uw.onAfterRenderObservable.addOnce((() => {
            ss()
          }))
        }))
      }
      setOrbit(ss) {
        Hw(ss)
      }
      resetCamera() {
        Zw.inertialAlphaOffset = 0, Zw.inertialBetaOffset = 0, Zw.inertialRadiusOffset = 0, mw.setFits("player" === this.framing), Hw(Kw.e[this.framing])
      }
      resize(ss, ws) {
        Iw(ss, ws)
      }
      close() {
        var ss;
        this.closed || (this.closed = !0, ew--, 0 === ew && (ow.stopRenderLoop(), null === (ss = Cw) || void 0 === ss || ss.set(null)))
      }
    }

    function Hw(ss) {
      let {
        yaw: ws,
        pitch: Gs,
        radius: us,
        target: ns
      } = ss;
      mw.orbit((() => {
        Zw.alpha = ws, Zw.beta = Gs, us && (Zw.radius = us), ns && Zw.target.set(ns[0], ns[1], ns[2])
      }))
    }

    function Tw(ss, ws) {
      return ss.appendChild(yw), ow || function() {
        ow = new os.d(yw, !0, {
          preserveDrawingBuffer: !0
        });
        const ss = (0, ns.i)();
        ow.qJs = ss.Vo.engine.qJs, Uw = new Zs.b(ow), Uw.clearColor = new qs.d(0, 0, 0, 0), Uw.ambientColor = new qs.Color3(1, 1, 1), Zw = new Us.e("rk", 0, 0, 1, Ps.AP.Zero(), Uw), Zw.attachControl(yw, !0), Zw.panningSensibility = 0, mw = new sw(Zw, Dw, Kw.e.player.pitch), gw = (0, us.u)("Player", Uw, !0).then((ws => {
          Pw = ws.meshApi, xw = ws.capeMesh, qw = ss.Vo.lN, kw = (0, us.k)("Player", Dw, !0, !0), qw.setPosition(kw, 0, -Dw, 0);
          const Gs = qw.getNamedNode(kw, "BodyMesh");
          qw.attachTransformNode(xw, kw, Gs), qw.set(kw, "aOpacity", 1), qw.x_(kw, "aOpacity", 1), Mw = new ls.c(Uw, qw, kw), lw = new Hs(Uw, Dw), Cw = new Xs(Uw, Dw), Qw = new Ms.AnimatorState, Qw.YZ = ss, Qw.thinInstMgr = qw, Qw.mN = kw, Qw.yEs = qw.WEs(kw, 0), Qw.modelLifeformType = "Player", Qw.nodeNameAliases = (0, Jw.c)("Player").nodeNameAliases, rw = new nw(Qw, Mw);
          const ns = xw.P_().boundingBox;
          xw.position.y = ((24 - ns.maximum.y + ns.minimum.y) / 2 - 1 / 32) / Dw, xw.position.z = -1 / Dw, xw.rotationQuaternion = null;
          const cs = Math.PI / 18,
            Es = ns.maximum.y / Dw;
          xw.rotation.x = cs;
          const Ks = Math.cos(cs),
            bs = Math.sin(cs);
          xw.position.y += Es * (1 - Ks) + 0 * bs, xw.position.z -= Es * bs + 0 * (1 - Ks);
          const os = new ks.StandardMaterial("capeMaterial", xw.RY());
          xw.material = os;
          const Zs = new qs.Color3(1, 1, 1);
          os.diffuseColor = new qs.Color3, os.specularColor = new qs.Color3, os.emissiveColor = new qs.Color3, os.ambientColor = new qs.Color3, Zs.scaleToRef(.43, os.diffuseColor), Zs.scaleToRef(1.75, os.ambientColor), os.freeze();
          const Us = new xs.d("light", new Ps.AP(-.1, 1, -.3), Uw);
          Us.diffuse = new qs.Color3(1, 1, 1), Us.specular = new qs.Color3(1, 1, 1), Us.groundColor = new qs.Color3(.5, .5, .5)
        }))
      }(), new Bw(ss, ws)
    }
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
  37224: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs
    });
    var us = Gs(1510);

    function ns() {
      var ss, ws;
      return null !== (ss = null === (ws = screen.orientation) || void 0 === ws ? void 0 : ws.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const cs = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && ns() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = ns(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, us.Yx)(new Error("Game view size held for 60 s"))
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
        let ws = !1;
        return () => {
          if (ws && this.isHeld()) return null;
          const Gs = ss();
          return ws ||= null !== Gs, Gs
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  45627: (ss, ws, Gs) => {
    function us(ss, ws, Gs) {
      return new Promise((us => {
        const ns = setTimeout((() => {
            cs(), us(null)
          }), Gs),
          cs = ws((() => {
            clearTimeout(ns);
            const ws = ss();
            us(null === ws ? null : function(ss) {
              if (0 === ss.width || 0 === ss.height) return null;
              const ws = document.createElement("canvas");
              ws.width = ss.width, ws.height = ss.height;
              const Gs = ws.getContext("2d");
              return Gs ? (Gs.drawImage(ss, 0, 0), ws) : null
            }(ws))
          }))
      }))
    }
    Gs.d(ws, {
      b: () => us
    })
  },
  39592: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      h: () => cs
    });
    const us = 4e5,
      ns = 2;

    function cs(ss, ws, Gs) {
      let [cs, Es] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, ws], Ks = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : us, bs = Math.min(Number.isFinite(Gs) && Gs > 0 ? Gs : 1, ns);
      const os = Math.max(0, cs, ss) * Math.max(0, Es, ws) * bs * bs;
      return os > Ks && (bs *= Math.sqrt(Ks / os)), [Math.max(1, Math.floor(Math.max(0, ss) * bs)), Math.max(1, Math.floor(Math.max(0, ws) * bs))]
    }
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