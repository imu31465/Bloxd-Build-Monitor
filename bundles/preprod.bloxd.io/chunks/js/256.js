export const id = 256;
export const ids = [256];
export const modules = {
  38789: (VV, XV, PV) => {
    function tV(VV, XV, PV) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(VV, XV).getContext("2d", PV);
      const tV = document.createElement("canvas");
      return tV.width = VV, tV.height = XV, tV.getContext("2d", PV)
    }

    function pV(VV, XV) {
      return VV.getContext("2d", XV)
    }
    PV.d(XV, {
      c: () => pV,
      d: () => tV
    })
  },
  39027: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV
    });
    const tV = 1 << 20,
      pV = 1 << 21,
      fV = 1024,
      IV = 2048;

    function SV(VV, XV, PV) {
      const SV = VV + tV,
        gV = XV + fV,
        jV = PV + tV;
      return SV < 0 || SV >= pV || jV < 0 || jV >= pV || gV < 0 || gV >= IV ? -1 : (SV * pV + jV) * IV + gV
    }
  },
  39024: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      f: () => IV,
      j: () => pV,
      l: () => fV,
      n: () => ZV,
      r: () => jV,
      t: () => gV,
      u: () => SV
    });
    PV(4397);
    PV(39027);

    function tV(VV) {}

    function pV(VV) {}

    function fV(VV) {}

    function IV(VV) {}

    function SV(VV) {}

    function gV(VV, XV, PV) {}

    function jV(VV) {}

    function ZV(VV) {}
  },
  39012: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => UV,
      h: () => wV,
      j: () => yV,
      l: () => WV,
      p: () => RV,
      t: () => iV,
      v: () => zV,
      w: () => YV,
      A: () => eV,
      E: () => sV,
      H: () => rV,
      J: () => GV,
      M: () => EV,
      P: () => QV,
      R: () => AV,
      S: () => uV,
      T: () => DV
    });
    var tV = PV(6229),
      pV = PV(39019),
      fV = (PV(39024), PV(11));
    class IV {
      constructor(VV, XV) {
        this.memory = VV, this.access = XV, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.yc = 0, this.u32 = new fV.g(0), this.f32 = new fV.d(0), this.u8 = new fV.b(0), this.dataView = new fV.f(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.yc = this.access.yc(), this.buffer = (0, fV.w)(this.memory()), this.u32 = new fV.g(this.buffer, this.ptr, this.yc >>> 2), this.f32 = new fV.d(this.buffer, this.ptr, this.yc >>> 2), this.u8 = new fV.b(this.buffer, this.ptr, this.yc), this.dataView = new fV.f(this.buffer, this.ptr, this.yc)
      }
      ensureViews() {
        (0, fV.w)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(VV) {
        return !!this.fits(VV) || (this.dropped++, !1)
      }
      fits(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const PV = XV + VV;
        return PV <= this.yc || PV <= tV.Yc && 0 !== this.access.reserve(PV) && (this.refresh(), PV <= this.yc)
      }
      consume(VV) {
        const XV = this.cursor - VV;
        XV > 0 && VV > 0 && (this.ensureViews(), this.u8.copyWithin(0, VV, this.cursor)), this.cursor = XV > 0 ? XV : 0
      }
      writeRecord(VV, XV, PV, pV, fV) {
        if (!this.room(tV.vb)) return !1;
        const IV = this.cursor >>> 2;
        return this.u32[IV] = 65535 & VV | (65535 & XV) << 16, this.f32[IV + 1] = PV, this.f32[IV + 2] = pV, this.u32[IV + 3] = fV >>> 0, this.cursor += tV.vb, !0
      }
      writeOptions(VV, XV) {
        const PV = XV.byteLength,
          pV = tV.vb + (0, tV.Ie)(PV);
        if (!this.fits(pV)) return !1;
        const fV = this.cursor,
          IV = fV >>> 2;
        this.u32[IV] = tV.zb.Options, this.u32[IV + 1] = PV, this.u32[IV + 2] = 0, this.u32[IV + 3] = VV >>> 0;
        const SV = fV + tV.vb;
        return this.u8.set(XV, SV), this.u8.fill(0, SV + PV, fV + pV), this.cursor += pV, !0
      }
      writeWorkerRecord(VV, XV, PV, pV, fV, IV) {
        const SV = IV.byteLength,
          gV = tV.$d + (0, tV.Ie)(SV);
        if (SV > tV.Yd) return this.dropped++, !1;
        if (!this.room(gV)) return !1;
        const jV = this.cursor,
          ZV = jV >>> 2;
        this.u32[ZV] = VV >>> 0, this.u32[ZV + 1] = 65535 & XV | (65535 & PV) << 16, this.u32[ZV + 2] = pV >>> 0, this.u32[ZV + 3] = fV >>> 0, this.u32[ZV + 4] = SV;
        const cV = jV + tV.$d;
        return this.u8.set(IV, cV), this.u8.fill(0, cV + SV, jV + gV), this.cursor += gV, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(VV, XV) {
        return this.writeNet(tV.kc.Frame, VV, XV)
      }
      writeOpen(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(tV.kc.Open, VV, gV(XV))
      }
      writeClose(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(tV.kc.Close, VV, gV(XV))
      }
      writeNet(VV, XV, PV) {
        const pV = PV.byteLength,
          fV = tV.hc + (0, tV.Ie)(pV);
        if (pV > tV.ec) return this.dropped++, !1;
        if (!this.room(fV)) return !1;
        const IV = this.cursor;
        this.u32[IV >>> 2] = pV, this.u32[1 + (IV >>> 2)] = (0, tV.Be)(VV, XV);
        const SV = IV + tV.hc;
        return this.u8.set(PV, SV), this.u8.fill(0, SV + pV, IV + fV), this.cursor += fV, !0
      }
      sc(VV, XV, PV) {
        const pV = tV.w + (0, tV.Ie)(PV);
        if (!this.room(pV)) return -1;
        const fV = this.cursor;
        this.u32[fV >>> 2] = 65535 & VV | (65535 & XV) << 16, this.u32[1 + (fV >>> 2)] = PV;
        const IV = fV + tV.w;
        return this.u8.fill(0, IV, fV + pV), this.cursor += pV, IV
      }
      growForCmd(VV) {
        return this.fits(tV.w + (0, tV.Ie)(VV), 0)
      }
      writeCmd(VV, XV, PV) {
        const tV = this.sc(VV, XV, PV.byteLength);
        return !(tV < 0) && (this.u8.set(PV, tV), !0)
      }
      copyWritten(VV, XV) {
        return this.ensureViews(), this.u8.slice(VV, VV + XV)
      }
    }
    const SV = new fV.b(0);

    function gV(VV) {
      if (0 === VV) return SV;
      const XV = new fV.b(tV.fc);
      for (let PV = 0; PV < tV.fc; PV++) XV[PV] = VV >>> 8 * PV & 255;
      return XV
    }
    class jV {
      constructor(VV, XV) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new IV(XV, {
          ptr: () => VV.jb(),
          yc: () => VV.ZIV(),
          reserve: XV => VV.zIV(XV)
        }), this.net = new IV(XV, {
          ptr: () => VV.YIV(),
          yc: () => VV.sIV(),
          reserve: XV => VV.uIV(XV)
        }), this.worker = new IV(XV, {
          ptr: () => VV.ZSV(),
          yc: () => VV.jSV(),
          reserve: XV => VV.vIV(XV)
        }), this.cmd = new IV(XV, {
          ptr: () => VV.RfV(),
          yc: () => VV.JfV(),
          reserve: XV => VV.NfV(XV)
        })
      }
      reset(VV, XV, PV) {
        this.input.consume(VV), this.worker.consume(XV), this.cmd.consume(PV)
      }
    }
    var ZV = PV(4595),
      cV = PV(38715),
      bV = PV(3707),
      kV = PV(6225),
      LV = PV(39035);
    const TV = 1 << 24,
      wV = "coreFrame",
      nV = "fatalStatus",
      eV = "otherCall",
      sV = "coreRings",
      YV = "netIn",
      UV = "abi",
      CV = "netOut",
      lV = "workerOut",
      EV = "worldgenHost",
      OV = "eventWalker",
      FV = "netEvent",
      KV = "envEvent",
      rV = "sharedTables",
      WV = "inputAction",
      dV = "frameSends",
      aV = new Set([OV, FV, KV, dV, WV, rV]),
      iV = "wasmMemory",
      zV = "meshHost";

    function uV(VV, XV) {
      VV.forEachWorkerOut(((PV, pV, fV) => {
        if ((0, tV.te)(PV)) try {
          var IV;
          null === (IV = XV.worldgen) || void 0 === IV || IV.take(PV, fV)
        } catch (gV) {
          VV.crash(EV, gV)
        } else try {
          var SV;
          null === (SV = XV.mesh) || void 0 === SV || SV.take(PV, pV, fV)
        } catch (gV) {
          VV.crash(zV, gV)
        }
      }))
    }
    const vV = 1048576;

    function DV(VV, XV) {
      let PV = !1;
      const tV = () => {
        PV = !1, XV()
      };
      return () => {
        !PV && VV.cursor >= vV && (PV = !0, queueMicrotask(tV))
      }
    }
    const BV = new Set([nV, eV, EV, zV]);

    function QV(VV) {
      return aV.has(VV.site) ? VV.error instanceof WebAssembly.RuntimeError || (0, pV.i)(VV.error) : !BV.has(VV.site) && VV.error instanceof Error
    }
    const oV = "events",
      hV = [],
      qV = "debugLog",
      GV = "terrainTextures",
      JV = "sunShadowTextures",
      NV = "joinWarm",
      RV = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      MV = new TextDecoder;

    function AV(VV, XV) {
      const {
        site: PV,
        error: pV,
        header: fV
      } = VV, IV = fV ? (0, tV.qe)(fV.lastError) : "noFrame", SV = `CORE-${PV===nV?IV:PV}`, gV = null === pV || void 0 === pV ? "" : ` ${(0,cV.k)(pV)}`, jV = {
        site: PV,
        wasmBuild: XV.wasm,
        clientVersion: XV.client
      };
      return fV && (jV.status = String(fV.status), jV.lastError = IV, jV.lastErrorCode = String(fV.lastError), jV.lastErrorDetail = String(fV.lastErrorDetail), jV.errorCount = String(fV.errorCount), jV.frameIndex = String(fV.frameIndex), jV.tickIndex = String(fV.tickIndex)), {
        code: SV,
        message: `core ${PV}, last error ${IV};${gV}`,
        details: jV
      }
    }
    class yV {
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = VV, this.memory = XV, this.handlers = PV, this.webGpu = tV, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: hV,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new jV(VV, XV)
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
      framePaces(VV) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.SIV(VV)
        } catch (XV) {
          return this.crash(wV, XV), !1
        }
      }
      renderMid(VV) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return tV.Wb.Refused;
        try {
          return this.core.Pn(VV, this.rings.input.cursor)
        } catch (XV) {
          return this.crash(wV, XV), tV.Wb.Refused
        }
      }
      midRefusal(VV) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.eIV) return TV;
        try {
          return this.core.eIV(VV)
        } catch (XV) {
          return this.crash(wV, XV), TV
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(VV, XV) {
        var PV;
        let fV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: IV,
          net: SV,
          worker: gV,
          cmd: jV
        } = this.rings, ZV = SV.cursor, cV = XV && !this.drawsHeld;
        let bV = tV.K.Fatal;
        const TV = IV.cursor,
          eV = gV.cursor,
          sV = jV.cursor;
        let UV, CV = null;
        const lV = this.handlers.onSends;
        try {
          const XV = (cV ? tV.eb.Draws : 0) | (fV ? tV.eb.NetAll : 0) | (lV ? tV.eb.StopForSends : 0);
          bV = (0, LV.g)((() => {
            let PV = this.core.frame(VV, TV, SV.cursor, eV, XV, sV);
            for (; PV === tV.Fd && lV;) {
              var pV;
              if (UV ??= null === (pV = this.gameHost) || void 0 === pV ? void 0 : pV.takeFault(), void 0 === UV && !this.takeSends(lV)) return tV.K.Fatal;
              PV = this.core.Zn()
            }
            return PV
          }))
        } catch (GV) {
          CV = {
            error: GV
          }
        }
        UV ??= null === (PV = this.gameHost) || void 0 === PV ? void 0 : PV.takeFault();
        const EV = this.stopped || null !== CV || void 0 !== UV;
        this.rings.reset(EV ? IV.cursor : TV, EV ? gV.cursor : eV, EV ? jV.cursor : sV);
        const KV = null === CV && void 0 === UV,
          rV = KV && !this.stopped && bV === tV.K.Fatal && 0 === this.core.hk(),
          WV = KV && !rV ? this.headerView() : null,
          dV = rV ? {
            ...null !== (aV = this.lastHeader) && void 0 !== aV ? aV : (0, tV.Me)(new Uint32Array(tV.ib)),
            status: tV.K.Fatal,
            lastError: tV.J.CoreBusy,
            lastErrorDetail: 0
          } : null === WV ? null : (0, tV.Me)(WV);
        var aV;
        null !== dV && (this.lastHeader = dV);
        const iV = null !== dV && bV !== tV.K.Fatal,
          zV = iV && null !== WV ? WV[tV.lb.NetInKept] : 0,
          uV = iV && zV <= ZV && zV % 4 === 0 ? zV : null;
        var vV, DV;
        null !== dV && null !== uV && bV === tV.K.Errors && (null === (vV = (DV = this.handlers).onErrors) || void 0 === vV || vV.call(DV, dV));
        const BV = null === uV ? hV : this.readEvents(ZV);
        if (SV.consume(ZV - (null !== uV && void 0 !== uV ? uV : 0)), this.netKept = null !== uV && void 0 !== uV ? uV : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== CV) return this.crash(wV, void 0 === UV || UV instanceof pV.d ? CV.error : UV), !1;
        if (void 0 !== UV || null === dV) return this.crashOn(wV, UV), !1;
        if (rV) return this.crash(nV, null), !1;
        const QV = this.headerView()[tV.lb.FrameDraw];
        if (this.lastFrameKind = (0, kV.f)(cV, QV), bV === tV.K.Fatal) return this.crash(nV, null), !1;
        if (null === uV) return this.crash(YV, `the core kept ${zV} of ${ZV} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const VV = this.frameEvents,
            XV = this.headerView();
          VV.ptr = XV[tV.lb.EventsPtr], VV.len = XV[tV.lb.EventsLen], VV.net = BV, VV.kind = this.lastFrameKind;
          try {
            this.eventWalker(VV)
          } catch (GV) {
            return this.crashOn(OV, GV), !1
          }
          return this.handEnvEvents()
        }
        for (const tV of BV) {
          if (this.stopped) return !1;
          try {
            var oV, qV;
            null === (oV = (qV = this.handlers).onNetEvent) || void 0 === oV || oV.call(qV, tV)
          } catch (GV) {
            return this.crashOn(FV, GV), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const fV of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var VV, XV;
            null === (VV = (XV = this.handlers).onReconnectGrace) || void 0 === VV || VV.call(XV, fV)
          } catch (pV) {
            return this.crashOn(FV, pV), !1
          }
        }
        for (const fV of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var PV, tV;
            null === (PV = (tV = this.handlers).onEnvEvent) || void 0 === PV || PV.call(tV, fV)
          } catch (pV) {
            return this.crashOn(KV, pV), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(VV) {
        this.eventWalker = VV
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: VV
        } = this.rings;
        try {
          const XV = this.unsentUiPrefs;
          XV && VV.writeRecord(tV.zb.UiPrefs, 0, XV.nametagCutDistance, 0, (0, tV.Pe)(XV)) && (this.unsentUiPrefs = null);
          const PV = this.unsentEnvPrefs;
          PV && VV.writeRecord(tV.zb.EnvPrefs, (0, tV.re)(PV), PV.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const pV = this.unsentLookPrefs;
          pV && VV.writeRecord(tV.zb.Sensitivity, 0, pV.mouse, pV.touch, (0, bV.k)(pV.fovPercent)) && (this.unsentLookPrefs = null);
          let fV = 0;
          for (const {
              aux: tV,
              payload: IV
            }
            of this.unsentOptions) {
            if (!VV.writeOptions(tV, IV)) {
              if (VV.cursor > 0) break;
              this.optionsDropped++
            }
            fV++
          }
          fV > 0 && this.unsentOptions.splice(0, fV)
        } catch (XV) {
          return this.crash(sV, XV), !1
        }
        return !0
      }
      setHoldDraws(VV) {
        this.drawsHeld = VV
      }
      setUiPrefs(VV) {
        this.unsentUiPrefs = {
          ...VV
        }
      }
      setEnvPrefs(VV) {
        this.unsentEnvPrefs = {
          ...VV
        }
      }
      setLookPrefs(VV) {
        this.unsentLookPrefs = {
          ...VV
        }
      }
      queueOptions(VV, XV) {
        return !this.isStopped && (XV.byteLength > tV.qc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: VV,
          payload: XV
        }), !0))
      }
      setChunkCap(VV) {
        return this.callCore("setChunkCap", null, (XV => XV.NIV(VV)))
      }
      shedMemory(VV) {
        const XV = this.callCore("shedMemory", null, (XV => XV.tSV(VV)));
        return 0 === XV ? null : XV
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (VV => {
          VV.KIV()
        }))
      }
      addDistanceInUse() {
        const VV = this.callCore("addDistanceInUse", null, (VV => VV.vfV()));
        return 0 === VV ? null : VV
      }
      setChunkAddDistance(VV, XV) {
        return this.callCore("setChunkAddDistance", !1, (PV => PV.JIV(VV, XV)))
      }
      setGameHost(VV) {
        return this.callCore("setGameHost", !1, (XV => (XV.IIV(VV), this.gameHost = VV, !0)))
      }
      setAntiCheatProbes(VV) {
        return this.callCore("setAntiCheatProbes", !1, (XV => XV.qIV(VV)))
      }
      setAmbientOcclusion(VV) {
        this.callCore("setAmbientOcclusion", void 0, (XV => {
          XV.hIV(VV)
        }))
      }
      setPoseLod(VV) {
        this.callCore("setPoseLod", void 0, (XV => {
          XV.xIV(VV)
        }))
      }
      setDebugLog(VV, XV) {
        this.callCore(qV, void 0, (PV => {
          PV.pn(VV, XV)
        }))
      }
      takeDebugLog(VV) {
        return this.callCore(qV, [], (XV => XV.fn(VV)))
      }
      setTextureLayers(VV) {
        return this.callCore("setTextureLayers", !1, (XV => XV.PSV(VV)))
      }
      setBlockColours(VV) {
        let {
          blocks: XV,
          counts: PV,
          values: tV
        } = VV;
        return this.callCore("setBlockColours", !1, (VV => VV.pfV(XV, PV, tV)))
      }
      terrainTextureNames() {
        return this.callCore(GV, [], (VV => VV.gSV()))
      }
      setTerrainTextures(VV, XV, PV, tV) {
        return this.callCore(GV, !1, (pV => pV.XSV(VV, PV, XV, tV)))
      }
      setShaderPack(VV, XV, PV, tV, pV, fV) {
        return this.callCore("setShaderPack", !1, (IV => {
          var SV, gV;
          return null !== (SV = null === (gV = IV.mIV) || void 0 === gV ? void 0 : gV.call(IV, VV, XV, PV, tV, pV, fV)) && void 0 !== SV && SV
        }))
      }
      warmBeforeJoin(VV, XV) {
        XV !== RV.Joined && (0, ZV.h)(this.webGpu) || this.callCore(NV, void 0, (PV => {
          var tV;
          null === (tV = PV.fIV) || void 0 === tV || tV.call(PV, VV, XV)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(NV, null, (VV => {
          var XV, PV;
          return null !== (XV = null === (PV = VV.IfV) || void 0 === PV ? void 0 : PV.call(VV)) && void 0 !== XV ? XV : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(JV, null, (VV => {
          var XV, PV;
          return null !== (XV = null === (PV = VV.pSV) || void 0 === PV ? void 0 : PV.call(VV)) && void 0 !== XV ? XV : null
        }))
      }
      setSunShadowTexture(VV, XV, PV, tV, pV) {
        this.callCore(JV, void 0, (fV => {
          var IV;
          null === (IV = fV.VSV) || void 0 === IV || IV.call(fV, VV, XV, PV, tV, pV)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(JV, [], (VV => {
          var XV, PV;
          return null !== (XV = null === (PV = VV.ISV) || void 0 === PV ? void 0 : PV.call(VV)) && void 0 !== XV ? XV : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(JV, null, (VV => {
          var XV, PV;
          return null !== (XV = null === (PV = VV.fSV) || void 0 === PV ? void 0 : PV.call(VV)) && void 0 !== XV ? XV : null
        }))
      }
      callCore(VV, XV, PV) {
        if (this.stopped) return XV;
        try {
          return PV(this.core)
        } catch (tV) {
          return this.crash(VV, tV), XV
        }
      }
      readEvents(VV) {
        this.netOffsets.length = 0;
        const XV = this.headerView(),
          PV = XV[tV.lb.EventsPtr],
          pV = XV[tV.lb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === pV) return hV;
        const fV = [],
          IV = this.memory().buffer;
        if (PV % 4 !== 0 || PV + pV > IV.byteLength) return this.crash(oV, `events of ${pV} bytes at ${PV} outside ${IV.byteLength} bytes of memory`), hV;
        const SV = new DataView(IV, PV, pV),
          gV = this.rings.net,
          jV = (XV, PV) => XV + PV <= VV ? gV.copyWritten(XV, PV) : null;
        let ZV = 0;
        for (; ZV < pV;) {
          const VV = ZV + tV.W,
            XV = VV <= pV ? SV.getUint32(ZV, !0) : -1,
            gV = XV >>> 16;
          if (XV < 0 || gV > pV - VV) return this.crash(oV, `event record at ${ZV} overruns its ${pV} bytes`), hV;
          const KV = 65535 & XV,
            rV = XV => SV.getUint32(VV + 4 * XV, !0);
          if (KV === tV.X.RawMessage) {
            const VV = gV >= tV._c.BYTES ? 65535 & rV(1) : -1,
              XV = VV === tV._c.STRING_TYPE,
              PV = gV === (XV ? tV._c.STRING_TYPE_BYTES : tV._c.BYTES) ? jV(rV(2), rV(3)) : null,
              pV = XV && PV ? jV(rV(4), rV(5)) : null;
            if (!PV || XV && !pV) return this.crash(oV, `RawMessage at ${ZV} of ${gV} bytes names bytes outside net-in`), hV;
            this.netOffsets.push(ZV), fV.push({
              type: "message",
              conn: rV(0),
              WI: VV,
              payloadKind: rV(1) >>> 16,
              payload: PV,
              stringType: pV ? MV.decode(pV) : null
            })
          } else if (KV === tV.X.CoreErrors) {
            var cV, bV;
            const VV = gV >= 4 ? rV(0) : -1;
            if (VV < 0 || VV > tV.I.PAIRS_MAX || gV !== 4 * (tV.I.FIXED_WORDS + tV.I.PAIR_WORDS * VV)) return this.crash(oV, `CoreErrors at ${ZV} of ${gV} bytes`), hV;
            const XV = [];
            for (let PV = 0; PV < VV; PV++) XV.push({
              code: rV(1 + 2 * PV),
              detail: rV(2 + 2 * PV)
            });
            null === (cV = (bV = this.handlers).onCoreErrors) || void 0 === cV || cV.call(bV, XV, rV(1 + 2 * VV))
          } else if (KV === tV.X.RenderReload) {
            var kV, LV;
            if (gV !== tV.od.BYTES) return this.crash(oV, `RenderReload at ${ZV} of ${gV} bytes`), hV;
            null === (kV = (LV = this.handlers).onRenderReload) || void 0 === kV || kV.call(LV, rV(0), rV(1), rV(2))
          } else if (KV === tV.X.JoinPreloadEnded) {
            var TV, wV;
            if (gV !== tV.Fb.BYTES) return this.crash(oV, `JoinPreloadEnded at ${ZV} of ${gV} bytes`), hV;
            null === (TV = (wV = this.handlers).onJoinPreloadEnded) || void 0 === TV || TV.call(wV, {
              chunks: rV(tV.Fb.CHUNKS),
              bytes: rV(tV.Fb.BYTES_HELD),
              asked: rV(tV.Fb.ASKED),
              replaced: rV(tV.Fb.REPLACED),
              dropped: rV(tV.Fb.DROPPED)
            })
          } else if (KV === tV.X.Images) {
            var nV, eV;
            null === (nV = (eV = this.handlers).onImages) || void 0 === nV || nV.call(eV, new Uint8Array(IV.slice(PV + VV, PV + VV + gV)))
          } else if (KV === tV.X.ModelRequests)
            for (let PV = 0; PV < gV >>> 2; PV++) {
              var sV, YV;
              null === (sV = (YV = this.handlers).onModelRequest) || void 0 === sV || sV.call(YV, rV(PV))
            } else if (KV === tV.X.ModelTaken) {
              var UV, CV;
              if (gV < 4) return this.crash(oV, `ModelTaken at ${ZV} of ${gV} bytes`), hV;
              const VV = new Uint32Array((gV >>> 2) - 1);
              for (let XV = 0; XV < VV.length; XV++) VV[XV] = rV(1 + XV);
              null === (UV = (CV = this.handlers).onModelTaken) || void 0 === UV || UV.call(CV, rV(0), VV)
            } else if (KV === tV.X.TerrainTexturesWanted) {
            var lV, EV;
            if (0 !== gV) return this.crash(oV, `TerrainTexturesWanted at ${ZV} of ${gV} bytes`), hV;
            null === (lV = (EV = this.handlers).onTerrainTexturesWanted) || void 0 === lV || lV.call(EV)
          } else if (KV === tV.X.KeepAliveDue) {
            var OV, FV;
            if (gV > tV.Hb) return this.crash(oV, `KeepAliveDue at ${ZV} of ${gV} bytes`), hV;
            null === (OV = (FV = this.handlers).onKeepAlive) || void 0 === OV || OV.call(FV, new Uint8Array(IV, PV + VV, gV).slice())
          } else if (KV === tV.X.ConnectionState) {
            if (gV !== tV.z) return this.crash(oV, `ConnectionState at ${ZV} of ${gV} bytes`), hV;
            this.netOffsets.push(ZV), fV.push({
              type: "connection",
              conn: rV(0),
              phase: rV(1),
              code: 0 | rV(2)
            })
          } else if (KV === tV.X.EnvLighting || KV === tV.X.SkyImages) {
            if (gV !== (KV === tV.X.EnvLighting ? tV.T : tV.Md)) return this.crash(oV, `event ${KV} at ${ZV} of ${gV} bytes`), hV;
            this.envEvents.push({
              kind: KV,
              payload: new Uint8Array(IV.slice(PV + VV, PV + VV + gV))
            })
          } else if (KV === tV.X.ReconnectGrace) {
            if (gV !== tV.Gc) return this.crash(oV, `ReconnectGrace at ${ZV} of ${gV} bytes`), hV;
            const VV = rV(2);
            this.graceEvents.push({
              conn: rV(0),
              graceMs: rV(1),
              sessionBased: 0 !== (VV & tV.bd.SessionBased),
              replayOffer: 0 !== (VV & tV.bd.ReplayOffer)
            })
          }
          ZV = VV + (0, tV.Ie)(gV)
        }
        return fV
      }
      takeSends(VV) {
        this.atSendsStop = !0;
        try {
          VV()
        } catch (XV) {
          this.crashOn(dV, XV)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(VV) {
        this.forEachOut(CV, "net-out", tV.lb.NetOutPtr, tV.lb.NetOutLen, tV.hc, 0, ((XV, PV, pV, fV) => {
          const IV = (0, tV.ye)(PV);
          IV === tV.kc.Frame ? VV((0, tV.xe)(PV), pV) : this.crash(CV, `net-out record at ${fV} is kind ${IV}, not a frame`)
        }))
      }
      forEachWorkerOut(VV) {
        this.forEachOut(lV, "worker-out", tV.lb.WorkerOutPtr, tV.lb.WorkerOutLen, tV.Xd, 4, ((XV, PV, pV, fV) => {
          const IV = 255 & XV,
            SV = IV === tV.ke.Init ? this.initOf(pV, fV) : pV;
          null !== SV && VV(IV, XV >>> 8 & 16777215, SV)
        }))
      }
      initOf(VV, XV) {
        const PV = this.memory().buffer;
        if (VV.byteLength !== tV.ob) return this.crash(lV, `worker-out Init record at ${XV} is ${VV.byteLength} bytes, not a view`), null;
        const pV = new DataView(VV.buffer, VV.byteOffset, tV.ob),
          fV = pV.getUint32(0, !0),
          IV = pV.getUint32(4, !0);
        return fV + IV > PV.byteLength ? (this.crash(lV, `worker-out Init record at ${XV} names ${IV} bytes at ${fV} outside ${PV.byteLength} bytes of memory`), null) : new Uint8Array(PV, fV, IV)
      }
      forEachOut(VV, XV, PV, pV, fV, IV, SV) {
        if (!this.headerReadable()) return;
        const gV = this.headerView(),
          jV = gV[PV],
          ZV = gV[pV];
        if (0 === ZV) return;
        const cV = this.memory().buffer;
        if (jV % 4 !== 0 || jV + ZV > cV.byteLength) return void this.crash(VV, `${XV} of ${ZV} bytes at ${jV} outside ${cV.byteLength} bytes of memory`);
        const bV = new DataView(cV, jV, ZV);
        let kV = 0;
        for (; kV < ZV;) {
          const PV = kV + fV,
            pV = PV <= ZV ? bV.getUint32(kV + IV, !0) : -1;
          if (pV < 0 || pV > ZV - PV) return void this.crash(VV, `${XV} record at ${kV} overruns its ${ZV} bytes`);
          if (SV(bV.getUint32(kV, !0), bV.getUint32(kV + 4, !0), new Uint8Array(cV, jV + PV, pV), kV), this.stopped) return;
          kV = PV + (0, tV.Ie)(pV)
        }
      }
      forEachEvent(VV) {
        if (this.stopped || null === this.lastHeader) return;
        const XV = this.headerView(),
          PV = XV[tV.lb.EventsPtr],
          pV = XV[tV.lb.EventsLen];
        if (0 === pV) return;
        const fV = this.memory().buffer;
        if (PV % 4 !== 0 || PV + pV > fV.byteLength) return void this.crash(oV, `events of ${pV} bytes at ${PV} outside ${fV.byteLength} bytes of memory`);
        const IV = new DataView(fV, PV, pV);
        let SV = 0;
        for (; SV < pV;) {
          const XV = SV + tV.W,
            PV = XV <= pV ? IV.getUint32(SV, !0) : -1,
            fV = PV >>> 16;
          if (PV < 0 || fV > pV - XV) return void this.crash(oV, `event record at ${SV} overruns its ${pV} bytes`);
          VV(65535 & PV, IV, XV, fV), SV = XV + (0, tV.Ie)(fV)
        }
      }
      crashOn(VV, XV) {
        XV instanceof pV.d ? this.crash(oV, XV.message) : this.crash(VV, XV)
      }
      crash(VV, XV) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: VV,
          error: XV,
          header: this.lastHeader
        }))
      }
      headerWord(VV) {
        return this.headerReadable() ? this.headerView()[VV] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(VV) {
        const XV = this.loadCountWords();
        return null !== XV && (VV.chunksReceived = XV[tV.Tb.ChunksReceived], VV.chunksCancelled = this.headerView()[tV.lb.ChunksCancelled], VV.chunksStored = XV[tV.Tb.ChunksStored], VV.jobsSent = XV[tV.Tb.JobsSent], VV.jobsDone = XV[tV.Tb.JobsDone], VV.jobsInFlight = XV[tV.Tb.JobsInFlight], VV.workersLive = XV[tV.Tb.WorkersLive], VV.workersRetired = XV[tV.Tb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var VV, XV;
        const PV = null !== (VV = null === (XV = this.loadCountWords()) || void 0 === XV ? void 0 : XV[tV.Tb.ViewQueuedPrograms]) && void 0 !== VV ? VV : 0;
        return 0 === PV ? null : PV - 1
      }
      readFirstViewWait(VV, XV) {
        const PV = this.loadCountWords();
        return null === PV ? null : [PV[tV.Tb.FirstViewLinkMs], PV[tV.Tb.FirstViewTerrainMs], PV[tV.Tb.FirstViewHeldMs], PV[tV.Tb.FirstViewOtherMs], PV[tV.Tb.FirstViewGaps], PV[tV.Tb.FirstViewGapMs], VV, XV]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const VV = this.core.tn();
        if (0 === VV) return null;
        const XV = this.memory().buffer;
        return XV !== this.loadCountsBuffer && (this.loadCountsBuffer = XV, this.loadCounts = new Uint32Array(XV, VV, tV.Jb)), this.loadCounts
      }
      headerView() {
        const VV = this.memory().buffer;
        return VV !== this.headerBuffer && (this.headerBuffer = VV, this.header = new Uint32Array(VV, this.core.hk(), tV.ib)), this.header
      }
    }
  },
  39035: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV,
      g: () => fV
    });
    var tV = PV(6085);
    let pV = null;

    function fV(VV) {
      pV = {
        scanned: !1
      };
      try {
        return VV()
      } finally {
        pV = null
      }
    }

    function IV() {
      const VV = pV;
      if (null === VV) return (0, tV.h)();
      const XV = (0, tV.h)(!VV.scanned);
      return VV.scanned = !0, XV
    }
  },
  39124: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    const tV = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  38898: (VV, XV, PV) => {
    function tV() {
      return PV(38900)
    }

    function pV() {
      return PV(38908)
    }

    function fV(VV) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(VV)
    }
    PV.d(XV, {
      d: () => fV,
      e: () => tV,
      g: () => pV
    })
  },
  38715: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      d: () => jV,
      g: () => IV,
      k: () => cV
    });
    var tV = PV(38707),
      pV = PV(11);
    const fV = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function IV(VV) {
      if (VV instanceof WebAssembly.RuntimeError) return !0;
      const XV = VV instanceof Error ? VV.stack : void 0;
      return "string" === typeof XV && fV.test(XV)
    }

    function SV(VV, XV, PV) {
      var pV;
      const IV = VV instanceof Error ? VV.name : "thrown",
        SV = (VV instanceof Error && null !== (pV = VV.stack) && void 0 !== pV ? pV : "").split("\n").filter((VV => fV.test(VV))).slice(0, 8).map((VV => VV.trim())),
        gV = null === XV ? "wasm memory unknown" : `wasm memory ${Math.round(XV/2**20)} MB`,
        jV = null === PV.panic ? "" : `, panic: ${(0,tV.f)(PV.panic)}`,
        ZV = `${IV}: ${VV instanceof Error?VV.message:String(VV)}`;
      return `${(0,tV.j)(PV.kind,PV.refusedBytes)} ${ZV} (${gV})${jV}${SV.length>0?` | ${SV.join(" < ")}`:""}`
    }
    const gV = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function jV(VV) {
      var XV;
      let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(VV instanceof Error) || !gV.test(VV.message)) return {};
      if (!("detached" in PV)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, pV.E)(null === (XV = (0, pV.A)(PV, "detached")) || void 0 === XV ? void 0 : XV.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const ZV = 500;

    function cV(VV) {
      let XV = "[object Object]";
      try {
        XV = String(VV)
      } catch {}
      if ("[object Object]" !== XV) return XV;
      try {
        var PV, tV;
        return null !== (PV = null === (tV = JSON.stringify(VV)) || void 0 === tV ? void 0 : tV.slice(0, ZV)) && void 0 !== PV ? PV : XV
      } catch {
        return XV
      }
    }
  },
  38900: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38908: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  },
  38707: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV,
      d: () => fV,
      f: () => gV,
      h: () => IV,
      j: () => pV
    });
    const tV = /^alloc_failed (\d+) bytes$/;

    function pV(VV, XV) {
      return fV(VV, XV) ? `trap=alloc_failed ${XV} bytes` : `trap=${VV}`
    }

    function fV(VV, XV) {
      return "unreachable" === VV && XV > 0
    }

    function IV(VV, XV, PV) {
      const tV = function(VV) {
        return VV instanceof WebAssembly.RuntimeError ? /unreachable/i.test(VV.message) ? "unreachable" : /out of bounds/i.test(VV.message) ? "out_of_bounds" : "runtime_error" : (VV instanceof RangeError || VV instanceof Error && "InternalError" === VV.name) && /call stack|recursion/i.test(VV.message) ? "stack_overflow" : "js_error"
      }(VV);
      if ("unreachable" !== tV) return {
        kind: tV,
        panic: null,
        refusedBytes: 0
      };
      const pV = XV(),
        fV = PV();
      return {
        kind: tV,
        panic: fV > 0 ? null : pV,
        refusedBytes: fV
      }
    }
    const SV = 300;

    function gV(VV) {
      return VV.replace(/\s*\n\s*/g, " / ").slice(0, SV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);