export const id = 279;
export const ids = [279];
export const modules = {
  39819: (xx, Ex, Hx) => {
    function Kx(xx, Ex, Hx) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(xx, Ex).getContext("2d", Hx);
      const Kx = document.createElement("canvas");
      return Kx.width = xx, Kx.height = Ex, Kx.getContext("2d", Hx)
    }

    function rx(xx, Ex) {
      return xx.getContext("2d", Ex)
    }
    Hx.d(Ex, {
      d: () => rx,
      h: () => Kx
    })
  },
  40062: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox
    });
    const Kx = 1 << 20,
      rx = 1 << 21,
      vx = 1024,
      Bx = 2048;

    function ox(xx, Ex, Hx) {
      const ox = xx + Kx,
        fx = Ex + vx,
        cx = Hx + Kx;
      return ox < 0 || ox >= rx || cx < 0 || cx >= rx || fx < 0 || fx >= Bx ? -1 : (ox * rx + cx) * Bx + fx
    }
  },
  40059: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx,
      f: () => Bx,
      i: () => rx,
      l: () => vx,
      n: () => Tx,
      o: () => cx,
      p: () => fx,
      r: () => ox
    });
    Hx(5277);
    Hx(40062);

    function Kx(xx) {}

    function rx(xx) {}

    function vx(xx) {}

    function Bx(xx) {}

    function ox(xx) {}

    function fx(xx, Ex, Hx) {}

    function cx(xx) {}

    function Tx(xx) {}
  },
  40050: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ax,
      d: () => Yx,
      f: () => Nx,
      g: () => Dx,
      j: () => Wx,
      m: () => qx,
      o: () => gx,
      q: () => ux,
      s: () => dx,
      u: () => Gx,
      x: () => wx,
      y: () => ex,
      z: () => Ax,
      B: () => Ux,
      E: () => zx,
      F: () => Vx,
      G: () => lx
    });
    var Kx = Hx(7155),
      rx = Hx(40052),
      vx = (Hx(40059), Hx(16));
    class Bx {
      constructor(xx, Ex) {
        this.memory = xx, this.access = Ex, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new vx.l(0), this.f32 = new vx.g(0), this.u8 = new vx.c(0), this.dataView = new vx.h(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, vx.L)(this.memory()), this.u32 = new vx.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new vx.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new vx.c(this.buffer, this.ptr, this.capacity), this.dataView = new vx.h(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, vx.L)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(xx) {
        return !!this.fits(xx) || (this.dropped++, !1)
      }
      fits(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const Hx = Ex + xx;
        return Hx <= this.capacity || Hx <= Kx.Tc && 0 !== this.access.reserve(Hx) && (this.refresh(), Hx <= this.capacity)
      }
      consume(xx) {
        const Ex = this.cursor - xx;
        Ex > 0 && xx > 0 && (this.ensureViews(), this.u8.copyWithin(0, xx, this.cursor)), this.cursor = Ex > 0 ? Ex : 0
      }
      writeRecord(xx, Ex, Hx, rx, vx) {
        if (!this.room(Kx.Ab)) return !1;
        const Bx = this.cursor >>> 2;
        return this.u32[Bx] = 65535 & xx | (65535 & Ex) << 16, this.f32[Bx + 1] = Hx, this.f32[Bx + 2] = rx, this.u32[Bx + 3] = vx >>> 0, this.cursor += Kx.Ab, !0
      }
      writeOptions(xx, Ex) {
        const Hx = Ex.byteLength,
          rx = Kx.Ab + (0, Kx.Ie)(Hx);
        if (!this.fits(rx)) return !1;
        const vx = this.cursor,
          Bx = vx >>> 2;
        this.u32[Bx] = Kx.Bb.Options, this.u32[Bx + 1] = Hx, this.u32[Bx + 2] = 0, this.u32[Bx + 3] = xx >>> 0;
        const ox = vx + Kx.Ab;
        return this.u8.set(Ex, ox), this.u8.fill(0, ox + Hx, vx + rx), this.cursor += rx, !0
      }
      writeWorkerRecord(xx, Ex, Hx, rx, vx, Bx) {
        const ox = Bx.byteLength,
          fx = Kx.Zd + (0, Kx.Ie)(ox);
        if (ox > Kx.Wd) return this.dropped++, !1;
        if (!this.room(fx)) return !1;
        const cx = this.cursor,
          Tx = cx >>> 2;
        this.u32[Tx] = xx >>> 0, this.u32[Tx + 1] = 65535 & Ex | (65535 & Hx) << 16, this.u32[Tx + 2] = rx >>> 0, this.u32[Tx + 3] = vx >>> 0, this.u32[Tx + 4] = ox;
        const px = cx + Kx.Zd;
        return this.u8.set(Bx, px), this.u8.fill(0, px + ox, cx + fx), this.cursor += fx, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(xx, Ex) {
        return this.writeNet(Kx.ic.Frame, xx, Ex)
      }
      writeOpen(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Kx.ic.Open, xx, fx(Ex))
      }
      writeClose(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Kx.ic.Close, xx, fx(Ex))
      }
      writeNet(xx, Ex, Hx) {
        const rx = Hx.byteLength,
          vx = Kx.ec + (0, Kx.Ie)(rx);
        if (rx > Kx._b) return this.dropped++, !1;
        if (!this.room(vx)) return !1;
        const Bx = this.cursor;
        this.u32[Bx >>> 2] = rx, this.u32[1 + (Bx >>> 2)] = (0, Kx.Ge)(xx, Ex);
        const ox = Bx + Kx.ec;
        return this.u8.set(Hx, ox), this.u8.fill(0, ox + rx, Bx + vx), this.cursor += vx, !0
      }
      Up(xx, Ex, Hx) {
        const rx = Kx.s + (0, Kx.Ie)(Hx);
        if (!this.room(rx)) return -1;
        const vx = this.cursor;
        this.u32[vx >>> 2] = 65535 & xx | (65535 & Ex) << 16, this.u32[1 + (vx >>> 2)] = Hx;
        const Bx = vx + Kx.s;
        return this.u8.fill(0, Bx, vx + rx), this.cursor += rx, Bx
      }
      growForCmd(xx) {
        return this.fits(Kx.s + (0, Kx.Ie)(xx), 0)
      }
      writeCmd(xx, Ex, Hx) {
        const Kx = this.Up(xx, Ex, Hx.byteLength);
        return !(Kx < 0) && (this.u8.set(Hx, Kx), !0)
      }
      copyWritten(xx, Ex) {
        return this.ensureViews(), this.u8.slice(xx, xx + Ex)
      }
    }
    const ox = new vx.c(0);

    function fx(xx) {
      if (0 === xx) return ox;
      const Ex = new vx.c(Kx.cc);
      for (let Hx = 0; Hx < Kx.cc; Hx++) Ex[Hx] = xx >>> 8 * Hx & 255;
      return Ex
    }
    class cx {
      constructor(xx, Ex) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Bx(Ex, {
          ptr: () => xx.Jh(),
          capacity: () => xx.rxx(),
          reserve: Ex => xx.nxx(Ex)
        }), this.net = new Bx(Ex, {
          ptr: () => xx.Zxx(),
          capacity: () => xx.Pxx(),
          reserve: Ex => xx.wxx(Ex)
        }), this.worker = new Bx(Ex, {
          ptr: () => xx.KEx(),
          capacity: () => xx.HEx(),
          reserve: Ex => xx.Dxx(Ex)
        }), this.cmd = new Bx(Ex, {
          ptr: () => xx.N_(),
          capacity: () => xx.L_(),
          reserve: Ex => xx.i_(Ex)
        })
      }
      reset(xx, Ex, Hx) {
        this.input.consume(xx), this.worker.consume(Ex), this.cmd.consume(Hx)
      }
    }
    var Tx = Hx(5450),
      px = Hx(39744),
      hx = Hx(4003),
      Px = Hx(7146),
      Zx = Hx(40067);
    const jx = 1 << 24,
      Yx = "coreFrame",
      Sx = "fatalStatus",
      dx = "otherCall",
      Gx = "coreRings",
      ux = "netIn",
      ax = "abi",
      Rx = "netOut",
      tx = "workerOut",
      Ax = "worldgenHost",
      bx = "eventWalker",
      Qx = "netEvent",
      nx = "envEvent",
      wx = "sharedTables",
      Dx = "inputAction",
      Fx = "frameSends",
      Xx = new Set([bx, Qx, nx, Fx, Dx, wx]),
      qx = "wasmMemory",
      gx = "meshHost";

    function Vx(xx, Ex) {
      xx.forEachWorkerOut(((Hx, rx, vx) => {
        if ((0, Kx.xe)(Hx)) try {
          var Bx;
          null === (Bx = Ex.worldgen) || void 0 === Bx || Bx.take(Hx, vx)
        } catch (fx) {
          xx.crash(Ax, fx)
        } else try {
          var ox;
          null === (ox = Ex.mesh) || void 0 === ox || ox.take(Hx, rx, vx)
        } catch (fx) {
          xx.crash(gx, fx)
        }
      }))
    }
    const Ix = 1048576;

    function lx(xx, Ex) {
      let Hx = !1;
      const Kx = () => {
        Hx = !1, Ex()
      };
      return () => {
        !Hx && xx.cursor >= Ix && (Hx = !0, queueMicrotask(Kx))
      }
    }
    const yx = new Set([Sx, dx, Ax, gx]);

    function Ux(xx) {
      return Xx.has(xx.site) ? xx.error instanceof WebAssembly.RuntimeError || (0, rx.j)(xx.error) : !yx.has(xx.site) && xx.error instanceof Error
    }
    const kx = "events",
      Mx = [],
      Jx = "debugLog",
      ex = "terrainTextures",
      mx = "setShaderPack",
      Lx = "sunShadowTextures",
      Ox = "joinWarm",
      Wx = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      ix = new TextDecoder;

    function zx(xx, Ex) {
      const {
        site: Hx,
        error: rx,
        header: vx
      } = xx, Bx = vx ? (0, Kx.re)(vx.lastError) : "noFrame", ox = `CORE-${Hx===Sx?Bx:Hx}`, fx = null === rx || void 0 === rx ? "" : ` ${(0,px.j)(rx)}`, cx = {
        site: Hx,
        wasmBuild: Ex.wasm,
        clientVersion: Ex.client
      };
      return vx && (cx.status = String(vx.status), cx.lastError = Bx, cx.lastErrorCode = String(vx.lastError), cx.lastErrorDetail = String(vx.lastErrorDetail), cx.errorCount = String(vx.errorCount), cx.frameIndex = String(vx.frameIndex), cx.tickIndex = String(vx.tickIndex)), {
        code: ox,
        message: `core ${Hx}, last error ${Bx};${fx}`,
        details: cx
      }
    }
    class Nx {
      constructor(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = xx, this.memory = Ex, this.handlers = Hx, this.webGpu = Kx, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: Mx,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new cx(xx, Ex)
      }
      get netKeptFrames() {
        return this.keptFrames
      }
      get netWrittenSinceFrame() {
        return this.rings.net.cursor - this.netKept
      }
      hasPendingCommands() {
        return this.rings.cmd.cursor > 0
      }
      framePaces(xx) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.Hxx(xx)
        } catch (Ex) {
          return this.crash(Yx, Ex), !1
        }
      }
      renderMid(xx) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return Kx.Vb.Refused;
        try {
          return this.core.Wh(xx, this.rings.input.cursor)
        } catch (Ex) {
          return this.crash(Yx, Ex), Kx.Vb.Refused
        }
      }
      midRefusal(xx) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.hxx) return jx;
        try {
          return this.core.hxx(xx)
        } catch (Ex) {
          return this.crash(Yx, Ex), jx
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(xx, Ex) {
        var Hx;
        let vx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Bx,
          net: ox,
          worker: fx,
          cmd: cx
        } = this.rings, Tx = ox.cursor, px = Ex && !this.drawsHeld;
        let hx = Kx.N.Fatal;
        const jx = Bx.cursor,
          dx = fx.cursor,
          Gx = cx.cursor;
        let ax, Rx = null;
        const tx = this.handlers.onSends;
        try {
          const Ex = (px ? Kx.ib.Draws : 0) | (vx ? Kx.ib.NetAll : 0) | (tx ? Kx.ib.StopForSends : 0);
          hx = (0, Zx.g)((() => {
            let Hx = this.core.frame(xx, jx, ox.cursor, dx, Ex, Gx);
            for (; Hx === Kx.Bd && tx;) {
              var rx;
              if (ax ??= null === (rx = this.gameHost) || void 0 === rx ? void 0 : rx.takeFault(), void 0 === ax && !this.takeSends(tx)) return Kx.N.Fatal;
              Hx = this.core.EP()
            }
            return Hx
          }))
        } catch (ex) {
          Rx = {
            error: ex
          }
        }
        this.coreReturnedMs = performance.now(), ax ??= null === (Hx = this.gameHost) || void 0 === Hx ? void 0 : Hx.takeFault();
        const Ax = this.stopped || null !== Rx || void 0 !== ax;
        this.rings.reset(Ax ? Bx.cursor : jx, Ax ? fx.cursor : dx, Ax ? cx.cursor : Gx);
        const nx = null === Rx && void 0 === ax,
          wx = nx && !this.stopped && hx === Kx.N.Fatal && 0 === this.core.uj(),
          Dx = nx && !wx ? this.headerView() : null,
          Fx = wx ? {
            ...null !== (Xx = this.lastHeader) && void 0 !== Xx ? Xx : (0, Kx.Me)(new Uint32Array(Kx.nb)),
            status: Kx.N.Fatal,
            lastError: Kx.J.CoreBusy,
            lastErrorDetail: 0
          } : null === Dx ? null : (0, Kx.Me)(Dx);
        var Xx;
        null !== Fx && (this.lastHeader = Fx);
        const qx = null !== Fx && hx !== Kx.N.Fatal,
          gx = qx && null !== Dx ? Dx[Kx.qb.NetInKept] : 0,
          Vx = qx && gx <= Tx && gx % 4 === 0 ? gx : null;
        var Ix, lx;
        null !== Fx && null !== Vx && hx === Kx.N.Errors && (null === (Ix = (lx = this.handlers).onErrors) || void 0 === Ix || Ix.call(lx, Fx));
        const yx = null === Vx ? Mx : this.readEvents(Tx);
        if (ox.consume(Tx - (null !== Vx && void 0 !== Vx ? Vx : 0)), this.netKept = null !== Vx && void 0 !== Vx ? Vx : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Rx) return this.crash(Yx, void 0 === ax || ax instanceof rx.c ? Rx.error : ax), !1;
        if (void 0 !== ax || null === Fx) return this.crashOn(Yx, ax), !1;
        if (wx) return this.crash(Sx, null), !1;
        const Ux = this.headerView()[Kx.qb.FrameDraw];
        if (this.lastFrameKind = (0, Px.f)(px, Ux), hx === Kx.N.Fatal) return this.crash(Sx, null), !1;
        if (null === Vx) return this.crash(ux, `the core kept ${gx} of ${Tx} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const xx = this.frameEvents,
            Ex = this.headerView();
          xx.ptr = Ex[Kx.qb.EventsPtr], xx.len = Ex[Kx.qb.EventsLen], xx.net = yx, xx.kind = this.lastFrameKind;
          try {
            this.eventWalker(xx)
          } catch (ex) {
            return this.crashOn(bx, ex), !1
          }
          return this.handEnvEvents()
        }
        for (const Kx of yx) {
          if (this.stopped) return !1;
          try {
            var kx, Jx;
            null === (kx = (Jx = this.handlers).onNetEvent) || void 0 === kx || kx.call(Jx, Kx)
          } catch (ex) {
            return this.crashOn(Qx, ex), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const vx of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var xx, Ex;
            null === (xx = (Ex = this.handlers).onReconnectGrace) || void 0 === xx || xx.call(Ex, vx)
          } catch (rx) {
            return this.crashOn(Qx, rx), !1
          }
        }
        for (const vx of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var Hx, Kx;
            null === (Hx = (Kx = this.handlers).onEnvEvent) || void 0 === Hx || Hx.call(Kx, vx)
          } catch (rx) {
            return this.crashOn(nx, rx), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(xx) {
        this.eventWalker = xx
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: xx
        } = this.rings;
        try {
          const Ex = this.unsentUiPrefs;
          Ex && xx.writeRecord(Kx.Bb.UiPrefs, 0, Ex.nametagCutDistance, 0, (0, Kx.Ne)(Ex)) && (this.unsentUiPrefs = null);
          const Hx = this.unsentEnvPrefs;
          Hx && xx.writeRecord(Kx.Bb.EnvPrefs, (0, Kx.ue)(Hx), Hx.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const rx = this.unsentLookPrefs;
          rx && xx.writeRecord(Kx.Bb.Sensitivity, 0, rx.mouse, rx.touch, (0, hx.h)(rx.fovPercent)) && (this.unsentLookPrefs = null);
          let vx = 0;
          for (const {
              aux: Kx,
              payload: Bx
            }
            of this.unsentOptions) {
            if (!xx.writeOptions(Kx, Bx)) {
              if (xx.cursor > 0) break;
              this.optionsDropped++
            }
            vx++
          }
          vx > 0 && this.unsentOptions.splice(0, vx)
        } catch (Ex) {
          return this.crash(Gx, Ex), !1
        }
        return !0
      }
      setHoldDraws(xx) {
        this.drawsHeld = xx
      }
      setUiPrefs(xx) {
        this.unsentUiPrefs = {
          ...xx
        }
      }
      setEnvPrefs(xx) {
        this.unsentEnvPrefs = {
          ...xx
        }
      }
      setLookPrefs(xx) {
        this.unsentLookPrefs = {
          ...xx
        }
      }
      queueOptions(xx, Ex) {
        return !this.isStopped && (Ex.byteLength > Kx.mc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: xx,
          payload: Ex
        }), !0))
      }
      setChunkCap(xx) {
        return this.callCore("setChunkCap", null, (Ex => Ex.yxx(xx)))
      }
      shedMemory(xx) {
        const Ex = this.callCore("shedMemory", null, (Ex => Ex.ixx(xx)));
        return 0 === Ex ? null : Ex
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (xx => {
          xx.axx()
        }))
      }
      addDistanceInUse() {
        const xx = this.callCore("addDistanceInUse", null, (xx => xx.y_()));
        return 0 === xx ? null : xx
      }
      setChunkAddDistance(xx, Ex) {
        return this.callCore("setChunkAddDistance", !1, (Hx => Hx.lxx(xx, Ex)))
      }
      setGameHost(xx) {
        return this.callCore("setGameHost", !1, (Ex => (Ex.Exx(xx), this.gameHost = xx, !0)))
      }
      setAntiCheatProbes(xx) {
        return this.callCore("setAntiCheatProbes", !1, (Ex => Ex.Vxx(xx)))
      }
      setAmbientOcclusion(xx) {
        this.callCore("setAmbientOcclusion", void 0, (Ex => {
          Ex.gxx(xx)
        }))
      }
      setPoseLod(xx) {
        this.callCore("setPoseLod", void 0, (Ex => {
          Ex.Jxx(xx)
        }))
      }
      setReleaseHiddenDayNight(xx) {
        this.callCore("setReleaseHiddenDayNight", void 0, (Ex => {
          Ex.UW(xx)
        }))
      }
      setDebugLog(xx, Ex) {
        this.callCore(Jx, void 0, (Hx => {
          Hx.zh(xx, Ex)
        }))
      }
      takeDebugLog(xx) {
        return this.callCore(Jx, [], (Ex => Ex.Nh(xx)))
      }
      setTextureLayers(xx) {
        return this.callCore("setTextureLayers", !1, (Ex => Ex.Wxx(xx)))
      }
      setBlockColours(xx) {
        let {
          blocks: Ex,
          counts: Hx,
          values: Kx
        } = xx;
        return this.callCore("setBlockColours", !1, (xx => xx.dW(Ex, Hx, Kx)))
      }
      terrainTextureNames() {
        return this.callCore(ex, [], (xx => xx.EEx()))
      }
      setTerrainTextures(xx, Ex, Hx, Kx) {
        return this.callCore(ex, !1, (rx => rx.Oxx(xx, Hx, Ex, Kx)))
      }
      setShaderPack(xx, Ex, Hx, Kx, rx, vx) {
        return this.callCore(mx, !1, (Bx => {
          var ox, fx;
          return null !== (ox = null === (fx = Bx.mxx) || void 0 === fx ? void 0 : fx.call(Bx, xx, Ex, Hx, Kx, rx, vx)) && void 0 !== ox && ox
        }))
      }
      setShaderPackPreset(xx, Ex) {
        return this.callCore(mx, !1, (Hx => {
          var Kx, rx;
          return null !== (Kx = null === (rx = Hx.Yq) || void 0 === rx ? void 0 : rx.call(Hx, xx, Ex)) && void 0 !== Kx && Kx
        }))
      }
      warmBeforeJoin(xx, Ex) {
        Ex !== Wx.Joined && (0, Tx.f)(this.webGpu) || this.callCore(Ox, void 0, (Hx => {
          var Kx;
          null === (Kx = Hx.w6) || void 0 === Kx || Kx.call(Hx, xx, Ex)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Ox, null, (xx => {
          var Ex, Hx;
          return null !== (Ex = null === (Hx = xx.H0) || void 0 === Hx ? void 0 : Hx.call(xx)) && void 0 !== Ex ? Ex : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(Lx, null, (xx => {
          var Ex, Hx;
          return null !== (Ex = null === (Hx = xx.Nxx) || void 0 === Hx ? void 0 : Hx.call(xx)) && void 0 !== Ex ? Ex : null
        }))
      }
      setSunShadowTexture(xx, Ex, Hx, Kx, rx) {
        this.callCore(Lx, void 0, (vx => {
          var Bx;
          null === (Bx = vx.Lxx) || void 0 === Bx || Bx.call(vx, xx, Ex, Hx, Kx, rx)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(Lx, [], (xx => {
          var Ex, Hx;
          return null !== (Ex = null === (Hx = xx.sxx) || void 0 === Hx ? void 0 : Hx.call(xx)) && void 0 !== Ex ? Ex : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(Lx, null, (xx => {
          var Ex, Hx;
          return null !== (Ex = null === (Hx = xx.Cxx) || void 0 === Hx ? void 0 : Hx.call(xx)) && void 0 !== Ex ? Ex : null
        }))
      }
      callCore(xx, Ex, Hx) {
        if (this.stopped) return Ex;
        try {
          return Hx(this.core)
        } catch (Kx) {
          return this.crash(xx, Kx), Ex
        }
      }
      readEvents(xx) {
        this.netOffsets.length = 0;
        const Ex = this.headerView(),
          Hx = Ex[Kx.qb.EventsPtr],
          rx = Ex[Kx.qb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === rx) return Mx;
        const vx = [],
          Bx = this.memory().buffer;
        if (Hx % 4 !== 0 || Hx + rx > Bx.byteLength) return this.crash(kx, `events of ${rx} bytes at ${Hx} outside ${Bx.byteLength} bytes of memory`), Mx;
        const ox = new DataView(Bx, Hx, rx),
          fx = this.rings.net,
          cx = (Ex, Hx) => Ex + Hx <= xx ? fx.copyWritten(Ex, Hx) : null;
        let Tx = 0;
        for (; Tx < rx;) {
          const xx = Tx + Kx.Z,
            Ex = xx <= rx ? ox.getUint32(Tx, !0) : -1,
            fx = Ex >>> 16;
          if (Ex < 0 || fx > rx - xx) return this.crash(kx, `event record at ${Tx} overruns its ${rx} bytes`), Mx;
          const nx = 65535 & Ex,
            wx = Ex => ox.getUint32(xx + 4 * Ex, !0);
          if (nx === Kx.bb.RawMessage) {
            const xx = fx >= Kx.Xc.BYTES ? 65535 & wx(1) : -1,
              Ex = xx === Kx.Xc.STRING_TYPE,
              Hx = fx === (Ex ? Kx.Xc.STRING_TYPE_BYTES : Kx.Xc.BYTES) ? cx(wx(2), wx(3)) : null,
              rx = Ex && Hx ? cx(wx(4), wx(5)) : null;
            if (!Hx || Ex && !rx) return this.crash(kx, `RawMessage at ${Tx} of ${fx} bytes names bytes outside net-in`), Mx;
            this.netOffsets.push(Tx), vx.push({
              type: "message",
              conn: wx(0),
              TT: xx,
              payloadKind: wx(1) >>> 16,
              payload: Hx,
              stringType: rx ? ix.decode(rx) : null
            })
          } else if (nx === Kx.bb.CoreErrors) {
            var px, hx;
            const xx = fx >= 4 ? wx(0) : -1;
            if (xx < 0 || xx > Kx.I.PAIRS_MAX || fx !== 4 * (Kx.I.FIXED_WORDS + Kx.I.PAIR_WORDS * xx)) return this.crash(kx, `CoreErrors at ${Tx} of ${fx} bytes`), Mx;
            const Ex = [];
            for (let Hx = 0; Hx < xx; Hx++) Ex.push({
              code: wx(1 + 2 * Hx),
              detail: wx(2 + 2 * Hx)
            });
            null === (px = (hx = this.handlers).onCoreErrors) || void 0 === px || px.call(hx, Ex, wx(1 + 2 * xx))
          } else if (nx === Kx.bb.RenderReload) {
            var Px, Zx;
            if (fx !== Kx.gd.BYTES) return this.crash(kx, `RenderReload at ${Tx} of ${fx} bytes`), Mx;
            null === (Px = (Zx = this.handlers).onRenderReload) || void 0 === Px || Px.call(Zx, wx(0), wx(1), wx(2))
          } else if (nx === Kx.bb.JoinPreloadEnded) {
            var jx, Yx;
            if (fx !== Kx.Gb.BYTES) return this.crash(kx, `JoinPreloadEnded at ${Tx} of ${fx} bytes`), Mx;
            null === (jx = (Yx = this.handlers).onJoinPreloadEnded) || void 0 === jx || jx.call(Yx, {
              chunks: wx(Kx.Gb.CHUNKS),
              bytes: wx(Kx.Gb.BYTES_HELD),
              asked: wx(Kx.Gb.ASKED),
              replaced: wx(Kx.Gb.REPLACED),
              dropped: wx(Kx.Gb.DROPPED)
            })
          } else if (nx === Kx.bb.Images) {
            var Sx, dx;
            null === (Sx = (dx = this.handlers).onImages) || void 0 === Sx || Sx.call(dx, new Uint8Array(Bx.slice(Hx + xx, Hx + xx + fx)))
          } else if (nx === Kx.bb.ModelRequests)
            for (let Hx = 0; Hx < fx >>> 2; Hx++) {
              var Gx, ux;
              null === (Gx = (ux = this.handlers).onModelRequest) || void 0 === Gx || Gx.call(ux, wx(Hx))
            } else if (nx === Kx.bb.ModelTaken) {
              var ax, Rx;
              if (fx < 4) return this.crash(kx, `ModelTaken at ${Tx} of ${fx} bytes`), Mx;
              const xx = new Uint32Array((fx >>> 2) - 1);
              for (let Ex = 0; Ex < xx.length; Ex++) xx[Ex] = wx(1 + Ex);
              null === (ax = (Rx = this.handlers).onModelTaken) || void 0 === ax || ax.call(Rx, wx(0), xx)
            } else if (nx === Kx.bb.TerrainTexturesWanted) {
            var tx, Ax;
            if (0 !== fx) return this.crash(kx, `TerrainTexturesWanted at ${Tx} of ${fx} bytes`), Mx;
            null === (tx = (Ax = this.handlers).onTerrainTexturesWanted) || void 0 === tx || tx.call(Ax)
          } else if (nx === Kx.bb.KeepAliveDue) {
            var bx, Qx;
            if (fx > Kx.Ib) return this.crash(kx, `KeepAliveDue at ${Tx} of ${fx} bytes`), Mx;
            null === (bx = (Qx = this.handlers).onKeepAlive) || void 0 === bx || bx.call(Qx, new Uint8Array(Bx, Hx + xx, fx).slice())
          } else if (nx === Kx.bb.ConnectionState) {
            if (fx !== Kx.u) return this.crash(kx, `ConnectionState at ${Tx} of ${fx} bytes`), Mx;
            this.netOffsets.push(Tx), vx.push({
              type: "connection",
              conn: wx(0),
              phase: wx(1),
              code: 0 | wx(2)
            })
          } else if (nx === Kx.bb.EnvLighting || nx === Kx.bb.SkyImages) {
            if (fx !== (nx === Kx.bb.EnvLighting ? Kx.Y : Kx.Fd)) return this.crash(kx, `event ${nx} at ${Tx} of ${fx} bytes`), Mx;
            this.envEvents.push({
              kind: nx,
              payload: new Uint8Array(Bx.slice(Hx + xx, Hx + xx + fx))
            })
          } else if (nx === Kx.bb.ReconnectGrace) {
            if (fx !== Kx.zc) return this.crash(kx, `ReconnectGrace at ${Tx} of ${fx} bytes`), Mx;
            const xx = wx(2);
            this.graceEvents.push({
              conn: wx(0),
              graceMs: wx(1),
              sessionBased: 0 !== (xx & Kx.Yc.SessionBased),
              replayOffer: 0 !== (xx & Kx.Yc.ReplayOffer)
            })
          }
          Tx = xx + (0, Kx.Ie)(fx)
        }
        return vx
      }
      takeSends(xx) {
        this.atSendsStop = !0;
        try {
          xx()
        } catch (Ex) {
          this.crashOn(Fx, Ex)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(xx) {
        this.forEachOut(Rx, "net-out", Kx.qb.NetOutPtr, Kx.qb.NetOutLen, Kx.ec, 0, ((Ex, Hx, rx, vx) => {
          const Bx = (0, Kx.Ee)(Hx);
          Bx === Kx.ic.Frame ? xx((0, Kx.Be)(Hx), rx) : this.crash(Rx, `net-out record at ${vx} is kind ${Bx}, not a frame`)
        }))
      }
      forEachWorkerOut(xx) {
        this.forEachOut(tx, "worker-out", Kx.qb.WorkerOutPtr, Kx.qb.WorkerOutLen, Kx.Ud, 4, ((Ex, Hx, rx, vx) => {
          const Bx = 255 & Ex,
            ox = Bx === Kx.je.Init ? this.initOf(rx, vx) : rx;
          null !== ox && xx(Bx, Ex >>> 8 & 16777215, ox)
        }))
      }
      initOf(xx, Ex) {
        const Hx = this.memory().buffer;
        if (xx.byteLength !== Kx.ub) return this.crash(tx, `worker-out Init record at ${Ex} is ${xx.byteLength} bytes, not a view`), null;
        const rx = new DataView(xx.buffer, xx.byteOffset, Kx.ub),
          vx = rx.getUint32(0, !0),
          Bx = rx.getUint32(4, !0);
        return vx + Bx > Hx.byteLength ? (this.crash(tx, `worker-out Init record at ${Ex} names ${Bx} bytes at ${vx} outside ${Hx.byteLength} bytes of memory`), null) : new Uint8Array(Hx, vx, Bx)
      }
      forEachOut(xx, Ex, Hx, rx, vx, Bx, ox) {
        if (!this.headerReadable()) return;
        const fx = this.headerView(),
          cx = fx[Hx],
          Tx = fx[rx];
        if (0 === Tx) return;
        const px = this.memory().buffer;
        if (cx % 4 !== 0 || cx + Tx > px.byteLength) return void this.crash(xx, `${Ex} of ${Tx} bytes at ${cx} outside ${px.byteLength} bytes of memory`);
        const hx = new DataView(px, cx, Tx);
        let Px = 0;
        for (; Px < Tx;) {
          const Hx = Px + vx,
            rx = Hx <= Tx ? hx.getUint32(Px + Bx, !0) : -1;
          if (rx < 0 || rx > Tx - Hx) return void this.crash(xx, `${Ex} record at ${Px} overruns its ${Tx} bytes`);
          if (ox(hx.getUint32(Px, !0), hx.getUint32(Px + 4, !0), new Uint8Array(px, cx + Hx, rx), Px), this.stopped) return;
          Px = Hx + (0, Kx.Ie)(rx)
        }
      }
      forEachEvent(xx) {
        if (this.stopped || null === this.lastHeader) return;
        const Ex = this.headerView(),
          Hx = Ex[Kx.qb.EventsPtr],
          rx = Ex[Kx.qb.EventsLen];
        if (0 === rx) return;
        const vx = this.memory().buffer;
        if (Hx % 4 !== 0 || Hx + rx > vx.byteLength) return void this.crash(kx, `events of ${rx} bytes at ${Hx} outside ${vx.byteLength} bytes of memory`);
        const Bx = new DataView(vx, Hx, rx);
        let ox = 0;
        for (; ox < rx;) {
          const Ex = ox + Kx.Z,
            Hx = Ex <= rx ? Bx.getUint32(ox, !0) : -1,
            vx = Hx >>> 16;
          if (Hx < 0 || vx > rx - Ex) return void this.crash(kx, `event record at ${ox} overruns its ${rx} bytes`);
          xx(65535 & Hx, Bx, Ex, vx), ox = Ex + (0, Kx.Ie)(vx)
        }
      }
      crashOn(xx, Ex) {
        Ex instanceof rx.c ? this.crash(kx, Ex.message) : this.crash(xx, Ex)
      }
      retire() {
        this.stopped = !0
      }
      crash(xx, Ex) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: xx,
          error: Ex,
          header: this.lastHeader
        }))
      }
      headerWord(xx) {
        return this.headerReadable() ? this.headerView()[xx] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(xx) {
        const Ex = this.loadCountWords();
        return null !== Ex && (xx.chunksReceived = Ex[Kx.Ub.ChunksReceived], xx.chunksCancelled = this.headerView()[Kx.qb.ChunksCancelled], xx.chunksStored = Ex[Kx.Ub.ChunksStored], xx.jobsSent = Ex[Kx.Ub.JobsSent], xx.jobsDone = Ex[Kx.Ub.JobsDone], xx.jobsInFlight = Ex[Kx.Ub.JobsInFlight], xx.workersLive = Ex[Kx.Ub.WorkersLive], xx.workersRetired = Ex[Kx.Ub.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var xx, Ex;
        const Hx = null !== (xx = null === (Ex = this.loadCountWords()) || void 0 === Ex ? void 0 : Ex[Kx.Ub.ViewQueuedPrograms]) && void 0 !== xx ? xx : 0;
        return 0 === Hx ? null : Hx - 1
      }
      readFirstViewWait(xx, Ex) {
        const Hx = this.loadCountWords();
        return null === Hx ? null : [Hx[Kx.Ub.FirstViewLinkMs], Hx[Kx.Ub.FirstViewTerrainMs], Hx[Kx.Ub.FirstViewHeldMs], Hx[Kx.Ub.FirstViewOtherMs], Hx[Kx.Ub.FirstViewGaps], Hx[Kx.Ub.FirstViewGapMs], xx, Ex]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const xx = this.core.ih();
        if (0 === xx) return null;
        const Ex = this.memory().buffer;
        return Ex !== this.loadCountsBuffer && (this.loadCountsBuffer = Ex, this.loadCounts = new Uint32Array(Ex, xx, Kx.Kb)), this.loadCounts
      }
      headerView() {
        const xx = this.memory().buffer;
        return xx !== this.headerBuffer && (this.headerBuffer = xx, this.header = new Uint32Array(xx, this.core.uj(), Kx.nb)), this.header
      }
    }
  },
  40067: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx,
      g: () => vx
    });
    var Kx = Hx(6999);
    let rx = null;

    function vx(xx) {
      rx = {
        scanned: !1
      };
      try {
        return xx()
      } finally {
        rx = null
      }
    }

    function Bx() {
      const xx = rx;
      if (null === xx) return (0, Kx.c)();
      const Ex = (0, Kx.c)(!xx.scanned);
      return xx.scanned = !0, Ex
    }
  },
  40166: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx
    });
    const Kx = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39904: (xx, Ex, Hx) => {
    function Kx() {
      return Hx(39909)
    }

    function rx() {
      return Hx(39915)
    }

    function vx(xx) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
    }
    Hx.d(Ex, {
      c: () => vx,
      e: () => Kx,
      g: () => rx
    })
  },
  39744: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox,
      g: () => vx,
      j: () => cx
    });
    var Kx = Hx(16);
    const rx = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function vx(xx) {
      if (xx instanceof WebAssembly.RuntimeError) return !0;
      const Ex = xx instanceof Error ? xx.stack : void 0;
      return "string" === typeof Ex && rx.test(Ex)
    }
    const Bx = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function ox(xx) {
      var Ex;
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(xx instanceof Error) || !Bx.test(xx.message)) return {};
      if (!("detached" in Hx)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Kx.Y)(null === (Ex = (0, Kx.Q)(Hx, "detached")) || void 0 === Ex ? void 0 : Ex.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const fx = 500;

    function cx(xx) {
      let Ex = "[object Object]";
      try {
        Ex = String(xx)
      } catch {}
      if ("[object Object]" !== Ex) return Ex;
      try {
        var Hx, Kx;
        return null !== (Hx = null === (Kx = JSON.stringify(xx)) || void 0 === Kx ? void 0 : Kx.slice(0, fx)) && void 0 !== Hx ? Hx : Ex
      } catch {
        return Ex
      }
    }
  },
  39909: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39915: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);