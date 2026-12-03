export const id = 266;
export const ids = [266];
export const modules = {
  39118: (UU, uU, FU) => {
    function tU(UU, uU, FU) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, uU).getContext("2d", FU);
      const tU = document.createElement("canvas");
      return tU.width = UU, tU.height = uU, tU.getContext("2d", FU)
    }

    function aU(UU, uU) {
      return UU.getContext("2d", uU)
    }
    FU.d(uU, {
      b: () => aU,
      d: () => tU
    })
  },
  39359: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU
    });
    const tU = 1 << 20,
      aU = 1 << 21,
      gU = 1024,
      pU = 2048;

    function nU(UU, uU, FU) {
      const nU = UU + tU,
        NU = uU + gU,
        dU = FU + tU;
      return nU < 0 || nU >= aU || dU < 0 || dU >= aU || NU < 0 || NU >= pU ? -1 : (nU * aU + dU) * pU + NU
    }
  },
  39350: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU,
      d: () => pU,
      h: () => aU,
      i: () => gU,
      l: () => AU,
      o: () => dU,
      q: () => NU,
      t: () => nU
    });
    FU(4587);
    FU(39359);

    function tU(UU) {}

    function aU(UU) {}

    function gU(UU) {}

    function pU(UU) {}

    function nU(UU) {}

    function NU(UU, uU, FU) {}

    function dU(UU) {}

    function AU(UU) {}
  },
  39340: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => iU,
      h: () => eU,
      j: () => wU,
      l: () => zU,
      n: () => TU,
      o: () => ZU,
      p: () => jU,
      r: () => vU,
      s: () => qU,
      t: () => CU,
      w: () => cU,
      A: () => fU,
      E: () => PU,
      G: () => BU,
      I: () => mU,
      K: () => QU,
      N: () => IU
    });
    var tU = FU(6432),
      aU = FU(39343),
      gU = (FU(39350), FU(10));
    class pU {
      constructor(UU, uU) {
        this.memory = UU, this.access = uU, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new gU.i(0), this.f32 = new gU.e(0), this.u8 = new gU.c(0), this.dataView = new gU.h(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, gU.I)(this.memory()), this.u32 = new gU.i(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new gU.e(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new gU.c(this.buffer, this.ptr, this.capacity), this.dataView = new gU.h(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, gU.I)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(UU) {
        return !!this.fits(UU) || (this.dropped++, !1)
      }
      fits(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const FU = uU + UU;
        return FU <= this.capacity || FU <= tU.Gc && 0 !== this.access.reserve(FU) && (this.refresh(), FU <= this.capacity)
      }
      consume(UU) {
        const uU = this.cursor - UU;
        uU > 0 && UU > 0 && (this.ensureViews(), this.u8.copyWithin(0, UU, this.cursor)), this.cursor = uU > 0 ? uU : 0
      }
      writeRecord(UU, uU, FU, aU, gU) {
        if (!this.room(tU.tb)) return !1;
        const pU = this.cursor >>> 2;
        return this.u32[pU] = 65535 & UU | (65535 & uU) << 16, this.f32[pU + 1] = FU, this.f32[pU + 2] = aU, this.u32[pU + 3] = gU >>> 0, this.cursor += tU.tb, !0
      }
      writeOptions(UU, uU) {
        const FU = uU.byteLength,
          aU = tU.tb + (0, tU.we)(FU);
        if (!this.fits(aU)) return !1;
        const gU = this.cursor,
          pU = gU >>> 2;
        this.u32[pU] = tU.wb.Options, this.u32[pU + 1] = FU, this.u32[pU + 2] = 0, this.u32[pU + 3] = UU >>> 0;
        const nU = gU + tU.tb;
        return this.u8.set(uU, nU), this.u8.fill(0, nU + FU, gU + aU), this.cursor += aU, !0
      }
      writeWorkerRecord(UU, uU, FU, aU, gU, pU) {
        const nU = pU.byteLength,
          NU = tU.Md + (0, tU.we)(nU);
        if (nU > tU.Jd) return this.dropped++, !1;
        if (!this.room(NU)) return !1;
        const dU = this.cursor,
          AU = dU >>> 2;
        this.u32[AU] = UU >>> 0, this.u32[AU + 1] = 65535 & uU | (65535 & FU) << 16, this.u32[AU + 2] = aU >>> 0, this.u32[AU + 3] = gU >>> 0, this.u32[AU + 4] = nU;
        const oU = dU + tU.Md;
        return this.u8.set(pU, oU), this.u8.fill(0, oU + nU, dU + NU), this.cursor += NU, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(UU, uU) {
        return this.writeNet(tU.bc.Frame, UU, uU)
      }
      writeOpen(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(tU.bc.Open, UU, NU(uU))
      }
      writeClose(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(tU.bc.Close, UU, NU(uU))
      }
      writeNet(UU, uU, FU) {
        const aU = FU.byteLength,
          gU = tU.Zb + (0, tU.we)(aU);
        if (aU > tU.Wb) return this.dropped++, !1;
        if (!this.room(gU)) return !1;
        const pU = this.cursor;
        this.u32[pU >>> 2] = aU, this.u32[1 + (pU >>> 2)] = (0, tU.qe)(UU, uU);
        const nU = pU + tU.Zb;
        return this.u8.set(FU, nU), this.u8.fill(0, nU + aU, pU + gU), this.cursor += gU, !0
      }
      co(UU, uU, FU) {
        const aU = tU.t + (0, tU.we)(FU);
        if (!this.room(aU)) return -1;
        const gU = this.cursor;
        this.u32[gU >>> 2] = 65535 & UU | (65535 & uU) << 16, this.u32[1 + (gU >>> 2)] = FU;
        const pU = gU + tU.t;
        return this.u8.fill(0, pU, gU + aU), this.cursor += aU, pU
      }
      growForCmd(UU) {
        return this.fits(tU.t + (0, tU.we)(UU), 0)
      }
      writeCmd(UU, uU, FU) {
        const tU = this.co(UU, uU, FU.byteLength);
        return !(tU < 0) && (this.u8.set(FU, tU), !0)
      }
      copyWritten(UU, uU) {
        return this.ensureViews(), this.u8.slice(UU, UU + uU)
      }
    }
    const nU = new gU.c(0);

    function NU(UU) {
      if (0 === UU) return nU;
      const uU = new gU.c(tU.Yb);
      for (let FU = 0; FU < tU.Yb; FU++) uU[FU] = UU >>> 8 * FU & 255;
      return uU
    }
    class dU {
      constructor(UU, uU) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new pU(uU, {
          ptr: () => UU.sW(),
          capacity: () => UU.YpU(),
          reserve: uU => UU.snU(uU)
        }), this.net = new pU(uU, {
          ptr: () => UU.nnU(),
          capacity: () => UU.pnU(),
          reserve: uU => UU.GnU(uU)
        }), this.worker = new pU(uU, {
          ptr: () => UU.VnU(),
          capacity: () => UU.YnU(),
          reserve: uU => UU.PnU(uU)
        }), this.cmd = new pU(uU, {
          ptr: () => UU.ZpU(),
          capacity: () => UU.JpU(),
          reserve: uU => UU.SpU(uU)
        })
      }
      reset(UU, uU, FU) {
        this.input.consume(UU), this.worker.consume(uU), this.cmd.consume(FU)
      }
    }
    var AU = FU(4791),
      oU = FU(39028),
      WU = FU(3855),
      KU = FU(6425),
      xU = FU(39362);
    const LU = 1 << 24,
      eU = "coreFrame",
      bU = "fatalStatus",
      qU = "otherCall",
      CU = "coreRings",
      vU = "netIn",
      iU = "abi",
      sU = "netOut",
      GU = "workerOut",
      PU = "worldgenHost",
      hU = "eventWalker",
      EU = "netEvent",
      yU = "envEvent",
      cU = "sharedTables",
      zU = "inputAction",
      JU = "frameSends",
      SU = new Set([hU, EU, yU, JU, zU, cU]),
      ZU = "wasmMemory",
      jU = "meshHost";

    function QU(UU, uU) {
      UU.forEachWorkerOut(((FU, aU, gU) => {
        if ((0, tU.ke)(FU)) try {
          var pU;
          null === (pU = uU.worldgen) || void 0 === pU || pU.take(FU, gU)
        } catch (NU) {
          UU.crash(PU, NU)
        } else try {
          var nU;
          null === (nU = uU.mesh) || void 0 === nU || nU.take(FU, aU, gU)
        } catch (NU) {
          UU.crash(jU, NU)
        }
      }))
    }
    const rU = 1048576;

    function IU(UU, uU) {
      let FU = !1;
      const tU = () => {
        FU = !1, uU()
      };
      return () => {
        !FU && UU.cursor >= rU && (FU = !0, queueMicrotask(tU))
      }
    }
    const kU = new Set([bU, qU, PU, jU]);

    function BU(UU) {
      return SU.has(UU.site) ? UU.error instanceof WebAssembly.RuntimeError || (0, aU.l)(UU.error) : !kU.has(UU.site) && UU.error instanceof Error
    }
    const MU = "events",
      XU = [],
      RU = "debugLog",
      fU = "terrainTextures",
      lU = "sunShadowTextures",
      OU = "joinWarm",
      TU = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      HU = new TextDecoder;

    function mU(UU, uU) {
      const {
        site: FU,
        error: aU,
        header: gU
      } = UU, pU = gU ? (0, tU.fe)(gU.lastError) : "noFrame", nU = `CORE-${FU===bU?pU:FU}`, NU = null === aU || void 0 === aU ? "" : ` ${(0,oU.m)(aU)}`, dU = {
        site: FU,
        wasmBuild: uU.wasm,
        clientVersion: uU.client
      };
      return gU && (dU.status = String(gU.status), dU.lastError = pU, dU.lastErrorCode = String(gU.lastError), dU.lastErrorDetail = String(gU.lastErrorDetail), dU.errorCount = String(gU.errorCount), dU.frameIndex = String(gU.frameIndex), dU.tickIndex = String(gU.tickIndex)), {
        code: nU,
        message: `core ${FU}, last error ${pU};${NU}`,
        details: dU
      }
    }
    class wU {
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = UU, this.memory = uU, this.handlers = FU, this.webGpu = tU, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: XU,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new dU(UU, uU)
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
      framePaces(UU) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.HpU(UU)
        } catch (uU) {
          return this.crash(eU, uU), !1
        }
      }
      renderMid(UU) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return tU.Rb.Refused;
        try {
          return this.core.xb(UU, this.rings.input.cursor)
        } catch (uU) {
          return this.crash(eU, uU), tU.Rb.Refused
        }
      }
      midRefusal(UU) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.gnU) return LU;
        try {
          return this.core.gnU(UU)
        } catch (uU) {
          return this.crash(eU, uU), LU
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(UU, uU) {
        var FU;
        let gU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: pU,
          net: nU,
          worker: NU,
          cmd: dU
        } = this.rings, AU = nU.cursor, oU = uU && !this.drawsHeld;
        let WU = tU.M.Fatal;
        const LU = pU.cursor,
          qU = NU.cursor,
          CU = dU.cursor;
        let iU, sU = null;
        const GU = this.handlers.onSends;
        try {
          const uU = (oU ? tU.ab.Draws : 0) | (gU ? tU.ab.NetAll : 0) | (GU ? tU.ab.StopForSends : 0);
          WU = (0, xU.e)((() => {
            let FU = this.core.frame(UU, LU, nU.cursor, qU, uU, CU);
            for (; FU === tU.nd && GU;) {
              var aU;
              if (iU ??= null === (aU = this.gameHost) || void 0 === aU ? void 0 : aU.takeFault(), void 0 === iU && !this.takeSends(GU)) return tU.M.Fatal;
              FU = this.core.sb()
            }
            return FU
          }))
        } catch (fU) {
          sU = {
            error: fU
          }
        }
        iU ??= null === (FU = this.gameHost) || void 0 === FU ? void 0 : FU.takeFault();
        const PU = this.stopped || null !== sU || void 0 !== iU;
        this.rings.reset(PU ? pU.cursor : LU, PU ? NU.cursor : qU, PU ? dU.cursor : CU);
        const yU = null === sU && void 0 === iU,
          cU = yU && !this.stopped && WU === tU.M.Fatal && 0 === this.core.TK(),
          zU = yU && !cU ? this.headerView() : null,
          JU = cU ? {
            ...null !== (SU = this.lastHeader) && void 0 !== SU ? SU : (0, tU.Ae)(new Uint32Array(tU.gb)),
            status: tU.M.Fatal,
            lastError: tU.J.CoreBusy,
            lastErrorDetail: 0
          } : null === zU ? null : (0, tU.Ae)(zU);
        var SU;
        null !== JU && (this.lastHeader = JU);
        const ZU = null !== JU && WU !== tU.M.Fatal,
          jU = ZU && null !== zU ? zU[tU.kb.NetInKept] : 0,
          QU = ZU && jU <= AU && jU % 4 === 0 ? jU : null;
        var rU, IU;
        null !== JU && null !== QU && WU === tU.M.Errors && (null === (rU = (IU = this.handlers).onErrors) || void 0 === rU || rU.call(IU, JU));
        const kU = null === QU ? XU : this.readEvents(AU);
        if (nU.consume(AU - (null !== QU && void 0 !== QU ? QU : 0)), this.netKept = null !== QU && void 0 !== QU ? QU : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== sU) return this.crash(eU, void 0 === iU || iU instanceof aU.b ? sU.error : iU), !1;
        if (void 0 !== iU || null === JU) return this.crashOn(eU, iU), !1;
        if (cU) return this.crash(bU, null), !1;
        const BU = this.headerView()[tU.kb.FrameDraw];
        if (this.lastFrameKind = (0, KU.e)(oU, BU), WU === tU.M.Fatal) return this.crash(bU, null), !1;
        if (null === QU) return this.crash(vU, `the core kept ${jU} of ${AU} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const UU = this.frameEvents,
            uU = this.headerView();
          UU.ptr = uU[tU.kb.EventsPtr], UU.len = uU[tU.kb.EventsLen], UU.net = kU, UU.kind = this.lastFrameKind;
          try {
            this.eventWalker(UU)
          } catch (fU) {
            return this.crashOn(hU, fU), !1
          }
          return this.handEnvEvents()
        }
        for (const tU of kU) {
          if (this.stopped) return !1;
          try {
            var MU, RU;
            null === (MU = (RU = this.handlers).onNetEvent) || void 0 === MU || MU.call(RU, tU)
          } catch (fU) {
            return this.crashOn(EU, fU), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const gU of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var UU, uU;
            null === (UU = (uU = this.handlers).onReconnectGrace) || void 0 === UU || UU.call(uU, gU)
          } catch (aU) {
            return this.crashOn(EU, aU), !1
          }
        }
        for (const gU of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var FU, tU;
            null === (FU = (tU = this.handlers).onEnvEvent) || void 0 === FU || FU.call(tU, gU)
          } catch (aU) {
            return this.crashOn(yU, aU), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(UU) {
        this.eventWalker = UU
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: UU
        } = this.rings;
        try {
          const uU = this.unsentUiPrefs;
          uU && UU.writeRecord(tU.wb.UiPrefs, 0, uU.nametagCutDistance, 0, (0, tU.Ee)(uU)) && (this.unsentUiPrefs = null);
          const FU = this.unsentEnvPrefs;
          FU && UU.writeRecord(tU.wb.EnvPrefs, (0, tU.je)(FU), FU.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const aU = this.unsentLookPrefs;
          aU && UU.writeRecord(tU.wb.Sensitivity, 0, aU.mouse, aU.touch, (0, WU.l)(aU.fovPercent)) && (this.unsentLookPrefs = null);
          let gU = 0;
          for (const {
              aux: tU,
              payload: pU
            }
            of this.unsentOptions) {
            if (!UU.writeOptions(tU, pU)) {
              if (UU.cursor > 0) break;
              this.optionsDropped++
            }
            gU++
          }
          gU > 0 && this.unsentOptions.splice(0, gU)
        } catch (uU) {
          return this.crash(CU, uU), !1
        }
        return !0
      }
      setHoldDraws(UU) {
        this.drawsHeld = UU
      }
      setUiPrefs(UU) {
        this.unsentUiPrefs = {
          ...UU
        }
      }
      setEnvPrefs(UU) {
        this.unsentEnvPrefs = {
          ...UU
        }
      }
      setLookPrefs(UU) {
        this.unsentLookPrefs = {
          ...UU
        }
      }
      queueOptions(UU, uU) {
        return !this.isStopped && (uU.byteLength > tU.ec.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: UU,
          payload: uU
        }), !0))
      }
      setChunkCap(UU) {
        return this.callCore("setChunkCap", null, (uU => uU.ZnU(UU)))
      }
      shedMemory(UU) {
        const uU = this.callCore("shedMemory", null, (uU => uU.fnU(UU)));
        return 0 === uU ? null : uU
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (UU => {
          UU.LnU()
        }))
      }
      addDistanceInUse() {
        const UU = this.callCore("addDistanceInUse", null, (UU => UU.GpU()));
        return 0 === UU ? null : UU
      }
      setChunkAddDistance(UU, uU) {
        return this.callCore("setChunkAddDistance", !1, (FU => FU.SnU(UU, uU)))
      }
      setGameHost(UU) {
        return this.callCore("setGameHost", !1, (uU => (uU.TpU(UU), this.gameHost = UU, !0)))
      }
      setAntiCheatProbes(UU) {
        return this.callCore("setAntiCheatProbes", !1, (uU => uU.znU(UU)))
      }
      setAmbientOcclusion(UU) {
        this.callCore("setAmbientOcclusion", void 0, (uU => {
          uU.cnU(UU)
        }))
      }
      setPoseLod(UU) {
        this.callCore("setPoseLod", void 0, (uU => {
          uU.InU(UU)
        }))
      }
      setDebugLog(UU, uU) {
        this.callCore(RU, void 0, (FU => {
          FU.eb(UU, uU)
        }))
      }
      takeDebugLog(UU) {
        return this.callCore(RU, [], (uU => uU.bb(UU)))
      }
      setTextureLayers(UU) {
        return this.callCore("setTextureLayers", !1, (uU => uU.RnU(UU)))
      }
      setBlockColours(UU) {
        let {
          blocks: uU,
          counts: FU,
          values: tU
        } = UU;
        return this.callCore("setBlockColours", !1, (UU => UU.fgU(uU, FU, tU)))
      }
      terrainTextureNames() {
        return this.callCore(fU, [], (UU => UU.wnU()))
      }
      setTerrainTextures(UU, uU, FU, tU) {
        return this.callCore(fU, !1, (aU => aU.XnU(UU, FU, uU, tU)))
      }
      setShaderPack(UU, uU, FU, tU, aU, gU) {
        return this.callCore("setShaderPack", !1, (pU => {
          var nU, NU;
          return null !== (nU = null === (NU = pU.BnU) || void 0 === NU ? void 0 : NU.call(pU, UU, uU, FU, tU, aU, gU)) && void 0 !== nU && nU
        }))
      }
      warmBeforeJoin(UU, uU) {
        uU !== TU.Joined && (0, AU.e)(this.webGpu) || this.callCore(OU, void 0, (FU => {
          var tU;
          null === (tU = FU.OpU) || void 0 === tU || tU.call(FU, UU, uU)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(OU, null, (UU => {
          var uU, FU;
          return null !== (uU = null === (FU = UU.OgU) || void 0 === FU ? void 0 : FU.call(UU)) && void 0 !== uU ? uU : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(lU, null, (UU => {
          var uU, FU;
          return null !== (uU = null === (FU = UU.lnU) || void 0 === FU ? void 0 : FU.call(UU)) && void 0 !== uU ? uU : null
        }))
      }
      setSunShadowTexture(UU, uU, FU, tU, aU) {
        this.callCore(lU, void 0, (gU => {
          var pU;
          null === (pU = gU.MnU) || void 0 === pU || pU.call(gU, UU, uU, FU, tU, aU)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(lU, [], (UU => {
          var uU, FU;
          return null !== (uU = null === (FU = UU.HnU) || void 0 === FU ? void 0 : FU.call(UU)) && void 0 !== uU ? uU : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(lU, null, (UU => {
          var uU, FU;
          return null !== (uU = null === (FU = UU.TnU) || void 0 === FU ? void 0 : FU.call(UU)) && void 0 !== uU ? uU : null
        }))
      }
      callCore(UU, uU, FU) {
        if (this.stopped) return uU;
        try {
          return FU(this.core)
        } catch (tU) {
          return this.crash(UU, tU), uU
        }
      }
      readEvents(UU) {
        this.netOffsets.length = 0;
        const uU = this.headerView(),
          FU = uU[tU.kb.EventsPtr],
          aU = uU[tU.kb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === aU) return XU;
        const gU = [],
          pU = this.memory().buffer;
        if (FU % 4 !== 0 || FU + aU > pU.byteLength) return this.crash(MU, `events of ${aU} bytes at ${FU} outside ${pU.byteLength} bytes of memory`), XU;
        const nU = new DataView(pU, FU, aU),
          NU = this.rings.net,
          dU = (uU, FU) => uU + FU <= UU ? NU.copyWritten(uU, FU) : null;
        let AU = 0;
        for (; AU < aU;) {
          const UU = AU + tU.W,
            uU = UU <= aU ? nU.getUint32(AU, !0) : -1,
            NU = uU >>> 16;
          if (uU < 0 || NU > aU - UU) return this.crash(MU, `event record at ${AU} overruns its ${aU} bytes`), XU;
          const yU = 65535 & uU,
            cU = uU => nU.getUint32(UU + 4 * uU, !0);
          if (yU === tU.X.RawMessage) {
            const UU = NU >= tU.Kc.BYTES ? 65535 & cU(1) : -1,
              uU = UU === tU.Kc.STRING_TYPE,
              FU = NU === (uU ? tU.Kc.STRING_TYPE_BYTES : tU.Kc.BYTES) ? dU(cU(2), cU(3)) : null,
              aU = uU && FU ? dU(cU(4), cU(5)) : null;
            if (!FU || uU && !aU) return this.crash(MU, `RawMessage at ${AU} of ${NU} bytes names bytes outside net-in`), XU;
            this.netOffsets.push(AU), gU.push({
              type: "message",
              conn: cU(0),
              QN: UU,
              payloadKind: cU(1) >>> 16,
              payload: FU,
              stringType: aU ? HU.decode(aU) : null
            })
          } else if (yU === tU.X.CoreErrors) {
            var oU, WU;
            const UU = NU >= 4 ? cU(0) : -1;
            if (UU < 0 || UU > tU.G.PAIRS_MAX || NU !== 4 * (tU.G.FIXED_WORDS + tU.G.PAIR_WORDS * UU)) return this.crash(MU, `CoreErrors at ${AU} of ${NU} bytes`), XU;
            const uU = [];
            for (let FU = 0; FU < UU; FU++) uU.push({
              code: cU(1 + 2 * FU),
              detail: cU(2 + 2 * FU)
            });
            null === (oU = (WU = this.handlers).onCoreErrors) || void 0 === oU || oU.call(WU, uU, cU(1 + 2 * UU))
          } else if (yU === tU.X.RenderReload) {
            var KU, xU;
            if (NU !== tU._c.BYTES) return this.crash(MU, `RenderReload at ${AU} of ${NU} bytes`), XU;
            null === (KU = (xU = this.handlers).onRenderReload) || void 0 === KU || KU.call(xU, cU(0), cU(1), cU(2))
          } else if (yU === tU.X.JoinPreloadEnded) {
            var LU, eU;
            if (NU !== tU.Bb.BYTES) return this.crash(MU, `JoinPreloadEnded at ${AU} of ${NU} bytes`), XU;
            null === (LU = (eU = this.handlers).onJoinPreloadEnded) || void 0 === LU || LU.call(eU, {
              chunks: cU(tU.Bb.CHUNKS),
              bytes: cU(tU.Bb.BYTES_HELD),
              asked: cU(tU.Bb.ASKED),
              replaced: cU(tU.Bb.REPLACED),
              dropped: cU(tU.Bb.DROPPED)
            })
          } else if (yU === tU.X.Images) {
            var bU, qU;
            null === (bU = (qU = this.handlers).onImages) || void 0 === bU || bU.call(qU, new Uint8Array(pU.slice(FU + UU, FU + UU + NU)))
          } else if (yU === tU.X.ModelRequests)
            for (let FU = 0; FU < NU >>> 2; FU++) {
              var CU, vU;
              null === (CU = (vU = this.handlers).onModelRequest) || void 0 === CU || CU.call(vU, cU(FU))
            } else if (yU === tU.X.ModelTaken) {
              var iU, sU;
              if (NU < 4) return this.crash(MU, `ModelTaken at ${AU} of ${NU} bytes`), XU;
              const UU = new Uint32Array((NU >>> 2) - 1);
              for (let uU = 0; uU < UU.length; uU++) UU[uU] = cU(1 + uU);
              null === (iU = (sU = this.handlers).onModelTaken) || void 0 === iU || iU.call(sU, cU(0), UU)
            } else if (yU === tU.X.TerrainTexturesWanted) {
            var GU, PU;
            if (0 !== NU) return this.crash(MU, `TerrainTexturesWanted at ${AU} of ${NU} bytes`), XU;
            null === (GU = (PU = this.handlers).onTerrainTexturesWanted) || void 0 === GU || GU.call(PU)
          } else if (yU === tU.X.KeepAliveDue) {
            var hU, EU;
            if (NU > tU.Cb) return this.crash(MU, `KeepAliveDue at ${AU} of ${NU} bytes`), XU;
            null === (hU = (EU = this.handlers).onKeepAlive) || void 0 === hU || hU.call(EU, new Uint8Array(pU, FU + UU, NU).slice())
          } else if (yU === tU.X.ConnectionState) {
            if (NU !== tU.x) return this.crash(MU, `ConnectionState at ${AU} of ${NU} bytes`), XU;
            this.netOffsets.push(AU), gU.push({
              type: "connection",
              conn: cU(0),
              phase: cU(1),
              code: 0 | cU(2)
            })
          } else if (yU === tU.X.EnvLighting || yU === tU.X.SkyImages) {
            if (NU !== (yU === tU.X.EnvLighting ? tU.S : tU.sd)) return this.crash(MU, `event ${yU} at ${AU} of ${NU} bytes`), XU;
            this.envEvents.push({
              kind: yU,
              payload: new Uint8Array(pU.slice(FU + UU, FU + UU + NU))
            })
          } else if (yU === tU.X.ReconnectGrace) {
            if (NU !== tU.sc) return this.crash(MU, `ReconnectGrace at ${AU} of ${NU} bytes`), XU;
            const UU = cU(2);
            this.graceEvents.push({
              conn: cU(0),
              graceMs: cU(1),
              sessionBased: 0 !== (UU & tU.Oc.SessionBased),
              replayOffer: 0 !== (UU & tU.Oc.ReplayOffer)
            })
          }
          AU = UU + (0, tU.we)(NU)
        }
        return gU
      }
      takeSends(UU) {
        this.atSendsStop = !0;
        try {
          UU()
        } catch (uU) {
          this.crashOn(JU, uU)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(UU) {
        this.forEachOut(sU, "net-out", tU.kb.NetOutPtr, tU.kb.NetOutLen, tU.Zb, 0, ((uU, FU, aU, gU) => {
          const pU = (0, tU.oe)(FU);
          pU === tU.bc.Frame ? UU((0, tU.me)(FU), aU) : this.crash(sU, `net-out record at ${gU} is kind ${pU}, not a frame`)
        }))
      }
      forEachWorkerOut(UU) {
        this.forEachOut(GU, "worker-out", tU.kb.WorkerOutPtr, tU.kb.WorkerOutLen, tU.Id, 4, ((uU, FU, aU, gU) => {
          const pU = 255 & uU,
            nU = pU === tU.Zd.Init ? this.initOf(aU, gU) : aU;
          null !== nU && UU(pU, uU >>> 8 & 16777215, nU)
        }))
      }
      initOf(UU, uU) {
        const FU = this.memory().buffer;
        if (UU.byteLength !== tU.ob) return this.crash(GU, `worker-out Init record at ${uU} is ${UU.byteLength} bytes, not a view`), null;
        const aU = new DataView(UU.buffer, UU.byteOffset, tU.ob),
          gU = aU.getUint32(0, !0),
          pU = aU.getUint32(4, !0);
        return gU + pU > FU.byteLength ? (this.crash(GU, `worker-out Init record at ${uU} names ${pU} bytes at ${gU} outside ${FU.byteLength} bytes of memory`), null) : new Uint8Array(FU, gU, pU)
      }
      forEachOut(UU, uU, FU, aU, gU, pU, nU) {
        if (!this.headerReadable()) return;
        const NU = this.headerView(),
          dU = NU[FU],
          AU = NU[aU];
        if (0 === AU) return;
        const oU = this.memory().buffer;
        if (dU % 4 !== 0 || dU + AU > oU.byteLength) return void this.crash(UU, `${uU} of ${AU} bytes at ${dU} outside ${oU.byteLength} bytes of memory`);
        const WU = new DataView(oU, dU, AU);
        let KU = 0;
        for (; KU < AU;) {
          const FU = KU + gU,
            aU = FU <= AU ? WU.getUint32(KU + pU, !0) : -1;
          if (aU < 0 || aU > AU - FU) return void this.crash(UU, `${uU} record at ${KU} overruns its ${AU} bytes`);
          if (nU(WU.getUint32(KU, !0), WU.getUint32(KU + 4, !0), new Uint8Array(oU, dU + FU, aU), KU), this.stopped) return;
          KU = FU + (0, tU.we)(aU)
        }
      }
      forEachEvent(UU) {
        if (this.stopped || null === this.lastHeader) return;
        const uU = this.headerView(),
          FU = uU[tU.kb.EventsPtr],
          aU = uU[tU.kb.EventsLen];
        if (0 === aU) return;
        const gU = this.memory().buffer;
        if (FU % 4 !== 0 || FU + aU > gU.byteLength) return void this.crash(MU, `events of ${aU} bytes at ${FU} outside ${gU.byteLength} bytes of memory`);
        const pU = new DataView(gU, FU, aU);
        let nU = 0;
        for (; nU < aU;) {
          const uU = nU + tU.W,
            FU = uU <= aU ? pU.getUint32(nU, !0) : -1,
            gU = FU >>> 16;
          if (FU < 0 || gU > aU - uU) return void this.crash(MU, `event record at ${nU} overruns its ${aU} bytes`);
          UU(65535 & FU, pU, uU, gU), nU = uU + (0, tU.we)(gU)
        }
      }
      crashOn(UU, uU) {
        uU instanceof aU.b ? this.crash(MU, uU.message) : this.crash(UU, uU)
      }
      crash(UU, uU) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: UU,
          error: uU,
          header: this.lastHeader
        }))
      }
      headerWord(UU) {
        return this.headerReadable() ? this.headerView()[UU] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(UU) {
        const uU = this.loadCountWords();
        return null !== uU && (UU.chunksReceived = uU[tU.Pb.ChunksReceived], UU.chunksCancelled = this.headerView()[tU.kb.ChunksCancelled], UU.chunksStored = uU[tU.Pb.ChunksStored], UU.jobsSent = uU[tU.Pb.JobsSent], UU.jobsDone = uU[tU.Pb.JobsDone], UU.jobsInFlight = uU[tU.Pb.JobsInFlight], UU.workersLive = uU[tU.Pb.WorkersLive], UU.workersRetired = uU[tU.Pb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var UU, uU;
        const FU = null !== (UU = null === (uU = this.loadCountWords()) || void 0 === uU ? void 0 : uU[tU.Pb.ViewQueuedPrograms]) && void 0 !== UU ? UU : 0;
        return 0 === FU ? null : FU - 1
      }
      readFirstViewWait(UU, uU) {
        const FU = this.loadCountWords();
        return null === FU ? null : [FU[tU.Pb.FirstViewLinkMs], FU[tU.Pb.FirstViewTerrainMs], FU[tU.Pb.FirstViewHeldMs], FU[tU.Pb.FirstViewOtherMs], FU[tU.Pb.FirstViewGaps], FU[tU.Pb.FirstViewGapMs], UU, uU]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const UU = this.core.Lb();
        if (0 === UU) return null;
        const uU = this.memory().buffer;
        return uU !== this.loadCountsBuffer && (this.loadCountsBuffer = uU, this.loadCounts = new Uint32Array(uU, UU, tU.Eb)), this.loadCounts
      }
      headerView() {
        const UU = this.memory().buffer;
        return UU !== this.headerBuffer && (this.headerBuffer = UU, this.header = new Uint32Array(UU, this.core.TK(), tU.gb)), this.header
      }
    }
  },
  39362: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      e: () => gU
    });
    var tU = FU(6279);
    let aU = null;

    function gU(UU) {
      aU = {
        scanned: !1
      };
      try {
        return UU()
      } finally {
        aU = null
      }
    }

    function pU() {
      const UU = aU;
      if (null === UU) return (0, tU.f)();
      const uU = (0, tU.f)(!UU.scanned);
      return UU.scanned = !0, uU
    }
  },
  39453: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39217: (UU, uU, FU) => {
    function tU() {
      return FU(39222)
    }

    function aU() {
      return FU(39226)
    }

    function gU(UU) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(UU)
    }
    FU.d(uU, {
      b: () => gU,
      f: () => tU,
      g: () => aU
    })
  },
  39028: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      g: () => dU,
      j: () => pU,
      m: () => oU
    });
    var tU = FU(39012),
      aU = FU(10);
    const gU = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function pU(UU) {
      if (UU instanceof WebAssembly.RuntimeError) return !0;
      const uU = UU instanceof Error ? UU.stack : void 0;
      return "string" === typeof uU && gU.test(uU)
    }

    function nU(UU, uU, FU) {
      var aU;
      const pU = UU instanceof Error ? UU.name : "thrown",
        nU = (UU instanceof Error && null !== (aU = UU.stack) && void 0 !== aU ? aU : "").split("\n").filter((UU => gU.test(UU))).slice(0, 8).map((UU => UU.trim())),
        NU = null === uU ? "wasm memory unknown" : `wasm memory ${Math.round(uU/2**20)} MB`,
        dU = null === FU.panic ? "" : `, panic: ${(0,tU.g)(FU.panic)}`,
        AU = `${pU}: ${UU instanceof Error?UU.message:String(UU)}`;
      return `${(0,tU.k)(FU.kind,FU.refusedBytes)} ${AU} (${NU})${dU}${nU.length>0?` | ${nU.join(" < ")}`:""}`
    }
    const NU = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function dU(UU) {
      var uU;
      let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(UU instanceof Error) || !NU.test(UU.message)) return {};
      if (!("detached" in FU)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, aU.P)(null === (uU = (0, aU.L)(FU, "detached")) || void 0 === uU ? void 0 : uU.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const AU = 500;

    function oU(UU) {
      let uU = "[object Object]";
      try {
        uU = String(UU)
      } catch {}
      if ("[object Object]" !== uU) return uU;
      try {
        var FU, tU;
        return null !== (FU = null === (tU = JSON.stringify(UU)) || void 0 === tU ? void 0 : tU.slice(0, AU)) && void 0 !== FU ? FU : uU
      } catch {
        return uU
      }
    }
  },
  39222: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39226: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  },
  39012: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU,
      e: () => gU,
      g: () => NU,
      h: () => pU,
      k: () => aU
    });
    const tU = /^alloc_failed (\d+) bytes$/;

    function aU(UU, uU) {
      return gU(UU, uU) ? `trap=alloc_failed ${uU} bytes` : `trap=${UU}`
    }

    function gU(UU, uU) {
      return "unreachable" === UU && uU > 0
    }

    function pU(UU, uU, FU) {
      const tU = function(UU) {
        return UU instanceof WebAssembly.RuntimeError ? /unreachable/i.test(UU.message) ? "unreachable" : /out of bounds/i.test(UU.message) ? "out_of_bounds" : "runtime_error" : (UU instanceof RangeError || UU instanceof Error && "InternalError" === UU.name) && /call stack|recursion/i.test(UU.message) ? "stack_overflow" : "js_error"
      }(UU);
      if ("unreachable" !== tU) return {
        kind: tU,
        panic: null,
        refusedBytes: 0
      };
      const aU = uU(),
        gU = FU();
      return {
        kind: tU,
        panic: gU > 0 ? null : aU,
        refusedBytes: gU
      }
    }
    const nU = 300;

    function NU(UU) {
      return UU.replace(/\s*\n\s*/g, " / ").slice(0, nU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);