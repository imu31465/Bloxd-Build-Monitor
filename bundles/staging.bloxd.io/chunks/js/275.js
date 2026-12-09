export const id = 275;
export const ids = [275];
export const modules = {
  40058: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut
    });
    const Lt = 1 << 20,
      Rt = 1 << 21,
      At = 1024,
      bt = 2048;

    function Ut(tt, pt, ht) {
      const Ut = tt + Lt,
        Gt = pt + At,
        et = ht + Lt;
      return Ut < 0 || Ut >= Rt || et < 0 || et >= Rt || Gt < 0 || Gt >= bt ? -1 : (Ut * Rt + et) * bt + Gt
    }
  },
  40052: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      f: () => bt,
      i: () => Rt,
      k: () => At,
      l: () => kt,
      m: () => et,
      q: () => Gt,
      u: () => Ut
    });
    ht(5195);
    ht(40058);

    function Lt(tt) {}

    function Rt(tt) {}

    function At(tt) {}

    function bt(tt) {}

    function Ut(tt) {}

    function Gt(tt, pt, ht) {}

    function et(tt) {}

    function kt(tt) {}
  },
  40044: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Qt,
      c: () => Kt,
      g: () => Et,
      i: () => Xt,
      l: () => Vt,
      o: () => Wt,
      p: () => ut,
      t: () => It,
      x: () => qt,
      B: () => ot,
      D: () => lt,
      E: () => wt,
      H: () => Dt,
      L: () => vt,
      P: () => zt,
      S: () => Pt,
      U: () => Ft
    });
    var Lt = ht(7139),
      Rt = ht(40049),
      At = (ht(40052), ht(9));
    class bt {
      constructor(tt, pt) {
        this.memory = tt, this.access = pt, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new At.n(0), this.f32 = new At.g(0), this.u8 = new At.e(0), this.dataView = new At.k(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, At.G)(this.memory()), this.u32 = new At.n(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new At.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new At.e(this.buffer, this.ptr, this.capacity), this.dataView = new At.k(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, At.G)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(tt) {
        return !!this.fits(tt) || (this.dropped++, !1)
      }
      fits(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const ht = pt + tt;
        return ht <= this.capacity || ht <= Lt.Kc && 0 !== this.access.reserve(ht) && (this.refresh(), ht <= this.capacity)
      }
      consume(tt) {
        const pt = this.cursor - tt;
        pt > 0 && tt > 0 && (this.ensureViews(), this.u8.copyWithin(0, tt, this.cursor)), this.cursor = pt > 0 ? pt : 0
      }
      writeRecord(tt, pt, ht, Rt, At) {
        if (!this.room(Lt.pb)) return !1;
        const bt = this.cursor >>> 2;
        return this.u32[bt] = 65535 & tt | (65535 & pt) << 16, this.f32[bt + 1] = ht, this.f32[bt + 2] = Rt, this.u32[bt + 3] = At >>> 0, this.cursor += Lt.pb, !0
      }
      writeOptions(tt, pt) {
        const ht = pt.byteLength,
          Rt = Lt.pb + (0, Lt.oe)(ht);
        if (!this.fits(Rt)) return !1;
        const At = this.cursor,
          bt = At >>> 2;
        this.u32[bt] = Lt.tb.Options, this.u32[bt + 1] = ht, this.u32[bt + 2] = 0, this.u32[bt + 3] = tt >>> 0;
        const Ut = At + Lt.pb;
        return this.u8.set(pt, Ut), this.u8.fill(0, Ut + ht, At + Rt), this.cursor += Rt, !0
      }
      writeWorkerRecord(tt, pt, ht, Rt, At, bt) {
        const Ut = bt.byteLength,
          Gt = Lt.Ed + (0, Lt.oe)(Ut);
        if (Ut > Lt.Dd) return this.dropped++, !1;
        if (!this.room(Gt)) return !1;
        const et = this.cursor,
          kt = et >>> 2;
        this.u32[kt] = tt >>> 0, this.u32[kt + 1] = 65535 & pt | (65535 & ht) << 16, this.u32[kt + 2] = Rt >>> 0, this.u32[kt + 3] = At >>> 0, this.u32[kt + 4] = Ut;
        const mt = et + Lt.Ed;
        return this.u8.set(bt, mt), this.u8.fill(0, mt + Ut, et + Gt), this.cursor += Gt, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(tt, pt) {
        return this.writeNet(Lt.$b.Frame, tt, pt)
      }
      writeOpen(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Lt.$b.Open, tt, Gt(pt))
      }
      writeClose(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Lt.$b.Close, tt, Gt(pt))
      }
      writeNet(tt, pt, ht) {
        const Rt = ht.byteLength,
          At = Lt._b + (0, Lt.oe)(Rt);
        if (Rt > Lt.Ub) return this.dropped++, !1;
        if (!this.room(At)) return !1;
        const bt = this.cursor;
        this.u32[bt >>> 2] = Rt, this.u32[1 + (bt >>> 2)] = (0, Lt.je)(tt, pt);
        const Ut = bt + Lt._b;
        return this.u8.set(ht, Ut), this.u8.fill(0, Ut + Rt, bt + At), this.cursor += At, !0
      }
      Mm(tt, pt, ht) {
        const Rt = Lt.t + (0, Lt.oe)(ht);
        if (!this.room(Rt)) return -1;
        const At = this.cursor;
        this.u32[At >>> 2] = 65535 & tt | (65535 & pt) << 16, this.u32[1 + (At >>> 2)] = ht;
        const bt = At + Lt.t;
        return this.u8.fill(0, bt, At + Rt), this.cursor += Rt, bt
      }
      growForCmd(tt) {
        return this.fits(Lt.t + (0, Lt.oe)(tt), 0)
      }
      writeCmd(tt, pt, ht) {
        const Lt = this.Mm(tt, pt, ht.byteLength);
        return !(Lt < 0) && (this.u8.set(ht, Lt), !0)
      }
      copyWritten(tt, pt) {
        return this.ensureViews(), this.u8.slice(tt, tt + pt)
      }
    }
    const Ut = new At.e(0);

    function Gt(tt) {
      if (0 === tt) return Ut;
      const pt = new At.e(Lt.Wb);
      for (let ht = 0; ht < Lt.Wb; ht++) pt[ht] = tt >>> 8 * ht & 255;
      return pt
    }
    class et {
      constructor(tt, pt) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new bt(pt, {
          ptr: () => tt.qT(),
          capacity: () => tt.xUt(),
          reserve: pt => tt.rGt(pt)
        }), this.net = new bt(pt, {
          ptr: () => tt.pGt(),
          capacity: () => tt.tGt(),
          reserve: pt => tt.fGt(pt)
        }), this.worker = new bt(pt, {
          ptr: () => tt.NGt(),
          capacity: () => tt.yGt(),
          reserve: pt => tt.KGt(pt)
        }), this.cmd = new bt(pt, {
          ptr: () => tt.jUt(),
          capacity: () => tt.MUt(),
          reserve: pt => tt.CUt(pt)
        })
      }
      reset(tt, pt, ht) {
        this.input.consume(tt), this.worker.consume(pt), this.cmd.consume(ht)
      }
    }
    var kt = ht(5385),
      mt = ht(39677),
      Tt = ht(3918),
      Ot = ht(7136),
      rt = ht(40067);
    const ft = 1 << 24,
      Kt = "coreFrame",
      it = "fatalStatus",
      qt = "otherCall",
      ot = "coreRings",
      It = "netIn",
      Qt = "abi",
      Yt = "netOut",
      Bt = "workerOut",
      Dt = "worldgenHost",
      Mt = "eventWalker",
      Ct = "netEvent",
      jt = "envEvent",
      lt = "sharedTables",
      Xt = "inputAction",
      st = "frameSends",
      dt = new Set([Mt, Ct, jt, st, Xt, lt]),
      Wt = "wasmMemory",
      ut = "meshHost";

    function Pt(tt, pt) {
      tt.forEachWorkerOut(((ht, Rt, At) => {
        if ((0, Lt.ce)(ht)) try {
          var bt;
          null === (bt = pt.worldgen) || void 0 === bt || bt.take(ht, At)
        } catch (Gt) {
          tt.crash(Dt, Gt)
        } else try {
          var Ut;
          null === (Ut = pt.mesh) || void 0 === Ut || Ut.take(ht, Rt, At)
        } catch (Gt) {
          tt.crash(ut, Gt)
        }
      }))
    }
    const gt = 1048576;

    function Ft(tt, pt) {
      let ht = !1;
      const Lt = () => {
        ht = !1, pt()
      };
      return () => {
        !ht && tt.cursor >= gt && (ht = !0, queueMicrotask(Lt))
      }
    }
    const nt = new Set([it, qt, Dt, ut]);

    function vt(tt) {
      return dt.has(tt.site) ? tt.error instanceof WebAssembly.RuntimeError || (0, Rt.j)(tt.error) : !nt.has(tt.site) && tt.error instanceof Error
    }
    const Zt = "events",
      yt = [],
      Nt = "debugLog",
      wt = "terrainTextures",
      xt = "sunShadowTextures",
      Ht = "joinWarm",
      Vt = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      ct = new TextDecoder;

    function zt(tt, pt) {
      const {
        site: ht,
        error: Rt,
        header: At
      } = tt, bt = At ? (0, Lt.Zd)(At.lastError) : "noFrame", Ut = `CORE-${ht===it?bt:ht}`, Gt = null === Rt || void 0 === Rt ? "" : ` ${(0,mt.i)(Rt)}`, et = {
        site: ht,
        wasmBuild: pt.wasm,
        clientVersion: pt.client
      };
      return At && (et.status = String(At.status), et.lastError = bt, et.lastErrorCode = String(At.lastError), et.lastErrorDetail = String(At.lastErrorDetail), et.errorCount = String(At.errorCount), et.frameIndex = String(At.frameIndex), et.tickIndex = String(At.tickIndex)), {
        code: Ut,
        message: `core ${ht}, last error ${bt};${Gt}`,
        details: et
      }
    }
    class Et {
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = tt, this.memory = pt, this.handlers = ht, this.webGpu = Lt, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: yt,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new et(tt, pt)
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
      framePaces(tt) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.NUt(tt)
        } catch (pt) {
          return this.crash(Kt, pt), !1
        }
      }
      renderMid(tt) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return Lt.Pb.Refused;
        try {
          return this.core.Oi(tt, this.rings.input.cursor)
        } catch (pt) {
          return this.crash(Kt, pt), Lt.Pb.Refused
        }
      }
      midRefusal(tt) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.JUt) return ft;
        try {
          return this.core.JUt(tt)
        } catch (pt) {
          return this.crash(Kt, pt), ft
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(tt, pt) {
        var ht;
        let At = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: bt,
          net: Ut,
          worker: Gt,
          cmd: et
        } = this.rings, kt = Ut.cursor, mt = pt && !this.drawsHeld;
        let Tt = Lt.G.Fatal;
        const ft = bt.cursor,
          qt = Gt.cursor,
          ot = et.cursor;
        let Qt, Yt = null;
        const Bt = this.handlers.onSends;
        try {
          const pt = (mt ? Lt.ab.Draws : 0) | (At ? Lt.ab.NetAll : 0) | (Bt ? Lt.ab.StopForSends : 0);
          Tt = (0, rt.d)((() => {
            let ht = this.core.frame(tt, ft, Ut.cursor, qt, pt, ot);
            for (; ht === Lt.od && Bt;) {
              var Rt;
              if (Qt ??= null === (Rt = this.gameHost) || void 0 === Rt ? void 0 : Rt.takeFault(), void 0 === Qt && !this.takeSends(Bt)) return Lt.G.Fatal;
              ht = this.core.Ii()
            }
            return ht
          }))
        } catch (wt) {
          Yt = {
            error: wt
          }
        }
        this.coreReturnedMs = performance.now(), Qt ??= null === (ht = this.gameHost) || void 0 === ht ? void 0 : ht.takeFault();
        const Dt = this.stopped || null !== Yt || void 0 !== Qt;
        this.rings.reset(Dt ? bt.cursor : ft, Dt ? Gt.cursor : qt, Dt ? et.cursor : ot);
        const jt = null === Yt && void 0 === Qt,
          lt = jt && !this.stopped && Tt === Lt.G.Fatal && 0 === this.core.wO(),
          Xt = jt && !lt ? this.headerView() : null,
          st = lt ? {
            ...null !== (dt = this.lastHeader) && void 0 !== dt ? dt : (0, Lt.pe)(new Uint32Array(Lt.gb)),
            status: Lt.G.Fatal,
            lastError: Lt.F.CoreBusy,
            lastErrorDetail: 0
          } : null === Xt ? null : (0, Lt.pe)(Xt);
        var dt;
        null !== st && (this.lastHeader = st);
        const Wt = null !== st && Tt !== Lt.G.Fatal,
          ut = Wt && null !== Xt ? Xt[Lt.hb.NetInKept] : 0,
          Pt = Wt && ut <= kt && ut % 4 === 0 ? ut : null;
        var gt, Ft;
        null !== st && null !== Pt && Tt === Lt.G.Errors && (null === (gt = (Ft = this.handlers).onErrors) || void 0 === gt || gt.call(Ft, st));
        const nt = null === Pt ? yt : this.readEvents(kt);
        if (Ut.consume(kt - (null !== Pt && void 0 !== Pt ? Pt : 0)), this.netKept = null !== Pt && void 0 !== Pt ? Pt : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Yt) return this.crash(Kt, void 0 === Qt || Qt instanceof Rt.c ? Yt.error : Qt), !1;
        if (void 0 !== Qt || null === st) return this.crashOn(Kt, Qt), !1;
        if (lt) return this.crash(it, null), !1;
        const vt = this.headerView()[Lt.hb.FrameDraw];
        if (this.lastFrameKind = (0, Ot.c)(mt, vt), Tt === Lt.G.Fatal) return this.crash(it, null), !1;
        if (null === Pt) return this.crash(It, `the core kept ${ut} of ${kt} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const tt = this.frameEvents,
            pt = this.headerView();
          tt.ptr = pt[Lt.hb.EventsPtr], tt.len = pt[Lt.hb.EventsLen], tt.net = nt, tt.kind = this.lastFrameKind;
          try {
            this.eventWalker(tt)
          } catch (wt) {
            return this.crashOn(Mt, wt), !1
          }
          return this.handEnvEvents()
        }
        for (const Lt of nt) {
          if (this.stopped) return !1;
          try {
            var Zt, Nt;
            null === (Zt = (Nt = this.handlers).onNetEvent) || void 0 === Zt || Zt.call(Nt, Lt)
          } catch (wt) {
            return this.crashOn(Ct, wt), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const At of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var tt, pt;
            null === (tt = (pt = this.handlers).onReconnectGrace) || void 0 === tt || tt.call(pt, At)
          } catch (Rt) {
            return this.crashOn(Ct, Rt), !1
          }
        }
        for (const At of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var ht, Lt;
            null === (ht = (Lt = this.handlers).onEnvEvent) || void 0 === ht || ht.call(Lt, At)
          } catch (Rt) {
            return this.crashOn(jt, Rt), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(tt) {
        this.eventWalker = tt
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: tt
        } = this.rings;
        try {
          const pt = this.unsentUiPrefs;
          pt && tt.writeRecord(Lt.tb.UiPrefs, 0, pt.nametagCutDistance, 0, (0, Lt.qe)(pt)) && (this.unsentUiPrefs = null);
          const ht = this.unsentEnvPrefs;
          ht && tt.writeRecord(Lt.tb.EnvPrefs, (0, Lt._d)(ht), ht.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const Rt = this.unsentLookPrefs;
          Rt && tt.writeRecord(Lt.tb.Sensitivity, 0, Rt.mouse, Rt.touch, (0, Tt.i)(Rt.fovPercent)) && (this.unsentLookPrefs = null);
          let At = 0;
          for (const {
              aux: Lt,
              payload: bt
            }
            of this.unsentOptions) {
            if (!tt.writeOptions(Lt, bt)) {
              if (tt.cursor > 0) break;
              this.optionsDropped++
            }
            At++
          }
          At > 0 && this.unsentOptions.splice(0, At)
        } catch (pt) {
          return this.crash(ot, pt), !1
        }
        return !0
      }
      setHoldDraws(tt) {
        this.drawsHeld = tt
      }
      setUiPrefs(tt) {
        this.unsentUiPrefs = {
          ...tt
        }
      }
      setEnvPrefs(tt) {
        this.unsentEnvPrefs = {
          ...tt
        }
      }
      setLookPrefs(tt) {
        this.unsentLookPrefs = {
          ...tt
        }
      }
      queueOptions(tt, pt) {
        return !this.isStopped && (pt.byteLength > Lt.fc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: tt,
          payload: pt
        }), !0))
      }
      setChunkCap(tt) {
        return this.callCore("setChunkCap", null, (pt => pt.DGt(tt)))
      }
      shedMemory(tt) {
        const pt = this.callCore("shedMemory", null, (pt => pt.PGt(tt)));
        return 0 === pt ? null : pt
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (tt => {
          tt.GGt()
        }))
      }
      addDistanceInUse() {
        const tt = this.callCore("addDistanceInUse", null, (tt => tt.oUt()));
        return 0 === tt ? null : tt
      }
      setChunkAddDistance(tt, pt) {
        return this.callCore("setChunkAddDistance", !1, (ht => ht.BGt(tt, pt)))
      }
      setGameHost(tt) {
        return this.callCore("setGameHost", !1, (pt => (pt.yUt(tt), this.gameHost = tt, !0)))
      }
      setAntiCheatProbes(tt) {
        return this.callCore("setAntiCheatProbes", !1, (pt => pt.QGt(tt)))
      }
      setAmbientOcclusion(tt) {
        this.callCore("setAmbientOcclusion", void 0, (pt => {
          pt.IGt(tt)
        }))
      }
      setPoseLod(tt) {
        this.callCore("setPoseLod", void 0, (pt => {
          pt.lGt(tt)
        }))
      }
      setDebugLog(tt, pt) {
        this.callCore(Nt, void 0, (ht => {
          ht.fi(tt, pt)
        }))
      }
      takeDebugLog(tt) {
        return this.callCore(Nt, [], (pt => pt.Ki(tt)))
      }
      setTextureLayers(tt) {
        return this.callCore("setTextureLayers", !1, (pt => pt.uGt(tt)))
      }
      setBlockColours(tt) {
        let {
          blocks: pt,
          counts: ht,
          values: Lt
        } = tt;
        return this.callCore("setBlockColours", !1, (tt => tt.Fbt(pt, ht, Lt)))
      }
      terrainTextureNames() {
        return this.callCore(wt, [], (tt => tt.ZGt()))
      }
      setTerrainTextures(tt, pt, ht, Lt) {
        return this.callCore(wt, !1, (Rt => Rt.WGt(tt, ht, pt, Lt)))
      }
      setShaderPack(tt, pt, ht, Lt, Rt, At) {
        return this.callCore("setShaderPack", !1, (bt => {
          var Ut, Gt;
          return null !== (Ut = null === (Gt = bt.sGt) || void 0 === Gt ? void 0 : Gt.call(bt, tt, pt, ht, Lt, Rt, At)) && void 0 !== Ut && Ut
        }))
      }
      warmBeforeJoin(tt, pt) {
        pt !== Vt.Joined && (0, kt.g)(this.webGpu) || this.callCore(Ht, void 0, (ht => {
          var Lt;
          null === (Lt = ht.vUt) || void 0 === Lt || Lt.call(ht, tt, pt)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Ht, null, (tt => {
          var pt, ht;
          return null !== (pt = null === (ht = tt.ZUt) || void 0 === ht ? void 0 : ht.call(tt)) && void 0 !== pt ? pt : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(xt, null, (tt => {
          var pt, ht;
          return null !== (pt = null === (ht = tt.gGt) || void 0 === ht ? void 0 : ht.call(tt)) && void 0 !== pt ? pt : null
        }))
      }
      setSunShadowTexture(tt, pt, ht, Lt, Rt) {
        this.callCore(xt, void 0, (At => {
          var bt;
          null === (bt = At.dGt) || void 0 === bt || bt.call(At, tt, pt, ht, Lt, Rt)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(xt, [], (tt => {
          var pt, ht;
          return null !== (pt = null === (ht = tt.nGt) || void 0 === ht ? void 0 : ht.call(tt)) && void 0 !== pt ? pt : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(xt, null, (tt => {
          var pt, ht;
          return null !== (pt = null === (ht = tt.FGt) || void 0 === ht ? void 0 : ht.call(tt)) && void 0 !== pt ? pt : null
        }))
      }
      callCore(tt, pt, ht) {
        if (this.stopped) return pt;
        try {
          return ht(this.core)
        } catch (Lt) {
          return this.crash(tt, Lt), pt
        }
      }
      readEvents(tt) {
        this.netOffsets.length = 0;
        const pt = this.headerView(),
          ht = pt[Lt.hb.EventsPtr],
          Rt = pt[Lt.hb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Rt) return yt;
        const At = [],
          bt = this.memory().buffer;
        if (ht % 4 !== 0 || ht + Rt > bt.byteLength) return this.crash(Zt, `events of ${Rt} bytes at ${ht} outside ${bt.byteLength} bytes of memory`), yt;
        const Ut = new DataView(bt, ht, Rt),
          Gt = this.rings.net,
          et = (pt, ht) => pt + ht <= tt ? Gt.copyWritten(pt, ht) : null;
        let kt = 0;
        for (; kt < Rt;) {
          const tt = kt + Lt.R,
            pt = tt <= Rt ? Ut.getUint32(kt, !0) : -1,
            Gt = pt >>> 16;
          if (pt < 0 || Gt > Rt - tt) return this.crash(Zt, `event record at ${kt} overruns its ${Rt} bytes`), yt;
          const jt = 65535 & pt,
            lt = pt => Ut.getUint32(tt + 4 * pt, !0);
          if (jt === Lt.V.RawMessage) {
            const tt = Gt >= Lt.Nc.BYTES ? 65535 & lt(1) : -1,
              pt = tt === Lt.Nc.STRING_TYPE,
              ht = Gt === (pt ? Lt.Nc.STRING_TYPE_BYTES : Lt.Nc.BYTES) ? et(lt(2), lt(3)) : null,
              Rt = pt && ht ? et(lt(4), lt(5)) : null;
            if (!ht || pt && !Rt) return this.crash(Zt, `RawMessage at ${kt} of ${Gt} bytes names bytes outside net-in`), yt;
            this.netOffsets.push(kt), At.push({
              type: "message",
              conn: lt(0),
              Jk: tt,
              payloadKind: lt(1) >>> 16,
              payload: ht,
              stringType: Rt ? ct.decode(Rt) : null
            })
          } else if (jt === Lt.V.CoreErrors) {
            var mt, Tt;
            const tt = Gt >= 4 ? lt(0) : -1;
            if (tt < 0 || tt > Lt.E.PAIRS_MAX || Gt !== 4 * (Lt.E.FIXED_WORDS + Lt.E.PAIR_WORDS * tt)) return this.crash(Zt, `CoreErrors at ${kt} of ${Gt} bytes`), yt;
            const pt = [];
            for (let ht = 0; ht < tt; ht++) pt.push({
              code: lt(1 + 2 * ht),
              detail: lt(2 + 2 * ht)
            });
            null === (mt = (Tt = this.handlers).onCoreErrors) || void 0 === mt || mt.call(Tt, pt, lt(1 + 2 * tt))
          } else if (jt === Lt.V.RenderReload) {
            var Ot, rt;
            if (Gt !== Lt.Zc.BYTES) return this.crash(Zt, `RenderReload at ${kt} of ${Gt} bytes`), yt;
            null === (Ot = (rt = this.handlers).onRenderReload) || void 0 === Ot || Ot.call(rt, lt(0), lt(1), lt(2))
          } else if (jt === Lt.V.JoinPreloadEnded) {
            var ft, Kt;
            if (Gt !== Lt.Ab.BYTES) return this.crash(Zt, `JoinPreloadEnded at ${kt} of ${Gt} bytes`), yt;
            null === (ft = (Kt = this.handlers).onJoinPreloadEnded) || void 0 === ft || ft.call(Kt, {
              chunks: lt(Lt.Ab.CHUNKS),
              bytes: lt(Lt.Ab.BYTES_HELD),
              asked: lt(Lt.Ab.ASKED),
              replaced: lt(Lt.Ab.REPLACED),
              dropped: lt(Lt.Ab.DROPPED)
            })
          } else if (jt === Lt.V.Images) {
            var it, qt;
            null === (it = (qt = this.handlers).onImages) || void 0 === it || it.call(qt, new Uint8Array(bt.slice(ht + tt, ht + tt + Gt)))
          } else if (jt === Lt.V.ModelRequests)
            for (let ht = 0; ht < Gt >>> 2; ht++) {
              var ot, It;
              null === (ot = (It = this.handlers).onModelRequest) || void 0 === ot || ot.call(It, lt(ht))
            } else if (jt === Lt.V.ModelTaken) {
              var Qt, Yt;
              if (Gt < 4) return this.crash(Zt, `ModelTaken at ${kt} of ${Gt} bytes`), yt;
              const tt = new Uint32Array((Gt >>> 2) - 1);
              for (let pt = 0; pt < tt.length; pt++) tt[pt] = lt(1 + pt);
              null === (Qt = (Yt = this.handlers).onModelTaken) || void 0 === Qt || Qt.call(Yt, lt(0), tt)
            } else if (jt === Lt.V.TerrainTexturesWanted) {
            var Bt, Dt;
            if (0 !== Gt) return this.crash(Zt, `TerrainTexturesWanted at ${kt} of ${Gt} bytes`), yt;
            null === (Bt = (Dt = this.handlers).onTerrainTexturesWanted) || void 0 === Bt || Bt.call(Dt)
          } else if (jt === Lt.V.KeepAliveDue) {
            var Mt, Ct;
            if (Gt > Lt.Cb) return this.crash(Zt, `KeepAliveDue at ${kt} of ${Gt} bytes`), yt;
            null === (Mt = (Ct = this.handlers).onKeepAlive) || void 0 === Mt || Mt.call(Ct, new Uint8Array(bt, ht + tt, Gt).slice())
          } else if (jt === Lt.V.ConnectionState) {
            if (Gt !== Lt.v) return this.crash(Zt, `ConnectionState at ${kt} of ${Gt} bytes`), yt;
            this.netOffsets.push(kt), At.push({
              type: "connection",
              conn: lt(0),
              phase: lt(1),
              code: 0 | lt(2)
            })
          } else if (jt === Lt.V.EnvLighting || jt === Lt.V.SkyImages) {
            if (Gt !== (jt === Lt.V.EnvLighting ? Lt.O : Lt.rd)) return this.crash(Zt, `event ${jt} at ${kt} of ${Gt} bytes`), yt;
            this.envEvents.push({
              kind: jt,
              payload: new Uint8Array(bt.slice(ht + tt, ht + tt + Gt))
            })
          } else if (jt === Lt.V.ReconnectGrace) {
            if (Gt !== Lt.vc) return this.crash(Zt, `ReconnectGrace at ${kt} of ${Gt} bytes`), yt;
            const tt = lt(2);
            this.graceEvents.push({
              conn: lt(0),
              graceMs: lt(1),
              sessionBased: 0 !== (tt & Lt.Pc.SessionBased),
              replayOffer: 0 !== (tt & Lt.Pc.ReplayOffer)
            })
          }
          kt = tt + (0, Lt.oe)(Gt)
        }
        return At
      }
      takeSends(tt) {
        this.atSendsStop = !0;
        try {
          tt()
        } catch (pt) {
          this.crashOn(st, pt)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(tt) {
        this.forEachOut(Yt, "net-out", Lt.hb.NetOutPtr, Lt.hb.NetOutLen, Lt._b, 0, ((pt, ht, Rt, At) => {
          const bt = (0, Lt.ie)(ht);
          bt === Lt.$b.Frame ? tt((0, Lt.ge)(ht), Rt) : this.crash(Yt, `net-out record at ${At} is kind ${bt}, not a frame`)
        }))
      }
      forEachWorkerOut(tt) {
        this.forEachOut(Bt, "worker-out", Lt.hb.WorkerOutPtr, Lt.hb.WorkerOutLen, Lt.Cd, 4, ((pt, ht, Rt, At) => {
          const bt = 255 & pt,
            Ut = bt === Lt.Qd.Init ? this.initOf(Rt, At) : Rt;
          null !== Ut && tt(bt, pt >>> 8 & 16777215, Ut)
        }))
      }
      initOf(tt, pt) {
        const ht = this.memory().buffer;
        if (tt.byteLength !== Lt.lb) return this.crash(Bt, `worker-out Init record at ${pt} is ${tt.byteLength} bytes, not a view`), null;
        const Rt = new DataView(tt.buffer, tt.byteOffset, Lt.lb),
          At = Rt.getUint32(0, !0),
          bt = Rt.getUint32(4, !0);
        return At + bt > ht.byteLength ? (this.crash(Bt, `worker-out Init record at ${pt} names ${bt} bytes at ${At} outside ${ht.byteLength} bytes of memory`), null) : new Uint8Array(ht, At, bt)
      }
      forEachOut(tt, pt, ht, Rt, At, bt, Ut) {
        if (!this.headerReadable()) return;
        const Gt = this.headerView(),
          et = Gt[ht],
          kt = Gt[Rt];
        if (0 === kt) return;
        const mt = this.memory().buffer;
        if (et % 4 !== 0 || et + kt > mt.byteLength) return void this.crash(tt, `${pt} of ${kt} bytes at ${et} outside ${mt.byteLength} bytes of memory`);
        const Tt = new DataView(mt, et, kt);
        let Ot = 0;
        for (; Ot < kt;) {
          const ht = Ot + At,
            Rt = ht <= kt ? Tt.getUint32(Ot + bt, !0) : -1;
          if (Rt < 0 || Rt > kt - ht) return void this.crash(tt, `${pt} record at ${Ot} overruns its ${kt} bytes`);
          if (Ut(Tt.getUint32(Ot, !0), Tt.getUint32(Ot + 4, !0), new Uint8Array(mt, et + ht, Rt), Ot), this.stopped) return;
          Ot = ht + (0, Lt.oe)(Rt)
        }
      }
      forEachEvent(tt) {
        if (this.stopped || null === this.lastHeader) return;
        const pt = this.headerView(),
          ht = pt[Lt.hb.EventsPtr],
          Rt = pt[Lt.hb.EventsLen];
        if (0 === Rt) return;
        const At = this.memory().buffer;
        if (ht % 4 !== 0 || ht + Rt > At.byteLength) return void this.crash(Zt, `events of ${Rt} bytes at ${ht} outside ${At.byteLength} bytes of memory`);
        const bt = new DataView(At, ht, Rt);
        let Ut = 0;
        for (; Ut < Rt;) {
          const pt = Ut + Lt.R,
            ht = pt <= Rt ? bt.getUint32(Ut, !0) : -1,
            At = ht >>> 16;
          if (ht < 0 || At > Rt - pt) return void this.crash(Zt, `event record at ${Ut} overruns its ${Rt} bytes`);
          tt(65535 & ht, bt, pt, At), Ut = pt + (0, Lt.oe)(At)
        }
      }
      crashOn(tt, pt) {
        pt instanceof Rt.c ? this.crash(Zt, pt.message) : this.crash(tt, pt)
      }
      crash(tt, pt) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: tt,
          error: pt,
          header: this.lastHeader
        }))
      }
      headerWord(tt) {
        return this.headerReadable() ? this.headerView()[tt] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(tt) {
        const pt = this.loadCountWords();
        return null !== pt && (tt.chunksReceived = pt[Lt.Nb.ChunksReceived], tt.chunksCancelled = this.headerView()[Lt.hb.ChunksCancelled], tt.chunksStored = pt[Lt.Nb.ChunksStored], tt.jobsSent = pt[Lt.Nb.JobsSent], tt.jobsDone = pt[Lt.Nb.JobsDone], tt.jobsInFlight = pt[Lt.Nb.JobsInFlight], tt.workersLive = pt[Lt.Nb.WorkersLive], tt.workersRetired = pt[Lt.Nb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var tt, pt;
        const ht = null !== (tt = null === (pt = this.loadCountWords()) || void 0 === pt ? void 0 : pt[Lt.Nb.ViewQueuedPrograms]) && void 0 !== tt ? tt : 0;
        return 0 === ht ? null : ht - 1
      }
      readFirstViewWait(tt, pt) {
        const ht = this.loadCountWords();
        return null === ht ? null : [ht[Lt.Nb.FirstViewLinkMs], ht[Lt.Nb.FirstViewTerrainMs], ht[Lt.Nb.FirstViewHeldMs], ht[Lt.Nb.FirstViewOtherMs], ht[Lt.Nb.FirstViewGaps], ht[Lt.Nb.FirstViewGapMs], tt, pt]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const tt = this.core.ri();
        if (0 === tt) return null;
        const pt = this.memory().buffer;
        return pt !== this.loadCountsBuffer && (this.loadCountsBuffer = pt, this.loadCounts = new Uint32Array(pt, tt, Lt.Fb)), this.loadCounts
      }
      headerView() {
        const tt = this.memory().buffer;
        return tt !== this.headerBuffer && (this.headerBuffer = tt, this.header = new Uint32Array(tt, this.core.wO(), Lt.gb)), this.header
      }
    }
  },
  40067: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      d: () => At
    });
    var Lt = ht(6975);
    let Rt = null;

    function At(tt) {
      Rt = {
        scanned: !1
      };
      try {
        return tt()
      } finally {
        Rt = null
      }
    }

    function bt() {
      const tt = Rt;
      if (null === tt) return (0, Lt.f)();
      const pt = (0, Lt.f)(!tt.scanned);
      return tt.scanned = !0, pt
    }
  },
  40178: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    const Lt = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39677: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      c: () => et,
      f: () => bt,
      i: () => mt
    });
    var Lt = ht(39662),
      Rt = ht(9);
    const At = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function bt(tt) {
      if (tt instanceof WebAssembly.RuntimeError) return !0;
      const pt = tt instanceof Error ? tt.stack : void 0;
      return "string" === typeof pt && At.test(pt)
    }

    function Ut(tt, pt, ht) {
      var Rt;
      const bt = tt instanceof Error ? tt.name : "thrown",
        Ut = (tt instanceof Error && null !== (Rt = tt.stack) && void 0 !== Rt ? Rt : "").split("\n").filter((tt => At.test(tt))).slice(0, 8).map((tt => tt.trim())),
        Gt = null === pt ? "wasm memory unknown" : `wasm memory ${Math.round(pt/2**20)} MB`,
        et = null === ht.panic ? "" : `, panic: ${(0,Lt.l)(ht.panic)}`,
        kt = `${bt}: ${tt instanceof Error?tt.message:String(tt)}`;
      return `${(0,Lt.q)(ht.kind,ht.refusedBytes)} ${kt} (${Gt})${et}${Ut.length>0?` | ${Ut.join(" < ")}`:""}`
    }
    const Gt = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function et(tt) {
      var pt;
      let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(tt instanceof Error) || !Gt.test(tt.message)) return {};
      if (!("detached" in ht)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Rt.R)(null === (pt = (0, Rt.N)(ht, "detached")) || void 0 === pt ? void 0 : pt.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const kt = 500;

    function mt(tt) {
      let pt = "[object Object]";
      try {
        pt = String(tt)
      } catch {}
      if ("[object Object]" !== pt) return pt;
      try {
        var ht, Lt;
        return null !== (ht = null === (Lt = JSON.stringify(tt)) || void 0 === Lt ? void 0 : Lt.slice(0, kt)) && void 0 !== ht ? ht : pt
      } catch {
        return pt
      }
    }
  },
  39662: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      h: () => At,
      l: () => Gt,
      o: () => bt,
      q: () => Rt
    });
    const Lt = /^alloc_failed (\d+) bytes$/;

    function Rt(tt, pt) {
      return At(tt, pt) ? `trap=alloc_failed ${pt} bytes` : `trap=${tt}`
    }

    function At(tt, pt) {
      return "unreachable" === tt && pt > 0
    }

    function bt(tt, pt, ht) {
      const Lt = function(tt) {
        return tt instanceof WebAssembly.RuntimeError ? /unreachable/i.test(tt.message) ? "unreachable" : /out of bounds/i.test(tt.message) ? "out_of_bounds" : "runtime_error" : (tt instanceof RangeError || tt instanceof Error && "InternalError" === tt.name) && /call stack|recursion/i.test(tt.message) ? "stack_overflow" : "js_error"
      }(tt);
      if ("unreachable" !== Lt) return {
        kind: Lt,
        panic: null,
        refusedBytes: 0
      };
      const Rt = pt(),
        At = ht();
      return {
        kind: Lt,
        panic: At > 0 ? null : Rt,
        refusedBytes: At
      }
    }
    const Ut = 300;

    function Gt(tt) {
      return tt.replace(/\s*\n\s*/g, " / ").slice(0, Ut)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);