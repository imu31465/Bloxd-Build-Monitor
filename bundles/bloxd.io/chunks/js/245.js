export const id = 245;
export const ids = [245];
export const modules = {
  37665: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(JJ, ZJ).getContext("2d", cJ);
      const eJ = document.createElement("canvas");
      return eJ.width = JJ, eJ.height = ZJ, eJ.getContext("2d", cJ)
    }

    function sJ(JJ, ZJ) {
      return JJ.getContext("2d", ZJ)
    }
    cJ.d(ZJ, {
      b: () => sJ,
      c: () => eJ
    })
  },
  42710: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => PJ
    });
    const eJ = 1 << 20,
      sJ = 1 << 21,
      nJ = 1024,
      WJ = 2048;

    function PJ(JJ, ZJ, cJ) {
      const PJ = JJ + eJ,
        xJ = ZJ + nJ,
        FJ = cJ + eJ;
      return PJ < 0 || PJ >= sJ || FJ < 0 || FJ >= sJ || xJ < 0 || xJ >= WJ ? -1 : (PJ * sJ + FJ) * WJ + xJ
    }
  },
  42707: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ,
      h: () => WJ,
      k: () => sJ,
      o: () => nJ,
      p: () => iJ,
      q: () => FJ,
      r: () => xJ,
      t: () => PJ
    });
    cJ(4783);
    cJ(42710);

    function eJ(JJ) {}

    function sJ(JJ) {}

    function nJ(JJ) {}

    function WJ(JJ) {}

    function PJ(JJ) {}

    function xJ(JJ, ZJ, cJ) {}

    function FJ(JJ) {}

    function iJ(JJ) {}
  },
  42750: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => jJ,
      g: () => CJ,
      k: () => mJ,
      n: () => aJ,
      q: () => DJ,
      r: () => QJ,
      s: () => VJ,
      w: () => qJ,
      A: () => gJ,
      C: () => pJ,
      E: () => HJ,
      G: () => lJ,
      I: () => LJ,
      L: () => YJ,
      M: () => rJ,
      N: () => GJ,
      Q: () => dJ
    });
    var eJ = cJ(5680),
      sJ = cJ(42624),
      nJ = (cJ(42707), cJ(7));
    class WJ {
      constructor(JJ, ZJ) {
        this.memory = JJ, this.access = ZJ, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.tS = 0, this.u32 = new nJ.q(0), this.f32 = new nJ.i(0), this.u8 = new nJ.e(0), this.dataView = new nJ.m(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.tS = this.access.tS(), this.buffer = (0, nJ.O)(this.memory()), this.u32 = new nJ.q(this.buffer, this.ptr, this.tS >>> 2), this.f32 = new nJ.i(this.buffer, this.ptr, this.tS >>> 2), this.u8 = new nJ.e(this.buffer, this.ptr, this.tS), this.dataView = new nJ.m(this.buffer, this.ptr, this.tS)
      }
      ensureViews() {
        (0, nJ.O)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(JJ) {
        return !!this.fits(JJ) || (this.dropped++, !1)
      }
      fits(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const cJ = ZJ + JJ;
        return cJ <= this.tS || cJ <= eJ.Mc && 0 !== this.access.reserve(cJ) && (this.refresh(), cJ <= this.tS)
      }
      consume(JJ) {
        const ZJ = this.cursor - JJ;
        ZJ > 0 && JJ > 0 && (this.ensureViews(), this.u8.copyWithin(0, JJ, this.cursor)), this.cursor = ZJ > 0 ? ZJ : 0
      }
      writeRecord(JJ, ZJ, cJ, sJ, nJ) {
        if (!this.room(eJ.rb)) return !1;
        const WJ = this.cursor >>> 2;
        return this.u32[WJ] = 65535 & JJ | (65535 & ZJ) << 16, this.f32[WJ + 1] = cJ, this.f32[WJ + 2] = sJ, this.u32[WJ + 3] = nJ >>> 0, this.cursor += eJ.rb, !0
      }
      writeOptions(JJ, ZJ) {
        const cJ = ZJ.byteLength,
          sJ = eJ.rb + (0, eJ.ye)(cJ);
        if (!this.fits(sJ)) return !1;
        const nJ = this.cursor,
          WJ = nJ >>> 2;
        this.u32[WJ] = eJ.ub.Options, this.u32[WJ + 1] = cJ, this.u32[WJ + 2] = 0, this.u32[WJ + 3] = JJ >>> 0;
        const PJ = nJ + eJ.rb;
        return this.u8.set(ZJ, PJ), this.u8.fill(0, PJ + cJ, nJ + sJ), this.cursor += sJ, !0
      }
      writeWorkerRecord(JJ, ZJ, cJ, sJ, nJ, WJ) {
        const PJ = WJ.byteLength,
          xJ = eJ.Yd + (0, eJ.ye)(PJ);
        if (PJ > eJ.Vd) return this.dropped++, !1;
        if (!this.room(xJ)) return !1;
        const FJ = this.cursor,
          iJ = FJ >>> 2;
        this.u32[iJ] = JJ >>> 0, this.u32[iJ + 1] = 65535 & ZJ | (65535 & cJ) << 16, this.u32[iJ + 2] = sJ >>> 0, this.u32[iJ + 3] = nJ >>> 0, this.u32[iJ + 4] = PJ;
        const hJ = FJ + eJ.Yd;
        return this.u8.set(WJ, hJ), this.u8.fill(0, hJ + PJ, FJ + xJ), this.cursor += xJ, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(JJ, ZJ) {
        return this.writeNet(eJ._b.Frame, JJ, ZJ)
      }
      writeOpen(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(eJ._b.Open, JJ, xJ(ZJ))
      }
      writeClose(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(eJ._b.Close, JJ, xJ(ZJ))
      }
      writeNet(JJ, ZJ, cJ) {
        const sJ = cJ.byteLength,
          nJ = eJ.Zb + (0, eJ.ye)(sJ);
        if (sJ > eJ.Tb) return this.dropped++, !1;
        if (!this.room(nJ)) return !1;
        const WJ = this.cursor;
        this.u32[WJ >>> 2] = sJ, this.u32[1 + (WJ >>> 2)] = (0, eJ.ve)(JJ, ZJ);
        const PJ = WJ + eJ.Zb;
        return this.u8.set(cJ, PJ), this.u8.fill(0, PJ + sJ, WJ + nJ), this.cursor += nJ, !0
      }
      Mh(JJ, ZJ, cJ) {
        const sJ = eJ.m + (0, eJ.ye)(cJ);
        if (!this.room(sJ)) return -1;
        const nJ = this.cursor;
        this.u32[nJ >>> 2] = 65535 & JJ | (65535 & ZJ) << 16, this.u32[1 + (nJ >>> 2)] = cJ;
        const WJ = nJ + eJ.m;
        return this.u8.fill(0, WJ, nJ + sJ), this.cursor += sJ, WJ
      }
      growForCmd(JJ) {
        return this.fits(eJ.m + (0, eJ.ye)(JJ), 0)
      }
      writeCmd(JJ, ZJ, cJ) {
        const eJ = this.Mh(JJ, ZJ, cJ.byteLength);
        return !(eJ < 0) && (this.u8.set(cJ, eJ), !0)
      }
      copyWritten(JJ, ZJ) {
        return this.ensureViews(), this.u8.slice(JJ, JJ + ZJ)
      }
    }
    const PJ = new nJ.e(0);

    function xJ(JJ) {
      if (0 === JJ) return PJ;
      const ZJ = new nJ.e(eJ.Xb);
      for (let cJ = 0; cJ < eJ.Xb; cJ++) ZJ[cJ] = JJ >>> 8 * cJ & 255;
      return ZJ
    }
    class FJ {
      constructor(JJ, ZJ) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new WJ(ZJ, {
          ptr: () => JJ.vS(),
          tS: () => JJ.OWJ(),
          reserve: ZJ => JJ.TWJ(ZJ)
        }), this.net = new WJ(ZJ, {
          ptr: () => JJ.mWJ(),
          tS: () => JJ.rWJ(),
          reserve: ZJ => JJ.oWJ(ZJ)
        }), this.worker = new WJ(ZJ, {
          ptr: () => JJ.jPJ(),
          tS: () => JJ.qPJ(),
          reserve: ZJ => JJ.JPJ(ZJ)
        }), this.cmd = new WJ(ZJ, {
          ptr: () => JJ.vWJ(),
          tS: () => JJ.HWJ(),
          reserve: ZJ => JJ.aWJ(ZJ)
        })
      }
      reset(JJ, ZJ, cJ) {
        this.input.consume(JJ), this.worker.consume(ZJ), this.cmd.consume(cJ)
      }
    }
    var iJ = cJ(37587),
      hJ = cJ(3452),
      SJ = cJ(5674),
      RJ = cJ(42753);
    const CJ = "coreFrame",
      tJ = "fatalStatus",
      gJ = "otherCall",
      pJ = "coreRings",
      qJ = "netIn",
      jJ = "abi",
      IJ = "netOut",
      wJ = "workerOut",
      LJ = "worldgenHost",
      AJ = "eventWalker",
      bJ = "netEvent",
      EJ = "envEvent",
      HJ = "sharedTables",
      aJ = "inputAction",
      vJ = "frameSends",
      zJ = new Set([AJ, bJ, EJ, vJ, aJ, HJ]),
      QJ = "wasmMemory",
      VJ = "meshHost";

    function GJ(JJ, ZJ) {
      JJ.forEachWorkerOut(((cJ, sJ, nJ) => {
        if ((0, eJ.se)(cJ)) try {
          var WJ;
          null === (WJ = ZJ.worldgen) || void 0 === WJ || WJ.take(cJ, nJ)
        } catch (xJ) {
          JJ.crash(LJ, xJ)
        } else try {
          var PJ;
          null === (PJ = ZJ.mesh) || void 0 === PJ || PJ.take(cJ, sJ, nJ)
        } catch (xJ) {
          JJ.crash(VJ, xJ)
        }
      }))
    }
    const kJ = 1048576;

    function dJ(JJ, ZJ) {
      let cJ = !1;
      const eJ = () => {
        cJ = !1, ZJ()
      };
      return () => {
        !cJ && JJ.cursor >= kJ && (cJ = !0, queueMicrotask(eJ))
      }
    }
    const MJ = new Set([tJ, gJ, LJ, VJ]);

    function YJ(JJ) {
      return zJ.has(JJ.site) ? JJ.error instanceof WebAssembly.RuntimeError || (0, sJ.i)(JJ.error) : !MJ.has(JJ.site) && JJ.error instanceof Error
    }
    const uJ = "events",
      OJ = [],
      KJ = "debugLog",
      lJ = "terrainTextures",
      NJ = "sunShadowTextures",
      yJ = "joinWarm",
      DJ = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      BJ = new TextDecoder;

    function rJ(JJ, ZJ) {
      const {
        site: cJ,
        error: sJ,
        header: nJ
      } = JJ, WJ = nJ ? (0, eJ.ne)(nJ.lastError) : "noFrame", PJ = `CORE-${cJ===tJ?WJ:cJ}`, xJ = null === sJ || void 0 === sJ ? "" : ` ${(0,iJ.k)(sJ)}`, FJ = {
        site: cJ,
        wasmBuild: ZJ.wasm,
        clientVersion: ZJ.client
      };
      return nJ && (FJ.status = String(nJ.status), FJ.lastError = WJ, FJ.lastErrorCode = String(nJ.lastError), FJ.lastErrorDetail = String(nJ.lastErrorDetail), FJ.errorCount = String(nJ.errorCount), FJ.frameIndex = String(nJ.frameIndex), FJ.tickIndex = String(nJ.tickIndex)), {
        code: PJ,
        message: `core ${cJ}, last error ${WJ};${xJ}`,
        details: FJ
      }
    }
    class mJ {
      constructor(JJ, ZJ, cJ) {
        this.core = JJ, this.memory = ZJ, this.handlers = cJ, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: OJ,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new FJ(JJ, ZJ)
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
      framePaces(JJ) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.MWJ(JJ)
        } catch (ZJ) {
          return this.crash(CJ, ZJ), !1
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(JJ, ZJ) {
        var cJ;
        let nJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: WJ,
          net: PJ,
          worker: xJ,
          cmd: FJ
        } = this.rings, iJ = PJ.cursor, hJ = ZJ && !this.drawsHeld;
        let gJ = eJ.H.Fatal;
        const pJ = WJ.cursor,
          jJ = xJ.cursor,
          IJ = FJ.cursor;
        let wJ, LJ = null;
        const EJ = this.handlers.onSends;
        try {
          const ZJ = (hJ ? eJ.fb.Draws : 0) | (nJ ? eJ.fb.NetAll : 0) | (EJ ? eJ.fb.StopForSends : 0);
          gJ = (0, RJ.e)((() => {
            let cJ = this.core.frame(JJ, pJ, PJ.cursor, jJ, ZJ, IJ);
            for (; cJ === eJ.yd && EJ;) {
              var sJ;
              if (wJ ??= null === (sJ = this.gameHost) || void 0 === sJ ? void 0 : sJ.takeFault(), void 0 === wJ && !this.takeSends(EJ)) return eJ.H.Fatal;
              cJ = this.core.gp()
            }
            return cJ
          }))
        } catch (yJ) {
          LJ = {
            error: yJ
          }
        }
        wJ ??= null === (cJ = this.gameHost) || void 0 === cJ ? void 0 : cJ.takeFault();
        const HJ = this.stopped || null !== LJ || void 0 !== wJ;
        this.rings.reset(HJ ? WJ.cursor : pJ, HJ ? xJ.cursor : jJ, HJ ? FJ.cursor : IJ);
        const aJ = null === LJ && void 0 === wJ,
          vJ = aJ && !this.stopped && gJ === eJ.H.Fatal && 0 === this.core.oR(),
          zJ = aJ && !vJ ? this.headerView() : null,
          QJ = vJ ? {
            ...null !== (VJ = this.lastHeader) && void 0 !== VJ ? VJ : (0, eJ.Ce)(new Uint32Array(eJ.ib)),
            status: eJ.H.Fatal,
            lastError: eJ.G.CoreBusy,
            lastErrorDetail: 0
          } : null === zJ ? null : (0, eJ.Ce)(zJ);
        var VJ;
        null !== QJ && (this.lastHeader = QJ);
        const GJ = null !== QJ && gJ !== eJ.H.Fatal,
          kJ = GJ && null !== zJ ? zJ[eJ.mb.NetInKept] : 0,
          dJ = GJ && kJ <= iJ && kJ % 4 === 0 ? kJ : null;
        var MJ, YJ;
        null !== QJ && null !== dJ && gJ === eJ.H.Errors && (null === (MJ = (YJ = this.handlers).onErrors) || void 0 === MJ || MJ.call(YJ, QJ));
        const uJ = null === dJ ? OJ : this.readEvents(iJ);
        if (PJ.consume(iJ - (null !== dJ && void 0 !== dJ ? dJ : 0)), this.netKept = null !== dJ && void 0 !== dJ ? dJ : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== LJ) return this.crash(CJ, void 0 === wJ || wJ instanceof sJ.b ? LJ.error : wJ), !1;
        if (void 0 !== wJ || null === QJ) return this.crashOn(CJ, wJ), !1;
        if (vJ) return this.crash(tJ, null), !1;
        const KJ = this.headerView()[eJ.mb.FrameDraw];
        if (this.lastFrameKind = (0, SJ.g)(hJ, KJ), gJ === eJ.H.Fatal) return this.crash(tJ, null), !1;
        if (null === dJ) return this.crash(qJ, `the core kept ${kJ} of ${iJ} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const JJ = this.frameEvents,
            ZJ = this.headerView();
          JJ.ptr = ZJ[eJ.mb.EventsPtr], JJ.len = ZJ[eJ.mb.EventsLen], JJ.net = uJ, JJ.kind = this.lastFrameKind;
          try {
            this.eventWalker(JJ)
          } catch (yJ) {
            return this.crashOn(AJ, yJ), !1
          }
          return this.handEnvEvents()
        }
        for (const eJ of uJ) {
          if (this.stopped) return !1;
          try {
            var lJ, NJ;
            null === (lJ = (NJ = this.handlers).onNetEvent) || void 0 === lJ || lJ.call(NJ, eJ)
          } catch (yJ) {
            return this.crashOn(bJ, yJ), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const nJ of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var JJ, ZJ;
            null === (JJ = (ZJ = this.handlers).onReconnectGrace) || void 0 === JJ || JJ.call(ZJ, nJ)
          } catch (sJ) {
            return this.crashOn(bJ, sJ), !1
          }
        }
        for (const nJ of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var cJ, eJ;
            null === (cJ = (eJ = this.handlers).onEnvEvent) || void 0 === cJ || cJ.call(eJ, nJ)
          } catch (sJ) {
            return this.crashOn(EJ, sJ), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(JJ) {
        this.eventWalker = JJ
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: JJ
        } = this.rings;
        try {
          const ZJ = this.unsentUiPrefs;
          ZJ && JJ.writeRecord(eJ.ub.UiPrefs, 0, ZJ.nametagCutDistance, 0, (0, eJ.De)(ZJ)) && (this.unsentUiPrefs = null);
          const cJ = this.unsentEnvPrefs;
          cJ && JJ.writeRecord(eJ.ub.EnvPrefs, (0, eJ.oe)(cJ), cJ.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const sJ = this.unsentLookPrefs;
          sJ && JJ.writeRecord(eJ.ub.Sensitivity, 0, sJ.mouse, sJ.touch, (0, hJ.k)(sJ.fovPercent)) && (this.unsentLookPrefs = null);
          let nJ = 0;
          for (const {
              aux: eJ,
              payload: WJ
            }
            of this.unsentOptions) {
            if (!JJ.writeOptions(eJ, WJ)) {
              if (JJ.cursor > 0) break;
              this.optionsDropped++
            }
            nJ++
          }
          nJ > 0 && this.unsentOptions.splice(0, nJ)
        } catch (ZJ) {
          return this.crash(pJ, ZJ), !1
        }
        return !0
      }
      setHoldDraws(JJ) {
        this.drawsHeld = JJ
      }
      setUiPrefs(JJ) {
        this.unsentUiPrefs = {
          ...JJ
        }
      }
      setEnvPrefs(JJ) {
        this.unsentEnvPrefs = {
          ...JJ
        }
      }
      setLookPrefs(JJ) {
        this.unsentLookPrefs = {
          ...JJ
        }
      }
      queueOptions(JJ, ZJ) {
        return !this.isStopped && (ZJ.byteLength > eJ.dc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: JJ,
          payload: ZJ
        }), !0))
      }
      setChunkCap(JJ) {
        return this.callCore("setChunkCap", null, (ZJ => ZJ.WPJ(JJ)))
      }
      shedMemory(JJ) {
        const ZJ = this.callCore("shedMemory", null, (ZJ => ZJ.SPJ(JJ)));
        return 0 === ZJ ? null : ZJ
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (JJ => {
          JJ.UWJ()
        }))
      }
      addDistanceInUse() {
        const JJ = this.callCore("addDistanceInUse", null, (JJ => JJ.wWJ()));
        return 0 === JJ ? null : JJ
      }
      setChunkAddDistance(JJ, ZJ) {
        return this.callCore("setChunkAddDistance", !1, (cJ => cJ.nPJ(JJ, ZJ)))
      }
      setGameHost(JJ) {
        return this.callCore("setGameHost", !1, (ZJ => (ZJ.dWJ(JJ), this.gameHost = JJ, !0)))
      }
      setAntiCheatProbes(JJ) {
        return this.callCore("setAntiCheatProbes", !1, (ZJ => ZJ.ePJ(JJ)))
      }
      setAmbientOcclusion(JJ) {
        this.callCore("setAmbientOcclusion", void 0, (ZJ => {
          ZJ.cPJ(JJ)
        }))
      }
      setPoseLod(JJ) {
        this.callCore("setPoseLod", void 0, (ZJ => {
          ZJ.xPJ(JJ)
        }))
      }
      setDebugLog(JJ, ZJ) {
        this.callCore(KJ, void 0, (cJ => {
          cJ.hp(JJ, ZJ)
        }))
      }
      takeDebugLog(JJ) {
        return this.callCore(KJ, [], (ZJ => ZJ.Sp(JJ)))
      }
      setTextureLayers(JJ) {
        return this.callCore("setTextureLayers", !1, (ZJ => ZJ.hPJ(JJ)))
      }
      setBlockColours(JJ) {
        let {
          blocks: ZJ,
          counts: cJ,
          values: eJ
        } = JJ;
        return this.callCore("setBlockColours", !1, (JJ => JJ.zeJ(ZJ, cJ, eJ)))
      }
      terrainTextureNames() {
        return this.callCore(lJ, [], (JJ => JJ.pPJ()))
      }
      setTerrainTextures(JJ, ZJ, cJ, eJ) {
        return this.callCore(lJ, !1, (sJ => sJ.iPJ(JJ, cJ, ZJ, eJ)))
      }
      setShaderPack(JJ, ZJ, cJ, eJ, sJ, nJ) {
        return this.callCore("setShaderPack", !1, (WJ => {
          var PJ, xJ;
          return null !== (PJ = null === (xJ = WJ.ueJ) || void 0 === xJ ? void 0 : xJ.call(WJ, JJ, ZJ, cJ, eJ, sJ, nJ)) && void 0 !== PJ && PJ
        }))
      }
      warmBeforeJoin(JJ, ZJ) {
        this.callCore(yJ, void 0, (cJ => {
          var eJ;
          null === (eJ = cJ.kWJ) || void 0 === eJ || eJ.call(cJ, JJ, ZJ)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(yJ, null, (JJ => {
          var ZJ, cJ;
          return null !== (ZJ = null === (cJ = JJ.VeJ) || void 0 === cJ ? void 0 : cJ.call(JJ)) && void 0 !== ZJ ? ZJ : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(NJ, null, (JJ => {
          var ZJ, cJ;
          return null !== (ZJ = null === (cJ = JJ.RPJ) || void 0 === cJ ? void 0 : cJ.call(JJ)) && void 0 !== ZJ ? ZJ : null
        }))
      }
      setSunShadowTexture(JJ, ZJ, cJ, eJ, sJ) {
        this.callCore(NJ, void 0, (nJ => {
          var WJ;
          null === (WJ = nJ.FPJ) || void 0 === WJ || WJ.call(nJ, JJ, ZJ, cJ, eJ, sJ)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(NJ, [], (JJ => {
          var ZJ, cJ;
          return null !== (ZJ = null === (cJ = JJ.tPJ) || void 0 === cJ ? void 0 : cJ.call(JJ)) && void 0 !== ZJ ? ZJ : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(NJ, null, (JJ => {
          var ZJ, cJ;
          return null !== (ZJ = null === (cJ = JJ.CPJ) || void 0 === cJ ? void 0 : cJ.call(JJ)) && void 0 !== ZJ ? ZJ : null
        }))
      }
      callCore(JJ, ZJ, cJ) {
        if (this.stopped) return ZJ;
        try {
          return cJ(this.core)
        } catch (eJ) {
          return this.crash(JJ, eJ), ZJ
        }
      }
      readEvents(JJ) {
        this.netOffsets.length = 0;
        const ZJ = this.headerView(),
          cJ = ZJ[eJ.mb.EventsPtr],
          sJ = ZJ[eJ.mb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === sJ) return OJ;
        const nJ = [],
          WJ = this.memory().buffer;
        if (cJ % 4 !== 0 || cJ + sJ > WJ.byteLength) return this.crash(uJ, `events of ${sJ} bytes at ${cJ} outside ${WJ.byteLength} bytes of memory`), OJ;
        const PJ = new DataView(WJ, cJ, sJ),
          xJ = this.rings.net,
          FJ = (ZJ, cJ) => ZJ + cJ <= JJ ? xJ.copyWritten(ZJ, cJ) : null;
        let iJ = 0;
        for (; iJ < sJ;) {
          const JJ = iJ + eJ.W,
            ZJ = JJ <= sJ ? PJ.getUint32(iJ, !0) : -1,
            xJ = ZJ >>> 16;
          if (ZJ < 0 || xJ > sJ - JJ) return this.crash(uJ, `event record at ${iJ} overruns its ${sJ} bytes`), OJ;
          const aJ = 65535 & ZJ,
            vJ = ZJ => PJ.getUint32(JJ + 4 * ZJ, !0);
          if (aJ === eJ.Z.RawMessage) {
            const JJ = xJ >= eJ.Nc.BYTES ? 65535 & vJ(1) : -1,
              ZJ = JJ === eJ.Nc.STRING_TYPE,
              cJ = xJ === (ZJ ? eJ.Nc.STRING_TYPE_BYTES : eJ.Nc.BYTES) ? FJ(vJ(2), vJ(3)) : null,
              sJ = ZJ && cJ ? FJ(vJ(4), vJ(5)) : null;
            if (!cJ || ZJ && !sJ) return this.crash(uJ, `RawMessage at ${iJ} of ${xJ} bytes names bytes outside net-in`), OJ;
            this.netOffsets.push(iJ), nJ.push({
              type: "message",
              conn: vJ(0),
              HW: JJ,
              payloadKind: vJ(1) >>> 16,
              payload: cJ,
              stringType: sJ ? BJ.decode(sJ) : null
            })
          } else if (aJ === eJ.Z.CoreErrors) {
            var hJ, SJ;
            const JJ = xJ >= 4 ? vJ(0) : -1;
            if (JJ < 0 || JJ > eJ.C.PAIRS_MAX || xJ !== 4 * (eJ.C.FIXED_WORDS + eJ.C.PAIR_WORDS * JJ)) return this.crash(uJ, `CoreErrors at ${iJ} of ${xJ} bytes`), OJ;
            const ZJ = [];
            for (let cJ = 0; cJ < JJ; cJ++) ZJ.push({
              code: vJ(1 + 2 * cJ),
              detail: vJ(2 + 2 * cJ)
            });
            null === (hJ = (SJ = this.handlers).onCoreErrors) || void 0 === hJ || hJ.call(SJ, ZJ, vJ(1 + 2 * JJ))
          } else if (aJ === eJ.Z.RenderReload) {
            var RJ, CJ;
            if (xJ !== eJ.ad.BYTES) return this.crash(uJ, `RenderReload at ${iJ} of ${xJ} bytes`), OJ;
            null === (RJ = (CJ = this.handlers).onRenderReload) || void 0 === RJ || RJ.call(CJ, vJ(0), vJ(1), vJ(2))
          } else if (aJ === eJ.Z.JoinPreloadEnded) {
            var tJ, gJ;
            if (xJ !== eJ.yb.BYTES) return this.crash(uJ, `JoinPreloadEnded at ${iJ} of ${xJ} bytes`), OJ;
            null === (tJ = (gJ = this.handlers).onJoinPreloadEnded) || void 0 === tJ || tJ.call(gJ, {
              chunks: vJ(eJ.yb.CHUNKS),
              bytes: vJ(eJ.yb.BYTES_HELD),
              asked: vJ(eJ.yb.ASKED),
              replaced: vJ(eJ.yb.REPLACED),
              dropped: vJ(eJ.yb.DROPPED)
            })
          } else if (aJ === eJ.Z.Images) {
            var pJ, qJ;
            null === (pJ = (qJ = this.handlers).onImages) || void 0 === pJ || pJ.call(qJ, new Uint8Array(WJ.slice(cJ + JJ, cJ + JJ + xJ)))
          } else if (aJ === eJ.Z.ModelRequests)
            for (let cJ = 0; cJ < xJ >>> 2; cJ++) {
              var jJ, IJ;
              null === (jJ = (IJ = this.handlers).onModelRequest) || void 0 === jJ || jJ.call(IJ, vJ(cJ))
            } else if (aJ === eJ.Z.ModelTaken) {
              var wJ, LJ;
              if (xJ < 4) return this.crash(uJ, `ModelTaken at ${iJ} of ${xJ} bytes`), OJ;
              const JJ = new Uint32Array((xJ >>> 2) - 1);
              for (let ZJ = 0; ZJ < JJ.length; ZJ++) JJ[ZJ] = vJ(1 + ZJ);
              null === (wJ = (LJ = this.handlers).onModelTaken) || void 0 === wJ || wJ.call(LJ, vJ(0), JJ)
            } else if (aJ === eJ.Z.TerrainTexturesWanted) {
            var AJ, bJ;
            if (0 !== xJ) return this.crash(uJ, `TerrainTexturesWanted at ${iJ} of ${xJ} bytes`), OJ;
            null === (AJ = (bJ = this.handlers).onTerrainTexturesWanted) || void 0 === AJ || AJ.call(bJ)
          } else if (aJ === eJ.Z.KeepAliveDue) {
            var EJ, HJ;
            if (xJ > eJ.Ab) return this.crash(uJ, `KeepAliveDue at ${iJ} of ${xJ} bytes`), OJ;
            null === (EJ = (HJ = this.handlers).onKeepAlive) || void 0 === EJ || EJ.call(HJ, new Uint8Array(WJ, cJ + JJ, xJ).slice())
          } else if (aJ === eJ.Z.ConnectionState) {
            if (xJ !== eJ.q) return this.crash(uJ, `ConnectionState at ${iJ} of ${xJ} bytes`), OJ;
            this.netOffsets.push(iJ), nJ.push({
              type: "connection",
              conn: vJ(0),
              phase: vJ(1),
              code: 0 | vJ(2)
            })
          } else if (aJ === eJ.Z.EnvLighting || aJ === eJ.Z.SkyImages) {
            if (xJ !== (aJ === eJ.Z.EnvLighting ? eJ.S : eJ.Gd)) return this.crash(uJ, `event ${aJ} at ${iJ} of ${xJ} bytes`), OJ;
            this.envEvents.push({
              kind: aJ,
              payload: new Uint8Array(WJ.slice(cJ + JJ, cJ + JJ + xJ))
            })
          } else if (aJ === eJ.Z.ReconnectGrace) {
            if (xJ !== eJ.uc) return this.crash(uJ, `ReconnectGrace at ${iJ} of ${xJ} bytes`), OJ;
            const JJ = vJ(2);
            this.graceEvents.push({
              conn: vJ(0),
              graceMs: vJ(1),
              sessionBased: 0 !== (JJ & eJ.Rc.SessionBased),
              replayOffer: 0 !== (JJ & eJ.Rc.ReplayOffer)
            })
          }
          iJ = JJ + (0, eJ.ye)(xJ)
        }
        return nJ
      }
      takeSends(JJ) {
        this.atSendsStop = !0;
        try {
          JJ()
        } catch (ZJ) {
          this.crashOn(vJ, ZJ)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(JJ) {
        this.forEachOut(IJ, "net-out", eJ.mb.NetOutPtr, eJ.mb.NetOutLen, eJ.Zb, 0, ((ZJ, cJ, sJ, nJ) => {
          const WJ = (0, eJ.ue)(cJ);
          WJ === eJ._b.Frame ? JJ((0, eJ.te)(cJ), sJ) : this.crash(IJ, `net-out record at ${nJ} is kind ${WJ}, not a frame`)
        }))
      }
      forEachWorkerOut(JJ) {
        this.forEachOut(wJ, "worker-out", eJ.mb.WorkerOutPtr, eJ.mb.WorkerOutLen, eJ.Sd, 4, ((ZJ, cJ, sJ, nJ) => {
          const WJ = 255 & ZJ,
            PJ = WJ === eJ.ee.Init ? this.initOf(sJ, nJ) : sJ;
          null !== PJ && JJ(WJ, ZJ >>> 8 & 16777215, PJ)
        }))
      }
      initOf(JJ, ZJ) {
        const cJ = this.memory().buffer;
        if (JJ.byteLength !== eJ.ob) return this.crash(wJ, `worker-out Init record at ${ZJ} is ${JJ.byteLength} bytes, not a view`), null;
        const sJ = new DataView(JJ.buffer, JJ.byteOffset, eJ.ob),
          nJ = sJ.getUint32(0, !0),
          WJ = sJ.getUint32(4, !0);
        return nJ + WJ > cJ.byteLength ? (this.crash(wJ, `worker-out Init record at ${ZJ} names ${WJ} bytes at ${nJ} outside ${cJ.byteLength} bytes of memory`), null) : new Uint8Array(cJ, nJ, WJ)
      }
      forEachOut(JJ, ZJ, cJ, sJ, nJ, WJ, PJ) {
        if (!this.headerReadable()) return;
        const xJ = this.headerView(),
          FJ = xJ[cJ],
          iJ = xJ[sJ];
        if (0 === iJ) return;
        const hJ = this.memory().buffer;
        if (FJ % 4 !== 0 || FJ + iJ > hJ.byteLength) return void this.crash(JJ, `${ZJ} of ${iJ} bytes at ${FJ} outside ${hJ.byteLength} bytes of memory`);
        const SJ = new DataView(hJ, FJ, iJ);
        let RJ = 0;
        for (; RJ < iJ;) {
          const cJ = RJ + nJ,
            sJ = cJ <= iJ ? SJ.getUint32(RJ + WJ, !0) : -1;
          if (sJ < 0 || sJ > iJ - cJ) return void this.crash(JJ, `${ZJ} record at ${RJ} overruns its ${iJ} bytes`);
          if (PJ(SJ.getUint32(RJ, !0), SJ.getUint32(RJ + 4, !0), new Uint8Array(hJ, FJ + cJ, sJ), RJ), this.stopped) return;
          RJ = cJ + (0, eJ.ye)(sJ)
        }
      }
      forEachEvent(JJ) {
        if (this.stopped || null === this.lastHeader) return;
        const ZJ = this.headerView(),
          cJ = ZJ[eJ.mb.EventsPtr],
          sJ = ZJ[eJ.mb.EventsLen];
        if (0 === sJ) return;
        const nJ = this.memory().buffer;
        if (cJ % 4 !== 0 || cJ + sJ > nJ.byteLength) return void this.crash(uJ, `events of ${sJ} bytes at ${cJ} outside ${nJ.byteLength} bytes of memory`);
        const WJ = new DataView(nJ, cJ, sJ);
        let PJ = 0;
        for (; PJ < sJ;) {
          const ZJ = PJ + eJ.W,
            cJ = ZJ <= sJ ? WJ.getUint32(PJ, !0) : -1,
            nJ = cJ >>> 16;
          if (cJ < 0 || nJ > sJ - ZJ) return void this.crash(uJ, `event record at ${PJ} overruns its ${sJ} bytes`);
          JJ(65535 & cJ, WJ, ZJ, nJ), PJ = ZJ + (0, eJ.ye)(nJ)
        }
      }
      crashOn(JJ, ZJ) {
        ZJ instanceof sJ.b ? this.crash(uJ, ZJ.message) : this.crash(JJ, ZJ)
      }
      crash(JJ, ZJ) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: JJ,
          error: ZJ,
          header: this.lastHeader
        }))
      }
      headerWord(JJ) {
        return this.headerReadable() ? this.headerView()[JJ] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(JJ) {
        const ZJ = this.loadCountWords();
        return null !== ZJ && (JJ.chunksReceived = ZJ[eJ.Mb.ChunksReceived], JJ.chunksCancelled = this.headerView()[eJ.mb.ChunksCancelled], JJ.chunksStored = ZJ[eJ.Mb.ChunksStored], JJ.jobsSent = ZJ[eJ.Mb.JobsSent], JJ.jobsDone = ZJ[eJ.Mb.JobsDone], JJ.jobsInFlight = ZJ[eJ.Mb.JobsInFlight], JJ.workersLive = ZJ[eJ.Mb.WorkersLive], JJ.workersRetired = ZJ[eJ.Mb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var JJ, ZJ;
        const cJ = null !== (JJ = null === (ZJ = this.loadCountWords()) || void 0 === ZJ ? void 0 : ZJ[eJ.Mb.ViewQueuedPrograms]) && void 0 !== JJ ? JJ : 0;
        return 0 === cJ ? null : cJ - 1
      }
      readFirstViewWait(JJ, ZJ) {
        const cJ = this.loadCountWords();
        return null === cJ ? null : [cJ[eJ.Mb.FirstViewLinkMs], cJ[eJ.Mb.FirstViewTerrainMs], cJ[eJ.Mb.FirstViewHeldMs], cJ[eJ.Mb.FirstViewOtherMs], cJ[eJ.Mb.FirstViewGaps], cJ[eJ.Mb.FirstViewGapMs], JJ, ZJ]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const JJ = this.core.Fp();
        if (0 === JJ) return null;
        const ZJ = this.memory().buffer;
        return ZJ !== this.loadCountsBuffer && (this.loadCountsBuffer = ZJ, this.loadCounts = new Uint32Array(ZJ, JJ, eJ.Eb)), this.loadCounts
      }
      headerView() {
        const JJ = this.memory().buffer;
        return JJ !== this.headerBuffer && (this.headerBuffer = JJ, this.header = new Uint32Array(JJ, this.core.oR(), eJ.ib)), this.header
      }
    }
  },
  42753: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => nJ
    });
    var eJ = cJ(5560);
    let sJ = null;

    function nJ(JJ) {
      sJ = {
        scanned: !1
      };
      try {
        return JJ()
      } finally {
        sJ = null
      }
    }

    function WJ() {
      const JJ = sJ;
      if (null === JJ) return (0, eJ.f)();
      const ZJ = (0, eJ.f)(!JJ.scanned);
      return JJ.scanned = !0, ZJ
    }
  },
  42835: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    const eJ = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  37780: (JJ, ZJ, cJ) => {
    function eJ() {
      return cJ(37786)
    }

    function sJ() {
      return cJ(37790)
    }

    function nJ(JJ) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(JJ)
    }
    cJ.d(ZJ, {
      b: () => nJ,
      c: () => eJ,
      e: () => sJ
    })
  },
  37786: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  37790: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);