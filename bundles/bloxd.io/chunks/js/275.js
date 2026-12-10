export const id = 275;
export const ids = [275];
export const modules = {
  39924: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks
    });
    const us = 1 << 20,
      ns = 1 << 21,
      cs = 1024,
      Es = 2048;

    function Ks(ss, ws, Gs) {
      const Ks = ss + us,
        bs = ws + cs,
        os = Gs + us;
      return Ks < 0 || Ks >= ns || os < 0 || os >= ns || bs < 0 || bs >= Es ? -1 : (Ks * ns + os) * Es + bs
    }
  },
  39922: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us,
      f: () => Es,
      g: () => ns,
      h: () => cs,
      l: () => Zs,
      p: () => os,
      t: () => bs,
      u: () => Ks
    });
    Gs(5148);
    Gs(39924);

    function us(ss) {}

    function ns(ss) {}

    function cs(ss) {}

    function Es(ss) {}

    function Ks(ss) {}

    function bs(ss, ws, Gs) {}

    function os(ss) {}

    function Zs(ss) {}
  },
  39904: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => gs,
      h: () => Qs,
      l: () => ds,
      m: () => es,
      o: () => Ns,
      p: () => Ts,
      r: () => hs,
      u: () => ms,
      v: () => ls,
      z: () => Cs,
      B: () => Is,
      D: () => Ys,
      G: () => ys,
      H: () => Vs,
      J: () => As,
      L: () => Ss,
      N: () => Rs
    });
    var us = Gs(7073),
      ns = Gs(39913),
      cs = (Gs(39922), Gs(10));
    class Es {
      constructor(ss, ws) {
        this.memory = ss, this.access = ws, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new cs.k(0), this.f32 = new cs.f(0), this.u8 = new cs.d(0), this.dataView = new cs.h(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, cs.G)(this.memory()), this.u32 = new cs.k(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new cs.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new cs.d(this.buffer, this.ptr, this.capacity), this.dataView = new cs.h(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, cs.G)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(ss) {
        return !!this.fits(ss) || (this.dropped++, !1)
      }
      fits(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const Gs = ws + ss;
        return Gs <= this.capacity || Gs <= us.Sc && 0 !== this.access.reserve(Gs) && (this.refresh(), Gs <= this.capacity)
      }
      consume(ss) {
        const ws = this.cursor - ss;
        ws > 0 && ss > 0 && (this.ensureViews(), this.u8.copyWithin(0, ss, this.cursor)), this.cursor = ws > 0 ? ws : 0
      }
      writeRecord(ss, ws, Gs, ns, cs) {
        if (!this.room(us.yb)) return !1;
        const Es = this.cursor >>> 2;
        return this.u32[Es] = 65535 & ss | (65535 & ws) << 16, this.f32[Es + 1] = Gs, this.f32[Es + 2] = ns, this.u32[Es + 3] = cs >>> 0, this.cursor += us.yb, !0
      }
      writeOptions(ss, ws) {
        const Gs = ws.byteLength,
          ns = us.yb + (0, us.Ge)(Gs);
        if (!this.fits(ns)) return !1;
        const cs = this.cursor,
          Es = cs >>> 2;
        this.u32[Es] = us.zb.Options, this.u32[Es + 1] = Gs, this.u32[Es + 2] = 0, this.u32[Es + 3] = ss >>> 0;
        const Ks = cs + us.yb;
        return this.u8.set(ws, Ks), this.u8.fill(0, Ks + Gs, cs + ns), this.cursor += ns, !0
      }
      writeWorkerRecord(ss, ws, Gs, ns, cs, Es) {
        const Ks = Es.byteLength,
          bs = us.Pd + (0, us.Ge)(Ks);
        if (Ks > us.Od) return this.dropped++, !1;
        if (!this.room(bs)) return !1;
        const os = this.cursor,
          Zs = os >>> 2;
        this.u32[Zs] = ss >>> 0, this.u32[Zs + 1] = 65535 & ws | (65535 & Gs) << 16, this.u32[Zs + 2] = ns >>> 0, this.u32[Zs + 3] = cs >>> 0, this.u32[Zs + 4] = Ks;
        const Us = os + us.Pd;
        return this.u8.set(Es, Us), this.u8.fill(0, Us + Ks, os + bs), this.cursor += bs, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(ss, ws) {
        return this.writeNet(us.ic.Frame, ss, ws)
      }
      writeOpen(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(us.ic.Open, ss, bs(ws))
      }
      writeClose(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(us.ic.Close, ss, bs(ws))
      }
      writeNet(ss, ws, Gs) {
        const ns = Gs.byteLength,
          cs = us.fc + (0, us.Ge)(ns);
        if (ns > us.ac) return this.dropped++, !1;
        if (!this.room(cs)) return !1;
        const Es = this.cursor;
        this.u32[Es >>> 2] = ns, this.u32[1 + (Es >>> 2)] = (0, us.ze)(ss, ws);
        const Ks = Es + us.fc;
        return this.u8.set(Gs, Ks), this.u8.fill(0, Ks + ns, Es + cs), this.cursor += cs, !0
      }
      Io(ss, ws, Gs) {
        const ns = us.t + (0, us.Ge)(Gs);
        if (!this.room(ns)) return -1;
        const cs = this.cursor;
        this.u32[cs >>> 2] = 65535 & ss | (65535 & ws) << 16, this.u32[1 + (cs >>> 2)] = Gs;
        const Es = cs + us.t;
        return this.u8.fill(0, Es, cs + ns), this.cursor += ns, Es
      }
      growForCmd(ss) {
        return this.fits(us.t + (0, us.Ge)(ss), 0)
      }
      writeCmd(ss, ws, Gs) {
        const us = this.Io(ss, ws, Gs.byteLength);
        return !(us < 0) && (this.u8.set(Gs, us), !0)
      }
      copyWritten(ss, ws) {
        return this.ensureViews(), this.u8.slice(ss, ss + ws)
      }
    }
    const Ks = new cs.d(0);

    function bs(ss) {
      if (0 === ss) return Ks;
      const ws = new cs.d(us.ec);
      for (let Gs = 0; Gs < us.ec; Gs++) ws[Gs] = ss >>> 8 * Gs & 255;
      return ws
    }
    class os {
      constructor(ss, ws) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Es(ws, {
          ptr: () => ss.yZ(),
          capacity: () => ss.nKs(),
          reserve: ws => ss.zKs(ws)
        }), this.net = new Es(ws, {
          ptr: () => ss.xKs(),
          capacity: () => ss.PKs(),
          reserve: ws => ss.IKs(ws)
        }), this.worker = new Es(ws, {
          ptr: () => ss.njs(),
          capacity: () => ss.ujs(),
          reserve: ws => ss.eKs(ws)
        }), this.cmd = new Es(ws, {
          ptr: () => ss.VJs(),
          capacity: () => ss.RJs(),
          reserve: ws => ss.WJs(ws)
        })
      }
      reset(ss, ws, Gs) {
        this.input.consume(ss), this.worker.consume(ws), this.cmd.consume(Gs)
      }
    }
    var Zs = Gs(5344),
      Us = Gs(39503),
      Ps = Gs(3858),
      xs = Gs(7064),
      qs = Gs(39932);
    const ks = 1 << 24,
      Qs = "coreFrame",
      Ms = "fatalStatus",
      ls = "otherCall",
      Cs = "coreRings",
      ms = "netIn",
      gs = "abi",
      rs = "netOut",
      Ds = "workerOut",
      ys = "worldgenHost",
      Fs = "eventWalker",
      zs = "netEvent",
      Os = "envEvent",
      Is = "sharedTables",
      es = "inputAction",
      Bs = "frameSends",
      Hs = new Set([Fs, zs, Os, Bs, es, Is]),
      Ts = "wasmMemory",
      hs = "meshHost";

    function Ss(ss, ws) {
      ss.forEachWorkerOut(((Gs, ns, cs) => {
        if ((0, us.oe)(Gs)) try {
          var Es;
          null === (Es = ws.worldgen) || void 0 === Es || Es.take(Gs, cs)
        } catch (bs) {
          ss.crash(ys, bs)
        } else try {
          var Ks;
          null === (Ks = ws.mesh) || void 0 === Ks || Ks.take(Gs, ns, cs)
        } catch (bs) {
          ss.crash(hs, bs)
        }
      }))
    }
    const ts = 1048576;

    function Rs(ss, ws) {
      let Gs = !1;
      const us = () => {
        Gs = !1, ws()
      };
      return () => {
        !Gs && ss.cursor >= ts && (Gs = !0, queueMicrotask(us))
      }
    }
    const Ws = new Set([Ms, ls, ys, hs]);

    function Vs(ss) {
      return Hs.has(ss.site) ? ss.error instanceof WebAssembly.RuntimeError || (0, ns.m)(ss.error) : !Ws.has(ss.site) && ss.error instanceof Error
    }
    const Ls = "events",
      ps = [],
      vs = "debugLog",
      Ys = "terrainTextures",
      as = "sunShadowTextures",
      fs = "joinWarm",
      Ns = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      Xs = new TextDecoder;

    function As(ss, ws) {
      const {
        site: Gs,
        error: ns,
        header: cs
      } = ss, Es = cs ? (0, us.je)(cs.lastError) : "noFrame", Ks = `CORE-${Gs===Ms?Es:Gs}`, bs = null === ns || void 0 === ns ? "" : ` ${(0,Us.k)(ns)}`, os = {
        site: Gs,
        wasmBuild: ws.wasm,
        clientVersion: ws.client
      };
      return cs && (os.status = String(cs.status), os.lastError = Es, os.lastErrorCode = String(cs.lastError), os.lastErrorDetail = String(cs.lastErrorDetail), os.errorCount = String(cs.errorCount), os.frameIndex = String(cs.frameIndex), os.tickIndex = String(cs.tickIndex)), {
        code: Ks,
        message: `core ${Gs}, last error ${Es};${bs}`,
        details: os
      }
    }
    class ds {
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = ss, this.memory = ws, this.handlers = Gs, this.webGpu = us, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: ps,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new os(ss, ws)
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
          return this.core.GKs(ss)
        } catch (ws) {
          return this.crash(Qs, ws), !1
        }
      }
      renderMid(ss) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return us.Ub.Refused;
        try {
          return this.core.Mk(ss, this.rings.input.cursor)
        } catch (ws) {
          return this.crash(Qs, ws), us.Ub.Refused
        }
      }
      midRefusal(ss) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.UKs) return ks;
        try {
          return this.core.UKs(ss)
        } catch (ws) {
          return this.crash(Qs, ws), ks
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(ss, ws) {
        var Gs;
        let cs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Es,
          net: Ks,
          worker: bs,
          cmd: os
        } = this.rings, Zs = Ks.cursor, Us = ws && !this.drawsHeld;
        let Ps = us.P.Fatal;
        const ks = Es.cursor,
          ls = bs.cursor,
          Cs = os.cursor;
        let gs, rs = null;
        const Ds = this.handlers.onSends;
        try {
          const ws = (Us ? us.ib.Draws : 0) | (cs ? us.ib.NetAll : 0) | (Ds ? us.ib.StopForSends : 0);
          Ps = (0, qs.f)((() => {
            let Gs = this.core.frame(ss, ks, Ks.cursor, ls, ws, Cs);
            for (; Gs === us.xd && Ds;) {
              var ns;
              if (gs ??= null === (ns = this.gameHost) || void 0 === ns ? void 0 : ns.takeFault(), void 0 === gs && !this.takeSends(Ds)) return us.P.Fatal;
              Gs = this.core.yk()
            }
            return Gs
          }))
        } catch (Ys) {
          rs = {
            error: Ys
          }
        }
        this.coreReturnedMs = performance.now(), gs ??= null === (Gs = this.gameHost) || void 0 === Gs ? void 0 : Gs.takeFault();
        const ys = this.stopped || null !== rs || void 0 !== gs;
        this.rings.reset(ys ? Es.cursor : ks, ys ? bs.cursor : ls, ys ? os.cursor : Cs);
        const Os = null === rs && void 0 === gs,
          Is = Os && !this.stopped && Ps === us.P.Fatal && 0 === this.core.AU(),
          es = Os && !Is ? this.headerView() : null,
          Bs = Is ? {
            ...null !== (Hs = this.lastHeader) && void 0 !== Hs ? Hs : (0, us.Ke)(new Uint32Array(us.nb)),
            status: us.P.Fatal,
            lastError: us.M.CoreBusy,
            lastErrorDetail: 0
          } : null === es ? null : (0, us.Ke)(es);
        var Hs;
        null !== Bs && (this.lastHeader = Bs);
        const Ts = null !== Bs && Ps !== us.P.Fatal,
          hs = Ts && null !== es ? es[us.pb.NetInKept] : 0,
          Ss = Ts && hs <= Zs && hs % 4 === 0 ? hs : null;
        var ts, Rs;
        null !== Bs && null !== Ss && Ps === us.P.Errors && (null === (ts = (Rs = this.handlers).onErrors) || void 0 === ts || ts.call(Rs, Bs));
        const Ws = null === Ss ? ps : this.readEvents(Zs);
        if (Ks.consume(Zs - (null !== Ss && void 0 !== Ss ? Ss : 0)), this.netKept = null !== Ss && void 0 !== Ss ? Ss : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== rs) return this.crash(Qs, void 0 === gs || gs instanceof ns.d ? rs.error : gs), !1;
        if (void 0 !== gs || null === Bs) return this.crashOn(Qs, gs), !1;
        if (Is) return this.crash(Ms, null), !1;
        const Vs = this.headerView()[us.pb.FrameDraw];
        if (this.lastFrameKind = (0, xs.h)(Us, Vs), Ps === us.P.Fatal) return this.crash(Ms, null), !1;
        if (null === Ss) return this.crash(ms, `the core kept ${hs} of ${Zs} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const ss = this.frameEvents,
            ws = this.headerView();
          ss.ptr = ws[us.pb.EventsPtr], ss.len = ws[us.pb.EventsLen], ss.net = Ws, ss.kind = this.lastFrameKind;
          try {
            this.eventWalker(ss)
          } catch (Ys) {
            return this.crashOn(Fs, Ys), !1
          }
          return this.handEnvEvents()
        }
        for (const us of Ws) {
          if (this.stopped) return !1;
          try {
            var Ls, vs;
            null === (Ls = (vs = this.handlers).onNetEvent) || void 0 === Ls || Ls.call(vs, us)
          } catch (Ys) {
            return this.crashOn(zs, Ys), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const cs of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var ss, ws;
            null === (ss = (ws = this.handlers).onReconnectGrace) || void 0 === ss || ss.call(ws, cs)
          } catch (ns) {
            return this.crashOn(zs, ns), !1
          }
        }
        for (const cs of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var Gs, us;
            null === (Gs = (us = this.handlers).onEnvEvent) || void 0 === Gs || Gs.call(us, cs)
          } catch (ns) {
            return this.crashOn(Os, ns), !1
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
          const ws = this.unsentUiPrefs;
          ws && ss.writeRecord(us.zb.UiPrefs, 0, ws.nametagCutDistance, 0, (0, us.Me)(ws)) && (this.unsentUiPrefs = null);
          const Gs = this.unsentEnvPrefs;
          Gs && ss.writeRecord(us.zb.EnvPrefs, (0, us.ke)(Gs), Gs.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const ns = this.unsentLookPrefs;
          ns && ss.writeRecord(us.zb.Sensitivity, 0, ns.mouse, ns.touch, (0, Ps.l)(ns.fovPercent)) && (this.unsentLookPrefs = null);
          let cs = 0;
          for (const {
              aux: us,
              payload: Es
            }
            of this.unsentOptions) {
            if (!ss.writeOptions(us, Es)) {
              if (ss.cursor > 0) break;
              this.optionsDropped++
            }
            cs++
          }
          cs > 0 && this.unsentOptions.splice(0, cs)
        } catch (ws) {
          return this.crash(Cs, ws), !1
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
      queueOptions(ss, ws) {
        return !this.isStopped && (ws.byteLength > us.qc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: ss,
          payload: ws
        }), !0))
      }
      setChunkCap(ss) {
        return this.callCore("setChunkCap", null, (ws => ws.WKs(ss)))
      }
      shedMemory(ss) {
        const ws = this.callCore("shedMemory", null, (ws => ws.AKs(ss)));
        return 0 === ws ? null : ws
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (ss => {
          ss.mKs()
        }))
      }
      addDistanceInUse() {
        const ss = this.callCore("addDistanceInUse", null, (ss => ss.eJs()));
        return 0 === ss ? null : ss
      }
      setChunkAddDistance(ss, ws) {
        return this.callCore("setChunkAddDistance", !1, (Gs => Gs.RKs(ss, ws)))
      }
      setGameHost(ss) {
        return this.callCore("setGameHost", !1, (ws => (ws.wKs(ss), this.gameHost = ss, !0)))
      }
      setAntiCheatProbes(ss) {
        return this.callCore("setAntiCheatProbes", !1, (ws => ws.SKs(ss)))
      }
      setAmbientOcclusion(ss) {
        this.callCore("setAmbientOcclusion", void 0, (ws => {
          ws.hKs(ss)
        }))
      }
      setPoseLod(ss) {
        this.callCore("setPoseLod", void 0, (ws => {
          ws.vKs(ss)
        }))
      }
      setDebugLog(ss, ws) {
        this.callCore(vs, void 0, (Gs => {
          Gs.Ck(ss, ws)
        }))
      }
      takeDebugLog(ss) {
        return this.callCore(vs, [], (ws => ws.mk(ss)))
      }
      setTextureLayers(ss) {
        return this.callCore("setTextureLayers", !1, (ws => ws.XKs(ss)))
      }
      setBlockColours(ss) {
        let {
          blocks: ws,
          counts: Gs,
          values: us
        } = ss;
        return this.callCore("setBlockColours", !1, (ss => ss.dEs(ws, Gs, us)))
      }
      terrainTextureNames() {
        return this.callCore(Ys, [], (ss => ss.Gjs()))
      }
      setTerrainTextures(ss, ws, Gs, us) {
        return this.callCore(Ys, !1, (ns => ns.NKs(ss, Gs, ws, us)))
      }
      setShaderPack(ss, ws, Gs, us, ns, cs) {
        return this.callCore("setShaderPack", !1, (Es => {
          var Ks, bs;
          return null !== (Ks = null === (bs = Es.aKs) || void 0 === bs ? void 0 : bs.call(Es, ss, ws, Gs, us, ns, cs)) && void 0 !== Ks && Ks
        }))
      }
      warmBeforeJoin(ss, ws) {
        ws !== Ns.Joined && (0, Zs.g)(this.webGpu) || this.callCore(fs, void 0, (Gs => {
          var us;
          null === (us = Gs.iJs) || void 0 === us || us.call(Gs, ss, ws)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(fs, null, (ss => {
          var ws, Gs;
          return null !== (ws = null === (Gs = ss.sKs) || void 0 === Gs ? void 0 : Gs.call(ss)) && void 0 !== ws ? ws : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(as, null, (ss => {
          var ws, Gs;
          return null !== (ws = null === (Gs = ss.dKs) || void 0 === Gs ? void 0 : Gs.call(ss)) && void 0 !== ws ? ws : null
        }))
      }
      setSunShadowTexture(ss, ws, Gs, us, ns) {
        this.callCore(as, void 0, (cs => {
          var Es;
          null === (Es = cs.fKs) || void 0 === Es || Es.call(cs, ss, ws, Gs, us, ns)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(as, [], (ss => {
          var ws, Gs;
          return null !== (ws = null === (Gs = ss.sjs) || void 0 === Gs ? void 0 : Gs.call(ss)) && void 0 !== ws ? ws : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(as, null, (ss => {
          var ws, Gs;
          return null !== (ws = null === (Gs = ss.iKs) || void 0 === Gs ? void 0 : Gs.call(ss)) && void 0 !== ws ? ws : null
        }))
      }
      callCore(ss, ws, Gs) {
        if (this.stopped) return ws;
        try {
          return Gs(this.core)
        } catch (us) {
          return this.crash(ss, us), ws
        }
      }
      readEvents(ss) {
        this.netOffsets.length = 0;
        const ws = this.headerView(),
          Gs = ws[us.pb.EventsPtr],
          ns = ws[us.pb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === ns) return ps;
        const cs = [],
          Es = this.memory().buffer;
        if (Gs % 4 !== 0 || Gs + ns > Es.byteLength) return this.crash(Ls, `events of ${ns} bytes at ${Gs} outside ${Es.byteLength} bytes of memory`), ps;
        const Ks = new DataView(Es, Gs, ns),
          bs = this.rings.net,
          os = (ws, Gs) => ws + Gs <= ss ? bs.copyWritten(ws, Gs) : null;
        let Zs = 0;
        for (; Zs < ns;) {
          const ss = Zs + us._,
            ws = ss <= ns ? Ks.getUint32(Zs, !0) : -1,
            bs = ws >>> 16;
          if (ws < 0 || bs > ns - ss) return this.crash(Ls, `event record at ${Zs} overruns its ${ns} bytes`), ps;
          const Os = 65535 & ws,
            Is = ws => Ks.getUint32(ss + 4 * ws, !0);
          if (Os === us.cb.RawMessage) {
            const ss = bs >= us.Vc.BYTES ? 65535 & Is(1) : -1,
              ws = ss === us.Vc.STRING_TYPE,
              Gs = bs === (ws ? us.Vc.STRING_TYPE_BYTES : us.Vc.BYTES) ? os(Is(2), Is(3)) : null,
              ns = ws && Gs ? os(Is(4), Is(5)) : null;
            if (!Gs || ws && !ns) return this.crash(Ls, `RawMessage at ${Zs} of ${bs} bytes names bytes outside net-in`), ps;
            this.netOffsets.push(Zs), cs.push({
              type: "message",
              conn: Is(0),
              Go: ss,
              payloadKind: Is(1) >>> 16,
              payload: Gs,
              stringType: ns ? Xs.decode(ns) : null
            })
          } else if (Os === us.cb.CoreErrors) {
            var Us, Ps;
            const ss = bs >= 4 ? Is(0) : -1;
            if (ss < 0 || ss > us.K.PAIRS_MAX || bs !== 4 * (us.K.FIXED_WORDS + us.K.PAIR_WORDS * ss)) return this.crash(Ls, `CoreErrors at ${Zs} of ${bs} bytes`), ps;
            const ws = [];
            for (let Gs = 0; Gs < ss; Gs++) ws.push({
              code: Is(1 + 2 * Gs),
              detail: Is(2 + 2 * Gs)
            });
            null === (Us = (Ps = this.handlers).onCoreErrors) || void 0 === Us || Us.call(Ps, ws, Is(1 + 2 * ss))
          } else if (Os === us.cb.RenderReload) {
            var xs, qs;
            if (bs !== us.cd.BYTES) return this.crash(Ls, `RenderReload at ${Zs} of ${bs} bytes`), ps;
            null === (xs = (qs = this.handlers).onRenderReload) || void 0 === xs || xs.call(qs, Is(0), Is(1), Is(2))
          } else if (Os === us.cb.JoinPreloadEnded) {
            var ks, Qs;
            if (bs !== us.Cb.BYTES) return this.crash(Ls, `JoinPreloadEnded at ${Zs} of ${bs} bytes`), ps;
            null === (ks = (Qs = this.handlers).onJoinPreloadEnded) || void 0 === ks || ks.call(Qs, {
              chunks: Is(us.Cb.CHUNKS),
              bytes: Is(us.Cb.BYTES_HELD),
              asked: Is(us.Cb.ASKED),
              replaced: Is(us.Cb.REPLACED),
              dropped: Is(us.Cb.DROPPED)
            })
          } else if (Os === us.cb.Images) {
            var Ms, ls;
            null === (Ms = (ls = this.handlers).onImages) || void 0 === Ms || Ms.call(ls, new Uint8Array(Es.slice(Gs + ss, Gs + ss + bs)))
          } else if (Os === us.cb.ModelRequests)
            for (let Gs = 0; Gs < bs >>> 2; Gs++) {
              var Cs, ms;
              null === (Cs = (ms = this.handlers).onModelRequest) || void 0 === Cs || Cs.call(ms, Is(Gs))
            } else if (Os === us.cb.ModelTaken) {
              var gs, rs;
              if (bs < 4) return this.crash(Ls, `ModelTaken at ${Zs} of ${bs} bytes`), ps;
              const ss = new Uint32Array((bs >>> 2) - 1);
              for (let ws = 0; ws < ss.length; ws++) ss[ws] = Is(1 + ws);
              null === (gs = (rs = this.handlers).onModelTaken) || void 0 === gs || gs.call(rs, Is(0), ss)
            } else if (Os === us.cb.TerrainTexturesWanted) {
            var Ds, ys;
            if (0 !== bs) return this.crash(Ls, `TerrainTexturesWanted at ${Zs} of ${bs} bytes`), ps;
            null === (Ds = (ys = this.handlers).onTerrainTexturesWanted) || void 0 === Ds || Ds.call(ys)
          } else if (Os === us.cb.KeepAliveDue) {
            var Fs, zs;
            if (bs > us.Eb) return this.crash(Ls, `KeepAliveDue at ${Zs} of ${bs} bytes`), ps;
            null === (Fs = (zs = this.handlers).onKeepAlive) || void 0 === Fs || Fs.call(zs, new Uint8Array(Es, Gs + ss, bs).slice())
          } else if (Os === us.cb.ConnectionState) {
            if (bs !== us.v) return this.crash(Ls, `ConnectionState at ${Zs} of ${bs} bytes`), ps;
            this.netOffsets.push(Zs), cs.push({
              type: "connection",
              conn: Is(0),
              phase: Is(1),
              code: 0 | Is(2)
            })
          } else if (Os === us.cb.EnvLighting || Os === us.cb.SkyImages) {
            if (bs !== (Os === us.cb.EnvLighting ? us.X : us.Ad)) return this.crash(Ls, `event ${Os} at ${Zs} of ${bs} bytes`), ps;
            this.envEvents.push({
              kind: Os,
              payload: new Uint8Array(Es.slice(Gs + ss, Gs + ss + bs))
            })
          } else if (Os === us.cb.ReconnectGrace) {
            if (bs !== us.Ec) return this.crash(Ls, `ReconnectGrace at ${Zs} of ${bs} bytes`), ps;
            const ss = Is(2);
            this.graceEvents.push({
              conn: Is(0),
              graceMs: Is(1),
              sessionBased: 0 !== (ss & us.Xc.SessionBased),
              replayOffer: 0 !== (ss & us.Xc.ReplayOffer)
            })
          }
          Zs = ss + (0, us.Ge)(bs)
        }
        return cs
      }
      takeSends(ss) {
        this.atSendsStop = !0;
        try {
          ss()
        } catch (ws) {
          this.crashOn(Bs, ws)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(ss) {
        this.forEachOut(rs, "net-out", us.pb.NetOutPtr, us.pb.NetOutLen, us.fc, 0, ((ws, Gs, ns, cs) => {
          const Es = (0, us.ve)(Gs);
          Es === us.ic.Frame ? ss((0, us.re)(Gs), ns) : this.crash(rs, `net-out record at ${cs} is kind ${Es}, not a frame`)
        }))
      }
      forEachWorkerOut(ss) {
        this.forEachOut(Ds, "worker-out", us.pb.WorkerOutPtr, us.pb.WorkerOutLen, us.Nd, 4, ((ws, Gs, ns, cs) => {
          const Es = 255 & ws,
            Ks = Es === us.ce.Init ? this.initOf(ns, cs) : ns;
          null !== Ks && ss(Es, ws >>> 8 & 16777215, Ks)
        }))
      }
      initOf(ss, ws) {
        const Gs = this.memory().buffer;
        if (ss.byteLength !== us.sb) return this.crash(Ds, `worker-out Init record at ${ws} is ${ss.byteLength} bytes, not a view`), null;
        const ns = new DataView(ss.buffer, ss.byteOffset, us.sb),
          cs = ns.getUint32(0, !0),
          Es = ns.getUint32(4, !0);
        return cs + Es > Gs.byteLength ? (this.crash(Ds, `worker-out Init record at ${ws} names ${Es} bytes at ${cs} outside ${Gs.byteLength} bytes of memory`), null) : new Uint8Array(Gs, cs, Es)
      }
      forEachOut(ss, ws, Gs, ns, cs, Es, Ks) {
        if (!this.headerReadable()) return;
        const bs = this.headerView(),
          os = bs[Gs],
          Zs = bs[ns];
        if (0 === Zs) return;
        const Us = this.memory().buffer;
        if (os % 4 !== 0 || os + Zs > Us.byteLength) return void this.crash(ss, `${ws} of ${Zs} bytes at ${os} outside ${Us.byteLength} bytes of memory`);
        const Ps = new DataView(Us, os, Zs);
        let xs = 0;
        for (; xs < Zs;) {
          const Gs = xs + cs,
            ns = Gs <= Zs ? Ps.getUint32(xs + Es, !0) : -1;
          if (ns < 0 || ns > Zs - Gs) return void this.crash(ss, `${ws} record at ${xs} overruns its ${Zs} bytes`);
          if (Ks(Ps.getUint32(xs, !0), Ps.getUint32(xs + 4, !0), new Uint8Array(Us, os + Gs, ns), xs), this.stopped) return;
          xs = Gs + (0, us.Ge)(ns)
        }
      }
      forEachEvent(ss) {
        if (this.stopped || null === this.lastHeader) return;
        const ws = this.headerView(),
          Gs = ws[us.pb.EventsPtr],
          ns = ws[us.pb.EventsLen];
        if (0 === ns) return;
        const cs = this.memory().buffer;
        if (Gs % 4 !== 0 || Gs + ns > cs.byteLength) return void this.crash(Ls, `events of ${ns} bytes at ${Gs} outside ${cs.byteLength} bytes of memory`);
        const Es = new DataView(cs, Gs, ns);
        let Ks = 0;
        for (; Ks < ns;) {
          const ws = Ks + us._,
            Gs = ws <= ns ? Es.getUint32(Ks, !0) : -1,
            cs = Gs >>> 16;
          if (Gs < 0 || cs > ns - ws) return void this.crash(Ls, `event record at ${Ks} overruns its ${ns} bytes`);
          ss(65535 & Gs, Es, ws, cs), Ks = ws + (0, us.Ge)(cs)
        }
      }
      crashOn(ss, ws) {
        ws instanceof ns.d ? this.crash(Ls, ws.message) : this.crash(ss, ws)
      }
      crash(ss, ws) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: ss,
          error: ws,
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
        const ws = this.loadCountWords();
        return null !== ws && (ss.chunksReceived = ws[us.Sb.ChunksReceived], ss.chunksCancelled = this.headerView()[us.pb.ChunksCancelled], ss.chunksStored = ws[us.Sb.ChunksStored], ss.jobsSent = ws[us.Sb.JobsSent], ss.jobsDone = ws[us.Sb.JobsDone], ss.jobsInFlight = ws[us.Sb.JobsInFlight], ss.workersLive = ws[us.Sb.WorkersLive], ss.workersRetired = ws[us.Sb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var ss, ws;
        const Gs = null !== (ss = null === (ws = this.loadCountWords()) || void 0 === ws ? void 0 : ws[us.Sb.ViewQueuedPrograms]) && void 0 !== ss ? ss : 0;
        return 0 === Gs ? null : Gs - 1
      }
      readFirstViewWait(ss, ws) {
        const Gs = this.loadCountWords();
        return null === Gs ? null : [Gs[us.Sb.FirstViewLinkMs], Gs[us.Sb.FirstViewTerrainMs], Gs[us.Sb.FirstViewHeldMs], Gs[us.Sb.FirstViewOtherMs], Gs[us.Sb.FirstViewGaps], Gs[us.Sb.FirstViewGapMs], ss, ws]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const ss = this.core.lk();
        if (0 === ss) return null;
        const ws = this.memory().buffer;
        return ws !== this.loadCountsBuffer && (this.loadCountsBuffer = ws, this.loadCounts = new Uint32Array(ws, ss, us.Hb)), this.loadCounts
      }
      headerView() {
        const ss = this.memory().buffer;
        return ss !== this.headerBuffer && (this.headerBuffer = ss, this.header = new Uint32Array(ss, this.core.AU(), us.nb)), this.header
      }
    }
  },
  39932: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      f: () => cs
    });
    var us = Gs(6900);
    let ns = null;

    function cs(ss) {
      ns = {
        scanned: !1
      };
      try {
        return ss()
      } finally {
        ns = null
      }
    }

    function Es() {
      const ss = ns;
      if (null === ss) return (0, us.g)();
      const ws = (0, us.g)(!ss.scanned);
      return ss.scanned = !0, ws
    }
  },
  40047: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    const us = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39503: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      f: () => os,
      h: () => Es,
      k: () => Us
    });
    var us = Gs(39489),
      ns = Gs(10);
    const cs = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Es(ss) {
      if (ss instanceof WebAssembly.RuntimeError) return !0;
      const ws = ss instanceof Error ? ss.stack : void 0;
      return "string" === typeof ws && cs.test(ws)
    }

    function Ks(ss, ws, Gs) {
      var ns;
      const Es = ss instanceof Error ? ss.name : "thrown",
        Ks = (ss instanceof Error && null !== (ns = ss.stack) && void 0 !== ns ? ns : "").split("\n").filter((ss => cs.test(ss))).slice(0, 8).map((ss => ss.trim())),
        bs = null === ws ? "wasm memory unknown" : `wasm memory ${Math.round(ws/2**20)} MB`,
        os = null === Gs.panic ? "" : `, panic: ${(0,us.j)(Gs.panic)}`,
        Zs = `${Es}: ${ss instanceof Error?ss.message:String(ss)}`;
      return `${(0,us.n)(Gs.kind,Gs.refusedBytes)} ${Zs} (${bs})${os}${Ks.length>0?` | ${Ks.join(" < ")}`:""}`
    }
    const bs = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function os(ss) {
      var ws;
      let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ss instanceof Error) || !bs.test(ss.message)) return {};
      if (!("detached" in Gs)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, ns.R)(null === (ws = (0, ns.L)(Gs, "detached")) || void 0 === ws ? void 0 : ws.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Zs = 500;

    function Us(ss) {
      let ws = "[object Object]";
      try {
        ws = String(ss)
      } catch {}
      if ("[object Object]" !== ws) return ws;
      try {
        var Gs, us;
        return null !== (Gs = null === (us = JSON.stringify(ss)) || void 0 === us ? void 0 : us.slice(0, Zs)) && void 0 !== Gs ? Gs : ws
      } catch {
        return ws
      }
    }
  },
  39489: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us,
      f: () => cs,
      j: () => bs,
      m: () => Es,
      n: () => ns
    });
    const us = /^alloc_failed (\d+) bytes$/;

    function ns(ss, ws) {
      return cs(ss, ws) ? `trap=alloc_failed ${ws} bytes` : `trap=${ss}`
    }

    function cs(ss, ws) {
      return "unreachable" === ss && ws > 0
    }

    function Es(ss, ws, Gs) {
      const us = function(ss) {
        return ss instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ss.message) ? "unreachable" : /out of bounds/i.test(ss.message) ? "out_of_bounds" : "runtime_error" : (ss instanceof RangeError || ss instanceof Error && "InternalError" === ss.name) && /call stack|recursion/i.test(ss.message) ? "stack_overflow" : "js_error"
      }(ss);
      if ("unreachable" !== us) return {
        kind: us,
        panic: null,
        refusedBytes: 0
      };
      const ns = ws(),
        cs = Gs();
      return {
        kind: us,
        panic: cs > 0 ? null : ns,
        refusedBytes: cs
      }
    }
    const Ks = 300;

    function bs(ss) {
      return ss.replace(/\s*\n\s*/g, " / ").slice(0, Ks)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);