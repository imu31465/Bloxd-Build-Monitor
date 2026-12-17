export const id = 315;
export const ids = [315];
export const modules = {
  41676: (UU, jU, eU) => {
    function nU(UU, jU, eU) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, jU).getContext("2d", eU);
      const nU = document.createElement("canvas");
      return nU.width = UU, nU.height = jU, nU.getContext("2d", eU)
    }

    function FU(UU, jU) {
      return UU.getContext("2d", jU)
    }
    eU.d(jU, {
      c: () => FU,
      g: () => nU
    })
  },
  41934: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU
    });
    const nU = 1 << 20,
      FU = 1 << 21,
      OU = 1024,
      pU = 2048;

    function KU(UU, jU, eU) {
      const KU = UU + nU,
        TU = jU + OU,
        wU = eU + nU;
      return KU < 0 || KU >= FU || wU < 0 || wU >= FU || TU < 0 || TU >= pU ? -1 : (KU * FU + wU) * pU + TU
    }
  },
  41928: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      d: () => pU,
      g: () => FU,
      k: () => OU,
      m: () => qU,
      q: () => wU,
      t: () => TU,
      x: () => KU
    });
    eU(5829);
    eU(41934);

    function nU(UU) {}

    function FU(UU) {}

    function OU(UU) {}

    function pU(UU) {}

    function KU(UU) {}

    function TU(UU, jU, eU) {}

    function wU(UU) {}

    function qU(UU) {}
  },
  41922: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => DU,
      e: () => aU,
      i: () => vU,
      k: () => EU,
      m: () => bU,
      n: () => rU,
      q: () => YU,
      t: () => HU,
      v: () => fU,
      w: () => tU,
      z: () => oU,
      A: () => CU,
      C: () => SU,
      D: () => yU,
      E: () => xU,
      F: () => IU,
      G: () => hU
    });
    var nU = eU(7964),
      FU = eU(41925),
      OU = (eU(41928), eU(8));
    class pU {
      constructor(UU, jU) {
        this.memory = UU, this.access = jU, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new OU.k(0), this.f32 = new OU.i(0), this.u8 = new OU.e(0), this.dataView = new OU.j(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, OU.D)(this.memory()), this.u32 = new OU.k(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new OU.i(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new OU.e(this.buffer, this.ptr, this.capacity), this.dataView = new OU.j(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, OU.D)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(UU) {
        return !!this.fits(UU) || (this.dropped++, !1)
      }
      fits(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const eU = jU + UU;
        return eU <= this.capacity || eU <= nU.Vc && 0 !== this.access.reserve(eU) && (this.refresh(), eU <= this.capacity)
      }
      consume(UU) {
        const jU = this.cursor - UU;
        jU > 0 && UU > 0 && (this.ensureViews(), this.u8.copyWithin(0, UU, this.cursor)), this.cursor = jU > 0 ? jU : 0
      }
      writeRecord(UU, jU, eU, FU, OU) {
        if (!this.room(nU.zb)) return !1;
        const pU = this.cursor >>> 2;
        return this.u32[pU] = 65535 & UU | (65535 & jU) << 16, this.f32[pU + 1] = eU, this.f32[pU + 2] = FU, this.u32[pU + 3] = OU >>> 0, this.cursor += nU.zb, !0
      }
      writeOptions(UU, jU) {
        const eU = jU.byteLength,
          FU = nU.zb + (0, nU.Ge)(eU);
        if (!this.fits(FU)) return !1;
        const OU = this.cursor,
          pU = OU >>> 2;
        this.u32[pU] = nU.Cb.Options, this.u32[pU + 1] = eU, this.u32[pU + 2] = 0, this.u32[pU + 3] = UU >>> 0;
        const KU = OU + nU.zb;
        return this.u8.set(jU, KU), this.u8.fill(0, KU + eU, OU + FU), this.cursor += FU, !0
      }
      writeWorkerRecord(UU, jU, eU, FU, OU, pU) {
        const KU = pU.byteLength,
          TU = nU.Wd + (0, nU.Ge)(KU);
        if (KU > nU.Vd) return this.dropped++, !1;
        if (!this.room(TU)) return !1;
        const wU = this.cursor,
          qU = wU >>> 2;
        this.u32[qU] = UU >>> 0, this.u32[qU + 1] = 65535 & jU | (65535 & eU) << 16, this.u32[qU + 2] = FU >>> 0, this.u32[qU + 3] = OU >>> 0, this.u32[qU + 4] = KU;
        const uU = wU + nU.Wd;
        return this.u8.set(pU, uU), this.u8.fill(0, uU + KU, wU + TU), this.cursor += TU, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(UU, jU) {
        return this.writeNet(nU.mc.Frame, UU, jU)
      }
      writeOpen(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(nU.mc.Open, UU, TU(jU))
      }
      writeClose(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(nU.mc.Close, UU, TU(jU))
      }
      writeNet(UU, jU, eU) {
        const FU = eU.byteLength,
          OU = nU.kc + (0, nU.Ge)(FU);
        if (FU > nU.hc) return this.dropped++, !1;
        if (!this.room(OU)) return !1;
        const pU = this.cursor;
        this.u32[pU >>> 2] = FU, this.u32[1 + (pU >>> 2)] = (0, nU.Ae)(UU, jU);
        const KU = pU + nU.kc;
        return this.u8.set(eU, KU), this.u8.fill(0, KU + FU, pU + OU), this.cursor += OU, !0
      }
      Bu(UU, jU, eU) {
        const FU = nU.w + (0, nU.Ge)(eU);
        if (!this.room(FU)) return -1;
        const OU = this.cursor;
        this.u32[OU >>> 2] = 65535 & UU | (65535 & jU) << 16, this.u32[1 + (OU >>> 2)] = eU;
        const pU = OU + nU.w;
        return this.u8.fill(0, pU, OU + FU), this.cursor += FU, pU
      }
      growForCmd(UU) {
        return this.fits(nU.w + (0, nU.Ge)(UU), 0)
      }
      writeCmd(UU, jU, eU) {
        const nU = this.Bu(UU, jU, eU.byteLength);
        return !(nU < 0) && (this.u8.set(eU, nU), !0)
      }
      copyWritten(UU, jU) {
        return this.ensureViews(), this.u8.slice(UU, UU + jU)
      }
    }
    const KU = new OU.e(0);

    function TU(UU) {
      if (0 === UU) return KU;
      const jU = new OU.e(nU.jc);
      for (let eU = 0; eU < nU.jc; eU++) jU[eU] = UU >>> 8 * eU & 255;
      return jU
    }
    class wU {
      constructor(UU, jU) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new pU(jU, {
          ptr: () => UU.iA(),
          capacity: () => UU.wUU(),
          reserve: jU => UU.rUU(jU)
        }), this.net = new pU(jU, {
          ptr: () => UU.tUU(),
          capacity: () => UU.fUU(),
          reserve: jU => UU.YUU(jU)
        }), this.worker = new pU(jU, {
          ptr: () => UU.TjU(),
          capacity: () => UU.KjU(),
          reserve: jU => UU.IUU(jU)
        }), this.cmd = new pU(jU, {
          ptr: () => UU.I6(),
          capacity: () => UU.u6(),
          reserve: jU => UU.H6(jU)
        })
      }
      reset(UU, jU, eU) {
        this.input.consume(UU), this.worker.consume(jU), this.cmd.consume(eU)
      }
    }
    var qU = eU(6040),
      uU = eU(41593),
      AU = eU(4307),
      lU = eU(7955),
      JU = eU(41937);
    const WU = 1 << 24,
      aU = "coreFrame",
      zU = "fatalStatus",
      fU = "otherCall",
      tU = "coreRings",
      HU = "netIn",
      DU = "abi",
      RU = "netOut",
      LU = "workerOut",
      SU = "worldgenHost",
      cU = "eventWalker",
      NU = "netEvent",
      XU = "envEvent",
      oU = "sharedTables",
      EU = "inputAction",
      BU = "frameSends",
      ZU = new Set([cU, NU, XU, BU, EU, oU]),
      rU = "wasmMemory",
      YU = "meshHost";

    function IU(UU, jU) {
      UU.forEachWorkerOut(((eU, FU, OU) => {
        if ((0, nU.qe)(eU)) try {
          var pU;
          null === (pU = jU.worldgen) || void 0 === pU || pU.take(eU, OU)
        } catch (TU) {
          UU.crash(SU, TU)
        } else try {
          var KU;
          null === (KU = jU.mesh) || void 0 === KU || KU.take(eU, FU, OU)
        } catch (TU) {
          UU.crash(YU, TU)
        }
      }))
    }
    const GU = 1048576;

    function hU(UU, jU) {
      let eU = !1;
      const nU = () => {
        eU = !1, jU()
      };
      return () => {
        !eU && UU.cursor >= GU && (eU = !0, queueMicrotask(nU))
      }
    }
    const VU = new Set([zU, fU, SU, YU]);

    function yU(UU) {
      return ZU.has(UU.site) ? UU.error instanceof WebAssembly.RuntimeError || (0, FU.j)(UU.error) : !VU.has(UU.site) && UU.error instanceof Error
    }
    const iU = "events",
      gU = [],
      QU = "debugLog",
      CU = "terrainTextures",
      mU = "setShaderPack",
      kU = "sunShadowTextures",
      sU = "joinWarm",
      bU = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      MU = new TextDecoder;

    function xU(UU, jU) {
      const {
        site: eU,
        error: FU,
        header: OU
      } = UU, pU = OU ? (0, nU.oe)(OU.lastError) : "noFrame", KU = `CORE-${eU===zU?pU:eU}`, TU = null === FU || void 0 === FU ? "" : ` ${(0,uU.i)(FU)}`, wU = {
        site: eU,
        wasmBuild: jU.wasm,
        clientVersion: jU.client
      };
      return OU && (wU.status = String(OU.status), wU.lastError = pU, wU.lastErrorCode = String(OU.lastError), wU.lastErrorDetail = String(OU.lastErrorDetail), wU.errorCount = String(OU.errorCount), wU.frameIndex = String(OU.frameIndex), wU.tickIndex = String(OU.tickIndex)), {
        code: KU,
        message: `core ${eU}, last error ${pU};${TU}`,
        details: wU
      }
    }
    class vU {
      constructor(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = UU, this.memory = jU, this.handlers = eU, this.webGpu = nU, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: gU,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new wU(UU, jU)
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
          return this.core.pUU(UU)
        } catch (jU) {
          return this.crash(aU, jU), !1
        }
      }
      renderMid(UU) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return nU.bc.Refused;
        try {
          return this.core.bA(UU, this.rings.input.cursor)
        } catch (jU) {
          return this.crash(aU, jU), nU.bc.Refused
        }
      }
      midRefusal(UU) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.zUU) return WU;
        try {
          return this.core.zUU(UU)
        } catch (jU) {
          return this.crash(aU, jU), WU
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(UU, jU) {
        var eU;
        let OU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: pU,
          net: KU,
          worker: TU,
          cmd: wU
        } = this.rings, qU = KU.cursor, uU = jU && !this.drawsHeld;
        let AU = nU.Q.Fatal;
        const WU = pU.cursor,
          fU = TU.cursor,
          tU = wU.cursor;
        let DU, RU = null;
        const LU = this.handlers.onSends;
        try {
          const jU = (uU ? nU.ib.Draws : 0) | (OU ? nU.ib.NetAll : 0) | (LU ? nU.ib.StopForSends : 0);
          AU = (0, JU.g)((() => {
            let eU = this.core.frame(UU, WU, KU.cursor, fU, jU, tU);
            for (; eU === nU.yd && LU;) {
              var FU;
              if (DU ??= null === (FU = this.gameHost) || void 0 === FU ? void 0 : FU.takeFault(), void 0 === DU && !this.takeSends(LU)) return nU.Q.Fatal;
              eU = this.core.nl()
            }
            return eU
          }))
        } catch (CU) {
          RU = {
            error: CU
          }
        }
        this.coreReturnedMs = performance.now(), DU ??= null === (eU = this.gameHost) || void 0 === eU ? void 0 : eU.takeFault();
        const SU = this.stopped || null !== RU || void 0 !== DU;
        this.rings.reset(SU ? pU.cursor : WU, SU ? TU.cursor : fU, SU ? wU.cursor : tU);
        const XU = null === RU && void 0 === DU,
          oU = XU && !this.stopped && AU === nU.Q.Fatal && 0 === this.core.qW(),
          EU = XU && !oU ? this.headerView() : null,
          BU = oU ? {
            ...null !== (ZU = this.lastHeader) && void 0 !== ZU ? ZU : (0, nU.Je)(new Uint32Array(nU.mb)),
            status: nU.Q.Fatal,
            lastError: nU.M.CoreBusy,
            lastErrorDetail: 0
          } : null === EU ? null : (0, nU.Je)(EU);
        var ZU;
        null !== BU && (this.lastHeader = BU);
        const rU = null !== BU && AU !== nU.Q.Fatal,
          YU = rU && null !== EU ? EU[nU.ob.NetInKept] : 0,
          IU = rU && YU <= qU && YU % 4 === 0 ? YU : null;
        var GU, hU;
        null !== BU && null !== IU && AU === nU.Q.Errors && (null === (GU = (hU = this.handlers).onErrors) || void 0 === GU || GU.call(hU, BU));
        const VU = null === IU ? gU : this.readEvents(qU);
        if (KU.consume(qU - (null !== IU && void 0 !== IU ? IU : 0)), this.netKept = null !== IU && void 0 !== IU ? IU : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== RU) return this.crash(aU, void 0 === DU || DU instanceof FU.b ? RU.error : DU), !1;
        if (void 0 !== DU || null === BU) return this.crashOn(aU, DU), !1;
        if (oU) return this.crash(zU, null), !1;
        const yU = this.headerView()[nU.ob.FrameDraw];
        if (this.lastFrameKind = (0, lU.e)(uU, yU), AU === nU.Q.Fatal) return this.crash(zU, null), !1;
        if (null === IU) return this.crash(HU, `the core kept ${YU} of ${qU} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const UU = this.frameEvents,
            jU = this.headerView();
          UU.ptr = jU[nU.ob.EventsPtr], UU.len = jU[nU.ob.EventsLen], UU.net = VU, UU.kind = this.lastFrameKind;
          try {
            this.eventWalker(UU)
          } catch (CU) {
            return this.crashOn(cU, CU), !1
          }
          return this.handEnvEvents()
        }
        for (const nU of VU) {
          if (this.stopped) return !1;
          try {
            var iU, QU;
            null === (iU = (QU = this.handlers).onNetEvent) || void 0 === iU || iU.call(QU, nU)
          } catch (CU) {
            return this.crashOn(NU, CU), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const OU of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var UU, jU;
            null === (UU = (jU = this.handlers).onReconnectGrace) || void 0 === UU || UU.call(jU, OU)
          } catch (FU) {
            return this.crashOn(NU, FU), !1
          }
        }
        for (const OU of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var eU, nU;
            null === (eU = (nU = this.handlers).onEnvEvent) || void 0 === eU || eU.call(nU, OU)
          } catch (FU) {
            return this.crashOn(XU, FU), !1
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
          const jU = this.unsentUiPrefs;
          jU && UU.writeRecord(nU.Cb.UiPrefs, 0, jU.nametagCutDistance, 0, (0, nU.Me)(jU)) && (this.unsentUiPrefs = null);
          const eU = this.unsentEnvPrefs;
          eU && UU.writeRecord(nU.Cb.EnvPrefs, (0, nU.pe)(eU), eU.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const FU = this.unsentLookPrefs;
          FU && UU.writeRecord(nU.Cb.Sensitivity, 0, FU.mouse, FU.touch, (0, AU.g)(FU.fovPercent)) && (this.unsentLookPrefs = null);
          let OU = 0;
          for (const {
              aux: nU,
              payload: pU
            }
            of this.unsentOptions) {
            if (!UU.writeOptions(nU, pU)) {
              if (UU.cursor > 0) break;
              this.optionsDropped++
            }
            OU++
          }
          OU > 0 && this.unsentOptions.splice(0, OU)
        } catch (jU) {
          return this.crash(tU, jU), !1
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
      queueOptions(UU, jU) {
        return !this.isStopped && (jU.byteLength > nU.sc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: UU,
          payload: jU
        }), !0))
      }
      setChunkCap(UU) {
        return this.callCore("setChunkCap", null, (jU => jU.CUU(UU)))
      }
      shedMemory(UU) {
        const jU = this.callCore("shedMemory", null, (jU => jU.jjU(UU)));
        return 0 === jU ? null : jU
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (UU => {
          UU.NUU()
        }))
      }
      addDistanceInUse() {
        const UU = this.callCore("addDistanceInUse", null, (UU => UU.m_()));
        return 0 === UU ? null : UU
      }
      setChunkAddDistance(UU, jU) {
        return this.callCore("setChunkAddDistance", !1, (eU => eU.QUU(UU, jU)))
      }
      setGameHost(UU) {
        return this.callCore("setGameHost", !1, (jU => (jU.OUU(UU), this.gameHost = UU, !0)))
      }
      setAntiCheatProbes(UU) {
        return this.callCore("setAntiCheatProbes", !1, (jU => jU.iUU(UU)))
      }
      setAmbientOcclusion(UU) {
        this.callCore("setAmbientOcclusion", void 0, (jU => {
          jU.yUU(UU)
        }))
      }
      setPoseLod(UU) {
        this.callCore("setPoseLod", void 0, (jU => {
          jU.bUU(UU)
        }))
      }
      setReleaseHiddenDayNight(UU) {
        this.callCore("setReleaseHiddenDayNight", void 0, (jU => {
          jU.mC(UU)
        }))
      }
      setDebugLog(UU, jU) {
        this.callCore(QU, void 0, (eU => {
          eU.vA(UU, jU)
        }))
      }
      takeDebugLog(UU) {
        return this.callCore(QU, [], (jU => jU.dA(UU)))
      }
      setTextureLayers(UU) {
        return this.callCore("setTextureLayers", !1, (jU => jU.dUU(UU)))
      }
      setBlockColours(UU) {
        let {
          blocks: jU,
          counts: eU,
          values: nU
        } = UU;
        return this.callCore("setBlockColours", !1, (UU => UU.ZC(jU, eU, nU)))
      }
      terrainTextureNames() {
        return this.callCore(CU, [], (UU => UU.pjU()))
      }
      setTerrainTextures(UU, jU, eU, nU) {
        return this.callCore(CU, !1, (FU => FU.PUU(UU, eU, jU, nU)))
      }
      setShaderPack(UU, jU, eU, nU, FU, OU) {
        return this.callCore(mU, !1, (pU => {
          var KU, TU;
          return null !== (KU = null === (TU = pU.xUU) || void 0 === TU ? void 0 : TU.call(pU, UU, jU, eU, nU, FU, OU)) && void 0 !== KU && KU
        }))
      }
      setShaderPackPreset(UU, jU) {
        return this.callCore(mU, !1, (eU => {
          var nU, FU;
          return null !== (nU = null === (FU = eU.pB) || void 0 === FU ? void 0 : FU.call(eU, UU, jU)) && void 0 !== nU && nU
        }))
      }
      warmBeforeJoin(UU, jU) {
        jU !== bU.Joined && (0, qU.f)(this.webGpu) || this.callCore(sU, void 0, (eU => {
          var nU;
          null === (nU = eU.nUU) || void 0 === nU || nU.call(eU, UU, jU)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(sU, null, (UU => {
          var jU, eU;
          return null !== (jU = null === (eU = UU.FUU) || void 0 === eU ? void 0 : eU.call(UU)) && void 0 !== jU ? jU : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(kU, null, (UU => {
          var jU, eU;
          return null !== (jU = null === (eU = UU.ejU) || void 0 === eU ? void 0 : eU.call(UU)) && void 0 !== jU ? jU : null
        }))
      }
      setSunShadowTexture(UU, jU, eU, nU, FU) {
        this.callCore(kU, void 0, (OU => {
          var pU;
          null === (pU = OU.vUU) || void 0 === pU || pU.call(OU, UU, jU, eU, nU, FU)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(kU, [], (UU => {
          var jU, eU;
          return null !== (jU = null === (eU = UU.FjU) || void 0 === eU ? void 0 : eU.call(UU)) && void 0 !== jU ? jU : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(kU, null, (UU => {
          var jU, eU;
          return null !== (jU = null === (eU = UU.njU) || void 0 === eU ? void 0 : eU.call(UU)) && void 0 !== jU ? jU : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(fU, null, (UU => {
          var jU, eU;
          return null !== (jU = null === (eU = UU.UjU) || void 0 === eU ? void 0 : eU.call(UU)) && void 0 !== jU ? jU : null
        }))
      }
      callCore(UU, jU, eU) {
        if (this.stopped) return jU;
        try {
          return eU(this.core)
        } catch (nU) {
          return this.crash(UU, nU), jU
        }
      }
      readEvents(UU) {
        this.netOffsets.length = 0;
        const jU = this.headerView(),
          eU = jU[nU.ob.EventsPtr],
          FU = jU[nU.ob.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === FU) return gU;
        const OU = [],
          pU = this.memory().buffer;
        if (eU % 4 !== 0 || eU + FU > pU.byteLength) return this.crash(iU, `events of ${FU} bytes at ${eU} outside ${pU.byteLength} bytes of memory`), gU;
        const KU = new DataView(pU, eU, FU),
          TU = this.rings.net,
          wU = (jU, eU) => jU + eU <= UU ? TU.copyWritten(jU, eU) : null;
        let qU = 0;
        for (; qU < FU;) {
          const UU = qU + nU.Z,
            jU = UU <= FU ? KU.getUint32(qU, !0) : -1,
            TU = jU >>> 16;
          if (jU < 0 || TU > FU - UU) return this.crash(iU, `event record at ${qU} overruns its ${FU} bytes`), gU;
          const XU = 65535 & jU,
            oU = jU => KU.getUint32(UU + 4 * jU, !0);
          if (XU === nU._.RawMessage) {
            const UU = TU >= nU.Yc.BYTES ? 65535 & oU(1) : -1,
              jU = UU === nU.Yc.STRING_TYPE,
              eU = TU === (jU ? nU.Yc.STRING_TYPE_BYTES : nU.Yc.BYTES) ? wU(oU(2), oU(3)) : null,
              FU = jU && eU ? wU(oU(4), oU(5)) : null;
            if (!eU || jU && !FU) return this.crash(iU, `RawMessage at ${qU} of ${TU} bytes names bytes outside net-in`), gU;
            this.netOffsets.push(qU), OU.push({
              type: "message",
              conn: oU(0),
              DK: UU,
              payloadKind: oU(1) >>> 16,
              payload: eU,
              stringType: FU ? MU.decode(FU) : null
            })
          } else if (XU === nU._.CoreErrors) {
            var uU, AU;
            const UU = TU >= 4 ? oU(0) : -1;
            if (UU < 0 || UU > nU.L.PAIRS_MAX || TU !== 4 * (nU.L.FIXED_WORDS + nU.L.PAIR_WORDS * UU)) return this.crash(iU, `CoreErrors at ${qU} of ${TU} bytes`), gU;
            const jU = [];
            for (let eU = 0; eU < UU; eU++) jU.push({
              code: oU(1 + 2 * eU),
              detail: oU(2 + 2 * eU)
            });
            null === (uU = (AU = this.handlers).onCoreErrors) || void 0 === uU || uU.call(AU, jU, oU(1 + 2 * UU))
          } else if (XU === nU._.RenderReload) {
            var lU, JU;
            if (TU !== nU.jd.BYTES) return this.crash(iU, `RenderReload at ${qU} of ${TU} bytes`), gU;
            null === (lU = (JU = this.handlers).onRenderReload) || void 0 === lU || lU.call(JU, oU(0), oU(1), oU(2))
          } else if (XU === nU._.JoinPreloadEnded) {
            var WU, aU;
            if (TU !== nU.Jb.BYTES) return this.crash(iU, `JoinPreloadEnded at ${qU} of ${TU} bytes`), gU;
            null === (WU = (aU = this.handlers).onJoinPreloadEnded) || void 0 === WU || WU.call(aU, {
              chunks: oU(nU.Jb.CHUNKS),
              bytes: oU(nU.Jb.BYTES_HELD),
              asked: oU(nU.Jb.ASKED),
              replaced: oU(nU.Jb.REPLACED),
              dropped: oU(nU.Jb.DROPPED)
            })
          } else if (XU === nU._.Images) {
            var zU, fU;
            null === (zU = (fU = this.handlers).onImages) || void 0 === zU || zU.call(fU, new Uint8Array(pU.slice(eU + UU, eU + UU + TU)))
          } else if (XU === nU._.ModelRequests)
            for (let eU = 0; eU < TU >>> 2; eU++) {
              var tU, HU;
              null === (tU = (HU = this.handlers).onModelRequest) || void 0 === tU || tU.call(HU, oU(eU))
            } else if (XU === nU._.ModelTaken) {
              var DU, RU;
              if (TU < 4) return this.crash(iU, `ModelTaken at ${qU} of ${TU} bytes`), gU;
              const UU = new Uint32Array((TU >>> 2) - 1);
              for (let jU = 0; jU < UU.length; jU++) UU[jU] = oU(1 + jU);
              null === (DU = (RU = this.handlers).onModelTaken) || void 0 === DU || DU.call(RU, oU(0), UU)
            } else if (XU === nU._.TerrainTexturesWanted) {
            var LU, SU;
            if (0 !== TU) return this.crash(iU, `TerrainTexturesWanted at ${qU} of ${TU} bytes`), gU;
            null === (LU = (SU = this.handlers).onTerrainTexturesWanted) || void 0 === LU || LU.call(SU)
          } else if (XU === nU._.KeepAliveDue) {
            var cU, NU;
            if (TU > nU.Mb) return this.crash(iU, `KeepAliveDue at ${qU} of ${TU} bytes`), gU;
            null === (cU = (NU = this.handlers).onKeepAlive) || void 0 === cU || cU.call(NU, new Uint8Array(pU, eU + UU, TU).slice())
          } else if (XU === nU._.ConnectionState) {
            if (TU !== nU.y) return this.crash(iU, `ConnectionState at ${qU} of ${TU} bytes`), gU;
            this.netOffsets.push(qU), OU.push({
              type: "connection",
              conn: oU(0),
              phase: oU(1),
              code: 0 | oU(2)
            })
          } else if (XU === nU._.EnvLighting || XU === nU._.SkyImages) {
            if (TU !== (XU === nU._.EnvLighting ? nU.Y : nU.Fd)) return this.crash(iU, `event ${XU} at ${qU} of ${TU} bytes`), gU;
            this.envEvents.push({
              kind: XU,
              payload: new Uint8Array(pU.slice(eU + UU, eU + UU + TU))
            })
          } else if (XU === nU._.ReconnectGrace) {
            if (TU !== nU.Jc) return this.crash(iU, `ReconnectGrace at ${qU} of ${TU} bytes`), gU;
            const UU = oU(2);
            this.graceEvents.push({
              conn: oU(0),
              graceMs: oU(1),
              sessionBased: 0 !== (UU & nU.ad.SessionBased),
              replayOffer: 0 !== (UU & nU.ad.ReplayOffer)
            })
          }
          qU = UU + (0, nU.Ge)(TU)
        }
        return OU
      }
      takeSends(UU) {
        this.atSendsStop = !0;
        try {
          UU()
        } catch (jU) {
          this.crashOn(BU, jU)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(UU) {
        this.forEachOut(RU, "net-out", nU.ob.NetOutPtr, nU.ob.NetOutLen, nU.kc, 0, ((jU, eU, FU, OU) => {
          const pU = (0, nU.we)(eU);
          pU === nU.mc.Frame ? UU((0, nU.ue)(eU), FU) : this.crash(RU, `net-out record at ${OU} is kind ${pU}, not a frame`)
        }))
      }
      forEachWorkerOut(UU) {
        this.forEachOut(LU, "worker-out", nU.ob.WorkerOutPtr, nU.ob.WorkerOutLen, nU.Ud, 4, ((jU, eU, FU, OU) => {
          const pU = 255 & jU,
            KU = pU === nU.je.Init ? this.initOf(FU, OU) : FU;
          null !== KU && UU(pU, jU >>> 8 & 16777215, KU)
        }))
      }
      initOf(UU, jU) {
        const eU = this.memory().buffer;
        if (UU.byteLength !== nU.sb) return this.crash(LU, `worker-out Init record at ${jU} is ${UU.byteLength} bytes, not a view`), null;
        const FU = new DataView(UU.buffer, UU.byteOffset, nU.sb),
          OU = FU.getUint32(0, !0),
          pU = FU.getUint32(4, !0);
        return OU + pU > eU.byteLength ? (this.crash(LU, `worker-out Init record at ${jU} names ${pU} bytes at ${OU} outside ${eU.byteLength} bytes of memory`), null) : new Uint8Array(eU, OU, pU)
      }
      forEachOut(UU, jU, eU, FU, OU, pU, KU) {
        if (!this.headerReadable()) return;
        const TU = this.headerView(),
          wU = TU[eU],
          qU = TU[FU];
        if (0 === qU) return;
        const uU = this.memory().buffer;
        if (wU % 4 !== 0 || wU + qU > uU.byteLength) return void this.crash(UU, `${jU} of ${qU} bytes at ${wU} outside ${uU.byteLength} bytes of memory`);
        const AU = new DataView(uU, wU, qU);
        let lU = 0;
        for (; lU < qU;) {
          const eU = lU + OU,
            FU = eU <= qU ? AU.getUint32(lU + pU, !0) : -1;
          if (FU < 0 || FU > qU - eU) return void this.crash(UU, `${jU} record at ${lU} overruns its ${qU} bytes`);
          if (KU(AU.getUint32(lU, !0), AU.getUint32(lU + 4, !0), new Uint8Array(uU, wU + eU, FU), lU), this.stopped) return;
          lU = eU + (0, nU.Ge)(FU)
        }
      }
      forEachEvent(UU) {
        if (this.stopped || null === this.lastHeader) return;
        const jU = this.headerView(),
          eU = jU[nU.ob.EventsPtr],
          FU = jU[nU.ob.EventsLen];
        if (0 === FU) return;
        const OU = this.memory().buffer;
        if (eU % 4 !== 0 || eU + FU > OU.byteLength) return void this.crash(iU, `events of ${FU} bytes at ${eU} outside ${OU.byteLength} bytes of memory`);
        const pU = new DataView(OU, eU, FU);
        let KU = 0;
        for (; KU < FU;) {
          const jU = KU + nU.Z,
            eU = jU <= FU ? pU.getUint32(KU, !0) : -1,
            OU = eU >>> 16;
          if (eU < 0 || OU > FU - jU) return void this.crash(iU, `event record at ${KU} overruns its ${FU} bytes`);
          UU(65535 & eU, pU, jU, OU), KU = jU + (0, nU.Ge)(OU)
        }
      }
      crashOn(UU, jU) {
        jU instanceof FU.b ? this.crash(iU, jU.message) : this.crash(UU, jU)
      }
      retire() {
        this.stopped = !0
      }
      crash(UU, jU) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: UU,
          error: jU,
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
        const jU = this.loadCountWords();
        return null !== jU && (UU.chunksReceived = jU[nU.Xb.ChunksReceived], UU.chunksCancelled = this.headerView()[nU.ob.ChunksCancelled], UU.chunksStored = jU[nU.Xb.ChunksStored], UU.jobsSent = jU[nU.Xb.JobsSent], UU.jobsDone = jU[nU.Xb.JobsDone], UU.jobsInFlight = jU[nU.Xb.JobsInFlight], UU.workersLive = jU[nU.Xb.WorkersLive], UU.workersRetired = jU[nU.Xb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var UU, jU;
        const eU = null !== (UU = null === (jU = this.loadCountWords()) || void 0 === jU ? void 0 : jU[nU.Xb.ViewQueuedPrograms]) && void 0 !== UU ? UU : 0;
        return 0 === eU ? null : eU - 1
      }
      readFirstViewWait(UU, jU) {
        const eU = this.loadCountWords();
        return null === eU ? null : [eU[nU.Xb.FirstViewLinkMs], eU[nU.Xb.FirstViewTerrainMs], eU[nU.Xb.FirstViewHeldMs], eU[nU.Xb.FirstViewOtherMs], eU[nU.Xb.FirstViewGaps], eU[nU.Xb.FirstViewGapMs], UU, jU]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const UU = this.core.xA();
        if (0 === UU) return null;
        const jU = this.memory().buffer;
        return jU !== this.loadCountsBuffer && (this.loadCountsBuffer = jU, this.loadCounts = new Uint32Array(jU, UU, nU.Nb)), this.loadCounts
      }
      headerView() {
        const UU = this.memory().buffer;
        return UU !== this.headerBuffer && (this.headerBuffer = UU, this.header = new Uint32Array(UU, this.core.qW(), nU.mb)), this.header
      }
    }
  },
  41937: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      g: () => OU
    });
    var nU = eU(7771);
    let FU = null;

    function OU(UU) {
      FU = {
        scanned: !1
      };
      try {
        return UU()
      } finally {
        FU = null
      }
    }

    function pU() {
      const UU = FU;
      if (null === UU) return (0, nU.e)();
      const jU = (0, nU.e)(!UU.scanned);
      return UU.scanned = !0, jU
    }
  },
  42025: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU
    });
    const nU = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  41986: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU,
      f: () => OU,
      j: () => pU
    });
    var nU = eU(5848),
      FU = eU(5841);

    function OU(UU, jU) {
      if (void 0 === UU.builtIn) return function(UU, jU) {
        const eU = UU.filter((UU => (0, nU.n)([UU], jU))),
          FU = UU => eU.some((jU => jU[UU]));
        return {
          sceneDepth: FU("sceneDepth"),
          sunShadow: FU("sunShadow"),
          airShadow: FU("airShadow")
        }
      }(UU.variants, jU);
      return {
        sceneDepth: (0, FU.k)(jU) && FU.c[UU.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function pU(UU, jU) {
      return jU && function(UU) {
        return KU.test(UU)
      }(UU) ? `${UU}_spot` : UU
    }
    const KU = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function TU(UU) {
      if (void 0 === UU.builtIn) return "compiled";
      const jU = UU.plantless ? "builtin_plantless" : "builtin",
        eU = (0, FU.g)(UU.builtIn);
      return 0 === eU ? jU : `${jU}_levers${eU}`
    }
  },
  41593: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      e: () => OU,
      i: () => wU
    });
    var nU = eU(8);
    const FU = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function OU(UU) {
      if (UU instanceof WebAssembly.RuntimeError) return !0;
      const jU = UU instanceof Error ? UU.stack : void 0;
      return "string" === typeof jU && FU.test(jU)
    }
    const pU = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function KU(UU) {
      var jU;
      let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(UU instanceof Error) || !pU.test(UU.message)) return {};
      if (!("detached" in eU)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, nU.N)(null === (jU = (0, nU.G)(eU, "detached")) || void 0 === jU ? void 0 : jU.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const TU = 500;

    function wU(UU) {
      let jU = "[object Object]";
      try {
        jU = String(UU)
      } catch {}
      if ("[object Object]" !== jU) return jU;
      try {
        var eU, nU;
        return null !== (eU = null === (nU = JSON.stringify(UU)) || void 0 === nU ? void 0 : nU.slice(0, TU)) && void 0 !== eU ? eU : jU
      } catch {
        return jU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);