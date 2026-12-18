export const id = 299;
export const ids = [299];
export const modules = {
  41143: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ze,
      g: () => je,
      j: () => ze
    });
    var Me = Ne(41129),
      qe = Ne(6479),
      ye = Ne(41147),
      Ye = Ne(6490);
    const te = new(Ne(41152).c)(new URL(Ne.p + Ne.u(44), Ne.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var le = Ne(1136),
      se = Ne(99);
    const Qe = 3e4,
      xe = 1e4;
    let Re = null,
      Le = !1,
      me = 0;
    const he = new Map;
    const ue = !1;

    function He() {
      return !Le && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, se.isWebKit)()
    }

    function Xe(ee) {
      var Pe;
      Le || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ee}`), Le = !0, null === (Pe = Re) || void 0 === Pe || Pe.then((ee => {
        ee.terminate()
      }), (() => {})), Re = null;
      for (const Ne of he.values()) Ne("failed");
      he.clear()
    }

    function de() {
      return Re ??= (async () => {
        const ee = await async function() {
          return await te.ready(), te.start()
        }(), Pe = new Promise(((Pe, Ne) => {
          ee.onmessage = Ne => {
            var Me;
            let {
              data: qe
            } = Ne;
            "started" !== qe.type ? "failed" !== qe.type ? (null === (Me = he.get(qe.id)) || void 0 === Me || Me(qe.url), he.delete(qe.id)) : Xe(`failed a picture (${qe.message})`) : Pe(ee)
          }, ee.onerror = ee => {
            ee.preventDefault();
            const Pe = ee.message || "its script did not load or run";
            Xe(`stopped (${Pe})`), Ne(new Error(Pe))
          }
        }));
        return (0, le.m)(Pe, Qe, `did not start in ${Qe/1e3} s`).catch((Pe => {
          throw ee.terminate(), Pe
        }))
      })(), Re
    }
    const Ve = 480,
      Fe = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Se(ee, Pe) {
      try {
        performance.measure(ee, {
          start: Pe,
          end: performance.now()
        })
      } catch {}
    }

    function Ze(ee) {
      const Pe = Math.min(ee.width, Math.round(ee.height * qe.f));
      return {
        canvas: ee,
        x: Math.round((ee.width - Pe) / 2),
        width: Pe,
        y: 0,
        height: ee.height
      }
    }

    function je(ee, Pe, Ne, qe) {
      return new Promise((ye => {
        let te = !1;
        const Qe = qe => {
          (0, Me.c)((() => {
            if (!Pe() || !ee.isConnected) return void ye();
            const Me = Ze(ee),
              Re = Ke(Me);
            if (null === Re) return void ye();
            if ("Ax" === Ne.wanted(Re.height)) return Ne.Ax(), void ye();
            const Ve = (0, Ye.n)(),
              je = () => {
                qe > 1 && Pe() ? Qe(qe - 1) : ye()
              },
              We = ee => {
                const Pe = performance.now();
                Ne.taken(ee, Re.height, Ve), Se(Fe.keep, Pe)
              },
              ke = performance.now(),
              De = !te && ue && He() ? function(ee, Pe) {
                const {
                  canvas: Ne,
                  x: Me,
                  width: qe
                } = ee;
                try {
                  if ((0, se.isBlink)()) {
                    const ee = {
                      resizeWidth: Pe.width,
                      resizeHeight: Pe.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(Ne, Me, 0, qe, Ne.height, ee).then((ee => ({
                      bitmap: ee,
                      crop: {
                        x: 0,
                        width: ee.width
                      }
                    })))
                  }
                  return createImageBitmap(Ne).then((ee => ({
                    bitmap: ee,
                    crop: {
                      x: Me,
                      width: qe
                    }
                  })))
                } catch {
                  return null
                }
              }(Me, Re) : null;
            if (null === De) {
              const ee = ze(Me);
              return Se(Fe.page, ke), null === ee ? void je() : (We(ee), void ye())
            }
            Se(Fe.snapshot, ke);
            (async () => {
              let ee;
              try {
                ee = await De
              } catch {
                return te = !0, void je()
              }
              const Pe = await async function(ee, Pe, Ne, Me) {
                let qe = null;
                if (!Le) try {
                  qe = await de()
                } catch (Qe) {
                  Xe(`did not start (${String(Qe)})`)
                }
                if (null === qe || Le) return ee.close(), "failed";
                const ye = ++me,
                  Ye = new Promise((ee => {
                    he.set(ye, ee)
                  })),
                  te = {
                    type: "picture",
                    id: ye,
                    bitmap: ee,
                    crop: Pe,
                    width: Ne,
                    height: Me
                  };
                try {
                  qe.postMessage(te, [ee])
                } catch (Qe) {
                  return he.delete(ye), ee.close(), Xe(`refused a picture (${String(Qe)})`), "failed"
                }
                const se = `did not answer in ${xe/1e3} s`;
                return (0, le.m)(Ye, xe, se).catch((() => (Xe(se), "failed")))
              }(ee.bitmap, ee.crop, Re.width, Re.height).catch((() => "failed"));
              Se(Fe.worker, ke), null !== Pe && "failed" !== Pe ? (We(Pe), ye()) : je()
            })()
          }))
        };
        Qe(qe)
      }))
    }

    function Ke(ee) {
      let {
        width: Pe,
        height: Ne
      } = ee;
      if (Pe <= 0 || Ne <= 0) return null;
      const Me = Math.min(1, Ve / Ne);
      return {
        width: Math.max(1, Math.round(Pe * Me)),
        height: Math.max(1, Math.round(Ne * Me))
      }
    }

    function ze(ee) {
      const Pe = Ke(ee);
      if (null === Pe) return null;
      const {
        canvas: Ne,
        x: Me,
        width: qe,
        y: Ye,
        height: te
      } = ee, le = document.createElement("canvas");
      le.width = Pe.width, le.height = Pe.height;
      const se = le.getContext("2d", {
        willReadFrequently: !0
      });
      return se ? (se.drawImage(Ne, Me, Ye, qe, te, 0, 0, le.width, le.height), (0, ye.d)(se.getImageData(0, 0, le.width, le.height).data) ? le.toDataURL("image/webp", .85) : null) : null
    }
  },
  41147: (ee, Pe, Ne) => {
    function Me(ee) {
      for (let Pe = 3; Pe < ee.length; Pe += 4)
        if (0 !== ee[Pe]) return !0;
      return !1
    }
    Ne.d(Pe, {
      d: () => Me
    })
  },
  39e3: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      f: () => Qe
    });
    var Me = Ne(2080),
      qe = Ne(4885),
      ye = Ne(4900);

    function Ye(ee) {
      var Pe;
      return {
        ...qe.d.store,
        yaw: qe.d.store.yaw + (null !== (Pe = Me.e[ee].previewYaw) && void 0 !== Pe ? Pe : 0)
      }
    }

    function te(ee, Pe) {
      ee instanceof Promise ? ee.then(Pe).catch((ee => {
        console.error("Couldn't open the preview", ee)
      })) : Pe(ee)
    }
    class le {
      constructor(ee) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, te(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
        }))
      }
      show(ee) {
        var Pe;
        this.view = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.show(ee)
      }
      resize(ee, Pe) {
        var Ne;
        this.size = {
          width: ee,
          height: Pe
        }, null === (Ne = this.opened) || void 0 === Ne || Ne.resize(ee, Pe)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    class se {
      constructor(ee) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), te(ee, (ee => {
          if (this.closed) ee.close();
          else {
            this.opened = ee, null !== this.size && ee.resize(...this.size);
            for (const [Pe, Ne] of this.cosmetics) ee.setCosmetic(Pe, Ne);
            null !== this.armour && ee.setArmour(this.armour), this.still && ee.setStill(!0), this.sceneShown && ee.showScene(!0), this.parked && ee.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.opened) || void 0 === Pe ? void 0 : Pe.isReady()) && void 0 !== ee && ee
      }
      setCosmetic(ee, Pe) {
        var Ne;
        this.cosmetics.set(ee, Pe), null === (Ne = this.opened) || void 0 === Ne || Ne.setCosmetic(ee, Pe)
      }
      setNametag(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setNametag(ee)
      }
      playEmote(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.playEmote(ee)
      }
      setArmour(ee) {
        var Pe;
        this.armour = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setArmour(ee)
      }
      showScene(ee) {
        var Pe;
        this.sceneShown = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.showScene(ee)
      }
      setParked(ee) {
        var Pe;
        this.parked = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setParked(ee)
      }
      setStill(ee) {
        var Pe;
        this.still = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setStill(ee)
      }
      setOrbit(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setOrbit(ee)
      }
      resetCamera() {
        var ee;
        null === (ee = this.opened) || void 0 === ee || ee.resetCamera()
      }
      setZoom(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setZoom(ee)
      }
      async untilDrawn(ee) {
        var Pe;
        await this.ready, await (null === (Pe = this.opened) || void 0 === Pe ? void 0 : Pe.untilDrawn(ee))
      }
      drawWaitState() {
        var ee, Pe, Ne;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ee = null === (Pe = (Ne = this.opened).drawWaitState) || void 0 === Pe ? void 0 : Pe.call(Ne)) && void 0 !== ee ? ee : {}
      }
      cantDraw() {
        var ee, Pe, Ne;
        return null !== (ee = null === (Pe = this.opened) || void 0 === Pe || null === (Ne = Pe.cantDraw) || void 0 === Ne ? void 0 : Ne.call(Pe)) && void 0 !== ee && ee
      }
      resize() {
        for (var ee, Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        this.size = Ne, null === (ee = this.opened) || void 0 === ee || ee.resize(...Ne)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    const Qe = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ee) {
        this.host = ee
      }
      setDefaultHost(ee) {
        this.makeDefault = ee
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ee) {
        return new le(this.current().openMob(ee))
      }
      openPet(ee) {
        return new le(this.current().openPet(ee))
      }
      openMobLineup(ee) {
        return new le(this.current().openMobLineup(ee))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ee, Pe) {
        return new se(this.current().openCharacter(ee, Pe))
      }
    };
    (0, ye.f)((() => Qe.client()))
  },
  38992: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me.d,
      e: () => Ye,
      f: () => Me.f
    });
    var Me = Ne(39e3);
    class qe {
      constructor(ee) {
        this.load = ee, this.loaded = null, this.loading = null
      }
      run(ee) {
        return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
          throw this.loading = null, ee
        })), this.loading.then(ee))
      }
    }
    class ye {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new qe((() => Promise.all([Ne.e(104), Ne.e(139), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(366), Ne.e(341), Ne.e(340), Ne.e(110), Ne.e(260), Ne.e(137), Ne.e(227), Ne.e(328), Ne.e(178), Ne.e(169), Ne.e(365), Ne.e(363), Ne.e(109), Ne.e(364), Ne.e(127), Ne.e(177)]).then((() => Ne(44603))))), this.characterScene = new qe((() => Promise.all([Ne.e(104), Ne.e(139), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(219), Ne.e(366), Ne.e(341), Ne.e(340), Ne.e(110), Ne.e(260), Ne.e(296), Ne.e(137), Ne.e(227), Ne.e(328), Ne.e(132), Ne.e(178), Ne.e(169), Ne.e(365), Ne.e(363), Ne.e(109), Ne.e(364), Ne.e(127), Ne.e(226)]).then((() => Ne(45513)))))
      }
      openMob(ee) {
        return this.mobScene.run((Pe => Pe.openMobPreview(ee)))
      }
      openPet(ee) {
        return this.mobScene.run((Pe => Pe.openPetPreview(ee)))
      }
      openMobLineup(ee) {
        return this.mobScene.run((Pe => Pe.openMobLineupPreview(ee)))
      }
      openCharacter(ee, Pe) {
        return this.characterScene.run((Ne => Ne.openCharacterPreview(ee, Pe)))
      }
    }

    function Ye(ee) {
      return Me.f.openMobLineup(ee)
    }
    Me.f.setDefaultHost((() => new ye))
  },
  41129: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => We,
      C: () => Se,
      G: () => je,
      c: () => ve,
      d: () => de,
      g: () => Je,
      j: () => Ke,
      n: () => Fe,
      q: () => Ze,
      s: () => Ve,
      v: () => pe,
      z: () => ze
    });
    var Me = Ne(7228);
    const qe = 30,
      ye = 4,
      Ye = 10,
      te = 5,
      le = 3;
    let se = 0,
      Qe = [],
      xe = !1,
      Re = !1,
      Le = null,
      me = !1,
      he = Number.NEGATIVE_INFINITY,
      ue = [],
      He = [],
      Xe = [];

    function de() {
      0 === se && (xe = !1, Re = !1, Le = null, me = !1), se++;
      let ee = !1;
      return () => {
        ee || (ee = !0, se--)
      }
    }

    function Ve() {
      var ee;
      let Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qe,
        Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      se + Qe.length === 0 && (xe = !1);
      const Me = {
        fps: Pe,
        costAware: null !== (ee = Ne.costAware) && void 0 !== ee && ee
      };
      return Me.costAware && !Qe.some(ke) && (He = []), Qe.push(Me), () => {
        const ee = Qe.indexOf(Me);
        ee >= 0 && Qe.splice(ee, 1)
      }
    }

    function Fe(ee) {
      ee && !Re && (Re = !0, Le = performance.now())
    }

    function Se() {
      return Le
    }

    function Ze(ee) {
      me = ee
    }

    function je() {
      return me
    }

    function Ke(ee) {
      xe = ee
    }

    function ze() {
      return se > 0
    }

    function We(ee) {
      if ((0, Me.c)(ee), se + Qe.length > 0) {
        const Pe = De() ? He.length < le ? 0 : Math.min(...He) : 0;
        if (xe || ee - he < function(ee, Pe) {
            return Math.max(1e3 / ee, Ye * Pe)
          }(Math.min(se > 0 ? qe : 1 / 0, ...Qe.map((ee => ee.fps))), Pe) - ye) return !1
      }
      return he = ee, !0
    }

    function ke(ee) {
      return ee.costAware
    }

    function De() {
      return 0 === se && Qe.length > 0 && Qe.every(ke)
    }

    function Je() {
      const ee = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Xe.push(ee), () => (Xe = Xe.filter((Pe => Pe !== ee)), ee)
    }

    function ve(ee) {
      return ue.push(ee), () => {
        ue = ue.filter((Pe => Pe !== ee))
      }
    }

    function pe(ee) {
      De() && (He.push(ee), He.length > te && He.shift());
      for (const Me of Xe) Me.draws++, Me.costMs += ee, Me.maxMs = Math.max(Me.maxMs, ee);
      if (0 === ue.length) return;
      const Pe = ue;
      ue = [];
      for (const Me of Pe) try {
        Me()
      } catch (Ne) {
        console.warn("[bloxd-previews] an after-draw callback threw", Ne)
      }
    }
  },
  41152: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    const Me = {
      wait: function(ee) {
        return new Promise((Pe => {
          setTimeout(Pe, ee)
        }))
      },
      stallMs: 2e4
    };
    class qe {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me;
        this.url = ee, this.options = Pe, this.timing = Ne, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ee
      }
      ready() {
        if (null === this.fetched) {
          const ee = new AbortController;
          this.fetchAbort = ee, this.fetched = this.fetchWithRetries(ee.signal).then((Pe => (this.fetchAbort === ee && (this.fetchAbort = null), Pe)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(ee) {
        for (let Pe = 0;; Pe++) {
          const Ne = new URL(this.url);
          if (Pe > 0 && Ne.searchParams.set("cache-bust", `${Date.now()}-${Pe}`), await this.fetchWhole(Ne, ee)) return this.scriptUrl = Ne, !0;
          if (Pe >= 3 || ee.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Pe), ee.aborted) return !1
        }
      }
      async fetchWhole(ee, Pe) {
        const Ne = new AbortController;
        let Me;
        const qe = () => {
            clearTimeout(Me), Me = setTimeout((() => {
              Ne.abort()
            }), this.timing.stallMs)
          },
          ye = () => {
            Ne.abort()
          };
        Pe.addEventListener("abort", ye, {
          once: !0
        }), qe();
        try {
          var Ye;
          const Pe = await fetch(ee, {
            signal: Ne.signal
          });
          if (!Pe.ok) return !1;
          const Me = null === (Ye = Pe.body) || void 0 === Ye ? void 0 : Ye.getReader();
          if (!Me) return !1;
          for (;;) {
            const {
              done: ee
            } = await Me.read();
            if (ee) return !0;
            qe()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Me), Pe.removeEventListener("abort", ye)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);