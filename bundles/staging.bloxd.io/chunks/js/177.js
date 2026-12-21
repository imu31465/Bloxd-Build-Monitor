export const id = 177;
export const ids = [177];
export const modules = {
  44757: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      openMobLineupPreview: () => Pk,
      openMobPreview: () => uk,
      openPetPreview: () => mk
    });
    var rk = jk(43159),
      Yk = jk(43413),
      Qk = jk(44765),
      wk = jk(43684),
      Tk = jk(43688),
      ck = jk(43583),
      yk = jk(44775),
      Uk = jk(45576),
      Ak = jk(45584),
      Ck = jk(41938),
      Ek = jk(44779),
      Gk = jk(44794),
      Lk = jk(44809),
      Dk = jk(44814),
      bk = jk(44947),
      Bk = jk(44820),
      Ik = jk(3354),
      dk = jk(45587),
      lk = jk(3284);
    const Sk = new Map;

    function qk(kk, Rk) {
      const jk = function(kk) {
        return kk.flatMap((kk => {
          var Rk;
          let [jk, rk] = kk;
          const Yk = void 0 === rk || null === (Rk = (0, lk.l)(jk, rk)) || void 0 === Rk ? void 0 : Rk.attachments;
          return null !== Yk && void 0 !== Yk ? Yk : []
        }))
      }(Rk).map((Rk => function(kk, Rk) {
        const {
          modelGlb: jk,
          texture: rk
        } = Rk, Yk = (0, bk.g)(Rk), Qk = `${(0,Bk.h)(jk,rk)}|${Yk.keepTransforms}`;
        let wk = Sk.get(Qk);
        return wk || (wk = (0, dk.g)(kk, jk, rk, Yk).then(dk.h, (kk => {
          throw Sk.delete(Qk), kk
        })), Sk.set(Qk, wk)), wk
      }(kk, Rk).then((kk => ({
        attachment: Rk,
        nodes: kk
      })), (kk => (console.error(`Mob preview: could not load ${Rk.modelGlb}`, kk), null)))));
      return Promise.all(jk).then((kk => kk.filter((kk => null !== kk))))
    }
    var nk = jk(7217),
      Kk = jk(45252),
      ak = jk(45211),
      pk = jk(45258),
      zk = jk(45197);
    jk(45589), jk(43765), jk(45596);
    const Fk = Math.PI - Math.PI / 16,
      Hk = 6,
      Zk = Math.PI / 4;
    let tk = null;
    const Xk = {},
      xk = new Map;

    function Jk() {
      if (null !== tk) return tk;
      const kk = document.createElement("canvas");
      kk.classList.add("MobPreviewCanvas");
      const Rk = new rk.b(kk, !0, {
        preserveDrawingBuffer: !0
      });
      Rk.y_ = (0, Ik.g)().JA.engine.y_;
      const jk = new Yk.c(Rk);
      jk.clearColor = new wk.h(0, 0, 0, 0), jk.ambientColor = new wk.d(1, 1, 1);
      const yk = new Qk.b("kE", Math.PI / 2, Math.PI / 2, 1, Tk.j.Zero(), jk),
        Uk = new ck.e("light", new Tk.j(-.1, 1, -.3), jk);
      return Uk.diffuse = new wk.d(1, 1, 1), Uk.specular = new wk.d(1, 1, 1), Uk.groundColor = new wk.d(.5, .5, .5), jk.onBeforeCameraRenderObservable.add((() => {
        const kk = (0, Ik.g)();
        kk.NA && kk.JA.T_.flushWithoutCulling()
      })), tk = {
        engine: Rk,
        OR: jk,
        canvas: kk,
        camera: yk
      }, tk
    }

    function Nk(kk) {
      return Xk[kk] ??= (0, Dk.o)(kk, Jk().OR, !0).catch((Rk => {
        throw delete Xk[kk], Rk
      })), Xk[kk]
    }

    function vk(kk) {
      let Rk = xk.get(kk);
      return Rk || (Rk = pk.q[kk].loadModel(Jk().OR, !1).then((kk => (kk.zK(!1), kk)), (Rk => {
        throw xk.delete(kk), Rk
      })), xk.set(kk, Rk)), Rk
    }

    function fk(kk) {
      var Rk, jk, rk;
      let {
        mobType: Yk,
        variation: Qk,
        animation: wk
      } = kk, ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, bk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, lk = arguments.length > 3 ? arguments[3] : void 0;
      const Sk = null !== (Rk = null === ck || void 0 === ck ? void 0 : ck.size) && void 0 !== Rk ? Rk : 1,
        Hk = null !== (jk = null === ck || void 0 === ck ? void 0 : ck.cosmetics) && void 0 !== jk ? jk : [],
        Zk = null !== (rk = null === ck || void 0 === ck ? void 0 : ck.Cz) && void 0 !== rk ? rk : null;
      let tk = !1,
        Xk = null,
        xk = null;
      const {
        engine: fk,
        OR: ik
      } = Jk(), Vk = ik.onBeforeRenderObservable.add((() => {
        var kk;
        null === (kk = xk) || void 0 === kk || kk.render(fk.getDeltaTime())
      })), sk = null === Zk ? null : vk(Zk).catch((kk => (console.error(`Mob preview: could not load ${Zk}`, kk), null)));
      return Promise.all([Nk(Yk), sk, qk(Jk().OR, Hk)]).then((kk => {
        var Rk, jk, rk, qk;
        let [Nk, vk, fk] = kk;
        if (tk) return;
        const ik = (0, Ik.g)().JA.T_,
          {
            hitBoxDimensions: Vk
          } = (0, Uk.d)(Yk),
          sk = nk.c / Math.max(Vk.height, Vk.width);
        if (Xk = (0, Dk.f)(Yk, sk * Sk, !0, !0), ik.setPosition(Xk, bk, -Vk.height * sk / 2 + (null !== (Rk = null === ck || void 0 === ck ? void 0 : ck.lift) && void 0 !== Rk ? Rk : 0) * nk.d, 0), ik.setRotationEulerY(Xk, Fk), Nk.meshApi instanceof ak.d && Hk.length > 0) {
          for (const [kk, Rk] of Hk) Nk.meshApi.updatePlayerCosmetic(null, Xk, kk, Rk, !0);
          ! function(kk, Rk) {
            const jk = (0, Ik.g)().JA.T_;
            for (const {
                attachment: Qk,
                nodes: wk
              }
              of kk) {
              const kk = wk.get(Qk.modelNode);
              if (!kk) {
                console.error(`Mob preview: attachment node ${Qk.modelNode} not found in ${Qk.modelGlb}`);
                continue
              }
              let Tk = null;
              try {
                Tk = (0, Bk.c)(kk, `${kk.name}Worn`), (0, dk.k)(Tk, Qk, jk, Rk)
              } catch (Yk) {
                var rk;
                console.error(`Mob preview: could not wear ${Qk.modelNode} of ${Qk.modelGlb}`, Yk), null === (rk = Tk) || void 0 === rk || rk.dispose()
              }
            }
          }(fk, Xk)
        } else Nk.meshApi.updateVariation(Xk, Yk, null !== Qk && void 0 !== Qk ? Qk : "default");
        null !== Zk && null !== vk && function(kk, Rk, jk, rk) {
          var Yk;
          const Qk = pk.q[kk],
            wk = (0, Gk.n)();
          (0, Gk.h)(Qk, null === (Yk = (0, Kk.e)(jk).meshMetadata.heldItemPositionParams) || void 0 === Yk ? void 0 : Yk.itemOffset, wk);
          const ck = zk.d * wk.XA.y,
            Uk = wk.usesQuaternion ? wk.quaternion : Tk.e.FromEulerVector(wk.rotation),
            Ak = new yk.e(`${Rk.name}Hand`, Jk().OR);
          Ak.position.U_((0, Lk.b)(wk.position, Uk, ck, Qk.heldModelOffsetY())), Ak.rotationQuaternion = Uk, Ak.XA.set(wk.XA.x, ck, wk.XA.z), Rk.clone(`${Rk.name}Held`, Ak).zK(!0);
          const Ck = (0, Ik.g)().JA.T_;
          Ck.attachTransformNode(Ak, rk, Ck.getNamedNode(rk, "ArmRightMesh"))
        }(Zk, vk, Yk, Xk), ik.set(Xk, "aOpacity", 1);
        const uk = null !== (jk = (0, Kk.e)(Yk).meshMetadata.lifeformTypeForModelOverride) && void 0 !== jk ? jk : Yk;
        xk = new Ek.b, xk.thinInstMgr = ik, xk.Q_ = Xk, xk.A_ = ik.JN(Xk, 0), xk.modelLifeformType = uk, xk.nodeNameAliases = null !== (rk = null === (qk = (0, Ak.e)(uk)) || void 0 === qk ? void 0 : qk.nodeNameAliases) && void 0 !== rk ? rk : null, xk.startAnimation(wk, Ck.e.Movement), null === lk || void 0 === lk || lk()
      })).catch((kk => {
        console.error(`Mob preview: could not load ${Yk}`, kk)
      })), () => {
        tk = !0, ik.onBeforeRenderObservable.remove(Vk), null !== Xk && (0, Ik.g)().JA.T_.delete(Xk)
      }
    }

    function ik(kk) {
      let {
        mobType: Rk,
        variation: jk,
        metaInfo: rk,
        tamed: Yk
      } = kk, Qk = !1, wk = null, Tk = 0;
      const ck = (0, Ik.g)(),
        yk = ck.JA.T_,
        Uk = kk => {
          Tk += Zk * (kk / 1e3) % (2 * Math.PI), yk.setRotationEulerY(wk, Tk)
        };
      return Nk(Rk).then((kk => {
        if (Qk) return;
        wk = (0, Dk.f)(Rk, Hk, !0, !0), yk.setPosition(wk, 0, -Hk, 0), kk.meshApi.updateVariation(wk, Rk, jk);
        const Tk = {
          wool: "Sheared" !== rk,
          saddle: "Saddled" === rk,
          antlers: "Antlers" === rk,
          collar: Yk
        };
        for (const [Rk, jk] of Object.entries(Tk)) yk.hasGroup(wk, Rk) && kk.meshApi.setMeshGroupVisibility(wk, Rk, jk);
        yk.set(wk, "aOpacity", 1), ck.on("renderTickBegin", Uk)
      })).catch((kk => {
        console.error(`Pet preview: could not load ${Rk}`, kk)
      })), () => {
        Qk = !0, ck.off("renderTickBegin", Uk), null !== wk && yk.delete(wk)
      }
    }
    class Vk {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = Rk, this.remove = null;
        const {
          engine: rk,
          OR: Yk,
          canvas: Qk,
          camera: wk
        } = Jk();
        kk.appendChild(Qk), wk.fov = jk, wk.radius = nk.d / (2 * Math.tan(jk / 2)), rk.resize(), rk.runRenderLoop((() => {
          Yk.render()
        }))
      }
      show(kk) {
        var Rk;
        null === (Rk = this.remove) || void 0 === Rk || Rk.call(this), this.remove = this.place(kk)
      }
      resize(kk, Rk) {
        const {
          engine: jk,
          canvas: rk
        } = Jk();
        rk.width = kk, rk.height = Rk, jk.resize()
      }
      close() {
        var kk;
        Jk().engine.stopRenderLoop(), null === (kk = this.remove) || void 0 === kk || kk.call(this), this.remove = null
      }
    }
    class sk {
      constructor(kk) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new Vk(kk, (() => () => {}), .3)
      }
      show(kk) {
        kk.figures !== this.view.figures && this.preload(kk.figures), this.view = kk, this.place()
      }
      resize(kk, Rk) {
        this.preview.resize(kk, Rk), this.aspect = kk / Rk, this.place()
      }
      close() {
        this.preview.close();
        for (const kk of this.placed) null === kk || void 0 === kk || kk.remove();
        this.placed = [], this.drawnView = null
      }
      preload(kk) {
        const Rk = () => {};
        Nk("NPC").catch(Rk);
        for (const {
            Cz: jk,
            cosmetics: rk
          }
          of kk) null !== jk && vk(jk).catch(Rk), qk(Jk().OR, rk).catch(Rk)
      }
      place() {
        const {
          figures: kk,
          shown: Rk
        } = this.view, jk = kk.map(((jk, rk) => {
          var Yk;
          const Qk = null !== (Yk = this.placed[rk]) && void 0 !== Yk ? Yk : null;
          if (!Rk[rk]) return null === Qk || void 0 === Qk || Qk.remove(), null;
          const wk = (Tk = (rk + .5) / kk.length, ck = this.aspect, (.5 - Tk) * nk.d * ck);
          var Tk, ck;
          if (null !== Qk && Qk.figure === jk && Qk.x === wk) return Qk;
          null === Qk || void 0 === Qk || Qk.remove();
          const yk = {
            figure: jk,
            x: wk,
            placed: !1,
            remove: () => {}
          };
          return yk.remove = function(kk, Rk, jk) {
            return fk({
              mobType: "NPC",
              variation: null,
              animation: kk.animation
            }, kk, Rk, jk)
          }(jk, wk, (() => {
            yk.placed = !0, this.checkDrawn()
          })), yk
        }));
        for (const rk of this.placed.slice(kk.length)) null === rk || void 0 === rk || rk.remove();
        this.placed = jk, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: kk
        } = this;
        this.placed.every(((Rk, jk) => !kk.shown[jk] || !0 === (null === Rk || void 0 === Rk ? void 0 : Rk.placed))) && this.drawnView !== kk && (this.drawnView = kk, Jk().OR.onAfterRenderObservable.addOnce((() => {
          var Rk;
          this.view === kk && this.drawnView === kk && (null === (Rk = kk.onDrawn) || void 0 === Rk || Rk.call(kk))
        })))
      }
    }

    function uk(kk) {
      return new Vk(kk, fk)
    }

    function Pk(kk) {
      return new sk(kk)
    }

    function mk(kk) {
      return new Vk(kk, ik)
    }
  },
  9668: (kk, Rk, jk) => {
    function rk(kk) {
      let Rk = Qk[kk];
      const jk = kk.split(" ");
      if (jk.splice(jk.length - 2, 2), jk.length > 0) {
        const kk = jk.join(" "),
          rk = Yk[kk];
        rk && (Rk = rk)
      }
      return Rk
    }
    jk.d(Rk, {
      c: () => Qk,
      f: () => rk
    });
    const Yk = {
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
      Qk = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);