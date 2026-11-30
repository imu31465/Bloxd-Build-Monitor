export const id = 180;
export const ids = [180];
export const modules = {
  10207: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      g: () => vs,
      k: () => Hs,
      n: () => Us,
      q: () => Fs,
      s: () => Bs
    });
    var Ts = fs(28),
      ws = fs(2235),
      Ds = fs(1559),
      Ks = fs(1544);
    const ls = ss => {
        var Qs, fs;
        return (0, Ks.i)() && null !== (Qs = null === (fs = (0, Ds.f)()) || void 0 === fs ? void 0 : fs.getGlyphForNoaAction(ss)) && void 0 !== Qs ? Qs : null
      },
      Fs = "controllerGlyph:",
      vs = ss => {
        var Qs, fs;
        return null !== (Qs = null === (fs = (0, Ds.f)()) || void 0 === fs ? void 0 : fs.getPadGlyphIconName(ss)) && void 0 !== Qs ? Qs : `${Fs}xbox/${ss}`
      },
      Us = ss => ss.startsWith(Fs),
      Hs = ss => {
        var Qs, fs;
        return Us(ss) && null !== (Qs = null === (fs = (0, Ds.f)()) || void 0 === fs ? void 0 : fs.getPadGlyphIconUrl(ss)) && void 0 !== Qs ? Qs : null
      },
      as = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Ks.b, ws.e, ws.d],
      Bs = ss => {
        const Qs = as.map((Qs => Ts.k.subscribe(Qs, ss)));
        return () => {
          for (const ss of Qs) Ts.k.unsubscribe(ss)
        }
      }
  },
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
  43391: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      openCharacterPreview: () => ZQ
    });
    var Ts = fs(40118),
      ws = fs(2438),
      Ds = fs(629),
      Ks = fs(39115),
      ls = fs(3178),
      Fs = fs(39106),
      vs = fs(42227),
      Us = fs(42484),
      Hs = fs(43311),
      as = fs(39044),
      Bs = fs(42632),
      Os = fs(39164),
      As = fs(42650),
      Ms = fs(43352),
      ys = fs(39038),
      es = fs(43333),
      ns = fs(43327),
      Ns = fs(39230),
      cs = fs(40810),
      Gs = fs(41205),
      Cs = fs(41231),
      ks = fs(41227),
      hs = fs(41207),
      Zs = fs(4600),
      Ls = fs(39539);
    const ds = [0, 1, 0];
    class ts {
      constructor(ss) {
        this.node = ss, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const Qs of ss.getChildTransformNodes()) this.nodesByName.set(Qs.name, Qs), this.rests.set(Qs.name, (0, Ls.j)(Qs))
      }
      play(ss, Qs) {
        const fs = this.clip(ss);
        fs && (fs.pose.pose(Qs), (0, Ls.t)(fs.pose, fs.nodes))
      }
      clip(ss) {
        let Qs = this.clips.get(ss);
        if (void 0 === Qs) {
          const fs = (0, Ls.n)(ss, (ss => {
            var Qs;
            return null !== (Qs = this.rests.get(ss)) && void 0 !== Qs ? Qs : null
          }));
          Qs = fs && {
            pose: fs,
            nodes: fs.boneNames.map((ss => this.nodesByName.get(ss)))
          }, this.clips.set(ss, Qs)
        }
        return Qs
      }
    }

    function rs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new as.rO(ss[0] * Qs, ss[1] * Qs, ss[2] * Qs)
    }
    class us {
      constructor(ss, Qs) {
        this.qA = ss, this.scale = Qs, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(ss) {
        var Qs;
        this.petName = ss, null === (Qs = this.shownPet) || void 0 === Qs || Qs.node.JG(!1), this.shownPet = null;
        const fs = (0, Gs.k)(ss);
        if (!fs) return;
        let Ts;
        try {
          Ts = await this.petNode(fs.model)
        } catch {
          return
        }
        this.petName === ss && (Ts.node.JG(!0), this.shownPet = Ts)
      }
      setAura(ss) {
        const Qs = (0, Gs.i)(ss);
        return ss === this.auraName && Qs === this.auraTuning || (this.auraName = ss, this.auraTuning = Qs, this.auraDrawn = this.showAura(ss, Qs)), this.auraDrawn
      }
      async showAura(ss, Qs) {
        var fs, Ts, ws;
        const Ds = ++this.auraSeq;
        if (null === (fs = this.aura) || void 0 === fs || fs.dispose(!1), this.aura = null, !Qs) return;
        const Ks = await (0, cs.j)().catch((Qs => (console.error(`Couldn't load the preview's particles for ${ss}:`, Qs), null)));
        if (!Ks || Ds !== this.auraSeq) return;
        const {
          scale: ls
        } = this, {
          opts: Fs,
          half: vs
        } = (0, ks.c)(Qs), Us = Ks(this.qA, `aura|${ss}`, Fs.gH), Hs = this.particleTexture(Qs.particles.texture);
        Us.texture = Hs, (0, hs.c)(Us, {
          ...Fs,
          minSize: Fs.minSize * ls,
          maxSize: Fs.maxSize * ls,
          minEmitPower: Fs.minEmitPower * ls,
          maxEmitPower: Fs.maxEmitPower * ls,
          gravity: Fs.gravity && [Fs.gravity[0] * ls, Fs.gravity[1] * ls, Fs.gravity[2] * ls]
        }), Us.emitRate = Fs.emitRate, Us.createBoxEmitter(rs(null !== (Ts = Fs.dir1) && void 0 !== Ts ? Ts : ds), rs(null !== (ws = Fs.dir2) && void 0 !== ws ? ws : ds), rs(vs, -ls), rs(vs, ls));
        const [Bs, Os, As] = Qs.offset;
        Us.emitter = new as.rO(Bs * ls, (Os - 1) * ls, As * ls), Us.start(), this.aura = Us;
        const Ms = Hs.mirror;
        Ms.isReady() || Ms.loadingError || await new Promise((Qs => {
          Ms.onLoadObservable.addOnce((() => {
            Qs()
          })), Ms.getInternalTexture().onErrorObservable.addOnce((fs => {
            let {
              message: Ts
            } = fs;
            console.error(`Preview aura ${ss}'s texture failed to load: ${Ts}`), Qs()
          }))
        }))
      }
      writePose(ss) {
        var Qs;
        if (!this.shownPet) return;
        const fs = (0, Gs.k)(this.petName),
          {
            scale: Ts
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, fs);
        const [ws, Ds, Ks] = fs.followOffset, {
          node: ls
        } = this.shownPet;
        ls.position.set(ws * Ts, (Ds + (0, Cs.f)(fs, ss) - 1) * Ts, Ks * Ts), ls.rotation.y = fs.yawOffset, ls.cH.yQs(fs.scale * Ts), null !== (Qs = fs.clips) && void 0 !== Qs && Qs.fly && this.shownPet.play(fs.clips.fly, ss)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(ss, Qs) {
        var fs, Ts, ws;
        const {
          node: Ds
        } = ss;
        Ds.position.yQs(0), Ds.rotation.y = Qs.yawOffset, Ds.cH.yQs(1);
        const Ks = null !== (fs = null === (Ts = Qs.clips) || void 0 === Ts ? void 0 : Ts.perch) && void 0 !== fs ? fs : null === (ws = Qs.clips) || void 0 === ws ? void 0 : ws.fly;
        Ks && ss.play(Ks, 0);
        const {
          min: ls,
          max: Fs
        } = Ds.getHierarchyBoundingVectors(!0), vs = 2 * this.scale / (Fs.y - ls.y);
        Ds.cH.yQs(vs), Ds.position.set(-(ls.x + Fs.x) / 2 * vs, -(ls.y + Fs.y) / 2 * vs, -(ls.z + Fs.z) / 2 * vs)
      }
      petNode(ss) {
        let Qs = this.petNodes.get(ss);
        return Qs || (Qs = (0, es.e)(this.qA, ss, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((Qs => {
          const fs = new ns.e(`pet|${ss}`, this.qA);
          fs.JG(!1);
          for (const ss of Qs.rootNodes) ss.parent = fs, (0, es.g)(ss, !0);
          return new ts(fs)
        }), (Qs => {
          throw this.petNodes.delete(ss), console.error(`Failed to load preview pet ${ss}:`, Qs), Qs
        })), this.petNodes.set(ss, Qs)), Qs
      }
      particleTexture(ss) {
        let Qs = this.particleTextures.get(ss);
        return Qs || (Qs = (0, Ns.v)(this.qA, (0, Zs.h)(ss)), this.particleTextures.set(ss, Qs)), Qs
      }
    }
    var Is = fs(42789),
      ps = fs(42802),
      xs = fs(42819);

    function qs(ss) {
      const Qs = [],
        fs = [],
        Ts = [],
        ws = [],
        Ds = void 0 !== ss.width ? ss.width : void 0 !== ss.size ? ss.size : 1,
        Ks = void 0 !== ss.height ? ss.height : void 0 !== ss.size ? ss.size : 1,
        ls = 0 === ss.sideOrientation ? 0 : ss.sideOrientation || ps.d.DEFAULTSIDE,
        Fs = Ds / 2,
        vs = Ks / 2;
      fs.push(-Fs, -vs, 0), Ts.push(0, 0, -1), ws.push(0, xs.b ? 1 : 0), fs.push(Fs, -vs, 0), Ts.push(0, 0, -1), ws.push(1, xs.b ? 1 : 0), fs.push(Fs, vs, 0), Ts.push(0, 0, -1), ws.push(1, xs.b ? 0 : 1), fs.push(-Fs, vs, 0), Ts.push(0, 0, -1), ws.push(0, xs.b ? 0 : 1), Qs.push(0), Qs.push(1), Qs.push(2), Qs.push(0), Qs.push(2), Qs.push(3), ps.d._ComputeSides(ls, fs, Qs, Ts, ws, ss.frontUVs, ss.backUVs);
      const Us = new ps.d;
      return Us.indices = Qs, Us.positions = fs, Us.normals = Ts, Us.uvs = ws, Us
    }

    function ms(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Ts = new Is.d(ss, fs);
      Qs.sideOrientation = Is.d._GetDefaultSideOrientation(Qs.sideOrientation), Ts._originalBuilderSideOrientation = Qs.sideOrientation;
      return qs(Qs).applyToMesh(Ts, Qs.updatable), Qs.sourcePlane && (Ts.translate(Qs.sourcePlane.normal, -Qs.sourcePlane.d), Ts.setDirection(Qs.sourcePlane.normal.scale(-1))), Ts
    }
    let is = !1;
    is || (is = !0, ps.d.CreatePlane = qs, Is.d.CreatePlane = (ss, Qs, fs, Ts, ws) => ms(ss, {
      size: Qs,
      width: Qs,
      height: Qs,
      sideOrientation: ws,
      updatable: Ts
    }, fs));
    var Vs = fs(43387),
      Es = fs(43375),
      zs = fs(37989),
      Ys = fs(38005),
      gs = fs(38085),
      bs = fs(40929),
      Ws = fs(40947),
      Xs = fs(40932);
    class Rs {
      constructor(ss, Qs) {
        this.scale = Qs, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new Vs.d("previewNametag", this.canvas, ss, !1, Ms.b.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const fs = new As.StandardMaterial("previewNametag", ss);
        fs.diffuseTexture = this.texture, fs.useAlphaFromDiffuseTexture = !0, fs.emissiveColor = Os.Color3.White(), fs.disableLighting = !0, this.plane = ms("previewNametag", {
          size: 1
        }, ss), this.plane.material = fs, this.plane.billboardMode = Es.d.BILLBOARDMODE_ALL, this.plane.renderingGroupId = Xs.e, this.plane.iA = !1, this.plane.JG(!1)
      }
      set(ss) {
        var Qs;
        if (ss !== this.shown) {
          if (this.shown = ss, null === (Qs = this.stopRedrawing) || void 0 === Qs || Qs.call(this), this.stopRedrawing = null, null === ss || void 0 === ss || !ss.name) return this.heightPx = 0, void this.plane.JG(!1);
          gs.h.untilLoadedFor(ss.name).then((() => {
            this.shown === ss && (this.draw(ss), this.stopRedrawing = (0, gs.g)((() => {
              this.draw(ss)
            })))
          }))
        }
      }
      update(ss, Qs) {
        if (0 === this.heightPx) return;
        const fs = -this.scale,
          Ts = Ws.b + Qs,
          ws = Ts * this.scale + fs,
          Ds = ss.position,
          Ks = Math.hypot(Ds.x, Ds.y - ws, Ds.z) / this.scale,
          ls = 2 * Ks * Math.tan(ss.fov / 2) * ss.tO().getAspectRatio(ss),
          Fs = Math.min((0, Ws.c)(Ks), .9 * ls / (bs.f.TEXT_PLANE_RATIO * this.widthPx)),
          vs = Fs * bs.f.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, fs + (Ts + .5 * vs - .05) * this.scale, 0);
        const Us = Fs * bs.f.TEXT_PLANE_RATIO * this.scale;
        this.plane.cH.set(Us * this.widthPx, Us * this.heightPx, 1)
      }
      draw(ss) {
        const Qs = (0, zs.b)(this.canvas),
          fs = (0, Ys.b)({
            name: ss.name,
            ranks: ss.ranks,
            colour: ss.nameColour,
            mesh: !0
          }, Qs, gs.m);
        if (null === fs) return this.heightPx = 0, void this.plane.JG(!1);
        this.texture.scaleTo(Math.ceil(2 * fs.width), Math.ceil(2 * fs.height)), Qs.scale(2, 2), fs.draw(Qs), this.texture.update(), this.widthPx = fs.width, this.heightPx = fs.height, this.plane.JG(!0)
      }
    }
    var Ps = fs(202);
    const os = {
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
      Ss = Ws.b - .05;
    class sQ {
      constructor(ss, Qs, fs) {
        this.camera = ss, this.scale = Qs, this.pitch = fs, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(ss, Qs) {
        this.worn.set(ss, Qs), this.raise()
      }
      setFits(ss) {
        this.fits = ss, this.raise()
      }
      orbit(ss) {
        this.raiseTo(0), ss(), this.raise()
      }
      raise() {
        let ss = 0;
        for (const [fs, Ts] of this.worn) {
          var Qs;
          ss = Math.max(ss, null !== (Qs = (0, Ps.b)(os[fs], Ts)) && void 0 !== Qs ? Qs : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, ss / 64 + .1 - Ss) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(ss) {
        const {
          fov: Qs
        } = this.camera, fs = this.pitch, Ts = ss => Math.cos(fs) + Math.sin(fs) * Math.tan(fs - Math.PI / 2 + ss), ws = (ss - this.applied) / (Ts(Qs / 2) - Ts(-Qs / 2));
        this.camera.radius += ws, this.camera.target.y -= ws * Ts(-Qs / 2), this.applied = ss
      }
    }
    var QQ = fs(39125),
      fQ = (fs(43335), fs(42871), fs(43341), fs(35797)),
      TQ = fs(37980),
      wQ = fs(43398);
    let DQ, KQ, lQ, FQ, vQ, UQ, HQ, aQ, BQ, OQ, AQ, MQ, yQ;
    const eQ = 8.33,
      nQ = document.createElement("canvas");
    async function NQ() {
      await new Promise((ss => {
        setTimeout((() => {
          ss()
        }), 100)
      }))
    }
    nQ.classList.add("CharCustomisationPreviewCanvas");
    const cQ = {};

    function GQ(ss, Qs) {
      if (!FQ) return;
      const Ks = (0, ws.h)();
      if (Ks.xI(!1), Ts.d.Player.meshApi.updatePlayerCosmetic(Ks.qm, HQ, ss, Qs, !0), MQ.wear(ss, Qs), "cape" === ss)
        if (Qs === Ds.c) vQ.JG(!1);
        else {
          vQ.JG(!0);
          vQ.material.diffuseTexture = new Ms.b(fs(40880)(`./cape_${Qs}.png`), vQ.Rm(), {
            invertY: !1,
            samplingMode: Ms.b.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === ss ? cQ.pet = OQ.setPet(Qs) : "aura" === ss ? cQ.aura = OQ.setAura(Qs) : cQ[ss] = BQ.update(ss, Qs)
    }

    function jQ(ss, Qs) {
      const [fs, Ts] = (0, TQ.f)(ss, Qs, window.devicePixelRatio);
      DQ.setSize(Math.max(fs, Math.floor(ss)), Math.max(Ts, Math.floor(Qs)))
    }
    let CQ = 0;
    class kQ {
      constructor(ss, Qs) {
        var fs;
        this.framing = Qs, this.ready = yQ, this.dev = {
          canvas: () => nQ,
          captureFrame: ss => (0, wQ.e)((() => this.closed ? null : nQ), (ss => {
            const Qs = lQ.onAfterRenderObservable.addOnce(ss);
            return () => {
              lQ.onAfterRenderObservable.remove(Qs)
            }
          }), ss),
          isolateHead(ss) {
            const Qs = UQ.getNodeNames(HQ);
            for (let fs = 0; fs < Qs.length; fs++) "HeadMesh" !== Qs[fs] && "__root__" !== Qs[fs] && "TorsoNode" !== Qs[fs] && UQ.setNodeEnabled(HQ, fs, !1);
            if (ss) {
              const ss = UQ.getNamedNode(HQ, "HeadMesh");
              UQ.setNodeDisableColorWrite(HQ, ss, !0, (ss => {
                const Qs = new As.StandardMaterial(`${ss.name}_depthOnly`, ss.Rm());
                return Qs.disableColorWrite = !0, Qs
              }))
            }
            UQ.setPosition(HQ, 0, -12, 0), AQ.set(null), GQ("pet", "pet_none"), GQ("aura", "aura_none")
          },
          fitOutfit: ss => {
            MQ.setFits(ss && "player" === this.framing)
          },
          isolatePet() {
            const ss = UQ.getNodeNames(HQ).length;
            for (let Qs = 0; Qs < ss; Qs++) UQ.setNodeEnabled(HQ, Qs, !1);
            vQ.JG(!1), GQ("aura", "aura_none"), AQ.set(null), OQ.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (fs = AQ) || void 0 === fs || fs.set(null);
        const Ts = ss.getBoundingClientRect();
        jQ(Ts.width, Ts.height), CQ++, DQ.stopRenderLoop(), DQ.runRenderLoop((() => {
          var ss, Qs, fs, Ts;
          null === (ss = aQ) || void 0 === ss || ss.render(DQ.getDeltaTime());
          const ws = performance.now() / 1e3;
          null === (Qs = BQ) || void 0 === Qs || Qs.writePoses(ws), null === (fs = OQ) || void 0 === fs || fs.writePose(ws), null === (Ts = AQ) || void 0 === Ts || Ts.update(KQ, MQ.rise), lQ.render()
        }))
      }
      isReady() {
        return !!FQ
      }
      setCosmetic(ss, Qs) {
        GQ(ss, Qs)
      }
      setNametag(ss) {
        var Qs;
        null === (Qs = AQ) || void 0 === Qs || Qs.set(ss)
      }
      playEmote(ss) {
        if (!aQ) return;
        if (!ss) return void aQ.stopAnimation(Fs.d.Emote);
        const Qs = (0, Ks.f)((0, ls.g)(ss).animation);
        aQ.startAnimation(Qs, Fs.d.Emote, 0, ls.d)
      }
      async untilDrawn(ss) {
        if (await NQ(), "cape" === ss && vQ) {
          const ss = vQ.material,
            Qs = null === ss || void 0 === ss ? void 0 : ss.diffuseTexture;
          Qs && !Qs.isReady() && (await new Promise((ss => {
            Qs.onLoadObservable.addOnce((() => {
              ss()
            }))
          })), await NQ())
        }
        cQ[ss] && (await cQ[ss], await NQ()), await lQ.whenReadyAsync(), await new Promise((ss => {
          lQ.onAfterRenderObservable.addOnce((() => {
            ss()
          }))
        }))
      }
      setOrbit(ss) {
        hQ(ss)
      }
      resetCamera() {
        KQ.inertialAlphaOffset = 0, KQ.inertialBetaOffset = 0, KQ.inertialRadiusOffset = 0, MQ.setFits("player" === this.framing), hQ(fQ.e[this.framing])
      }
      resize(ss, Qs) {
        jQ(ss, Qs)
      }
      close() {
        var ss;
        this.closed || (this.closed = !0, CQ--, 0 === CQ && (DQ.stopRenderLoop(), null === (ss = AQ) || void 0 === ss || ss.set(null)))
      }
    }

    function hQ(ss) {
      let {
        yaw: Qs,
        pitch: fs,
        radius: Ts,
        target: ws
      } = ss;
      MQ.orbit((() => {
        KQ.alpha = Qs, KQ.beta = fs, Ts && (KQ.radius = Ts), ws && KQ.target.set(ws[0], ws[1], ws[2])
      }))
    }

    function ZQ(ss, Qs) {
      return ss.appendChild(nQ), DQ || function() {
        DQ = new vs.e(nQ, !0, {
          preserveDrawingBuffer: !0
        });
        const ss = (0, ws.h)();
        DQ.UDs = ss.jH.engine.UDs, lQ = new Us.d(DQ), lQ.clearColor = new Os.e(0, 0, 0, 0), lQ.ambientColor = new Os.Color3(1, 1, 1), KQ = new Hs.c("oM", 0, 0, 1, as.rO.Zero(), lQ), KQ.attachControl(nQ, !0), KQ.panningSensibility = 0, MQ = new sQ(KQ, eQ, fQ.e.player.pitch), yQ = (0, Ts.v)("Player", lQ, !0).then((Qs => {
          FQ = Qs.meshApi, vQ = Qs.capeMesh, UQ = ss.jH.KV, HQ = (0, Ts.l)("Player", eQ, !0, !0), UQ.setPosition(HQ, 0, -eQ, 0);
          const fs = UQ.getNamedNode(HQ, "BodyMesh");
          UQ.attachTransformNode(vQ, HQ, fs), UQ.set(HQ, "aOpacity", 1), UQ.RV(HQ, "aOpacity", 1), BQ = new es.b(lQ, UQ, HQ), OQ = new us(lQ, eQ), AQ = new Rs(lQ, eQ), aQ = new ys.AnimatorState, aQ.Ca = ss, aQ.thinInstMgr = UQ, aQ.lV = HQ, aQ.rws = UQ.Wws(HQ, 0), aQ.modelLifeformType = "Player", aQ.nodeNameAliases = (0, QQ.e)("Player").nodeNameAliases;
          const ws = vQ.XV().boundingBox;
          vQ.position.y = ((24 - ws.maximum.y + ws.minimum.y) / 2 - 1 / 32) / eQ, vQ.position.z = -1 / eQ, vQ.rotationQuaternion = null;
          const Ds = Math.PI / 18,
            Ks = ws.maximum.y / eQ;
          vQ.rotation.x = Ds;
          const ls = Math.cos(Ds),
            Fs = Math.sin(Ds);
          vQ.position.y += Ks * (1 - ls) + 0 * Fs, vQ.position.z -= Ks * Fs + 0 * (1 - ls);
          const vs = new As.StandardMaterial("capeMaterial", vQ.Rm());
          vQ.material = vs;
          const Us = new Os.Color3(1, 1, 1);
          vs.diffuseColor = new Os.Color3, vs.specularColor = new Os.Color3, vs.emissiveColor = new Os.Color3, vs.ambientColor = new Os.Color3, Us.scaleToRef(.43, vs.diffuseColor), Us.scaleToRef(1.75, vs.ambientColor), vs.freeze();
          const Hs = new Bs.b("light", new as.rO(-.1, 1, -.3), lQ);
          Hs.diffuse = new Os.Color3(1, 1, 1), Hs.specular = new Os.Color3(1, 1, 1), Hs.groundColor = new Os.Color3(.5, .5, .5)
        }))
      }(), new kQ(ss, Qs)
    }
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
  38108: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      g: () => Ks
    });
    var Ts = fs(4746);
    let ws = null,
      Ds = null;

    function Ks() {
      return Ds ??= fs.e(248).then((() => fs(37962))).then((ss => {
        let {
          ITEM_SPRITES: Qs,
          ITEM_SPRITES_WITHOUT_FILE: fs,
          ITEM_FILES_WITHOUT_SPRITE: Ds
        } = ss;
        ws = function(ss, Qs, fs) {
          const ws = new Set,
            Ds = (0, Ts.x)(Qs);
          let Ks = 0;
          for (const [Ts, ls] of ss.entries()) Ts === Ds[Ks] ? Ks++ : ws.add(ls);
          if ("" !== fs)
            for (const ls of fs.split(Ts.s)) ws.add(ls);
          return ws
        }(Qs.split(Ts.s), fs, Ds)
      }), (ss => {
        throw Ds = null, ss
      })), Ds
    }

    function ls(ss) {
      var Qs, fs;
      return null !== (Qs = null === (fs = ws) || void 0 === fs ? void 0 : fs.has(ss)) && void 0 !== Qs && Qs
    }
  },
  35648: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(1384);

    function ws() {
      var ss, Qs;
      return null !== (ss = null === (Qs = screen.orientation) || void 0 === Qs ? void 0 : Qs.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Ds = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && ws() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = ws(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Ts.NA)(new Error("Game view size held for 60 s"))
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
        let Qs = !1;
        return () => {
          if (Qs && this.isHeld()) return null;
          const fs = ss();
          return Qs ||= null !== fs, fs
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  37989: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ss, Qs).getContext("2d", fs);
      const Ts = document.createElement("canvas");
      return Ts.width = ss, Ts.height = Qs, Ts.getContext("2d", fs)
    }

    function ws(ss, Qs) {
      return ss.getContext("2d", Qs)
    }
    fs.d(Qs, {
      b: () => ws,
      d: () => Ts
    })
  },
  43398: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs) {
      return new Promise((Ts => {
        const ws = setTimeout((() => {
            Ds(), Ts(null)
          }), fs),
          Ds = Qs((() => {
            clearTimeout(ws);
            const Qs = ss();
            Ts(null === Qs ? null : function(ss) {
              if (0 === ss.width || 0 === ss.height) return null;
              const Qs = document.createElement("canvas");
              Qs.width = ss.width, Qs.height = ss.height;
              const fs = Qs.getContext("2d");
              return fs ? (fs.drawImage(ss, 0, 0), Qs) : null
            }(Qs))
          }))
      }))
    }
    fs.d(Qs, {
      e: () => Ts
    })
  },
  37980: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts,
      f: () => Ds
    });
    const Ts = 4e5,
      ws = 2;

    function Ds(ss, Qs, fs) {
      let [Ds, Ks] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, Qs], ls = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ts, Fs = Math.min(Number.isFinite(fs) && fs > 0 ? fs : 1, ws);
      const vs = Math.max(0, Ds, ss) * Math.max(0, Ks, Qs) * Fs * Fs;
      return vs > ls && (Fs *= Math.sqrt(ls / vs)), [Math.max(1, Math.floor(Math.max(0, ss) * Fs)), Math.max(1, Math.floor(Math.max(0, Qs) * Fs))]
    }
  },
  38009: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Gs,
      g: () => Ls,
      j: () => ds,
      m: () => ts
    });
    var Ts = fs(38017),
      ws = fs(8103),
      Ds = fs(8181),
      Ks = fs(38021),
      ls = fs(38025),
      Fs = fs(38030),
      vs = fs(8492),
      Us = fs(8610),
      Hs = fs(38034),
      as = fs(8804),
      Bs = fs(7941),
      Os = fs(9037),
      As = fs(38043),
      Ms = fs(38052),
      ys = fs(9068),
      es = fs(38057),
      ns = fs(38066),
      Ns = fs(351);
    const cs = {
        redTeam: Ds.d,
        blueTeam: Ms.h,
        greenTeam: ns.f,
        yellowTeam: ys.h,
        cyanTeam: Fs.g,
        whiteTeam: Bs.faPlus,
        pinkTeam: Us.f,
        grayTeam: Hs.h,
        blackTeam: As.d,
        orangeTeam: es.f,
        lilacTeam: Ks.h,
        purpleTeam: as.d,
        magentaTeam: ls.e,
        brownTeam: Ts.h,
        limeTeam: ws.faBolt,
        lightGrayTeam: vs.g,
        lightBlueTeam: Os.e
      },
      Gs = Object.fromEntries(Object.values(cs).map((ss => [Cs(ss), ss])));

    function Cs(ss) {
      return `team-${ss.iconName}`
    }
    const ks = new Map;
    for (const [rs, us] of Object.entries(cs)) {
      const ss = Cs(us),
        Qs = Ns.J[rs];
      Qs && ks.set(Qs.toLowerCase(), {
        icon: ss,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let hs = !1;
    const Zs = new Set;

    function Ls(ss) {
      if (ss !== hs) {
        hs = ss;
        for (const ss of Zs) ss()
      }
    }

    function ds(ss) {
      var Qs;
      return "string" === typeof ss && hs && null !== (Qs = ks.get(ss.toLowerCase())) && void 0 !== Qs ? Qs : null
    }

    function ts(ss) {
      return Zs.add(ss), () => {
        Zs.delete(ss)
      }
    }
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
  38090: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Us,
      g: () => Fs,
      h: () => ls,
      l: () => vs
    });
    var Ts = fs(2156);
    let ws = null,
      Ds = 0;
    const Ks = new Set;

    function ls() {
      return ws
    }

    function Fs() {
      return Ds
    }

    function vs(ss) {
      ws = ss, Ds++, (0, Ts.c)();
      for (const Qs of Ks) Qs()
    }

    function Us(ss) {
      Ks.add(ss)
    }
  },
  38099: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      e: () => ls
    });
    var Ts = fs(38108);
    let ws = null,
      Ds = null;

    function Ks() {
      return ws ??= fs.e(75).then((() => fs(43409))).catch((ss => {
        throw ws = null, ss
      })), ws
    }

    function ls() {
      return Ds ??= Promise.all([Ks(), (0, Ts.g)()]).then((ss => {
        let [Qs] = ss;
        return Qs
      }), (ss => {
        throw Ds = null, ss
      })), Ds
    }
  },
  38005: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Gs
    });
    var Ts = fs(5513),
      ws = fs(1338),
      Ds = fs(629),
      Ks = fs(2265),
      ls = fs(38009),
      Fs = fs(37996);
    const vs = 10,
      Us = 3,
      Hs = 3,
      as = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      Bs = 64,
      Os = 69,
      As = {
        icon: Ks.d,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function Ms(ss) {
      return "object" !== typeof ss || null === ss || Array.isArray(ss) ? void 0 : ss
    }
    const ys = new Set(Ts.e);

    function es(ss, Qs) {
      return "string" === typeof ss ? (0, Fs.u)(ss, Qs) : Qs
    }

    function ns(ss) {
      return es(ss.width, Us)
    }

    function Ns(ss, Qs) {
      var fs;
      const Ts = null !== (fs = ss.applyTo) && void 0 !== fs ? fs : "both";
      return "both" === Ts || Ts === Qs
    }

    function cs(ss) {
      const Qs = ns(ss);
      return "glow" === ss.style ? Qs * Hs : Math.ceil(Qs / 2) + 1
    }

    function Gs(ss, Qs, fs) {
      var Ts, Ks;
      const Us = null !== (Ts = Ms(ss.info)) && void 0 !== Ts ? Ts : {},
        Gs = "string" === typeof ss.name ? ss.name : "",
        Cs = Us.subtitle;
      if (Array.isArray(Us.content) && 0 === Us.content.length && !(Array.isArray(Cs) && Cs.length > 0)) return null;
      const ks = "number" === typeof ss.hideNameSeed ? ss.hideNameSeed : null,
        hs = "" === Gs || !0 === ss.mesh ? Gs : (0, ws.d)(Gs, !fs.canSeeRealPlayerNames, ks);
      if (!hs && !Us.content) return null;
      const Zs = "string" === typeof ss.colour ? ss.colour : "default",
        Ls = Object.hasOwn(Ds.q, Zs) ? Ds.q[Zs] : void 0,
        ds = Us.content ? (0, Fs.h)(Us.content, Fs.b.DEFAULT_FONT_SIZE, fs, Ls) : [{
          kind: "text",
          text: hs,
          size: Fs.b.DEFAULT_FONT_SIZE,
          colour: Ls
        }],
        ts = [],
        rs = "boolean" === typeof ss.player ? ss.player : Array.isArray(ss.ranks),
        us = rs ? (0, ls.j)(Us.backgroundColor) : null;
      us && ts.push({
        kind: "rank",
        rank: us
      });
      for (const ws of Array.isArray(ss.ranks) ? ss.ranks : []) {
        const ss = (0, Fs.w)(ws);
        null !== ss && void 0 !== ss && ss.nameTag && ss.visible && ts.push({
          kind: "rank",
          rank: ss
        })
      }
      ts.push(...ds), rs && "" !== Gs && fs.isFriend(Gs) && ts.push({
        kind: "rank",
        rank: As
      }), "number" === typeof ss.NF && ts.push({
        kind: "text",
        text: ` ${ss.NF}m`,
        size: Fs.b.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Is = Cs ? (0, Fs.h)(Cs, Fs.b.DEFAULT_SUBTITLE_FONT_SIZE, fs) : null,
        ps = "string" === typeof Us.backgroundColor ? Us.backgroundColor : "#22283b",
        xs = "string" === typeof Us.subtitleBackgroundColor ? Us.subtitleBackgroundColor : "#1a1e2d",
        qs = Ms(Us.healthbar),
        ms = Ms(Us.border),
        is = Array.isArray(ss.effects) ? ss.effects.filter((ss => "string" === typeof ss && ys.has(ss))) : [],
        Vs = "number" === typeof ss.health ? Math.max(0, Math.min(1, ss.health)) : null,
        Es = (0, Fs.d)(ts, Qs, fs),
        zs = (0, Fs.d)(null !== Is && void 0 !== Is ? Is : [], Qs, fs),
        Ys = {
          width: Fs.b.EFFECT_ICON_SIZE * is.length,
          height: is.length > 0 ? Fs.b.EFFECT_ICON_SIZE : 0
        },
        gs = ms && Ns(ms, "nametag") ? cs(ms) : 0,
        bs = es(null === qs || void 0 === qs ? void 0 : qs.height, vs),
        Ws = ms && Ns(ms, "healthbar") ? cs(ms) : 0,
        Xs = "never" === (null !== (Ks = null === qs || void 0 === qs ? void 0 : qs.display) && void 0 !== Ks ? Ks : "onDamage") ? 0 : bs + Ws,
        Rs = Math.max(Ys.height, gs),
        Ps = Math.max(Fs.b.VERTICAL_PADDING, Xs, gs);
      let os = Math.max(Es.width, zs.width, Ys.width);
      if (ms) {
        const ss = cs(ms) + Fs.b.HORIZONTAL_PADDING / 2;
        os = Math.max(os, Math.max(Es.width, zs.width) + Fs.b.HORIZONTAL_PADDING + 2 * ss)
      }
      const Ss = Es.height + zs.height + Rs + Ps,
        sQ = Es.width + Fs.b.HORIZONTAL_PADDING,
        QQ = zs.width + Fs.b.HORIZONTAL_PADDING,
        fQ = Math.max(sQ, QQ),
        TQ = (os - fQ) / 2,
        wQ = Math.max(Ys.height, gs);
      return {
        width: os,
        height: Ss,
        draw: ss => {
          const Qs = [];
          if (ss.fillStyle = ps, ss.fillRect(TQ, wQ, fQ, Es.height), (0, Fs.q)(ts, (os - sQ) / 2 + Fs.b.HORIZONTAL_PADDING / 2, wQ, Es.height, ss, fs, Qs), Is) {
            const Ts = wQ + Es.height;
            ss.fillStyle = xs, ss.fillRect(TQ, Ts, fQ, zs.height), (0, Fs.q)(Is, (os - QQ) / 2 + Fs.b.HORIZONTAL_PADDING / 2, Ts, zs.height, ss, fs, Qs)
          }
          let Ts = null;
          if (null !== Vs) {
            const Qs = Ss - bs - Ws;
            null !== qs && void 0 !== qs && qs.backgroundColour && (ss.fillStyle = qs.backgroundColour, ss.fillRect(TQ, Qs, fQ, bs)), ss.fillStyle = function(ss, Qs) {
              const fs = null === ss || void 0 === ss ? void 0 : ss.foregroundColour;
              if ("string" === typeof fs) return fs;
              const Ts = [...Array.isArray(fs) && fs.length > 0 ? fs : as].sort(((ss, Qs) => ss.healthFraction - Qs.healthFraction)),
                ws = Ts.find((ss => Qs <= ss.healthFraction));
              return (null !== ws && void 0 !== ws ? ws : Ts[Ts.length - 1]).colour
            }(qs, Vs), ss.fillRect(TQ, Qs, Math.round(fQ * Vs), bs), Ts = {
              x: TQ,
              y: Qs,
              width: fQ,
              height: bs
            }
          }
          if (ms) {
            const Qs = [];
            Ns(ms, "nametag") && Qs.push({
              x: TQ,
              y: wQ,
              width: fQ,
              height: Es.height + (Is ? zs.height : 0)
            }), Ts && Ns(ms, "healthbar") && Qs.push(Ts), Qs.length > 0 && function(ss, Qs, fs) {
              const Ts = ns(Qs),
                ws = Ts / 2,
                Ds = ss => ss.width > 0 && ss.height > 0,
                Ks = fs.map((ss => ({
                  x: ss.x + ws,
                  y: ss.y + ws,
                  width: ss.width - Ts,
                  height: ss.height - Ts
                }))).filter(Ds);
              if (0 === Ks.length) return;
              const ls = Qs => {
                const fs = Qs.filter(Ds);
                if (0 !== fs.length) {
                  ss.beginPath();
                  for (const Qs of fs) ss.rect(Qs.x, Qs.y, Qs.width, Qs.height);
                  ss.stroke()
                }
              };
              if (ss.save(), ss.strokeStyle = Qs.colour, ss.lineWidth = Ts, ss.lineJoin = "round", "glow" === Qs.style) ss.shadowColor = Qs.colour, ss.shadowBlur = Ts * Hs, ls(Ks), ls(Ks);
              else if ("double" === Qs.style) {
                ls(Ks);
                const ss = Ts + 2;
                ls(Ks.map((Qs => ({
                  x: Qs.x + ss,
                  y: Qs.y + ss,
                  width: Qs.width - 2 * ss,
                  height: Qs.height - 2 * ss
                }))))
              } else ls(Ks);
              ss.restore()
            }(ss, ms, Qs)
          }(0, Fs.l)(Qs, ss);
          for (let ws = 0; ws < is.length; ws++) {
            const Qs = fs.effectImage(is[ws]);
            Qs && (ss.imageSmoothingEnabled = !1, ss.drawImage(Qs, 5 + Os * ws, 5, Bs, Bs))
          }
        }
      }
    }
  },
  37996: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      d: () => es,
      h: () => Bs,
      l: () => cs,
      n: () => Ns,
      q: () => ns,
      u: () => vs,
      w: () => Hs
    });
    var Ts = fs(629),
      ws = fs(340);
    const Ds = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Ks = 41;

    function ls(ss) {
      return `bolder ${ss}px 'Jetbrains Mono'`
    }

    function Fs(ss) {
      return "object" === typeof ss && null !== ss
    }

    function vs(ss, Qs) {
      const fs = "number" === typeof ss ? ss : "string" === typeof ss ? Number(ss.replace("px", "")) : NaN;
      return Number.isFinite(fs) && fs > 0 ? fs : Qs
    }

    function Us(ss) {
      return Fs(ss) ? ss : void 0
    }

    function Hs(ss) {
      const Qs = "number" === typeof ss ? Ts.t[ss] : ss;
      return "string" === typeof Qs && Object.hasOwn(Ts.g, Qs) ? Ts.g[Qs] : void 0
    }

    function as(ss, Qs) {
      return "string" === typeof ss ? ss : Fs(ss) ? "string" === typeof ss.translationKey ? Qs.translate(ss.translationKey, ss.params).map((ss => "string" === typeof ss ? ss : ss.icon)).join("") : "string" === typeof ss.entityName ? Qs.shownPlayerName(ss.entityName) : "" : void 0 === ss || null === ss ? "" : String(ss)
    }

    function Bs(ss, Qs, fs, Ts) {
      if (!Array.isArray(ss)) return [];
      const Ks = [];
      for (const Os of ss) {
        var ls, Hs;
        if (Fs(Os) && "chatTag" in Os) {
          Ks.push({
            kind: "rank",
            rank: Os
          });
          continue
        }
        if (Fs(Os) && "icon" in Os && !("mainRGB" in Os)) {
          var Bs;
          Ks.push({
            kind: "icon",
            icon: String(Os.icon),
            size: vs(null === (Bs = Us(Os.style)) || void 0 === Bs ? void 0 : Bs.fontSize, Ds.DEFAULT_FONT_SIZE)
          });
          continue
        }
        if (Fs(Os) && (0, ws.Pb)(Os)) {
          Ks.push({
            kind: "text",
            text: "",
            size: Qs,
            colour: Ts
          });
          continue
        }
        let ss, As;
        Fs(Os) && (0, ws.Nb)(Os) ? (ss = fs.keyBindingText(String(Os.action)), As = Us(Os.style)) : Fs(Os) && "str" in Os ? (ss = Os.str, As = Us(Os.style)) : ss = Os;
        const Ms = vs(null === (ls = As) || void 0 === ls ? void 0 : ls.fontSize, Qs),
          ys = null !== (Hs = (0, ws.nc)(As)) && void 0 !== Hs ? Hs : Ts;
        if (Fs(ss) && "string" === typeof ss.translationKey) {
          const Qs = fs.translate(ss.translationKey, ss.params);
          if (Qs.some((ss => "string" !== typeof ss))) {
            for (const ss of Qs) Ks.push("string" === typeof ss ? {
              kind: "text",
              text: ss,
              size: Ms,
              colour: ys
            } : {
              kind: "icon",
              icon: ss.icon,
              size: Ms
            });
            continue
          }
        }
        Ks.push({
          kind: "text",
          text: as(ss, fs),
          size: Ms,
          colour: ys
        })
      }
      return Ks
    }

    function Os(ss) {
      return void 0 !== ss && "rank" !== ss.kind
    }

    function As(ss, Qs) {
      const fs = Os(ss),
        Ts = Os(Qs);
      return void 0 === ss && !Ts || !fs && void 0 === Qs ? 0 : fs !== Ts ? .5 * Ds.HORIZONTAL_PADDING : 0
    }

    function Ms(ss) {
      return "rank" === ss.kind ? Ds.DEFAULT_FONT_SIZE : ss.size
    }

    function ys(ss, Qs, fs) {
      return "icon" === ss.kind ? ss.size : "rank" === ss.kind ? function(ss, Qs) {
        const fs = Qs.rankIcon(ss.rank.icon);
        return fs ? Ks * (fs.width / fs.height) : Ks
      }(ss, fs) + Ds.HORIZONTAL_PADDING : (fs.glyphsShown(ss.text), Qs.font = ls(ss.size), Qs.measureText(ss.text).width)
    }

    function es(ss, Qs, fs) {
      if (0 === ss.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let Ts = 0;
      for (const Ds of ss) Ts = Math.max(Ts, Ms(Ds));
      const ws = [];
      let Ks = As(void 0, ss[0]);
      for (let Ds = 0; Ds < ss.length; Ds++) {
        const Ts = Ks;
        Ks += ys(ss[Ds], Qs, fs), Ks += As(ss[Ds], ss[Ds + 1]), ws.push({
          x: Ts,
          width: Ks - Ts
        })
      }
      return {
        width: Ks,
        height: Ts + Ds.VERTICAL_PADDING,
        sizes: ws
      }
    }

    function ns(ss, Qs, fs, Ts, ws, Ds, Ks) {
      Qs += As(void 0, ss[0]);
      for (let ls = 0; ls < ss.length; ls++) {
        const Fs = Ns(ss[ls], Qs, fs, Ts, ws, Ds, Ks);
        Qs += 0 === Fs ? 0 : Fs + As(ss[ls], ss[ls + 1])
      }
    }

    function Ns(ss, Qs, fs, Ts, ws, Fs, vs, Us) {
      var Hs;
      if ("icon" === ss.kind) {
        const Ts = Fs.iconImage(ss.icon);
        return Ts && vs.push({
          image: Ts,
          x: Qs,
          y: fs + Ds.VERTICAL_PADDING / 2,
          size: ss.size
        }), ss.size
      }
      if ("rank" === ss.kind) {
        const ls = null !== Us && void 0 !== Us ? Us : ys(ss, ws, Fs);
        return function(ss, Qs, fs, Ts, ws, ls, Fs) {
          var vs, Us;
          const {
            rank: Hs
          } = ss;
          ls.fillStyle = Hs.mainRGB, ls.fillRect(Qs, fs, Ts, ws);
          const as = Fs.rankIcon(Hs.icon);
          if (!as) return;
          const Bs = Ks / as.height,
            Os = Qs + (Ts - as.width * Bs) / 2,
            As = fs + (ws - Ks) / 2,
            Ms = new Path2D(as.path),
            ys = Ds.TEXT_SHADOW_WIDTH,
            es = (null === (vs = Hs.nameTag) || void 0 === vs ? void 0 : vs.iconShadowRGB) || "black";
          for (const Ds of [-1, 1])
            for (const ss of [-1, 1]) Gs(ls, Ms, Os + ys * Ds, As + ys * ss, Bs, es);
          Gs(ls, Ms, Os, As, Bs, (null === (Us = Hs.nameTag) || void 0 === Us ? void 0 : Us.iconRGB) || "white")
        }(ss, Qs, fs, ls, Ts, ws, Fs), ls
      }
      if (0 === ss.text.length) return 0;
      const as = ls(ss.size);
      ws.font = as;
      const Bs = null !== Us && void 0 !== Us ? Us : ws.measureText(ss.text).width;
      return function(ss, Qs, fs, Ts, ws, Ks) {
        const ls = Ds.TEXT_SHADOW_WIDTH;
        Ks.font = Ts, Ks.fillStyle = "black";
        for (const Ds of [-1, 1])
          for (const Ts of [-1, 1]) Ks.fillText(ss, Qs + ls * Ds, fs + ls * Ts);
        Ks.fillStyle = ws, Ks.fillText(ss, Qs, fs)
      }(ss.text, Qs, fs + Ts - Ds.VERTICAL_PADDING + 5, as, null !== (Hs = ss.colour) && void 0 !== Hs ? Hs : "white", ws), Bs
    }

    function cs(ss, Qs) {
      for (const {
          image: fs,
          x: Ts,
          y: ws,
          size: Ds
        }
        of ss) Qs.imageSmoothingEnabled = !1, Qs.drawImage(fs, Ts, ws, Ds, Ds)
    }

    function Gs(ss, Qs, fs, Ts, ws, Ds) {
      ss.save(), ss.translate(fs, Ts), ss.scale(ws, ws), ss.fillStyle = Ds, ss.fill(Qs), ss.restore()
    }
  },
  38085: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ps,
      e: () => TQ,
      g: () => gs,
      h: () => Ws,
      i: () => Xs,
      k: () => Rs,
      m: () => KQ,
      q: () => bs,
      u: () => zs
    });
    var Ts = fs(5513),
      ws = fs(5542),
      Ds = fs(35737),
      Ks = fs(4740),
      ls = fs(4736),
      Fs = fs(1510),
      vs = fs(37989),
      Us = fs(101),
      Hs = fs(1335),
      as = fs(38009),
      Bs = fs(38090),
      Os = fs(38099),
      As = fs(9476),
      Ms = fs(8890),
      ys = fs(9048),
      es = fs(9188),
      ns = fs(9340),
      Ns = fs(9348);
    const cs = {
      youtube: As.f,
      "person-military-pointing": Ms.h,
      sparkle: ys.g,
      user: es.g,
      wrench: ns.f,
      zap: Ns.d,
      ...as.c
    };

    function Gs(ss) {
      const [Qs, fs, , , Ts] = ss.icon;
      return {
        width: Qs,
        height: fs,
        path: "string" === typeof Ts ? Ts : Ts.join(" ")
      }
    }
    const Cs = new Map(Object.entries(cs).map((ss => {
      let [Qs, fs] = ss;
      return [Qs, Gs(fs)]
    })));
    let ks = !1;
    const hs = new Set;
    var Zs = fs(38112);
    const Ls = "Jetbrains Mono",
      ds = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      ts = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function rs(ss) {
      return ss.split(",").map((ss => {
        const [Qs, fs = Qs] = ss.slice(2).split("-");
        return [parseInt(Qs, 16), parseInt(fs, 16)]
      }))
    }
    const us = {
        latin: rs(ds),
        rest: rs(ts)
      },
      Is = new RegExp(`[${us.rest.map((ss=>{let[Qs,fs]=ss;return`\\u{${Qs.toString(16)}}-\\u{${fs.toString(16)}}`})).join("")}]`, "u");

    function ps(ss) {
      return Qs => {
        console.warn(`[bloxd-wasm-client] the text font's ${ss} file did not load`, Qs)
      }
    }
    const xs = 397,
      qs = 1,
      ms = {
        translate: ss => [ss],
        keyBindingText: ss => ss,
        isFriend: () => !1,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let is = null,
      Vs = 0,
      Es = "none";

    function zs() {
      return Vs
    }
    const Ys = new Set;

    function gs(ss) {
      return Ys.add(ss), () => {
        Ys.delete(ss)
      }
    }

    function bs() {
      Vs++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? Es = "all" : "none" === Es && (Es = "notBoards");
      for (const ss of Ys) ss()
    }(0, as.m)((() => {
      bs(!1)
    })), (0, Fs.t)((() => {
      (function() {
        const ss = ks;
        return ks = !1, ss
      })() && bs(!1)
    }));
    const Ws = new class {
      constructor(ss) {
        this.loaded = ss, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Ls, `url(${(0,Zs.f)()}) format("woff2")`, {
            unicodeRange: ds
          }).load().then((ss => {
            document.fonts.add(ss), this.loaded()
          }), ps("Latin"));
          const ss = new FontFace(Ls, `url(${(0,Zs.i)()}) format("woff2")`, {
            unicodeRange: ts,
            display: "swap"
          });
          document.fonts.add(ss), ss.loaded.then((() => {
            this.loaded()
          }), ps("rest")), this.rest = ss, this.restWanted && ss.load()
        }
        return this.latin
      }
      loadRest() {
        var ss;
        this.restWanted || (this.restWanted = !0, null === (ss = this.rest) || void 0 === ss || ss.load())
      }
      async untilLoadedFor(ss) {
        await this.load(), this.loadFor(ss), await document.fonts.load(`16px '${Ls}'`, ss).catch((Qs => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ss, Qs)
        }))
      }
      loadFor(ss) {
        !this.restWanted && Is.test(ss) && this.loadRest()
      }
    }(bs);

    function Xs(ss) {
      Object.assign(ms, ss), ms.loadsFontRest && Ws.loadRest(), bs(!1)
    }

    function Rs(ss) {
      ss !== is && (is = ss, bs())
    }

    function Ps(ss) {
      if ("none" === Es || null === ss) return;
      ss(xs, "all" === Es ? 0 : qs, new Uint8Array(0)) && (Es = "none")
    }
    const os = new Map,
      Ss = new Map;

    function sQ(ss, Qs, fs) {
      var Ts;
      const ws = fs ? `${ss}#${fs.join(",")}` : ss,
        Ds = os.get(ws);
      if (Ds) return Ds.image;
      const Ks = {
        image: null !== (Ts = Ss.get(ws)) && void 0 !== Ts ? Ts : null
      };
      return os.set(ws, Ks), Qs().then((async ss => {
        if (null === ss) return null;
        const Qs = new Image;
        Qs.crossOrigin = "anonymous", Qs.src = ss, await Qs.decode();
        const Ts = await createImageBitmap(Qs);
        if (!fs) return Ts;
        try {
          return function(ss, Qs) {
            let [fs, Ts, ws] = Qs;
            const Ds = (0, vs.d)(ss.width, ss.height),
              {
                canvas: Ks
              } = Ds;
            return Ds.drawImage(ss, 0, 0), Ds.globalCompositeOperation = "multiply", Ds.fillStyle = `rgb(${fs}, ${Ts}, ${ws})`, Ds.fillRect(0, 0, Ks.width, Ks.height), Ds.globalCompositeOperation = "destination-in", Ds.drawImage(ss, 0, 0), Ks
          }(Ts, fs)
        } finally {
          Ts.close()
        }
      })).then((ss => {
        os.get(ws) === Ks && Ss.delete(ws), ss !== Ks.image && (Ks.image = ss, bs(!1))
      }), (Qs => {
        console.warn(`[bloxd-wasm-client] text icon ${ss} did not load`, Qs), os.get(ws) === Ks && (os.delete(ws), Ss.delete(ws), null !== Ks.image && bs(!1))
      })), Ks.image
    }(0, Bs.d)((() => {
      Ss.clear();
      for (const [ss, {
          image: Qs
        }] of os) null !== Qs && Ss.set(ss, Qs);
      os.clear(), bs(!1)
    }));
    const QQ = new Set(Ts.e),
      fQ = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function TQ() {
      (0, Os.e)().catch((() => {}))
    }

    function wQ(ss) {
      return QQ.has(ss) ? sQ(`icon:${ss}`, (async () => {
        var Qs, fs;
        return null !== (Qs = null === (fs = (0, Bs.h)()) || void 0 === fs ? void 0 : fs.textureUrl(ss)) && void 0 !== Qs ? Qs : (await (0, Os.c)()).ingameIconUrl(ss)
      })) : null
    }
    let DQ = "unasked";
    const KQ = {
      get canSeeRealPlayerNames() {
        return Us.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Us.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return is
      },
      shownPlayerName: ss => (0, Hs.g)(ss, ms.hiddenNames),
      translate: (ss, Qs) => {
        const fs = "object" === typeof Qs && null !== Qs ? Qs : void 0;
        return ms.translate(ss, (0, Hs.i)(fs, ms.hiddenNames))
      },
      keyBindingText: ss => ms.keyBindingText(ss),
      isFriend: ss => ms.isFriend(ss, ms.hiddenNames),
      iconImage: function(ss) {
        if (QQ.has(ss)) return wQ(ss);
        if ("unasked" === DQ && (DQ = "loading", (0, ls.f)().then((() => {
            DQ = "in", bs(!1)
          }), (ss => {
            DQ = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ss)
          }))), "in" !== DQ) return null;
        const Qs = (0, Ks.e)(ss),
          fs = void 0 === Qs ? void 0 : (0, Ds.itemTypeNameOf)(Qs);
        if ("Gun" === fs) return null;
        const Ts = (0, ls.e)(ss),
          Fs = void 0 !== fs && fQ.has(fs);
        if (Fs && void 0 === Ts) return null;
        const vs = void 0 !== Qs && "GrayscaleArmour" === (0, Ds.itemTypeOf)(Qs) || Object.hasOwn(ws.d, ss),
          Us = null !== Ts && void 0 !== Ts ? Ts : ss;
        return sQ(Fs ? `block:${Us}` : `item:${Us}`, (async () => {
          var ss, Qs;
          const fs = (0, Bs.h)(),
            Ts = await (0, Os.e)();
          return null !== (ss = null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.textureUrl(Us)) && void 0 !== Qs ? Qs : Ts.itemSpriteUrl(Us)) && void 0 !== ss ? ss : Fs ? null : Ts.notFoundUrl()
        }), vs ? (0, ws.g)(ss) : void 0)
      },
      effectImage: wQ,
      rankIcon: function(ss) {
        const Qs = Cs.get(ss);
        if (Qs) return Qs;
        const fs = (0, Fs.f)(ss, (0, Fs.j)(ss));
        if (!fs) return (0, Fs.i)("brands") && (0, Fs.i)("solid") ? hs.has(ss) || (hs.add(ss), console.warn(`[bloxd-wasm-client] unknown rank icon "${ss}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : ks = !0, null;
        const Ts = Gs(fs);
        return Cs.set(ss, Ts), Ts
      },
      glyphsShown: ss => {
        Ws.loadFor(ss)
      }
    }
  },
  38112: (ss, Qs, fs) => {
    function Ts() {
      return fs(38114)
    }

    function ws() {
      return fs(38123)
    }

    function Ds(ss) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ss)
    }
    fs.d(Qs, {
      c: () => Ds,
      f: () => Ts,
      i: () => ws
    })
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
  },
  38114: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38123: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);