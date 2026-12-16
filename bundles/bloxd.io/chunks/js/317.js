export const id = 317;
export const ids = [317];
export const modules = {
  44683: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      openMobLineupPreview: () => Tw,
      openMobPreview: () => Ow,
      openPetPreview: () => Jw
    });
    var Fw = Uw(42901),
      Dw = Uw(43190),
      uw = Uw(44686),
      jw = Uw(43503),
      pw = Uw(43508),
      ow = Uw(43383),
      Lw = Uw(44694),
      Kw = Uw(45566),
      tw = Uw(45570),
      ew = Uw(41705),
      Qw = Uw(44698),
      hw = Uw(44712),
      Ew = Uw(44728),
      Zw = Uw(44733),
      gw = Uw(44879),
      Ww = Uw(44743),
      nw = Uw(3381),
      sw = Uw(45577),
      aw = Uw(3313);
    const Aw = new Map;

    function lw(ww, Pw) {
      const Uw = function(ww) {
        return ww.flatMap((ww => {
          var Pw;
          let [Uw, Fw] = ww;
          const Dw = void 0 === Fw || null === (Pw = (0, aw.n)(Uw, Fw)) || void 0 === Pw ? void 0 : Pw.attachments;
          return null !== Dw && void 0 !== Dw ? Dw : []
        }))
      }(Pw).map((Pw => function(ww, Pw) {
        const {
          modelGlb: Uw,
          texture: Fw
        } = Pw, Dw = (0, gw.f)(Pw), uw = `${(0,Ww.j)(Uw,Fw)}|${Dw.keepTransforms}`;
        let jw = Aw.get(uw);
        return jw || (jw = (0, sw.h)(ww, Uw, Fw, Dw).then(sw.j, (ww => {
          throw Aw.delete(uw), ww
        })), Aw.set(uw, jw)), jw
      }(ww, Pw).then((ww => ({
        attachment: Pw,
        nodes: ww
      })), (ww => (console.error(`Mob preview: could not load ${Pw.modelGlb}`, ww), null)))));
      return Promise.all(Uw).then((ww => ww.filter((ww => null !== ww))))
    }
    var dw = Uw(7189),
      Hw = Uw(45207),
      qw = Uw(45154),
      Mw = Uw(45216),
      mw = Uw(45139);
    Uw(45584), Uw(43580), Uw(45591);
    const fw = Math.PI - Math.PI / 16,
      Bw = 6,
      zw = Math.PI / 4;
    let Yw = null;
    const Sw = {},
      iw = new Map;

    function kw() {
      if (null !== Yw) return Yw;
      const ww = document.createElement("canvas");
      ww.classList.add("MobPreviewCanvas");
      const Pw = new Fw.d(ww, !0, {
        preserveDrawingBuffer: !0
      });
      Pw.RV = (0, nw.f)().vt.engine.RV;
      const Uw = new Dw.c(Pw);
      Uw.clearColor = new jw.i(0, 0, 0, 0), Uw.ambientColor = new jw.e(1, 1, 1);
      const Lw = new uw.e("Ve", Math.PI / 2, Math.PI / 2, 1, pw.m.Zero(), Uw),
        Kw = new ow.c("light", new pw.m(-.1, 1, -.3), Uw);
      return Kw.diffuse = new jw.e(1, 1, 1), Kw.specular = new jw.e(1, 1, 1), Kw.groundColor = new jw.e(.5, .5, .5), Uw.onBeforeCameraRenderObservable.add((() => {
        const ww = (0, nw.f)();
        ww.Ct && ww.vt.yV.flushWithoutCulling()
      })), Yw = {
        engine: Pw,
        OF: Uw,
        canvas: ww,
        camera: Lw
      }, Yw
    }

    function xw(ww) {
      return Sw[ww] ??= (0, Zw.o)(ww, kw().OF, !0).catch((Pw => {
        throw delete Sw[ww], Pw
      })), Sw[ww]
    }

    function Gw(ww) {
      let Pw = iw.get(ww);
      return Pw || (Pw = Mw.s[ww].loadModel(kw().OF, !1).then((ww => (ww.XM(!1), ww)), (Pw => {
        throw iw.delete(ww), Pw
      })), iw.set(ww, Pw)), Pw
    }

    function vw(ww) {
      var Pw, Uw, Fw;
      let {
        mobType: Dw,
        variation: uw,
        animation: jw
      } = ww, ow = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, gw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, aw = arguments.length > 3 ? arguments[3] : void 0;
      const Aw = null !== (Pw = null === ow || void 0 === ow ? void 0 : ow.size) && void 0 !== Pw ? Pw : 1,
        Bw = null !== (Uw = null === ow || void 0 === ow ? void 0 : ow.cosmetics) && void 0 !== Uw ? Uw : [],
        zw = null !== (Fw = null === ow || void 0 === ow ? void 0 : ow.YB) && void 0 !== Fw ? Fw : null;
      let Yw = !1,
        Sw = null,
        iw = null;
      const {
        engine: vw,
        OF: Cw
      } = kw(), yw = Cw.onBeforeRenderObservable.add((() => {
        var ww;
        null === (ww = iw) || void 0 === ww || ww.render(vw.getDeltaTime())
      })), Rw = null === zw ? null : Gw(zw).catch((ww => (console.error(`Mob preview: could not load ${zw}`, ww), null)));
      return Promise.all([xw(Dw), Rw, lw(kw().OF, Bw)]).then((ww => {
        var Pw, Uw, Fw, lw;
        let [xw, Gw, vw] = ww;
        if (Yw) return;
        const Cw = (0, nw.f)().vt.yV,
          {
            hitBoxDimensions: yw
          } = (0, Kw.d)(Dw),
          Rw = dw.c / Math.max(yw.height, yw.width);
        if (Sw = (0, Zw.g)(Dw, Rw * Aw, !0, !0), Cw.setPosition(Sw, gw, -yw.height * Rw / 2 + (null !== (Pw = null === ow || void 0 === ow ? void 0 : ow.lift) && void 0 !== Pw ? Pw : 0) * dw.d, 0), Cw.setRotationEulerY(Sw, fw), xw.meshApi instanceof qw.c && Bw.length > 0) {
          for (const [ww, Pw] of Bw) xw.meshApi.updatePlayerCosmetic(null, Sw, ww, Pw, !0);
          ! function(ww, Pw) {
            const Uw = (0, nw.f)().vt.yV;
            for (const {
                attachment: uw,
                nodes: jw
              }
              of ww) {
              const ww = jw.get(uw.modelNode);
              if (!ww) {
                console.error(`Mob preview: attachment node ${uw.modelNode} not found in ${uw.modelGlb}`);
                continue
              }
              let pw = null;
              try {
                pw = (0, Ww.b)(ww, `${ww.name}Worn`), (0, sw.m)(pw, uw, Uw, Pw)
              } catch (Dw) {
                var Fw;
                console.error(`Mob preview: could not wear ${uw.modelNode} of ${uw.modelGlb}`, Dw), null === (Fw = pw) || void 0 === Fw || Fw.dispose()
              }
            }
          }(vw, Sw)
        } else xw.meshApi.updateVariation(Sw, Dw, null !== uw && void 0 !== uw ? uw : "default");
        null !== zw && null !== Gw && function(ww, Pw, Uw, Fw) {
          var Dw;
          const uw = Mw.s[ww],
            jw = (0, hw.j)();
          (0, hw.e)(uw, null === (Dw = (0, Hw.c)(Uw).meshMetadata.heldItemPositionParams) || void 0 === Dw ? void 0 : Dw.itemOffset, jw);
          const ow = mw.b * jw.xt.y,
            Kw = jw.usesQuaternion ? jw.quaternion : pw.f.FromEulerVector(jw.rotation),
            tw = new Lw.e(`${Pw.name}Hand`, kw().OF);
          tw.position.cV((0, Ew.b)(jw.position, Kw, ow, uw.heldModelOffsetY())), tw.rotationQuaternion = Kw, tw.xt.set(jw.xt.x, ow, jw.xt.z), Pw.clone(`${Pw.name}Held`, tw).XM(!0);
          const ew = (0, nw.f)().vt.yV;
          ew.attachTransformNode(tw, Fw, ew.getNamedNode(Fw, "ArmRightMesh"))
        }(zw, Gw, Dw, Sw), Cw.set(Sw, "aOpacity", 1);
        const Ow = null !== (Uw = (0, Hw.c)(Dw).meshMetadata.lifeformTypeForModelOverride) && void 0 !== Uw ? Uw : Dw;
        iw = new Qw.c, iw.thinInstMgr = Cw, iw.GV = Sw, iw.rV = Cw.Qy(Sw, 0), iw.modelLifeformType = Ow, iw.nodeNameAliases = null !== (Fw = null === (lw = (0, tw.e)(Ow)) || void 0 === lw ? void 0 : lw.nodeNameAliases) && void 0 !== Fw ? Fw : null, iw.startAnimation(jw, ew.i.Movement), null === aw || void 0 === aw || aw()
      })).catch((ww => {
        console.error(`Mob preview: could not load ${Dw}`, ww)
      })), () => {
        Yw = !0, Cw.onBeforeRenderObservable.remove(yw), null !== Sw && (0, nw.f)().vt.yV.delete(Sw)
      }
    }

    function Cw(ww) {
      let {
        mobType: Pw,
        variation: Uw,
        metaInfo: Fw,
        tamed: Dw
      } = ww, uw = !1, jw = null, pw = 0;
      const ow = (0, nw.f)(),
        Lw = ow.vt.yV,
        Kw = ww => {
          pw += zw * (ww / 1e3) % (2 * Math.PI), Lw.setRotationEulerY(jw, pw)
        };
      return xw(Pw).then((ww => {
        if (uw) return;
        jw = (0, Zw.g)(Pw, Bw, !0, !0), Lw.setPosition(jw, 0, -Bw, 0), ww.meshApi.updateVariation(jw, Pw, Uw);
        const pw = {
          wool: "Sheared" !== Fw,
          saddle: "Saddled" === Fw,
          antlers: "Antlers" === Fw,
          collar: Dw
        };
        for (const [Pw, Uw] of Object.entries(pw)) Lw.hasGroup(jw, Pw) && ww.meshApi.setMeshGroupVisibility(jw, Pw, Uw);
        Lw.set(jw, "aOpacity", 1), ow.on("renderTickBegin", Kw)
      })).catch((ww => {
        console.error(`Pet preview: could not load ${Pw}`, ww)
      })), () => {
        uw = !0, ow.off("renderTickBegin", Kw), null !== jw && Lw.delete(jw)
      }
    }
    class yw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = Pw, this.remove = null;
        const {
          engine: Fw,
          OF: Dw,
          canvas: uw,
          camera: jw
        } = kw();
        ww.appendChild(uw), jw.fov = Uw, jw.radius = dw.d / (2 * Math.tan(Uw / 2)), Fw.resize(), Fw.runRenderLoop((() => {
          Dw.render()
        }))
      }
      show(ww) {
        var Pw;
        null === (Pw = this.remove) || void 0 === Pw || Pw.call(this), this.remove = this.place(ww)
      }
      resize(ww, Pw) {
        const {
          engine: Uw,
          canvas: Fw
        } = kw();
        Fw.width = ww, Fw.height = Pw, Uw.resize()
      }
      close() {
        var ww;
        kw().engine.stopRenderLoop(), null === (ww = this.remove) || void 0 === ww || ww.call(this), this.remove = null
      }
    }
    class Rw {
      constructor(ww) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new yw(ww, (() => () => {}), .3)
      }
      show(ww) {
        ww.figures !== this.view.figures && this.preload(ww.figures), this.view = ww, this.place()
      }
      resize(ww, Pw) {
        this.preview.resize(ww, Pw), this.aspect = ww / Pw, this.place()
      }
      close() {
        this.preview.close();
        for (const ww of this.placed) null === ww || void 0 === ww || ww.remove();
        this.placed = [], this.drawnView = null
      }
      preload(ww) {
        const Pw = () => {};
        xw("NPC").catch(Pw);
        for (const {
            YB: Uw,
            cosmetics: Fw
          }
          of ww) null !== Uw && Gw(Uw).catch(Pw), lw(kw().OF, Fw).catch(Pw)
      }
      place() {
        const {
          figures: ww,
          shown: Pw
        } = this.view, Uw = ww.map(((Uw, Fw) => {
          var Dw;
          const uw = null !== (Dw = this.placed[Fw]) && void 0 !== Dw ? Dw : null;
          if (!Pw[Fw]) return null === uw || void 0 === uw || uw.remove(), null;
          const jw = (pw = (Fw + .5) / ww.length, ow = this.aspect, (.5 - pw) * dw.d * ow);
          var pw, ow;
          if (null !== uw && uw.figure === Uw && uw.x === jw) return uw;
          null === uw || void 0 === uw || uw.remove();
          const Lw = {
            figure: Uw,
            x: jw,
            placed: !1,
            remove: () => {}
          };
          return Lw.remove = function(ww, Pw, Uw) {
            return vw({
              mobType: "NPC",
              variation: null,
              animation: ww.animation
            }, ww, Pw, Uw)
          }(Uw, jw, (() => {
            Lw.placed = !0, this.checkDrawn()
          })), Lw
        }));
        for (const Fw of this.placed.slice(ww.length)) null === Fw || void 0 === Fw || Fw.remove();
        this.placed = Uw, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: ww
        } = this;
        this.placed.every(((Pw, Uw) => !ww.shown[Uw] || !0 === (null === Pw || void 0 === Pw ? void 0 : Pw.placed))) && this.drawnView !== ww && (this.drawnView = ww, kw().OF.onAfterRenderObservable.addOnce((() => {
          var Pw;
          this.view === ww && this.drawnView === ww && (null === (Pw = ww.onDrawn) || void 0 === Pw || Pw.call(ww))
        })))
      }
    }

    function Ow(ww) {
      return new yw(ww, vw)
    }

    function Tw(ww) {
      return new Rw(ww)
    }

    function Jw(ww) {
      return new yw(ww, Cw)
    }
  },
  41286: (ww, Pw, Uw) => {
    function Fw(ww) {
      let Pw = uw[ww];
      const Uw = ww.split(" ");
      if (Uw.splice(Uw.length - 2, 2), Uw.length > 0) {
        const ww = Uw.join(" "),
          Fw = Dw[ww];
        Fw && (Pw = Fw)
      }
      return Pw
    }
    Uw.d(Pw, {
      e: () => uw,
      i: () => Fw
    });
    const Dw = {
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
      uw = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);