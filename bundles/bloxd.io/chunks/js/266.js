export const id = 266;
export const ids = [266];
export const modules = {
  38959: (ss, ds, xs) => {
    function fs(ss, ds, xs) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ss, ds).getContext("2d", xs);
      const fs = document.createElement("canvas");
      return fs.width = ss, fs.height = ds, fs.getContext("2d", xs)
    }

    function Bs(ss, ds) {
      return ss.getContext("2d", ds)
    }
    xs.d(ds, {
      b: () => Bs,
      f: () => fs
    })
  },
  39207: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs
    });
    const fs = 1 << 20,
      Bs = 1 << 21,
      Gs = 1024,
      Ys = 2048;

    function Xs(ss, ds, xs) {
      const Xs = ss + fs,
        rs = ds + Gs,
        Es = xs + fs;
      return Xs < 0 || Xs >= Bs || Es < 0 || Es >= Bs || rs < 0 || rs >= Ys ? -1 : (Xs * Bs + Es) * Ys + rs
    }
  },
  39203: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs,
      g: () => Ys,
      i: () => Bs,
      l: () => Gs,
      m: () => qs,
      q: () => Es,
      r: () => rs,
      s: () => Xs
    });
    xs(4497);
    xs(39207);

    function fs(ss) {}

    function Bs(ss) {}

    function Gs(ss) {}

    function Ys(ss) {}

    function Xs(ss) {}

    function rs(ss, ds, xs) {}

    function Es(ss) {}

    function qs(ss) {}
  },
  39193: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => gs,
      i: () => Fs,
      l: () => hs,
      o: () => vs,
      s: () => ns,
      t: () => ys,
      w: () => Zs,
      x: () => us,
      z: () => Os,
      A: () => ps,
      B: () => Hs,
      E: () => Qs,
      F: () => Ss,
      I: () => ls,
      M: () => ts,
      P: () => Cs,
      S: () => zs
    });
    var fs = xs(6603),
      Bs = xs(39200),
      Gs = (xs(39203), xs(8));
    class Ys {
      constructor(ss, ds) {
        this.memory = ss, this.access = ds, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Gs.h(0), this.f32 = new Gs.d(0), this.u8 = new Gs.c(0), this.dataView = new Gs.g(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Gs.E)(this.memory()), this.u32 = new Gs.h(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Gs.d(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Gs.c(this.buffer, this.ptr, this.capacity), this.dataView = new Gs.g(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, Gs.E)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(ss) {
        return !!this.fits(ss) || (this.dropped++, !1)
      }
      fits(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const xs = ds + ss;
        return xs <= this.capacity || xs <= fs.Sc && 0 !== this.access.reserve(xs) && (this.refresh(), xs <= this.capacity)
      }
      consume(ss) {
        const ds = this.cursor - ss;
        ds > 0 && ss > 0 && (this.ensureViews(), this.u8.copyWithin(0, ss, this.cursor)), this.cursor = ds > 0 ? ds : 0
      }
      writeRecord(ss, ds, xs, Bs, Gs) {
        if (!this.room(fs.vb)) return !1;
        const Ys = this.cursor >>> 2;
        return this.u32[Ys] = 65535 & ss | (65535 & ds) << 16, this.f32[Ys + 1] = xs, this.f32[Ys + 2] = Bs, this.u32[Ys + 3] = Gs >>> 0, this.cursor += fs.vb, !0
      }
      writeOptions(ss, ds) {
        const xs = ds.byteLength,
          Bs = fs.vb + (0, fs.Fe)(xs);
        if (!this.fits(Bs)) return !1;
        const Gs = this.cursor,
          Ys = Gs >>> 2;
        this.u32[Ys] = fs.wb.Options, this.u32[Ys + 1] = xs, this.u32[Ys + 2] = 0, this.u32[Ys + 3] = ss >>> 0;
        const Xs = Gs + fs.vb;
        return this.u8.set(ds, Xs), this.u8.fill(0, Xs + xs, Gs + Bs), this.cursor += Bs, !0
      }
      writeWorkerRecord(ss, ds, xs, Bs, Gs, Ys) {
        const Xs = Ys.byteLength,
          rs = fs._d + (0, fs.Fe)(Xs);
        if (Xs > fs.Wd) return this.dropped++, !1;
        if (!this.room(rs)) return !1;
        const Es = this.cursor,
          qs = Es >>> 2;
        this.u32[qs] = ss >>> 0, this.u32[qs + 1] = 65535 & ds | (65535 & xs) << 16, this.u32[qs + 2] = Bs >>> 0, this.u32[qs + 3] = Gs >>> 0, this.u32[qs + 4] = Xs;
        const Ns = Es + fs._d;
        return this.u8.set(Ys, Ns), this.u8.fill(0, Ns + Xs, Es + rs), this.cursor += rs, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(ss, ds) {
        return this.writeNet(fs.cc.Frame, ss, ds)
      }
      writeOpen(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(fs.cc.Open, ss, rs(ds))
      }
      writeClose(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(fs.cc.Close, ss, rs(ds))
      }
      writeNet(ss, ds, xs) {
        const Bs = xs.byteLength,
          Gs = fs._b + (0, fs.Fe)(Bs);
        if (Bs > fs.Xb) return this.dropped++, !1;
        if (!this.room(Gs)) return !1;
        const Ys = this.cursor;
        this.u32[Ys >>> 2] = Bs, this.u32[1 + (Ys >>> 2)] = (0, fs.ze)(ss, ds);
        const Xs = Ys + fs._b;
        return this.u8.set(xs, Xs), this.u8.fill(0, Xs + Bs, Ys + Gs), this.cursor += Gs, !0
      }
      WE(ss, ds, xs) {
        const Bs = fs.u + (0, fs.Fe)(xs);
        if (!this.room(Bs)) return -1;
        const Gs = this.cursor;
        this.u32[Gs >>> 2] = 65535 & ss | (65535 & ds) << 16, this.u32[1 + (Gs >>> 2)] = xs;
        const Ys = Gs + fs.u;
        return this.u8.fill(0, Ys, Gs + Bs), this.cursor += Bs, Ys
      }
      growForCmd(ss) {
        return this.fits(fs.u + (0, fs.Fe)(ss), 0)
      }
      writeCmd(ss, ds, xs) {
        const fs = this.WE(ss, ds, xs.byteLength);
        return !(fs < 0) && (this.u8.set(xs, fs), !0)
      }
      copyWritten(ss, ds) {
        return this.ensureViews(), this.u8.slice(ss, ss + ds)
      }
    }
    const Xs = new Gs.c(0);

    function rs(ss) {
      if (0 === ss) return Xs;
      const ds = new Gs.c(fs.Yb);
      for (let xs = 0; xs < fs.Yb; xs++) ds[xs] = ss >>> 8 * xs & 255;
      return ds
    }
    class Es {
      constructor(ss, ds) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Ys(ds, {
          ptr: () => ss.pq(),
          capacity: () => ss.VYs(),
          reserve: ds => ss.oYs(ds)
        }), this.net = new Ys(ds, {
          ptr: () => ss.bYs(),
          capacity: () => ss.SYs(),
          reserve: ds => ss.mYs(ds)
        }), this.worker = new Ys(ds, {
          ptr: () => ss.LXs(),
          capacity: () => ss.wXs(),
          reserve: ds => ss.IYs(ds)
        }), this.cmd = new Ys(ds, {
          ptr: () => ss.DGs(),
          capacity: () => ss.tGs(),
          reserve: ds => ss.hGs(ds)
        })
      }
      reset(ss, ds, xs) {
        this.input.consume(ss), this.worker.consume(ds), this.cmd.consume(xs)
      }
    }
    var qs = xs(4671),
      Ns = xs(38875),
      Ks = xs(3825),
      ws = xs(6595),
      Ls = xs(39215);
    const Vs = 1 << 24,
      Fs = "coreFrame",
      is = "fatalStatus",
      Os = "otherCall",
      ps = "coreRings",
      us = "netIn",
      gs = "abi",
      es = "netOut",
      Rs = "workerOut",
      Ss = "worldgenHost",
      bs = "eventWalker",
      Ws = "netEvent",
      cs = "envEvent",
      Hs = "sharedTables",
      vs = "inputAction",
      Us = "frameSends",
      Ts = new Set([bs, Ws, cs, Us, vs, Hs]),
      ys = "wasmMemory",
      Zs = "meshHost";

    function Cs(ss, ds) {
      ss.forEachWorkerOut(((xs, Bs, Gs) => {
        if ((0, fs.se)(xs)) try {
          var Ys;
          null === (Ys = ds.worldgen) || void 0 === Ys || Ys.take(xs, Gs)
        } catch (rs) {
          ss.crash(Ss, rs)
        } else try {
          var Xs;
          null === (Xs = ds.mesh) || void 0 === Xs || Xs.take(xs, Bs, Gs)
        } catch (rs) {
          ss.crash(Zs, rs)
        }
      }))
    }
    const As = 1048576;

    function zs(ss, ds) {
      let xs = !1;
      const fs = () => {
        xs = !1, ds()
      };
      return () => {
        !xs && ss.cursor >= As && (xs = !0, queueMicrotask(fs))
      }
    }
    const as = new Set([is, Os, Ss, Zs]);

    function ls(ss) {
      return Ts.has(ss.site) ? ss.error instanceof WebAssembly.RuntimeError || (0, Bs.l)(ss.error) : !as.has(ss.site) && ss.error instanceof Error
    }
    const os = "events",
      ms = [],
      Is = "debugLog",
      Qs = "terrainTextures",
      ks = "sunShadowTextures",
      Ps = "joinWarm",
      ns = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      Ms = new TextDecoder;

    function ts(ss, ds) {
      const {
        site: xs,
        error: Bs,
        header: Gs
      } = ss, Ys = Gs ? (0, fs.ne)(Gs.lastError) : "noFrame", Xs = `CORE-${xs===is?Ys:xs}`, rs = null === Bs || void 0 === Bs ? "" : ` ${(0,Ns.k)(Bs)}`, Es = {
        site: xs,
        wasmBuild: ds.wasm,
        clientVersion: ds.client
      };
      return Gs && (Es.status = String(Gs.status), Es.lastError = Ys, Es.lastErrorCode = String(Gs.lastError), Es.lastErrorDetail = String(Gs.lastErrorDetail), Es.errorCount = String(Gs.errorCount), Es.frameIndex = String(Gs.frameIndex), Es.tickIndex = String(Gs.tickIndex)), {
        code: Xs,
        message: `core ${xs}, last error ${Ys};${rs}`,
        details: Es
      }
    }
    class hs {
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = ss, this.memory = ds, this.handlers = xs, this.webGpu = fs, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: ms,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Es(ss, ds)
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
          return this.core.KYs(ss)
        } catch (ds) {
          return this.crash(Fs, ds), !1
        }
      }
      renderMid(ss) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return fs.Sb.Refused;
        try {
          return this.core.EV(ss, this.rings.input.cursor)
        } catch (ds) {
          return this.crash(Fs, ds), fs.Sb.Refused
        }
      }
      midRefusal(ss) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.RYs) return Vs;
        try {
          return this.core.RYs(ss)
        } catch (ds) {
          return this.crash(Fs, ds), Vs
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(ss, ds) {
        var xs;
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Ys,
          net: Xs,
          worker: rs,
          cmd: Es
        } = this.rings, qs = Xs.cursor, Ns = ds && !this.drawsHeld;
        let Ks = fs.O.Fatal;
        const Vs = Ys.cursor,
          Os = rs.cursor,
          ps = Es.cursor;
        let gs, es = null;
        const Rs = this.handlers.onSends;
        try {
          const ds = (Ns ? fs.bb.Draws : 0) | (Gs ? fs.bb.NetAll : 0) | (Rs ? fs.bb.StopForSends : 0);
          Ks = (0, Ls.c)((() => {
            let xs = this.core.frame(ss, Vs, Xs.cursor, Os, ds, ps);
            for (; xs === fs.Ad && Rs;) {
              var Bs;
              if (gs ??= null === (Bs = this.gameHost) || void 0 === Bs ? void 0 : Bs.takeFault(), void 0 === gs && !this.takeSends(Rs)) return fs.O.Fatal;
              xs = this.core.iV()
            }
            return xs
          }))
        } catch (Qs) {
          es = {
            error: Qs
          }
        }
        gs ??= null === (xs = this.gameHost) || void 0 === xs ? void 0 : xs.takeFault();
        const Ss = this.stopped || null !== es || void 0 !== gs;
        this.rings.reset(Ss ? Ys.cursor : Vs, Ss ? rs.cursor : Os, Ss ? Es.cursor : ps);
        const cs = null === es && void 0 === gs,
          Hs = cs && !this.stopped && Ks === fs.O.Fatal && 0 === this.core.QN(),
          vs = cs && !Hs ? this.headerView() : null,
          Us = Hs ? {
            ...null !== (Ts = this.lastHeader) && void 0 !== Ts ? Ts : (0, fs.Je)(new Uint32Array(fs.jb)),
            status: fs.O.Fatal,
            lastError: fs.M.CoreBusy,
            lastErrorDetail: 0
          } : null === vs ? null : (0, fs.Je)(vs);
        var Ts;
        null !== Us && (this.lastHeader = Us);
        const ys = null !== Us && Ks !== fs.O.Fatal,
          Zs = ys && null !== vs ? vs[fs.nb.NetInKept] : 0,
          Cs = ys && Zs <= qs && Zs % 4 === 0 ? Zs : null;
        var As, zs;
        null !== Us && null !== Cs && Ks === fs.O.Errors && (null === (As = (zs = this.handlers).onErrors) || void 0 === As || As.call(zs, Us));
        const as = null === Cs ? ms : this.readEvents(qs);
        if (Xs.consume(qs - (null !== Cs && void 0 !== Cs ? Cs : 0)), this.netKept = null !== Cs && void 0 !== Cs ? Cs : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== es) return this.crash(Fs, void 0 === gs || gs instanceof Bs.c ? es.error : gs), !1;
        if (void 0 !== gs || null === Us) return this.crashOn(Fs, gs), !1;
        if (Hs) return this.crash(is, null), !1;
        const ls = this.headerView()[fs.nb.FrameDraw];
        if (this.lastFrameKind = (0, ws.h)(Ns, ls), Ks === fs.O.Fatal) return this.crash(is, null), !1;
        if (null === Cs) return this.crash(us, `the core kept ${Zs} of ${qs} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const ss = this.frameEvents,
            ds = this.headerView();
          ss.ptr = ds[fs.nb.EventsPtr], ss.len = ds[fs.nb.EventsLen], ss.net = as, ss.kind = this.lastFrameKind;
          try {
            this.eventWalker(ss)
          } catch (Qs) {
            return this.crashOn(bs, Qs), !1
          }
          return this.handEnvEvents()
        }
        for (const fs of as) {
          if (this.stopped) return !1;
          try {
            var os, Is;
            null === (os = (Is = this.handlers).onNetEvent) || void 0 === os || os.call(Is, fs)
          } catch (Qs) {
            return this.crashOn(Ws, Qs), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Gs of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var ss, ds;
            null === (ss = (ds = this.handlers).onReconnectGrace) || void 0 === ss || ss.call(ds, Gs)
          } catch (Bs) {
            return this.crashOn(Ws, Bs), !1
          }
        }
        for (const Gs of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var xs, fs;
            null === (xs = (fs = this.handlers).onEnvEvent) || void 0 === xs || xs.call(fs, Gs)
          } catch (Bs) {
            return this.crashOn(cs, Bs), !1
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
          const ds = this.unsentUiPrefs;
          ds && ss.writeRecord(fs.wb.UiPrefs, 0, ds.nametagCutDistance, 0, (0, fs.Le)(ds)) && (this.unsentUiPrefs = null);
          const xs = this.unsentEnvPrefs;
          xs && ss.writeRecord(fs.wb.EnvPrefs, (0, fs.re)(xs), xs.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const Bs = this.unsentLookPrefs;
          Bs && ss.writeRecord(fs.wb.Sensitivity, 0, Bs.mouse, Bs.touch, (0, Ks.i)(Bs.fovPercent)) && (this.unsentLookPrefs = null);
          let Gs = 0;
          for (const {
              aux: fs,
              payload: Ys
            }
            of this.unsentOptions) {
            if (!ss.writeOptions(fs, Ys)) {
              if (ss.cursor > 0) break;
              this.optionsDropped++
            }
            Gs++
          }
          Gs > 0 && this.unsentOptions.splice(0, Gs)
        } catch (ds) {
          return this.crash(ps, ds), !1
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
      queueOptions(ss, ds) {
        return !this.isStopped && (ds.byteLength > fs.jc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: ss,
          payload: ds
        }), !0))
      }
      setChunkCap(ss) {
        return this.callCore("setChunkCap", null, (ds => ds.DYs(ss)))
      }
      shedMemory(ss) {
        const ds = this.callCore("shedMemory", null, (ds => ds.XXs(ss)));
        return 0 === ds ? null : ds
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (ss => {
          ss.yYs()
        }))
      }
      addDistanceInUse() {
        const ss = this.callCore("addDistanceInUse", null, (ss => ss.mGs()));
        return 0 === ss ? null : ss
      }
      setChunkAddDistance(ss, ds) {
        return this.callCore("setChunkAddDistance", !1, (xs => xs.hYs(ss, ds)))
      }
      setGameHost(ss) {
        return this.callCore("setGameHost", !1, (ds => (ds.NYs(ss), this.gameHost = ss, !0)))
      }
      setAntiCheatProbes(ss) {
        return this.callCore("setAntiCheatProbes", !1, (ds => ds.MYs(ss)))
      }
      setAmbientOcclusion(ss) {
        this.callCore("setAmbientOcclusion", void 0, (ds => {
          ds.nYs(ss)
        }))
      }
      setPoseLod(ss) {
        this.callCore("setPoseLod", void 0, (ds => {
          ds.xXs(ss)
        }))
      }
      setDebugLog(ss, ds) {
        this.callCore(Is, void 0, (xs => {
          xs.NV(ss, ds)
        }))
      }
      takeDebugLog(ss) {
        return this.callCore(Is, [], (ds => ds.KV(ss)))
      }
      setTextureLayers(ss) {
        return this.callCore("setTextureLayers", !1, (ds => ds.YXs(ss)))
      }
      setBlockColours(ss) {
        let {
          blocks: ds,
          counts: xs,
          values: fs
        } = ss;
        return this.callCore("setBlockColours", !1, (ss => ss.XGs(ds, xs, fs)))
      }
      terrainTextureNames() {
        return this.callCore(Qs, [], (ss => ss.KXs()))
      }
      setTerrainTextures(ss, ds, xs, fs) {
        return this.callCore(Qs, !1, (Bs => Bs.GXs(ss, xs, ds, fs)))
      }
      setShaderPack(ss, ds, xs, fs, Bs, Gs) {
        return this.callCore("setShaderPack", !1, (Ys => {
          var Xs, rs;
          return null !== (Xs = null === (rs = Ys.JXs) || void 0 === rs ? void 0 : rs.call(Ys, ss, ds, xs, fs, Bs, Gs)) && void 0 !== Xs && Xs
        }))
      }
      warmBeforeJoin(ss, ds) {
        ds !== ns.Joined && (0, qs.d)(this.webGpu) || this.callCore(Ps, void 0, (xs => {
          var fs;
          null === (fs = xs.EYs) || void 0 === fs || fs.call(xs, ss, ds)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Ps, null, (ss => {
          var ds, xs;
          return null !== (ds = null === (xs = ss.qYs) || void 0 === xs ? void 0 : xs.call(ss)) && void 0 !== ds ? ds : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(ks, null, (ss => {
          var ds, xs;
          return null !== (ds = null === (xs = ss.rXs) || void 0 === xs ? void 0 : xs.call(ss)) && void 0 !== ds ? ds : null
        }))
      }
      setSunShadowTexture(ss, ds, xs, fs, Bs) {
        this.callCore(ks, void 0, (Gs => {
          var Ys;
          null === (Ys = Gs.BXs) || void 0 === Ys || Ys.call(Gs, ss, ds, xs, fs, Bs)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(ks, [], (ss => {
          var ds, xs;
          return null !== (ds = null === (xs = ss.qXs) || void 0 === xs ? void 0 : xs.call(ss)) && void 0 !== ds ? ds : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(ks, null, (ss => {
          var ds, xs;
          return null !== (ds = null === (xs = ss.EXs) || void 0 === xs ? void 0 : xs.call(ss)) && void 0 !== ds ? ds : null
        }))
      }
      callCore(ss, ds, xs) {
        if (this.stopped) return ds;
        try {
          return xs(this.core)
        } catch (fs) {
          return this.crash(ss, fs), ds
        }
      }
      readEvents(ss) {
        this.netOffsets.length = 0;
        const ds = this.headerView(),
          xs = ds[fs.nb.EventsPtr],
          Bs = ds[fs.nb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Bs) return ms;
        const Gs = [],
          Ys = this.memory().buffer;
        if (xs % 4 !== 0 || xs + Bs > Ys.byteLength) return this.crash(os, `events of ${Bs} bytes at ${xs} outside ${Ys.byteLength} bytes of memory`), ms;
        const Xs = new DataView(Ys, xs, Bs),
          rs = this.rings.net,
          Es = (ds, xs) => ds + xs <= ss ? rs.copyWritten(ds, xs) : null;
        let qs = 0;
        for (; qs < Bs;) {
          const ss = qs + fs.V,
            ds = ss <= Bs ? Xs.getUint32(qs, !0) : -1,
            rs = ds >>> 16;
          if (ds < 0 || rs > Bs - ss) return this.crash(os, `event record at ${qs} overruns its ${Bs} bytes`), ms;
          const cs = 65535 & ds,
            Hs = ds => Xs.getUint32(ss + 4 * ds, !0);
          if (cs === fs.W.RawMessage) {
            const ss = rs >= fs.Uc.BYTES ? 65535 & Hs(1) : -1,
              ds = ss === fs.Uc.STRING_TYPE,
              xs = rs === (ds ? fs.Uc.STRING_TYPE_BYTES : fs.Uc.BYTES) ? Es(Hs(2), Hs(3)) : null,
              Bs = ds && xs ? Es(Hs(4), Hs(5)) : null;
            if (!xs || ds && !Bs) return this.crash(os, `RawMessage at ${qs} of ${rs} bytes names bytes outside net-in`), ms;
            this.netOffsets.push(qs), Gs.push({
              type: "message",
              conn: Hs(0),
              XX: ss,
              payloadKind: Hs(1) >>> 16,
              payload: xs,
              stringType: Bs ? Ms.decode(Bs) : null
            })
          } else if (cs === fs.W.CoreErrors) {
            var Ns, Ks;
            const ss = rs >= 4 ? Hs(0) : -1;
            if (ss < 0 || ss > fs.K.PAIRS_MAX || rs !== 4 * (fs.K.FIXED_WORDS + fs.K.PAIR_WORDS * ss)) return this.crash(os, `CoreErrors at ${qs} of ${rs} bytes`), ms;
            const ds = [];
            for (let xs = 0; xs < ss; xs++) ds.push({
              code: Hs(1 + 2 * xs),
              detail: Hs(2 + 2 * xs)
            });
            null === (Ns = (Ks = this.handlers).onCoreErrors) || void 0 === Ns || Ns.call(Ks, ds, Hs(1 + 2 * ss))
          } else if (cs === fs.W.RenderReload) {
            var ws, Ls;
            if (rs !== fs.hd.BYTES) return this.crash(os, `RenderReload at ${qs} of ${rs} bytes`), ms;
            null === (ws = (Ls = this.handlers).onRenderReload) || void 0 === ws || ws.call(Ls, Hs(0), Hs(1), Hs(2))
          } else if (cs === fs.W.JoinPreloadEnded) {
            var Vs, Fs;
            if (rs !== fs.Eb.BYTES) return this.crash(os, `JoinPreloadEnded at ${qs} of ${rs} bytes`), ms;
            null === (Vs = (Fs = this.handlers).onJoinPreloadEnded) || void 0 === Vs || Vs.call(Fs, {
              chunks: Hs(fs.Eb.CHUNKS),
              bytes: Hs(fs.Eb.BYTES_HELD),
              asked: Hs(fs.Eb.ASKED),
              replaced: Hs(fs.Eb.REPLACED),
              dropped: Hs(fs.Eb.DROPPED)
            })
          } else if (cs === fs.W.Images) {
            var is, Os;
            null === (is = (Os = this.handlers).onImages) || void 0 === is || is.call(Os, new Uint8Array(Ys.slice(xs + ss, xs + ss + rs)))
          } else if (cs === fs.W.ModelRequests)
            for (let xs = 0; xs < rs >>> 2; xs++) {
              var ps, us;
              null === (ps = (us = this.handlers).onModelRequest) || void 0 === ps || ps.call(us, Hs(xs))
            } else if (cs === fs.W.ModelTaken) {
              var gs, es;
              if (rs < 4) return this.crash(os, `ModelTaken at ${qs} of ${rs} bytes`), ms;
              const ss = new Uint32Array((rs >>> 2) - 1);
              for (let ds = 0; ds < ss.length; ds++) ss[ds] = Hs(1 + ds);
              null === (gs = (es = this.handlers).onModelTaken) || void 0 === gs || gs.call(es, Hs(0), ss)
            } else if (cs === fs.W.TerrainTexturesWanted) {
            var Rs, Ss;
            if (0 !== rs) return this.crash(os, `TerrainTexturesWanted at ${qs} of ${rs} bytes`), ms;
            null === (Rs = (Ss = this.handlers).onTerrainTexturesWanted) || void 0 === Rs || Rs.call(Ss)
          } else if (cs === fs.W.KeepAliveDue) {
            var bs, Ws;
            if (rs > fs.Hb) return this.crash(os, `KeepAliveDue at ${qs} of ${rs} bytes`), ms;
            null === (bs = (Ws = this.handlers).onKeepAlive) || void 0 === bs || bs.call(Ws, new Uint8Array(Ys, xs + ss, rs).slice())
          } else if (cs === fs.W.ConnectionState) {
            if (rs !== fs.y) return this.crash(os, `ConnectionState at ${qs} of ${rs} bytes`), ms;
            this.netOffsets.push(qs), Gs.push({
              type: "connection",
              conn: Hs(0),
              phase: Hs(1),
              code: 0 | Hs(2)
            })
          } else if (cs === fs.W.EnvLighting || cs === fs.W.SkyImages) {
            if (rs !== (cs === fs.W.EnvLighting ? fs.U : fs.Ed)) return this.crash(os, `event ${cs} at ${qs} of ${rs} bytes`), ms;
            this.envEvents.push({
              kind: cs,
              payload: new Uint8Array(Ys.slice(xs + ss, xs + ss + rs))
            })
          } else if (cs === fs.W.ReconnectGrace) {
            if (rs !== fs.yc) return this.crash(os, `ReconnectGrace at ${qs} of ${rs} bytes`), ms;
            const ss = Hs(2);
            this.graceEvents.push({
              conn: Hs(0),
              graceMs: Hs(1),
              sessionBased: 0 !== (ss & fs.Yc.SessionBased),
              replayOffer: 0 !== (ss & fs.Yc.ReplayOffer)
            })
          }
          qs = ss + (0, fs.Fe)(rs)
        }
        return Gs
      }
      takeSends(ss) {
        this.atSendsStop = !0;
        try {
          ss()
        } catch (ds) {
          this.crashOn(Us, ds)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(ss) {
        this.forEachOut(es, "net-out", fs.nb.NetOutPtr, fs.nb.NetOutLen, fs._b, 0, ((ds, xs, Bs, Gs) => {
          const Ys = (0, fs.ve)(xs);
          Ys === fs.cc.Frame ? ss((0, fs.ue)(xs), Bs) : this.crash(es, `net-out record at ${Gs} is kind ${Ys}, not a frame`)
        }))
      }
      forEachWorkerOut(ss) {
        this.forEachOut(Rs, "worker-out", fs.nb.WorkerOutPtr, fs.nb.WorkerOutLen, fs.Td, 4, ((ds, xs, Bs, Gs) => {
          const Ys = 255 & ds,
            Xs = Ys === fs.ge.Init ? this.initOf(Bs, Gs) : Bs;
          null !== Xs && ss(Ys, ds >>> 8 & 16777215, Xs)
        }))
      }
      initOf(ss, ds) {
        const xs = this.memory().buffer;
        if (ss.byteLength !== fs.rb) return this.crash(Rs, `worker-out Init record at ${ds} is ${ss.byteLength} bytes, not a view`), null;
        const Bs = new DataView(ss.buffer, ss.byteOffset, fs.rb),
          Gs = Bs.getUint32(0, !0),
          Ys = Bs.getUint32(4, !0);
        return Gs + Ys > xs.byteLength ? (this.crash(Rs, `worker-out Init record at ${ds} names ${Ys} bytes at ${Gs} outside ${xs.byteLength} bytes of memory`), null) : new Uint8Array(xs, Gs, Ys)
      }
      forEachOut(ss, ds, xs, Bs, Gs, Ys, Xs) {
        if (!this.headerReadable()) return;
        const rs = this.headerView(),
          Es = rs[xs],
          qs = rs[Bs];
        if (0 === qs) return;
        const Ns = this.memory().buffer;
        if (Es % 4 !== 0 || Es + qs > Ns.byteLength) return void this.crash(ss, `${ds} of ${qs} bytes at ${Es} outside ${Ns.byteLength} bytes of memory`);
        const Ks = new DataView(Ns, Es, qs);
        let ws = 0;
        for (; ws < qs;) {
          const xs = ws + Gs,
            Bs = xs <= qs ? Ks.getUint32(ws + Ys, !0) : -1;
          if (Bs < 0 || Bs > qs - xs) return void this.crash(ss, `${ds} record at ${ws} overruns its ${qs} bytes`);
          if (Xs(Ks.getUint32(ws, !0), Ks.getUint32(ws + 4, !0), new Uint8Array(Ns, Es + xs, Bs), ws), this.stopped) return;
          ws = xs + (0, fs.Fe)(Bs)
        }
      }
      forEachEvent(ss) {
        if (this.stopped || null === this.lastHeader) return;
        const ds = this.headerView(),
          xs = ds[fs.nb.EventsPtr],
          Bs = ds[fs.nb.EventsLen];
        if (0 === Bs) return;
        const Gs = this.memory().buffer;
        if (xs % 4 !== 0 || xs + Bs > Gs.byteLength) return void this.crash(os, `events of ${Bs} bytes at ${xs} outside ${Gs.byteLength} bytes of memory`);
        const Ys = new DataView(Gs, xs, Bs);
        let Xs = 0;
        for (; Xs < Bs;) {
          const ds = Xs + fs.V,
            xs = ds <= Bs ? Ys.getUint32(Xs, !0) : -1,
            Gs = xs >>> 16;
          if (xs < 0 || Gs > Bs - ds) return void this.crash(os, `event record at ${Xs} overruns its ${Bs} bytes`);
          ss(65535 & xs, Ys, ds, Gs), Xs = ds + (0, fs.Fe)(Gs)
        }
      }
      crashOn(ss, ds) {
        ds instanceof Bs.c ? this.crash(os, ds.message) : this.crash(ss, ds)
      }
      crash(ss, ds) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: ss,
          error: ds,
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
        const ds = this.loadCountWords();
        return null !== ds && (ss.chunksReceived = ds[fs.Ob.ChunksReceived], ss.chunksCancelled = this.headerView()[fs.nb.ChunksCancelled], ss.chunksStored = ds[fs.Ob.ChunksStored], ss.jobsSent = ds[fs.Ob.JobsSent], ss.jobsDone = ds[fs.Ob.JobsDone], ss.jobsInFlight = ds[fs.Ob.JobsInFlight], ss.workersLive = ds[fs.Ob.WorkersLive], ss.workersRetired = ds[fs.Ob.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var ss, ds;
        const xs = null !== (ss = null === (ds = this.loadCountWords()) || void 0 === ds ? void 0 : ds[fs.Ob.ViewQueuedPrograms]) && void 0 !== ss ? ss : 0;
        return 0 === xs ? null : xs - 1
      }
      readFirstViewWait(ss, ds) {
        const xs = this.loadCountWords();
        return null === xs ? null : [xs[fs.Ob.FirstViewLinkMs], xs[fs.Ob.FirstViewTerrainMs], xs[fs.Ob.FirstViewHeldMs], xs[fs.Ob.FirstViewOtherMs], xs[fs.Ob.FirstViewGaps], xs[fs.Ob.FirstViewGapMs], ss, ds]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const ss = this.core.qV();
        if (0 === ss) return null;
        const ds = this.memory().buffer;
        return ds !== this.loadCountsBuffer && (this.loadCountsBuffer = ds, this.loadCounts = new Uint32Array(ds, ss, fs.Jb)), this.loadCounts
      }
      headerView() {
        const ss = this.memory().buffer;
        return ss !== this.headerBuffer && (this.headerBuffer = ss, this.header = new Uint32Array(ss, this.core.QN(), fs.jb)), this.header
      }
    }
  },
  39215: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      c: () => Gs
    });
    var fs = xs(6460);
    let Bs = null;

    function Gs(ss) {
      Bs = {
        scanned: !1
      };
      try {
        return ss()
      } finally {
        Bs = null
      }
    }

    function Ys() {
      const ss = Bs;
      if (null === ss) return (0, fs.g)();
      const ds = (0, fs.g)(!ss.scanned);
      return ss.scanned = !0, ds
    }
  },
  39303: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    const fs = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39070: (ss, ds, xs) => {
    function fs() {
      return xs(39076)
    }

    function Bs() {
      return xs(39078)
    }

    function Gs(ss) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ss)
    }
    xs.d(ds, {
      b: () => Gs,
      f: () => fs,
      h: () => Bs
    })
  },
  38875: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      e: () => Es,
      h: () => Ys,
      k: () => Ns
    });
    var fs = xs(38865),
      Bs = xs(8);
    const Gs = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Ys(ss) {
      if (ss instanceof WebAssembly.RuntimeError) return !0;
      const ds = ss instanceof Error ? ss.stack : void 0;
      return "string" === typeof ds && Gs.test(ds)
    }

    function Xs(ss, ds, xs) {
      var Bs;
      const Ys = ss instanceof Error ? ss.name : "thrown",
        Xs = (ss instanceof Error && null !== (Bs = ss.stack) && void 0 !== Bs ? Bs : "").split("\n").filter((ss => Gs.test(ss))).slice(0, 8).map((ss => ss.trim())),
        rs = null === ds ? "wasm memory unknown" : `wasm memory ${Math.round(ds/2**20)} MB`,
        Es = null === xs.panic ? "" : `, panic: ${(0,fs.j)(xs.panic)}`,
        qs = `${Ys}: ${ss instanceof Error?ss.message:String(ss)}`;
      return `${(0,fs.n)(xs.kind,xs.refusedBytes)} ${qs} (${rs})${Es}${Xs.length>0?` | ${Xs.join(" < ")}`:""}`
    }
    const rs = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Es(ss) {
      var ds;
      let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ss instanceof Error) || !rs.test(ss.message)) return {};
      if (!("detached" in xs)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Bs.W)(null === (ds = (0, Bs.L)(xs, "detached")) || void 0 === ds ? void 0 : ds.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const qs = 500;

    function Ns(ss) {
      let ds = "[object Object]";
      try {
        ds = String(ss)
      } catch {}
      if ("[object Object]" !== ds) return ds;
      try {
        var xs, fs;
        return null !== (xs = null === (fs = JSON.stringify(ss)) || void 0 === fs ? void 0 : fs.slice(0, qs)) && void 0 !== xs ? xs : ds
      } catch {
        return ds
      }
    }
  },
  39076: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39078: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  },
  38865: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      i: () => Gs,
      j: () => rs,
      k: () => Ys,
      n: () => Bs
    });
    const fs = /^alloc_failed (\d+) bytes$/;

    function Bs(ss, ds) {
      return Gs(ss, ds) ? `trap=alloc_failed ${ds} bytes` : `trap=${ss}`
    }

    function Gs(ss, ds) {
      return "unreachable" === ss && ds > 0
    }

    function Ys(ss, ds, xs) {
      const fs = function(ss) {
        return ss instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ss.message) ? "unreachable" : /out of bounds/i.test(ss.message) ? "out_of_bounds" : "runtime_error" : (ss instanceof RangeError || ss instanceof Error && "InternalError" === ss.name) && /call stack|recursion/i.test(ss.message) ? "stack_overflow" : "js_error"
      }(ss);
      if ("unreachable" !== fs) return {
        kind: fs,
        panic: null,
        refusedBytes: 0
      };
      const Bs = ds(),
        Gs = xs();
      return {
        kind: fs,
        panic: Gs > 0 ? null : Bs,
        refusedBytes: Gs
      }
    }
    const Xs = 300;

    function rs(ss) {
      return ss.replace(/\s*\n\s*/g, " / ").slice(0, Xs)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);