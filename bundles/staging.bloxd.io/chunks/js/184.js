export const id = 184;
export const ids = [184];
export const modules = {
  11012: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      f: () => hs,
      j: () => xs,
      n: () => ps,
      r: () => zs,
      u: () => qs
    });
    var ks = ts(14),
      os = ts(2344),
      Es = ts(1717),
      Ps = ts(1705);
    const Os = ss => {
        var Cs, ts;
        return (0, Ps.m)() && null !== (Cs = null === (ts = (0, Es.d)()) || void 0 === ts ? void 0 : ts.getGlyphForNoaAction(ss)) && void 0 !== Cs ? Cs : null
      },
      zs = "controllerGlyph:",
      hs = ss => {
        var Cs, ts;
        return null !== (Cs = null === (ts = (0, Es.d)()) || void 0 === ts ? void 0 : ts.getPadGlyphIconName(ss)) && void 0 !== Cs ? Cs : `${zs}xbox/${ss}`
      },
      ps = ss => ss.startsWith(zs),
      xs = ss => {
        var Cs, ts;
        return ps(ss) && null !== (Cs = null === (ts = (0, Es.d)()) || void 0 === ts ? void 0 : ts.getPadGlyphIconUrl(ss)) && void 0 !== Cs ? Cs : null
      },
      Ds = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Ps.e, os.e, os.d],
      qs = ss => {
        const Cs = Ds.map((Cs => ks.j.subscribe(Cs, ss)));
        return () => {
          for (const ss of Cs) ks.j.unsubscribe(ss)
        }
      }
  },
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
  44712: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      openCharacterPreview: () => GC
    });
    var ks = ts(41189),
      os = ts(2808),
      Es = ts(685),
      Ps = ts(40230),
      Os = ts(3516),
      zs = ts(40224),
      hs = ts(43406),
      ps = ts(43675),
      xs = ts(44618),
      Ds = ts(40163),
      qs = ts(43803),
      fs = ts(40275),
      Hs = ts(43819),
      Ts = ts(44674),
      Ms = ts(40158),
      ws = ts(44640),
      Xs = ts(44637),
      As = ts(40328),
      Ss = ts(41927),
      us = ts(40348),
      ns = ts(42335),
      vs = ts(42349),
      ls = ts(42310),
      Vs = ts(5092),
      Gs = ts(40589);
    const as = [0, 1, 0];
    class Fs {
      constructor(ss) {
        this.node = ss, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const Cs of ss.getChildTransformNodes()) this.nodesByName.set(Cs.name, Cs), this.rests.set(Cs.name, (0, Gs.f)(Cs))
      }
      play(ss, Cs) {
        const ts = this.clip(ss);
        ts && (ts.pose.pose(Cs), (0, Gs.m)(ts.pose, ts.nodes))
      }
      clip(ss) {
        let Cs = this.clips.get(ss);
        if (void 0 === Cs) {
          const ts = (0, Gs.g)(ss, (ss => {
            var Cs;
            return null !== (Cs = this.rests.get(ss)) && void 0 !== Cs ? Cs : null
          }));
          Cs = ts && {
            pose: ts,
            nodes: ts.boneNames.map((ss => this.nodesByName.get(ss)))
          }, this.clips.set(ss, Cs)
        }
        return Cs
      }
    }

    function Bs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new Ds.pH(ss[0] * Cs, ss[1] * Cs, ss[2] * Cs)
    }
    class bs {
      constructor(ss, Cs) {
        this.fT = ss, this.scale = Cs, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(ss) {
        var Cs;
        this.petName = ss, null === (Cs = this.shownPet) || void 0 === Cs || Cs.node.wG(!1), this.shownPet = null;
        const ts = (0, us.h)(ss);
        if (!ts) return;
        let ks;
        try {
          ks = await this.petNode(ts.model)
        } catch {
          return
        }
        this.petName === ss && (ks.node.wG(!0), this.shownPet = ks)
      }
      setAura(ss) {
        const Cs = (0, us.g)(ss);
        return ss === this.auraName && Cs === this.auraTuning || (this.auraName = ss, this.auraTuning = Cs, this.auraDrawn = this.showAura(ss, Cs)), this.auraDrawn
      }
      async showAura(ss, Cs) {
        var ts, ks, os;
        const Es = ++this.auraSeq;
        if (null === (ts = this.aura) || void 0 === ts || ts.dispose(!1), this.aura = null, !Cs) return;
        const Ps = await (0, Ss.d)().catch((Cs => (console.error(`Couldn't load the preview's particles for ${ss}:`, Cs), null)));
        if (!Ps || Es !== this.auraSeq) return;
        const {
          scale: Os
        } = this, {
          opts: zs,
          half: hs
        } = (0, vs.b)(Cs), ps = Ps(this.fT, `aura|${ss}`, zs.capacity), xs = this.particleTexture(Cs.particles.texture);
        ps.texture = xs, (0, ls.e)(ps, {
          ...zs,
          minSize: zs.minSize * Os,
          maxSize: zs.maxSize * Os,
          minEmitPower: zs.minEmitPower * Os,
          maxEmitPower: zs.maxEmitPower * Os,
          gravity: zs.gravity && [zs.gravity[0] * Os, zs.gravity[1] * Os, zs.gravity[2] * Os]
        }), ps.emitRate = zs.emitRate, ps.createBoxEmitter(Bs(null !== (ks = zs.dir1) && void 0 !== ks ? ks : as), Bs(null !== (os = zs.dir2) && void 0 !== os ? os : as), Bs(hs, -Os), Bs(hs, Os));
        const [qs, fs, Hs] = Cs.offset;
        ps.emitter = new Ds.pH(qs * Os, (fs - 1) * Os, Hs * Os), ps.start(), this.aura = ps;
        const Ts = xs.mirror;
        Ts.isReady() || Ts.loadingError || await new Promise((Cs => {
          Ts.onLoadObservable.addOnce((() => {
            Cs()
          })), Ts.getInternalTexture().onErrorObservable.addOnce((ts => {
            let {
              message: ks
            } = ts;
            console.error(`Preview aura ${ss}'s texture failed to load: ${ks}`), Cs()
          }))
        }))
      }
      writePose(ss) {
        var Cs;
        if (!this.shownPet) return;
        const ts = (0, us.h)(this.petName),
          {
            scale: ks
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, ts);
        const [os, Es, Ps] = ts.followOffset, {
          node: Os
        } = this.shownPet;
        Os.position.set(os * ks, (Es + (0, ns.g)(ts, ss) - 1) * ks, Ps * ks), Os.rotation.y = ts.yawOffset, Os.jx.tks(ts.scale * ks), null !== (Cs = ts.clips) && void 0 !== Cs && Cs.fly && this.shownPet.play(ts.clips.fly, ss)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(ss, Cs) {
        var ts, ks, os;
        const {
          node: Es
        } = ss;
        Es.position.tks(0), Es.rotation.y = Cs.yawOffset, Es.jx.tks(1);
        const Ps = null !== (ts = null === (ks = Cs.clips) || void 0 === ks ? void 0 : ks.perch) && void 0 !== ts ? ts : null === (os = Cs.clips) || void 0 === os ? void 0 : os.fly;
        Ps && ss.play(Ps, 0);
        const {
          min: Os,
          max: zs
        } = Es.getHierarchyBoundingVectors(!0), hs = 2 * this.scale / (zs.y - Os.y);
        Es.jx.tks(hs), Es.position.set(-(Os.x + zs.x) / 2 * hs, -(Os.y + zs.y) / 2 * hs, -(Os.z + zs.z) / 2 * hs)
      }
      petNode(ss) {
        let Cs = this.petNodes.get(ss);
        return Cs || (Cs = (0, ws.f)(this.fT, ss, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((Cs => {
          const ts = new Xs.c(`pet|${ss}`, this.fT);
          ts.wG(!1);
          for (const ss of Cs.rootNodes) ss.parent = ts, (0, ws.k)(ss, !0);
          return new Fs(ts)
        }), (Cs => {
          throw this.petNodes.delete(ss), console.error(`Failed to load preview pet ${ss}:`, Cs), Cs
        })), this.petNodes.set(ss, Cs)), Cs
      }
      particleTexture(ss) {
        let Cs = this.particleTextures.get(ss);
        return Cs || (Cs = (0, As.r)(this.fT, (0, Vs.f)(ss)), this.particleTextures.set(ss, Cs)), Cs
      }
    }
    var cs = ts(43954),
      Ks = ts(43967),
      Rs = ts(43986);

    function Ls(ss) {
      const Cs = [],
        ts = [],
        ks = [],
        os = [],
        Es = void 0 !== ss.width ? ss.width : void 0 !== ss.size ? ss.size : 1,
        Ps = void 0 !== ss.height ? ss.height : void 0 !== ss.size ? ss.size : 1,
        Os = 0 === ss.sideOrientation ? 0 : ss.sideOrientation || Ks.e.DEFAULTSIDE,
        zs = Es / 2,
        hs = Ps / 2;
      ts.push(-zs, -hs, 0), ks.push(0, 0, -1), os.push(0, Rs.b ? 1 : 0), ts.push(zs, -hs, 0), ks.push(0, 0, -1), os.push(1, Rs.b ? 1 : 0), ts.push(zs, hs, 0), ks.push(0, 0, -1), os.push(1, Rs.b ? 0 : 1), ts.push(-zs, hs, 0), ks.push(0, 0, -1), os.push(0, Rs.b ? 0 : 1), Cs.push(0), Cs.push(1), Cs.push(2), Cs.push(0), Cs.push(2), Cs.push(3), Ks.e._ComputeSides(Os, ts, Cs, ks, os, ss.frontUVs, ss.backUVs);
      const ps = new Ks.e;
      return ps.indices = Cs, ps.positions = ts, ps.normals = ks, ps.uvs = os, ps
    }

    function gs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const ks = new cs.b(ss, ts);
      Cs.sideOrientation = cs.b._GetDefaultSideOrientation(Cs.sideOrientation), ks._originalBuilderSideOrientation = Cs.sideOrientation;
      return Ls(Cs).applyToMesh(ks, Cs.updatable), Cs.sourcePlane && (ks.translate(Cs.sourcePlane.normal, -Cs.sourcePlane.d), ks.setDirection(Cs.sourcePlane.normal.scale(-1))), ks
    }
    let Us = !1;
    Us || (Us = !0, Ks.e.CreatePlane = Ls, cs.b.CreatePlane = (ss, Cs, ts, ks, os) => gs(ss, {
      size: Cs,
      width: Cs,
      height: Cs,
      sideOrientation: os,
      updatable: ks
    }, ts));
    var ys = ts(44707),
      Ws = ts(44692),
      is = ts(38902),
      rs = ts(38922),
      Zs = ts(38998),
      Qs = ts(42041),
      Is = ts(42058),
      Ys = ts(42048);
    class ds {
      constructor(ss, Cs) {
        this.scale = Cs, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new ys.b("previewNametag", this.canvas, ss, !1, Ts.e.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const ts = new Hs.StandardMaterial("previewNametag", ss);
        ts.diffuseTexture = this.texture, ts.useAlphaFromDiffuseTexture = !0, ts.emissiveColor = fs.Color3.White(), ts.disableLighting = !0, this.plane = gs("previewNametag", {
          size: 1
        }, ss), this.plane.material = ts, this.plane.billboardMode = Ws.b.BILLBOARDMODE_ALL, this.plane.renderingGroupId = Ys.b, this.plane.TT = !1, this.plane.wG(!1)
      }
      set(ss) {
        var Cs;
        if (ss !== this.shown) {
          if (this.shown = ss, null === (Cs = this.stopRedrawing) || void 0 === Cs || Cs.call(this), this.stopRedrawing = null, null === ss || void 0 === ss || !ss.name) return this.heightPx = 0, void this.plane.wG(!1);
          Zs.k.untilLoadedFor(ss.name).then((() => {
            this.shown === ss && (this.draw(ss), this.stopRedrawing = (0, Zs.g)((() => {
              this.draw(ss)
            })))
          }))
        }
      }
      update(ss, Cs) {
        if (0 === this.heightPx) return;
        const ts = -this.scale,
          ks = Is.c + Cs,
          os = ks * this.scale + ts,
          Es = ss.position,
          Ps = Math.hypot(Es.x, Es.y - os, Es.z) / this.scale,
          Os = 2 * Ps * Math.tan(ss.fov / 2) * ss.zH().getAspectRatio(ss),
          zs = Math.min((0, Is.f)(Ps), .9 * Os / (Qs.c.TEXT_PLANE_RATIO * this.widthPx)),
          hs = zs * Qs.c.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, ts + (ks + .5 * hs - .05) * this.scale, 0);
        const ps = zs * Qs.c.TEXT_PLANE_RATIO * this.scale;
        this.plane.jx.set(ps * this.widthPx, ps * this.heightPx, 1)
      }
      draw(ss) {
        const Cs = (0, is.d)(this.canvas),
          ts = (0, rs.b)({
            name: ss.name,
            ranks: ss.ranks,
            colour: ss.nameColour,
            mesh: !0
          }, Cs, Zs.v);
        if (null === ts) return this.heightPx = 0, void this.plane.wG(!1);
        this.texture.scaleTo(Math.ceil(2 * ts.width), Math.ceil(2 * ts.height)), Cs.scale(2, 2), ts.draw(Cs), this.texture.update(), this.widthPx = ts.width, this.heightPx = ts.height, this.plane.wG(!0)
      }
    }
    var es = ts(110),
      Ns = ts(42341);
    const ms = Is.c - .05;
    class sC {
      constructor(ss, Cs, ts) {
        this.camera = ss, this.scale = Cs, this.pitch = ts, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(ss, Cs) {
        this.worn.set(ss, Cs), this.raise()
      }
      setFits(ss) {
        this.fits = ss, this.raise()
      }
      orbit(ss) {
        this.raiseTo(0), ss(), this.raise()
      }
      raise() {
        let ss = 0;
        for (const [ts, ks] of this.worn) {
          var Cs;
          ss = Math.max(ss, null !== (Cs = (0, es.b)(Ns.c[ts], ks)) && void 0 !== Cs ? Cs : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, ss / 64 + .1 - ms) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(ss) {
        const {
          fov: Cs
        } = this.camera, ts = this.pitch, ks = ss => Math.cos(ts) + Math.sin(ts) * Math.tan(ts - Math.PI / 2 + ss), os = (ss - this.applied) / (ks(Cs / 2) - ks(-Cs / 2));
        this.camera.radius += os, this.camera.target.y -= os * ks(-Cs / 2), this.applied = ss
      }
    }
    var CC = ts(40237),
      tC = (ts(44649), ts(44041), ts(44658), ts(36605)),
      kC = ts(38885),
      oC = ts(44719);
    let EC, PC, OC, zC, hC, pC, xC, DC, qC, fC, HC, TC, MC;
    const wC = 8.33,
      XC = document.createElement("canvas");
    async function AC() {
      await new Promise((ss => {
        setTimeout((() => {
          ss()
        }), 100)
      }))
    }
    XC.classList.add("CharCustomisationPreviewCanvas");
    const SC = {};

    function uC(ss, Cs) {
      if (!zC) return;
      const Ps = (0, os.e)();
      if (Ps.HZ(!1), ks.b.Player.meshApi.updatePlayerCosmetic(Ps.RY, xC, ss, Cs, !0), TC.wear(ss, Cs), "cape" === ss)
        if (Cs === Es.e) hC.wG(!1);
        else {
          hC.wG(!0);
          hC.material.diffuseTexture = new Ts.e(ts(41995)(`./cape_${Cs}.png`), hC.JY(), {
            invertY: !1,
            samplingMode: Ts.e.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === ss ? SC.pet = fC.setPet(Cs) : "aura" === ss ? SC.aura = fC.setAura(Cs) : SC[ss] = qC.update(ss, Cs)
    }

    function nC(ss, Cs) {
      const [ts, ks] = (0, kC.g)(ss, Cs, window.devicePixelRatio);
      EC.setSize(Math.max(ts, Math.floor(ss)), Math.max(ks, Math.floor(Cs)))
    }
    let vC = 0;
    class lC {
      constructor(ss, Cs) {
        var ts;
        this.framing = Cs, this.ready = MC, this.dev = {
          canvas: () => XC,
          captureFrame: ss => (0, oC.e)((() => this.closed ? null : XC), (ss => {
            const Cs = OC.onAfterRenderObservable.addOnce(ss);
            return () => {
              OC.onAfterRenderObservable.remove(Cs)
            }
          }), ss),
          isolateHead(ss) {
            const Cs = pC.getNodeNames(xC);
            for (let ts = 0; ts < Cs.length; ts++) "HeadMesh" !== Cs[ts] && "__root__" !== Cs[ts] && "TorsoNode" !== Cs[ts] && pC.setNodeEnabled(xC, ts, !1);
            if (ss) {
              const ss = pC.getNamedNode(xC, "HeadMesh");
              pC.setNodeDisableColorWrite(xC, ss, !0, (ss => {
                const Cs = new Hs.StandardMaterial(`${ss.name}_depthOnly`, ss.JY());
                return Cs.disableColorWrite = !0, Cs
              }))
            }
            pC.setPosition(xC, 0, -12, 0), HC.set(null), uC("pet", "pet_none"), uC("aura", "aura_none")
          },
          fitOutfit: ss => {
            TC.setFits(ss && "player" === this.framing)
          },
          isolatePet() {
            const ss = pC.getNodeNames(xC).length;
            for (let Cs = 0; Cs < ss; Cs++) pC.setNodeEnabled(xC, Cs, !1);
            hC.wG(!1), uC("aura", "aura_none"), HC.set(null), fC.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (ts = HC) || void 0 === ts || ts.set(null);
        const ks = ss.getBoundingClientRect();
        nC(ks.width, ks.height), vC++, EC.stopRenderLoop(), EC.runRenderLoop((() => {
          var ss, Cs, ts, ks;
          null === (ss = DC) || void 0 === ss || ss.render(EC.getDeltaTime());
          const os = performance.now() / 1e3;
          null === (Cs = qC) || void 0 === Cs || Cs.writePoses(os), null === (ts = fC) || void 0 === ts || ts.writePose(os), null === (ks = HC) || void 0 === ks || ks.update(PC, TC.rise), OC.render()
        }))
      }
      isReady() {
        return !!zC
      }
      setCosmetic(ss, Cs) {
        uC(ss, Cs)
      }
      setNametag(ss) {
        var Cs;
        null === (Cs = HC) || void 0 === Cs || Cs.set(ss)
      }
      playEmote(ss) {
        if (!DC) return;
        if (!ss) return void DC.stopAnimation(zs.c.Emote);
        const Cs = (0, Ps.h)((0, Os.j)(ss).animation);
        DC.startAnimation(Cs, zs.c.Emote, 0, Os.d)
      }
      async untilDrawn(ss) {
        if (await AC(), "cape" === ss && hC) {
          const ss = hC.material,
            Cs = null === ss || void 0 === ss ? void 0 : ss.diffuseTexture;
          Cs && !Cs.isReady() && (await new Promise((ss => {
            Cs.onLoadObservable.addOnce((() => {
              ss()
            }))
          })), await AC())
        }
        SC[ss] && (await SC[ss], await AC()), await OC.whenReadyAsync(), await new Promise((ss => {
          OC.onAfterRenderObservable.addOnce((() => {
            ss()
          }))
        }))
      }
      setOrbit(ss) {
        VC(ss)
      }
      resetCamera() {
        PC.inertialAlphaOffset = 0, PC.inertialBetaOffset = 0, PC.inertialRadiusOffset = 0, TC.setFits("player" === this.framing), VC(tC.b[this.framing])
      }
      resize(ss, Cs) {
        nC(ss, Cs)
      }
      close() {
        var ss;
        this.closed || (this.closed = !0, vC--, 0 === vC && (EC.stopRenderLoop(), null === (ss = HC) || void 0 === ss || ss.set(null)))
      }
    }

    function VC(ss) {
      let {
        yaw: Cs,
        pitch: ts,
        radius: ks,
        target: os
      } = ss;
      TC.orbit((() => {
        PC.alpha = Cs, PC.beta = ts, ks && (PC.radius = ks), os && PC.target.set(os[0], os[1], os[2])
      }))
    }

    function GC(ss, Cs) {
      return ss.appendChild(XC), EC || function() {
        EC = new hs.d(XC, !0, {
          preserveDrawingBuffer: !0
        });
        const ss = (0, os.e)();
        EC.hOs = ss.CD.engine.hOs, OC = new ps.e(EC), OC.clearColor = new fs.d(0, 0, 0, 0), OC.ambientColor = new fs.Color3(1, 1, 1), PC = new xs.c("aM", 0, 0, 1, Ds.pH.Zero(), OC), PC.attachControl(XC, !0), PC.panningSensibility = 0, TC = new sC(PC, wC, tC.b.player.pitch), MC = (0, ks.n)("Player", OC, !0).then((Cs => {
          zC = Cs.meshApi, hC = Cs.capeMesh, pC = ss.CD.oN, xC = (0, ks.g)("Player", wC, !0, !0), pC.setPosition(xC, 0, -wC, 0);
          const ts = pC.getNamedNode(xC, "BodyMesh");
          pC.attachTransformNode(hC, xC, ts), pC.set(xC, "aOpacity", 1), pC.h_(xC, "aOpacity", 1), qC = new ws.e(OC, pC, xC), fC = new bs(OC, wC), HC = new ds(OC, wC), DC = new Ms.AnimatorState, DC.mD = ss, DC.thinInstMgr = pC, DC.zN = xC, DC.XPs = pC.RPs(xC, 0), DC.modelLifeformType = "Player", DC.nodeNameAliases = (0, CC.b)("Player").nodeNameAliases;
          const os = hC.P_().boundingBox;
          hC.position.y = ((24 - os.maximum.y + os.minimum.y) / 2 - 1 / 32) / wC, hC.position.z = -1 / wC, hC.rotationQuaternion = null;
          const Es = Math.PI / 18,
            Ps = os.maximum.y / wC;
          hC.rotation.x = Es;
          const Os = Math.cos(Es),
            zs = Math.sin(Es);
          hC.position.y += Ps * (1 - Os) + 0 * zs, hC.position.z -= Ps * zs + 0 * (1 - Os);
          const hs = new Hs.StandardMaterial("capeMaterial", hC.JY());
          hC.material = hs;
          const ps = new fs.Color3(1, 1, 1);
          hs.diffuseColor = new fs.Color3, hs.specularColor = new fs.Color3, hs.emissiveColor = new fs.Color3, hs.ambientColor = new fs.Color3, ps.scaleToRef(.43, hs.diffuseColor), ps.scaleToRef(1.75, hs.ambientColor), hs.freeze();
          const xs = new qs.d("light", new Ds.pH(-.1, 1, -.3), OC);
          xs.diffuse = new fs.Color3(1, 1, 1), xs.specular = new fs.Color3(1, 1, 1), xs.groundColor = new fs.Color3(.5, .5, .5)
        }))
      }(), new lC(ss, Cs)
    }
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
  36431: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(1544);

    function os() {
      var ss, Cs;
      return null !== (ss = null === (Cs = screen.orientation) || void 0 === Cs ? void 0 : Cs.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Es = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && os() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = os(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, ks.mH)(new Error("Game view size held for 60 s"))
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
        let Cs = !1;
        return () => {
          if (Cs && this.isHeld()) return null;
          const ts = ss();
          return Cs ||= null !== ts, ts
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  38902: (ss, Cs, ts) => {
    function ks(ss, Cs, ts) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ss, Cs).getContext("2d", ts);
      const ks = document.createElement("canvas");
      return ks.width = ss, ks.height = Cs, ks.getContext("2d", ts)
    }

    function os(ss, Cs) {
      return ss.getContext("2d", Cs)
    }
    ts.d(Cs, {
      d: () => os,
      g: () => ks
    })
  },
  44719: (ss, Cs, ts) => {
    function ks(ss, Cs, ts) {
      return new Promise((ks => {
        const os = setTimeout((() => {
            Es(), ks(null)
          }), ts),
          Es = Cs((() => {
            clearTimeout(os);
            const Cs = ss();
            ks(null === Cs ? null : function(ss) {
              if (0 === ss.width || 0 === ss.height) return null;
              const Cs = document.createElement("canvas");
              Cs.width = ss.width, Cs.height = ss.height;
              const ts = Cs.getContext("2d");
              return ts ? (ts.drawImage(ss, 0, 0), Cs) : null
            }(Cs))
          }))
      }))
    }
    ts.d(Cs, {
      e: () => ks
    })
  },
  38885: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      g: () => Es
    });
    const ks = 4e5,
      os = 2;

    function Es(ss, Cs, ts) {
      let [Es, Ps] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, Cs], Os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ks, zs = Math.min(Number.isFinite(ts) && ts > 0 ? ts : 1, os);
      const hs = Math.max(0, Es, ss) * Math.max(0, Ps, Cs) * zs * zs;
      return hs > Os && (zs *= Math.sqrt(Os / hs)), [Math.max(1, Math.floor(Math.max(0, ss) * zs)), Math.max(1, Math.floor(Math.max(0, Cs) * zs))]
    }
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
  39015: (ss, Cs, ts) => {
    function ks() {
      return ts(39020)
    }

    function os() {
      return ts(39022)
    }

    function Es(ss) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ss)
    }
    ts.d(Cs, {
      e: () => Es,
      i: () => ks,
      k: () => os
    })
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
  },
  39020: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39022: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);