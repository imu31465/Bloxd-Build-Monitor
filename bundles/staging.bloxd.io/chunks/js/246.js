export const id = 246;
export const ids = [246];
export const modules = {
  37989: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ss, Qs).getContext("2d", fs);
      const Ts = document.createElement("canvas");
      return Ts.width = ss, Ts.height = Qs, Ts.getContext("2d", fs)
    }

    function ws(ss, Qs) {
      return ss.getContext("2d", Qs)
    }
    fs.d(Qs, {
      b: () => ws,
      d: () => Ts
    })
  },
  38249: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls
    });
    const Ts = 1 << 20,
      ws = 1 << 21,
      Ds = 1024,
      Ks = 2048;

    function ls(ss, Qs, fs) {
      const ls = ss + Ts,
        Fs = Qs + Ds,
        vs = fs + Ts;
      return ls < 0 || ls >= ws || vs < 0 || vs >= ws || Fs < 0 || Fs >= Ks ? -1 : (ls * ws + vs) * Ks + Fs
    }
  },
  38243: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      e: () => Ks,
      h: () => ws,
      l: () => Ds,
      p: () => Us,
      t: () => vs,
      w: () => Fs,
      y: () => ls
    });
    fs(4961);
    fs(38249);

    function Ts(ss) {}

    function ws(ss) {}

    function Ds(ss) {}

    function Ks(ss) {}

    function ls(ss) {}

    function Fs(ss, Qs, fs) {}

    function vs(ss) {}

    function Us(ss) {}
  },
  38232: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => cs,
      d: () => Ms,
      f: () => os,
      g: () => ts,
      i: () => Xs,
      m: () => Is,
      p: () => ps,
      q: () => Ns,
      t: () => es,
      w: () => ns,
      A: () => ds,
      C: () => gs,
      D: () => ks,
      G: () => Vs,
      I: () => Ps,
      L: () => xs,
      N: () => ms
    });
    var Ts = fs(5926),
      ws = fs(38240),
      Ds = (fs(38243), fs(8));
    class Ks {
      constructor(ss, Qs) {
        this.memory = ss, this.access = Qs, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.gH = 0, this.u32 = new Ds.k(0), this.f32 = new Ds.f(0), this.u8 = new Ds.e(0), this.dataView = new Ds.i(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.gH = this.access.gH(), this.buffer = (0, Ds.D)(this.memory()), this.u32 = new Ds.k(this.buffer, this.ptr, this.gH >>> 2), this.f32 = new Ds.f(this.buffer, this.ptr, this.gH >>> 2), this.u8 = new Ds.e(this.buffer, this.ptr, this.gH), this.dataView = new Ds.i(this.buffer, this.ptr, this.gH)
      }
      ensureViews() {
        (0, Ds.D)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(ss) {
        return !!this.fits(ss) || (this.dropped++, !1)
      }
      fits(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const fs = Qs + ss;
        return fs <= this.gH || fs <= Ts.Uc && 0 !== this.access.reserve(fs) && (this.refresh(), fs <= this.gH)
      }
      consume(ss) {
        const Qs = this.cursor - ss;
        Qs > 0 && ss > 0 && (this.ensureViews(), this.u8.copyWithin(0, ss, this.cursor)), this.cursor = Qs > 0 ? Qs : 0
      }
      writeRecord(ss, Qs, fs, ws, Ds) {
        if (!this.room(Ts.pb)) return !1;
        const Ks = this.cursor >>> 2;
        return this.u32[Ks] = 65535 & ss | (65535 & Qs) << 16, this.f32[Ks + 1] = fs, this.f32[Ks + 2] = ws, this.u32[Ks + 3] = Ds >>> 0, this.cursor += Ts.pb, !0
      }
      writeOptions(ss, Qs) {
        const fs = Qs.byteLength,
          ws = Ts.pb + (0, Ts.Ne)(fs);
        if (!this.fits(ws)) return !1;
        const Ds = this.cursor,
          Ks = Ds >>> 2;
        this.u32[Ks] = Ts.sb.Options, this.u32[Ks + 1] = fs, this.u32[Ks + 2] = 0, this.u32[Ks + 3] = ss >>> 0;
        const ls = Ds + Ts.pb;
        return this.u8.set(Qs, ls), this.u8.fill(0, ls + fs, Ds + ws), this.cursor += ws, !0
      }
      writeWorkerRecord(ss, Qs, fs, ws, Ds, Ks) {
        const ls = Ks.byteLength,
          Fs = Ts.$d + (0, Ts.Ne)(ls);
        if (ls > Ts.Xd) return this.dropped++, !1;
        if (!this.room(Fs)) return !1;
        const vs = this.cursor,
          Us = vs >>> 2;
        this.u32[Us] = ss >>> 0, this.u32[Us + 1] = 65535 & Qs | (65535 & fs) << 16, this.u32[Us + 2] = ws >>> 0, this.u32[Us + 3] = Ds >>> 0, this.u32[Us + 4] = ls;
        const Hs = vs + Ts.$d;
        return this.u8.set(Ks, Hs), this.u8.fill(0, Hs + ls, vs + Fs), this.cursor += Fs, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(ss, Qs) {
        return this.writeNet(Ts.gc.Frame, ss, Qs)
      }
      writeOpen(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Ts.gc.Open, ss, Fs(Qs))
      }
      writeClose(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Ts.gc.Close, ss, Fs(Qs))
      }
      writeNet(ss, Qs, fs) {
        const ws = fs.byteLength,
          Ds = Ts.cc + (0, Ts.Ne)(ws);
        if (ws > Ts.Wb) return this.dropped++, !1;
        if (!this.room(Ds)) return !1;
        const Ks = this.cursor;
        this.u32[Ks >>> 2] = ws, this.u32[1 + (Ks >>> 2)] = (0, Ts.Ie)(ss, Qs);
        const ls = Ks + Ts.cc;
        return this.u8.set(fs, ls), this.u8.fill(0, ls + ws, Ks + Ds), this.cursor += Ds, !0
      }
      AH(ss, Qs, fs) {
        const ws = Ts.p + (0, Ts.Ne)(fs);
        if (!this.room(ws)) return -1;
        const Ds = this.cursor;
        this.u32[Ds >>> 2] = 65535 & ss | (65535 & Qs) << 16, this.u32[1 + (Ds >>> 2)] = fs;
        const Ks = Ds + Ts.p;
        return this.u8.fill(0, Ks, Ds + ws), this.cursor += ws, Ks
      }
      growForCmd(ss) {
        return this.fits(Ts.p + (0, Ts.Ne)(ss), 0)
      }
      writeCmd(ss, Qs, fs) {
        const Ts = this.AH(ss, Qs, fs.byteLength);
        return !(Ts < 0) && (this.u8.set(fs, Ts), !0)
      }
      copyWritten(ss, Qs) {
        return this.ensureViews(), this.u8.slice(ss, ss + Qs)
      }
    }
    const ls = new Ds.e(0);

    function Fs(ss) {
      if (0 === ss) return ls;
      const Qs = new Ds.e(Ts._b);
      for (let fs = 0; fs < Ts._b; fs++) Qs[fs] = ss >>> 8 * fs & 255;
      return Qs
    }
    class vs {
      constructor(ss, Qs) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Ks(Qs, {
          ptr: () => ss.Ka(),
          gH: () => ss.sKs(),
          reserve: Qs => ss.jKs(Qs)
        }), this.net = new Ks(Qs, {
          ptr: () => ss.UKs(),
          gH: () => ss.vKs(),
          reserve: Qs => ss.CKs(Qs)
        }), this.worker = new Ks(Qs, {
          ptr: () => ss.sls(),
          gH: () => ss.SKs(),
          reserve: Qs => ss.kKs(Qs)
        }), this.cmd = new Ks(Qs, {
          ptr: () => ss.pDs(),
          gH: () => ss.rDs(),
          reserve: Qs => ss.uDs(Qs)
        })
      }
      reset(ss, Qs, fs) {
        this.input.consume(ss), this.worker.consume(Qs), this.cmd.consume(fs)
      }
    }
    var Us = fs(4222),
      Hs = fs(37912),
      as = fs(3487),
      Bs = fs(5918),
      Os = fs(38251);
    const As = 1 << 24,
      Ms = "coreFrame",
      ys = "fatalStatus",
      es = "otherCall",
      ns = "coreRings",
      Ns = "netIn",
      cs = "abi",
      Gs = "netOut",
      Cs = "workerOut",
      ks = "worldgenHost",
      hs = "eventWalker",
      Zs = "netEvent",
      Ls = "envEvent",
      ds = "sharedTables",
      ts = "inputAction",
      rs = "frameSends",
      us = new Set([hs, Zs, Ls, rs, ts, ds]),
      Is = "wasmMemory",
      ps = "meshHost";

    function xs(ss, Qs) {
      ss.forEachWorkerOut(((fs, ws, Ds) => {
        if ((0, Ts.ze)(fs)) try {
          var Ks;
          null === (Ks = Qs.worldgen) || void 0 === Ks || Ks.take(fs, Ds)
        } catch (Fs) {
          ss.crash(ks, Fs)
        } else try {
          var ls;
          null === (ls = Qs.mesh) || void 0 === ls || ls.take(fs, ws, Ds)
        } catch (Fs) {
          ss.crash(ps, Fs)
        }
      }))
    }
    const qs = 1048576;

    function ms(ss, Qs) {
      let fs = !1;
      const Ts = () => {
        fs = !1, Qs()
      };
      return () => {
        !fs && ss.cursor >= qs && (fs = !0, queueMicrotask(Ts))
      }
    }
    const is = new Set([ys, es, ks, ps]);

    function Vs(ss) {
      return us.has(ss.site) ? ss.error instanceof WebAssembly.RuntimeError || (0, ws.m)(ss.error) : !is.has(ss.site) && ss.error instanceof Error
    }
    const Es = "events",
      zs = [],
      Ys = "debugLog",
      gs = "terrainTextures",
      bs = "sunShadowTextures",
      Ws = "joinWarm",
      Xs = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      Rs = new TextDecoder;

    function Ps(ss, Qs) {
      const {
        site: fs,
        error: ws,
        header: Ds
      } = ss, Ks = Ds ? (0, Ts.ve)(Ds.lastError) : "noFrame", ls = `CORE-${fs===ys?Ks:fs}`, Fs = null === ws || void 0 === ws ? "" : ` ${(0,Hs.j)(ws)}`, vs = {
        site: fs,
        wasmBuild: Qs.wasm,
        clientVersion: Qs.client
      };
      return Ds && (vs.status = String(Ds.status), vs.lastError = Ks, vs.lastErrorCode = String(Ds.lastError), vs.lastErrorDetail = String(Ds.lastErrorDetail), vs.errorCount = String(Ds.errorCount), vs.frameIndex = String(Ds.frameIndex), vs.tickIndex = String(Ds.tickIndex)), {
        code: ls,
        message: `core ${fs}, last error ${Ks};${Fs}`,
        details: vs
      }
    }
    class os {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = ss, this.memory = Qs, this.handlers = fs, this.webGpu = Ts, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: zs,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new vs(ss, Qs)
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
      framePaces(ss) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.PDs(ss)
        } catch (Qs) {
          return this.crash(Ms, Qs), !1
        }
      }
      renderMid(ss) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return Ts.Pb.Refused;
        try {
          return this.core.bM(ss, this.rings.input.cursor)
        } catch (Qs) {
          return this.crash(Ms, Qs), Ts.Pb.Refused
        }
      }
      midRefusal(ss) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.FKs) return As;
        try {
          return this.core.FKs(ss)
        } catch (Qs) {
          return this.crash(Ms, Qs), As
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(ss, Qs) {
        var fs;
        let Ds = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Ks,
          net: ls,
          worker: Fs,
          cmd: vs
        } = this.rings, Us = ls.cursor, Hs = Qs && !this.drawsHeld;
        let as = Ts.E.Fatal;
        const As = Ks.cursor,
          es = Fs.cursor,
          ns = vs.cursor;
        let cs, Gs = null;
        const Cs = this.handlers.onSends;
        try {
          const Qs = (Hs ? Ts.Y.Draws : 0) | (Ds ? Ts.Y.NetAll : 0) | (Cs ? Ts.Y.StopForSends : 0);
          as = (0, Os.f)((() => {
            let fs = this.core.frame(ss, As, ls.cursor, es, Qs, ns);
            for (; fs === Ts.vd && Cs;) {
              var ws;
              if (cs ??= null === (ws = this.gameHost) || void 0 === ws ? void 0 : ws.takeFault(), void 0 === cs && !this.takeSends(Cs)) return Ts.E.Fatal;
              fs = this.core.sy()
            }
            return fs
          }))
        } catch (gs) {
          Gs = {
            error: gs
          }
        }
        cs ??= null === (fs = this.gameHost) || void 0 === fs ? void 0 : fs.takeFault();
        const ks = this.stopped || null !== Gs || void 0 !== cs;
        this.rings.reset(ks ? Ks.cursor : As, ks ? Fs.cursor : es, ks ? vs.cursor : ns);
        const Ls = null === Gs && void 0 === cs,
          ds = Ls && !this.stopped && as === Ts.E.Fatal && 0 === this.core.JB(),
          ts = Ls && !ds ? this.headerView() : null,
          rs = ds ? {
            ...null !== (us = this.lastHeader) && void 0 !== us ? us : (0, Ts.Re)(new Uint32Array(Ts.bb)),
            status: Ts.E.Fatal,
            lastError: Ts.B.CoreBusy,
            lastErrorDetail: 0
          } : null === ts ? null : (0, Ts.Re)(ts);
        var us;
        null !== rs && (this.lastHeader = rs);
        const Is = null !== rs && as !== Ts.E.Fatal,
          ps = Is && null !== ts ? ts[Ts.eb.NetInKept] : 0,
          xs = Is && ps <= Us && ps % 4 === 0 ? ps : null;
        var qs, ms;
        null !== rs && null !== xs && as === Ts.E.Errors && (null === (qs = (ms = this.handlers).onErrors) || void 0 === qs || qs.call(ms, rs));
        const is = null === xs ? zs : this.readEvents(Us);
        if (ls.consume(Us - (null !== xs && void 0 !== xs ? xs : 0)), this.netKept = null !== xs && void 0 !== xs ? xs : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Gs) return this.crash(Ms, void 0 === cs || cs instanceof ws.d ? Gs.error : cs), !1;
        if (void 0 !== cs || null === rs) return this.crashOn(Ms, cs), !1;
        if (ds) return this.crash(ys, null), !1;
        const Vs = this.headerView()[Ts.eb.FrameDraw];
        if (this.lastFrameKind = (0, Bs.c)(Hs, Vs), as === Ts.E.Fatal) return this.crash(ys, null), !1;
        if (null === xs) return this.crash(Ns, `the core kept ${ps} of ${Us} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const ss = this.frameEvents,
            Qs = this.headerView();
          ss.ptr = Qs[Ts.eb.EventsPtr], ss.len = Qs[Ts.eb.EventsLen], ss.net = is, ss.kind = this.lastFrameKind;
          try {
            this.eventWalker(ss)
          } catch (gs) {
            return this.crashOn(hs, gs), !1
          }
          return this.handEnvEvents()
        }
        for (const Ts of is) {
          if (this.stopped) return !1;
          try {
            var Es, Ys;
            null === (Es = (Ys = this.handlers).onNetEvent) || void 0 === Es || Es.call(Ys, Ts)
          } catch (gs) {
            return this.crashOn(Zs, gs), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Ds of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var ss, Qs;
            null === (ss = (Qs = this.handlers).onReconnectGrace) || void 0 === ss || ss.call(Qs, Ds)
          } catch (ws) {
            return this.crashOn(Zs, ws), !1
          }
        }
        for (const Ds of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var fs, Ts;
            null === (fs = (Ts = this.handlers).onEnvEvent) || void 0 === fs || fs.call(Ts, Ds)
          } catch (ws) {
            return this.crashOn(Ls, ws), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(ss) {
        this.eventWalker = ss
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: ss
        } = this.rings;
        try {
          const Qs = this.unsentUiPrefs;
          Qs && ss.writeRecord(Ts.sb.UiPrefs, 0, Qs.nametagCutDistance, 0, (0, Ts.Ue)(Qs)) && (this.unsentUiPrefs = null);
          const fs = this.unsentEnvPrefs;
          fs && ss.writeRecord(Ts.sb.EnvPrefs, (0, Ts.we)(fs), fs.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const ws = this.unsentLookPrefs;
          ws && ss.writeRecord(Ts.sb.Sensitivity, 0, ws.mouse, ws.touch, (0, as.m)(ws.fovPercent)) && (this.unsentLookPrefs = null);
          let Ds = 0;
          for (const {
              aux: Ts,
              payload: Ks
            }
            of this.unsentOptions) {
            if (!ss.writeOptions(Ts, Ks)) {
              if (ss.cursor > 0) break;
              this.optionsDropped++
            }
            Ds++
          }
          Ds > 0 && this.unsentOptions.splice(0, Ds)
        } catch (Qs) {
          return this.crash(ns, Qs), !1
        }
        return !0
      }
      setHoldDraws(ss) {
        this.drawsHeld = ss
      }
      setUiPrefs(ss) {
        this.unsentUiPrefs = {
          ...ss
        }
      }
      setEnvPrefs(ss) {
        this.unsentEnvPrefs = {
          ...ss
        }
      }
      setLookPrefs(ss) {
        this.unsentLookPrefs = {
          ...ss
        }
      }
      queueOptions(ss, Qs) {
        return !this.isStopped && (Qs.byteLength > Ts.jc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: ss,
          payload: Qs
        }), !0))
      }
      setChunkCap(ss) {
        return this.callCore("setChunkCap", null, (Qs => Qs.uKs(ss)))
      }
      shedMemory(ss) {
        const Qs = this.callCore("shedMemory", null, (Qs => Qs.bKs(ss)));
        return 0 === Qs ? null : Qs
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (ss => {
          ss.yKs()
        }))
      }
      addDistanceInUse() {
        const ss = this.callCore("addDistanceInUse", null, (ss => ss.kDs()));
        return 0 === ss ? null : ss
      }
      setChunkAddDistance(ss, Qs) {
        return this.callCore("setChunkAddDistance", !1, (fs => fs.rKs(ss, Qs)))
      }
      setGameHost(ss) {
        return this.callCore("setGameHost", !1, (Qs => (Qs.RDs(ss), this.gameHost = ss, !0)))
      }
      setAntiCheatProbes(ss) {
        return this.callCore("setAntiCheatProbes", !1, (Qs => Qs.tKs(ss)))
      }
      setAmbientOcclusion(ss) {
        this.callCore("setAmbientOcclusion", void 0, (Qs => {
          Qs.dKs(ss)
        }))
      }
      setPoseLod(ss) {
        this.callCore("setPoseLod", void 0, (Qs => {
          Qs.qKs(ss)
        }))
      }
      setDebugLog(ss, Qs) {
        this.callCore(Ys, void 0, (fs => {
          fs.XM(ss, Qs)
        }))
      }
      takeDebugLog(ss) {
        return this.callCore(Ys, [], (Qs => Qs.RM(ss)))
      }
      setTextureLayers(ss) {
        return this.callCore("setTextureLayers", !1, (Qs => Qs.gKs(ss)))
      }
      setBlockColours(ss) {
        let {
          blocks: Qs,
          counts: fs,
          values: Ts
        } = ss;
        return this.callCore("setBlockColours", !1, (ss => ss.fDs(Qs, fs, Ts)))
      }
      terrainTextureNames() {
        return this.callCore(gs, [], (ss => ss.oKs()))
      }
      setTerrainTextures(ss, Qs, fs, Ts) {
        return this.callCore(gs, !1, (ws => ws.zKs(ss, fs, Qs, Ts)))
      }
      setShaderPack(ss, Qs, fs, Ts, ws, Ds) {
        return this.callCore("setShaderPack", !1, (Ks => {
          var ls, Fs;
          return null !== (ls = null === (Fs = Ks.VKs) || void 0 === Fs ? void 0 : Fs.call(Ks, ss, Qs, fs, Ts, ws, Ds)) && void 0 !== ls && ls
        }))
      }
      warmBeforeJoin(ss, Qs) {
        Qs !== Xs.Joined && (0, Us.i)(this.webGpu) || this.callCore(Ws, void 0, (fs => {
          var Ts;
          null === (Ts = fs.XDs) || void 0 === Ts || Ts.call(fs, ss, Qs)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Ws, null, (ss => {
          var Qs, fs;
          return null !== (Qs = null === (fs = ss.wDs) || void 0 === fs ? void 0 : fs.call(ss)) && void 0 !== Qs ? Qs : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(bs, null, (ss => {
          var Qs, fs;
          return null !== (Qs = null === (fs = ss.WKs) || void 0 === fs ? void 0 : fs.call(ss)) && void 0 !== Qs ? Qs : null
        }))
      }
      setSunShadowTexture(ss, Qs, fs, Ts, ws) {
        this.callCore(bs, void 0, (Ds => {
          var Ks;
          null === (Ks = Ds.EKs) || void 0 === Ks || Ks.call(Ds, ss, Qs, fs, Ts, ws)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(bs, [], (ss => {
          var Qs, fs;
          return null !== (Qs = null === (fs = ss.RKs) || void 0 === fs ? void 0 : fs.call(ss)) && void 0 !== Qs ? Qs : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(bs, null, (ss => {
          var Qs, fs;
          return null !== (Qs = null === (fs = ss.XKs) || void 0 === fs ? void 0 : fs.call(ss)) && void 0 !== Qs ? Qs : null
        }))
      }
      callCore(ss, Qs, fs) {
        if (this.stopped) return Qs;
        try {
          return fs(this.core)
        } catch (Ts) {
          return this.crash(ss, Ts), Qs
        }
      }
      readEvents(ss) {
        this.netOffsets.length = 0;
        const Qs = this.headerView(),
          fs = Qs[Ts.eb.EventsPtr],
          ws = Qs[Ts.eb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === ws) return zs;
        const Ds = [],
          Ks = this.memory().buffer;
        if (fs % 4 !== 0 || fs + ws > Ks.byteLength) return this.crash(Es, `events of ${ws} bytes at ${fs} outside ${Ks.byteLength} bytes of memory`), zs;
        const ls = new DataView(Ks, fs, ws),
          Fs = this.rings.net,
          vs = (Qs, fs) => Qs + fs <= ss ? Fs.copyWritten(Qs, fs) : null;
        let Us = 0;
        for (; Us < ws;) {
          const ss = Us + Ts.O,
            Qs = ss <= ws ? ls.getUint32(Us, !0) : -1,
            Fs = Qs >>> 16;
          if (Qs < 0 || Fs > ws - ss) return this.crash(Es, `event record at ${Us} overruns its ${ws} bytes`), zs;
          const Ls = 65535 & Qs,
            ds = Qs => ls.getUint32(ss + 4 * Qs, !0);
          if (Ls === Ts.R.RawMessage) {
            const ss = Fs >= Ts.Xc.BYTES ? 65535 & ds(1) : -1,
              Qs = ss === Ts.Xc.STRING_TYPE,
              fs = Fs === (Qs ? Ts.Xc.STRING_TYPE_BYTES : Ts.Xc.BYTES) ? vs(ds(2), ds(3)) : null,
              ws = Qs && fs ? vs(ds(4), ds(5)) : null;
            if (!fs || Qs && !ws) return this.crash(Es, `RawMessage at ${Us} of ${Fs} bytes names bytes outside net-in`), zs;
            this.netOffsets.push(Us), Ds.push({
              type: "message",
              conn: ds(0),
              iK: ss,
              payloadKind: ds(1) >>> 16,
              payload: fs,
              stringType: ws ? Rs.decode(ws) : null
            })
          } else if (Ls === Ts.R.CoreErrors) {
            var Hs, as;
            const ss = Fs >= 4 ? ds(0) : -1;
            if (ss < 0 || ss > Ts.z.PAIRS_MAX || Fs !== 4 * (Ts.z.FIXED_WORDS + Ts.z.PAIR_WORDS * ss)) return this.crash(Es, `CoreErrors at ${Us} of ${Fs} bytes`), zs;
            const Qs = [];
            for (let fs = 0; fs < ss; fs++) Qs.push({
              code: ds(1 + 2 * fs),
              detail: ds(2 + 2 * fs)
            });
            null === (Hs = (as = this.handlers).onCoreErrors) || void 0 === Hs || Hs.call(as, Qs, ds(1 + 2 * ss))
          } else if (Ls === Ts.R.RenderReload) {
            var Bs, Os;
            if (Fs !== Ts.gd.BYTES) return this.crash(Es, `RenderReload at ${Us} of ${Fs} bytes`), zs;
            null === (Bs = (Os = this.handlers).onRenderReload) || void 0 === Bs || Bs.call(Os, ds(0), ds(1), ds(2))
          } else if (Ls === Ts.R.JoinPreloadEnded) {
            var As, Ms;
            if (Fs !== Ts.xb.BYTES) return this.crash(Es, `JoinPreloadEnded at ${Us} of ${Fs} bytes`), zs;
            null === (As = (Ms = this.handlers).onJoinPreloadEnded) || void 0 === As || As.call(Ms, {
              chunks: ds(Ts.xb.CHUNKS),
              bytes: ds(Ts.xb.BYTES_HELD),
              asked: ds(Ts.xb.ASKED),
              replaced: ds(Ts.xb.REPLACED),
              dropped: ds(Ts.xb.DROPPED)
            })
          } else if (Ls === Ts.R.Images) {
            var ys, es;
            null === (ys = (es = this.handlers).onImages) || void 0 === ys || ys.call(es, new Uint8Array(Ks.slice(fs + ss, fs + ss + Fs)))
          } else if (Ls === Ts.R.ModelRequests)
            for (let fs = 0; fs < Fs >>> 2; fs++) {
              var ns, Ns;
              null === (ns = (Ns = this.handlers).onModelRequest) || void 0 === ns || ns.call(Ns, ds(fs))
            } else if (Ls === Ts.R.ModelTaken) {
              var cs, Gs;
              if (Fs < 4) return this.crash(Es, `ModelTaken at ${Us} of ${Fs} bytes`), zs;
              const ss = new Uint32Array((Fs >>> 2) - 1);
              for (let Qs = 0; Qs < ss.length; Qs++) ss[Qs] = ds(1 + Qs);
              null === (cs = (Gs = this.handlers).onModelTaken) || void 0 === cs || cs.call(Gs, ds(0), ss)
            } else if (Ls === Ts.R.TerrainTexturesWanted) {
            var Cs, ks;
            if (0 !== Fs) return this.crash(Es, `TerrainTexturesWanted at ${Us} of ${Fs} bytes`), zs;
            null === (Cs = (ks = this.handlers).onTerrainTexturesWanted) || void 0 === Cs || Cs.call(ks)
          } else if (Ls === Ts.R.KeepAliveDue) {
            var hs, Zs;
            if (Fs > Ts.zb) return this.crash(Es, `KeepAliveDue at ${Us} of ${Fs} bytes`), zs;
            null === (hs = (Zs = this.handlers).onKeepAlive) || void 0 === hs || hs.call(Zs, new Uint8Array(Ks, fs + ss, Fs).slice())
          } else if (Ls === Ts.R.ConnectionState) {
            if (Fs !== Ts.q) return this.crash(Es, `ConnectionState at ${Us} of ${Fs} bytes`), zs;
            this.netOffsets.push(Us), Ds.push({
              type: "connection",
              conn: ds(0),
              phase: ds(1),
              code: 0 | ds(2)
            })
          } else if (Ls === Ts.R.EnvLighting || Ls === Ts.R.SkyImages) {
            if (Fs !== (Ls === Ts.R.EnvLighting ? Ts.K : Ts.Dd)) return this.crash(Es, `event ${Ls} at ${Us} of ${Fs} bytes`), zs;
            this.envEvents.push({
              kind: Ls,
              payload: new Uint8Array(Ks.slice(fs + ss, fs + ss + Fs))
            })
          } else if (Ls === Ts.R.ReconnectGrace) {
            if (Fs !== Ts.xc) return this.crash(Es, `ReconnectGrace at ${Us} of ${Fs} bytes`), zs;
            const ss = ds(2);
            this.graceEvents.push({
              conn: ds(0),
              graceMs: ds(1),
              sessionBased: 0 !== (ss & Ts.Zc.SessionBased),
              replayOffer: 0 !== (ss & Ts.Zc.ReplayOffer)
            })
          }
          Us = ss + (0, Ts.Ne)(Fs)
        }
        return Ds
      }
      takeSends(ss) {
        this.atSendsStop = !0;
        try {
          ss()
        } catch (Qs) {
          this.crashOn(rs, Qs)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(ss) {
        this.forEachOut(Gs, "net-out", Ts.eb.NetOutPtr, Ts.eb.NetOutLen, Ts.cc, 0, ((Qs, fs, ws, Ds) => {
          const Ks = (0, Ts.Ee)(fs);
          Ks === Ts.gc.Frame ? ss((0, Ts.Ce)(fs), ws) : this.crash(Gs, `net-out record at ${Ds} is kind ${Ks}, not a frame`)
        }))
      }
      forEachWorkerOut(ss) {
        this.forEachOut(Cs, "worker-out", Ts.eb.WorkerOutPtr, Ts.eb.WorkerOutLen, Ts.Ud, 4, ((Qs, fs, ws, Ds) => {
          const Ks = 255 & Qs,
            ls = Ks === Ts.je.Init ? this.initOf(ws, Ds) : ws;
          null !== ls && ss(Ks, Qs >>> 8 & 16777215, ls)
        }))
      }
      initOf(ss, Qs) {
        const fs = this.memory().buffer;
        if (ss.byteLength !== Ts.ib) return this.crash(Cs, `worker-out Init record at ${Qs} is ${ss.byteLength} bytes, not a view`), null;
        const ws = new DataView(ss.buffer, ss.byteOffset, Ts.ib),
          Ds = ws.getUint32(0, !0),
          Ks = ws.getUint32(4, !0);
        return Ds + Ks > fs.byteLength ? (this.crash(Cs, `worker-out Init record at ${Qs} names ${Ks} bytes at ${Ds} outside ${fs.byteLength} bytes of memory`), null) : new Uint8Array(fs, Ds, Ks)
      }
      forEachOut(ss, Qs, fs, ws, Ds, Ks, ls) {
        if (!this.headerReadable()) return;
        const Fs = this.headerView(),
          vs = Fs[fs],
          Us = Fs[ws];
        if (0 === Us) return;
        const Hs = this.memory().buffer;
        if (vs % 4 !== 0 || vs + Us > Hs.byteLength) return void this.crash(ss, `${Qs} of ${Us} bytes at ${vs} outside ${Hs.byteLength} bytes of memory`);
        const as = new DataView(Hs, vs, Us);
        let Bs = 0;
        for (; Bs < Us;) {
          const fs = Bs + Ds,
            ws = fs <= Us ? as.getUint32(Bs + Ks, !0) : -1;
          if (ws < 0 || ws > Us - fs) return void this.crash(ss, `${Qs} record at ${Bs} overruns its ${Us} bytes`);
          if (ls(as.getUint32(Bs, !0), as.getUint32(Bs + 4, !0), new Uint8Array(Hs, vs + fs, ws), Bs), this.stopped) return;
          Bs = fs + (0, Ts.Ne)(ws)
        }
      }
      forEachEvent(ss) {
        if (this.stopped || null === this.lastHeader) return;
        const Qs = this.headerView(),
          fs = Qs[Ts.eb.EventsPtr],
          ws = Qs[Ts.eb.EventsLen];
        if (0 === ws) return;
        const Ds = this.memory().buffer;
        if (fs % 4 !== 0 || fs + ws > Ds.byteLength) return void this.crash(Es, `events of ${ws} bytes at ${fs} outside ${Ds.byteLength} bytes of memory`);
        const Ks = new DataView(Ds, fs, ws);
        let ls = 0;
        for (; ls < ws;) {
          const Qs = ls + Ts.O,
            fs = Qs <= ws ? Ks.getUint32(ls, !0) : -1,
            Ds = fs >>> 16;
          if (fs < 0 || Ds > ws - Qs) return void this.crash(Es, `event record at ${ls} overruns its ${ws} bytes`);
          ss(65535 & fs, Ks, Qs, Ds), ls = Qs + (0, Ts.Ne)(Ds)
        }
      }
      crashOn(ss, Qs) {
        Qs instanceof ws.d ? this.crash(Es, Qs.message) : this.crash(ss, Qs)
      }
      crash(ss, Qs) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: ss,
          error: Qs,
          header: this.lastHeader
        }))
      }
      headerWord(ss) {
        return this.headerReadable() ? this.headerView()[ss] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(ss) {
        const Qs = this.loadCountWords();
        return null !== Qs && (ss.chunksReceived = Qs[Ts.Lb.ChunksReceived], ss.chunksCancelled = this.headerView()[Ts.eb.ChunksCancelled], ss.chunksStored = Qs[Ts.Lb.ChunksStored], ss.jobsSent = Qs[Ts.Lb.JobsSent], ss.jobsDone = Qs[Ts.Lb.JobsDone], ss.jobsInFlight = Qs[Ts.Lb.JobsInFlight], ss.workersLive = Qs[Ts.Lb.WorkersLive], ss.workersRetired = Qs[Ts.Lb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var ss, Qs;
        const fs = null !== (ss = null === (Qs = this.loadCountWords()) || void 0 === Qs ? void 0 : Qs[Ts.Lb.ViewQueuedPrograms]) && void 0 !== ss ? ss : 0;
        return 0 === fs ? null : fs - 1
      }
      readFirstViewWait(ss, Qs) {
        const fs = this.loadCountWords();
        return null === fs ? null : [fs[Ts.Lb.FirstViewLinkMs], fs[Ts.Lb.FirstViewTerrainMs], fs[Ts.Lb.FirstViewHeldMs], fs[Ts.Lb.FirstViewOtherMs], fs[Ts.Lb.FirstViewGaps], fs[Ts.Lb.FirstViewGapMs], ss, Qs]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const ss = this.core.WM();
        if (0 === ss) return null;
        const Qs = this.memory().buffer;
        return Qs !== this.loadCountsBuffer && (this.loadCountsBuffer = Qs, this.loadCounts = new Uint32Array(Qs, ss, Ts.Db)), this.loadCounts
      }
      headerView() {
        const ss = this.memory().buffer;
        return ss !== this.headerBuffer && (this.headerBuffer = ss, this.header = new Uint32Array(ss, this.core.JB(), Ts.bb)), this.header
      }
    }
  },
  38251: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      f: () => Ds
    });
    var Ts = fs(5802);
    let ws = null;

    function Ds(ss) {
      ws = {
        scanned: !1
      };
      try {
        return ss()
      } finally {
        ws = null
      }
    }

    function Ks() {
      const ss = ws;
      if (null === ss) return (0, Ts.g)();
      const Qs = (0, Ts.g)(!ss.scanned);
      return ss.scanned = !0, Qs
    }
  },
  38334: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    const Ts = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  38112: (ss, Qs, fs) => {
    function Ts() {
      return fs(38114)
    }

    function ws() {
      return fs(38123)
    }

    function Ds(ss) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ss)
    }
    fs.d(Qs, {
      c: () => Ds,
      f: () => Ts,
      i: () => ws
    })
  },
  37912: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls,
      d: () => vs,
      h: () => Ks,
      j: () => Hs
    });
    var Ts = fs(37898),
      ws = fs(8);
    const Ds = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Ks(ss) {
      if (ss instanceof WebAssembly.RuntimeError) return !0;
      const Qs = ss instanceof Error ? ss.stack : void 0;
      return "string" === typeof Qs && Ds.test(Qs)
    }

    function ls(ss, Qs, fs) {
      var ws;
      const Ks = ss instanceof Error ? ss.name : "thrown",
        ls = (ss instanceof Error && null !== (ws = ss.stack) && void 0 !== ws ? ws : "").split("\n").filter((ss => Ds.test(ss))).slice(0, 8).map((ss => ss.trim())),
        Fs = null === Qs ? "wasm memory unknown" : `wasm memory ${Math.round(Qs/2**20)} MB`,
        vs = null === fs.panic ? "" : `, panic: ${(0,Ts.g)(fs.panic)}`,
        Us = `${Ks}: ${ss instanceof Error?ss.message:String(ss)}`;
      return `${(0,Ts.n)(fs.kind,fs.refusedBytes)} ${Us} (${Fs})${vs}${ls.length>0?` | ${ls.join(" < ")}`:""}`
    }
    const Fs = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function vs(ss) {
      var Qs;
      let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ss instanceof Error) || !Fs.test(ss.message)) return {};
      if (!("detached" in fs)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, ws.O)(null === (Qs = (0, ws.H)(fs, "detached")) || void 0 === Qs ? void 0 : Qs.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Us = 500;

    function Hs(ss) {
      let Qs = "[object Object]";
      try {
        Qs = String(ss)
      } catch {}
      if ("[object Object]" !== Qs) return Qs;
      try {
        var fs, Ts;
        return null !== (fs = null === (Ts = JSON.stringify(ss)) || void 0 === Ts ? void 0 : Ts.slice(0, Us)) && void 0 !== fs ? fs : Qs
      } catch {
        return Qs
      }
    }
  },
  38114: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38123: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  },
  37898: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      f: () => Ds,
      g: () => Fs,
      k: () => Ks,
      n: () => ws
    });
    const Ts = /^alloc_failed (\d+) bytes$/;

    function ws(ss, Qs) {
      return Ds(ss, Qs) ? `trap=alloc_failed ${Qs} bytes` : `trap=${ss}`
    }

    function Ds(ss, Qs) {
      return "unreachable" === ss && Qs > 0
    }

    function Ks(ss, Qs, fs) {
      const Ts = function(ss) {
        return ss instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ss.message) ? "unreachable" : /out of bounds/i.test(ss.message) ? "out_of_bounds" : "runtime_error" : (ss instanceof RangeError || ss instanceof Error && "InternalError" === ss.name) && /call stack|recursion/i.test(ss.message) ? "stack_overflow" : "js_error"
      }(ss);
      if ("unreachable" !== Ts) return {
        kind: Ts,
        panic: null,
        refusedBytes: 0
      };
      const ws = Qs(),
        Ds = fs();
      return {
        kind: Ts,
        panic: Ds > 0 ? null : ws,
        refusedBytes: Ds
      }
    }
    const ls = 300;

    function Fs(ss) {
      return ss.replace(/\s*\n\s*/g, " / ").slice(0, ls)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);