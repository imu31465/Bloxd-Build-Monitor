export const id = 274;
export const ids = [274];
export const modules = {
  40847: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => mY,
      h: () => PY,
      l: () => jY
    });
    var lY = bY(40842),
      HY = bY(6121),
      vY = bY(40856),
      qY = bY(6137);
    const BY = new(bY(40861).d)(new URL(bY.p + bY.u(44), bY.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var VY = bY(1180),
      yY = bY(105);
    const pY = 3e4,
      ZY = 1e4;
    let fY = null,
      CY = !1,
      oY = 0;
    const FY = new Map;
    const xY = !1;

    function KY() {
      return !CY && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, yY.isWebKit)()
    }

    function eY(YY) {
      var QY;
      CY || console.warn(`[loading-character] pictures are taken on the page, as their worker ${YY}`), CY = !0, null === (QY = fY) || void 0 === QY || QY.then((YY => {
        YY.terminate()
      }), (() => {})), fY = null;
      for (const bY of FY.values()) bY("failed");
      FY.clear()
    }

    function DY() {
      return fY ??= (async () => {
        const YY = await async function() {
          return await BY.ready(), BY.start()
        }(), QY = new Promise(((QY, bY) => {
          YY.onmessage = bY => {
            var lY;
            let {
              data: HY
            } = bY;
            "started" !== HY.type ? "failed" !== HY.type ? (null === (lY = FY.get(HY.id)) || void 0 === lY || lY(HY.url), FY.delete(HY.id)) : eY(`failed a picture (${HY.message})`) : QY(YY)
          }, YY.onerror = YY => {
            YY.preventDefault();
            const QY = YY.message || "its script did not load or run";
            eY(`stopped (${QY})`), bY(new Error(QY))
          }
        }));
        return (0, VY.h)(QY, pY, `did not start in ${pY/1e3} s`).catch((QY => {
          throw YY.terminate(), QY
        }))
      })(), fY
    }
    const GY = 480,
      AY = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function LY(YY, QY) {
      try {
        performance.measure(YY, {
          start: QY,
          end: performance.now()
        })
      } catch {}
    }

    function mY(YY) {
      const QY = Math.min(YY.width, Math.round(YY.height * HY.e));
      return {
        canvas: YY,
        x: Math.round((YY.width - QY) / 2),
        width: QY,
        y: 0,
        height: YY.height
      }
    }

    function PY(YY, QY, bY, HY) {
      return new Promise((vY => {
        let BY = !1;
        const pY = HY => {
          (0, lY.b)((() => {
            if (!QY() || !YY.isConnected) return void vY();
            const lY = mY(YY),
              fY = rY(lY);
            if (null === fY) return void vY();
            if ("kp" === bY.wanted(fY.height)) return bY.kp(), void vY();
            const GY = (0, qY.k)(),
              PY = () => {
                HY > 1 && QY() ? pY(HY - 1) : vY()
              },
              cY = YY => {
                const QY = performance.now();
                bY.taken(YY, fY.height, GY), LY(AY.keep, QY)
              },
              hY = performance.now(),
              wY = !BY && xY && KY() ? function(YY, QY) {
                const {
                  canvas: bY,
                  x: lY,
                  width: HY
                } = YY;
                try {
                  if ((0, yY.isBlink)()) {
                    const YY = {
                      resizeWidth: QY.width,
                      resizeHeight: QY.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(bY, lY, 0, HY, bY.height, YY).then((YY => ({
                      bitmap: YY,
                      crop: {
                        x: 0,
                        width: YY.width
                      }
                    })))
                  }
                  return createImageBitmap(bY).then((YY => ({
                    bitmap: YY,
                    crop: {
                      x: lY,
                      width: HY
                    }
                  })))
                } catch {
                  return null
                }
              }(lY, fY) : null;
            if (null === wY) {
              const YY = jY(lY);
              return LY(AY.page, hY), null === YY ? void PY() : (cY(YY), void vY())
            }
            LY(AY.snapshot, hY);
            (async () => {
              let YY;
              try {
                YY = await wY
              } catch {
                return BY = !0, void PY()
              }
              const QY = await async function(YY, QY, bY, lY) {
                let HY = null;
                if (!CY) try {
                  HY = await DY()
                } catch (pY) {
                  eY(`did not start (${String(pY)})`)
                }
                if (null === HY || CY) return YY.close(), "failed";
                const vY = ++oY,
                  qY = new Promise((YY => {
                    FY.set(vY, YY)
                  })),
                  BY = {
                    type: "picture",
                    id: vY,
                    bitmap: YY,
                    crop: QY,
                    width: bY,
                    height: lY
                  };
                try {
                  HY.postMessage(BY, [YY])
                } catch (pY) {
                  return FY.delete(vY), YY.close(), eY(`refused a picture (${String(pY)})`), "failed"
                }
                const yY = `did not answer in ${ZY/1e3} s`;
                return (0, VY.h)(qY, ZY, yY).catch((() => (eY(yY), "failed")))
              }(YY.bitmap, YY.crop, fY.width, fY.height).catch((() => "failed"));
              LY(AY.worker, hY), null !== QY && "failed" !== QY ? (cY(QY), vY()) : PY()
            })()
          }))
        };
        pY(HY)
      }))
    }

    function rY(YY) {
      let {
        width: QY,
        height: bY
      } = YY;
      if (QY <= 0 || bY <= 0) return null;
      const lY = Math.min(1, GY / bY);
      return {
        width: Math.max(1, Math.round(QY * lY)),
        height: Math.max(1, Math.round(bY * lY))
      }
    }

    function jY(YY) {
      const QY = rY(YY);
      if (null === QY) return null;
      const {
        canvas: bY,
        x: lY,
        width: HY,
        y: qY,
        height: BY
      } = YY, VY = document.createElement("canvas");
      VY.width = QY.width, VY.height = QY.height;
      const yY = VY.getContext("2d", {
        willReadFrequently: !0
      });
      return yY ? (yY.drawImage(bY, lY, qY, HY, BY, 0, 0, VY.width, VY.height), (0, vY.b)(yY.getImageData(0, 0, VY.width, VY.height).data) ? VY.toDataURL("image/webp", .85) : null) : null
    }
  },
  40856: (YY, QY, bY) => {
    function lY(YY) {
      for (let QY = 3; QY < YY.length; QY += 4)
        if (0 !== YY[QY]) return !0;
      return !1
    }
    bY.d(QY, {
      b: () => lY
    })
  },
  38525: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    const lY = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      HY = {
        ...lY,
        radius: 33,
        target: [0, 3.9, 0]
      },
      vY = {
        player: lY,
        store: HY,
        showcase: {
          ...HY,
          target: [0, 1.9, 0]
        }
      }
  },
  38520: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      f: () => yY
    });
    var lY = bY(2004),
      HY = bY(38525);

    function vY(YY) {
      var QY;
      return {
        ...HY.b.store,
        yaw: HY.b.store.yaw + (null !== (QY = lY.e[YY].previewYaw) && void 0 !== QY ? QY : 0)
      }
    }

    function qY(YY, QY) {
      YY instanceof Promise ? YY.then(QY).catch((YY => {
        console.error("Couldn't open the preview", YY)
      })) : QY(YY)
    }
    class BY {
      constructor(YY) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, qY(YY, (YY => {
          this.closed ? YY.close() : (this.opened = YY, null !== this.size && YY.resize(this.size.width, this.size.height), null !== this.view && YY.show(this.view))
        }))
      }
      show(YY) {
        var QY;
        this.view = YY, null === (QY = this.opened) || void 0 === QY || QY.show(YY)
      }
      resize(YY, QY) {
        var bY;
        this.size = {
          width: YY,
          height: QY
        }, null === (bY = this.opened) || void 0 === bY || bY.resize(YY, QY)
      }
      close() {
        var YY;
        this.closed = !0, null === (YY = this.opened) || void 0 === YY || YY.close(), this.opened = null
      }
    }
    class VY {
      constructor(YY) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(YY).then((YY => YY.ready)), qY(YY, (YY => {
          if (this.closed) YY.close();
          else {
            this.opened = YY, null !== this.size && YY.resize(...this.size);
            for (const [QY, bY] of this.cosmetics) YY.setCosmetic(QY, bY);
            null !== this.armour && YY.setArmour(this.armour), this.still && YY.setStill(!0), this.parked && YY.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var YY, QY;
        return null !== (YY = null === (QY = this.opened) || void 0 === QY ? void 0 : QY.isReady()) && void 0 !== YY && YY
      }
      setCosmetic(YY, QY) {
        var bY;
        this.cosmetics.set(YY, QY), null === (bY = this.opened) || void 0 === bY || bY.setCosmetic(YY, QY)
      }
      setNametag(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setNametag(YY)
      }
      playEmote(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.playEmote(YY)
      }
      setArmour(YY) {
        var QY;
        this.armour = YY, null === (QY = this.opened) || void 0 === QY || QY.setArmour(YY)
      }
      setParked(YY) {
        var QY;
        this.parked = YY, null === (QY = this.opened) || void 0 === QY || QY.setParked(YY)
      }
      setStill(YY) {
        var QY;
        this.still = YY, null === (QY = this.opened) || void 0 === QY || QY.setStill(YY)
      }
      setOrbit(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setOrbit(YY)
      }
      resetCamera() {
        var YY;
        null === (YY = this.opened) || void 0 === YY || YY.resetCamera()
      }
      setZoom(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setZoom(YY)
      }
      async untilDrawn(YY) {
        var QY;
        await this.ready, await (null === (QY = this.opened) || void 0 === QY ? void 0 : QY.untilDrawn(YY))
      }
      resize() {
        for (var YY, QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        this.size = bY, null === (YY = this.opened) || void 0 === YY || YY.resize(...bY)
      }
      close() {
        var YY;
        this.closed = !0, null === (YY = this.opened) || void 0 === YY || YY.close(), this.opened = null
      }
    }
    const yY = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(YY) {
        this.host = YY
      }
      setDefaultHost(YY) {
        this.makeDefault = YY
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(YY) {
        return new BY(this.current().openMob(YY))
      }
      openPet(YY) {
        return new BY(this.current().openPet(YY))
      }
      openMobLineup(YY) {
        return new BY(this.current().openMobLineup(YY))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(YY, QY) {
        return new VY(this.current().openCharacter(YY, QY))
      }
    }
  },
  38514: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY.b,
      d: () => qY,
      f: () => lY.f
    });
    var lY = bY(38520);
    class HY {
      constructor(YY) {
        this.load = YY, this.loaded = null, this.loading = null
      }
      run(YY) {
        return null !== this.loaded ? YY(this.loaded) : (this.loading ??= this.load().then((YY => (this.loaded = YY, YY)), (YY => {
          throw this.loading = null, YY
        })), this.loading.then(YY))
      }
    }
    class vY {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new HY((() => Promise.all([bY.e(132), bY.e(97), bY.e(98), bY.e(101), bY.e(100), bY.e(102), bY.e(99), bY.e(344), bY.e(320), bY.e(319), bY.e(104), bY.e(241), bY.e(130), bY.e(308), bY.e(247), bY.e(155), bY.e(208), bY.e(103), bY.e(343), bY.e(121), bY.e(298)]).then((() => bY(43803))))), this.characterScene = new HY((() => Promise.all([bY.e(132), bY.e(97), bY.e(98), bY.e(101), bY.e(100), bY.e(102), bY.e(99), bY.e(199), bY.e(344), bY.e(320), bY.e(319), bY.e(104), bY.e(241), bY.e(273), bY.e(130), bY.e(308), bY.e(125), bY.e(247), bY.e(155), bY.e(208), bY.e(103), bY.e(343), bY.e(121), bY.e(206)]).then((() => bY(44786)))))
      }
      openMob(YY) {
        return this.mobScene.run((QY => QY.openMobPreview(YY)))
      }
      openPet(YY) {
        return this.mobScene.run((QY => QY.openPetPreview(YY)))
      }
      openMobLineup(YY) {
        return this.mobScene.run((QY => QY.openMobLineupPreview(YY)))
      }
      openCharacter(YY, QY) {
        return this.characterScene.run((bY => bY.openCharacterPreview(YY, QY)))
      }
    }

    function qY(YY) {
      return lY.f.openMobLineup(YY)
    }
    lY.f.setDefaultHost((() => new vY))
  },
  40842: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => DY,
      f: () => fY,
      h: () => xY,
      j: () => oY,
      l: () => CY,
      p: () => GY,
      r: () => KY,
      v: () => eY,
      z: () => FY
    });
    var lY = bY(6861);
    const HY = 30,
      vY = 4;
    let qY = 0,
      BY = [],
      VY = !1,
      yY = !1,
      pY = Number.NEGATIVE_INFINITY,
      ZY = [];

    function fY() {
      0 === qY && (VY = !1, yY = !1), qY++;
      let YY = !1;
      return () => {
        YY || (YY = !0, qY--)
      }
    }

    function CY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HY;
      qY + BY.length === 0 && (VY = !1);
      const QY = {
        fps: YY
      };
      return BY.push(QY), () => {
        const YY = BY.indexOf(QY);
        YY >= 0 && BY.splice(YY, 1)
      }
    }

    function oY(YY) {
      YY && (yY = !0)
    }

    function FY() {
      return yY
    }

    function xY(YY) {
      VY = YY
    }

    function KY() {
      return qY > 0
    }

    function eY(YY) {
      return (0, lY.e)(YY), !(qY + BY.length > 0 && (VY || YY - pY < 1e3 / Math.min(qY > 0 ? HY : 1 / 0, ...BY.map((YY => YY.fps))) - vY)) && (pY = YY, !0)
    }

    function DY(YY) {
      return ZY.push(YY), () => {
        ZY = ZY.filter((QY => QY !== YY))
      }
    }

    function GY() {
      if (0 === ZY.length) return;
      const YY = ZY;
      ZY = [];
      for (const bY of YY) try {
        bY()
      } catch (QY) {
        console.warn("[bloxd-previews] an after-draw callback threw", QY)
      }
    }
  },
  40861: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    const lY = {
      wait: function(YY) {
        return new Promise((QY => {
          setTimeout(QY, YY)
        }))
      },
      stallMs: 2e4
    };
    class HY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lY;
        this.url = YY, this.options = QY, this.timing = bY, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = YY
      }
      ready() {
        if (null === this.fetched) {
          const YY = new AbortController;
          this.fetchAbort = YY, this.fetched = this.fetchWithRetries(YY.signal).then((QY => (this.fetchAbort === YY && (this.fetchAbort = null), QY)))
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
      async fetchWithRetries(YY) {
        for (let QY = 0;; QY++) {
          const bY = new URL(this.url);
          if (QY > 0 && bY.searchParams.set("cache-bust", `${Date.now()}-${QY}`), await this.fetchWhole(bY, YY)) return this.scriptUrl = bY, !0;
          if (QY >= 3 || YY.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** QY), YY.aborted) return !1
        }
      }
      async fetchWhole(YY, QY) {
        const bY = new AbortController;
        let lY;
        const HY = () => {
            clearTimeout(lY), lY = setTimeout((() => {
              bY.abort()
            }), this.timing.stallMs)
          },
          vY = () => {
            bY.abort()
          };
        QY.addEventListener("abort", vY, {
          once: !0
        }), HY();
        try {
          var qY;
          const QY = await fetch(YY, {
            signal: bY.signal
          });
          if (!QY.ok) return !1;
          const lY = null === (qY = QY.body) || void 0 === qY ? void 0 : qY.getReader();
          if (!lY) return !1;
          for (;;) {
            const {
              done: YY
            } = await lY.read();
            if (YY) return !0;
            HY()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(lY), QY.removeEventListener("abort", vY)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);