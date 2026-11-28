export const id = 245;
export const ids = [245];
export const modules = {
  37613: (tt, jt, bt) => {
    function dt(tt, jt, bt) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(tt, jt).getContext("2d", bt);
      const dt = document.createElement("canvas");
      return dt.width = tt, dt.height = jt, dt.getContext("2d", bt)
    }

    function qt(tt, jt) {
      return tt.getContext("2d", jt)
    }
    bt.d(jt, {
      d: () => qt,
      h: () => dt
    })
  },
  42583: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Dt
    });
    const dt = 1 << 20,
      qt = 1 << 21,
      Kt = 1024,
      Wt = 2048;

    function Dt(tt, jt, bt) {
      const Dt = tt + dt,
        Qt = jt + Kt,
        Ct = bt + dt;
      return Dt < 0 || Dt >= qt || Ct < 0 || Ct >= qt || Qt < 0 || Qt >= Wt ? -1 : (Dt * qt + Ct) * Wt + Qt
    }
  },
  42576: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt,
      i: () => Wt,
      m: () => qt,
      n: () => Kt,
      o: () => Jt,
      s: () => Ct,
      v: () => Qt,
      z: () => Dt
    });
    bt(4714);
    bt(42583);

    function dt(tt) {}

    function qt(tt) {}

    function Kt(tt) {}

    function Wt(tt) {}

    function Dt(tt) {}

    function Qt(tt, jt, bt) {}

    function Ct(tt) {}

    function Jt(tt) {}
  },
  42621: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Rt,
      d: () => Tt,
      f: () => Lt,
      j: () => St,
      m: () => Et,
      n: () => ct,
      p: () => st,
      t: () => it,
      x: () => ot,
      y: () => rt,
      C: () => Ot,
      E: () => ut,
      F: () => Bt,
      I: () => xt,
      J: () => yt,
      L: () => mt,
      N: () => Ut
    });
    var dt = bt(5589),
      qt = bt(42485),
      Kt = (bt(42576), bt(11));
    class Wt {
      constructor(tt, jt) {
        this.memory = tt, this.access = jt, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.EJ = 0, this.u32 = new Kt.g(0), this.f32 = new Kt.d(0), this.u8 = new Kt.c(0), this.dataView = new Kt.f(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.EJ = this.access.EJ(), this.buffer = (0, Kt.F)(this.memory()), this.u32 = new Kt.g(this.buffer, this.ptr, this.EJ >>> 2), this.f32 = new Kt.d(this.buffer, this.ptr, this.EJ >>> 2), this.u8 = new Kt.c(this.buffer, this.ptr, this.EJ), this.dataView = new Kt.f(this.buffer, this.ptr, this.EJ)
      }
      ensureViews() {
        (0, Kt.F)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(tt) {
        return !!this.fits(tt) || (this.dropped++, !1)
      }
      fits(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const bt = jt + tt;
        return bt <= this.EJ || bt <= dt.Sc && 0 !== this.access.reserve(bt) && (this.refresh(), bt <= this.EJ)
      }
      consume(tt) {
        const jt = this.cursor - tt;
        jt > 0 && tt > 0 && (this.ensureViews(), this.u8.copyWithin(0, tt, this.cursor)), this.cursor = jt > 0 ? jt : 0
      }
      writeRecord(tt, jt, bt, qt, Kt) {
        if (!this.room(dt.Ab)) return !1;
        const Wt = this.cursor >>> 2;
        return this.u32[Wt] = 65535 & tt | (65535 & jt) << 16, this.f32[Wt + 1] = bt, this.f32[Wt + 2] = qt, this.u32[Wt + 3] = Kt >>> 0, this.cursor += dt.Ab, !0
      }
      writeOptions(tt, jt) {
        const bt = jt.byteLength,
          qt = dt.Ab + (0, dt.Ce)(bt);
        if (!this.fits(qt)) return !1;
        const Kt = this.cursor,
          Wt = Kt >>> 2;
        this.u32[Wt] = dt.Db.Options, this.u32[Wt + 1] = bt, this.u32[Wt + 2] = 0, this.u32[Wt + 3] = tt >>> 0;
        const Dt = Kt + dt.Ab;
        return this.u8.set(jt, Dt), this.u8.fill(0, Dt + bt, Kt + qt), this.cursor += qt, !0
      }
      writeWorkerRecord(tt, jt, bt, qt, Kt, Wt) {
        const Dt = Wt.byteLength,
          Qt = dt.Vd + (0, dt.Ce)(Dt);
        if (Dt > dt.Td) return this.dropped++, !1;
        if (!this.room(Qt)) return !1;
        const Ct = this.cursor,
          Jt = Ct >>> 2;
        this.u32[Jt] = tt >>> 0, this.u32[Jt + 1] = 65535 & jt | (65535 & bt) << 16, this.u32[Jt + 2] = qt >>> 0, this.u32[Jt + 3] = Kt >>> 0, this.u32[Jt + 4] = Dt;
        const Vt = Ct + dt.Vd;
        return this.u8.set(Wt, Vt), this.u8.fill(0, Vt + Dt, Ct + Qt), this.cursor += Qt, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(tt, jt) {
        return this.writeNet(dt.jc.Frame, tt, jt)
      }
      writeOpen(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(dt.jc.Open, tt, Qt(jt))
      }
      writeClose(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(dt.jc.Close, tt, Qt(jt))
      }
      writeNet(tt, jt, bt) {
        const qt = bt.byteLength,
          Kt = dt.hc + (0, dt.Ce)(qt);
        if (qt > dt.cc) return this.dropped++, !1;
        if (!this.room(Kt)) return !1;
        const Wt = this.cursor;
        this.u32[Wt >>> 2] = qt, this.u32[1 + (Wt >>> 2)] = (0, dt.we)(tt, jt);
        const Dt = Wt + dt.hc;
        return this.u8.set(bt, Dt), this.u8.fill(0, Dt + qt, Wt + Kt), this.cursor += Kt, !0
      }
      IJ(tt, jt, bt) {
        const qt = dt.u + (0, dt.Ce)(bt);
        if (!this.room(qt)) return -1;
        const Kt = this.cursor;
        this.u32[Kt >>> 2] = 65535 & tt | (65535 & jt) << 16, this.u32[1 + (Kt >>> 2)] = bt;
        const Wt = Kt + dt.u;
        return this.u8.fill(0, Wt, Kt + qt), this.cursor += qt, Wt
      }
      growForCmd(tt) {
        return this.fits(dt.u + (0, dt.Ce)(tt), 0)
      }
      writeCmd(tt, jt, bt) {
        const dt = this.IJ(tt, jt, bt.byteLength);
        return !(dt < 0) && (this.u8.set(bt, dt), !0)
      }
      copyWritten(tt, jt) {
        return this.ensureViews(), this.u8.slice(tt, tt + jt)
      }
    }
    const Dt = new Kt.c(0);

    function Qt(tt) {
      if (0 === tt) return Dt;
      const jt = new Kt.c(dt.fc);
      for (let bt = 0; bt < dt.fc; bt++) jt[bt] = tt >>> 8 * bt & 255;
      return jt
    }
    class Ct {
      constructor(tt, jt) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Wt(jt, {
          ptr: () => tt.KV(),
          EJ: () => tt.XDt(),
          reserve: jt => tt.Dat(jt)
        }), this.net = new Wt(jt, {
          ptr: () => tt.tat(),
          EJ: () => tt.ADt(),
          reserve: jt => tt.aat(jt)
        }), this.worker = new Wt(jt, {
          ptr: () => tt.Xat(),
          EJ: () => tt.gat(),
          reserve: jt => tt.Qat(jt)
        }), this.cmd = new Wt(jt, {
          ptr: () => tt.mDt(),
          EJ: () => tt.cDt(),
          reserve: jt => tt.sDt(jt)
        })
      }
      reset(tt, jt, bt) {
        this.input.consume(tt), this.worker.consume(jt), this.cmd.consume(bt)
      }
    }
    var Jt = bt(37546),
      Vt = bt(3335),
      pt = bt(5584),
      It = bt(42628);
    const Tt = "coreFrame",
      nt = "fatalStatus",
      ot = "otherCall",
      rt = "coreRings",
      it = "netIn",
      Rt = "abi",
      zt = "netOut",
      lt = "workerOut",
      Bt = "worldgenHost",
      Yt = "eventWalker",
      Nt = "netEvent",
      vt = "envEvent",
      Ot = "sharedTables",
      St = "inputAction",
      Mt = "frameSends",
      Ht = new Set([Yt, Nt, vt, Mt, St, Ot]),
      ct = "wasmMemory",
      st = "meshHost";

    function mt(tt, jt) {
      tt.forEachWorkerOut(((bt, qt, Kt) => {
        if ((0, dt.pe)(bt)) try {
          var Wt;
          null === (Wt = jt.worldgen) || void 0 === Wt || Wt.take(bt, Kt)
        } catch (Qt) {
          tt.crash(Bt, Qt)
        } else try {
          var Dt;
          null === (Dt = jt.mesh) || void 0 === Dt || Dt.take(bt, qt, Kt)
        } catch (Qt) {
          tt.crash(st, Qt)
        }
      }))
    }
    const et = 1048576;

    function Ut(tt, jt) {
      let bt = !1;
      const dt = () => {
        bt = !1, jt()
      };
      return () => {
        !bt && tt.cursor >= et && (bt = !0, queueMicrotask(dt))
      }
    }
    const Gt = new Set([nt, ot, Bt, st]);

    function xt(tt) {
      return Ht.has(tt.site) ? tt.error instanceof WebAssembly.RuntimeError || (0, qt.i)(tt.error) : !Gt.has(tt.site) && tt.error instanceof Error
    }
    const ht = "events",
      Zt = [],
      Pt = "debugLog",
      ut = "terrainTextures",
      gt = "sunShadowTextures",
      Xt = "joinWarm",
      Et = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      Ft = new TextDecoder;

    function yt(tt, jt) {
      const {
        site: bt,
        error: qt,
        header: Kt
      } = tt, Wt = Kt ? (0, dt.je)(Kt.lastError) : "noFrame", Dt = `CORE-${bt===nt?Wt:bt}`, Qt = null === qt || void 0 === qt ? "" : ` ${(0,Jt.j)(qt)}`, Ct = {
        site: bt,
        wasmBuild: jt.wasm,
        clientVersion: jt.client
      };
      return Kt && (Ct.status = String(Kt.status), Ct.lastError = Wt, Ct.lastErrorCode = String(Kt.lastError), Ct.lastErrorDetail = String(Kt.lastErrorDetail), Ct.errorCount = String(Kt.errorCount), Ct.frameIndex = String(Kt.frameIndex), Ct.tickIndex = String(Kt.tickIndex)), {
        code: Dt,
        message: `core ${bt}, last error ${Wt};${Qt}`,
        details: Ct
      }
    }
    class Lt {
      constructor(tt, jt, bt) {
        this.core = tt, this.memory = jt, this.handlers = bt, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: Zt,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Ct(tt, jt)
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
          return this.core.PDt(tt)
        } catch (jt) {
          return this.crash(Tt, jt), !1
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(tt, jt) {
        var bt;
        let Kt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Wt,
          net: Dt,
          worker: Qt,
          cmd: Ct
        } = this.rings, Jt = Dt.cursor, Vt = jt && !this.drawsHeld;
        let ot = dt.T.Fatal;
        const rt = Wt.cursor,
          Rt = Qt.cursor,
          zt = Ct.cursor;
        let lt, Bt = null;
        const vt = this.handlers.onSends;
        try {
          const jt = (Vt ? dt.lb.Draws : 0) | (Kt ? dt.lb.NetAll : 0) | (vt ? dt.lb.StopForSends : 0);
          ot = (0, It.h)((() => {
            let bt = this.core.frame(tt, rt, Dt.cursor, Rt, jt, zt);
            for (; bt === dt.wd && vt;) {
              var qt;
              if (lt ??= null === (qt = this.gameHost) || void 0 === qt ? void 0 : qt.takeFault(), void 0 === lt && !this.takeSends(vt)) return dt.T.Fatal;
              bt = this.core.qo()
            }
            return bt
          }))
        } catch (Xt) {
          Bt = {
            error: Xt
          }
        }
        lt ??= null === (bt = this.gameHost) || void 0 === bt ? void 0 : bt.takeFault();
        const Ot = this.stopped || null !== Bt || void 0 !== lt;
        this.rings.reset(Ot ? Wt.cursor : rt, Ot ? Qt.cursor : Rt, Ot ? Ct.cursor : zt);
        const St = null === Bt && void 0 === lt,
          Mt = St && !this.stopped && ot === dt.T.Fatal && 0 === this.core.Sp(),
          Ht = St && !Mt ? this.headerView() : null,
          ct = Mt ? {
            ...null !== (st = this.lastHeader) && void 0 !== st ? st : (0, dt.Ee)(new Uint32Array(dt.tb)),
            status: dt.T.Fatal,
            lastError: dt.R.CoreBusy,
            lastErrorDetail: 0
          } : null === Ht ? null : (0, dt.Ee)(Ht);
        var st;
        null !== ct && (this.lastHeader = ct);
        const mt = null !== ct && ot !== dt.T.Fatal,
          et = mt && null !== Ht ? Ht[dt.ub.NetInKept] : 0,
          Ut = mt && et <= Jt && et % 4 === 0 ? et : null;
        var Gt, xt;
        null !== ct && null !== Ut && ot === dt.T.Errors && (null === (Gt = (xt = this.handlers).onErrors) || void 0 === Gt || Gt.call(xt, ct));
        const ht = null === Ut ? Zt : this.readEvents(Jt);
        if (Dt.consume(Jt - (null !== Ut && void 0 !== Ut ? Ut : 0)), this.netKept = null !== Ut && void 0 !== Ut ? Ut : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Bt) return this.crash(Tt, void 0 === lt || lt instanceof qt.b ? Bt.error : lt), !1;
        if (void 0 !== lt || null === ct) return this.crashOn(Tt, lt), !1;
        if (Mt) return this.crash(nt, null), !1;
        const Pt = this.headerView()[dt.ub.FrameDraw];
        if (this.lastFrameKind = (0, pt.f)(Vt, Pt), ot === dt.T.Fatal) return this.crash(nt, null), !1;
        if (null === Ut) return this.crash(it, `the core kept ${et} of ${Jt} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const tt = this.frameEvents,
            jt = this.headerView();
          tt.ptr = jt[dt.ub.EventsPtr], tt.len = jt[dt.ub.EventsLen], tt.net = ht, tt.kind = this.lastFrameKind;
          try {
            this.eventWalker(tt)
          } catch (Xt) {
            return this.crashOn(Yt, Xt), !1
          }
          return this.handEnvEvents()
        }
        for (const dt of ht) {
          if (this.stopped) return !1;
          try {
            var ut, gt;
            null === (ut = (gt = this.handlers).onNetEvent) || void 0 === ut || ut.call(gt, dt)
          } catch (Xt) {
            return this.crashOn(Nt, Xt), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Kt of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var tt, jt;
            null === (tt = (jt = this.handlers).onReconnectGrace) || void 0 === tt || tt.call(jt, Kt)
          } catch (qt) {
            return this.crashOn(Nt, qt), !1
          }
        }
        for (const Kt of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var bt, dt;
            null === (bt = (dt = this.handlers).onEnvEvent) || void 0 === bt || bt.call(dt, Kt)
          } catch (qt) {
            return this.crashOn(vt, qt), !1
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
          const jt = this.unsentUiPrefs;
          jt && tt.writeRecord(dt.Db.UiPrefs, 0, jt.nametagCutDistance, 0, (0, dt.He)(jt)) && (this.unsentUiPrefs = null);
          const bt = this.unsentEnvPrefs;
          bt && tt.writeRecord(dt.Db.EnvPrefs, (0, dt.ne)(bt), bt.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const qt = this.unsentLookPrefs;
          qt && tt.writeRecord(dt.Db.Sensitivity, 0, qt.mouse, qt.touch, (0, Vt.j)(qt.fovPercent)) && (this.unsentLookPrefs = null);
          let Kt = 0;
          for (const {
              aux: dt,
              payload: Wt
            }
            of this.unsentOptions) {
            if (!tt.writeOptions(dt, Wt)) {
              if (tt.cursor > 0) break;
              this.optionsDropped++
            }
            Kt++
          }
          Kt > 0 && this.unsentOptions.splice(0, Kt)
        } catch (jt) {
          return this.crash(rt, jt), !1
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
      queueOptions(tt, jt) {
        return !this.isStopped && (jt.byteLength > dt.oc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: tt,
          payload: jt
        }), !0))
      }
      setChunkCap(tt) {
        return this.callCore("setChunkCap", null, (jt => jt.Rat(tt)))
      }
      shedMemory(tt) {
        const jt = this.callCore("shedMemory", null, (jt => jt.Uat(tt)));
        return 0 === jt ? null : jt
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (tt => {
          tt.Wat()
        }))
      }
      addDistanceInUse() {
        const tt = this.callCore("addDistanceInUse", null, (tt => tt.vDt()));
        return 0 === tt ? null : tt
      }
      setChunkAddDistance(tt, jt) {
        return this.callCore("setChunkAddDistance", !1, (bt => bt.rat(tt, jt)))
      }
      setGameHost(tt) {
        return this.callCore("setGameHost", !1, (jt => (jt.ZDt(tt), this.gameHost = tt, !0)))
      }
      setAntiCheatProbes(tt) {
        return this.callCore("setAntiCheatProbes", !1, (jt => jt.Tat(tt)))
      }
      setAmbientOcclusion(tt) {
        this.callCore("setAmbientOcclusion", void 0, (jt => {
          jt.Iat(tt)
        }))
      }
      setPoseLod(tt) {
        this.callCore("setPoseLod", void 0, (jt => {
          jt.Yat(tt)
        }))
      }
      setDebugLog(tt, jt) {
        this.callCore(Pt, void 0, (bt => {
          bt.Ln(tt, jt)
        }))
      }
      takeDebugLog(tt) {
        return this.callCore(Pt, [], (jt => jt.kn(tt)))
      }
      setTextureLayers(tt) {
        return this.callCore("setTextureLayers", !1, (jt => jt.Oat(tt)))
      }
      setBlockColours(tt) {
        let {
          blocks: jt,
          counts: bt,
          values: dt
        } = tt;
        return this.callCore("setBlockColours", !1, (tt => tt.mqt(jt, bt, dt)))
      }
      terrainTextureNames() {
        return this.callCore(ut, [], (tt => tt.uat()))
      }
      setTerrainTextures(tt, jt, bt, dt) {
        return this.callCore(ut, !1, (qt => qt.vat(tt, bt, jt, dt)))
      }
      setShaderPack(tt, jt, bt, dt, qt, Kt) {
        return this.callCore("setShaderPack", !1, (Wt => {
          var Dt, Qt;
          return null !== (Dt = null === (Qt = Wt.uqt) || void 0 === Qt ? void 0 : Qt.call(Wt, tt, jt, bt, dt, qt, Kt)) && void 0 !== Dt && Dt
        }))
      }
      warmBeforeJoin(tt, jt) {
        this.callCore(Xt, void 0, (bt => {
          var dt;
          null === (dt = bt.hDt) || void 0 === dt || dt.call(bt, tt, jt)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Xt, null, (tt => {
          var jt, bt;
          return null !== (jt = null === (bt = tt.Uqt) || void 0 === bt ? void 0 : bt.call(tt)) && void 0 !== jt ? jt : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(gt, null, (tt => {
          var jt, bt;
          return null !== (jt = null === (bt = tt.Gat) || void 0 === bt ? void 0 : bt.call(tt)) && void 0 !== jt ? jt : null
        }))
      }
      setSunShadowTexture(tt, jt, bt, dt, qt) {
        this.callCore(gt, void 0, (Kt => {
          var Wt;
          null === (Wt = Kt.Nat) || void 0 === Wt || Wt.call(Kt, tt, jt, bt, dt, qt)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(gt, [], (tt => {
          var jt, bt;
          return null !== (jt = null === (bt = tt.Zat) || void 0 === bt ? void 0 : bt.call(tt)) && void 0 !== jt ? jt : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(gt, null, (tt => {
          var jt, bt;
          return null !== (jt = null === (bt = tt.xat) || void 0 === bt ? void 0 : bt.call(tt)) && void 0 !== jt ? jt : null
        }))
      }
      callCore(tt, jt, bt) {
        if (this.stopped) return jt;
        try {
          return bt(this.core)
        } catch (dt) {
          return this.crash(tt, dt), jt
        }
      }
      readEvents(tt) {
        this.netOffsets.length = 0;
        const jt = this.headerView(),
          bt = jt[dt.ub.EventsPtr],
          qt = jt[dt.ub.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === qt) return Zt;
        const Kt = [],
          Wt = this.memory().buffer;
        if (bt % 4 !== 0 || bt + qt > Wt.byteLength) return this.crash(ht, `events of ${qt} bytes at ${bt} outside ${Wt.byteLength} bytes of memory`), Zt;
        const Dt = new DataView(Wt, bt, qt),
          Qt = this.rings.net,
          Ct = (jt, bt) => jt + bt <= tt ? Qt.copyWritten(jt, bt) : null;
        let Jt = 0;
        for (; Jt < qt;) {
          const tt = Jt + dt.bb,
            jt = tt <= qt ? Dt.getUint32(Jt, !0) : -1,
            Qt = jt >>> 16;
          if (jt < 0 || Qt > qt - tt) return this.crash(ht, `event record at ${Jt} overruns its ${qt} bytes`), Zt;
          const St = 65535 & jt,
            Mt = jt => Dt.getUint32(tt + 4 * jt, !0);
          if (St === dt.cb.RawMessage) {
            const tt = Qt >= dt.Uc.BYTES ? 65535 & Mt(1) : -1,
              jt = tt === dt.Uc.STRING_TYPE,
              bt = Qt === (jt ? dt.Uc.STRING_TYPE_BYTES : dt.Uc.BYTES) ? Ct(Mt(2), Mt(3)) : null,
              qt = jt && bt ? Ct(Mt(4), Mt(5)) : null;
            if (!bt || jt && !qt) return this.crash(ht, `RawMessage at ${Jt} of ${Qt} bytes names bytes outside net-in`), Zt;
            this.netOffsets.push(Jt), Kt.push({
              type: "message",
              conn: Mt(0),
              VW: tt,
              payloadKind: Mt(1) >>> 16,
              payload: bt,
              stringType: qt ? Ft.decode(qt) : null
            })
          } else if (St === dt.cb.CoreErrors) {
            var Vt, pt;
            const tt = Qt >= 4 ? Mt(0) : -1;
            if (tt < 0 || tt > dt.N.PAIRS_MAX || Qt !== 4 * (dt.N.FIXED_WORDS + dt.N.PAIR_WORDS * tt)) return this.crash(ht, `CoreErrors at ${Jt} of ${Qt} bytes`), Zt;
            const jt = [];
            for (let bt = 0; bt < tt; bt++) jt.push({
              code: Mt(1 + 2 * bt),
              detail: Mt(2 + 2 * bt)
            });
            null === (Vt = (pt = this.handlers).onCoreErrors) || void 0 === Vt || Vt.call(pt, jt, Mt(1 + 2 * tt))
          } else if (St === dt.cb.RenderReload) {
            var It, Tt;
            if (Qt !== dt.fd.BYTES) return this.crash(ht, `RenderReload at ${Jt} of ${Qt} bytes`), Zt;
            null === (It = (Tt = this.handlers).onRenderReload) || void 0 === It || It.call(Tt, Mt(0), Mt(1), Mt(2))
          } else if (St === dt.cb.JoinPreloadEnded) {
            var nt, ot;
            if (Qt !== dt.Lb.BYTES) return this.crash(ht, `JoinPreloadEnded at ${Jt} of ${Qt} bytes`), Zt;
            null === (nt = (ot = this.handlers).onJoinPreloadEnded) || void 0 === nt || nt.call(ot, {
              chunks: Mt(dt.Lb.CHUNKS),
              bytes: Mt(dt.Lb.BYTES_HELD),
              asked: Mt(dt.Lb.ASKED),
              replaced: Mt(dt.Lb.REPLACED),
              dropped: Mt(dt.Lb.DROPPED)
            })
          } else if (St === dt.cb.Images) {
            var rt, it;
            null === (rt = (it = this.handlers).onImages) || void 0 === rt || rt.call(it, new Uint8Array(Wt.slice(bt + tt, bt + tt + Qt)))
          } else if (St === dt.cb.ModelRequests)
            for (let bt = 0; bt < Qt >>> 2; bt++) {
              var Rt, zt;
              null === (Rt = (zt = this.handlers).onModelRequest) || void 0 === Rt || Rt.call(zt, Mt(bt))
            } else if (St === dt.cb.ModelTaken) {
              var lt, Bt;
              if (Qt < 4) return this.crash(ht, `ModelTaken at ${Jt} of ${Qt} bytes`), Zt;
              const tt = new Uint32Array((Qt >>> 2) - 1);
              for (let jt = 0; jt < tt.length; jt++) tt[jt] = Mt(1 + jt);
              null === (lt = (Bt = this.handlers).onModelTaken) || void 0 === lt || lt.call(Bt, Mt(0), tt)
            } else if (St === dt.cb.TerrainTexturesWanted) {
            var Yt, Nt;
            if (0 !== Qt) return this.crash(ht, `TerrainTexturesWanted at ${Jt} of ${Qt} bytes`), Zt;
            null === (Yt = (Nt = this.handlers).onTerrainTexturesWanted) || void 0 === Yt || Yt.call(Nt)
          } else if (St === dt.cb.KeepAliveDue) {
            var vt, Ot;
            if (Qt > dt.Pb) return this.crash(ht, `KeepAliveDue at ${Jt} of ${Qt} bytes`), Zt;
            null === (vt = (Ot = this.handlers).onKeepAlive) || void 0 === vt || vt.call(Ot, new Uint8Array(Wt, bt + tt, Qt).slice())
          } else if (St === dt.cb.ConnectionState) {
            if (Qt !== dt.y) return this.crash(ht, `ConnectionState at ${Jt} of ${Qt} bytes`), Zt;
            this.netOffsets.push(Jt), Kt.push({
              type: "connection",
              conn: Mt(0),
              phase: Mt(1),
              code: 0 | Mt(2)
            })
          } else if (St === dt.cb.EnvLighting || St === dt.cb.SkyImages) {
            if (Qt !== (St === dt.cb.EnvLighting ? dt.Z : dt.Dd)) return this.crash(ht, `event ${St} at ${Jt} of ${Qt} bytes`), Zt;
            this.envEvents.push({
              kind: St,
              payload: new Uint8Array(Wt.slice(bt + tt, bt + tt + Qt))
            })
          } else if (St === dt.cb.ReconnectGrace) {
            if (Qt !== dt.Fc) return this.crash(ht, `ReconnectGrace at ${Jt} of ${Qt} bytes`), Zt;
            const tt = Mt(2);
            this.graceEvents.push({
              conn: Mt(0),
              graceMs: Mt(1),
              sessionBased: 0 !== (tt & dt.Yc.SessionBased),
              replayOffer: 0 !== (tt & dt.Yc.ReplayOffer)
            })
          }
          Jt = tt + (0, dt.Ce)(Qt)
        }
        return Kt
      }
      takeSends(tt) {
        this.atSendsStop = !0;
        try {
          tt()
        } catch (jt) {
          this.crashOn(Mt, jt)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(tt) {
        this.forEachOut(zt, "net-out", dt.ub.NetOutPtr, dt.ub.NetOutLen, dt.hc, 0, ((jt, bt, qt, Kt) => {
          const Wt = (0, dt.te)(bt);
          Wt === dt.jc.Frame ? tt((0, dt.se)(bt), qt) : this.crash(zt, `net-out record at ${Kt} is kind ${Wt}, not a frame`)
        }))
      }
      forEachWorkerOut(tt) {
        this.forEachOut(lt, "worker-out", dt.ub.WorkerOutPtr, dt.ub.WorkerOutLen, dt.Qd, 4, ((jt, bt, qt, Kt) => {
          const Wt = 255 & jt,
            Dt = Wt === dt.ee.Init ? this.initOf(qt, Kt) : qt;
          null !== Dt && tt(Wt, jt >>> 8 & 16777215, Dt)
        }))
      }
      initOf(tt, jt) {
        const bt = this.memory().buffer;
        if (tt.byteLength !== dt.yb) return this.crash(lt, `worker-out Init record at ${jt} is ${tt.byteLength} bytes, not a view`), null;
        const qt = new DataView(tt.buffer, tt.byteOffset, dt.yb),
          Kt = qt.getUint32(0, !0),
          Wt = qt.getUint32(4, !0);
        return Kt + Wt > bt.byteLength ? (this.crash(lt, `worker-out Init record at ${jt} names ${Wt} bytes at ${Kt} outside ${bt.byteLength} bytes of memory`), null) : new Uint8Array(bt, Kt, Wt)
      }
      forEachOut(tt, jt, bt, qt, Kt, Wt, Dt) {
        if (!this.headerReadable()) return;
        const Qt = this.headerView(),
          Ct = Qt[bt],
          Jt = Qt[qt];
        if (0 === Jt) return;
        const Vt = this.memory().buffer;
        if (Ct % 4 !== 0 || Ct + Jt > Vt.byteLength) return void this.crash(tt, `${jt} of ${Jt} bytes at ${Ct} outside ${Vt.byteLength} bytes of memory`);
        const pt = new DataView(Vt, Ct, Jt);
        let It = 0;
        for (; It < Jt;) {
          const bt = It + Kt,
            qt = bt <= Jt ? pt.getUint32(It + Wt, !0) : -1;
          if (qt < 0 || qt > Jt - bt) return void this.crash(tt, `${jt} record at ${It} overruns its ${Jt} bytes`);
          if (Dt(pt.getUint32(It, !0), pt.getUint32(It + 4, !0), new Uint8Array(Vt, Ct + bt, qt), It), this.stopped) return;
          It = bt + (0, dt.Ce)(qt)
        }
      }
      forEachEvent(tt) {
        if (this.stopped || null === this.lastHeader) return;
        const jt = this.headerView(),
          bt = jt[dt.ub.EventsPtr],
          qt = jt[dt.ub.EventsLen];
        if (0 === qt) return;
        const Kt = this.memory().buffer;
        if (bt % 4 !== 0 || bt + qt > Kt.byteLength) return void this.crash(ht, `events of ${qt} bytes at ${bt} outside ${Kt.byteLength} bytes of memory`);
        const Wt = new DataView(Kt, bt, qt);
        let Dt = 0;
        for (; Dt < qt;) {
          const jt = Dt + dt.bb,
            bt = jt <= qt ? Wt.getUint32(Dt, !0) : -1,
            Kt = bt >>> 16;
          if (bt < 0 || Kt > qt - jt) return void this.crash(ht, `event record at ${Dt} overruns its ${qt} bytes`);
          tt(65535 & bt, Wt, jt, Kt), Dt = jt + (0, dt.Ce)(Kt)
        }
      }
      crashOn(tt, jt) {
        jt instanceof qt.b ? this.crash(ht, jt.message) : this.crash(tt, jt)
      }
      crash(tt, jt) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: tt,
          error: jt,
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
        const jt = this.loadCountWords();
        return null !== jt && (tt.chunksReceived = jt[dt.Vb.ChunksReceived], tt.chunksCancelled = this.headerView()[dt.ub.ChunksCancelled], tt.chunksStored = jt[dt.Vb.ChunksStored], tt.jobsSent = jt[dt.Vb.JobsSent], tt.jobsDone = jt[dt.Vb.JobsDone], tt.jobsInFlight = jt[dt.Vb.JobsInFlight], tt.workersLive = jt[dt.Vb.WorkersLive], tt.workersRetired = jt[dt.Vb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var tt, jt;
        const bt = null !== (tt = null === (jt = this.loadCountWords()) || void 0 === jt ? void 0 : jt[dt.Vb.ViewQueuedPrograms]) && void 0 !== tt ? tt : 0;
        return 0 === bt ? null : bt - 1
      }
      readFirstViewWait(tt, jt) {
        const bt = this.loadCountWords();
        return null === bt ? null : [bt[dt.Vb.FirstViewLinkMs], bt[dt.Vb.FirstViewTerrainMs], bt[dt.Vb.FirstViewHeldMs], bt[dt.Vb.FirstViewOtherMs], bt[dt.Vb.FirstViewGaps], bt[dt.Vb.FirstViewGapMs], tt, jt]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const tt = this.core.yn();
        if (0 === tt) return null;
        const jt = this.memory().buffer;
        return jt !== this.loadCountsBuffer && (this.loadCountsBuffer = jt, this.loadCounts = new Uint32Array(jt, tt, dt.Qb)), this.loadCounts
      }
      headerView() {
        const tt = this.memory().buffer;
        return tt !== this.headerBuffer && (this.headerBuffer = tt, this.header = new Uint32Array(tt, this.core.Sp(), dt.tb)), this.header
      }
    }
  },
  42628: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      h: () => Kt
    });
    var dt = bt(5479);
    let qt = null;

    function Kt(tt) {
      qt = {
        scanned: !1
      };
      try {
        return tt()
      } finally {
        qt = null
      }
    }

    function Wt() {
      const tt = qt;
      if (null === tt) return (0, dt.i)();
      const jt = (0, dt.i)(!tt.scanned);
      return tt.scanned = !0, jt
    }
  },
  42690: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt
    });
    const dt = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  37713: (tt, jt, bt) => {
    function dt() {
      return bt(37717)
    }

    function qt() {
      return bt(37725)
    }

    function Kt(tt) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(tt)
    }
    bt.d(jt, {
      e: () => Kt,
      g: () => dt,
      h: () => qt
    })
  },
  37717: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  37725: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);