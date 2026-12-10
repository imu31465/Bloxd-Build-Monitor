export const id = 275;
export const ids = [275];
export const modules = {
  40050: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN
    });
    const tN = 1 << 20,
      ON = 1 << 21,
      VN = 1024,
      uN = 2048;

    function KN(NN, nN, eN) {
      const KN = NN + tN,
        HN = nN + VN,
        FN = eN + tN;
      return KN < 0 || KN >= ON || FN < 0 || FN >= ON || HN < 0 || HN >= uN ? -1 : (KN * ON + FN) * uN + HN
    }
  },
  40041: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN,
      e: () => uN,
      h: () => ON,
      k: () => VN,
      m: () => fN,
      o: () => FN,
      q: () => HN,
      u: () => KN
    });
    eN(5284);
    eN(40050);

    function tN(NN) {}

    function ON(NN) {}

    function VN(NN) {}

    function uN(NN) {}

    function KN(NN) {}

    function HN(NN, nN, eN) {}

    function FN(NN) {}

    function fN(NN) {}
  },
  40030: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => gN,
      g: () => TN,
      k: () => WN,
      n: () => cN,
      r: () => PN,
      v: () => CN,
      z: () => MN,
      B: () => YN,
      F: () => RN,
      J: () => XN,
      K: () => sN,
      N: () => lN,
      P: () => wN,
      S: () => SN,
      V: () => mN,
      Y: () => DN,
      Z: () => vN
    });
    var tN = eN(7215),
      ON = eN(40038),
      VN = (eN(40041), eN(12));
    class uN {
      constructor(NN, nN) {
        this.memory = NN, this.access = nN, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new VN.k(0), this.f32 = new VN.g(0), this.u8 = new VN.c(0), this.dataView = new VN.i(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, VN.C)(this.memory()), this.u32 = new VN.k(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new VN.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new VN.c(this.buffer, this.ptr, this.capacity), this.dataView = new VN.i(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, VN.C)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(NN) {
        return !!this.fits(NN) || (this.dropped++, !1)
      }
      fits(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const eN = nN + NN;
        return eN <= this.capacity || eN <= tN.Pc && 0 !== this.access.reserve(eN) && (this.refresh(), eN <= this.capacity)
      }
      consume(NN) {
        const nN = this.cursor - NN;
        nN > 0 && NN > 0 && (this.ensureViews(), this.u8.copyWithin(0, NN, this.cursor)), this.cursor = nN > 0 ? nN : 0
      }
      writeRecord(NN, nN, eN, ON, VN) {
        if (!this.room(tN.lb)) return !1;
        const uN = this.cursor >>> 2;
        return this.u32[uN] = 65535 & NN | (65535 & nN) << 16, this.f32[uN + 1] = eN, this.f32[uN + 2] = ON, this.u32[uN + 3] = VN >>> 0, this.cursor += tN.lb, !0
      }
      writeOptions(NN, nN) {
        const eN = nN.byteLength,
          ON = tN.lb + (0, tN.He)(eN);
        if (!this.fits(ON)) return !1;
        const VN = this.cursor,
          uN = VN >>> 2;
        this.u32[uN] = tN.ob.Options, this.u32[uN + 1] = eN, this.u32[uN + 2] = 0, this.u32[uN + 3] = NN >>> 0;
        const KN = VN + tN.lb;
        return this.u8.set(nN, KN), this.u8.fill(0, KN + eN, VN + ON), this.cursor += ON, !0
      }
      writeWorkerRecord(NN, nN, eN, ON, VN, uN) {
        const KN = uN.byteLength,
          HN = tN.Ud + (0, tN.He)(KN);
        if (KN > tN.Sd) return this.dropped++, !1;
        if (!this.room(HN)) return !1;
        const FN = this.cursor,
          fN = FN >>> 2;
        this.u32[fN] = NN >>> 0, this.u32[fN + 1] = 65535 & nN | (65535 & eN) << 16, this.u32[fN + 2] = ON >>> 0, this.u32[fN + 3] = VN >>> 0, this.u32[fN + 4] = KN;
        const rN = FN + tN.Ud;
        return this.u8.set(uN, rN), this.u8.fill(0, rN + KN, FN + HN), this.cursor += HN, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(NN, nN) {
        return this.writeNet(tN._b.Frame, NN, nN)
      }
      writeOpen(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(tN._b.Open, NN, HN(nN))
      }
      writeClose(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(tN._b.Close, NN, HN(nN))
      }
      writeNet(NN, nN, eN) {
        const ON = eN.byteLength,
          VN = tN.Wb + (0, tN.He)(ON);
        if (ON > tN.Rb) return this.dropped++, !1;
        if (!this.room(VN)) return !1;
        const uN = this.cursor;
        this.u32[uN >>> 2] = ON, this.u32[1 + (uN >>> 2)] = (0, tN.ze)(NN, nN);
        const KN = uN + tN.Wb;
        return this.u8.set(eN, KN), this.u8.fill(0, KN + ON, uN + VN), this.cursor += VN, !0
      }
      cr(NN, nN, eN) {
        const ON = tN.p + (0, tN.He)(eN);
        if (!this.room(ON)) return -1;
        const VN = this.cursor;
        this.u32[VN >>> 2] = 65535 & NN | (65535 & nN) << 16, this.u32[1 + (VN >>> 2)] = eN;
        const uN = VN + tN.p;
        return this.u8.fill(0, uN, VN + ON), this.cursor += ON, uN
      }
      growForCmd(NN) {
        return this.fits(tN.p + (0, tN.He)(NN), 0)
      }
      writeCmd(NN, nN, eN) {
        const tN = this.cr(NN, nN, eN.byteLength);
        return !(tN < 0) && (this.u8.set(eN, tN), !0)
      }
      copyWritten(NN, nN) {
        return this.ensureViews(), this.u8.slice(NN, NN + nN)
      }
    }
    const KN = new VN.c(0);

    function HN(NN) {
      if (0 === NN) return KN;
      const nN = new VN.c(tN.Sb);
      for (let eN = 0; eN < tN.Sb; eN++) nN[eN] = NN >>> 8 * eN & 255;
      return nN
    }
    class FN {
      constructor(NN, nN) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new uN(nN, {
          ptr: () => NN.Yd(),
          capacity: () => NN.yKN(),
          reserve: nN => NN.eHN(nN)
        }), this.net = new uN(nN, {
          ptr: () => NN.QKN(),
          capacity: () => NN.UKN(),
          reserve: nN => NN.tHN(nN)
        }), this.worker = new uN(nN, {
          ptr: () => NN.cHN(),
          capacity: () => NN.sHN(),
          reserve: nN => NN.OHN(nN)
        }), this.cmd = new uN(nN, {
          ptr: () => NN.jKN(),
          capacity: () => NN.LKN(),
          reserve: nN => NN.BKN(nN)
        })
      }
      reset(NN, nN, eN) {
        this.input.consume(NN), this.worker.consume(nN), this.cmd.consume(eN)
      }
    }
    var fN = eN(5464),
      rN = eN(39653),
      dN = eN(3976),
      LN = eN(7210),
      BN = eN(40057);
    const jN = 1 << 24,
      TN = "coreFrame",
      hN = "fatalStatus",
      RN = "otherCall",
      XN = "coreRings",
      YN = "netIn",
      gN = "abi",
      JN = "netOut",
      iN = "workerOut",
      wN = "worldgenHost",
      ZN = "eventWalker",
      bN = "netEvent",
      GN = "envEvent",
      sN = "sharedTables",
      cN = "inputAction",
      oN = "frameSends",
      yN = new Set([ZN, bN, GN, oN, cN, sN]),
      CN = "wasmMemory",
      MN = "meshHost";

    function DN(NN, nN) {
      NN.forEachWorkerOut(((eN, ON, VN) => {
        if ((0, tN.qe)(eN)) try {
          var uN;
          null === (uN = nN.worldgen) || void 0 === uN || uN.take(eN, VN)
        } catch (HN) {
          NN.crash(wN, HN)
        } else try {
          var KN;
          null === (KN = nN.mesh) || void 0 === KN || KN.take(eN, ON, VN)
        } catch (HN) {
          NN.crash(MN, HN)
        }
      }))
    }
    const pN = 1048576;

    function vN(NN, nN) {
      let eN = !1;
      const tN = () => {
        eN = !1, nN()
      };
      return () => {
        !eN && NN.cursor >= pN && (eN = !0, queueMicrotask(tN))
      }
    }
    const IN = new Set([hN, RN, wN, MN]);

    function SN(NN) {
      return yN.has(NN.site) ? NN.error instanceof WebAssembly.RuntimeError || (0, ON.h)(NN.error) : !IN.has(NN.site) && NN.error instanceof Error
    }
    const kN = "events",
      UN = [],
      QN = "debugLog",
      lN = "terrainTextures",
      xN = "sunShadowTextures",
      aN = "joinWarm",
      PN = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      EN = new TextDecoder;

    function mN(NN, nN) {
      const {
        site: eN,
        error: ON,
        header: VN
      } = NN, uN = VN ? (0, tN.me)(VN.lastError) : "noFrame", KN = `CORE-${eN===hN?uN:eN}`, HN = null === ON || void 0 === ON ? "" : ` ${(0,rN.o)(ON)}`, FN = {
        site: eN,
        wasmBuild: nN.wasm,
        clientVersion: nN.client
      };
      return VN && (FN.status = String(VN.status), FN.lastError = uN, FN.lastErrorCode = String(VN.lastError), FN.lastErrorDetail = String(VN.lastErrorDetail), FN.errorCount = String(VN.errorCount), FN.frameIndex = String(VN.frameIndex), FN.tickIndex = String(VN.tickIndex)), {
        code: KN,
        message: `core ${eN}, last error ${uN};${HN}`,
        details: FN
      }
    }
    class WN {
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = NN, this.memory = nN, this.handlers = eN, this.webGpu = tN, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: UN,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new FN(NN, nN)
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
      framePaces(NN) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.cKN(NN)
        } catch (nN) {
          return this.crash(TN, nN), !1
        }
      }
      renderMid(NN) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return tN.Ib.Refused;
        try {
          return this.core.Hh(NN, this.rings.input.cursor)
        } catch (nN) {
          return this.crash(TN, nN), tN.Ib.Refused
        }
      }
      midRefusal(NN) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.kKN) return jN;
        try {
          return this.core.kKN(NN)
        } catch (nN) {
          return this.crash(TN, nN), jN
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(NN, nN) {
        var eN;
        let VN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: uN,
          net: KN,
          worker: HN,
          cmd: FN
        } = this.rings, fN = KN.cursor, rN = nN && !this.drawsHeld;
        let dN = tN.I.Fatal;
        const jN = uN.cursor,
          RN = HN.cursor,
          XN = FN.cursor;
        let gN, JN = null;
        const iN = this.handlers.onSends;
        try {
          const nN = (rN ? tN.$.Draws : 0) | (VN ? tN.$.NetAll : 0) | (iN ? tN.$.StopForSends : 0);
          dN = (0, BN.g)((() => {
            let eN = this.core.frame(NN, jN, KN.cursor, RN, nN, XN);
            for (; eN === tN.wd && iN;) {
              var ON;
              if (gN ??= null === (ON = this.gameHost) || void 0 === ON ? void 0 : ON.takeFault(), void 0 === gN && !this.takeSends(iN)) return tN.I.Fatal;
              eN = this.core.jh()
            }
            return eN
          }))
        } catch (lN) {
          JN = {
            error: lN
          }
        }
        this.coreReturnedMs = performance.now(), gN ??= null === (eN = this.gameHost) || void 0 === eN ? void 0 : eN.takeFault();
        const wN = this.stopped || null !== JN || void 0 !== gN;
        this.rings.reset(wN ? uN.cursor : jN, wN ? HN.cursor : RN, wN ? FN.cursor : XN);
        const GN = null === JN && void 0 === gN,
          sN = GN && !this.stopped && dN === tN.I.Fatal && 0 === this.core.zL(),
          cN = GN && !sN ? this.headerView() : null,
          oN = sN ? {
            ...null !== (yN = this.lastHeader) && void 0 !== yN ? yN : (0, tN.Je)(new Uint32Array(tN.eb)),
            status: tN.I.Fatal,
            lastError: tN.H.CoreBusy,
            lastErrorDetail: 0
          } : null === cN ? null : (0, tN.Je)(cN);
        var yN;
        null !== oN && (this.lastHeader = oN);
        const CN = null !== oN && dN !== tN.I.Fatal,
          MN = CN && null !== cN ? cN[tN.gb.NetInKept] : 0,
          DN = CN && MN <= fN && MN % 4 === 0 ? MN : null;
        var pN, vN;
        null !== oN && null !== DN && dN === tN.I.Errors && (null === (pN = (vN = this.handlers).onErrors) || void 0 === pN || pN.call(vN, oN));
        const IN = null === DN ? UN : this.readEvents(fN);
        if (KN.consume(fN - (null !== DN && void 0 !== DN ? DN : 0)), this.netKept = null !== DN && void 0 !== DN ? DN : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== JN) return this.crash(TN, void 0 === gN || gN instanceof ON.b ? JN.error : gN), !1;
        if (void 0 !== gN || null === oN) return this.crashOn(TN, gN), !1;
        if (sN) return this.crash(hN, null), !1;
        const SN = this.headerView()[tN.gb.FrameDraw];
        if (this.lastFrameKind = (0, LN.g)(rN, SN), dN === tN.I.Fatal) return this.crash(hN, null), !1;
        if (null === DN) return this.crash(YN, `the core kept ${MN} of ${fN} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const NN = this.frameEvents,
            nN = this.headerView();
          NN.ptr = nN[tN.gb.EventsPtr], NN.len = nN[tN.gb.EventsLen], NN.net = IN, NN.kind = this.lastFrameKind;
          try {
            this.eventWalker(NN)
          } catch (lN) {
            return this.crashOn(ZN, lN), !1
          }
          return this.handEnvEvents()
        }
        for (const tN of IN) {
          if (this.stopped) return !1;
          try {
            var kN, QN;
            null === (kN = (QN = this.handlers).onNetEvent) || void 0 === kN || kN.call(QN, tN)
          } catch (lN) {
            return this.crashOn(bN, lN), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const VN of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var NN, nN;
            null === (NN = (nN = this.handlers).onReconnectGrace) || void 0 === NN || NN.call(nN, VN)
          } catch (ON) {
            return this.crashOn(bN, ON), !1
          }
        }
        for (const VN of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var eN, tN;
            null === (eN = (tN = this.handlers).onEnvEvent) || void 0 === eN || eN.call(tN, VN)
          } catch (ON) {
            return this.crashOn(GN, ON), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(NN) {
        this.eventWalker = NN
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: NN
        } = this.rings;
        try {
          const nN = this.unsentUiPrefs;
          nN && NN.writeRecord(tN.ob.UiPrefs, 0, nN.nametagCutDistance, 0, (0, tN.Le)(nN)) && (this.unsentUiPrefs = null);
          const eN = this.unsentEnvPrefs;
          eN && NN.writeRecord(tN.ob.EnvPrefs, (0, tN.ne)(eN), eN.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const ON = this.unsentLookPrefs;
          ON && NN.writeRecord(tN.ob.Sensitivity, 0, ON.mouse, ON.touch, (0, dN.l)(ON.fovPercent)) && (this.unsentLookPrefs = null);
          let VN = 0;
          for (const {
              aux: tN,
              payload: uN
            }
            of this.unsentOptions) {
            if (!NN.writeOptions(tN, uN)) {
              if (NN.cursor > 0) break;
              this.optionsDropped++
            }
            VN++
          }
          VN > 0 && this.unsentOptions.splice(0, VN)
        } catch (nN) {
          return this.crash(XN, nN), !1
        }
        return !0
      }
      setHoldDraws(NN) {
        this.drawsHeld = NN
      }
      setUiPrefs(NN) {
        this.unsentUiPrefs = {
          ...NN
        }
      }
      setEnvPrefs(NN) {
        this.unsentEnvPrefs = {
          ...NN
        }
      }
      setLookPrefs(NN) {
        this.unsentLookPrefs = {
          ...NN
        }
      }
      queueOptions(NN, nN) {
        return !this.isStopped && (nN.byteLength > tN.ec.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: NN,
          payload: nN
        }), !0))
      }
      setChunkCap(NN) {
        return this.callCore("setChunkCap", null, (nN => nN.dHN(NN)))
      }
      shedMemory(NN) {
        const nN = this.callCore("shedMemory", null, (nN => nN.JHN(NN)));
        return 0 === nN ? null : nN
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (NN => {
          NN.WKN()
        }))
      }
      addDistanceInUse() {
        const NN = this.callCore("addDistanceInUse", null, (NN => NN.KKN()));
        return 0 === NN ? null : NN
      }
      setChunkAddDistance(NN, nN) {
        return this.callCore("setChunkAddDistance", !1, (eN => eN.rHN(NN, nN)))
      }
      setGameHost(NN) {
        return this.callCore("setGameHost", !1, (nN => (nN.sKN(NN), this.gameHost = NN, !0)))
      }
      setAntiCheatProbes(NN) {
        return this.callCore("setAntiCheatProbes", !1, (nN => nN.FHN(NN)))
      }
      setAmbientOcclusion(NN) {
        this.callCore("setAmbientOcclusion", void 0, (nN => {
          nN.HHN(NN)
        }))
      }
      setPoseLod(NN) {
        this.callCore("setPoseLod", void 0, (nN => {
          nN.THN(NN)
        }))
      }
      setDebugLog(NN, nN) {
        this.callCore(QN, void 0, (eN => {
          eN.fh(NN, nN)
        }))
      }
      takeDebugLog(NN) {
        return this.callCore(QN, [], (nN => nN.rh(NN)))
      }
      setTextureLayers(NN) {
        return this.callCore("setTextureLayers", !1, (nN => nN.gHN(NN)))
      }
      setBlockColours(NN) {
        let {
          blocks: nN,
          counts: eN,
          values: tN
        } = NN;
        return this.callCore("setBlockColours", !1, (NN => NN.buN(nN, eN, tN)))
      }
      terrainTextureNames() {
        return this.callCore(lN, [], (NN => NN.GHN()))
      }
      setTerrainTextures(NN, nN, eN, tN) {
        return this.callCore(lN, !1, (ON => ON.YHN(NN, eN, nN, tN)))
      }
      setShaderPack(NN, nN, eN, tN, ON, VN) {
        return this.callCore("setShaderPack", !1, (uN => {
          var KN, HN;
          return null !== (KN = null === (HN = uN.RHN) || void 0 === HN ? void 0 : HN.call(uN, NN, nN, eN, tN, ON, VN)) && void 0 !== KN && KN
        }))
      }
      warmBeforeJoin(NN, nN) {
        nN !== PN.Joined && (0, fN.f)(this.webGpu) || this.callCore(aN, void 0, (eN => {
          var tN;
          null === (tN = eN.bKN) || void 0 === tN || tN.call(eN, NN, nN)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(aN, null, (NN => {
          var nN, eN;
          return null !== (nN = null === (eN = NN.GKN) || void 0 === eN ? void 0 : eN.call(NN)) && void 0 !== nN ? nN : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(xN, null, (NN => {
          var nN, eN;
          return null !== (nN = null === (eN = NN.iHN) || void 0 === eN ? void 0 : eN.call(NN)) && void 0 !== nN ? nN : null
        }))
      }
      setSunShadowTexture(NN, nN, eN, tN, ON) {
        this.callCore(xN, void 0, (VN => {
          var uN;
          null === (uN = VN.XHN) || void 0 === uN || uN.call(VN, NN, nN, eN, tN, ON)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(xN, [], (NN => {
          var nN, eN;
          return null !== (nN = null === (eN = NN.ZHN) || void 0 === eN ? void 0 : eN.call(NN)) && void 0 !== nN ? nN : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(xN, null, (NN => {
          var nN, eN;
          return null !== (nN = null === (eN = NN.wHN) || void 0 === eN ? void 0 : eN.call(NN)) && void 0 !== nN ? nN : null
        }))
      }
      callCore(NN, nN, eN) {
        if (this.stopped) return nN;
        try {
          return eN(this.core)
        } catch (tN) {
          return this.crash(NN, tN), nN
        }
      }
      readEvents(NN) {
        this.netOffsets.length = 0;
        const nN = this.headerView(),
          eN = nN[tN.gb.EventsPtr],
          ON = nN[tN.gb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === ON) return UN;
        const VN = [],
          uN = this.memory().buffer;
        if (eN % 4 !== 0 || eN + ON > uN.byteLength) return this.crash(kN, `events of ${ON} bytes at ${eN} outside ${uN.byteLength} bytes of memory`), UN;
        const KN = new DataView(uN, eN, ON),
          HN = this.rings.net,
          FN = (nN, eN) => nN + eN <= NN ? HN.copyWritten(nN, eN) : null;
        let fN = 0;
        for (; fN < ON;) {
          const NN = fN + tN.S,
            nN = NN <= ON ? KN.getUint32(fN, !0) : -1,
            HN = nN >>> 16;
          if (nN < 0 || HN > ON - NN) return this.crash(kN, `event record at ${fN} overruns its ${ON} bytes`), UN;
          const GN = 65535 & nN,
            sN = nN => KN.getUint32(NN + 4 * nN, !0);
          if (GN === tN.U.RawMessage) {
            const NN = HN >= tN.Tc.BYTES ? 65535 & sN(1) : -1,
              nN = NN === tN.Tc.STRING_TYPE,
              eN = HN === (nN ? tN.Tc.STRING_TYPE_BYTES : tN.Tc.BYTES) ? FN(sN(2), sN(3)) : null,
              ON = nN && eN ? FN(sN(4), sN(5)) : null;
            if (!eN || nN && !ON) return this.crash(kN, `RawMessage at ${fN} of ${HN} bytes names bytes outside net-in`), UN;
            this.netOffsets.push(fN), VN.push({
              type: "message",
              conn: sN(0),
              tr: NN,
              payloadKind: sN(1) >>> 16,
              payload: eN,
              stringType: ON ? EN.decode(ON) : null
            })
          } else if (GN === tN.U.CoreErrors) {
            var rN, dN;
            const NN = HN >= 4 ? sN(0) : -1;
            if (NN < 0 || NN > tN.F.PAIRS_MAX || HN !== 4 * (tN.F.FIXED_WORDS + tN.F.PAIR_WORDS * NN)) return this.crash(kN, `CoreErrors at ${fN} of ${HN} bytes`), UN;
            const nN = [];
            for (let eN = 0; eN < NN; eN++) nN.push({
              code: sN(1 + 2 * eN),
              detail: sN(2 + 2 * eN)
            });
            null === (rN = (dN = this.handlers).onCoreErrors) || void 0 === rN || rN.call(dN, nN, sN(1 + 2 * NN))
          } else if (GN === tN.U.RenderReload) {
            var LN, BN;
            if (HN !== tN.fd.BYTES) return this.crash(kN, `RenderReload at ${fN} of ${HN} bytes`), UN;
            null === (LN = (BN = this.handlers).onRenderReload) || void 0 === LN || LN.call(BN, sN(0), sN(1), sN(2))
          } else if (GN === tN.U.JoinPreloadEnded) {
            var jN, TN;
            if (HN !== tN.tb.BYTES) return this.crash(kN, `JoinPreloadEnded at ${fN} of ${HN} bytes`), UN;
            null === (jN = (TN = this.handlers).onJoinPreloadEnded) || void 0 === jN || jN.call(TN, {
              chunks: sN(tN.tb.CHUNKS),
              bytes: sN(tN.tb.BYTES_HELD),
              asked: sN(tN.tb.ASKED),
              replaced: sN(tN.tb.REPLACED),
              dropped: sN(tN.tb.DROPPED)
            })
          } else if (GN === tN.U.Images) {
            var hN, RN;
            null === (hN = (RN = this.handlers).onImages) || void 0 === hN || hN.call(RN, new Uint8Array(uN.slice(eN + NN, eN + NN + HN)))
          } else if (GN === tN.U.ModelRequests)
            for (let eN = 0; eN < HN >>> 2; eN++) {
              var XN, YN;
              null === (XN = (YN = this.handlers).onModelRequest) || void 0 === XN || XN.call(YN, sN(eN))
            } else if (GN === tN.U.ModelTaken) {
              var gN, JN;
              if (HN < 4) return this.crash(kN, `ModelTaken at ${fN} of ${HN} bytes`), UN;
              const NN = new Uint32Array((HN >>> 2) - 1);
              for (let nN = 0; nN < NN.length; nN++) NN[nN] = sN(1 + nN);
              null === (gN = (JN = this.handlers).onModelTaken) || void 0 === gN || gN.call(JN, sN(0), NN)
            } else if (GN === tN.U.TerrainTexturesWanted) {
            var iN, wN;
            if (0 !== HN) return this.crash(kN, `TerrainTexturesWanted at ${fN} of ${HN} bytes`), UN;
            null === (iN = (wN = this.handlers).onTerrainTexturesWanted) || void 0 === iN || iN.call(wN)
          } else if (GN === tN.U.KeepAliveDue) {
            var ZN, bN;
            if (HN > tN.ub) return this.crash(kN, `KeepAliveDue at ${fN} of ${HN} bytes`), UN;
            null === (ZN = (bN = this.handlers).onKeepAlive) || void 0 === ZN || ZN.call(bN, new Uint8Array(uN, eN + NN, HN).slice())
          } else if (GN === tN.U.ConnectionState) {
            if (HN !== tN.t) return this.crash(kN, `ConnectionState at ${fN} of ${HN} bytes`), UN;
            this.netOffsets.push(fN), VN.push({
              type: "connection",
              conn: sN(0),
              phase: sN(1),
              code: 0 | sN(2)
            })
          } else if (GN === tN.U.EnvLighting || GN === tN.U.SkyImages) {
            if (HN !== (GN === tN.U.EnvLighting ? tN.R : tN.Bd)) return this.crash(kN, `event ${GN} at ${fN} of ${HN} bytes`), UN;
            this.envEvents.push({
              kind: GN,
              payload: new Uint8Array(uN.slice(eN + NN, eN + NN + HN))
            })
          } else if (GN === tN.U.ReconnectGrace) {
            if (HN !== tN.vc) return this.crash(kN, `ReconnectGrace at ${fN} of ${HN} bytes`), UN;
            const NN = sN(2);
            this.graceEvents.push({
              conn: sN(0),
              graceMs: sN(1),
              sessionBased: 0 !== (NN & tN.Uc.SessionBased),
              replayOffer: 0 !== (NN & tN.Uc.ReplayOffer)
            })
          }
          fN = NN + (0, tN.He)(HN)
        }
        return VN
      }
      takeSends(NN) {
        this.atSendsStop = !0;
        try {
          NN()
        } catch (nN) {
          this.crashOn(oN, nN)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(NN) {
        this.forEachOut(JN, "net-out", tN.gb.NetOutPtr, tN.gb.NetOutLen, tN.Wb, 0, ((nN, eN, ON, VN) => {
          const uN = (0, tN.we)(eN);
          uN === tN._b.Frame ? NN((0, tN.te)(eN), ON) : this.crash(JN, `net-out record at ${VN} is kind ${uN}, not a frame`)
        }))
      }
      forEachWorkerOut(NN) {
        this.forEachOut(iN, "worker-out", tN.gb.WorkerOutPtr, tN.gb.WorkerOutLen, tN.Od, 4, ((nN, eN, ON, VN) => {
          const uN = 255 & nN,
            KN = uN === tN.de.Init ? this.initOf(ON, VN) : ON;
          null !== KN && NN(uN, nN >>> 8 & 16777215, KN)
        }))
      }
      initOf(NN, nN) {
        const eN = this.memory().buffer;
        if (NN.byteLength !== tN.hb) return this.crash(iN, `worker-out Init record at ${nN} is ${NN.byteLength} bytes, not a view`), null;
        const ON = new DataView(NN.buffer, NN.byteOffset, tN.hb),
          VN = ON.getUint32(0, !0),
          uN = ON.getUint32(4, !0);
        return VN + uN > eN.byteLength ? (this.crash(iN, `worker-out Init record at ${nN} names ${uN} bytes at ${VN} outside ${eN.byteLength} bytes of memory`), null) : new Uint8Array(eN, VN, uN)
      }
      forEachOut(NN, nN, eN, ON, VN, uN, KN) {
        if (!this.headerReadable()) return;
        const HN = this.headerView(),
          FN = HN[eN],
          fN = HN[ON];
        if (0 === fN) return;
        const rN = this.memory().buffer;
        if (FN % 4 !== 0 || FN + fN > rN.byteLength) return void this.crash(NN, `${nN} of ${fN} bytes at ${FN} outside ${rN.byteLength} bytes of memory`);
        const dN = new DataView(rN, FN, fN);
        let LN = 0;
        for (; LN < fN;) {
          const eN = LN + VN,
            ON = eN <= fN ? dN.getUint32(LN + uN, !0) : -1;
          if (ON < 0 || ON > fN - eN) return void this.crash(NN, `${nN} record at ${LN} overruns its ${fN} bytes`);
          if (KN(dN.getUint32(LN, !0), dN.getUint32(LN + 4, !0), new Uint8Array(rN, FN + eN, ON), LN), this.stopped) return;
          LN = eN + (0, tN.He)(ON)
        }
      }
      forEachEvent(NN) {
        if (this.stopped || null === this.lastHeader) return;
        const nN = this.headerView(),
          eN = nN[tN.gb.EventsPtr],
          ON = nN[tN.gb.EventsLen];
        if (0 === ON) return;
        const VN = this.memory().buffer;
        if (eN % 4 !== 0 || eN + ON > VN.byteLength) return void this.crash(kN, `events of ${ON} bytes at ${eN} outside ${VN.byteLength} bytes of memory`);
        const uN = new DataView(VN, eN, ON);
        let KN = 0;
        for (; KN < ON;) {
          const nN = KN + tN.S,
            eN = nN <= ON ? uN.getUint32(KN, !0) : -1,
            VN = eN >>> 16;
          if (eN < 0 || VN > ON - nN) return void this.crash(kN, `event record at ${KN} overruns its ${ON} bytes`);
          NN(65535 & eN, uN, nN, VN), KN = nN + (0, tN.He)(VN)
        }
      }
      crashOn(NN, nN) {
        nN instanceof ON.b ? this.crash(kN, nN.message) : this.crash(NN, nN)
      }
      crash(NN, nN) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: NN,
          error: nN,
          header: this.lastHeader
        }))
      }
      headerWord(NN) {
        return this.headerReadable() ? this.headerView()[NN] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(NN) {
        const nN = this.loadCountWords();
        return null !== nN && (NN.chunksReceived = nN[tN.Fb.ChunksReceived], NN.chunksCancelled = this.headerView()[tN.gb.ChunksCancelled], NN.chunksStored = nN[tN.Fb.ChunksStored], NN.jobsSent = nN[tN.Fb.JobsSent], NN.jobsDone = nN[tN.Fb.JobsDone], NN.jobsInFlight = nN[tN.Fb.JobsInFlight], NN.workersLive = nN[tN.Fb.WorkersLive], NN.workersRetired = nN[tN.Fb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var NN, nN;
        const eN = null !== (NN = null === (nN = this.loadCountWords()) || void 0 === nN ? void 0 : nN[tN.Fb.ViewQueuedPrograms]) && void 0 !== NN ? NN : 0;
        return 0 === eN ? null : eN - 1
      }
      readFirstViewWait(NN, nN) {
        const eN = this.loadCountWords();
        return null === eN ? null : [eN[tN.Fb.FirstViewLinkMs], eN[tN.Fb.FirstViewTerrainMs], eN[tN.Fb.FirstViewHeldMs], eN[tN.Fb.FirstViewOtherMs], eN[tN.Fb.FirstViewGaps], eN[tN.Fb.FirstViewGapMs], NN, nN]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const NN = this.core.Fh();
        if (0 === NN) return null;
        const nN = this.memory().buffer;
        return nN !== this.loadCountsBuffer && (this.loadCountsBuffer = nN, this.loadCounts = new Uint32Array(nN, NN, tN.wb)), this.loadCounts
      }
      headerView() {
        const NN = this.memory().buffer;
        return NN !== this.headerBuffer && (this.headerBuffer = NN, this.header = new Uint32Array(NN, this.core.zL(), tN.eb)), this.header
      }
    }
  },
  40057: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => VN
    });
    var tN = eN(7024);
    let ON = null;

    function VN(NN) {
      ON = {
        scanned: !1
      };
      try {
        return NN()
      } finally {
        ON = null
      }
    }

    function uN() {
      const NN = ON;
      if (null === NN) return (0, tN.f)();
      const nN = (0, tN.f)(!NN.scanned);
      return NN.scanned = !0, nN
    }
  },
  40174: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN
    });
    const tN = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39653: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      h: () => FN,
      k: () => uN,
      o: () => rN
    });
    var tN = eN(39641),
      ON = eN(12);
    const VN = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function uN(NN) {
      if (NN instanceof WebAssembly.RuntimeError) return !0;
      const nN = NN instanceof Error ? NN.stack : void 0;
      return "string" === typeof nN && VN.test(nN)
    }

    function KN(NN, nN, eN) {
      var ON;
      const uN = NN instanceof Error ? NN.name : "thrown",
        KN = (NN instanceof Error && null !== (ON = NN.stack) && void 0 !== ON ? ON : "").split("\n").filter((NN => VN.test(NN))).slice(0, 8).map((NN => NN.trim())),
        HN = null === nN ? "wasm memory unknown" : `wasm memory ${Math.round(nN/2**20)} MB`,
        FN = null === eN.panic ? "" : `, panic: ${(0,tN.j)(eN.panic)}`,
        fN = `${uN}: ${NN instanceof Error?NN.message:String(NN)}`;
      return `${(0,tN.p)(eN.kind,eN.refusedBytes)} ${fN} (${HN})${FN}${KN.length>0?` | ${KN.join(" < ")}`:""}`
    }
    const HN = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function FN(NN) {
      var nN;
      let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(NN instanceof Error) || !HN.test(NN.message)) return {};
      if (!("detached" in eN)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, ON.O)(null === (nN = (0, ON.I)(eN, "detached")) || void 0 === nN ? void 0 : nN.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const fN = 500;

    function rN(NN) {
      let nN = "[object Object]";
      try {
        nN = String(NN)
      } catch {}
      if ("[object Object]" !== nN) return nN;
      try {
        var eN, tN;
        return null !== (eN = null === (tN = JSON.stringify(NN)) || void 0 === tN ? void 0 : tN.slice(0, fN)) && void 0 !== eN ? eN : nN
      } catch {
        return nN
      }
    }
  },
  39641: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN,
      f: () => VN,
      j: () => HN,
      m: () => uN,
      p: () => ON
    });
    const tN = /^alloc_failed (\d+) bytes$/;

    function ON(NN, nN) {
      return VN(NN, nN) ? `trap=alloc_failed ${nN} bytes` : `trap=${NN}`
    }

    function VN(NN, nN) {
      return "unreachable" === NN && nN > 0
    }

    function uN(NN, nN, eN) {
      const tN = function(NN) {
        return NN instanceof WebAssembly.RuntimeError ? /unreachable/i.test(NN.message) ? "unreachable" : /out of bounds/i.test(NN.message) ? "out_of_bounds" : "runtime_error" : (NN instanceof RangeError || NN instanceof Error && "InternalError" === NN.name) && /call stack|recursion/i.test(NN.message) ? "stack_overflow" : "js_error"
      }(NN);
      if ("unreachable" !== tN) return {
        kind: tN,
        panic: null,
        refusedBytes: 0
      };
      const ON = nN(),
        VN = eN();
      return {
        kind: tN,
        panic: VN > 0 ? null : ON,
        refusedBytes: VN
      }
    }
    const KN = 300;

    function HN(NN) {
      return NN.replace(/\s*\n\s*/g, " / ").slice(0, KN)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);