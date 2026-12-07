export const id = 84;
export const ids = [84];
export const modules = {
  43578: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx,
      g: () => Px
    });
    const Zx = "The world isn't loaded, so no blocks can be seen.",
      Px = "The world isn't loaded, so nothing in it can be seen."
  },
  6642: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx
    });
    var Zx = gx(24),
      Px = gx(32),
      Ux = gx(1540),
      bx = gx(4468);
    const Fx = 3e4,
      fx = 1e3;

    function zx() {
      return "visible" === document.visibilityState && "inGame" === Zx.e.get("gameState") && (0, Ux.w)()
    }

    function kx(xx, px) {
      (0, bx.l)() || function(xx, px, gx) {
        let Zx = 0;
        const Px = setInterval((() => {
          px() && (Zx += fx, Zx >= xx && (clearInterval(Px), gx()))
        }), fx)
      }(Fx, zx, (() => {
        px().then((() => {
          xx(`saved for the player after ${Fx/1e3} s of play`), (0, bx.t)(), Px.m.Ak("chat", {
            content: [{
              str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
              style: {
                color: "#ffd84a"
              }
            }]
          })
        }))
      }))
    }
  },
  36762: (xx, px, gx) => {
    function Zx(xx, px) {
      return 0 === xx.length ? 0 : xx[Math.min(xx.length - 1, Math.floor(px * xx.length))]
    }

    function Px(xx) {
      return xx.toFixed(1)
    }
    gx.d(px, {
      e: () => Px,
      g: () => Zx
    })
  },
  41578: (xx, px, gx) => {
    gx.d(px, {
      d: () => zx,
      g: () => kx,
      j: () => Yx,
      l: () => dx,
      n: () => vx
    });
    var Zx = gx(6642),
      Px = gx(36762),
      Ux = gx(4468);
    const bx = 20,
      Fx = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];

    function fx(xx) {
      return [...xx].sort(((xx, px) => xx - px))
    }
    const zx = [];

    function kx(xx, px, gx) {
      return `${xx},${px},${gx}`
    }
    class sx {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(xx, px) {
        var gx;
        const Zx = null !== (gx = this.pending.get(xx)) && void 0 !== gx ? gx : [];
        Zx.push({
          editAt: px,
          meshJobId: 0
        }), this.pending.set(xx, Zx)
      }
      frame(xx) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, xx - this.lastFrameAt)), this.lastFrameAt = xx, this.frames++, xx - this.windowStart >= 1e3 && this.summarise(xx)
      }
      sent(xx, px, gx, Zx, Px, Ux, bx) {
        this.jobs.set(px, {
          sentAt: bx,
          receivedAt: 0,
          ahead: gx,
          inFlight: Zx,
          capacity: Px,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, gx), this.maxCapacity = Math.max(this.maxCapacity, Px);
        for (const fx of null !== (Fx = this.pending.get(xx)) && void 0 !== Fx ? Fx : []) {
          var Fx;
          Ux.includes(fx.meshJobId) || (fx.meshJobId = px)
        }
      }
      received(xx, px, gx) {
        const Zx = this.jobs.get(xx);
        void 0 !== Zx && (this.roundTrips.push(gx - Zx.sentAt), Zx.receivedAt = gx, Zx.jobMs = px)
      }
      failed(xx) {
        this.jobs.delete(xx)
      }
      reassign(xx, px, gx) {
        this.jobs.delete(px);
        for (const Px of null !== (Zx = this.pending.get(xx)) && void 0 !== Zx ? Zx : []) {
          var Zx;
          Px.meshJobId === px && (Px.meshJobId = gx)
        }
      }
      applied(xx, px, gx) {
        const Zx = this.jobs.get(px);
        this.jobs.delete(px), void 0 !== Zx && this.show(xx, Zx, gx, (xx => xx.meshJobId === px))
      }
      emptied(xx, px) {
        const gx = {
          sentAt: px,
          receivedAt: px,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(xx, gx, px, (() => !0))
      }
      show(xx, px, gx, Zx) {
        const Px = this.pending.get(xx);
        if (!Px) return;
        const Ux = Px.filter((Px => !Zx(Px) || (this.record(xx, Px.editAt, px, gx), !1)));
        Ux.length > 0 ? this.pending.set(xx, Ux) : this.pending.delete(xx)
      }
      Fs(xx) {
        this.reported += xx, this === wx && this.reported >= bx && null !== Nx && (Nx(), Nx = null)
      }
      record(xx, px, gx, Zx) {
        const Px = {
          totalMs: Zx - px,
          slotMs: gx.sentAt - px,
          workerMs: gx.receivedAt - gx.sentAt,
          applyMs: Zx - gx.receivedAt,
          ahead: gx.ahead,
          inFlight: gx.inFlight,
          capacity: gx.capacity,
          jobMs: gx.jobMs
        };
        if (this.edits[this.nextEdit] = Px, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Px.totalMs), this.Fs(1), Px.totalMs < 100 || ++this.outliers > 5) return;
        const bx = xx => Math.round(xx);
        (0, Ux.i)("remesh", `slow edit (${xx}) shown in ${bx(Px.totalMs)} ms: slot ${bx(Px.slotMs)}, worker ${bx(Px.workerMs)} (${Px.ahead} ahead, ${Px.inFlight}/${Px.capacity} in flight; job ${bx(Px.jobMs)}), apply ${bx(Px.applyMs)}`)
      }
      summarise(xx) {
        const px = (xx - this.windowStart) / 1e3;
        for (const [gx, Zx] of this.pending) {
          const px = Zx.filter((px => xx - px.editAt <= 1e4));
          this.gaveUp += Zx.length - px.length, this.Fs(Zx.length - px.length), px.length > 0 ? this.pending.set(gx, px) : this.pending.delete(gx)
        }
        for (const [gx, Zx] of this.jobs) xx - Zx.sentAt > (Zx.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(gx);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const xx = fx(this.roundTrips),
            gx = fx(this.windowEdits),
            Zx = Math.max(0, this.outliers - 5);
          (0, Ux.i)("remesh", `${Math.round(this.frames/px)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Px.g)(xx,.5))} max ${Math.round((0,Px.g)(xx,1))} ms | ${gx.length} edits shown, p50 ${Math.round((0,Px.g)(gx,.5))} max ${Math.round((0,Px.g)(gx,1))} ms${Zx>0?`, ${Zx} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = xx, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const xx = Fx.map((xx => {
          const px = fx(this.edits.map((px => px[xx])));
          return `${xx}: p50 ${Math.round((0,Px.g)(px,.5))} p90 ${Math.round((0,Px.g)(px,.9))} max ${Math.round((0,Px.g)(px,1))}`
        }));
        return [`${this.edits.length} edits`, ...xx].join("\n")
      }
      dump() {
        const xx = this.edits.map((xx => Fx.map((px => Math.round(10 * xx[px]) / 10)).join(",")));
        return [this.stats(), Fx.join(","), ...xx].join("\n")
      }
    }
    class ax {
      constructor(xx, px) {
        this.log = xx, this.Va = px
      }
      edit(xx, px, gx) {
        const [Zx, Px, Ux] = this.Va.ys.jUx(xx, px, gx), bx = this.Va.ys.Bl.el(Zx, Px, Ux);
        bx && bx.Cl && this.log.edit(kx(Zx, Px, Ux), performance.now())
      }
      sent(xx, px, gx, Zx, Px) {
        this.log.sent(kx(xx.i, xx.j, xx.k), px, gx, Zx, Px, zx, performance.now())
      }
      received(xx) {
        this.log.received(xx.meshJobId, xx.jobMs, performance.now())
      }
      failed(xx) {
        this.log.failed(xx)
      }
      applied(xx, px) {
        this.log.applied(kx(xx.i, xx.j, xx.k), px, performance.now())
      }
    }
    let wx = null,
      Nx = null,
      lx = !1,
      Ix = null;

    function cx() {
      return new Promise((xx => {
        null !== wx && wx.reported >= bx ? xx() : Nx = xx
      }))
    }

    function vx() {
      const xx = new sx;
      return wx = xx, (0, Ux.h)("remesh", (() => xx.dump())), (0, Ux.d)("remeshStats", (() => {
        console.log(xx.stats())
      })), lx || (lx = !0, (0, Zx.e)((xx => {
        (0, Ux.i)("remesh", xx)
      }), cx)), xx
    }

    function dx(xx) {
      const px = vx();
      Ix = new ax(px, xx), xx.YH.meshProbe = Ix, xx.on("beforeRender", (() => {
        px.frame(performance.now())
      }))
    }

    function Yx(xx, px, gx) {
      var Zx;
      null === (Zx = Ix) || void 0 === Zx || Zx.edit(xx, px, gx)
    }
  },
  37019: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    const Zx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Px = {
        ...Zx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Ux = {
        player: Zx,
        store: Px,
        showcase: {
          ...Px,
          target: [0, 1.9, 0]
        }
      }
  },
  36803: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    const Zx = new Set(["chunkBorders"])
  },
  40323: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      e: () => Zx
    });
    const Zx = 3,
      Px = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  37012: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      e: () => zx
    });
    var Zx = gx(1887),
      Px = gx(37019);

    function Ux(xx) {
      var px;
      return {
        ...Px.d.store,
        yaw: Px.d.store.yaw + (null !== (px = Zx.d[xx].previewYaw) && void 0 !== px ? px : 0)
      }
    }

    function bx(xx, px) {
      xx instanceof Promise ? xx.then(px).catch((xx => {
        console.error("Couldn't open the preview", xx)
      })) : px(xx)
    }
    class Fx {
      constructor(xx) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, bx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
        }))
      }
      show(xx) {
        var px;
        this.view = xx, null === (px = this.opened) || void 0 === px || px.show(xx)
      }
      resize(xx, px) {
        var gx;
        this.size = {
          width: xx,
          height: px
        }, null === (gx = this.opened) || void 0 === gx || gx.resize(xx, px)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    class fx {
      constructor(xx) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), bx(xx, (xx => {
          if (this.closed) xx.close();
          else {
            this.opened = xx, null !== this.size && xx.resize(...this.size);
            for (const [px, gx] of this.cosmetics) xx.setCosmetic(px, gx);
            null !== this.armour && xx.setArmour(this.armour), this.still && xx.setStill(!0), this.parked && xx.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var xx, px;
        return null !== (xx = null === (px = this.opened) || void 0 === px ? void 0 : px.isReady()) && void 0 !== xx && xx
      }
      setCosmetic(xx, px) {
        var gx;
        this.cosmetics.set(xx, px), null === (gx = this.opened) || void 0 === gx || gx.setCosmetic(xx, px)
      }
      setNametag(xx) {
        var px;
        null === (px = this.opened) || void 0 === px || px.setNametag(xx)
      }
      playEmote(xx) {
        var px;
        null === (px = this.opened) || void 0 === px || px.playEmote(xx)
      }
      setArmour(xx) {
        var px;
        this.armour = xx, null === (px = this.opened) || void 0 === px || px.setArmour(xx)
      }
      setParked(xx) {
        var px;
        this.parked = xx, null === (px = this.opened) || void 0 === px || px.setParked(xx)
      }
      setStill(xx) {
        var px;
        this.still = xx, null === (px = this.opened) || void 0 === px || px.setStill(xx)
      }
      setOrbit(xx) {
        var px;
        null === (px = this.opened) || void 0 === px || px.setOrbit(xx)
      }
      resetCamera() {
        var xx;
        null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
      }
      async untilDrawn(xx) {
        var px;
        await this.ready, await (null === (px = this.opened) || void 0 === px ? void 0 : px.untilDrawn(xx))
      }
      resize() {
        for (var xx, px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        this.size = gx, null === (xx = this.opened) || void 0 === xx || xx.resize(...gx)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    const zx = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(xx) {
        this.host = xx
      }
      setDefaultHost(xx) {
        this.makeDefault = xx
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(xx) {
        return new Fx(this.current().openMob(xx))
      }
      openPet(xx) {
        return new Fx(this.current().openPet(xx))
      }
      openMobLineup(xx) {
        return new Fx(this.current().openMobLineup(xx))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(xx, px) {
        return new fx(this.current().openCharacter(xx, px))
      }
    }
  },
  42954: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      reportShaderPackCouldntRun: () => sx,
      reportShaderPackFailedInGame: () => ax,
      reportShaderPackSession: () => wx
    });
    var Zx = gx(739),
      Px = gx(897),
      Ux = gx(1825),
      bx = gx(2215),
      Fx = gx(1834),
      fx = gx(39935),
      zx = gx(1061),
      kx = gx(4873);

    function sx(xx) {
      (0, bx.reportClientError)("matchmake_failed", xx, Zx.i[Zx.i.SHADER_PACK])
    }

    function ax() {
      sx("shaderPack:failedToCompile"), kx.shaderPackPage.loadActive().then((async xx => {
        if (null !== xx && void 0 !== xx && xx.presetCopy) {
          const {
            turnOffFailedPreset: px
          } = await gx.e(162).then((() => gx(8720)));
          await px(xx.presetCopy)
        }
      })).catch((xx => {
        console.error("Failed to turn off the shader pack preset", xx)
      }))
    }
    async function wx(xx, px) {
      var gx;
      const Zx = null === (gx = await kx.shaderPackPage.preload()) || void 0 === gx ? void 0 : gx.listing,
        bx = (0, fx.d)();
      Zx && null !== bx && await Fx.e.reportShaderPackSession(xx, {
        packId: Zx.packId,
        sourceHash: Zx.sourceHash,
        game: (0, Ux.e)(px, Px.A, "other"),
        playSessionId: bx,
        visitSessionId: (0, zx.getVisitSessionId)()
      })
    }
  },
  36855: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(1551);

    function Px() {
      var xx, px;
      return null !== (xx = null === (px = screen.orientation) || void 0 === px ? void 0 : px.type) && void 0 !== xx ? xx : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Ux = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Px() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Px(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Zx.Jl)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const xx of this.resizers) xx()
          }
        }), 1e3)
      }
      heldSizer(xx) {
        let px = !1;
        return () => {
          if (px && this.isHeld()) return null;
          const gx = xx();
          return px ||= null !== gx, gx
        }
      }
      onRelease(xx) {
        return this.resizers.add(xx), () => {
          this.resizers.delete(xx)
        }
      }
    }
  },
  11370: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      h: () => Px
    });
    let Zx = Promise.resolve();

    function Px(xx) {
      Zx = xx
    }

    function Ux() {
      return Zx
    }
  },
  39941: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      d: () => bx
    });
    let Zx = 0;
    const Px = new Set;

    function Ux(xx) {
      Zx++;
      const px = () => {
        if (Zx--, 0 === Zx)
          for (const xx of [...Px]) xx()
      };
      return xx.then(px, px), xx
    }

    function bx(xx) {
      return new Promise((px => {
        let gx = !1;
        const Ux = () => {
            gx || (gx = !0, clearTimeout(bx), Px.delete(Ux), setTimeout(px, 0))
          },
          bx = setTimeout(Ux, xx);
        0 !== Zx ? Px.add(Ux) : Ux()
      }))
    }
  },
  39908: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      d: () => Ux
    });
    const Zx = 2;

    function Px(xx) {
      var px;
      return !0 !== (null === xx || void 0 === xx ? void 0 : xx.saveData) && !/2g$/.test(null !== (px = null === xx || void 0 === xx ? void 0 : xx.effectiveType) && void 0 !== px ? px : "")
    }

    function Ux() {
      return Px(navigator.connection)
    }

    function bx() {
      return xx = navigator.connection, px = navigator.hardwareConcurrency, void 0 !== xx && Px(xx) && "cellular" !== xx.type && void 0 !== px && px > 0 && px <= Zx;
      var xx, px
    }
  },
  44910: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      h: () => zx,
      l: () => fx
    });
    var Zx = gx(2176);
    const Px = 33177600,
      Ux = 3e4;
    let bx = !1;

    function Fx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Fx = 1,
        type: fx = "image/png",
        quality: zx
      } = Zx;
      return xx.qs() ? bx ? Promise.reject(new Error("A screenshot is already being taken")) : (bx = !0, new Promise(((Zx, kx) => {
        let sx, ax = 2,
          wx = null;
        const Nx = () => {
          var px;
          bx = !1, null === (px = wx) || void 0 === px || px(), clearTimeout(sx);
          try {
            xx.restoreSize()
          } catch (gx) {
            console.error("A screenshot couldn't size the canvas back", gx)
          }
        };
        sx = setTimeout((() => {
          Nx(), kx(new Error("No frame was drawn to capture"))
        }), Ux);
        try {
          const Zx = function(xx, px, gx) {
            const Zx = Math.max(1, xx),
              Ux = Math.max(1, px),
              bx = Math.min(1, gx / Math.max(Zx, Ux), Math.sqrt(Px / (Zx * Ux)));
            return {
              width: Math.max(1, Math.floor(Zx * bx)),
              height: Math.max(1, Math.floor(Ux * bx))
            }
          }(px, gx, xx.maxTextureSize);
          xx.resize(Zx.width, Zx.height, Fx * Zx.width / Math.max(1, px))
        } catch (lx) {
          return Nx(), void kx(lx)
        }
        wx = xx.onFrameDrawn((() => {
          if (ax--, ax > 0) return;
          const {
            canvas: px
          } = xx, gx = {
            width: px.width,
            height: px.height
          };
          try {
            "toBlob" in px ? px.toBlob((xx => {
              xx ? Zx({
                blob: xx,
                ...gx
              }) : kx(new Error("The canvas gave no image"))
            }), fx, zx) : px.convertToBlob({
              type: fx,
              quality: zx
            }).then((xx => {
              Zx({
                blob: xx,
                ...gx
              })
            }), kx)
          } catch (lx) {
            kx(lx)
          } finally {
            Nx()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function fx(xx) {
      return xx.qs() ? new Promise(((px, gx) => {
        let Zx;
        const Px = xx.onFrameDrawn((() => {
          Px(), clearTimeout(Zx), createImageBitmap(xx.canvas).then(px, gx)
        }));
        Zx = setTimeout((() => {
          Px(), gx(new Error("No frame was drawn to take"))
        }), Ux)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function zx(xx, px, gx) {
      try {
        const Px = await Fx(xx, px, gx);
        (0, Zx.d)(Px.blob, `bloxd-screenshot-${Px.width}x${Px.height}-${Date.now()}.png`)
      } catch (Px) {
        console.error("Error taking screenshot:", Px)
      }
    }
  },
  41304: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    const Zx = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  42897: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(475),
      Px = gx(825),
      Ux = gx(47);

    function bx() {
      Ux.e.setItem(Zx.Eb, Ux.e.getItem(Zx.Eb) + 1), (0, Px.is99NightsCrazyGamesBundle)() && Ux.e.setItem(Zx.Cb, Ux.e.getItem(Zx.Cb) + 1)
    }
  },
  36835: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      g: () => Px
    });
    let Zx = null;

    function Px() {
      Zx = performance.now()
    }

    function Ux() {
      return Zx
    }
  },
  44806: (xx, px, gx) => {
    gx.d(px, {
      A: () => Ex,
      C: () => Kx,
      G: () => ex,
      J: () => Qx,
      L: () => Bx,
      M: () => Sx,
      P: () => Gx,
      R: () => yx,
      c: () => ux,
      g: () => tx,
      h: () => Cx,
      l: () => ix,
      p: () => Hx,
      r: () => Tx,
      u: () => Wx,
      v: () => Xx,
      w: () => Jx,
      x: () => Dx
    });
    var Zx = gx(1715),
      Px = gx(32),
      Ux = gx(1540),
      bx = gx(3846),
      Fx = gx(6843),
      fx = gx(6814),
      zx = gx(5505);
    let kx, sx = !1,
      ax = !1,
      wx = !1,
      Nx = !1;
    const lx = 1300,
      Ix = 3e3;
    let cx = 0,
      vx = !1,
      dx = !1,
      Yx = 0;
    const qx = 2;
    let hx = !1,
      nx = !1;
    const ox = new Set,
      Lx = new Set;

    function Tx() {
      return sx
    }

    function Cx() {
      return dx
    }

    function Hx() {
      return nx
    }

    function Bx() {
      return (0, Ux.w)() && !nx
    }

    function ex(xx) {
      let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (xx !== nx) {
        nx = xx;
        for (const xx of [...Lx]) xx(nx);
        px && Gx()
      }
    }

    function Xx(xx) {
      return Lx.add(xx), () => {
        Lx.delete(xx)
      }
    }

    function yx() {
      (0, Fx.i)(bx.y.Menu, (0, Ux.w)() ? 0 : bx.y.Menu)
    }

    function Dx() {
      dx = !1, Yx = 0, yx(), Gx()
    }

    function Jx(xx) {
      return ox.add(xx), () => {
        ox.delete(xx)
      }
    }

    function Qx(xx) {
      ax = !1, xx !== sx && (sx = xx, Nx = !1, clearTimeout(kx), wx = !sx && hx, sx ? (vx = !1, dx = !1, Yx = 0) : Bx() && !hx && (dx = !0), hx = !1, sx && !Bx() && mx(), jx(), wx && Gx())
    }

    function Kx(xx) {
      xx !== vx && (vx = xx, xx || Gx())
    }

    function Wx() {
      ax = !1, Nx || !0 !== (0, zx.k)() || (Nx = !0, clearTimeout(kx), kx = setTimeout(Ox, lx))
    }

    function tx() {
      return (!ax || performance.now() - cx > Ix) && (ax = (0, fx.L)().lockPointer(), cx = performance.now()), ax
    }

    function Ox() {
      Vx() && Mx() && tx()
    }

    function Vx() {
      return Bx() && !sx && !vx && !(0, Zx.j)()
    }

    function Mx() {
      return wx && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, zx.d)()
    }

    function Gx() {
      Bx() ? Vx() && !dx && Mx() && tx() : sx && !hx && mx()
    }

    function Sx() {
      dx ? (0, zx.h)() ? rx() : Yx = qx : Gx()
    }

    function ux() {
      Yx > 0 && 0 === --Yx && rx()
    }

    function ix() {
      Yx = 0
    }

    function rx() {
      Vx() && !0 === (0, zx.k)() && tx()
    }

    function mx() {
      hx = !0, (0, fx.L)().unlockPointer()
    }

    function Ex() {
      ax = !1, wx = !1, Nx = !1, clearTimeout(kx), vx = !1, dx = !1, Yx = 0, hx = !1;
      const xx = sx;
      sx = !1, xx && jx()
    }

    function jx() {
      for (const xx of [...ox]) xx(sx);
      Px.m.Ak("pointerLockUpdate", sx)
    }
  },
  43670: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax,
      f: () => Fx,
      j: () => sx,
      k: () => zx,
      m: () => bx,
      n: () => kx,
      r: () => fx
    });
    let Zx = null,
      Px = null,
      Ux = null;

    function bx(xx) {
      Zx = xx
    }

    function Fx() {
      return Zx
    }

    function fx(xx) {
      Px = xx
    }

    function zx() {
      return Px
    }

    function kx(xx) {
      Ux = xx
    }

    function sx() {
      return Ux
    }

    function ax() {
      var xx, px;
      return !0 === (null === (xx = Px) || void 0 === xx || null === (px = xx.currentViewer) || void 0 === px ? void 0 : px.inPlayback)
    }
  },
  44726: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx
    });
    var Zx = gx(43578),
      Px = gx(40323);

    function Ux(xx) {
      return {
        current: () => xx,
        watch: () => () => {}
      }
    }

    function bx() {}
    const Fx = Object.freeze([0, 0, 0]),
      fx = {
        states: {
          health: Ux({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Ux({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Ux({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Ux({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Ux({}),
          creativeVisibility: Ux({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Ux(null),
          heldItemAim: Ux({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Ux(!1),
          gliderBoostFuel: Ux(0),
          flight: Ux({
            canFly: !1,
            flying: !1
          }),
          crafting: Ux({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Ux({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Ux({}),
          fullInventory: Ux(!1),
          crosshairTarget: Ux({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Ux(!0),
          freeCamera: Ux({
            allowed: !1,
            movesFly: !1
          }),
          replay: Ux(null),
          replayEdits: Ux(null),
          replayRecorder: Ux(Px.c),
          replayVideoExporting: Ux(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: bx,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: bx,
          setInventoryOpen: bx,
          changeIronChestPasskey: bx,
          dragReplayCamera: bx,
          applyTemporaryThirdPerson: bx,
          holdEmoteWheel: bx,
          recordFlyingMiddleText: bx,
          focusCrafting: bx,
          craftRecipe: () => ({
            kF: 0,
            sk: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: bx,
          setShopOpen: bx,
          buyShopItem: bx,
          saveBedwarsQuickBuy: bx,
          lobbyManage: bx,
          sendChatMessage: () => !1,
          ignorePlayer: bx,
          reportPlayer: bx,
          reportWorldCodeChat: bx,
          requestDiscordReportKey: bx,
          reportLobbyOrGame: bx,
          playEmote: bx,
          updateMyCosmetic: bx,
          writeOnBoard: bx,
          writeBook: bx,
          writeNameTag: bx,
          setCustomLobbyBlock: bx,
          openIronChest: bx,
          sendCodeCollab: bx,
          clickCodeBlock: bx,
          bindCustomButtonKeys: bx,
          pressCustomButton: bx,
          moveReplayFreecam: bx,
          holdReplayFreecamVertical: bx,
          respawn: bx,
          wakeUp: bx,
          requestLeaderboard: bx,
          completeTask: bx,
          setServerCookie: bx,
          achievementRequest: bx,
          answerUiRequest: bx,
          chooseRewardedAd: bx,
          setCameraZoom: bx,
          setFreeCameraMovesFly: bx,
          setBlockHighlight: bx,
          setCrosshairInteractPrompt: bx,
          setLookSensitivity: bx,
          replayAction: bx,
          setReplayPlaying: bx,
          seekReplay: bx,
          setReplayCameraMode: bx,
          syncReplayCameraMode: bx,
          setReplayCameraKeyframe: bx,
          moveReplayCameraKeyframe: bx,
          deleteReplayCameraKeyframes: bx,
          setReplayPlaybackMark: bx,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: bx,
          exportReplayVideo: bx,
          toggleRecording: bx,
          saveClip: bx,
          setRecorderPrefs: bx,
          setReplayViewerOpen: bx
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Zx.e,
          worldCodeAiGameState: () => Zx.g
        },
        lookups: {
          localPos: () => Fx,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  6832: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      g: () => Ux,
      j: () => Fx
    });
    var Zx = gx(3846),
      Px = gx(6839);

    function Ux(xx) {
      let {
        action: px,
        flags: gx
      } = xx;
      return "mid-fire" === px && 0 !== (gx & Zx.c.AltLeftClick)
    }
    const bx = new Set;

    function Fx(xx) {
      return bx.add(xx), () => {
        bx.delete(xx)
      }
    }

    function fx(xx) {
      const px = Px.d[255 & xx];
      if (void 0 === px) return;
      const gx = xx >>> 8 & 255,
        Ux = {
          action: px,
          down: 0 !== (gx & Zx.c.Down),
          flags: gx,
          press: xx >>> 16
        };
      for (const Zx of bx) Zx(Ux)
    }
  },
  40174: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx,
      g: () => ax,
      i: () => cx,
      m: () => zx
    });
    var Zx = gx(24),
      Px = gx(3846),
      Ux = gx(3851),
      bx = gx(3859),
      Fx = gx(3995),
      fx = gx(32);

    function zx(xx, px) {
      return (!(0, bx.b)() || 0 === xx && 0 === px) && (0, Ux.B)(Px.i.Joystick, 0, xx, px, 0)
    }
    const kx = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function sx(xx) {
      return xx.classList.contains("TouchKeyHit") && wx() ? null : xx.firstElementChild
    }

    function ax(xx) {
      return xx.classList.contains("TouchKeyHit") && !xx.classList.contains("CanvasZone") ? {
        whole: !wx(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Nx(sx(xx))
      }
    }

    function wx() {
      return document.documentElement.classList.contains(Fx.p)
    }

    function Nx(xx) {
      return !(xx instanceof HTMLElement) || xx.offsetWidth <= 0 || xx.offsetHeight <= 0 ? null : {
        width: xx.offsetWidth,
        height: xx.offsetHeight
      }
    }

    function lx(xx, px) {
      const gx = xx => Math.min(65535, Math.round(4 * xx));
      return (gx(xx) | gx(px) << 16) >>> 0
    }

    function Ix(xx) {
      return {
        x: xx.left + xx.width / 2,
        y: xx.top + xx.height / 2,
        radius: Math.min(xx.width, xx.height) / 2
      }
    }
    const cx = new class {
      constructor(xx) {
        this.write = xx, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        px ? this.elements.set(xx, {
          element: px,
          hidden: gx
        }) : this.elements.delete(xx), this.measureOne(xx)
      }
      measure() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = xx.left, this.canvasTop = xx.top;
        for (const px of this.elements.keys()) this.measureOne(px)
      }
      hitZone(xx, px) {
        let gx = null,
          Zx = 1;
        for (const Px of this.elements.keys()) {
          const Ux = this.shown(Px);
          if (!Ux) continue;
          const {
            rect: bx,
            element: Fx
          } = Ux, fx = Ix(bx), zx = Math.max(0, bx.width / 2 - fx.radius), kx = Math.max(0, bx.height / 2 - fx.radius), ax = Math.max(0, Math.abs(xx - fx.x) - zx), wx = Math.max(0, Math.abs(px - fx.y) - kx), lx = Fx.firstElementChild;
          let cx = Math.hypot(ax, wx) / fx.radius;
          const vx = Nx(sx(Fx));
          vx && (cx = Math.min(cx, Math.max(2 * Math.abs(xx - fx.x) / vx.width, 2 * Math.abs(px - fx.y) / vx.height))), cx < Zx && (gx = {
            code: Px,
            element: Fx,
            key: lx,
            ...fx
          }, Zx = cx)
        }
        return gx
      }
      measureOne(xx) {
        const px = this.shown(xx);
        if (!px) return void this.write(Px.i.TouchZone, xx, 0, 0, 0);
        const {
          rect: gx,
          element: Zx
        } = px, Ux = Ix(gx);
        this.write(Px.i.TouchZone, xx, Ux.x - this.canvasLeft, Ux.y - this.canvasTop, lx(gx.width, gx.height));
        const bx = Nx(sx(Zx));
        this.write(Px.i.TouchZone, 256 | xx, 0, 0, bx ? lx(bx.width, bx.height) : 0)
      }
      shown(xx) {
        const px = this.elements.get(xx),
          gx = Zx.e.get("worldPanelHud");
        if (!px || px.hidden || "none" === gx) return null;
        const Px = px.element.getBoundingClientRect();
        return Px.width <= 0 || Px.height <= 0 ? null : {
          rect: Px,
          element: px.element
        }
      }
    }(Ux.B);
    (0, fx.n)(Fx.h, (() => {
      cx.measure()
    }))
  },
  44784: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx,
      e: () => zx
    });
    var Zx = gx(44788),
      Px = gx(42797),
      Ux = gx(39933),
      bx = gx(39433),
      Fx = gx(39558);
    const fx = Zx.b.timeForPlayerToConnect - 1e4;
    async function zx(xx, px, gx, Zx) {
      let fx;
      try {
        fx = await xx.getTrafficCode()
      } catch (Nx) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Nx), new Fx.B(Nx)
      }
      const {
        gameNameWithVariation: zx,
        lobbyName: kx
      } = px, sx = () => {
        const px = (0, Ux.f)(xx, zx, kx, fx, (xx => {
          var px;
          return null !== (px = null === gx || void 0 === gx ? void 0 : gx.isUsingCustomGameTexturePack(xx)) && void 0 !== px && px
        }));
        px.joinOptions.wasmClient = !0;
        const Px = (0, bx.D)();
        return null !== Px && (px.joinOptions.renderBackend = Px), px.joinOptions.joinAdHold = Zx, px
      }, {
        roomName: ax,
        joinOptions: wx
      } = sx();
      return {
        endpoint: px.endpoint,
        roomName: ax,
        joinOptions: wx,
        session: {
          gameNameWithVariation: zx,
          lobbyName: kx,
          playerDbId: xx.whamm
        },
        optionsAfterRefusal: async px => await (0, Px.c)(xx, px) ? sx().joinOptions : null
      }
    }
  },
  39250: (xx, px, gx) => {
    gx.d(px, {
      b: () => vx,
      f: () => sx,
      h: () => lx,
      k: () => wx,
      n: () => ax,
      r: () => dx,
      t: () => Ix,
      v: () => cx,
      x: () => Nx
    });
    const Zx = 30,
      Px = 4;
    let Ux = 0,
      bx = [],
      Fx = !1,
      fx = !1,
      zx = Number.NEGATIVE_INFINITY,
      kx = [];

    function sx() {
      0 === Ux && (Fx = !1, fx = !1), Ux++;
      let xx = !1;
      return () => {
        xx || (xx = !0, Ux--)
      }
    }

    function ax() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zx;
      Ux + bx.length === 0 && (Fx = !1);
      const px = {
        fps: xx
      };
      return bx.push(px), () => {
        const xx = bx.indexOf(px);
        xx >= 0 && bx.splice(xx, 1)
      }
    }

    function wx(xx) {
      xx && (fx = !0)
    }

    function Nx() {
      return fx
    }

    function lx(xx) {
      Fx = xx
    }

    function Ix() {
      return Ux > 0
    }

    function cx(xx) {
      return !(Ux + bx.length > 0 && (Fx || xx - zx < 1e3 / Math.min(Ux > 0 ? Zx : 1 / 0, ...bx.map((xx => xx.fps))) - Px)) && (zx = xx, !0)
    }

    function vx(xx) {
      return kx.push(xx), () => {
        kx = kx.filter((px => px !== xx))
      }
    }

    function dx() {
      if (0 === kx.length) return;
      const xx = kx;
      kx = [];
      for (const gx of xx) try {
        gx()
      } catch (px) {
        console.warn("[bloxd-previews] an after-draw callback threw", px)
      }
    }
  },
  7101: (xx, px, gx) => {
    function Zx(xx, px) {
      return bx(xx, px)
    }

    function Px(xx, px) {
      return bx(Ux(xx), Ux(px))
    }

    function Ux(xx) {
      var px, gx, Zx, Px, Ux;
      return {
        textureOverrides: null !== (px = xx.textureOverrides) && void 0 !== px ? px : {},
        modelOverrides: null !== (gx = xx.modelOverrides) && void 0 !== gx ? gx : {},
        skyBoxes: null !== (Zx = xx.skyBoxes) && void 0 !== Zx ? Zx : {},
        customCss: null !== (Px = xx.customCss) && void 0 !== Px ? Px : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Ux = xx.animations) && void 0 !== Ux ? Ux : {}
      }
    }

    function bx(xx, px) {
      if (xx === px) return !0;
      if ("object" !== typeof xx || "object" !== typeof px || null === xx || null === px || Array.isArray(xx) !== Array.isArray(px)) return !1;
      const gx = xx,
        Zx = px,
        Px = Object.keys(gx);
      return Px.length === Object.keys(Zx).length && Px.every((xx => Object.prototype.hasOwnProperty.call(Zx, xx) && bx(gx[xx], Zx[xx])))
    }
    gx.d(px, {
      b: () => Px,
      c: () => Zx
    })
  },
  44837: (xx, px, gx) => {
    gx.d(px, {
      b: () => hx,
      f: () => Yx,
      g: () => lx,
      i: () => Nx
    });
    var Zx = gx(2280),
      Px = gx(1455),
      Ux = gx(42793),
      bx = gx(8568),
      Fx = gx(39577),
      fx = gx(39558);
    const zx = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      kx = 3,
      sx = [500, 1500];

    function ax(xx) {
      const px = new URL(xx);
      return {
        secure: "https:" === px.protocol || "wss:" === px.protocol,
        host: px.host,
        pathname: px.pathname.replace(/\/+$/, ""),
        search: px.searchParams.toString()
      }
    }

    function wx(xx, px, gx) {
      const {
        secure: Zx,
        host: Px,
        pathname: Ux,
        search: bx
      } = ax(xx);
      return `${Zx?"https":"http"}://${Px}${Ux}/matchmake/${px}/${encodeURIComponent(gx)}${bx?`?${bx}`:""}`
    }

    function Nx(xx, px) {
      var gx;
      const Zx = null !== (gx = px.protocol) && void 0 !== gx ? gx : "ws";
      if ("ws" !== Zx) throw new Error(`seat reservation asks for the ${Zx} transport`);
      const {
        secure: Px,
        host: Ux,
        pathname: bx,
        search: Fx
      } = ax(xx), fx = new URLSearchParams(Fx);
      fx.append("sessionId", px.sessionId), px.reconnectionToken && fx.append("reconnectionToken", px.reconnectionToken);
      return `${Px?"wss":"ws"}://${px.room.publicAddress||`${Ux}${bx}`}/${px.room.processId}/${px.room.roomId}?${fx.toString()}`
    }
    async function lx(xx, px, gx) {
      var Fx;
      let zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ax = null !== (Fx = zx.sleep) && void 0 !== Fx ? Fx : Zx.d,
        Nx = new Px.b(zx.signal),
        lx = new bx.d((() => {
          (0, Px.g)(Nx.controller, new bx.f("seat"))
        })),
        {
          signal: dx
        } = Nx;
      try {
        const Zx = await (0, Ux.g)((() => async function(xx, px, gx, Zx) {
          var Ux;
          const {
            signal: bx,
            sleep: Fx
          } = Zx, zx = wx(xx, "joinOrCreate", px), ax = JSON.stringify(gx);
          let Nx = null;
          for (let wx = 0; wx < kx; wx++) {
            var lx;
            if (wx > 0) await Fx(null !== (lx = sx[wx - 1]) && void 0 !== lx ? lx : 1500, bx);
            let xx;
            (0, Px.o)(bx);
            try {
              xx = await cx(zx, ax, Zx)
            } catch (dx) {
              (0, Px.o)(bx), Nx = Ix(dx);
              continue
            }
            const {
              response: px,
              answer: gx,
              refusal: Ux,
              lost: kx
            } = xx;
            if (null === kx) {
              if (null !== Ux) throw vx(Ux, gx);
              if (px.ok && null !== gx && nx(gx)) return gx;
              Nx = new fx.z(`seat request answered HTTP ${px.status}${null===gx?" without JSON":" without a seat"}`, !1, void 0, px.status)
            } else Nx = Ix(kx.error)
          }
          throw null !== (Ux = Nx) && void 0 !== Ux ? Ux : new fx.z("seat request made no attempt", !1)
        }(xx, px, gx, {
          ...zx,
          signal: dx,
          sleep: ax
        })), dx, ax);
        return lx.answered(), Zx
      } finally {
        lx.stop(), Nx.unfollow()
      }
    }

    function Ix(xx) {
      return new fx.z(xx instanceof Error ? xx.message : String(xx), !0, xx)
    }
    async function cx(xx, px, gx) {
      var Zx;
      const {
        signal: Ux
      } = gx, bx = null !== (Zx = gx.fetch) && void 0 !== Zx ? Zx : fetch, Fx = await bx(xx, {
        method: "POST",
        headers: {
          ...zx,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: px,
        credentials: "include",
        signal: Ux
      }), {
        answer: fx,
        lost: kx
      } = await async function(xx) {
        try {
          const px = await xx.json();
          return {
            answer: "object" === typeof px && null !== px ? px : null,
            lost: null
          }
        } catch (px) {
          return {
            answer: null,
            lost: px instanceof SyntaxError ? null : {
              error: px
            }
          }
        }
      }(Fx), sx = null !== fx && "string" === typeof fx.error ? fx.error : null;
      var ax;
      null !== sx && (null === (ax = gx.onRefusal) || void 0 === ax || ax.call(gx));
      return (0, Px.o)(Ux), {
        response: Fx,
        answer: fx,
        refusal: sx,
        lost: kx
      }
    }

    function vx(xx, px) {
      return new fx.q(xx, "number" === typeof(null === px || void 0 === px ? void 0 : px.code) ? px.code : 0, (0, Fx.n)(xx).text)
    }
    class dx extends Error {
      constructor(xx, px) {
        super(xx), this.code = px, this.name = "SeatHttpError"
      }
    }
    async function Yx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: Px,
        answer: Ux,
        refusal: bx,
        lost: Fx
      } = await cx(wx(xx, "reconnect", px), JSON.stringify({
        reconnectionToken: gx
      }), Zx);
      if (null !== Fx) throw Fx.error;
      if (!Px.ok) {
        const xx = null !== Ux && "number" === typeof Ux.code && 0 !== Ux.code ? Ux.code : Px.status;
        throw new dx(`the seat's reconnect was refused: ${null!==bx&&void 0!==bx?bx:`HTTP ${Px.status}`}`, xx)
      }
      if (null !== bx) throw vx(bx, Ux);
      if (null === Ux || !nx(Ux)) throw new Error("the seat's reconnect answered " + (null === Ux ? "without JSON" : "without a seat"));
      return {
        ...Ux,
        reconnectionToken: gx
      }
    }
    const qx = 10;

    function hx(xx) {
      if (xx.byteLength < 2 || xx[0] !== qx) return null;
      const px = 2 + xx[1];
      return px > xx.byteLength ? null : (new TextDecoder).decode(xx.subarray(2, px))
    }

    function nx(xx) {
      const px = xx.room;
      return "string" === typeof xx.sessionId && "object" === typeof px && null !== px && "string" === typeof px.roomId && "string" === typeof px.processId && "string" === typeof px.name
    }
  },
  7099: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      i: () => Fx
    });
    var Zx = gx(2751),
      Px = gx(7101);
    let Ux = null;

    function bx(xx) {
      Ux = {
        pack: xx.metaData.id === Zx.e ? null : xx
      }
    }

    function Fx(xx) {
      return !(null === Ux || !(0, Px.c)(Ux.pack, xx)) && (Ux = null, !0)
    }
  },
  41330: (xx, px, gx) => {
    gx.d(px, {
      b: () => yx,
      c: () => Dx,
      f: () => Cx,
      g: () => Jx,
      j: () => Wx,
      m: () => tx,
      q: () => Tx
    });
    var Zx = gx(41334),
      Px = gx(61),
      Ux = gx(12);

    function bx(xx, px) {
      for (let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; gx + px.length <= xx.length; gx++) {
        let Zx = 0;
        for (; Zx < px.length && xx[gx + Zx] === px[Zx];) Zx++;
        if (Zx === px.length) return gx
      }
      return -1
    }
    const Fx = ["chrome-extension", "extension"],
      fx = ["http", "https", "ws", "wss", "ftp"],
      zx = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      kx = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function sx(xx) {
      const px = bx("ABCDEFGHIJKLMNOPQRSTUVWXYZ", xx);
      return -1 === px ? xx : "abcdefghijklmnopqrstuvwxyz" [px]
    }

    function ax(xx, px, gx, Zx) {
      for (let Px = 0; Px < Zx.length; Px++)
        if (gx - px === Zx[Px].length && bx(xx, Zx[Px], px) === px) return !0;
      return !1
    }

    function wx(xx, px) {
      const gx = bx(xx, "://");
      if (-1 === gx) return xx;
      let Zx = "";
      for (let bx = 0; bx < gx; bx++) Zx += sx(xx[bx]);
      const Px = Zx + "://";
      let Ux = "";
      for (let bx = gx + 3; bx < xx.length && (":" !== xx[bx] || "[" === Ux[0]); bx++) Ux += sx(xx[bx]);
      if ("" === Ux) return Px;
      if (function(xx, px) {
          for (let gx = bx(xx, px); - 1 !== gx; gx = bx(xx, px, gx + 1))
            for (let Zx = gx + px.length; Zx < xx.length; Zx++) {
              const px = xx[Zx];
              if ("@" === px) return !0;
              if ("/" === px || "\n" === px || " " === px || "?" === px || "#" === px) break
            }
          return !1
        }(px, xx)) return Px + "-";
      const wx = ax(Zx, 0, Zx.length, fx);
      if (wx && "[" === Ux[0]) return Px + "ip";
      for (let bx = 0; bx < Ux.length; bx++)
        if (!((Nx = Ux[bx]) >= "a" && Nx <= "z" || Nx >= "0" && Nx <= "9" || "." === Nx || "-" === Nx || "_" === Nx)) return Px + "-";
      var Nx;
      return ax(Zx, 0, Zx.length, Fx) ? Px + Ux : Px + (wx ? function(xx) {
        let px = xx.length;
        px > 0 && "." === xx[px - 1] && px--;
        let gx = 0,
          Zx = -1,
          Px = -1;
        for (let Fx = 0; Fx < px; Fx++) "." === xx[Fx] && (Px = Zx, Zx = gx, gx = Fx + 1);
        let Ux = gx < px;
        for (let Fx = gx; Fx < px; Fx++) Ux = Ux && xx[Fx] >= "0" && xx[Fx] <= "9";
        if (Ux || px - gx > 2 && "0" === xx[gx] && "x" === xx[gx + 1]) return "ip";
        if (-1 === Zx || ax(xx, gx, px, zx)) return "local";
        let bx = "";
        for (let Fx = px - gx === 2 && ax(xx, Zx, gx - 1, kx) && -1 !== Px ? Px : Zx; Fx < px; Fx++) bx += xx[Fx];
        return bx
      }(Ux) : "-")
    }
    const Nx = /[(@\s]([^\s(@]+)$/,
      lx = /:\d/;

    function Ix(xx) {
      return "(" === xx || ")" === xx || "@" === xx || "," === xx || " " === xx || "\t" === xx
    }

    function cx(xx, px) {
      let gx = px;
      for (; gx > 0 && !Ix(xx[gx - 1]);) gx--;
      let Zx = px;
      for (; Zx < xx.length && !Ix(xx[Zx]);) Zx++;
      let Px = "";
      for (let Ux = gx; Ux < Zx; Ux++) Px += xx[Ux];
      return Px
    }
    const vx = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      dx = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      Yx = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      qx = ".user.js";
    const hx = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function nx(xx, px) {
      let gx = "";
      for (let Zx = px.index + px[0].length; Zx < xx.length; Zx++) gx += xx[Zx];
      return gx
    }

    function ox(xx, px) {
      return 0 === bx(px[0], Px.d) ? function(xx, px) {
        if (function(xx, px) {
            const gx = "blob:",
              Zx = px.index - 5;
            let Px = 0;
            for (; Zx >= 0 && Px < 5 && xx[Zx + Px] === gx[Px];) Px++;
            return 5 === Px
          }(xx, px)) return "blob:" + Px.d;
        const gx = (0, Ux.n)(Ux.V, hx, [nx(xx, px)]);
        return Px.d + (null === gx ? "" : gx[1])
      }(xx, px) : wx(px[0], xx)
    }

    function Lx(xx, px) {
      let gx = 0;
      for (; gx < vx.length && vx[gx].origin !== px[0];) gx++;
      if (gx === vx.length) return ox(xx, px);
      const Zx = (0, Ux.n)(Ux.V, dx, [nx(xx, px)]),
        Px = null === Zx ? "" : function(xx) {
          let px = xx.length,
            gx = 0;
          for (; gx < qx.length && px > qx.length && xx[px - qx.length + gx] === qx[gx];) gx++;
          gx === qx.length && (px -= qx.length);
          let Zx = "",
            Px = !1;
          for (let Ux = 0; Ux < px; Ux++) {
            let px = xx[Ux];
            "+" === px ? px = " " : "%" === px && (px = "2" === xx[Ux + 1] && "0" === xx[Ux + 2] ? " " : "_", Ux += 2), -1 !== bx(Yx, px) ? (Zx += px, Px = !1) : Px || (Zx += "_", Px = !0)
          }
          return Zx
        }(Zx[1]);
      return "" === Px ? px[0] : vx[gx].tag + " " + Px
    }

    function Tx(xx, px) {
      return (0, Zx.F)(Hx(xx, px))
    }

    function Cx(xx, px, gx) {
      const Ux = (0, Px.e)(xx);
      let Fx = 0;
      for (; Fx < gx && -1 === bx(Ux, px[Fx]);) Fx++;
      return (0, Zx.j)(Hx(Ux, Fx < gx ? px[Fx] : null))
    }

    function Hx(xx, px) {
      var gx;
      const Zx = /[^\n]+/g,
        Px = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Fx = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let fx = null,
        zx = null,
        kx = (0, Ux.n)(Ux.V, Zx, [xx]);
      for (; null !== kx;) {
        const gx = (0, Ux.n)(Ux.V, Px, [kx[0]]),
          sx = null === px ? -1 : bx(kx[0], px);
        if (-1 !== sx) {
          if (null !== gx) return Lx(kx[0], gx);
          const xx = cx(kx[0], sx),
            px = (0, Ux.n)(Ux.V, Nx, [kx[0]]),
            Zx = null !== (0, Ux.n)(Ux.V, lx, [xx]) ? xx : null === px ? null : px[1],
            Px = null === Zx ? null : (0, Ux.n)(Ux.V, Fx, [Zx]);
          if (null !== Px && "" !== Px[1]) return Px[1]
        }
        null !== gx && (null === fx ? fx = gx[0] : null === zx && gx[0] !== fx && (zx = ox(kx[0], gx))), kx = (0, Ux.n)(Ux.V, Zx, [xx])
      }
      return null !== (gx = zx) && void 0 !== gx ? gx : null === fx ? "none" : "own"
    }
    const Bx = /:(\d+):(\d+)\)?$/;

    function ex(xx, px) {
      const gx = (0, Ux.n)(Ux.V, Bx, [px]);
      return null === gx ? xx : xx + ":" + gx[1] + ":" + gx[2]
    }

    function Xx(xx) {
      const px = /[^\n]+/g,
        gx = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let Zx = null,
        Px = "",
        Fx = !1,
        fx = (0, Ux.n)(Ux.V, px, [xx]);
      for (; null !== fx;) {
        const zx = (0, Ux.n)(Ux.V, gx, [fx[0]]),
          kx = null === zx ? (0, Ux.n)(Ux.V, Nx, [fx[0]]) : null,
          sx = null !== kx && null !== (0, Ux.n)(Ux.V, lx, [kx[1]]) && 0 !== bx(kx[1], "wasm:") ? kx[1] : null;
        if (null === Zx) null !== zx ? (Zx = zx[2], Px = zx[4]) : null !== sx && (Zx = "");
        else if (null !== zx) {
          if (Fx = !0, "" !== zx[1]) return {
            reader: "inline",
            frame: ex("blob", fx[0])
          };
          if (zx[2] !== Zx) {
            const xx = "moz-extension" === zx[3] || "safari-web-extension" === zx[3];
            let px = "";
            for (let gx = 0; gx < zx[5].length && gx < 20; gx++) px += zx[5][gx];
            return {
              reader: xx ? zx[3] : zx[2],
              frame: ex("" === px ? "-" : px, fx[0])
            }
          }
          if (zx[4] !== Px) return {
            reader: "inline",
            frame: ex("inline", fx[0])
          }
        } else if (null !== sx) {
          const xx = -1 !== bx(fx[0], "userscript") || -1 !== bx(fx[0], ".user.js");
          return {
            reader: xx ? "userscript" : "inline",
            frame: ex(xx ? "userscript" : "eval", fx[0])
          }
        }
        fx = (0, Ux.n)(Ux.V, px, [xx])
      }
      const zx = Fx ? "own" : "unknown";
      return {
        reader: zx,
        frame: zx
      }
    }

    function yx(xx) {
      return (0, Zx.h)(wx(Xx(xx).reader, xx))
    }

    function Dx(xx, px) {
      return (0, Zx.f)(Ox(px), Xx(xx).frame)
    }

    function Jx(xx, px) {
      if (null === xx) return null;
      let gx = "";
      for (let Zx = bx(xx, "://") + 3; Zx < xx.length && "/" !== xx[Zx]; Zx++) gx += xx[Zx];
      return (0, Zx.m)(gx, px)
    }
    const Qx = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function Kx(xx) {
      let px = "",
        gx = 0,
        Zx = 0;
      for (let Px = 0; Px <= xx.length; Px++)
        if (Px === xx.length || "\n" === xx[Px]) {
          let Fx = "";
          for (let px = Zx; px < Px; px++) Fx += xx[px];
          if (1 === gx && null !== (0, Ux.n)(Ux.V, Qx, [Fx])) {
            Zx = Px + 1;
            continue
          }
          1 === gx ? gx = 2 : 0 === gx && -1 !== bx(Fx, "://") && (gx = 1), px += Fx + "\n", Zx = Px + 1
        } return px
    }

    function Wx(xx) {
      const px = Kx(xx);
      return (0, Zx.D)(wx(Xx(px).reader, px))
    }

    function tx(xx, px) {
      return (0, Zx.z)(Ox(px), Xx(Kx(xx)).frame)
    }

    function Ox(xx) {
      if ("string" !== typeof xx || 0 === xx.length) return "-";
      let px = 2166136261;
      const gx = xx.length < 4096 ? xx.length : 4096;
      for (let Px = 0; Px <= gx; Px++) px ^= Px === gx ? xx.length : (0, Ux.n)(Ux.ab, xx, [Px]), px = px + (px << 1) + (px << 4) + (px << 7) + (px << 8) + (px << 24) >>> 0;
      let Zx = "";
      for (let Px = 28; Px >= 0; Px -= 4) Zx += "0123456789abcdef" [px >>> Px & 15];
      return Zx
    }
  },
  39289: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    const Zx = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  36766: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      g: () => Zx
    });
    const Zx = "bloxd-wasm-joined",
      Px = "bloxd-wasm-first-view"
  },
  44776: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      followPageUiPack: () => aa,
      loadGameAheadOfCode: () => pk,
      packForGame: () => sa,
      playWasmGame: () => oa,
      prefetchWasmPreviews: () => iz,
      setGamePackConfirm: () => ss,
      startWasmPlay: () => ca,
      startWasmPreviews: () => uz
    });
    var Zx = gx(909),
      Px = gx(1471),
      Ux = gx(739),
      bx = gx(42813),
      Fx = gx(2406),
      fx = gx(32),
      zx = gx(6360),
      kx = gx(1620),
      sx = gx(2126),
      ax = gx(1626),
      wx = gx(37102),
      Nx = gx(1547),
      lx = gx(11370),
      Ix = gx(897),
      cx = gx(4998),
      vx = gx(2268),
      dx = gx(5025);
    let Yx = null,
      qx = null,
      hx = null,
      nx = !1,
      ox = "previews",
      Lx = null,
      Tx = !1,
      Cx = 0;

    function Hx(xx) {
      ox = xx
    }

    function Bx(xx) {
      var px;
      const gx = xx instanceof Error ? xx.name : null;
      return null !== (px = Ix.e.find((xx => xx === gx))) && void 0 !== px ? px : "other"
    }

    function ex() {
      Yx ??= performance.now()
    }

    function Xx(xx) {
      qx ??= performance.now(), Lx = xx, Cx > 0 && yx()
    }

    function yx() {
      null !== qx && null !== Lx && (0, Nx.A)("wasm_loaded", qx, `${Lx}:${(0,cx.o)()}`)
    }
    const Dx = {
      ready: () => {
        vx.c.markAdmissionAwaited()
      },
      adEnded: () => {
        vx.c.markJoinAdEnded()
      },
      admitted: () => {
        vx.c.markAdmitted()
      }
    };
    var Jx = gx(42954),
      Qx = gx(42897),
      Kx = gx(39935),
      Wx = gx(1834),
      tx = gx(42793),
      Ox = gx(11321),
      Vx = gx(8568),
      Mx = gx(43670),
      Gx = gx(6814),
      Sx = gx(39550),
      ux = gx(44726),
      ix = gx(44678);
    const rx = {
      states: {
        health: !0,
        aura: !0,
        hotbar: !0,
        heldItemAim: !0,
        crouching: !0,
        flight: !0,
        gliderBoostFuel: !0,
        crosshairTarget: !0,
        inventory: !0,
        crafting: !0,
        stationItems: !0,
        itemInfo: !0,
        creativeVisibility: !0,
        fullInventory: !0,
        replay: !0,
        replayEdits: !0,
        replayRecorder: !0,
        replayVideoExporting: !0,
        players: !0,
        lobbyLeaderboardRows: !0,
        freeCamera: !0
      },
      events: {
        hotbarSlotRequested: !0,
        hotbarScrolled: !0,
        numberKeyPressed: !0,
        shotDamageToShow: !0,
        chatReceived: !0,
        chatRemoved: !0,
        chestToggled: !0,
        chestRefreshed: !0,
        inventorySynced: !0,
        inventoryDropRequested: !0,
        enchantingTableOpened: !0,
        localEffectUpdated: !0,
        kill: !0,
        replayUiActionRequested: !0,
        replayViewerRequested: !0,
        cosmeticsUpdated: !0,
        boardEditRequested: !0,
        ironChestOpenRequested: !0
      },
      commands: {
        clickCodeBlock: !0,
        selectHotbarSlot: !0,
        setCrosshairInteractPrompt: !0,
        sendChatMessage: !0,
        removeInventoryItem: !0,
        swapInventorySlots: !0,
        moveInventoryItem: !0,
        quickMoveInventoryItem: !0,
        setInventoryOpen: !0,
        closeChest: !0,
        focusCrafting: !0,
        craftRecipe: !0,
        salvageItem: !0,
        enchantItem: !0,
        changeIronChestPasskey: !0,
        openIronChest: !0,
        completeTask: !0,
        setServerCookie: !0,
        achievementRequest: !0,
        answerUiRequest: !0,
        requestLeaderboard: !0,
        chooseRewardedAd: !0,
        ignorePlayer: !0,
        reportPlayer: !0,
        reportWorldCodeChat: !0,
        requestDiscordReportKey: !0,
        reportLobbyOrGame: !0,
        updateMyCosmetic: !0,
        holdEmoteWheel: !0,
        writeOnBoard: !0,
        writeBook: !0,
        writeNameTag: !0,
        setCustomLobbyBlock: !0,
        sendCodeCollab: !0,
        replayAction: !0,
        setReplayPlaying: !0,
        seekReplay: !0,
        setReplayCameraMode: !0,
        syncReplayCameraMode: !0,
        setReplayCameraKeyframe: !0,
        moveReplayCameraKeyframe: !0,
        deleteReplayCameraKeyframes: !0,
        setReplayPlaybackMark: !0,
        cropReplay: !0,
        holdReplayForShaderPackFailure: !0,
        exportReplayVideo: !0,
        toggleRecording: !0,
        saveClip: !0,
        setRecorderPrefs: !0,
        setReplayViewerOpen: !0,
        recordFlyingMiddleText: !0,
        dragReplayCamera: !0,
        moveReplayFreecam: !0,
        holdReplayFreecamVertical: !0,
        setShopOpen: !0,
        buyShopItem: !0,
        saveBedwarsQuickBuy: !0,
        setFreeCameraMovesFly: !0,
        setBlockHighlight: !0,
        lobbyManage: !0
      },
      queries: {
        enchantingOffer: !0,
        worldCodeAiChunk: !0,
        worldCodeAiGameState: !0
      },
      lookups: {
        momentumFrac: !0,
        localPos: !0,
        targetedBlockPos: !0,
        blockAtViewPoint: !0,
        screenPos: !0,
        codeBlockClickable: !0,
        blocksStandingOn: !0,
        dropAhead: !0,
        replayCamera: !0,
        leaveGameReloadsPage: !0,
        freeCameraPos: !0
      }
    };

    function mx(xx) {
      const px = {
        ...ux.c[xx]
      };
      for (const gx of Object.keys(rx[xx])) delete px[gx];
      return px
    }

    function Ex() {
      var xx, px;
      return null === (xx = null === (px = (0, Sx.f)()) || void 0 === px ? void 0 : px.localPlayerAlive()) || void 0 === xx || xx
    }

    function jx() {
      var xx, px;
      return null !== (xx = null === (px = (0, Sx.f)()) || void 0 === px ? void 0 : px.localDeaths()) && void 0 !== xx ? xx : null
    }
    const Rx = {
        current: Ex,
        watch: xx => {
          let px = Ex(),
            gx = jx();
          return (0, Gx.A)((() => {
            const Zx = Ex(),
              Px = jx(),
              Ux = null !== Px && null !== gx && Px !== gx;
            gx = Px, Ux ? (px || xx(!0), xx(!1), Zx && xx(!0), px = Zx) : Zx !== px && (px = Zx, xx(Zx))
          }))
        }
      },
      Ax = {
        states: {
          ...mx("states"),
          localPlayerAlive: Rx
        },
        events: {
          ...mx("events"),
          localPlayerAliveSet: {
            watch: Rx.watch
          }
        },
        commands: {
          ...mx("commands"),
          respawn: () => {
            var xx;
            null === (xx = (0, Sx.f)()) || void 0 === xx || xx.respawn()
          },
          playEmote: xx => {
            var px;
            null === (px = (0, Sx.f)()) || void 0 === px || px.send(ix.e.PlayEmote, (0, ix.L)({
              dk: xx
            }))
          },
          applyTemporaryThirdPerson: xx => {
            var px;
            let {
              durationMs: gx
            } = xx;
            null === (px = (0, Sx.f)()) || void 0 === px || px.thirdPersonFor(gx)
          },
          bindCustomButtonKeys: xx => {
            var px;
            null === (px = (0, Sx.f)()) || void 0 === px || px.bindCustomButtonKeys(xx)
          },
          pressCustomButton: xx => {
            var px;
            let {
              id: gx,
              down: Zx
            } = xx;
            null === (px = (0, Sx.f)()) || void 0 === px || px.pressCustomButton(gx, Zx)
          },
          setLookSensitivity: () => {},
          wakeUp: xx => {
            const px = (0, ix.P)({
                Lb: xx
              }),
              gx = () => {
                const xx = (0, Sx.f)();
                return !(null !== xx && void 0 !== xx && xx.isSessionLive) || xx.send(ix.e.StopSleeping, px)
              };
            if (!gx()) {
              const xx = (0, Gx.A)((() => {
                gx() && xx()
              }))
            }
          },
          setCameraZoom: xx => {
            var px;
            null === (px = (0, Sx.f)()) || void 0 === px || px.setCameraZoom(xx)
          }
        },
        queries: mx("queries"),
        lookups: {
          ...mx("lookups"),
          cameraZoom: () => {
            var xx, px;
            return null !== (xx = null === (px = (0, Sx.f)()) || void 0 === px ? void 0 : px.cameraZoom()) && void 0 !== xx ? xx : 0
          }
        }
      };
    var xp = gx(39577),
      pp = gx(39558),
      gp = gx(39561),
      Zp = gx(44784),
      Pp = gx(1489),
      Up = gx(127),
      bp = gx(6084),
      Fp = gx(3066),
      fp = gx(1405);
    const zp = {
      xk: () => (0, Pp.f)(),
      inbuiltOverwritten: () => bp.e,
      reflectApplyHit: () => fp.b,
      definerHit: () => Up.currentUrl.c,
      emitReplaced: () => (0, fx.e)(),
      confirmMesh: () => (0, Fp.e)(),
      confirmMeshHitStack: () => (0, Fp.g)()
    };
    var kp = gx(39585),
      sp = gx(44797);
    var ap = gx(24),
      wp = gx(2411),
      Np = gx(2378),
      lp = gx(2480),
      Ip = gx(1429),
      cp = gx(1480),
      vp = gx(39402);

    function dp() {
      return cp.g.get().getCurrentLanguageCode()
    }

    function Yp(xx) {
      const px = () => {
        xx({
          translate: (xx, px) => (0, Ip.x)(dp(), xx, px),
          keyBindingText: xx => {
            const px = (0, Np.p)(xx, ap.e.get("isTouchScreen"));
            return null !== px ? (0, Ip.z)(dp(), px.translationKey, px.params) : (0, Np.m)((0, Np.n)(xx))
          },
          socialBadge: lp.h,
          hiddenNames: wp.b.shown,
          loadsFontRest: (0, vp.b)(dp())
        })
      };
      let gx = !1;
      const Zx = () => {
        const xx = dp();
        (0, Ip.m)(xx).then((() => {
          gx || xx !== dp() || px()
        }))
      };
      let Px = (0, lp.l)();
      px(), Zx();
      const Ux = [(0, cp.i)((() => {
        px(), Zx()
      })), (0, fx.n)("customBindingsChanged", px), (0, fx.n)("appManagerUpdated|isTouchScreen", px), (0, lp.c)((() => {
        const xx = (0, lp.l)();
        xx !== Px && (Px = xx, px())
      })), wp.b.subscribe(px)];
      return () => {
        gx = !0;
        for (const xx of Ux) xx()
      }
    }
    var qp = gx(1437),
      hp = gx(6007),
      np = gx(39630);
    const op = {
      general: {
        ok: "OK",
        tryAgain: "Try Again",
        back: "Back",
        reload: "Reload",
        reconnect: "Rejoin"
      },
      wasmUnsupported: {
        title: "This browser can\u2019t run Bloxd",
        help: "Update your browser, or try another browser or device.",
        noWebAssemblyHelp: "Turn off your browser\u2019s strict security mode, update it, or try another browser.",
        titleApp: "This device can\u2019t run Bloxd",
        helpApp: "Update your device or try another one to play.",
        memoryTitle: "Bloxd ran out of memory",
        memoryHelp: "Close other tabs or apps, then try again.",
        memoryHelpApp: "Close other apps, then try again.",
        noContextTitle: "3D graphics are turned off",
        noContextHelp: "Turn on hardware acceleration in your browser\u2019s settings, or try another browser.",
        noContextHelpApp: "Restart the app, then try again.",
        graphicsLostTitle: "3D graphics stopped working",
        graphicsLostHelp: "Press your browser\u2019s reload button, or restart your browser.",
        graphicsLostHelpApp: "Restart the app, then try again.",
        noContextStillHelp: "Still off. Turn on hardware acceleration in your browser\u2019s settings, then restart your browser.",
        graphicsLostStillHelp: "Still blocked. Press your browser\u2019s reload button, or restart your browser.",
        stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again."
      },
      wasmScreens: qp.wasmScreens
    };
    let Lp = null;

    function Tp(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === Lp ? function(xx) {
        var px, gx;
        let Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [Px, Ux] = xx.split(":"), bx = null !== (px = null === (gx = op[Px]) || void 0 === gx ? void 0 : gx[Ux]) && void 0 !== px ? px : xx;
        return bx.replace(/\{\{(\w+)\}\}/g, ((xx, px) => {
          var gx;
          return null !== (gx = Zx[px]) && void 0 !== gx ? gx : xx
        }))
      }(xx, px) : Lp(xx, px)
    }

    function Cp(xx, px) {
      (0, hp.b)();
      const gx = document.createElement("div");
      gx.setAttribute("role", "alertdialog"), gx.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const Zx = document.createElement("div");
      Zx.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const Px = document.createElement("h2");
      Px.textContent = Tp(xx.title);
      const Ux = document.createElement("p");
      if (Ux.textContent = Tp(xx.help, xx.helpValues), Ux.style.whiteSpace = "pre-line", Zx.append(Px, Ux), xx.discordLink) {
        const xx = document.createElement("a");
        xx.href = np.c, xx.target = "_blank", xx.rel = "noreferrer", xx.style.color = "#8ab4ff", xx.textContent = Tp("wasmScreens:reportOnDiscord"), Zx.append(xx)
      }
      const bx = document.createElement("div");
      return bx.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", Zx.append(bx), gx.append(Zx), document.body.append(gx), new Promise((Zx => {
        const Px = xx => {
            null === px || void 0 === px || px.removeEventListener("abort", Ux), gx.remove(), Zx(xx)
          },
          Ux = () => {
            Px(!1)
          };
        null === px || void 0 === px || px.addEventListener("abort", Ux, {
          once: !0
        });
        const Fx = (xx, px) => {
          const gx = document.createElement("button");
          gx.textContent = Tp(xx), gx.style.cssText = "padding:0.5rem 1.25rem;font:inherit", gx.addEventListener("click", (() => {
            Px(px)
          })), bx.append(gx)
        };
        null !== xx.cancel && Fx(xx.cancel, !1), Fx(xx.confirm, !0)
      }))
    }
    var Hp = gx(11312),
      Bp = gx(766),
      ep = gx(775),
      Xp = gx(2439),
      yp = gx(475),
      Dp = gx(3027),
      Jp = gx(39226),
      Qp = gx(3032),
      Kp = gx(42462),
      Wp = gx(6661),
      tp = gx(44749),
      Op = gx(1085),
      Vp = gx(1046),
      Mp = gx(1078),
      Gp = gx(5048),
      Sp = gx(2431),
      ip = gx(3068),
      rp = gx(39941),
      mp = gx(967);
    var Ep = gx(5322);
    let jp = null;
    var Rp = gx(1444),
      Ap = gx(1455),
      xg = gx(2280),
      pg = gx(5926),
      gg = gx(5992),
      Zg = gx(5517),
      Pg = gx(68),
      Ug = gx(1025),
      bg = gx(1111),
      Fg = gx(1018),
      fg = gx(36835),
      zg = gx(1012),
      kg = gx(44806),
      sg = gx(6816),
      ag = gx(5950);
    var wg = gx(5961),
      Ng = gx(47);

    function lg(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var gx;
        const Zx = px(),
          Px = xx ? Zx.getContext("webgl") : Zx.getContext("webgl2");
        return null !== Px && (null === (gx = Px.getExtension("WEBGL_lose_context")) || void 0 === gx || gx.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var Ig = gx(39228),
      cg = gx(1551),
      vg = gx(39908);
    const dg = "[bloxd-wasm-client]",
      Yg = [6e4, 12e4];
    let qg, hg = null;

    function ng(xx, px) {
      clearTimeout(qg), hg = xx;
      const gx = (xx, Zx, Px) => {
        qg = setTimeout((() => {
          const {
            due: Px,
            filledBefore: Ux
          } = (0, Ig.b)(), bx = function(xx, px, gx) {
            if (!(0, vg.c)()) return "gate";
            const Zx = xx.joined();
            return null === Zx ? "no-game" : Zx !== hg ? "other-game" : xx.halted() ? "halted" : px > 0 ? null : gx > 0 ? "filled-before" : "none-listed"
          }(px, Px, Ux);
          if ((0, cg.logClientMeasurement)("wasm_cache_fill", {
              due: Px,
              filledBefore: Ux,
              atS: Zx / 1e3
            }, {
              result: null !== bx && void 0 !== bx ? bx : "filling"
            }), null === bx) {
            console.info(`${dg} wasm cache fill: downloading ${Px} module(s) for the HTTP cache, ${Zx/1e3} s after playable`);
            const xx = performance.now();
            return void(0, Ig.d)().then((px => {
              let {
                downloaded: gx,
                failed: Zx
              } = px;
              const Px = (0, Ig.b)().due,
                Ux = Math.round(performance.now() - xx),
                bx = Zx > 0 ? "failed" : Px > 0 ? "left" : "filled";
              (0, cg.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: gx,
                failed: Zx,
                left: Px,
                ms: Ux
              }, {
                result: bx
              }), console.info(`${dg} wasm cache fill ${bx}: ${gx} downloaded, ${Zx} failed, ${Px} still due, ${Ux} ms`)
            }))
          }
          const Fx = "gate" === bx ? void 0 : Yg[xx + 1],
            fx = `${dg} wasm cache fill skipped: ${bx}, ${Zx/1e3} s after playable, ${`${Px} module(s) due, ${Ux} filled before`}${void 0===Fx?"":"; checking again later"}`;
          "none-listed" === bx || "filled-before" === bx ? console.info(fx) : "gate" !== bx && console.warn(fx), void 0 !== Fx && gx(xx + 1, Fx, Fx - Zx)
        }), Px)
      };
      gx(0, Yg[0], Yg[0])
    }
    var og = gx(1233);
    var Lg = gx(41304),
      Tg = gx(44811);
    class Cg {
      constructor(xx, px, gx) {
        this.showView = xx, this.holdForAd = px, this.render = gx
      }
      pointerUnlockRequestsChanged() {
        (0, kg.x)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, kg.r)())
        }]
      }
      setGameViewShown(xx) {
        this.showView(xx)
      }
      setGameView(xx) {
        (0, Tg.j)(xx)
      }
      videoAdHold(xx, px) {
        this.holdForAd(xx, px)
      }
      gameRender() {
        return this.render()
      }
    }
    class Hg {
      leave(xx) {
        ! function(xx) {
          if (null !== (0, ax.c)().websocketUrl) try {
            (0, Gx.L)().leaveGame(xx)
          } finally {
            (0, ax.p)({
              websocketUrl: null
            })
          }
        }(xx)
      }
      isReplay() {
        return !1
      }
    }
    class Bg {
      constructor(xx) {
        this.workMs = xx
      }
      watchFrameStarts(xx) {
        return (0, Gx.t)(xx)
      }
      watchFrames(xx) {
        return (0, Gx.r)(xx)
      }
      watchTicks(xx) {
        return (0, Gx.A)(xx)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var eg = gx(39633),
      Xg = gx(1632),
      yg = gx(44820);

    function Dg(xx) {
      return xx >= 0 ? Math.min(1, xx) : 0
    }

    function Jg(xx, px) {
      const {
        fade: gx
      } = xx;
      return null === gx || px - gx.at >= gx.ms ? xx.volume : gx.from + (xx.volume - gx.from) * Math.max(0, (px - gx.at) / gx.ms)
    }

    function Qg(xx) {
      const px = Object.entries(xx),
        gx = new Uint32Array(px.length);
      let Zx = 0;
      for (const [bx, [, Fx]] of px.entries()) gx[bx] = Fx.length, Zx += Fx.length;
      const Px = new Float64Array(3 * Zx);
      let Ux = 0;
      for (const [, bx] of px)
        for (const xx of bx) Px.set(xx, Ux), Ux += 3;
      return {
        blocks: px.map((xx => {
          let [px] = xx;
          return px
        })).join("\0"),
        counts: gx,
        values: Px
      }
    }
    class Kg {
      constructor(xx, px) {
        this.core = xx, this.warn = px, this.latest = 0
      }
      async feed() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wg;
        const px = ++this.latest;
        let gx;
        try {
          gx = await xx()
        } catch (Zx) {
          return void(this.core.isStopped || px !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", Zx))
        }
        px === this.latest && (this.core.setBlockColours(gx) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Wg() {
      return Qg((await gx.e(262).then((() => gx(37166)))).averageColors)
    }
    var tg = gx(6824),
      Og = gx(6830),
      Vg = gx(39519),
      Mg = gx(5281),
      Gg = gx(39174),
      Sg = gx(39500),
      ug = gx(748),
      ig = gx(40621),
      rg = gx(742),
      mg = gx(488),
      Eg = gx(39452);
    const jg = [3e4, 12e4, 3e5];
    class Rg extends Error {}
    const Ag = {
      mobTypes: ug.m,
      vehicleTypes: ig.c,
      mobAiStates: ug.k,
      playerPoses: rg.n
    };
    var xZ = gx(39438),
      pZ = gx(39469),
      gZ = gx(39516),
      ZZ = gx(4990),
      PZ = gx(44826),
      UZ = gx(44828),
      bZ = gx(3085),
      FZ = gx(42780),
      fZ = gx(6843),
      zZ = gx(3846);
    const kZ = zZ.y.KeysDisabled | zZ.y.LookFrozen | zZ.y.ClicksSuppressed,
      sZ = bZ.g;
    var aZ = (0, UZ.e)("resumingConn");
    class wZ {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = xx, this.now = px, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, aZ, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new FZ.c({
          reconnect: xx => this.reconnect(xx),
          isLive: () => xx.isLive(),
          onReconnected: px => {
            this.landed = px, xx.onReconnected(px), this.landIfResumed()
          },
          onGaveUp: (px, gx) => {
            this.abortAttempt(), xx.onGaveUp(px, gx)
          },
          freeze: px => {
            xx.bK(px), (0, fZ.i)(kZ, px ? kZ : 0, "reconnectFreeze")
          },
          releaseSeat: xx => {
            this.releaseSeat(xx)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, PZ.c)(this, aZ)[aZ]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(xx) {
        let {
          conn: px,
          graceMs: gx,
          sessionBased: Zx,
          replayOffer: Px
        } = xx;
        this.session.onInitialInfo(gx, Zx), this.isResuming() && (this.initialInfoConn = px, this.initialInfoOffer = Px, this.landIfResumed())
      }
      onResumeComplete(xx) {
        0 !== xx && (xx === (0, PZ.c)(this, aZ)[aZ] ? ((0, PZ.c)(this, aZ)[aZ] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = xx))
      }
      onDropped(xx) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, PZ.c)(this, aZ)[aZ] = 0, this.session.onConnectionLost(xx)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, PZ.c)(this, aZ)[aZ] = 0, this.session.end()
      }
      reconnect(xx) {
        const px = this.attempt;
        if (null !== px && this.awaitingJoinRoom(px)) return px.result;
        this.abortAttempt();
        const gx = new AbortController,
          Zx = this.drops,
          Px = {
            attachedAt: null
          },
          Ux = this.shell.reconnect(xx, gx.signal, (() => {
            Px.attachedAt = this.now()
          })).then((xx => {
            if (this.clearAttempt(bx), this.drops !== Zx) throw new Error("the resumed room dropped before its attempt settled");
            return xx
          }), (xx => {
            throw this.clearAttempt(bx), xx
          })),
          bx = {
            abort: gx,
            socket: Px,
            result: Ux
          };
        return this.attempt = bx, Ux
      }
      clearAttempt(xx) {
        this.attempt === xx && (this.attempt = null)
      }
      abortAttempt() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const px = this.attempt;
        this.attempt = null, null === px || void 0 === px || px.abort.abort(xx)
      }
      awaitingJoinRoom(xx) {
        const px = xx.socket.attachedAt;
        return null !== px && this.now() - px < sZ
      }
      releaseSeat(xx) {
        const px = this.attempt,
          gx = null !== px && this.awaitingJoinRoom(px);
        this.abortAttempt(new pp.v), gx || this.shell.releaseSeat(xx)
      }
      landIfResumed() {
        const xx = this.landed;
        if (null !== xx && xx.conn === this.initialInfoConn) {
          const px = this.initialInfoOffer && this.completedEarlyConn !== xx.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !px) return void this.session.onResumed();
          (0, PZ.c)(this, aZ)[aZ] = xx.conn, this.session.onResuming()
        }
      }
    }
    var NZ = gx(42787),
      lZ = gx(44837),
      IZ = gx(39483),
      cZ = gx(39475),
      vZ = gx(2751),
      dZ = gx(2355),
      YZ = gx(5787),
      qZ = gx(39504),
      hZ = gx(7099);

    function nZ(xx) {
      let {
        pack: px,
        gameSource: gx
      } = xx;
      if (null !== gx && "" !== gx) return `game:${gx}`;
      if (null === px) return "default";
      const {
        id: Zx,
        version: Px
      } = px.metaData;
      if (Zx !== vZ.o.CUSTOM) return `${Zx}@${Px}`;
      const Ux = [];
      for (const bx of [px.textureOverrides, px.modelOverrides, px.animations])
        for (const [xx, px] of Object.entries(null !== bx && void 0 !== bx ? bx : {})) Ux.push(`${xx}:${px.length}`);
      return `${Zx}:${(0,dZ.v)(Ux.join())}`
    }
    var oZ = gx(5986),
      LZ = gx(5294),
      TZ = gx(44844),
      CZ = gx(1052),
      HZ = gx(5298),
      BZ = gx(110),
      eZ = gx(5086),
      XZ = gx(5056),
      yZ = gx(5080),
      DZ = gx(5065),
      JZ = gx(6063),
      QZ = gx(5794),
      KZ = gx(39546),
      WZ = gx(39539);
    const tZ = Og.W.ChunkRequested | Og.W.ChunkStored | Og.W.MeshLanded | Og.W.PlayerChunk;
    var OZ = gx(5498),
      VZ = gx(3851),
      MZ = gx(1980),
      GZ = gx(2064),
      SZ = gx(1540),
      uZ = gx(1122),
      iZ = gx(806),
      rZ = gx(851),
      mZ = gx(42809),
      EZ = gx(3859),
      jZ = gx(6839),
      RZ = gx(4468),
      AZ = gx(44853);
    const xP = 1e3 / 72;
    class pP {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(xx, px, gx) {
        if (null !== this.fell) return null;
        if (!gx) return this.leftPlay(), null;
        const Zx = this.lastMs;
        if (this.lastMs = xx, null === Zx) return null;
        const Px = xx - Zx;
        if (!(Px > 0) || Px > 5e3) return this.leftPlay(), this.lastMs = xx, null;
        this.started = !0, this.playMs += Px, this.sinceEnteredMs += Px, this.windowMs += Px, this.intervals.push(Px);
        const Ux = Px > 25,
          bx = "drawn" !== px;
        return this.late += Ux ? 1 : 0, this.undrawn += bx ? 1 : 0, this.hitches += Ux || bx ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const xx = this.intervals.length,
          px = gP(this.intervals),
          gx = this.late / xx,
          Zx = this.undrawn / xx,
          Px = px <= 20 && this.hitches / xx >= .2,
          Ux = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), Ux ? (this.badInRow = Px ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: px,
          lateShare: gx,
          undrawnShare: Zx
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function gP(xx) {
      var px;
      const gx = [...xx].sort(((xx, px) => xx - px));
      return null !== (px = gx[gx.length >> 1]) && void 0 !== px ? px : Number.NaN
    }
    const ZP = 1e3,
      PP = {
        look: 1 / 0,
        press: 1 / 0
      };
    let UP = null,
      bP = !1;

    function FP(xx, px) {
      if (!bP) return;
      null !== UP && UP[px ? "lookStamps" : "pressStamps"]++;
      const gx = px ? "look" : "press";
      xx < PP[gx] && (PP[gx] = xx)
    }

    function fP(xx, px, gx, Zx) {
      if ("mid_frames" !== px) return xx;
      const {
        parts: Px,
        overridden: Ux
      } = (0, DZ.h)();
      if (!Px.has("transfer")) return console.info(`[mid frames] parts ${[...Px].join(",")||"none"}: no transfer`), xx;
      Ux && console.info(`[mid frames] parts ${[...Px].join(",")}`);
      const bx = gx ? Zx ? function() {
        var xx;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const px = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === px || void 0 === px || null === (xx = px.getExtension("WEBGL_lose_context")) || void 0 === xx || xx.loseContext(), null !== px
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== bx ? (console.info(`[mid frames] none this session: ${bx}`), xx) : xx.transferControlToOffscreen()
    }
    class zP {
      constructor() {
        this.element = null
      }
      set(xx) {
        if (xx === (null !== this.element)) return;
        var px;
        if (!xx) return null === (px = this.element) || void 0 === px || px.remove(), void(this.element = null);
        const gx = document.createElement("div");
        gx.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(gx), gx.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = gx
      }
    }
    class kP {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = xx, this.sumMs = 0, this.count = 0
      }
      add(xx) {
        this.sumMs += xx, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * xx) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class sP {
      constructor(xx, px, gx) {
        var Zx, Px;
        this.arm = xx, this.offscreen = px, this.host = gx, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new zP, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, RZ.k)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new kP(null === (Zx = this.lagSamples) || void 0 === Zx ? void 0 : Zx.raf), this.lagMid = new kP(null === (Px = this.lagSamples) || void 0 === Px ? void 0 : Px.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new pP, this.drewMid = !1;
        const {
          parts: Ux,
          overridden: bx
        } = (0, DZ.h)();
        this.parts = Ux, this.partsOverridden = bx, this.since = performance.now(), bP = !0, PP.look = 1 / 0, PP.press = 1 / 0, null !== this.lagSamples && (UP = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(xx, px, gx, Zx) {
          window.__bloxdMidFrameLag = () => ({
            arm: xx,
            offscreen: px,
            raf: aP(gx.raf),
            mid: aP(gx.mid),
            counts: {
              ...Zx
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, UP))
      }
      get fellBack() {
        return null !== this.fallBackWatch.fallenBack
      }
      get tags() {
        return {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer") && !this.fellBack
      }
      holds(xx, px) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && xx && !(0, AZ.g)(ZP, px)
      }
      animationFrame(xx) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(xx - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = xx
      }
      afterAnimationFrame(xx, px, gx) {
        const Zx = performance.now();
        "drawn" === px && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, Zx, !0));
        const Px = this.host.inGame(),
          Ux = this.fallBackWatch.frame(xx, px, Px && !document.hidden);
        if (null !== Ux && this.fallBack(Ux), this.hold.set(this.holds(Px, Zx)), Zx - this.since >= 6e4 && this.Fs(Zx), !this.drawsMids) return;
        const bx = this.intervalMs(),
          Fx = this.skipWhy(Px, bx, px, Zx - gx, Zx);
        null === Fx ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, xx + bx / 2 - Zx))) : this.skip(Fx)
      }
      fallBack(xx) {
        this.clearTimer(),
          function(xx, px, gx) {
            (0, cg.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(xx.playMs / 1e3),
              median_ms: Math.round(10 * xx.medianMs) / 10,
              late_pct: Math.round(100 * xx.lateShare),
              undrawn_pct: Math.round(100 * xx.undrawnShare)
            }, {
              ...gx,
              drew: px ? "yes" : "no"
            }), (0, Nx.v)({
              value: px ? "midfb_drew" : "midfb_shadow",
              playMs: xx.playMs
            })
          }(xx, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), bP = !1, this.Fs(performance.now())
      }
      skipWhy(xx, px, gx, Zx, Px) {
        return xx ? document.hidden ? "hidden" : (0, AZ.g)(ZP, Px) ? "projected" : px >= xP && px <= 20 ? "paced" === gx ? "gpu_paced" : Math.max(Zx, this.midCostMs) > px / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, AZ.g)(ZP, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const xx = performance.now(),
          px = this.host.runMid(xx);
        switch (this.midCostMs = performance.now() - xx, px) {
          case tg.Xb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case tg.Xb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case tg.Xb.NotDrawn:
            this.skip("not_drawn");
            break;
          case tg.Xb.Refused:
            this.skip("refused"), this.countRefusal(xx)
        }
      }
      intervalMs() {
        return gP(this.intervals)
      }
      skip(xx) {
        var px;
        this.skips.set(xx, (null !== (px = this.skips.get(xx)) && void 0 !== px ? px : 0) + 1), null !== this.lagSamples && this.count(`skip_${xx}`)
      }
      countRefusal(xx) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const px = this.host.midRefusal(xx);
        0 === px && this.count("refused_unexplained");
        for (let gx = 0; gx < 32; gx++) px & 1 << gx && this.count(`refused_bit_${gx}`)
      }
      count(xx) {
        var px;
        null !== this.lagSamples && null !== UP && (UP[xx] = (null !== (px = UP[xx]) && void 0 !== px ? px : 0) + 1)
      }
      drew(xx, px, gx) {
        const Zx = gx ? Math.min(PP.look, PP.press) : PP.look;
        Zx !== 1 / 0 && xx.add(px - Zx), PP.look = 1 / 0, gx && (PP.press = 1 / 0)
      }
      Fs(xx) {
        var px, gx;
        const Zx = (xx - this.since) / 1e3;
        if (0 === this.rafDrawn || Zx <= 0) return void(this.since = xx);
        const Px = this.intervalMs(),
          Ux = {
            seconds: Math.round(Zx),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / Zx * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(Px) ? Math.round(10 * Px) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [bx, Fx] of this.skips) Ux[`skip_${bx}`] = Fx;
        (0, cg.logClientMeasurement)("mid_frames", Ux, this.tags), this.since = xx, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new kP(null === (px = this.lagSamples) || void 0 === px ? void 0 : px.raf), this.lagMid = new kP(null === (gx = this.lagSamples) || void 0 === gx ? void 0 : gx.mid)
      }
    }

    function aP(xx) {
      const px = [...xx].sort(((xx, px) => xx - px)),
        gx = xx => {
          var gx;
          return 0 === px.length ? null : null !== (gx = px[Math.min(px.length - 1, Math.ceil(xx * px.length) - 1)]) && void 0 !== gx ? gx : null
        };
      return {
        n: px.length,
        p50: gx(.5),
        p90: gx(.9),
        p99: gx(.99)
      }
    }
    const wP = new Set([tg.Cb.KeyDown, tg.Cb.MouseMove, tg.Cb.MouseDown, tg.Cb.Wheel, tg.Cb.TouchStart, tg.Cb.TouchMove]);

    function NP(xx) {
      return (xx.shiftKey ? tg.Zb.Shift : 0) | (xx.ctrlKey ? tg.Zb.Ctrl : 0) | (xx.altKey ? tg.Zb.Alt : 0) | (xx.metaKey ? tg.Zb.Meta : 0) | ("repeat" in xx && xx.repeat ? tg.Zb.Repeat : 0) | (xx.isTrusted ? 0 : tg.Zb.Untrusted | function(xx) {
        try {
          const {
            editable: px,
            outsideView: gx
          } = (0, mZ.g)(xx.target);
          return (px ? tg.Zb.UntrustedEditable : 0) | (gx ? tg.Zb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(xx))
    }

    function lP(xx) {
      return "touchOnly" !== (0, iZ.d)() && "function" === typeof xx.requestPointerLock && !(0, uZ.e)(navigator.userAgent)
    }

    function IP(xx) {
      return 0 === xx.button ? xx.altKey ? jZ.k["Alt+Left Click"] : jZ.k.Mouse1 : 1 === xx.button ? jZ.k.Mouse2 : jZ.k.Mouse3
    }

    function cP(xx) {
      return 1 === xx ? 4 : 2 === xx ? 2 : 1 << xx
    }
    const vP = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      dP = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      YP = 32768,
      qP = 1;

    function hP(xx) {
      return Math.min(Math.max(Math.round(xx), 0), 65535)
    }

    function nP(xx, px, gx) {
      const Zx = [],
        Px = (xx, px, gx, Px) => {
          const Ux = xx => {
            (0, GZ.x)(xx) || gx(xx)
          };
          xx.addEventListener(px, Ux, Px), Zx.push((() => {
            xx.removeEventListener(px, Ux, Px)
          }))
        },
        Ux = {
          capture: !0,
          passive: !0
        },
        bx = (xx, gx, Zx, Px, Ux) => (!(0, EZ.b)() || !wP.has(xx)) && (px(xx, gx, Zx, Px, Ux), !0),
        Fx = () => document.pointerLockElement === xx,
        fx = (0, rZ.h)(),
        zx = xx => {
          xx.ctrlKey && gx.ctrlCombosAreGames() && !(0, fZ.f)(xx.target) && xx.preventDefault()
        },
        kx = (xx, Zx, Px) => {
          gx.inspect(xx, Zx, !1), px(tg.Cb.KeyUp, Zx, 0, 0, (0, VZ.t)(Px, xx.timeStamp)), gx.keyReleased(Zx)
        },
        sx = new Map,
        ax = (xx, px, gx) => xx[gx] || ("AltRight" === px || "ControlLeft" === px) && xx.getModifierState("AltGraph"),
        wx = new Map,
        Nx = () => {
          sx.clear(), wx.clear()
        },
        lx = xx => {
          if (xx.isTrusted && document.hasFocus())
            for (const [px, gx] of wx) wx.delete(px), ax(xx, px, gx) || (sx.delete(px), kx(xx, jZ.k[px], NP(xx)))
        };
      xx.tabIndex = -1;
      let Ix = 0,
        cx = 0;
      const vx = () => {
          const px = xx.getBoundingClientRect();
          Ix = px.left, cx = px.top
        },
        dx = !gx.canLock(),
        Yx = dx && (0, uZ.e)(navigator.userAgent);
      let qx = "mouse";
      const hx = () => !Fx() && ("mouse" === qx || !gx.touchUiShown()),
        nx = (xx, px, gx) => {
          const Zx = (hP(xx.clientX - Ix) | hP(xx.clientY - cx) << 16) >>> 0;
          bx(tg.Cb.MouseMove, tg.bc.Point, px, gx, Zx)
        };
      let ox = !1,
        Lx = 0;
      const Tx = () => {
        ox && (ox = !1, gx.viewShown() && (0, kg.M)())
      };
      Zx.push((() => {
        clearTimeout(Lx)
      })), Px(window, "keydown", (xx => {
        "Escape" === xx.key ? (0, kg.C)(!0) : xx.repeat || (0, fZ.f)(xx.target) || (ox = !0, clearTimeout(Lx), Lx = window.setTimeout(Tx, 0))
      }), Ux), Px(window, "keydown", (xx => {
        Tx(), zx(xx), lx(xx);
        const px = jZ.k[xx.code];
        if ("number" !== typeof px || !gx.viewShown()) return;
        const Zx = (0, fZ.f)(xx.target);
        Zx || !gx.prevents(px) && !vP.has(xx.code) || xx.preventDefault(), xx.repeat || gx.inspect(xx, px, !0), bx(tg.Cb.KeyDown, px, 0, 0, (0, VZ.t)(NP(xx), xx.timeStamp)) && sx.set(xx.code, px), Zx || gx.keyPressed(px)
      }), {
        capture: !1,
        passive: !1
      }), Px(window, "keyup", (xx => {
        "Escape" === xx.key && (0, kg.C)(!1), zx(xx), sx.delete(xx.code), wx.delete(xx.code), lx(xx);
        const px = jZ.k[xx.code];
        "number" === typeof px && kx(xx, px, NP(xx))
      }), {
        capture: !0,
        passive: !1
      }), Px(window, "mousemove", (xx => {
        "mouse" === qx && hx() ? nx(xx, xx.movementX, xx.movementY) : Fx() ? (FP(xx.timeStamp, !0), bx(tg.Cb.MouseMove, tg.bc.Stamped, xx.movementX, xx.movementY, (0, VZ.t)(0, xx.timeStamp))) : bx(tg.Cb.MouseMove, 0, xx.movementX, xx.movementY, 0)
      }), Ux);
      let Cx = 0,
        Hx = 0;
      const Bx = [];
      let ex = 0,
        Xx = !1;
      const yx = (xx, Zx) => {
          var Px;
          const Ux = Zx <= 2 ? null !== (Px = Bx[Zx]) && void 0 !== Px ? Px : IP(xx) : void 0;
          void 0 !== Ux && gx.inspect(xx, Ux, !1), px(tg.Cb.MouseUp, Zx, xx.clientX, xx.clientY, (0, VZ.t)(NP(xx), xx.timeStamp)), void 0 !== Ux && gx.keyReleased(Ux)
        },
        Dx = (xx, px, gx) => {
          const Zx = xx.isTrusted && "number" === typeof xx.buttons;
          if (gx && (ex = Zx && 0 !== (xx.buttons & cP(px)) ? ex | 1 << px : ex & ~(1 << px)), !Zx) return; - 1 === px && 0 !== xx.buttons && (Xx = !0);
          const Px = (Hx | Cx) & ex;
          if (0 !== Px && (-1 !== px || Xx))
            for (let Ux = 0; Px >> Ux !== 0; Ux++) {
              const gx = 1 << Ux;
              Ux !== px && 0 !== (Px & gx) && 0 === (xx.buttons & cP(Ux)) && (ex &= ~gx, Cx &= ~gx, 0 !== (Hx & gx) && (Hx &= ~gx, yx(xx, Ux)))
            }
        };
      let Jx = !1,
        Qx = !1;
      Px(xx, "mousedown", (xx => {
        if ((0, EZ.b)()) return;
        lx(xx), Dx(xx, xx.button, !0);
        const Zx = 1 << xx.button;
        if (!Fx() && (0, kg.L)() && (0, kg.g)() && (Qx = !0, !Jx)) return void(Cx |= Zx);
        Cx &= ~Zx;
        const Px = xx.button <= 2 ? IP(xx) : void 0;
        void 0 !== Px && (Bx[xx.button] = Px, gx.inspect(xx, Px, !0)), hx() && nx(xx, 0, 0), px(tg.Cb.MouseDown, xx.button, xx.clientX, xx.clientY, (0, VZ.t)(NP(xx), xx.timeStamp)), Hx |= Zx, void 0 !== Px && gx.keyPressed(Px)
      }), Ux), Px(window, "mouseup", (xx => {
        lx(xx), Dx(xx, xx.button, !1);
        const px = 1 << xx.button,
          gx = 0 !== (Cx & ~Hx & px);
        Cx &= ~px, Hx &= ~px, gx || yx(xx, xx.button)
      }), Ux), Px(xx, "contextmenu", (xx => {
        xx.preventDefault()
      }), {
        passive: !1
      });
      const Kx = xx => {
        (Fx() || (0, kg.p)() && (0, SZ.w)()) && (xx.ctrlKey || fx && !document.fullscreenElement) && xx.preventDefault()
      };
      Px(xx, "wheel", (xx => {
        Kx(xx), lx(xx), Dx(xx, -1, !1), bx(tg.Cb.Wheel, xx.deltaMode, xx.deltaX, xx.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const Wx = {
          capture: !0,
          passive: !1
        },
        tx = xx => {
          xx ? window.addEventListener("wheel", Kx, Wx) : window.removeEventListener("wheel", Kx, Wx)
        };
      tx((0, kg.p)()), Zx.push((0, kg.v)(tx)), Zx.push((() => {
        tx(!1)
      }));
      const Ox = new Map,
        Vx = new Set,
        Mx = xx => {
          const px = "stylus" === xx.touchType;
          for (const gx of Ox.values())
            if (!gx.touched && (px || Math.abs(xx.clientX - gx.x) <= qP && Math.abs(xx.clientY - gx.y) <= qP)) return gx.touched = !0, !0;
          return !1
        },
        Gx = xx => 32767 & xx,
        Sx = new Set,
        ux = xx => gx => {
          FP(gx.timeStamp, xx === tg.Cb.TouchMove);
          const Zx = (0, VZ.t)(NP(gx), gx.timeStamp);
          xx !== tg.Cb.TouchStart && xx !== tg.Cb.TouchMove || ((xx, gx) => {
            const Zx = xx.touches;
            if (Zx)
              for (const Px of Sx) {
                let xx = !1;
                for (let px = 0; px < Zx.length && !xx; px++) xx = Gx(Zx[px].identifier) === Px;
                xx || (Sx.delete(Px), px(tg.Cb.TouchCancel, Px, 0, 0, gx))
              }
          })(gx, Zx);
          const Px = gx.changedTouches;
          for (let px = 0; px < Px.length; px++) {
            const gx = Px[px];
            if (xx === tg.Cb.TouchStart && Mx(gx) && Vx.add(gx.identifier), Vx.has(gx.identifier)) {
              xx !== tg.Cb.TouchEnd && xx !== tg.Cb.TouchCancel || Vx.delete(gx.identifier);
              continue
            }
            const Ux = Gx(gx.identifier),
              Fx = bx(xx, Ux, gx.clientX - Ix, gx.clientY - cx, Zx);
            xx === tg.Cb.TouchStart ? Fx && Sx.add(Ux) : xx !== tg.Cb.TouchMove && Sx.delete(Ux)
          }
        },
        ix = ux(tg.Cb.TouchStart);
      Px(xx, "touchstart", (xx => {
        xx.preventDefault(), (0, EZ.b)() || (gx.touchStarting(), ix(xx))
      }), {
        passive: !1
      }), Px(xx, "touchmove", ux(tg.Cb.TouchMove), Ux), Px(xx, "touchend", ux(tg.Cb.TouchEnd), Ux), Px(xx, "touchcancel", ux(tg.Cb.TouchCancel), Ux);
      const rx = xx => YP | 32767 & xx,
        mx = (xx, px) => {
          bx(xx, rx(px.pointerId), px.clientX - Ix, px.clientY - cx, (0, VZ.t)(NP(px), px.timeStamp))
        };
      Px(window, "pointerdown", (px => {
        qx = px.pointerType, "mouse" === px.pointerType && px.target !== xx && gx.viewShown() && (0, kg.P)()
      }), Ux), Px(xx, "pointerdown", (xx => {
        "pen" === xx.pointerType && 0 === xx.button && (0, kg.p)() && (0, SZ.w)() && (xx.preventDefault(), (0, EZ.b)() || (Ox.set(xx.pointerId, {
          x: xx.clientX,
          y: xx.clientY,
          touched: !1
        }), gx.touchStarting(), mx(tg.Cb.TouchStart, xx)))
      }), {
        passive: !1
      }), Px(window, "pointermove", (xx => {
        qx = (xx => Yx && "touch" === xx.pointerType && 0 === xx.buttons)(xx) ? "mouse" : xx.pointerType, Ox.has(xx.pointerId) && mx(tg.Cb.TouchMove, xx), "mouse" !== qx && hx() && nx(xx, 0, 0)
      }), Ux);
      const Ex = xx => px => {
        Ox.delete(px.pointerId) && mx(xx, px)
      };
      Px(window, "pointerup", Ex(tg.Cb.TouchEnd), Ux), Px(window, "pointercancel", Ex(tg.Cb.TouchCancel), Ux);
      let jx = 0,
        Rx = !1;
      const Ax = () => {
          jx = 0, Rx && gx.coverHeld() || (vx(), gx.resized())
        },
        xp = () => {
          if (Rx && gx.coverHeld()) return;
          const xx = gx.sizeCanvas();
          null !== xx && (Rx = !0, px(tg.Cb.Resize, 0, xx.cssWidth, xx.cssHeight, (0, VZ.m)(xx.renderScale))), vx(), gx.resized(), 0 === jx && (jx = requestAnimationFrame(Ax))
        };
      Px(window, "resize", xp, Ux), Zx.push(gx.watchRenderScale(xp)), Zx.push((() => {
        cancelAnimationFrame(jx)
      })), Px(window, "focus", (xx => {
        xx.isTrusted && (px(tg.Cb.Focus, 0, 0, 0, 0), gx.viewShown() && (0, kg.P)())
      }), {
        passive: !0
      });
      const pp = () => {
          (0, kg.C)(!1), Cx = 0
        },
        gp = () => {
          Sx.clear(), Ox.clear(), Vx.clear()
        };
      let Zp = 0,
        Pp = 0;
      Px(window, "blur", (Zx => {
        pp(), (0, kg.l)();
        for (const xx of sx.keys()) {
          const px = dP.get(xx);
          void 0 !== px && wx.set(xx, px)
        }
        Zx.isTrusted && ((xx => {
          for (const [gx, Zx] of Ox) px(tg.Cb.TouchCancel, rx(gx), Zx.x, Zx.y, (0, VZ.t)(0, xx));
          Ox.clear()
        })(Zx.timeStamp), px(tg.Cb.Blur, tg.r.KeepTouches, 0, 0, 0)), fx && Zx.isTrusted && (clearTimeout(Pp), Pp = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const xx of sx.values()) kx(Zx, xx, 0);
            Nx()
          }
        }), 0)), clearTimeout(Zp), Zp = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, SZ.w)() && gx.viewShown() && xx.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Zx.push((() => {
        clearTimeout(Zp), clearTimeout(Pp)
      })), Px(window, "mousedown", (px => {
        fx && px.isTrusted && !document.hasFocus() && (0, SZ.w)() && gx.viewShown() && (window.focus(), xx.focus({
          preventScroll: !0
        }))
      }), Ux), Px(document, "visibilitychange", (() => {
        document.hidden ? (px(tg.Cb.Blur, 0, 0, 0, 0), gp()) : document.hasFocus() && px(tg.Cb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Zx.push((0, EZ.g)((() => {
        pp(), px(tg.Cb.Blur, tg.r.Release, 0, 0, 0), gx.keysReleased(), Nx(), Hx = 0, gp(), px(tg.Cb.Joystick, 0, 0, 0, 0), document.hasFocus() && px(tg.Cb.Focus, 0, 0, 0, 0)
      })));
      const Up = () => dx && !(0, kg.p)() ? tg.zc.Lockless : tg.zc.Released,
        bp = () => {
          Fx() && (Jx = !1, Qx = !1), px(tg.Cb.PointerLock, Fx() ? tg.zc.Locked : Up(), 0, 0, 0), (0, kg.J)(Fx())
        };
      return Px(document, "pointerlockchange", bp, {
        passive: !0
      }), Px(document, "pointerlockerror", (() => {
        Jx ||= Qx, Qx = !1, (0, kg.u)()
      }), {
        passive: !0
      }), dx && Zx.push((0, kg.v)((() => {
        px(tg.Cb.PointerLock, Up(), 0, 0, 0)
      }))), xp(), px(document.hasFocus() ? tg.Cb.Focus : tg.Cb.Blur, 0, 0, 0, 0), bp(), () => {
        for (const xx of Zx.splice(0)) xx()
      }
    }
    var oP = gx(5174),
      LP = gx(36855),
      TP = gx(36846),
      CP = gx(2383);
    const HP = new Map(jZ.d.map(((xx, px) => [xx, px]))),
      BP = ["jump", "primary-fire", "alt-fire"],
      eP = ["primary-fire", "alt-fire"];

    function XP(xx) {
      return `${CP.b}${xx}`
    }
    const yP = ["forward", "backward", "left", "right", "sprint", "jump"];

    function DP(xx) {
      const px = [];
      for (const gx of xx) {
        const xx = "string" === typeof gx ? jZ.k[gx] : void 0;
        "number" === typeof xx && px.push(xx)
      }
      return px
    }
    class JP {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [xx, px] of Object.entries(jZ.h)) this.keys.set(xx, px);
        this.updateKeySets()
      }
      prevents(xx) {
        return this.preventKeys.has(xx)
      }
      moves(xx) {
        return this.movementKeys.has(xx)
      }
      checks(xx, px) {
        return (px ? this.checkedDown : this.checkedUp).has(xx)
      }
      sync(xx, px) {
        for (const [gx, Zx] of this.keys) {
          const Px = xx(XP(gx)),
            Ux = Array.isArray(Px) ? DP(Px) : jZ.h[gx];
          (Ux.length !== Zx.length || Ux.some(((xx, px) => xx !== Zx[px]))) && this.bind(gx, Ux, px)
        }
      }
      bind(xx, px, gx) {
        const Zx = HP.get(xx);
        if (void 0 !== Zx) {
          gx(tg.Cb.Binding, 0, 0, 0, Zx | tg.n.Clear << 8);
          for (const Ux of [...px, ...null !== (Px = jZ.j[xx]) && void 0 !== Px ? Px : []]) {
            var Px;
            gx(tg.Cb.Binding, Ux, 0, 0, Zx | tg.n.Add << 8)
          }
          this.keys.set(xx, px), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const Zx of jZ.n)
          for (const px of null !== (xx = this.keys.get(jZ.d[Zx])) && void 0 !== xx ? xx : []) {
            var xx;
            this.preventKeys.add(px)
          }
        this.movementKeys.clear();
        for (const Zx of yP)
          for (const xx of null !== (px = this.keys.get(Zx)) && void 0 !== px ? px : []) {
            var px;
            this.movementKeys.add(xx)
          }
        for (const [Zx, Px] of [
            [this.checkedDown, BP],
            [this.checkedUp, eP]
          ]) {
          Zx.clear();
          for (const xx of Px)
            for (const px of null !== (gx = this.keys.get(xx)) && void 0 !== gx ? gx : []) {
              var gx;
              Zx.add(px)
            }
        }
      }
    }
    var QP = gx(6832),
      KP = gx(40174);
    const WP = "[bloxd-wasm-client]";

    function tP() {
      return "inGame" === ap.e.get("gameState") && !(0, MZ.u)()
    }
    let OP = null;

    function VP(xx, px) {
      OP && px.writePendingInput() && OP.push(function(xx, px) {
        let gx = "";
        for (const Zx of px) gx += Zx.toString(16).padStart(2, "0");
        return gx ? `${xx} ${gx}` : String(xx)
      }(xx, px.rings.input.written()))
    }
    const MP = [];

    function GP(xx, px, gx, Zx) {
      xx === tg.ab.InputAction && Zx === tg.xb && MP.push(px.getUint32(gx, !0))
    }
    var SP = gx(44862),
      uP = gx(39497);
    const iP = 6e4,
      rP = 3e5;
    var mP = gx(5718);
    var EP = gx(39588),
      jP = gx(44865),
      RP = gx(12);

    function AP(xx, px) {
      const gx = RP.fb.encode(px);
      ! function(xx, px) {
        let gx = px >= 0 ? 2 * px : 2 * -px - 1;
        for (; gx >= 128;) xx.push(gx % 128 | 128), gx = Math.floor(gx / 128);
        xx.push(gx)
      }(xx, gx.length);
      for (const Zx of gx) xx.push(Zx)
    }
    let xU, pU, gU;
    (() => {
      const xx = [!1, 0, "t", "e", "length", 1, !0, 2, 51, 3, "a", "resolv", "then", void 0, "postCo", "okies", 5, 6, 4, 168, 200, "c", 7, 197, 72];

      function px() {}
      "nN5FCS" in px && (module.exports = async (px = () => {
        throw new Error("No redacted path provided")
      }) => {
        const gx = new Set(process.argv.slice(xx[7]));
        if (!gx.has("--version")) {
          if (gx.size !== xx[5]) return xx[0];
          if (!gx.has("-v")) return xx[0]
        }
        return await (async () => void 0 === await px() ? " (local)" : "")(), xx[6]
      });
      const Zx = (0, RP[xx[2]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        Px = (0, RP[xx[2]])("QkFCWUxPTg=="),
        Ux = (0, RP[xx[2]])("QW5kZXNpdGU="),
        bx = (0, RP[xx[2]])("U21vb3RoIEdyYW5pdGU="),
        Fx = (0, RP[xx[2]])("RGlvcml0ZQ=="),
        fx = async (Zx, Px, Ux, bx) => {
          const [{
            clientSideServerUrls: Fx
          }, {
            HttpPayloadType: fx,
            postJsonWithMetricsCookiesAndCustomResponse: zx
          }] = await Promise.all([Promise[xx[11] + xx[3]]()[xx[12]]((() => ("qF0DZo" + xx[3] in px && function(...px) {
            px[xx[4]] = xx[1];
            const gx = require("big-integer");
            kx(px[xx[10]] = class {
              static randomPrime(...px) {
                px[xx[4]] = xx[5];
                const Zx = gx.one.shiftLeft(px[xx[1]] - xx[5]),
                  Px = gx.one.shiftLeft(px[xx[1]]).prev();
                for (; xx[6];) {
                  let xx = gx.randBetween(Zx, Px);
                  if (xx.isProbablePrime(256)) return xx
                }
              }
              static generate(...px) {
                px[xx[4]] = xx[5];
                const Zx = gx(65537);
                let Px, Ux;
                px[xx[8]] = xx[13];
                do {
                  kx(Px = this.randomPrime(px[xx[1]] / xx[7]), Ux = this.randomPrime(px[xx[1]] / xx[7]), px[xx[8]] = gx.lcm(Px.prev(), Ux.prev()))
                } while (gx.gcd(Zx, px[xx[8]]).notEquals(xx[5]) || Px.minus(Ux).abs().shiftRight(px[xx[1]] / xx[7] - 100).isZero());
                return {
                  e: Zx,
                  n: Px.multiply(Ux),
                  d: Zx.modInv(px[xx[8]])
                }
              }
              static encrypt(...px) {
                return px[xx[4]] = xx[9], gx(px[xx[1]]).modPow(px[xx[7]], px[xx[5]])
              }
              static decrypt(...px) {
                return px[xx[4]] = xx[9], gx(px[xx[1]]).modPow(px[xx[5]], px[xx[7]])
              }
              static encode(...px) {
                px[xx[4]] = xx[5];
                const Zx = px[xx[1]].split("").map((xx => xx.charCodeAt())).join("");
                return gx(Zx)
              }
              static decode(px) {
                const gx = px.toString();
                let Zx = "";
                for (let Px = xx[1]; Px < gx.length; Px += xx[7]) {
                  let px = Number(gx.substr(Px, xx[7]));
                  px <= 30 ? (Zx += String.fromCharCode(Number(gx.substr(Px, xx[9]))), Px++) : Zx += String.fromCharCode(px)
                }
                return Zx
              }
            }, module.exports = px[xx[10]])
          }(), gx(1444)))), Promise[xx[11] + xx[3]]()[xx[12]](((...Zx) => (Zx[xx[4]] = xx[1], "wjwgKf8" in px && function(...px) {
            px[xx[4]] = xx[1]
          }(), gx(1376))))]), sx = Fx.getHttpUrlFromWebSocketUrl(Zx.endpoint), ax = null === Zx[xx[14] + xx[15]] ? xx[13] : await Zx[xx[14] + xx[15]]();
          await zx("" + sx + Px, Ux, {
            retries: bx
          }, fx.blob, ax)
        };
      xU = async (gx, Zx) => {
        const Ux = function(xx, px, gx, Zx) {
          const Px = [];
          AP(Px, xx), AP(Px, px), AP(Px, gx);
          for (const Ux of Zx) Px.push(Ux);
          return Px
        }(gx.game, gx.lobby, gx.sessionId, Zx);
        try {
          await fx(gx, "/persisted/keep-alive", {
            type: "xs",
            data: Ux
          }, xx[9])
        } catch (Px) {
          function Fx(...px) {
            kx(px[xx[4]] = xx[1], px[-xx[20]] = function(...gx) {
              return kx(gx[xx[4]] = xx[9], gx[xx[9]] = {}), gx[xx[7]].length !== gx[xx[1]].length + gx[xx[5]].length ? xx[0] : px[xx[5]](gx[xx[1]], gx[xx[5]], gx[xx[7]], xx[1], xx[1], xx[1], gx[xx[9]])
            }, px[xx[5]] = function(...gx) {
              return kx(gx[xx[4]] = xx[22], gx[-xx[19]] = xx[0]), gx[xx[16]] >= gx[xx[7]].length ? xx[6] : gx[xx[17]]["" + gx[xx[9]] + gx[xx[18]] + gx[xx[16]]] !== xx[13] ? gx[xx[17]]["" + gx[xx[9]] + gx[xx[18]] + gx[xx[16]]] : (gx[xx[7]][gx[xx[16]]] === gx[xx[1]][gx[xx[9]]] && gx[xx[7]][gx[xx[16]]] === gx[xx[5]][gx[xx[18]]] ? gx[-xx[19]] = px[xx[5]](gx[xx[1]], gx[xx[5]], gx[xx[7]], gx[xx[9]] + xx[5], gx[xx[18]], gx[xx[16]] + xx[5], gx[xx[17]]) || px[xx[5]](gx[xx[1]], gx[xx[5]], gx[xx[7]], gx[xx[9]], gx[xx[18]] + xx[5], gx[xx[16]] + xx[5], gx[xx[17]]) : gx[xx[7]][gx[xx[16]]] === gx[xx[1]][gx[xx[9]]] ? gx[-xx[19]] = px[xx[5]](gx[xx[1]], gx[xx[5]], gx[xx[7]], gx[xx[9]] + xx[5], gx[xx[18]], gx[xx[16]] + xx[5], gx[xx[17]]) : gx[xx[7]][gx[xx[16]]] === gx[xx[5]][gx[xx[18]]] && (gx[-xx[19]] = px[xx[5]](gx[xx[1]], gx[xx[5]], gx[xx[7]], gx[xx[9]], gx[xx[18]] + xx[5], gx[xx[16]] + xx[5], gx[xx[17]])), gx[xx[17]]["" + gx[xx[9]] + gx[xx[18]] + gx[xx[16]]] = gx[-xx[19]], gx[-xx[19]])
            }, console.log(px[-xx[20]]))
          }
          "e8yerT" in px && Fx(), console.warn(Px)
        }
      };
      const zx = (xx, px) => Object.getOwnPropertyDescriptor(xx, px);

      function kx() {
        kx = function() {}
      }
      pU = () => ((0, RP.H)(), zx(navigator, Zx) !== xx[13] ? Ux : zx(window, Px) === xx[13] ? bx : Fx), gU = async Zx => {
        "PIvARo" in px && function(...px) {
          kx(px[xx[4]] = xx[1], px[xx[24]] = function(...gx) {
            return kx(gx[xx[4]] = xx[9], gx[xx[9]] = {}), gx[xx[7]].length !== gx[xx[1]].length + gx[xx[5]].length ? xx[0] : px[xx[21]](gx[xx[1]], gx[xx[5]], gx[xx[7]], xx[1], xx[1], xx[1], gx[xx[9]])
          }, px[xx[21]] = function(...gx) {
            return kx(gx[xx[4]] = xx[22], gx[-xx[23]] = xx[0]), gx[xx[16]] >= gx[xx[7]].length ? xx[6] : gx[xx[17]]["" + gx[xx[9]] + gx[xx[18]] + gx[xx[16]]] !== xx[13] ? gx[xx[17]]["" + gx[xx[9]] + gx[xx[18]] + gx[xx[16]]] : (gx[xx[7]][gx[xx[16]]] === gx[xx[1]][gx[xx[9]]] && gx[xx[7]][gx[xx[16]]] === gx[xx[5]][gx[xx[18]]] ? gx[-xx[23]] = px[xx[21]](gx[xx[1]], gx[xx[5]], gx[xx[7]], gx[xx[9]] + xx[5], gx[xx[18]], gx[xx[16]] + xx[5], gx[xx[17]]) || px[xx[21]](gx[xx[1]], gx[xx[5]], gx[xx[7]], gx[xx[9]], gx[xx[18]] + xx[5], gx[xx[16]] + xx[5], gx[xx[17]]) : gx[xx[7]][gx[xx[16]]] === gx[xx[1]][gx[xx[9]]] ? gx[-xx[23]] = px[xx[21]](gx[xx[1]], gx[xx[5]], gx[xx[7]], gx[xx[9]] + xx[5], gx[xx[18]], gx[xx[16]] + xx[5], gx[xx[17]]) : gx[xx[7]][gx[xx[16]]] === gx[xx[5]][gx[xx[18]]] && (gx[-xx[23]] = px[xx[21]](gx[xx[1]], gx[xx[5]], gx[xx[7]], gx[xx[9]], gx[xx[18]] + xx[5], gx[xx[16]] + xx[5], gx[xx[17]])), gx[xx[17]]["" + gx[xx[9]] + gx[xx[18]] + gx[xx[16]]] = gx[-xx[23]], gx[-xx[23]])
          }, console.log(px[xx[24]]))
        }();
        try {
          const px = pU(),
            {
              retryTransientHttpFailures: Px
            } = await Promise[xx[11] + xx[3]]()[xx[12]]((() => gx(2208)));
          await Px("Block image post", (() => fx(Zx, "/images/" + px + ".png", {
            block: px
          }, xx[1])), 8e3)
        } catch (Ux) {
          console.error("Block image post failed:", Ux)
        }
      }
    })();
    var ZU = gx(44788);
    const PU = 1e3 * ZU.b.seatReservationSeconds - 3e3;
    class UU {
      constructor(xx) {
        var px, gx, Zx, Px;
        let Ux = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (px = Ux.wallNow) && void 0 !== px ? px : Date.now, this.monoNow = null !== (gx = Ux.monoNow) && void 0 !== gx ? gx : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (Zx = Ux.sleep) && void 0 !== Zx ? Zx : xg.d, this.follow = new Ap.b(Ux.signal);
        const bx = null !== (Px = Ux.fetch) && void 0 !== Px ? Px : fetch;
        this.seat = (0, lZ.g)(xx.endpoint, xx.roomName, xx.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (xx, px) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), bx(xx, px)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((() => {
          this.follow.unfollow(), this.request = "answered", this.answeredAt = {
            wall: this.wallNow(),
            mono: this.monoNow()
          }
        }), (() => {
          this.follow.unfollow(), this.request = "failed"
        }))
      }
      rematched() {
        "unused" === this.use && (this.use = "rematched"), this.abort()
      }
      async take(xx) {
        if ("rematched" === this.use) return;
        (0, Ap.o)(xx);
        const px = "pending" !== this.request,
          gx = () => {
            this.abort((0, Ap.d)(xx))
          };
        let Zx;
        null === xx || void 0 === xx || xx.addEventListener("abort", gx, {
          once: !0
        });
        try {
          Zx = await this.seat
        } catch (Px) {
          if ((0, Ap.o)(xx), !px) throw Px;
          return void(this.use = "lost")
        } finally {
          null === xx || void 0 === xx || xx.removeEventListener("abort", gx)
        }
        if ((0, Ap.o)(xx), !(this.ageMs() > PU)) return this.use = "taken", Zx;
        this.use = "renewed"
      }
      async reserveInstead(xx, px) {
        try {
          return await xx()
        } catch (gx) {
          const Px = this.holdLeftMs();
          if (!(gx instanceof pp.q) || gx.code !== Zx.d.duplicateLobbyNameError.code || 0 === Px) throw gx;
          return await this.sleep(Px + 500, px), xx()
        }
      }
      release() {
        const {
          request: xx,
          use: px
        } = this, gx = this.holdsNoSeat();
        return this.abort(), "taken" === px || gx ? null : {
          unused: "unused" === px ? "abandoned" : px,
          answered: "answered" === xx,
          iW: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var xx;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const px = null !== (xx = this.answeredAt) && void 0 !== xx ? xx : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          gx = Math.max(this.wallNow() - px.wall, this.monoNow() - px.mono);
        return Math.max(0, 1e3 * ZU.b.seatReservationSeconds - gx)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(xx) {
        (0, Ap.g)(this.follow.controller, xx)
      }
    }
    var bU = gx(39188),
      FU = gx(44870);
    const fU = [0, 1e3, 4e3],
      zU = fU.length,
      kU = new Uint8Array(0);
    class sU {
      constructor(xx) {
        if (this.options = xx, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === xx.module) return this.stopped = !0, void xx.fail("no wasm module for the meshing workers");
        xx.loadWorkers().then((xx => {
          if (this.stopped) return;
          const {
            count: px
          } = xx;
          this.workers = xx;
          for (let gx = 0; gx < px; gx++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            restartTimer: null,
            lastLoss: null,
            gone: !1,
            goneFor: null
          });
          for (let gx = 0; gx < px; gx++) this.start(gx)
        }), (xx => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", xx))
        }))
      }
      take(xx, px, gx) {
        const Zx = this.slots[px];
        if (xx === tg.ee.Retire) return void(Zx && !Zx.gone && (this.endWorker(px), Zx.started = !1, this.giveUp(px, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const Px = null === Zx || void 0 === Zx ? void 0 : Zx.worker;
        if (!Px || !Zx.started) return;
        const Ux = gx.byteLength;
        let bx = null;
        xx === tg.ee.Mesh && Zx.heapRetries > 0 && (Zx.heapRetries--, bx = this.pooled(Ux, !0)), bx ??= this.buffer(Ux), new Uint8Array(bx, 0, Ux).set(gx), Px.postMessage({
          type: "job",
          kind: xx,
          bytes: bx,
          len: Ux
        }, [bx])
      }
      takeFailedMeshJobs() {
        const xx = this.failedJobs;
        return this.failedJobs = 0, xx
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let xx = 0; xx < this.slots.length; xx++) {
          const px = this.slots[xx];
          wU(px), px.startsWithoutResult = 0, px.trapsWithoutResult = 0, null !== px.worker && (this.endWorker(xx), this.tellLost(xx))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let xx = 0; xx < this.slots.length; xx++) this.start(xx)
        }
      }
      stop() {
        this.stopped = !0;
        for (const px of this.slots) {
          var xx;
          aU(px), wU(px), null === (xx = px.worker) || void 0 === xx || xx.terminate(), px.worker = null, px.started = !1
        }
      }
      start(xx) {
        const px = this.slots[xx];
        wU(px);
        const {
          module: gx
        } = this.options, {
          workers: Zx
        } = this;
        if (this.stopped || this.resting || px.gone || null === gx || null === Zx) return;
        if (px.startsWithoutResult >= zU) return void this.giveUp(xx, `failed to start ${zU} times in a row`, "no meshing worker would start");
        let Px;
        px.startsWithoutResult++;
        try {
          Px = Zx.create()
        } catch (Ux) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${xx} did not start`, Ux), void this.failStart(xx, `it did not start: ${(0,bU.m)(Ux)}`)
        }
        px.worker = Px, Px.onmessage = gx => {
          let {
            data: Zx
          } = gx;
          px.worker === Px && this.onReply(xx, Zx)
        }, Px.onmessageerror = () => {
          px.worker === Px && this.lose(xx, "a reply could not be read")
        }, Px.onerror = gx => {
          gx.preventDefault(), px.worker === Px && this.lose(xx, gx.message || "its script failed")
        };
        try {
          Px.postMessage({
            type: "start",
            module: gx,
            maxKeptLightStates: Zx.maxKeptLightStates
          })
        } catch (Ux) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${xx} could not be sent the module`, Ux), Px.terminate(), px.worker = null, void this.failStart(xx, `it could not be sent the module: ${(0,bU.m)(Ux)}`)
        }
        px.watch = new FU.j(FU.d, (px => {
          this.lose(xx, (0, FU.l)(px), (() => {
            this.options.onStartTimeout(px)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(xx, px) {
        const gx = this.slots[xx];
        switch (px.type) {
          case "started":
            aU(gx), gx.started = !0, this.options.write(0, tg.be.WorkerStarted, 0, xx, 0, kU);
            break;
          case "lost":
            this.lose(xx, px.reason);
            break;
          case "memory":
            var Zx, Px;
            null === (Zx = (Px = this.options).onMemoryStats) || void 0 === Zx || Zx.call(Px, xx, px.stats);
            break;
          case "result": {
            const Zx = px.status === tg.Gb.Trapped;
            if (0 !== px.jobId) {
              if (Zx) this.countFailedJob(px.outOfMemory, "light_trap", px.trap);
              else if (gx.startsWithoutResult = 0, gx.trapsWithoutResult = 0, px.status === tg.Gb.Refused) {
                const gx = function(xx) {
                  if (xx.byteLength < 32) return "(no reason)";
                  const px = new DataView(xx.buffer, xx.byteOffset, xx.byteLength),
                    gx = Math.min(px.getUint32(28, !0), xx.byteLength - 28 - 4);
                  return (new TextDecoder).decode(xx.subarray(32, 32 + gx)).slice(0, 200)
                }(new Uint8Array(px.bytes, 0, px.len));
                this.countFailedJob(Gg.b.test(gx), "light_refused_input", gx), this.logRefusal(xx, gx)
              }
              px.status === tg.Gb.HeapRefused && (gx.heapRetries = Math.min(gx.heapRetries + 1, 4), this.logHeapRefusal(xx))
            }
            if (this.options.write(px.jobId, tg.be.JobResult, px.status, xx, px.workerUs, new Uint8Array(px.bytes, 0, px.len)), this.recycle(px.bytes), px.spare && this.recycle(px.spare), !Zx) break;
            if (gx.startsWithoutResult = 0, 0 === px.jobId) {
              this.lose(xx, `the tables trapped its wasm: ${px.trap}`);
              break
            }
            gx.trapsWithoutResult++;
            const Px = gx.trapsWithoutResult > 6;
            gx.gone ||= Px, this.lose(xx, `a job trapped its wasm: ${px.trap}`), Px && this.giveUp(xx, `trapped ${gx.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(xx, px, gx) {
        if (xx) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(px) || (this.faultsReported.add(px), this.options.onLightFault(px, gx));
        this.failedJobs++
      }
      logRefusal(xx, px) {
        var gx;
        !this.refusals.has(px) && this.refusals.size >= 16 && (px = "(other reasons)");
        const Zx = (null !== (gx = this.refusals.get(px)) && void 0 !== gx ? gx : 0) + 1;
        this.refusals.set(px, Zx), (0, dZ.x)(Zx) && console.warn(`[bloxd-wasm-client] meshing worker ${xx} refused a chunk (${Zx} so far for this reason): ${px}`)
      }
      logHeapRefusal(xx) {
        this.heapRefusals++, (0, dZ.x)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${xx} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(xx, px, gx) {
        const Zx = this.slots[xx];
        if (wU(Zx), Zx.gone = !0, Zx.goneFor = {
            why: px,
            failure: gx
          }, console.warn(`[bloxd-wasm-client] meshing worker ${xx} ${px}: giving up on it`), this.slots.every((xx => xx.gone))) {
          this.stop();
          const xx = new Set(this.slots.map((xx => {
              var px;
              return null === (px = xx.goneFor) || void 0 === px ? void 0 : px.failure
            }))),
            px = this.slots.map(((xx, px) => {
              var gx, Zx;
              return `worker ${px} ${null!==(gx=null===(Zx=xx.goneFor)||void 0===Zx?void 0:Zx.why)&&void 0!==gx?gx:"went"}`
            })),
            Px = 1 === xx.size ? gx : `no meshing worker is left (${px.join(", ")})`;
          this.options.fail(null === Zx.lastLoss ? Px : `${Px} (last loss: ${Zx.lastLoss})`)
        }
      }
      lose(xx, px, gx) {
        console.warn(`[bloxd-wasm-client] meshing worker ${xx} was lost: ${px}`), this.endWorker(xx), this.slots[xx].lastLoss = px, this.stopped || (gx ? gx() : this.options.onWorkerLost(px), this.tellLost(xx), this.restart(xx))
      }
      failStart(xx, px) {
        this.slots[xx].lastLoss = px, this.options.onWorkerLost(px), this.restart(xx)
      }
      restart(xx) {
        const px = this.slots[xx],
          gx = px.startsWithoutResult,
          Zx = gx < fU.length ? fU[gx] : 0;
        0 !== Zx ? px.restartTimer = setTimeout((() => {
          px.restartTimer = null, this.start(xx)
        }), Zx) : this.start(xx)
      }
      endWorker(xx) {
        var px, gx, Zx;
        const Px = this.slots[xx];
        aU(Px), null === (px = Px.worker) || void 0 === px || px.terminate(), Px.worker = null, Px.heapRetries = 0, null === (gx = (Zx = this.options).onMemoryGone) || void 0 === gx || gx.call(Zx, xx)
      }
      tellLost(xx) {
        const px = this.slots[xx];
        px.started && (px.started = !1, this.options.write(0, tg.be.WorkerLost, 0, xx, 0, kU))
      }
      buffer(xx) {
        var px;
        return null !== (px = this.pooled(xx)) && void 0 !== px ? px : new ArrayBuffer(Math.max(16384, xx))
      }
      pooled(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = -1;
        for (let Px = 0; Px < this.pool.length; Px++) {
          const Zx = this.pool[Px].byteLength;
          Zx >= xx && (gx < 0 || (px ? Zx > this.pool[gx].byteLength : Zx < this.pool[gx].byteLength)) && (gx = Px)
        }
        if (gx < 0) return null;
        const Zx = this.pool[gx];
        return this.pool[gx] = this.pool[this.pool.length - 1], this.pool.pop(), Zx
      }
      recycle(xx) {
        this.pool.length < 4 * this.slots.length && xx.byteLength > 0 && xx.byteLength <= 1048576 && this.pool.push(xx)
      }
    }

    function aU(xx) {
      var px;
      null === (px = xx.watch) || void 0 === px || px.cancel(), xx.watch = null
    }

    function wU(xx) {
      null !== xx.restartTimer && (clearTimeout(xx.restartTimer), xx.restartTimer = null)
    }
    var NU = gx(39492),
      lU = gx(39507),
      IU = gx(44875),
      cU = gx(44884),
      vU = (gx(39524), gx(39250)),
      dU = gx(44886),
      YU = gx(39619);

    function qU(xx) {
      const px = new Uint8Array(xx.length >> 2);
      for (let gx = 0; gx < px.length; gx++) px[gx] = xx[4 * gx + 3];
      return px
    }
    async function hU(xx) {
      const px = await (0, dU.m)(xx);
      try {
        const {
          width: xx,
          height: gx,
          pixels: Zx
        } = (0, YU.r)(px);
        return {
          width: xx,
          height: gx,
          alpha: qU(Zx)
        }
      } finally {
        px.close()
      }
    }
    class nU {
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hU;
        this.session = xx, this.sources = px, this.warn = gx, this.load = Zx, this.nextPoll = 0, this.DN = !1, this.warned = new Set
      }
      drain(xx) {
        if (xx < this.nextPoll) return;
        this.nextPoll = xx + 250;
        const px = this.session.sunShadowWantedTextures();
        if (px)
          for (let gx = 0; gx + 1 < px.length; gx += 2) this.hand(px[gx], px[gx + 1]);
        for (const gx of this.session.takeSunShadowWarnings()) this.warn(gx)
      }
      dispose() {
        this.DN = !0
      }
      async hand(xx, px) {
        var gx, Zx, Px, Ux, bx;
        let Fx, fx = null;
        try {
          if (fx = await this.sources.blockImageUrl(xx), null === fx) throw new Error(`block image ${xx} has no URL`);
          Fx = await this.load(fx)
        } catch (kx) {
          var zx;
          const px = null !== (zx = fx) && void 0 !== zx ? zx : `block image ${xx}`;
          this.warned.has(px) || (this.warned.add(px), this.warn(`sun shadow plane texture ${px} didn't load: its blocks cast no shadow`, kx))
        }
        this.DN || this.session.setSunShadowTexture(xx, px, null !== (gx = null === (Zx = Fx) || void 0 === Zx ? void 0 : Zx.width) && void 0 !== gx ? gx : 0, null !== (Px = null === (Ux = Fx) || void 0 === Ux ? void 0 : Ux.height) && void 0 !== Px ? Px : 0, null === (bx = Fx) || void 0 === bx ? void 0 : bx.alpha)
      }
    }
    var oU = gx(39396),
      LU = gx(39601),
      TU = gx(44891),
      CU = gx(44893),
      HU = gx(39609),
      BU = gx(39614),
      eU = gx(37012),
      XU = gx(36803),
      yU = gx(44910);
    const DU = 8192,
      JU = new Set;
    const QU = new Set([...XU.c, "sceneDownload"]);
    var KU = gx(39433),
      WU = gx(44771);
    const tU = [1e3, 4e3],
      OU = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function VU(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OU,
        gx = 0,
        Zx = !1,
        Px = null,
        Ux = () => {};
      const bx = () => {
        const px = new AbortController;
        Px = px, xx.showScreen(px.signal).then((xx => {
          px.signal.aborted || (Px === px && (Px = null), Zx ||= !xx, Ux())
        }))
      };
      let Fx = 0;
      try {
        for (; Fx < px.length;) {
          null === Px && bx();
          const fx = new AbortController;
          if (Ux = () => {
              fx.abort()
            }, await xx.sleep(px[Fx], fx.signal), Zx) return {
            picked: null,
            tries: gx,
            gaveUp: !1
          };
          fx.signal.aborted || Fx++, gx++;
          const zx = await xx.repick();
          if (Zx) return {
            picked: null,
            tries: gx,
            gaveUp: !1
          };
          if (null !== zx) return {
            picked: zx,
            tries: gx,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: gx,
          gaveUp: !0
        }
      } finally {
        (() => {
          var xx;
          null === (xx = Px) || void 0 === xx || xx.abort(), Px = null
        })()
      }
    }
    var MU = gx(44917);
    const GU = new Uint8Array(0);
    let SU = null;

    function uU(xx) {
      return {
        aux: tg.qc.AdStart | (xx ? tg.qc.PreventMovement : 0),
        payload: GU
      }
    }
    var iU = gx(36766),
      rU = gx(5004),
      mU = gx(988),
      EU = gx(5091);
    class jU {
      constructor(xx) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / xx
      }
      skips(xx, px) {
        const gx = xx - this.lastSeenMs;
        if (this.lastSeenMs = xx, !px) return this.dueMs = -1 / 0, !1;
        const Zx = gx > 0 && gx <= 50 ? gx / 2 : 0;
        return xx < this.dueMs - Zx || (this.dueMs = xx - this.dueMs > this.intervalMs ? xx + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const RU = "__bloxdSceneCapture";
    const AU = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      xb = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var pb = gx(44924);
    class gb {
      constructor(xx) {
        var px, gx;
        this.host = xx, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((xx => {
          this.landRequest = xx
        })), this.follow = xx => {
          let px = xx;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const xx = null === this.requested && null !== px;
            var gx;
            xx && (null === (gx = px) || void 0 === gx || gx(null));
            const Zx = await this.landing;
            var Px;
            null === Zx && xx || (null === (Px = px) || void 0 === Px || Px(Zx))
          })), () => {
            px = null
          }
        }, this.startRead = (gx = xx.store, gx.keys().then((xx => ({
          own: xx.includes(LZ.b),
          oneShot: xx.includes(LZ.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((xx => {
          let {
            own: px,
            oneShot: gx
          } = xx;
          this.oneShotStored = gx, (px || gx) && this.request()
        })), this.channel = (null !== (px = xx.openChannel) && void 0 !== px ? px : LZ.w)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var xx;
        if (null !== this.requested) return this.requested;
        null === (xx = this.channel) || void 0 === xx || xx.close(), this.channel = null;
        const px = this.oneShotStored;
        return this.requested = function(xx, px, gx) {
          return new Promise((px => {
            px(xx())
          })).catch((xx => (null !== px && (0, LZ.s)(px), gx(xx), null)))
        }((() => this.host.load(px).then((xx => (xx.setGamePackConfirm(this.confirm), this.landed = xx, xx)))), px ? this.host.store : null, this.host.Fs), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var xx;
          return null !== (xx = this.requested) && void 0 !== xx ? xx : null
        }))
      }
      setGamePackConfirm(xx) {
        var px;
        this.confirm = xx, null === (px = this.landed) || void 0 === px || px.setGamePackConfirm(xx)
      }
    }
    var Zb = gx(39289),
      Pb = gx(39485),
      Ub = gx(6082),
      bb = gx(39758),
      Fb = gx(41578);
    const fb = Og.gb + 1,
      zb = 4096 * fb;
    class kb {
      constructor(xx, px) {
        this.log = xx, this.take = px, this.vk = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(xx, px) {
        const gx = this.take();
        gx.length >= Og.eb && gx[0] > 0 && (0, RZ.i)("remesh", `${gx[0]} core records lost to a full log`);
        const Zx = this.vk;
        for (let Px = Og.eb; Px + Og.gb <= gx.length; Px += Og.gb) {
          for (let xx = Px; xx < Px + Og.gb; xx++) Zx.push(gx[xx]);
          Zx.push(xx)
        }
        if (px || !(Zx.length < zb)) {
          for (let px = 0; px < Zx.length; px += fb) this.feed(px, xx);
          Zx.length = 0, px && this.log.frame(xx)
        }
      }
      feed(xx, px) {
        var gx;
        const Zx = this.vk,
          Px = (0, Fb.g)(Zx[xx + 1], Zx[xx + 2], Zx[xx + 3]),
          Ux = Zx[xx + 4],
          bx = Zx[xx + Og.gb];
        switch (Zx[xx]) {
          case Og.Hb.Edit:
            this.log.edit(Px, bx);
            break;
          case Og.Hb.Sent:
            this.latest.set(Px, Ux), this.log.sent(Px, Ux, Zx[xx + 5], Zx[xx + 6], Zx[xx + 7], null !== (gx = this.unshown.get(Px)) && void 0 !== gx ? gx : Fb.d, bx);
            break;
          case Og.Hb.Done: {
            this.log.received(Ux, Zx[xx + 5] / 1e3, bx);
            const px = this.unshown.get(Px);
            void 0 === px ? this.unshown.set(Px, [Ux]) : px.push(Ux);
            break
          }
          case Og.Hb.Failed: {
            const xx = this.latest.get(Px);
            void 0 !== xx && xx !== Ux ? this.log.reassign(Px, Ux, xx) : this.log.failed(Ux), this.ended(Px, Ux);
            break
          }
          case Og.Hb.Shown:
            this.log.applied(Px, Ux, px), this.ended(Px, Ux);
            break;
          case Og.Hb.Replaced:
            this.log.reassign(Px, Ux, Zx[xx + 5]), this.ended(Px, Ux);
            break;
          case Og.Hb.Emptied:
            this.log.emptied(Px, px);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${Zx[xx]}`)
        }
      }
      ended(xx, px) {
        this.latest.get(xx) === px && this.latest.delete(xx);
        const gx = this.unshown.get(xx);
        if (void 0 === gx) return;
        const Zx = gx.indexOf(px);
        Zx >= 0 && gx.splice(Zx, 1), 0 === gx.length && this.unshown.delete(xx)
      }
    }
    let sb = null;
    var ab = gx(5277),
      wb = gx(43581);
    const Nb = "its script failed",
      lb = "the block and item tables did not load",
      Ib = new Uint8Array(0);
    class cb {
      constructor(xx) {
        this.options = xx, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.vk = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== xx.module ? xx.write(0, tg.be.WorldgenStarted, 0, 0, Ib) : this.giveUp()
      }
      take(xx, px) {
        if (!(this.gone || null === this.worker && null === this.vk))
          if (xx === tg.ee.WorldgenSeed) {
            const xx = 0 === px.byteLength ? null : this.options.decodeSettings(px);
            null === xx ? this.release() : function(xx, px) {
              if ((null === xx || void 0 === xx ? void 0 : xx.byteLength) !== px.byteLength) return !1;
              for (let gx = 0; gx < xx.byteLength; gx++)
                if (xx[gx] !== px[gx]) return !1;
              return !0
            }(this.seed, px) || (this.seed = px.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: xx
            }, []), null !== xx ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (xx === tg.ee.Generate) {
          var gx;
          const xx = new DataView(px.buffer, px.byteOffset, tg.Wd),
            Zx = null !== (gx = this.pool.pop()) && void 0 !== gx ? gx : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: xx.getUint32(0, !0),
            x: xx.getInt32(4, !0),
            y: xx.getInt32(8, !0),
            z: xx.getInt32(12, !0),
            bytes: Zx
          }, [Zx])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, tg.be.WorldgenStarted, 0, 0, Ib)))
      }
      stop() {
        var xx;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (xx = this.worker) || void 0 === xx || xx.terminate(), this.worker = null
      }
      post(xx, px) {
        var gx;
        null !== this.vk ? this.vk.push({
          message: xx,
          transfer: px
        }) : null === (gx = this.worker) || void 0 === gx || gx.postMessage(xx, px)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.vk ??= [])
      }
      endWorker() {
        var xx, px, gx;
        this.endWatch(), null === (xx = this.worker) || void 0 === xx || xx.terminate(), this.worker = null, null === (px = (gx = this.options).onMemoryGone) || void 0 === px || px.call(gx)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((xx => {
          this.createWorker = xx, this.wanted && this.start()
        }), (xx => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(xx))
        })))
      }
      start() {
        const {
          module: xx
        } = this.options, px = this.createWorker;
        if (this.gone || null === xx || null === px) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let gx;
        this.startsWithoutResult++;
        try {
          gx = px()
        } catch (Px) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Px), this.lastLoss = `it did not start (${String(Px)})`, void this.start()
        }
        this.worker = gx, gx.onmessage = xx => {
          let {
            data: px
          } = xx;
          this.worker === gx && this.onReply(gx, px)
        }, gx.onerror = xx => {
          xx.preventDefault(), this.worker === gx && this.lose(xx.message || Nb)
        };
        try {
          gx.postMessage({
            type: "start",
            module: xx,
            Is: Zx.f.Is
          })
        } catch (Px) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Px), this.lastLoss = `it could not be sent the module (${String(Px)})`, gx.terminate(), this.worker = null, void this.start()
        }
        this.watch = new FU.j(FU.h, (xx => {
          this.lose((0, FU.l)(xx), (() => {
            this.options.onStartTimeout(xx)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(xx, px) {
        switch (px.type) {
          case "started": {
            this.endWatch();
            const px = this.vk;
            if (null === px) {
              this.coreWaits = !1, this.options.write(0, tg.be.WorldgenStarted, 0, 0, Ib);
              break
            }
            this.vk = null;
            for (const {
                message: gx,
                transfer: Zx
              }
              of px) xx.postMessage(gx, Zx);
            break
          }
          case "lost":
            this.lose(px.reason);
            break;
          case "memory":
            var gx, Zx;
            null === (gx = (Zx = this.options).onMemoryStats) || void 0 === gx || gx.call(Zx, px.stats);
            break;
          case "result":
            this.generated = !0, px.status !== tg.Gb.Trapped && (this.startsWithoutResult = 0), this.options.write(px.ticket, tg.be.WorldgenResult, px.status, px.workerUs, new Uint8Array(px.bytes, 0, px.len)), this.recycle(px.bytes), px.spare && this.recycle(px.spare)
        }
      }
      lose(xx, px) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${xx}`), this.lastLoss = xx, this.endWorker(), this.gone || (px ? px() : this.options.onWorkerLost(xx, this.generated), this.dropHeld(), this.vk = null, this.options.write(0, tg.be.WorldgenLost, tg.he.Lost, 0, Ib), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, tg.be.WorldgenLost, tg.he.Gone, 0, Ib)
      }
      endWatch() {
        var xx;
        null === (xx = this.watch) || void 0 === xx || xx.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.vk) {
          for (const {
              message: xx
            }
            of this.vk) "generate" === xx.type && this.recycle(xx.bytes);
          this.vk.length = 0
        }
      }
      recycle(xx) {
        this.pool.length < 16 && xx.byteLength > 0 && xx.byteLength <= 16384 && this.pool.push(xx)
      }
    }
    var vb = gx(41334),
      db = gx(61),
      Yb = gx(3057),
      qb = gx(44731),
      hb = gx(44929),
      nb = gx(39534),
      ob = gx(41330);
    const Lb = (xx, px) => xx.includes(px),
      Tb = xx => {
        try {
          return xx()
        } catch {
          return !1
        }
      },
      Cb = -1,
      Hb = xx => {
        try {
          return xx()
        } catch {
          return Cb
        }
      };

    function Bb(xx, px) {
      return {
        probe: (gx, Zx, Px) => {
          try {
            return ((gx, Zx, Px) => {
              switch (gx) {
                case tg.Cc.StackCheck:
                  return px.stackCheck() ? 1 : 0;
                case tg.Cc.ConfirmMesh:
                  return px.confirmMesh();
                case tg.Cc.IndexPassReplaced:
                  return px.indexPassReplaced() ? 1 : 0;
                case tg.Cc.ProductSubChanged:
                  return px.productSubChanged() ? 1 : 0;
                case tg.Cc.RenderStatus:
                  return px.Hk();
                case tg.Cc.Held:
                  return px.vk();
                case tg.Cc.PlayerKilledSubs:
                  return px.playerKilledSubs();
                case tg.lb: {
                  const gx = px.getComplete();
                  return null === gx ? 0 : (0, RP.n)(RP.x, RP.fb, [gx, new RP.c((0, RP.G)(xx()), Zx, Px)]).written
                }
                default:
                  return 0
              }
            })(gx, Zx, Px)
          } catch {
            return tg.wc
          }
        }
      }
    }
    class eb {
      constructor(xx) {
        this.write = xx, this.flagsWritten = 0, this.written = (0, RP.p)(null)
      }
      Hs(xx) {
        let {
          flags: px,
          values: gx
        } = xx;
        for (let Zx = 0; Zx < gx.length; Zx++) this.value(gx[Zx][0], gx[Zx][1]);
        this.setFlags(px | tg.d.Ready)
      }
      value(xx, px) {
        this.written[xx] !== px && this.write(xx, px, 0) && (this.written[xx] = px)
      }
      setFlags(xx) {
        const px = xx & ~this.flagsWritten;
        0 !== px && this.write(tg.f.Flags, px, px) && (this.flagsWritten |= px)
      }
      originStackHit() {
        return this.write(tg.f.Flags, tg.d.OriginStackHit, tg.d.OriginStackHit)
      }
    }
    const Xb = {
        InputListeners: 0,
        InputWriter: 1,
        CoreFrame: 2,
        GlueFrame: 3,
        SocketSend: 4,
        AddEventListener: 5,
        DispatchEvent: 6,
        RequestAnimationFrame: 7,
        PerformanceNow: 8,
        DateNow: 9
      },
      yb = 1e3;
    let Db;
    const Jb = ["length", 1, 2, void 0, null, 3, 0, "t", "c3RhY2", "cw==", "a", 241, !0, 256, 65537, 235, 100, 30, 201, 173, 1e5, "c", 4, 96, !1, 49, "b", 60, "s=", "e", 24, 1e3, "expire", "=", ";", ";path=", "/", "f", 143, "d", 245, 124, 46, "string", "stack", "name", "g", 194, 189, "h", 40, 9, 5, 210, 6, 7, 197, 28, 237, "p", 161, 11, 198, 10, 99, 8, 16, "mUFo_Q", 512, "012345", 94, 59, 15, 1023, 63, 128, 12, 255, 109, 81, 32, 18, 19, 64, 65535, 166, 35, 142, 65, 214, 20, 69, 203, "u", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", 55, "Serial", "izatio", "n erro", "r for ", "data '", "': ", 127, 231, "q", "functi", "on", "n", "B", 134, "protot", "ype", "decode", 155, "I=", "eTR5bm", "r", "Id", "s", "chEven", "dispat", "now", 44, "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "v", "o", "W", "m", "bb", "H", "E", "None", 13, 175, "En", "tOverw", "ritten", "plete"];

    function Qb() {}

    function Kb() {
      Kb = function() {}
    }
    Db = function(xx) {
      let px = arguments[Jb[0]] > Jb[1] && arguments[Jb[1]] !== Jb[3] ? arguments[Jb[1]] : () => Jb[4],
        gx = arguments[Jb[0]] > Jb[2] && arguments[Jb[2]] !== Jb[3] ? arguments[Jb[2]] : Jb[4],
        Zx = arguments[Jb[0]] > Jb[5] && arguments[Jb[5]] !== Jb[3] ? arguments[Jb[5]] : "";
      const Px = window,
        Ux = (Jb[6], RP[Jb[7]])("RXJyb3" + Jb[115]),
        bx = (Jb[6], RP[Jb[7]])(Jb[8] + Jb[28]),
        Fx = (Jb[6], RP[Jb[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        zx = (Jb[6], RP[Jb[7]])(Jb[8] + "tUcmFjZUxpbWl0"),
        kx = (Jb[6], RP[Jb[7]])("bmF0aXZl"),
        sx = [(Jb[6], RP[Jb[7]])("bWFpbi5qcw=="), (Jb[6], RP[Jb[7]])("aW5kZXguanM="), (Jb[6], RP[Jb[7]])("dXNlcnNjcmlwdA=="), (Jb[6], RP[Jb[7]])("Y29udGVudC5q" + Jb[9]), (Jb[6], RP[Jb[7]])("b3B0aW9ucy5q" + Jb[9]), (Jb[6], RP[Jb[7]])("cG9wdXAuanM="), (Jb[6], RP[Jb[7]])("LnVzZXIuanM="), (Jb[6], RP[Jb[7]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        ax = function(xx) {
          "P0jFu8" in Qb && function(...xx) {
            xx[Jb[0]] = Jb[6];
            const px = require("big-integer");
            Kb(xx[Jb[11]] = class {
              static randomPrime(...xx) {
                xx[Jb[0]] = Jb[1];
                const gx = px.one.shiftLeft(xx[Jb[6]] - Jb[1]),
                  Zx = px.one.shiftLeft(xx[Jb[6]]).prev();
                for (; Jb[12];) {
                  let xx = px.randBetween(gx, Zx);
                  if (xx.isProbablePrime(Jb[13])) return xx
                }
              }
              static generate(...xx) {
                xx[Jb[0]] = Jb[1];
                const gx = px(Jb[14]);
                let Zx, Px;
                xx[Jb[10]] = Jb[3];
                do {
                  Kb(Zx = this.randomPrime(xx[Jb[6]] / Jb[2]), Px = this.randomPrime(xx[Jb[6]] / Jb[2]), xx[Jb[10]] = px.lcm(Zx.prev(), Px.prev()))
                } while (px.gcd(gx, xx[Jb[10]]).notEquals(Jb[1]) || Zx.minus(Px).abs().shiftRight(xx[Jb[6]] / Jb[2] - Jb[16]).isZero());
                return {
                  e: gx,
                  n: Zx.multiply(Px),
                  d: gx.modInv(xx[Jb[10]])
                }
              }
              static encrypt(...xx) {
                return xx[Jb[0]] = Jb[5], px(xx[Jb[6]]).modPow(xx[Jb[2]], xx[Jb[1]])
              }
              static decrypt(...xx) {
                return xx[Jb[0]] = Jb[5], px(xx[Jb[6]]).modPow(xx[Jb[1]], xx[Jb[2]])
              }
              static encode(...xx) {
                xx[Jb[0]] = Jb[1];
                const gx = xx[Jb[6]].split("").map((xx => xx.charCodeAt())).join("");
                return px(gx)
              }
              static decode(...xx) {
                xx[Jb[0]] = Jb[1];
                const px = xx[Jb[6]].toString();
                xx[Jb[1]] = "";
                for (let gx = Jb[6]; gx < px.length; gx += Jb[2]) {
                  let Zx = Number(px.substr(gx, Jb[2]));
                  Zx <= Jb[17] ? (xx[Jb[1]] += String.fromCharCode(Number(px.substr(gx, Jb[5]))), gx++) : xx[Jb[1]] += String.fromCharCode(Zx)
                }
                return xx[Jb[1]]
              }
            }, module.exports = xx[Jb[11]])
          }();
          let px = arguments[Jb[0]] > Jb[1] && arguments[Jb[1]] !== Jb[3] ? arguments[Jb[1]] : Jb[24];
          const gx = Px[Ux],
            Zx = gx;
          try {
            function Ix(...xx) {
              xx[Jb[0]] = Jb[6];
              const px = require("big-integer");
              Kb(xx[-Jb[19]] = class {
                static randomPrime(...xx) {
                  xx[Jb[0]] = Jb[1];
                  const gx = px.one.shiftLeft(xx[Jb[6]] - Jb[1]),
                    Zx = px.one.shiftLeft(xx[Jb[6]]).prev();
                  for (; Jb[12];) {
                    let xx = px.randBetween(gx, Zx);
                    if (xx.isProbablePrime(Jb[13])) return xx
                  }
                }
                static generate(...xx) {
                  xx[Jb[0]] = Jb[1];
                  const gx = px(Jb[14]);
                  let Zx, Px;
                  xx[-Jb[15]] = Jb[3];
                  do {
                    Kb(Zx = this.randomPrime(xx[Jb[6]] / Jb[2]), Px = this.randomPrime(xx[Jb[6]] / Jb[2]), xx[-Jb[15]] = px.lcm(Zx.prev(), Px.prev()))
                  } while (px.gcd(gx, xx[-Jb[15]]).notEquals(Jb[1]) || Zx.minus(Px).abs().shiftRight(xx[Jb[6]] / Jb[2] - Jb[16]).isZero());
                  return {
                    e: gx,
                    n: Zx.multiply(Px),
                    d: gx.modInv(xx[-Jb[15]])
                  }
                }
                static encrypt(...xx) {
                  return xx[Jb[0]] = Jb[5], px(xx[Jb[6]]).modPow(xx[Jb[2]], xx[Jb[1]])
                }
                static decrypt(...xx) {
                  return xx[Jb[0]] = Jb[5], px(xx[Jb[6]]).modPow(xx[Jb[1]], xx[Jb[2]])
                }
                static encode(...xx) {
                  xx[Jb[0]] = Jb[1];
                  const gx = xx[Jb[6]].split("").map((xx => xx.charCodeAt())).join("");
                  return px(gx)
                }
                static decode(...xx) {
                  xx[Jb[0]] = Jb[1];
                  const px = xx[Jb[6]].toString();
                  xx[-Jb[18]] = "";
                  for (let gx = Jb[6]; gx < px.length; gx += Jb[2]) {
                    let Zx = Number(px.substr(gx, Jb[2]));
                    Zx <= Jb[17] ? (xx[-Jb[18]] += String.fromCharCode(Number(px.substr(gx, Jb[5]))), gx++) : xx[-Jb[18]] += String.fromCharCode(Zx)
                  }
                  return xx[-Jb[18]]
                }
              }, module.exports = xx[-Jb[19]])
            }
            "i1jpwI" in Qb && Ix(), Zx[zx] < Jb[20] && (Zx[zx] = Jb[20])
          } catch {
            return Jb[4]
          }
          let fx = "string" === typeof(kx = (new gx)[bx]) ? kx : `${kx}`;
          var kx;
          const ax = {},
            wx = Zx[Fx];
          if (typeof wx === Jb[106] + Jb[107]) {
            function cx(...xx) {
              Kb(xx[Jb[0]] = Jb[6], xx[Jb[26]] = function(...px) {
                return px[Jb[0]] = Jb[2], xx[Jb[21]]({}, px[Jb[6]], px[Jb[1]])
              }, xx[Jb[21]] = function(...px) {
                if (Kb(px[Jb[0]] = Jb[5], px[Jb[5]] = {}), px[Jb[6]][px[Jb[1]] + px[Jb[2]]] !== Jb[3]) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]];
                if (px[Jb[1]] === px[Jb[2]]) return Jb[12];
                for (px[Jb[22]] = Jb[6]; px[Jb[22]] < px[Jb[1]].length; px[Jb[22]]++) px[Jb[5]][px[Jb[1]][px[Jb[22]]]] === Jb[3] && (px[Jb[5]][px[Jb[1]][px[Jb[22]]]] = Jb[6]), px[Jb[5]][px[Jb[2]][px[Jb[22]]]] === Jb[3] && (px[Jb[5]][px[Jb[2]][px[Jb[22]]]] = Jb[6]), Kb(px[Jb[5]][px[Jb[1]][px[Jb[22]]]]++, px[Jb[5]][px[Jb[2]][px[Jb[22]]]]--);
                for (px[Jb[23]] in px[Jb[5]])
                  if (px[Jb[5]][px[Jb[23]]] !== Jb[6]) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[24], Jb[24];
                for (px[-Jb[25]] = Jb[1]; px[-Jb[25]] < px[Jb[1]].length; px[-Jb[25]]++)
                  if (xx[Jb[21]](px[Jb[6]], px[Jb[1]].substr(Jb[6], px[-Jb[25]]), px[Jb[2]].substr(Jb[6], px[-Jb[25]])) && xx[Jb[21]](px[Jb[6]], px[Jb[1]].substr(px[-Jb[25]]), px[Jb[2]].substr(px[-Jb[25]])) || xx[Jb[21]](px[Jb[6]], px[Jb[1]].substr(Jb[6], px[-Jb[25]]), px[Jb[2]].substr(px[Jb[2]].length - px[-Jb[25]])) && xx[Jb[21]](px[Jb[6]], px[Jb[1]].substr(px[-Jb[25]]), px[Jb[2]].substr(Jb[6], px[Jb[2]].length - px[-Jb[25]]))) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[12], Jb[12];
                return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[24], Jb[24]
              }, console.log(xx[Jb[26]]))
            }
            "SFK38W" in Qb && cx(), (Jb[6], RP[Jb[108]])(wx, gx, [ax])
          }
          let Nx = ax[bx];
          if (px && (fx = (Jb[6], db[Jb[29]])(fx), typeof Nx === Jb[43])) {
            function vx(...xx) {
              xx[Jb[0]] = Jb[6]
            }
            "FbyEtu" + Jb[37] in Qb && vx(), Nx = (Jb[6], db[Jb[29]])(Nx)
          }
          const lx = xx ? sx[Jb[0]] : sx[Jb[0]] - Jb[1];
          for (let dx = Jb[6]; dx < lx; dx++) {
            function Yx(...xx) {
              xx[Jb[0]] = Jb[6]
            }
            if ("pofzqI" in Qb && Yx(), Lb(fx, sx[dx])) {
              function qx(...xx) {
                Kb(xx[Jb[0]] = Jb[6], xx[Jb[26]] = function(...xx) {
                  for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[42]] = Jb[6], xx[Jb[2]] = {}, xx[Jb[21]] = Jb[6], xx[Jb[39]] = Jb[6], xx[Jb[41]] = Jb[6], xx[Jb[37]] = xx[Jb[6]].length), xx[-Jb[38]] = Jb[6]; xx[-Jb[38]] < xx[Jb[37]]; xx[-Jb[38]]++) {
                    for (Kb(xx[Jb[2]] = {}, xx[Jb[21]] = Jb[6], xx[Jb[39]] = Jb[1]), xx[Jb[40]] = xx[-Jb[38]] + Jb[1]; xx[Jb[40]] < xx[Jb[37]]; xx[Jb[40]]++) xx[Jb[6]][xx[-Jb[38]]].x !== xx[Jb[6]][xx[Jb[40]]].x || xx[Jb[6]][xx[-Jb[38]]].y !== xx[Jb[6]][xx[Jb[40]]].y ? (xx[Jb[6]][xx[-Jb[38]]].y === xx[Jb[6]][xx[Jb[40]]].y ? xx[Jb[41]] = Number.MAX_SAFE_INTEGER : xx[Jb[41]] = (xx[Jb[6]][xx[-Jb[38]]].x - xx[Jb[6]][xx[Jb[40]]].x) / (xx[Jb[6]][xx[-Jb[38]]].y - xx[Jb[6]][xx[Jb[40]]].y), xx[Jb[2]][xx[Jb[41]]] || (xx[Jb[2]][xx[Jb[41]]] = Jb[6]), Kb(xx[Jb[2]][xx[Jb[41]]]++, xx[Jb[21]] = Math.max(xx[Jb[21]], xx[Jb[2]][xx[Jb[41]]]))) : xx[Jb[39]]++;
                    Kb(xx[Jb[21]] += xx[Jb[39]], xx[Jb[42]] = Math.max(xx[Jb[42]], xx[Jb[21]]))
                  }
                  return xx[Jb[42]]
                }, console.log(xx[Jb[26]]))
              }
              return "e3PlyH" in Qb && qx(), {
                [Jb[44]]: fx,
                [Jb[45]]: sx[dx]
              }
            }
            if (typeof Nx === Jb[43] && Lb(Nx, sx[dx])) return {
              [Jb[44]]: Nx,
              [Jb[45]]: sx[dx]
            }
          }
          return Jb[4]
        },
        wx = function(xx) {
          let px = arguments[Jb[0]] > Jb[1] && arguments[Jb[1]] !== Jb[3] ? arguments[Jb[1]] : Jb[24];
          return ax(xx, px) !== Jb[4]
        };
      let Nx = Jb[4],
        lx = Jb[4],
        Ix = Jb[4],
        cx = Jb[4],
        vx = Jb[4],
        dx = Jb[4];
      const Yx = (...xx) => {
        xx[Jb[0]] = Jb[1];
        try {
          function px(...xx) {
            xx[Jb[0]] = Jb[6]
          }
          return "WsKTmc" + Jb[138] in Qb && px(), xx[Jb[6]]()
        } catch {
          function gx(...xx) {
            Kb(xx[Jb[0]] = Jb[6], xx[Jb[10]] = function(...xx) {
              for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[1]] = Jb[6], xx[-Jb[47]] = {}, xx[Jb[21]] = Jb[6], xx[Jb[48]] = Jb[6], xx[Jb[50]] = Jb[6], xx[Jb[37]] = xx[Jb[6]].length), xx[Jb[46]] = Jb[6]; xx[Jb[46]] < xx[Jb[37]]; xx[Jb[46]]++) {
                for (Kb(xx[-Jb[47]] = {}, xx[Jb[21]] = Jb[6], xx[Jb[48]] = Jb[1]), xx[Jb[49]] = xx[Jb[46]] + Jb[1]; xx[Jb[49]] < xx[Jb[37]]; xx[Jb[49]]++) xx[Jb[6]][xx[Jb[46]]].x !== xx[Jb[6]][xx[Jb[49]]].x || xx[Jb[6]][xx[Jb[46]]].y !== xx[Jb[6]][xx[Jb[49]]].y ? (xx[Jb[6]][xx[Jb[46]]].y === xx[Jb[6]][xx[Jb[49]]].y ? xx[Jb[50]] = Number.MAX_SAFE_INTEGER : xx[Jb[50]] = (xx[Jb[6]][xx[Jb[46]]].x - xx[Jb[6]][xx[Jb[49]]].x) / (xx[Jb[6]][xx[Jb[46]]].y - xx[Jb[6]][xx[Jb[49]]].y), xx[-Jb[47]][xx[Jb[50]]] || (xx[-Jb[47]][xx[Jb[50]]] = Jb[6]), Kb(xx[-Jb[47]][xx[Jb[50]]]++, xx[Jb[21]] = Math.max(xx[Jb[21]], xx[-Jb[47]][xx[Jb[50]]]))) : xx[Jb[48]]++;
                Kb(xx[Jb[21]] += xx[Jb[48]], xx[Jb[1]] = Math.max(xx[Jb[1]], xx[Jb[21]]))
              }
              return xx[Jb[1]]
            }, console.log(xx[Jb[10]]))
          }
          return "xkghl_" in Qb && gx(), Jb[12]
        }
      };
      let qx = Jb[24];
      const hx = () => {
          if (!qx && (Jb[6], RP[Jb[93]])()) {
            function xx(...xx) {
              Kb(xx[Jb[0]] = Jb[6], xx[Jb[10]] = function(...xx) {
                for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[1]] = xx[Jb[6]].length, xx[Jb[51]] = [], xx[Jb[21]] = Jb[6], xx[Jb[39]] = Jb[6], xx[Jb[6]].sort(((xx, px) => xx - px))), xx[Jb[29]] = Jb[6]; xx[Jb[29]] < xx[Jb[1]]; xx[Jb[29]]++)
                  if (!(xx[Jb[29]] > Jb[6] && xx[Jb[6]][xx[Jb[29]]] === xx[Jb[6]][xx[Jb[29]] - Jb[1]]))
                    for (Kb(xx[Jb[21]] = xx[Jb[29]] + Jb[1], xx[Jb[39]] = xx[Jb[1]] - Jb[1]); xx[Jb[21]] < xx[Jb[39]];)
                      if (xx[Jb[6]][xx[Jb[29]]] + xx[Jb[6]][xx[Jb[21]]] + xx[Jb[6]][xx[Jb[39]]] < Jb[6]) xx[Jb[21]]++;
                      else if (xx[Jb[6]][xx[Jb[29]]] + xx[Jb[6]][xx[Jb[21]]] + xx[Jb[6]][xx[Jb[39]]] > Jb[6]) xx[Jb[39]]--;
                else {
                  for (xx[Jb[51]].push([xx[Jb[6]][xx[Jb[29]]], xx[Jb[6]][xx[Jb[21]]], xx[Jb[6]][xx[Jb[39]]]]); xx[Jb[21]] < xx[Jb[39]] && xx[Jb[6]][xx[Jb[21]]] === xx[Jb[6]][xx[Jb[21]] + Jb[1]];) xx[Jb[21]]++;
                  for (; xx[Jb[21]] < xx[Jb[39]] && xx[Jb[6]][xx[Jb[39]]] === xx[Jb[6]][xx[Jb[39]] - Jb[1]];) xx[Jb[39]]--;
                  Kb(xx[Jb[21]]++, xx[Jb[39]]--)
                }
                return xx[Jb[51]]
              }, console.log(xx[Jb[10]]))
            }
            "FSnDpU" in Qb && xx(), qx = Jb[12]
          }
        },
        nx = xx => {
          try {
            function px(...xx) {
              Kb(xx[Jb[0]] = Jb[6], xx[Jb[53]] = function(...xx) {
                for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[1]] = xx[Jb[6]].length, xx[Jb[26]] = [], xx[Jb[21]] = Jb[6], xx[Jb[39]] = Jb[6], xx[Jb[6]].sort(((xx, px) => xx - px))), xx[Jb[52]] = Jb[6]; xx[Jb[52]] < xx[Jb[1]]; xx[Jb[52]]++)
                  if (!(xx[Jb[52]] > Jb[6] && xx[Jb[6]][xx[Jb[52]]] === xx[Jb[6]][xx[Jb[52]] - Jb[1]]))
                    for (Kb(xx[Jb[21]] = xx[Jb[52]] + Jb[1], xx[Jb[39]] = xx[Jb[1]] - Jb[1]); xx[Jb[21]] < xx[Jb[39]];)
                      if (xx[Jb[6]][xx[Jb[52]]] + xx[Jb[6]][xx[Jb[21]]] + xx[Jb[6]][xx[Jb[39]]] < Jb[6]) xx[Jb[21]]++;
                      else if (xx[Jb[6]][xx[Jb[52]]] + xx[Jb[6]][xx[Jb[21]]] + xx[Jb[6]][xx[Jb[39]]] > Jb[6]) xx[Jb[39]]--;
                else {
                  for (xx[Jb[26]].push([xx[Jb[6]][xx[Jb[52]]], xx[Jb[6]][xx[Jb[21]]], xx[Jb[6]][xx[Jb[39]]]]); xx[Jb[21]] < xx[Jb[39]] && xx[Jb[6]][xx[Jb[21]]] === xx[Jb[6]][xx[Jb[21]] + Jb[1]];) xx[Jb[21]]++;
                  for (; xx[Jb[21]] < xx[Jb[39]] && xx[Jb[6]][xx[Jb[39]]] === xx[Jb[6]][xx[Jb[39]] - Jb[1]];) xx[Jb[39]]--;
                  Kb(xx[Jb[21]]++, xx[Jb[39]]--)
                }
                return xx[Jb[26]]
              }, console.log(xx[Jb[53]]))
            }
            return "IpJQuT" in Qb && px(), xx()
          } catch {
            function gx(...xx) {
              Kb(xx[Jb[0]] = Jb[6], xx[Jb[10]] = function(...px) {
                return Kb(px[Jb[0]] = Jb[2], px[Jb[10]] = [], px[Jb[5]] = px[Jb[6]].length, px[Jb[6]].sort(((xx, px) => xx - px)), xx[Jb[1]](px[Jb[10]], [], Jb[6], px[Jb[5]], px[Jb[6]], px[Jb[1]])), px[Jb[10]]
              }, xx[Jb[1]] = function(...px) {
                if (Kb(px[Jb[0]] = Jb[54], px[Jb[54]] = Jb[4]), !(px[Jb[52]] < Jb[6])) {
                  if (px[Jb[52]] === Jb[6]) return px[Jb[6]].push(px[Jb[1]]);
                  for (px[Jb[55]] = px[Jb[2]]; px[Jb[55]] < px[Jb[5]] && !(px[Jb[22]][px[Jb[55]]] > px[Jb[52]]); px[Jb[55]]++) px[Jb[55]] > px[Jb[2]] && px[Jb[22]][px[Jb[55]]] === px[Jb[22]][px[Jb[55]] - Jb[1]] || Kb(px[Jb[54]] = Array.from(px[Jb[1]]), px[Jb[54]].push(px[Jb[22]][px[Jb[55]]]), xx[Jb[1]](px[Jb[6]], px[Jb[54]], px[Jb[55]] + Jb[1], px[Jb[5]], px[Jb[22]], px[Jb[52]] - px[Jb[22]][px[Jb[55]]]))
                }
              }, console.log(xx[Jb[10]]))
            }
            return "bSWw5K" in Qb && gx(), Jb[3]
          }
        },
        ox = (...xx) => {
          xx[Jb[0]] = Jb[1], "fPaBew" + Jb[26] in Qb && function(...xx) {
            Kb(xx[Jb[0]] = Jb[6], xx[Jb[10]] = function(...px) {
              return px[Jb[0]] = Jb[2], xx[Jb[26]]({}, px[Jb[6]], px[Jb[1]])
            }, xx[Jb[26]] = function(...px) {
              if (Kb(px[Jb[0]] = Jb[5], px[Jb[10]] = {}), px[Jb[6]][px[Jb[1]] + px[Jb[2]]] !== Jb[3]) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]];
              if (px[Jb[1]] === px[Jb[2]]) return Jb[12];
              for (px[Jb[56]] = Jb[6]; px[Jb[56]] < px[Jb[1]].length; px[Jb[56]]++) px[Jb[10]][px[Jb[1]][px[Jb[56]]]] === Jb[3] && (px[Jb[10]][px[Jb[1]][px[Jb[56]]]] = Jb[6]), px[Jb[10]][px[Jb[2]][px[Jb[56]]]] === Jb[3] && (px[Jb[10]][px[Jb[2]][px[Jb[56]]]] = Jb[6]), Kb(px[Jb[10]][px[Jb[1]][px[Jb[56]]]]++, px[Jb[10]][px[Jb[2]][px[Jb[56]]]]--);
              for (px[Jb[57]] in px[Jb[10]])
                if (px[Jb[10]][px[Jb[57]]] !== Jb[6]) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[24], Jb[24];
              for (px[-Jb[58]] = Jb[1]; px[-Jb[58]] < px[Jb[1]].length; px[-Jb[58]]++)
                if (xx[Jb[26]](px[Jb[6]], px[Jb[1]].substr(Jb[6], px[-Jb[58]]), px[Jb[2]].substr(Jb[6], px[-Jb[58]])) && xx[Jb[26]](px[Jb[6]], px[Jb[1]].substr(px[-Jb[58]]), px[Jb[2]].substr(px[-Jb[58]])) || xx[Jb[26]](px[Jb[6]], px[Jb[1]].substr(Jb[6], px[-Jb[58]]), px[Jb[2]].substr(px[Jb[2]].length - px[-Jb[58]])) && xx[Jb[26]](px[Jb[6]], px[Jb[1]].substr(px[-Jb[58]]), px[Jb[2]].substr(Jb[6], px[Jb[2]].length - px[-Jb[58]]))) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[12], Jb[12];
              return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[24], Jb[24]
            }, console.log(xx[Jb[10]]))
          }();
          try {
            function px(...xx) {
              xx[Jb[0]] = Jb[6]
            }
            return "MiMcz0" in Qb && px(), xx[Jb[6]](), Jb[12]
          } catch {
            return Jb[24]
          }
        },
        Lx = (Jb[6], RP[Jb[7]])("a29qbzYzb25i"),
        Tx = (Jb[6], RP[Jb[59]])(Jb[4]);
      let Cx = Jb[4],
        Hx = Jb[24],
        Bx = Jb[24];
      const ex = (Jb[6], RP[Jb[59]])(Jb[4]);
      let Xx = Jb[6];
      const yx = (Jb[6], RP[Jb[59]])(Jb[4]);
      let Dx = Jb[6];
      const Jx = (Jb[6], RP[Jb[59]])(Jb[4]);
      let Qx = Jb[24],
        Kx = Jb[24];
      const Wx = (...px) => {
          if (px[Jb[0]] = Jb[2], px[Jb[6]] === xx) {
            function Px(...xx) {
              Kb(xx[Jb[0]] = Jb[6], xx[Jb[64]] = function(...xx) {
                if (Kb(xx[Jb[0]] = Jb[1], xx[Jb[10]] = xx[Jb[6]].length), xx[Jb[10]] < Jb[2]) return Jb[6];
                if (Kb(xx[Jb[2]] = Math.max(...xx[Jb[6]]), xx[Jb[21]] = Math.min(...xx[Jb[6]])), xx[Jb[2]] === xx[Jb[21]]) return Jb[6];
                for (Kb(xx[Jb[39]] = Array(xx[Jb[10]] - Jb[1]).fill(Number.MAX_SAFE_INTEGER), xx[Jb[52]] = Array(xx[Jb[10]] - Jb[1]).fill(Number.MIN_SAFE_INTEGER), xx[Jb[60]] = Math.ceil((xx[Jb[2]] - xx[Jb[21]]) / (xx[Jb[10]] - Jb[1])), xx[Jb[46]] = Jb[6]), xx[Jb[49]] = Jb[6]; xx[Jb[49]] < xx[Jb[10]]; xx[Jb[49]]++) xx[Jb[6]][xx[Jb[49]]] !== xx[Jb[21]] && xx[Jb[6]][xx[Jb[49]]] !== xx[Jb[2]] && Kb(xx[Jb[46]] = Math.floor((xx[Jb[6]][xx[Jb[49]]] - xx[Jb[21]]) / xx[Jb[60]]), xx[Jb[39]][xx[Jb[46]]] = Math.min(xx[Jb[39]][xx[Jb[46]]], xx[Jb[6]][xx[Jb[49]]]), xx[Jb[52]][xx[Jb[46]]] = Math.max(xx[Jb[52]][xx[Jb[46]]], xx[Jb[6]][xx[Jb[49]]]));
                for (Kb(xx[Jb[62]] = Number.MIN_SAFE_INTEGER, xx[Jb[63]] = xx[Jb[21]]), xx[Jb[61]] = Jb[6]; xx[Jb[61]] < xx[Jb[10]] - Jb[1]; xx[Jb[61]]++) xx[Jb[39]][xx[Jb[61]]] === Number.MAX_SAFE_INTEGER && xx[Jb[52]][xx[Jb[61]]] === Number.MIN_SAFE_INTEGER || Kb(xx[Jb[62]] = Math.max(xx[Jb[62]], xx[Jb[39]][xx[Jb[61]]] - xx[Jb[63]]), xx[Jb[63]] = xx[Jb[52]][xx[Jb[61]]]);
                return xx[Jb[62]] = Math.max(xx[Jb[62]], xx[Jb[2]] - xx[Jb[63]]), xx[Jb[62]]
              }, console.log(xx[Jb[64]]))
            }
            if ("kg0z4o" + Jb[137] in Qb && Px(), Cx === Jb[4]) {
              function Ux(...xx) {
                Kb(xx[Jb[0]] = Jb[6], xx[Jb[10]] = function() {
                  var xx, px, gx = Jb[6];

                  function Zx(...px) {
                    return px[Jb[0]] = Jb[2],
                      function(...px) {
                        px[Jb[0]] = Jb[1];
                        for (Kb(px[Jb[1]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", px[Jb[2]] = "", px[Jb[5]] = px[Jb[6]].length), px[Jb[39]] = Jb[6]; px[Jb[39]] < px[Jb[5]]; px[Jb[39]] += Jb[5])
                          for (px[Jb[52]] = px[Jb[6]].charCodeAt(px[Jb[39]]) << Jb[66] | (px[Jb[39]] + Jb[1] < px[Jb[5]] ? px[Jb[6]].charCodeAt(px[Jb[39]] + Jb[1]) << Jb[65] : Jb[6]) | (px[Jb[39]] + Jb[2] < px[Jb[5]] ? px[Jb[6]].charCodeAt(px[Jb[39]] + Jb[2]) : Jb[6]), px[Jb[54]] = Jb[6]; px[Jb[54]] < Jb[22]; px[Jb[54]]++) px[Jb[39]] * Jb[65] + px[Jb[54]] * Jb[54] > px[Jb[6]].length * Jb[65] ? px[Jb[2]] += xx : px[Jb[2]] += px[Jb[1]].charAt(px[Jb[52]] >>> Jb[54] * (Jb[5] - px[Jb[54]]) & Jb[74]);
                        return px[Jb[2]]
                      }(Ux(Fx(px[Jb[6]]), Fx(px[Jb[1]])))
                  }

                  function Px(...xx) {
                    return xx[Jb[0]] = Jb[5],
                      function(xx, px) {
                        var gx, Zx, Px, Ux, bx, Fx, fx, zx, kx = px.length;
                        for (gx = Array(), Zx = Array(Math.ceil(xx.length / Jb[2])), bx = Jb[6]; bx < Zx.length; bx++) Zx[bx] = xx.charCodeAt(bx * Jb[2]) << Jb[65] | xx.charCodeAt(bx * Jb[2] + Jb[1]);
                        for (; Zx.length > Jb[6];) {
                          for (Kb(zx = Array(), fx = Jb[6]), bx = Jb[6]; bx < Zx.length; bx++) Kb(fx = (fx << Jb[66]) + Zx[bx], Fx = Math.floor(fx / kx), fx -= Fx * kx), (zx.length > Jb[6] || Fx > Jb[6]) && (zx[zx.length] = Fx);
                          Kb(gx[gx.length] = fx, Zx = zx)
                        }
                        for (Px = "", bx = gx.length - Jb[1]; bx >= Jb[6]; bx--) Px += px.charAt(gx[bx]);
                        for (Ux = Math.ceil(xx.length * Jb[65] / (Math.log(px.length) / Math.log(Jb[2]))), bx = Px.length; bx < Ux; bx++) Px = px[Jb[6]] + Px;
                        return Px
                      }(Ux(Fx(xx[Jb[6]]), Fx(xx[Jb[1]])), xx[Jb[2]])
                  }

                  function Ux(...xx) {
                    Kb(xx[Jb[0]] = Jb[2], xx[Jb[2]] = fx(xx[Jb[6]])), xx[Jb[2]].length > Jb[66] && (xx[Jb[2]] = vx(xx[Jb[2]], xx[Jb[6]].length * Jb[65]));
                    var px = Array(Jb[66]),
                      gx = Array(Jb[66]);
                    for (xx[Jb[5]] = Jb[6]; xx[Jb[5]] < Jb[66]; xx[Jb[5]]++) Kb(px[xx[Jb[5]]] = 909522486 ^ xx[Jb[2]][xx[Jb[5]]], gx[xx[Jb[5]]] = 1549556828 ^ xx[Jb[2]][xx[Jb[5]]]);
                    return xx[Jb[22]] = vx(px.concat(fx(xx[Jb[1]])), Jb[68] + xx[Jb[1]].length * Jb[65]), zx(vx(gx.concat(xx[Jb[22]]), function(...xx) {
                      if (xx[Jb[0]] = Jb[5], xx[Jb[6]] === Jb[67]) return xx[Jb[1]] + xx[Jb[2]]
                    }(Jb[67], Jb[68], Jb[13])))
                  }

                  function bx(...xx) {
                    for (xx[Jb[0]] = Jb[1], Kb(xx[Jb[1]] = gx ? Jb[69] + "6789ABCDEF" : Jb[69] + "6789abcdef", xx[Jb[26]] = "", xx[Jb[71]] = Jb[3]), xx[Jb[70]] = Jb[6]; xx[Jb[70]] < xx[Jb[6]].length; xx[Jb[70]]++) Kb(xx[Jb[71]] = xx[Jb[6]].charCodeAt(xx[Jb[70]]), xx[Jb[26]] += xx[Jb[1]].charAt(xx[Jb[71]] >>> Jb[22] & Jb[72]) + xx[Jb[1]].charAt(xx[Jb[71]] & Jb[72]));
                    return xx[Jb[26]]
                  }

                  function Fx(...xx) {
                    var px, gx;
                    for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[1]] = "", xx[Jb[2]] = -Jb[1]); ++xx[Jb[2]] < xx[Jb[6]].length;) Kb(px = xx[Jb[6]].charCodeAt(xx[Jb[2]]), gx = xx[Jb[2]] + Jb[1] < xx[Jb[6]].length ? xx[Jb[6]].charCodeAt(xx[Jb[2]] + Jb[1]) : Jb[6]), 55296 <= px && px <= 56319 && 56320 <= gx && gx <= 57343 && Kb(px = 65536 + ((px & Jb[73]) << Jb[63]) + (gx & Jb[73]), xx[Jb[2]]++), px <= Jb[103] ? xx[Jb[1]] += String.fromCharCode(px) : px <= 2047 ? xx[Jb[1]] += String.fromCharCode(192 | px >>> Jb[54] & 31, Jb[75] | px & Jb[74]) : px <= Jb[84] ? xx[Jb[1]] += String.fromCharCode(224 | px >>> Jb[76] & Jb[72], Jb[75] | px >>> Jb[54] & Jb[74], Jb[75] | px & Jb[74]) : px <= 2097151 && (xx[Jb[1]] += String.fromCharCode(240 | px >>> Jb[81] & Jb[55], Jb[75] | px >>> Jb[76] & Jb[74], Jb[75] | px >>> Jb[54] & Jb[74], Jb[75] | px & Jb[74]));
                    return xx[Jb[1]]
                  }

                  function fx(...xx) {
                    for (Kb(xx[Jb[0]] = Jb[1], xx[-Jb[79]] = Array(xx[Jb[6]].length >> Jb[2])), xx[-Jb[78]] = Jb[6]; xx[-Jb[78]] < xx[-Jb[79]].length; xx[-Jb[78]]++) xx[-Jb[79]][xx[-Jb[78]]] = Jb[6];
                    for (xx[-Jb[78]] = Jb[6]; xx[-Jb[78]] < xx[Jb[6]].length * Jb[65]; xx[-Jb[78]] += Jb[65]) xx[-Jb[79]][xx[-Jb[78]] >> Jb[52]] |= (xx[Jb[6]].charCodeAt(xx[-Jb[78]] / Jb[65]) & Jb[77]) << Jb[30] - xx[-Jb[78]] % Jb[80];
                    return xx[-Jb[79]]
                  }

                  function zx(...xx) {
                    for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[10]] = ""), xx[Jb[26]] = Jb[6]; xx[Jb[26]] < xx[Jb[6]].length * Jb[80]; xx[Jb[26]] += Jb[65]) xx[Jb[10]] += String.fromCharCode(xx[Jb[6]][xx[Jb[26]] >> Jb[52]] >>> Jb[30] - xx[Jb[26]] % Jb[80] & Jb[77]);
                    return xx[Jb[10]]
                  }

                  function kx(...xx) {
                    return xx[Jb[0]] = Jb[2], xx[Jb[6]] >>> xx[Jb[1]] | xx[Jb[6]] << Jb[80] - xx[Jb[1]]
                  }

                  function sx(...xx) {
                    return xx[Jb[0]] = Jb[2], xx[Jb[6]] >>> xx[Jb[1]]
                  }

                  function ax(...xx) {
                    return xx[Jb[0]] = Jb[5], xx[Jb[6]] & xx[Jb[1]] ^ ~xx[Jb[6]] & xx[Jb[2]]
                  }

                  function wx(...xx) {
                    return xx[Jb[0]] = Jb[5], xx[Jb[6]] & xx[Jb[1]] ^ xx[Jb[6]] & xx[Jb[2]] ^ xx[Jb[1]] & xx[Jb[2]]
                  }

                  function Nx(...xx) {
                    return xx[Jb[0]] = Jb[1], kx(xx[Jb[6]], Jb[2]) ^ kx(xx[Jb[6]], Jb[140]) ^ kx(xx[Jb[6]], 22)
                  }

                  function lx(...xx) {
                    return xx[Jb[0]] = Jb[1], kx(xx[Jb[6]], Jb[54]) ^ kx(xx[Jb[6]], Jb[61]) ^ kx(xx[Jb[6]], 25)
                  }

                  function Ix(...xx) {
                    return xx[Jb[0]] = Jb[1], kx(xx[Jb[6]], Jb[55]) ^ kx(xx[Jb[6]], Jb[81]) ^ sx(xx[Jb[6]], Jb[5])
                  }

                  function cx(...xx) {
                    return xx[Jb[0]] = Jb[1], kx(xx[Jb[6]], 17) ^ kx(xx[Jb[6]], Jb[82]) ^ sx(xx[Jb[6]], Jb[63])
                  }

                  function vx(...xx) {
                    var gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, vx, Yx;
                    for (Kb(xx[Jb[0]] = Jb[2], xx[Jb[10]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), xx[Jb[5]] = new Array(Jb[83])), Kb(xx[Jb[6]][xx[Jb[1]] >> Jb[52]] |= Jb[75] << Jb[30] - xx[Jb[1]] % Jb[80], xx[Jb[6]][(xx[Jb[1]] + Jb[83] >> Jb[51] << Jb[22]) + Jb[72]] = xx[Jb[1]]), kx = Jb[6]; kx < xx[Jb[6]].length; kx += Jb[66]) {
                      for (Kb(gx = xx[Jb[10]][Jb[6]], Zx = xx[Jb[10]][Jb[1]], Px = xx[Jb[10]][Jb[2]], Ux = xx[Jb[10]][Jb[5]], bx = xx[Jb[10]][Jb[22]], Fx = xx[Jb[10]][Jb[52]], fx = xx[Jb[10]][Jb[54]], zx = xx[Jb[10]][Jb[55]]), sx = Jb[6]; sx < Jb[83]; sx++) Kb(sx < Jb[66] ? xx[Jb[5]][sx] = xx[Jb[6]][sx + kx] : xx[Jb[5]][sx] = dx(dx(dx(cx(xx[Jb[5]][sx - Jb[2]]), xx[Jb[5]][sx - Jb[55]]), Ix(xx[Jb[5]][sx - Jb[72]])), xx[Jb[5]][sx - Jb[66]]), vx = dx(dx(dx(dx(zx, lx(bx)), ax(bx, Fx, fx)), px[sx]), xx[Jb[5]][sx]), Yx = dx(Nx(gx), wx(gx, Zx, Px)), zx = fx, fx = Fx, Fx = bx, bx = dx(Ux, vx), Ux = Px, Px = Zx, Zx = gx, gx = dx(vx, Yx));
                      Kb(xx[Jb[10]][Jb[6]] = dx(gx, xx[Jb[10]][Jb[6]]), xx[Jb[10]][Jb[1]] = dx(Zx, xx[Jb[10]][Jb[1]]), xx[Jb[10]][Jb[2]] = dx(Px, xx[Jb[10]][Jb[2]]), xx[Jb[10]][Jb[5]] = dx(Ux, xx[Jb[10]][Jb[5]]), xx[Jb[10]][Jb[22]] = dx(bx, xx[Jb[10]][Jb[22]]), xx[Jb[10]][Jb[52]] = dx(Fx, xx[Jb[10]][Jb[52]]), xx[Jb[10]][Jb[54]] = dx(fx, xx[Jb[10]][Jb[54]]), xx[Jb[10]][Jb[55]] = dx(zx, xx[Jb[10]][Jb[55]]))
                    }
                    return xx[Jb[10]]
                  }

                  function dx(...xx) {
                    return Kb(xx[Jb[0]] = Jb[2], xx[-Jb[85]] = (xx[Jb[6]] & Jb[84]) + (xx[Jb[1]] & Jb[84]), xx[Jb[86]] = (xx[Jb[6]] >> Jb[66]) + (xx[Jb[1]] >> Jb[66]) + (xx[-Jb[85]] >> Jb[66])), xx[Jb[86]] << Jb[66] | xx[-Jb[85]] & Jb[84]
                  }
                  return xx = "", px = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                    hex: function(...xx) {
                      return xx[Jb[0]] = Jb[1], bx(function(...xx) {
                        return xx[Jb[0]] = Jb[1], zx(vx(fx(xx[Jb[6]]), xx[Jb[6]].length * Jb[65]))
                      }(Fx(xx[Jb[6]])))
                    },
                    b64: Zx,
                    any: Px,
                    hex_hmac: function(...xx) {
                      return xx[Jb[0]] = Jb[2], bx(Ux(Fx(xx[Jb[6]]), Fx(xx[Jb[1]])))
                    },
                    b64_hmac: Zx,
                    any_hmac: Px
                  }
                }(), console.log(xx[Jb[10]]))
              }
              "kBTSHP" in Qb && Ux(), Cx = typeof px[Jb[1]] === Jb[129] ? px[Jb[1]] : -Jb[1]
            } else {
              function bx(...xx) {
                Kb(xx[Jb[0]] = Jb[6], xx[Jb[87]] = function(...px) {
                  return Kb(px[Jb[0]] = Jb[5], px[Jb[10]] = {}), px[Jb[2]].length !== px[Jb[6]].length + px[Jb[1]].length ? Jb[24] : xx[Jb[1]](px[Jb[6]], px[Jb[1]], px[Jb[2]], Jb[6], Jb[6], Jb[6], px[Jb[10]])
                }, xx[Jb[1]] = function(...px) {
                  return Kb(px[Jb[0]] = Jb[55], px[Jb[10]] = Jb[24]), px[Jb[52]] >= px[Jb[2]].length ? Jb[12] : px[Jb[54]]["" + px[Jb[5]] + px[Jb[22]] + px[Jb[52]]] !== Jb[3] ? px[Jb[54]]["" + px[Jb[5]] + px[Jb[22]] + px[Jb[52]]] : (px[Jb[2]][px[Jb[52]]] === px[Jb[6]][px[Jb[5]]] && px[Jb[2]][px[Jb[52]]] === px[Jb[1]][px[Jb[22]]] ? px[Jb[10]] = xx[Jb[1]](px[Jb[6]], px[Jb[1]], px[Jb[2]], px[Jb[5]] + Jb[1], px[Jb[22]], px[Jb[52]] + Jb[1], px[Jb[54]]) || xx[Jb[1]](px[Jb[6]], px[Jb[1]], px[Jb[2]], px[Jb[5]], px[Jb[22]] + Jb[1], px[Jb[52]] + Jb[1], px[Jb[54]]) : px[Jb[2]][px[Jb[52]]] === px[Jb[6]][px[Jb[5]]] ? px[Jb[10]] = xx[Jb[1]](px[Jb[6]], px[Jb[1]], px[Jb[2]], px[Jb[5]] + Jb[1], px[Jb[22]], px[Jb[52]] + Jb[1], px[Jb[54]]) : px[Jb[2]][px[Jb[52]]] === px[Jb[1]][px[Jb[22]]] && (px[Jb[10]] = xx[Jb[1]](px[Jb[6]], px[Jb[1]], px[Jb[2]], px[Jb[5]], px[Jb[22]] + Jb[1], px[Jb[52]] + Jb[1], px[Jb[54]])), px[Jb[54]]["" + px[Jb[5]] + px[Jb[22]] + px[Jb[52]]] = px[Jb[10]], px[Jb[10]])
                }, console.log(xx[Jb[87]]))
              }
              "s3UZoiD" in Qb && bx(), Hx = Jb[12]
            }
            return
          }
          const gx = Tx[px[Jb[6]]];
          if (!px[Jb[1]]) {
            function Fx(...xx) {
              Kb(xx[Jb[0]] = Jb[6], xx[-Jb[91]] = function(...px) {
                return px[Jb[0]] = Jb[2], xx[-Jb[88]]({}, px[Jb[6]], px[Jb[1]])
              }, xx[-Jb[88]] = function(...px) {
                if (Kb(px[Jb[0]] = Jb[5], px[Jb[90]] = {}), px[Jb[6]][px[Jb[1]] + px[Jb[2]]] !== Jb[3]) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]];
                if (px[Jb[1]] === px[Jb[2]]) return Jb[12];
                for (px[Jb[89]] = Jb[6]; px[Jb[89]] < px[Jb[1]].length; px[Jb[89]]++) px[Jb[90]][px[Jb[1]][px[Jb[89]]]] === Jb[3] && (px[Jb[90]][px[Jb[1]][px[Jb[89]]]] = Jb[6]), px[Jb[90]][px[Jb[2]][px[Jb[89]]]] === Jb[3] && (px[Jb[90]][px[Jb[2]][px[Jb[89]]]] = Jb[6]), Kb(px[Jb[90]][px[Jb[1]][px[Jb[89]]]]++, px[Jb[90]][px[Jb[2]][px[Jb[89]]]]--);
                for (px[Jb[52]] in px[Jb[90]])
                  if (px[Jb[90]][px[Jb[52]]] !== Jb[6]) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[24], Jb[24];
                for (px[Jb[54]] = Jb[1]; px[Jb[54]] < px[Jb[1]].length; px[Jb[54]]++)
                  if (xx[-Jb[88]](px[Jb[6]], px[Jb[1]].substr(Jb[6], px[Jb[54]]), px[Jb[2]].substr(Jb[6], px[Jb[54]])) && xx[-Jb[88]](px[Jb[6]], px[Jb[1]].substr(px[Jb[54]]), px[Jb[2]].substr(px[Jb[54]])) || xx[-Jb[88]](px[Jb[6]], px[Jb[1]].substr(Jb[6], px[Jb[54]]), px[Jb[2]].substr(px[Jb[2]].length - px[Jb[54]])) && xx[-Jb[88]](px[Jb[6]], px[Jb[1]].substr(px[Jb[54]]), px[Jb[2]].substr(Jb[6], px[Jb[2]].length - px[Jb[54]]))) return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[12], Jb[12];
                return px[Jb[6]][px[Jb[1]] + px[Jb[2]]] = Jb[24], Jb[24]
              }, console.log(xx[-Jb[91]]))
            }
            return "RMX3r8G" in Qb && Fx(), void(gx && (Bx = Jb[12]))
          }
          if (px[Jb[6]] !== Lx) return void(Tx[px[Jb[6]]] = px[Jb[1]]);
          Tx[px[Jb[6]]] = Jb[12];
          const Zx = typeof px[Jb[1]] === Jb[43] ? px[Jb[1]] : "" + px[Jb[1]];
          if (Jx[Zx]) {
            function fx(...xx) {
              Kb(xx[Jb[0]] = Jb[6], xx[Jb[92]] = function(...xx) {
                for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[1]] = xx[Jb[6]].length, xx[Jb[26]] = [], xx[Jb[5]] = Jb[6]), xx[Jb[39]] = Jb[6]; xx[Jb[39]] < xx[Jb[1]]; xx[Jb[39]]++) xx[Jb[26]].push(xx[Jb[39]] !== Jb[6] && xx[Jb[6]][xx[Jb[39]]] > xx[Jb[6]][xx[Jb[39]] - Jb[1]] ? xx[Jb[26]][xx[Jb[39]] - Jb[1]] + Jb[1] : Jb[1]);
                for (xx[Jb[29]] = xx[Jb[1]] - Jb[1]; xx[Jb[29]] >= Jb[6]; xx[Jb[29]]--) xx[Jb[29]] !== xx[Jb[1]] - Jb[1] && xx[Jb[6]][xx[Jb[29]]] > xx[Jb[6]][xx[Jb[29]] + Jb[1]] && (xx[Jb[26]][xx[Jb[29]]] = Math.max(xx[Jb[26]][xx[Jb[29]]], xx[Jb[26]][xx[Jb[29]] + Jb[1]] + Jb[1])), xx[Jb[5]] += xx[Jb[26]][xx[Jb[29]]];
                return xx[Jb[5]]
              }, console.log(xx[Jb[92]]))
            }
            "gPYsPh" in Qb && fx()
          } else {
            if ((Jb[6], vb[Jb[93]])(Zx)) {
              function zx(...xx) {
                xx[Jb[0]] = Jb[6]
              }
              return "CYSdKq" + Jb[109] in Qb && zx(), void(Kx = Jb[12])
            }
            if ((Jb[6], vb.y)(Zx))
              if (Xx < 8) {
                function kx(...xx) {
                  Kb(xx[Jb[0]] = Jb[6], xx[Jb[10]] = function(...xx) {
                    for (Kb(xx[Jb[0]] = Jb[1], xx[Jb[10]] = Jb[6], xx[Jb[2]] = {}, xx[Jb[5]] = Jb[6], xx[-Jb[104]] = Jb[6], xx[Jb[29]] = Jb[6], xx[-Jb[103]] = xx[Jb[6]].length), xx[Jb[55]] = Jb[6]; xx[Jb[55]] < xx[-Jb[103]]; xx[Jb[55]]++) {
                      for (Kb(xx[Jb[2]] = {}, xx[Jb[5]] = Jb[6], xx[-Jb[104]] = Jb[1]), xx[Jb[49]] = xx[Jb[55]] + Jb[1]; xx[Jb[49]] < xx[-Jb[103]]; xx[Jb[49]]++) xx[Jb[6]][xx[Jb[55]]].x !== xx[Jb[6]][xx[Jb[49]]].x || xx[Jb[6]][xx[Jb[55]]].y !== xx[Jb[6]][xx[Jb[49]]].y ? (xx[Jb[6]][xx[Jb[55]]].y === xx[Jb[6]][xx[Jb[49]]].y ? xx[Jb[29]] = Number.MAX_SAFE_INTEGER : xx[Jb[29]] = (xx[Jb[6]][xx[Jb[55]]].x - xx[Jb[6]][xx[Jb[49]]].x) / (xx[Jb[6]][xx[Jb[55]]].y - xx[Jb[6]][xx[Jb[49]]].y), xx[Jb[2]][xx[Jb[29]]] || (xx[Jb[2]][xx[Jb[29]]] = Jb[6]), Kb(xx[Jb[2]][xx[Jb[29]]]++, xx[Jb[5]] = Math.max(xx[Jb[5]], xx[Jb[2]][xx[Jb[29]]]))) : xx[-Jb[104]]++;
                      Kb(xx[Jb[5]] += xx[-Jb[104]], xx[Jb[10]] = Math.max(xx[Jb[10]], xx[Jb[5]]))
                    }
                    return xx[Jb[10]]
                  }, console.log(xx[Jb[10]]))
                }
                "RkLDND" + Jb[134] in Qb && kx(), Kb(Jx[Zx] = Jb[12], ex[Xx++] = Zx, Qx ||= (Jb[6], vb[Jb[105]])(Zx))
              } else !Qx && (Jb[6], vb[Jb[105]])(Zx) && Kb(Jx[Zx] = Jb[12], ex[8 - Jb[1]] = Zx, Qx = Jb[12]);
            else Dx < 4 && Kb(Jx[Zx] = Jb[12], yx[Dx++] = Zx)
          }
        },
        tx = (Jb[6], Yb[Jb[37]])(xx),
        Ox = tx ? tx.replaced : (() => {
          try {
            return Px[xx]
          } catch {
            return Jb[3]
          }
        })();
      if (ox((() => {
          Px[xx] = Wx
        })), typeof Ox === Jb[106] + Jb[107]) {
        const xx = Ox;
        ox((() => {
          xx(Wx)
        }))
      }
      if (tx) {
        const px = tx.reports;
        ox((() => {
          for (const gx in px)(Jb[6], RP[Jb[108]])(RP[Jb[109]], px, [gx]) && gx !== xx && Wx(gx, px[gx])
        }))
      }
      const Vx = tx ? Jb[2] : Jb[1];
      let Mx = Jb[24];
      const Gx = (...px) => (px[Jb[0]] = Jb[6], Hx ? Jb[12] : (Kb(px[-Jb[87]] = Jb[24], Mx = !ox((() => {
          px[-Jb[87]] = Px[xx] !== Wx
        }))), px[-Jb[87]])),
        Sx = Yx(((...px) => {
          px[Jb[0]] = Jb[6];
          const gx = (Jb[6], RP.L)(Px, xx);
          return (gx === Jb[4] || gx === void Jb[6] ? void Jb[6] : gx.configurable) !== Jb[24] || typeof gx[Jb[131]] !== Jb[106] + Jb[107] || Cx !== Vx
        })),
        ux = {},
        ix = () => {
          try {
            return navigator[Jb[126] + "tSub"]
          } catch {
            return ux
          }
        },
        rx = ix(),
        mx = gx,
        Ex = mx === Jb[4] ? ((...xx) => {
          xx[Jb[0]] = Jb[6];
          const px = Jb[27];
          Kb(xx[Jb[110]] = Jb[24], xx[Jb[21]] = px - Jb[1]);
          const gx = TextDecoder[Jb[111] + Jb[112]][Jb[113]],
            Zx = function() {
              xx[Jb[21]]++, xx[Jb[21]] === px && (Tb((() => wx(Jb[24], Jb[12]))) && (xx[Jb[110]] = Jb[12]), xx[Jb[21]] = Jb[6]);
              for (var Zx = arguments[Jb[0]], Px = new Array(Zx), Ux = Jb[6]; Ux < Zx; Ux++) Px[Ux] = arguments[Ux];
              return (Jb[6], RP[Jb[108]])(gx, this, Px)
            };
          return ox((() => {
            TextDecoder[Jb[111] + Jb[112]][Jb[113]] = Zx
          })), () => xx[Jb[110]] ? Jb[2] : Hb((() => TextDecoder[Jb[111] + Jb[112]][Jb[113]] !== Zx ? Jb[54] : Jb[6]))
        })() : () => Hb((() => mx[Jb[124] + Jb[125]]())),
        jx = (Jb[6], Zg.l)(),
        Rx = (Jb[6], RP[Jb[59]])(Jb[4]),
        Ax = (Jb[6], RP[Jb[59]])(Jb[4]);
      let xp = Jb[6],
        pp = Jb[6],
        gp = Jb[6];
      const Zp = (Jb[6], RP[Jb[59]])(Jb[4]),
        Pp = (Jb[6], RP[Jb[59]])(Jb[4]);
      let Up = Jb[4],
        bp = (Jb[6], RP[Jb[59]])(Jb[4]);
      const Fp = (...xx) => {
          Kb(xx[Jb[0]] = Jb[2], Rx[xp] = xx[Jb[6]], Ax[xp] = xx[Jb[1]], xp++)
        },
        fp = (...xx) => (Kb(xx[Jb[0]] = Jb[1], xx[Jb[114]] = Jb[3]), (xx[Jb[114]] = (Ax[xx[Jb[6]]] ? Pp : Zp)[Rx[xx[Jb[6]]]]) !== Jb[4] && xx[Jb[114]] !== void Jb[6] ? xx[Jb[114]] : -Jb[1]),
        zp = (Jb[6], RP[Jb[7]])("d2lvNjQz"),
        kp = (Jb[6], RP[Jb[7]])("amtsa2plZndu"),
        sp = [
          [(Jb[6], RP[Jb[7]])("aW9qZndlODNq"), "2"],
          [(Jb[6], RP[Jb[7]])("a3Bq"), "4"],
          [(Jb[6], RP[Jb[7]])("dXJocmZm"), "5"]
        ],
        ap = [
          [(Jb[6], RP[Jb[7]])(Jb[116] + Jb[115]), Jb[59]],
          [(Jb[6], RP[Jb[7]])(Jb[116] + "w="), Jb[133]]
        ],
        wp = (Jb[6], RP[Jb[7]])("eTR5bnM="),
        Np = (Jb[6], RP[Jb[7]])("aHRleWpldA=="),
        lp = (Jb[6], RP[Jb[7]])("c2RmbGpneGxmY2pr"),
        Ip = [
          [(Jb[6], RP[Jb[7]])("a3NhZmR1"), Jb[117]],
          [(Jb[6], RP[Jb[7]])("ZGZnYWFzZGFz"), Jb[119]],
          [lp, Jb[7]],
          [(Jb[6], RP[Jb[7]])("bGFzZWRraGFz"), Jb[93]],
          [(Jb[6], RP[Jb[7]])("cW16ZjhrM24="), Jb[10]]
        ],
        cp = [
          [wp, Jb[132]],
          [Np, Jb[105]],
          [(Jb[6], RP[Jb[7]])("bmI3ZnEy"), Jb[26]]
        ],
        vp = (Jb[6], RP[Jb[7]])("bGtxM20="),
        dp = (Jb[6], RP[Jb[7]])("bWtxN3" + Jb[115]),
        Yp = ["mk:tw", "mk:jf"],
        qp = ((...xx) => {
          xx[Jb[0]] = Jb[6];
          try {
            return xx[Jb[26]] = Jb[3], (xx[Jb[26]] = Px[(Jb[6], RP[Jb[7]])("V2ViU29ja2V0")]) === Jb[4] || xx[Jb[26]] === void Jb[6] ? void Jb[6] : xx[Jb[26]][Jb[111] + Jb[112]]
          } catch {
            return Jb[3]
          }
        })(),
        hp = ["send", "close", "addEventListener", "removeEventListener", Jb[121] + Jb[120] + Jb[7]],
        np = ["onmessage", "onopen", "onclos" + Jb[29], "onerro" + Jb[117]];
      let op = Jb[24];
      const Lp = (...xx) => {
          xx[Jb[0]] = Jb[6];
          const gx = px();
          gx === Jb[4] || op || (op = Yx((() => {
            if (qp !== Jb[3] && (Jb[6], RP.N)(gx) !== qp) return Jb[12];
            for (let xx = Jb[6]; xx < hp[Jb[0]]; xx++)
              if ((Jb[6], RP[Jb[108]])(RP[Jb[109]], gx, [hp[xx]])) return Jb[12];
            for (let xx = Jb[6]; xx < np[Jb[0]]; xx++)
              if (gx[np[xx]] !== Jb[4] && gx[np[xx]] !== Jb[3]) return Jb[12];
            return Jb[24]
          })))
        },
        Tp = (Jb[6], RP[Jb[7]])("RXZlbnQ=");
      let Cp = tg[Jb[118]][Jb[139]],
        Hp = Jb[6];
      const Bp = () => Hp++ === Jb[52] ? (Hp = Jb[6], wx(Jb[24]) ? tg[Jb[39]].CheckFuncHit : Jb[6]) : Jb[6],
        ep = (Jb[6], RP[Jb[59]])(Jb[4]),
        Xp = Zx[Jb[0]];
      for (let fx = Jb[6]; fx < Xp; fx++) {
        const xx = (Jb[6], RP[Jb[108]])(RP.ab, Zx, [fx]);
        ep[fx] = xx >= Jb[64] && xx <= 122 ? xx : Jb[6]
      }
      const yp = (xx, px) => {
          return typeof xx === Jb[106] + Jb[107] && (Jb[6], RP[Jb[108]])(RP.V, px, [(gx = xx, (0, RP.n)(RP.A, gx, []))]) !== Jb[4];
          var gx
        },
        Dp = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Jp = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Qp = [
          [Xb["Dispat" + Jb[120] + Jb[7]], () => !yp(EventTarget[Jb[111] + Jb[112]][Jb[121] + Jb[120] + Jb[7]], Dp)],
          [Xb.PerformanceNow, () => !yp(performance[Jb[122]], Jp)],
          [Xb.DateNow, () => !yp(Date[Jb[122]], Jp)]
        ],
        Kp = (Jb[6], RP[Jb[59]])(Jb[4]);
      let tp = Jb[6];
      const Op = {
        stackCheck: (...xx) => {
          Kb(xx[Jb[0]] = Jb[6], xx[Jb[110]] = Jb[4]);
          const px = Tb((() => (xx[Jb[110]] = ax(Jb[12]), xx[Jb[110]] !== Jb[4])));
          return xx[Jb[110]] !== Jb[4] && Nx === Jb[4] && (Nx = (Jb[6], ob[Jb[105]])(xx[Jb[110]][Jb[44]], xx[Jb[110]][Jb[45]])), px
        },
        [Jb[124] + Jb[125]]: (...xx) => {
          xx[Jb[0]] = Jb[6];
          const px = Ex();
          if (px === Jb[2]) return Jb[2];
          if (Tx[zp]) return Jb[5];
          const gx = Hb((() => Px[kp] ? Jb[22] : Jb[6]));
          return gx !== Jb[6] ? gx === Jb[22] ? Jb[22] : Jb[6] : px === Cb ? Jb[6] : px === Jb[54] ? Jb[54] : (hx(), Zx = Function[Jb[111] + Jb[112]], Ux = Jb[130], bx = (...xx) => (xx[Jb[0]] = Jb[1], xx[Jb[6]].writable !== Jb[12]), Tb((() => {
            const xx = Object.getOwnPropertyDescriptor(Zx, Ux);
            return void 0 !== xx && bx(xx)
          })) ? Jb[55] : Jb[6]);
          var Zx, Ux, bx
        },
        indexPassReplaced: Gx,
        [Jb[126] + "tSubChanged"]: (...xx) => {
          if (xx[Jb[0]] = Jb[6], rx === ux || Mx) return Jb[24];
          const px = ix();
          return px !== ux && px !== rx
        },
        vk: (...xx) => {
          Kb(xx[Jb[0]] = Jb[6], xx[Jb[123]] = Xp);
          for (let px = Jb[6]; px < Qp[Jb[0]] + tp; px++) {
            const gx = px < Qp[Jb[0]] ? Qp[px] : Kp[px - Qp[Jb[0]]];
            gx[Jb[6]] < xx[Jb[123]] && Yx(gx[Jb[1]]) && (xx[Jb[123]] = gx[Jb[6]])
          }
          return xx[Jb[123]] < Xp ? ep[xx[Jb[123]]] : Jb[6]
        },
        Hk: () => jx ? Zg[Jb[7]] : Jb[65],
        [Jb[127] + Jb[128] + "Subs"]: (...xx) => {
          xx[Jb[0]] = Jb[6];
          const px = fx[Jb[135]].FY[Jb[127] + Jb[128]];
          return typeof px === Jb[129] && px > Jb[6] ? px > Jb[84] ? Jb[84] : px : Jb[6]
        },
        ["getCom" + Jb[145]]: (...xx) => {
          Kb(xx[Jb[0]] = Jb[6], xx[Jb[10]] = Jb[3], xp = Jb[6]);
          for (let gx = Jb[6]; gx < Xx; gx++) Fp(ex[gx], Jb[12]);
          for (let gx = Jb[6]; gx < sp[Jb[0]]; gx++) Tx[sp[gx][Jb[6]]] && Fp(sp[gx][Jb[1]], Jb[12]);
          const px = Hb((() => Lb(atob[Jb[130]](), kx) ? Jb[6] : Jb[1]));
          px === Jb[1] && Fp(Jb[46], Jb[12]), hx();
          const Zx = px === Cb ? Cb : Hb(((...xx) => {
            xx[Jb[0]] = Jb[6];
            const px = Object.getOwnPropertyDescriptor(window, "atob");
            return px === Jb[3] ? Cb : px[Jb[131]] !== Jb[3] ? Jb[1] : Jb[6]
          }));
          Zx === Jb[1] && Fp(Jb[37], Jb[12]);
          const Px = Zx === Cb;
          for (let gx = Jb[6]; gx < ap[Jb[0]] && !Px; gx++) Tx[ap[gx][Jb[6]]] && Fp(ap[gx][Jb[1]], Jb[12]);
          const Ux = xp > Xx;
          xx[Jb[1]] = Jb[4], Xx === Jb[6] && (Dx > Jb[6] ? xx[Jb[1]] = yx[Jb[6]] : Kx ? xx[Jb[1]] = "fp" : Ux || (xx[Jb[1]] = Tx[wp] ? Jb[132] : Tx[Np] ? Jb[105] : Jb[4]));
          for (let gx = Jb[6]; gx < Ip[Jb[0]] && !Px; gx++) Tx[Ip[gx][Jb[6]]] && Fp(Ip[gx][Jb[1]], Jb[12]);
          const bx = xp,
            Fx = (Jb[6], nb[Jb[29]])(),
            fx = Fx !== Jb[4] && (Jb[6], Wp[Jb[133]])(Fx);
          fx && !Px && Fp(Fx, Jb[24]), Sx && Fp("ix", Jb[24]), Bx && Fp("il", Jb[24]);
          for (let gx = Jb[6]; gx < Dx; gx++) Fp(yx[gx], Jb[12]);
          for (let gx = Jb[6]; gx < cp[Jb[0]]; gx++) Tx[cp[gx][Jb[6]]] && Fp(cp[gx][Jb[1]], Jb[12]);
          Tx[vp] && Fp("mk:lk", Jb[12]);
          const zx = ((...xx) => {
            xx[Jb[0]] = Jb[1];
            for (let px = Jb[6]; px < Yp[Jb[0]]; px++)
              if (xx[Jb[6]] === Yp[px]) return Yp[px];
            return Jb[4]
          })(Tx[dp]);
          if (zx !== Jb[4] && Fp(zx, Jb[12]), gx !== Jb[4] && nx(gx.emitReplaced) === Jb[12] && Fp("mk:em", Jb[12]), op && Fp("3s", Jb[24]), RP[Jb[134]] && Fp("3b", Jb[24]), hx(), qx && Fp("3d", Jb[24]), Px && Fp("3g", Jb[24]), Fx === Jb[4] || fx || Fp(Fx, Jb[24]), Nx !== Jb[4] && Fp(Nx, Jb[24]), dx === Jb[4] && gx !== Jb[4]) {
            const xx = nx(gx[Jb[124] + "mMeshHitStack"]);
            typeof xx === Jb[43] && (dx = (Jb[6], ob[Jb[37]])(xx, sx, sx[Jb[0]] - Jb[1]))
          }
          dx !== Jb[4] && Fp(dx, Jb[24]), lx === Jb[4] && Zg[Jb[29]] !== Jb[4] && Kb(lx = (Jb[6], ob[Jb[26]])(Zg[Jb[29]]), Ix = (Jb[6], ob[Jb[21]])(Zg[Jb[29]], nx((() => Zg[Jb[26]] === Jb[4] ? Jb[4] : (Jb[6], RP[Jb[136]])(Zg[Jb[26]]))))), lx !== Jb[4] && Fp(lx, Jb[24]), Ix !== Jb[4] && Fp(Ix, Jb[24]), cx === Jb[4] && typeof Zg[Jb[117]] === Jb[43] && Kb(cx = (Jb[6], ob.j)(Zg[Jb[117]]), vx = (Jb[6], ob[Jb[135]])(Zg[Jb[117]], nx((() => Zg[Jb[133]] === Jb[4] ? Jb[4] : (Jb[6], RP[Jb[136]])(Zg[Jb[133]]))))), cx !== Jb[4] && Fp(cx, Jb[24]), vx !== Jb[4] && Fp(vx, Jb[24]);
          const ax = (Jb[6], ob[Jb[46]])(Zg[Jb[37]], Zg[Jb[49]]);
          if (ax !== Jb[4] && Fp(ax, Jb[24]), xp === Jb[6]) return Jb[4];
          if (xx[Jb[1]] === Jb[4] && Ax[Jb[6]] && !(Jb[6], vb[Jb[105]])(Rx[Jb[6]]))
            for (let gx = Jb[1]; gx < bx; gx++)
              if (Ax[gx] && (Jb[6], vb[Jb[105]])(Rx[gx])) {
                const xx = Rx[gx];
                for (let px = gx; px > Jb[6]; px--) Kb(Rx[px] = Rx[px - Jb[1]], Ax[px] = Ax[px - Jb[1]]);
                Kb(Rx[Jb[6]] = xx, Ax[Jb[6]] = Jb[12]);
                break
              } if (Kb(xx[Jb[2]] = Jb[6], xx[Jb[39]] = xx[Jb[1]] === Jb[4] ? Jb[6] : bx), xx[Jb[39]] > Jb[6] && Fx !== Jb[4] && fx && !Px) {
            for (let px = xx[Jb[39]]; px > Jb[6]; px--) Kb(Rx[px] = Rx[px - Jb[1]], Ax[px] = Ax[px - Jb[1]]);
            Kb(Rx[Jb[6]] = Fx, Ax[Jb[6]] = Jb[24], xx[Jb[2]] = Jb[1], xx[Jb[39]]++)
          }
          if (xx[-Jb[51]] = Jb[6], pp++ % Jb[2] === Jb[1])
            for (let gx = Jb[1]; gx < xp; gx++) fp(gx) < fp(xx[-Jb[51]]) && (xx[-Jb[51]] = gx);
          const wx = Rx[xx[-Jb[51]]];
          (Ax[xx[-Jb[51]]] ? Pp : Zp)[wx] = gp++;
          const Yx = xx[-Jb[51]] >= xx[Jb[2]] && xx[-Jb[51]] < xx[Jb[39]];
          if (!Ax[xx[-Jb[51]]] || wx === xx[Jb[1]] || xx[-Jb[51]] === Jb[6] && !Yx) return wx === Jb[7] ? (Jb[6], vb[Jb[137]])(Tx[lp], vb[Jb[39]]) : wx;
          const ox = (xx[Jb[10]] = xx[Jb[1]]) !== Jb[4] && xx[Jb[10]] !== void Jb[6] ? xx[Jb[10]] : Rx[Jb[6]];
          return ox !== Up && Kb(Up = ox, bp = (Jb[6], RP[Jb[59]])(Jb[4])), bp[wx] ??= (Jb[6], vb[Jb[138]])(wx, ox)
        }
      };
      let Vp = tg[Jb[118]][Jb[139]];
      const Mp = () => Cp !== tg[Jb[118]][Jb[139]] ? Cp : Vp;
      let Gp = Jb[6],
        Sp = Jb[2],
        ip = Jb[6],
        rp = Jb[6];
      return {
        checks: Op,
        checkEvent: (...xx) => {
          xx[Jb[0]] = Jb[1];
          try {
            const px = Px[Tp];
            if (typeof px === Jb[106] + Jb[107] && !(xx[Jb[6]] instanceof px) && !(Jb[6], RP.F)(xx[Jb[6]])) return Cp = tg[Jb[118]].NotEvent, Jb[6];
            if (xx[Jb[6]].isTrusted === Jb[24]) return Jb[6];
            let gx = Jb[6];
            for (const Zx in xx[Jb[6]]) gx++;
            return gx < Jb[63] ? (Cp = tg[Jb[118]]["FewPropertie" + Jb[119]], Jb[6]) : Bp()
          } catch {}
          return Jb[6]
        },
        checkPadCall: () => {
          try {
            return Bp()
          } catch {
            return Jb[6]
          }
        },
        usedProp: Mp,
        watchHeld: (...xx) => {
          Kb(xx[Jb[0]] = Jb[2], xx[Jb[141]] = Jb[3]);
          const px = ox((() => {
            xx[Jb[141]] = xx[Jb[1]]()
          }));
          Kp[tp++] = [xx[Jb[6]], () => !px || xx[Jb[1]]() !== xx[Jb[141]]]
        },
        Hs: (...xx) => {
          xx[Jb[0]] = Jb[6];
          const px = Gx();
          return ((...xx) => {
            if (Kb(xx[Jb[0]] = Jb[1], xx[Jb[10]] = Jb[3], xx[Jb[2]] = Jb[3]), gx !== Jb[4]) {
              const px = nx(gx.xk),
                Zx = "v3" === px ? Jb[5] : "v5" === px ? Jb[52] : "v6" === px ? Jb[54] : Jb[2];
              Zx !== Jb[2] && (Sp = Zx);
              const Px = nx(gx["inbuil" + Jb[143] + Jb[144]]);
              typeof Px === Jb[129] && Px >= Jb[6] && Px <= Jb[61] && (Px | Jb[6]) === Px && (ip = Px), Kb(xx[Jb[10]] = nx(gx.reflectApplyHit), xx[Jb[2]] = nx(gx.definerHit))
            }
            const px = xx[Jb[6]] ? Jb[72] : "11" === xx[Jb[2]] ? Jb[61] : "13" === xx[Jb[2]] ? Jb[140] : xx[Jb[10]] !== Jb[3] && xx[Jb[10]] !== Jb[4] ? Jb[2] : "10" === xx[Jb[2]] ? Jb[63] : "12" === xx[Jb[2]] ? Jb[76] : Jb[6];
            px !== Jb[6] && (rp = px)
          })(px), Gp++ % 10 === Jb[6] && (Lp(), Tb((() => !Lb(Px[Ux][Jb[130]][Jb[130]](), kx))) && (Vp = Vp === tg[Jb[118]][Jb[142]] ? tg[Jb[118]][Jb[142]] : tg[Jb[118]].Fr), Tb((() => !Lb(Px[Ux][Jb[130]](), kx))) && (Vp = tg[Jb[118]][Jb[142]])), {
            flags: px ? tg[Jb[39]].Butto : Jb[6],
            values: [
              [tg[Jb[37]].PhysicsVersion, Sp],
              [tg[Jb[37]]["Inbuil" + Jb[143] + Jb[144]], ip],
              [tg[Jb[37]]["AltCom" + Jb[145]], rp],
              [tg[Jb[37]]["ProbeUsedPro" + Jb[59]], Mp()]
            ]
          }
        }
      }
    };
    const Wb = "[bloxd-wasm-client]";
    (0, Xg.n)(KU.D);
    const tb = "bloxdWasmDownloadFailed",
      Ob = xZ.b,
      Vb = "boot",
      Mb = "playSources",
      Gb = "wasmBuild",
      Sb = "bloxd-wasm-playable-legacy",
      ub = 1048576,
      ib = 8 * ub,
      rb = 1006,
      mb = 1e3,
      Eb = "You lost connection to the server.",
      jb = "general:lostConnection",
      Rb = 1048576,
      Ab = 5e3,
      xF = 100,
      pF = [2e3, 1e4, 3e4],
      gF = 3e4,
      ZF = 1500;
    let PF = null,
      UF = null,
      bF = !1,
      FF = !1,
      fF = !1,
      zF = null,
      kF = null,
      sF = null,
      aF = null,
      wF = null,
      NF = null,
      lF = null;
    const IF = new class {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = xx, this.soundOn = px, this.now = gx, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(xx) {
        var px;
        this.stopped || (null === (px = this.player) || void 0 === px || px.preload(xx))
      }
      endSession() {
        var xx, px;
        null === (xx = this.player) || void 0 === xx || xx.liftMuffle(), null === (px = this.player) || void 0 === px || px.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var xx;
        null === (xx = this.player) || void 0 === xx || xx.freeSoundsAfterGame()
      }
      load(xx) {
        if (null !== this.player || this.stopped) return;
        this.player = xx, xx.setMaster(this.master, this.soundOn);
        const px = this.now(),
          gx = this.local;
        this.local = [];
        for (const Px of gx)
          if (!(Px.stopped || !Px.loop && px - Px.at >= 300)) try {
            this.start(Px, xx, px)
          } catch (Zx) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", Zx)
          }
      }
      start(xx, px, gx) {
        const {
          name: Zx,
          pos: Px,
          ear: Ux,
          maxHearDist: bx,
          refDistance: Fx,
          loop: fx,
          fade: zx
        } = xx, kx = px.playGame(Zx, Jg(xx, gx), Px, Ux, bx, Fx, fx);
        if (xx.sound = kx, 1 !== xx.rate && kx.rate(xx.rate), null !== xx.panner && kx.setPannerAttr(xx.panner), null !== xx.moved && kx.setPosition(xx.moved), null !== xx.muffle && kx.setMuffle(xx.muffle), null !== zx && gx - zx.at < zx.ms) {
          const px = Dg(this.master);
          px > 0 ? kx.fade(0, xx.volume * px, zx.at + zx.ms - gx) : kx.setRelativeVolume(xx.volume)
        }
      }
      onAudioEvent(xx, px, gx, Zx) {
        var Px, Ux;
        return null === (Px = null === (Ux = this.player) || void 0 === Ux ? void 0 : Ux.onAudioEvent(xx, px, gx, Zx)) || void 0 === Px || Px
      }
      applyListener(xx) {
        var px;
        null === (px = this.player) || void 0 === px || px.applyListener(xx)
      }
      playGame(xx, px, gx, Zx, Px, Ux, bx) {
        if (this.stopped) return yg.c;
        if (this.player) return this.player.playGame(xx, px, gx, Zx, Px, Ux, bx);
        const Fx = this.now();
        this.local = this.local.filter((xx => !xx.stopped && (xx.loop || Fx - xx.at < 300)));
        const fx = {
          name: xx,
          volume: Dg(px),
          fade: null,
          pos: gx && [gx[0], gx[1], gx[2]],
          ear: Zx && [Zx[0], Zx[1], Zx[2]],
          maxHearDist: Px,
          refDistance: Ux,
          loop: bx,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: Fx,
          stopped: !1,
          sound: null
        };
        this.local.push(fx);
        const zx = {
          stop: () => {
            var xx;
            return fx.stopped = !0, null === (xx = fx.sound) || void 0 === xx || xx.stop(), zx
          },
          fade: (xx, px, gx) => {
            if (fx.sound) return fx.sound.fade(xx, px, gx), zx;
            const Zx = Dg(this.master),
              Px = Dg(Zx > 0 ? px / Zx : px > 0 ? fx.volume : 0),
              Ux = this.now(),
              bx = Jg(fx, Ux);
            return fx.volume = Px, fx.fade = gx > 0 && bx !== Px ? {
              from: bx,
              at: Ux,
              ms: gx
            } : null, zx
          },
          rate: xx => (fx.sound ? fx.sound.rate(xx) : fx.rate = xx, zx),
          getVolume: () => fx.sound ? fx.sound.getVolume() : fx.volume * Dg(this.master),
          getRelativeVolume: () => fx.sound ? fx.sound.getRelativeVolume() : fx.volume,
          setRelativeVolume: xx => (fx.sound ? fx.sound.setRelativeVolume(xx) : (fx.volume = Dg(xx), fx.fade = null), zx),
          setPannerAttr: xx => (fx.sound ? fx.sound.setPannerAttr(xx) : fx.panner = {
            ...xx
          }, zx),
          setPosition: xx => (fx.sound ? fx.sound.setPosition(xx) : fx.moved = [xx[0], xx[1], xx[2]], zx),
          setMuffle: xx => (fx.sound ? fx.sound.setMuffle(xx) : fx.muffle = xx, zx)
        };
        return zx
      }
      setMaster(xx, px) {
        var gx;
        this.master = xx, this.soundOn = px, null === (gx = this.player) || void 0 === gx || gx.setMaster(xx, px)
      }
      stop() {
        var xx;
        this.stopped = !0, null === (xx = this.player) || void 0 === xx || xx.stopAll();
        for (const px of this.local) px.stopped = !0;
        this.local = []
      }
    }((0, Pg.d)(), !0);
    let cF = {
        wasm: "unknown",
        client: String(Bp.e)
      },
      vF = null,
      dF = !1,
      YF = () => {};
    const qF = new Promise((xx => {
      YF = px => {
        dF = !0, xx(px)
      }
    }));
    let hF = () => {};
    const nF = new Promise((xx => {
      hF = xx
    }));
    let oF, LF = null,
      TF = null,
      CF = null,
      HF = null;
    const BF = function(xx) {
      let {
        load: px,
        coreReady: gx,
        prestartWorldgen: Zx,
        markLoaded: Px
      } = xx;
      const Ux = new Set,
        bx = function(xx, gx) {
          let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return px(xx).then((() => {
            Zx() && Px({
              atMs: performance.now(),
              by: gx
            })
          }))
        };
      return {
        ahead: (xx, px) => {
          const Px = bx(xx, "ahead", px);
          Ux.add(Px), Px.catch((() => {})).finally((() => {
            Ux.delete(Px)
          })), gx.then((gx => {
            null !== gx && px() && Zx(xx)
          }))
        },
        forJoin: xx => {
          const px = bx(xx, "join");
          return 0 === Ux.size ? px : px.catch((() => bx(xx, "join")))
        }
      }
    }({
      load: xx => (0, Sx.o)(IF, xx),
      coreReady: qF,
      prestartWorldgen: eF,
      markLoaded: Nx.l
    });

    function eF(xx) {
      var px;
      (0, wb.b)(xx) && (null === (px = CF) || void 0 === px || px.prestart())
    }
    let XF = null,
      yF = null,
      DF = null,
      JF = null,
      QF = null,
      KF = null,
      WF = null,
      tF = null,
      OF = null,
      VF = null,
      MF = null,
      GF = null,
      SF = null,
      uF = null,
      iF = null,
      rF = !1,
      mF = null;
    const EF = new Set,
      jF = new Set;

    function RF(xx) {
      if (!EF.has(xx)) {
        EF.add(xx);
        for (const gx of jF) try {
          gx(xx)
        } catch (px) {
          console.error(`${Wb} a startup listener threw`, px)
        }
      }
    }

    function AF(xx) {
      rF = !0, xx.isStopped || RF("texturesIn")
    }
    let xf = 1,
      pf = -1 / 0;
    const gf = 1 << 25;
    let Zf = -1 / 0,
      Pf = -1 / 0,
      Uf = !1,
      bf = null,
      Ff = !1,
      ff = !1,
      zf = 0,
      kf = null,
      sf = !1;
    const af = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let wf = 0,
      Nf = 0,
      lf = null,
      If = null,
      vf = null,
      df = null;
    const Yf = new WeakMap;
    let qf = null,
      hf = null,
      nf = !1,
      of = null,
      Lf = null,
      Tf = null,
      Cf = null,
      Hf = null,
      Bf = null,
      ef = 0;
    const Xf = new Set;
    let yf = 0,
      Df = 0,
      Jf = 0,
      Qf = null,
      Kf = null,
      Wf = null,
      tf = null,
      Of = -1 / 0,
      Vf = -1 / 0,
      Mf = null;
    const Gf = new Set;
    let Sf = !1,
      uf = null;
    const rf = new Map,
      mf = new Set;
    let Ef = !1,
      jf = null;
    const Rf = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Af = null,
      xz = !1,
      pz = xx => (xx[0] !== Zb.d.Board && xx[0] !== Zb.d.Leaderboard || (xz = !0), [0, 0]),
      gz = () => {},
      Zz = () => {},
      Pz = null,
      Uz = null;
    const bz = new class {
      constructor(xx) {
        this.reached = xx, this.next = 1
      }
      observe(xx) {
        if (!(xx < this.next)) {
          for (; this.next <= xx;) this.next *= 2;
          this.reached(xx)
        }
      }
    }((xx => {
      console.warn(`${Wb} chunk cancels from the server this session: ${xx}`)
    }));
    let Fz = 1,
      fz = null,
      zz = null,
      kz = null,
      sz = null,
      az = null,
      wz = null,
      Nz = null,
      lz = null,
      Iz = !1,
      cz = !1,
      vz = 0;
    const dz = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(xx, px) {
        let {
          activated: gx,
          joining: Zx,
          joined: Px
        } = px;
        if (null !== gx && gx !== this.join && (this.join = gx, this.marked = 0), null === this.join || (null === Zx ? !Px : Zx !== this.join)) return 0;
        const Ux = xx & tZ & ~this.marked;
        return this.marked |= Ux, Ux
      }
    };
    let Yz = null,
      qz = !1,
      hz = null,
      nz = null;
    const oz = new WZ.d(new ZZ.b);
    let Lz = "",
      Tz = null;
    const Cz = new class {
      constructor(xx) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !xx
      }
      get watching() {
        return null !== this.game
      }
      joined(xx) {
        this.firstSeen ? xx !== this.game && (this.game = null) : null !== xx && (this.firstSeen = !0, this.game = xx)
      }
      frame(xx, px) {
        const gx = this.game;
        return null === gx ? null : xx === gx ? (this.game = null, null) : function(xx) {
          const px = Og.U.PlayerBound | Og.W.PlayerChunk;
          return (xx & px) === px
        }(px) ? (this.game = null, gx) : null
      }
    }(OZ.j);
    let Hz = null,
      Bz = !1;
    const ez = new class {
      constructor(xx) {
        this.Ak = xx, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.vk = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(xx, px, gx) {
        (0, sg.b)(xx) && (this.lossPending = !1);
        const Zx = gx - this.lastFrameMs;
        this.lastFrameMs = gx, this.lossPending && px && (0, sg.g)(xx) ? (null === this.undrawnSinceMs || Zx > 1e3) && (this.undrawnSinceMs = gx) : this.undrawnSinceMs = null, this.show(this.vk || null !== this.undrawnSinceMs && gx - this.undrawnSinceMs >= 2e3)
      }
      hold(xx) {
        this.vk = xx, this.show(xx || this.shown)
      }
      stop() {
        this.vk = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(xx) {
        xx !== this.shown && (this.shown = xx, this.Ak(xx))
      }
    }((xx => {
      fx.m.Ak(Nx.k, xx)
    }));
    let Xz = !1;
    const yz = new class {
        constructor(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : og.g;
          this.Ak = xx, this.hidden = px, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(xx) {
          this.end(), this.countdown = new og.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !xx()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var xx;
          null === (xx = this.countdown) || void 0 === xx || xx.stop(), this.countdown = null, this.show(null)
        }
        show(xx) {
          xx !== this.stuck && (this.stuck = xx, this.Ak(xx))
        }
      }((xx => {
        fx.m.Ak(Nx.e, xx)
      })),
      Dz = new class {
        constructor(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.Fs = xx, this.now = px, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(xx, px) {
          this.watched.has(xx) || (this.watched.add(xx), xx.addEventListener("webglcontextlost", (() => {
            px() && this.contextLost()
          })), xx.addEventListener("webglcontextrestored", (() => {
            px() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(xx, px) {
          (0, sg.g)(xx) && px && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(xx) {
          const px = this.lastRestore;
          return null !== px && xx - px.atMs < 3e4 ? px : null
        }
        contextRestored() {
          const xx = this.take();
          if (null === xx) this.lastRestore = null;
          else {
            var px, gx;
            const Zx = this.unheldRestore(xx.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (px = null === Zx || void 0 === Zx ? void 0 : Zx.firstLostAtMs) && void 0 !== px ? px : xx.lostAtMs,
              asked: null !== (gx = null === Zx || void 0 === Zx ? void 0 : Zx.asked) && void 0 !== gx && gx || xx.asked
            };
            const Px = xx.asked ? "restore_context" : "natural";
            this.Fs(`webgl_restored_${Px}_${xx.delay}`, `WebGL2 context restored (${Px}, wasm)`)
          }
        }
        gaveUp() {
          const xx = this.take();
          if (null !== xx) {
            var px;
            const gx = this.unheldRestore(xx.lostAtMs),
              Zx = null === gx ? xx.delay : (0, ag.n)(this.now() - gx.firstLostAtMs),
              Px = xx.asked || null !== (px = null === gx || void 0 === gx ? void 0 : gx.asked) && void 0 !== px && px ? "restore_tried" : "restore_untried";
            this.Fs(`webgl_rejoin_${Px}_${Zx}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const xx = this.lostAtMs;
          return null === xx ? null : (this.lostAtMs = null, {
            lostAtMs: xx,
            delay: (0, ag.n)(this.now() - xx),
            asked: this.asked
          })
        }
      }(qZ.reportRenderRecovery),
      Jz = new class {
        constructor(xx) {
          var px, gx, Zx, Px;
          this.deps = xx, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (px = xx.storage) && void 0 !== px ? px : Ng.g, this.now = null !== (gx = xx.now) && void 0 !== gx ? gx : performance.now.bind(performance), this.wallNow = null !== (Zx = xx.wallNow) && void 0 !== Zx ? Zx : Date.now, this.setTimer = null !== (Px = xx.setTimer) && void 0 !== Px ? Px : (xx, px) => {
            setTimeout(xx, px)
          }
        }
        watch(xx, px) {
          this.watched.has(xx) || (this.watched.add(xx), xx.addEventListener("webglcontextlost", (() => {
            px() && this.lost()
          })), xx.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const xx = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = xx, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = xx, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const xx = this.now(),
            px = ++this.generation;
          this.setTimer((() => {
            px === this.generation && this.end("restored", xx)
          }), 3e4)
        }
        reload(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (px ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void xx();
          this.heldReload = xx, this.deps.hold(!0);
          const gx = ++this.generation,
            Zx = () => this.lastLostAtMs + Fg.b + 5e3,
            Px = () => {
              this.setTimer(Ux, Math.max(0, Math.min(5e3, Zx() - this.now())))
            },
            Ux = () => {
              gx === this.generation && (this.deps.probe() ? this.release("cleared_reload", xx) : this.now() >= Zx() ? this.release("gave_up", xx) : Px())
            };
          Px()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const px = (0, wg.h)(this.storage);
          null !== px && this.writeMarker(xx ? {
            lostAt: px.lostAt
          } : {
            ...px,
            leftAt: this.wallNow()
          })
        }
        release(xx, px) {
          this.end(xx), px()
        }
        end(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const gx = this.firstLostAtMs;
          if (this.clear(), null !== gx) {
            const {
              code: Zx,
              message: Px
            } = (0, wg.l)(xx, px - gx);
            this.deps.Fs(Zx, Px)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(wg.d)
        }
        writeMarker(xx) {
          this.storage.setItem(wg.d, xx)
        }
      }({
        Fs: qZ.reportRenderRecovery,
        probe: () => lg("rust_webgl1" === (0, KU.D)()),
        hold: xx => {
          ez.hold(xx)
        }
      });
    let Qz = !1,
      Kz = !0,
      Wz = null,
      tz = !1,
      Oz = !1;

    function Vz() {
      if (null === fz) return null;
      const {
        canvas: xx,
        element: px,
        backend: gx
      } = fz, Zx = {
        canvas: px,
        renderer: eg.c[gx]
      };
      return xx === px ? Zx : {
        ...Zx,
        contextEvents: xx,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: xx
      }
    }

    function Mz() {
      return sF ??= Promise.all([gx.e(180), gx.e(100), gx.e(245), gx.e(273), gx.e(104), gx.e(269), gx.e(164), gx.e(103), gx.e(165), gx.e(244), gx.e(55), gx.e(307), gx.e(80)]).then((() => gx(56545))).then((xx => (kF = xx, Object.assign(globalThis, {
        bloxdPreviewPage: xx.pagePreviews()
      }), xx)), (xx => {
        throw sF = null, xx
      })), sF
    }

    function Gz() {
      return zF ??= gx.e(78).then((() => gx(57995))).catch((xx => {
        throw zF = null, new Sx.c(xx)
      })), zF
    }
    class Sz {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(xx) {
        return null !== this.host ? xx(this.host) : Mz().then((px => (this.host ??= new px.WasmPreviewHost(px.pagePreviews()), xx(this.host))))
      }
      openMob(xx) {
        return this.open((px => px.openMob(xx)))
      }
      openPet(xx) {
        return this.open((px => px.openPet(xx)))
      }
      openMobLineup(xx) {
        return this.open((px => px.openMobLineup(xx)))
      }
      openCharacter(xx, px) {
        return this.open((gx => gx.openCharacter(xx, px)))
      }
    }

    function uz() {
      fF || (fF = !0, eU.e.setHost(new Sz), (0, LZ.o)(), TU.h.setFollower(Ps), Object.assign(globalThis, {
        bloxdPreviews: eU.e
      }))
    }

    function iz() {
      Mz().then((xx => {
        xx.pagePreviews().prefetch()
      }), (() => {}))
    }

    function rz() {
      let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (FF) return;
      FF = !0, Qz = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Kz = !Qz, console.info(`${Wb} starting`), bF || (bF = !0, (0, Nx.X)(new Cg(ck, Tk, Vz)), (0, ax.l)(new Hg), (0, Nx.T)(new Bg((() => performance.now() - pf))), (0, Nx.N)()), Qz && fx.m.subscribe("appManagerUpdated|gameState", Ik), uz(), (0, qZ.setCrashScreen)(Gs), (0, lU.i)(), (0, Zg.l)();
      let px = null;
      try {
        px = Db("bofegenu9xj", (() => {
          var xx, px;
          return null !== (xx = null === (px = LF) || void 0 === px ? void 0 : px.ws) && void 0 !== xx ? xx : null
        }), xx, "nozyjtewvr")
      } catch (Px) {
        console.error(`${Wb} probes`, Px)
      }
      const Zx = function() {
        const xx = (0, mP.k)(),
          px = (0, mP.i)();
        let gx = !1;
        return Zx => {
          xx && !gx && (gx = !0, (0, qZ.reportStaleBuildReload)(xx, px, Zx))
        }
      }();
      bs(), Qz || function() {
        const xx = function(xx) {
          var px;
          const gx = new URLSearchParams(xx),
            Zx = gx.get("game");
          return Zx ? {
            game: Zx,
            lobby: null !== (px = gx.get("lobby")) && void 0 !== px ? px : null
          } : null
        }(window.location.search);
        if (xx) return (0, ep.l)(xx.game) && bs().request(), void jz(xx.game, xx.lobby);
        const px = new URLSearchParams(window.location.search).get("ws");
        if (!px) return;
        qF.then((xx => {
          xx && async function(xx, px) {
            try {
              await (0, Sx.g)(xx), of = Xk(new WebSocket(px)), null !== of && CU.b.setGame(null), mz()
            } catch (Px) {
              console.error(`${Wb} ?ws=${px} did not attach`, Px)
            }
          }(xx, px)
        }))
      }(), async function(xx) {
        var px, Zx, Ux, bx, Fx, zx;
        if ("undefined" === typeof WebAssembly) return rk("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const kx = (0, KU.X)();
        let ax = await (0, KU.M)();
        if (Ek(ax) && function() {
            const xx = Date.now();
            return !(0, Mp.s)((0, Mp.t)(), jk, xx, Mp.b) && (0, Mp.p)(jk, xx, Mp.b)
          }()) {
          const xx = Rk(ax, kx),
            px = await async function(xx) {
              let {
                decline: px,
                detail: gx,
                details: Zx
              } = xx;
              console.warn(`${Wb} ${gx}: waiting for a WebGL context`);
              const Px = performance.now(),
                Ux = await VU({
                  sleep: (xx, px) => (0, xg.d)(xx, px).catch((() => {})),
                  repick: async () => {
                    const xx = await (0, KU._)();
                    return Ek(xx) ? null : {
                      Cw: xx
                    }
                  },
                  showScreen: xx => {
                    const gx = (0, np.l)("blockedAfterLoss" === px ? "graphicsLost" : "noContext");
                    return Cp({
                      ...gx,
                      cancel: Qz ? gx.cancel : null
                    }, xx)
                  }
                }),
                bx = String(Math.round(performance.now() - Px));
              if (null === Ux.picked) {
                const xx = Ux.gaveUp ? "waited" : "left";
                return (0, qZ.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: Ux.tries,
                  detail: `${gx}; ${xx}`,
                  details: {
                    ...Zx,
                    waitedMs: bx
                  }
                }), Ux.gaveUp ? {
                  gaveUp: !0
                } : ((0, sp.d)("/"), null)
              }
              const {
                Cw: Fx
              } = Ux.picked;
              if (!(0, xZ.m)(Fx)) {
                var fx;
                const xx = null !== (fx = null === Fx || void 0 === Fx ? void 0 : Fx.backend) && void 0 !== fx ? fx : "none";
                (0, qZ.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: Ux.tries,
                  detail: gx,
                  details: {
                    ...Zx,
                    backend: xx,
                    waitedMs: bx
                  }
                }), null !== Fx && (0, KU.T)(Fx.backend)
              }
              return Ux.picked
            }(xx);
          if (null === px) return null;
          if ("gaveUp" in px) return (0, qZ.setCrashBackend)("unsupported"), rk("browser", xx.decline, xx.detail, {
            ...xx.details,
            afterWait: "true"
          }), null;
          ax = px.Cw
        }
        const wx = await async function(xx, px) {
          const gx = (0, xZ.m)(xx) ? Rk(xx, px) : null;
          if (null === gx || void 0 === gx || !gx.retries) return xx;
          console.warn(`${Wb} ${gx.detail}: picking again in ${mk} ms`), await new Promise((xx => {
            setTimeout(xx, mk)
          }));
          const Zx = await (0, KU._)();
          if (!(0, xZ.m)(Zx)) {
            var Px;
            (0, qZ.reportNoBackendRetry)("reprobed", gx.decline, gx.detail, {
              ...gx.details,
              backend: null !== (Px = null === Zx || void 0 === Zx ? void 0 : Zx.backend) && void 0 !== Px ? Px : "none"
            }), null !== Zx && (0, KU.T)(Zx.backend)
          }
          return Zx
        }(ax, kx);
        if ((0, qZ.setCrashBackend)((0, xZ.m)(wx) ? "unsupported" : null !== (px = null === wx || void 0 === wx ? void 0 : wx.backend) && void 0 !== px ? px : "none"), (0, xZ.m)(wx)) return function(xx) {
          let {
            decline: px,
            detail: gx,
            details: Zx,
            retries: Px
          } = xx;
          if (Px && (0, Vp.o)()) return (0, qZ.reportNoBackendRetry)("reload", px, gx, Zx), void Ak(`${gx}, again after ${mk} ms`);
          rk("browser", px, gx, Px ? {
            ...Zx,
            afterReload: String(Vp.w)
          } : Zx)
        }(Rk(wx, kx)), null;
        if ((0, RZ.k)("render")) try {
          const {
            startRenderDebug: xx
          } = await Promise.all([gx.e(100), gx.e(63)]).then((() => gx(6633)));
          xx(wx)
        } catch (Bp) {
          console.warn("The render debug topic didn't load", Bp)
        }
        if ((0, RZ.k)("renderlite")) try {
          const {
            startRenderLite: xx
          } = await Promise.all([gx.e(340), gx.e(64)]).then((() => gx(58008)));
          sz = xx(wx)
        } catch (Bp) {
          console.warn("The renderlite debug topic didn't load", Bp)
        }
        if ((0, RZ.k)("stall")) try {
          const {
            startStallDebug: xx
          } = await gx.e(73).then((() => gx(58015)));
          az = xx()
        } catch (Bp) {
          console.warn("The stall debug topic didn't load", Bp)
        }
        if ((0, RZ.k)("spawn")) try {
          const {
            SpawnDebug: xx
          } = await gx.e(72).then((() => gx(57169)));
          wz = new xx({
            position: xx => {
              const px = (0, Sx.f)();
              return !(null === px || void 0 === px || !px.isCoreRunning) && px.api.readPosition(px.api.localId, xx)
            },
            chunkLoaded: (xx, px, gx) => {
              var Zx, Px;
              return null !== (Zx = null === (Px = (0, Sx.f)()) || void 0 === Px ? void 0 : Px.chunks.isLoaded(xx, px, gx)) && void 0 !== Zx && Zx
            }
          })
        } catch (Bp) {
          console.warn("The spawn debug topic didn't load", Bp)
        }
        if ((0, RZ.k)("playercount")) try {
          const {
            startPlayerCountDebug: xx
          } = await Promise.all([gx.e(341), gx.e(61)]).then((() => gx(58019)));
          xx()
        } catch (Bp) {
          console.warn("The playercount debug topic didn't load", Bp)
        }
        if ((0, RZ.k)("renderprobe")) try {
          const {
            startRenderProbe: xx
          } = await gx.e(65).then((() => gx(58021)));
          xx(wx)
        } catch (Bp) {
          console.warn("The renderprobe debug topic didn't load", Bp)
        }
        if ("webgl" === (null === wx || void 0 === wx ? void 0 : wx.backend) && Qz && "address" !== Vp.s.reason) {
          const xx = (0, uP.d)(wx);
          null !== xx && (0, Gp.h)(xx)
        }
        const lx = null !== (Zx = null === wx || void 0 === wx ? void 0 : wx.backend) && void 0 !== Zx ? Zx : null;
        Rf.adapter = null !== (Ux = null === wx || void 0 === wx ? void 0 : wx.adapter) && void 0 !== Ux ? Ux : null, Rf.boundAtMs = null, Rf.indirectHangs = null, Rf.restoresSkipped = null;
        const Ix = !(0, xZ.fb)();
        null === wx || (0, xZ.I)(wx.reason) || console.info(`${Wb} drawing with ${wx.backend}: ${wx.reason}`);
        const cx = (0, KU.A)();
        Hx("previews"), hF(!0), (0, Sx.q)((xx => {
          try {
            null !== lx && (Pz = xx.startSkyFeed, gs(), function(xx) {
              var px, gx;
              pz = xx.rasterText, Tf = xx.setTextLocalPlayer, xx.setTextLocalPlayer(null !== (px = null === (gx = Lf) || void 0 === gx ? void 0 : gx.info.playerDbId) && void 0 !== px ? px : null), gz = xx.drainTextRerasters, Zz = xx.loadTextIcons, xx.warmText((() => Iz)), xx.textChanged(xz), Iz && setTimeout(Zz, 0)
            }(xx), Uz = xx.startShellAnalytics, as())
          } finally {
            Oz || (Nz = xx.followMenuPrefs({
              setSoundPrefs: Hk,
              setEnvPrefs: Bk,
              setUiPrefs: Ck,
              setLookPrefs: ek
            }))
          }
        })), (0, Sx.k)(IF).catch((xx => {
          console.warn(`${Wb} the game code did not load: a join asks again`, xx)
        }));
        const vx = (0, KU.i)(wx);
        let dx, Yx;
        vx.catch((() => {}));
        const hx = (0, DZ.b)();
        "loading" === (0, Dp.w)() && (ex(), Hx("load"));
        try {
          const xx = null === lx ? null : await (await Mz()).pagePreviews().beginSession();
          dx = function(xx) {
              const px = null !== xx && void 0 !== xx ? xx : document.createElement("canvas");
              px.id = "wasm-game-canvas", (0, mU.l)();
              const gx = (0, Tg.g)(),
                Zx = (0, Tg.i)(gx);
              px.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, rU.c)(px, Zx), (0, Tg.c)(px, gx), px.width = Zx.bufferWidth, px.height = Zx.bufferHeight;
              const Px = document.createElement("div");
              return Px.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", Px.append(px), vk(Px, Kz), Wz = Px, document.body.append(Px), px
            }(xx), Yx = fP(dx, hx, "webgl" === lx, null === xx && null === (0, KU.F)()), Dz.watch(Yx, Os), Jz.watch(Yx, Os),
            function(xx) {
              if (rs.has(xx)) return;
              rs.add(xx), xx.addEventListener("webglcontextlost", (() => {
                var xx;
                const px = null !== df && Ds(),
                  gx = null === (xx = window.bloxdRenderDebug) || void 0 === xx ? void 0 : xx.vaos;
                setTimeout((() => {
                  var xx, Zx, Px, Ux, bx;
                  null === (xx = sz) || void 0 === xx || xx.glContextLost(px, gx, null !== (Zx = null !== (Px = !1 === (null === (Ux = aF) || void 0 === Ux ? void 0 : Ux.isStopped) ? aF.addDistanceInUse() : null) && void 0 !== Px ? Px : null === (bx = is()) || void 0 === bx ? void 0 : bx.horizontal) && void 0 !== Zx ? Zx : null)
                }), 0)
              }))
            }(Yx)
        } catch (Px) {
          return Xx("fetch"), await za({
            site: Gb,
            error: Px
          }, (() => {
            (0, qZ.showUnsupported)((0, np.q)("fetch"), ab.e.fetch, `the previews did not load: ${String(Px)}`)
          })), null
        }
        let nx;
        ex(), Hx("loading" === (0, Dp.w)() ? "load" : "build");
        try {
          nx = await vx
        } catch (Px) {
          return Xx("fetch"), await za({
            site: Gb,
            error: Px
          }, (() => {
            (0, qZ.showUnsupported)((0, np.q)("fetch"), ab.e.fetch, `the ${null!==lx&&void 0!==lx?lx:"client"} build did not load: ${String(Px)}`)
          })), null
        }
        const ox = (0, KU.c)(),
          Lx = !ox && !0 !== Ng.g.getItem(tb),
          Tx = !ox && "loading" === (0, Dp.w)();
        Hx("load"), await (0, WU.d)(nx, {
          reloadFailedDownload: Lx
        }), Tx && !(0, Dp.S)() && await (0, WU.d)(nx, {
          reloadFailedDownload: Lx
        });
        let Cx = !1,
          yx = !1;
        const Dx = (0, Dp.m)();
        if (!(0, Dp.S)() && ("compile" === Dx || "instantiate" === Dx) && (0, Dp.M)()) {
          const xx = (0, Dp.f)();
          console.warn(`${Wb} the wasm client did not ${Dx} here (${xx}): loading it again`);
          const px = await async function(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU,
              gx = !1,
              Zx = 0;
            for (const Px of px) {
              if (!xx.retryable()) break;
              if (xx.outOfMemory() && (gx = !0, "spent" === xx.stepDownMemory())) return {
                recovered: !1,
                tries: Zx,
                outOfMemory: gx,
                spent: !0
              };
              if (await xx.sleep(Px), Zx++, await xx.retry()) return {
                recovered: !0,
                tries: Zx,
                outOfMemory: gx,
                spent: !1
              }
            }
            return gx ||= xx.outOfMemory(), {
              recovered: !1,
              tries: Zx,
              outOfMemory: gx,
              spent: !1
            }
          }({
            sleep: xx => (0, xg.d)(xx),
            outOfMemory: () => (0, Mg.b)((0, Dp.k)()),
            retryable: Dp.M,
            stepDownMemory: () => "instantiate" !== (0, Dp.m)() || !xs() || (0, cZ.t)() ? "none" : "halve" === (0, cZ.s)() ? "halved" : "spent",
            retry: WU.e
          });
          Cx = px.outOfMemory, yx = px.spent;
          const {
            tries: gx,
            recovered: Zx
          } = px, Px = Zx ? xx : (0, Dp.f)();
          (0, qZ.reportLoadRecovery)({
            step: "load",
            stage: Dx,
            oom: Cx,
            outcome: Zx ? "recovered" : "gaveUp",
            tries: gx,
            detail: Px
          })
        }
        qx ??= performance.now();
        const Jx = cF;
        if (!(0, Dp.S)()) {
          (0, Dp.O)() && "compile" !== Dx && "instantiate" !== Dx && Ng.g.setItem(tb, !0);
          const xx = (0, Dp.m)();
          if (Xx("instantiate" === xx || null === xx ? `instantiate_${Bx((0,Dp.k)())}` : xx), "call" === xx) Ms({
            site: gZ.w,
            error: (0, Dp.k)(),
            header: null
          }, Jx);
          else {
            const px = null !== xx && void 0 !== xx ? xx : "instantiate",
              gx = () => {
                (0, qZ.showUnsupported)((0, np.q)(px), ab.e[px], (0, Dp.f)())
              },
              Zx = "compile" === Dx || "instantiate" === Dx ? Dx : xx;
            if ("compile" === Zx || "instantiate" === Zx) {
              const xx = Cx || (0, Mg.b)((0, Dp.k)());
              if (Qz && (xx && xs() ? !yx && "spent" !== (0, cZ.s)(Date.now(), !0) : (0, Vp.o)())) {
                const px = (0, Dp.f)();
                return (0, qZ.reportLoadReload)((0, np.q)(Zx), ab.e[Zx], px), Ak(`the wasm client ${xx?"ran out of memory to":"did not"} ${Zx} here (${px})`), null
              }(0, qZ.showUnsupported)(xx ? "memory" : (0, np.q)(Zx), ab.e[Zx], (0, Dp.f)())
            } else if ("fetch" === px) {
              const xx = [nx.url().href, tp.g.url().href];
              await za({
                site: Gb,
                error: (0, Dp.f)(),
                urls: xx
              }, (() => {
                gx()
              }))
            } else gx()
          }
          return null
        }(0, Qp.V)(nx.url()) && (0, qZ.reportUnstreamedCoreLoad)();
        const Qx = (0, Dp.A)();
        let Kx, Wx = Jx;
        Hx("core");
        try {
          Wx = {
            ...Jx,
            wasm: Qx.Ua()
          };
          const {
            kc: xx
          } = nx.bindings, px = xx.pbx();
          if (px !== tg.B) return Xx("core_other"), Ms({
            site: gZ.d,
            error: `core ABI ${px}, page ABI ${tg.B}`,
            header: null
          }, Wx), null;
          const [gx, Zx] = (0, tg.Ae)();
          Kx = new xx(gx, Zx)
        } catch (Px) {
          return Xx(`core_${Bx(Px)}`), Ms({
            site: gZ.d,
            error: Px,
            header: null
          }, Wx), null
        }
        Xx("ok"), cF = Wx, vF = nx.bindings;
        const tx = new gZ.g(Kx, Dp.r, {
          onCrash: xx => {
            var px;
            null === (px = sz) || void 0 === px || px.crashed(xx),
              function(xx, px, gx, Zx) {
                if ("webgpu" !== px || (0, KU.b)()) return !1;
                const Px = function(xx) {
                  if (xx.site === gZ.e && (0, xZ.t)(xx.error)) return "frames_refused";
                  return xx.site === Ob && (0, xZ.x)(xx.error) ? "start_failed" : null
                }(xx);
                if (null === Px) return !1;
                if (null !== (0, xZ.eb)(Px, Zx, (0, pZ.e)(xx.error))) return (0, qZ.countRenderLost)(Px, xx.error, Rf), !1;
                return Fg.C.reloaded(null, !1), (0, qZ.reportRenderReload)("webgpu", "start_failed" === Px ? 0 : 1, gx, {
                  cause: Px,
                  error: xx.error,
                  context: Rf,
                  session: ms(null)
                }), ds(), !0
              }(xx, lx, Wx, Ix) || Ms(xx, Wx)
          },
          onNetEvent: Is,
          onReconnectGrace: Sk,
          onJoinPreloadEnded: Gk,
          onCoreErrors: (xx, px) => {
            var gx, Zx;
            xx.some((xx => {
              let {
                code: px
              } = xx;
              return px === tg.P.RenderDeviceLost
            })) && ((0, KU.t)(), (0, fg.g)(), ez.deviceLost(), "webgpu" === lx && ((0, pZ.g)(Af), Fg.C.lost())), null === (gx = sz) || void 0 === gx || gx.coreErrors(xx);
            const Px = () => {
              (0, qZ.reportCoreErrors)(xx, px, Wx, ((xx, px) => {
                var gx;
                return xx === tg.P.EnvUnknownSky ? (0, qZ.unknownSkyWords)(Sp.d.get("skyBox")) : xx === tg.P.RenderDeviceLost ? (0, qZ.deviceLossWords)(px, Rf.boundAtMs) : null === (gx = Af) || void 0 === gx ? void 0 : gx.gbx(xx, px)
              }))
            };
            xx.some((xx => {
              let {
                code: px
              } = xx;
              return px === tg.P.EnvUnknownSky
            })) ? queueMicrotask(Px) : Px(), null === (Zx = mF) || void 0 === Zx || Zx.coreErrors(xx)
          },
          onRenderReload: (xx, px, gx) => {
            ! function(xx, px, gx, Zx, Px, Ux) {
              var bx;
              if ((0, KU.b)()) return;
              const Fx = px === tg.ad.WEBGPU,
                fx = Zx === tg.ad.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                zx = Zx === tg.ad.RESTORE_LOST,
                kx = Fx && (0, Fg.n)(Rf.adapter, gx, "lost" === fx, zx),
                ax = (0, pZ.l)(Af);
              null === (bx = sz) || void 0 === bx || bx.reload(Fx, gx, fx, null === ax || void 0 === ax ? void 0 : ax.message);
              const wx = Fx ? (0, xZ.eb)(fx, Px, ax) : null;
              if (null !== wx) {
                (0, qZ.countRenderLost)(fx, ax, Rf);
                const px = void 0 === ax ? "" : ` (${ax.message})`;
                return void xx.crash(qZ.RENDER_RELOAD_SITE, new Error(`${(0,qZ.renderReloadMessage)("webgpu",fx,gx)} and ${wx}${px}`))
              }
              const Nx = Fx ? "webgpu" : "webgl1" === Ux ? "webgl1" : "webgl";
              "lost" === fx && (0, KU.t)();
              if (!Fx) {
                if (Dz.gaveUp(), !(0, Vp.o)()) {
                  (0, qZ.countRenderLost)(fx, ax, Rf);
                  const px = void 0 === ax ? "" : ` (${ax.message})`;
                  return void xx.crash(qZ.RENDER_RELOAD_SITE, new qZ.GraphicsLostError(`${(0,qZ.renderReloadMessage)(Nx,fx,gx)} and ${Vp.f}${px}`))
                }
                console.warn(`${Wb} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, qZ.reportRenderReload)(Nx, gx, cF, {
                from: "game",
                cause: fx,
                restoreLost: zx,
                adapterRemembered: kx,
                error: ax,
                context: Rf,
                session: ms(xx.sunShadowsHeld())
              }), (0, KU.o)();
              const lx = (0, sx.h)();
              let Ix = !1;
              const cx = () => {
                Ix || (Ix = !0, Fx && "lost" !== fx ? ds() : Jz.reload(ds, Fx))
              };
              let vx = null;
              const dx = (0, sx.r)((() => {
                null !== vx && clearTimeout(vx), lx ? setTimeout(cx, vs) : cx()
              }));
              !Ix && lx && (vx = setTimeout((() => {
                dx(), cx()
              }), cs))
            }(tx, xx, px, gx, Ix, lx)
          },
          onEnvEvent: xx => {
            var px;
            xx.kind === tg.ab.SkyImages ? null === (px = GF) || void 0 === px || px.onEvent(xx.payload) : xx.kind === tg.ab.EnvLighting && (SF = 1 === xx.payload[0])
          },
          onImages: xx => {
            var px;
            null === (px = uF) || void 0 === px || px.onEvent(xx)
          },
          onModelRequest: xx => {
            var px;
            null === (px = OF) || void 0 === px || px.request(xx)
          },
          onModelTaken: (xx, px) => {
            var gx;
            null === (gx = OF) || void 0 === gx || gx.taken(xx, px)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(xx, px) {
                const gx = lF;
                if (null === gx || xx.isStopped) return;
                gx.restore((xx => {
                  (0, qZ.reportTerrainTextureFailure)(xx, px)
                })).then((px => {
                  !1 !== px || xx.isStopped ? !0 === px && console.info(`${Wb} terrain textures handed over again after the renderer lost them`) : console.warn(`${Wb} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(tx, Wx)
            }))
          },
          onKeepAlive: xx => {
            const px = null === df ? void 0 : Yf.get(df);
            void 0 !== px && xU(px, xx)
          },
          onSends: () => {
            ! function(xx) {
              const px = performance.now();
              if (xx.forEachNetOut(Ws), ys(xx), (0, gZ.O)(xx, {
                  worldgen: CF,
                  mesh: XF
                }), null !== zz) try {
                zz.sendsWent(xx, px, performance.now())
              } catch (Px) {
                ls(Px)
              }
            }(tx)
          }
        }, "webgpu" === lx);
        if (aF = tx, null === (bx = Lg.c.wasmNetReady) || void 0 === bx || bx.call(Lg.c, (() => tx.isStopped ? 0 : tx.netKeptFrames)), null !== xx) {
          tx.setAntiCheatProbes(Bb(Dp.r, xx.checks)), xx.watchHeld(Xb.CoreFrame, (() => tx.frame)), xx.watchHeld(Xb.GlueFrame, (() => Kx.frame));
          const px = function(xx, px) {
            const gx = new eb(px);
            let Zx = !1;
            gx.Hs(xx.Hs());
            const Px = (0, RP.X)((() => {
              gx.Hs(xx.Hs())
            }), yb);
            let Ux = 6 * (0, RP.P)() | 0;
            const bx = () => {
              ++Ux < 6 || (Ux = 0, xx.checks.stackCheck() && (Zx = !0))
            };
            (0, hb.h)(bx);
            const Fx = () => {
              const px = xx.checkPadCall();
              0 !== px && gx.setFlags(px)
            };
            return (0, qb.i)(Fx), {
              onSend: bx,
              beforeFrame: () => {
                Zx && gx.originStackHit() && (Zx = !1)
              },
              onEvent: px => {
                const Zx = xx.checkEvent(px);
                gx.value(tg.f.ProbeUsedProp, xx.usedProp()), 0 !== Zx && gx.setFlags(Zx)
              },
              stop: () => {
                (0, RP.$)(Px), (0, hb.e)(bx), (0, qb.f)(Fx)
              }
            }
          }(xx, ((xx, px, gx) => {
            let Zx = !1;
            return pa(tx, (() => {
              Zx = tx.rings.input.writeRecord(tg.Cb.AntiCheat, xx, px, gx, 0)
            })), Zx
          }));
          tx.isStopped ? px.stop() : WF = px
        }
        PF = (xx, px, gx) => tx.rings.cmd.writeCmd(xx, px, gx), UF = xx => tx.rings.cmd.growForCmd(xx), sf = !1, gs(), (0, Sx.u)(tx, {
          core: Kx,
          memory: Dp.r,
          staleOr: (xx, px, gx, Zx) => za({
            site: xx,
            error: px
          }, gx, Zx),
          reportReplayFault: (xx, px) => {
            (0, qZ.reportReplayFault)(xx, px, cF)
          },
          reportCameraFault: xx => {
            (0, qZ.reportCameraDirectorFault)(xx, cF)
          },
          audio: IF,
          options: Sp.d,
          onNetEvent: Is,
          sessionInfo: xx => {
            var px;
            return (null === (px = Lf) || void 0 === px ? void 0 : px.conn) === xx ? Lf.info : null
          },
          onEventOverflow: Nk,
          replayShaderPack: xx => {
            var px;
            null === (px = mF) || void 0 === px || px.replay(xx)
          },
          hasPackModel: xx => {
            var px, gx;
            return null !== (null !== (px = null === (gx = Zs()) || void 0 === gx ? void 0 : gx.modelUrl(xx)) && void 0 !== px ? px : null)
          },
          connectionSuspended: () => {
            var xx, px;
            return null !== (xx = null === (px = Hf) || void 0 === px ? void 0 : px.resume.isResuming()) && void 0 !== xx && xx
          },
          beforeWrite: () => (!Ff && tx.rings.net.cursor > 0 && hs(tx, !1, "all"), !tx.isStopped),
          beforeOp: () => (!Ff && tx.netWrittenSinceFrame > 0 && hs(tx, !1, "budget"), !tx.isStopped)
        }), (0, Gx.K)({
          lockPointer: () => {
            if (!lP(dx)) return !1;
            try {
              Promise.resolve(dx.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, hp.b)()
          },
          leaveGame: () => {
            wk()
          },
          canvas: () => dx
        }), tF = (0, Gx.A)((() => {
          var xx;
          const px = (0, Sx.f)();
          null === (xx = (0, Sx.p)()) || void 0 === xx || xx.followCursorAim(!0 === (null === px || void 0 === px ? void 0 : px.isSessionLive) ? px : null)
        })), lf && tx.setUiPrefs(lf);
        If && tx.setEnvPrefs(If);
        vf && tx.setLookPrefs(vf);
        const Ox = SU ? uU(SU.preventMovement) : null;
        Ox && Lk(Ox);
        const Vx = (0, cZ.n)(),
          Mx = (0, cZ.h)(tx, Vx);
        QF = Vx.basis, (0, JZ.m)((0, TZ.d)(null === Mx ? null : (0, IZ.r)(Mx), (0, TZ.j)())), JF = Mx;
        const ux = (0, Kp.d)();
        let ix = 1 / 0,
          rx = !0,
          mx = Vx.shedFootprintBytes;
        const Ex = new NU.e(ux, (() => Kx.Lc()), (xx => {
          tx.crash(gZ.q, xx)
        }));
        yF = Ex, DF = Ex, (0, HZ.m)(As), null !== Mx && Ex.setCeiling(Math.min((0, NU.o)(Mx), ix, (0, cZ.q)()));
        if (rx) {
          Ex.setShed((xx => {
            const px = tx.shedMemory("joinReserve" !== xx && "gcPressure" !== xx);
            return null !== px && (null === JF || px < JF) && (JF = px, (0, JZ.m)((0, TZ.d)((0, IZ.r)(px), (0, TZ.j)()))), px
          }), ((xx, px, gx) => {
            1 === px ? (0, qZ.reportMemoryShed)(xx, gx, cF) : console.warn(`${Wb} wasm memory: shed again (${xx}): shed ${px}`, gx.wasmMemoryShed)
          }), (() => tx.addDistanceInUse()));
          const xx = (0, xZ.U)(Qx);
          Ex.setFootprint(new Pb.e(mx, {
            storedChunks: () => Kx.Zbx(),
            gpuBytes: () => {
              var px;
              return null !== (px = null === xx || void 0 === xx ? void 0 : xx.Pbx()) && void 0 !== px ? px : 0
            },
            jsHeapBytes: Pb.k,
            jsHeapFloorBytes: (0, Pb.j)((0, XZ.d)())
          })), (0, yZ.j)("wasm", Ex, (() => {
            IF.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          yF === Ex && (Ex.refreshStats(), xa(Ex))
        })), document.addEventListener("visibilitychange", Cs), window.addEventListener("pagehide", Hs), window.addEventListener("pagehide", Ys), window.addEventListener("pagehide", qs), !1;
        const [jx, Rx] = (0, oZ.c)();
        lz = (0, TZ.m)((xx => {
          const px = (0, TZ.s)(xx, (0, TZ.j)());
          return tx.setChunkAddDistance(px.horizontal, px.vertical)
        }), {
          horizontal: jx,
          vertical: Rx
        }), tx.setAmbientOcclusion(!0 !== Ng.e.getItem("disableAmbientOcclusion")), tx.setPoseLod(!0 !== Ng.e.getItem(yp.K)), tx.setDebugLog(tg.S.Look, !0), tx.setDebugLog(tg.S.CameraSet, !0), (0, bb.startLookDebug)("wasm", {
          look: () => tx.takeDebugLog(tg.S.Look),
          cameraSets: () => tx.takeDebugLog(tg.S.CameraSet)
        }), (0, RZ.k)("remesh") && (tx.setDebugLog(tg.S.Remesh, !0), Ax = () => tx.takeDebugLog(tg.S.Remesh), sb = new kb((0, Fb.n)(), Ax));
        var Ax;
        const xp = function(xx, px, gx, Zx) {
          const Px = new JP,
            Ux = xx => Ng.e.getItem(xx);
          Px.sync(Ux, px), (0, kg.R)();
          const bx = (0, fx.n)("customBindingsChanged", (() => {
            Px.sync(Ux, px)
          }));
          (0, VZ.r)(px);
          const Fx = new Set,
            zx = (0, Gx.A)((() => {
              var xx;
              Fx.size > 0 && tP() && !0 === (null === (xx = (0, Sx.f)()) || void 0 === xx ? void 0 : xx.localPlayerAlive()) && fx.m.Ak("usedKeyboard")
            })),
            kx = LP.d.heldSizer((() => (0, Tg.m)(xx))),
            sx = nP(xx, px, {
              prevents: xx => Px.prevents(xx) && !(0, MZ.J)(),
              keyPressed: xx => {
                Px.moves(xx) && (Fx.add(xx), tP() ? fx.m.Ak("usedKeyboard") : OZ.j && (0, ap.k)(ap.e.get("gameState")) && !(0, MZ.u)() && fx.m.Ak(Nx.E))
              },
              keyReleased: xx => {
                Fx.delete(xx)
              },
              keysReleased: () => {
                Fx.clear()
              },
              resized: () => {
                KP.i.measure(xx.getBoundingClientRect()), (0, TP.k)()
              },
              sizeCanvas: kx,
              watchRenderScale: px => {
                const gx = (0, Tg.o)(xx, px),
                  Zx = LP.d.onRelease(px),
                  Px = oP.d.onRelease(px);
                return () => {
                  gx(), Zx(), Px()
                }
              },
              coverHeld: () => oP.d.isHeld(),
              touchStarting: () => {
                KP.i.measure(xx.getBoundingClientRect())
              },
              viewShown: gx,
              touchUiShown: () => ap.e.get("isTouchScreen"),
              ctrlCombosAreGames: tP,
              inspect: (xx, px, gx) => {
                Px.checks(px, gx) && Zx(xx)
              },
              canLock: () => lP(xx)
            }),
            ax = (0, fZ.b)(px);
          return () => {
            bx(), zx(), (0, VZ.r)(null), ax(), sx()
          }
        }(dx, ((xx, px, gx, Zx, Px) => {
          pa(tx, (() => {
            tx.rings.input.writeRecord(xx, px, gx, Zx, Px)
          })), !ff && (0, SP.h)(xx, Px) && (0, SP.d)((() => {
            aF !== tx || Oz || tx.isStopped || !Qs() || hs(tx, !1, "budget", !1)
          }))
        }), (() => Kz), (xx => {
          var px;
          null === (px = WF) || void 0 === px || px.onEvent(xx)
        }));
        if (tx.isStopped) return xp(), null;
        TF = xp;
        const pp = () => !tx.isStopped && !tz;
        if (tx.isStopped) return null;
        (0, Dp.W)((() => {
          "call" === (0, Dp.m)() && tx.crash(gZ.w, (0, Dp.k)())
        }));
        const gp = (0, gZ.S)(tx.rings.worker, (() => {
          hs(tx, !1, document.hidden ? "all" : "budget")
        }));
        CF = function(xx, px, gx) {
          return ga().then((xx => {
            let {
              prefetchWorldgenWorker: px
            } = xx;
            px()
          }), (() => {})), new cb({
            module: (0, Dp.s)(),
            decodeSettings: xx => {
              const px = (0, Sx.p)();
              if (null === px) throw new Error("no game code to decode the world-gen seed with");
              return px.decodeMapSettings(xx)
            },
            loadWorker: Za,
            onMapWithoutWorldgen: () => {
              Pa((xx => {
                let {
                  stopWorldgenWorkerPrefetch: px
                } = xx;
                px()
              }))
            },
            onLoadFailed: xx => {
              (0, qZ.reportWorldgenLoadFailure)(xx, cF)
            },
            onWorkerLost: (xx, px) => {
              !async function(xx, px, gx) {
                const Zx = xx === Nb || xx.startsWith(lb);
                if (!Zx || px) return void gx.Fs(Zx);
                const Px = () => {
                  gx.Fs(!0)
                };
                let Ux;
                try {
                  Ux = await gx.scriptUrl()
                } catch {
                  return void Px()
                }
                await gx.staleOr({
                  site: gZ.H,
                  error: new Error(`a world-gen worker's load failed (${xx}): ${Ux}`),
                  urls: [Ux]
                }, Px)
              }(xx, px, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: xx
                  } = await ga();
                  return xx()
                },
                staleOr: (xx, px) => za(xx, px, {
                  stillWanted: gx
                }),
                Fs: px => {
                  (0, qZ.reportWorldgenWorkerLost)(xx, px, cF, {
                    build: (0, mP.i)(),
                    ageMs: (0, CZ.z)()
                  })
                }
              })
            },
            onStartTimeout: xx => {
              (0, qZ.reportWorkerStartTimeout)(gZ.H, xx, cF)
            },
            onGaveUp: xx => {
              (0, qZ.reportWorldgenGaveUp)(xx, cF)
            },
            onMemoryStats: xx => {
              var px;
              null === (px = yF) || void 0 === px || px.noteWorldgen(xx)
            },
            onMemoryGone: () => {
              var xx;
              null === (xx = yF) || void 0 === xx || xx.worldgenGone()
            },
            write: (gx, Zx, Px, Ux, bx) => {
              pa(xx, (() => {
                xx.rings.worker.writeWorkerRecord(gx, Zx, Px, 0, Ux, bx) || xx.crash(gZ.H, `a world-gen record of kind ${Zx} did not fit the worker-in ring`)
              })), px()
            }
          })
        }(tx, gp, pp), XF = function(xx, px) {
          return new sU({
            module: (0, Dp.s)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: xx
              }, px] = await Promise.all([gx.e(54).then((() => gx(58066))), Promise.resolve().then((() => gx(110))).then((xx => {
                let {
                  isMobile: px
                } = xx;
                return px()
              }), (() => !1))]);
              return {
                create: xx,
                count: (0, gg.e)(px),
                maxKeptLightStates: px || (0, pg.h)() ? 1 : void 0
              }
            },
            write: (gx, Zx, Px, Ux, bx, Fx) => {
              (0, TP.i)(), pa(xx, (() => {
                xx.rings.worker.writeWorkerRecord(gx, Zx, Px, Ux, bx, Fx) || xx.crash(gZ.r, `a meshing record of kind ${Zx} did not fit the worker-in ring`)
              })), px()
            },
            onWorkerLost: xx => {
              (0, qZ.reportWorkerLost)(gZ.r, xx, cF)
            },
            onLightFault: (xx, px) => {
              (0, qZ.reportLightFault)(xx, px, cF)
            },
            onStartTimeout: xx => {
              (0, qZ.reportWorkerStartTimeout)(gZ.r, xx, cF)
            },
            onMemoryStats: (xx, px) => {
              var gx;
              null === (gx = yF) || void 0 === gx || gx.noteMeshWorker(xx, px)
            },
            onMemoryGone: xx => {
              var px;
              null === (px = yF) || void 0 === px || px.meshWorkerGone(xx)
            },
            fail: (px, gx) => {
              const Zx = () => {
                xx.crash(gZ.r, void 0 === gx ? px : new Error(px, {
                  cause: gx
                }))
              };
              void 0 !== gx ? za({
                site: gZ.r,
                error: gx
              }, Zx) : Zx()
            }
          })
        }(tx, gp), Ik();
        const Zp = (0, HU.s)(Rp.clientSideServerUrls.staticUrl, {
            onTableFailed: xx => {
              za({
                site: qZ.MODEL_FEED_SITE,
                error: xx
              }, (() => {}), {
                stillWanted: pp
              })
            },
            packUrl: xx => {
              var px, gx;
              return null !== (px = null === (gx = Zs()) || void 0 === gx ? void 0 : gx.modelUrl(xx)) && void 0 !== px ? px : null
            }
          }),
          Pp = function(xx, px, gx) {
            const Zx = gx => {
              var Zx, Px;
              return null !== (Zx = null === (Px = px()) || void 0 === Px ? void 0 : Px.drawnUrl(gx)) && void 0 !== Zx ? Zx : xx.url(gx)
            };
            return (0, TU.k)((0, IU.n)(Zx), gx)
          }(Zp, (() => OF), Zs),
          Up = new IU.e(Pp, (xx => {
            console.warn(`${Wb} image ${xx.key.kind}:${xx.key.index}:${xx.key.word} failed`, xx.error)
          }));
        uF = Up, iF = new nU(tx, Pp, ((xx, px) => {
          void 0 === px ? console.warn(`${Wb} ${xx}`) : Us(xx, px)
        }));
        const bp = new LU.h(Zp, function(xx, px) {
          let Zx = !1,
            Px = null,
            Ux = null;
          const bx = {
              onUnavailable: (gx, Zx) => {
                Ux ??= za({
                  site: qZ.MODEL_POOL_SITE,
                  error: gx,
                  urls: Zx
                }, (() => {
                  (0, qZ.reportModelPoolFailure)(gx, xx)
                }), {
                  stillWanted: px
                })
              },
              onWorkerLost: px => {
                (0, qZ.reportWorkerLost)(qZ.MODEL_POOL_SITE, px, xx)
              },
              onModuleRetry: (px, gx) => {
                (0, qZ.reportModelsModuleRetry)(px, gx, xx)
              }
            },
            Fx = gx.e(56).then((() => gx(58074))).then((xx => {
              let {
                pageModelPool: px
              } = xx;
              if (Zx) return null;
              const gx = px(bx);
              return Px = gx.unlisten, VF = gx.pool, Ik(), gx.pool
            }), (xx => (Zx || bx.onUnavailable(xx, void 0), null)));
          return MF = () => {
            var xx;
            Zx = !0, null === (xx = Px) || void 0 === xx || xx(), VF = null
          }, (xx, px) => Fx.then((gx => {
            var Zx;
            return null !== (Zx = null === gx || void 0 === gx ? void 0 : gx.build(xx, px)) && void 0 !== Zx ? Zx : (0, BU.p)(xx, "the model workers did not load")
          })).then((xx => null !== Ux && (0, BU.j)(xx) ? Ux.then((() => xx)) : xx))
        }(Wx, pp), (xx => {
          xx.startup ? (Vs(), za({
            site: qZ.MODEL_FEED_SITE,
            error: xx.error,
            urls: "" === xx.url ? void 0 : [xx.url]
          }, (() => {
            (0, qZ.reportModelFailure)(xx, Wx)
          }))) : (0, qZ.reportModelFailure)(xx, Wx)
        }), {
          onWritten: (xx, px) => {
            Up.glbWritten(xx, px)
          },
          onTaken: (xx, px) => {
            Up.glbTaken(xx, px)
          },
          onPackFileFailed: (xx, px) => {
            console.warn(`${Wb} the texture pack's model file ${xx} failed: the shipped one loads`, px)
          }
        });
        OF = bp;
        const Fp = new YU.f(tx);
        lF = Fp, Fp.swap((xx => {
          const px = () => {
            (0, qZ.reportTerrainTextureFailure)(xx, Wx)
          };
          if (Iz) return void px();
          const gx = () => !Iz,
            Zx = null === xx.url ? void 0 : [xx.url];
          za({
            site: gZ.E,
            error: xx.error,
            urls: Zx
          }, px, {
            stillWanted: gx
          })
        })).then((xx => {
          null !== xx && (xx || tx.isStopped || console.warn(`${Wb} the core refused the terrain textures: terrain draws untextured`), AF(tx))
        }));
        const fp = new Kg(tx, ((xx, px) => {
          console.warn(`${Wb} ${xx}`, ...void 0 === px ? [] : [px])
        }));
        fp.feed(), null !== lx && function(xx, px, Zx, Px, Ux, bx) {
          let Fx = null,
            zx = null,
            kx = !1;
          const sx = {
            textures: null,
            stop: () => {
              var xx, px;
              kx = !0, null === (xx = zx) || void 0 === xx || xx(), null === (px = Fx) || void 0 === px || px(), CU.b.setSettled(null), null !== vF && Ez.clear(vF)
            }
          };
          NF = sx, zx = bs().follow((zx => {
            null !== zx && Promise.all([gx.e(259), gx.e(59)]).then((() => gx(58027))).then((gx => {
              let {
                PackTextures: ax
              } = gx;
              if (kx || xx.isStopped) return;
              const wx = new ax({
                feed: zx,
                terrain: px,
                backend: Zx,
                stopped: () => xx.isStopped,
                landed: () => {
                  AF(xx)
                },
                packSwapped: () => {
                  (0, TU.i)(Px), bx.feed((() => async function(xx) {
                    const px = null === xx ? null : await xx.averageColours;
                    return null === px ? Wg() : Qg(px)
                  }(wx.assets))), (0, oU.k)(wx.files()), Ux.refresh().then((xx => {
                    null !== xx && console.info(`${Wb} texture pack models: ${xx.resent} of ${xx.delivered} files written again, ${xx.refetched} refetched`)
                  }))
                },
                settled: (xx, px, gx) => {
                  var Zx;
                  (CU.b.setSettled({
                    state: xx,
                    files: px
                  }), function(xx, px, gx) {
                    const Zx = null === xx.gameSource && (0, hZ.i)(xx.pack);
                    if (null === px) return;
                    const Px = (0, YZ.i)(px.error),
                      Ux = Zx ? "settings" : px.source;
                    fx.m.Ak(YZ.d, {
                      failure: Px,
                      source: Ux,
                      pack: nZ(xx)
                    }), (0, qZ.reportTexturePackKeptOut)(Ux, Px, px.error, gx)
                  }(xx, gx, cF), null === gx) && function(xx) {
                    const px = vF;
                    null !== px && Ez.apply(px, xx).then((px => {
                      px && xx && console.info(`${Wb} the texture pack's animations are in (${Object.keys(xx).length} files)`)
                    }))
                  }(null === (Zx = xx.pack) || void 0 === Zx ? void 0 : Zx.animations)
                },
                settling: () => {
                  CU.b.setSettled(null)
                },
                warn: Us,
                maxTextureSize: () => Promise.resolve((0, xZ.mb)(document.createElement("canvas")))
              });
              sx.textures = wx, Fx = wx.start()
            }), (xx => {
              console.warn(`${Wb} the texture pack's terrain didn't load: the built atlas stays`, xx)
            }))
          }))
        }(tx, Fp, lx, Up, bp, fp);
        const zp = () => {
            tx.setTextureLayers("")
          },
          wp = xx => {
            (jp ??= gx.e(74).then((() => gx(58081))).then((xx => {
              let {
                TEXTURE_NAMES: px
              } = xx;
              return px
            }), (xx => {
              throw jp = null, xx
            })), jp).then((xx => {
              tx.setTextureLayers(xx) || tx.isStopped || (console.warn(`${Wb} the core refused the texture names: textured Boxes draw textureNotFound`), zp())
            }), (px => {
              if (tx.isStopped) return;
              const [gx, ...Zx] = xx;
              void 0 === gx ? za({
                site: qZ.TEXTURE_NAMES_SITE,
                error: px
              }, (() => {
                console.warn(`${Wb} the texture names didn't load, so textured Boxes draw textureNotFound`, px), zp()
              }), {
                stillWanted: pp
              }) : setTimeout((() => {
                wp(Zx)
              }), gx)
            }))
          };
        if (wp(pF), null !== lx && !await async function(xx, px, gx, Zx, Ux, bx) {
            var Fx;
            const fx = (0, xZ.U)(gx);
            if (null === fx) return xx.crash(Ob, new Error(`this ${Zx} build has no openRenderer`)), !1;
            let zx;
            Af = fx;
            try {
              var kx, sx, ax, wx;
              const Px = null !== (kx = null === (sx = kF) || void 0 === sx ? void 0 : sx.pagePreviews()) && void 0 !== kx ? kx : null,
                Fx = null !== (ax = null === (wx = kF) || void 0 === wx ? void 0 : wx.previewModule(gx)) && void 0 !== ax ? ax : null;
              if (null === Px || null === Fx) {
                null === Px || void 0 === Px || Px.endSession(!1), zx = (0, Tg.g)().sampleCount, await (0, xZ.d)(px, fx, bx, ps, zx, await Ux), bg.c.noteOpened();
                const xx = (0, xZ.i)(gx);
                null === xx && console.warn(`${Wb} this ${Zx} build has no image registry: sky and model images won't show`), (0, dU.i)(xx)
              } else {
                (0, KU.b)() && await (0, sp.j)();
                const gx = (0, KU.E)();
                if (null !== gx) {
                  const px = (0, pZ.l)(fx),
                    Zx = `${gx.why}${void 0===px?"":` (${px.message})`}`;
                  return xx.crash(qZ.RENDER_RELOAD_SITE, gx.webgpu ? new Error(Zx) : new qZ.GraphicsLostError(Zx)), !1
                }
                zx = await Px.bindSession(Fx, px, (async xx => (0, xZ.y)(fx, Ob, bx, xx, ps, await Ux)))
              }
            } catch (Px) {
              return xx.crash(Ob, Px), !1
            }(function(xx, px) {
              const gx = xx,
                {
                  requestCapture: Zx,
                  takeCapture: Px
                } = gx;
              if ("function" !== typeof Zx || "function" !== typeof Px) return;
              const Ux = {
                request() {
                  Zx.call(gx, px)
                },
                take() {
                  var xx;
                  return null !== (xx = Px.call(gx)) && void 0 !== xx ? xx : null
                }
              };
              window[RU] = Ux
            })(px, zx), Fz = zx, Ef = !0;
            const Nx = performance.now();
            return Rf.boundAtMs = null !== (Fx = (0, KU.F)()) && void 0 !== Fx ? Fx : Nx, Rf.indirectHangs = (0, KU.x)(), Rf.restoresSkipped = (0, KU.J)(), console.info(`${Wb} ${Zx} renderer bound at ${Math.round(Nx)} ms`), !xx.isStopped
          }(tx, Kx, Qx, lx, cx, Yx)) return null;
        null !== lx && null !== hx && (kz = new sP(hx, Yx !== dx, {
          runMid: xx => Oz || ff ? tg.Xb.Refused : tx.renderMid(xx),
          midRefusal: xx => Oz || ff ? gf : tx.midRefusal(xx),
          inGame: () => Kz && Ds() && Ns()
        }));
        if (null !== lx) {
          var Np, lp, Ip;
          (0, Wp.J)(lx);
          const xx = function(xx, px, gx) {
            return {
              canvas: px,
              maxTextureSize: DU,
              qs: gx,
              resize: (xx, px, gx) => {
                (0, VZ.B)(tg.Cb.Resize, 0, xx / gx, px / gx, (0, VZ.m)(gx))
              },
              restoreSize: () => {
                const px = (0, Tg.m)(xx);
                null !== px && (0, VZ.B)(tg.Cb.Resize, 0, px.cssWidth, px.cssHeight, (0, VZ.m)(px.renderScale))
              },
              onFrameDrawn: xx => (JU.add(xx), () => {
                JU.delete(xx)
              })
            }
          }(dx, Yx, (() => !tx.isStopped && Ds()));
          jf = xx, gx.e(240).then((() => gx(36796))).then((px => {
            let {
              devTools: gx
            } = px;
            tx.isStopped || gx.setHost(function(xx) {
              return {
                tools: QU,
                async downloadScene(px, gx) {
                  let {
                    width: Zx,
                    height: Px,
                    colouring: Ux
                  } = gx;
                  "screenshot" === px && null === Ux ? await (0, yU.h)(xx, Zx, Px) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (px, gx, Zx) => (0, yU.d)(xx, px, gx, Zx),
                snapshotNextFrame: () => (0, yU.l)(xx)
              }
            }(xx))
          }), (xx => {
            console.warn(`${Wb} the developer tools didn't load: no captures this session`, xx)
          }));
          const px = "webgpu" === lx && null !== (Np = null === wx || void 0 === wx || null === (lp = wx.adapter) || void 0 === lp ? void 0 : lp.vendor) && void 0 !== Np ? Np : null;
          fz = {
            backend: lx,
            canvas: Yx,
            element: dx,
            fallbackReason: null !== (Ip = null === wx || void 0 === wx ? void 0 : wx.reason) && void 0 !== Ip ? Ip : null,
            adapterVendor: px
          }, as();
          try {
            (0, TP.t)(lx, Yx, px)
          } catch (Px) {
            (0, TP.u)(), console.error(`${Wb} the quality steps didn't start`, Px)
          }
        }
        const {
          storagePullBreaks: cp,
          splitPassBreaks: vp
        } = await cx;
        vp && console.warn(`${Wb} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const dp = function(xx, px, gx) {
          var Zx;
          const Px = null !== (Zx = null === xx || void 0 === xx ? void 0 : xx.reason) && void 0 !== Zx ? Zx : "none";
          return AU.has(Px) ? {
            messageKey: px ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === Px && "override" === (null === xx || void 0 === xx ? void 0 : xx.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: xb.has(Px) && !gx ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(wx, (0, Fg.i)(), (0, zg.e)());
        if ((0, RZ.k)("webgpuloss")) {
          var Yp, qp;
          const xx = {
            backend: lx,
            reason: null !== (Yp = null === wx || void 0 === wx ? void 0 : wx.reason) && void 0 !== Yp ? Yp : null,
            source: null !== (qp = null === wx || void 0 === wx ? void 0 : wx.source) && void 0 !== qp ? qp : null,
            storagePullBreaks: cp,
            noWebGpu: dp.messageKey
          };
          (0, Ub.b)((px => {
            px.noteWasmPick(xx)
          }))
        }
        const op = "webgpu" === lx;
        if (mF = (0, kp.d)(op ? tx : null, op && null !== (Fx = null === (zx = kF) || void 0 === zx ? void 0 : zx.pagePreviews().LN) && void 0 !== Fx ? Fx : null, dp, Us), Oz) return null;
        if (Ex.reserveAtJoin((0, NU.l)(null !== Mx && void 0 !== Mx ? Mx : IZ.h)), tx.isStopped) return null;
        const Lp = function() {
            const xx = (0, EU.d)();
            return null === xx ? null : new jU(xx)
          }(),
          Tp = xx => {
            var px, gx;
            if (Pf = performance.now(), Uf = !1, null !== Lp && void 0 !== Lp && Lp.skips(xx, Ns())) requestAnimationFrame(Tp);
            else {
              if (null === (px = kz) || void 0 === px || px.animationFrame(xx), null !== zz) try {
                zz.animationFrame(xx)
              } catch (Px) {
                ls(Px)
              }
              if (function(xx, px) {
                  return px && !Oz && !ff && Qs() && Ds() && xx.framePaces(performance.now())
                }(tx, Kz)) {
                var Zx;
                if (oz.animationFrame(Pf, "paced", Kz), tx.writePendingInput(), (0, Gx.f)(xx, ns), ws(!1, xx), null !== zz) try {
                  zz.framePaced()
                } catch (Px) {
                  ls(Px)
                }
                return null === (Zx = kz) || void 0 === Zx || Zx.afterAnimationFrame(xx, "paced", Pf), void requestAnimationFrame(Tp)
              }
              hs(tx, Kz, "budget") && (oz.animationFrame(Pf, tx.lastFrameKind, Kz), (0, sg.g)(tx.lastFrameKind) && Ds() && (0, Gx.f)(xx, ns), ws(Kz && Bz, xx), ez.frame(tx.lastFrameKind, Kz && Ds(), xx), Dz.frame(tx.lastFrameKind, Kz && Ds()), (0, sg.b)(tx.lastFrameKind) && Fg.C.drew(), us(tx), Ex.afterFrame(), null === (gx = kz) || void 0 === gx || gx.afterAnimationFrame(xx, tx.lastFrameKind, Pf), requestAnimationFrame(Tp))
            }
          },
          Hp = () => {
            requestAnimationFrame(Tp), tx.warmBeforeJoin((0, EP.d)(null), gZ.n.Home)
          };
        ! function(xx, px) {
          return function(xx, px, gx) {
            return "after_answer" === gx && xx && "webgpu" !== px
          }(xx, px, mp.e.wasm_boot_after_matchmake_v1)
        }(Qz, lx) ? Hp(): (0, rp.d)(ZF).then((() => {
          Oz || tx.isStopped || Hp()
        }));
        return function(xx) {
          if (xx.has("inputLog") && (0, QP.j)((xx => {
              let {
                action: px,
                down: gx,
                press: Zx
              } = xx;
              console.info(`${WP} input ${px} ${gx?"down":"up"} press ${Zx} at ${performance.now().toFixed(1)}`)
            })), xx.has("inputDump")) {
            const xx = [];
            OP = xx, Object.assign(window, {
              bloxdInputDump: () => xx.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), KF = function(xx) {
          let px = null;
          const gx = () => {
              null !== px && (clearInterval(px), px = null)
            },
            Zx = () => {
              document.hidden ? px ??= setInterval((() => {
                Fa(xx) || gx()
              }), xF) : gx()
            };
          return document.addEventListener("visibilitychange", Zx), Zx(), () => {
            gx(), document.removeEventListener("visibilitychange", Zx)
          }
        }(tx), tx
      }(px).then((xx => {
        var px;
        (Zx(cF), hF(null !== xx), null !== xx && (hx = performance.now()), YF(xx), null === xx) ? null === (px = kF) || void 0 === px || px.pagePreviews().endSession(null === (0, Dp.m)()): RF("booted")
      }), (xx => {
        Zx(cF), hF(!1), YF(null), Ms({
          site: Vb,
          error: xx,
          header: null
        }, cF)
      }))
    }

    function mz() {
      const xx = vF;
      null !== xx && Mz().then((px => {
        let {
          pageBuiltInAnimationPack: gx
        } = px;
        gx().provide(xx)
      }), (xx => {
        console.warn(`${Wb} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, xx)
      }))
    }
    const Ez = new class {
      constructor(xx) {
        this.deps = xx, this.latest = 0, this.vk = null
      }
      apply(xx, px) {
        return this.load(xx, px, 0)
      }
      async load(xx, px, gx) {
        var Zx;
        const Px = ++this.latest,
          Ux = this.deps.compiler;
        if (void 0 === px || null === px || "object" !== typeof px || 0 === Object.keys(px).length || null === Ux) return this.drop(xx), !1;
        if ((null === (Zx = this.vk) || void 0 === Zx ? void 0 : Zx.module) === xx && (0, mg.qe)(this.vk.files, px)) return !1;
        try {
          const [gx, Zx] = await Promise.all([Ux(), this.deps.builtIns()]);
          if (Px !== this.latest) return !1;
          const bx = await gx(px, Ag, {
            builtIns: Zx
          });
          if (Px !== this.latest) return !1;
          const Fx = this.call(xx, bx);
          if (void 0 === Fx) throw new Rg("the compiled animations didn't read against the built-in pack");
          return this.vk = {
              module: xx,
              files: px
            },
            function(xx) {
              for (let px = 0; px + 2 < xx.length; px += 3) {
                ("error" === xx[px] ? console.error : console.warn)(`Animation for the texture pack: ${xx[px+1]}: ${xx[px+2]}`)
              }
            }(Fx), !0
        } catch (Fx) {
          var bx;
          if (Px !== this.latest) return !1;
          this.drop(xx), 0 === gx && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Fx);
          const Zx = (null !== (bx = this.deps.retryAfterMs) && void 0 !== bx ? bx : jg)[gx];
          return void 0 === Zx || Fx instanceof Rg || (0, Eg.j)(xx) || setTimeout((() => {
            Px === this.latest && this.load(xx, px, gx + 1)
          }), Zx), !1
        }
      }
      call(xx, px) {
        try {
          return xx.xbx(px)
        } catch (gx) {
          throw (0, Eg.l)(xx, gx), gx
        }
      }
      clear(xx) {
        this.latest++, this.drop(xx)
      }
      drop(xx) {
        const px = this.vk;
        if (this.vk = null, (null === px || void 0 === px ? void 0 : px.module) === xx && !(0, Eg.j)(xx)) try {
          this.call(xx, null)
        } catch {}
      }
    }({
      compiler: Sg.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: xx
        } = await Mz();
        return xx().whenSet()
      },
      warn: Us
    });
    async function jz(xx, px) {
      let Zx = !1;
      await Rz({
        matchmake: async () => {
          const {
            guestJoinTarget: Px,
            guestJoinWithPack: Ux
          } = await gx.e(138).then((() => gx(58e3)));
          return Zx ? Px(xx, px, fs()) : (Zx = !0, Ux(xx, px, (px => zs(xx, px)), fs))
        },
        onFailure: xx => {
          (0, qZ.showJoinFailure)(xx, cF)
        },
        rejoin: dk,
        invalidateTrafficCode: Yk
      })
    }
    async function Rz(xx) {
      let {
        matchmake: px,
        onFailure: gx,
        rejoin: Px,
        invalidateTrafficCode: Ux,
        pageReady: bx,
        signal: Fx
      } = xx;
      const fx = () => !0 === (null === Fx || void 0 === Fx ? void 0 : Fx.aborted);
      let zx;
      const kx = CU.b.rejoinHold();
      hf = null, (0, eZ.f)();
      const sx = (0, CZ.S)("wasm", Rs);
      let ax = !1,
        wx = performance.now();
      try {
        if (!await nF) return {
          kind: "stopped"
        };
        if (fx()) return {
          kind: "Fx"
        };
        Gz().catch((() => {}));
        let xx = await px();
        var lx, Ix;
        if (wx = performance.now(), !fx()) Es(null !== (lx = null === (Ix = xx.target.session) || void 0 === Ix ? void 0 : Ix.gameNameWithVariation) && void 0 !== lx ? lx : null);
        const gx = () => performance.now() - xx.matchedAt <= xx.freshMs,
          Zx = xk(xx.target).catch((() => {}));
        gx() && !fx() && (zx = new UU(xx.target, {
          signal: Fx
        }));
        const Ux = performance.now();
        let kx = () => {};
        fx() || (kx = function(xx, px) {
          yx(), xx || Tx || null !== Lx && "ok" !== Lx || (Tx = !0, (0, Nx.A)("wasm_boot_wait", performance.now(), `${ox}:${px()}:${(0,cx.o)()}`)), Cx++;
          let gx = !1;
          return () => {
            gx || (gx = !0, Cx--)
          }
        }(dF, Jp.k), null === Fx || void 0 === Fx || Fx.addEventListener("abort", kx, {
          once: !0
        }));
        const sx = await qF;
        if (kx(), null === Fx || void 0 === Fx || Fx.removeEventListener("abort", kx), null === sx) return {
          kind: "stopped"
        };
        var Hx;
        if (function(xx) {
            var px, gx;
            if (vx.c.markGameEngineConstructed(), nx) return;
            nx = !0;
            const Zx = Math.max(xx, null !== (px = Yx) && void 0 !== px ? px : xx);
            (0, dx.l)("ready", Math.max(0, (null !== (gx = qx) && void 0 !== gx ? gx : Zx) - Zx) / 1e3)
          }(Ux), fx() || (null !== qx && null !== hx ? (0, Nx.A)("wasm_core_ready", hx) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), xx.target.session && eF(xx.target.session.gameNameWithVariation)), await Zx, !gx() && !fx()) null === (Hx = zx) || void 0 === Hx || Hx.rematched(), xx = await px(), wx = performance.now();
        if (fx()) return {
          kind: "Fx"
        };
        const Bx = await async function(xx) {
          var px, gx, Zx;
          let {
            signal: Px,
            rejoin: Ux = null,
            early: bx,
            pageReady: Fx
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== Px && void 0 !== Px && Px.aborted) throw new DOMException("the join was left", "AbortError");
          const fx = (zx = Kf, kx = performance.now(), null !== zx && kx - zx < iP);
          var zx, kx;
          Kf = null;
          const sx = new AbortController,
            ax = null !== (px = null === (gx = xx.session) || void 0 === gx ? void 0 : gx.gameNameWithVariation) && void 0 !== px ? px : null;
          Es(ax), Pk({
            controller: sx,
            game: ax
          }), Wf = null, null === (Zx = Mf) || void 0 === Zx || Zx.abort(), Mf = null, Sf = !1, uf = null, rf.clear();
          const wx = () => {
            (0, Ap.g)(sx, (0, Ap.d)(Px))
          };
          null === Px || void 0 === Px || Px.addEventListener("abort", wx, {
            once: !0
          });
          try {
            var lx, Ix, cx, vx, dx, Yx, qx;
            const px = await qF;
            if (null === px || px.isStopped || Oz) throw new Error("no core is running to join a game with");
            if (px.warmBeforeJoin((0, EP.d)(null !== (lx = null === (Ix = xx.session) || void 0 === Ix ? void 0 : Ix.gameNameWithVariation) && void 0 !== lx ? lx : null), gZ.n.Play), xx.session && null !== mF) {
              const px = await gk(mF.join(xx.session.gameNameWithVariation), sx.signal);
              if ((0, RZ.k)("webgpuloss")) {
                const gx = xx.session.gameNameWithVariation,
                  Zx = mF.couldntRunInJoinedGame();
                (0, Ub.b)((xx => xx.noteWasmJoin(gx, px, Zx)))
              }
              if (null !== px) throw new kp.c(px)
            } else null !== mF && await gk(mF.joinWithoutGame(), sx.signal);
            const [, , , {
              joinRoom: gx
            }] = await gk(Promise.all([(0, Sx.g)(px), xk(xx), null === Fx || void 0 === Fx ? void 0 : Fx(), Gz()]), sx.signal), Zx = xx.session, Px = Zx ? {
              ...nk,
              attachSocket: px => {
                const gx = Xk(px, xx.endpoint);
                var Px;
                null !== gx && (Lf = {
                  conn: gx,
                  info: Zx
                }, null === (Px = Tf) || void 0 === Px || Px(Zx.playerDbId));
                return gx
              }
            } : nk, zx = await gx(Px, xx, {
              signal: sx.signal,
              early: bx
            }).catch((xx => {
              throw function(xx) {
                if (!(xx instanceof pp.e)) return xx;
                if ("roomError" === xx.stage && null !== uf) return Az(new pp.e(xx.message, xx.stage, xx.code, uf), xx);
                const px = "closed" === xx.stage && null !== tf ? rf.get(tf.conn) : void 0;
                return void 0 === px ? xx : Az(new pp.e(xx.message, xx.stage, px.code, null, xx.socketOpened), xx)
              }(xx)
            }));
            if (qf !== sx) throw zx.leave(), new DOMException("the join was left", "AbortError");
            kk(zx), null === (cx = XF) || void 0 === cx || cx.newGame();
            const kx = function(xx, px) {
              var gx, Zx;
              const {
                session: Px
              } = xx, Ux = void 0 === Px ? xx.joinOptions.lobbyName : Px.lobbyName;
              return {
                endpoint: xx.endpoint,
                game: null !== (gx = null === Px || void 0 === Px ? void 0 : Px.gameNameWithVariation) && void 0 !== gx ? gx : xx.roomName,
                lobby: String(null !== Ux && void 0 !== Ux ? Ux : null),
                sessionId: px,
                postCookies: null !== (Zx = xx.postCookies) && void 0 !== Zx ? Zx : null
              }
            }(xx, zx.seat.sessionId);
            Yf.set(zx, kx), gU(kx);
            const ax = performance.now(),
              wx = {
                conn: zx.conn,
                rejoin: Ux,
                game: null !== (vx = null === (dx = xx.session) || void 0 === dx ? void 0 : dx.gameNameWithVariation) && void 0 !== vx ? vx : "",
                joinedAt: ax,
                rejoinedAt: fx ? ax : null,
                overflow: null
              };
            Cf = wx,
              function(xx, px) {
                Ok();
                const gx = {
                  endpoint: px,
                  roomId: xx.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new wZ({
                    reconnect: (xx, px, Zx) => async function(xx, px, gx, Zx) {
                      const {
                        roomId: Px,
                        roomToken: Ux
                      } = Mk(xx, px), bx = aF;
                      if (null === bx || bx.isStopped || Oz) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: Fx
                      } = await gk(Gz(), gx), fx = {
                        ...nk,
                        attachSocket: px => Hf !== xx || 0 === xx.heldConn ? (px.close(), null) : Xk(px, xx.endpoint, !0)
                      };
                      return Fx(fx, xx.endpoint, Px, Ux, {
                        signal: gx,
                        onAttached: Zx
                      })
                    }(gx, xx, px, Zx),
                    releaseSeat: xx => {
                      !async function(xx, px) {
                        const {
                          roomId: gx,
                          roomToken: Zx
                        } = Mk(xx, px);
                        try {
                          const {
                            leaveHeldSeat: px
                          } = await Gz();
                          await px(xx.endpoint, gx, Zx)
                        } catch (Px) {
                          console.warn(`${Wb} the held seat of a game left while it reconnected couldn't be released`, Px)
                        }
                      }(gx, xx)
                    },
                    isLive: () => Hf === gx && null !== Cf && !Oz,
                    bK: xx => {
                      Qf = xx, tk()
                    },
                    onReconnected: xx => {
                      ! function(xx) {
                        const px = df;
                        if (null !== px && px !== xx) {
                          const gx = Yf.get(px);
                          void 0 !== gx && Yf.set(xx, gx), Tz === px && (Tz = xx),
                            function(xx, px) {
                              hg === xx && (hg = px)
                            }(px, xx), px.detach()
                        }
                        kk(xx)
                      }(xx)
                    },
                    onGaveUp: (xx, px) => {
                      ! function(xx, px, gx) {
                        var Zx, Px;
                        console.warn(`${Wb} gave up reconnecting (${gx.reason}, ${gx.attempts} attempts)`, gx.lastError), (0, qZ.reportReconnectGaveUp)(gx, cF);
                        const Ux = null !== (Zx = null === (Px = Cf) || void 0 === Px ? void 0 : Px.rejoin) && void 0 !== Zx ? Zx : null;
                        Vk(xx, "gaveUp"), ak();
                        const bx = {
                          code: xx.dropCode,
                          name: null,
                          reason: Eb,
                          canReconnect: !px,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        hk(bx, px ? null : Ux, !1, {
                          reasonKey: jb,
                          canPlayAgain: px
                        })
                      }(gx, xx, px)
                    }
                  })
                };
                Hf = gx, null !== Bf && Bf.conn === xx.conn && gx.resume.onInitialInfo(Bf)
              }(zx, xx.endpoint), performance.mark(iU.g), null === (Yx = az) || void 0 === Yx || Yx.joined(), null === (qx = wz) || void 0 === qx || qx.joined(), (0, Nx.A)("wasm_joined", ax), px.warmBeforeJoin(new Uint32Array, gZ.n.Joined), setTimeout((() => {
                df === zx && (0, Nx.m)()
              }), 0), mz(), console.info(`${Wb} joined ${xx.roomName} as ${zx.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const hx = Wf;
            Wf = null, null !== hx && lk(wx, hx.mask, hx.frames);
            const nx = rf.get(zx.conn);
            return rf.clear(), void 0 !== nx && (kk(null), qk(zx.conn, nx.code, nx.reason)), zx
          } finally {
            var hx;
            null === Px || void 0 === Px || Px.removeEventListener("abort", wx), qf === sx && zk(df, null), (null === (hx = tf) || void 0 === hx ? void 0 : hx.join) === sx && (tf = null)
          }
        }(xx.target, {
          signal: Fx,
          rejoin: Px(xx.target),
          early: zx,
          pageReady: bx
        });
        return ax = !0, {
          kind: "joined",
          game: Bx
        }
      } catch (ex) {
        if (ex instanceof DOMException && "AbortError" === ex.name || fx()) return {
          kind: "Fx"
        };
        if (Oz) return {
          kind: "stopped"
        };
        if (Sf && (Sf = !1, await Ux().catch((xx => {
            console.warn(`${Wb} the cached traffic code could not be dropped`, xx)
          }))), null === await qF) return {
          kind: "stopped"
        };
        if (ex instanceof kp.c) return gx(ex, performance.now() - wx), {
          kind: "failed",
          error: ex,
          reloading: !1
        };
        const xx = ex instanceof pp.e && ex.code === Zx.d.wasmClientNotAllowed.code,
          px = ex instanceof pp.e && ex.code === Zx.d.outdatedVersion.code,
          Px = () => null === df,
          bx = await za({
            site: qZ.JOIN_SITE,
            error: ex,
            outdated: px
          }, (() => {
            xx && (0, Vp.A)(), gx(ex, performance.now() - wx)
          }), {
            stillWanted: Px
          });
        return {
          kind: "failed",
          error: ex,
          reloading: bx
        }
      } finally {
        var Bx;
        ax || sx.end(), CU.b.releaseHold(kx);
        const xx = null === (Bx = zx) || void 0 === Bx ? void 0 : Bx.release();
        xx && (0, qZ.reportUnusedSeat)(xx, cF)
      }
    }

    function Az(xx, px) {
      return xx.stack = px.stack, xx
    }

    function xk(xx) {
      return xx.session ? BF.forJoin(xx.session.gameNameWithVariation) : Promise.resolve()
    }

    function pk(xx, px) {
      BF.ahead(xx, px)
    }

    function gk(xx, px) {
      return (0, Ap.o)(px), new Promise(((gx, Zx) => {
        const Px = () => {
          Zx((0, Ap.d)(px))
        };
        px.addEventListener("abort", Px, {
          once: !0
        }), xx.then((xx => {
          px.removeEventListener("abort", Px), gx(xx)
        }), (xx => {
          px.removeEventListener("abort", Px), Zx(xx)
        }))
      }))
    }

    function Zk() {
      Pk(null)
    }

    function Pk(xx) {
      var px, gx, Zx, Px;
      (Ts(null === xx ? "left" : "replaced"), null === (px = wz) || void 0 === px || px.left(), function() {
        const xx = Hf;
        null !== xx && Vk(xx, "left")
      }(), null === LF || LF.left) || (LF.left = !0, null === (Px = (0, Sx.f)()) || void 0 === Px || Px.socketLeft(), (0, ax.p)({
        websocketUrl: null
      }));
      qf && (0, Ap.g)(qf, new DOMException("the join was left", "AbortError")), ak(null !== xx), null === (gx = mF) || void 0 === gx || gx.leave();
      const Ux = df;
      null !== xx && CU.b.setGame(xx.game), zk(null, null !== (Zx = null === xx || void 0 === xx ? void 0 : xx.controller) && void 0 !== Zx ? Zx : null), null === Ux || void 0 === Ux || Ux.leave(), null === xx && (Fk = !0, fk()), sk(0), (0, ip.f)()
    }

    function Uk() {
      return null !== aF && 0 !== (aF.headerWord(Og.F.LoadSteps) & Og.U.PlayerBound) && Qs() && !ez.isShown()
    }

    function bk() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const px = performance.now();
      return (0, bZ.j)(xx, px - Of, px - Vf)
    }
    let Fk = !1;

    function fk() {
      const xx = aF;
      !Fk || ff || Kz || (Fk = !1, Oz || null === xx || xx.isStopped || xx.releaseLeftGame())
    }

    function zk(xx, px) {
      null !== px && px !== qf && (Xz = document.hidden), null === xx ? yz.end() : null === df && yz.join(Uk), df = xx, qf = px, Cz.joined(xx), null === df && null === qf || (Fk = !1), null === df && null === qf && CU.b.setGame(void 0)
    }

    function kk(xx) {
      zk(xx, qf)
    }

    function sk(xx) {
      const px = aF;
      return null !== PF && !Oz && null !== px && !px.isStopped && (!!PF(pp.j, 0, (0, pp.C)(xx)) && (sf = !0, 0 === xx || ff || hs(px, !1, "all"), !0))
    }

    function ak() {
      var xx, px;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, CZ.i)();
      const gx = null !== (xx = null === (px = Cf) || void 0 === px ? void 0 : px.overflow) && void 0 !== xx ? xx : null;
      Cf = null, null !== gx && (0, qZ.reportEventOverflow)(gx, cF)
    }

    function wk() {
      null !== df || null !== qf ? Zk() : yk()
    }

    function Nk(xx, px) {
      console.warn(`${Wb} the event buffer refused records in ${px} frames (categories ${xx})`), Oz || (null !== Cf ? lk(Cf, xx, px) : null !== qf && function(xx, px, gx) {
        var Zx;
        const Px = function(xx, px) {
          return null === xx ? "drop" : xx.activated ? "keep" : 0 !== (px & Og.v.NetSession) ? "fail" : "drop"
        }((null === (Zx = tf) || void 0 === Zx ? void 0 : Zx.join) === xx ? tf : null, px);
        "keep" === Px ? Wf = {
          mask: px,
          frames: gx
        } : "fail" === Px && (0, Ap.g)(xx, new Error("the join's net session was lost to an event overflow"))
      }(qf, xx, px))
    }

    function lk(xx, px, gx) {
      const Zx = xx.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      Zx.frames += gx, Zx.acks++, Zx.mask |= px;
      const Px = function(xx, px, gx) {
        if (0 === (xx & Og.v.NetSession)) return "none";
        const Zx = null !== px.rejoinedAt && gx - px.rejoinedAt < rP;
        return null === px.rejoin || Zx ? "fail" : "rejoin"
      }(px, xx, performance.now());
      "none" !== Px && queueMicrotask((() => {
        if (Cf !== xx) return;
        const px = "rejoin" === Px && bk();
        Zx.outcome = px ? "rejoined" : "failed", hk(function(xx, px) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: xx,
            automaticallyReconnect: px,
            requiresRefresh: !1
          }
        }(null !== xx.rejoin, px), xx.rejoin, px), Zk(), px && (Kf = performance.now())
      }))
    }

    function Ik() {
      Qz && function(xx, px) {
        let {
          mesh: gx,
          worldgen: Zx,
          modelPool: Px
        } = xx;
        "landingPage" === px ? (null === gx || void 0 === gx || gx.stopWorkers(), null === Zx || void 0 === Zx || Zx.stopWorker(), null === Px || void 0 === Px || Px.stopWorkers()) : ((0, ap.k)(px) || "inGame" === px) && (null === gx || void 0 === gx || gx.restartWorkers(), null === Px || void 0 === Px || Px.startWorkers())
      }({
        mesh: XF,
        worldgen: CF,
        modelPool: VF
      }, ap.e.get("gameState"))
    }

    function ck(xx) {
      Kz = xx, Wz && vk(Wz, xx), fk()
    }

    function vk(xx, px) {
      xx.style.visibility = px ? "visible" : "hidden"
    }

    function dk(xx) {
      var px;
      const gx = xx.roomName,
        Zx = null !== (px = xx.joinOptions.lobbyName) && void 0 !== px ? px : null;
      return () => {
        jz(gx, Zx)
      }
    }

    function Yk() {
      return gx.e(138).then((() => gx(58e3))).then((xx => {
        let {
          invalidateGuestTrafficCode: px
        } = xx;
        return px()
      })).catch((xx => {
        console.warn(`${Wb} the cached traffic code could not be dropped`, xx)
      }))
    }

    function qk(xx, px, gx) {
      var Px, Ux, bx;
      let Fx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (Oz) return;
      if ((null === (Px = Cf) || void 0 === Px ? void 0 : Px.conn) !== xx) return void(null !== qf && rf.set(xx, {
        code: px,
        reason: gx
      }));
      Ts("lost");
      const fx = (null === (Ux = Tz) || void 0 === Ux ? void 0 : Ux.conn) !== xx,
        {
          rejoin: zx,
          game: kx,
          joinedAt: sx
        } = Cf;
      ak(), Ok();
      const ax = (0, xp.f)(px, (0, jP.f)(xx));
      if (console.info(`${Wb} the game's connection closed with code ${px} (${null!==(bx=ax.name)&&void 0!==bx?bx:"unrecognised"})`), px === Zx.d.gameOrPluginKick.code || Fx || (0, qZ.reportDisconnect)(ax, cF, {
          closeReason: gx,
          sinceJoinedMs: performance.now() - sx,
          game: kx
        }), ax.requiresRefresh) {
        const xx = "outdatedVersion" === ax.name,
          gx = new Error(`the game's connection closed with code ${px}`),
          Zx = () => null === Cf && null === qf;
        return void za({
          site: qZ.JOIN_SITE,
          error: gx,
          outdated: xx
        }, (() => {
          Zx() && hk(ax, null, !1)
        }), {
          stillWanted: Zx
        })
      }
      const wx = ax.canReconnect ? zx : null,
        Nx = null !== wx && (ax.automaticallyReconnect || fx && Xz && "inactivity" === ax.name) && bk(px);
      hk(ax, wx, Nx)
    }

    function hk(xx, px, gx) {
      var Px;
      let Ux = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (tz) return;
      CU.b.unwantedLeave(gx && null !== px && 0 === Gf.size), null === (Px = Mf) || void 0 === Px || Px.abort();
      const bx = new AbortController;
      Mf = bx;
      const Fx = null === px ? null : () => {
        bx.signal.aborted || (bx.abort(), px())
      };
      if (gx && null !== Fx) {
        const px = xx.code === Zx.d.roomOutOfMemory.code;
        Of = performance.now(), px && (Vf = Of);
        const gx = new og.b(bZ.c, (() => {
          Of = performance.now(), px && (Vf = Of), Fx()
        }));
        bx.signal.addEventListener("abort", (() => {
          gx.stop()
        }))
      }
      const fx = {
        code: xx.code,
        name: xx.name,
        reason: xx.reason,
        reasonKey: Ux.reasonKey,
        reconnect: Fx,
        reconnecting: gx,
        requiresRefresh: xx.requiresRefresh,
        canPlayAgain: Ux.canPlayAgain
      };
      if (Gf.size > 0)
        for (const Zx of [...Gf]) try {
          Zx(fx)
        } catch (zx) {
          console.error(`${Wb} an unwanted-leave listener threw`, zx)
        } else Cp((0, np.j)(xx, null !== Fx, gx), bx.signal).then((px => {
          px && (null !== Fx ? Fx() : xx.requiresRefresh && (0, sp.h)())
        }))
    }
    const nk = {
      attachSocket: xx => Xk(xx),
      onConnection: xx => (mf.add(xx), () => {
        mf.delete(xx)
      }),
      sendRaw: (xx, px) => {
        const gx = LF;
        return null !== gx && gx.conn === xx && ts(gx, px)
      },
      leaveRoom: sk,
      closeSocket: xx => {
        var px;
        (null === (px = LF) || void 0 === px ? void 0 : px.conn) === xx && yk()
      },
      flushNet: Dk
    };

    function Lk(xx) {
      var px;
      let {
        aux: gx,
        payload: Zx
      } = xx;
      null === (px = aF) || void 0 === px || px.queueOptions(gx, Zx)
    }

    function Tk(xx, px) {
      Lk(function(xx, px) {
        return SU = xx ? {
          preventMovement: px
        } : null, xx ? uU(px) : {
          aux: tg.qc.AdEnd,
          payload: GU
        }
      }(xx, px))
    }

    function Ck(xx) {
      var px;
      lf = xx, null === (px = aF) || void 0 === px || px.setUiPrefs(xx)
    }

    function Hk(xx, px) {
      IF.setMaster(xx, px)
    }

    function Bk(xx) {
      var px;
      If = xx, null === (px = aF) || void 0 === px || px.setEnvPrefs(xx)
    }

    function ek(xx) {
      var px;
      vf = xx, null === (px = aF) || void 0 === px || px.setLookPrefs(xx)
    }

    function Xk(xx) {
      var px;
      let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(xx.url).origin,
        Zx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (xx.readyState === WebSocket.CLOSING || xx.readyState === WebSocket.CLOSED) return console.warn(`${Wb} a closing or closed socket can't be attached`), null;
      const Px = aF;
      if (!Px || Px.isStopped) return console.warn(`${Wb} no core is running to attach a socket to`), xx.close(), null;
      if (null === (0, Sx.f)()) return console.warn(`${Wb} the game has not started to attach a socket to`), xx.close(), null;
      if (xf > tg.A) return console.warn(`${Wb} this core has attached all the sockets it can; reload to play on`), xx.close(), null;
      if (sf && !ff && (hs(Px, !1, "all"), Px.isStopped || Oz)) return xx.close(), null;
      yk();
      const Ux = xf++;
      if (!ik(Px, "open", Ux, Zx ? tg.oc.Resume : 0)) return xx.close(), null;
      Zx || Sp.d.reset(), tf = null === qf ? null : {
        join: qf,
        conn: Ux,
        activated: !1
      }, xx.binaryType = "arraybuffer";
      const bx = new NZ.d((() => {
          ! function(xx, px) {
            if (LF !== px || xx.isStopped || null === Kk(px, rb)) return;
            px.detach(), LF = null, Qk(xx, px, rb, "", !0), px.ws.close()
          }(Px, Fx)
        })),
        Fx = {
          ws: xx,
          conn: Ux,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: Zx,
          token: null,
          detach: () => {
            bx.dispose(), xx.removeEventListener("message", fx), xx.removeEventListener("open", zx), xx.removeEventListener("close", kx)
          }
        },
        fx = xx => {
          if (xx.data instanceof ArrayBuffer) {
            var px;
            const gx = new Uint8Array(xx.data);
            bx.heard(), Fx.token = null !== (px = (0, lZ.b)(gx)) && void 0 !== px ? px : Fx.token,
              function(xx, px, gx) {
                pa(xx, (() => {
                  xx.rings.net.writeFrame(px, gx) || xx.crash(gZ.t, `a socket frame of ${gx.byteLength} bytes did not fit the net-in ring`)
                }));
                const Zx = xx.rings.net.cursor >= ib;
                !ba() && (Zx || xx.netWrittenSinceFrame >= ub) && hs(xx, !1, document.hidden ? "all" : "budget");
                fa(xx)
              }(Px, Ux, gx)
          }
        },
        zx = () => {
          Zx || (0, Nx.A)("wasm_socket_open", performance.now());
          for (const px of Fx.pending.splice(0)) xx.send(px);
          Fx.pendingBytes = 0
        },
        kx = xx => {
          if (LF === Fx && Px.rings.net.cursor > 0 && hs(Px, !1, "all"), LF === Fx) {
            if (Fx.detach(), LF = null, Qk(Px, Fx, xx.code, xx.reason) || Jk(Px, Fx)) return;
            ik(Px, "close", Ux), Wk(Ux, Fx.left), qk(Ux, xx.code, xx.reason)
          }
        };
      return xx.addEventListener("message", fx), xx.addEventListener("open", zx), xx.addEventListener("close", kx), LF = Fx, null === (px = (0, Sx.f)()) || void 0 === px || px.socketAttached(Ux), (0, ax.p)({
        websocketUrl: gx
      }), Ux
    }

    function yk() {
      const xx = LF;
      if (!xx) return;
      const px = aF,
        gx = xx.resume;
      gx && (Dk(), LF !== xx) || (LF = null, xx.detach(), xx.ws.close(), null !== px && (Jk(px, xx) || gx && Qk(px, xx, mb)) || (null !== px && ik(px, "close", xx.conn), Wk(xx.conn, xx.left)))
    }

    function Dk() {
      const xx = aF;
      null !== xx && !xx.isStopped && !Oz && !ff && xx.rings.net.cursor > 0 && hs(xx, !1, "all")
    }

    function Jk(xx, px) {
      var gx;
      if (!px.resume) return !1;
      const Zx = Hf;
      return null !== Zx && null !== px.token && "" !== px.token && (Zx.pendingHold = {
        conn: px.conn,
        token: `${Zx.roomId}:${px.token}`
      }), ik(xx, "close", px.conn), null === (gx = (0, Sx.f)()) || void 0 === gx || gx.socketDetached(px.conn), !0
    }

    function Qk(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Ux = Kk(px, gx);
      if (null === Ux) return !1;
      const {
        vk: bx,
        token: Fx,
        game: fx,
        joinedAt: zx
      } = Ux;
      if (!ik(xx, "close", px.conn, tg.F.Held)) return !0;
      console.warn(`${Wb} the game's connection ${Px?"went silent":`dropped with code ${gx}`}, holding it`);
      const kx = {
        closeReason: Zx,
        sinceJoinedMs: performance.now() - zx,
        game: fx
      };
      return (0, qZ.reportDisconnect)((0, xp.f)(gx), cF, kx, Px ? "silent" : void 0), bx.heldConn = px.conn, bx.dropCode = gx, bx.pendingHold = {
        conn: px.conn,
        token: `${bx.roomId}:${Fx}`
      }, ff || hs(xx, !1, "all"), !0
    }

    function Kk(xx, px) {
      const gx = Hf,
        Px = Cf,
        Ux = xx.token;
      return null === gx || null === Px || Oz || xx.left || Px.conn !== xx.conn || null === Ux || "" === Ux ? null : (0, Zx.i)(px) && gx.resume.canHoldSeat() ? {
        vk: gx,
        token: Ux,
        game: Px.game,
        joinedAt: Px.joinedAt
      } : null
    }

    function Wk(xx, px) {
      var gx;
      null === (gx = (0, Sx.f)()) || void 0 === gx || gx.closeGame(xx), (0, MU.b)().close(xx), px || (0, ax.p)({
        websocketUrl: null
      })
    }

    function tk() {
      const xx = Qf;
      if (null === xx) return;
      const px = (0, Sx.f)();
      Oz || null === px || px.bK(xx) ? Qf = null : performance.now() - af.pause >= Ab && (af.pause = performance.now(), console.warn(`${Wb} the cmd ring had no room for SetPaused(${xx}): written before the next frame`))
    }

    function Ok() {
      const xx = Hf;
      Hf = null, null === xx || void 0 === xx || xx.resume.dispose()
    }

    function Vk(xx, px) {
      var gx, Zx;
      const {
        heldConn: Px
      } = xx, Ux = xx.resume.resumingConn;
      xx.heldConn = 0, xx.pendingHold = null, Hf === xx && (Hf = null), "left" === px ? xx.resume.leave() : xx.resume.dispose(), 0 === Jf || (null === (gx = LF) || void 0 === gx ? void 0 : gx.conn) !== Jf || "left" === px && (null === (Zx = df) || void 0 === Zx ? void 0 : Zx.conn) === Jf || uk(Jf), "gaveUp" === px && 0 !== Ux && uk(Ux), 0 !== Px && "refused" !== px && (console.info(`${Wb} the game held through its drop ${"left"===px?"was left":"is given up"}`), null === aF || aF.isStopped || ik(aF, "close", Px), Wk(Px, !1))
    }

    function Mk(xx, px) {
      const gx = px.indexOf(":");
      return {
        roomId: gx < 0 ? xx.roomId : px.slice(0, gx),
        roomToken: px.slice(gx + 1)
      }
    }

    function Gk(xx) {
      (0, cg.logClientMeasurement)("join_preload", xx, {
        client: "wasm"
      })
    }

    function Sk(xx) {
      var px;
      Bf = xx;
      const gx = xx.replayOffer && Df !== xx.conn;
      yf = gx ? xx.conn : 0, ef = gx || Xf.has(xx.conn) ? 0 : xx.conn, Dx.admitted(), xx.conn === Jf && (Jf = 0);
      const Zx = Hf;
      null !== Zx && (null === (px = Cf) || void 0 === px ? void 0 : px.conn) === xx.conn && Zx.resume.onInitialInfo(xx)
    }

    function uk(xx) {
      var px;
      const gx = LF;
      (null === gx || void 0 === gx ? void 0 : gx.conn) === xx && (gx.left = !0, null === (px = (0, Sx.f)()) || void 0 === px || px.socketLeft(), (0, ax.p)({
        websocketUrl: null
      }), sk(xx) ? setTimeout((() => {
        LF === gx && yk()
      }), pp.g) : yk())
    }

    function ik(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Px = !1;
      return pa(xx, (() => {
        const {
          net: Ux
        } = xx.rings;
        Px = "open" === px ? Ux.writeOpen(gx, Zx) : Ux.writeClose(gx, Zx), Px || xx.crash(gZ.t, `a socket ${px} did not fit the net-in ring`)
      })), Px
    }

    function rk(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Px = "noContext" === px ? "noContext" : "blockedAfterLoss" === px ? "graphicsLost" : xx;
      (0, qZ.showUnsupported)(Px, "unsupported", gx, {
        ...Zx,
        decline: px
      })
    }
    const mk = 1500;

    function Ek(xx) {
      return (0, xZ.m)(xx) && (0, xZ.q)(xx)
    }
    const jk = "wasmNoContextWaited";

    function Rk(xx, px) {
      const gx = (0, xZ.q)(xx),
        Zx = gx ? (0, xZ.ib)() : "",
        Px = px || (0, xZ.db)(Zx) ? "blockedAfterLoss" : gx ? "noContext" : "unsupported",
        Ux = `No WebGPU or WebGL2, and WebGL1 lacks ${xx.missing.join(", ")}`;
      return {
        decline: Px,
        detail: "" === Zx ? Ux : `${Ux}; ${Zx}`,
        details: {
          missing: xx.missing.join(",")
        },
        retries: "unsupported" !== Px && Qz
      }
    }

    function Ak(xx) {
      console.warn(`${Wb} ${xx}: reloading once more onto the wasm client`), (0, KU.o)(), (0, qZ.flushCrashReports)(sp.c).then(sp.h, sp.h)
    }

    function xs() {
      return Qz && "address" !== Vp.s.reason
    }

    function ps(xx, px, gx, Zx) {
      return pz(xx, px, gx, Zx)
    }

    function gs() {
      null === Pz || null === aF || aF.isStopped || Oz || null !== GF || null === PF || (GF = Pz(PF, Us, bs().follow))
    }

    function Zs() {
      var xx, px, gx;
      return null !== (xx = null === (px = NF) || void 0 === px || null === (gx = px.textures) || void 0 === gx ? void 0 : gx.files()) && void 0 !== xx ? xx : null
    }

    function Ps(xx) {
      bs().follow((px => {
        null !== px && Promise.all([Promise.all([gx.e(259), gx.e(59)]).then((() => gx(58051))), (0, KU.M)()]).then((xx => {
          let [{
            followPagePackFiles: gx
          }, Zx] = xx;
          const Px = null === Zx || (0, xZ.m)(Zx) ? "webgl" : Zx.backend;
          gx(px, TU.h, Px, (xx => {
            TU.h.setPageFiles(xx)
          }), Us)
        }), (px => {
          console.warn(`${Wb} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, px), xx()
        }))
      }))
    }

    function Us(xx, px) {
      console.warn(`${Wb} ${xx}`, px)
    }

    function bs() {
      return wF ??= new gb({
        load: xx => Promise.all([gx.e(259), gx.e(75)]).then((() => gx(58060))).then((px => {
          let {
            startPageTexturePackFeed: gx
          } = px;
          return gx(Us, xx)
        })),
        store: Ng.d,
        Fs: xx => {
          qF.then((() => {
            (0, qZ.reportTexturePackFeedLoadFailure)(xx, cF)
          }))
        }
      }), wF
    }
    const Fs = xx => bs().follow(xx);

    function fs() {
      return bs().loaded()
    }
    const zs = function(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          Px = 0;
        return async function(Ux, bx) {
          let Fx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const fx = ++Px,
            zx = Zx() + px,
            kx = await
          function(xx, px) {
            let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((Zx => {
              const Px = setTimeout((() => {
                Zx(null), xx.then((xx => {
                  null !== xx && (xx.joinedWithout(), gx(xx))
                }))
              }), px);
              xx.then((xx => {
                clearTimeout(Px), Zx(xx)
              }))
            }))
          }(xx(Ux), px, (xx => {
            fx === Px && Fx() && bx(xx, Zx() + px).catch((xx => {
              gx("the texture pack step after the join failed", xx)
            }))
          }));
          return null === kx ? null : bx(kx, zx)
        }
      }((xx => (0, ep.l)(xx) ? bs().request() : bs().forJoin()), pb.d, Us),
      ks = function(xx, px) {
        let gx = !1;
        return {
          setGamePackConfirm: xx => {
            gx = null !== xx, px(xx)
          },
          packStep: (px, Zx, Px) => xx(px, Zx, (() => gx && Px()))
        }
      }(zs, (xx => {
        bs().setGamePackConfirm(xx)
      }));

    function ss(xx) {
      ks.setGamePackConfirm(xx)
    }

    function as() {
      if (Oz || null !== zz || null === Uz || null === fz) return;
      const {
        backend: xx,
        canvas: px,
        fallbackReason: gx,
        adapterVendor: Zx
      } = fz, Px = Uz;
      Uz = null;
      try {
        zz = Px({
          backend: xx,
          canvas: px,
          fallbackReason: gx,
          adapterVendor: Zx,
          joinedGame: () => Oz ? null : df,
          canSend: () => !Oz && null !== df && df.conn === ef,
          inGame: Ns,
          shaderPackReach: () => {
            var xx, px;
            return null !== (xx = null === (px = mF) || void 0 === px ? void 0 : px.reachInJoinedGame()) && void 0 !== xx ? xx : null
          },
          il: () => SF,
          msaa: () => Fz > 1,
          writeCmd: (xx, px, gx) => null !== PF && PF(xx, px, gx),
          takeFailedMeshJobs: () => {
            var xx, px;
            return null !== (xx = null === (px = XF) || void 0 === px ? void 0 : px.takeFailedMeshJobs()) && void 0 !== xx ? xx : 0
          },
          readLoadCounts: xx => {
            var px, gx;
            return null !== (px = null === (gx = aF) || void 0 === gx ? void 0 : gx.readLoadCounts(xx)) && void 0 !== px && px
          },
          mainStalled: (xx, px, gx, Zx) => {
            (0, qZ.reportMainStall)(xx, px, gx, Zx, cF)
          },
          RJ: xx => {
            var px, gx, Zx;
            return null !== (px = null === (gx = Af) || void 0 === gx || null === (Zx = gx.RJ) || void 0 === Zx ? void 0 : Zx.call(gx, xx)) && void 0 !== px ? px : -1
          }
        })
      } catch (Ux) {
        console.error(`${Wb} the frame telemetry didn't start`, Ux)
      }
    }

    function ws(xx, px) {
      try {
        var gx, Zx, Px;
        const Ux = Ef && null !== (gx = null === (Zx = aF) || void 0 === Zx || null === (Px = Zx.lastHeader) || void 0 === Px ? void 0 : Px.renderPending) && void 0 !== gx ? gx : 0;
        (0, TP.g)(px, xx, Ns() && !(null !== SU), Ux)
      } catch (Ux) {
        (0, TP.u)(), console.error(`${Wb} the quality steps stopped`, Ux)
      }
    }

    function Ns() {
      return null !== df && Tz === df && !Oz
    }

    function ls(xx) {
      const px = zz;
      zz = null;
      try {
        null === px || void 0 === px || px.stop()
      } catch {}
      console.error(`${Wb} the frame telemetry threw: it stops`, xx)
    }

    function Is(xx) {
      var px, gx, Zx, Px;
      if ((0, MU.b)().fire(xx), "message" === xx.type) {
        if (zf++, xx.vz === tg.Rc.ERROR && null !== qf) {
          var Ux;
          const {
            text: px,
            dropsCache: gx
          } = (0, xp.n)((new TextDecoder).decode(xx.payload));
          Sf ||= gx, (null === (Ux = tf) || void 0 === Ux ? void 0 : Ux.conn) === xx.conn && (uf = px)
        } else if (xx.vz === Og.dc.ResumeComplete) {
          var bx;
          Df = xx.conn, xx.conn === yf && (yf = 0, ef = Xf.has(xx.conn) ? 0 : xx.conn), null === (bx = Hf) || void 0 === bx || bx.resume.onResumeComplete(xx.conn)
        }
        return
      }
      xx.phase === tg.J.Left ? kf = xx.conn : xx.phase === tg.J.Activated && (null === (px = tf) || void 0 === px ? void 0 : px.conn) === xx.conn ? tf.activated = !0 : xx.phase === tg.J.Resumed ? function(xx) {
        var px, gx;
        Jf = xx;
        const Zx = Hf;
        if (null === Zx || 0 === Zx.heldConn || (null === (px = LF) || void 0 === px ? void 0 : px.conn) !== xx || !LF.resume || null === Cf) return;
        console.info(`${Wb} the game resumed on conn ${xx}, waiting for its InitialInfo`);
        const Px = Zx.heldConn;
        Zx.heldConn = 0, LF.resume = !1, Cf.conn = xx, (null === (gx = Lf) || void 0 === gx ? void 0 : gx.conn) === Px && (Lf = {
          conn: xx,
          info: Lf.info
        }), Sp.d.apply({
          shopInfo: null,
          _shopVersion: Xp.e
        })
      }(xx.conn) : xx.phase === tg.J.Held ? function(xx) {
        var px;
        const gx = Hf,
          Zx = null !== (px = null === gx || void 0 === gx ? void 0 : gx.pendingHold) && void 0 !== px ? px : null;
        if (null !== gx && null !== Zx && Zx.conn === xx) return gx.pendingHold = null, gx.heldConn = xx, Jf = 0, console.warn(`${Wb} the core holds the game, reconnecting`), void gx.resume.onDropped(Zx.token);
        if (xx === Jf) {
          Jf = 0;
          const px = aF;
          null === px || px.isStopped || (console.info(`${Wb} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), ik(px, "close", xx))
        }
      }(xx.conn) : xx.phase === tg.J.Closed && (null === (gx = Hf) || void 0 === gx || null === (Zx = gx.pendingHold) || void 0 === Zx ? void 0 : Zx.conn) === xx.conn && (Hf.heldConn === xx.conn ? function(xx) {
        const px = xx.heldConn,
          gx = xx.dropCode;
        Vk(xx, "refused"), console.info(`${Wb} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          Wk(px, !1), qk(px, gx, "", !0)
        }))
      }(Hf) : Hf.pendingHold = null), xx.phase !== tg.J.Held && xx.phase !== tg.J.Left && xx.phase !== tg.J.Closed || (Xf.add(xx.conn), xx.conn === ef && (ef = 0));
      const Fx = Object.keys(tg.J).find((px => tg.J[px] === xx.phase)),
        fx = 0 === xx.code ? "" : ` (code ${xx.code})`;
      console.info(`${Wb} conn ${xx.conn}: ${null!==Fx&&void 0!==Fx?Fx:xx.phase}${fx}, ${zf} raw messages so far`), (null === (Px = df) || void 0 === Px ? void 0 : Px.conn) !== xx.conn || xx.phase !== tg.J.Left && xx.phase !== tg.J.Closed || kk(null), of !== xx.conn || xx.phase !== tg.J.Left && xx.phase !== tg.J.Closed || (of = null, null === df && null === qf && CU.b.setGame(void 0));
      for (const kx of [...mf]) try {
        kx(xx.conn, xx.phase, xx.code)
      } catch (zx) {
        (0, Vg.l)(zx, `${Wb} a connection listener threw`)
      }
    }
    const cs = 9e4,
      vs = 1e3;

    function ds() {
      (0, KU.o)(), Jz.forget(), null === df && null === qf || (0, QZ.e)(), queueMicrotask((() => {
        try {
          Vs()
        } catch (xx) {
          console.warn(`${Wb} stopping before the reload threw`, xx)
        }(0, qZ.flushCrashReports)(sp.c).then(sp.h, sp.h)
      }))
    }

    function Ys() {
      const xx = aF;
      null === xx || xx.isStopped || null === LF || ff || !xx.hasPendingCommands() || hs(xx, !1, "budget")
    }

    function qs(xx) {
      var px;
      const gx = df;
      xx.persisted || null === gx || (null === (px = LF) || void 0 === px ? void 0 : px.conn) !== gx.conn || LF.left || gx.leave()
    }

    function hs(xx, px, Zx) {
      let Px = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Ux = ff;
      ff = !0;
      try {
        const Ux = xx.rings.net.cursor >= ib;
        Ux && "all" !== Zx && !document.hidden && Ss("backlog", `a shown tab's net-in is ${xx.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(xx, px, Zx, Px) {
          var Ux, bx, Fx, fx, zx;
          if (Oz) return !1;
          if (pa(xx, os), Oz || xx.isStopped) return !1;
          Ks() && RF("modelsIn");
          tk(), pf = performance.now(), kf = null, sf = !1, (0, Gx.N)(), null === (Ux = WF) || void 0 === Ux || Ux.beforeFrame(), VP(pf, xx), (0, Gx.I)(pf, Ls), Ff = !0;
          const kx = px && Qs();
          let sx;
          try {
            sx = xx.frame(pf, kx, Zx)
          } finally {
            Ff = !1
          }
          if (!sx) return !1;
          bz.observe(null !== (bx = null === (Fx = xx.lastHeader) || void 0 === Fx ? void 0 : Fx.chunksCancelled) && void 0 !== bx ? bx : 0);
          const ax = xx.lastFrameKind,
            wx = (0, sg.b)(ax);
          (function(xx) {
            null !== sb && sb.afterFrame(performance.now(), xx)
          })(wx), null === (fx = sz) || void 0 === fx || fx.frame(xx, pf, ax), null === (zx = az) || void 0 === zx || zx.frame(xx, pf), px && (Bz = wx);
          wx && ((0, Ug.e)(pf), oz.frame(pf), yz.end());
          if (null !== zz) try {
            zz.frameRan(xx, pf, performance.now(), ax)
          } catch (cx) {
            ls(cx)
          }
          "drawn" === ax && Ds() && function() {
            for (const xx of [...JU]) xx()
          }();
          xx.forEachNetOut(Ws);
          const lx = LF;
          null !== kf && (null === lx || void 0 === lx ? void 0 : lx.conn) === kf && ts(lx, pp.n);
          ys(xx), Cz.watching && function(xx) {
            const px = Cz.frame(Tz, xx.headerWord(Og.F.LoadSteps));
            if (null === px) return;
            setTimeout((() => {
              df === px && Tz !== px && (0, Nx.p)()
            }), 0)
          }(xx);
          (function(xx) {
            const px = 0 !== (xx.headerWord(Og.F.LoadSteps) & Og.U.JoinPreload);
            px !== nf && (nf = px, (0, qZ.setCrashAdPreload)(px), (0, CZ.J)())
          })(xx), px && (! function(xx) {
            var px, Zx, Px, Ux, bx;
            if (null === df || !Qs()) return;
            const Fx = xx.headerWord(Og.F.LoadSteps);
            null === nz || Tz === df && !nz.frame(pf, 0 !== (Fx & Og.W.TerrainDrawn)) || (nz = null);
            if (0 === (Fx & Og.U.PlayerBound)) return;
            const fx = xx.lastHeader,
              zx = !Ef || 0 === (null === fx || void 0 === fx ? void 0 : fx.renderPending);
            !cz && zx && (cz = !0, performance.mark(Sb));
            if (Tz === df) return;
            const kx = null !== (px = null === fx || void 0 === fx ? void 0 : fx.firstView) && void 0 !== px ? px : tg.eb.NotYet;
            if (Ef && kx === tg.eb.NotYet) return;
            if (Iz && (!0 !== (null === (Zx = (0, Sx.f)()) || void 0 === Zx ? void 0 : Zx.isSessionLive) || !zx)) return;
            var sx;
            Tz = df, yz.shown(), Ef && null !== Cf && (0, EP.h)(Cf.game, null !== (sx = xx.firstViewTerrainCodes()) && void 0 !== sx ? sx : []);
            const ax = df;
            if (setTimeout((() => {
                df === ax && (0, Nx.n)()
              }), 0), null === (Px = mF) || void 0 === Px || Px.playable(), function() {
                clearTimeout(oF), oF = setTimeout((() => {
                  Ns() && Pa((xx => {
                    let {
                      prefetchWorldgenWorker: px
                    } = xx;
                    px()
                  }))
                }), gF)
              }(), ng(ax, Ua), Iz) return;
            Iz = !0, oz.shown(), performance.mark(iU.c), null === (Ux = az) || void 0 === Ux || Ux.view(), (0, RZ.k)("render") && Promise.all([gx.e(100), gx.e(63)]).then((() => gx(6633))).then((xx => {
              let {
                renderDebugPlayable: px
              } = xx;
              px()
            }), (xx => {
              console.warn("The render debug topic didn't load", xx)
            }));
            const wx = Math.round(performance.now()),
              lx = xx.readViewQueuedPrograms();
            null !== lx && (0, Nx.A)("wasm_view_links", wx, (0, Ix.Mb)(lx));
            const cx = null === hz || null === Yz ? 0 : Math.max(0, Yz - hz),
              vx = null === hz ? null : Math.max(0, wx - hz),
              dx = Ef ? xx.readFirstViewWait(cx, null !== vx && void 0 !== vx ? vx : 0) : null;
            null !== dx && (0, Nx.x)(dx);
            let Yx = null;
            if (Ef && kx !== tg.eb.Drawn) {
              const px = kx === tg.eb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: gx
                } = Bs(xx);
              if (console.warn(`${Wb} playable at ${wx} ms on the first view's ${px} backstop, ${gx}: it wasn't drawn whole in time`), Yx = {
                  backstop: px,
                  cause: gx
                }, (0, Nx.A)("wasm_view_backstop", wx, `${px}:${gx}`), "long" === px) {
                var qx, hx;
                const px = null !== (qx = null === (hx = Cf) || void 0 === hx ? void 0 : hx.game) && void 0 !== qx ? qx : "";
                nz = new KZ.b((() => {
                  const {
                    cause: gx,
                    census: Zx
                  } = Bs(xx);
                  (0, qZ.reportFirstViewNoTerrain)(px, gx, Zx, cF), (0, Op.s)("noTerrain")
                }))
              }
            } else console.info(`${Wb} playable at ${wx} ms${Ef?"":" (no renderer)"}`);
            null === (bx = sz) || void 0 === bx || bx.playable({
              at: wx,
              sinceBoundMs: vx,
              rendererBound: Ef,
              shownBy: Yx
            }), setTimeout(Zz, 0), (0, Ep.h)().catch((xx => {
              console.error(`${Wb} item sprites didn't load, so item particles show the missing texture`, xx)
            })), cU.d.warm()
          }(xx), wx && null !== df && 0 !== (xx.headerWord(Og.F.LoadSteps) & Og.W.MeshLanded) && (Hz = df), (0, vU.h)(null !== df && Hz === df && Tz !== df), (0, vU.k)(null !== df));
          (0, gZ.O)(xx, {
            worldgen: CF,
            mesh: XF
          }),
          function(xx) {
            xx.forEachEvent(GP);
            for (const px of MP) try {
              (0, QP.c)(px)
            } catch (cx) {
              if ((0, Vg.f)(cx)) {
                xx.crashOn(gZ.k, cx);
                break
              }
              console.error(`${WP} an input action listener threw`, cx)
            }
            MP.length = 0
          }(xx), Px && (0, kg.c)();
          return !xx.isStopped
        }(xx, px, "all" === Zx || Ux, Px)
      } finally {
        ff = Ux, Ux || (Zf = performance.now(), fk())
      }
    }

    function ns(xx) {
      console.error(`${Wb} a frame-start listener threw`, xx)
    }

    function os() {
      var xx, px, gx, Zx;
      null === (xx = OF) || void 0 === xx || xx.drain(PF, UF), null === (px = uF) || void 0 === px || px.drain(PF), null === (gx = iF) || void 0 === gx || gx.drain(performance.now()), gz(PF), null === (Zx = GF) || void 0 === Zx || Zx.drain()
    }

    function Ls(xx) {
      console.error(`${Wb} a before-frame listener threw`, xx)
    }

    function Ts(xx) {
      var px, gx;
      const Zx = aF;
      if (null === Zx) return;
      if (Zx.isStopped || Oz || (0, KU.b)()) return void oz.shown();
      const Px = oz.end(xx, performance.now());
      if (null === Px) return;
      const {
        cause: Ux,
        census: bx,
        loadSteps: Fx
      } = Bs(Zx), fx = {
        cause: Ux,
        bound: 0 !== (Fx & Og.U.PlayerBound),
        preload: 0 !== (Fx & Og.U.JoinPreload),
        startupLoaded: Qs(),
        renderPending: null !== (px = null === (gx = Zx.lastHeader) || void 0 === gx ? void 0 : gx.renderPending) && void 0 !== px ? px : 0,
        wait: Zx.readFirstViewWait(0, 0),
        canvasEmpty: null !== fz && (0, WZ.h)(fz.element, fz.canvas)
      };
      fx.bound && null === fx.wait && console.warn(`${Wb} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, qZ.reportFirstViewUnshown)(Lz, Px, fx, bx, cF), "hidden" !== xx && "pagehide" !== xx || (0, qZ.flushCrashReports)(sp.c)
    }

    function Cs() {
      document.hidden ? (Xz = !0, Ts("hidden")) : oz.pageShown(performance.now())
    }

    function Hs() {
      Ts(document.hidden ? "hidden" : "pagehide")
    }

    function Bs(xx) {
      const px = (0, Sx.f)(),
        gx = (0, Sx.p)(),
        Zx = null === px || null === gx ? null : gx.readDrawCensus(px.api),
        Px = xx.headerWord(Og.F.LoadSteps);
      return {
        cause: (0, KZ.h)(Px, Zx),
        census: Zx,
        loadSteps: Px
      }
    }
    const es = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function Xs(xx) {
      return Object.entries(es).filter((px => {
        let [gx] = px;
        return 0 !== (xx & Og.W[gx])
      })).map((xx => {
        let [, px] = xx;
        return px
      }))
    }

    function ys(xx) {
      var px;
      if (Iz) return void
      function(xx) {
        var px;
        const gx = !0 === (null === (px = tf) || void 0 === px ? void 0 : px.activated) ? tf.join : null,
          Zx = dz.take(xx.headerWord(Og.F.LoadSteps), {
            activated: gx,
            joining: qf,
            joined: null !== df
          });
        if (0 === Zx) return;
        const Px = performance.now();
        for (const Ux of Xs(Zx))(0, Nx.s)(Ux, Px)
      }(xx);
      if (null === Yz && Qs() && (Yz = performance.now()), null === df || 0 === (xx.headerWord(Og.F.LoadSteps) & Og.U.PlayerBound) ? hz = null : hz ??= performance.now(), null === qf && null === df) return;
      null === Yz || qz || (qz = !0, (0, Nx.A)("wasm_startup_loaded", Yz));
      let gx = 0;
      null !== df ? gx = -1 : !0 === (null === (px = tf) || void 0 === px ? void 0 : px.activated) && (gx = ~Og.W.TerrainDrawn);
      const Zx = xx.headerWord(Og.F.LoadSteps) & gx & ~vz;
      if (0 === Zx) return;
      vz |= Zx;
      const Px = performance.now();
      var Ux, bx, Fx;
      0 !== (Zx & Og.W.PlayerChunk) && (oz.playerChunk(Px, document.hidden), Lz = null !== (Ux = null !== (bx = null === (Fx = Cf) || void 0 === Fx ? void 0 : Fx.game) && void 0 !== bx ? bx : hf) && void 0 !== Ux ? Ux : "", (0, qZ.warmCrashCounts)());
      for (const fx of Xs(Zx))(0, Nx.A)(fx, Px)
    }

    function Ds() {
      return Ef && Qs()
    }

    function Qs() {
      return rF && Ks()
    }

    function Ks() {
      return null === OF || OF.startupDone
    }

    function Ws(xx, px) {
      const gx = LF;
      (null === gx || void 0 === gx ? void 0 : gx.conn) === xx ? ts(gx, px) : Nf++
    }

    function ts(xx, px) {
      const {
        ws: gx
      } = xx;
      return gx.readyState === WebSocket.OPEN ? (gx.send(px), !0) : gx.readyState === WebSocket.CONNECTING && xx.pendingBytes + px.byteLength <= Rb ? (xx.pending.push(px.slice()), xx.pendingBytes += px.byteLength, !0) : (Nf++, !1)
    }

    function Os() {
      return null !== df && Ds()
    }

    function Vs() {
      var xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx;
      Oz = !0, ez.stop(), yz.end(), (0, bb.endLookDebugTake)(), sb = null, Ok(), (0, Gx.L)().unlockPointer(), (0, Gx.K)(null), null === (xx = tF) || void 0 === xx || xx(), tF = null, null === (px = (0, Sx.p)()) || void 0 === px || px.followCursorAim(null), (0, kg.A)(), (0, Sx.e)(), IF.stop(), null === (gx = Nz) || void 0 === gx || gx(), Nz = null, null === (Zx = lz) || void 0 === Zx || Zx(), lz = null, null === (Px = zz) || void 0 === Px || Px.stop(), zz = null, null === (Ux = kz) || void 0 === Ux || Ux.stop(), kz = null, (0, VZ.r)(null), null === (bx = TF) || void 0 === bx || bx(), TF = null, null === (Fx = CF) || void 0 === Fx || Fx.stop(), CF = null, null === (fx = XF) || void 0 === fx || fx.stop(), XF = null, null !== (zx = NF) && void 0 !== zx && null !== (kx = zx.textures) && void 0 !== kx && kx.assets && (0, oU.k)(null), null === (sx = NF) || void 0 === sx || sx.stop(), NF = null, lF = null;
      const vx = yF;
      yF = null, vx && (vx.stop(), xa(vx)), null === (ax = uF) || void 0 === ax || ax.dispose(), uF = null, null === (wx = iF) || void 0 === wx || wx.dispose(), iF = null, OF = null, null === (Nx = MF) || void 0 === Nx || Nx(), MF = null, null === (lx = KF) || void 0 === lx || lx(), KF = null, null !== bf && (clearTimeout(bf), bf = null), null === (Ix = WF) || void 0 === Ix || Ix.stop(), WF = null, Zk(), CU.b.release(), yk();
      const dx = GF;
      GF = null;
      try {
        null === dx || void 0 === dx || dx.dispose()
      } catch (Yx) {
        console.warn(`${Wb} the sky's images didn't release`, Yx)
      }(0, dU.i)(null), null === (cx = kF) || void 0 === cx || cx.pagePreviews().endSession(null === (0, Dp.m)())
    }

    function Ms(xx, px) {
      var gx, Zx;
      const Px = null !== (gx = null === (Zx = yF) || void 0 === Zx ? void 0 : Zx.details()) && void 0 !== gx ? gx : {},
        Ux = xx.site === Ob || xx.site === Vb || xx.site === qZ.RENDER_RELOAD_SITE || xx.site === Mb ? xx.error instanceof WebAssembly.RuntimeError || xx.error instanceof Eg.e : !(0, xZ.t)(xx.error) && (0, gZ.I)(xx);
      Ux && xx.error instanceof Error && (0, Dp.U)(xx.error);
      const bx = Ux || xx.site === gZ.w ? (0, qZ.readTrap)(xx.error) : null,
        Fx = null !== bx && (0, Gg.d)(bx.kind, bx.refusedBytes) ? bx.refusedBytes : 0,
        fx = (0, cZ.q)(),
        zx = null === DF ? (0, NU.p)(function() {
          try {
            return (0, Dp.r)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Fx, fx) : DF.ceilingMayRefuse(Fx, fx),
        kx = Fx > 0 && !zx && xs() && !(0, KU.b)() ? (0, cZ.s)() : void 0;
      var sx;
      if (Vs(), (0, KU.b)()) return Jz.releaseNow(), console.warn(`${Wb} the session stopped at ${xx.site} as the page reloads`, xx.error), void((0, xZ.t)(xx.error) || (null === (sx = xx.header) || void 0 === sx ? void 0 : sx.lastError) === tg.P.CoreBusy || (0, qZ.reportStoppedCore)(xx, px, bx, {
        memoryDetails: Px,
        memoryStep: kx
      }));
      (0, qZ.showCrash)(xx, px, bx, {
        memoryDetails: Px,
        memoryStep: kx
      })
    }

    function Gs(xx) {
      var px, gx;
      let {
        text: Zx,
        reload: Px,
        stillBlocked: Ux
      } = xx;
      if (tz) return;
      tz = !0, (0, CZ.U)(), null === (px = Mf) || void 0 === px || px.abort(), Mf = null, CU.b.release();
      const bx = Qz ? null !== (gx = Zx.cancel) && void 0 !== gx ? gx : "general:back" : null;
      !async function(xx, px, gx) {
        let Zx = xx;
        for (; await Cp(Zx) && px;) {
          if (null === gx || lg(!1) || lg(!0)) return void(0, sp.h)();
          Zx = gx
        }
        Qz && (0, sp.d)("/")
      }({
        ...Zx,
        cancel: bx
      }, Px, null === Ux ? null : {
        ...Ux,
        cancel: bx
      })
    }

    function Ss(xx, px) {
      const gx = performance.now();
      return !(gx - af[xx] < Ab) && (af[xx] = gx, console.warn(`${Wb} ${px}`), !0)
    }

    function us(xx) {
      const {
        input: px,
        net: gx,
        worker: Zx
      } = xx.rings, Px = xx.optionsDropped, Ux = px.dropped + Px + gx.dropped + Zx.dropped + Nf;
      Ux !== wf && Ss("dropped", `${Ux} records dropped so far (input ${px.dropped}, options ${Px}, net ${gx.dropped}, worker ${Zx.dropped}, net-out ${Nf})`) && (wf = Ux)
    }

    function is() {
      var xx, px;
      const gx = (0, TZ.h)();
      if (null === gx) return null;
      const Zx = (0, JZ.r)(gx);
      return {
        ...Zx,
        horizontal: Math.min(Zx.horizontal, null !== (xx = null === (px = yF) || void 0 === px ? void 0 : px.shedDistanceInUse()) && void 0 !== xx ? xx : 1 / 0)
      }
    }
    const rs = new WeakSet;

    function ms(xx) {
      var px, gx;
      return {
        samples: Ef ? Fz : null,
        sunShadows: xx,
        renderDistance: null !== (px = null === (gx = is()) || void 0 === gx ? void 0 : gx.horizontal) && void 0 !== px ? px : null
      }
    }

    function Es(xx) {
      hf = xx, (0, CZ.J)()
    }

    function Rs() {
      var xx, px, gx;
      const Zx = is();
      return {
        ...null === (xx = yF) || void 0 === xx ? void 0 : xx.pageKillSnapshot(),
        renderDistance: null !== (px = null === Zx || void 0 === Zx ? void 0 : Zx.horizontal) && void 0 !== px ? px : null,
        renderDistanceVertical: null !== (gx = null === Zx || void 0 === Zx ? void 0 : Zx.vertical) && void 0 !== gx ? gx : null,
        chunkCap: JF,
        budgetBasis: QF,
        renderBackend: (0, KU.D)(),
        adPreload: nf,
        ...(0, HZ.c)(hf)
      }
    }

    function As() {
      var xx, px, gx, Zx;
      if (null === yF) return {};
      const Px = null !== (xx = null === (px = fz) || void 0 === px ? void 0 : px.canvas) && void 0 !== xx ? xx : null;
      return {
        ...yF.pageKillSnapshot(),
        renderBackend: (0, KU.D)(),
        canvasW: null !== (gx = null === Px || void 0 === Px ? void 0 : Px.width) && void 0 !== gx ? gx : null,
        canvasH: null !== (Zx = null === Px || void 0 === Px ? void 0 : Px.height) && void 0 !== Zx ? Zx : null,
        canvasMP: null === Px ? null : Math.round(Px.width * Px.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === Px ? null : Fz
      }
    }

    function xa(xx) {
      var px;
      console.info(`${Wb} wasm memory at the session's end`, xx.details());
      const {
        wasmMainMiB: gx,
        wasmWorkersMiB: Zx,
        peakStoredChunks: Px
      } = xx.pageKillSnapshot(), Ux = navigator.deviceMemory;
      (0, cg.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: gx,
        wasmWorkersMiB: Zx,
        peakStoredChunks: Px
      }, {
        client: "wasm",
        renderBackend: null !== (px = (0, KU.D)()) && void 0 !== px ? px : "none",
        os: (0, BZ.getOperatingSystem)(),
        deviceMemory: String(null !== Ux && void 0 !== Ux ? Ux : "unreported")
      })
    }

    function pa(xx, px) {
      if (!xx.isStopped) try {
        px()
      } catch (gx) {
        xx.crash(gZ.A, gx)
      }
    }

    function ga() {
      return HF ??= gx.e(92).then((() => gx(58062))).catch((xx => {
        throw HF = null, xx
      })), HF
    }
    async function Za() {
      const {
        createWorldgenWorker: xx,
        worldgenWorkerReady: px
      } = await ga();
      return await px(), xx
    }

    function Pa(xx) {
      var px;
      null === (px = HF) || void 0 === px || px.then(xx, (() => {}))
    }
    const Ua = {
      joined: () => df,
      halted: () => Oz
    };

    function ba() {
      return performance.now() - Math.max(Zf, Pf) >= xF
    }

    function Fa(xx) {
      const px = document.hidden || Uf ? "all" : "budget";
      Uf = !0;
      const gx = hs(xx, !1, px);
      var Zx;
      gx && (us(xx), null === (Zx = yF) || void 0 === Zx || Zx.afterFrame());
      return gx
    }

    function fa(xx) {
      xx.isStopped || 0 === xx.rings.net.cursor || ba() && !Fa(xx) || xx.rings.net.cursor > 0 && performance.now() - Pf >= xF / 2 && function(xx) {
        bf ??= setTimeout((() => {
          bf = null, fa(xx)
        }), xF)
      }(xx)
    }

    function za(xx, px) {
      return async function(xx, px, gx) {
        let {
          stop: Zx,
          stillWanted: Px,
          beforeReload: Ux
        } = gx;
        const bx = await (0, mP.j)(xx, {
          stillWanted: Px,
          beforeReload: async () => {
            Zx(), await Promise.all([(0, qZ.flushCrashReports)(sp.c), null === Ux || void 0 === Ux ? void 0 : Ux()])
          },
          reload: sp.h
        });
        return bx || px(), bx
      }(xx, px, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Vs
      })
    }
    let ka = !1;

    function sa() {
      return ka = !0, async function(xx, px, Zx) {
        const {
          gamePackSource: Px
        } = await gx.e(139).then((() => gx(44979)));
        await ks.packStep(xx, ((gx, Ux) => gx.packForGame(xx, Px(px), Ux, Zx)), Zx)
      }(...arguments)
    }

    function aa(xx) {
      ! function(xx, px) {
        xx((xx => {
          null === xx || void 0 === xx || xx.subscribe((xx => {
            let {
              pack: gx,
              gameSource: Zx
            } = xx;
            px(null === Zx || null === gx ? null : {
              pack: gx,
              source: "" === Zx ? null : Zx
            })
          }))
        }))
      }(Fs, xx)
    }
    let wa = !1,
      Na = null,
      la = !1,
      Ia = !1;

    function ca() {
      var xx;
      wa || (wa = !0, Lp = (xx, px) => (0, Ip.z)(cp.g.get().getCurrentLanguageCode(), xx, px), rz("play", zp), (0, ax.l)(new Ba), Fx.gameBridge.attach(Ax), na().catch((() => {})), (0, Sx.q)((xx => {
        Yp(xx.setTextHost)
      })), xx = Ya, Gf.add(xx), function(xx) {
        for (const px of EF) xx(px);
        jF.add(xx)
      }((xx => {
        da(va[xx])
      })))
    }
    const va = {
      booted: Ux.i.INITIALISE_NOA,
      texturesIn: Ux.i.REGISTRATION,
      modelsIn: Ux.i.SETUP_LIFEFORMS
    };

    function da(xx) {
      fx.m.Ak("matchmakeAndPlayStepCompleted", {
        step: xx,
        totalSubSteps: 1
      })
    }

    function Ya(xx) {
      if (!la) return;
      const {
        gameNameWithVariation: px,
        lobbyName: gx
      } = (0, ax.c)();
      if (xx.code === Zx.d.serverUpdating.code && !(0, ax.h)()) return (new Ba).leaveLive(), void ha(px, gx);
      Wx.e.leftGame(px, xx.code), fx.m.Ak("unwantedLeftGame", {
        reason: qa(xx),
        requiresRefresh: xx.requiresRefresh,
        canReconnect: null !== xx.reconnect,
        automaticallyReconnect: xx.reconnecting,
        canPlayAgain: xx.canPlayAgain,
        gameNameWithVariation: px,
        lobbyName: gx,
        leaveCode: xx.code
      }), (new Ba).leaveLive()
    }

    function qa(xx) {
      return null !== xx.reasonKey ? {
        translationKey: xx.reasonKey
      } : "gameOrPluginKick" === xx.name ? (0, Hp.e)(xx.reason) : `You have disconnected from the server.\n${xx.reason}`
    }

    function ha(xx, px) {
      var Zx;
      Zx = (0, zx.B)(xx, px), Promise.resolve().then((() => gx(1844))).then((xx => {
        let {
          navigatePreserveSearch: px
        } = xx;
        px(Zx)
      })).catch((xx => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", xx), (0, sp.d)(Zx)
      }))
    }

    function na() {
      return Na ??= Promise.all([gx.e(93), gx.e(97), gx.e(94), gx.e(98), gx.e(95), gx.e(96), gx.e(119), gx.e(340), gx.e(115), gx.e(341), gx.e(230), gx.e(275), gx.e(258), gx.e(60)]).then((() => gx(44931))).then((xx => {
        try {
          xx.attachPlayGameSources()
        } catch (px) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", px),
            function(xx) {
              qF.then((px => {
                null === px || px.isStopped || Oz ? console.warn(`${Wb} the play sources threw as they attached, after the client stopped`, xx) : Ms({
                  site: Mb,
                  error: xx,
                  header: null
                }, cF)
              }))
            }(px), px
        }
      }), (xx => {
        throw Na = null, new Sx.c(xx)
      })), Na
    }
    async function oa(xx, px) {
      ca(), ka = !0, la = !0;
      let gx = {
          place: xx.place,
          matchedAt: xx.matchedAt
        },
        bx = xx.place.gameNameWithVariation;
      const Fx = (0, sx.h)();
      let fx = null;
      const zx = await Rz({
        matchmake: async () => {
          let px = gx;
          if (gx = null, null === px) {
            const gx = await xx.rematch();
            if (gx.isError()) throw fx = gx.asError().forward(), new Error(gx.asError().message);
            px = {
              place: gx.getValue(),
              matchedAt: performance.now()
            }
          }
          bx = px.place.gameNameWithVariation, await (0, lx.e)();
          return {
            target: await (0, Zp.e)(xx.userContext, px.place, fs(), Fx),
            matchedAt: px.matchedAt,
            freshMs: Zp.b
          }
        },
        pageReady: na,
        onFailure: (xx, px) => {
          null === fx && function(xx, px) {
            (0, qZ.reportPageJoinFailure)(xx, cF, px)
          }(xx, {
            sinceJoinStartMs: px,
            game: bx
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => xx.userContext.invalidateTrafficCode(),
        signal: px
      });
      switch (zx.kind) {
        case "joined":
          if (Fx) {
            setTimeout((() => {
              Dx.ready()
            }), 0);
            const {
              game: xx
            } = zx;
            (0, sx.r)((() => {
              xx.endJoinAd() && ((0, Nx.r)(), Dx.adEnded())
            }))
          }
          return Ia || (Ia = !0, (0, Qx.c)()), la ? (da(Ux.i.CONNECT_TO_GAME_SERVER), da(Ux.i.SHADER_PACK), function() {
            var xx, px;
            return null !== (xx = null === (px = mF) || void 0 === px ? void 0 : px.runsInJoinedGame()) && void 0 !== xx && xx
          }() && (0, Jx.reportShaderPackSession)(xx.userContext, bx).catch((xx => {
            console.error("Failed to report the shader pack session", xx)
          })), function() {
            const xx = function() {
              var xx, px;
              return null !== (xx = null === (px = mF) || void 0 === px ? void 0 : px.couldntRunInJoinedGame()) && void 0 !== xx ? xx : null
            }();
            null !== xx && (0, Jx.reportShaderPackCouldntRun)(xx)
          }(), Px.b.value(void 0)) : Ha("The server ended the game as it joined");
        case "failed":
          if (!zx.reloading) {
            if (null !== fx) return fx;
            if ((zx.error instanceof pp.q || zx.error instanceof pp.e) && zx.error.code === Zx.d.serverUpdating.code) {
              if (px.aborted) return Ha("Left the game while it loaded");
              const {
                gameNameWithVariation: xx,
                lobbyName: gx
              } = (0, ax.c)();
              return ha(xx, gx), Ha("The server is updating")
            }
            return zx.error instanceof kp.c ? Px.b.errorWithCode(zx.error.messageKey, Ux.i.SHADER_PACK, {
              severity: "medium"
            }) : Px.b.errorWithCode(function(xx) {
              if (xx instanceof pp.B || xx instanceof Vx.f) return xx.message;
              if (La(xx)) return (0, xp.j)(xx.code, xx.serverText);
              return xp.c
            }(zx.error), Ux.i.CONNECT_TO_GAME_SERVER, {
              error: Ta(zx.error) ? zx.error : void 0,
              severity: Ca(zx.error),
              gameServerUnreachable: (0, gp.b)(zx.error),
              joinFailure: (0, gp.f)(zx.error),
              rematch: (0, tx.c)(zx.error),
              gameRefused: (0, Ox.e)(zx.error)
            })
          }
          return Ha("Reloading into the new build");
        case "stopped":
          return Ha("The game client stopped, and shows why");
        case "Fx":
          return Ha("Left the game while it loaded")
      }
    }

    function La(xx) {
      return xx instanceof pp.q || xx instanceof pp.e && "attach" !== xx.stage
    }

    function Ta(xx) {
      return !(xx instanceof pp.B) && !La(xx) && void 0 === (0, gp.b)(xx)
    }

    function Ca(xx) {
      return La(xx) ? xx instanceof pp.e && (0, xp.f)(xx.code).requiresRefresh ? "medium" : "low" : Ta(xx) || xx instanceof pp.B ? "medium" : "low"
    }

    function Ha(xx) {
      return Px.b.errorWithCode(xx, Ux.i.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Fx: !0
      })
    }
    class Ba {
      leave(xx) {
        if ((0, Mx.d)()) {
          var px, gx;
          if ((0, bx.c)()) return;
          (0, wx.b)(!0 === (null === (px = (0, Mx.k)()) || void 0 === px || null === (gx = px.currentViewer) || void 0 === gx ? void 0 : gx.unsavedChanges), xx)
        } else this.leaveLive()
      }
      leaveLive() {
        var xx;
        ka && (null === (xx = fs()) || void 0 === xx || xx.endGamePack());
        if (!la) return;
        la = !1, (0, Kx.f)();
        try {
          var px;
          null === (px = (0, Sx.p)()) || void 0 === px || px.clearWasmCameraScreen()
        } catch (Zx) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", Zx)
        }
        const {
          gameNameWithVariation: gx
        } = (0, ax.c)();
        try {
          wk()
        } finally {
          (0, ax.p)({
            websocketUrl: null
          }), fx.m.Ak("leaveGame", {
            gameNameWithVariation: gx
          }), (0, kx.J)()
        }
      }
      isReplay() {
        return (0, Mx.d)()
      }
    }
  },
  44870: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      h: () => Zx,
      j: () => Fx,
      l: () => bx
    });
    const Zx = 12e4,
      Px = 3e4,
      Ux = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: xx => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", xx), () => {
          document.removeEventListener("visibilitychange", xx)
        })
      };

    function bx(xx) {
      return `it sent no start within ${Math.round(xx)} ms`
    }
    class Fx {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ux;
        this.timeoutMs = xx, this.onTimeout = px, this.now = gx, this.visibility = Zx, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Zx.listen((() => {
          this.onVisibility()
        })), Zx.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const xx = this.step;
        return null === xx ? 0 : Math.min(this.now() - xx.at, xx.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const xx = this.timeoutMs - this.counted;
        if (xx <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const px = Math.min(xx, 5e3);
        this.step = {
          at: this.now(),
          ms: px
        }, this.arm(px, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(xx, px) {
        this.timer = setTimeout((() => {
          this.timer = null, px()
        }), xx)
      }
    }
  },
  43581: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx
    });
    var Zx = gx(488),
      Px = gx(775);
    const Ux = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      bx = new Set(["creativeFlat", "skyGrid"]);

    function Fx(xx) {
      const px = (0, Zx.ac)(xx);
      return "greenville" === px ? !(0, Zx.Zb)(xx) : "classic" !== px ? Ux.has(px) : !(0, Px.l)(xx) && !bx.has((0, Zx.Zb)(xx))
    }
  },
  41334: (xx, px, gx) => {
    function Zx(xx) {
      return "string" !== typeof xx || 2 !== xx.length && ":" !== xx[2] ? null : xx[0] + xx[1]
    }
    gx.d(px, {
      D: () => Cx,
      E: () => fx,
      F: () => dx,
      H: () => cx,
      d: () => vx,
      f: () => Hx,
      h: () => Tx,
      j: () => ex,
      m: () => yx,
      q: () => Fx,
      u: () => bx,
      y: () => Ux,
      z: () => Bx
    });
    const Px = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Ux(xx) {
      if (function(xx) {
          for (let px = 0; px < Px.length; px++)
            if (xx === Px[px]) return !0;
          return !1
        }(xx)) return !1;
      const px = Zx(xx);
      return "op" === px || "ep" === px || "wi" === px || "pp" === px || "fp:call" === xx || "fp:t" === xx
    }

    function bx(xx) {
      return "fp" === Zx(xx) && !Ux(xx)
    }

    function Fx(xx) {
      if ("string" !== typeof xx) return !1;
      return "o" === xx[0] && "p" === xx[1] && (2 === xx.length || ":" === xx[2]) || "fp:call" === xx || "2" === xx || "t" === xx || "a" === xx
    }

    function fx(xx, px) {
      return `~${function(xx){return xx.length<2?xx:":"===xx[1]?xx[0]:xx[0]+xx[1]}(px)}~${xx}`
    }
    const zx = 200;

    function kx(xx) {
      let px = xx.length - 1;
      for (let gx = 0; gx < 2; gx++) {
        const gx = px;
        for (; px >= 0 && xx[px] >= "0" && xx[px] <= "9";) px--;
        if (px < 0 || px === gx || ":" !== xx[px]) return -1;
        px--
      }
      return px + 1
    }

    function sx(xx) {
      return "unknown" === xx || kx(xx) >= 0
    }

    function ax(xx, px) {
      return xx[px] >= "\ud800" && xx[px] <= "\udbff" && px + 1 < xx.length && xx[px + 1] >= "\udc00" && xx[px + 1] <= "\udfff" ? 2 : 1
    }

    function wx(xx, px, gx) {
      return 2 === gx ? 4 : xx[px] <= "\x7f" ? 1 : xx[px] <= "\u07ff" ? 2 : 3
    }

    function Nx(xx, px, gx) {
      let Zx = 0;
      for (; Zx < px;) {
        const px = ax(xx, Zx),
          Px = wx(xx, Zx, px);
        if (Px > gx) break;
        gx -= Px, Zx += px
      }
      return Zx
    }

    function lx(xx, px) {
      let gx = px + 8;
      if (px < xx.length && "-" === xx[px]) gx = px + 1;
      else
        for (let Zx = px; Zx < gx; Zx++)
          if (Zx >= xx.length || !(xx[Zx] >= "0" && xx[Zx] <= "9" || xx[Zx] >= "a" && xx[Zx] <= "f")) return -1;
      return gx < xx.length && " " === xx[gx] ? gx + 1 : -1
    }

    function Ix(xx, px) {
      const gx = lx(xx, px),
        Zx = gx < 0 ? -1 : lx(xx, gx);
      return Zx < 0 ? null : {
        script: gx,
        where: Zx
      }
    }

    function cx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof xx) return "t";
      const gx = Ix(xx, 0);
      if (null === gx || xx.length - gx.where > zx) return "t";
      let Zx = "";
      for (let zx = gx.where; zx < xx.length; zx++) Zx += xx[zx];
      if (!sx(Zx)) return "t";
      let Px = 2;
      for (let zx = 0; zx < xx.length;) {
        const px = ax(xx, zx);
        Px += wx(xx, zx, px), zx += px
      }
      if (Px <= px) return `t ${xx}`;
      const Ux = kx(xx),
        bx = px - 2 - (xx.length - Ux);
      if (bx < gx.where) return "t";
      const Fx = Nx(xx, Ux, bx);
      let fx = "t ";
      for (let zx = 0; zx < Fx; zx++) fx += xx[zx];
      for (let zx = Ux; zx < xx.length; zx++) fx += xx[zx];
      return fx
    }
    const vx = 62;

    function dx(xx) {
      let px = "so:";
      const gx = Nx(xx, xx.length, vx - px.length);
      for (let Zx = 0; Zx < gx; Zx++) px += xx[Zx];
      return px
    }
    const Yx = "BABYLON ",
      qx = "DECODE ",
      hx = "BABYLON@ ",
      nx = "BABYLON~ ",
      ox = "BABYLON~@ ",
      Lx = "BABYLON+ ";

    function Tx(xx) {
      return dx(Yx + xx)
    }

    function Cx(xx) {
      return dx(nx + xx)
    }

    function Hx(xx, px) {
      return dx(hx + xx + " " + px)
    }

    function Bx(xx, px) {
      return dx(ox + xx + " " + px)
    }

    function ex(xx) {
      return dx(qx + xx)
    }
    const Xx = ["1", "2+", "10+", "100+", "1000+"];

    function yx(xx, px) {
      return dx(Lx + xx + " " + function(xx) {
        return Xx[xx >= 1e3 ? 4 : xx >= 100 ? 3 : xx >= 10 ? 2 : xx >= 2 ? 1 : 0]
      }(px))
    }
  },
  44788: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    const Zx = {
      roomsPerServerMax: 30,
      timeForPlayerToConnect: 3e4,
      seatReservationSeconds: 15,
      healthWindowMs: 3e5,
      minAttemptsForRoomHealthWindow: 6,
      minAttemptsForServerHealthWindow: 20,
      minAttemptsForEmptyServerHealthWindow: 6,
      playerTimeoutThreshold: .8,
      gameServerMatchmakingHeartbeatInterval: 2e3,
      gameServerMatchmakingAnalyticsHeartbeatInterval: 1e4,
      SetRoomsHeartbeatBackoffMultiplier: 1.5,
      SetRoomsHeartbeatMaxInterval: 1e4,
      AnalyticsHeartbeatBackoffMultiplier: 1.2,
      AnalyticsHeartbeatMaxInterval: 3e4,
      defaultSubtractionFromMaxPlayersForSoftCap: 2,
      saveExpectedPlayersEvery: 1e4,
      unregisterFrozenGameServersIntervalMs: 1e3,
      gameServerFrozenThresholdMs: 3e4,
      matchmakingSkipsDrainingLobbies: !0,
      minNotDrainingShareToSkipDrainingLobbies: .5,
      drainingSessionLobbyFillMs: 3e5
    }
  },
  42462: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(3027);
    const Px = ["none", "idle", "now"];

    function Ux() {
      const xx = () => (0, Zx.A)();
      return {
        memoryBytes: () => (0, Zx.r)().buffer.byteLength,
        reserveUpFront: px => xx().Vs(px),
        reserveAhead: px => xx().Os(px),
        setCeiling: px => {
          xx().Ms(px)
        },
        lowWater: () => Px[xx().Ws()] ?? "none",
        stats: () => function(xx) {
          const px = new Uint32Array((0, Zx.r)().buffer, xx, 17),
            gx = xx => px[xx] ?? 0,
            Px = xx => ({
              upFront: gx(xx),
              ahead: gx(xx + 1),
              onDemandInFrame: gx(xx + 2),
              onDemand: gx(xx + 3)
            });
          return {
            memoryBytes: gx(0),
            initialBytes: gx(1),
            liveBytes: gx(2),
            peakLiveBytes: gx(3),
            headroomBytes: gx(4),
            unusedBytes: gx(5),
            ceilingBytes: gx(6),
            reservesRefused: gx(7),
            grows: Px(8),
            grownBytes: Px(12),
            allocationsRefused: gx(16)
          }
        }(xx().Gs()),
        takeBallast: () => xx().Ss(),
        takePressure: () => xx().Es()
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);