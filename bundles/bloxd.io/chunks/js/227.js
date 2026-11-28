export const id = 227;
export const ids = [227];
export const modules = {
  37595: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      capturePreviewPicture: () => rt,
      holdPreviewsLow: () => Wt.c,
      openLiveFigure: () => ot,
      rasterNametag: () => lt
    });
    var dt = bt(1261),
      qt = bt(3611),
      Kt = bt(35503),
      Wt = bt(37597),
      Dt = bt(37602),
      Qt = bt(37607),
      Ct = bt(37697),
      Jt = bt(4716);
    const Vt = 480,
      pt = 16,
      It = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: Wt.r
      },
      Tt = 30,
      nt = 1e4;

    function ot(tt, jt, bt, Qt) {
      const Ct = Kt.g.openCharacter(tt, "player");
      let Jt = !1,
        Vt = !1,
        Tt = null;
      const ot = async () => {
        const tt = Ct.dev.canvas(),
          jt = await (dt = () => tt.isConnected && function(tt) {
            const {
              x: jt,
              width: bt
            } = it(tt);
            if (0 === bt || 0 === tt.height) return !1;
            if (Rt ??= document.createElement("canvas").getContext("2d", {
                willReadFrequently: !0
              }), null === Rt) return !1;
            const dt = Rt.canvas;
            dt.height = Math.min(tt.height, pt), dt.width = Math.max(1, Math.round(bt * dt.height / tt.height));
            const qt = Rt;
            return qt.imageSmoothingQuality = "high", qt.drawImage(tt, jt, 0, bt, tt.height, 0, 0, dt.width, dt.height), zt(qt.getImageData(0, 0, dt.width, dt.height).data)
          }(tt), qt = Wt.b, Kt = () => !Jt && Ct.isReady(), Dt = It, new Promise((tt => {
            let jt = Number.NEGATIVE_INFINITY;
            const bt = () => {
              qt((() => {
                try {
                  if (!Kt()) return void tt(!1);
                  if (Dt.skip()) return void tt(!0);
                  const qt = Dt.now();
                  if (qt - jt >= Dt.minGapMs && (jt = qt, dt())) return void tt(!0);
                  bt()
                } catch (qt) {
                  console.warn("[loading-character] couldn't read a figure's frame", qt), tt(!1)
                }
              }))
            };
            bt()
          })));
        var dt, qt, Kt, Dt;
        return !jt || Jt || Vt || (Vt = !0, bt(!0)), jt
      };
      return Ct.ready.then((() => {
        if (Jt) return !1;
        for (const Wt of dt.t) {
          var tt;
          Ct.setCosmetic(Wt, null !== (tt = jt.cosmetics[Wt]) && void 0 !== tt ? tt : (0, qt.e)(Wt))
        }
        const bt = Promise.all(dt.t.map((tt => Ct.untilDrawn(tt)))).then((() => !0)),
          Kt = new Promise((tt => {
            setTimeout((() => {
              (0, Wt.b)((() => {
                tt(!1)
              }))
            }), nt)
          }));
        return Promise.race([bt, Kt])
      })).then((async tt => {
        if (!Jt && Ct.isReady() && await ot() && tt) return rt(Ct.dev.canvas(), (() => !Jt && Ct.isReady())).then((tt => {
          null === tt || Jt || Qt(tt)
        }))
      })).catch((tt => {
        console.warn("[loading-character] a figure couldn't draw", tt)
      })), {
        resize: (tt, jt) => {
          const dt = (0, Dt.c)(tt, jt, window.devicePixelRatio),
            qt = null !== Tt && (Tt[0] !== dt[0] || Tt[1] !== dt[1]);
          Tt = dt, Ct.resize(tt, jt), qt && Vt && (Vt = !1, bt(!1), ot())
        },
        close: () => {
          Jt = !0, Ct.close()
        }
      }
    }

    function rt(tt, jt) {
      return new Promise((bt => {
        const dt = qt => {
          (0, Wt.b)((() => {
            if (!jt()) return void bt(null);
            const Kt = tt.isConnected ? function(tt) {
              let {
                canvas: jt,
                x: bt,
                width: dt
              } = tt;
              if (0 === dt || 0 === jt.height) return null;
              const qt = Math.min(1, Vt / jt.height),
                Kt = document.createElement("canvas");
              Kt.width = Math.max(1, Math.round(dt * qt)), Kt.height = Math.max(1, Math.round(jt.height * qt));
              const Wt = Kt.getContext("2d", {
                willReadFrequently: !0
              });
              if (!Wt) return null;
              if (Wt.drawImage(jt, bt, 0, dt, jt.height, 0, 0, Kt.width, Kt.height), !zt(Wt.getImageData(0, 0, Kt.width, Kt.height).data)) return null;
              return Kt.toDataURL("image/webp", .85)
            }(it(tt)) : null;
            null !== Kt || qt <= 1 || !tt.isConnected ? bt(Kt) : dt(qt - 1)
          }))
        };
        dt(Tt)
      }))
    }

    function it(tt) {
      const jt = Math.min(tt.width, Math.round(tt.height * Jt.b));
      return {
        canvas: tt,
        x: Math.round((tt.width - jt) / 2),
        width: jt
      }
    }
    let Rt = null;

    function zt(tt) {
      for (let jt = 3; jt < tt.length; jt += 4)
        if (0 !== tt[jt]) return !0;
      return !1
    }
    async function lt(tt) {
      var jt;
      await Ct.m.load();
      const bt = {
          name: tt.name,
          info: null,
          colour: null !== (jt = tt.nameColour) && void 0 !== jt ? jt : "default",
          ranks: tt.ranks,
          effects: [],
          health: null,
          OW: null,
          hideNameSeed: null,
          player: !tt.isYou
        },
        dt = document.createElement("canvas"),
        [qt, Kt] = (0, Qt.e)((0, Qt.f)(Qt.c.Nametag, bt), dt, !0);
      return 0 === qt || 0 === Kt ? null : {
        src: dt.toDataURL("image/png"),
        width: qt,
        height: Kt
      }
    }
  },
  35510: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt,
      e: () => qt,
      g: () => Vt
    });
    var dt = bt(1653);

    function qt(tt) {
      var jt;
      return {
        ...Dt.store,
        yaw: Dt.store.yaw + (null !== (jt = dt.c[tt].previewYaw) && void 0 !== jt ? jt : 0)
      }
    }
    const Kt = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Wt = {
        ...Kt,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Dt = {
        player: Kt,
        store: Wt,
        showcase: {
          ...Wt,
          target: [0, 1.9, 0]
        }
      };

    function Qt(tt, jt) {
      tt instanceof Promise ? tt.then(jt).catch((tt => {
        console.error("Couldn't open the preview", tt)
      })) : jt(tt)
    }
    class Ct {
      constructor(tt) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Qt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
        }))
      }
      show(tt) {
        var jt;
        this.view = tt, null === (jt = this.opened) || void 0 === jt || jt.show(tt)
      }
      resize(tt, jt) {
        var bt;
        this.size = {
          width: tt,
          height: jt
        }, null === (bt = this.opened) || void 0 === bt || bt.resize(tt, jt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    class Jt {
      constructor(tt) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), Qt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var tt, jt;
        return null !== (tt = null === (jt = this.opened) || void 0 === jt ? void 0 : jt.isReady()) && void 0 !== tt && tt
      }
      setCosmetic(tt, jt) {
        var bt;
        null === (bt = this.opened) || void 0 === bt || bt.setCosmetic(tt, jt)
      }
      setNametag(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.setNametag(tt)
      }
      playEmote(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.playEmote(tt)
      }
      setOrbit(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.setOrbit(tt)
      }
      resetCamera() {
        var tt;
        null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
      }
      async untilDrawn(tt) {
        var jt;
        await this.ready, await (null === (jt = this.opened) || void 0 === jt ? void 0 : jt.untilDrawn(tt))
      }
      resize(tt, jt) {
        var bt;
        this.size = {
          width: tt,
          height: jt
        }, null === (bt = this.opened) || void 0 === bt || bt.resize(tt, jt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    const Vt = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(tt) {
        this.host = tt
      }
      setDefaultHost(tt) {
        this.makeDefault = tt
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(tt) {
        return new Ct(this.current().openMob(tt))
      }
      openPet(tt) {
        return new Ct(this.current().openPet(tt))
      }
      openMobLineup(tt) {
        return new Ct(this.current().openMobLineup(tt))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(tt, jt) {
        return new Jt(this.current().openCharacter(tt, jt))
      }
    }
  },
  35503: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt.b,
      c: () => dt.e,
      g: () => dt.g
    });
    var dt = bt(35510);
    class qt {
      constructor(tt) {
        this.load = tt, this.loaded = null, this.loading = null
      }
      run(tt) {
        return null !== this.loaded ? tt(this.loaded) : (this.loading ??= this.load().then((tt => (this.loaded = tt, tt)), (tt => {
          throw this.loading = null, tt
        })), this.loading.then(tt))
      }
    }
    class Kt {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new qt((() => Promise.all([bt.e(85), bt.e(265), bt.e(264), bt.e(290), bt.e(113), bt.e(291), bt.e(89), bt.e(86), bt.e(288), bt.e(87), bt.e(88), bt.e(298), bt.e(292), bt.e(297), bt.e(295), bt.e(287), bt.e(312), bt.e(261), bt.e(279), bt.e(293), bt.e(296), bt.e(91), bt.e(253), bt.e(267), bt.e(112), bt.e(124), bt.e(258), bt.e(142), bt.e(90), bt.e(122), bt.e(311)]).then((() => bt(42909))))), this.characterScene = new qt((() => Promise.all([bt.e(85), bt.e(265), bt.e(264), bt.e(290), bt.e(113), bt.e(291), bt.e(89), bt.e(86), bt.e(288), bt.e(87), bt.e(88), bt.e(298), bt.e(292), bt.e(297), bt.e(295), bt.e(287), bt.e(312), bt.e(177), bt.e(261), bt.e(279), bt.e(293), bt.e(296), bt.e(91), bt.e(225), bt.e(253), bt.e(267), bt.e(112), bt.e(124), bt.e(258), bt.e(142), bt.e(90), bt.e(122), bt.e(280), bt.e(184)]).then((() => bt(43012)))))
      }
      openMob(tt) {
        return this.mobScene.run((jt => jt.openMobPreview(tt)))
      }
      openPet(tt) {
        return this.mobScene.run((jt => jt.openPetPreview(tt)))
      }
      openMobLineup(tt) {
        return this.mobScene.run((jt => jt.openMobLineupPreview(tt)))
      }
      openCharacter(tt, jt) {
        return this.characterScene.run((bt => bt.openCharacterPreview(tt, jt)))
      }
    }
    dt.g.setDefaultHost((() => new Kt))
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
  37597: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => ot,
      c: () => Jt,
      f: () => It,
      h: () => Vt,
      j: () => rt,
      l: () => Tt,
      n: () => nt,
      r: () => pt
    });
    const dt = 30,
      qt = 4;
    let Kt = 0,
      Wt = !1,
      Dt = !1,
      Qt = Number.NEGATIVE_INFINITY,
      Ct = [];

    function Jt() {
      0 === Kt && (Wt = !1, Dt = !1), Kt++;
      let tt = !1;
      return () => {
        tt || (tt = !0, Kt--)
      }
    }

    function Vt(tt) {
      tt && (Dt = !0)
    }

    function pt() {
      return Dt
    }

    function It(tt) {
      Wt = tt
    }

    function Tt() {
      return Kt > 0
    }

    function nt(tt) {
      return !(Kt > 0 && (Wt || tt - Qt < 1e3 / dt - qt)) && (Qt = tt, !0)
    }

    function ot(tt) {
      return Ct.push(tt), () => {
        Ct = Ct.filter((jt => jt !== tt))
      }
    }

    function rt() {
      if (0 === Ct.length) return;
      const tt = Ct;
      Ct = [];
      for (const bt of tt) try {
        bt()
      } catch (jt) {
        console.warn("[bloxd-previews] an after-draw callback threw", jt)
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