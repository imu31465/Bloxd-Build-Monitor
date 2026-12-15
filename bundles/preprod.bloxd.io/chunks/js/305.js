export const id = 305;
export const ids = [305];
export const modules = {
  41240: (DD, JD, FD) => {
    function kD(DD, JD, FD) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(DD, JD).getContext("2d", FD);
      const kD = document.createElement("canvas");
      return kD.width = DD, kD.height = JD, kD.getContext("2d", FD)
    }

    function sD(DD, JD) {
      return DD.getContext("2d", JD)
    }
    FD.d(JD, {
      c: () => sD,
      f: () => kD
    })
  },
  41519: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD
    });
    const kD = 1 << 20,
      sD = 1 << 21,
      UD = 1024,
      xD = 2048;

    function dD(DD, JD, FD) {
      const dD = DD + kD,
        uD = JD + UD,
        pD = FD + kD;
      return dD < 0 || dD >= sD || pD < 0 || pD >= sD || uD < 0 || uD >= xD ? -1 : (dD * sD + pD) * xD + uD
    }
  },
  41510: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      f: () => xD,
      g: () => sD,
      j: () => UD,
      l: () => zD,
      m: () => pD,
      o: () => uD,
      q: () => dD
    });
    FD(5555);
    FD(41519);

    function kD(DD) {}

    function sD(DD) {}

    function UD(DD) {}

    function xD(DD) {}

    function dD(DD) {}

    function uD(DD, JD, FD) {}

    function pD(DD) {}

    function zD(DD) {}
  },
  41505: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => fD,
      g: () => rD,
      j: () => wD,
      m: () => bD,
      p: () => OD,
      t: () => mD,
      w: () => KD,
      z: () => SD,
      C: () => BD,
      E: () => LD,
      H: () => VD,
      L: () => gD,
      N: () => ID,
      P: () => aD,
      Q: () => XD,
      R: () => ED,
      S: () => MD
    });
    var kD = FD(7543),
      sD = FD(41507),
      UD = (FD(41510), FD(10));
    class xD {
      constructor(DD, JD) {
        this.memory = DD, this.access = JD, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new UD.h(0), this.f32 = new UD.e(0), this.u8 = new UD.b(0), this.dataView = new UD.g(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, UD.H)(this.memory()), this.u32 = new UD.h(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new UD.e(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new UD.b(this.buffer, this.ptr, this.capacity), this.dataView = new UD.g(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, UD.H)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(DD) {
        return !!this.fits(DD) || (this.dropped++, !1)
      }
      fits(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const FD = JD + DD;
        return FD <= this.capacity || FD <= kD.Qc && 0 !== this.access.reserve(FD) && (this.refresh(), FD <= this.capacity)
      }
      consume(DD) {
        const JD = this.cursor - DD;
        JD > 0 && DD > 0 && (this.ensureViews(), this.u8.copyWithin(0, DD, this.cursor)), this.cursor = JD > 0 ? JD : 0
      }
      writeRecord(DD, JD, FD, sD, UD) {
        if (!this.room(kD.yb)) return !1;
        const xD = this.cursor >>> 2;
        return this.u32[xD] = 65535 & DD | (65535 & JD) << 16, this.f32[xD + 1] = FD, this.f32[xD + 2] = sD, this.u32[xD + 3] = UD >>> 0, this.cursor += kD.yb, !0
      }
      writeOptions(DD, JD) {
        const FD = JD.byteLength,
          sD = kD.yb + (0, kD.ve)(FD);
        if (!this.fits(sD)) return !1;
        const UD = this.cursor,
          xD = UD >>> 2;
        this.u32[xD] = kD.zb.Options, this.u32[xD + 1] = FD, this.u32[xD + 2] = 0, this.u32[xD + 3] = DD >>> 0;
        const dD = UD + kD.yb;
        return this.u8.set(JD, dD), this.u8.fill(0, dD + FD, UD + sD), this.cursor += sD, !0
      }
      writeWorkerRecord(DD, JD, FD, sD, UD, xD) {
        const dD = xD.byteLength,
          uD = kD.Id + (0, kD.ve)(dD);
        if (dD > kD.Gd) return this.dropped++, !1;
        if (!this.room(uD)) return !1;
        const pD = this.cursor,
          zD = pD >>> 2;
        this.u32[zD] = DD >>> 0, this.u32[zD + 1] = 65535 & JD | (65535 & FD) << 16, this.u32[zD + 2] = sD >>> 0, this.u32[zD + 3] = UD >>> 0, this.u32[zD + 4] = dD;
        const jD = pD + kD.Id;
        return this.u8.set(xD, jD), this.u8.fill(0, jD + dD, pD + uD), this.cursor += uD, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(DD, JD) {
        return this.writeNet(kD.mc.Frame, DD, JD)
      }
      writeOpen(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(kD.mc.Open, DD, uD(JD))
      }
      writeClose(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(kD.mc.Close, DD, uD(JD))
      }
      writeNet(DD, JD, FD) {
        const sD = FD.byteLength,
          UD = kD.jc + (0, kD.ve)(sD);
        if (sD > kD.ec) return this.dropped++, !1;
        if (!this.room(UD)) return !1;
        const xD = this.cursor;
        this.u32[xD >>> 2] = sD, this.u32[1 + (xD >>> 2)] = (0, kD.se)(DD, JD);
        const dD = xD + kD.jc;
        return this.u8.set(FD, dD), this.u8.fill(0, dD + sD, xD + UD), this.cursor += UD, !0
      }
      Zj(DD, JD, FD) {
        const sD = kD.r + (0, kD.ve)(FD);
        if (!this.room(sD)) return -1;
        const UD = this.cursor;
        this.u32[UD >>> 2] = 65535 & DD | (65535 & JD) << 16, this.u32[1 + (UD >>> 2)] = FD;
        const xD = UD + kD.r;
        return this.u8.fill(0, xD, UD + sD), this.cursor += sD, xD
      }
      growForCmd(DD) {
        return this.fits(kD.r + (0, kD.ve)(DD), 0)
      }
      writeCmd(DD, JD, FD) {
        const kD = this.Zj(DD, JD, FD.byteLength);
        return !(kD < 0) && (this.u8.set(FD, kD), !0)
      }
      copyWritten(DD, JD) {
        return this.ensureViews(), this.u8.slice(DD, DD + JD)
      }
    }
    const dD = new UD.b(0);

    function uD(DD) {
      if (0 === DD) return dD;
      const JD = new UD.b(kD.fc);
      for (let FD = 0; FD < kD.fc; FD++) JD[FD] = DD >>> 8 * FD & 255;
      return JD
    }
    class pD {
      constructor(DD, JD) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new xD(JD, {
          ptr: () => DD.Mt(),
          capacity: () => DD.UDD(),
          reserve: JD => DD.bDD(JD)
        }), this.net = new xD(JD, {
          ptr: () => DD.rDD(),
          capacity: () => DD.hDD(),
          reserve: JD => DD.TDD(JD)
        }), this.worker = new xD(JD, {
          ptr: () => DD.UJD(),
          capacity: () => DD.sJD(),
          reserve: JD => DD.iDD(JD)
        }), this.cmd = new xD(JD, {
          ptr: () => DD.v_(),
          capacity: () => DD.N_(),
          reserve: JD => DD.R_(JD)
        })
      }
      reset(DD, JD, FD) {
        this.input.consume(DD), this.worker.consume(JD), this.cmd.consume(FD)
      }
    }
    var zD = FD(5740),
      jD = FD(41158),
      tD = FD(4129),
      eD = FD(7537),
      yD = FD(41522);
    const hD = 1 << 24,
      rD = "coreFrame",
      GD = "fatalStatus",
      BD = "otherCall",
      LD = "coreRings",
      SD = "netIn",
      fD = "abi",
      nD = "netOut",
      qD = "workerOut",
      ID = "worldgenHost",
      cD = "eventWalker",
      CD = "netEvent",
      ZD = "envEvent",
      VD = "sharedTables",
      bD = "inputAction",
      TD = "frameSends",
      iD = new Set([cD, CD, ZD, TD, bD, VD]),
      mD = "wasmMemory",
      KD = "meshHost";

    function ED(DD, JD) {
      DD.forEachWorkerOut(((FD, sD, UD) => {
        if ((0, kD.le)(FD)) try {
          var xD;
          null === (xD = JD.worldgen) || void 0 === xD || xD.take(FD, UD)
        } catch (uD) {
          DD.crash(ID, uD)
        } else try {
          var dD;
          null === (dD = JD.mesh) || void 0 === dD || dD.take(FD, sD, UD)
        } catch (uD) {
          DD.crash(KD, uD)
        }
      }))
    }
    const YD = 1048576;

    function MD(DD, JD) {
      let FD = !1;
      const kD = () => {
        FD = !1, JD()
      };
      return () => {
        !FD && DD.cursor >= YD && (FD = !0, queueMicrotask(kD))
      }
    }
    const ND = new Set([GD, BD, ID, KD]);

    function aD(DD) {
      return iD.has(DD.site) ? DD.error instanceof WebAssembly.RuntimeError || (0, sD.j)(DD.error) : !ND.has(DD.site) && DD.error instanceof Error
    }
    const RD = "events",
      HD = [],
      oD = "debugLog",
      gD = "terrainTextures",
      vD = "setShaderPack",
      PD = "sunShadowTextures",
      lD = "joinWarm",
      OD = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      QD = new TextDecoder;

    function XD(DD, JD) {
      const {
        site: FD,
        error: sD,
        header: UD
      } = DD, xD = UD ? (0, kD.fe)(UD.lastError) : "noFrame", dD = `CORE-${FD===GD?xD:FD}`, uD = null === sD || void 0 === sD ? "" : ` ${(0,jD.i)(sD)}`, pD = {
        site: FD,
        wasmBuild: JD.wasm,
        clientVersion: JD.client
      };
      return UD && (pD.status = String(UD.status), pD.lastError = xD, pD.lastErrorCode = String(UD.lastError), pD.lastErrorDetail = String(UD.lastErrorDetail), pD.errorCount = String(UD.errorCount), pD.frameIndex = String(UD.frameIndex), pD.tickIndex = String(UD.tickIndex)), {
        code: dD,
        message: `core ${FD}, last error ${xD};${uD}`,
        details: pD
      }
    }
    class wD {
      constructor(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = DD, this.memory = JD, this.handlers = FD, this.webGpu = kD, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: HD,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new pD(DD, JD)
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
      framePaces(DD) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.JDD(DD)
        } catch (JD) {
          return this.crash(rD, JD), !1
        }
      }
      renderMid(DD) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return kD._b.Refused;
        try {
          return this.core.gt(DD, this.rings.input.cursor)
        } catch (JD) {
          return this.crash(rD, JD), kD._b.Refused
        }
      }
      midRefusal(DD) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.yDD) return hD;
        try {
          return this.core.yDD(DD)
        } catch (JD) {
          return this.crash(rD, JD), hD
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(DD, JD) {
        var FD;
        let UD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: xD,
          net: dD,
          worker: uD,
          cmd: pD
        } = this.rings, zD = dD.cursor, jD = JD && !this.drawsHeld;
        let tD = kD.O.Fatal;
        const hD = xD.cursor,
          BD = uD.cursor,
          LD = pD.cursor;
        let fD, nD = null;
        const qD = this.handlers.onSends;
        try {
          const JD = (jD ? kD.mb.Draws : 0) | (UD ? kD.mb.NetAll : 0) | (qD ? kD.mb.StopForSends : 0);
          tD = (0, yD.f)((() => {
            let FD = this.core.frame(DD, hD, dD.cursor, BD, JD, LD);
            for (; FD === kD.od && qD;) {
              var sD;
              if (fD ??= null === (sD = this.gameHost) || void 0 === sD ? void 0 : sD.takeFault(), void 0 === fD && !this.takeSends(qD)) return kD.O.Fatal;
              FD = this.core.wt()
            }
            return FD
          }))
        } catch (gD) {
          nD = {
            error: gD
          }
        }
        this.coreReturnedMs = performance.now(), fD ??= null === (FD = this.gameHost) || void 0 === FD ? void 0 : FD.takeFault();
        const ID = this.stopped || null !== nD || void 0 !== fD;
        this.rings.reset(ID ? xD.cursor : hD, ID ? uD.cursor : BD, ID ? pD.cursor : LD);
        const ZD = null === nD && void 0 === fD,
          VD = ZD && !this.stopped && tD === kD.O.Fatal && 0 === this.core.Hh(),
          bD = ZD && !VD ? this.headerView() : null,
          TD = VD ? {
            ...null !== (iD = this.lastHeader) && void 0 !== iD ? iD : (0, kD.ze)(new Uint32Array(kD.qb)),
            status: kD.O.Fatal,
            lastError: kD.N.CoreBusy,
            lastErrorDetail: 0
          } : null === bD ? null : (0, kD.ze)(bD);
        var iD;
        null !== TD && (this.lastHeader = TD);
        const mD = null !== TD && tD !== kD.O.Fatal,
          KD = mD && null !== bD ? bD[kD.sb.NetInKept] : 0,
          ED = mD && KD <= zD && KD % 4 === 0 ? KD : null;
        var YD, MD;
        null !== TD && null !== ED && tD === kD.O.Errors && (null === (YD = (MD = this.handlers).onErrors) || void 0 === YD || YD.call(MD, TD));
        const ND = null === ED ? HD : this.readEvents(zD);
        if (dD.consume(zD - (null !== ED && void 0 !== ED ? ED : 0)), this.netKept = null !== ED && void 0 !== ED ? ED : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== nD) return this.crash(rD, void 0 === fD || fD instanceof sD.e ? nD.error : fD), !1;
        if (void 0 !== fD || null === TD) return this.crashOn(rD, fD), !1;
        if (VD) return this.crash(GD, null), !1;
        const aD = this.headerView()[kD.sb.FrameDraw];
        if (this.lastFrameKind = (0, eD.e)(jD, aD), tD === kD.O.Fatal) return this.crash(GD, null), !1;
        if (null === ED) return this.crash(SD, `the core kept ${KD} of ${zD} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const DD = this.frameEvents,
            JD = this.headerView();
          DD.ptr = JD[kD.sb.EventsPtr], DD.len = JD[kD.sb.EventsLen], DD.net = ND, DD.kind = this.lastFrameKind;
          try {
            this.eventWalker(DD)
          } catch (gD) {
            return this.crashOn(cD, gD), !1
          }
          return this.handEnvEvents()
        }
        for (const kD of ND) {
          if (this.stopped) return !1;
          try {
            var RD, oD;
            null === (RD = (oD = this.handlers).onNetEvent) || void 0 === RD || RD.call(oD, kD)
          } catch (gD) {
            return this.crashOn(CD, gD), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const UD of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var DD, JD;
            null === (DD = (JD = this.handlers).onReconnectGrace) || void 0 === DD || DD.call(JD, UD)
          } catch (sD) {
            return this.crashOn(CD, sD), !1
          }
        }
        for (const UD of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var FD, kD;
            null === (FD = (kD = this.handlers).onEnvEvent) || void 0 === FD || FD.call(kD, UD)
          } catch (sD) {
            return this.crashOn(ZD, sD), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(DD) {
        this.eventWalker = DD
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: DD
        } = this.rings;
        try {
          const JD = this.unsentUiPrefs;
          JD && DD.writeRecord(kD.zb.UiPrefs, 0, JD.nametagCutDistance, 0, (0, kD.Be)(JD)) && (this.unsentUiPrefs = null);
          const FD = this.unsentEnvPrefs;
          FD && DD.writeRecord(kD.zb.EnvPrefs, (0, kD.he)(FD), FD.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const sD = this.unsentLookPrefs;
          sD && DD.writeRecord(kD.zb.Sensitivity, 0, sD.mouse, sD.touch, (0, tD.h)(sD.fovPercent)) && (this.unsentLookPrefs = null);
          let UD = 0;
          for (const {
              aux: kD,
              payload: xD
            }
            of this.unsentOptions) {
            if (!DD.writeOptions(kD, xD)) {
              if (DD.cursor > 0) break;
              this.optionsDropped++
            }
            UD++
          }
          UD > 0 && this.unsentOptions.splice(0, UD)
        } catch (JD) {
          return this.crash(LD, JD), !1
        }
        return !0
      }
      setHoldDraws(DD) {
        this.drawsHeld = DD
      }
      setUiPrefs(DD) {
        this.unsentUiPrefs = {
          ...DD
        }
      }
      setEnvPrefs(DD) {
        this.unsentEnvPrefs = {
          ...DD
        }
      }
      setLookPrefs(DD) {
        this.unsentLookPrefs = {
          ...DD
        }
      }
      queueOptions(DD, JD) {
        return !this.isStopped && (JD.byteLength > kD.pc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: DD,
          payload: JD
        }), !0))
      }
      setChunkCap(DD) {
        return this.callCore("setChunkCap", null, (JD => JD.RDD(DD)))
      }
      shedMemory(DD) {
        const JD = this.callCore("shedMemory", null, (JD => JD.XDD(DD)));
        return 0 === JD ? null : JD
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (DD => {
          DD.qDD()
        }))
      }
      addDistanceInUse() {
        const DD = this.callCore("addDistanceInUse", null, (DD => DD.S_()));
        return 0 === DD ? null : DD
      }
      setChunkAddDistance(DD, JD) {
        return this.callCore("setChunkAddDistance", !1, (FD => FD.aDD(DD, JD)))
      }
      setGameHost(DD) {
        return this.callCore("setGameHost", !1, (JD => (JD.DDD(DD), this.gameHost = DD, !0)))
      }
      setAntiCheatProbes(DD) {
        return this.callCore("setAntiCheatProbes", !1, (JD => JD.MDD(DD)))
      }
      setAmbientOcclusion(DD) {
        this.callCore("setAmbientOcclusion", void 0, (JD => {
          JD.YDD(DD)
        }))
      }
      setPoseLod(DD) {
        this.callCore("setPoseLod", void 0, (JD => {
          JD.vDD(DD)
        }))
      }
      setReleaseHiddenDayNight(DD) {
        this.callCore("setReleaseHiddenDayNight", void 0, (JD => {
          JD.iR(DD)
        }))
      }
      setDebugLog(DD, JD) {
        this.callCore(oD, void 0, (FD => {
          FD.Pt(DD, JD)
        }))
      }
      takeDebugLog(DD) {
        return this.callCore(oD, [], (JD => JD.lt(DD)))
      }
      setTextureLayers(DD) {
        return this.callCore("setTextureLayers", !1, (JD => JD.ODD(DD)))
      }
      setBlockColours(DD) {
        let {
          blocks: JD,
          counts: FD,
          values: kD
        } = DD;
        return this.callCore("setBlockColours", !1, (DD => DD.rR(JD, FD, kD)))
      }
      terrainTextureNames() {
        return this.callCore(gD, [], (DD => DD.kJD()))
      }
      setTerrainTextures(DD, JD, FD, kD) {
        return this.callCore(gD, !1, (sD => sD.pH(DD, FD, JD, kD)))
      }
      setShaderPack(DD, JD, FD, kD, sD, UD) {
        return this.callCore(vD, !1, (xD => {
          var dD, uD;
          return null !== (dD = null === (uD = xD.nH) || void 0 === uD ? void 0 : uD.call(xD, DD, JD, FD, kD, sD, UD)) && void 0 !== dD && dD
        }))
      }
      setShaderPackPreset(DD, JD) {
        return this.callCore(vD, !1, (FD => {
          var kD, sD;
          return null !== (kD = null === (sD = FD.QV) || void 0 === sD ? void 0 : sD.call(FD, DD, JD)) && void 0 !== kD && kD
        }))
      }
      warmBeforeJoin(DD, JD) {
        JD !== OD.Joined && (0, zD.g)(this.webGpu) || this.callCore(lD, void 0, (FD => {
          var kD;
          null === (kD = FD.Y1) || void 0 === kD || kD.call(FD, DD, JD)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(lD, null, (DD => {
          var JD, FD;
          return null !== (JD = null === (FD = DD.UH) || void 0 === FD ? void 0 : FD.call(DD)) && void 0 !== JD ? JD : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(PD, null, (DD => {
          var JD, FD;
          return null !== (JD = null === (FD = DD.wDD) || void 0 === FD ? void 0 : FD.call(DD)) && void 0 !== JD ? JD : null
        }))
      }
      setSunShadowTexture(DD, JD, FD, kD, sD) {
        this.callCore(PD, void 0, (UD => {
          var xD;
          null === (xD = UD.lDD) || void 0 === xD || xD.call(UD, DD, JD, FD, kD, sD)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(PD, [], (DD => {
          var JD, FD;
          return null !== (JD = null === (FD = DD.DJD) || void 0 === FD ? void 0 : FD.call(DD)) && void 0 !== JD ? JD : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(PD, null, (DD => {
          var JD, FD;
          return null !== (JD = null === (FD = DD.WDD) || void 0 === FD ? void 0 : FD.call(DD)) && void 0 !== JD ? JD : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(BD, null, (DD => {
          var JD, FD;
          return null !== (JD = null === (FD = DD.QDD) || void 0 === FD ? void 0 : FD.call(DD)) && void 0 !== JD ? JD : null
        }))
      }
      callCore(DD, JD, FD) {
        if (this.stopped) return JD;
        try {
          return FD(this.core)
        } catch (kD) {
          return this.crash(DD, kD), JD
        }
      }
      readEvents(DD) {
        this.netOffsets.length = 0;
        const JD = this.headerView(),
          FD = JD[kD.sb.EventsPtr],
          sD = JD[kD.sb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === sD) return HD;
        const UD = [],
          xD = this.memory().buffer;
        if (FD % 4 !== 0 || FD + sD > xD.byteLength) return this.crash(RD, `events of ${sD} bytes at ${FD} outside ${xD.byteLength} bytes of memory`), HD;
        const dD = new DataView(xD, FD, sD),
          uD = this.rings.net,
          pD = (JD, FD) => JD + FD <= DD ? uD.copyWritten(JD, FD) : null;
        let zD = 0;
        for (; zD < sD;) {
          const DD = zD + kD._,
            JD = DD <= sD ? dD.getUint32(zD, !0) : -1,
            uD = JD >>> 16;
          if (JD < 0 || uD > sD - DD) return this.crash(RD, `event record at ${zD} overruns its ${sD} bytes`), HD;
          const ZD = 65535 & JD,
            VD = JD => dD.getUint32(DD + 4 * JD, !0);
          if (ZD === kD.cb.RawMessage) {
            const DD = uD >= kD.Tc.BYTES ? 65535 & VD(1) : -1,
              JD = DD === kD.Tc.STRING_TYPE,
              FD = uD === (JD ? kD.Tc.STRING_TYPE_BYTES : kD.Tc.BYTES) ? pD(VD(2), VD(3)) : null,
              sD = JD && FD ? pD(VD(4), VD(5)) : null;
            if (!FD || JD && !sD) return this.crash(RD, `RawMessage at ${zD} of ${uD} bytes names bytes outside net-in`), HD;
            this.netOffsets.push(zD), UD.push({
              type: "message",
              conn: VD(0),
              au: DD,
              payloadKind: VD(1) >>> 16,
              payload: FD,
              stringType: sD ? QD.decode(sD) : null
            })
          } else if (ZD === kD.cb.CoreErrors) {
            var jD, tD;
            const DD = uD >= 4 ? VD(0) : -1;
            if (DD < 0 || DD > kD.J.PAIRS_MAX || uD !== 4 * (kD.J.FIXED_WORDS + kD.J.PAIR_WORDS * DD)) return this.crash(RD, `CoreErrors at ${zD} of ${uD} bytes`), HD;
            const JD = [];
            for (let FD = 0; FD < DD; FD++) JD.push({
              code: VD(1 + 2 * FD),
              detail: VD(2 + 2 * FD)
            });
            null === (jD = (tD = this.handlers).onCoreErrors) || void 0 === jD || jD.call(tD, JD, VD(1 + 2 * DD))
          } else if (ZD === kD.cb.RenderReload) {
            var eD, yD;
            if (uD !== kD.dd.BYTES) return this.crash(RD, `RenderReload at ${zD} of ${uD} bytes`), HD;
            null === (eD = (yD = this.handlers).onRenderReload) || void 0 === eD || eD.call(yD, VD(0), VD(1), VD(2))
          } else if (ZD === kD.cb.JoinPreloadEnded) {
            var hD, rD;
            if (uD !== kD.Gb.BYTES) return this.crash(RD, `JoinPreloadEnded at ${zD} of ${uD} bytes`), HD;
            null === (hD = (rD = this.handlers).onJoinPreloadEnded) || void 0 === hD || hD.call(rD, {
              chunks: VD(kD.Gb.CHUNKS),
              bytes: VD(kD.Gb.BYTES_HELD),
              asked: VD(kD.Gb.ASKED),
              replaced: VD(kD.Gb.REPLACED),
              dropped: VD(kD.Gb.DROPPED)
            })
          } else if (ZD === kD.cb.Images) {
            var GD, BD;
            null === (GD = (BD = this.handlers).onImages) || void 0 === GD || GD.call(BD, new Uint8Array(xD.slice(FD + DD, FD + DD + uD)))
          } else if (ZD === kD.cb.ModelRequests)
            for (let FD = 0; FD < uD >>> 2; FD++) {
              var LD, SD;
              null === (LD = (SD = this.handlers).onModelRequest) || void 0 === LD || LD.call(SD, VD(FD))
            } else if (ZD === kD.cb.ModelTaken) {
              var fD, nD;
              if (uD < 4) return this.crash(RD, `ModelTaken at ${zD} of ${uD} bytes`), HD;
              const DD = new Uint32Array((uD >>> 2) - 1);
              for (let JD = 0; JD < DD.length; JD++) DD[JD] = VD(1 + JD);
              null === (fD = (nD = this.handlers).onModelTaken) || void 0 === fD || fD.call(nD, VD(0), DD)
            } else if (ZD === kD.cb.TerrainTexturesWanted) {
            var qD, ID;
            if (0 !== uD) return this.crash(RD, `TerrainTexturesWanted at ${zD} of ${uD} bytes`), HD;
            null === (qD = (ID = this.handlers).onTerrainTexturesWanted) || void 0 === qD || qD.call(ID)
          } else if (ZD === kD.cb.KeepAliveDue) {
            var cD, CD;
            if (uD > kD.Jb) return this.crash(RD, `KeepAliveDue at ${zD} of ${uD} bytes`), HD;
            null === (cD = (CD = this.handlers).onKeepAlive) || void 0 === cD || cD.call(CD, new Uint8Array(xD, FD + DD, uD).slice())
          } else if (ZD === kD.cb.ConnectionState) {
            if (uD !== kD.v) return this.crash(RD, `ConnectionState at ${zD} of ${uD} bytes`), HD;
            this.netOffsets.push(zD), UD.push({
              type: "connection",
              conn: VD(0),
              phase: VD(1),
              code: 0 | VD(2)
            })
          } else if (ZD === kD.cb.EnvLighting || ZD === kD.cb.SkyImages) {
            if (uD !== (ZD === kD.cb.EnvLighting ? kD.Y : kD.sd)) return this.crash(RD, `event ${ZD} at ${zD} of ${uD} bytes`), HD;
            this.envEvents.push({
              kind: ZD,
              payload: new Uint8Array(xD.slice(FD + DD, FD + DD + uD))
            })
          } else if (ZD === kD.cb.ReconnectGrace) {
            if (uD !== kD.Ec) return this.crash(RD, `ReconnectGrace at ${zD} of ${uD} bytes`), HD;
            const DD = VD(2);
            this.graceEvents.push({
              conn: VD(0),
              graceMs: VD(1),
              sessionBased: 0 !== (DD & kD.Wc.SessionBased),
              replayOffer: 0 !== (DD & kD.Wc.ReplayOffer)
            })
          }
          zD = DD + (0, kD.ve)(uD)
        }
        return UD
      }
      takeSends(DD) {
        this.atSendsStop = !0;
        try {
          DD()
        } catch (JD) {
          this.crashOn(TD, JD)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(DD) {
        this.forEachOut(nD, "net-out", kD.sb.NetOutPtr, kD.sb.NetOutLen, kD.jc, 0, ((JD, FD, sD, UD) => {
          const xD = (0, kD.qe)(FD);
          xD === kD.mc.Frame ? DD((0, kD.me)(FD), sD) : this.crash(nD, `net-out record at ${UD} is kind ${xD}, not a frame`)
        }))
      }
      forEachWorkerOut(DD) {
        this.forEachOut(qD, "worker-out", kD.sb.WorkerOutPtr, kD.sb.WorkerOutLen, kD.Fd, 4, ((JD, FD, sD, UD) => {
          const xD = 255 & JD,
            dD = xD === kD.Vd.Init ? this.initOf(sD, UD) : sD;
          null !== dD && DD(xD, JD >>> 8 & 16777215, dD)
        }))
      }
      initOf(DD, JD) {
        const FD = this.memory().buffer;
        if (DD.byteLength !== kD.vb) return this.crash(qD, `worker-out Init record at ${JD} is ${DD.byteLength} bytes, not a view`), null;
        const sD = new DataView(DD.buffer, DD.byteOffset, kD.vb),
          UD = sD.getUint32(0, !0),
          xD = sD.getUint32(4, !0);
        return UD + xD > FD.byteLength ? (this.crash(qD, `worker-out Init record at ${JD} names ${xD} bytes at ${UD} outside ${FD.byteLength} bytes of memory`), null) : new Uint8Array(FD, UD, xD)
      }
      forEachOut(DD, JD, FD, sD, UD, xD, dD) {
        if (!this.headerReadable()) return;
        const uD = this.headerView(),
          pD = uD[FD],
          zD = uD[sD];
        if (0 === zD) return;
        const jD = this.memory().buffer;
        if (pD % 4 !== 0 || pD + zD > jD.byteLength) return void this.crash(DD, `${JD} of ${zD} bytes at ${pD} outside ${jD.byteLength} bytes of memory`);
        const tD = new DataView(jD, pD, zD);
        let eD = 0;
        for (; eD < zD;) {
          const FD = eD + UD,
            sD = FD <= zD ? tD.getUint32(eD + xD, !0) : -1;
          if (sD < 0 || sD > zD - FD) return void this.crash(DD, `${JD} record at ${eD} overruns its ${zD} bytes`);
          if (dD(tD.getUint32(eD, !0), tD.getUint32(eD + 4, !0), new Uint8Array(jD, pD + FD, sD), eD), this.stopped) return;
          eD = FD + (0, kD.ve)(sD)
        }
      }
      forEachEvent(DD) {
        if (this.stopped || null === this.lastHeader) return;
        const JD = this.headerView(),
          FD = JD[kD.sb.EventsPtr],
          sD = JD[kD.sb.EventsLen];
        if (0 === sD) return;
        const UD = this.memory().buffer;
        if (FD % 4 !== 0 || FD + sD > UD.byteLength) return void this.crash(RD, `events of ${sD} bytes at ${FD} outside ${UD.byteLength} bytes of memory`);
        const xD = new DataView(UD, FD, sD);
        let dD = 0;
        for (; dD < sD;) {
          const JD = dD + kD._,
            FD = JD <= sD ? xD.getUint32(dD, !0) : -1,
            UD = FD >>> 16;
          if (FD < 0 || UD > sD - JD) return void this.crash(RD, `event record at ${dD} overruns its ${sD} bytes`);
          DD(65535 & FD, xD, JD, UD), dD = JD + (0, kD.ve)(UD)
        }
      }
      crashOn(DD, JD) {
        JD instanceof sD.e ? this.crash(RD, JD.message) : this.crash(DD, JD)
      }
      retire() {
        this.stopped = !0
      }
      crash(DD, JD) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: DD,
          error: JD,
          header: this.lastHeader
        }))
      }
      headerWord(DD) {
        return this.headerReadable() ? this.headerView()[DD] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(DD) {
        const JD = this.loadCountWords();
        return null !== JD && (DD.chunksReceived = JD[kD.Sb.ChunksReceived], DD.chunksCancelled = this.headerView()[kD.sb.ChunksCancelled], DD.chunksStored = JD[kD.Sb.ChunksStored], DD.jobsSent = JD[kD.Sb.JobsSent], DD.jobsDone = JD[kD.Sb.JobsDone], DD.jobsInFlight = JD[kD.Sb.JobsInFlight], DD.workersLive = JD[kD.Sb.WorkersLive], DD.workersRetired = JD[kD.Sb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var DD, JD;
        const FD = null !== (DD = null === (JD = this.loadCountWords()) || void 0 === JD ? void 0 : JD[kD.Sb.ViewQueuedPrograms]) && void 0 !== DD ? DD : 0;
        return 0 === FD ? null : FD - 1
      }
      readFirstViewWait(DD, JD) {
        const FD = this.loadCountWords();
        return null === FD ? null : [FD[kD.Sb.FirstViewLinkMs], FD[kD.Sb.FirstViewTerrainMs], FD[kD.Sb.FirstViewHeldMs], FD[kD.Sb.FirstViewOtherMs], FD[kD.Sb.FirstViewGaps], FD[kD.Sb.FirstViewGapMs], DD, JD]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const DD = this.core.vt();
        if (0 === DD) return null;
        const JD = this.memory().buffer;
        return JD !== this.loadCountsBuffer && (this.loadCountsBuffer = JD, this.loadCounts = new Uint32Array(JD, DD, kD.Kb)), this.loadCounts
      }
      headerView() {
        const DD = this.memory().buffer;
        return DD !== this.headerBuffer && (this.headerBuffer = DD, this.header = new Uint32Array(DD, this.core.Hh(), kD.qb)), this.header
      }
    }
  },
  41522: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      f: () => UD
    });
    var kD = FD(7353);
    let sD = null;

    function UD(DD) {
      sD = {
        scanned: !1
      };
      try {
        return DD()
      } finally {
        sD = null
      }
    }

    function xD() {
      const DD = sD;
      if (null === DD) return (0, kD.b)();
      const JD = (0, kD.b)(!DD.scanned);
      return DD.scanned = !0, JD
    }
  },
  41630: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD
    });
    const kD = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  41578: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      f: () => UD,
      h: () => xD
    });
    var kD = FD(5573),
      sD = FD(5571);

    function UD(DD, JD) {
      if (void 0 === DD.builtIn) return function(DD, JD) {
        const FD = DD.filter((DD => (0, kD.r)([DD], JD))),
          sD = DD => FD.some((JD => JD[DD]));
        return {
          sceneDepth: sD("sceneDepth"),
          sunShadow: sD("sunShadow"),
          airShadow: sD("airShadow")
        }
      }(DD.variants, JD);
      return {
        sceneDepth: (0, sD.n)(JD) && sD.c[DD.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function xD(DD, JD) {
      return JD && function(DD) {
        return dD.test(DD)
      }(DD) ? `${DD}_spot` : DD
    }
    const dD = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function uD(DD) {
      if (void 0 === DD.builtIn) return "compiled";
      const JD = DD.plantless ? "builtin_plantless" : "builtin",
        FD = (0, sD.j)(DD.builtIn);
      return 0 === FD ? JD : `${JD}_levers${FD}`
    }
  },
  41158: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      e: () => UD,
      i: () => pD
    });
    var kD = FD(10);
    const sD = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function UD(DD) {
      if (DD instanceof WebAssembly.RuntimeError) return !0;
      const JD = DD instanceof Error ? DD.stack : void 0;
      return "string" === typeof JD && sD.test(JD)
    }
    const xD = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function dD(DD) {
      var JD;
      let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(DD instanceof Error) || !xD.test(DD.message)) return {};
      if (!("detached" in FD)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, kD.T)(null === (JD = (0, kD.M)(FD, "detached")) || void 0 === JD ? void 0 : JD.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const uD = 500;

    function pD(DD) {
      let JD = "[object Object]";
      try {
        JD = String(DD)
      } catch {}
      if ("[object Object]" !== JD) return JD;
      try {
        var FD, kD;
        return null !== (FD = null === (kD = JSON.stringify(DD)) || void 0 === kD ? void 0 : kD.slice(0, uD)) && void 0 !== FD ? FD : JD
      } catch {
        return JD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);