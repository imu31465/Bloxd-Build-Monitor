export const id = 269;
export const ids = [269];
export const modules = {
  39526: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx
    });
    const Zx = 1 << 20,
      Px = 1 << 21,
      Ux = 1024,
      bx = 2048;

    function Fx(xx, px, gx) {
      const Fx = xx + Zx,
        fx = px + Ux,
        zx = gx + Zx;
      return Fx < 0 || Fx >= Px || zx < 0 || zx >= Px || fx < 0 || fx >= bx ? -1 : (Fx * Px + zx) * bx + fx
    }
  },
  39524: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx,
      h: () => bx,
      j: () => Px,
      k: () => Ux,
      m: () => kx,
      q: () => zx,
      t: () => fx,
      x: () => Fx
    });
    gx(4877);
    gx(39526);

    function Zx(xx) {}

    function Px(xx) {}

    function Ux(xx) {}

    function bx(xx) {}

    function Fx(xx) {}

    function fx(xx, px, gx) {}

    function zx(xx) {}

    function kx(xx) {}
  },
  39516: (xx, px, gx) => {
    gx.d(px, {
      d: () => qx,
      e: () => Ix,
      g: () => Ex,
      k: () => Bx,
      n: () => ix,
      q: () => yx,
      r: () => Dx,
      t: () => Yx,
      w: () => vx,
      A: () => dx,
      D: () => Hx,
      E: () => Gx,
      H: () => ox,
      I: () => tx,
      M: () => mx,
      O: () => Jx,
      S: () => Kx
    });
    var Zx = gx(6824),
      Px = gx(39519),
      Ux = (gx(39524), gx(12));
    class bx {
      constructor(xx, px) {
        this.memory = xx, this.access = px, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Ux.l(0), this.f32 = new Ux.d(0), this.u8 = new Ux.c(0), this.dataView = new Ux.h(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Ux.G)(this.memory()), this.u32 = new Ux.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Ux.d(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Ux.c(this.buffer, this.ptr, this.capacity), this.dataView = new Ux.h(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, Ux.G)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(xx) {
        return !!this.fits(xx) || (this.dropped++, !1)
      }
      fits(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const gx = px + xx;
        return gx <= this.capacity || gx <= Zx.Qc && 0 !== this.access.reserve(gx) && (this.refresh(), gx <= this.capacity)
      }
      consume(xx) {
        const px = this.cursor - xx;
        px > 0 && xx > 0 && (this.ensureViews(), this.u8.copyWithin(0, xx, this.cursor)), this.cursor = px > 0 ? px : 0
      }
      writeRecord(xx, px, gx, Px, Ux) {
        if (!this.room(Zx.Ab)) return !1;
        const bx = this.cursor >>> 2;
        return this.u32[bx] = 65535 & xx | (65535 & px) << 16, this.f32[bx + 1] = gx, this.f32[bx + 2] = Px, this.u32[bx + 3] = Ux >>> 0, this.cursor += Zx.Ab, !0
      }
      writeOptions(xx, px) {
        const gx = px.byteLength,
          Px = Zx.Ab + (0, Zx.Ee)(gx);
        if (!this.fits(Px)) return !1;
        const Ux = this.cursor,
          bx = Ux >>> 2;
        this.u32[bx] = Zx.Cb.Options, this.u32[bx + 1] = gx, this.u32[bx + 2] = 0, this.u32[bx + 3] = xx >>> 0;
        const Fx = Ux + Zx.Ab;
        return this.u8.set(px, Fx), this.u8.fill(0, Fx + gx, Ux + Px), this.cursor += Px, !0
      }
      writeWorkerRecord(xx, px, gx, Px, Ux, bx) {
        const Fx = bx.byteLength,
          fx = Zx.Sd + (0, Zx.Ee)(Fx);
        if (Fx > Zx.Rd) return this.dropped++, !1;
        if (!this.room(fx)) return !1;
        const zx = this.cursor,
          kx = zx >>> 2;
        this.u32[kx] = xx >>> 0, this.u32[kx + 1] = 65535 & px | (65535 & gx) << 16, this.u32[kx + 2] = Px >>> 0, this.u32[kx + 3] = Ux >>> 0, this.u32[kx + 4] = Fx;
        const sx = zx + Zx.Sd;
        return this.u8.set(bx, sx), this.u8.fill(0, sx + Fx, zx + fx), this.cursor += fx, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(xx, px) {
        return this.writeNet(Zx.kc.Frame, xx, px)
      }
      writeOpen(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Zx.kc.Open, xx, fx(px))
      }
      writeClose(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Zx.kc.Close, xx, fx(px))
      }
      writeNet(xx, px, gx) {
        const Px = gx.byteLength,
          Ux = Zx.hc + (0, Zx.Ee)(Px);
        if (Px > Zx.cc) return this.dropped++, !1;
        if (!this.room(Ux)) return !1;
        const bx = this.cursor;
        this.u32[bx >>> 2] = Px, this.u32[1 + (bx >>> 2)] = (0, Zx.xe)(xx, px);
        const Fx = bx + Zx.hc;
        return this.u8.set(gx, Fx), this.u8.fill(0, Fx + Px, bx + Ux), this.cursor += Ux, !0
      }
      vs(xx, px, gx) {
        const Px = Zx.u + (0, Zx.Ee)(gx);
        if (!this.room(Px)) return -1;
        const Ux = this.cursor;
        this.u32[Ux >>> 2] = 65535 & xx | (65535 & px) << 16, this.u32[1 + (Ux >>> 2)] = gx;
        const bx = Ux + Zx.u;
        return this.u8.fill(0, bx, Ux + Px), this.cursor += Px, bx
      }
      growForCmd(xx) {
        return this.fits(Zx.u + (0, Zx.Ee)(xx), 0)
      }
      writeCmd(xx, px, gx) {
        const Zx = this.vs(xx, px, gx.byteLength);
        return !(Zx < 0) && (this.u8.set(gx, Zx), !0)
      }
      copyWritten(xx, px) {
        return this.ensureViews(), this.u8.slice(xx, xx + px)
      }
    }
    const Fx = new Ux.c(0);

    function fx(xx) {
      if (0 === xx) return Fx;
      const px = new Ux.c(Zx.ec);
      for (let gx = 0; gx < Zx.ec; gx++) px[gx] = xx >>> 8 * gx & 255;
      return px
    }
    class zx {
      constructor(xx, px) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new bx(px, {
          ptr: () => xx.qa(),
          capacity: () => xx.UFx(),
          reserve: px => xx.HFx(px)
        }), this.net = new bx(px, {
          ptr: () => xx.lFx(),
          capacity: () => xx.NFx(),
          reserve: px => xx.BFx(px)
        }), this.worker = new bx(px, {
          ptr: () => xx.Pfx(),
          capacity: () => xx.Zfx(),
          reserve: px => xx.eFx(px)
        }), this.cmd = new bx(px, {
          ptr: () => xx.Vbx(),
          capacity: () => xx.tbx(),
          reserve: px => xx.Obx(px)
        })
      }
      reset(xx, px, gx) {
        this.input.consume(xx), this.worker.consume(px), this.cmd.consume(gx)
      }
    }
    var kx = gx(5051),
      sx = gx(39188),
      ax = gx(3851),
      wx = gx(6816),
      Nx = gx(39534);
    const lx = 1 << 24,
      Ix = "coreFrame",
      cx = "fatalStatus",
      vx = "otherCall",
      dx = "coreRings",
      Yx = "netIn",
      qx = "abi",
      hx = "netOut",
      nx = "workerOut",
      ox = "worldgenHost",
      Lx = "eventWalker",
      Tx = "netEvent",
      Cx = "envEvent",
      Hx = "sharedTables",
      Bx = "inputAction",
      ex = "frameSends",
      Xx = new Set([Lx, Tx, Cx, ex, Bx, Hx]),
      yx = "wasmMemory",
      Dx = "meshHost";

    function Jx(xx, px) {
      xx.forEachWorkerOut(((gx, Px, Ux) => {
        if ((0, Zx.pe)(gx)) try {
          var bx;
          null === (bx = px.worldgen) || void 0 === bx || bx.take(gx, Ux)
        } catch (fx) {
          xx.crash(ox, fx)
        } else try {
          var Fx;
          null === (Fx = px.mesh) || void 0 === Fx || Fx.take(gx, Px, Ux)
        } catch (fx) {
          xx.crash(Dx, fx)
        }
      }))
    }
    const Qx = 1048576;

    function Kx(xx, px) {
      let gx = !1;
      const Zx = () => {
        gx = !1, px()
      };
      return () => {
        !gx && xx.cursor >= Qx && (gx = !0, queueMicrotask(Zx))
      }
    }
    const Wx = new Set([cx, vx, ox, Dx]);

    function tx(xx) {
      return Xx.has(xx.site) ? xx.error instanceof WebAssembly.RuntimeError || (0, Px.j)(xx.error) : !Wx.has(xx.site) && xx.error instanceof Error
    }
    const Ox = "events",
      Vx = [],
      Mx = "debugLog",
      Gx = "terrainTextures",
      Sx = "sunShadowTextures",
      ux = "joinWarm",
      ix = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      rx = new TextDecoder;

    function mx(xx, px) {
      const {
        site: gx,
        error: Px,
        header: Ux
      } = xx, bx = Ux ? (0, Zx.me)(Ux.lastError) : "noFrame", Fx = `CORE-${gx===cx?bx:gx}`, fx = null === Px || void 0 === Px ? "" : ` ${(0,sx.m)(Px)}`, zx = {
        site: gx,
        wasmBuild: px.wasm,
        clientVersion: px.client
      };
      return Ux && (zx.status = String(Ux.status), zx.lastError = bx, zx.lastErrorCode = String(Ux.lastError), zx.lastErrorDetail = String(Ux.lastErrorDetail), zx.errorCount = String(Ux.errorCount), zx.frameIndex = String(Ux.frameIndex), zx.tickIndex = String(Ux.tickIndex)), {
        code: Fx,
        message: `core ${gx}, last error ${bx};${fx}`,
        details: zx
      }
    }
    class Ex {
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = xx, this.memory = px, this.handlers = gx, this.webGpu = Zx, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: Vx,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new zx(xx, px)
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
          return this.core.ZFx(xx)
        } catch (px) {
          return this.crash(Ix, px), !1
        }
      }
      renderMid(xx) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return Zx.Xb.Refused;
        try {
          return this.core.sc(xx, this.rings.input.cursor)
        } catch (px) {
          return this.crash(Ix, px), Zx.Xb.Refused
        }
      }
      midRefusal(xx) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.wFx) return lx;
        try {
          return this.core.wFx(xx)
        } catch (px) {
          return this.crash(Ix, px), lx
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(xx, px) {
        var gx;
        let Ux = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: bx,
          net: Fx,
          worker: fx,
          cmd: zx
        } = this.rings, kx = Fx.cursor, sx = px && !this.drawsHeld;
        let ax = Zx.Q.Fatal;
        const lx = bx.cursor,
          vx = fx.cursor,
          dx = zx.cursor;
        let qx, hx = null;
        const nx = this.handlers.onSends;
        try {
          const px = (sx ? Zx.ib.Draws : 0) | (Ux ? Zx.ib.NetAll : 0) | (nx ? Zx.ib.StopForSends : 0);
          ax = (0, Nx.h)((() => {
            let gx = this.core.frame(xx, lx, Fx.cursor, vx, px, dx);
            for (; gx === Zx.qd && nx;) {
              var Px;
              if (qx ??= null === (Px = this.gameHost) || void 0 === Px ? void 0 : Px.takeFault(), void 0 === qx && !this.takeSends(nx)) return Zx.Q.Fatal;
              gx = this.core.vc()
            }
            return gx
          }))
        } catch (Gx) {
          hx = {
            error: Gx
          }
        }
        qx ??= null === (gx = this.gameHost) || void 0 === gx ? void 0 : gx.takeFault();
        const ox = this.stopped || null !== hx || void 0 !== qx;
        this.rings.reset(ox ? bx.cursor : lx, ox ? fx.cursor : vx, ox ? zx.cursor : dx);
        const Cx = null === hx && void 0 === qx,
          Hx = Cx && !this.stopped && ax === Zx.Q.Fatal && 0 === this.core.rw(),
          Bx = Cx && !Hx ? this.headerView() : null,
          ex = Hx ? {
            ...null !== (Xx = this.lastHeader) && void 0 !== Xx ? Xx : (0, Zx.Fe)(new Uint32Array(Zx.nb)),
            status: Zx.Q.Fatal,
            lastError: Zx.P.CoreBusy,
            lastErrorDetail: 0
          } : null === Bx ? null : (0, Zx.Fe)(Bx);
        var Xx;
        null !== ex && (this.lastHeader = ex);
        const yx = null !== ex && ax !== Zx.Q.Fatal,
          Dx = yx && null !== Bx ? Bx[Zx.rb.NetInKept] : 0,
          Jx = yx && Dx <= kx && Dx % 4 === 0 ? Dx : null;
        var Qx, Kx;
        null !== ex && null !== Jx && ax === Zx.Q.Errors && (null === (Qx = (Kx = this.handlers).onErrors) || void 0 === Qx || Qx.call(Kx, ex));
        const Wx = null === Jx ? Vx : this.readEvents(kx);
        if (Fx.consume(kx - (null !== Jx && void 0 !== Jx ? Jx : 0)), this.netKept = null !== Jx && void 0 !== Jx ? Jx : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== hx) return this.crash(Ix, void 0 === qx || qx instanceof Px.b ? hx.error : qx), !1;
        if (void 0 !== qx || null === ex) return this.crashOn(Ix, qx), !1;
        if (Hx) return this.crash(cx, null), !1;
        const tx = this.headerView()[Zx.rb.FrameDraw];
        if (this.lastFrameKind = (0, wx.c)(sx, tx), ax === Zx.Q.Fatal) return this.crash(cx, null), !1;
        if (null === Jx) return this.crash(Yx, `the core kept ${Dx} of ${kx} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const xx = this.frameEvents,
            px = this.headerView();
          xx.ptr = px[Zx.rb.EventsPtr], xx.len = px[Zx.rb.EventsLen], xx.net = Wx, xx.kind = this.lastFrameKind;
          try {
            this.eventWalker(xx)
          } catch (Gx) {
            return this.crashOn(Lx, Gx), !1
          }
          return this.handEnvEvents()
        }
        for (const Zx of Wx) {
          if (this.stopped) return !1;
          try {
            var Ox, Mx;
            null === (Ox = (Mx = this.handlers).onNetEvent) || void 0 === Ox || Ox.call(Mx, Zx)
          } catch (Gx) {
            return this.crashOn(Tx, Gx), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Ux of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var xx, px;
            null === (xx = (px = this.handlers).onReconnectGrace) || void 0 === xx || xx.call(px, Ux)
          } catch (Px) {
            return this.crashOn(Tx, Px), !1
          }
        }
        for (const Ux of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var gx, Zx;
            null === (gx = (Zx = this.handlers).onEnvEvent) || void 0 === gx || gx.call(Zx, Ux)
          } catch (Px) {
            return this.crashOn(Cx, Px), !1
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
          const px = this.unsentUiPrefs;
          px && xx.writeRecord(Zx.Cb.UiPrefs, 0, px.nametagCutDistance, 0, (0, Zx.Je)(px)) && (this.unsentUiPrefs = null);
          const gx = this.unsentEnvPrefs;
          gx && xx.writeRecord(Zx.Cb.EnvPrefs, (0, Zx.oe)(gx), gx.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const Px = this.unsentLookPrefs;
          Px && xx.writeRecord(Zx.Cb.Sensitivity, 0, Px.mouse, Px.touch, (0, ax.m)(Px.fovPercent)) && (this.unsentLookPrefs = null);
          let Ux = 0;
          for (const {
              aux: Zx,
              payload: bx
            }
            of this.unsentOptions) {
            if (!xx.writeOptions(Zx, bx)) {
              if (xx.cursor > 0) break;
              this.optionsDropped++
            }
            Ux++
          }
          Ux > 0 && this.unsentOptions.splice(0, Ux)
        } catch (px) {
          return this.crash(dx, px), !1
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
      queueOptions(xx, px) {
        return !this.isStopped && (px.byteLength > Zx.qc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: xx,
          payload: px
        }), !0))
      }
      setChunkCap(xx) {
        return this.callCore("setChunkCap", null, (px => px.tFx(xx)))
      }
      shedMemory(xx) {
        const px = this.callCore("shedMemory", null, (px => px.EFx(xx)));
        return 0 === px ? null : px
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (xx => {
          xx.hFx()
        }))
      }
      addDistanceInUse() {
        const xx = this.callCore("addDistanceInUse", null, (xx => xx.ybx()));
        return 0 === xx ? null : xx
      }
      setChunkAddDistance(xx, px) {
        return this.callCore("setChunkAddDistance", !1, (gx => gx.WFx(xx, px)))
      }
      setGameHost(xx) {
        return this.callCore("setGameHost", !1, (px => (px.gFx(xx), this.gameHost = xx, !0)))
      }
      setAntiCheatProbes(xx) {
        return this.callCore("setAntiCheatProbes", !1, (px => px.QFx(xx)))
      }
      setAmbientOcclusion(xx) {
        this.callCore("setAmbientOcclusion", void 0, (px => {
          px.JFx(xx)
        }))
      }
      setPoseLod(xx) {
        this.callCore("setPoseLod", void 0, (px => {
          px.GFx(xx)
        }))
      }
      setDebugLog(xx, px) {
        this.callCore(Mx, void 0, (gx => {
          gx.wc(xx, px)
        }))
      }
      takeDebugLog(xx) {
        return this.callCore(Mx, [], (px => px.Nc(xx)))
      }
      setTextureLayers(xx) {
        return this.callCore("setTextureLayers", !1, (px => px.mFx(xx)))
      }
      setBlockColours(xx) {
        let {
          blocks: px,
          counts: gx,
          values: Zx
        } = xx;
        return this.callCore("setBlockColours", !1, (xx => xx.AUx(px, gx, Zx)))
      }
      terrainTextureNames() {
        return this.callCore(Gx, [], (xx => xx.pfx()))
      }
      setTerrainTextures(xx, px, gx, Zx) {
        return this.callCore(Gx, !1, (Px => Px.rFx(xx, gx, px, Zx)))
      }
      setShaderPack(xx, px, gx, Zx, Px, Ux) {
        return this.callCore("setShaderPack", !1, (bx => {
          var Fx, fx;
          return null !== (Fx = null === (fx = bx.uFx) || void 0 === fx ? void 0 : fx.call(bx, xx, px, gx, Zx, Px, Ux)) && void 0 !== Fx && Fx
        }))
      }
      warmBeforeJoin(xx, px) {
        px !== ix.Joined && (0, kx.g)(this.webGpu) || this.callCore(ux, void 0, (gx => {
          var Zx;
          null === (Zx = gx.xFx) || void 0 === Zx || Zx.call(gx, xx, px)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(ux, null, (xx => {
          var px, gx;
          return null !== (px = null === (gx = xx.pFx) || void 0 === gx ? void 0 : gx.call(xx)) && void 0 !== px ? px : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(Sx, null, (xx => {
          var px, gx;
          return null !== (px = null === (gx = xx.jFx) || void 0 === gx ? void 0 : gx.call(xx)) && void 0 !== px ? px : null
        }))
      }
      setSunShadowTexture(xx, px, gx, Zx, Px) {
        this.callCore(Sx, void 0, (Ux => {
          var bx;
          null === (bx = Ux.iFx) || void 0 === bx || bx.call(Ux, xx, px, gx, Zx, Px)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(Sx, [], (xx => {
          var px, gx;
          return null !== (px = null === (gx = xx.AFx) || void 0 === gx ? void 0 : gx.call(xx)) && void 0 !== px ? px : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(Sx, null, (xx => {
          var px, gx;
          return null !== (px = null === (gx = xx.RFx) || void 0 === gx ? void 0 : gx.call(xx)) && void 0 !== px ? px : null
        }))
      }
      callCore(xx, px, gx) {
        if (this.stopped) return px;
        try {
          return gx(this.core)
        } catch (Zx) {
          return this.crash(xx, Zx), px
        }
      }
      readEvents(xx) {
        this.netOffsets.length = 0;
        const px = this.headerView(),
          gx = px[Zx.rb.EventsPtr],
          Px = px[Zx.rb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Px) return Vx;
        const Ux = [],
          bx = this.memory().buffer;
        if (gx % 4 !== 0 || gx + Px > bx.byteLength) return this.crash(Ox, `events of ${Px} bytes at ${gx} outside ${bx.byteLength} bytes of memory`), Vx;
        const Fx = new DataView(bx, gx, Px),
          fx = this.rings.net,
          zx = (px, gx) => px + gx <= xx ? fx.copyWritten(px, gx) : null;
        let kx = 0;
        for (; kx < Px;) {
          const xx = kx + Zx.Z,
            px = xx <= Px ? Fx.getUint32(kx, !0) : -1,
            fx = px >>> 16;
          if (px < 0 || fx > Px - xx) return this.crash(Ox, `event record at ${kx} overruns its ${Px} bytes`), Vx;
          const Cx = 65535 & px,
            Hx = px => Fx.getUint32(xx + 4 * px, !0);
          if (Cx === Zx.ab.RawMessage) {
            const xx = fx >= Zx.Rc.BYTES ? 65535 & Hx(1) : -1,
              px = xx === Zx.Rc.STRING_TYPE,
              gx = fx === (px ? Zx.Rc.STRING_TYPE_BYTES : Zx.Rc.BYTES) ? zx(Hx(2), Hx(3)) : null,
              Px = px && gx ? zx(Hx(4), Hx(5)) : null;
            if (!gx || px && !Px) return this.crash(Ox, `RawMessage at ${kx} of ${fx} bytes names bytes outside net-in`), Vx;
            this.netOffsets.push(kx), Ux.push({
              type: "message",
              conn: Hx(0),
              vz: xx,
              payloadKind: Hx(1) >>> 16,
              payload: gx,
              stringType: Px ? rx.decode(Px) : null
            })
          } else if (Cx === Zx.ab.CoreErrors) {
            var sx, ax;
            const xx = fx >= 4 ? Hx(0) : -1;
            if (xx < 0 || xx > Zx.N.PAIRS_MAX || fx !== 4 * (Zx.N.FIXED_WORDS + Zx.N.PAIR_WORDS * xx)) return this.crash(Ox, `CoreErrors at ${kx} of ${fx} bytes`), Vx;
            const px = [];
            for (let gx = 0; gx < xx; gx++) px.push({
              code: Hx(1 + 2 * gx),
              detail: Hx(2 + 2 * gx)
            });
            null === (sx = (ax = this.handlers).onCoreErrors) || void 0 === sx || sx.call(ax, px, Hx(1 + 2 * xx))
          } else if (Cx === Zx.ab.RenderReload) {
            var wx, Nx;
            if (fx !== Zx.ad.BYTES) return this.crash(Ox, `RenderReload at ${kx} of ${fx} bytes`), Vx;
            null === (wx = (Nx = this.handlers).onRenderReload) || void 0 === wx || wx.call(Nx, Hx(0), Hx(1), Hx(2))
          } else if (Cx === Zx.ab.JoinPreloadEnded) {
            var lx, Ix;
            if (fx !== Zx.Hb.BYTES) return this.crash(Ox, `JoinPreloadEnded at ${kx} of ${fx} bytes`), Vx;
            null === (lx = (Ix = this.handlers).onJoinPreloadEnded) || void 0 === lx || lx.call(Ix, {
              chunks: Hx(Zx.Hb.CHUNKS),
              bytes: Hx(Zx.Hb.BYTES_HELD),
              asked: Hx(Zx.Hb.ASKED),
              replaced: Hx(Zx.Hb.REPLACED),
              dropped: Hx(Zx.Hb.DROPPED)
            })
          } else if (Cx === Zx.ab.Images) {
            var cx, vx;
            null === (cx = (vx = this.handlers).onImages) || void 0 === cx || cx.call(vx, new Uint8Array(bx.slice(gx + xx, gx + xx + fx)))
          } else if (Cx === Zx.ab.ModelRequests)
            for (let gx = 0; gx < fx >>> 2; gx++) {
              var dx, Yx;
              null === (dx = (Yx = this.handlers).onModelRequest) || void 0 === dx || dx.call(Yx, Hx(gx))
            } else if (Cx === Zx.ab.ModelTaken) {
              var qx, hx;
              if (fx < 4) return this.crash(Ox, `ModelTaken at ${kx} of ${fx} bytes`), Vx;
              const xx = new Uint32Array((fx >>> 2) - 1);
              for (let px = 0; px < xx.length; px++) xx[px] = Hx(1 + px);
              null === (qx = (hx = this.handlers).onModelTaken) || void 0 === qx || qx.call(hx, Hx(0), xx)
            } else if (Cx === Zx.ab.TerrainTexturesWanted) {
            var nx, ox;
            if (0 !== fx) return this.crash(Ox, `TerrainTexturesWanted at ${kx} of ${fx} bytes`), Vx;
            null === (nx = (ox = this.handlers).onTerrainTexturesWanted) || void 0 === nx || nx.call(ox)
          } else if (Cx === Zx.ab.KeepAliveDue) {
            var Lx, Tx;
            if (fx > Zx.Jb) return this.crash(Ox, `KeepAliveDue at ${kx} of ${fx} bytes`), Vx;
            null === (Lx = (Tx = this.handlers).onKeepAlive) || void 0 === Lx || Lx.call(Tx, new Uint8Array(bx, gx + xx, fx).slice())
          } else if (Cx === Zx.ab.ConnectionState) {
            if (fx !== Zx.y) return this.crash(Ox, `ConnectionState at ${kx} of ${fx} bytes`), Vx;
            this.netOffsets.push(kx), Ux.push({
              type: "connection",
              conn: Hx(0),
              phase: Hx(1),
              code: 0 | Hx(2)
            })
          } else if (Cx === Zx.ab.EnvLighting || Cx === Zx.ab.SkyImages) {
            if (fx !== (Cx === Zx.ab.EnvLighting ? Zx.X : Zx.xd)) return this.crash(Ox, `event ${Cx} at ${kx} of ${fx} bytes`), Vx;
            this.envEvents.push({
              kind: Cx,
              payload: new Uint8Array(bx.slice(gx + xx, gx + xx + fx))
            })
          } else if (Cx === Zx.ab.ReconnectGrace) {
            if (fx !== Zx.Ec) return this.crash(Ox, `ReconnectGrace at ${kx} of ${fx} bytes`), Vx;
            const xx = Hx(2);
            this.graceEvents.push({
              conn: Hx(0),
              graceMs: Hx(1),
              sessionBased: 0 !== (xx & Zx.Uc.SessionBased),
              replayOffer: 0 !== (xx & Zx.Uc.ReplayOffer)
            })
          }
          kx = xx + (0, Zx.Ee)(fx)
        }
        return Ux
      }
      takeSends(xx) {
        this.atSendsStop = !0;
        try {
          xx()
        } catch (px) {
          this.crashOn(ex, px)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(xx) {
        this.forEachOut(hx, "net-out", Zx.rb.NetOutPtr, Zx.rb.NetOutLen, Zx.hc, 0, ((px, gx, Px, Ux) => {
          const bx = (0, Zx.ue)(gx);
          bx === Zx.kc.Frame ? xx((0, Zx.se)(gx), Px) : this.crash(hx, `net-out record at ${Ux} is kind ${bx}, not a frame`)
        }))
      }
      forEachWorkerOut(xx) {
        this.forEachOut(nx, "worker-out", Zx.rb.WorkerOutPtr, Zx.rb.WorkerOutLen, Zx.Od, 4, ((px, gx, Px, Ux) => {
          const bx = 255 & px,
            Fx = bx === Zx.ee.Init ? this.initOf(Px, Ux) : Px;
          null !== Fx && xx(bx, px >>> 8 & 16777215, Fx)
        }))
      }
      initOf(xx, px) {
        const gx = this.memory().buffer;
        if (xx.byteLength !== Zx.vb) return this.crash(nx, `worker-out Init record at ${px} is ${xx.byteLength} bytes, not a view`), null;
        const Px = new DataView(xx.buffer, xx.byteOffset, Zx.vb),
          Ux = Px.getUint32(0, !0),
          bx = Px.getUint32(4, !0);
        return Ux + bx > gx.byteLength ? (this.crash(nx, `worker-out Init record at ${px} names ${bx} bytes at ${Ux} outside ${gx.byteLength} bytes of memory`), null) : new Uint8Array(gx, Ux, bx)
      }
      forEachOut(xx, px, gx, Px, Ux, bx, Fx) {
        if (!this.headerReadable()) return;
        const fx = this.headerView(),
          zx = fx[gx],
          kx = fx[Px];
        if (0 === kx) return;
        const sx = this.memory().buffer;
        if (zx % 4 !== 0 || zx + kx > sx.byteLength) return void this.crash(xx, `${px} of ${kx} bytes at ${zx} outside ${sx.byteLength} bytes of memory`);
        const ax = new DataView(sx, zx, kx);
        let wx = 0;
        for (; wx < kx;) {
          const gx = wx + Ux,
            Px = gx <= kx ? ax.getUint32(wx + bx, !0) : -1;
          if (Px < 0 || Px > kx - gx) return void this.crash(xx, `${px} record at ${wx} overruns its ${kx} bytes`);
          if (Fx(ax.getUint32(wx, !0), ax.getUint32(wx + 4, !0), new Uint8Array(sx, zx + gx, Px), wx), this.stopped) return;
          wx = gx + (0, Zx.Ee)(Px)
        }
      }
      forEachEvent(xx) {
        if (this.stopped || null === this.lastHeader) return;
        const px = this.headerView(),
          gx = px[Zx.rb.EventsPtr],
          Px = px[Zx.rb.EventsLen];
        if (0 === Px) return;
        const Ux = this.memory().buffer;
        if (gx % 4 !== 0 || gx + Px > Ux.byteLength) return void this.crash(Ox, `events of ${Px} bytes at ${gx} outside ${Ux.byteLength} bytes of memory`);
        const bx = new DataView(Ux, gx, Px);
        let Fx = 0;
        for (; Fx < Px;) {
          const px = Fx + Zx.Z,
            gx = px <= Px ? bx.getUint32(Fx, !0) : -1,
            Ux = gx >>> 16;
          if (gx < 0 || Ux > Px - px) return void this.crash(Ox, `event record at ${Fx} overruns its ${Px} bytes`);
          xx(65535 & gx, bx, px, Ux), Fx = px + (0, Zx.Ee)(Ux)
        }
      }
      crashOn(xx, px) {
        px instanceof Px.b ? this.crash(Ox, px.message) : this.crash(xx, px)
      }
      crash(xx, px) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: xx,
          error: px,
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
        const px = this.loadCountWords();
        return null !== px && (xx.chunksReceived = px[Zx.Wb.ChunksReceived], xx.chunksCancelled = this.headerView()[Zx.rb.ChunksCancelled], xx.chunksStored = px[Zx.Wb.ChunksStored], xx.jobsSent = px[Zx.Wb.JobsSent], xx.jobsDone = px[Zx.Wb.JobsDone], xx.jobsInFlight = px[Zx.Wb.JobsInFlight], xx.workersLive = px[Zx.Wb.WorkersLive], xx.workersRetired = px[Zx.Wb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var xx, px;
        const gx = null !== (xx = null === (px = this.loadCountWords()) || void 0 === px ? void 0 : px[Zx.Wb.ViewQueuedPrograms]) && void 0 !== xx ? xx : 0;
        return 0 === gx ? null : gx - 1
      }
      readFirstViewWait(xx, px) {
        const gx = this.loadCountWords();
        return null === gx ? null : [gx[Zx.Wb.FirstViewLinkMs], gx[Zx.Wb.FirstViewTerrainMs], gx[Zx.Wb.FirstViewHeldMs], gx[Zx.Wb.FirstViewOtherMs], gx[Zx.Wb.FirstViewGaps], gx[Zx.Wb.FirstViewGapMs], xx, px]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const xx = this.core.ac();
        if (0 === xx) return null;
        const px = this.memory().buffer;
        return px !== this.loadCountsBuffer && (this.loadCountsBuffer = px, this.loadCounts = new Uint32Array(px, xx, Zx.Nb)), this.loadCounts
      }
      headerView() {
        const xx = this.memory().buffer;
        return xx !== this.headerBuffer && (this.headerBuffer = xx, this.header = new Uint32Array(xx, this.core.rw(), Zx.nb)), this.header
      }
    }
  },
  39534: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      h: () => Ux
    });
    var Zx = gx(6661);
    let Px = null;

    function Ux(xx) {
      Px = {
        scanned: !1
      };
      try {
        return xx()
      } finally {
        Px = null
      }
    }

    function bx() {
      const xx = Px;
      if (null === xx) return (0, Zx.d)();
      const px = (0, Zx.d)(!xx.scanned);
      return xx.scanned = !0, px
    }
  },
  39633: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    const Zx = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39188: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      g: () => zx,
      i: () => bx,
      m: () => sx
    });
    var Zx = gx(39174),
      Px = gx(12);
    const Ux = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function bx(xx) {
      if (xx instanceof WebAssembly.RuntimeError) return !0;
      const px = xx instanceof Error ? xx.stack : void 0;
      return "string" === typeof px && Ux.test(px)
    }

    function Fx(xx, px, gx) {
      var Px;
      const bx = xx instanceof Error ? xx.name : "thrown",
        Fx = (xx instanceof Error && null !== (Px = xx.stack) && void 0 !== Px ? Px : "").split("\n").filter((xx => Ux.test(xx))).slice(0, 8).map((xx => xx.trim())),
        fx = null === px ? "wasm memory unknown" : `wasm memory ${Math.round(px/2**20)} MB`,
        zx = null === gx.panic ? "" : `, panic: ${(0,Zx.h)(gx.panic)}`,
        kx = `${bx}: ${xx instanceof Error?xx.message:String(xx)}`;
      return `${(0,Zx.k)(gx.kind,gx.refusedBytes)} ${kx} (${fx})${zx}${Fx.length>0?` | ${Fx.join(" < ")}`:""}`
    }
    const fx = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function zx(xx) {
      var px;
      let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(xx instanceof Error) || !fx.test(xx.message)) return {};
      if (!("detached" in gx)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Px.R)(null === (px = (0, Px.L)(gx, "detached")) || void 0 === px ? void 0 : px.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const kx = 500;

    function sx(xx) {
      let px = "[object Object]";
      try {
        px = String(xx)
      } catch {}
      if ("[object Object]" !== px) return px;
      try {
        var gx, Zx;
        return null !== (gx = null === (Zx = JSON.stringify(xx)) || void 0 === Zx ? void 0 : Zx.slice(0, kx)) && void 0 !== gx ? gx : px
      } catch {
        return px
      }
    }
  },
  39174: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      d: () => Ux,
      h: () => fx,
      i: () => bx,
      k: () => Px
    });
    const Zx = /^alloc_failed (\d+) bytes$/;

    function Px(xx, px) {
      return Ux(xx, px) ? `trap=alloc_failed ${px} bytes` : `trap=${xx}`
    }

    function Ux(xx, px) {
      return "unreachable" === xx && px > 0
    }

    function bx(xx, px, gx) {
      const Zx = function(xx) {
        return xx instanceof WebAssembly.RuntimeError ? /unreachable/i.test(xx.message) ? "unreachable" : /out of bounds/i.test(xx.message) ? "out_of_bounds" : "runtime_error" : (xx instanceof RangeError || xx instanceof Error && "InternalError" === xx.name) && /call stack|recursion/i.test(xx.message) ? "stack_overflow" : "js_error"
      }(xx);
      if ("unreachable" !== Zx) return {
        kind: Zx,
        panic: null,
        refusedBytes: 0
      };
      const Px = px(),
        Ux = gx();
      return {
        kind: Zx,
        panic: Ux > 0 ? null : Px,
        refusedBytes: Ux
      }
    }
    const Fx = 300;

    function fx(xx) {
      return xx.replace(/\s*\n\s*/g, " / ").slice(0, Fx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);