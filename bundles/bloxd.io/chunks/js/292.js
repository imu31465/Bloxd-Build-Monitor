export const id = 292;
export const ids = [292];
export const modules = {
  40525: (OO, yO, EO) => {
    function kO(OO, yO, EO) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(OO, yO).getContext("2d", EO);
      const kO = document.createElement("canvas");
      return kO.width = OO, kO.height = yO, kO.getContext("2d", EO)
    }

    function LO(OO, yO) {
      return OO.getContext("2d", yO)
    }
    EO.d(yO, {
      b: () => LO,
      d: () => kO
    })
  },
  40777: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO
    });
    const kO = 1 << 20,
      LO = 1 << 21,
      zO = 1024,
      nO = 2048;

    function dO(OO, yO, EO) {
      const dO = OO + kO,
        BO = yO + zO,
        HO = EO + kO;
      return dO < 0 || dO >= LO || HO < 0 || HO >= LO || BO < 0 || BO >= nO ? -1 : (dO * LO + HO) * nO + BO
    }
  },
  40774: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      f: () => nO,
      i: () => LO,
      m: () => zO,
      q: () => QO,
      t: () => HO,
      u: () => BO,
      w: () => dO
    });
    EO(5346);
    EO(40777);

    function kO(OO) {}

    function LO(OO) {}

    function zO(OO) {}

    function nO(OO) {}

    function dO(OO) {}

    function BO(OO, yO, EO) {}

    function HO(OO) {}

    function QO(OO) {}
  },
  40759: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => cO,
      e: () => bO,
      i: () => eO,
      l: () => mO,
      n: () => rO,
      r: () => oO,
      u: () => iO,
      y: () => KO,
      z: () => UO,
      A: () => RO,
      D: () => pO,
      F: () => XO,
      J: () => GO,
      L: () => xO,
      P: () => AO,
      Q: () => lO,
      U: () => uO
    });
    var kO = EO(7266),
      LO = EO(40767),
      zO = (EO(40774), EO(8));
    class nO {
      constructor(OO, yO) {
        this.memory = OO, this.access = yO, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new zO.m(0), this.f32 = new zO.e(0), this.u8 = new zO.b(0), this.dataView = new zO.i(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, zO.K)(this.memory()), this.u32 = new zO.m(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new zO.e(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new zO.b(this.buffer, this.ptr, this.capacity), this.dataView = new zO.i(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, zO.K)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(OO) {
        return !!this.fits(OO) || (this.dropped++, !1)
      }
      fits(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const EO = yO + OO;
        return EO <= this.capacity || EO <= kO.Tc && 0 !== this.access.reserve(EO) && (this.refresh(), EO <= this.capacity)
      }
      consume(OO) {
        const yO = this.cursor - OO;
        yO > 0 && OO > 0 && (this.ensureViews(), this.u8.copyWithin(0, OO, this.cursor)), this.cursor = yO > 0 ? yO : 0
      }
      writeRecord(OO, yO, EO, LO, zO) {
        if (!this.room(kO.vb)) return !1;
        const nO = this.cursor >>> 2;
        return this.u32[nO] = 65535 & OO | (65535 & yO) << 16, this.f32[nO + 1] = EO, this.f32[nO + 2] = LO, this.u32[nO + 3] = zO >>> 0, this.cursor += kO.vb, !0
      }
      writeOptions(OO, yO) {
        const EO = yO.byteLength,
          LO = kO.vb + (0, kO.Ge)(EO);
        if (!this.fits(LO)) return !1;
        const zO = this.cursor,
          nO = zO >>> 2;
        this.u32[nO] = kO.zb.Options, this.u32[nO + 1] = EO, this.u32[nO + 2] = 0, this.u32[nO + 3] = OO >>> 0;
        const dO = zO + kO.vb;
        return this.u8.set(yO, dO), this.u8.fill(0, dO + EO, zO + LO), this.cursor += LO, !0
      }
      writeWorkerRecord(OO, yO, EO, LO, zO, nO) {
        const dO = nO.byteLength,
          BO = kO.Wd + (0, kO.Ge)(dO);
        if (dO > kO.Vd) return this.dropped++, !1;
        if (!this.room(BO)) return !1;
        const HO = this.cursor,
          QO = HO >>> 2;
        this.u32[QO] = OO >>> 0, this.u32[QO + 1] = 65535 & yO | (65535 & EO) << 16, this.u32[QO + 2] = LO >>> 0, this.u32[QO + 3] = zO >>> 0, this.u32[QO + 4] = dO;
        const hO = HO + kO.Wd;
        return this.u8.set(nO, hO), this.u8.fill(0, hO + dO, HO + BO), this.cursor += BO, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(OO, yO) {
        return this.writeNet(kO.jc.Frame, OO, yO)
      }
      writeOpen(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(kO.jc.Open, OO, BO(yO))
      }
      writeClose(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(kO.jc.Close, OO, BO(yO))
      }
      writeNet(OO, yO, EO) {
        const LO = EO.byteLength,
          zO = kO.hc + (0, kO.Ge)(LO);
        if (LO > kO.bc) return this.dropped++, !1;
        if (!this.room(zO)) return !1;
        const nO = this.cursor;
        this.u32[nO >>> 2] = LO, this.u32[1 + (nO >>> 2)] = (0, kO.ze)(OO, yO);
        const dO = nO + kO.hc;
        return this.u8.set(EO, dO), this.u8.fill(0, dO + LO, nO + zO), this.cursor += zO, !0
      }
      ph(OO, yO, EO) {
        const LO = kO.r + (0, kO.Ge)(EO);
        if (!this.room(LO)) return -1;
        const zO = this.cursor;
        this.u32[zO >>> 2] = 65535 & OO | (65535 & yO) << 16, this.u32[1 + (zO >>> 2)] = EO;
        const nO = zO + kO.r;
        return this.u8.fill(0, nO, zO + LO), this.cursor += LO, nO
      }
      growForCmd(OO) {
        return this.fits(kO.r + (0, kO.Ge)(OO), 0)
      }
      writeCmd(OO, yO, EO) {
        const kO = this.ph(OO, yO, EO.byteLength);
        return !(kO < 0) && (this.u8.set(EO, kO), !0)
      }
      copyWritten(OO, yO) {
        return this.ensureViews(), this.u8.slice(OO, OO + yO)
      }
    }
    const dO = new zO.b(0);

    function BO(OO) {
      if (0 === OO) return dO;
      const yO = new zO.b(kO.fc);
      for (let EO = 0; EO < kO.fc; EO++) yO[EO] = OO >>> 8 * EO & 255;
      return yO
    }
    class HO {
      constructor(OO, yO) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new nO(yO, {
          ptr: () => OO.sV(),
          capacity: () => OO.ROO(),
          reserve: yO => OO.rOO(yO)
        }), this.net = new nO(yO, {
          ptr: () => OO.jOO(),
          capacity: () => OO.mOO(),
          reserve: yO => OO.WOO(yO)
        }), this.worker = new nO(yO, {
          ptr: () => OO.fyO(),
          capacity: () => OO.cyO(),
          reserve: yO => OO.AOO(yO)
        }), this.cmd = new nO(yO, {
          ptr: () => OO.kOO(),
          capacity: () => OO.I6(),
          reserve: yO => OO.yOO(yO)
        })
      }
      reset(OO, yO, EO) {
        this.input.consume(OO), this.worker.consume(yO), this.cmd.consume(EO)
      }
    }
    var QO = EO(5550),
      hO = EO(40445),
      VO = EO(4050),
      tO = EO(7262),
      gO = EO(40783);
    const wO = 1 << 24,
      bO = "coreFrame",
      DO = "fatalStatus",
      UO = "otherCall",
      RO = "coreRings",
      KO = "netIn",
      cO = "abi",
      FO = "netOut",
      fO = "workerOut",
      GO = "worldgenHost",
      ZO = "eventWalker",
      vO = "netEvent",
      JO = "envEvent",
      pO = "sharedTables",
      mO = "inputAction",
      jO = "frameSends",
      sO = new Set([ZO, vO, JO, jO, mO, pO]),
      oO = "wasmMemory",
      iO = "meshHost";

    function lO(OO, yO) {
      OO.forEachWorkerOut(((EO, LO, zO) => {
        if ((0, kO.ve)(EO)) try {
          var nO;
          null === (nO = yO.worldgen) || void 0 === nO || nO.take(EO, zO)
        } catch (BO) {
          OO.crash(GO, BO)
        } else try {
          var dO;
          null === (dO = yO.mesh) || void 0 === dO || dO.take(EO, LO, zO)
        } catch (BO) {
          OO.crash(iO, BO)
        }
      }))
    }
    const TO = 1048576;

    function uO(OO, yO) {
      let EO = !1;
      const kO = () => {
        EO = !1, yO()
      };
      return () => {
        !EO && OO.cursor >= TO && (EO = !0, queueMicrotask(kO))
      }
    }
    const qO = new Set([DO, UO, GO, iO]);

    function xO(OO) {
      return sO.has(OO.site) ? OO.error instanceof WebAssembly.RuntimeError || (0, LO.k)(OO.error) : !qO.has(OO.site) && OO.error instanceof Error
    }
    const NO = "events",
      IO = [],
      YO = "debugLog",
      XO = "terrainTextures",
      aO = "setShaderPack",
      CO = "sunShadowTextures",
      PO = "joinWarm",
      rO = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      WO = new TextDecoder;

    function AO(OO, yO) {
      const {
        site: EO,
        error: LO,
        header: zO
      } = OO, nO = zO ? (0, kO.oe)(zO.lastError) : "noFrame", dO = `CORE-${EO===DO?nO:EO}`, BO = null === LO || void 0 === LO ? "" : ` ${(0,hO.f)(LO)}`, HO = {
        site: EO,
        wasmBuild: yO.wasm,
        clientVersion: yO.client
      };
      return zO && (HO.status = String(zO.status), HO.lastError = nO, HO.lastErrorCode = String(zO.lastError), HO.lastErrorDetail = String(zO.lastErrorDetail), HO.errorCount = String(zO.errorCount), HO.frameIndex = String(zO.frameIndex), HO.tickIndex = String(zO.tickIndex)), {
        code: dO,
        message: `core ${EO}, last error ${nO};${BO}`,
        details: HO
      }
    }
    class eO {
      constructor(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = OO, this.memory = yO, this.handlers = EO, this.webGpu = kO, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: IO,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new HO(OO, yO)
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
      framePaces(OO) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.DOO(OO)
        } catch (yO) {
          return this.crash(bO, yO), !1
        }
      }
      renderMid(OO) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return kO.Vb.Refused;
        try {
          return this.core.qV(OO, this.rings.input.cursor)
        } catch (yO) {
          return this.crash(bO, yO), kO.Vb.Refused
        }
      }
      midRefusal(OO) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.pOO) return wO;
        try {
          return this.core.pOO(OO)
        } catch (yO) {
          return this.crash(bO, yO), wO
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(OO, yO) {
        var EO;
        let zO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: nO,
          net: dO,
          worker: BO,
          cmd: HO
        } = this.rings, QO = dO.cursor, hO = yO && !this.drawsHeld;
        let VO = kO.I.Fatal;
        const wO = nO.cursor,
          UO = BO.cursor,
          RO = HO.cursor;
        let cO, FO = null;
        const fO = this.handlers.onSends;
        try {
          const yO = (hO ? kO.db.Draws : 0) | (zO ? kO.db.NetAll : 0) | (fO ? kO.db.StopForSends : 0);
          VO = (0, gO.f)((() => {
            let EO = this.core.frame(OO, wO, dO.cursor, UO, yO, RO);
            for (; EO === kO.wd && fO;) {
              var LO;
              if (cO ??= null === (LO = this.gameHost) || void 0 === LO ? void 0 : LO.takeFault(), void 0 === cO && !this.takeSends(fO)) return kO.I.Fatal;
              EO = this.core.PV()
            }
            return EO
          }))
        } catch (XO) {
          FO = {
            error: XO
          }
        }
        this.coreReturnedMs = performance.now(), cO ??= null === (EO = this.gameHost) || void 0 === EO ? void 0 : EO.takeFault();
        const GO = this.stopped || null !== FO || void 0 !== cO;
        this.rings.reset(GO ? nO.cursor : wO, GO ? BO.cursor : UO, GO ? HO.cursor : RO);
        const JO = null === FO && void 0 === cO,
          pO = JO && !this.stopped && VO === kO.I.Fatal && 0 === this.core.bw(),
          mO = JO && !pO ? this.headerView() : null,
          jO = pO ? {
            ...null !== (sO = this.lastHeader) && void 0 !== sO ? sO : (0, kO.He)(new Uint32Array(kO.jb)),
            status: kO.I.Fatal,
            lastError: kO.G.CoreBusy,
            lastErrorDetail: 0
          } : null === mO ? null : (0, kO.He)(mO);
        var sO;
        null !== jO && (this.lastHeader = jO);
        const oO = null !== jO && VO !== kO.I.Fatal,
          iO = oO && null !== mO ? mO[kO.nb.NetInKept] : 0,
          lO = oO && iO <= QO && iO % 4 === 0 ? iO : null;
        var TO, uO;
        null !== jO && null !== lO && VO === kO.I.Errors && (null === (TO = (uO = this.handlers).onErrors) || void 0 === TO || TO.call(uO, jO));
        const qO = null === lO ? IO : this.readEvents(QO);
        if (dO.consume(QO - (null !== lO && void 0 !== lO ? lO : 0)), this.netKept = null !== lO && void 0 !== lO ? lO : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== FO) return this.crash(bO, void 0 === cO || cO instanceof LO.b ? FO.error : cO), !1;
        if (void 0 !== cO || null === jO) return this.crashOn(bO, cO), !1;
        if (pO) return this.crash(DO, null), !1;
        const xO = this.headerView()[kO.nb.FrameDraw];
        if (this.lastFrameKind = (0, tO.g)(hO, xO), VO === kO.I.Fatal) return this.crash(DO, null), !1;
        if (null === lO) return this.crash(KO, `the core kept ${iO} of ${QO} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const OO = this.frameEvents,
            yO = this.headerView();
          OO.ptr = yO[kO.nb.EventsPtr], OO.len = yO[kO.nb.EventsLen], OO.net = qO, OO.kind = this.lastFrameKind;
          try {
            this.eventWalker(OO)
          } catch (XO) {
            return this.crashOn(ZO, XO), !1
          }
          return this.handEnvEvents()
        }
        for (const kO of qO) {
          if (this.stopped) return !1;
          try {
            var NO, YO;
            null === (NO = (YO = this.handlers).onNetEvent) || void 0 === NO || NO.call(YO, kO)
          } catch (XO) {
            return this.crashOn(vO, XO), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const zO of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var OO, yO;
            null === (OO = (yO = this.handlers).onReconnectGrace) || void 0 === OO || OO.call(yO, zO)
          } catch (LO) {
            return this.crashOn(vO, LO), !1
          }
        }
        for (const zO of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var EO, kO;
            null === (EO = (kO = this.handlers).onEnvEvent) || void 0 === EO || EO.call(kO, zO)
          } catch (LO) {
            return this.crashOn(JO, LO), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(OO) {
        this.eventWalker = OO
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: OO
        } = this.rings;
        try {
          const yO = this.unsentUiPrefs;
          yO && OO.writeRecord(kO.zb.UiPrefs, 0, yO.nametagCutDistance, 0, (0, kO.Je)(yO)) && (this.unsentUiPrefs = null);
          const EO = this.unsentEnvPrefs;
          EO && OO.writeRecord(kO.zb.EnvPrefs, (0, kO.re)(EO), EO.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const LO = this.unsentLookPrefs;
          LO && OO.writeRecord(kO.zb.Sensitivity, 0, LO.mouse, LO.touch, (0, VO.l)(LO.fovPercent)) && (this.unsentLookPrefs = null);
          let zO = 0;
          for (const {
              aux: kO,
              payload: nO
            }
            of this.unsentOptions) {
            if (!OO.writeOptions(kO, nO)) {
              if (OO.cursor > 0) break;
              this.optionsDropped++
            }
            zO++
          }
          zO > 0 && this.unsentOptions.splice(0, zO)
        } catch (yO) {
          return this.crash(RO, yO), !1
        }
        return !0
      }
      setHoldDraws(OO) {
        this.drawsHeld = OO
      }
      setUiPrefs(OO) {
        this.unsentUiPrefs = {
          ...OO
        }
      }
      setEnvPrefs(OO) {
        this.unsentEnvPrefs = {
          ...OO
        }
      }
      setLookPrefs(OO) {
        this.unsentLookPrefs = {
          ...OO
        }
      }
      queueOptions(OO, yO) {
        return !this.isStopped && (yO.byteLength > kO.nc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: OO,
          payload: yO
        }), !0))
      }
      setChunkCap(OO) {
        return this.callCore("setChunkCap", null, (yO => yO.zyO(OO)))
      }
      shedMemory(OO) {
        const yO = this.callCore("shedMemory", null, (yO => yO.gyO(OO)));
        return 0 === yO ? null : yO
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (OO => {
          OO.xOO()
        }))
      }
      addDistanceInUse() {
        const OO = this.callCore("addDistanceInUse", null, (OO => OO.E1()));
        return 0 === OO ? null : OO
      }
      setChunkAddDistance(OO, yO) {
        return this.callCore("setChunkAddDistance", !1, (EO => EO.LyO(OO, yO)))
      }
      setGameHost(OO) {
        return this.callCore("setGameHost", !1, (yO => (yO.bOO(OO), this.gameHost = OO, !0)))
      }
      setAntiCheatProbes(OO) {
        return this.callCore("setAntiCheatProbes", !1, (yO => yO.yyO(OO)))
      }
      setAmbientOcclusion(OO) {
        this.callCore("setAmbientOcclusion", void 0, (yO => {
          yO.OyO(OO)
        }))
      }
      setPoseLod(OO) {
        this.callCore("setPoseLod", void 0, (yO => {
          yO.HyO(OO)
        }))
      }
      setReleaseHiddenDayNight(OO) {
        this.callCore("setReleaseHiddenDayNight", void 0, (yO => {
          yO.RP(OO)
        }))
      }
      setDebugLog(OO, yO) {
        this.callCore(YO, void 0, (EO => {
          EO.NV(OO, yO)
        }))
      }
      takeDebugLog(OO) {
        return this.callCore(YO, [], (yO => yO.IV(OO)))
      }
      setTextureLayers(OO) {
        return this.callCore("setTextureLayers", !1, (yO => yO.VyO(OO)))
      }
      setBlockColours(OO) {
        let {
          blocks: yO,
          counts: EO,
          values: kO
        } = OO;
        return this.callCore("setBlockColours", !1, (OO => OO.YC(yO, EO, kO)))
      }
      terrainTextureNames() {
        return this.callCore(XO, [], (OO => OO.KyO()))
      }
      setTerrainTextures(OO, yO, EO, kO) {
        return this.callCore(XO, !1, (LO => LO.cW(OO, EO, yO, kO)))
      }
      setShaderPack(OO, yO, EO, kO, LO, zO) {
        return this.callCore(aO, !1, (nO => {
          var dO, BO;
          return null !== (dO = null === (BO = nO.fW) || void 0 === BO ? void 0 : BO.call(nO, OO, yO, EO, kO, LO, zO)) && void 0 !== dO && dO
        }))
      }
      setShaderPackPreset(OO, yO) {
        return this.callCore(aO, !1, (EO => {
          var kO, LO;
          return null !== (kO = null === (LO = EO.bJ) || void 0 === LO ? void 0 : LO.call(EO, OO, yO)) && void 0 !== kO && kO
        }))
      }
      warmBeforeJoin(OO, yO) {
        yO !== rO.Joined && (0, QO.e)(this.webGpu) || this.callCore(PO, void 0, (EO => {
          var kO;
          null === (kO = EO.wOO) || void 0 === kO || kO.call(EO, OO, yO)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(PO, null, (OO => {
          var yO, EO;
          return null !== (yO = null === (EO = OO.UW) || void 0 === EO ? void 0 : EO.call(OO)) && void 0 !== yO ? yO : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(CO, null, (OO => {
          var yO, EO;
          return null !== (yO = null === (EO = OO.wyO) || void 0 === EO ? void 0 : EO.call(OO)) && void 0 !== yO ? yO : null
        }))
      }
      setSunShadowTexture(OO, yO, EO, kO, LO) {
        this.callCore(CO, void 0, (zO => {
          var nO;
          null === (nO = zO.hyO) || void 0 === nO || nO.call(zO, OO, yO, EO, kO, LO)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(CO, [], (OO => {
          var yO, EO;
          return null !== (yO = null === (EO = OO.UyO) || void 0 === EO ? void 0 : EO.call(OO)) && void 0 !== yO ? yO : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(CO, null, (OO => {
          var yO, EO;
          return null !== (yO = null === (EO = OO.byO) || void 0 === EO ? void 0 : EO.call(OO)) && void 0 !== yO ? yO : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(UO, null, (OO => {
          var yO, EO;
          return null !== (yO = null === (EO = OO.tyO) || void 0 === EO ? void 0 : EO.call(OO)) && void 0 !== yO ? yO : null
        }))
      }
      callCore(OO, yO, EO) {
        if (this.stopped) return yO;
        try {
          return EO(this.core)
        } catch (kO) {
          return this.crash(OO, kO), yO
        }
      }
      readEvents(OO) {
        this.netOffsets.length = 0;
        const yO = this.headerView(),
          EO = yO[kO.nb.EventsPtr],
          LO = yO[kO.nb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === LO) return IO;
        const zO = [],
          nO = this.memory().buffer;
        if (EO % 4 !== 0 || EO + LO > nO.byteLength) return this.crash(NO, `events of ${LO} bytes at ${EO} outside ${nO.byteLength} bytes of memory`), IO;
        const dO = new DataView(nO, EO, LO),
          BO = this.rings.net,
          HO = (yO, EO) => yO + EO <= OO ? BO.copyWritten(yO, EO) : null;
        let QO = 0;
        for (; QO < LO;) {
          const OO = QO + kO.T,
            yO = OO <= LO ? dO.getUint32(QO, !0) : -1,
            BO = yO >>> 16;
          if (yO < 0 || BO > LO - OO) return this.crash(NO, `event record at ${QO} overruns its ${LO} bytes`), IO;
          const JO = 65535 & yO,
            pO = yO => dO.getUint32(OO + 4 * yO, !0);
          if (JO === kO.V.RawMessage) {
            const OO = BO >= kO.Uc.BYTES ? 65535 & pO(1) : -1,
              yO = OO === kO.Uc.STRING_TYPE,
              EO = BO === (yO ? kO.Uc.STRING_TYPE_BYTES : kO.Uc.BYTES) ? HO(pO(2), pO(3)) : null,
              LO = yO && EO ? HO(pO(4), pO(5)) : null;
            if (!EO || yO && !LO) return this.crash(NO, `RawMessage at ${QO} of ${BO} bytes names bytes outside net-in`), IO;
            this.netOffsets.push(QO), zO.push({
              type: "message",
              conn: pO(0),
              Rd: OO,
              payloadKind: pO(1) >>> 16,
              payload: EO,
              stringType: LO ? WO.decode(LO) : null
            })
          } else if (JO === kO.V.CoreErrors) {
            var hO, VO;
            const OO = BO >= 4 ? pO(0) : -1;
            if (OO < 0 || OO > kO.E.PAIRS_MAX || BO !== 4 * (kO.E.FIXED_WORDS + kO.E.PAIR_WORDS * OO)) return this.crash(NO, `CoreErrors at ${QO} of ${BO} bytes`), IO;
            const yO = [];
            for (let EO = 0; EO < OO; EO++) yO.push({
              code: pO(1 + 2 * EO),
              detail: pO(2 + 2 * EO)
            });
            null === (hO = (VO = this.handlers).onCoreErrors) || void 0 === hO || hO.call(VO, yO, pO(1 + 2 * OO))
          } else if (JO === kO.V.RenderReload) {
            var tO, gO;
            if (BO !== kO.ed.BYTES) return this.crash(NO, `RenderReload at ${QO} of ${BO} bytes`), IO;
            null === (tO = (gO = this.handlers).onRenderReload) || void 0 === tO || tO.call(gO, pO(0), pO(1), pO(2))
          } else if (JO === kO.V.JoinPreloadEnded) {
            var wO, bO;
            if (BO !== kO.Cb.BYTES) return this.crash(NO, `JoinPreloadEnded at ${QO} of ${BO} bytes`), IO;
            null === (wO = (bO = this.handlers).onJoinPreloadEnded) || void 0 === wO || wO.call(bO, {
              chunks: pO(kO.Cb.CHUNKS),
              bytes: pO(kO.Cb.BYTES_HELD),
              asked: pO(kO.Cb.ASKED),
              replaced: pO(kO.Cb.REPLACED),
              dropped: pO(kO.Cb.DROPPED)
            })
          } else if (JO === kO.V.Images) {
            var DO, UO;
            null === (DO = (UO = this.handlers).onImages) || void 0 === DO || DO.call(UO, new Uint8Array(nO.slice(EO + OO, EO + OO + BO)))
          } else if (JO === kO.V.ModelRequests)
            for (let EO = 0; EO < BO >>> 2; EO++) {
              var RO, KO;
              null === (RO = (KO = this.handlers).onModelRequest) || void 0 === RO || RO.call(KO, pO(EO))
            } else if (JO === kO.V.ModelTaken) {
              var cO, FO;
              if (BO < 4) return this.crash(NO, `ModelTaken at ${QO} of ${BO} bytes`), IO;
              const OO = new Uint32Array((BO >>> 2) - 1);
              for (let yO = 0; yO < OO.length; yO++) OO[yO] = pO(1 + yO);
              null === (cO = (FO = this.handlers).onModelTaken) || void 0 === cO || cO.call(FO, pO(0), OO)
            } else if (JO === kO.V.TerrainTexturesWanted) {
            var fO, GO;
            if (0 !== BO) return this.crash(NO, `TerrainTexturesWanted at ${QO} of ${BO} bytes`), IO;
            null === (fO = (GO = this.handlers).onTerrainTexturesWanted) || void 0 === fO || fO.call(GO)
          } else if (JO === kO.V.KeepAliveDue) {
            var ZO, vO;
            if (BO > kO.Db) return this.crash(NO, `KeepAliveDue at ${QO} of ${BO} bytes`), IO;
            null === (ZO = (vO = this.handlers).onKeepAlive) || void 0 === ZO || ZO.call(vO, new Uint8Array(nO, EO + OO, BO).slice())
          } else if (JO === kO.V.ConnectionState) {
            if (BO !== kO.s) return this.crash(NO, `ConnectionState at ${QO} of ${BO} bytes`), IO;
            this.netOffsets.push(QO), zO.push({
              type: "connection",
              conn: pO(0),
              phase: pO(1),
              code: 0 | pO(2)
            })
          } else if (JO === kO.V.EnvLighting || JO === kO.V.SkyImages) {
            if (BO !== (JO === kO.V.EnvLighting ? kO.P : kO.Dd)) return this.crash(NO, `event ${JO} at ${QO} of ${BO} bytes`), IO;
            this.envEvents.push({
              kind: JO,
              payload: new Uint8Array(nO.slice(EO + OO, EO + OO + BO))
            })
          } else if (JO === kO.V.ReconnectGrace) {
            if (BO !== kO.zc) return this.crash(NO, `ReconnectGrace at ${QO} of ${BO} bytes`), IO;
            const OO = pO(2);
            this.graceEvents.push({
              conn: pO(0),
              graceMs: pO(1),
              sessionBased: 0 !== (OO & kO.Wc.SessionBased),
              replayOffer: 0 !== (OO & kO.Wc.ReplayOffer)
            })
          }
          QO = OO + (0, kO.Ge)(BO)
        }
        return zO
      }
      takeSends(OO) {
        this.atSendsStop = !0;
        try {
          OO()
        } catch (yO) {
          this.crashOn(jO, yO)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(OO) {
        this.forEachOut(FO, "net-out", kO.nb.NetOutPtr, kO.nb.NetOutLen, kO.hc, 0, ((yO, EO, LO, zO) => {
          const nO = (0, kO.xe)(EO);
          nO === kO.jc.Frame ? OO((0, kO.we)(EO), LO) : this.crash(FO, `net-out record at ${zO} is kind ${nO}, not a frame`)
        }))
      }
      forEachWorkerOut(OO) {
        this.forEachOut(fO, "worker-out", kO.nb.WorkerOutPtr, kO.nb.WorkerOutLen, kO.Rd, 4, ((yO, EO, LO, zO) => {
          const nO = 255 & yO,
            dO = nO === kO.he.Init ? this.initOf(LO, zO) : LO;
          null !== dO && OO(nO, yO >>> 8 & 16777215, dO)
        }))
      }
      initOf(OO, yO) {
        const EO = this.memory().buffer;
        if (OO.byteLength !== kO.pb) return this.crash(fO, `worker-out Init record at ${yO} is ${OO.byteLength} bytes, not a view`), null;
        const LO = new DataView(OO.buffer, OO.byteOffset, kO.pb),
          zO = LO.getUint32(0, !0),
          nO = LO.getUint32(4, !0);
        return zO + nO > EO.byteLength ? (this.crash(fO, `worker-out Init record at ${yO} names ${nO} bytes at ${zO} outside ${EO.byteLength} bytes of memory`), null) : new Uint8Array(EO, zO, nO)
      }
      forEachOut(OO, yO, EO, LO, zO, nO, dO) {
        if (!this.headerReadable()) return;
        const BO = this.headerView(),
          HO = BO[EO],
          QO = BO[LO];
        if (0 === QO) return;
        const hO = this.memory().buffer;
        if (HO % 4 !== 0 || HO + QO > hO.byteLength) return void this.crash(OO, `${yO} of ${QO} bytes at ${HO} outside ${hO.byteLength} bytes of memory`);
        const VO = new DataView(hO, HO, QO);
        let tO = 0;
        for (; tO < QO;) {
          const EO = tO + zO,
            LO = EO <= QO ? VO.getUint32(tO + nO, !0) : -1;
          if (LO < 0 || LO > QO - EO) return void this.crash(OO, `${yO} record at ${tO} overruns its ${QO} bytes`);
          if (dO(VO.getUint32(tO, !0), VO.getUint32(tO + 4, !0), new Uint8Array(hO, HO + EO, LO), tO), this.stopped) return;
          tO = EO + (0, kO.Ge)(LO)
        }
      }
      forEachEvent(OO) {
        if (this.stopped || null === this.lastHeader) return;
        const yO = this.headerView(),
          EO = yO[kO.nb.EventsPtr],
          LO = yO[kO.nb.EventsLen];
        if (0 === LO) return;
        const zO = this.memory().buffer;
        if (EO % 4 !== 0 || EO + LO > zO.byteLength) return void this.crash(NO, `events of ${LO} bytes at ${EO} outside ${zO.byteLength} bytes of memory`);
        const nO = new DataView(zO, EO, LO);
        let dO = 0;
        for (; dO < LO;) {
          const yO = dO + kO.T,
            EO = yO <= LO ? nO.getUint32(dO, !0) : -1,
            zO = EO >>> 16;
          if (EO < 0 || zO > LO - yO) return void this.crash(NO, `event record at ${dO} overruns its ${LO} bytes`);
          OO(65535 & EO, nO, yO, zO), dO = yO + (0, kO.Ge)(zO)
        }
      }
      crashOn(OO, yO) {
        yO instanceof LO.b ? this.crash(NO, yO.message) : this.crash(OO, yO)
      }
      retire() {
        this.stopped = !0
      }
      crash(OO, yO) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: OO,
          error: yO,
          header: this.lastHeader
        }))
      }
      headerWord(OO) {
        return this.headerReadable() ? this.headerView()[OO] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(OO) {
        const yO = this.loadCountWords();
        return null !== yO && (OO.chunksReceived = yO[kO.Nb.ChunksReceived], OO.chunksCancelled = this.headerView()[kO.nb.ChunksCancelled], OO.chunksStored = yO[kO.Nb.ChunksStored], OO.jobsSent = yO[kO.Nb.JobsSent], OO.jobsDone = yO[kO.Nb.JobsDone], OO.jobsInFlight = yO[kO.Nb.JobsInFlight], OO.workersLive = yO[kO.Nb.WorkersLive], OO.workersRetired = yO[kO.Nb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var OO, yO;
        const EO = null !== (OO = null === (yO = this.loadCountWords()) || void 0 === yO ? void 0 : yO[kO.Nb.ViewQueuedPrograms]) && void 0 !== OO ? OO : 0;
        return 0 === EO ? null : EO - 1
      }
      readFirstViewWait(OO, yO) {
        const EO = this.loadCountWords();
        return null === EO ? null : [EO[kO.Nb.FirstViewLinkMs], EO[kO.Nb.FirstViewTerrainMs], EO[kO.Nb.FirstViewHeldMs], EO[kO.Nb.FirstViewOtherMs], EO[kO.Nb.FirstViewGaps], EO[kO.Nb.FirstViewGapMs], OO, yO]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const OO = this.core.xV();
        if (0 === OO) return null;
        const yO = this.memory().buffer;
        return yO !== this.loadCountsBuffer && (this.loadCountsBuffer = yO, this.loadCounts = new Uint32Array(yO, OO, kO.Gb)), this.loadCounts
      }
      headerView() {
        const OO = this.memory().buffer;
        return OO !== this.headerBuffer && (this.headerBuffer = OO, this.header = new Uint32Array(OO, this.core.bw(), kO.jb)), this.header
      }
    }
  },
  40783: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      f: () => zO
    });
    var kO = EO(7087);
    let LO = null;

    function zO(OO) {
      LO = {
        scanned: !1
      };
      try {
        return OO()
      } finally {
        LO = null
      }
    }

    function nO() {
      const OO = LO;
      if (null === OO) return (0, kO.e)();
      const yO = (0, kO.e)(!OO.scanned);
      return OO.scanned = !0, yO
    }
  },
  40896: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO
    });
    const kO = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  40845: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      i: () => zO,
      j: () => nO
    });
    var kO = EO(5377),
      LO = EO(5370);

    function zO(OO, yO) {
      if (void 0 === OO.builtIn) return function(OO, yO) {
        const EO = OO.filter((OO => (0, kO.l)([OO], yO))),
          LO = OO => EO.some((yO => yO[OO]));
        return {
          sceneDepth: LO("sceneDepth"),
          sunShadow: LO("sunShadow"),
          airShadow: LO("airShadow")
        }
      }(OO.variants, yO);
      return {
        sceneDepth: (0, LO.i)(yO) && LO.c[OO.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function nO(OO, yO) {
      return yO && function(OO) {
        return dO.test(OO)
      }(OO) ? `${OO}_spot` : OO
    }
    const dO = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function BO(OO) {
      if (void 0 === OO.builtIn) return "compiled";
      const yO = OO.plantless ? "builtin_plantless" : "builtin",
        EO = (0, LO.f)(OO.builtIn);
      return 0 === EO ? yO : `${yO}_levers${EO}`
    }
  },
  40445: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO,
      e: () => zO,
      f: () => HO
    });
    var kO = EO(8);
    const LO = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function zO(OO) {
      if (OO instanceof WebAssembly.RuntimeError) return !0;
      const yO = OO instanceof Error ? OO.stack : void 0;
      return "string" === typeof yO && LO.test(yO)
    }
    const nO = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function dO(OO) {
      var yO;
      let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(OO instanceof Error) || !nO.test(OO.message)) return {};
      if (!("detached" in EO)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, kO.Y)(null === (yO = (0, kO.P)(EO, "detached")) || void 0 === yO ? void 0 : yO.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const BO = 500;

    function HO(OO) {
      let yO = "[object Object]";
      try {
        yO = String(OO)
      } catch {}
      if ("[object Object]" !== yO) return yO;
      try {
        var EO, kO;
        return null !== (EO = null === (kO = JSON.stringify(OO)) || void 0 === kO ? void 0 : kO.slice(0, BO)) && void 0 !== EO ? EO : yO
      } catch {
        return yO
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);