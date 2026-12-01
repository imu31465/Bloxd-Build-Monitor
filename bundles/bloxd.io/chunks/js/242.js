export const id = 242;
export const ids = [242];
export const modules = {
  54603: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(72),
      sr = tr(4122);

    function Kr(rr, Lr, tr) {
      const Kr = (0, pr.useRef)(null),
        {
          width: Cr,
          height: br
        } = (0, sr.c)(rr);
      (0, pr.useEffect)((() => {
        const tr = Lr(rr.current);
        return Kr.current = tr, () => {
          tr.close(), Kr.current = null
        }
      }), [rr, Lr]), (0, pr.useEffect)((() => {
        Cr <= 0 || br <= 0 || Kr.current.resize(Cr, br)
      }), [Cr, br]), (0, pr.useEffect)((() => {
        Kr.current.show(tr)
      }), [tr])
    }
  },
  54598: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => yr,
      g: () => Nr,
      j: () => kr
    });
    var pr = tr(39351),
      sr = tr(40987);

    function Kr(rr, Lr) {
      let [tr, pr, sr] = rr;
      return [0, .5, 1].map((rr => ({
        timeFraction: rr,
        rotation: {
          RC: "catmull-rom-spline",
          point: [tr, pr, sr + (.5 === rr ? Lr : 0)]
        }
      })))
    }

    function Cr(rr, Lr, tr) {
      return {
        KC: 3200,
        loop: !0,
        bC: {
          Root: {
            timeline: [0, .5, 1].map((rr => ({
              timeFraction: rr,
              position: {
                RC: "catmull-rom-spline",
                point: [0, .5 === rr ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((rr => ({
              timeFraction: rr,
              rotation: {
                RC: "catmull-rom-spline",
                point: [0, .25 === rr ? .12 : .75 === rr ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Kr(rr, tr)
          },
          ArmRightMesh: {
            timeline: Kr(Lr, -tr)
          }
        }
      }
    }
    const br = Cr([0, 0, 0], [0, 0, 0], .07),
      kr = (0, sr.e)((0, pr.f)(br), "mobIdle"),
      Sr = Cr([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Rr = Cr([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Nr = (0, sr.e)((0, pr.f)(Sr), "gunReady"),
      yr = (0, sr.e)((0, pr.f)(Rr), "gunAimed")
  },
  40987: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      f: () => Kr
    });
    const pr = new WeakMap;

    function sr(rr, Lr) {
      return pr.set(rr, Lr), rr
    }

    function Kr(rr) {
      var Lr;
      return null !== (Lr = pr.get(rr)) && void 0 !== Lr ? Lr : null
    }
  },
  36017: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      g: () => sr,
      k: () => Nr
    });
    var pr = tr(1781);

    function sr(rr) {
      var Lr;
      return {
        ...br.store,
        yaw: br.store.yaw + (null !== (Lr = pr.b[rr].previewYaw) && void 0 !== Lr ? Lr : 0)
      }
    }
    const Kr = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Cr = {
        ...Kr,
        radius: 33,
        target: [0, 3.9, 0]
      },
      br = {
        player: Kr,
        store: Cr,
        showcase: {
          ...Cr,
          target: [0, 1.9, 0]
        }
      };

    function kr(rr, Lr) {
      rr instanceof Promise ? rr.then(Lr).catch((rr => {
        console.error("Couldn't open the preview", rr)
      })) : Lr(rr)
    }
    class Sr {
      constructor(rr) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, kr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
        }))
      }
      show(rr) {
        var Lr;
        this.view = rr, null === (Lr = this.opened) || void 0 === Lr || Lr.show(rr)
      }
      resize(rr, Lr) {
        var tr;
        this.size = {
          width: rr,
          height: Lr
        }, null === (tr = this.opened) || void 0 === tr || tr.resize(rr, Lr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    class Rr {
      constructor(rr) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(rr).then((rr => rr.ready)), kr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.opened) || void 0 === Lr ? void 0 : Lr.isReady()) && void 0 !== rr && rr
      }
      setCosmetic(rr, Lr) {
        var tr;
        null === (tr = this.opened) || void 0 === tr || tr.setCosmetic(rr, Lr)
      }
      setNametag(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.setNametag(rr)
      }
      playEmote(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.playEmote(rr)
      }
      setOrbit(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.setOrbit(rr)
      }
      resetCamera() {
        var rr;
        null === (rr = this.opened) || void 0 === rr || rr.resetCamera()
      }
      async untilDrawn(rr) {
        var Lr;
        await this.ready, await (null === (Lr = this.opened) || void 0 === Lr ? void 0 : Lr.untilDrawn(rr))
      }
      resize() {
        for (var rr, Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        this.size = tr, null === (rr = this.opened) || void 0 === rr || rr.resize(...tr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    const Nr = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(rr) {
        this.host = rr
      }
      setDefaultHost(rr) {
        this.makeDefault = rr
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(rr) {
        return new Sr(this.current().openMob(rr))
      }
      openPet(rr) {
        return new Sr(this.current().openPet(rr))
      }
      openMobLineup(rr) {
        return new Sr(this.current().openMobLineup(rr))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(rr, Lr) {
        return new Rr(this.current().openCharacter(rr, Lr))
      }
    }
  },
  36010: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr.e,
      g: () => pr.g,
      i: () => pr.k
    });
    var pr = tr(36017);
    class sr {
      constructor(rr) {
        this.load = rr, this.loaded = null, this.loading = null
      }
      run(rr) {
        return null !== this.loaded ? rr(this.loaded) : (this.loading ??= this.load().then((rr => (this.loaded = rr, rr)), (rr => {
          throw this.loading = null, rr
        })), this.loading.then(rr))
      }
    }
    class Kr {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(275), tr.e(291), tr.e(306), tr.e(309), tr.e(95), tr.e(268), tr.e(118), tr.e(281), tr.e(219), tr.e(272), tr.e(136), tr.e(94), tr.e(186)]).then((() => tr(43676))))), this.characterScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(177), tr.e(275), tr.e(291), tr.e(306), tr.e(309), tr.e(95), tr.e(236), tr.e(268), tr.e(118), tr.e(281), tr.e(219), tr.e(272), tr.e(136), tr.e(94), tr.e(292), tr.e(185)]).then((() => tr(43782)))))
      }
      openMob(rr) {
        return this.mobScene.run((Lr => Lr.openMobPreview(rr)))
      }
      openPet(rr) {
        return this.mobScene.run((Lr => Lr.openPetPreview(rr)))
      }
      openMobLineup(rr) {
        return this.mobScene.run((Lr => Lr.openMobLineupPreview(rr)))
      }
      openCharacter(rr, Lr) {
        return this.characterScene.run((tr => tr.openCharacterPreview(rr, Lr)))
      }
    }
    pr.k.setDefaultHost((() => new Kr))
  },
  55026: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      FrontlineMvpLineup: () => Nr
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(36010),
      br = tr(54598),
      kr = tr(54603),
      Sr = tr(1423);

    function Rr(rr) {
      return Cr.i.openMobLineup(rr)
    }
    const Nr = (0, pr.memo)((function(rr) {
      let {
        players: Lr,
        className: tr
      } = rr;
      const sr = (0, pr.useRef)(null),
        Cr = (0, pr.useMemo)((() => Lr.map((rr => {
          let {
            cosmetics: Lr,
            size: tr,
            heldGun: pr
          } = rr;
          return {
            cosmetics: Lr,
            size: tr,
            kY: pr.name,
            animation: pr.aimed ? br.e : br.g
          }
        }))), [Lr]),
        Nr = function(rr) {
          const [Lr, tr] = (0, pr.useState)([]);
          return (0, pr.useEffect)((() => {
            tr(rr.map((() => !1)));
            const Lr = rr.map(((rr, Lr) => {
              let {
                showAfterMs: pr
              } = rr;
              return window.setTimeout((() => {
                tr((rr => rr.map(((rr, tr) => rr || tr === Lr))))
              }), pr)
            }));
            return () => {
              for (const rr of Lr) window.clearTimeout(rr)
            }
          }), [rr]), Lr
        }(Lr),
        yr = (0, pr.useMemo)((() => ({
          figures: Cr,
          shown: Nr
        })), [Cr, Nr]);
      return (0, kr.d)(sr, Rr, yr), (0, Sr.jsx)("div", {
        className: Kr()("MobPreview", tr),
        ref: sr
      })
    }))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);