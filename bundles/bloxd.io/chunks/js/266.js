export const id = 266;
export const ids = [266];
export const modules = {
  38749: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ss, Ms).getContext("2d", qs);
      const Ps = document.createElement("canvas");
      return Ps.width = ss, Ps.height = Ms, Ps.getContext("2d", qs)
    }

    function as(ss, Ms) {
      return ss.getContext("2d", Ms)
    }
    qs.d(Ms, {
      c: () => as,
      d: () => Ps
    })
  },
  38983: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs
    });
    const Ps = 1 << 20,
      as = 1 << 21,
      Ys = 1024,
      bs = 2048;

    function gs(ss, Ms, qs) {
      const gs = ss + Ps,
        vs = Ms + Ys,
        Fs = qs + Ps;
      return gs < 0 || gs >= as || Fs < 0 || Fs >= as || vs < 0 || vs >= bs ? -1 : (gs * as + Fs) * bs + vs
    }
  },
  38974: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      e: () => bs,
      g: () => as,
      h: () => Ys,
      j: () => zs,
      l: () => Fs,
      o: () => vs,
      s: () => gs
    });
    qs(4450);
    qs(38983);

    function Ps(ss) {}

    function as(ss) {}

    function Ys(ss) {}

    function bs(ss) {}

    function gs(ss) {}

    function vs(ss, Ms, qs) {}

    function Fs(ss) {}

    function zs(ss) {}
  },
  38959: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Us,
      d: () => is,
      f: () => rs,
      h: () => Ks,
      k: () => us,
      m: () => ks,
      n: () => xs,
      o: () => Zs,
      s: () => ts,
      w: () => Gs,
      x: () => Hs,
      B: () => es,
      C: () => Es,
      E: () => fs,
      G: () => ws,
      H: () => Ls,
      K: () => ls
    });
    var Ps = qs(6510),
      as = qs(38966),
      Ys = (qs(38974), qs(9));
    class bs {
      constructor(ss, Ms) {
        this.memory = ss, this.access = Ms, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Ys.k(0), this.f32 = new Ys.g(0), this.u8 = new Ys.c(0), this.dataView = new Ys.h(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Ys.J)(this.memory()), this.u32 = new Ys.k(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Ys.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Ys.c(this.buffer, this.ptr, this.capacity), this.dataView = new Ys.h(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, Ys.J)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(ss) {
        return !!this.fits(ss) || (this.dropped++, !1)
      }
      fits(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const qs = Ms + ss;
        return qs <= this.capacity || qs <= Ps._c && 0 !== this.access.reserve(qs) && (this.refresh(), qs <= this.capacity)
      }
      consume(ss) {
        const Ms = this.cursor - ss;
        Ms > 0 && ss > 0 && (this.ensureViews(), this.u8.copyWithin(0, ss, this.cursor)), this.cursor = Ms > 0 ? Ms : 0
      }
      writeRecord(ss, Ms, qs, as, Ys) {
        if (!this.room(Ps.Cb)) return !1;
        const bs = this.cursor >>> 2;
        return this.u32[bs] = 65535 & ss | (65535 & Ms) << 16, this.f32[bs + 1] = qs, this.f32[bs + 2] = as, this.u32[bs + 3] = Ys >>> 0, this.cursor += Ps.Cb, !0
      }
      writeOptions(ss, Ms) {
        const qs = Ms.byteLength,
          as = Ps.Cb + (0, Ps.Ne)(qs);
        if (!this.fits(as)) return !1;
        const Ys = this.cursor,
          bs = Ys >>> 2;
        this.u32[bs] = Ps.Eb.Options, this.u32[bs + 1] = qs, this.u32[bs + 2] = 0, this.u32[bs + 3] = ss >>> 0;
        const gs = Ys + Ps.Cb;
        return this.u8.set(Ms, gs), this.u8.fill(0, gs + qs, Ys + as), this.cursor += as, !0
      }
      writeWorkerRecord(ss, Ms, qs, as, Ys, bs) {
        const gs = bs.byteLength,
          vs = Ps.fe + (0, Ps.Ne)(gs);
        if (gs > Ps.ce) return this.dropped++, !1;
        if (!this.room(vs)) return !1;
        const Fs = this.cursor,
          zs = Fs >>> 2;
        this.u32[zs] = ss >>> 0, this.u32[zs + 1] = 65535 & Ms | (65535 & qs) << 16, this.u32[zs + 2] = as >>> 0, this.u32[zs + 3] = Ys >>> 0, this.u32[zs + 4] = gs;
        const Xs = Fs + Ps.fe;
        return this.u8.set(bs, Xs), this.u8.fill(0, Xs + gs, Fs + vs), this.cursor += vs, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(ss, Ms) {
        return this.writeNet(Ps.mc.Frame, ss, Ms)
      }
      writeOpen(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Ps.mc.Open, ss, vs(Ms))
      }
      writeClose(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Ps.mc.Close, ss, vs(Ms))
      }
      writeNet(ss, Ms, qs) {
        const as = qs.byteLength,
          Ys = Ps.lc + (0, Ps.Ne)(as);
        if (as > Ps.fc) return this.dropped++, !1;
        if (!this.room(Ys)) return !1;
        const bs = this.cursor;
        this.u32[bs >>> 2] = as, this.u32[1 + (bs >>> 2)] = (0, Ps.Ke)(ss, Ms);
        const gs = bs + Ps.lc;
        return this.u8.set(qs, gs), this.u8.fill(0, gs + as, bs + Ys), this.cursor += Ys, !0
      }
      vX(ss, Ms, qs) {
        const as = Ps.r + (0, Ps.Ne)(qs);
        if (!this.room(as)) return -1;
        const Ys = this.cursor;
        this.u32[Ys >>> 2] = 65535 & ss | (65535 & Ms) << 16, this.u32[1 + (Ys >>> 2)] = qs;
        const bs = Ys + Ps.r;
        return this.u8.fill(0, bs, Ys + as), this.cursor += as, bs
      }
      growForCmd(ss) {
        return this.fits(Ps.r + (0, Ps.Ne)(ss), 0)
      }
      writeCmd(ss, Ms, qs) {
        const Ps = this.vX(ss, Ms, qs.byteLength);
        return !(Ps < 0) && (this.u8.set(qs, Ps), !0)
      }
      copyWritten(ss, Ms) {
        return this.ensureViews(), this.u8.slice(ss, ss + Ms)
      }
    }
    const gs = new Ys.c(0);

    function vs(ss) {
      if (0 === ss) return gs;
      const Ms = new Ys.c(Ps.ic);
      for (let qs = 0; qs < Ps.ic; qs++) Ms[qs] = ss >>> 8 * qs & 255;
      return Ms
    }
    class Fs {
      constructor(ss, Ms) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new bs(Ms, {
          ptr: () => ss.Pd(),
          capacity: () => ss.Rgs(),
          reserve: Ms => ss.Bvs(Ms)
        }), this.net = new bs(Ms, {
          ptr: () => ss.mgs(),
          capacity: () => ss.jgs(),
          reserve: Ms => ss.Ovs(Ms)
        }), this.worker = new bs(Ms, {
          ptr: () => ss.Cvs(),
          capacity: () => ss.yvs(),
          reserve: Ms => ss.Jvs(Ms)
        }), this.cmd = new bs(Ms, {
          ptr: () => ss.Zgs(),
          capacity: () => ss.tgs(),
          reserve: Ms => ss.Ggs(Ms)
        })
      }
      reset(ss, Ms, qs) {
        this.input.consume(ss), this.worker.consume(Ms), this.cmd.consume(qs)
      }
    }
    var zs = qs(4638),
      Xs = qs(38662),
      ds = qs(3793),
      os = qs(6504),
      Bs = qs(38988);
    const Os = 1 << 24,
      is = "coreFrame",
      Ds = "fatalStatus",
      ts = "otherCall",
      Gs = "coreRings",
      Zs = "netIn",
      Us = "abi",
      Qs = "netOut",
      Ws = "workerOut",
      Es = "worldgenHost",
      cs = "eventWalker",
      Ss = "netEvent",
      ps = "envEvent",
      Hs = "sharedTables",
      Ks = "inputAction",
      ns = "frameSends",
      Is = new Set([cs, Ss, ps, ns, Ks, Hs]),
      ks = "wasmMemory",
      xs = "meshHost";

    function Ls(ss, Ms) {
      ss.forEachWorkerOut(((qs, as, Ys) => {
        if ((0, Ps.De)(qs)) try {
          var bs;
          null === (bs = Ms.worldgen) || void 0 === bs || bs.take(qs, Ys)
        } catch (vs) {
          ss.crash(Es, vs)
        } else try {
          var gs;
          null === (gs = Ms.mesh) || void 0 === gs || gs.take(qs, as, Ys)
        } catch (vs) {
          ss.crash(xs, vs)
        }
      }))
    }
    const Ts = 1048576;

    function ls(ss, Ms) {
      let qs = !1;
      const Ps = () => {
        qs = !1, Ms()
      };
      return () => {
        !qs && ss.cursor >= Ts && (qs = !0, queueMicrotask(Ps))
      }
    }
    const As = new Set([Ds, ts, Es, xs]);

    function fs(ss) {
      return Is.has(ss.site) ? ss.error instanceof WebAssembly.RuntimeError || (0, as.h)(ss.error) : !As.has(ss.site) && ss.error instanceof Error
    }
    const Rs = "events",
      ys = [],
      Cs = "debugLog",
      es = "terrainTextures",
      hs = "sunShadowTextures",
      Ns = "joinWarm",
      us = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      Vs = new TextDecoder;

    function ws(ss, Ms) {
      const {
        site: qs,
        error: as,
        header: Ys
      } = ss, bs = Ys ? (0, Ps.ze)(Ys.lastError) : "noFrame", gs = `CORE-${qs===Ds?bs:qs}`, vs = null === as || void 0 === as ? "" : ` ${(0,Xs.l)(as)}`, Fs = {
        site: qs,
        wasmBuild: Ms.wasm,
        clientVersion: Ms.client
      };
      return Ys && (Fs.status = String(Ys.status), Fs.lastError = bs, Fs.lastErrorCode = String(Ys.lastError), Fs.lastErrorDetail = String(Ys.lastErrorDetail), Fs.errorCount = String(Ys.errorCount), Fs.frameIndex = String(Ys.frameIndex), Fs.tickIndex = String(Ys.tickIndex)), {
        code: gs,
        message: `core ${qs}, last error ${bs};${vs}`,
        details: Fs
      }
    }
    class rs {
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = ss, this.memory = Ms, this.handlers = qs, this.webGpu = Ps, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: ys,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Fs(ss, Ms)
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
          return this.core.lgs(ss)
        } catch (Ms) {
          return this.crash(is, Ms), !1
        }
      }
      renderMid(ss) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return Ps.Wb.Refused;
        try {
          return this.core.qi(ss, this.rings.input.cursor)
        } catch (Ms) {
          return this.crash(is, Ms), Ps.Wb.Refused
        }
      }
      midRefusal(ss) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.rgs) return Os;
        try {
          return this.core.rgs(ss)
        } catch (Ms) {
          return this.crash(is, Ms), Os
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(ss, Ms) {
        var qs;
        let Ys = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: bs,
          net: gs,
          worker: vs,
          cmd: Fs
        } = this.rings, zs = gs.cursor, Xs = Ms && !this.drawsHeld;
        let ds = Ps.Q.Fatal;
        const Os = bs.cursor,
          ts = vs.cursor,
          Gs = Fs.cursor;
        let Us, Qs = null;
        const Ws = this.handlers.onSends;
        try {
          const Ms = (Xs ? Ps.rb.Draws : 0) | (Ys ? Ps.rb.NetAll : 0) | (Ws ? Ps.rb.StopForSends : 0);
          ds = (0, Bs.e)((() => {
            let qs = this.core.frame(ss, Os, gs.cursor, ts, Ms, Gs);
            for (; qs === Ps.Fd && Ws;) {
              var as;
              if (Us ??= null === (as = this.gameHost) || void 0 === as ? void 0 : as.takeFault(), void 0 === Us && !this.takeSends(Ws)) return Ps.Q.Fatal;
              qs = this.core.zi()
            }
            return qs
          }))
        } catch (es) {
          Qs = {
            error: es
          }
        }
        Us ??= null === (qs = this.gameHost) || void 0 === qs ? void 0 : qs.takeFault();
        const Es = this.stopped || null !== Qs || void 0 !== Us;
        this.rings.reset(Es ? bs.cursor : Os, Es ? vs.cursor : ts, Es ? Fs.cursor : Gs);
        const ps = null === Qs && void 0 === Us,
          Hs = ps && !this.stopped && ds === Ps.Q.Fatal && 0 === this.core.Co(),
          Ks = ps && !Hs ? this.headerView() : null,
          ns = Hs ? {
            ...null !== (Is = this.lastHeader) && void 0 !== Is ? Is : (0, Ps.Pe)(new Uint32Array(Ps.ub)),
            status: Ps.Q.Fatal,
            lastError: Ps.M.CoreBusy,
            lastErrorDetail: 0
          } : null === Ks ? null : (0, Ps.Pe)(Ks);
        var Is;
        null !== ns && (this.lastHeader = ns);
        const ks = null !== ns && ds !== Ps.Q.Fatal,
          xs = ks && null !== Ks ? Ks[Ps.wb.NetInKept] : 0,
          Ls = ks && xs <= zs && xs % 4 === 0 ? xs : null;
        var Ts, ls;
        null !== ns && null !== Ls && ds === Ps.Q.Errors && (null === (Ts = (ls = this.handlers).onErrors) || void 0 === Ts || Ts.call(ls, ns));
        const As = null === Ls ? ys : this.readEvents(zs);
        if (gs.consume(zs - (null !== Ls && void 0 !== Ls ? Ls : 0)), this.netKept = null !== Ls && void 0 !== Ls ? Ls : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Qs) return this.crash(is, void 0 === Us || Us instanceof as.b ? Qs.error : Us), !1;
        if (void 0 !== Us || null === ns) return this.crashOn(is, Us), !1;
        if (Hs) return this.crash(Ds, null), !1;
        const fs = this.headerView()[Ps.wb.FrameDraw];
        if (this.lastFrameKind = (0, os.i)(Xs, fs), ds === Ps.Q.Fatal) return this.crash(Ds, null), !1;
        if (null === Ls) return this.crash(Zs, `the core kept ${xs} of ${zs} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const ss = this.frameEvents,
            Ms = this.headerView();
          ss.ptr = Ms[Ps.wb.EventsPtr], ss.len = Ms[Ps.wb.EventsLen], ss.net = As, ss.kind = this.lastFrameKind;
          try {
            this.eventWalker(ss)
          } catch (es) {
            return this.crashOn(cs, es), !1
          }
          return this.handEnvEvents()
        }
        for (const Ps of As) {
          if (this.stopped) return !1;
          try {
            var Rs, Cs;
            null === (Rs = (Cs = this.handlers).onNetEvent) || void 0 === Rs || Rs.call(Cs, Ps)
          } catch (es) {
            return this.crashOn(Ss, es), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Ys of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var ss, Ms;
            null === (ss = (Ms = this.handlers).onReconnectGrace) || void 0 === ss || ss.call(Ms, Ys)
          } catch (as) {
            return this.crashOn(Ss, as), !1
          }
        }
        for (const Ys of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var qs, Ps;
            null === (qs = (Ps = this.handlers).onEnvEvent) || void 0 === qs || qs.call(Ps, Ys)
          } catch (as) {
            return this.crashOn(ps, as), !1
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
          const Ms = this.unsentUiPrefs;
          Ms && ss.writeRecord(Ps.Eb.UiPrefs, 0, Ms.nametagCutDistance, 0, (0, Ps.Qe)(Ms)) && (this.unsentUiPrefs = null);
          const qs = this.unsentEnvPrefs;
          qs && ss.writeRecord(Ps.Eb.EnvPrefs, (0, Ps.Be)(qs), qs.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const as = this.unsentLookPrefs;
          as && ss.writeRecord(Ps.Eb.Sensitivity, 0, as.mouse, as.touch, (0, ds.m)(as.fovPercent)) && (this.unsentLookPrefs = null);
          let Ys = 0;
          for (const {
              aux: Ps,
              payload: bs
            }
            of this.unsentOptions) {
            if (!ss.writeOptions(Ps, bs)) {
              if (ss.cursor > 0) break;
              this.optionsDropped++
            }
            Ys++
          }
          Ys > 0 && this.unsentOptions.splice(0, Ys)
        } catch (Ms) {
          return this.crash(Gs, Ms), !1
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
      queueOptions(ss, Ms) {
        return !this.isStopped && (Ms.byteLength > Ps.sc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: ss,
          payload: Ms
        }), !0))
      }
      setChunkCap(ss) {
        return this.callCore("setChunkCap", null, (Ms => Ms.Wvs(ss)))
      }
      shedMemory(ss) {
        const Ms = this.callCore("shedMemory", null, (Ms => Ms.xvs(ss)));
        return 0 === Ms ? null : Ms
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (ss => {
          ss.vvs()
        }))
      }
      addDistanceInUse() {
        const ss = this.callCore("addDistanceInUse", null, (ss => ss.dgs()));
        return 0 === ss ? null : ss
      }
      setChunkAddDistance(ss, Ms) {
        return this.callCore("setChunkAddDistance", !1, (qs => qs.Qvs(ss, Ms)))
      }
      setGameHost(ss) {
        return this.callCore("setGameHost", !1, (Ms => (Ms.Tgs(ss), this.gameHost = ss, !0)))
      }
      setAntiCheatProbes(ss) {
        return this.callCore("setAntiCheatProbes", !1, (Ms => Ms.Zvs(ss)))
      }
      setAmbientOcclusion(ss) {
        this.callCore("setAmbientOcclusion", void 0, (Ms => {
          Ms.Gvs(ss)
        }))
      }
      setPoseLod(ss) {
        this.callCore("setPoseLod", void 0, (Ms => {
          Ms.pvs(ss)
        }))
      }
      setDebugLog(ss, Ms) {
        this.callCore(Cs, void 0, (qs => {
          qs.ai(ss, Ms)
        }))
      }
      takeDebugLog(ss) {
        return this.callCore(Cs, [], (Ms => Ms.Yi(ss)))
      }
      setTextureLayers(ss) {
        return this.callCore("setTextureLayers", !1, (Ms => Ms.kvs(ss)))
      }
      setBlockColours(ss) {
        let {
          blocks: Ms,
          counts: qs,
          values: Ps
        } = ss;
        return this.callCore("setBlockColours", !1, (ss => ss.pbs(Ms, qs, Ps)))
      }
      terrainTextureNames() {
        return this.callCore(es, [], (ss => ss.Rvs()))
      }
      setTerrainTextures(ss, Ms, qs, Ps) {
        return this.callCore(es, !1, (as => as.Ivs(ss, qs, Ms, Ps)))
      }
      setShaderPack(ss, Ms, qs, Ps, as, Ys) {
        return this.callCore("setShaderPack", !1, (bs => {
          var gs, vs;
          return null !== (gs = null === (vs = bs.Kvs) || void 0 === vs ? void 0 : vs.call(bs, ss, Ms, qs, Ps, as, Ys)) && void 0 !== gs && gs
        }))
      }
      warmBeforeJoin(ss, Ms) {
        Ms !== us.Joined && (0, zs.i)(this.webGpu) || this.callCore(Ns, void 0, (qs => {
          var Ps;
          null === (Ps = qs.xgs) || void 0 === Ps || Ps.call(qs, ss, Ms)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Ns, null, (ss => {
          var Ms, qs;
          return null !== (Ms = null === (qs = ss.Lgs) || void 0 === qs ? void 0 : qs.call(ss)) && void 0 !== Ms ? Ms : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(hs, null, (ss => {
          var Ms, qs;
          return null !== (Ms = null === (qs = ss.Lvs) || void 0 === qs ? void 0 : qs.call(ss)) && void 0 !== Ms ? Ms : null
        }))
      }
      setSunShadowTexture(ss, Ms, qs, Ps, as) {
        this.callCore(hs, void 0, (Ys => {
          var bs;
          null === (bs = Ys.nvs) || void 0 === bs || bs.call(Ys, ss, Ms, qs, Ps, as)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(hs, [], (ss => {
          var Ms, qs;
          return null !== (Ms = null === (qs = ss.lvs) || void 0 === qs ? void 0 : qs.call(ss)) && void 0 !== Ms ? Ms : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(hs, null, (ss => {
          var Ms, qs;
          return null !== (Ms = null === (qs = ss.Tvs) || void 0 === qs ? void 0 : qs.call(ss)) && void 0 !== Ms ? Ms : null
        }))
      }
      callCore(ss, Ms, qs) {
        if (this.stopped) return Ms;
        try {
          return qs(this.core)
        } catch (Ps) {
          return this.crash(ss, Ps), Ms
        }
      }
      readEvents(ss) {
        this.netOffsets.length = 0;
        const Ms = this.headerView(),
          qs = Ms[Ps.wb.EventsPtr],
          as = Ms[Ps.wb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === as) return ys;
        const Ys = [],
          bs = this.memory().buffer;
        if (qs % 4 !== 0 || qs + as > bs.byteLength) return this.crash(Rs, `events of ${as} bytes at ${qs} outside ${bs.byteLength} bytes of memory`), ys;
        const gs = new DataView(bs, qs, as),
          vs = this.rings.net,
          Fs = (Ms, qs) => Ms + qs <= ss ? vs.copyWritten(Ms, qs) : null;
        let zs = 0;
        for (; zs < as;) {
          const ss = zs + Ps.eb,
            Ms = ss <= as ? gs.getUint32(zs, !0) : -1,
            vs = Ms >>> 16;
          if (Ms < 0 || vs > as - ss) return this.crash(Rs, `event record at ${zs} overruns its ${as} bytes`), ys;
          const ps = 65535 & Ms,
            Hs = Ms => gs.getUint32(ss + 4 * Ms, !0);
          if (ps === Ps.ib.RawMessage) {
            const ss = vs >= Ps.$c.BYTES ? 65535 & Hs(1) : -1,
              Ms = ss === Ps.$c.STRING_TYPE,
              qs = vs === (Ms ? Ps.$c.STRING_TYPE_BYTES : Ps.$c.BYTES) ? Fs(Hs(2), Hs(3)) : null,
              as = Ms && qs ? Fs(Hs(4), Hs(5)) : null;
            if (!qs || Ms && !as) return this.crash(Rs, `RawMessage at ${zs} of ${vs} bytes names bytes outside net-in`), ys;
            this.netOffsets.push(zs), Ys.push({
              type: "message",
              conn: Hs(0),
              pz: ss,
              payloadKind: Hs(1) >>> 16,
              payload: qs,
              stringType: as ? Vs.decode(as) : null
            })
          } else if (ps === Ps.ib.CoreErrors) {
            var Xs, ds;
            const ss = vs >= 4 ? Hs(0) : -1;
            if (ss < 0 || ss > Ps.I.PAIRS_MAX || vs !== 4 * (Ps.I.FIXED_WORDS + Ps.I.PAIR_WORDS * ss)) return this.crash(Rs, `CoreErrors at ${zs} of ${vs} bytes`), ys;
            const Ms = [];
            for (let qs = 0; qs < ss; qs++) Ms.push({
              code: Hs(1 + 2 * qs),
              detail: Hs(2 + 2 * qs)
            });
            null === (Xs = (ds = this.handlers).onCoreErrors) || void 0 === Xs || Xs.call(ds, Ms, Hs(1 + 2 * ss))
          } else if (ps === Ps.ib.RenderReload) {
            var os, Bs;
            if (vs !== Ps.od.BYTES) return this.crash(Rs, `RenderReload at ${zs} of ${vs} bytes`), ys;
            null === (os = (Bs = this.handlers).onRenderReload) || void 0 === os || os.call(Bs, Hs(0), Hs(1), Hs(2))
          } else if (ps === Ps.ib.JoinPreloadEnded) {
            var Os, is;
            if (vs !== Ps.Kb.BYTES) return this.crash(Rs, `JoinPreloadEnded at ${zs} of ${vs} bytes`), ys;
            null === (Os = (is = this.handlers).onJoinPreloadEnded) || void 0 === Os || Os.call(is, {
              chunks: Hs(Ps.Kb.CHUNKS),
              bytes: Hs(Ps.Kb.BYTES_HELD),
              asked: Hs(Ps.Kb.ASKED),
              replaced: Hs(Ps.Kb.REPLACED),
              dropped: Hs(Ps.Kb.DROPPED)
            })
          } else if (ps === Ps.ib.Images) {
            var Ds, ts;
            null === (Ds = (ts = this.handlers).onImages) || void 0 === Ds || Ds.call(ts, new Uint8Array(bs.slice(qs + ss, qs + ss + vs)))
          } else if (ps === Ps.ib.ModelRequests)
            for (let qs = 0; qs < vs >>> 2; qs++) {
              var Gs, Zs;
              null === (Gs = (Zs = this.handlers).onModelRequest) || void 0 === Gs || Gs.call(Zs, Hs(qs))
            } else if (ps === Ps.ib.ModelTaken) {
              var Us, Qs;
              if (vs < 4) return this.crash(Rs, `ModelTaken at ${zs} of ${vs} bytes`), ys;
              const ss = new Uint32Array((vs >>> 2) - 1);
              for (let Ms = 0; Ms < ss.length; Ms++) ss[Ms] = Hs(1 + Ms);
              null === (Us = (Qs = this.handlers).onModelTaken) || void 0 === Us || Us.call(Qs, Hs(0), ss)
            } else if (ps === Ps.ib.TerrainTexturesWanted) {
            var Ws, Es;
            if (0 !== vs) return this.crash(Rs, `TerrainTexturesWanted at ${zs} of ${vs} bytes`), ys;
            null === (Ws = (Es = this.handlers).onTerrainTexturesWanted) || void 0 === Ws || Ws.call(Es)
          } else if (ps === Ps.ib.KeepAliveDue) {
            var cs, Ss;
            if (vs > Ps.Lb) return this.crash(Rs, `KeepAliveDue at ${zs} of ${vs} bytes`), ys;
            null === (cs = (Ss = this.handlers).onKeepAlive) || void 0 === cs || cs.call(Ss, new Uint8Array(bs, qs + ss, vs).slice())
          } else if (ps === Ps.ib.ConnectionState) {
            if (vs !== Ps.v) return this.crash(Rs, `ConnectionState at ${zs} of ${vs} bytes`), ys;
            this.netOffsets.push(zs), Ys.push({
              type: "connection",
              conn: Hs(0),
              phase: Hs(1),
              code: 0 | Hs(2)
            })
          } else if (ps === Ps.ib.EnvLighting || ps === Ps.ib.SkyImages) {
            if (vs !== (ps === Ps.ib.EnvLighting ? Ps.ab : Ps.Ld)) return this.crash(Rs, `event ${ps} at ${zs} of ${vs} bytes`), ys;
            this.envEvents.push({
              kind: ps,
              payload: new Uint8Array(bs.slice(qs + ss, qs + ss + vs))
            })
          } else if (ps === Ps.ib.ReconnectGrace) {
            if (vs !== Ps.Jc) return this.crash(Rs, `ReconnectGrace at ${zs} of ${vs} bytes`), ys;
            const ss = Hs(2);
            this.graceEvents.push({
              conn: Hs(0),
              graceMs: Hs(1),
              sessionBased: 0 !== (ss & Ps.cd.SessionBased),
              replayOffer: 0 !== (ss & Ps.cd.ReplayOffer)
            })
          }
          zs = ss + (0, Ps.Ne)(vs)
        }
        return Ys
      }
      takeSends(ss) {
        this.atSendsStop = !0;
        try {
          ss()
        } catch (Ms) {
          this.crashOn(ns, Ms)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(ss) {
        this.forEachOut(Qs, "net-out", Ps.wb.NetOutPtr, Ps.wb.NetOutLen, Ps.lc, 0, ((Ms, qs, as, Ys) => {
          const bs = (0, Ps.Ge)(qs);
          bs === Ps.mc.Frame ? ss((0, Ps.Fe)(qs), as) : this.crash(Qs, `net-out record at ${Ys} is kind ${bs}, not a frame`)
        }))
      }
      forEachWorkerOut(ss) {
        this.forEachOut(Ws, "worker-out", Ps.wb.WorkerOutPtr, Ps.wb.WorkerOutLen, Ps.$d, 4, ((Ms, qs, as, Ys) => {
          const bs = 255 & Ms,
            gs = bs === Ps.pe.Init ? this.initOf(as, Ys) : as;
          null !== gs && ss(bs, Ms >>> 8 & 16777215, gs)
        }))
      }
      initOf(ss, Ms) {
        const qs = this.memory().buffer;
        if (ss.byteLength !== Ps.yb) return this.crash(Ws, `worker-out Init record at ${Ms} is ${ss.byteLength} bytes, not a view`), null;
        const as = new DataView(ss.buffer, ss.byteOffset, Ps.yb),
          Ys = as.getUint32(0, !0),
          bs = as.getUint32(4, !0);
        return Ys + bs > qs.byteLength ? (this.crash(Ws, `worker-out Init record at ${Ms} names ${bs} bytes at ${Ys} outside ${qs.byteLength} bytes of memory`), null) : new Uint8Array(qs, Ys, bs)
      }
      forEachOut(ss, Ms, qs, as, Ys, bs, gs) {
        if (!this.headerReadable()) return;
        const vs = this.headerView(),
          Fs = vs[qs],
          zs = vs[as];
        if (0 === zs) return;
        const Xs = this.memory().buffer;
        if (Fs % 4 !== 0 || Fs + zs > Xs.byteLength) return void this.crash(ss, `${Ms} of ${zs} bytes at ${Fs} outside ${Xs.byteLength} bytes of memory`);
        const ds = new DataView(Xs, Fs, zs);
        let os = 0;
        for (; os < zs;) {
          const qs = os + Ys,
            as = qs <= zs ? ds.getUint32(os + bs, !0) : -1;
          if (as < 0 || as > zs - qs) return void this.crash(ss, `${Ms} record at ${os} overruns its ${zs} bytes`);
          if (gs(ds.getUint32(os, !0), ds.getUint32(os + 4, !0), new Uint8Array(Xs, Fs + qs, as), os), this.stopped) return;
          os = qs + (0, Ps.Ne)(as)
        }
      }
      forEachEvent(ss) {
        if (this.stopped || null === this.lastHeader) return;
        const Ms = this.headerView(),
          qs = Ms[Ps.wb.EventsPtr],
          as = Ms[Ps.wb.EventsLen];
        if (0 === as) return;
        const Ys = this.memory().buffer;
        if (qs % 4 !== 0 || qs + as > Ys.byteLength) return void this.crash(Rs, `events of ${as} bytes at ${qs} outside ${Ys.byteLength} bytes of memory`);
        const bs = new DataView(Ys, qs, as);
        let gs = 0;
        for (; gs < as;) {
          const Ms = gs + Ps.eb,
            qs = Ms <= as ? bs.getUint32(gs, !0) : -1,
            Ys = qs >>> 16;
          if (qs < 0 || Ys > as - Ms) return void this.crash(Rs, `event record at ${gs} overruns its ${as} bytes`);
          ss(65535 & qs, bs, Ms, Ys), gs = Ms + (0, Ps.Ne)(Ys)
        }
      }
      crashOn(ss, Ms) {
        Ms instanceof as.b ? this.crash(Rs, Ms.message) : this.crash(ss, Ms)
      }
      crash(ss, Ms) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: ss,
          error: Ms,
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
        const Ms = this.loadCountWords();
        return null !== Ms && (ss.chunksReceived = Ms[Ps.Ub.ChunksReceived], ss.chunksCancelled = this.headerView()[Ps.wb.ChunksCancelled], ss.chunksStored = Ms[Ps.Ub.ChunksStored], ss.jobsSent = Ms[Ps.Ub.JobsSent], ss.jobsDone = Ms[Ps.Ub.JobsDone], ss.jobsInFlight = Ms[Ps.Ub.JobsInFlight], ss.workersLive = Ms[Ps.Ub.WorkersLive], ss.workersRetired = Ms[Ps.Ub.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var ss, Ms;
        const qs = null !== (ss = null === (Ms = this.loadCountWords()) || void 0 === Ms ? void 0 : Ms[Ps.Ub.ViewQueuedPrograms]) && void 0 !== ss ? ss : 0;
        return 0 === qs ? null : qs - 1
      }
      readFirstViewWait(ss, Ms) {
        const qs = this.loadCountWords();
        return null === qs ? null : [qs[Ps.Ub.FirstViewLinkMs], qs[Ps.Ub.FirstViewTerrainMs], qs[Ps.Ub.FirstViewHeldMs], qs[Ps.Ub.FirstViewOtherMs], qs[Ps.Ub.FirstViewGaps], qs[Ps.Ub.FirstViewGapMs], ss, Ms]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const ss = this.core.Pi();
        if (0 === ss) return null;
        const Ms = this.memory().buffer;
        return Ms !== this.loadCountsBuffer && (this.loadCountsBuffer = Ms, this.loadCounts = new Uint32Array(Ms, ss, Ps.Mb)), this.loadCounts
      }
      headerView() {
        const ss = this.memory().buffer;
        return ss !== this.headerBuffer && (this.headerBuffer = ss, this.header = new Uint32Array(ss, this.core.Co(), Ps.ub)), this.header
      }
    }
  },
  38988: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs,
      e: () => Ys
    });
    var Ps = qs(6364);
    let as = null;

    function Ys(ss) {
      as = {
        scanned: !1
      };
      try {
        return ss()
      } finally {
        as = null
      }
    }

    function bs() {
      const ss = as;
      if (null === ss) return (0, Ps.g)();
      const Ms = (0, Ps.g)(!ss.scanned);
      return ss.scanned = !0, Ms
    }
  },
  39064: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    const Ps = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  38852: (ss, Ms, qs) => {
    function Ps() {
      return qs(38854)
    }

    function as() {
      return qs(38859)
    }

    function Ys(ss) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ss)
    }
    qs.d(Ms, {
      b: () => Ys,
      d: () => Ps,
      f: () => as
    })
  },
  38662: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => Fs,
      h: () => bs,
      l: () => Xs
    });
    var Ps = qs(38657),
      as = qs(9);
    const Ys = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function bs(ss) {
      if (ss instanceof WebAssembly.RuntimeError) return !0;
      const Ms = ss instanceof Error ? ss.stack : void 0;
      return "string" === typeof Ms && Ys.test(Ms)
    }

    function gs(ss, Ms, qs) {
      var as;
      const bs = ss instanceof Error ? ss.name : "thrown",
        gs = (ss instanceof Error && null !== (as = ss.stack) && void 0 !== as ? as : "").split("\n").filter((ss => Ys.test(ss))).slice(0, 8).map((ss => ss.trim())),
        vs = null === Ms ? "wasm memory unknown" : `wasm memory ${Math.round(Ms/2**20)} MB`,
        Fs = null === qs.panic ? "" : `, panic: ${(0,Ps.h)(qs.panic)}`,
        zs = `${bs}: ${ss instanceof Error?ss.message:String(ss)}`;
      return `${(0,Ps.o)(qs.kind,qs.refusedBytes)} ${zs} (${vs})${Fs}${gs.length>0?` | ${gs.join(" < ")}`:""}`
    }
    const vs = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Fs(ss) {
      var Ms;
      let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ss instanceof Error) || !vs.test(ss.message)) return {};
      if (!("detached" in qs)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, as.W)(null === (Ms = (0, as.O)(qs, "detached")) || void 0 === Ms ? void 0 : Ms.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const zs = 500;

    function Xs(ss) {
      let Ms = "[object Object]";
      try {
        Ms = String(ss)
      } catch {}
      if ("[object Object]" !== Ms) return Ms;
      try {
        var qs, Ps;
        return null !== (qs = null === (Ps = JSON.stringify(ss)) || void 0 === Ps ? void 0 : Ps.slice(0, zs)) && void 0 !== qs ? qs : Ms
      } catch {
        return Ms
      }
    }
  },
  38854: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38859: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  },
  38657: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      e: () => Ys,
      h: () => vs,
      l: () => bs,
      o: () => as
    });
    const Ps = /^alloc_failed (\d+) bytes$/;

    function as(ss, Ms) {
      return Ys(ss, Ms) ? `trap=alloc_failed ${Ms} bytes` : `trap=${ss}`
    }

    function Ys(ss, Ms) {
      return "unreachable" === ss && Ms > 0
    }

    function bs(ss, Ms, qs) {
      const Ps = function(ss) {
        return ss instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ss.message) ? "unreachable" : /out of bounds/i.test(ss.message) ? "out_of_bounds" : "runtime_error" : (ss instanceof RangeError || ss instanceof Error && "InternalError" === ss.name) && /call stack|recursion/i.test(ss.message) ? "stack_overflow" : "js_error"
      }(ss);
      if ("unreachable" !== Ps) return {
        kind: Ps,
        panic: null,
        refusedBytes: 0
      };
      const as = Ms(),
        Ys = qs();
      return {
        kind: Ps,
        panic: Ys > 0 ? null : as,
        refusedBytes: Ys
      }
    }
    const gs = 300;

    function vs(ss) {
      return ss.replace(/\s*\n\s*/g, " / ").slice(0, gs)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);