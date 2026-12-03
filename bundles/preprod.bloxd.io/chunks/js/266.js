export const id = 266;
export const ids = [266];
export const modules = {
  38984: (II, RI, sI) => {
    function WI(II, RI, sI) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, RI).getContext("2d", sI);
      const WI = document.createElement("canvas");
      return WI.width = II, WI.height = RI, WI.getContext("2d", sI)
    }

    function QI(II, RI) {
      return II.getContext("2d", RI)
    }
    sI.d(RI, {
      d: () => QI,
      f: () => WI
    })
  },
  39232: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI
    });
    const WI = 1 << 20,
      QI = 1 << 21,
      TI = 1024,
      eI = 2048;

    function gI(II, RI, sI) {
      const gI = II + WI,
        MI = RI + TI,
        OI = sI + WI;
      return gI < 0 || gI >= QI || OI < 0 || OI >= QI || MI < 0 || MI >= eI ? -1 : (gI * QI + OI) * eI + MI
    }
  },
  39229: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI,
      f: () => eI,
      g: () => QI,
      k: () => TI,
      o: () => lI,
      s: () => OI,
      u: () => MI,
      v: () => gI
    });
    sI(4512);
    sI(39232);

    function WI(II) {}

    function QI(II) {}

    function TI(II) {}

    function eI(II) {}

    function gI(II) {}

    function MI(II, RI, sI) {}

    function OI(II) {}

    function lI(II) {}
  },
  39217: (II, RI, sI) => {
    sI.d(RI, {
      d: () => xI,
      g: () => XI,
      k: () => oI,
      m: () => jI,
      n: () => uI,
      r: () => LI,
      t: () => CI,
      w: () => bI,
      z: () => EI,
      D: () => kI,
      H: () => dI,
      K: () => YI,
      L: () => pI,
      P: () => DI,
      Q: () => aI,
      S: () => FI,
      T: () => mI
    });
    var WI = sI(6446),
      QI = sI(39222),
      TI = (sI(39229), sI(16));
    class eI {
      constructor(II, RI) {
        this.memory = II, this.access = RI, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new TI.k(0), this.f32 = new TI.f(0), this.u8 = new TI.e(0), this.dataView = new TI.g(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, TI.M)(this.memory()), this.u32 = new TI.k(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new TI.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new TI.e(this.buffer, this.ptr, this.capacity), this.dataView = new TI.g(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, TI.M)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(II) {
        return !!this.fits(II) || (this.dropped++, !1)
      }
      fits(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const sI = RI + II;
        return sI <= this.capacity || sI <= WI.Wc && 0 !== this.access.reserve(sI) && (this.refresh(), sI <= this.capacity)
      }
      consume(II) {
        const RI = this.cursor - II;
        RI > 0 && II > 0 && (this.ensureViews(), this.u8.copyWithin(0, II, this.cursor)), this.cursor = RI > 0 ? RI : 0
      }
      writeRecord(II, RI, sI, QI, TI) {
        if (!this.room(WI.ub)) return !1;
        const eI = this.cursor >>> 2;
        return this.u32[eI] = 65535 & II | (65535 & RI) << 16, this.f32[eI + 1] = sI, this.f32[eI + 2] = QI, this.u32[eI + 3] = TI >>> 0, this.cursor += WI.ub, !0
      }
      writeOptions(II, RI) {
        const sI = RI.byteLength,
          QI = WI.ub + (0, WI.Ge)(sI);
        if (!this.fits(QI)) return !1;
        const TI = this.cursor,
          eI = TI >>> 2;
        this.u32[eI] = WI.xb.Options, this.u32[eI + 1] = sI, this.u32[eI + 2] = 0, this.u32[eI + 3] = II >>> 0;
        const gI = TI + WI.ub;
        return this.u8.set(RI, gI), this.u8.fill(0, gI + sI, TI + QI), this.cursor += QI, !0
      }
      writeWorkerRecord(II, RI, sI, QI, TI, eI) {
        const gI = eI.byteLength,
          MI = WI.de + (0, WI.Ge)(gI);
        if (gI > WI.$d) return this.dropped++, !1;
        if (!this.room(MI)) return !1;
        const OI = this.cursor,
          lI = OI >>> 2;
        this.u32[lI] = II >>> 0, this.u32[lI + 1] = 65535 & RI | (65535 & sI) << 16, this.u32[lI + 2] = QI >>> 0, this.u32[lI + 3] = TI >>> 0, this.u32[lI + 4] = gI;
        const AI = OI + WI.de;
        return this.u8.set(eI, AI), this.u8.fill(0, AI + gI, OI + MI), this.cursor += MI, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(II, RI) {
        return this.writeNet(WI.ic.Frame, II, RI)
      }
      writeOpen(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(WI.ic.Open, II, MI(RI))
      }
      writeClose(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(WI.ic.Close, II, MI(RI))
      }
      writeNet(II, RI, sI) {
        const QI = sI.byteLength,
          TI = WI.ec + (0, WI.Ge)(QI);
        if (QI > WI.Yb) return this.dropped++, !1;
        if (!this.room(TI)) return !1;
        const eI = this.cursor;
        this.u32[eI >>> 2] = QI, this.u32[1 + (eI >>> 2)] = (0, WI.Ae)(II, RI);
        const gI = eI + WI.ec;
        return this.u8.set(sI, gI), this.u8.fill(0, gI + QI, eI + TI), this.cursor += TI, !0
      }
      xA(II, RI, sI) {
        const QI = WI.r + (0, WI.Ge)(sI);
        if (!this.room(QI)) return -1;
        const TI = this.cursor;
        this.u32[TI >>> 2] = 65535 & II | (65535 & RI) << 16, this.u32[1 + (TI >>> 2)] = sI;
        const eI = TI + WI.r;
        return this.u8.fill(0, eI, TI + QI), this.cursor += QI, eI
      }
      growForCmd(II) {
        return this.fits(WI.r + (0, WI.Ge)(II), 0)
      }
      writeCmd(II, RI, sI) {
        const WI = this.xA(II, RI, sI.byteLength);
        return !(WI < 0) && (this.u8.set(sI, WI), !0)
      }
      copyWritten(II, RI) {
        return this.ensureViews(), this.u8.slice(II, II + RI)
      }
    }
    const gI = new TI.e(0);

    function MI(II) {
      if (0 === II) return gI;
      const RI = new TI.e(WI.ac);
      for (let sI = 0; sI < WI.ac; sI++) RI[sI] = II >>> 8 * sI & 255;
      return RI
    }
    class OI {
      constructor(II, RI) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new eI(RI, {
          ptr: () => II.Mc(),
          capacity: () => II.yeI(),
          reserve: RI => II.SgI(RI)
        }), this.net = new eI(RI, {
          ptr: () => II.MgI(),
          capacity: () => II.ggI(),
          reserve: RI => II.HgI(RI)
        }), this.worker = new eI(RI, {
          ptr: () => II.PgI(),
          capacity: () => II.ogI(),
          reserve: RI => II.pgI(RI)
        }), this.cmd = new eI(RI, {
          ptr: () => II.CeI(),
          capacity: () => II.ZeI(),
          reserve: RI => II.LeI(RI)
        })
      }
      reset(II, RI, sI) {
        this.input.consume(II), this.worker.consume(RI), this.cmd.consume(sI)
      }
    }
    var lI = sI(4689),
      AI = sI(38888),
      cI = sI(3826),
      zI = sI(6439),
      JI = sI(39238);
    const qI = 1 << 24,
      XI = "coreFrame",
      wI = "fatalStatus",
      EI = "otherCall",
      kI = "coreRings",
      bI = "netIn",
      xI = "abi",
      SI = "netOut",
      HI = "workerOut",
      pI = "worldgenHost",
      vI = "eventWalker",
      KI = "netEvent",
      rI = "envEvent",
      dI = "sharedTables",
      jI = "inputAction",
      nI = "frameSends",
      ZI = new Set([vI, KI, rI, nI, jI, dI]),
      LI = "wasmMemory",
      CI = "meshHost";

    function FI(II, RI) {
      II.forEachWorkerOut(((sI, QI, TI) => {
        if ((0, WI.te)(sI)) try {
          var eI;
          null === (eI = RI.worldgen) || void 0 === eI || eI.take(sI, TI)
        } catch (MI) {
          II.crash(pI, MI)
        } else try {
          var gI;
          null === (gI = RI.mesh) || void 0 === gI || gI.take(sI, QI, TI)
        } catch (MI) {
          II.crash(CI, MI)
        }
      }))
    }
    const iI = 1048576;

    function mI(II, RI) {
      let sI = !1;
      const WI = () => {
        sI = !1, RI()
      };
      return () => {
        !sI && II.cursor >= iI && (sI = !0, queueMicrotask(WI))
      }
    }
    const VI = new Set([wI, EI, pI, CI]);

    function DI(II) {
      return ZI.has(II.site) ? II.error instanceof WebAssembly.RuntimeError || (0, QI.n)(II.error) : !VI.has(II.site) && II.error instanceof Error
    }
    const BI = "events",
      tI = [],
      fI = "debugLog",
      YI = "terrainTextures",
      UI = "sunShadowTextures",
      GI = "joinWarm",
      uI = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      NI = new TextDecoder;

    function aI(II, RI) {
      const {
        site: sI,
        error: QI,
        header: TI
      } = II, eI = TI ? (0, WI.qe)(TI.lastError) : "noFrame", gI = `CORE-${sI===wI?eI:sI}`, MI = null === QI || void 0 === QI ? "" : ` ${(0,AI.k)(QI)}`, OI = {
        site: sI,
        wasmBuild: RI.wasm,
        clientVersion: RI.client
      };
      return TI && (OI.status = String(TI.status), OI.lastError = eI, OI.lastErrorCode = String(TI.lastError), OI.lastErrorDetail = String(TI.lastErrorDetail), OI.errorCount = String(TI.errorCount), OI.frameIndex = String(TI.frameIndex), OI.tickIndex = String(TI.tickIndex)), {
        code: gI,
        message: `core ${sI}, last error ${eI};${MI}`,
        details: OI
      }
    }
    class oI {
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = II, this.memory = RI, this.handlers = sI, this.webGpu = WI, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: tI,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new OI(II, RI)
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
          return this.core.aeI(II)
        } catch (RI) {
          return this.crash(XI, RI), !1
        }
      }
      renderMid(II) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return WI.Mb.Refused;
        try {
          return this.core.oX(II, this.rings.input.cursor)
        } catch (RI) {
          return this.crash(XI, RI), WI.Mb.Refused
        }
      }
      midRefusal(II) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.egI) return qI;
        try {
          return this.core.egI(II)
        } catch (RI) {
          return this.crash(XI, RI), qI
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(II, RI) {
        var sI;
        let TI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: eI,
          net: gI,
          worker: MI,
          cmd: OI
        } = this.rings, lI = gI.cursor, AI = RI && !this.drawsHeld;
        let cI = WI.I.Fatal;
        const qI = eI.cursor,
          EI = MI.cursor,
          kI = OI.cursor;
        let xI, SI = null;
        const HI = this.handlers.onSends;
        try {
          const RI = (AI ? WI.cb.Draws : 0) | (TI ? WI.cb.NetAll : 0) | (HI ? WI.cb.StopForSends : 0);
          cI = (0, JI.f)((() => {
            let sI = this.core.frame(II, qI, gI.cursor, EI, RI, kI);
            for (; sI === WI.Bd && HI;) {
              var QI;
              if (xI ??= null === (QI = this.gameHost) || void 0 === QI ? void 0 : QI.takeFault(), void 0 === xI && !this.takeSends(HI)) return WI.I.Fatal;
              sI = this.core.Ww()
            }
            return sI
          }))
        } catch (YI) {
          SI = {
            error: YI
          }
        }
        xI ??= null === (sI = this.gameHost) || void 0 === sI ? void 0 : sI.takeFault();
        const pI = this.stopped || null !== SI || void 0 !== xI;
        this.rings.reset(pI ? eI.cursor : qI, pI ? MI.cursor : EI, pI ? OI.cursor : kI);
        const rI = null === SI && void 0 === xI,
          dI = rI && !this.stopped && cI === WI.I.Fatal && 0 === this.core.iz(),
          jI = rI && !dI ? this.headerView() : null,
          nI = dI ? {
            ...null !== (ZI = this.lastHeader) && void 0 !== ZI ? ZI : (0, WI.Ke)(new Uint32Array(WI.kb)),
            status: WI.I.Fatal,
            lastError: WI.G.CoreBusy,
            lastErrorDetail: 0
          } : null === jI ? null : (0, WI.Ke)(jI);
        var ZI;
        null !== nI && (this.lastHeader = nI);
        const LI = null !== nI && cI !== WI.I.Fatal,
          CI = LI && null !== jI ? jI[WI.mb.NetInKept] : 0,
          FI = LI && CI <= lI && CI % 4 === 0 ? CI : null;
        var iI, mI;
        null !== nI && null !== FI && cI === WI.I.Errors && (null === (iI = (mI = this.handlers).onErrors) || void 0 === iI || iI.call(mI, nI));
        const VI = null === FI ? tI : this.readEvents(lI);
        if (gI.consume(lI - (null !== FI && void 0 !== FI ? FI : 0)), this.netKept = null !== FI && void 0 !== FI ? FI : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== SI) return this.crash(XI, void 0 === xI || xI instanceof QI.b ? SI.error : xI), !1;
        if (void 0 !== xI || null === nI) return this.crashOn(XI, xI), !1;
        if (dI) return this.crash(wI, null), !1;
        const DI = this.headerView()[WI.mb.FrameDraw];
        if (this.lastFrameKind = (0, zI.h)(AI, DI), cI === WI.I.Fatal) return this.crash(wI, null), !1;
        if (null === FI) return this.crash(bI, `the core kept ${CI} of ${lI} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const II = this.frameEvents,
            RI = this.headerView();
          II.ptr = RI[WI.mb.EventsPtr], II.len = RI[WI.mb.EventsLen], II.net = VI, II.kind = this.lastFrameKind;
          try {
            this.eventWalker(II)
          } catch (YI) {
            return this.crashOn(vI, YI), !1
          }
          return this.handEnvEvents()
        }
        for (const WI of VI) {
          if (this.stopped) return !1;
          try {
            var BI, fI;
            null === (BI = (fI = this.handlers).onNetEvent) || void 0 === BI || BI.call(fI, WI)
          } catch (YI) {
            return this.crashOn(KI, YI), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const TI of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var II, RI;
            null === (II = (RI = this.handlers).onReconnectGrace) || void 0 === II || II.call(RI, TI)
          } catch (QI) {
            return this.crashOn(KI, QI), !1
          }
        }
        for (const TI of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var sI, WI;
            null === (sI = (WI = this.handlers).onEnvEvent) || void 0 === sI || sI.call(WI, TI)
          } catch (QI) {
            return this.crashOn(rI, QI), !1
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
          const RI = this.unsentUiPrefs;
          RI && II.writeRecord(WI.xb.UiPrefs, 0, RI.nametagCutDistance, 0, (0, WI.Le)(RI)) && (this.unsentUiPrefs = null);
          const sI = this.unsentEnvPrefs;
          sI && II.writeRecord(WI.xb.EnvPrefs, (0, WI.se)(sI), sI.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const QI = this.unsentLookPrefs;
          QI && II.writeRecord(WI.xb.Sensitivity, 0, QI.mouse, QI.touch, (0, cI.n)(QI.fovPercent)) && (this.unsentLookPrefs = null);
          let TI = 0;
          for (const {
              aux: WI,
              payload: eI
            }
            of this.unsentOptions) {
            if (!II.writeOptions(WI, eI)) {
              if (II.cursor > 0) break;
              this.optionsDropped++
            }
            TI++
          }
          TI > 0 && this.unsentOptions.splice(0, TI)
        } catch (RI) {
          return this.crash(kI, RI), !1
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
      queueOptions(II, RI) {
        return !this.isStopped && (RI.byteLength > WI.pc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: II,
          payload: RI
        }), !0))
      }
      setChunkCap(II) {
        return this.callCore("setChunkCap", null, (RI => RI.LgI(II)))
      }
      shedMemory(II) {
        const RI = this.callCore("shedMemory", null, (RI => RI.YgI(II)));
        return 0 === RI ? null : RI
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (II => {
          II.qgI()
        }))
      }
      addDistanceInUse() {
        const II = this.callCore("addDistanceInUse", null, (II => II.HeI()));
        return 0 === II ? null : II
      }
      setChunkAddDistance(II, RI) {
        return this.callCore("setChunkAddDistance", !1, (sI => sI.ZgI(II, RI)))
      }
      setGameHost(II) {
        return this.callCore("setGameHost", !1, (RI => (RI.NeI(II), this.gameHost = II, !0)))
      }
      setAntiCheatProbes(II) {
        return this.callCore("setAntiCheatProbes", !1, (RI => RI.jgI(II)))
      }
      setAmbientOcclusion(II) {
        this.callCore("setAmbientOcclusion", void 0, (RI => {
          RI.dgI(II)
        }))
      }
      setPoseLod(II) {
        this.callCore("setPoseLod", void 0, (RI => {
          RI.mgI(II)
        }))
      }
      setDebugLog(II, RI) {
        this.callCore(fI, void 0, (sI => {
          sI.yX(II, RI)
        }))
      }
      takeDebugLog(II) {
        return this.callCore(fI, [], (RI => RI.hX(II)))
      }
      setTextureLayers(II) {
        return this.callCore("setTextureLayers", !1, (RI => RI.fgI(II)))
      }
      setBlockColours(II) {
        let {
          blocks: RI,
          counts: sI,
          values: WI
        } = II;
        return this.callCore("setBlockColours", !1, (II => II.UTI(RI, sI, WI)))
      }
      terrainTextureNames() {
        return this.callCore(YI, [], (II => II.agI()))
      }
      setTerrainTextures(II, RI, sI, WI) {
        return this.callCore(YI, !1, (QI => QI.tgI(II, sI, RI, WI)))
      }
      setShaderPack(II, RI, sI, WI, QI, TI) {
        return this.callCore("setShaderPack", !1, (eI => {
          var gI, MI;
          return null !== (gI = null === (MI = eI.DgI) || void 0 === MI ? void 0 : MI.call(eI, II, RI, sI, WI, QI, TI)) && void 0 !== gI && gI
        }))
      }
      warmBeforeJoin(II, RI) {
        RI !== uI.Joined && (0, lI.h)(this.webGpu) || this.callCore(GI, void 0, (sI => {
          var WI;
          null === (WI = sI.ueI) || void 0 === WI || WI.call(sI, II, RI)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(GI, null, (II => {
          var RI, sI;
          return null !== (RI = null === (sI = II.uTI) || void 0 === sI ? void 0 : sI.call(II)) && void 0 !== RI ? RI : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(UI, null, (II => {
          var RI, sI;
          return null !== (RI = null === (sI = II.UgI) || void 0 === sI ? void 0 : sI.call(II)) && void 0 !== RI ? RI : null
        }))
      }
      setSunShadowTexture(II, RI, sI, WI, QI) {
        this.callCore(UI, void 0, (TI => {
          var eI;
          null === (eI = TI.BgI) || void 0 === eI || eI.call(TI, II, RI, sI, WI, QI)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(UI, [], (II => {
          var RI, sI;
          return null !== (RI = null === (sI = II.ugI) || void 0 === sI ? void 0 : sI.call(II)) && void 0 !== RI ? RI : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(UI, null, (II => {
          var RI, sI;
          return null !== (RI = null === (sI = II.GgI) || void 0 === sI ? void 0 : sI.call(II)) && void 0 !== RI ? RI : null
        }))
      }
      callCore(II, RI, sI) {
        if (this.stopped) return RI;
        try {
          return sI(this.core)
        } catch (WI) {
          return this.crash(II, WI), RI
        }
      }
      readEvents(II) {
        this.netOffsets.length = 0;
        const RI = this.headerView(),
          sI = RI[WI.mb.EventsPtr],
          QI = RI[WI.mb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === QI) return tI;
        const TI = [],
          eI = this.memory().buffer;
        if (sI % 4 !== 0 || sI + QI > eI.byteLength) return this.crash(BI, `events of ${QI} bytes at ${sI} outside ${eI.byteLength} bytes of memory`), tI;
        const gI = new DataView(eI, sI, QI),
          MI = this.rings.net,
          OI = (RI, sI) => RI + sI <= II ? MI.copyWritten(RI, sI) : null;
        let lI = 0;
        for (; lI < QI;) {
          const II = lI + WI.V,
            RI = II <= QI ? gI.getUint32(lI, !0) : -1,
            MI = RI >>> 16;
          if (RI < 0 || MI > QI - II) return this.crash(BI, `event record at ${lI} overruns its ${QI} bytes`), tI;
          const rI = 65535 & RI,
            dI = RI => gI.getUint32(II + 4 * RI, !0);
          if (rI === WI.W.RawMessage) {
            const II = MI >= WI._c.BYTES ? 65535 & dI(1) : -1,
              RI = II === WI._c.STRING_TYPE,
              sI = MI === (RI ? WI._c.STRING_TYPE_BYTES : WI._c.BYTES) ? OI(dI(2), dI(3)) : null,
              QI = RI && sI ? OI(dI(4), dI(5)) : null;
            if (!sI || RI && !QI) return this.crash(BI, `RawMessage at ${lI} of ${MI} bytes names bytes outside net-in`), tI;
            this.netOffsets.push(lI), TI.push({
              type: "message",
              conn: dI(0),
              BM: II,
              payloadKind: dI(1) >>> 16,
              payload: sI,
              stringType: QI ? NI.decode(QI) : null
            })
          } else if (rI === WI.W.CoreErrors) {
            var AI, cI;
            const II = MI >= 4 ? dI(0) : -1;
            if (II < 0 || II > WI.F.PAIRS_MAX || MI !== 4 * (WI.F.FIXED_WORDS + WI.F.PAIR_WORDS * II)) return this.crash(BI, `CoreErrors at ${lI} of ${MI} bytes`), tI;
            const RI = [];
            for (let sI = 0; sI < II; sI++) RI.push({
              code: dI(1 + 2 * sI),
              detail: dI(2 + 2 * sI)
            });
            null === (AI = (cI = this.handlers).onCoreErrors) || void 0 === AI || AI.call(cI, RI, dI(1 + 2 * II))
          } else if (rI === WI.W.RenderReload) {
            var zI, JI;
            if (MI !== WI.jd.BYTES) return this.crash(BI, `RenderReload at ${lI} of ${MI} bytes`), tI;
            null === (zI = (JI = this.handlers).onRenderReload) || void 0 === zI || zI.call(JI, dI(0), dI(1), dI(2))
          } else if (rI === WI.W.JoinPreloadEnded) {
            var qI, XI;
            if (MI !== WI.zb.BYTES) return this.crash(BI, `JoinPreloadEnded at ${lI} of ${MI} bytes`), tI;
            null === (qI = (XI = this.handlers).onJoinPreloadEnded) || void 0 === qI || qI.call(XI, {
              chunks: dI(WI.zb.CHUNKS),
              bytes: dI(WI.zb.BYTES_HELD),
              asked: dI(WI.zb.ASKED),
              replaced: dI(WI.zb.REPLACED),
              dropped: dI(WI.zb.DROPPED)
            })
          } else if (rI === WI.W.Images) {
            var wI, EI;
            null === (wI = (EI = this.handlers).onImages) || void 0 === wI || wI.call(EI, new Uint8Array(eI.slice(sI + II, sI + II + MI)))
          } else if (rI === WI.W.ModelRequests)
            for (let sI = 0; sI < MI >>> 2; sI++) {
              var kI, bI;
              null === (kI = (bI = this.handlers).onModelRequest) || void 0 === kI || kI.call(bI, dI(sI))
            } else if (rI === WI.W.ModelTaken) {
              var xI, SI;
              if (MI < 4) return this.crash(BI, `ModelTaken at ${lI} of ${MI} bytes`), tI;
              const II = new Uint32Array((MI >>> 2) - 1);
              for (let RI = 0; RI < II.length; RI++) II[RI] = dI(1 + RI);
              null === (xI = (SI = this.handlers).onModelTaken) || void 0 === xI || xI.call(SI, dI(0), II)
            } else if (rI === WI.W.TerrainTexturesWanted) {
            var HI, pI;
            if (0 !== MI) return this.crash(BI, `TerrainTexturesWanted at ${lI} of ${MI} bytes`), tI;
            null === (HI = (pI = this.handlers).onTerrainTexturesWanted) || void 0 === HI || HI.call(pI)
          } else if (rI === WI.W.KeepAliveDue) {
            var vI, KI;
            if (MI > WI.Ab) return this.crash(BI, `KeepAliveDue at ${lI} of ${MI} bytes`), tI;
            null === (vI = (KI = this.handlers).onKeepAlive) || void 0 === vI || vI.call(KI, new Uint8Array(eI, sI + II, MI).slice())
          } else if (rI === WI.W.ConnectionState) {
            if (MI !== WI.u) return this.crash(BI, `ConnectionState at ${lI} of ${MI} bytes`), tI;
            this.netOffsets.push(lI), TI.push({
              type: "connection",
              conn: dI(0),
              phase: dI(1),
              code: 0 | dI(2)
            })
          } else if (rI === WI.W.EnvLighting || rI === WI.W.SkyImages) {
            if (MI !== (rI === WI.W.EnvLighting ? WI.R : WI.Gd)) return this.crash(BI, `event ${rI} at ${lI} of ${MI} bytes`), tI;
            this.envEvents.push({
              kind: rI,
              payload: new Uint8Array(eI.slice(sI + II, sI + II + MI))
            })
          } else if (rI === WI.W.ReconnectGrace) {
            if (MI !== WI.Lc) return this.crash(BI, `ReconnectGrace at ${lI} of ${MI} bytes`), tI;
            const II = dI(2);
            this.graceEvents.push({
              conn: dI(0),
              graceMs: dI(1),
              sessionBased: 0 !== (II & WI.ad.SessionBased),
              replayOffer: 0 !== (II & WI.ad.ReplayOffer)
            })
          }
          lI = II + (0, WI.Ge)(MI)
        }
        return TI
      }
      takeSends(II) {
        this.atSendsStop = !0;
        try {
          II()
        } catch (RI) {
          this.crashOn(nI, RI)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(II) {
        this.forEachOut(SI, "net-out", WI.mb.NetOutPtr, WI.mb.NetOutLen, WI.ec, 0, ((RI, sI, QI, TI) => {
          const eI = (0, WI.ze)(sI);
          eI === WI.ic.Frame ? II((0, WI.we)(sI), QI) : this.crash(SI, `net-out record at ${TI} is kind ${eI}, not a frame`)
        }))
      }
      forEachWorkerOut(II) {
        this.forEachOut(HI, "worker-out", WI.mb.WorkerOutPtr, WI.mb.WorkerOutLen, WI.Zd, 4, ((RI, sI, QI, TI) => {
          const eI = 255 & RI,
            gI = eI === WI.le.Init ? this.initOf(QI, TI) : QI;
          null !== gI && II(eI, RI >>> 8 & 16777215, gI)
        }))
      }
      initOf(II, RI) {
        const sI = this.memory().buffer;
        if (II.byteLength !== WI.pb) return this.crash(HI, `worker-out Init record at ${RI} is ${II.byteLength} bytes, not a view`), null;
        const QI = new DataView(II.buffer, II.byteOffset, WI.pb),
          TI = QI.getUint32(0, !0),
          eI = QI.getUint32(4, !0);
        return TI + eI > sI.byteLength ? (this.crash(HI, `worker-out Init record at ${RI} names ${eI} bytes at ${TI} outside ${sI.byteLength} bytes of memory`), null) : new Uint8Array(sI, TI, eI)
      }
      forEachOut(II, RI, sI, QI, TI, eI, gI) {
        if (!this.headerReadable()) return;
        const MI = this.headerView(),
          OI = MI[sI],
          lI = MI[QI];
        if (0 === lI) return;
        const AI = this.memory().buffer;
        if (OI % 4 !== 0 || OI + lI > AI.byteLength) return void this.crash(II, `${RI} of ${lI} bytes at ${OI} outside ${AI.byteLength} bytes of memory`);
        const cI = new DataView(AI, OI, lI);
        let zI = 0;
        for (; zI < lI;) {
          const sI = zI + TI,
            QI = sI <= lI ? cI.getUint32(zI + eI, !0) : -1;
          if (QI < 0 || QI > lI - sI) return void this.crash(II, `${RI} record at ${zI} overruns its ${lI} bytes`);
          if (gI(cI.getUint32(zI, !0), cI.getUint32(zI + 4, !0), new Uint8Array(AI, OI + sI, QI), zI), this.stopped) return;
          zI = sI + (0, WI.Ge)(QI)
        }
      }
      forEachEvent(II) {
        if (this.stopped || null === this.lastHeader) return;
        const RI = this.headerView(),
          sI = RI[WI.mb.EventsPtr],
          QI = RI[WI.mb.EventsLen];
        if (0 === QI) return;
        const TI = this.memory().buffer;
        if (sI % 4 !== 0 || sI + QI > TI.byteLength) return void this.crash(BI, `events of ${QI} bytes at ${sI} outside ${TI.byteLength} bytes of memory`);
        const eI = new DataView(TI, sI, QI);
        let gI = 0;
        for (; gI < QI;) {
          const RI = gI + WI.V,
            sI = RI <= QI ? eI.getUint32(gI, !0) : -1,
            TI = sI >>> 16;
          if (sI < 0 || TI > QI - RI) return void this.crash(BI, `event record at ${gI} overruns its ${QI} bytes`);
          II(65535 & sI, eI, RI, TI), gI = RI + (0, WI.Ge)(TI)
        }
      }
      crashOn(II, RI) {
        RI instanceof QI.b ? this.crash(BI, RI.message) : this.crash(II, RI)
      }
      crash(II, RI) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: II,
          error: RI,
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
        const RI = this.loadCountWords();
        return null !== RI && (II.chunksReceived = RI[WI.Jb.ChunksReceived], II.chunksCancelled = this.headerView()[WI.mb.ChunksCancelled], II.chunksStored = RI[WI.Jb.ChunksStored], II.jobsSent = RI[WI.Jb.JobsSent], II.jobsDone = RI[WI.Jb.JobsDone], II.jobsInFlight = RI[WI.Jb.JobsInFlight], II.workersLive = RI[WI.Jb.WorkersLive], II.workersRetired = RI[WI.Jb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var II, RI;
        const sI = null !== (II = null === (RI = this.loadCountWords()) || void 0 === RI ? void 0 : RI[WI.Jb.ViewQueuedPrograms]) && void 0 !== II ? II : 0;
        return 0 === sI ? null : sI - 1
      }
      readFirstViewWait(II, RI) {
        const sI = this.loadCountWords();
        return null === sI ? null : [sI[WI.Jb.FirstViewLinkMs], sI[WI.Jb.FirstViewTerrainMs], sI[WI.Jb.FirstViewHeldMs], sI[WI.Jb.FirstViewOtherMs], sI[WI.Jb.FirstViewGaps], sI[WI.Jb.FirstViewGapMs], II, RI]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const II = this.core.PX();
        if (0 === II) return null;
        const RI = this.memory().buffer;
        return RI !== this.loadCountsBuffer && (this.loadCountsBuffer = RI, this.loadCounts = new Uint32Array(RI, II, WI.Bb)), this.loadCounts
      }
      headerView() {
        const II = this.memory().buffer;
        return II !== this.headerBuffer && (this.headerBuffer = II, this.header = new Uint32Array(II, this.core.iz(), WI.kb)), this.header
      }
    }
  },
  39238: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      f: () => TI
    });
    var WI = sI(6280);
    let QI = null;

    function TI(II) {
      QI = {
        scanned: !1
      };
      try {
        return II()
      } finally {
        QI = null
      }
    }

    function eI() {
      const II = QI;
      if (null === II) return (0, WI.g)();
      const RI = (0, WI.g)(!II.scanned);
      return II.scanned = !0, RI
    }
  },
  39306: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    const WI = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39086: (II, RI, sI) => {
    function WI() {
      return sI(39088)
    }

    function QI() {
      return sI(39092)
    }

    function TI(II) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(II)
    }
    sI.d(RI, {
      d: () => TI,
      f: () => WI,
      i: () => QI
    })
  },
  38888: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI,
      d: () => OI,
      g: () => eI,
      k: () => AI
    });
    var WI = sI(38879),
      QI = sI(16);
    const TI = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function eI(II) {
      if (II instanceof WebAssembly.RuntimeError) return !0;
      const RI = II instanceof Error ? II.stack : void 0;
      return "string" === typeof RI && TI.test(RI)
    }

    function gI(II, RI, sI) {
      var QI;
      const eI = II instanceof Error ? II.name : "thrown",
        gI = (II instanceof Error && null !== (QI = II.stack) && void 0 !== QI ? QI : "").split("\n").filter((II => TI.test(II))).slice(0, 8).map((II => II.trim())),
        MI = null === RI ? "wasm memory unknown" : `wasm memory ${Math.round(RI/2**20)} MB`,
        OI = null === sI.panic ? "" : `, panic: ${(0,WI.h)(sI.panic)}`,
        lI = `${eI}: ${II instanceof Error?II.message:String(II)}`;
      return `${(0,WI.o)(sI.kind,sI.refusedBytes)} ${lI} (${MI})${OI}${gI.length>0?` | ${gI.join(" < ")}`:""}`
    }
    const MI = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function OI(II) {
      var RI;
      let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(II instanceof Error) || !MI.test(II.message)) return {};
      if (!("detached" in sI)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, QI.Y)(null === (RI = (0, QI.Q)(sI, "detached")) || void 0 === RI ? void 0 : RI.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const lI = 500;

    function AI(II) {
      let RI = "[object Object]";
      try {
        RI = String(II)
      } catch {}
      if ("[object Object]" !== RI) return RI;
      try {
        var sI, WI;
        return null !== (sI = null === (WI = JSON.stringify(II)) || void 0 === WI ? void 0 : WI.slice(0, lI)) && void 0 !== sI ? sI : RI
      } catch {
        return RI
      }
    }
  },
  39088: (II, RI, sI) => {
    II.exports = sI.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39092: (II, RI, sI) => {
    II.exports = sI.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  },
  38879: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      e: () => TI,
      h: () => MI,
      k: () => eI,
      o: () => QI
    });
    const WI = /^alloc_failed (\d+) bytes$/;

    function QI(II, RI) {
      return TI(II, RI) ? `trap=alloc_failed ${RI} bytes` : `trap=${II}`
    }

    function TI(II, RI) {
      return "unreachable" === II && RI > 0
    }

    function eI(II, RI, sI) {
      const WI = function(II) {
        return II instanceof WebAssembly.RuntimeError ? /unreachable/i.test(II.message) ? "unreachable" : /out of bounds/i.test(II.message) ? "out_of_bounds" : "runtime_error" : (II instanceof RangeError || II instanceof Error && "InternalError" === II.name) && /call stack|recursion/i.test(II.message) ? "stack_overflow" : "js_error"
      }(II);
      if ("unreachable" !== WI) return {
        kind: WI,
        panic: null,
        refusedBytes: 0
      };
      const QI = RI(),
        TI = sI();
      return {
        kind: WI,
        panic: TI > 0 ? null : QI,
        refusedBytes: TI
      }
    }
    const gI = 300;

    function MI(II) {
      return II.replace(/\s*\n\s*/g, " / ").slice(0, gI)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);