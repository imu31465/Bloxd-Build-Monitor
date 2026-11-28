export const id = 184;
export const ids = [184];
export const modules = {
  9989: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      f: () => Ct,
      h: () => Vt,
      j: () => Jt,
      l: () => Qt,
      n: () => It
    });
    var dt = bt(19),
      qt = bt(2141),
      Kt = bt(1511),
      Wt = bt(1490);
    const Dt = tt => {
        var jt, bt;
        return (0, Wt.i)() && null !== (jt = null === (bt = (0, Kt.g)()) || void 0 === bt ? void 0 : bt.getGlyphForNoaAction(tt)) && void 0 !== jt ? jt : null
      },
      Qt = "controllerGlyph:",
      Ct = tt => {
        var jt, bt;
        return null !== (jt = null === (bt = (0, Kt.g)()) || void 0 === bt ? void 0 : bt.getPadGlyphIconName(tt)) && void 0 !== jt ? jt : `${Qt}xbox/${tt}`
      },
      Jt = tt => tt.startsWith(Qt),
      Vt = tt => {
        var jt, bt;
        return Jt(tt) && null !== (jt = null === (bt = (0, Kt.g)()) || void 0 === bt ? void 0 : bt.getPadGlyphIconUrl(tt)) && void 0 !== jt ? jt : null
      },
      pt = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Wt.d, qt.d, qt.b],
      It = tt => {
        const jt = pt.map((jt => dt.k.subscribe(jt, tt)));
        return () => {
          for (const tt of jt) dt.k.unsubscribe(tt)
        }
      }
  },
  43012: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      openCharacterPreview: () => Rj
    });
    var dt = bt(39614),
      qt = bt(2381),
      Kt = bt(628),
      Wt = bt(38614),
      Dt = bt(3108),
      Qt = bt(38603),
      Ct = bt(41641),
      Jt = bt(41896),
      Vt = bt(42918),
      pt = bt(38543),
      It = bt(42063),
      Tt = bt(38660),
      nt = bt(42075),
      ot = bt(42979),
      rt = bt(38535),
      it = bt(42951),
      Rt = bt(42942),
      zt = bt(38736),
      lt = bt(40238),
      Bt = bt(40611),
      Yt = bt(40645),
      Nt = bt(40639),
      vt = bt(40614),
      Ot = bt(4381),
      St = bt(38998);
    const Mt = [0, 1, 0];
    class Ht {
      constructor(tt) {
        this.node = tt, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const jt of tt.getChildTransformNodes()) this.nodesByName.set(jt.name, jt), this.rests.set(jt.name, (0, St.j)(jt))
      }
      play(tt, jt) {
        const bt = this.clip(tt);
        bt && (bt.pose.pose(jt), (0, St.q)(bt.pose, bt.nodes))
      }
      clip(tt) {
        let jt = this.clips.get(tt);
        if (void 0 === jt) {
          const bt = (0, St.l)(tt, (tt => {
            var jt;
            return null !== (jt = this.rests.get(tt)) && void 0 !== jt ? jt : null
          }));
          jt = bt && {
            pose: bt,
            nodes: bt.boneNames.map((tt => this.nodesByName.get(tt)))
          }, this.clips.set(tt, jt)
        }
        return jt
      }
    }

    function ct(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new pt.sI(tt[0] * jt, tt[1] * jt, tt[2] * jt)
    }
    class st {
      constructor(tt, jt) {
        this.xT = tt, this.scale = jt, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(tt) {
        var jt;
        this.petName = tt, null === (jt = this.shownPet) || void 0 === jt || jt.node.TY(!1), this.shownPet = null;
        const bt = (0, Bt.h)(tt);
        if (!bt) return;
        let dt;
        try {
          dt = await this.petNode(bt.model)
        } catch {
          return
        }
        this.petName === tt && (dt.node.TY(!0), this.shownPet = dt)
      }
      setAura(tt) {
        const jt = (0, Bt.g)(tt);
        return tt === this.auraName && jt === this.auraTuning || (this.auraName = tt, this.auraTuning = jt, this.auraDrawn = this.showAura(tt, jt)), this.auraDrawn
      }
      async showAura(tt, jt) {
        var bt, dt, qt;
        const Kt = ++this.auraSeq;
        if (null === (bt = this.aura) || void 0 === bt || bt.dispose(!1), this.aura = null, !jt) return;
        const Wt = await (0, lt.f)().catch((jt => (console.error(`Couldn't load the preview's particles for ${tt}:`, jt), null)));
        if (!Wt || Kt !== this.auraSeq) return;
        const {
          scale: Dt
        } = this, {
          opts: Qt,
          half: Ct
        } = (0, Nt.e)(jt), Jt = Wt(this.xT, `aura|${tt}`, Qt.EJ), Vt = this.particleTexture(jt.particles.texture);
        Jt.texture = Vt, (0, vt.c)(Jt, {
          ...Qt,
          minSize: Qt.minSize * Dt,
          maxSize: Qt.maxSize * Dt,
          minEmitPower: Qt.minEmitPower * Dt,
          maxEmitPower: Qt.maxEmitPower * Dt,
          gravity: Qt.gravity && [Qt.gravity[0] * Dt, Qt.gravity[1] * Dt, Qt.gravity[2] * Dt]
        }), Jt.emitRate = Qt.emitRate, Jt.createBoxEmitter(ct(null !== (dt = Qt.dir1) && void 0 !== dt ? dt : Mt), ct(null !== (qt = Qt.dir2) && void 0 !== qt ? qt : Mt), ct(Ct, -Dt), ct(Ct, Dt));
        const [It, Tt, nt] = jt.offset;
        Jt.emitter = new pt.sI(It * Dt, (Tt - 1) * Dt, nt * Dt), Jt.start(), this.aura = Jt;
        const ot = Vt.mirror;
        ot.isReady() || ot.loadingError || await new Promise((jt => {
          ot.onLoadObservable.addOnce((() => {
            jt()
          })), ot.getInternalTexture().onErrorObservable.addOnce((bt => {
            let {
              message: dt
            } = bt;
            console.error(`Preview aura ${tt}'s texture failed to load: ${dt}`), jt()
          }))
        }))
      }
      writePose(tt) {
        var jt;
        if (!this.shownPet) return;
        const bt = (0, Bt.h)(this.petName),
          {
            scale: dt
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, bt);
        const [qt, Kt, Wt] = bt.followOffset, {
          node: Dt
        } = this.shownPet;
        Dt.position.set(qt * dt, (Kt + (0, Yt.d)(bt, tt) - 1) * dt, Wt * dt), Dt.rotation.y = bt.yawOffset, Dt.iJ.Ett(bt.scale * dt), null !== (jt = bt.clips) && void 0 !== jt && jt.fly && this.shownPet.play(bt.clips.fly, tt)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(tt, jt) {
        var bt, dt, qt;
        const {
          node: Kt
        } = tt;
        Kt.position.Ett(0), Kt.rotation.y = jt.yawOffset, Kt.iJ.Ett(1);
        const Wt = null !== (bt = null === (dt = jt.clips) || void 0 === dt ? void 0 : dt.perch) && void 0 !== bt ? bt : null === (qt = jt.clips) || void 0 === qt ? void 0 : qt.fly;
        Wt && tt.play(Wt, 0);
        const {
          min: Dt,
          max: Qt
        } = Kt.getHierarchyBoundingVectors(!0), Ct = 2 * this.scale / (Qt.y - Dt.y);
        Kt.iJ.Ett(Ct), Kt.position.set(-(Dt.x + Qt.x) / 2 * Ct, -(Dt.y + Qt.y) / 2 * Ct, -(Dt.z + Qt.z) / 2 * Ct)
      }
      petNode(tt) {
        let jt = this.petNodes.get(tt);
        return jt || (jt = (0, it.e)(this.xT, tt, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((jt => {
          const bt = new Rt.c(`pet|${tt}`, this.xT);
          bt.TY(!1);
          for (const tt of jt.rootNodes) tt.parent = bt, (0, it.g)(tt, !0);
          return new Ht(bt)
        }), (jt => {
          throw this.petNodes.delete(tt), console.error(`Failed to load preview pet ${tt}:`, jt), jt
        })), this.petNodes.set(tt, jt)), jt
      }
      particleTexture(tt) {
        let jt = this.particleTextures.get(tt);
        return jt || (jt = (0, zt.o)(this.xT, (0, Ot.f)(tt)), this.particleTextures.set(tt, jt)), jt
      }
    }
    var mt = bt(42224),
      et = bt(42237),
      Ut = bt(42256);

    function Gt(tt) {
      const jt = [],
        bt = [],
        dt = [],
        qt = [],
        Kt = void 0 !== tt.width ? tt.width : void 0 !== tt.size ? tt.size : 1,
        Wt = void 0 !== tt.height ? tt.height : void 0 !== tt.size ? tt.size : 1,
        Dt = 0 === tt.sideOrientation ? 0 : tt.sideOrientation || et.d.DEFAULTSIDE,
        Qt = Kt / 2,
        Ct = Wt / 2;
      bt.push(-Qt, -Ct, 0), dt.push(0, 0, -1), qt.push(0, Ut.c ? 1 : 0), bt.push(Qt, -Ct, 0), dt.push(0, 0, -1), qt.push(1, Ut.c ? 1 : 0), bt.push(Qt, Ct, 0), dt.push(0, 0, -1), qt.push(1, Ut.c ? 0 : 1), bt.push(-Qt, Ct, 0), dt.push(0, 0, -1), qt.push(0, Ut.c ? 0 : 1), jt.push(0), jt.push(1), jt.push(2), jt.push(0), jt.push(2), jt.push(3), et.d._ComputeSides(Dt, bt, jt, dt, qt, tt.frontUVs, tt.backUVs);
      const Jt = new et.d;
      return Jt.indices = jt, Jt.positions = bt, Jt.normals = dt, Jt.uvs = qt, Jt
    }

    function xt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const dt = new mt.d(tt, bt);
      jt.sideOrientation = mt.d._GetDefaultSideOrientation(jt.sideOrientation), dt._originalBuilderSideOrientation = jt.sideOrientation;
      return Gt(jt).applyToMesh(dt, jt.updatable), jt.sourcePlane && (dt.translate(jt.sourcePlane.normal, -jt.sourcePlane.d), dt.setDirection(jt.sourcePlane.normal.scale(-1))), dt
    }
    let ht = !1;
    ht || (ht = !0, et.d.CreatePlane = Gt, mt.d.CreatePlane = (tt, jt, bt, dt, qt) => xt(tt, {
      size: jt,
      width: jt,
      height: jt,
      sideOrientation: qt,
      updatable: dt
    }, bt));
    var Zt = bt(43010),
      Pt = bt(42999),
      ut = bt(37613),
      gt = bt(37631),
      Xt = bt(37697),
      Et = bt(40355),
      Ft = bt(40373),
      yt = bt(40358);
    class Lt {
      constructor(tt, jt) {
        this.scale = jt, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new Zt.d("previewNametag", this.canvas, tt, !1, ot.b.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0;
        const bt = new nt.StandardMaterial("previewNametag", tt);
        bt.diffuseTexture = this.texture, bt.useAlphaFromDiffuseTexture = !0, bt.emissiveColor = Tt.Color3.White(), bt.disableLighting = !0, this.plane = xt("previewNametag", {
          size: 1
        }, tt), this.plane.material = bt, this.plane.billboardMode = Pt.c.BILLBOARDMODE_ALL, this.plane.renderingGroupId = yt.d, this.plane.ZT = !1, this.plane.TY(!1)
      }
      set(tt) {
        var jt;
        if (tt !== this.shown) {
          if (this.shown = tt, null === (jt = this.stopRedrawing) || void 0 === jt || jt.call(this), this.stopRedrawing = null, null === tt || void 0 === tt || !tt.name) return this.heightPx = 0, void this.plane.TY(!1);
          Xt.m.untilLoadedFor(tt.name).then((() => {
            this.shown === tt && (this.draw(tt), this.stopRedrawing = (0, Xt.k)((() => {
              this.draw(tt)
            })))
          }))
        }
      }
      update(tt) {
        if (0 === this.heightPx) return;
        const jt = -this.scale,
          bt = Ft.d * this.scale + jt,
          dt = tt.position,
          qt = Math.hypot(dt.x, dt.y - bt, dt.z) / this.scale,
          Kt = 2 * qt * Math.tan(tt.fov / 2) * tt.HI().getAspectRatio(tt),
          Wt = Math.min((0, Ft.g)(qt), .9 * Kt / (Et.f.TEXT_PLANE_RATIO * this.widthPx)),
          Dt = Wt * Et.f.TEXT_PLANE_RATIO * this.heightPx;
        this.plane.position.set(0, jt + (Ft.d + .5 * Dt - .05) * this.scale, 0);
        const Qt = Wt * Et.f.TEXT_PLANE_RATIO * this.scale;
        this.plane.iJ.set(Qt * this.widthPx, Qt * this.heightPx, 1)
      }
      draw(tt) {
        const jt = (0, ut.d)(this.canvas),
          bt = (0, gt.e)({
            name: tt.name,
            ranks: tt.ranks,
            colour: tt.nameColour,
            mesh: !0
          }, jt, Xt.t);
        if (null === bt) return this.heightPx = 0, void this.plane.TY(!1);
        this.texture.scaleTo(Math.ceil(2 * bt.width), Math.ceil(2 * bt.height)), jt.scale(2, 2), bt.draw(jt), this.texture.update(), this.widthPx = bt.width, this.heightPx = bt.height, this.plane.TY(!0)
      }
    }
    var kt = bt(38625),
      ft = (bt(42960), bt(42303), bt(42963), bt(35510)),
      wt = bt(37602),
      At = bt(43016);
    let tj, jj, bj, dj, qj, Kj, Wj, Dj, aj, Qj, Cj, Jj;
    const Vj = document.createElement("canvas");
    async function pj() {
      await new Promise((tt => {
        setTimeout((() => {
          tt()
        }), 100)
      }))
    }
    Vj.classList.add("CharCustomisationPreviewCanvas");
    const Ij = {};

    function Tj(tt, jt) {
      if (!dj) return;
      const Wt = (0, qt.g)();
      if (Wt.jU(!1), dt.b.Player.meshApi.updatePlayerCosmetic(Wt.xG, Wj, tt, jt, !0), "cape" === tt)
        if (jt === Kt.f) qj.TY(!1);
        else {
          qj.TY(!0);
          qj.material.diffuseTexture = new ot.b(bt(40305)(`./cape_${jt}.png`), qj.Hx(), {
            invertY: !1,
            samplingMode: ot.b.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "pet" === tt ? Ij.pet = Qj.setPet(jt) : "aura" === tt ? Ij.aura = Qj.setAura(jt) : Ij[tt] = aj.update(tt, jt)
    }

    function nj(tt, jt) {
      const [bt, dt] = (0, wt.c)(tt, jt, window.devicePixelRatio);
      tj.setSize(Math.max(bt, Math.floor(tt)), Math.max(dt, Math.floor(jt)))
    }
    let oj = 0;
    class rj {
      constructor(tt, jt) {
        var bt;
        this.framing = jt, this.ready = Jj, this.dev = {
          canvas: () => Vj,
          captureFrame: tt => (0, At.e)((() => this.closed ? null : Vj), (tt => {
            const jt = bj.onAfterRenderObservable.addOnce(tt);
            return () => {
              bj.onAfterRenderObservable.remove(jt)
            }
          }), tt),
          isolateHead(tt) {
            const jt = Kj.getNodeNames(Wj);
            for (let bt = 0; bt < jt.length; bt++) "HeadMesh" !== jt[bt] && "__root__" !== jt[bt] && "TorsoNode" !== jt[bt] && Kj.setNodeEnabled(Wj, bt, !1);
            if (tt) {
              const tt = Kj.getNamedNode(Wj, "HeadMesh");
              Kj.setNodeDisableColorWrite(Wj, tt, !0, (tt => {
                const jt = new nt.StandardMaterial(`${tt.name}_depthOnly`, tt.Hx());
                return jt.disableColorWrite = !0, jt
              }))
            }
            Kj.setPosition(Wj, 0, -12, 0), Cj.set(null), Tj("pet", "pet_none"), Tj("aura", "aura_none")
          },
          isolatePet() {
            const tt = Kj.getNodeNames(Wj).length;
            for (let jt = 0; jt < tt; jt++) Kj.setNodeEnabled(Wj, jt, !1);
            qj.TY(!1), Tj("aura", "aura_none"), Cj.set(null), Qj.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (bt = Cj) || void 0 === bt || bt.set(null);
        const dt = tt.getBoundingClientRect();
        nj(dt.width, dt.height), oj++, tj.stopRenderLoop(), tj.runRenderLoop((() => {
          var tt, jt, bt, dt;
          null === (tt = Dj) || void 0 === tt || tt.render(tj.getDeltaTime());
          const qt = performance.now() / 1e3;
          null === (jt = aj) || void 0 === jt || jt.writePoses(qt), null === (bt = Qj) || void 0 === bt || bt.writePose(qt), null === (dt = Cj) || void 0 === dt || dt.update(jj), bj.render()
        }))
      }
      isReady() {
        return !!dj
      }
      setCosmetic(tt, jt) {
        Tj(tt, jt)
      }
      setNametag(tt) {
        var jt;
        null === (jt = Cj) || void 0 === jt || jt.set(tt)
      }
      playEmote(tt) {
        if (!Dj) return;
        if (!tt) return void Dj.stopAnimation(Qt.e.Emote);
        const jt = (0, Wt.e)((0, Dt.h)(tt).animation);
        Dj.startAnimation(jt, Qt.e.Emote, 0, Dt.e)
      }
      async untilDrawn(tt) {
        if (await pj(), "cape" === tt && qj) {
          const tt = qj.material,
            jt = null === tt || void 0 === tt ? void 0 : tt.diffuseTexture;
          jt && !jt.isReady() && (await new Promise((tt => {
            jt.onLoadObservable.addOnce((() => {
              tt()
            }))
          })), await pj())
        }
        Ij[tt] && (await Ij[tt], await pj()), await bj.whenReadyAsync(), await new Promise((tt => {
          bj.onAfterRenderObservable.addOnce((() => {
            tt()
          }))
        }))
      }
      setOrbit(tt) {
        ij(tt)
      }
      resetCamera() {
        jj.inertialAlphaOffset = 0, jj.inertialBetaOffset = 0, jj.inertialRadiusOffset = 0, ij(ft.b[this.framing])
      }
      resize(tt, jt) {
        nj(tt, jt)
      }
      close() {
        var tt;
        this.closed || (this.closed = !0, oj--, 0 === oj && (tj.stopRenderLoop(), null === (tt = Cj) || void 0 === tt || tt.set(null)))
      }
    }

    function ij(tt) {
      let {
        yaw: jt,
        pitch: bt,
        radius: dt,
        target: qt
      } = tt;
      jj.alpha = jt, jj.beta = bt, dt && (jj.radius = dt), qt && jj.target.set(qt[0], qt[1], qt[2])
    }

    function Rj(tt, jt) {
      return tt.appendChild(Vj), tj || function() {
        tj = new Ct.c(Vj, !0, {
          preserveDrawingBuffer: !0
        });
        const tt = (0, qt.g)();
        tj.Pqt = tt.zJ.engine.Pqt, bj = new Jt.c(tj), bj.clearColor = new Tt.d(0, 0, 0, 0), bj.ambientColor = new Tt.Color3(1, 1, 1), jj = new Vt.c("jo", 0, 0, 1, pt.sI.Zero(), bj), jj.attachControl(Vj, !0), jj.panningSensibility = 0, Jj = (0, dt.q)("Player", bj, !0).then((jt => {
          dj = jt.meshApi, qj = jt.capeMesh, Kj = tt.zJ.bZ;
          const bt = 8.33;
          Wj = (0, dt.e)("Player", bt, !0, !0), Kj.setPosition(Wj, 0, -8.33, 0);
          const qt = Kj.getNamedNode(Wj, "BodyMesh");
          Kj.attachTransformNode(qj, Wj, qt), Kj.set(Wj, "aOpacity", 1), Kj.QE(Wj, "aOpacity", 1), aj = new it.c(bj, Kj, Wj), Qj = new st(bj, bt), Cj = new Lt(bj, bt), Dj = new rt.AnimatorState, Dj.BV = tt, Dj.thinInstMgr = Kj, Dj.iZ = Wj, Dj.pqt = Kj.Nqt(Wj, 0), Dj.modelLifeformType = "Player", Dj.nodeNameAliases = (0, kt.e)("Player").nodeNameAliases;
          const Kt = qj.aE().boundingBox;
          qj.position.y = ((24 - Kt.maximum.y + Kt.minimum.y) / 2 - 1 / 32) / bt, qj.position.z = -1 / bt, qj.rotationQuaternion = null;
          const Wt = Math.PI / 18,
            Dt = Kt.maximum.y / bt;
          qj.rotation.x = Wt;
          const Qt = Math.cos(Wt),
            Ct = Math.sin(Wt);
          qj.position.y += Dt * (1 - Qt) + 0 * Ct, qj.position.z -= Dt * Ct + 0 * (1 - Qt);
          const Jt = new nt.StandardMaterial("capeMaterial", qj.Hx());
          qj.material = Jt;
          const Vt = new Tt.Color3(1, 1, 1);
          Jt.diffuseColor = new Tt.Color3, Jt.specularColor = new Tt.Color3, Jt.emissiveColor = new Tt.Color3, Jt.ambientColor = new Tt.Color3, Vt.scaleToRef(.43, Jt.diffuseColor), Vt.scaleToRef(1.75, Jt.ambientColor), Jt.freeze();
          const ot = new It.c("light", new pt.sI(-.1, 1, -.3), bj);
          ot.diffuse = new Tt.Color3(1, 1, 1), ot.specular = new Tt.Color3(1, 1, 1), ot.groundColor = new Tt.Color3(.5, .5, .5)
        }))
      }(), new rj(tt, jt)
    }
  },
  37710: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      f: () => Wt
    });
    var dt = bt(4512);
    let qt = null,
      Kt = null;

    function Wt() {
      return Kt ??= bt.e(242).then((() => bt(37589))).then((tt => {
        let {
          ITEM_SPRITES: jt,
          ITEM_SPRITES_WITHOUT_FILE: bt,
          ITEM_FILES_WITHOUT_SPRITE: Kt
        } = tt;
        qt = function(tt, jt, bt) {
          const qt = new Set,
            Kt = (0, dt.w)(jt);
          let Wt = 0;
          for (const [dt, Dt] of tt.entries()) dt === Kt[Wt] ? Wt++ : qt.add(Dt);
          if ("" !== bt)
            for (const Dt of bt.split(dt.t)) qt.add(Dt);
          return qt
        }(jt.split(dt.t), bt, Kt)
      }), (tt => {
        throw Kt = null, tt
      })), Kt
    }

    function Dt(tt) {
      var jt, bt;
      return null !== (jt = null === (bt = qt) || void 0 === bt ? void 0 : bt.has(tt)) && void 0 !== jt && jt
    }
  },
  35396: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt
    });
    var dt = bt(1344);

    function qt() {
      var tt, jt;
      return null !== (tt = null === (jt = screen.orientation) || void 0 === jt ? void 0 : jt.type) && void 0 !== tt ? tt : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Kt = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && qt() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = qt(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, dt.zT)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const tt of this.resizers) tt()
          }
        }), 1e3)
      }
      heldSizer(tt) {
        let jt = !1;
        return () => {
          if (jt && this.isHeld()) return null;
          const bt = tt();
          return jt ||= null !== bt, bt
        }
      }
      onRelease(tt) {
        return this.resizers.add(tt), () => {
          this.resizers.delete(tt)
        }
      }
    }
  },
  37613: (tt, jt, bt) => {
    function dt(tt, jt, bt) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(tt, jt).getContext("2d", bt);
      const dt = document.createElement("canvas");
      return dt.width = tt, dt.height = jt, dt.getContext("2d", bt)
    }

    function qt(tt, jt) {
      return tt.getContext("2d", jt)
    }
    bt.d(jt, {
      d: () => qt,
      h: () => dt
    })
  },
  43016: (tt, jt, bt) => {
    function dt(tt, jt, bt) {
      return new Promise((dt => {
        const qt = setTimeout((() => {
            Kt(), dt(null)
          }), bt),
          Kt = jt((() => {
            clearTimeout(qt);
            const jt = tt();
            dt(null === jt ? null : function(tt) {
              if (0 === tt.width || 0 === tt.height) return null;
              const jt = document.createElement("canvas");
              jt.width = tt.width, jt.height = tt.height;
              const bt = jt.getContext("2d");
              return bt ? (bt.drawImage(tt, 0, 0), jt) : null
            }(jt))
          }))
      }))
    }
    bt.d(jt, {
      e: () => dt
    })
  },
  37602: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    const dt = 4e5,
      qt = 2;

    function Kt(tt, jt, bt) {
      let [Kt, Wt] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [tt, jt], Dt = Math.min(Number.isFinite(bt) && bt > 0 ? bt : 1, qt);
      const Qt = Math.max(0, Kt, tt) * Math.max(0, Wt, jt) * Dt * Dt;
      return Qt > dt && (Dt *= Math.sqrt(dt / Qt)), [Math.max(1, Math.floor(Math.max(0, tt) * Dt)), Math.max(1, Math.floor(Math.max(0, jt) * Dt))]
    }
  },
  37638: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Bt,
      g: () => St,
      k: () => Mt,
      n: () => Ht
    });
    var dt = bt(37641),
      qt = bt(7890),
      Kt = bt(7972),
      Wt = bt(37644),
      Dt = bt(37646),
      Qt = bt(37650),
      Ct = bt(8296),
      Jt = bt(8413),
      Vt = bt(37657),
      pt = bt(8615),
      It = bt(7752),
      Tt = bt(8865),
      nt = bt(37660),
      ot = bt(37666),
      rt = bt(8904),
      it = bt(37668),
      Rt = bt(37674),
      zt = bt(348);
    const lt = {
        redTeam: Kt.f,
        blueTeam: ot.i,
        greenTeam: Rt.e,
        yellowTeam: rt.f,
        cyanTeam: Qt.f,
        whiteTeam: It.faPlus,
        pinkTeam: Jt.e,
        grayTeam: Vt.f,
        blackTeam: nt.e,
        orangeTeam: it.f,
        lilacTeam: Wt.g,
        purpleTeam: pt.f,
        magentaTeam: Dt.g,
        brownTeam: dt.d,
        limeTeam: qt.faBolt,
        lightGrayTeam: Ct.i,
        lightBlueTeam: Tt.f
      },
      Bt = Object.fromEntries(Object.values(lt).map((tt => [Yt(tt), tt])));

    function Yt(tt) {
      return `team-${tt.iconName}`
    }
    const Nt = new Map;
    for (const [ct, st] of Object.entries(lt)) {
      const tt = Yt(st),
        jt = zt.M[ct];
      jt && Nt.set(jt.toLowerCase(), {
        icon: tt,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let vt = !1;
    const Ot = new Set;

    function St(tt) {
      if (tt !== vt) {
        vt = tt;
        for (const tt of Ot) tt()
      }
    }

    function Mt(tt) {
      var jt;
      return "string" === typeof tt && vt && null !== (jt = Nt.get(tt.toLowerCase())) && void 0 !== jt ? jt : null
    }

    function Ht(tt) {
      return Ot.add(tt), () => {
        Ot.delete(tt)
      }
    }
  },
  37701: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Jt,
      d: () => Qt,
      e: () => Dt,
      h: () => Ct
    });
    var dt = bt(2067);
    let qt = null,
      Kt = 0;
    const Wt = new Set;

    function Dt() {
      return qt
    }

    function Qt() {
      return Kt
    }

    function Ct(tt) {
      qt = tt, Kt++, (0, dt.b)();
      for (const jt of Wt) jt()
    }

    function Jt(tt) {
      Wt.add(tt)
    }
  },
  37707: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      d: () => Dt
    });
    var dt = bt(37710);
    let qt = null,
      Kt = null;

    function Wt() {
      return qt ??= bt.e(74).then((() => bt(43018))).catch((tt => {
        throw qt = null, tt
      })), qt
    }

    function Dt() {
      return Kt ??= Promise.all([Wt(), (0, dt.f)()]).then((tt => {
        let [jt] = tt;
        return jt
      }), (tt => {
        throw Kt = null, tt
      })), Kt
    }
  },
  37631: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Bt
    });
    var dt = bt(5224),
      qt = bt(1295),
      Kt = bt(628),
      Wt = bt(2167),
      Dt = bt(37638),
      Qt = bt(37628);
    const Ct = 10,
      Jt = 3,
      Vt = 3,
      pt = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      It = 64,
      Tt = 69,
      nt = {
        icon: Wt.e,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function ot(tt) {
      return "object" !== typeof tt || null === tt || Array.isArray(tt) ? void 0 : tt
    }
    const rt = new Set(dt.e);

    function it(tt, jt) {
      return "string" === typeof tt ? (0, Qt.t)(tt, jt) : jt
    }

    function Rt(tt) {
      return it(tt.width, Jt)
    }

    function zt(tt, jt) {
      var bt;
      const dt = null !== (bt = tt.applyTo) && void 0 !== bt ? bt : "both";
      return "both" === dt || dt === jt
    }

    function lt(tt) {
      const jt = Rt(tt);
      return "glow" === tt.style ? jt * Vt : Math.ceil(jt / 2) + 1
    }

    function Bt(tt, jt, bt) {
      var dt, Wt;
      const Jt = null !== (dt = ot(tt.info)) && void 0 !== dt ? dt : {},
        Bt = "string" === typeof tt.name ? tt.name : "",
        Yt = Jt.subtitle;
      if (Array.isArray(Jt.content) && 0 === Jt.content.length && !(Array.isArray(Yt) && Yt.length > 0)) return null;
      const Nt = "number" === typeof tt.hideNameSeed ? tt.hideNameSeed : null,
        vt = "" === Bt || !0 === tt.mesh ? Bt : (0, qt.d)(Bt, !bt.canSeeRealPlayerNames, Nt);
      if (!vt && !Jt.content) return null;
      const Ot = "string" === typeof tt.colour ? tt.colour : "default",
        St = Object.hasOwn(Kt.w, Ot) ? Kt.w[Ot] : void 0,
        Mt = Jt.content ? (0, Qt.i)(Jt.content, Qt.e.DEFAULT_FONT_SIZE, bt, St) : [{
          kind: "text",
          text: vt,
          size: Qt.e.DEFAULT_FONT_SIZE,
          colour: St
        }],
        Ht = [],
        ct = "boolean" === typeof tt.player ? tt.player : Array.isArray(tt.ranks),
        st = ct ? (0, Dt.k)(Jt.backgroundColor) : null;
      st && Ht.push({
        kind: "rank",
        rank: st
      });
      for (const qt of Array.isArray(tt.ranks) ? tt.ranks : []) {
        const tt = (0, Qt.w)(qt);
        null !== tt && void 0 !== tt && tt.nameTag && tt.visible && Ht.push({
          kind: "rank",
          rank: tt
        })
      }
      Ht.push(...Mt), ct && "" !== Bt && bt.isFriend(Bt) && Ht.push({
        kind: "rank",
        rank: nt
      }), "number" === typeof tt.OW && Ht.push({
        kind: "text",
        text: ` ${tt.OW}m`,
        size: Qt.e.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const mt = Yt ? (0, Qt.i)(Yt, Qt.e.DEFAULT_SUBTITLE_FONT_SIZE, bt) : null,
        et = "string" === typeof Jt.backgroundColor ? Jt.backgroundColor : "#22283b",
        Ut = "string" === typeof Jt.subtitleBackgroundColor ? Jt.subtitleBackgroundColor : "#1a1e2d",
        Gt = ot(Jt.healthbar),
        xt = ot(Jt.border),
        ht = Array.isArray(tt.effects) ? tt.effects.filter((tt => "string" === typeof tt && rt.has(tt))) : [],
        Zt = "number" === typeof tt.health ? Math.max(0, Math.min(1, tt.health)) : null,
        Pt = (0, Qt.f)(Ht, jt, bt),
        ut = (0, Qt.f)(null !== mt && void 0 !== mt ? mt : [], jt, bt),
        gt = {
          width: Qt.e.EFFECT_ICON_SIZE * ht.length,
          height: ht.length > 0 ? Qt.e.EFFECT_ICON_SIZE : 0
        },
        Xt = xt && zt(xt, "nametag") ? lt(xt) : 0,
        Et = it(null === Gt || void 0 === Gt ? void 0 : Gt.height, Ct),
        Ft = xt && zt(xt, "healthbar") ? lt(xt) : 0,
        yt = "never" === (null !== (Wt = null === Gt || void 0 === Gt ? void 0 : Gt.display) && void 0 !== Wt ? Wt : "onDamage") ? 0 : Et + Ft,
        Lt = Math.max(gt.height, Xt),
        kt = Math.max(Qt.e.VERTICAL_PADDING, yt, Xt);
      let ft = Math.max(Pt.width, ut.width, gt.width);
      if (xt) {
        const tt = lt(xt) + Qt.e.HORIZONTAL_PADDING / 2;
        ft = Math.max(ft, Math.max(Pt.width, ut.width) + Qt.e.HORIZONTAL_PADDING + 2 * tt)
      }
      const wt = Pt.height + ut.height + Lt + kt,
        At = Pt.width + Qt.e.HORIZONTAL_PADDING,
        tj = ut.width + Qt.e.HORIZONTAL_PADDING,
        jj = Math.max(At, tj),
        bj = (ft - jj) / 2,
        dj = Math.max(gt.height, Xt);
      return {
        width: ft,
        height: wt,
        draw: tt => {
          const jt = [];
          if (tt.fillStyle = et, tt.fillRect(bj, dj, jj, Pt.height), (0, Qt.q)(Ht, (ft - At) / 2 + Qt.e.HORIZONTAL_PADDING / 2, dj, Pt.height, tt, bt, jt), mt) {
            const dt = dj + Pt.height;
            tt.fillStyle = Ut, tt.fillRect(bj, dt, jj, ut.height), (0, Qt.q)(mt, (ft - tj) / 2 + Qt.e.HORIZONTAL_PADDING / 2, dt, ut.height, tt, bt, jt)
          }
          let dt = null;
          if (null !== Zt) {
            const jt = wt - Et - Ft;
            null !== Gt && void 0 !== Gt && Gt.backgroundColour && (tt.fillStyle = Gt.backgroundColour, tt.fillRect(bj, jt, jj, Et)), tt.fillStyle = function(tt, jt) {
              const bt = null === tt || void 0 === tt ? void 0 : tt.foregroundColour;
              if ("string" === typeof bt) return bt;
              const dt = [...Array.isArray(bt) && bt.length > 0 ? bt : pt].sort(((tt, jt) => tt.healthFraction - jt.healthFraction)),
                qt = dt.find((tt => jt <= tt.healthFraction));
              return (null !== qt && void 0 !== qt ? qt : dt[dt.length - 1]).colour
            }(Gt, Zt), tt.fillRect(bj, jt, Math.round(jj * Zt), Et), dt = {
              x: bj,
              y: jt,
              width: jj,
              height: Et
            }
          }
          if (xt) {
            const jt = [];
            zt(xt, "nametag") && jt.push({
              x: bj,
              y: dj,
              width: jj,
              height: Pt.height + (mt ? ut.height : 0)
            }), dt && zt(xt, "healthbar") && jt.push(dt), jt.length > 0 && function(tt, jt, bt) {
              const dt = Rt(jt),
                qt = dt / 2,
                Kt = tt => tt.width > 0 && tt.height > 0,
                Wt = bt.map((tt => ({
                  x: tt.x + qt,
                  y: tt.y + qt,
                  width: tt.width - dt,
                  height: tt.height - dt
                }))).filter(Kt);
              if (0 === Wt.length) return;
              const Dt = jt => {
                const bt = jt.filter(Kt);
                if (0 !== bt.length) {
                  tt.beginPath();
                  for (const jt of bt) tt.rect(jt.x, jt.y, jt.width, jt.height);
                  tt.stroke()
                }
              };
              if (tt.save(), tt.strokeStyle = jt.colour, tt.lineWidth = dt, tt.lineJoin = "round", "glow" === jt.style) tt.shadowColor = jt.colour, tt.shadowBlur = dt * Vt, Dt(Wt), Dt(Wt);
              else if ("double" === jt.style) {
                Dt(Wt);
                const tt = dt + 2;
                Dt(Wt.map((jt => ({
                  x: jt.x + tt,
                  y: jt.y + tt,
                  width: jt.width - 2 * tt,
                  height: jt.height - 2 * tt
                }))))
              } else Dt(Wt);
              tt.restore()
            }(tt, xt, jt)
          }(0, Qt.m)(jt, tt);
          for (let qt = 0; qt < ht.length; qt++) {
            const jt = bt.effectImage(ht[qt]);
            jt && (tt.imageSmoothingEnabled = !1, tt.drawImage(jt, 5 + Tt * qt, 5, It, It))
          }
        }
      }
    }
  },
  37628: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      f: () => it,
      i: () => It,
      m: () => lt,
      p: () => zt,
      q: () => Rt,
      t: () => Ct,
      w: () => Vt
    });
    var dt = bt(628),
      qt = bt(331);
    const Kt = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Wt = 41;

    function Dt(tt) {
      return `bolder ${tt}px 'Jetbrains Mono'`
    }

    function Qt(tt) {
      return "object" === typeof tt && null !== tt
    }

    function Ct(tt, jt) {
      const bt = "number" === typeof tt ? tt : "string" === typeof tt ? Number(tt.replace("px", "")) : NaN;
      return Number.isFinite(bt) && bt > 0 ? bt : jt
    }

    function Jt(tt) {
      return Qt(tt) ? tt : void 0
    }

    function Vt(tt) {
      const jt = "number" === typeof tt ? dt.A[tt] : tt;
      return "string" === typeof jt && Object.hasOwn(dt.k, jt) ? dt.k[jt] : void 0
    }

    function pt(tt, jt) {
      return "string" === typeof tt ? tt : Qt(tt) ? "string" === typeof tt.translationKey ? jt.translate(tt.translationKey, tt.params).map((tt => "string" === typeof tt ? tt : tt.icon)).join("") : "string" === typeof tt.entityName ? jt.shownPlayerName(tt.entityName) : "" : void 0 === tt || null === tt ? "" : String(tt)
    }

    function It(tt, jt, bt, dt) {
      if (!Array.isArray(tt)) return [];
      const Wt = [];
      for (const Tt of tt) {
        var Dt, Vt;
        if (Qt(Tt) && "chatTag" in Tt) {
          Wt.push({
            kind: "rank",
            rank: Tt
          });
          continue
        }
        if (Qt(Tt) && "icon" in Tt && !("mainRGB" in Tt)) {
          var It;
          Wt.push({
            kind: "icon",
            icon: String(Tt.icon),
            size: Ct(null === (It = Jt(Tt.style)) || void 0 === It ? void 0 : It.fontSize, Kt.DEFAULT_FONT_SIZE)
          });
          continue
        }
        if (Qt(Tt) && (0, qt.Db)(Tt)) {
          Wt.push({
            kind: "text",
            text: "",
            size: jt,
            colour: dt
          });
          continue
        }
        let tt, nt;
        Qt(Tt) && (0, qt.zb)(Tt) ? (tt = bt.keyBindingText(String(Tt.action)), nt = Jt(Tt.style)) : Qt(Tt) && "str" in Tt ? (tt = Tt.str, nt = Jt(Tt.style)) : tt = Tt;
        const ot = Ct(null === (Dt = nt) || void 0 === Dt ? void 0 : Dt.fontSize, jt),
          rt = null !== (Vt = (0, qt.fc)(nt)) && void 0 !== Vt ? Vt : dt;
        if (Qt(tt) && "string" === typeof tt.translationKey) {
          const jt = bt.translate(tt.translationKey, tt.params);
          if (jt.some((tt => "string" !== typeof tt))) {
            for (const tt of jt) Wt.push("string" === typeof tt ? {
              kind: "text",
              text: tt,
              size: ot,
              colour: rt
            } : {
              kind: "icon",
              icon: tt.icon,
              size: ot
            });
            continue
          }
        }
        Wt.push({
          kind: "text",
          text: pt(tt, bt),
          size: ot,
          colour: rt
        })
      }
      return Wt
    }

    function Tt(tt) {
      return void 0 !== tt && "rank" !== tt.kind
    }

    function nt(tt, jt) {
      const bt = Tt(tt),
        dt = Tt(jt);
      return void 0 === tt && !dt || !bt && void 0 === jt ? 0 : bt !== dt ? .5 * Kt.HORIZONTAL_PADDING : 0
    }

    function ot(tt) {
      return "rank" === tt.kind ? Kt.DEFAULT_FONT_SIZE : tt.size
    }

    function rt(tt, jt, bt) {
      return "icon" === tt.kind ? tt.size : "rank" === tt.kind ? function(tt, jt) {
        const bt = jt.rankIcon(tt.rank.icon);
        return bt ? Wt * (bt.width / bt.height) : Wt
      }(tt, bt) + Kt.HORIZONTAL_PADDING : (bt.glyphsShown(tt.text), jt.font = Dt(tt.size), jt.measureText(tt.text).width)
    }

    function it(tt, jt, bt) {
      if (0 === tt.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let dt = 0;
      for (const Kt of tt) dt = Math.max(dt, ot(Kt));
      const qt = [];
      let Wt = nt(void 0, tt[0]);
      for (let Kt = 0; Kt < tt.length; Kt++) {
        const dt = Wt;
        Wt += rt(tt[Kt], jt, bt), Wt += nt(tt[Kt], tt[Kt + 1]), qt.push({
          x: dt,
          width: Wt - dt
        })
      }
      return {
        width: Wt,
        height: dt + Kt.VERTICAL_PADDING,
        sizes: qt
      }
    }

    function Rt(tt, jt, bt, dt, qt, Kt, Wt) {
      jt += nt(void 0, tt[0]);
      for (let Dt = 0; Dt < tt.length; Dt++) {
        const Qt = zt(tt[Dt], jt, bt, dt, qt, Kt, Wt);
        jt += 0 === Qt ? 0 : Qt + nt(tt[Dt], tt[Dt + 1])
      }
    }

    function zt(tt, jt, bt, dt, qt, Qt, Ct, Jt) {
      var Vt;
      if ("icon" === tt.kind) {
        const dt = Qt.iconImage(tt.icon);
        return dt && Ct.push({
          image: dt,
          x: jt,
          y: bt + Kt.VERTICAL_PADDING / 2,
          size: tt.size
        }), tt.size
      }
      if ("rank" === tt.kind) {
        const Dt = null !== Jt && void 0 !== Jt ? Jt : rt(tt, qt, Qt);
        return function(tt, jt, bt, dt, qt, Dt, Qt) {
          var Ct, Jt;
          const {
            rank: Vt
          } = tt;
          Dt.fillStyle = Vt.mainRGB, Dt.fillRect(jt, bt, dt, qt);
          const pt = Qt.rankIcon(Vt.icon);
          if (!pt) return;
          const It = Wt / pt.height,
            Tt = jt + (dt - pt.width * It) / 2,
            nt = bt + (qt - Wt) / 2,
            ot = new Path2D(pt.path),
            rt = Kt.TEXT_SHADOW_WIDTH,
            it = (null === (Ct = Vt.nameTag) || void 0 === Ct ? void 0 : Ct.iconShadowRGB) || "black";
          for (const Kt of [-1, 1])
            for (const tt of [-1, 1]) Bt(Dt, ot, Tt + rt * Kt, nt + rt * tt, It, it);
          Bt(Dt, ot, Tt, nt, It, (null === (Jt = Vt.nameTag) || void 0 === Jt ? void 0 : Jt.iconRGB) || "white")
        }(tt, jt, bt, Dt, dt, qt, Qt), Dt
      }
      if (0 === tt.text.length) return 0;
      const pt = Dt(tt.size);
      qt.font = pt;
      const It = null !== Jt && void 0 !== Jt ? Jt : qt.measureText(tt.text).width;
      return function(tt, jt, bt, dt, qt, Wt) {
        const Dt = Kt.TEXT_SHADOW_WIDTH;
        Wt.font = dt, Wt.fillStyle = "black";
        for (const Kt of [-1, 1])
          for (const dt of [-1, 1]) Wt.fillText(tt, jt + Dt * Kt, bt + Dt * dt);
        Wt.fillStyle = qt, Wt.fillText(tt, jt, bt)
      }(tt.text, jt, bt + dt - Kt.VERTICAL_PADDING + 5, pt, null !== (Vt = tt.colour) && void 0 !== Vt ? Vt : "white", qt), It
    }

    function lt(tt, jt) {
      for (const {
          image: bt,
          x: dt,
          y: qt,
          size: Kt
        }
        of tt) jt.imageSmoothingEnabled = !1, jt.drawImage(bt, dt, qt, Kt, Kt)
    }

    function Bt(tt, jt, bt, dt, qt, Kt) {
      tt.save(), tt.translate(bt, dt), tt.scale(qt, qt), tt.fillStyle = Kt, tt.fill(jt), tt.restore()
    }
  },
  37697: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => kt,
      h: () => bj,
      k: () => Xt,
      m: () => Ft,
      o: () => yt,
      s: () => Lt,
      t: () => Kj,
      x: () => Et,
      A: () => ut
    });
    var dt = bt(5224),
      qt = bt(5251),
      Kt = bt(35472),
      Wt = bt(4507),
      Dt = bt(4504),
      Qt = bt(1452),
      Ct = bt(37613),
      Jt = bt(75),
      Vt = bt(1290),
      pt = bt(37638),
      It = bt(37701),
      Tt = bt(37707),
      nt = bt(9289),
      ot = bt(8702),
      rt = bt(8882),
      it = bt(9007),
      Rt = bt(9159),
      zt = bt(9176);
    const lt = {
      youtube: nt.h,
      "person-military-pointing": ot.i,
      sparkle: rt.h,
      user: it.i,
      wrench: Rt.f,
      zap: zt.g,
      ...pt.c
    };

    function Bt(tt) {
      const [jt, bt, , , dt] = tt.icon;
      return {
        width: jt,
        height: bt,
        path: "string" === typeof dt ? dt : dt.join(" ")
      }
    }
    const Yt = new Map(Object.entries(lt).map((tt => {
      let [jt, bt] = tt;
      return [jt, Bt(bt)]
    })));
    let Nt = !1;
    const vt = new Set;
    var Ot = bt(37713);
    const St = "Jetbrains Mono",
      Mt = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Ht = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function ct(tt) {
      return tt.split(",").map((tt => {
        const [jt, bt = jt] = tt.slice(2).split("-");
        return [parseInt(jt, 16), parseInt(bt, 16)]
      }))
    }
    const st = {
        latin: ct(Mt),
        rest: ct(Ht)
      },
      mt = new RegExp(`[${st.rest.map((tt=>{let[jt,bt]=tt;return`\\u{${jt.toString(16)}}-\\u{${bt.toString(16)}}`})).join("")}]`, "u");

    function et(tt) {
      return jt => {
        console.warn(`[bloxd-wasm-client] the text font's ${tt} file did not load`, jt)
      }
    }
    const Ut = 397,
      Gt = 1,
      xt = {
        translate: tt => [tt],
        keyBindingText: tt => tt,
        isFriend: () => !1,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let ht = null,
      Zt = 0,
      Pt = "none";

    function ut() {
      return Zt
    }
    const gt = new Set;

    function Xt(tt) {
      return gt.add(tt), () => {
        gt.delete(tt)
      }
    }

    function Et() {
      Zt++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? Pt = "all" : "none" === Pt && (Pt = "notBoards");
      for (const tt of gt) tt()
    }(0, pt.n)((() => {
      Et(!1)
    })), (0, Qt.y)((() => {
      (function() {
        const tt = Nt;
        return Nt = !1, tt
      })() && Et(!1)
    }));
    const Ft = new class {
      constructor(tt) {
        this.loaded = tt, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(St, `url(${(0,Ot.g)()}) format("woff2")`, {
            unicodeRange: Mt
          }).load().then((tt => {
            document.fonts.add(tt), this.loaded()
          }), et("Latin"));
          const tt = new FontFace(St, `url(${(0,Ot.h)()}) format("woff2")`, {
            unicodeRange: Ht,
            display: "swap"
          });
          document.fonts.add(tt), tt.loaded.then((() => {
            this.loaded()
          }), et("rest")), this.rest = tt, this.restWanted && tt.load()
        }
        return this.latin
      }
      loadRest() {
        var tt;
        this.restWanted || (this.restWanted = !0, null === (tt = this.rest) || void 0 === tt || tt.load())
      }
      async untilLoadedFor(tt) {
        await this.load(), this.loadFor(tt), await document.fonts.load(`16px '${St}'`, tt).catch((jt => {
          console.warn("[bloxd-wasm-client] the text font did not load for", tt, jt)
        }))
      }
      loadFor(tt) {
        !this.restWanted && mt.test(tt) && this.loadRest()
      }
    }(Et);

    function yt(tt) {
      Object.assign(xt, tt), xt.loadsFontRest && Ft.loadRest(), Et(!1)
    }

    function Lt(tt) {
      tt !== ht && (ht = tt, Et())
    }

    function kt(tt) {
      if ("none" === Pt || null === tt) return;
      tt(Ut, "all" === Pt ? 0 : Gt, new Uint8Array(0)) && (Pt = "none")
    }
    const ft = new Map,
      wt = new Map;

    function At(tt, jt, bt) {
      var dt;
      const qt = bt ? `${tt}#${bt.join(",")}` : tt,
        Kt = ft.get(qt);
      if (Kt) return Kt.image;
      const Wt = {
        image: null !== (dt = wt.get(qt)) && void 0 !== dt ? dt : null
      };
      return ft.set(qt, Wt), jt().then((async tt => {
        if (null === tt) return null;
        const jt = new Image;
        jt.crossOrigin = "anonymous", jt.src = tt, await jt.decode();
        const dt = await createImageBitmap(jt);
        if (!bt) return dt;
        try {
          return function(tt, jt) {
            let [bt, dt, qt] = jt;
            const Kt = (0, Ct.h)(tt.width, tt.height),
              {
                canvas: Wt
              } = Kt;
            return Kt.drawImage(tt, 0, 0), Kt.globalCompositeOperation = "multiply", Kt.fillStyle = `rgb(${bt}, ${dt}, ${qt})`, Kt.fillRect(0, 0, Wt.width, Wt.height), Kt.globalCompositeOperation = "destination-in", Kt.drawImage(tt, 0, 0), Wt
          }(dt, bt)
        } finally {
          dt.close()
        }
      })).then((tt => {
        ft.get(qt) === Wt && wt.delete(qt), tt !== Wt.image && (Wt.image = tt, Et(!1))
      }), (jt => {
        console.warn(`[bloxd-wasm-client] text icon ${tt} did not load`, jt), ft.get(qt) === Wt && (ft.delete(qt), wt.delete(qt), null !== Wt.image && Et(!1))
      })), Wt.image
    }(0, It.b)((() => {
      wt.clear();
      for (const [tt, {
          image: jt
        }] of ft) null !== jt && wt.set(tt, jt);
      ft.clear(), Et(!1)
    }));
    const tj = new Set(dt.e),
      jj = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function bj() {
      (0, Tt.d)().catch((() => {}))
    }

    function dj(tt) {
      return tj.has(tt) ? At(`icon:${tt}`, (async () => {
        var jt, bt;
        return null !== (jt = null === (bt = (0, It.e)()) || void 0 === bt ? void 0 : bt.textureUrl(tt)) && void 0 !== jt ? jt : (await (0, Tt.b)()).ingameIconUrl(tt)
      })) : null
    }
    let qj = "unasked";
    const Kj = {
      get canSeeRealPlayerNames() {
        return Jt.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Jt.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return ht
      },
      shownPlayerName: tt => (0, Vt.g)(tt, xt.hiddenNames),
      translate: (tt, jt) => {
        const bt = "object" === typeof jt && null !== jt ? jt : void 0;
        return xt.translate(tt, (0, Vt.h)(bt, xt.hiddenNames))
      },
      keyBindingText: tt => xt.keyBindingText(tt),
      isFriend: tt => xt.isFriend(tt, xt.hiddenNames),
      iconImage: function(tt) {
        if (tj.has(tt)) return dj(tt);
        if ("unasked" === qj && (qj = "loading", (0, Dt.e)().then((() => {
            qj = "in", Et(!1)
          }), (tt => {
            qj = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", tt)
          }))), "in" !== qj) return null;
        const jt = (0, Wt.b)(tt),
          bt = void 0 === jt ? void 0 : (0, Kt.itemTypeNameOf)(jt);
        if ("Gun" === bt) return null;
        const dt = (0, Dt.b)(tt),
          Qt = void 0 !== bt && jj.has(bt);
        if (Qt && void 0 === dt) return null;
        const Ct = void 0 !== jt && "GrayscaleArmour" === (0, Kt.itemTypeOf)(jt) || Object.hasOwn(qt.e, tt),
          Jt = null !== dt && void 0 !== dt ? dt : tt;
        return At(Qt ? `block:${Jt}` : `item:${Jt}`, (async () => {
          var tt, jt;
          const bt = (0, It.e)(),
            dt = await (0, Tt.d)();
          return null !== (tt = null !== (jt = null === bt || void 0 === bt ? void 0 : bt.textureUrl(Jt)) && void 0 !== jt ? jt : dt.itemSpriteUrl(Jt)) && void 0 !== tt ? tt : Qt ? null : dt.notFoundUrl()
        }), Ct ? (0, qt.f)(tt) : void 0)
      },
      effectImage: dj,
      rankIcon: function(tt) {
        const jt = Yt.get(tt);
        if (jt) return jt;
        const bt = (0, Qt.i)(tt, (0, Qt.n)(tt));
        if (!bt) return (0, Qt.m)("brands") && (0, Qt.m)("solid") ? vt.has(tt) || (vt.add(tt), console.warn(`[bloxd-wasm-client] unknown rank icon "${tt}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : Nt = !0, null;
        const dt = Bt(bt);
        return Yt.set(tt, dt), dt
      },
      glyphsShown: tt => {
        Ft.loadFor(tt)
      }
    }
  },
  37713: (tt, jt, bt) => {
    function dt() {
      return bt(37717)
    }

    function qt() {
      return bt(37725)
    }

    function Kt(tt) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(tt)
    }
    bt.d(jt, {
      e: () => Kt,
      g: () => dt,
      h: () => qt
    })
  },
  37717: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  37725: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);