export const id = 310;
export const ids = [310];
export const modules = {
  41645: (II, JI, iI) => {
    function pI(II, JI, iI) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, JI).getContext("2d", iI);
      const pI = document.createElement("canvas");
      return pI.width = II, pI.height = JI, pI.getContext("2d", iI)
    }

    function rI(II, JI) {
      return II.getContext("2d", JI)
    }
    iI.d(JI, {
      d: () => rI,
      g: () => pI
    })
  },
  41907: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI
    });
    const pI = 1 << 20,
      rI = 1 << 21,
      mI = 1024,
      EI = 2048;

    function gI(II, JI, iI) {
      const gI = II + pI,
        wI = JI + mI,
        MI = iI + pI;
      return gI < 0 || gI >= rI || MI < 0 || MI >= rI || wI < 0 || wI >= EI ? -1 : (gI * rI + MI) * EI + wI
    }
  },
  41903: (II, JI, iI) => {
    iI.d(JI, {
      e: () => pI,
      f: () => EI,
      i: () => rI,
      l: () => mI,
      p: () => uI,
      s: () => MI,
      u: () => wI,
      w: () => gI
    });
    iI(5807);
    iI(41907);

    function pI(II) {}

    function rI(II) {}

    function mI(II) {}

    function EI(II) {}

    function gI(II) {}

    function wI(II, JI, iI) {}

    function MI(II) {}

    function uI(II) {}
  },
  41890: (II, JI, iI) => {
    iI.d(JI, {
      c: () => ZI,
      d: () => LI,
      g: () => vI,
      k: () => AI,
      m: () => QI,
      q: () => WI,
      s: () => GI,
      w: () => hI,
      A: () => HI,
      C: () => qI,
      G: () => NI,
      H: () => aI,
      L: () => cI,
      P: () => tI,
      T: () => lI,
      X: () => jI,
      _: () => fI
    });
    var pI = iI(7856),
      rI = iI(41896),
      mI = (iI(41903), iI(4));
    class EI {
      constructor(II, JI) {
        this.memory = II, this.access = JI, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new mI.h(0), this.f32 = new mI.e(0), this.u8 = new mI.d(0), this.dataView = new mI.f(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, mI.I)(this.memory()), this.u32 = new mI.h(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new mI.e(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new mI.d(this.buffer, this.ptr, this.capacity), this.dataView = new mI.f(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, mI.I)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(II) {
        return !!this.fits(II) || (this.dropped++, !1)
      }
      fits(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const iI = JI + II;
        return iI <= this.capacity || iI <= pI.Sc && 0 !== this.access.reserve(iI) && (this.refresh(), iI <= this.capacity)
      }
      consume(II) {
        const JI = this.cursor - II;
        JI > 0 && II > 0 && (this.ensureViews(), this.u8.copyWithin(0, II, this.cursor)), this.cursor = JI > 0 ? JI : 0
      }
      writeRecord(II, JI, iI, rI, mI) {
        if (!this.room(pI.sb)) return !1;
        const EI = this.cursor >>> 2;
        return this.u32[EI] = 65535 & II | (65535 & JI) << 16, this.f32[EI + 1] = iI, this.f32[EI + 2] = rI, this.u32[EI + 3] = mI >>> 0, this.cursor += pI.sb, !0
      }
      writeOptions(II, JI) {
        const iI = JI.byteLength,
          rI = pI.sb + (0, pI.De)(iI);
        if (!this.fits(rI)) return !1;
        const mI = this.cursor,
          EI = mI >>> 2;
        this.u32[EI] = pI.ub.Options, this.u32[EI + 1] = iI, this.u32[EI + 2] = 0, this.u32[EI + 3] = II >>> 0;
        const gI = mI + pI.sb;
        return this.u8.set(JI, gI), this.u8.fill(0, gI + iI, mI + rI), this.cursor += rI, !0
      }
      writeWorkerRecord(II, JI, iI, rI, mI, EI) {
        const gI = EI.byteLength,
          wI = pI.Sd + (0, pI.De)(gI);
        if (gI > pI.Rd) return this.dropped++, !1;
        if (!this.room(wI)) return !1;
        const MI = this.cursor,
          uI = MI >>> 2;
        this.u32[uI] = II >>> 0, this.u32[uI + 1] = 65535 & JI | (65535 & iI) << 16, this.u32[uI + 2] = rI >>> 0, this.u32[uI + 3] = mI >>> 0, this.u32[uI + 4] = gI;
        const xI = MI + pI.Sd;
        return this.u8.set(EI, xI), this.u8.fill(0, xI + gI, MI + wI), this.cursor += wI, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(II, JI) {
        return this.writeNet(pI.ec.Frame, II, JI)
      }
      writeOpen(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(pI.ec.Open, II, wI(JI))
      }
      writeClose(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(pI.ec.Close, II, wI(JI))
      }
      writeNet(II, JI, iI) {
        const rI = iI.byteLength,
          mI = pI.cc + (0, pI.De)(rI);
        if (rI > pI.Yb) return this.dropped++, !1;
        if (!this.room(mI)) return !1;
        const EI = this.cursor;
        this.u32[EI >>> 2] = rI, this.u32[1 + (EI >>> 2)] = (0, pI.xe)(II, JI);
        const gI = EI + pI.cc;
        return this.u8.set(iI, gI), this.u8.fill(0, gI + rI, EI + mI), this.cursor += mI, !0
      }
      Ax(II, JI, iI) {
        const rI = pI.s + (0, pI.De)(iI);
        if (!this.room(rI)) return -1;
        const mI = this.cursor;
        this.u32[mI >>> 2] = 65535 & II | (65535 & JI) << 16, this.u32[1 + (mI >>> 2)] = iI;
        const EI = mI + pI.s;
        return this.u8.fill(0, EI, mI + rI), this.cursor += rI, EI
      }
      growForCmd(II) {
        return this.fits(pI.s + (0, pI.De)(II), 0)
      }
      writeCmd(II, JI, iI) {
        const pI = this.Ax(II, JI, iI.byteLength);
        return !(pI < 0) && (this.u8.set(iI, pI), !0)
      }
      copyWritten(II, JI) {
        return this.ensureViews(), this.u8.slice(II, II + JI)
      }
    }
    const gI = new mI.d(0);

    function wI(II) {
      if (0 === II) return gI;
      const JI = new mI.d(pI.ac);
      for (let iI = 0; iI < pI.ac; iI++) JI[iI] = II >>> 8 * iI & 255;
      return JI
    }
    class MI {
      constructor(II, JI) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new EI(JI, {
          ptr: () => II.Yk(),
          capacity: () => II.HII(),
          reserve: JI => II.OII(JI)
        }), this.net = new EI(JI, {
          ptr: () => II.NII(),
          capacity: () => II.FII(),
          reserve: JI => II.YII(JI)
        }), this.worker = new EI(JI, {
          ptr: () => II.XJI(),
          capacity: () => II.LJI(),
          reserve: JI => II.RII(JI)
        }), this.cmd = new EI(JI, {
          ptr: () => II.JII(),
          capacity: () => II.H6(),
          reserve: JI => II.Z2(JI)
        })
      }
      reset(II, JI, iI) {
        this.input.consume(II), this.worker.consume(JI), this.cmd.consume(iI)
      }
    }
    var uI = iI(5994),
      xI = iI(41570),
      kI = iI(4349),
      eI = iI(7850),
      PI = iI(41913);
    const DI = 1 << 24,
      LI = "coreFrame",
      XI = "fatalStatus",
      HI = "otherCall",
      qI = "coreRings",
      hI = "netIn",
      ZI = "abi",
      KI = "netOut",
      yI = "workerOut",
      cI = "worldgenHost",
      nI = "eventWalker",
      CI = "netEvent",
      FI = "envEvent",
      NI = "sharedTables",
      AI = "inputAction",
      VI = "frameSends",
      bI = new Set([nI, CI, FI, VI, AI, NI]),
      WI = "wasmMemory",
      GI = "meshHost";

    function jI(II, JI) {
      II.forEachWorkerOut(((iI, rI, mI) => {
        if ((0, pI.pe)(iI)) try {
          var EI;
          null === (EI = JI.worldgen) || void 0 === EI || EI.take(iI, mI)
        } catch (wI) {
          II.crash(cI, wI)
        } else try {
          var gI;
          null === (gI = JI.mesh) || void 0 === gI || gI.take(iI, rI, mI)
        } catch (wI) {
          II.crash(GI, wI)
        }
      }))
    }
    const oI = 1048576;

    function fI(II, JI) {
      let iI = !1;
      const pI = () => {
        iI = !1, JI()
      };
      return () => {
        !iI && II.cursor >= oI && (iI = !0, queueMicrotask(pI))
      }
    }
    const sI = new Set([XI, HI, cI, GI]);

    function tI(II) {
      return bI.has(II.site) ? II.error instanceof WebAssembly.RuntimeError || (0, rI.n)(II.error) : !sI.has(II.site) && II.error instanceof Error
    }
    const SI = "events",
      TI = [],
      dI = "debugLog",
      aI = "terrainTextures",
      OI = "setShaderPack",
      YI = "sunShadowTextures",
      RI = "joinWarm",
      QI = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      UI = new TextDecoder;

    function lI(II, JI) {
      const {
        site: iI,
        error: rI,
        header: mI
      } = II, EI = mI ? (0, pI.ie)(mI.lastError) : "noFrame", gI = `CORE-${iI===XI?EI:iI}`, wI = null === rI || void 0 === rI ? "" : ` ${(0,xI.j)(rI)}`, MI = {
        site: iI,
        wasmBuild: JI.wasm,
        clientVersion: JI.client
      };
      return mI && (MI.status = String(mI.status), MI.lastError = EI, MI.lastErrorCode = String(mI.lastError), MI.lastErrorDetail = String(mI.lastErrorDetail), MI.errorCount = String(mI.errorCount), MI.frameIndex = String(mI.frameIndex), MI.tickIndex = String(mI.tickIndex)), {
        code: gI,
        message: `core ${iI}, last error ${EI};${wI}`,
        details: MI
      }
    }
    class vI {
      constructor(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = II, this.memory = JI, this.handlers = iI, this.webGpu = pI, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: TI,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new MI(II, JI)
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
      framePaces(II) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.DII(II)
        } catch (JI) {
          return this.crash(LI, JI), !1
        }
      }
      renderMid(II) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return pI.Ub.Refused;
        try {
          return this.core.vk(II, this.rings.input.cursor)
        } catch (JI) {
          return this.crash(LI, JI), pI.Ub.Refused
        }
      }
      midRefusal(II) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.CII) return DI;
        try {
          return this.core.CII(II)
        } catch (JI) {
          return this.crash(LI, JI), DI
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(II, JI) {
        var iI;
        let mI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: EI,
          net: gI,
          worker: wI,
          cmd: MI
        } = this.rings, uI = gI.cursor, xI = JI && !this.drawsHeld;
        let kI = pI.H.Fatal;
        const DI = EI.cursor,
          HI = wI.cursor,
          qI = MI.cursor;
        let ZI, KI = null;
        const yI = this.handlers.onSends;
        try {
          const JI = (xI ? pI.X.Draws : 0) | (mI ? pI.X.NetAll : 0) | (yI ? pI.X.StopForSends : 0);
          kI = (0, PI.f)((() => {
            let iI = this.core.frame(II, DI, gI.cursor, HI, JI, qI);
            for (; iI === pI.wd && yI;) {
              var rI;
              if (ZI ??= null === (rI = this.gameHost) || void 0 === rI ? void 0 : rI.takeFault(), void 0 === ZI && !this.takeSends(yI)) return pI.H.Fatal;
              iI = this.core.me()
            }
            return iI
          }))
        } catch (aI) {
          KI = {
            error: aI
          }
        }
        this.coreReturnedMs = performance.now(), ZI ??= null === (iI = this.gameHost) || void 0 === iI ? void 0 : iI.takeFault();
        const cI = this.stopped || null !== KI || void 0 !== ZI;
        this.rings.reset(cI ? EI.cursor : DI, cI ? wI.cursor : HI, cI ? MI.cursor : qI);
        const FI = null === KI && void 0 === ZI,
          NI = FI && !this.stopped && kI === pI.H.Fatal && 0 === this.core.FD(),
          AI = FI && !NI ? this.headerView() : null,
          VI = NI ? {
            ...null !== (bI = this.lastHeader) && void 0 !== bI ? bI : (0, pI.Ee)(new Uint32Array(pI.db)),
            status: pI.H.Fatal,
            lastError: pI.G.CoreBusy,
            lastErrorDetail: 0
          } : null === AI ? null : (0, pI.Ee)(AI);
        var bI;
        null !== VI && (this.lastHeader = VI);
        const WI = null !== VI && kI !== pI.H.Fatal,
          GI = WI && null !== AI ? AI[pI.hb.NetInKept] : 0,
          jI = WI && GI <= uI && GI % 4 === 0 ? GI : null;
        var oI, fI;
        null !== VI && null !== jI && kI === pI.H.Errors && (null === (oI = (fI = this.handlers).onErrors) || void 0 === oI || oI.call(fI, VI));
        const sI = null === jI ? TI : this.readEvents(uI);
        if (gI.consume(uI - (null !== jI && void 0 !== jI ? jI : 0)), this.netKept = null !== jI && void 0 !== jI ? jI : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== KI) return this.crash(LI, void 0 === ZI || ZI instanceof rI.d ? KI.error : ZI), !1;
        if (void 0 !== ZI || null === VI) return this.crashOn(LI, ZI), !1;
        if (NI) return this.crash(XI, null), !1;
        const tI = this.headerView()[pI.hb.FrameDraw];
        if (this.lastFrameKind = (0, eI.h)(xI, tI), kI === pI.H.Fatal) return this.crash(XI, null), !1;
        if (null === jI) return this.crash(hI, `the core kept ${GI} of ${uI} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const II = this.frameEvents,
            JI = this.headerView();
          II.ptr = JI[pI.hb.EventsPtr], II.len = JI[pI.hb.EventsLen], II.net = sI, II.kind = this.lastFrameKind;
          try {
            this.eventWalker(II)
          } catch (aI) {
            return this.crashOn(nI, aI), !1
          }
          return this.handEnvEvents()
        }
        for (const pI of sI) {
          if (this.stopped) return !1;
          try {
            var SI, dI;
            null === (SI = (dI = this.handlers).onNetEvent) || void 0 === SI || SI.call(dI, pI)
          } catch (aI) {
            return this.crashOn(CI, aI), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const mI of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var II, JI;
            null === (II = (JI = this.handlers).onReconnectGrace) || void 0 === II || II.call(JI, mI)
          } catch (rI) {
            return this.crashOn(CI, rI), !1
          }
        }
        for (const mI of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var iI, pI;
            null === (iI = (pI = this.handlers).onEnvEvent) || void 0 === iI || iI.call(pI, mI)
          } catch (rI) {
            return this.crashOn(FI, rI), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(II) {
        this.eventWalker = II
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: II
        } = this.rings;
        try {
          const JI = this.unsentUiPrefs;
          JI && II.writeRecord(pI.ub.UiPrefs, 0, JI.nametagCutDistance, 0, (0, pI.Ge)(JI)) && (this.unsentUiPrefs = null);
          const iI = this.unsentEnvPrefs;
          iI && II.writeRecord(pI.ub.EnvPrefs, (0, pI.le)(iI), iI.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const rI = this.unsentLookPrefs;
          rI && II.writeRecord(pI.ub.Sensitivity, 0, rI.mouse, rI.touch, (0, kI.k)(rI.fovPercent)) && (this.unsentLookPrefs = null);
          let mI = 0;
          for (const {
              aux: pI,
              payload: EI
            }
            of this.unsentOptions) {
            if (!II.writeOptions(pI, EI)) {
              if (II.cursor > 0) break;
              this.optionsDropped++
            }
            mI++
          }
          mI > 0 && this.unsentOptions.splice(0, mI)
        } catch (JI) {
          return this.crash(qI, JI), !1
        }
        return !0
      }
      setHoldDraws(II) {
        this.drawsHeld = II
      }
      setUiPrefs(II) {
        this.unsentUiPrefs = {
          ...II
        }
      }
      setEnvPrefs(II) {
        this.unsentEnvPrefs = {
          ...II
        }
      }
      setLookPrefs(II) {
        this.unsentLookPrefs = {
          ...II
        }
      }
      queueOptions(II, JI) {
        return !this.isStopped && (JI.byteLength > pI.ic.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: II,
          payload: JI
        }), !0))
      }
      setChunkCap(II) {
        return this.callCore("setChunkCap", null, (JI => JI.JJI(II)))
      }
      shedMemory(II) {
        const JI = this.callCore("shedMemory", null, (JI => JI.uJI(II)));
        return 0 === JI ? null : JI
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (II => {
          II.sII()
        }))
      }
      addDistanceInUse() {
        const II = this.callCore("addDistanceInUse", null, (II => II.o5()));
        return 0 === II ? null : II
      }
      setChunkAddDistance(II, JI) {
        return this.callCore("setChunkAddDistance", !1, (iI => iI.IJI(II, JI)))
      }
      setGameHost(II) {
        return this.callCore("setGameHost", !1, (JI => (JI.PII(II), this.gameHost = II, !0)))
      }
      setAntiCheatProbes(II) {
        return this.callCore("setAntiCheatProbes", !1, (JI => JI.zII(II)))
      }
      setAmbientOcclusion(II) {
        this.callCore("setAmbientOcclusion", void 0, (JI => {
          JI.vII(II)
        }))
      }
      setPoseLod(II) {
        this.callCore("setPoseLod", void 0, (JI => {
          JI.mJI(II)
        }))
      }
      setReleaseHiddenDayNight(II) {
        this.callCore("setReleaseHiddenDayNight", void 0, (JI => {
          JI.kR(II)
        }))
      }
      setDebugLog(II, JI) {
        this.callCore(dI, void 0, (iI => {
          iI.Bk(II, JI)
        }))
      }
      takeDebugLog(II) {
        return this.callCore(dI, [], (JI => JI.Ie(II)))
      }
      setTextureLayers(II) {
        return this.callCore("setTextureLayers", !1, (JI => JI.wJI(II)))
      }
      setBlockColours(II) {
        let {
          blocks: JI,
          counts: iI,
          values: pI
        } = II;
        return this.callCore("setBlockColours", !1, (II => II.rR(JI, iI, pI)))
      }
      terrainTextureNames() {
        return this.callCore(aI, [], (II => II.DJI()))
      }
      setTerrainTextures(II, JI, iI, pI) {
        return this.callCore(aI, !1, (rI => rI.JQ(II, iI, JI, pI)))
      }
      setShaderPack(II, JI, iI, pI, rI, mI) {
        return this.callCore(OI, !1, (EI => {
          var gI, wI;
          return null !== (gI = null === (wI = EI.IU) || void 0 === wI ? void 0 : wI.call(EI, II, JI, iI, pI, rI, mI)) && void 0 !== gI && gI
        }))
      }
      setShaderPackPreset(II, JI) {
        return this.callCore(OI, !1, (iI => {
          var pI, rI;
          return null !== (pI = null === (rI = iI.vF) || void 0 === rI ? void 0 : rI.call(iI, II, JI)) && void 0 !== pI && pI
        }))
      }
      warmBeforeJoin(II, JI) {
        JI !== QI.Joined && (0, uI.f)(this.webGpu) || this.callCore(RI, void 0, (iI => {
          var pI;
          null === (pI = iI.eII) || void 0 === pI || pI.call(iI, II, JI)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(RI, null, (II => {
          var JI, iI;
          return null !== (JI = null === (iI = II.lR) || void 0 === iI ? void 0 : iI.call(II)) && void 0 !== JI ? JI : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(YI, null, (II => {
          var JI, iI;
          return null !== (JI = null === (iI = II.xJI) || void 0 === iI ? void 0 : iI.call(II)) && void 0 !== JI ? JI : null
        }))
      }
      setSunShadowTexture(II, JI, iI, pI, rI) {
        this.callCore(YI, void 0, (mI => {
          var EI;
          null === (EI = mI.gJI) || void 0 === EI || EI.call(mI, II, JI, iI, pI, rI)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(YI, [], (II => {
          var JI, iI;
          return null !== (JI = null === (iI = II.eJI) || void 0 === iI ? void 0 : iI.call(II)) && void 0 !== JI ? JI : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(YI, null, (II => {
          var JI, iI;
          return null !== (JI = null === (iI = II.kJI) || void 0 === iI ? void 0 : iI.call(II)) && void 0 !== JI ? JI : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(HI, null, (II => {
          var JI, iI;
          return null !== (JI = null === (iI = II.MJI) || void 0 === iI ? void 0 : iI.call(II)) && void 0 !== JI ? JI : null
        }))
      }
      callCore(II, JI, iI) {
        if (this.stopped) return JI;
        try {
          return iI(this.core)
        } catch (pI) {
          return this.crash(II, pI), JI
        }
      }
      readEvents(II) {
        this.netOffsets.length = 0;
        const JI = this.headerView(),
          iI = JI[pI.hb.EventsPtr],
          rI = JI[pI.hb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === rI) return TI;
        const mI = [],
          EI = this.memory().buffer;
        if (iI % 4 !== 0 || iI + rI > EI.byteLength) return this.crash(SI, `events of ${rI} bytes at ${iI} outside ${EI.byteLength} bytes of memory`), TI;
        const gI = new DataView(EI, iI, rI),
          wI = this.rings.net,
          MI = (JI, iI) => JI + iI <= II ? wI.copyWritten(JI, iI) : null;
        let uI = 0;
        for (; uI < rI;) {
          const II = uI + pI.O,
            JI = II <= rI ? gI.getUint32(uI, !0) : -1,
            wI = JI >>> 16;
          if (JI < 0 || wI > rI - II) return this.crash(SI, `event record at ${uI} overruns its ${rI} bytes`), TI;
          const FI = 65535 & JI,
            NI = JI => gI.getUint32(II + 4 * JI, !0);
          if (FI === pI.Q.RawMessage) {
            const II = wI >= pI.Wc.BYTES ? 65535 & NI(1) : -1,
              JI = II === pI.Wc.STRING_TYPE,
              iI = wI === (JI ? pI.Wc.STRING_TYPE_BYTES : pI.Wc.BYTES) ? MI(NI(2), NI(3)) : null,
              rI = JI && iI ? MI(NI(4), NI(5)) : null;
            if (!iI || JI && !rI) return this.crash(SI, `RawMessage at ${uI} of ${wI} bytes names bytes outside net-in`), TI;
            this.netOffsets.push(uI), mI.push({
              type: "message",
              conn: NI(0),
              ME: II,
              payloadKind: NI(1) >>> 16,
              payload: iI,
              stringType: rI ? UI.decode(rI) : null
            })
          } else if (FI === pI.Q.CoreErrors) {
            var xI, kI;
            const II = wI >= 4 ? NI(0) : -1;
            if (II < 0 || II > pI.F.PAIRS_MAX || wI !== 4 * (pI.F.FIXED_WORDS + pI.F.PAIR_WORDS * II)) return this.crash(SI, `CoreErrors at ${uI} of ${wI} bytes`), TI;
            const JI = [];
            for (let iI = 0; iI < II; iI++) JI.push({
              code: NI(1 + 2 * iI),
              detail: NI(2 + 2 * iI)
            });
            null === (xI = (kI = this.handlers).onCoreErrors) || void 0 === xI || xI.call(kI, JI, NI(1 + 2 * II))
          } else if (FI === pI.Q.RenderReload) {
            var eI, PI;
            if (wI !== pI.jd.BYTES) return this.crash(SI, `RenderReload at ${uI} of ${wI} bytes`), TI;
            null === (eI = (PI = this.handlers).onRenderReload) || void 0 === eI || eI.call(PI, NI(0), NI(1), NI(2))
          } else if (FI === pI.Q.JoinPreloadEnded) {
            var DI, LI;
            if (wI !== pI.Cb.BYTES) return this.crash(SI, `JoinPreloadEnded at ${uI} of ${wI} bytes`), TI;
            null === (DI = (LI = this.handlers).onJoinPreloadEnded) || void 0 === DI || DI.call(LI, {
              chunks: NI(pI.Cb.CHUNKS),
              bytes: NI(pI.Cb.BYTES_HELD),
              asked: NI(pI.Cb.ASKED),
              replaced: NI(pI.Cb.REPLACED),
              dropped: NI(pI.Cb.DROPPED)
            })
          } else if (FI === pI.Q.Images) {
            var XI, HI;
            null === (XI = (HI = this.handlers).onImages) || void 0 === XI || XI.call(HI, new Uint8Array(EI.slice(iI + II, iI + II + wI)))
          } else if (FI === pI.Q.ModelRequests)
            for (let iI = 0; iI < wI >>> 2; iI++) {
              var qI, hI;
              null === (qI = (hI = this.handlers).onModelRequest) || void 0 === qI || qI.call(hI, NI(iI))
            } else if (FI === pI.Q.ModelTaken) {
              var ZI, KI;
              if (wI < 4) return this.crash(SI, `ModelTaken at ${uI} of ${wI} bytes`), TI;
              const II = new Uint32Array((wI >>> 2) - 1);
              for (let JI = 0; JI < II.length; JI++) II[JI] = NI(1 + JI);
              null === (ZI = (KI = this.handlers).onModelTaken) || void 0 === ZI || ZI.call(KI, NI(0), II)
            } else if (FI === pI.Q.TerrainTexturesWanted) {
            var yI, cI;
            if (0 !== wI) return this.crash(SI, `TerrainTexturesWanted at ${uI} of ${wI} bytes`), TI;
            null === (yI = (cI = this.handlers).onTerrainTexturesWanted) || void 0 === yI || yI.call(cI)
          } else if (FI === pI.Q.KeepAliveDue) {
            var nI, CI;
            if (wI > pI.Eb) return this.crash(SI, `KeepAliveDue at ${uI} of ${wI} bytes`), TI;
            null === (nI = (CI = this.handlers).onKeepAlive) || void 0 === nI || nI.call(CI, new Uint8Array(EI, iI + II, wI).slice())
          } else if (FI === pI.Q.ConnectionState) {
            if (wI !== pI.t) return this.crash(SI, `ConnectionState at ${uI} of ${wI} bytes`), TI;
            this.netOffsets.push(uI), mI.push({
              type: "connection",
              conn: NI(0),
              phase: NI(1),
              code: 0 | NI(2)
            })
          } else if (FI === pI.Q.EnvLighting || FI === pI.Q.SkyImages) {
            if (wI !== (FI === pI.Q.EnvLighting ? pI.N : pI.zd)) return this.crash(SI, `event ${FI} at ${uI} of ${wI} bytes`), TI;
            this.envEvents.push({
              kind: FI,
              payload: new Uint8Array(EI.slice(iI + II, iI + II + wI))
            })
          } else if (FI === pI.Q.ReconnectGrace) {
            if (wI !== pI.Bc) return this.crash(SI, `ReconnectGrace at ${uI} of ${wI} bytes`), TI;
            const II = NI(2);
            this.graceEvents.push({
              conn: NI(0),
              graceMs: NI(1),
              sessionBased: 0 !== (II & pI._c.SessionBased),
              replayOffer: 0 !== (II & pI._c.ReplayOffer)
            })
          }
          uI = II + (0, pI.De)(wI)
        }
        return mI
      }
      takeSends(II) {
        this.atSendsStop = !0;
        try {
          II()
        } catch (JI) {
          this.crashOn(VI, JI)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(II) {
        this.forEachOut(KI, "net-out", pI.hb.NetOutPtr, pI.hb.NetOutLen, pI.cc, 0, ((JI, iI, rI, mI) => {
          const EI = (0, pI.te)(iI);
          EI === pI.ec.Frame ? II((0, pI.re)(iI), rI) : this.crash(KI, `net-out record at ${mI} is kind ${EI}, not a frame`)
        }))
      }
      forEachWorkerOut(II) {
        this.forEachOut(yI, "worker-out", pI.hb.WorkerOutPtr, pI.hb.WorkerOutLen, pI.Pd, 4, ((JI, iI, rI, mI) => {
          const EI = 255 & JI,
            gI = EI === pI.de.Init ? this.initOf(rI, mI) : rI;
          null !== gI && II(EI, JI >>> 8 & 16777215, gI)
        }))
      }
      initOf(II, JI) {
        const iI = this.memory().buffer;
        if (II.byteLength !== pI.lb) return this.crash(yI, `worker-out Init record at ${JI} is ${II.byteLength} bytes, not a view`), null;
        const rI = new DataView(II.buffer, II.byteOffset, pI.lb),
          mI = rI.getUint32(0, !0),
          EI = rI.getUint32(4, !0);
        return mI + EI > iI.byteLength ? (this.crash(yI, `worker-out Init record at ${JI} names ${EI} bytes at ${mI} outside ${iI.byteLength} bytes of memory`), null) : new Uint8Array(iI, mI, EI)
      }
      forEachOut(II, JI, iI, rI, mI, EI, gI) {
        if (!this.headerReadable()) return;
        const wI = this.headerView(),
          MI = wI[iI],
          uI = wI[rI];
        if (0 === uI) return;
        const xI = this.memory().buffer;
        if (MI % 4 !== 0 || MI + uI > xI.byteLength) return void this.crash(II, `${JI} of ${uI} bytes at ${MI} outside ${xI.byteLength} bytes of memory`);
        const kI = new DataView(xI, MI, uI);
        let eI = 0;
        for (; eI < uI;) {
          const iI = eI + mI,
            rI = iI <= uI ? kI.getUint32(eI + EI, !0) : -1;
          if (rI < 0 || rI > uI - iI) return void this.crash(II, `${JI} record at ${eI} overruns its ${uI} bytes`);
          if (gI(kI.getUint32(eI, !0), kI.getUint32(eI + 4, !0), new Uint8Array(xI, MI + iI, rI), eI), this.stopped) return;
          eI = iI + (0, pI.De)(rI)
        }
      }
      forEachEvent(II) {
        if (this.stopped || null === this.lastHeader) return;
        const JI = this.headerView(),
          iI = JI[pI.hb.EventsPtr],
          rI = JI[pI.hb.EventsLen];
        if (0 === rI) return;
        const mI = this.memory().buffer;
        if (iI % 4 !== 0 || iI + rI > mI.byteLength) return void this.crash(SI, `events of ${rI} bytes at ${iI} outside ${mI.byteLength} bytes of memory`);
        const EI = new DataView(mI, iI, rI);
        let gI = 0;
        for (; gI < rI;) {
          const JI = gI + pI.O,
            iI = JI <= rI ? EI.getUint32(gI, !0) : -1,
            mI = iI >>> 16;
          if (iI < 0 || mI > rI - JI) return void this.crash(SI, `event record at ${gI} overruns its ${rI} bytes`);
          II(65535 & iI, EI, JI, mI), gI = JI + (0, pI.De)(mI)
        }
      }
      crashOn(II, JI) {
        JI instanceof rI.d ? this.crash(SI, JI.message) : this.crash(II, JI)
      }
      retire() {
        this.stopped = !0
      }
      crash(II, JI) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: II,
          error: JI,
          header: this.lastHeader
        }))
      }
      headerWord(II) {
        return this.headerReadable() ? this.headerView()[II] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(II) {
        const JI = this.loadCountWords();
        return null !== JI && (II.chunksReceived = JI[pI.Qb.ChunksReceived], II.chunksCancelled = this.headerView()[pI.hb.ChunksCancelled], II.chunksStored = JI[pI.Qb.ChunksStored], II.jobsSent = JI[pI.Qb.JobsSent], II.jobsDone = JI[pI.Qb.JobsDone], II.jobsInFlight = JI[pI.Qb.JobsInFlight], II.workersLive = JI[pI.Qb.WorkersLive], II.workersRetired = JI[pI.Qb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var II, JI;
        const iI = null !== (II = null === (JI = this.loadCountWords()) || void 0 === JI ? void 0 : JI[pI.Qb.ViewQueuedPrograms]) && void 0 !== II ? II : 0;
        return 0 === iI ? null : iI - 1
      }
      readFirstViewWait(II, JI) {
        const iI = this.loadCountWords();
        return null === iI ? null : [iI[pI.Qb.FirstViewLinkMs], iI[pI.Qb.FirstViewTerrainMs], iI[pI.Qb.FirstViewHeldMs], iI[pI.Qb.FirstViewOtherMs], iI[pI.Qb.FirstViewGaps], iI[pI.Qb.FirstViewGapMs], II, JI]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const II = this.core.zk();
        if (0 === II) return null;
        const JI = this.memory().buffer;
        return JI !== this.loadCountsBuffer && (this.loadCountsBuffer = JI, this.loadCounts = new Uint32Array(JI, II, pI.Gb)), this.loadCounts
      }
      headerView() {
        const II = this.memory().buffer;
        return II !== this.headerBuffer && (this.headerBuffer = II, this.header = new Uint32Array(II, this.core.FD(), pI.db)), this.header
      }
    }
  },
  41913: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      f: () => mI
    });
    var pI = iI(7672);
    let rI = null;

    function mI(II) {
      rI = {
        scanned: !1
      };
      try {
        return II()
      } finally {
        rI = null
      }
    }

    function EI() {
      const II = rI;
      if (null === II) return (0, pI.c)();
      const JI = (0, pI.c)(!II.scanned);
      return II.scanned = !0, JI
    }
  },
  42033: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  41977: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI,
      f: () => mI,
      g: () => EI
    });
    var pI = iI(5819),
      rI = iI(5817);

    function mI(II, JI) {
      if (void 0 === II.builtIn) return function(II, JI) {
        const iI = II.filter((II => (0, pI.s)([II], JI))),
          rI = II => iI.some((JI => JI[II]));
        return {
          sceneDepth: rI("sceneDepth"),
          sunShadow: rI("sunShadow"),
          airShadow: rI("airShadow")
        }
      }(II.variants, JI);
      return {
        sceneDepth: (0, rI.n)(JI) && rI.e[II.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function EI(II, JI) {
      return JI && function(II) {
        return gI.test(II)
      }(II) ? `${II}_spot` : II
    }
    const gI = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function wI(II) {
      if (void 0 === II.builtIn) return "compiled";
      const JI = II.plantless ? "builtin_plantless" : "builtin",
        iI = (0, rI.k)(II.builtIn);
      return 0 === iI ? JI : `${JI}_levers${iI}`
    }
  },
  41570: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      h: () => mI,
      j: () => MI
    });
    var pI = iI(4);
    const rI = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function mI(II) {
      if (II instanceof WebAssembly.RuntimeError) return !0;
      const JI = II instanceof Error ? II.stack : void 0;
      return "string" === typeof JI && rI.test(JI)
    }
    const EI = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function gI(II) {
      var JI;
      let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(II instanceof Error) || !EI.test(II.message)) return {};
      if (!("detached" in iI)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, pI.X)(null === (JI = (0, pI.P)(iI, "detached")) || void 0 === JI ? void 0 : JI.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const wI = 500;

    function MI(II) {
      let JI = "[object Object]";
      try {
        JI = String(II)
      } catch {}
      if ("[object Object]" !== JI) return JI;
      try {
        var iI, pI;
        return null !== (iI = null === (pI = JSON.stringify(II)) || void 0 === pI ? void 0 : pI.slice(0, wI)) && void 0 !== iI ? iI : JI
      } catch {
        return JI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);