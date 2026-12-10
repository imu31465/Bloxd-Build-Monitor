export const id = 277;
export const ids = [277];
export const modules = {
  42441: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      openMobLineupPreview: () => Mf,
      openMobPreview: () => xf,
      openPetPreview: () => Wf
    });
    var bf = If(41153),
      ef = If(41432),
      Lf = If(42449),
      nf = If(41721),
      Ef = If(41730),
      af = If(41605),
      df = If(42459),
      sf = If(43356),
      Df = If(43364),
      zf = If(40236),
      uf = If(42467),
      Xf = If(42488),
      of = If(42506),
      Cf = If(42509),
      wf = If(42619),
      Uf = If(42522),
      Jf = If(3082),
      rf = If(43367),
      Tf = If(3019);
    const Of = new Map;

    function kf(ff, tf) {
      const If = function(ff) {
        return ff.flatMap((ff => {
          var tf;
          let [If, bf] = ff;
          const ef = void 0 === bf || null === (tf = (0, Tf.i)(If, bf)) || void 0 === tf ? void 0 : tf.attachments;
          return null !== ef && void 0 !== ef ? ef : []
        }))
      }(tf).map((tf => function(ff, tf) {
        const {
          modelGlb: If,
          texture: bf
        } = tf, ef = (0, wf.f)(tf), Lf = `${(0,Uf.j)(If,bf)}|${ef.keepTransforms}`;
        let nf = Of.get(Lf);
        return nf || (nf = (0, rf.c)(ff, If, bf, ef).then(rf.e, (ff => {
          throw Of.delete(Lf), ff
        })), Of.set(Lf, nf)), nf
      }(ff, tf).then((ff => ({
        attachment: tf,
        nodes: ff
      })), (ff => (console.error(`Mob preview: could not load ${tf.modelGlb}`, ff), null)))));
      return Promise.all(If).then((ff => ff.filter((ff => null !== ff))))
    }
    var Kf = If(6431),
      lf = If(42967),
      Bf = If(42905),
      Qf = If(42969),
      Yf = If(42890);
    If(43376), If(41785), If(43381);
    const Af = Math.PI - Math.PI / 16,
      Sf = 6,
      Vf = Math.PI / 4;
    let jf = null;
    const Rf = {},
      Pf = new Map;

    function yf() {
      if (null !== jf) return jf;
      const ff = document.createElement("canvas");
      ff.classList.add("MobPreviewCanvas");
      const tf = new bf.d(ff, !0, {
        preserveDrawingBuffer: !0
      });
      tf.Kx = (0, Jf.i)().Hs.engine.Kx;
      const If = new ef.d(tf);
      If.clearColor = new nf.g(0, 0, 0, 0), If.ambientColor = new nf.e(1, 1, 1);
      const df = new Lf.b("Lz", Math.PI / 2, Math.PI / 2, 1, Ef.n.Zero(), If),
        sf = new af.c("light", new Ef.n(-.1, 1, -.3), If);
      return sf.diffuse = new nf.e(1, 1, 1), sf.specular = new nf.e(1, 1, 1), sf.groundColor = new nf.e(.5, .5, .5), If.onBeforeCameraRenderObservable.add((() => {
        const ff = (0, Jf.i)();
        ff.fD && ff.Hs.Cx.flushWithoutCulling()
      })), jf = {
        engine: tf,
        ED: If,
        canvas: ff,
        camera: df
      }, jf
    }

    function mf(ff) {
      return Rf[ff] ??= (0, Cf.m)(ff, yf().ED, !0).catch((tf => {
        throw delete Rf[ff], tf
      })), Rf[ff]
    }

    function hf(ff) {
      let tf = Pf.get(ff);
      return tf || (tf = Qf.v[ff].loadModel(yf().ED, !1).then((ff => (ff.XT(!1), ff)), (tf => {
        throw Pf.delete(ff), tf
      })), Pf.set(ff, tf)), tf
    }

    function vf(ff) {
      var tf, If, bf;
      let {
        mobType: ef,
        variation: Lf,
        animation: nf
      } = ff, af = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, wf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Tf = arguments.length > 3 ? arguments[3] : void 0;
      const Of = null !== (tf = null === af || void 0 === af ? void 0 : af.size) && void 0 !== tf ? tf : 1,
        Sf = null !== (If = null === af || void 0 === af ? void 0 : af.cosmetics) && void 0 !== If ? If : [],
        Vf = null !== (bf = null === af || void 0 === af ? void 0 : af.Gk) && void 0 !== bf ? bf : null;
      let jf = !1,
        Rf = null,
        Pf = null;
      const {
        engine: vf,
        ED: Nf
      } = yf(), Gf = Nf.onBeforeRenderObservable.add((() => {
        var ff;
        null === (ff = Pf) || void 0 === ff || ff.render(vf.getDeltaTime())
      })), Zf = null === Vf ? null : hf(Vf).catch((ff => (console.error(`Mob preview: could not load ${Vf}`, ff), null)));
      return Promise.all([mf(ef), Zf, kf(yf().ED, Sf)]).then((ff => {
        var tf, If, bf, kf;
        let [mf, hf, vf] = ff;
        if (jf) return;
        const Nf = (0, Jf.i)().Hs.Cx,
          {
            hitBoxDimensions: Gf
          } = (0, sf.b)(ef),
          Zf = Kf.d / Math.max(Gf.height, Gf.width);
        if (Rf = (0, Cf.g)(ef, Zf * Of, !0, !0), Nf.setPosition(Rf, wf, -Gf.height * Zf / 2 + (null !== (tf = null === af || void 0 === af ? void 0 : af.lift) && void 0 !== tf ? tf : 0) * Kf.f, 0), Nf.setRotationEulerY(Rf, Af), mf.meshApi instanceof Bf.c && Sf.length > 0) {
          for (const [ff, tf] of Sf) mf.meshApi.updatePlayerCosmetic(null, Rf, ff, tf, !0);
          ! function(ff, tf) {
            const If = (0, Jf.i)().Hs.Cx;
            for (const {
                attachment: Lf,
                nodes: nf
              }
              of ff) {
              const ff = nf.get(Lf.modelNode);
              if (!ff) {
                console.error(`Mob preview: attachment node ${Lf.modelNode} not found in ${Lf.modelGlb}`);
                continue
              }
              let Ef = null;
              try {
                Ef = (0, Uf.c)(ff, `${ff.name}Worn`), (0, rf.j)(Ef, Lf, If, tf)
              } catch (ef) {
                var bf;
                console.error(`Mob preview: could not wear ${Lf.modelNode} of ${Lf.modelGlb}`, ef), null === (bf = Ef) || void 0 === bf || bf.dispose()
              }
            }
          }(vf, Rf)
        } else mf.meshApi.updateVariation(Rf, ef, null !== Lf && void 0 !== Lf ? Lf : "default");
        null !== Vf && null !== hf && function(ff, tf, If, bf) {
          var ef;
          const Lf = Qf.v[ff],
            nf = (0, Xf.m)();
          (0, Xf.g)(Lf, null === (ef = (0, lf.b)(If).meshMetadata.heldItemPositionParams) || void 0 === ef ? void 0 : ef.itemOffset, nf);
          const af = Yf.c * nf.ps.y,
            sf = nf.usesQuaternion ? nf.quaternion : Ef.i.FromEulerVector(nf.rotation),
            Df = new df.e(`${tf.name}Hand`, yf().ED);
          Df.position.Bx((0, of.c)(nf.position, sf, af, Lf.heldModelOffsetY())), Df.rotationQuaternion = sf, Df.ps.set(nf.ps.x, af, nf.ps.z), tf.clone(`${tf.name}Held`, Df).XT(!0);
          const zf = (0, Jf.i)().Hs.Cx;
          zf.attachTransformNode(Df, bf, zf.getNamedNode(bf, "ArmRightMesh"))
        }(Vf, hf, ef, Rf), Nf.set(Rf, "aOpacity", 1);
        const xf = null !== (If = (0, lf.b)(ef).meshMetadata.lifeformTypeForModelOverride) && void 0 !== If ? If : ef;
        Pf = new uf.b, Pf.thinInstMgr = Nf, Pf.Ix = Rf, Pf.vx = Nf.Ey(Rf, 0), Pf.modelLifeformType = xf, Pf.nodeNameAliases = null !== (bf = null === (kf = (0, Df.d)(xf)) || void 0 === kf ? void 0 : kf.nodeNameAliases) && void 0 !== bf ? bf : null, Pf.startAnimation(nf, zf.g.Movement), null === Tf || void 0 === Tf || Tf()
      })).catch((ff => {
        console.error(`Mob preview: could not load ${ef}`, ff)
      })), () => {
        jf = !0, Nf.onBeforeRenderObservable.remove(Gf), null !== Rf && (0, Jf.i)().Hs.Cx.delete(Rf)
      }
    }

    function Nf(ff) {
      let {
        mobType: tf,
        variation: If,
        metaInfo: bf,
        tamed: ef
      } = ff, Lf = !1, nf = null, Ef = 0;
      const af = (0, Jf.i)(),
        df = af.Hs.Cx,
        sf = ff => {
          Ef += Vf * (ff / 1e3) % (2 * Math.PI), df.setRotationEulerY(nf, Ef)
        };
      return mf(tf).then((ff => {
        if (Lf) return;
        nf = (0, Cf.g)(tf, Sf, !0, !0), df.setPosition(nf, 0, -Sf, 0), ff.meshApi.updateVariation(nf, tf, If);
        const Ef = {
          wool: "Sheared" !== bf,
          saddle: "Saddled" === bf,
          antlers: "Antlers" === bf,
          collar: ef
        };
        for (const [tf, If] of Object.entries(Ef)) df.hasGroup(nf, tf) && ff.meshApi.setMeshGroupVisibility(nf, tf, If);
        df.set(nf, "aOpacity", 1), af.on("renderTickBegin", sf)
      })).catch((ff => {
        console.error(`Pet preview: could not load ${tf}`, ff)
      })), () => {
        Lf = !0, af.off("renderTickBegin", sf), null !== nf && df.delete(nf)
      }
    }
    class Gf {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = tf, this.remove = null;
        const {
          engine: bf,
          ED: ef,
          canvas: Lf,
          camera: nf
        } = yf();
        ff.appendChild(Lf), nf.fov = If, nf.radius = Kf.f / (2 * Math.tan(If / 2)), bf.resize(), bf.runRenderLoop((() => {
          ef.render()
        }))
      }
      show(ff) {
        var tf;
        null === (tf = this.remove) || void 0 === tf || tf.call(this), this.remove = this.place(ff)
      }
      resize(ff, tf) {
        const {
          engine: If,
          canvas: bf
        } = yf();
        bf.width = ff, bf.height = tf, If.resize()
      }
      close() {
        var ff;
        yf().engine.stopRenderLoop(), null === (ff = this.remove) || void 0 === ff || ff.call(this), this.remove = null
      }
    }
    class Zf {
      constructor(ff) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new Gf(ff, (() => () => {}), .3)
      }
      show(ff) {
        ff.figures !== this.view.figures && this.preload(ff.figures), this.view = ff, this.place()
      }
      resize(ff, tf) {
        this.preview.resize(ff, tf), this.aspect = ff / tf, this.place()
      }
      close() {
        this.preview.close();
        for (const ff of this.placed) null === ff || void 0 === ff || ff.remove();
        this.placed = [], this.drawnView = null
      }
      preload(ff) {
        const tf = () => {};
        mf("NPC").catch(tf);
        for (const {
            Gk: If,
            cosmetics: bf
          }
          of ff) null !== If && hf(If).catch(tf), kf(yf().ED, bf).catch(tf)
      }
      place() {
        const {
          figures: ff,
          shown: tf
        } = this.view, If = ff.map(((If, bf) => {
          var ef;
          const Lf = null !== (ef = this.placed[bf]) && void 0 !== ef ? ef : null;
          if (!tf[bf]) return null === Lf || void 0 === Lf || Lf.remove(), null;
          const nf = (Ef = (bf + .5) / ff.length, af = this.aspect, (.5 - Ef) * Kf.f * af);
          var Ef, af;
          if (null !== Lf && Lf.figure === If && Lf.x === nf) return Lf;
          null === Lf || void 0 === Lf || Lf.remove();
          const df = {
            figure: If,
            x: nf,
            placed: !1,
            remove: () => {}
          };
          return df.remove = function(ff, tf, If) {
            return vf({
              mobType: "NPC",
              variation: null,
              animation: ff.animation
            }, ff, tf, If)
          }(If, nf, (() => {
            df.placed = !0, this.checkDrawn()
          })), df
        }));
        for (const bf of this.placed.slice(ff.length)) null === bf || void 0 === bf || bf.remove();
        this.placed = If, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: ff
        } = this;
        this.placed.every(((tf, If) => !ff.shown[If] || !0 === (null === tf || void 0 === tf ? void 0 : tf.placed))) && this.drawnView !== ff && (this.drawnView = ff, yf().ED.onAfterRenderObservable.addOnce((() => {
          var tf;
          this.view === ff && this.drawnView === ff && (null === (tf = ff.onDrawn) || void 0 === tf || tf.call(ff))
        })))
      }
    }

    function xf(ff) {
      return new Gf(ff, vf)
    }

    function Mf(ff) {
      return new Zf(ff)
    }

    function Wf(ff) {
      return new Gf(ff, Nf)
    }
  },
  39732: (ff, tf, If) => {
    function bf(ff) {
      let tf = Lf[ff];
      const If = ff.split(" ");
      if (If.splice(If.length - 2, 2), If.length > 0) {
        const ff = If.join(" "),
          bf = ef[ff];
        bf && (tf = bf)
      }
      return tf
    }
    If.d(tf, {
      d: () => Lf,
      f: () => bf
    });
    const ef = {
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
      Lf = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);