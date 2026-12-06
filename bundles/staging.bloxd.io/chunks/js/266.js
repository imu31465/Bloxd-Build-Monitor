export const id = 266;
export const ids = [266];
export const modules = {
  38902: (ss, Cs, ts) => {
    function ks(ss, Cs, ts) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ss, Cs).getContext("2d", ts);
      const ks = document.createElement("canvas");
      return ks.width = ss, ks.height = Cs, ks.getContext("2d", ts)
    }

    function os(ss, Cs) {
      return ss.getContext("2d", Cs)
    }
    ts.d(Cs, {
      d: () => os,
      g: () => ks
    })
  },
  39132: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os
    });
    const ks = 1 << 20,
      os = 1 << 21,
      Es = 1024,
      Ps = 2048;

    function Os(ss, Cs, ts) {
      const Os = ss + ks,
        zs = Cs + Es,
        hs = ts + ks;
      return Os < 0 || Os >= os || hs < 0 || hs >= os || zs < 0 || zs >= Ps ? -1 : (Os * os + hs) * Ps + zs
    }
  },
  39128: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks,
      e: () => Ps,
      h: () => os,
      k: () => Es,
      l: () => ps,
      n: () => hs,
      o: () => zs,
      q: () => Os
    });
    ts(4539);
    ts(39132);

    function ks(ss) {}

    function os(ss) {}

    function Es(ss) {}

    function Ps(ss) {}

    function Os(ss) {}

    function zs(ss, Cs, ts) {}

    function hs(ss) {}

    function ps(ss) {}
  },
  39117: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ss,
      c: () => Ts,
      d: () => Ns,
      e: () => Fs,
      i: () => Ys,
      l: () => cs,
      n: () => Ks,
      p: () => As,
      r: () => ws,
      t: () => Xs,
      v: () => as,
      w: () => Zs,
      y: () => vs,
      B: () => ys,
      C: () => es,
      D: () => Rs,
      G: () => gs
    });
    var ks = ts(6656),
      os = ts(39123),
      Es = (ts(39128), ts(7));
    class Ps {
      constructor(ss, Cs) {
        this.memory = ss, this.access = Cs, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Es.j(0), this.f32 = new Es.f(0), this.u8 = new Es.c(0), this.dataView = new Es.g(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Es.G)(this.memory()), this.u32 = new Es.j(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Es.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Es.c(this.buffer, this.ptr, this.capacity), this.dataView = new Es.g(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, Es.G)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(ss) {
        return !!this.fits(ss) || (this.dropped++, !1)
      }
      fits(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const ts = Cs + ss;
        return ts <= this.capacity || ts <= ks.Wc && 0 !== this.access.reserve(ts) && (this.refresh(), ts <= this.capacity)
      }
      consume(ss) {
        const Cs = this.cursor - ss;
        Cs > 0 && ss > 0 && (this.ensureViews(), this.u8.copyWithin(0, ss, this.cursor)), this.cursor = Cs > 0 ? Cs : 0
      }
      writeRecord(ss, Cs, ts, os, Es) {
        if (!this.room(ks.Cb)) return !1;
        const Ps = this.cursor >>> 2;
        return this.u32[Ps] = 65535 & ss | (65535 & Cs) << 16, this.f32[Ps + 1] = ts, this.f32[Ps + 2] = os, this.u32[Ps + 3] = Es >>> 0, this.cursor += ks.Cb, !0
      }
      writeOptions(ss, Cs) {
        const ts = Cs.byteLength,
          os = ks.Cb + (0, ks.Ce)(ts);
        if (!this.fits(os)) return !1;
        const Es = this.cursor,
          Ps = Es >>> 2;
        this.u32[Ps] = ks.Db.Options, this.u32[Ps + 1] = ts, this.u32[Ps + 2] = 0, this.u32[Ps + 3] = ss >>> 0;
        const Os = Es + ks.Cb;
        return this.u8.set(Cs, Os), this.u8.fill(0, Os + ts, Es + os), this.cursor += os, !0
      }
      writeWorkerRecord(ss, Cs, ts, os, Es, Ps) {
        const Os = Ps.byteLength,
          zs = ks.Vd + (0, ks.Ce)(Os);
        if (Os > ks.Td) return this.dropped++, !1;
        if (!this.room(zs)) return !1;
        const hs = this.cursor,
          ps = hs >>> 2;
        this.u32[ps] = ss >>> 0, this.u32[ps + 1] = 65535 & Cs | (65535 & ts) << 16, this.u32[ps + 2] = os >>> 0, this.u32[ps + 3] = Es >>> 0, this.u32[ps + 4] = Os;
        const xs = hs + ks.Vd;
        return this.u8.set(Ps, xs), this.u8.fill(0, xs + Os, hs + zs), this.cursor += zs, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(ss, Cs) {
        return this.writeNet(ks.hc.Frame, ss, Cs)
      }
      writeOpen(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(ks.hc.Open, ss, zs(Cs))
      }
      writeClose(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(ks.hc.Close, ss, zs(Cs))
      }
      writeNet(ss, Cs, ts) {
        const os = ts.byteLength,
          Es = ks.ec + (0, ks.Ce)(os);
        if (os > ks.$b) return this.dropped++, !1;
        if (!this.room(Es)) return !1;
        const Ps = this.cursor;
        this.u32[Ps >>> 2] = os, this.u32[1 + (Ps >>> 2)] = (0, ks.xe)(ss, Cs);
        const Os = Ps + ks.ec;
        return this.u8.set(ts, Os), this.u8.fill(0, Os + os, Ps + Es), this.cursor += Es, !0
      }
      Jx(ss, Cs, ts) {
        const os = ks.y + (0, ks.Ce)(ts);
        if (!this.room(os)) return -1;
        const Es = this.cursor;
        this.u32[Es >>> 2] = 65535 & ss | (65535 & Cs) << 16, this.u32[1 + (Es >>> 2)] = ts;
        const Ps = Es + ks.y;
        return this.u8.fill(0, Ps, Es + os), this.cursor += os, Ps
      }
      growForCmd(ss) {
        return this.fits(ks.y + (0, ks.Ce)(ss), 0)
      }
      writeCmd(ss, Cs, ts) {
        const ks = this.Jx(ss, Cs, ts.byteLength);
        return !(ks < 0) && (this.u8.set(ts, ks), !0)
      }
      copyWritten(ss, Cs) {
        return this.ensureViews(), this.u8.slice(ss, ss + Cs)
      }
    }
    const Os = new Es.c(0);

    function zs(ss) {
      if (0 === ss) return Os;
      const Cs = new Es.c(ks.ac);
      for (let ts = 0; ts < ks.ac; ts++) Cs[ts] = ss >>> 8 * ts & 255;
      return Cs
    }
    class hs {
      constructor(ss, Cs) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Ps(Cs, {
          ptr: () => ss.bD(),
          capacity: () => ss.jOs(),
          reserve: Cs => ss.vzs(Cs)
        }), this.net = new Ps(Cs, {
          ptr: () => ss.pzs(),
          capacity: () => ss.hzs(),
          reserve: Cs => ss.lzs(Cs)
        }), this.worker = new Ps(Cs, {
          ptr: () => ss.shs(),
          capacity: () => ss.jzs(),
          reserve: Cs => ss.Vzs(Cs)
        }), this.cmd = new Ps(Cs, {
          ptr: () => ss.KOs(),
          capacity: () => ss.bOs(),
          reserve: Cs => ss.cOs(Cs)
        })
      }
      reset(ss, Cs, ts) {
        this.input.consume(ss), this.worker.consume(Cs), this.cmd.consume(ts)
      }
    }
    var ps = ts(4731),
      xs = ts(38812),
      Ds = ts(3816),
      qs = ts(6651),
      fs = ts(39140);
    const Hs = 1 << 24,
      Ts = "coreFrame",
      Ms = "fatalStatus",
      ws = "otherCall",
      Xs = "coreRings",
      As = "netIn",
      Ss = "abi",
      us = "netOut",
      ns = "workerOut",
      vs = "worldgenHost",
      ls = "eventWalker",
      Vs = "netEvent",
      Gs = "envEvent",
      as = "sharedTables",
      Fs = "inputAction",
      Bs = "frameSends",
      bs = new Set([ls, Vs, Gs, Bs, Fs, as]),
      cs = "wasmMemory",
      Ks = "meshHost";

    function Rs(ss, Cs) {
      ss.forEachWorkerOut(((ts, os, Es) => {
        if ((0, ks.se)(ts)) try {
          var Ps;
          null === (Ps = Cs.worldgen) || void 0 === Ps || Ps.take(ts, Es)
        } catch (zs) {
          ss.crash(vs, zs)
        } else try {
          var Os;
          null === (Os = Cs.mesh) || void 0 === Os || Os.take(ts, os, Es)
        } catch (zs) {
          ss.crash(Ks, zs)
        }
      }))
    }
    const Ls = 1048576;

    function gs(ss, Cs) {
      let ts = !1;
      const ks = () => {
        ts = !1, Cs()
      };
      return () => {
        !ts && ss.cursor >= Ls && (ts = !0, queueMicrotask(ks))
      }
    }
    const Us = new Set([Ms, ws, vs, Ks]);

    function ys(ss) {
      return bs.has(ss.site) ? ss.error instanceof WebAssembly.RuntimeError || (0, os.k)(ss.error) : !Us.has(ss.site) && ss.error instanceof Error
    }
    const Ws = "events",
      is = [],
      rs = "debugLog",
      Zs = "terrainTextures",
      Qs = "sunShadowTextures",
      Is = "joinWarm",
      Ys = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      ds = new TextDecoder;

    function es(ss, Cs) {
      const {
        site: ts,
        error: os,
        header: Es
      } = ss, Ps = Es ? (0, ks.le)(Es.lastError) : "noFrame", Os = `CORE-${ts===Ms?Ps:ts}`, zs = null === os || void 0 === os ? "" : ` ${(0,xs.l)(os)}`, hs = {
        site: ts,
        wasmBuild: Cs.wasm,
        clientVersion: Cs.client
      };
      return Es && (hs.status = String(Es.status), hs.lastError = Ps, hs.lastErrorCode = String(Es.lastError), hs.lastErrorDetail = String(Es.lastErrorDetail), hs.errorCount = String(Es.errorCount), hs.frameIndex = String(Es.frameIndex), hs.tickIndex = String(Es.tickIndex)), {
        code: Os,
        message: `core ${ts}, last error ${Ps};${zs}`,
        details: hs
      }
    }
    class Ns {
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = ss, this.memory = Cs, this.handlers = ts, this.webGpu = ks, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: is,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new hs(ss, Cs)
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
          return this.core.eOs(ss)
        } catch (Cs) {
          return this.crash(Ts, Cs), !1
        }
      }
      renderMid(ss) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return ks.Sb.Refused;
        try {
          return this.core.uM(ss, this.rings.input.cursor)
        } catch (Cs) {
          return this.crash(Ts, Cs), ks.Sb.Refused
        }
      }
      midRefusal(ss) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.zzs) return Hs;
        try {
          return this.core.zzs(ss)
        } catch (Cs) {
          return this.crash(Ts, Cs), Hs
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(ss, Cs) {
        var ts;
        let Es = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Ps,
          net: Os,
          worker: zs,
          cmd: hs
        } = this.rings, ps = Os.cursor, xs = Cs && !this.drawsHeld;
        let Ds = ks.S.Fatal;
        const Hs = Ps.cursor,
          ws = zs.cursor,
          Xs = hs.cursor;
        let Ss, us = null;
        const ns = this.handlers.onSends;
        try {
          const Cs = (xs ? ks.nb.Draws : 0) | (Es ? ks.nb.NetAll : 0) | (ns ? ks.nb.StopForSends : 0);
          Ds = (0, fs.e)((() => {
            let ts = this.core.frame(ss, Hs, Os.cursor, ws, Cs, Xs);
            for (; ts === ks.Bd && ns;) {
              var os;
              if (Ss ??= null === (os = this.gameHost) || void 0 === os ? void 0 : os.takeFault(), void 0 === Ss && !this.takeSends(ns)) return ks.S.Fatal;
              ts = this.core.cM()
            }
            return ts
          }))
        } catch (Zs) {
          us = {
            error: Zs
          }
        }
        Ss ??= null === (ts = this.gameHost) || void 0 === ts ? void 0 : ts.takeFault();
        const vs = this.stopped || null !== us || void 0 !== Ss;
        this.rings.reset(vs ? Ps.cursor : Hs, vs ? zs.cursor : ws, vs ? hs.cursor : Xs);
        const Gs = null === us && void 0 === Ss,
          as = Gs && !this.stopped && Ds === ks.S.Fatal && 0 === this.core.Ef(),
          Fs = Gs && !as ? this.headerView() : null,
          Bs = as ? {
            ...null !== (bs = this.lastHeader) && void 0 !== bs ? bs : (0, ks.Fe)(new Uint32Array(ks.sb)),
            status: ks.S.Fatal,
            lastError: ks.O.CoreBusy,
            lastErrorDetail: 0
          } : null === Fs ? null : (0, ks.Fe)(Fs);
        var bs;
        null !== Bs && (this.lastHeader = Bs);
        const cs = null !== Bs && Ds !== ks.S.Fatal,
          Ks = cs && null !== Fs ? Fs[ks.vb.NetInKept] : 0,
          Rs = cs && Ks <= ps && Ks % 4 === 0 ? Ks : null;
        var Ls, gs;
        null !== Bs && null !== Rs && Ds === ks.S.Errors && (null === (Ls = (gs = this.handlers).onErrors) || void 0 === Ls || Ls.call(gs, Bs));
        const Us = null === Rs ? is : this.readEvents(ps);
        if (Os.consume(ps - (null !== Rs && void 0 !== Rs ? Rs : 0)), this.netKept = null !== Rs && void 0 !== Rs ? Rs : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== us) return this.crash(Ts, void 0 === Ss || Ss instanceof os.b ? us.error : Ss), !1;
        if (void 0 !== Ss || null === Bs) return this.crashOn(Ts, Ss), !1;
        if (as) return this.crash(Ms, null), !1;
        const ys = this.headerView()[ks.vb.FrameDraw];
        if (this.lastFrameKind = (0, qs.e)(xs, ys), Ds === ks.S.Fatal) return this.crash(Ms, null), !1;
        if (null === Rs) return this.crash(As, `the core kept ${Ks} of ${ps} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const ss = this.frameEvents,
            Cs = this.headerView();
          ss.ptr = Cs[ks.vb.EventsPtr], ss.len = Cs[ks.vb.EventsLen], ss.net = Us, ss.kind = this.lastFrameKind;
          try {
            this.eventWalker(ss)
          } catch (Zs) {
            return this.crashOn(ls, Zs), !1
          }
          return this.handEnvEvents()
        }
        for (const ks of Us) {
          if (this.stopped) return !1;
          try {
            var Ws, rs;
            null === (Ws = (rs = this.handlers).onNetEvent) || void 0 === Ws || Ws.call(rs, ks)
          } catch (Zs) {
            return this.crashOn(Vs, Zs), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Es of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var ss, Cs;
            null === (ss = (Cs = this.handlers).onReconnectGrace) || void 0 === ss || ss.call(Cs, Es)
          } catch (os) {
            return this.crashOn(Vs, os), !1
          }
        }
        for (const Es of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var ts, ks;
            null === (ts = (ks = this.handlers).onEnvEvent) || void 0 === ts || ts.call(ks, Es)
          } catch (os) {
            return this.crashOn(Gs, os), !1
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
          const Cs = this.unsentUiPrefs;
          Cs && ss.writeRecord(ks.Db.UiPrefs, 0, Cs.nametagCutDistance, 0, (0, ks.Je)(Cs)) && (this.unsentUiPrefs = null);
          const ts = this.unsentEnvPrefs;
          ts && ss.writeRecord(ks.Db.EnvPrefs, (0, ks.pe)(ts), ts.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const os = this.unsentLookPrefs;
          os && ss.writeRecord(ks.Db.Sensitivity, 0, os.mouse, os.touch, (0, Ds.m)(os.fovPercent)) && (this.unsentLookPrefs = null);
          let Es = 0;
          for (const {
              aux: ks,
              payload: Ps
            }
            of this.unsentOptions) {
            if (!ss.writeOptions(ks, Ps)) {
              if (ss.cursor > 0) break;
              this.optionsDropped++
            }
            Es++
          }
          Es > 0 && this.unsentOptions.splice(0, Es)
        } catch (Cs) {
          return this.crash(Xs, Cs), !1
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
      queueOptions(ss, Cs) {
        return !this.isStopped && (Cs.byteLength > ks.pc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: ss,
          payload: Cs
        }), !0))
      }
      setChunkCap(ss) {
        return this.callCore("setChunkCap", null, (Cs => Cs.Lzs(ss)))
      }
      shedMemory(ss) {
        const Cs = this.callCore("shedMemory", null, (Cs => Cs.Izs(ss)));
        return 0 === Cs ? null : Cs
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (ss => {
          ss.Mzs()
        }))
      }
      addDistanceInUse() {
        const ss = this.callCore("addDistanceInUse", null, (ss => ss.vOs()));
        return 0 === ss ? null : ss
      }
      setChunkAddDistance(ss, Cs) {
        return this.callCore("setChunkAddDistance", !1, (ts => ts.Rzs(ss, Cs)))
      }
      setGameHost(ss) {
        return this.callCore("setGameHost", !1, (Cs => (Cs.dOs(ss), this.gameHost = ss, !0)))
      }
      setAntiCheatProbes(ss) {
        return this.callCore("setAntiCheatProbes", !1, (Cs => Cs.czs(ss)))
      }
      setAmbientOcclusion(ss) {
        this.callCore("setAmbientOcclusion", void 0, (Cs => {
          Cs.bzs(ss)
        }))
      }
      setPoseLod(ss) {
        this.callCore("setPoseLod", void 0, (Cs => {
          Cs.Wzs(ss)
        }))
      }
      setDebugLog(ss, Cs) {
        this.callCore(rs, void 0, (ts => {
          ts.vM(ss, Cs)
        }))
      }
      takeDebugLog(ss) {
        return this.callCore(rs, [], (Cs => Cs.lM(ss)))
      }
      setTextureLayers(ss) {
        return this.callCore("setTextureLayers", !1, (Cs => Cs.Jzs(ss)))
      }
      setBlockColours(ss) {
        let {
          blocks: Cs,
          counts: ts,
          values: ks
        } = ss;
        return this.callCore("setBlockColours", !1, (ss => ss.rPs(Cs, ts, ks)))
      }
      terrainTextureNames() {
        return this.callCore(Zs, [], (ss => ss.mzs()))
      }
      setTerrainTextures(ss, Cs, ts, ks) {
        return this.callCore(Zs, !1, (os => os.Qzs(ss, ts, Cs, ks)))
      }
      setShaderPack(ss, Cs, ts, ks, os, Es) {
        return this.callCore("setShaderPack", !1, (Ps => {
          var Os, zs;
          return null !== (Os = null === (zs = Ps.rzs) || void 0 === zs ? void 0 : zs.call(Ps, ss, Cs, ts, ks, os, Es)) && void 0 !== Os && Os
        }))
      }
      warmBeforeJoin(ss, Cs) {
        Cs !== Ys.Joined && (0, ps.c)(this.webGpu) || this.callCore(Is, void 0, (ts => {
          var ks;
          null === (ks = ts.IOs) || void 0 === ks || ks.call(ts, ss, Cs)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Is, null, (ss => {
          var Cs, ts;
          return null !== (Cs = null === (ts = ss.YOs) || void 0 === ts ? void 0 : ts.call(ss)) && void 0 !== Cs ? Cs : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(Qs, null, (ss => {
          var Cs, ts;
          return null !== (Cs = null === (ts = ss.Yzs) || void 0 === ts ? void 0 : ts.call(ss)) && void 0 !== Cs ? Cs : null
        }))
      }
      setSunShadowTexture(ss, Cs, ts, ks, os) {
        this.callCore(Qs, void 0, (Es => {
          var Ps;
          null === (Ps = Es.Zzs) || void 0 === Ps || Ps.call(Es, ss, Cs, ts, ks, os)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(Qs, [], (ss => {
          var Cs, ts;
          return null !== (Cs = null === (ts = ss.ezs) || void 0 === ts ? void 0 : ts.call(ss)) && void 0 !== Cs ? Cs : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(Qs, null, (ss => {
          var Cs, ts;
          return null !== (Cs = null === (ts = ss.dzs) || void 0 === ts ? void 0 : ts.call(ss)) && void 0 !== Cs ? Cs : null
        }))
      }
      callCore(ss, Cs, ts) {
        if (this.stopped) return Cs;
        try {
          return ts(this.core)
        } catch (ks) {
          return this.crash(ss, ks), Cs
        }
      }
      readEvents(ss) {
        this.netOffsets.length = 0;
        const Cs = this.headerView(),
          ts = Cs[ks.vb.EventsPtr],
          os = Cs[ks.vb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === os) return is;
        const Es = [],
          Ps = this.memory().buffer;
        if (ts % 4 !== 0 || ts + os > Ps.byteLength) return this.crash(Ws, `events of ${os} bytes at ${ts} outside ${Ps.byteLength} bytes of memory`), is;
        const Os = new DataView(Ps, ts, os),
          zs = this.rings.net,
          hs = (Cs, ts) => Cs + ts <= ss ? zs.copyWritten(Cs, ts) : null;
        let ps = 0;
        for (; ps < os;) {
          const ss = ps + ks.bb,
            Cs = ss <= os ? Os.getUint32(ps, !0) : -1,
            zs = Cs >>> 16;
          if (Cs < 0 || zs > os - ss) return this.crash(Ws, `event record at ${ps} overruns its ${os} bytes`), is;
          const Gs = 65535 & Cs,
            as = Cs => Os.getUint32(ss + 4 * Cs, !0);
          if (Gs === ks.fb.RawMessage) {
            const ss = zs >= ks._c.BYTES ? 65535 & as(1) : -1,
              Cs = ss === ks._c.STRING_TYPE,
              ts = zs === (Cs ? ks._c.STRING_TYPE_BYTES : ks._c.BYTES) ? hs(as(2), as(3)) : null,
              os = Cs && ts ? hs(as(4), as(5)) : null;
            if (!ts || Cs && !os) return this.crash(Ws, `RawMessage at ${ps} of ${zs} bytes names bytes outside net-in`), is;
            this.netOffsets.push(ps), Es.push({
              type: "message",
              conn: as(0),
              zx: ss,
              payloadKind: as(1) >>> 16,
              payload: ts,
              stringType: os ? ds.decode(os) : null
            })
          } else if (Gs === ks.fb.CoreErrors) {
            var xs, Ds;
            const ss = zs >= 4 ? as(0) : -1;
            if (ss < 0 || ss > ks.N.PAIRS_MAX || zs !== 4 * (ks.N.FIXED_WORDS + ks.N.PAIR_WORDS * ss)) return this.crash(Ws, `CoreErrors at ${ps} of ${zs} bytes`), is;
            const Cs = [];
            for (let ts = 0; ts < ss; ts++) Cs.push({
              code: as(1 + 2 * ts),
              detail: as(2 + 2 * ts)
            });
            null === (xs = (Ds = this.handlers).onCoreErrors) || void 0 === xs || xs.call(Ds, Cs, as(1 + 2 * ss))
          } else if (Gs === ks.fb.RenderReload) {
            var qs, fs;
            if (zs !== ks.ld.BYTES) return this.crash(Ws, `RenderReload at ${ps} of ${zs} bytes`), is;
            null === (qs = (fs = this.handlers).onRenderReload) || void 0 === qs || qs.call(fs, as(0), as(1), as(2))
          } else if (Gs === ks.fb.JoinPreloadEnded) {
            var Hs, Ts;
            if (zs !== ks.Ib.BYTES) return this.crash(Ws, `JoinPreloadEnded at ${ps} of ${zs} bytes`), is;
            null === (Hs = (Ts = this.handlers).onJoinPreloadEnded) || void 0 === Hs || Hs.call(Ts, {
              chunks: as(ks.Ib.CHUNKS),
              bytes: as(ks.Ib.BYTES_HELD),
              asked: as(ks.Ib.ASKED),
              replaced: as(ks.Ib.REPLACED),
              dropped: as(ks.Ib.DROPPED)
            })
          } else if (Gs === ks.fb.Images) {
            var Ms, ws;
            null === (Ms = (ws = this.handlers).onImages) || void 0 === Ms || Ms.call(ws, new Uint8Array(Ps.slice(ts + ss, ts + ss + zs)))
          } else if (Gs === ks.fb.ModelRequests)
            for (let ts = 0; ts < zs >>> 2; ts++) {
              var Xs, As;
              null === (Xs = (As = this.handlers).onModelRequest) || void 0 === Xs || Xs.call(As, as(ts))
            } else if (Gs === ks.fb.ModelTaken) {
              var Ss, us;
              if (zs < 4) return this.crash(Ws, `ModelTaken at ${ps} of ${zs} bytes`), is;
              const ss = new Uint32Array((zs >>> 2) - 1);
              for (let Cs = 0; Cs < ss.length; Cs++) ss[Cs] = as(1 + Cs);
              null === (Ss = (us = this.handlers).onModelTaken) || void 0 === Ss || Ss.call(us, as(0), ss)
            } else if (Gs === ks.fb.TerrainTexturesWanted) {
            var ns, vs;
            if (0 !== zs) return this.crash(Ws, `TerrainTexturesWanted at ${ps} of ${zs} bytes`), is;
            null === (ns = (vs = this.handlers).onTerrainTexturesWanted) || void 0 === ns || ns.call(vs)
          } else if (Gs === ks.fb.KeepAliveDue) {
            var ls, Vs;
            if (zs > ks.Mb) return this.crash(Ws, `KeepAliveDue at ${ps} of ${zs} bytes`), is;
            null === (ls = (Vs = this.handlers).onKeepAlive) || void 0 === ls || ls.call(Vs, new Uint8Array(Ps, ts + ss, zs).slice())
          } else if (Gs === ks.fb.ConnectionState) {
            if (zs !== ks.C) return this.crash(Ws, `ConnectionState at ${ps} of ${zs} bytes`), is;
            this.netOffsets.push(ps), Es.push({
              type: "connection",
              conn: as(0),
              phase: as(1),
              code: 0 | as(2)
            })
          } else if (Gs === ks.fb.EnvLighting || Gs === ks.fb.SkyImages) {
            if (zs !== (Gs === ks.fb.EnvLighting ? ks.ab : ks.Gd)) return this.crash(Ws, `event ${Gs} at ${ps} of ${zs} bytes`), is;
            this.envEvents.push({
              kind: Gs,
              payload: new Uint8Array(Ps.slice(ts + ss, ts + ss + zs))
            })
          } else if (Gs === ks.fb.ReconnectGrace) {
            if (zs !== ks.Fc) return this.crash(Ws, `ReconnectGrace at ${ps} of ${zs} bytes`), is;
            const ss = as(2);
            this.graceEvents.push({
              conn: as(0),
              graceMs: as(1),
              sessionBased: 0 !== (ss & ks.ad.SessionBased),
              replayOffer: 0 !== (ss & ks.ad.ReplayOffer)
            })
          }
          ps = ss + (0, ks.Ce)(zs)
        }
        return Es
      }
      takeSends(ss) {
        this.atSendsStop = !0;
        try {
          ss()
        } catch (Cs) {
          this.crashOn(Bs, Cs)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(ss) {
        this.forEachOut(us, "net-out", ks.vb.NetOutPtr, ks.vb.NetOutLen, ks.ec, 0, ((Cs, ts, os, Es) => {
          const Ps = (0, ks.ve)(ts);
          Ps === ks.hc.Frame ? ss((0, ks.te)(ts), os) : this.crash(us, `net-out record at ${Es} is kind ${Ps}, not a frame`)
        }))
      }
      forEachWorkerOut(ss) {
        this.forEachOut(ns, "worker-out", ks.vb.WorkerOutPtr, ks.vb.WorkerOutLen, ks.Sd, 4, ((Cs, ts, os, Es) => {
          const Ps = 255 & Cs,
            Os = Ps === ks.ee.Init ? this.initOf(os, Es) : os;
          null !== Os && ss(Ps, Cs >>> 8 & 16777215, Os)
        }))
      }
      initOf(ss, Cs) {
        const ts = this.memory().buffer;
        if (ss.byteLength !== ks.wb) return this.crash(ns, `worker-out Init record at ${Cs} is ${ss.byteLength} bytes, not a view`), null;
        const os = new DataView(ss.buffer, ss.byteOffset, ks.wb),
          Es = os.getUint32(0, !0),
          Ps = os.getUint32(4, !0);
        return Es + Ps > ts.byteLength ? (this.crash(ns, `worker-out Init record at ${Cs} names ${Ps} bytes at ${Es} outside ${ts.byteLength} bytes of memory`), null) : new Uint8Array(ts, Es, Ps)
      }
      forEachOut(ss, Cs, ts, os, Es, Ps, Os) {
        if (!this.headerReadable()) return;
        const zs = this.headerView(),
          hs = zs[ts],
          ps = zs[os];
        if (0 === ps) return;
        const xs = this.memory().buffer;
        if (hs % 4 !== 0 || hs + ps > xs.byteLength) return void this.crash(ss, `${Cs} of ${ps} bytes at ${hs} outside ${xs.byteLength} bytes of memory`);
        const Ds = new DataView(xs, hs, ps);
        let qs = 0;
        for (; qs < ps;) {
          const ts = qs + Es,
            os = ts <= ps ? Ds.getUint32(qs + Ps, !0) : -1;
          if (os < 0 || os > ps - ts) return void this.crash(ss, `${Cs} record at ${qs} overruns its ${ps} bytes`);
          if (Os(Ds.getUint32(qs, !0), Ds.getUint32(qs + 4, !0), new Uint8Array(xs, hs + ts, os), qs), this.stopped) return;
          qs = ts + (0, ks.Ce)(os)
        }
      }
      forEachEvent(ss) {
        if (this.stopped || null === this.lastHeader) return;
        const Cs = this.headerView(),
          ts = Cs[ks.vb.EventsPtr],
          os = Cs[ks.vb.EventsLen];
        if (0 === os) return;
        const Es = this.memory().buffer;
        if (ts % 4 !== 0 || ts + os > Es.byteLength) return void this.crash(Ws, `events of ${os} bytes at ${ts} outside ${Es.byteLength} bytes of memory`);
        const Ps = new DataView(Es, ts, os);
        let Os = 0;
        for (; Os < os;) {
          const Cs = Os + ks.bb,
            ts = Cs <= os ? Ps.getUint32(Os, !0) : -1,
            Es = ts >>> 16;
          if (ts < 0 || Es > os - Cs) return void this.crash(Ws, `event record at ${Os} overruns its ${os} bytes`);
          ss(65535 & ts, Ps, Cs, Es), Os = Cs + (0, ks.Ce)(Es)
        }
      }
      crashOn(ss, Cs) {
        Cs instanceof os.b ? this.crash(Ws, Cs.message) : this.crash(ss, Cs)
      }
      crash(ss, Cs) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: ss,
          error: Cs,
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
        const Cs = this.loadCountWords();
        return null !== Cs && (ss.chunksReceived = Cs[ks.Rb.ChunksReceived], ss.chunksCancelled = this.headerView()[ks.vb.ChunksCancelled], ss.chunksStored = Cs[ks.Rb.ChunksStored], ss.jobsSent = Cs[ks.Rb.JobsSent], ss.jobsDone = Cs[ks.Rb.JobsDone], ss.jobsInFlight = Cs[ks.Rb.JobsInFlight], ss.workersLive = Cs[ks.Rb.WorkersLive], ss.workersRetired = Cs[ks.Rb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var ss, Cs;
        const ts = null !== (ss = null === (Cs = this.loadCountWords()) || void 0 === Cs ? void 0 : Cs[ks.Rb.ViewQueuedPrograms]) && void 0 !== ss ? ss : 0;
        return 0 === ts ? null : ts - 1
      }
      readFirstViewWait(ss, Cs) {
        const ts = this.loadCountWords();
        return null === ts ? null : [ts[ks.Rb.FirstViewLinkMs], ts[ks.Rb.FirstViewTerrainMs], ts[ks.Rb.FirstViewHeldMs], ts[ks.Rb.FirstViewOtherMs], ts[ks.Rb.FirstViewGaps], ts[ks.Rb.FirstViewGapMs], ss, Cs]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const ss = this.core.nM();
        if (0 === ss) return null;
        const Cs = this.memory().buffer;
        return Cs !== this.loadCountsBuffer && (this.loadCountsBuffer = Cs, this.loadCounts = new Uint32Array(Cs, ss, ks.Nb)), this.loadCounts
      }
      headerView() {
        const ss = this.memory().buffer;
        return ss !== this.headerBuffer && (this.headerBuffer = ss, this.header = new Uint32Array(ss, this.core.Ef(), ks.sb)), this.header
      }
    }
  },
  39140: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      e: () => Es
    });
    var ks = ts(6511);
    let os = null;

    function Es(ss) {
      os = {
        scanned: !1
      };
      try {
        return ss()
      } finally {
        os = null
      }
    }

    function Ps() {
      const ss = os;
      if (null === ss) return (0, ks.i)();
      const Cs = (0, ks.i)(!ss.scanned);
      return ss.scanned = !0, Cs
    }
  },
  39231: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks
    });
    const ks = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39015: (ss, Cs, ts) => {
    function ks() {
      return ts(39020)
    }

    function os() {
      return ts(39022)
    }

    function Es(ss) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ss)
    }
    ts.d(Cs, {
      e: () => Es,
      i: () => ks,
      k: () => os
    })
  },
  38812: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      g: () => hs,
      h: () => Ps,
      l: () => xs
    });
    var ks = ts(38802),
      os = ts(7);
    const Es = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Ps(ss) {
      if (ss instanceof WebAssembly.RuntimeError) return !0;
      const Cs = ss instanceof Error ? ss.stack : void 0;
      return "string" === typeof Cs && Es.test(Cs)
    }

    function Os(ss, Cs, ts) {
      var os;
      const Ps = ss instanceof Error ? ss.name : "thrown",
        Os = (ss instanceof Error && null !== (os = ss.stack) && void 0 !== os ? os : "").split("\n").filter((ss => Es.test(ss))).slice(0, 8).map((ss => ss.trim())),
        zs = null === Cs ? "wasm memory unknown" : `wasm memory ${Math.round(Cs/2**20)} MB`,
        hs = null === ts.panic ? "" : `, panic: ${(0,ks.k)(ts.panic)}`,
        ps = `${Ps}: ${ss instanceof Error?ss.message:String(ss)}`;
      return `${(0,ks.p)(ts.kind,ts.refusedBytes)} ${ps} (${zs})${hs}${Os.length>0?` | ${Os.join(" < ")}`:""}`
    }
    const zs = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function hs(ss) {
      var Cs;
      let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ss instanceof Error) || !zs.test(ss.message)) return {};
      if (!("detached" in ts)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, os.N)(null === (Cs = (0, os.J)(ts, "detached")) || void 0 === Cs ? void 0 : Cs.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const ps = 500;

    function xs(ss) {
      let Cs = "[object Object]";
      try {
        Cs = String(ss)
      } catch {}
      if ("[object Object]" !== Cs) return Cs;
      try {
        var ts, ks;
        return null !== (ts = null === (ks = JSON.stringify(ss)) || void 0 === ks ? void 0 : ks.slice(0, ps)) && void 0 !== ts ? ts : Cs
      } catch {
        return Cs
      }
    }
  },
  39020: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39022: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  },
  38802: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks,
      h: () => Es,
      k: () => zs,
      m: () => Ps,
      p: () => os
    });
    const ks = /^alloc_failed (\d+) bytes$/;

    function os(ss, Cs) {
      return Es(ss, Cs) ? `trap=alloc_failed ${Cs} bytes` : `trap=${ss}`
    }

    function Es(ss, Cs) {
      return "unreachable" === ss && Cs > 0
    }

    function Ps(ss, Cs, ts) {
      const ks = function(ss) {
        return ss instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ss.message) ? "unreachable" : /out of bounds/i.test(ss.message) ? "out_of_bounds" : "runtime_error" : (ss instanceof RangeError || ss instanceof Error && "InternalError" === ss.name) && /call stack|recursion/i.test(ss.message) ? "stack_overflow" : "js_error"
      }(ss);
      if ("unreachable" !== ks) return {
        kind: ks,
        panic: null,
        refusedBytes: 0
      };
      const os = Cs(),
        Es = ts();
      return {
        kind: ks,
        panic: Es > 0 ? null : os,
        refusedBytes: Es
      }
    }
    const Os = 300;

    function zs(ss) {
      return ss.replace(/\s*\n\s*/g, " / ").slice(0, Os)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);