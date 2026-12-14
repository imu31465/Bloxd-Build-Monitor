export const id = 285;
export const ids = [285];
export const modules = {
  39625: (TT, wT, NT) => {
    function dT(TT, wT, NT) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(TT, wT).getContext("2d", NT);
      const dT = document.createElement("canvas");
      return dT.width = TT, dT.height = wT, dT.getContext("2d", NT)
    }

    function yT(TT, wT) {
      return TT.getContext("2d", wT)
    }
    NT.d(wT, {
      b: () => yT,
      c: () => dT
    })
  },
  39877: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT
    });
    const dT = 1 << 20,
      yT = 1 << 21,
      rT = 1024,
      xT = 2048;

    function YT(TT, wT, NT) {
      const YT = TT + dT,
        GT = wT + rT,
        oT = NT + dT;
      return YT < 0 || YT >= yT || oT < 0 || oT >= yT || GT < 0 || GT >= xT ? -1 : (YT * yT + oT) * xT + GT
    }
  },
  39871: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT,
      i: () => xT,
      m: () => yT,
      n: () => rT,
      r: () => VT,
      t: () => oT,
      x: () => GT,
      A: () => YT
    });
    NT(5370);
    NT(39877);

    function dT(TT) {}

    function yT(TT) {}

    function rT(TT) {}

    function xT(TT) {}

    function YT(TT) {}

    function GT(TT, wT, NT) {}

    function oT(TT) {}

    function VT(TT) {}
  },
  39858: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => uT,
      f: () => RT,
      h: () => tT,
      l: () => eT,
      n: () => CT,
      p: () => iT,
      s: () => cT,
      t: () => MT,
      v: () => AT,
      w: () => DT,
      z: () => gT,
      D: () => nT,
      H: () => XT,
      I: () => zT,
      M: () => IT,
      N: () => KT,
      Q: () => PT
    });
    var dT = NT(7249),
      yT = NT(39863),
      rT = (NT(39871), NT(13));
    class xT {
      constructor(TT, wT) {
        this.memory = TT, this.access = wT, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new rT.m(0), this.f32 = new rT.e(0), this.u8 = new rT.c(0), this.dataView = new rT.i(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, rT.E)(this.memory()), this.u32 = new rT.m(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new rT.e(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new rT.c(this.buffer, this.ptr, this.capacity), this.dataView = new rT.i(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, rT.E)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(TT) {
        return !!this.fits(TT) || (this.dropped++, !1)
      }
      fits(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const NT = wT + TT;
        return NT <= this.capacity || NT <= dT.Rc && 0 !== this.access.reserve(NT) && (this.refresh(), NT <= this.capacity)
      }
      consume(TT) {
        const wT = this.cursor - TT;
        wT > 0 && TT > 0 && (this.ensureViews(), this.u8.copyWithin(0, TT, this.cursor)), this.cursor = wT > 0 ? wT : 0
      }
      writeRecord(TT, wT, NT, yT, rT) {
        if (!this.room(dT.ob)) return !1;
        const xT = this.cursor >>> 2;
        return this.u32[xT] = 65535 & TT | (65535 & wT) << 16, this.f32[xT + 1] = NT, this.f32[xT + 2] = yT, this.u32[xT + 3] = rT >>> 0, this.cursor += dT.ob, !0
      }
      writeOptions(TT, wT) {
        const NT = wT.byteLength,
          yT = dT.ob + (0, dT.He)(NT);
        if (!this.fits(yT)) return !1;
        const rT = this.cursor,
          xT = rT >>> 2;
        this.u32[xT] = dT.sb.Options, this.u32[xT + 1] = NT, this.u32[xT + 2] = 0, this.u32[xT + 3] = TT >>> 0;
        const YT = rT + dT.ob;
        return this.u8.set(wT, YT), this.u8.fill(0, YT + NT, rT + yT), this.cursor += yT, !0
      }
      writeWorkerRecord(TT, wT, NT, yT, rT, xT) {
        const YT = xT.byteLength,
          GT = dT.Zd + (0, dT.He)(YT);
        if (YT > dT.Yd) return this.dropped++, !1;
        if (!this.room(GT)) return !1;
        const oT = this.cursor,
          VT = oT >>> 2;
        this.u32[VT] = TT >>> 0, this.u32[VT + 1] = 65535 & wT | (65535 & NT) << 16, this.u32[VT + 2] = yT >>> 0, this.u32[VT + 3] = rT >>> 0, this.u32[VT + 4] = YT;
        const hT = oT + dT.Zd;
        return this.u8.set(xT, hT), this.u8.fill(0, hT + YT, oT + GT), this.cursor += GT, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(TT, wT) {
        return this.writeNet(dT.ec.Frame, TT, wT)
      }
      writeOpen(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(dT.ec.Open, TT, GT(wT))
      }
      writeClose(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(dT.ec.Close, TT, GT(wT))
      }
      writeNet(TT, wT, NT) {
        const yT = NT.byteLength,
          rT = dT.bc + (0, dT.He)(yT);
        if (yT > dT.Xb) return this.dropped++, !1;
        if (!this.room(rT)) return !1;
        const xT = this.cursor;
        this.u32[xT >>> 2] = yT, this.u32[1 + (xT >>> 2)] = (0, dT.Ce)(TT, wT);
        const YT = xT + dT.bc;
        return this.u8.set(NT, YT), this.u8.fill(0, YT + yT, xT + rT), this.cursor += rT, !0
      }
      Jh(TT, wT, NT) {
        const yT = dT.m + (0, dT.He)(NT);
        if (!this.room(yT)) return -1;
        const rT = this.cursor;
        this.u32[rT >>> 2] = 65535 & TT | (65535 & wT) << 16, this.u32[1 + (rT >>> 2)] = NT;
        const xT = rT + dT.m;
        return this.u8.fill(0, xT, rT + yT), this.cursor += yT, xT
      }
      growForCmd(TT) {
        return this.fits(dT.m + (0, dT.He)(TT), 0)
      }
      writeCmd(TT, wT, NT) {
        const dT = this.Jh(TT, wT, NT.byteLength);
        return !(dT < 0) && (this.u8.set(NT, dT), !0)
      }
      copyWritten(TT, wT) {
        return this.ensureViews(), this.u8.slice(TT, TT + wT)
      }
    }
    const YT = new rT.c(0);

    function GT(TT) {
      if (0 === TT) return YT;
      const wT = new rT.c(dT.$b);
      for (let NT = 0; NT < dT.$b; NT++) wT[NT] = TT >>> 8 * NT & 255;
      return wT
    }
    class oT {
      constructor(TT, wT) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new xT(wT, {
          ptr: () => TT.Zm(),
          capacity: () => TT.tTT(),
          reserve: wT => TT.uwT(wT)
        }), this.net = new xT(wT, {
          ptr: () => TT.GwT(),
          capacity: () => TT.YwT(),
          reserve: wT => TT.fwT(wT)
        }), this.worker = new xT(wT, {
          ptr: () => TT.IwT(),
          capacity: () => TT.ZwT(),
          reserve: wT => TT.kwT(wT)
        }), this.cmd = new xT(wT, {
          ptr: () => TT.cTT(),
          capacity: () => TT.ETT(),
          reserve: wT => TT.iTT(wT)
        })
      }
      reset(TT, wT, NT) {
        this.input.consume(TT), this.worker.consume(wT), this.cmd.consume(NT)
      }
    }
    var VT = NT(5553),
      hT = NT(39548),
      mT = NT(4050),
      WT = NT(7241),
      BT = NT(39884);
    const FT = 1 << 24,
      RT = "coreFrame",
      ST = "fatalStatus",
      AT = "otherCall",
      DT = "coreRings",
      MT = "netIn",
      uT = "abi",
      fT = "netOut",
      kT = "workerOut",
      XT = "worldgenHost",
      UT = "eventWalker",
      lT = "netEvent",
      bT = "envEvent",
      gT = "sharedTables",
      eT = "inputAction",
      LT = "frameSends",
      ET = new Set([UT, lT, bT, LT, eT, gT]),
      iT = "wasmMemory",
      cT = "meshHost";

    function KT(TT, wT) {
      TT.forEachWorkerOut(((NT, yT, rT) => {
        if ((0, dT.ve)(NT)) try {
          var xT;
          null === (xT = wT.worldgen) || void 0 === xT || xT.take(NT, rT)
        } catch (GT) {
          TT.crash(XT, GT)
        } else try {
          var YT;
          null === (YT = wT.mesh) || void 0 === YT || YT.take(NT, yT, rT)
        } catch (GT) {
          TT.crash(cT, GT)
        }
      }))
    }
    const jT = 1048576;

    function PT(TT, wT) {
      let NT = !1;
      const dT = () => {
        NT = !1, wT()
      };
      return () => {
        !NT && TT.cursor >= jT && (NT = !0, queueMicrotask(dT))
      }
    }
    const qT = new Set([ST, AT, XT, cT]);

    function zT(TT) {
      return ET.has(TT.site) ? TT.error instanceof WebAssembly.RuntimeError || (0, yT.l)(TT.error) : !qT.has(TT.site) && TT.error instanceof Error
    }
    const sT = "events",
      aT = [],
      pT = "debugLog",
      nT = "terrainTextures",
      vT = "setShaderPack",
      JT = "sunShadowTextures",
      OT = "joinWarm",
      CT = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      ZT = new TextDecoder;

    function IT(TT, wT) {
      const {
        site: NT,
        error: yT,
        header: rT
      } = TT, xT = rT ? (0, dT.pe)(rT.lastError) : "noFrame", YT = `CORE-${NT===ST?xT:NT}`, GT = null === yT || void 0 === yT ? "" : ` ${(0,hT.f)(yT)}`, oT = {
        site: NT,
        wasmBuild: wT.wasm,
        clientVersion: wT.client
      };
      return rT && (oT.status = String(rT.status), oT.lastError = xT, oT.lastErrorCode = String(rT.lastError), oT.lastErrorDetail = String(rT.lastErrorDetail), oT.errorCount = String(rT.errorCount), oT.frameIndex = String(rT.frameIndex), oT.tickIndex = String(rT.tickIndex)), {
        code: YT,
        message: `core ${NT}, last error ${xT};${GT}`,
        details: oT
      }
    }
    class tT {
      constructor(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = TT, this.memory = wT, this.handlers = NT, this.webGpu = dT, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: aT,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new oT(TT, wT)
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
      framePaces(TT) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.ZTT(TT)
        } catch (wT) {
          return this.crash(RT, wT), !1
        }
      }
      renderMid(TT) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return dT.Pb.Refused;
        try {
          return this.core.wW(TT, this.rings.input.cursor)
        } catch (wT) {
          return this.crash(RT, wT), dT.Pb.Refused
        }
      }
      midRefusal(TT) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.xwT) return FT;
        try {
          return this.core.xwT(TT)
        } catch (wT) {
          return this.crash(RT, wT), FT
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(TT, wT) {
        var NT;
        let rT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: xT,
          net: YT,
          worker: GT,
          cmd: oT
        } = this.rings, VT = YT.cursor, hT = wT && !this.drawsHeld;
        let mT = dT.H.Fatal;
        const FT = xT.cursor,
          AT = GT.cursor,
          DT = oT.cursor;
        let uT, fT = null;
        const kT = this.handlers.onSends;
        try {
          const wT = (hT ? dT.ab.Draws : 0) | (rT ? dT.ab.NetAll : 0) | (kT ? dT.ab.StopForSends : 0);
          mT = (0, BT.h)((() => {
            let NT = this.core.frame(TT, FT, YT.cursor, AT, wT, DT);
            for (; NT === dT.Ad && kT;) {
              var yT;
              if (uT ??= null === (yT = this.gameHost) || void 0 === yT ? void 0 : yT.takeFault(), void 0 === uT && !this.takeSends(kT)) return dT.H.Fatal;
              NT = this.core.oW()
            }
            return NT
          }))
        } catch (nT) {
          fT = {
            error: nT
          }
        }
        this.coreReturnedMs = performance.now(), uT ??= null === (NT = this.gameHost) || void 0 === NT ? void 0 : NT.takeFault();
        const XT = this.stopped || null !== fT || void 0 !== uT;
        this.rings.reset(XT ? xT.cursor : FT, XT ? GT.cursor : AT, XT ? oT.cursor : DT);
        const bT = null === fT && void 0 === uT,
          gT = bT && !this.stopped && mT === dT.H.Fatal && 0 === this.core.lF(),
          eT = bT && !gT ? this.headerView() : null,
          LT = gT ? {
            ...null !== (ET = this.lastHeader) && void 0 !== ET ? ET : (0, dT.Je)(new Uint32Array(dT.cb)),
            status: dT.H.Fatal,
            lastError: dT.F.CoreBusy,
            lastErrorDetail: 0
          } : null === eT ? null : (0, dT.Je)(eT);
        var ET;
        null !== LT && (this.lastHeader = LT);
        const iT = null !== LT && mT !== dT.H.Fatal,
          cT = iT && null !== eT ? eT[dT.fb.NetInKept] : 0,
          KT = iT && cT <= VT && cT % 4 === 0 ? cT : null;
        var jT, PT;
        null !== LT && null !== KT && mT === dT.H.Errors && (null === (jT = (PT = this.handlers).onErrors) || void 0 === jT || jT.call(PT, LT));
        const qT = null === KT ? aT : this.readEvents(VT);
        if (YT.consume(VT - (null !== KT && void 0 !== KT ? KT : 0)), this.netKept = null !== KT && void 0 !== KT ? KT : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== fT) return this.crash(RT, void 0 === uT || uT instanceof yT.d ? fT.error : uT), !1;
        if (void 0 !== uT || null === LT) return this.crashOn(RT, uT), !1;
        if (gT) return this.crash(ST, null), !1;
        const zT = this.headerView()[dT.fb.FrameDraw];
        if (this.lastFrameKind = (0, WT.e)(hT, zT), mT === dT.H.Fatal) return this.crash(ST, null), !1;
        if (null === KT) return this.crash(MT, `the core kept ${cT} of ${VT} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const TT = this.frameEvents,
            wT = this.headerView();
          TT.ptr = wT[dT.fb.EventsPtr], TT.len = wT[dT.fb.EventsLen], TT.net = qT, TT.kind = this.lastFrameKind;
          try {
            this.eventWalker(TT)
          } catch (nT) {
            return this.crashOn(UT, nT), !1
          }
          return this.handEnvEvents()
        }
        for (const dT of qT) {
          if (this.stopped) return !1;
          try {
            var sT, pT;
            null === (sT = (pT = this.handlers).onNetEvent) || void 0 === sT || sT.call(pT, dT)
          } catch (nT) {
            return this.crashOn(lT, nT), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const rT of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var TT, wT;
            null === (TT = (wT = this.handlers).onReconnectGrace) || void 0 === TT || TT.call(wT, rT)
          } catch (yT) {
            return this.crashOn(lT, yT), !1
          }
        }
        for (const rT of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var NT, dT;
            null === (NT = (dT = this.handlers).onEnvEvent) || void 0 === NT || NT.call(dT, rT)
          } catch (yT) {
            return this.crashOn(bT, yT), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(TT) {
        this.eventWalker = TT
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: TT
        } = this.rings;
        try {
          const wT = this.unsentUiPrefs;
          wT && TT.writeRecord(dT.sb.UiPrefs, 0, wT.nametagCutDistance, 0, (0, dT.Ne)(wT)) && (this.unsentUiPrefs = null);
          const NT = this.unsentEnvPrefs;
          NT && TT.writeRecord(dT.sb.EnvPrefs, (0, dT.te)(NT), NT.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const yT = this.unsentLookPrefs;
          yT && TT.writeRecord(dT.sb.Sensitivity, 0, yT.mouse, yT.touch, (0, mT.i)(yT.fovPercent)) && (this.unsentLookPrefs = null);
          let rT = 0;
          for (const {
              aux: dT,
              payload: xT
            }
            of this.unsentOptions) {
            if (!TT.writeOptions(dT, xT)) {
              if (TT.cursor > 0) break;
              this.optionsDropped++
            }
            rT++
          }
          rT > 0 && this.unsentOptions.splice(0, rT)
        } catch (wT) {
          return this.crash(DT, wT), !1
        }
        return !0
      }
      setHoldDraws(TT) {
        this.drawsHeld = TT
      }
      setUiPrefs(TT) {
        this.unsentUiPrefs = {
          ...TT
        }
      }
      setEnvPrefs(TT) {
        this.unsentEnvPrefs = {
          ...TT
        }
      }
      setLookPrefs(TT) {
        this.unsentLookPrefs = {
          ...TT
        }
      }
      queueOptions(TT, wT) {
        return !this.isStopped && (wT.byteLength > dT.mc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: TT,
          payload: wT
        }), !0))
      }
      setChunkCap(TT) {
        return this.callCore("setChunkCap", null, (wT => wT.iwT(TT)))
      }
      shedMemory(TT) {
        const wT = this.callCore("shedMemory", null, (wT => wT.pwT(TT)));
        return 0 === wT ? null : wT
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (TT => {
          TT.FwT()
        }))
      }
      addDistanceInUse() {
        const TT = this.callCore("addDistanceInUse", null, (TT => TT.UTT()));
        return 0 === TT ? null : TT
      }
      setChunkAddDistance(TT, wT) {
        return this.callCore("setChunkAddDistance", !1, (NT => NT.EwT(TT, wT)))
      }
      setGameHost(TT) {
        return this.callCore("setGameHost", !1, (wT => (wT.CTT(TT), this.gameHost = TT, !0)))
      }
      setAntiCheatProbes(TT) {
        return this.callCore("setAntiCheatProbes", !1, (wT => wT.ewT(TT)))
      }
      setAmbientOcclusion(TT) {
        this.callCore("setAmbientOcclusion", void 0, (wT => {
          wT.gwT(TT)
        }))
      }
      setPoseLod(TT) {
        this.callCore("setPoseLod", void 0, (wT => {
          wT.PwT(TT)
        }))
      }
      setReleaseHiddenDayNight(TT) {
        this.callCore("setReleaseHiddenDayNight", void 0, (wT => {
          wT.F_(TT)
        }))
      }
      setDebugLog(TT, wT) {
        this.callCore(pT, void 0, (NT => {
          NT.dW(TT, wT)
        }))
      }
      takeDebugLog(TT) {
        return this.callCore(pT, [], (wT => wT.yW(TT)))
      }
      setTextureLayers(TT) {
        return this.callCore("setTextureLayers", !1, (wT => wT.swT(TT)))
      }
      setBlockColours(TT) {
        let {
          blocks: wT,
          counts: NT,
          values: dT
        } = TT;
        return this.callCore("setBlockColours", !1, (TT => TT.h_(wT, NT, dT)))
      }
      terrainTextureNames() {
        return this.callCore(nT, [], (TT => TT.CwT()))
      }
      setTerrainTextures(TT, wT, NT, dT) {
        return this.callCore(nT, !1, (yT => yT.p_(TT, NT, wT, dT)))
      }
      setShaderPack(TT, wT, NT, dT, yT, rT) {
        return this.callCore(vT, !1, (xT => {
          var YT, GT;
          return null !== (YT = null === (GT = xT.v_) || void 0 === GT ? void 0 : GT.call(xT, TT, wT, NT, dT, yT, rT)) && void 0 !== YT && YT
        }))
      }
      setShaderPackPreset(TT, wT) {
        return this.callCore(vT, !1, (NT => {
          var dT, yT;
          return null !== (dT = null === (yT = NT.mq) || void 0 === yT ? void 0 : yT.call(NT, TT, wT)) && void 0 !== dT && dT
        }))
      }
      warmBeforeJoin(TT, wT) {
        wT !== CT.Joined && (0, VT.e)(this.webGpu) || this.callCore(OT, void 0, (NT => {
          var dT;
          null === (dT = NT.JTT) || void 0 === dT || dT.call(NT, TT, wT)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(OT, null, (TT => {
          var wT, NT;
          return null !== (wT = null === (NT = TT.q_) || void 0 === NT ? void 0 : NT.call(TT)) && void 0 !== wT ? wT : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(JT, null, (TT => {
          var wT, NT;
          return null !== (wT = null === (NT = TT.nwT) || void 0 === NT ? void 0 : NT.call(TT)) && void 0 !== wT ? wT : null
        }))
      }
      setSunShadowTexture(TT, wT, NT, dT, yT) {
        this.callCore(JT, void 0, (rT => {
          var xT;
          null === (xT = rT.zwT) || void 0 === xT || xT.call(rT, TT, wT, NT, dT, yT)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(JT, [], (TT => {
          var wT, NT;
          return null !== (wT = null === (NT = TT.JwT) || void 0 === NT ? void 0 : NT.call(TT)) && void 0 !== wT ? wT : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(JT, null, (TT => {
          var wT, NT;
          return null !== (wT = null === (NT = TT.vwT) || void 0 === NT ? void 0 : NT.call(TT)) && void 0 !== wT ? wT : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(AT, null, (TT => {
          var wT, NT;
          return null !== (wT = null === (NT = TT.awT) || void 0 === NT ? void 0 : NT.call(TT)) && void 0 !== wT ? wT : null
        }))
      }
      callCore(TT, wT, NT) {
        if (this.stopped) return wT;
        try {
          return NT(this.core)
        } catch (dT) {
          return this.crash(TT, dT), wT
        }
      }
      readEvents(TT) {
        this.netOffsets.length = 0;
        const wT = this.headerView(),
          NT = wT[dT.fb.EventsPtr],
          yT = wT[dT.fb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === yT) return aT;
        const rT = [],
          xT = this.memory().buffer;
        if (NT % 4 !== 0 || NT + yT > xT.byteLength) return this.crash(sT, `events of ${yT} bytes at ${NT} outside ${xT.byteLength} bytes of memory`), aT;
        const YT = new DataView(xT, NT, yT),
          GT = this.rings.net,
          oT = (wT, NT) => wT + NT <= TT ? GT.copyWritten(wT, NT) : null;
        let VT = 0;
        for (; VT < yT;) {
          const TT = VT + dT.S,
            wT = TT <= yT ? YT.getUint32(VT, !0) : -1,
            GT = wT >>> 16;
          if (wT < 0 || GT > yT - TT) return this.crash(sT, `event record at ${VT} overruns its ${yT} bytes`), aT;
          const bT = 65535 & wT,
            gT = wT => YT.getUint32(TT + 4 * wT, !0);
          if (bT === dT.V.RawMessage) {
            const TT = GT >= dT.Vc.BYTES ? 65535 & gT(1) : -1,
              wT = TT === dT.Vc.STRING_TYPE,
              NT = GT === (wT ? dT.Vc.STRING_TYPE_BYTES : dT.Vc.BYTES) ? oT(gT(2), gT(3)) : null,
              yT = wT && NT ? oT(gT(4), gT(5)) : null;
            if (!NT || wT && !yT) return this.crash(sT, `RawMessage at ${VT} of ${GT} bytes names bytes outside net-in`), aT;
            this.netOffsets.push(VT), rT.push({
              type: "message",
              conn: gT(0),
              BV: TT,
              payloadKind: gT(1) >>> 16,
              payload: NT,
              stringType: yT ? ZT.decode(yT) : null
            })
          } else if (bT === dT.V.CoreErrors) {
            var hT, mT;
            const TT = GT >= 4 ? gT(0) : -1;
            if (TT < 0 || TT > dT.D.PAIRS_MAX || GT !== 4 * (dT.D.FIXED_WORDS + dT.D.PAIR_WORDS * TT)) return this.crash(sT, `CoreErrors at ${VT} of ${GT} bytes`), aT;
            const wT = [];
            for (let NT = 0; NT < TT; NT++) wT.push({
              code: gT(1 + 2 * NT),
              detail: gT(2 + 2 * NT)
            });
            null === (hT = (mT = this.handlers).onCoreErrors) || void 0 === hT || hT.call(mT, wT, gT(1 + 2 * TT))
          } else if (bT === dT.V.RenderReload) {
            var WT, BT;
            if (GT !== dT.fd.BYTES) return this.crash(sT, `RenderReload at ${VT} of ${GT} bytes`), aT;
            null === (WT = (BT = this.handlers).onRenderReload) || void 0 === WT || WT.call(BT, gT(0), gT(1), gT(2))
          } else if (bT === dT.V.JoinPreloadEnded) {
            var FT, RT;
            if (GT !== dT.zb.BYTES) return this.crash(sT, `JoinPreloadEnded at ${VT} of ${GT} bytes`), aT;
            null === (FT = (RT = this.handlers).onJoinPreloadEnded) || void 0 === FT || FT.call(RT, {
              chunks: gT(dT.zb.CHUNKS),
              bytes: gT(dT.zb.BYTES_HELD),
              asked: gT(dT.zb.ASKED),
              replaced: gT(dT.zb.REPLACED),
              dropped: gT(dT.zb.DROPPED)
            })
          } else if (bT === dT.V.Images) {
            var ST, AT;
            null === (ST = (AT = this.handlers).onImages) || void 0 === ST || ST.call(AT, new Uint8Array(xT.slice(NT + TT, NT + TT + GT)))
          } else if (bT === dT.V.ModelRequests)
            for (let NT = 0; NT < GT >>> 2; NT++) {
              var DT, MT;
              null === (DT = (MT = this.handlers).onModelRequest) || void 0 === DT || DT.call(MT, gT(NT))
            } else if (bT === dT.V.ModelTaken) {
              var uT, fT;
              if (GT < 4) return this.crash(sT, `ModelTaken at ${VT} of ${GT} bytes`), aT;
              const TT = new Uint32Array((GT >>> 2) - 1);
              for (let wT = 0; wT < TT.length; wT++) TT[wT] = gT(1 + wT);
              null === (uT = (fT = this.handlers).onModelTaken) || void 0 === uT || uT.call(fT, gT(0), TT)
            } else if (bT === dT.V.TerrainTexturesWanted) {
            var kT, XT;
            if (0 !== GT) return this.crash(sT, `TerrainTexturesWanted at ${VT} of ${GT} bytes`), aT;
            null === (kT = (XT = this.handlers).onTerrainTexturesWanted) || void 0 === kT || kT.call(XT)
          } else if (bT === dT.V.KeepAliveDue) {
            var UT, lT;
            if (GT > dT.Ab) return this.crash(sT, `KeepAliveDue at ${VT} of ${GT} bytes`), aT;
            null === (UT = (lT = this.handlers).onKeepAlive) || void 0 === UT || UT.call(lT, new Uint8Array(xT, NT + TT, GT).slice())
          } else if (bT === dT.V.ConnectionState) {
            if (GT !== dT.p) return this.crash(sT, `ConnectionState at ${VT} of ${GT} bytes`), aT;
            this.netOffsets.push(VT), rT.push({
              type: "connection",
              conn: gT(0),
              phase: gT(1),
              code: 0 | gT(2)
            })
          } else if (bT === dT.V.EnvLighting || bT === dT.V.SkyImages) {
            if (GT !== (bT === dT.V.EnvLighting ? dT.Q : dT.Ed)) return this.crash(sT, `event ${bT} at ${VT} of ${GT} bytes`), aT;
            this.envEvents.push({
              kind: bT,
              payload: new Uint8Array(xT.slice(NT + TT, NT + TT + GT))
            })
          } else if (bT === dT.V.ReconnectGrace) {
            if (GT !== dT.Cc) return this.crash(sT, `ReconnectGrace at ${VT} of ${GT} bytes`), aT;
            const TT = gT(2);
            this.graceEvents.push({
              conn: gT(0),
              graceMs: gT(1),
              sessionBased: 0 !== (TT & dT.Zc.SessionBased),
              replayOffer: 0 !== (TT & dT.Zc.ReplayOffer)
            })
          }
          VT = TT + (0, dT.He)(GT)
        }
        return rT
      }
      takeSends(TT) {
        this.atSendsStop = !0;
        try {
          TT()
        } catch (wT) {
          this.crashOn(LT, wT)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(TT) {
        this.forEachOut(fT, "net-out", dT.fb.NetOutPtr, dT.fb.NetOutLen, dT.bc, 0, ((wT, NT, yT, rT) => {
          const xT = (0, dT.ze)(NT);
          xT === dT.ec.Frame ? TT((0, dT.xe)(NT), yT) : this.crash(fT, `net-out record at ${rT} is kind ${xT}, not a frame`)
        }))
      }
      forEachWorkerOut(TT) {
        this.forEachOut(kT, "worker-out", dT.fb.WorkerOutPtr, dT.fb.WorkerOutLen, dT.Ud, 4, ((wT, NT, yT, rT) => {
          const xT = 255 & wT,
            YT = xT === dT.he.Init ? this.initOf(yT, rT) : yT;
          null !== YT && TT(xT, wT >>> 8 & 16777215, YT)
        }))
      }
      initOf(TT, wT) {
        const NT = this.memory().buffer;
        if (TT.byteLength !== dT.ib) return this.crash(kT, `worker-out Init record at ${wT} is ${TT.byteLength} bytes, not a view`), null;
        const yT = new DataView(TT.buffer, TT.byteOffset, dT.ib),
          rT = yT.getUint32(0, !0),
          xT = yT.getUint32(4, !0);
        return rT + xT > NT.byteLength ? (this.crash(kT, `worker-out Init record at ${wT} names ${xT} bytes at ${rT} outside ${NT.byteLength} bytes of memory`), null) : new Uint8Array(NT, rT, xT)
      }
      forEachOut(TT, wT, NT, yT, rT, xT, YT) {
        if (!this.headerReadable()) return;
        const GT = this.headerView(),
          oT = GT[NT],
          VT = GT[yT];
        if (0 === VT) return;
        const hT = this.memory().buffer;
        if (oT % 4 !== 0 || oT + VT > hT.byteLength) return void this.crash(TT, `${wT} of ${VT} bytes at ${oT} outside ${hT.byteLength} bytes of memory`);
        const mT = new DataView(hT, oT, VT);
        let WT = 0;
        for (; WT < VT;) {
          const NT = WT + rT,
            yT = NT <= VT ? mT.getUint32(WT + xT, !0) : -1;
          if (yT < 0 || yT > VT - NT) return void this.crash(TT, `${wT} record at ${WT} overruns its ${VT} bytes`);
          if (YT(mT.getUint32(WT, !0), mT.getUint32(WT + 4, !0), new Uint8Array(hT, oT + NT, yT), WT), this.stopped) return;
          WT = NT + (0, dT.He)(yT)
        }
      }
      forEachEvent(TT) {
        if (this.stopped || null === this.lastHeader) return;
        const wT = this.headerView(),
          NT = wT[dT.fb.EventsPtr],
          yT = wT[dT.fb.EventsLen];
        if (0 === yT) return;
        const rT = this.memory().buffer;
        if (NT % 4 !== 0 || NT + yT > rT.byteLength) return void this.crash(sT, `events of ${yT} bytes at ${NT} outside ${rT.byteLength} bytes of memory`);
        const xT = new DataView(rT, NT, yT);
        let YT = 0;
        for (; YT < yT;) {
          const wT = YT + dT.S,
            NT = wT <= yT ? xT.getUint32(YT, !0) : -1,
            rT = NT >>> 16;
          if (NT < 0 || rT > yT - wT) return void this.crash(sT, `event record at ${YT} overruns its ${yT} bytes`);
          TT(65535 & NT, xT, wT, rT), YT = wT + (0, dT.He)(rT)
        }
      }
      crashOn(TT, wT) {
        wT instanceof yT.d ? this.crash(sT, wT.message) : this.crash(TT, wT)
      }
      retire() {
        this.stopped = !0
      }
      crash(TT, wT) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: TT,
          error: wT,
          header: this.lastHeader
        }))
      }
      headerWord(TT) {
        return this.headerReadable() ? this.headerView()[TT] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(TT) {
        const wT = this.loadCountWords();
        return null !== wT && (TT.chunksReceived = wT[dT.Ib.ChunksReceived], TT.chunksCancelled = this.headerView()[dT.fb.ChunksCancelled], TT.chunksStored = wT[dT.Ib.ChunksStored], TT.jobsSent = wT[dT.Ib.JobsSent], TT.jobsDone = wT[dT.Ib.JobsDone], TT.jobsInFlight = wT[dT.Ib.JobsInFlight], TT.workersLive = wT[dT.Ib.WorkersLive], TT.workersRetired = wT[dT.Ib.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var TT, wT;
        const NT = null !== (TT = null === (wT = this.loadCountWords()) || void 0 === wT ? void 0 : wT[dT.Ib.ViewQueuedPrograms]) && void 0 !== TT ? TT : 0;
        return 0 === NT ? null : NT - 1
      }
      readFirstViewWait(TT, wT) {
        const NT = this.loadCountWords();
        return null === NT ? null : [NT[dT.Ib.FirstViewLinkMs], NT[dT.Ib.FirstViewTerrainMs], NT[dT.Ib.FirstViewHeldMs], NT[dT.Ib.FirstViewOtherMs], NT[dT.Ib.FirstViewGaps], NT[dT.Ib.FirstViewGapMs], TT, wT]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const TT = this.core.NW();
        if (0 === TT) return null;
        const wT = this.memory().buffer;
        return wT !== this.loadCountsBuffer && (this.loadCountsBuffer = wT, this.loadCounts = new Uint32Array(wT, TT, dT.Bb)), this.loadCounts
      }
      headerView() {
        const TT = this.memory().buffer;
        return TT !== this.headerBuffer && (this.headerBuffer = TT, this.header = new Uint32Array(TT, this.core.lF(), dT.cb)), this.header
      }
    }
  },
  39884: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      h: () => rT
    });
    var dT = NT(7086);
    let yT = null;

    function rT(TT) {
      yT = {
        scanned: !1
      };
      try {
        return TT()
      } finally {
        yT = null
      }
    }

    function xT() {
      const TT = yT;
      if (null === TT) return (0, dT.e)();
      const wT = (0, dT.e)(!TT.scanned);
      return TT.scanned = !0, wT
    }
  },
  39995: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT
    });
    const dT = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39940: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT,
      c: () => rT,
      d: () => xT
    });
    var dT = NT(5391),
      yT = NT(5383);

    function rT(TT, wT) {
      if (void 0 === TT.builtIn) return function(TT, wT) {
        const NT = TT.filter((TT => (0, dT.l)([TT], wT))),
          yT = TT => NT.some((wT => wT[TT]));
        return {
          sceneDepth: yT("sceneDepth"),
          sunShadow: yT("sunShadow"),
          airShadow: yT("airShadow")
        }
      }(TT.variants, wT);
      return {
        sceneDepth: (0, yT.h)(wT) && yT.b[TT.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function xT(TT, wT) {
      return wT && function(TT) {
        return YT.test(TT)
      }(TT) ? `${TT}_spot` : TT
    }
    const YT = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function GT(TT) {
      if (void 0 === TT.builtIn) return "compiled";
      const wT = TT.plantless ? "builtin_plantless" : "builtin",
        NT = (0, yT.f)(TT.builtIn);
      return 0 === NT ? wT : `${wT}_levers${NT}`
    }
  },
  39548: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      c: () => rT,
      f: () => oT
    });
    var dT = NT(13);
    const yT = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function rT(TT) {
      if (TT instanceof WebAssembly.RuntimeError) return !0;
      const wT = TT instanceof Error ? TT.stack : void 0;
      return "string" === typeof wT && yT.test(wT)
    }
    const xT = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function YT(TT) {
      var wT;
      let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(TT instanceof Error) || !xT.test(TT.message)) return {};
      if (!("detached" in NT)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, dT.S)(null === (wT = (0, dT.I)(NT, "detached")) || void 0 === wT ? void 0 : wT.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const GT = 500;

    function oT(TT) {
      let wT = "[object Object]";
      try {
        wT = String(TT)
      } catch {}
      if ("[object Object]" !== wT) return wT;
      try {
        var NT, dT;
        return null !== (NT = null === (dT = JSON.stringify(TT)) || void 0 === dT ? void 0 : dT.slice(0, GT)) && void 0 !== NT ? NT : wT
      } catch {
        return wT
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);