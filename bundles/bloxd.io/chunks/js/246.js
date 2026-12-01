export const id = 246;
export const ids = [246];
export const modules = {
  38304: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(xx, Hx).getContext("2d", Ox);
      const rx = document.createElement("canvas");
      return rx.width = xx, rx.height = Hx, rx.getContext("2d", Ox)
    }

    function Kx(xx, Hx) {
      return xx.getContext("2d", Hx)
    }
    Ox.d(Hx, {
      e: () => Kx,
      f: () => rx
    })
  },
  38575: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx
    });
    const rx = 1 << 20,
      Kx = 1 << 21,
      hx = 1024,
      cx = 2048;

    function Jx(xx, Hx, Ox) {
      const Jx = xx + rx,
        tx = Hx + hx,
        Sx = Ox + rx;
      return Jx < 0 || Jx >= Kx || Sx < 0 || Sx >= Kx || tx < 0 || tx >= cx ? -1 : (Jx * Kx + Sx) * cx + tx
    }
  },
  38567: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      e: () => cx,
      i: () => Kx,
      k: () => hx,
      m: () => Dx,
      o: () => Sx,
      p: () => tx,
      s: () => Jx
    });
    Ox(5007);
    Ox(38575);

    function rx(xx) {}

    function Kx(xx) {}

    function hx(xx) {}

    function cx(xx) {}

    function Jx(xx) {}

    function tx(xx, Hx, Ox) {}

    function Sx(xx) {}

    function Dx(xx) {}
  },
  38551: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Px,
      h: () => Nx,
      k: () => Cx,
      m: () => bx,
      p: () => Bx,
      q: () => mx,
      t: () => sx,
      v: () => ax,
      x: () => fx,
      A: () => Tx,
      C: () => Gx,
      F: () => Lx,
      I: () => Yx,
      L: () => Ex,
      N: () => gx,
      O: () => nx,
      Q: () => ex
    });
    var rx = Ox(5956),
      Kx = Ox(38560),
      hx = (Ox(38567), Ox(8));
    class cx {
      constructor(xx, Hx) {
        this.memory = xx, this.access = Hx, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.ji = 0, this.u32 = new hx.m(0), this.f32 = new hx.f(0), this.u8 = new hx.c(0), this.dataView = new hx.j(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.ji = this.access.ji(), this.buffer = (0, hx.L)(this.memory()), this.u32 = new hx.m(this.buffer, this.ptr, this.ji >>> 2), this.f32 = new hx.f(this.buffer, this.ptr, this.ji >>> 2), this.u8 = new hx.c(this.buffer, this.ptr, this.ji), this.dataView = new hx.j(this.buffer, this.ptr, this.ji)
      }
      ensureViews() {
        (0, hx.L)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(xx) {
        return !!this.fits(xx) || (this.dropped++, !1)
      }
      fits(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const Ox = Hx + xx;
        return Ox <= this.ji || Ox <= rx.vc && 0 !== this.access.reserve(Ox) && (this.refresh(), Ox <= this.ji)
      }
      consume(xx) {
        const Hx = this.cursor - xx;
        Hx > 0 && xx > 0 && (this.ensureViews(), this.u8.copyWithin(0, xx, this.cursor)), this.cursor = Hx > 0 ? Hx : 0
      }
      writeRecord(xx, Hx, Ox, Kx, hx) {
        if (!this.room(rx.hb)) return !1;
        const cx = this.cursor >>> 2;
        return this.u32[cx] = 65535 & xx | (65535 & Hx) << 16, this.f32[cx + 1] = Ox, this.f32[cx + 2] = Kx, this.u32[cx + 3] = hx >>> 0, this.cursor += rx.hb, !0
      }
      writeOptions(xx, Hx) {
        const Ox = Hx.byteLength,
          Kx = rx.hb + (0, rx.le)(Ox);
        if (!this.fits(Kx)) return !1;
        const hx = this.cursor,
          cx = hx >>> 2;
        this.u32[cx] = rx.jb.Options, this.u32[cx + 1] = Ox, this.u32[cx + 2] = 0, this.u32[cx + 3] = xx >>> 0;
        const Jx = hx + rx.hb;
        return this.u8.set(Hx, Jx), this.u8.fill(0, Jx + Ox, hx + Kx), this.cursor += Kx, !0
      }
      writeWorkerRecord(xx, Hx, Ox, Kx, hx, cx) {
        const Jx = cx.byteLength,
          tx = rx.wd + (0, rx.le)(Jx);
        if (Jx > rx.ud) return this.dropped++, !1;
        if (!this.room(tx)) return !1;
        const Sx = this.cursor,
          Dx = Sx >>> 2;
        this.u32[Dx] = xx >>> 0, this.u32[Dx + 1] = 65535 & Hx | (65535 & Ox) << 16, this.u32[Dx + 2] = Kx >>> 0, this.u32[Dx + 3] = hx >>> 0, this.u32[Dx + 4] = Jx;
        const ox = Sx + rx.wd;
        return this.u8.set(cx, ox), this.u8.fill(0, ox + Jx, Sx + tx), this.cursor += tx, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(xx, Hx) {
        return this.writeNet(rx.Rb.Frame, xx, Hx)
      }
      writeOpen(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(rx.Rb.Open, xx, tx(Hx))
      }
      writeClose(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(rx.Rb.Close, xx, tx(Hx))
      }
      writeNet(xx, Hx, Ox) {
        const Kx = Ox.byteLength,
          hx = rx.Ob + (0, rx.le)(Kx);
        if (Kx > rx.Kb) return this.dropped++, !1;
        if (!this.room(hx)) return !1;
        const cx = this.cursor;
        this.u32[cx >>> 2] = Kx, this.u32[1 + (cx >>> 2)] = (0, rx.ee)(xx, Hx);
        const Jx = cx + rx.Ob;
        return this.u8.set(Ox, Jx), this.u8.fill(0, Jx + Kx, cx + hx), this.cursor += hx, !0
      }
      qo(xx, Hx, Ox) {
        const Kx = rx.l + (0, rx.le)(Ox);
        if (!this.room(Kx)) return -1;
        const hx = this.cursor;
        this.u32[hx >>> 2] = 65535 & xx | (65535 & Hx) << 16, this.u32[1 + (hx >>> 2)] = Ox;
        const cx = hx + rx.l;
        return this.u8.fill(0, cx, hx + Kx), this.cursor += Kx, cx
      }
      growForCmd(xx) {
        return this.fits(rx.l + (0, rx.le)(xx), 0)
      }
      writeCmd(xx, Hx, Ox) {
        const rx = this.qo(xx, Hx, Ox.byteLength);
        return !(rx < 0) && (this.u8.set(Ox, rx), !0)
      }
      copyWritten(xx, Hx) {
        return this.ensureViews(), this.u8.slice(xx, xx + Hx)
      }
    }
    const Jx = new hx.c(0);

    function tx(xx) {
      if (0 === xx) return Jx;
      const Hx = new hx.c(rx.Nb);
      for (let Ox = 0; Ox < rx.Nb; Ox++) Hx[Ox] = xx >>> 8 * Ox & 255;
      return Hx
    }
    class Sx {
      constructor(xx, Hx) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new cx(Hx, {
          ptr: () => xx.Mi(),
          ji: () => xx.Bhx(),
          reserve: Hx => xx.Ncx(Hx)
        }), this.net = new cx(Hx, {
          ptr: () => xx.rcx(),
          ji: () => xx.Ocx(),
          reserve: Hx => xx.Acx(Hx)
        }), this.worker = new cx(Hx, {
          ptr: () => xx.gcx(),
          ji: () => xx.Zcx(),
          reserve: Hx => xx.fcx(Hx)
        }), this.cmd = new cx(Hx, {
          ptr: () => xx.Ghx(),
          ji: () => xx.uhx(),
          reserve: Hx => xx.dhx(Hx)
        })
      }
      reset(xx, Hx, Ox) {
        this.input.consume(xx), this.worker.consume(Hx), this.cmd.consume(Ox)
      }
    }
    var Dx = Ox(4299),
      ox = Ox(38236),
      ix = Ox(3602),
      Xx = Ox(5948),
      Ix = Ox(38577);
    const jx = 1 << 24,
      Nx = "coreFrame",
      Ax = "fatalStatus",
      fx = "otherCall",
      Tx = "coreRings",
      ax = "netIn",
      Px = "abi",
      zx = "netOut",
      Wx = "workerOut",
      Yx = "worldgenHost",
      Fx = "eventWalker",
      ux = "netEvent",
      dx = "envEvent",
      Gx = "sharedTables",
      bx = "inputAction",
      Mx = "frameSends",
      Qx = new Set([Fx, ux, dx, Mx, bx, Gx]),
      mx = "wasmMemory",
      sx = "meshHost";

    function nx(xx, Hx) {
      xx.forEachWorkerOut(((Ox, Kx, hx) => {
        if ((0, rx.Vd)(Ox)) try {
          var cx;
          null === (cx = Hx.worldgen) || void 0 === cx || cx.take(Ox, hx)
        } catch (tx) {
          xx.crash(Yx, tx)
        } else try {
          var Jx;
          null === (Jx = Hx.mesh) || void 0 === Jx || Jx.take(Ox, Kx, hx)
        } catch (tx) {
          xx.crash(sx, tx)
        }
      }))
    }
    const lx = 1048576;

    function ex(xx, Hx) {
      let Ox = !1;
      const rx = () => {
        Ox = !1, Hx()
      };
      return () => {
        !Ox && xx.cursor >= lx && (Ox = !0, queueMicrotask(rx))
      }
    }
    const px = new Set([Ax, fx, Yx, sx]);

    function Ex(xx) {
      return Qx.has(xx.site) ? xx.error instanceof WebAssembly.RuntimeError || (0, Kx.l)(xx.error) : !px.has(xx.site) && xx.error instanceof Error
    }
    const Rx = "events",
      Ux = [],
      qx = "debugLog",
      Lx = "terrainTextures",
      Vx = "sunShadowTextures",
      wx = "joinWarm",
      Bx = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      Zx = new TextDecoder;

    function gx(xx, Hx) {
      const {
        site: Ox,
        error: Kx,
        header: hx
      } = xx, cx = hx ? (0, rx.Pd)(hx.lastError) : "noFrame", Jx = `CORE-${Ox===Ax?cx:Ox}`, tx = null === Kx || void 0 === Kx ? "" : ` ${(0,ox.h)(Kx)}`, Sx = {
        site: Ox,
        wasmBuild: Hx.wasm,
        clientVersion: Hx.client
      };
      return hx && (Sx.status = String(hx.status), Sx.lastError = cx, Sx.lastErrorCode = String(hx.lastError), Sx.lastErrorDetail = String(hx.lastErrorDetail), Sx.errorCount = String(hx.errorCount), Sx.frameIndex = String(hx.frameIndex), Sx.tickIndex = String(hx.tickIndex)), {
        code: Jx,
        message: `core ${Ox}, last error ${cx};${tx}`,
        details: Sx
      }
    }
    class Cx {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = xx, this.memory = Hx, this.handlers = Ox, this.webGpu = rx, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: Ux,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Sx(xx, Hx)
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
          return this.core.Lhx(xx)
        } catch (Hx) {
          return this.crash(Nx, Hx), !1
        }
      }
      renderMid(xx) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return rx.Fb.Refused;
        try {
          return this.core.iA(xx, this.rings.input.cursor)
        } catch (Hx) {
          return this.crash(Nx, Hx), rx.Fb.Refused
        }
      }
      midRefusal(xx) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.Hcx) return jx;
        try {
          return this.core.Hcx(xx)
        } catch (Hx) {
          return this.crash(Nx, Hx), jx
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(xx, Hx) {
        var Ox;
        let hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: cx,
          net: Jx,
          worker: tx,
          cmd: Sx
        } = this.rings, Dx = Jx.cursor, ox = Hx && !this.drawsHeld;
        let ix = rx.E.Fatal;
        const jx = cx.cursor,
          fx = tx.cursor,
          Tx = Sx.cursor;
        let Px, zx = null;
        const Wx = this.handlers.onSends;
        try {
          const Hx = (ox ? rx.V.Draws : 0) | (hx ? rx.V.NetAll : 0) | (Wx ? rx.V.StopForSends : 0);
          ix = (0, Ix.f)((() => {
            let Ox = this.core.frame(xx, jx, Jx.cursor, fx, Hx, Tx);
            for (; Ox === rx.Vc && Wx;) {
              var Kx;
              if (Px ??= null === (Kx = this.gameHost) || void 0 === Kx ? void 0 : Kx.takeFault(), void 0 === Px && !this.takeSends(Wx)) return rx.E.Fatal;
              Ox = this.core.TA()
            }
            return Ox
          }))
        } catch (Lx) {
          zx = {
            error: Lx
          }
        }
        Px ??= null === (Ox = this.gameHost) || void 0 === Ox ? void 0 : Ox.takeFault();
        const Yx = this.stopped || null !== zx || void 0 !== Px;
        this.rings.reset(Yx ? cx.cursor : jx, Yx ? tx.cursor : fx, Yx ? Sx.cursor : Tx);
        const dx = null === zx && void 0 === Px,
          Gx = dx && !this.stopped && ix === rx.E.Fatal && 0 === this.core.KI(),
          bx = dx && !Gx ? this.headerView() : null,
          Mx = Gx ? {
            ...null !== (Qx = this.lastHeader) && void 0 !== Qx ? Qx : (0, rx.pe)(new Uint32Array(rx.$)),
            status: rx.E.Fatal,
            lastError: rx.D.CoreBusy,
            lastErrorDetail: 0
          } : null === bx ? null : (0, rx.pe)(bx);
        var Qx;
        null !== Mx && (this.lastHeader = Mx);
        const mx = null !== Mx && ix !== rx.E.Fatal,
          sx = mx && null !== bx ? bx[rx.ab.NetInKept] : 0,
          nx = mx && sx <= Dx && sx % 4 === 0 ? sx : null;
        var lx, ex;
        null !== Mx && null !== nx && ix === rx.E.Errors && (null === (lx = (ex = this.handlers).onErrors) || void 0 === lx || lx.call(ex, Mx));
        const px = null === nx ? Ux : this.readEvents(Dx);
        if (Jx.consume(Dx - (null !== nx && void 0 !== nx ? nx : 0)), this.netKept = null !== nx && void 0 !== nx ? nx : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== zx) return this.crash(Nx, void 0 === Px || Px instanceof Kx.b ? zx.error : Px), !1;
        if (void 0 !== Px || null === Mx) return this.crashOn(Nx, Px), !1;
        if (Gx) return this.crash(Ax, null), !1;
        const Ex = this.headerView()[rx.ab.FrameDraw];
        if (this.lastFrameKind = (0, Xx.e)(ox, Ex), ix === rx.E.Fatal) return this.crash(Ax, null), !1;
        if (null === nx) return this.crash(ax, `the core kept ${sx} of ${Dx} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const xx = this.frameEvents,
            Hx = this.headerView();
          xx.ptr = Hx[rx.ab.EventsPtr], xx.len = Hx[rx.ab.EventsLen], xx.net = px, xx.kind = this.lastFrameKind;
          try {
            this.eventWalker(xx)
          } catch (Lx) {
            return this.crashOn(Fx, Lx), !1
          }
          return this.handEnvEvents()
        }
        for (const rx of px) {
          if (this.stopped) return !1;
          try {
            var Rx, qx;
            null === (Rx = (qx = this.handlers).onNetEvent) || void 0 === Rx || Rx.call(qx, rx)
          } catch (Lx) {
            return this.crashOn(ux, Lx), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const hx of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var xx, Hx;
            null === (xx = (Hx = this.handlers).onReconnectGrace) || void 0 === xx || xx.call(Hx, hx)
          } catch (Kx) {
            return this.crashOn(ux, Kx), !1
          }
        }
        for (const hx of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var Ox, rx;
            null === (Ox = (rx = this.handlers).onEnvEvent) || void 0 === Ox || Ox.call(rx, hx)
          } catch (Kx) {
            return this.crashOn(dx, Kx), !1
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
          const Hx = this.unsentUiPrefs;
          Hx && xx.writeRecord(rx.jb.UiPrefs, 0, Hx.nametagCutDistance, 0, (0, rx.te)(Hx)) && (this.unsentUiPrefs = null);
          const Ox = this.unsentEnvPrefs;
          Ox && xx.writeRecord(rx.jb.EnvPrefs, (0, rx.Sd)(Ox), Ox.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const Kx = this.unsentLookPrefs;
          Kx && xx.writeRecord(rx.jb.Sensitivity, 0, Kx.mouse, Kx.touch, (0, ix.l)(Kx.fovPercent)) && (this.unsentLookPrefs = null);
          let hx = 0;
          for (const {
              aux: rx,
              payload: cx
            }
            of this.unsentOptions) {
            if (!xx.writeOptions(rx, cx)) {
              if (xx.cursor > 0) break;
              this.optionsDropped++
            }
            hx++
          }
          hx > 0 && this.unsentOptions.splice(0, hx)
        } catch (Hx) {
          return this.crash(Tx, Hx), !1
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
      queueOptions(xx, Hx) {
        return !this.isStopped && (Hx.byteLength > rx.Wb.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: xx,
          payload: Hx
        }), !0))
      }
      setChunkCap(xx) {
        return this.callCore("setChunkCap", null, (Hx => Hx.ucx(xx)))
      }
      shedMemory(xx) {
        const Hx = this.callCore("shedMemory", null, (Hx => Hx.Rcx(xx)));
        return 0 === Hx ? null : Hx
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (xx => {
          xx.Dcx()
        }))
      }
      addDistanceInUse() {
        const xx = this.callCore("addDistanceInUse", null, (xx => xx.Thx()));
        return 0 === xx ? null : xx
      }
      setChunkAddDistance(xx, Hx) {
        return this.callCore("setChunkAddDistance", !1, (Ox => Ox.Fcx(xx, Hx)))
      }
      setGameHost(xx) {
        return this.callCore("setGameHost", !1, (Hx => (Hx.qhx(xx), this.gameHost = xx, !0)))
      }
      setAntiCheatProbes(xx) {
        return this.callCore("setAntiCheatProbes", !1, (Hx => Hx.Wcx(xx)))
      }
      setAmbientOcclusion(xx) {
        this.callCore("setAmbientOcclusion", void 0, (Hx => {
          Hx.zcx(xx)
        }))
      }
      setPoseLod(xx) {
        this.callCore("setPoseLod", void 0, (Hx => {
          Hx.Qcx(xx)
        }))
      }
      setDebugLog(xx, Hx) {
        this.callCore(qx, void 0, (Ox => {
          Ox.IA(xx, Hx)
        }))
      }
      takeDebugLog(xx) {
        return this.callCore(qx, [], (Hx => Hx.jA(xx)))
      }
      setTextureLayers(xx) {
        return this.callCore("setTextureLayers", !1, (Hx => Hx.Ecx(xx)))
      }
      setBlockColours(xx) {
        let {
          blocks: Hx,
          counts: Ox,
          values: rx
        } = xx;
        return this.callCore("setBlockColours", !1, (xx => xx.kKx(Hx, Ox, rx)))
      }
      terrainTextureNames() {
        return this.callCore(Lx, [], (xx => xx.Bcx()))
      }
      setTerrainTextures(xx, Hx, Ox, rx) {
        return this.callCore(Lx, !1, (Kx => Kx.pcx(xx, Ox, Hx, rx)))
      }
      setShaderPack(xx, Hx, Ox, rx, Kx, hx) {
        return this.callCore("setShaderPack", !1, (cx => {
          var Jx, tx;
          return null !== (Jx = null === (tx = cx.lcx) || void 0 === tx ? void 0 : tx.call(cx, xx, Hx, Ox, rx, Kx, hx)) && void 0 !== Jx && Jx
        }))
      }
      warmBeforeJoin(xx, Hx) {
        Hx !== Bx.Joined && (0, Dx.g)(this.webGpu) || this.callCore(wx, void 0, (Ox => {
          var rx;
          null === (rx = Ox.Uhx) || void 0 === rx || rx.call(Ox, xx, Hx)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(wx, null, (xx => {
          var Hx, Ox;
          return null !== (Hx = null === (Ox = xx.vKx) || void 0 === Ox ? void 0 : Ox.call(xx)) && void 0 !== Hx ? Hx : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(Vx, null, (xx => {
          var Hx, Ox;
          return null !== (Hx = null === (Ox = xx.Ucx) || void 0 === Ox ? void 0 : Ox.call(xx)) && void 0 !== Hx ? Hx : null
        }))
      }
      setSunShadowTexture(xx, Hx, Ox, rx, Kx) {
        this.callCore(Vx, void 0, (hx => {
          var cx;
          null === (cx = hx.ecx) || void 0 === cx || cx.call(hx, xx, Hx, Ox, rx, Kx)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(Vx, [], (xx => {
          var Hx, Ox;
          return null !== (Hx = null === (Ox = xx.Vcx) || void 0 === Ox ? void 0 : Ox.call(xx)) && void 0 !== Hx ? Hx : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(Vx, null, (xx => {
          var Hx, Ox;
          return null !== (Hx = null === (Ox = xx.qcx) || void 0 === Ox ? void 0 : Ox.call(xx)) && void 0 !== Hx ? Hx : null
        }))
      }
      callCore(xx, Hx, Ox) {
        if (this.stopped) return Hx;
        try {
          return Ox(this.core)
        } catch (rx) {
          return this.crash(xx, rx), Hx
        }
      }
      readEvents(xx) {
        this.netOffsets.length = 0;
        const Hx = this.headerView(),
          Ox = Hx[rx.ab.EventsPtr],
          Kx = Hx[rx.ab.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Kx) return Ux;
        const hx = [],
          cx = this.memory().buffer;
        if (Ox % 4 !== 0 || Ox + Kx > cx.byteLength) return this.crash(Rx, `events of ${Kx} bytes at ${Ox} outside ${cx.byteLength} bytes of memory`), Ux;
        const Jx = new DataView(cx, Ox, Kx),
          tx = this.rings.net,
          Sx = (Hx, Ox) => Hx + Ox <= xx ? tx.copyWritten(Hx, Ox) : null;
        let Dx = 0;
        for (; Dx < Kx;) {
          const xx = Dx + rx.O,
            Hx = xx <= Kx ? Jx.getUint32(Dx, !0) : -1,
            tx = Hx >>> 16;
          if (Hx < 0 || tx > Kx - xx) return this.crash(Rx, `event record at ${Dx} overruns its ${Kx} bytes`), Ux;
          const dx = 65535 & Hx,
            Gx = Hx => Jx.getUint32(xx + 4 * Hx, !0);
          if (dx === rx.R.RawMessage) {
            const xx = tx >= rx.yc.BYTES ? 65535 & Gx(1) : -1,
              Hx = xx === rx.yc.STRING_TYPE,
              Ox = tx === (Hx ? rx.yc.STRING_TYPE_BYTES : rx.yc.BYTES) ? Sx(Gx(2), Gx(3)) : null,
              Kx = Hx && Ox ? Sx(Gx(4), Gx(5)) : null;
            if (!Ox || Hx && !Kx) return this.crash(Rx, `RawMessage at ${Dx} of ${tx} bytes names bytes outside net-in`), Ux;
            this.netOffsets.push(Dx), hx.push({
              type: "message",
              conn: Gx(0),
              Uc: xx,
              payloadKind: Gx(1) >>> 16,
              payload: Ox,
              stringType: Kx ? Zx.decode(Kx) : null
            })
          } else if (dx === rx.R.CoreErrors) {
            var ox, ix;
            const xx = tx >= 4 ? Gx(0) : -1;
            if (xx < 0 || xx > rx.C.PAIRS_MAX || tx !== 4 * (rx.C.FIXED_WORDS + rx.C.PAIR_WORDS * xx)) return this.crash(Rx, `CoreErrors at ${Dx} of ${tx} bytes`), Ux;
            const Hx = [];
            for (let Ox = 0; Ox < xx; Ox++) Hx.push({
              code: Gx(1 + 2 * Ox),
              detail: Gx(2 + 2 * Ox)
            });
            null === (ox = (ix = this.handlers).onCoreErrors) || void 0 === ox || ox.call(ix, Hx, Gx(1 + 2 * xx))
          } else if (dx === rx.R.RenderReload) {
            var Xx, Ix;
            if (tx !== rx.Ic.BYTES) return this.crash(Rx, `RenderReload at ${Dx} of ${tx} bytes`), Ux;
            null === (Xx = (Ix = this.handlers).onRenderReload) || void 0 === Xx || Xx.call(Ix, Gx(0), Gx(1), Gx(2))
          } else if (dx === rx.R.JoinPreloadEnded) {
            var jx, Nx;
            if (tx !== rx.qb.BYTES) return this.crash(Rx, `JoinPreloadEnded at ${Dx} of ${tx} bytes`), Ux;
            null === (jx = (Nx = this.handlers).onJoinPreloadEnded) || void 0 === jx || jx.call(Nx, {
              chunks: Gx(rx.qb.CHUNKS),
              bytes: Gx(rx.qb.BYTES_HELD),
              asked: Gx(rx.qb.ASKED),
              replaced: Gx(rx.qb.REPLACED),
              dropped: Gx(rx.qb.DROPPED)
            })
          } else if (dx === rx.R.Images) {
            var Ax, fx;
            null === (Ax = (fx = this.handlers).onImages) || void 0 === Ax || Ax.call(fx, new Uint8Array(cx.slice(Ox + xx, Ox + xx + tx)))
          } else if (dx === rx.R.ModelRequests)
            for (let Ox = 0; Ox < tx >>> 2; Ox++) {
              var Tx, ax;
              null === (Tx = (ax = this.handlers).onModelRequest) || void 0 === Tx || Tx.call(ax, Gx(Ox))
            } else if (dx === rx.R.ModelTaken) {
              var Px, zx;
              if (tx < 4) return this.crash(Rx, `ModelTaken at ${Dx} of ${tx} bytes`), Ux;
              const xx = new Uint32Array((tx >>> 2) - 1);
              for (let Hx = 0; Hx < xx.length; Hx++) xx[Hx] = Gx(1 + Hx);
              null === (Px = (zx = this.handlers).onModelTaken) || void 0 === Px || Px.call(zx, Gx(0), xx)
            } else if (dx === rx.R.TerrainTexturesWanted) {
            var Wx, Yx;
            if (0 !== tx) return this.crash(Rx, `TerrainTexturesWanted at ${Dx} of ${tx} bytes`), Ux;
            null === (Wx = (Yx = this.handlers).onTerrainTexturesWanted) || void 0 === Wx || Wx.call(Yx)
          } else if (dx === rx.R.KeepAliveDue) {
            var Fx, ux;
            if (tx > rx.rb) return this.crash(Rx, `KeepAliveDue at ${Dx} of ${tx} bytes`), Ux;
            null === (Fx = (ux = this.handlers).onKeepAlive) || void 0 === Fx || Fx.call(ux, new Uint8Array(cx, Ox + xx, tx).slice())
          } else if (dx === rx.R.ConnectionState) {
            if (tx !== rx.m) return this.crash(Rx, `ConnectionState at ${Dx} of ${tx} bytes`), Ux;
            this.netOffsets.push(Dx), hx.push({
              type: "connection",
              conn: Gx(0),
              phase: Gx(1),
              code: 0 | Gx(2)
            })
          } else if (dx === rx.R.EnvLighting || dx === rx.R.SkyImages) {
            if (tx !== (dx === rx.R.EnvLighting ? rx.K : rx._c)) return this.crash(Rx, `event ${dx} at ${Dx} of ${tx} bytes`), Ux;
            this.envEvents.push({
              kind: dx,
              payload: new Uint8Array(cx.slice(Ox + xx, Ox + xx + tx))
            })
          } else if (dx === rx.R.ReconnectGrace) {
            if (tx !== rx.hc) return this.crash(Rx, `ReconnectGrace at ${Dx} of ${tx} bytes`), Ux;
            const xx = Gx(2);
            this.graceEvents.push({
              conn: Gx(0),
              graceMs: Gx(1),
              sessionBased: 0 !== (xx & rx.Bc.SessionBased),
              replayOffer: 0 !== (xx & rx.Bc.ReplayOffer)
            })
          }
          Dx = xx + (0, rx.le)(tx)
        }
        return hx
      }
      takeSends(xx) {
        this.atSendsStop = !0;
        try {
          xx()
        } catch (Hx) {
          this.crashOn(Mx, Hx)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(xx) {
        this.forEachOut(zx, "net-out", rx.ab.NetOutPtr, rx.ab.NetOutLen, rx.Ob, 0, ((Hx, Ox, Kx, hx) => {
          const cx = (0, rx.be)(Ox);
          cx === rx.Rb.Frame ? xx((0, rx.Zd)(Ox), Kx) : this.crash(zx, `net-out record at ${hx} is kind ${cx}, not a frame`)
        }))
      }
      forEachWorkerOut(xx) {
        this.forEachOut(Wx, "worker-out", rx.ab.WorkerOutPtr, rx.ab.WorkerOutLen, rx.rd, 4, ((Hx, Ox, Kx, hx) => {
          const cx = 255 & Hx,
            Jx = cx === rx.Fd.Init ? this.initOf(Kx, hx) : Kx;
          null !== Jx && xx(cx, Hx >>> 8 & 16777215, Jx)
        }))
      }
      initOf(xx, Hx) {
        const Ox = this.memory().buffer;
        if (xx.byteLength !== rx.bb) return this.crash(Wx, `worker-out Init record at ${Hx} is ${xx.byteLength} bytes, not a view`), null;
        const Kx = new DataView(xx.buffer, xx.byteOffset, rx.bb),
          hx = Kx.getUint32(0, !0),
          cx = Kx.getUint32(4, !0);
        return hx + cx > Ox.byteLength ? (this.crash(Wx, `worker-out Init record at ${Hx} names ${cx} bytes at ${hx} outside ${Ox.byteLength} bytes of memory`), null) : new Uint8Array(Ox, hx, cx)
      }
      forEachOut(xx, Hx, Ox, Kx, hx, cx, Jx) {
        if (!this.headerReadable()) return;
        const tx = this.headerView(),
          Sx = tx[Ox],
          Dx = tx[Kx];
        if (0 === Dx) return;
        const ox = this.memory().buffer;
        if (Sx % 4 !== 0 || Sx + Dx > ox.byteLength) return void this.crash(xx, `${Hx} of ${Dx} bytes at ${Sx} outside ${ox.byteLength} bytes of memory`);
        const ix = new DataView(ox, Sx, Dx);
        let Xx = 0;
        for (; Xx < Dx;) {
          const Ox = Xx + hx,
            Kx = Ox <= Dx ? ix.getUint32(Xx + cx, !0) : -1;
          if (Kx < 0 || Kx > Dx - Ox) return void this.crash(xx, `${Hx} record at ${Xx} overruns its ${Dx} bytes`);
          if (Jx(ix.getUint32(Xx, !0), ix.getUint32(Xx + 4, !0), new Uint8Array(ox, Sx + Ox, Kx), Xx), this.stopped) return;
          Xx = Ox + (0, rx.le)(Kx)
        }
      }
      forEachEvent(xx) {
        if (this.stopped || null === this.lastHeader) return;
        const Hx = this.headerView(),
          Ox = Hx[rx.ab.EventsPtr],
          Kx = Hx[rx.ab.EventsLen];
        if (0 === Kx) return;
        const hx = this.memory().buffer;
        if (Ox % 4 !== 0 || Ox + Kx > hx.byteLength) return void this.crash(Rx, `events of ${Kx} bytes at ${Ox} outside ${hx.byteLength} bytes of memory`);
        const cx = new DataView(hx, Ox, Kx);
        let Jx = 0;
        for (; Jx < Kx;) {
          const Hx = Jx + rx.O,
            Ox = Hx <= Kx ? cx.getUint32(Jx, !0) : -1,
            hx = Ox >>> 16;
          if (Ox < 0 || hx > Kx - Hx) return void this.crash(Rx, `event record at ${Jx} overruns its ${Kx} bytes`);
          xx(65535 & Ox, cx, Hx, hx), Jx = Hx + (0, rx.le)(hx)
        }
      }
      crashOn(xx, Hx) {
        Hx instanceof Kx.b ? this.crash(Rx, Hx.message) : this.crash(xx, Hx)
      }
      crash(xx, Hx) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: xx,
          error: Hx,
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
        const Hx = this.loadCountWords();
        return null !== Hx && (xx.chunksReceived = Hx[rx.Eb.ChunksReceived], xx.chunksCancelled = this.headerView()[rx.ab.ChunksCancelled], xx.chunksStored = Hx[rx.Eb.ChunksStored], xx.jobsSent = Hx[rx.Eb.JobsSent], xx.jobsDone = Hx[rx.Eb.JobsDone], xx.jobsInFlight = Hx[rx.Eb.JobsInFlight], xx.workersLive = Hx[rx.Eb.WorkersLive], xx.workersRetired = Hx[rx.Eb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var xx, Hx;
        const Ox = null !== (xx = null === (Hx = this.loadCountWords()) || void 0 === Hx ? void 0 : Hx[rx.Eb.ViewQueuedPrograms]) && void 0 !== xx ? xx : 0;
        return 0 === Ox ? null : Ox - 1
      }
      readFirstViewWait(xx, Hx) {
        const Ox = this.loadCountWords();
        return null === Ox ? null : [Ox[rx.Eb.FirstViewLinkMs], Ox[rx.Eb.FirstViewTerrainMs], Ox[rx.Eb.FirstViewHeldMs], Ox[rx.Eb.FirstViewOtherMs], Ox[rx.Eb.FirstViewGaps], Ox[rx.Eb.FirstViewGapMs], xx, Hx]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const xx = this.core.XA();
        if (0 === xx) return null;
        const Hx = this.memory().buffer;
        return Hx !== this.loadCountsBuffer && (this.loadCountsBuffer = Hx, this.loadCounts = new Uint32Array(Hx, xx, rx.vb)), this.loadCounts
      }
      headerView() {
        const xx = this.memory().buffer;
        return xx !== this.headerBuffer && (this.headerBuffer = xx, this.header = new Uint32Array(xx, this.core.KI(), rx.$)), this.header
      }
    }
  },
  38577: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      f: () => hx
    });
    var rx = Ox(5844);
    let Kx = null;

    function hx(xx) {
      Kx = {
        scanned: !1
      };
      try {
        return xx()
      } finally {
        Kx = null
      }
    }

    function cx() {
      const xx = Kx;
      if (null === xx) return (0, rx.d)();
      const Hx = (0, rx.d)(!xx.scanned);
      return xx.scanned = !0, Hx
    }
  },
  38676: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx
    });
    const rx = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  38424: (xx, Hx, Ox) => {
    function rx() {
      return Ox(38432)
    }

    function Kx() {
      return Ox(38438)
    }

    function hx(xx) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
    }
    Ox.d(Hx, {
      c: () => hx,
      f: () => rx,
      i: () => Kx
    })
  },
  38236: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      e: () => Sx,
      g: () => cx,
      h: () => ox
    });
    var rx = Ox(38225),
      Kx = Ox(8);
    const hx = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function cx(xx) {
      if (xx instanceof WebAssembly.RuntimeError) return !0;
      const Hx = xx instanceof Error ? xx.stack : void 0;
      return "string" === typeof Hx && hx.test(Hx)
    }

    function Jx(xx, Hx, Ox) {
      var Kx;
      const cx = xx instanceof Error ? xx.name : "thrown",
        Jx = (xx instanceof Error && null !== (Kx = xx.stack) && void 0 !== Kx ? Kx : "").split("\n").filter((xx => hx.test(xx))).slice(0, 8).map((xx => xx.trim())),
        tx = null === Hx ? "wasm memory unknown" : `wasm memory ${Math.round(Hx/2**20)} MB`,
        Sx = null === Ox.panic ? "" : `, panic: ${(0,rx.i)(Ox.panic)}`,
        Dx = `${cx}: ${xx instanceof Error?xx.message:String(xx)}`;
      return `${(0,rx.n)(Ox.kind,Ox.refusedBytes)} ${Dx} (${tx})${Sx}${Jx.length>0?` | ${Jx.join(" < ")}`:""}`
    }
    const tx = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Sx(xx) {
      var Hx;
      let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(xx instanceof Error) || !tx.test(xx.message)) return {};
      if (!("detached" in Ox)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Kx.X)(null === (Hx = (0, Kx.Q)(Ox, "detached")) || void 0 === Hx ? void 0 : Hx.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Dx = 500;

    function ox(xx) {
      let Hx = "[object Object]";
      try {
        Hx = String(xx)
      } catch {}
      if ("[object Object]" !== Hx) return Hx;
      try {
        var Ox, rx;
        return null !== (Ox = null === (rx = JSON.stringify(xx)) || void 0 === rx ? void 0 : rx.slice(0, Dx)) && void 0 !== Ox ? Ox : Hx
      } catch {
        return Hx
      }
    }
  },
  38432: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38438: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  },
  38225: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      e: () => hx,
      i: () => tx,
      l: () => cx,
      n: () => Kx
    });
    const rx = /^alloc_failed (\d+) bytes$/;

    function Kx(xx, Hx) {
      return hx(xx, Hx) ? `trap=alloc_failed ${Hx} bytes` : `trap=${xx}`
    }

    function hx(xx, Hx) {
      return "unreachable" === xx && Hx > 0
    }

    function cx(xx, Hx, Ox) {
      const rx = function(xx) {
        return xx instanceof WebAssembly.RuntimeError ? /unreachable/i.test(xx.message) ? "unreachable" : /out of bounds/i.test(xx.message) ? "out_of_bounds" : "runtime_error" : (xx instanceof RangeError || xx instanceof Error && "InternalError" === xx.name) && /call stack|recursion/i.test(xx.message) ? "stack_overflow" : "js_error"
      }(xx);
      if ("unreachable" !== rx) return {
        kind: rx,
        panic: null,
        refusedBytes: 0
      };
      const Kx = Hx(),
        hx = Ox();
      return {
        kind: rx,
        panic: hx > 0 ? null : Kx,
        refusedBytes: hx
      }
    }
    const Jx = 300;

    function tx(xx) {
      return xx.replace(/\s*\n\s*/g, " / ").slice(0, Jx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);