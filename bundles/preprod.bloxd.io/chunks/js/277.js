export const id = 277;
export const ids = [277];
export const modules = {
  42472: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      openMobLineupPreview: () => Hr,
      openMobPreview: () => qr,
      openPetPreview: () => ur
    });
    var mr = or(41195),
      xr = or(41502),
      Vr = or(42477),
      Zr = or(41782),
      dr = or(41790),
      Rr = or(41660),
      gr = or(42484),
      Xr = or(43342),
      nr = or(43349),
      Sr = or(40212),
      Er = or(42486),
      Br = or(42500),
      Nr = or(42508),
      Ur = or(42513),
      zr = or(42648),
      Dr = or(42527),
      pr = or(3030),
      Kr = or(43357),
      Lr = or(2950);
    const lr = new Map;

    function Qr(rr, Wr) {
      const or = function(rr) {
        return rr.flatMap((rr => {
          var Wr;
          let [or, mr] = rr;
          const xr = void 0 === mr || null === (Wr = (0, Lr.m)(or, mr)) || void 0 === Wr ? void 0 : Wr.attachments;
          return null !== xr && void 0 !== xr ? xr : []
        }))
      }(Wr).map((Wr => function(rr, Wr) {
        const {
          modelGlb: or,
          texture: mr
        } = Wr, xr = (0, zr.h)(Wr), Vr = `${(0,Dr.f)(or,mr)}|${xr.keepTransforms}`;
        let Zr = lr.get(Vr);
        return Zr || (Zr = (0, Kr.g)(rr, or, mr, xr).then(Kr.h, (rr => {
          throw lr.delete(Vr), rr
        })), lr.set(Vr, Zr)), Zr
      }(rr, Wr).then((rr => ({
        attachment: Wr,
        nodes: rr
      })), (rr => (console.error(`Mob preview: could not load ${Wr.modelGlb}`, rr), null)))));
      return Promise.all(or).then((rr => rr.filter((rr => null !== rr))))
    }
    var Fr = or(6408),
      ar = or(42966),
      Cr = or(42914),
      Ar = or(42969),
      fr = or(42895);
    or(43359), or(41844), or(43366);
    const wr = Math.PI - Math.PI / 16,
      Or = 6,
      kr = Math.PI / 4;
    let hr = null;
    const cr = {},
      br = new Map;

    function Gr() {
      if (null !== hr) return hr;
      const rr = document.createElement("canvas");
      rr.classList.add("MobPreviewCanvas");
      const Wr = new mr.e(rr, !0, {
        preserveDrawingBuffer: !0
      });
      Wr.K4 = (0, pr.f)().Yn.engine.K4;
      const or = new xr.e(Wr);
      or.clearColor = new Zr.f(0, 0, 0, 0), or.ambientColor = new Zr.d(1, 1, 1);
      const gr = new Vr.b("XE", Math.PI / 2, Math.PI / 2, 1, dr.l.Zero(), or),
        Xr = new Rr.c("light", new dr.l(-.1, 1, -.3), or);
      return Xr.diffuse = new Zr.d(1, 1, 1), Xr.specular = new Zr.d(1, 1, 1), Xr.groundColor = new Zr.d(.5, .5, .5), or.onBeforeCameraRenderObservable.add((() => {
        const rr = (0, pr.f)();
        rr.sn && rr.Yn.o4.flushWithoutCulling()
      })), hr = {
        engine: Wr,
        xx: or,
        canvas: rr,
        camera: gr
      }, hr
    }

    function tr(rr) {
      return cr[rr] ??= (0, Ur.l)(rr, Gr().xx, !0).catch((Wr => {
        throw delete cr[rr], Wr
      })), cr[rr]
    }

    function er(rr) {
      let Wr = br.get(rr);
      return Wr || (Wr = Ar.n[rr].loadModel(Gr().xx, !1).then((rr => (rr.YF(!1), rr)), (Wr => {
        throw br.delete(rr), Wr
      })), br.set(rr, Wr)), Wr
    }

    function Ir(rr) {
      var Wr, or, mr;
      let {
        mobType: xr,
        variation: Vr,
        animation: Zr
      } = rr, Rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, zr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Lr = arguments.length > 3 ? arguments[3] : void 0;
      const lr = null !== (Wr = null === Rr || void 0 === Rr ? void 0 : Rr.size) && void 0 !== Wr ? Wr : 1,
        Or = null !== (or = null === Rr || void 0 === Rr ? void 0 : Rr.cosmetics) && void 0 !== or ? or : [],
        kr = null !== (mr = null === Rr || void 0 === Rr ? void 0 : Rr.eC) && void 0 !== mr ? mr : null;
      let hr = !1,
        cr = null,
        br = null;
      const {
        engine: Ir,
        xx: vr
      } = Gr(), Mr = vr.onBeforeRenderObservable.add((() => {
        var rr;
        null === (rr = br) || void 0 === rr || rr.render(Ir.getDeltaTime())
      })), Jr = null === kr ? null : er(kr).catch((rr => (console.error(`Mob preview: could not load ${kr}`, rr), null)));
      return Promise.all([tr(xr), Jr, Qr(Gr().xx, Or)]).then((rr => {
        var Wr, or, mr, Qr;
        let [tr, er, Ir] = rr;
        if (hr) return;
        const vr = (0, pr.f)().Yn.o4,
          {
            hitBoxDimensions: Mr
          } = (0, Xr.d)(xr),
          Jr = Fr.b / Math.max(Mr.height, Mr.width);
        if (cr = (0, Ur.e)(xr, Jr * lr, !0, !0), vr.setPosition(cr, zr, -Mr.height * Jr / 2 + (null !== (Wr = null === Rr || void 0 === Rr ? void 0 : Rr.lift) && void 0 !== Wr ? Wr : 0) * Fr.c, 0), vr.setRotationEulerY(cr, wr), tr.meshApi instanceof Cr.d && Or.length > 0) {
          for (const [rr, Wr] of Or) tr.meshApi.updatePlayerCosmetic(null, cr, rr, Wr, !0);
          ! function(rr, Wr) {
            const or = (0, pr.f)().Yn.o4;
            for (const {
                attachment: Vr,
                nodes: Zr
              }
              of rr) {
              const rr = Zr.get(Vr.modelNode);
              if (!rr) {
                console.error(`Mob preview: attachment node ${Vr.modelNode} not found in ${Vr.modelGlb}`);
                continue
              }
              let dr = null;
              try {
                dr = (0, Dr.d)(rr, `${rr.name}Worn`), (0, Kr.l)(dr, Vr, or, Wr)
              } catch (xr) {
                var mr;
                console.error(`Mob preview: could not wear ${Vr.modelNode} of ${Vr.modelGlb}`, xr), null === (mr = dr) || void 0 === mr || mr.dispose()
              }
            }
          }(Ir, cr)
        } else tr.meshApi.updateVariation(cr, xr, null !== Vr && void 0 !== Vr ? Vr : "default");
        null !== kr && null !== er && function(rr, Wr, or, mr) {
          var xr;
          const Vr = Ar.n[rr],
            Zr = (0, Br.h)();
          (0, Br.d)(Vr, null === (xr = (0, ar.c)(or).meshMetadata.heldItemPositionParams) || void 0 === xr ? void 0 : xr.itemOffset, Zr);
          const Rr = fr.e * Zr.un.y,
            Xr = Zr.usesQuaternion ? Zr.quaternion : dr.f.FromEulerVector(Zr.rotation),
            nr = new gr.b(`${Wr.name}Hand`, Gr().xx);
          nr.position.f4((0, Nr.d)(Zr.position, Xr, Rr, Vr.heldModelOffsetY())), nr.rotationQuaternion = Xr, nr.un.set(Zr.un.x, Rr, Zr.un.z), Wr.clone(`${Wr.name}Held`, nr).YF(!0);
          const Sr = (0, pr.f)().Yn.o4;
          Sr.attachTransformNode(nr, mr, Sr.getNamedNode(mr, "ArmRightMesh"))
        }(kr, er, xr, cr), vr.set(cr, "aOpacity", 1);
        const qr = null !== (or = (0, ar.c)(xr).meshMetadata.lifeformTypeForModelOverride) && void 0 !== or ? or : xr;
        br = new Er.b, br.thinInstMgr = vr, br.u6 = cr, br.O4 = vr.RH(cr, 0), br.modelLifeformType = qr, br.nodeNameAliases = null !== (mr = null === (Qr = (0, nr.c)(qr)) || void 0 === Qr ? void 0 : Qr.nodeNameAliases) && void 0 !== mr ? mr : null, br.startAnimation(Zr, Sr.g.Movement), null === Lr || void 0 === Lr || Lr()
      })).catch((rr => {
        console.error(`Mob preview: could not load ${xr}`, rr)
      })), () => {
        hr = !0, vr.onBeforeRenderObservable.remove(Mr), null !== cr && (0, pr.f)().Yn.o4.delete(cr)
      }
    }

    function vr(rr) {
      let {
        mobType: Wr,
        variation: or,
        metaInfo: mr,
        tamed: xr
      } = rr, Vr = !1, Zr = null, dr = 0;
      const Rr = (0, pr.f)(),
        gr = Rr.Yn.o4,
        Xr = rr => {
          dr += kr * (rr / 1e3) % (2 * Math.PI), gr.setRotationEulerY(Zr, dr)
        };
      return tr(Wr).then((rr => {
        if (Vr) return;
        Zr = (0, Ur.e)(Wr, Or, !0, !0), gr.setPosition(Zr, 0, -Or, 0), rr.meshApi.updateVariation(Zr, Wr, or);
        const dr = {
          wool: "Sheared" !== mr,
          saddle: "Saddled" === mr,
          antlers: "Antlers" === mr,
          collar: xr
        };
        for (const [Wr, or] of Object.entries(dr)) gr.hasGroup(Zr, Wr) && rr.meshApi.setMeshGroupVisibility(Zr, Wr, or);
        gr.set(Zr, "aOpacity", 1), Rr.on("renderTickBegin", Xr)
      })).catch((rr => {
        console.error(`Pet preview: could not load ${Wr}`, rr)
      })), () => {
        Vr = !0, Rr.off("renderTickBegin", Xr), null !== Zr && gr.delete(Zr)
      }
    }
    class Mr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = Wr, this.remove = null;
        const {
          engine: mr,
          xx: xr,
          canvas: Vr,
          camera: Zr
        } = Gr();
        rr.appendChild(Vr), Zr.fov = or, Zr.radius = Fr.c / (2 * Math.tan(or / 2)), mr.resize(), mr.runRenderLoop((() => {
          xr.render()
        }))
      }
      show(rr) {
        var Wr;
        null === (Wr = this.remove) || void 0 === Wr || Wr.call(this), this.remove = this.place(rr)
      }
      resize(rr, Wr) {
        const {
          engine: or,
          canvas: mr
        } = Gr();
        mr.width = rr, mr.height = Wr, or.resize()
      }
      close() {
        var rr;
        Gr().engine.stopRenderLoop(), null === (rr = this.remove) || void 0 === rr || rr.call(this), this.remove = null
      }
    }
    class Jr {
      constructor(rr) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new Mr(rr, (() => () => {}), .3)
      }
      show(rr) {
        rr.figures !== this.view.figures && this.preload(rr.figures), this.view = rr, this.place()
      }
      resize(rr, Wr) {
        this.preview.resize(rr, Wr), this.aspect = rr / Wr, this.place()
      }
      close() {
        this.preview.close();
        for (const rr of this.placed) null === rr || void 0 === rr || rr.remove();
        this.placed = [], this.drawnView = null
      }
      preload(rr) {
        const Wr = () => {};
        tr("NPC").catch(Wr);
        for (const {
            eC: or,
            cosmetics: mr
          }
          of rr) null !== or && er(or).catch(Wr), Qr(Gr().xx, mr).catch(Wr)
      }
      place() {
        const {
          figures: rr,
          shown: Wr
        } = this.view, or = rr.map(((or, mr) => {
          var xr;
          const Vr = null !== (xr = this.placed[mr]) && void 0 !== xr ? xr : null;
          if (!Wr[mr]) return null === Vr || void 0 === Vr || Vr.remove(), null;
          const Zr = (dr = (mr + .5) / rr.length, Rr = this.aspect, (.5 - dr) * Fr.c * Rr);
          var dr, Rr;
          if (null !== Vr && Vr.figure === or && Vr.x === Zr) return Vr;
          null === Vr || void 0 === Vr || Vr.remove();
          const gr = {
            figure: or,
            x: Zr,
            placed: !1,
            remove: () => {}
          };
          return gr.remove = function(rr, Wr, or) {
            return Ir({
              mobType: "NPC",
              variation: null,
              animation: rr.animation
            }, rr, Wr, or)
          }(or, Zr, (() => {
            gr.placed = !0, this.checkDrawn()
          })), gr
        }));
        for (const mr of this.placed.slice(rr.length)) null === mr || void 0 === mr || mr.remove();
        this.placed = or, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: rr
        } = this;
        this.placed.every(((Wr, or) => !rr.shown[or] || !0 === (null === Wr || void 0 === Wr ? void 0 : Wr.placed))) && this.drawnView !== rr && (this.drawnView = rr, Gr().xx.onAfterRenderObservable.addOnce((() => {
          var Wr;
          this.view === rr && this.drawnView === rr && (null === (Wr = rr.onDrawn) || void 0 === Wr || Wr.call(rr))
        })))
      }
    }

    function qr(rr) {
      return new Mr(rr, Ir)
    }

    function Hr(rr) {
      return new Jr(rr)
    }

    function ur(rr) {
      return new Mr(rr, vr)
    }
  },
  39720: (rr, Wr, or) => {
    function mr(rr) {
      let Wr = Vr[rr];
      const or = rr.split(" ");
      if (or.splice(or.length - 2, 2), or.length > 0) {
        const rr = or.join(" "),
          mr = xr[rr];
        mr && (Wr = mr)
      }
      return Wr
    }
    or.d(Wr, {
      d: () => Vr,
      f: () => mr
    });
    const xr = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      Vr = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);