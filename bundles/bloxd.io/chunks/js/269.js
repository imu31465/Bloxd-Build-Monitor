export const id = 269;
export const ids = [269];
export const modules = {
  39461: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb
    });
    const Yb = 1 << 20,
      Vb = 1 << 21,
      Hb = 1024,
      Sb = 2048;

    function rb(bb, Lb, Qb) {
      const rb = bb + Yb,
        fb = Lb + Hb,
        mb = Qb + Yb;
      return rb < 0 || rb >= Vb || mb < 0 || mb >= Vb || fb < 0 || fb >= Sb ? -1 : (rb * Vb + mb) * Sb + fb
    }
  },
  39452: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb,
      g: () => Sb,
      i: () => Vb,
      k: () => Hb,
      n: () => Ab,
      r: () => mb,
      t: () => fb,
      u: () => rb
    });
    Qb(4855);
    Qb(39461);

    function Yb(bb) {}

    function Vb(bb) {}

    function Hb(bb) {}

    function Sb(bb) {}

    function rb(bb) {}

    function fb(bb, Lb, Qb) {}

    function mb(bb) {}

    function Ab(bb) {}
  },
  39437: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => sb,
      i: () => kb,
      j: () => nb,
      l: () => pb,
      o: () => Db,
      s: () => jb,
      t: () => Ib,
      u: () => Nb,
      x: () => ab,
      B: () => lb,
      D: () => Kb,
      H: () => cb,
      K: () => Pb,
      N: () => tb,
      O: () => Zb,
      R: () => Eb,
      V: () => Bb
    });
    var Yb = Qb(6814),
      Vb = Qb(39446),
      Hb = (Qb(39452), Qb(7));
    class Sb {
      constructor(bb, Lb) {
        this.memory = bb, this.access = Lb, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Hb.j(0), this.f32 = new Hb.g(0), this.u8 = new Hb.d(0), this.dataView = new Hb.i(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Hb.G)(this.memory()), this.u32 = new Hb.j(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Hb.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Hb.d(this.buffer, this.ptr, this.capacity), this.dataView = new Hb.i(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, Hb.G)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(bb) {
        return !!this.fits(bb) || (this.dropped++, !1)
      }
      fits(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const Qb = Lb + bb;
        return Qb <= this.capacity || Qb <= Yb.Lc && 0 !== this.access.reserve(Qb) && (this.refresh(), Qb <= this.capacity)
      }
      consume(bb) {
        const Lb = this.cursor - bb;
        Lb > 0 && bb > 0 && (this.ensureViews(), this.u8.copyWithin(0, bb, this.cursor)), this.cursor = Lb > 0 ? Lb : 0
      }
      writeRecord(bb, Lb, Qb, Vb, Hb) {
        if (!this.room(Yb.mb)) return !1;
        const Sb = this.cursor >>> 2;
        return this.u32[Sb] = 65535 & bb | (65535 & Lb) << 16, this.f32[Sb + 1] = Qb, this.f32[Sb + 2] = Vb, this.u32[Sb + 3] = Hb >>> 0, this.cursor += Yb.mb, !0
      }
      writeOptions(bb, Lb) {
        const Qb = Lb.byteLength,
          Vb = Yb.mb + (0, Yb.Ie)(Qb);
        if (!this.fits(Vb)) return !1;
        const Hb = this.cursor,
          Sb = Hb >>> 2;
        this.u32[Sb] = Yb.nb.Options, this.u32[Sb + 1] = Qb, this.u32[Sb + 2] = 0, this.u32[Sb + 3] = bb >>> 0;
        const rb = Hb + Yb.mb;
        return this.u8.set(Lb, rb), this.u8.fill(0, rb + Qb, Hb + Vb), this.cursor += Vb, !0
      }
      writeWorkerRecord(bb, Lb, Qb, Vb, Hb, Sb) {
        const rb = Sb.byteLength,
          fb = Yb.Ud + (0, Yb.Ie)(rb);
        if (rb > Yb.Qd) return this.dropped++, !1;
        if (!this.room(fb)) return !1;
        const mb = this.cursor,
          Ab = mb >>> 2;
        this.u32[Ab] = bb >>> 0, this.u32[Ab + 1] = 65535 & Lb | (65535 & Qb) << 16, this.u32[Ab + 2] = Vb >>> 0, this.u32[Ab + 3] = Hb >>> 0, this.u32[Ab + 4] = rb;
        const Fb = mb + Yb.Ud;
        return this.u8.set(Sb, Fb), this.u8.fill(0, Fb + rb, mb + fb), this.cursor += fb, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(bb, Lb) {
        return this.writeNet(Yb._b.Frame, bb, Lb)
      }
      writeOpen(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Yb._b.Open, bb, fb(Lb))
      }
      writeClose(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Yb._b.Close, bb, fb(Lb))
      }
      writeNet(bb, Lb, Qb) {
        const Vb = Qb.byteLength,
          Hb = Yb.Wb + (0, Yb.Ie)(Vb);
        if (Vb > Yb.Qb) return this.dropped++, !1;
        if (!this.room(Hb)) return !1;
        const Sb = this.cursor;
        this.u32[Sb >>> 2] = Vb, this.u32[1 + (Sb >>> 2)] = (0, Yb.Ae)(bb, Lb);
        const rb = Sb + Yb.Wb;
        return this.u8.set(Qb, rb), this.u8.fill(0, rb + Vb, Sb + Hb), this.cursor += Hb, !0
      }
      NF(bb, Lb, Qb) {
        const Vb = Yb.p + (0, Yb.Ie)(Qb);
        if (!this.room(Vb)) return -1;
        const Hb = this.cursor;
        this.u32[Hb >>> 2] = 65535 & bb | (65535 & Lb) << 16, this.u32[1 + (Hb >>> 2)] = Qb;
        const Sb = Hb + Yb.p;
        return this.u8.fill(0, Sb, Hb + Vb), this.cursor += Vb, Sb
      }
      growForCmd(bb) {
        return this.fits(Yb.p + (0, Yb.Ie)(bb), 0)
      }
      writeCmd(bb, Lb, Qb) {
        const Yb = this.NF(bb, Lb, Qb.byteLength);
        return !(Yb < 0) && (this.u8.set(Qb, Yb), !0)
      }
      copyWritten(bb, Lb) {
        return this.ensureViews(), this.u8.slice(bb, bb + Lb)
      }
    }
    const rb = new Hb.d(0);

    function fb(bb) {
      if (0 === bb) return rb;
      const Lb = new Hb.d(Yb.Sb);
      for (let Qb = 0; Qb < Yb.Sb; Qb++) Lb[Qb] = bb >>> 8 * Qb & 255;
      return Lb
    }
    class mb {
      constructor(bb, Lb) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Sb(Lb, {
          ptr: () => bb.rw(),
          capacity: () => bb.zfb(),
          reserve: Lb => bb.Zfb(Lb)
        }), this.net = new Sb(Lb, {
          ptr: () => bb.Efb(),
          capacity: () => bb.Ifb(),
          reserve: Lb => bb.nfb(Lb)
        }), this.worker = new Sb(Lb, {
          ptr: () => bb.gmb(),
          capacity: () => bb.Pmb(),
          reserve: Lb => bb.vfb(Lb)
        }), this.cmd = new Sb(Lb, {
          ptr: () => bb.Sfb(),
          capacity: () => bb.Vfb(),
          reserve: Lb => bb.Hfb(Lb)
        })
      }
      reset(bb, Lb, Qb) {
        this.input.consume(bb), this.worker.consume(Lb), this.cmd.consume(Qb)
      }
    }
    var Ab = Qb(5046),
      Fb = Qb(39109),
      wb = Qb(3796),
      Xb = Qb(6811),
      Gb = Qb(39465);
    const Tb = 1 << 24,
      kb = "coreFrame",
      ib = "fatalStatus",
      ab = "otherCall",
      lb = "coreRings",
      Nb = "netIn",
      sb = "abi",
      xb = "netOut",
      zb = "workerOut",
      Pb = "worldgenHost",
      gb = "eventWalker",
      Jb = "netEvent",
      eb = "envEvent",
      Kb = "sharedTables",
      pb = "inputAction",
      Mb = "frameSends",
      ob = new Set([gb, Jb, eb, Mb, pb, Kb]),
      jb = "wasmMemory",
      Ib = "meshHost";

    function Eb(bb, Lb) {
      bb.forEachWorkerOut(((Qb, Vb, Hb) => {
        if ((0, Yb.pe)(Qb)) try {
          var Sb;
          null === (Sb = Lb.worldgen) || void 0 === Sb || Sb.take(Qb, Hb)
        } catch (fb) {
          bb.crash(Pb, fb)
        } else try {
          var rb;
          null === (rb = Lb.mesh) || void 0 === rb || rb.take(Qb, Vb, Hb)
        } catch (fb) {
          bb.crash(Ib, fb)
        }
      }))
    }
    const Ob = 1048576;

    function Bb(bb, Lb) {
      let Qb = !1;
      const Yb = () => {
        Qb = !1, Lb()
      };
      return () => {
        !Qb && bb.cursor >= Ob && (Qb = !0, queueMicrotask(Yb))
      }
    }
    const hb = new Set([ib, ab, Pb, Ib]);

    function tb(bb) {
      return ob.has(bb.site) ? bb.error instanceof WebAssembly.RuntimeError || (0, Vb.h)(bb.error) : !hb.has(bb.site) && bb.error instanceof Error
    }
    const Cb = "events",
      qb = [],
      ub = "debugLog",
      cb = "terrainTextures",
      yb = "sunShadowTextures",
      Wb = "joinWarm",
      Db = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      Ub = new TextDecoder;

    function Zb(bb, Lb) {
      const {
        site: Qb,
        error: Vb,
        header: Hb
      } = bb, Sb = Hb ? (0, Yb.he)(Hb.lastError) : "noFrame", rb = `CORE-${Qb===ib?Sb:Qb}`, fb = null === Vb || void 0 === Vb ? "" : ` ${(0,Fb.i)(Vb)}`, mb = {
        site: Qb,
        wasmBuild: Lb.wasm,
        clientVersion: Lb.client
      };
      return Hb && (mb.status = String(Hb.status), mb.lastError = Sb, mb.lastErrorCode = String(Hb.lastError), mb.lastErrorDetail = String(Hb.lastErrorDetail), mb.errorCount = String(Hb.errorCount), mb.frameIndex = String(Hb.frameIndex), mb.tickIndex = String(Hb.tickIndex)), {
        code: rb,
        message: `core ${Qb}, last error ${Sb};${fb}`,
        details: mb
      }
    }
    class nb {
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = bb, this.memory = Lb, this.handlers = Qb, this.webGpu = Yb, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: qb,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new mb(bb, Lb)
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
      framePaces(bb) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.Nfb(bb)
        } catch (Lb) {
          return this.crash(kb, Lb), !1
        }
      }
      renderMid(bb) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return Yb.Jb.Refused;
        try {
          return this.core.Qi(bb, this.rings.input.cursor)
        } catch (Lb) {
          return this.crash(kb, Lb), Yb.Jb.Refused
        }
      }
      midRefusal(bb) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.jfb) return Tb;
        try {
          return this.core.jfb(bb)
        } catch (Lb) {
          return this.crash(kb, Lb), Tb
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(bb, Lb) {
        var Qb;
        let Hb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Sb,
          net: rb,
          worker: fb,
          cmd: mb
        } = this.rings, Ab = rb.cursor, Fb = Lb && !this.drawsHeld;
        let wb = Yb.F.Fatal;
        const Tb = Sb.cursor,
          ab = fb.cursor,
          lb = mb.cursor;
        let sb, xb = null;
        const zb = this.handlers.onSends;
        try {
          const Lb = (Fb ? Yb.Y.Draws : 0) | (Hb ? Yb.Y.NetAll : 0) | (zb ? Yb.Y.StopForSends : 0);
          wb = (0, Gb.f)((() => {
            let Qb = this.core.frame(bb, Tb, rb.cursor, ab, Lb, lb);
            for (; Qb === Yb.sd && zb;) {
              var Vb;
              if (sb ??= null === (Vb = this.gameHost) || void 0 === Vb ? void 0 : Vb.takeFault(), void 0 === sb && !this.takeSends(zb)) return Yb.F.Fatal;
              Qb = this.core.mi()
            }
            return Qb
          }))
        } catch (cb) {
          xb = {
            error: cb
          }
        }
        sb ??= null === (Qb = this.gameHost) || void 0 === Qb ? void 0 : Qb.takeFault();
        const Pb = this.stopped || null !== xb || void 0 !== sb;
        this.rings.reset(Pb ? Sb.cursor : Tb, Pb ? fb.cursor : ab, Pb ? mb.cursor : lb);
        const eb = null === xb && void 0 === sb,
          Kb = eb && !this.stopped && wb === Yb.F.Fatal && 0 === this.core.oX(),
          pb = eb && !Kb ? this.headerView() : null,
          Mb = Kb ? {
            ...null !== (ob = this.lastHeader) && void 0 !== ob ? ob : (0, Yb.Me)(new Uint32Array(Yb._)),
            status: Yb.F.Fatal,
            lastError: Yb.D.CoreBusy,
            lastErrorDetail: 0
          } : null === pb ? null : (0, Yb.Me)(pb);
        var ob;
        null !== Mb && (this.lastHeader = Mb);
        const jb = null !== Mb && wb !== Yb.F.Fatal,
          Ib = jb && null !== pb ? pb[Yb.cb.NetInKept] : 0,
          Eb = jb && Ib <= Ab && Ib % 4 === 0 ? Ib : null;
        var Ob, Bb;
        null !== Mb && null !== Eb && wb === Yb.F.Errors && (null === (Ob = (Bb = this.handlers).onErrors) || void 0 === Ob || Ob.call(Bb, Mb));
        const hb = null === Eb ? qb : this.readEvents(Ab);
        if (rb.consume(Ab - (null !== Eb && void 0 !== Eb ? Eb : 0)), this.netKept = null !== Eb && void 0 !== Eb ? Eb : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== xb) return this.crash(kb, void 0 === sb || sb instanceof Vb.b ? xb.error : sb), !1;
        if (void 0 !== sb || null === Mb) return this.crashOn(kb, sb), !1;
        if (Kb) return this.crash(ib, null), !1;
        const tb = this.headerView()[Yb.cb.FrameDraw];
        if (this.lastFrameKind = (0, Xb.f)(Fb, tb), wb === Yb.F.Fatal) return this.crash(ib, null), !1;
        if (null === Eb) return this.crash(Nb, `the core kept ${Ib} of ${Ab} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const bb = this.frameEvents,
            Lb = this.headerView();
          bb.ptr = Lb[Yb.cb.EventsPtr], bb.len = Lb[Yb.cb.EventsLen], bb.net = hb, bb.kind = this.lastFrameKind;
          try {
            this.eventWalker(bb)
          } catch (cb) {
            return this.crashOn(gb, cb), !1
          }
          return this.handEnvEvents()
        }
        for (const Yb of hb) {
          if (this.stopped) return !1;
          try {
            var Cb, ub;
            null === (Cb = (ub = this.handlers).onNetEvent) || void 0 === Cb || Cb.call(ub, Yb)
          } catch (cb) {
            return this.crashOn(Jb, cb), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Hb of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var bb, Lb;
            null === (bb = (Lb = this.handlers).onReconnectGrace) || void 0 === bb || bb.call(Lb, Hb)
          } catch (Vb) {
            return this.crashOn(Jb, Vb), !1
          }
        }
        for (const Hb of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var Qb, Yb;
            null === (Qb = (Yb = this.handlers).onEnvEvent) || void 0 === Qb || Qb.call(Yb, Hb)
          } catch (Vb) {
            return this.crashOn(eb, Vb), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(bb) {
        this.eventWalker = bb
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: bb
        } = this.rings;
        try {
          const Lb = this.unsentUiPrefs;
          Lb && bb.writeRecord(Yb.nb.UiPrefs, 0, Lb.nametagCutDistance, 0, (0, Yb.Ne)(Lb)) && (this.unsentUiPrefs = null);
          const Qb = this.unsentEnvPrefs;
          Qb && bb.writeRecord(Yb.nb.EnvPrefs, (0, Yb.le)(Qb), Qb.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const Vb = this.unsentLookPrefs;
          Vb && bb.writeRecord(Yb.nb.Sensitivity, 0, Vb.mouse, Vb.touch, (0, wb.h)(Vb.fovPercent)) && (this.unsentLookPrefs = null);
          let Hb = 0;
          for (const {
              aux: Yb,
              payload: Sb
            }
            of this.unsentOptions) {
            if (!bb.writeOptions(Yb, Sb)) {
              if (bb.cursor > 0) break;
              this.optionsDropped++
            }
            Hb++
          }
          Hb > 0 && this.unsentOptions.splice(0, Hb)
        } catch (Lb) {
          return this.crash(lb, Lb), !1
        }
        return !0
      }
      setHoldDraws(bb) {
        this.drawsHeld = bb
      }
      setUiPrefs(bb) {
        this.unsentUiPrefs = {
          ...bb
        }
      }
      setEnvPrefs(bb) {
        this.unsentEnvPrefs = {
          ...bb
        }
      }
      setLookPrefs(bb) {
        this.unsentLookPrefs = {
          ...bb
        }
      }
      queueOptions(bb, Lb) {
        return !this.isStopped && (Lb.byteLength > Yb.dc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: bb,
          payload: Lb
        }), !0))
      }
      setChunkCap(bb) {
        return this.callCore("setChunkCap", null, (Lb => Lb.Hmb(bb)))
      }
      shedMemory(bb) {
        const Lb = this.callCore("shedMemory", null, (Lb => Lb.imb(bb)));
        return 0 === Lb ? null : Lb
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (bb => {
          bb.ufb()
        }))
      }
      addDistanceInUse() {
        const bb = this.callCore("addDistanceInUse", null, (bb => bb.vrb()));
        return 0 === bb ? null : bb
      }
      setChunkAddDistance(bb, Lb) {
        return this.callCore("setChunkAddDistance", !1, (Qb => Qb.Vmb(bb, Lb)))
      }
      setGameHost(bb) {
        return this.callCore("setGameHost", !1, (Lb => (Lb.lfb(bb), this.gameHost = bb, !0)))
      }
      setAntiCheatProbes(bb) {
        return this.callCore("setAntiCheatProbes", !1, (Lb => Lb.Qmb(bb)))
      }
      setAmbientOcclusion(bb) {
        this.callCore("setAmbientOcclusion", void 0, (Lb => {
          Lb.Lmb(bb)
        }))
      }
      setPoseLod(bb) {
        this.callCore("setPoseLod", void 0, (Lb => {
          Lb.Amb(bb)
        }))
      }
      setDebugLog(bb, Lb) {
        this.callCore(ub, void 0, (Qb => {
          Qb.Vi(bb, Lb)
        }))
      }
      takeDebugLog(bb) {
        return this.callCore(ub, [], (Lb => Lb.Hi(bb)))
      }
      setTextureLayers(bb) {
        return this.callCore("setTextureLayers", !1, (Lb => Lb.kmb(bb)))
      }
      setBlockColours(bb) {
        let {
          blocks: Lb,
          counts: Qb,
          values: Yb
        } = bb;
        return this.callCore("setBlockColours", !1, (bb => bb.wrb(Lb, Qb, Yb)))
      }
      terrainTextureNames() {
        return this.callCore(cb, [], (bb => bb.zmb()))
      }
      setTerrainTextures(bb, Lb, Qb, Yb) {
        return this.callCore(cb, !1, (Vb => Vb.Gmb(bb, Qb, Lb, Yb)))
      }
      setShaderPack(bb, Lb, Qb, Yb, Vb, Hb) {
        return this.callCore("setShaderPack", !1, (Sb => {
          var rb, fb;
          return null !== (rb = null === (fb = Sb.wmb) || void 0 === fb ? void 0 : fb.call(Sb, bb, Lb, Qb, Yb, Vb, Hb)) && void 0 !== rb && rb
        }))
      }
      warmBeforeJoin(bb, Lb) {
        Lb !== Db.Joined && (0, Ab.f)(this.webGpu) || this.callCore(Wb, void 0, (Qb => {
          var Yb;
          null === (Yb = Qb.ifb) || void 0 === Yb || Yb.call(Qb, bb, Lb)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Wb, null, (bb => {
          var Lb, Qb;
          return null !== (Lb = null === (Qb = bb.afb) || void 0 === Qb ? void 0 : Qb.call(bb)) && void 0 !== Lb ? Lb : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(yb, null, (bb => {
          var Lb, Qb;
          return null !== (Lb = null === (Qb = bb.lmb) || void 0 === Qb ? void 0 : Qb.call(bb)) && void 0 !== Lb ? Lb : null
        }))
      }
      setSunShadowTexture(bb, Lb, Qb, Yb, Vb) {
        this.callCore(yb, void 0, (Hb => {
          var Sb;
          null === (Sb = Hb.Xmb) || void 0 === Sb || Sb.call(Hb, bb, Lb, Qb, Yb, Vb)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(yb, [], (bb => {
          var Lb, Qb;
          return null !== (Lb = null === (Qb = bb.smb) || void 0 === Qb ? void 0 : Qb.call(bb)) && void 0 !== Lb ? Lb : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(yb, null, (bb => {
          var Lb, Qb;
          return null !== (Lb = null === (Qb = bb.Nmb) || void 0 === Qb ? void 0 : Qb.call(bb)) && void 0 !== Lb ? Lb : null
        }))
      }
      callCore(bb, Lb, Qb) {
        if (this.stopped) return Lb;
        try {
          return Qb(this.core)
        } catch (Yb) {
          return this.crash(bb, Yb), Lb
        }
      }
      readEvents(bb) {
        this.netOffsets.length = 0;
        const Lb = this.headerView(),
          Qb = Lb[Yb.cb.EventsPtr],
          Vb = Lb[Yb.cb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Vb) return qb;
        const Hb = [],
          Sb = this.memory().buffer;
        if (Qb % 4 !== 0 || Qb + Vb > Sb.byteLength) return this.crash(Cb, `events of ${Vb} bytes at ${Qb} outside ${Sb.byteLength} bytes of memory`), qb;
        const rb = new DataView(Sb, Qb, Vb),
          fb = this.rings.net,
          mb = (Lb, Qb) => Lb + Qb <= bb ? fb.copyWritten(Lb, Qb) : null;
        let Ab = 0;
        for (; Ab < Vb;) {
          const bb = Ab + Yb.O,
            Lb = bb <= Vb ? rb.getUint32(Ab, !0) : -1,
            fb = Lb >>> 16;
          if (Lb < 0 || fb > Vb - bb) return this.crash(Cb, `event record at ${Ab} overruns its ${Vb} bytes`), qb;
          const eb = 65535 & Lb,
            Kb = Lb => rb.getUint32(bb + 4 * Lb, !0);
          if (eb === Yb.Q.RawMessage) {
            const bb = fb >= Yb.Pc.BYTES ? 65535 & Kb(1) : -1,
              Lb = bb === Yb.Pc.STRING_TYPE,
              Qb = fb === (Lb ? Yb.Pc.STRING_TYPE_BYTES : Yb.Pc.BYTES) ? mb(Kb(2), Kb(3)) : null,
              Vb = Lb && Qb ? mb(Kb(4), Kb(5)) : null;
            if (!Qb || Lb && !Vb) return this.crash(Cb, `RawMessage at ${Ab} of ${fb} bytes names bytes outside net-in`), qb;
            this.netOffsets.push(Ab), Hb.push({
              type: "message",
              conn: Kb(0),
              Nm: bb,
              payloadKind: Kb(1) >>> 16,
              payload: Qb,
              stringType: Vb ? Ub.decode(Vb) : null
            })
          } else if (eb === Yb.Q.CoreErrors) {
            var Fb, wb;
            const bb = fb >= 4 ? Kb(0) : -1;
            if (bb < 0 || bb > Yb.C.PAIRS_MAX || fb !== 4 * (Yb.C.FIXED_WORDS + Yb.C.PAIR_WORDS * bb)) return this.crash(Cb, `CoreErrors at ${Ab} of ${fb} bytes`), qb;
            const Lb = [];
            for (let Qb = 0; Qb < bb; Qb++) Lb.push({
              code: Kb(1 + 2 * Qb),
              detail: Kb(2 + 2 * Qb)
            });
            null === (Fb = (wb = this.handlers).onCoreErrors) || void 0 === Fb || Fb.call(wb, Lb, Kb(1 + 2 * bb))
          } else if (eb === Yb.Q.RenderReload) {
            var Xb, Gb;
            if (fb !== Yb.ed.BYTES) return this.crash(Cb, `RenderReload at ${Ab} of ${fb} bytes`), qb;
            null === (Xb = (Gb = this.handlers).onRenderReload) || void 0 === Xb || Xb.call(Gb, Kb(0), Kb(1), Kb(2))
          } else if (eb === Yb.Q.JoinPreloadEnded) {
            var Tb, kb;
            if (fb !== Yb.tb.BYTES) return this.crash(Cb, `JoinPreloadEnded at ${Ab} of ${fb} bytes`), qb;
            null === (Tb = (kb = this.handlers).onJoinPreloadEnded) || void 0 === Tb || Tb.call(kb, {
              chunks: Kb(Yb.tb.CHUNKS),
              bytes: Kb(Yb.tb.BYTES_HELD),
              asked: Kb(Yb.tb.ASKED),
              replaced: Kb(Yb.tb.REPLACED),
              dropped: Kb(Yb.tb.DROPPED)
            })
          } else if (eb === Yb.Q.Images) {
            var ib, ab;
            null === (ib = (ab = this.handlers).onImages) || void 0 === ib || ib.call(ab, new Uint8Array(Sb.slice(Qb + bb, Qb + bb + fb)))
          } else if (eb === Yb.Q.ModelRequests)
            for (let Qb = 0; Qb < fb >>> 2; Qb++) {
              var lb, Nb;
              null === (lb = (Nb = this.handlers).onModelRequest) || void 0 === lb || lb.call(Nb, Kb(Qb))
            } else if (eb === Yb.Q.ModelTaken) {
              var sb, xb;
              if (fb < 4) return this.crash(Cb, `ModelTaken at ${Ab} of ${fb} bytes`), qb;
              const bb = new Uint32Array((fb >>> 2) - 1);
              for (let Lb = 0; Lb < bb.length; Lb++) bb[Lb] = Kb(1 + Lb);
              null === (sb = (xb = this.handlers).onModelTaken) || void 0 === sb || sb.call(xb, Kb(0), bb)
            } else if (eb === Yb.Q.TerrainTexturesWanted) {
            var zb, Pb;
            if (0 !== fb) return this.crash(Cb, `TerrainTexturesWanted at ${Ab} of ${fb} bytes`), qb;
            null === (zb = (Pb = this.handlers).onTerrainTexturesWanted) || void 0 === zb || zb.call(Pb)
          } else if (eb === Yb.Q.KeepAliveDue) {
            var gb, Jb;
            if (fb > Yb.vb) return this.crash(Cb, `KeepAliveDue at ${Ab} of ${fb} bytes`), qb;
            null === (gb = (Jb = this.handlers).onKeepAlive) || void 0 === gb || gb.call(Jb, new Uint8Array(Sb, Qb + bb, fb).slice())
          } else if (eb === Yb.Q.ConnectionState) {
            if (fb !== Yb.s) return this.crash(Cb, `ConnectionState at ${Ab} of ${fb} bytes`), qb;
            this.netOffsets.push(Ab), Hb.push({
              type: "connection",
              conn: Kb(0),
              phase: Kb(1),
              code: 0 | Kb(2)
            })
          } else if (eb === Yb.Q.EnvLighting || eb === Yb.Q.SkyImages) {
            if (fb !== (eb === Yb.Q.EnvLighting ? Yb.M : Yb.xd)) return this.crash(Cb, `event ${eb} at ${Ab} of ${fb} bytes`), qb;
            this.envEvents.push({
              kind: eb,
              payload: new Uint8Array(Sb.slice(Qb + bb, Qb + bb + fb))
            })
          } else if (eb === Yb.Q.ReconnectGrace) {
            if (fb !== Yb.uc) return this.crash(Cb, `ReconnectGrace at ${Ab} of ${fb} bytes`), qb;
            const bb = Kb(2);
            this.graceEvents.push({
              conn: Kb(0),
              graceMs: Kb(1),
              sessionBased: 0 !== (bb & Yb.Tc.SessionBased),
              replayOffer: 0 !== (bb & Yb.Tc.ReplayOffer)
            })
          }
          Ab = bb + (0, Yb.Ie)(fb)
        }
        return Hb
      }
      takeSends(bb) {
        this.atSendsStop = !0;
        try {
          bb()
        } catch (Lb) {
          this.crashOn(Mb, Lb)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(bb) {
        this.forEachOut(xb, "net-out", Yb.cb.NetOutPtr, Yb.cb.NetOutLen, Yb.Wb, 0, ((Lb, Qb, Vb, Hb) => {
          const Sb = (0, Yb.we)(Qb);
          Sb === Yb._b.Frame ? bb((0, Yb.te)(Qb), Vb) : this.crash(xb, `net-out record at ${Hb} is kind ${Sb}, not a frame`)
        }))
      }
      forEachWorkerOut(bb) {
        this.forEachOut(zb, "worker-out", Yb.cb.WorkerOutPtr, Yb.cb.WorkerOutLen, Yb.Pd, 4, ((Lb, Qb, Vb, Hb) => {
          const Sb = 255 & Lb,
            rb = Sb === Yb.ce.Init ? this.initOf(Vb, Hb) : Vb;
          null !== rb && bb(Sb, Lb >>> 8 & 16777215, rb)
        }))
      }
      initOf(bb, Lb) {
        const Qb = this.memory().buffer;
        if (bb.byteLength !== Yb.gb) return this.crash(zb, `worker-out Init record at ${Lb} is ${bb.byteLength} bytes, not a view`), null;
        const Vb = new DataView(bb.buffer, bb.byteOffset, Yb.gb),
          Hb = Vb.getUint32(0, !0),
          Sb = Vb.getUint32(4, !0);
        return Hb + Sb > Qb.byteLength ? (this.crash(zb, `worker-out Init record at ${Lb} names ${Sb} bytes at ${Hb} outside ${Qb.byteLength} bytes of memory`), null) : new Uint8Array(Qb, Hb, Sb)
      }
      forEachOut(bb, Lb, Qb, Vb, Hb, Sb, rb) {
        if (!this.headerReadable()) return;
        const fb = this.headerView(),
          mb = fb[Qb],
          Ab = fb[Vb];
        if (0 === Ab) return;
        const Fb = this.memory().buffer;
        if (mb % 4 !== 0 || mb + Ab > Fb.byteLength) return void this.crash(bb, `${Lb} of ${Ab} bytes at ${mb} outside ${Fb.byteLength} bytes of memory`);
        const wb = new DataView(Fb, mb, Ab);
        let Xb = 0;
        for (; Xb < Ab;) {
          const Qb = Xb + Hb,
            Vb = Qb <= Ab ? wb.getUint32(Xb + Sb, !0) : -1;
          if (Vb < 0 || Vb > Ab - Qb) return void this.crash(bb, `${Lb} record at ${Xb} overruns its ${Ab} bytes`);
          if (rb(wb.getUint32(Xb, !0), wb.getUint32(Xb + 4, !0), new Uint8Array(Fb, mb + Qb, Vb), Xb), this.stopped) return;
          Xb = Qb + (0, Yb.Ie)(Vb)
        }
      }
      forEachEvent(bb) {
        if (this.stopped || null === this.lastHeader) return;
        const Lb = this.headerView(),
          Qb = Lb[Yb.cb.EventsPtr],
          Vb = Lb[Yb.cb.EventsLen];
        if (0 === Vb) return;
        const Hb = this.memory().buffer;
        if (Qb % 4 !== 0 || Qb + Vb > Hb.byteLength) return void this.crash(Cb, `events of ${Vb} bytes at ${Qb} outside ${Hb.byteLength} bytes of memory`);
        const Sb = new DataView(Hb, Qb, Vb);
        let rb = 0;
        for (; rb < Vb;) {
          const Lb = rb + Yb.O,
            Qb = Lb <= Vb ? Sb.getUint32(rb, !0) : -1,
            Hb = Qb >>> 16;
          if (Qb < 0 || Hb > Vb - Lb) return void this.crash(Cb, `event record at ${rb} overruns its ${Vb} bytes`);
          bb(65535 & Qb, Sb, Lb, Hb), rb = Lb + (0, Yb.Ie)(Hb)
        }
      }
      crashOn(bb, Lb) {
        Lb instanceof Vb.b ? this.crash(Cb, Lb.message) : this.crash(bb, Lb)
      }
      crash(bb, Lb) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: bb,
          error: Lb,
          header: this.lastHeader
        }))
      }
      headerWord(bb) {
        return this.headerReadable() ? this.headerView()[bb] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(bb) {
        const Lb = this.loadCountWords();
        return null !== Lb && (bb.chunksReceived = Lb[Yb.Fb.ChunksReceived], bb.chunksCancelled = this.headerView()[Yb.cb.ChunksCancelled], bb.chunksStored = Lb[Yb.Fb.ChunksStored], bb.jobsSent = Lb[Yb.Fb.JobsSent], bb.jobsDone = Lb[Yb.Fb.JobsDone], bb.jobsInFlight = Lb[Yb.Fb.JobsInFlight], bb.workersLive = Lb[Yb.Fb.WorkersLive], bb.workersRetired = Lb[Yb.Fb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var bb, Lb;
        const Qb = null !== (bb = null === (Lb = this.loadCountWords()) || void 0 === Lb ? void 0 : Lb[Yb.Fb.ViewQueuedPrograms]) && void 0 !== bb ? bb : 0;
        return 0 === Qb ? null : Qb - 1
      }
      readFirstViewWait(bb, Lb) {
        const Qb = this.loadCountWords();
        return null === Qb ? null : [Qb[Yb.Fb.FirstViewLinkMs], Qb[Yb.Fb.FirstViewTerrainMs], Qb[Yb.Fb.FirstViewHeldMs], Qb[Yb.Fb.FirstViewOtherMs], Qb[Yb.Fb.FirstViewGaps], Qb[Yb.Fb.FirstViewGapMs], bb, Lb]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const bb = this.core.Yi();
        if (0 === bb) return null;
        const Lb = this.memory().buffer;
        return Lb !== this.loadCountsBuffer && (this.loadCountsBuffer = Lb, this.loadCounts = new Uint32Array(Lb, bb, Yb.xb)), this.loadCounts
      }
      headerView() {
        const bb = this.memory().buffer;
        return bb !== this.headerBuffer && (this.headerBuffer = bb, this.header = new Uint32Array(bb, this.core.oX(), Yb._)), this.header
      }
    }
  },
  39465: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      f: () => Hb
    });
    var Yb = Qb(6655);
    let Vb = null;

    function Hb(bb) {
      Vb = {
        scanned: !1
      };
      try {
        return bb()
      } finally {
        Vb = null
      }
    }

    function Sb() {
      const bb = Vb;
      if (null === bb) return (0, Yb.e)();
      const Lb = (0, Yb.e)(!bb.scanned);
      return bb.scanned = !0, Lb
    }
  },
  39573: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    const Yb = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39109: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      e: () => mb,
      g: () => Sb,
      i: () => Fb
    });
    var Yb = Qb(39099),
      Vb = Qb(7);
    const Hb = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Sb(bb) {
      if (bb instanceof WebAssembly.RuntimeError) return !0;
      const Lb = bb instanceof Error ? bb.stack : void 0;
      return "string" === typeof Lb && Hb.test(Lb)
    }

    function rb(bb, Lb, Qb) {
      var Vb;
      const Sb = bb instanceof Error ? bb.name : "thrown",
        rb = (bb instanceof Error && null !== (Vb = bb.stack) && void 0 !== Vb ? Vb : "").split("\n").filter((bb => Hb.test(bb))).slice(0, 8).map((bb => bb.trim())),
        fb = null === Lb ? "wasm memory unknown" : `wasm memory ${Math.round(Lb/2**20)} MB`,
        mb = null === Qb.panic ? "" : `, panic: ${(0,Yb.f)(Qb.panic)}`,
        Ab = `${Sb}: ${bb instanceof Error?bb.message:String(bb)}`;
      return `${(0,Yb.l)(Qb.kind,Qb.refusedBytes)} ${Ab} (${fb})${mb}${rb.length>0?` | ${rb.join(" < ")}`:""}`
    }
    const fb = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function mb(bb) {
      var Lb;
      let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(bb instanceof Error) || !fb.test(bb.message)) return {};
      if (!("detached" in Qb)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Vb.V)(null === (Lb = (0, Vb.O)(Qb, "detached")) || void 0 === Lb ? void 0 : Lb.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Ab = 500;

    function Fb(bb) {
      let Lb = "[object Object]";
      try {
        Lb = String(bb)
      } catch {}
      if ("[object Object]" !== Lb) return Lb;
      try {
        var Qb, Yb;
        return null !== (Qb = null === (Yb = JSON.stringify(bb)) || void 0 === Yb ? void 0 : Yb.slice(0, Ab)) && void 0 !== Qb ? Qb : Lb
      } catch {
        return Lb
      }
    }
  },
  39099: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      d: () => Hb,
      f: () => fb,
      j: () => Sb,
      l: () => Vb
    });
    const Yb = /^alloc_failed (\d+) bytes$/;

    function Vb(bb, Lb) {
      return Hb(bb, Lb) ? `trap=alloc_failed ${Lb} bytes` : `trap=${bb}`
    }

    function Hb(bb, Lb) {
      return "unreachable" === bb && Lb > 0
    }

    function Sb(bb, Lb, Qb) {
      const Yb = function(bb) {
        return bb instanceof WebAssembly.RuntimeError ? /unreachable/i.test(bb.message) ? "unreachable" : /out of bounds/i.test(bb.message) ? "out_of_bounds" : "runtime_error" : (bb instanceof RangeError || bb instanceof Error && "InternalError" === bb.name) && /call stack|recursion/i.test(bb.message) ? "stack_overflow" : "js_error"
      }(bb);
      if ("unreachable" !== Yb) return {
        kind: Yb,
        panic: null,
        refusedBytes: 0
      };
      const Vb = Lb(),
        Hb = Qb();
      return {
        kind: Yb,
        panic: Hb > 0 ? null : Vb,
        refusedBytes: Hb
      }
    }
    const rb = 300;

    function fb(bb) {
      return bb.replace(/\s*\n\s*/g, " / ").slice(0, rb)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);