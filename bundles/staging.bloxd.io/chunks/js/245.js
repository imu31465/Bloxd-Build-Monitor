export const id = 245;
export const ids = [245];
export const modules = {
  37634: (XX, RX, CX) => {
    function fX(XX, RX, CX) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(XX, RX).getContext("2d", CX);
      const fX = document.createElement("canvas");
      return fX.width = XX, fX.height = RX, fX.getContext("2d", CX)
    }

    function aX(XX, RX) {
      return XX.getContext("2d", RX)
    }
    CX.d(RX, {
      b: () => aX,
      f: () => fX
    })
  },
  42723: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX
    });
    const fX = 1 << 20,
      aX = 1 << 21,
      nX = 1024,
      AX = 2048;

    function oX(XX, RX, CX) {
      const oX = XX + fX,
        iX = RX + nX,
        LX = CX + fX;
      return oX < 0 || oX >= aX || LX < 0 || LX >= aX || iX < 0 || iX >= AX ? -1 : (oX * aX + LX) * AX + iX
    }
  },
  42717: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX,
      g: () => AX,
      k: () => aX,
      l: () => nX,
      m: () => cX,
      q: () => LX,
      s: () => iX,
      w: () => oX
    });
    CX(4699);
    CX(42723);

    function fX(XX) {}

    function aX(XX) {}

    function nX(XX) {}

    function AX(XX) {}

    function oX(XX) {}

    function iX(XX, RX, CX) {}

    function LX(XX) {}

    function cX(XX) {}
  },
  42766: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => TX,
      g: () => GX,
      k: () => sX,
      o: () => pX,
      p: () => IX,
      q: () => MX,
      t: () => UX,
      x: () => QX,
      B: () => eX,
      C: () => bX,
      D: () => JX,
      F: () => lX,
      H: () => SX,
      K: () => mX,
      O: () => HX,
      P: () => FX,
      S: () => yX
    });
    var fX = CX(5536),
      aX = CX(42615),
      nX = (CX(42717), CX(15));
    class AX {
      constructor(XX, RX) {
        this.memory = XX, this.access = RX, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.dh = 0, this.u32 = new nX.j(0), this.f32 = new nX.f(0), this.u8 = new nX.b(0), this.dataView = new nX.h(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.dh = this.access.dh(), this.buffer = (0, nX.I)(this.memory()), this.u32 = new nX.j(this.buffer, this.ptr, this.dh >>> 2), this.f32 = new nX.f(this.buffer, this.ptr, this.dh >>> 2), this.u8 = new nX.b(this.buffer, this.ptr, this.dh), this.dataView = new nX.h(this.buffer, this.ptr, this.dh)
      }
      ensureViews() {
        (0, nX.I)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(XX) {
        return !!this.fits(XX) || (this.dropped++, !1)
      }
      fits(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const CX = RX + XX;
        return CX <= this.dh || CX <= fX.Gc && 0 !== this.access.reserve(CX) && (this.refresh(), CX <= this.dh)
      }
      consume(XX) {
        const RX = this.cursor - XX;
        RX > 0 && XX > 0 && (this.ensureViews(), this.u8.copyWithin(0, XX, this.cursor)), this.cursor = RX > 0 ? RX : 0
      }
      writeRecord(XX, RX, CX, aX, nX) {
        if (!this.room(fX.ub)) return !1;
        const AX = this.cursor >>> 2;
        return this.u32[AX] = 65535 & XX | (65535 & RX) << 16, this.f32[AX + 1] = CX, this.f32[AX + 2] = aX, this.u32[AX + 3] = nX >>> 0, this.cursor += fX.ub, !0
      }
      writeOptions(XX, RX) {
        const CX = RX.byteLength,
          aX = fX.ub + (0, fX.pe)(CX);
        if (!this.fits(aX)) return !1;
        const nX = this.cursor,
          AX = nX >>> 2;
        this.u32[AX] = fX.vb.Options, this.u32[AX + 1] = CX, this.u32[AX + 2] = 0, this.u32[AX + 3] = XX >>> 0;
        const oX = nX + fX.ub;
        return this.u8.set(RX, oX), this.u8.fill(0, oX + CX, nX + aX), this.cursor += aX, !0
      }
      writeWorkerRecord(XX, RX, CX, aX, nX, AX) {
        const oX = AX.byteLength,
          iX = fX.Md + (0, fX.pe)(oX);
        if (oX > fX.Id) return this.dropped++, !1;
        if (!this.room(iX)) return !1;
        const LX = this.cursor,
          cX = LX >>> 2;
        this.u32[cX] = XX >>> 0, this.u32[cX + 1] = 65535 & RX | (65535 & CX) << 16, this.u32[cX + 2] = aX >>> 0, this.u32[cX + 3] = nX >>> 0, this.u32[cX + 4] = oX;
        const dX = LX + fX.Md;
        return this.u8.set(AX, dX), this.u8.fill(0, dX + oX, LX + iX), this.cursor += iX, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(XX, RX) {
        return this.writeNet(fX.Yb.Frame, XX, RX)
      }
      writeOpen(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(fX.Yb.Open, XX, iX(RX))
      }
      writeClose(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(fX.Yb.Close, XX, iX(RX))
      }
      writeNet(XX, RX, CX) {
        const aX = CX.byteLength,
          nX = fX.Xb + (0, fX.pe)(aX);
        if (aX > fX.Qb) return this.dropped++, !1;
        if (!this.room(nX)) return !1;
        const AX = this.cursor;
        this.u32[AX >>> 2] = aX, this.u32[1 + (AX >>> 2)] = (0, fX.me)(XX, RX);
        const oX = AX + fX.Xb;
        return this.u8.set(CX, oX), this.u8.fill(0, oX + aX, AX + nX), this.cursor += nX, !0
      }
      xd(XX, RX, CX) {
        const aX = fX.t + (0, fX.pe)(CX);
        if (!this.room(aX)) return -1;
        const nX = this.cursor;
        this.u32[nX >>> 2] = 65535 & XX | (65535 & RX) << 16, this.u32[1 + (nX >>> 2)] = CX;
        const AX = nX + fX.t;
        return this.u8.fill(0, AX, nX + aX), this.cursor += aX, AX
      }
      growForCmd(XX) {
        return this.fits(fX.t + (0, fX.pe)(XX), 0)
      }
      writeCmd(XX, RX, CX) {
        const fX = this.xd(XX, RX, CX.byteLength);
        return !(fX < 0) && (this.u8.set(CX, fX), !0)
      }
      copyWritten(XX, RX) {
        return this.ensureViews(), this.u8.slice(XX, XX + RX)
      }
    }
    const oX = new nX.b(0);

    function iX(XX) {
      if (0 === XX) return oX;
      const RX = new nX.b(fX.Ub);
      for (let CX = 0; CX < fX.Ub; CX++) RX[CX] = XX >>> 8 * CX & 255;
      return RX
    }
    class LX {
      constructor(XX, RX) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new AX(RX, {
          ptr: () => XX.Wh(),
          dh: () => XX.WAX(),
          reserve: RX => XX.vAX(RX)
        }), this.net = new AX(RX, {
          ptr: () => XX.xAX(),
          dh: () => XX.FAX(),
          reserve: RX => XX.KAX(RX)
        }), this.worker = new AX(RX, {
          ptr: () => XX.AoX(),
          dh: () => XX.noX(),
          reserve: RX => XX.qAX(RX)
        }), this.cmd = new AX(RX, {
          ptr: () => XX.GAX(),
          dh: () => XX.hAX(),
          reserve: RX => XX.PAX(RX)
        })
      }
      reset(XX, RX, CX) {
        this.input.consume(XX), this.worker.consume(RX), this.cmd.consume(CX)
      }
    }
    var cX = CX(37566),
      dX = CX(3442),
      hX = CX(5532),
      PX = CX(42774);
    const GX = "coreFrame",
      NX = "fatalStatus",
      eX = "otherCall",
      bX = "coreRings",
      QX = "netIn",
      TX = "abi",
      uX = "netOut",
      jX = "workerOut",
      SX = "worldgenHost",
      zX = "eventWalker",
      WX = "netEvent",
      ZX = "envEvent",
      JX = "sharedTables",
      pX = "inputAction",
      BX = "frameSends",
      VX = new Set([zX, WX, ZX, BX, pX, JX]),
      MX = "wasmMemory",
      UX = "meshHost";

    function FX(XX, RX) {
      XX.forEachWorkerOut(((CX, aX, nX) => {
        if ((0, fX.ce)(CX)) try {
          var AX;
          null === (AX = RX.worldgen) || void 0 === AX || AX.take(CX, nX)
        } catch (iX) {
          XX.crash(SX, iX)
        } else try {
          var oX;
          null === (oX = RX.mesh) || void 0 === oX || oX.take(CX, aX, nX)
        } catch (iX) {
          XX.crash(UX, iX)
        }
      }))
    }
    const xX = 1048576;

    function yX(XX, RX) {
      let CX = !1;
      const fX = () => {
        CX = !1, RX()
      };
      return () => {
        !CX && XX.cursor >= xX && (CX = !0, queueMicrotask(fX))
      }
    }
    const kX = new Set([NX, eX, SX, UX]);

    function mX(XX) {
      return VX.has(XX.site) ? XX.error instanceof WebAssembly.RuntimeError || (0, aX.h)(XX.error) : !kX.has(XX.site) && XX.error instanceof Error
    }
    const vX = "events",
      KX = [],
      qX = "debugLog",
      lX = "terrainTextures",
      YX = "sunShadowTextures",
      DX = "joinWarm",
      IX = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      wX = new TextDecoder;

    function HX(XX, RX) {
      const {
        site: CX,
        error: aX,
        header: nX
      } = XX, AX = nX ? (0, fX.Zd)(nX.lastError) : "noFrame", oX = `CORE-${CX===NX?AX:CX}`, iX = null === aX || void 0 === aX ? "" : ` ${(0,cX.m)(aX)}`, LX = {
        site: CX,
        wasmBuild: RX.wasm,
        clientVersion: RX.client
      };
      return nX && (LX.status = String(nX.status), LX.lastError = AX, LX.lastErrorCode = String(nX.lastError), LX.lastErrorDetail = String(nX.lastErrorDetail), LX.errorCount = String(nX.errorCount), LX.frameIndex = String(nX.frameIndex), LX.tickIndex = String(nX.tickIndex)), {
        code: oX,
        message: `core ${CX}, last error ${AX};${iX}`,
        details: LX
      }
    }
    class sX {
      constructor(XX, RX, CX) {
        this.core = XX, this.memory = RX, this.handlers = CX, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: KX,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new LX(XX, RX)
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
      framePaces(XX) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.jAX(XX)
        } catch (RX) {
          return this.crash(GX, RX), !1
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(XX, RX) {
        var CX;
        let nX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: AX,
          net: oX,
          worker: iX,
          cmd: LX
        } = this.rings, cX = oX.cursor, dX = RX && !this.drawsHeld;
        let eX = fX.P.Fatal;
        const bX = AX.cursor,
          TX = iX.cursor,
          uX = LX.cursor;
        let jX, SX = null;
        const ZX = this.handlers.onSends;
        try {
          const RX = (dX ? fX.hb.Draws : 0) | (nX ? fX.hb.NetAll : 0) | (ZX ? fX.hb.StopForSends : 0);
          eX = (0, PX.e)((() => {
            let CX = this.core.frame(XX, bX, oX.cursor, TX, RX, uX);
            for (; CX === fX.sd && ZX;) {
              var aX;
              if (jX ??= null === (aX = this.gameHost) || void 0 === aX ? void 0 : aX.takeFault(), void 0 === jX && !this.takeSends(ZX)) return fX.P.Fatal;
              CX = this.core.cb()
            }
            return CX
          }))
        } catch (DX) {
          SX = {
            error: DX
          }
        }
        jX ??= null === (CX = this.gameHost) || void 0 === CX ? void 0 : CX.takeFault();
        const JX = this.stopped || null !== SX || void 0 !== jX;
        this.rings.reset(JX ? AX.cursor : bX, JX ? iX.cursor : TX, JX ? LX.cursor : uX);
        const pX = null === SX && void 0 === jX,
          BX = pX && !this.stopped && eX === fX.P.Fatal && 0 === this.core.EP(),
          VX = pX && !BX ? this.headerView() : null,
          MX = BX ? {
            ...null !== (UX = this.lastHeader) && void 0 !== UX ? UX : (0, fX.qe)(new Uint32Array(fX.kb)),
            status: fX.P.Fatal,
            lastError: fX.L.CoreBusy,
            lastErrorDetail: 0
          } : null === VX ? null : (0, fX.qe)(VX);
        var UX;
        null !== MX && (this.lastHeader = MX);
        const FX = null !== MX && eX !== fX.P.Fatal,
          xX = FX && null !== VX ? VX[fX.lb.NetInKept] : 0,
          yX = FX && xX <= cX && xX % 4 === 0 ? xX : null;
        var kX, mX;
        null !== MX && null !== yX && eX === fX.P.Errors && (null === (kX = (mX = this.handlers).onErrors) || void 0 === kX || kX.call(mX, MX));
        const vX = null === yX ? KX : this.readEvents(cX);
        if (oX.consume(cX - (null !== yX && void 0 !== yX ? yX : 0)), this.netKept = null !== yX && void 0 !== yX ? yX : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== SX) return this.crash(GX, void 0 === jX || jX instanceof aX.b ? SX.error : jX), !1;
        if (void 0 !== jX || null === MX) return this.crashOn(GX, jX), !1;
        if (BX) return this.crash(NX, null), !1;
        const qX = this.headerView()[fX.lb.FrameDraw];
        if (this.lastFrameKind = (0, hX.i)(dX, qX), eX === fX.P.Fatal) return this.crash(NX, null), !1;
        if (null === yX) return this.crash(QX, `the core kept ${xX} of ${cX} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const XX = this.frameEvents,
            RX = this.headerView();
          XX.ptr = RX[fX.lb.EventsPtr], XX.len = RX[fX.lb.EventsLen], XX.net = vX, XX.kind = this.lastFrameKind;
          try {
            this.eventWalker(XX)
          } catch (DX) {
            return this.crashOn(zX, DX), !1
          }
          return this.handEnvEvents()
        }
        for (const fX of vX) {
          if (this.stopped) return !1;
          try {
            var lX, YX;
            null === (lX = (YX = this.handlers).onNetEvent) || void 0 === lX || lX.call(YX, fX)
          } catch (DX) {
            return this.crashOn(WX, DX), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const nX of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var XX, RX;
            null === (XX = (RX = this.handlers).onReconnectGrace) || void 0 === XX || XX.call(RX, nX)
          } catch (aX) {
            return this.crashOn(WX, aX), !1
          }
        }
        for (const nX of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var CX, fX;
            null === (CX = (fX = this.handlers).onEnvEvent) || void 0 === CX || CX.call(fX, nX)
          } catch (aX) {
            return this.crashOn(ZX, aX), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(XX) {
        this.eventWalker = XX
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: XX
        } = this.rings;
        try {
          const RX = this.unsentUiPrefs;
          RX && XX.writeRecord(fX.vb.UiPrefs, 0, RX.nametagCutDistance, 0, (0, fX.se)(RX)) && (this.unsentUiPrefs = null);
          const CX = this.unsentEnvPrefs;
          CX && XX.writeRecord(fX.vb.EnvPrefs, (0, fX.be)(CX), CX.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const aX = this.unsentLookPrefs;
          aX && XX.writeRecord(fX.vb.Sensitivity, 0, aX.mouse, aX.touch, (0, dX.k)(aX.fovPercent)) && (this.unsentLookPrefs = null);
          let nX = 0;
          for (const {
              aux: fX,
              payload: AX
            }
            of this.unsentOptions) {
            if (!XX.writeOptions(fX, AX)) {
              if (XX.cursor > 0) break;
              this.optionsDropped++
            }
            nX++
          }
          nX > 0 && this.unsentOptions.splice(0, nX)
        } catch (RX) {
          return this.crash(bX, RX), !1
        }
        return !0
      }
      setHoldDraws(XX) {
        this.drawsHeld = XX
      }
      setUiPrefs(XX) {
        this.unsentUiPrefs = {
          ...XX
        }
      }
      setEnvPrefs(XX) {
        this.unsentEnvPrefs = {
          ...XX
        }
      }
      setLookPrefs(XX) {
        this.unsentLookPrefs = {
          ...XX
        }
      }
      queueOptions(XX, RX) {
        return !this.isStopped && (RX.byteLength > fX.ac.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: XX,
          payload: RX
        }), !0))
      }
      setChunkCap(XX) {
        return this.callCore("setChunkCap", null, (RX => RX.HAX(XX)))
      }
      shedMemory(XX) {
        const RX = this.callCore("shedMemory", null, (RX => RX.rAX(XX)));
        return 0 === RX ? null : RX
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (XX => {
          XX.mAX()
        }))
      }
      addDistanceInUse() {
        const XX = this.callCore("addDistanceInUse", null, (XX => XX.AAX()));
        return 0 === XX ? null : XX
      }
      setChunkAddDistance(XX, RX) {
        return this.callCore("setChunkAddDistance", !1, (CX => CX.wAX(XX, RX)))
      }
      setGameHost(XX) {
        return this.callCore("setGameHost", !1, (RX => (RX.uAX(XX), this.gameHost = XX, !0)))
      }
      setAntiCheatProbes(XX) {
        return this.callCore("setAntiCheatProbes", !1, (RX => RX.DAX(XX)))
      }
      setAmbientOcclusion(XX) {
        this.callCore("setAmbientOcclusion", void 0, (RX => {
          RX.YAX(XX)
        }))
      }
      setPoseLod(XX) {
        this.callCore("setPoseLod", void 0, (RX => {
          RX.OAX(XX)
        }))
      }
      setDebugLog(XX, RX) {
        this.callCore(qX, void 0, (CX => {
          CX.nb(XX, RX)
        }))
      }
      takeDebugLog(XX) {
        return this.callCore(qX, [], (RX => RX.Ab(XX)))
      }
      setTextureLayers(XX) {
        return this.callCore("setTextureLayers", !1, (RX => RX.tAX(XX)))
      }
      setBlockColours(XX) {
        let {
          blocks: RX,
          counts: CX,
          values: fX
        } = XX;
        return this.callCore("setBlockColours", !1, (XX => XX.cfX(RX, CX, fX)))
      }
      terrainTextureNames() {
        return this.callCore(lX, [], (XX => XX.aoX()))
      }
      setTerrainTextures(XX, RX, CX, fX) {
        return this.callCore(lX, !1, (aX => aX.EAX(XX, CX, RX, fX)))
      }
      setShaderPack(XX, RX, CX, fX, aX, nX) {
        return this.callCore("setShaderPack", !1, (AX => {
          var oX, iX;
          return null !== (oX = null === (iX = AX.QfX) || void 0 === iX ? void 0 : iX.call(AX, XX, RX, CX, fX, aX, nX)) && void 0 !== oX && oX
        }))
      }
      warmBeforeJoin(XX, RX) {
        this.callCore(DX, void 0, (CX => {
          var fX;
          null === (fX = CX.TAX) || void 0 === fX || fX.call(CX, XX, RX)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(DX, null, (XX => {
          var RX, CX;
          return null !== (RX = null === (CX = XX.hfX) || void 0 === CX ? void 0 : CX.call(XX)) && void 0 !== RX ? RX : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(YX, null, (XX => {
          var RX, CX;
          return null !== (RX = null === (CX = XX.XoX) || void 0 === CX ? void 0 : CX.call(XX)) && void 0 !== RX ? RX : null
        }))
      }
      setSunShadowTexture(XX, RX, CX, fX, aX) {
        this.callCore(YX, void 0, (nX => {
          var AX;
          null === (AX = nX.gAX) || void 0 === AX || AX.call(nX, XX, RX, CX, fX, aX)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(YX, [], (XX => {
          var RX, CX;
          return null !== (RX = null === (CX = XX.CoX) || void 0 === CX ? void 0 : CX.call(XX)) && void 0 !== RX ? RX : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(YX, null, (XX => {
          var RX, CX;
          return null !== (RX = null === (CX = XX.RoX) || void 0 === CX ? void 0 : CX.call(XX)) && void 0 !== RX ? RX : null
        }))
      }
      callCore(XX, RX, CX) {
        if (this.stopped) return RX;
        try {
          return CX(this.core)
        } catch (fX) {
          return this.crash(XX, fX), RX
        }
      }
      readEvents(XX) {
        this.netOffsets.length = 0;
        const RX = this.headerView(),
          CX = RX[fX.lb.EventsPtr],
          aX = RX[fX.lb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === aX) return KX;
        const nX = [],
          AX = this.memory().buffer;
        if (CX % 4 !== 0 || CX + aX > AX.byteLength) return this.crash(vX, `events of ${aX} bytes at ${CX} outside ${AX.byteLength} bytes of memory`), KX;
        const oX = new DataView(AX, CX, aX),
          iX = this.rings.net,
          LX = (RX, CX) => RX + CX <= XX ? iX.copyWritten(RX, CX) : null;
        let cX = 0;
        for (; cX < aX;) {
          const XX = cX + fX.ab,
            RX = XX <= aX ? oX.getUint32(cX, !0) : -1,
            iX = RX >>> 16;
          if (RX < 0 || iX > aX - XX) return this.crash(vX, `event record at ${cX} overruns its ${aX} bytes`), KX;
          const pX = 65535 & RX,
            BX = RX => oX.getUint32(XX + 4 * RX, !0);
          if (pX === fX.bb.RawMessage) {
            const XX = iX >= fX.Jc.BYTES ? 65535 & BX(1) : -1,
              RX = XX === fX.Jc.STRING_TYPE,
              CX = iX === (RX ? fX.Jc.STRING_TYPE_BYTES : fX.Jc.BYTES) ? LX(BX(2), BX(3)) : null,
              aX = RX && CX ? LX(BX(4), BX(5)) : null;
            if (!CX || RX && !aX) return this.crash(vX, `RawMessage at ${cX} of ${iX} bytes names bytes outside net-in`), KX;
            this.netOffsets.push(cX), nX.push({
              type: "message",
              conn: BX(0),
              bA: XX,
              payloadKind: BX(1) >>> 16,
              payload: CX,
              stringType: aX ? wX.decode(aX) : null
            })
          } else if (pX === fX.bb.CoreErrors) {
            var dX, hX;
            const XX = iX >= 4 ? BX(0) : -1;
            if (XX < 0 || XX > fX.J.PAIRS_MAX || iX !== 4 * (fX.J.FIXED_WORDS + fX.J.PAIR_WORDS * XX)) return this.crash(vX, `CoreErrors at ${cX} of ${iX} bytes`), KX;
            const RX = [];
            for (let CX = 0; CX < XX; CX++) RX.push({
              code: BX(1 + 2 * CX),
              detail: BX(2 + 2 * CX)
            });
            null === (dX = (hX = this.handlers).onCoreErrors) || void 0 === dX || dX.call(hX, RX, BX(1 + 2 * XX))
          } else if (pX === fX.bb.RenderReload) {
            var PX, GX;
            if (iX !== fX.Zc.BYTES) return this.crash(vX, `RenderReload at ${cX} of ${iX} bytes`), KX;
            null === (PX = (GX = this.handlers).onRenderReload) || void 0 === PX || PX.call(GX, BX(0), BX(1), BX(2))
          } else if (pX === fX.bb.JoinPreloadEnded) {
            var NX, eX;
            if (iX !== fX.xb.BYTES) return this.crash(vX, `JoinPreloadEnded at ${cX} of ${iX} bytes`), KX;
            null === (NX = (eX = this.handlers).onJoinPreloadEnded) || void 0 === NX || NX.call(eX, {
              chunks: BX(fX.xb.CHUNKS),
              bytes: BX(fX.xb.BYTES_HELD),
              asked: BX(fX.xb.ASKED),
              replaced: BX(fX.xb.REPLACED),
              dropped: BX(fX.xb.DROPPED)
            })
          } else if (pX === fX.bb.Images) {
            var bX, QX;
            null === (bX = (QX = this.handlers).onImages) || void 0 === bX || bX.call(QX, new Uint8Array(AX.slice(CX + XX, CX + XX + iX)))
          } else if (pX === fX.bb.ModelRequests)
            for (let CX = 0; CX < iX >>> 2; CX++) {
              var TX, uX;
              null === (TX = (uX = this.handlers).onModelRequest) || void 0 === TX || TX.call(uX, BX(CX))
            } else if (pX === fX.bb.ModelTaken) {
              var jX, SX;
              if (iX < 4) return this.crash(vX, `ModelTaken at ${cX} of ${iX} bytes`), KX;
              const XX = new Uint32Array((iX >>> 2) - 1);
              for (let RX = 0; RX < XX.length; RX++) XX[RX] = BX(1 + RX);
              null === (jX = (SX = this.handlers).onModelTaken) || void 0 === jX || jX.call(SX, BX(0), XX)
            } else if (pX === fX.bb.TerrainTexturesWanted) {
            var zX, WX;
            if (0 !== iX) return this.crash(vX, `TerrainTexturesWanted at ${cX} of ${iX} bytes`), KX;
            null === (zX = (WX = this.handlers).onTerrainTexturesWanted) || void 0 === zX || zX.call(WX)
          } else if (pX === fX.bb.KeepAliveDue) {
            var ZX, JX;
            if (iX > fX.Bb) return this.crash(vX, `KeepAliveDue at ${cX} of ${iX} bytes`), KX;
            null === (ZX = (JX = this.handlers).onKeepAlive) || void 0 === ZX || ZX.call(JX, new Uint8Array(AX, CX + XX, iX).slice())
          } else if (pX === fX.bb.ConnectionState) {
            if (iX !== fX.v) return this.crash(vX, `ConnectionState at ${cX} of ${iX} bytes`), KX;
            this.netOffsets.push(cX), nX.push({
              type: "connection",
              conn: BX(0),
              phase: BX(1),
              code: 0 | BX(2)
            })
          } else if (pX === fX.bb.EnvLighting || pX === fX.bb.SkyImages) {
            if (iX !== (pX === fX.bb.EnvLighting ? fX.Y : fX.wd)) return this.crash(vX, `event ${pX} at ${cX} of ${iX} bytes`), KX;
            this.envEvents.push({
              kind: pX,
              payload: new Uint8Array(AX.slice(CX + XX, CX + XX + iX))
            })
          } else if (pX === fX.bb.ReconnectGrace) {
            if (iX !== fX.mc) return this.crash(vX, `ReconnectGrace at ${cX} of ${iX} bytes`), KX;
            const XX = BX(2);
            this.graceEvents.push({
              conn: BX(0),
              graceMs: BX(1),
              sessionBased: 0 !== (XX & fX.Mc.SessionBased),
              replayOffer: 0 !== (XX & fX.Mc.ReplayOffer)
            })
          }
          cX = XX + (0, fX.pe)(iX)
        }
        return nX
      }
      takeSends(XX) {
        this.atSendsStop = !0;
        try {
          XX()
        } catch (RX) {
          this.crashOn(BX, RX)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(XX) {
        this.forEachOut(uX, "net-out", fX.lb.NetOutPtr, fX.lb.NetOutLen, fX.Xb, 0, ((RX, CX, aX, nX) => {
          const AX = (0, fX.je)(CX);
          AX === fX.Yb.Frame ? XX((0, fX.fe)(CX), aX) : this.crash(uX, `net-out record at ${nX} is kind ${AX}, not a frame`)
        }))
      }
      forEachWorkerOut(XX) {
        this.forEachOut(jX, "worker-out", fX.lb.WorkerOutPtr, fX.lb.WorkerOutLen, fX.Hd, 4, ((RX, CX, aX, nX) => {
          const AX = 255 & RX,
            oX = AX === fX.Td.Init ? this.initOf(aX, nX) : aX;
          null !== oX && XX(AX, RX >>> 8 & 16777215, oX)
        }))
      }
      initOf(XX, RX) {
        const CX = this.memory().buffer;
        if (XX.byteLength !== fX.nb) return this.crash(jX, `worker-out Init record at ${RX} is ${XX.byteLength} bytes, not a view`), null;
        const aX = new DataView(XX.buffer, XX.byteOffset, fX.nb),
          nX = aX.getUint32(0, !0),
          AX = aX.getUint32(4, !0);
        return nX + AX > CX.byteLength ? (this.crash(jX, `worker-out Init record at ${RX} names ${AX} bytes at ${nX} outside ${CX.byteLength} bytes of memory`), null) : new Uint8Array(CX, nX, AX)
      }
      forEachOut(XX, RX, CX, aX, nX, AX, oX) {
        if (!this.headerReadable()) return;
        const iX = this.headerView(),
          LX = iX[CX],
          cX = iX[aX];
        if (0 === cX) return;
        const dX = this.memory().buffer;
        if (LX % 4 !== 0 || LX + cX > dX.byteLength) return void this.crash(XX, `${RX} of ${cX} bytes at ${LX} outside ${dX.byteLength} bytes of memory`);
        const hX = new DataView(dX, LX, cX);
        let PX = 0;
        for (; PX < cX;) {
          const CX = PX + nX,
            aX = CX <= cX ? hX.getUint32(PX + AX, !0) : -1;
          if (aX < 0 || aX > cX - CX) return void this.crash(XX, `${RX} record at ${PX} overruns its ${cX} bytes`);
          if (oX(hX.getUint32(PX, !0), hX.getUint32(PX + 4, !0), new Uint8Array(dX, LX + CX, aX), PX), this.stopped) return;
          PX = CX + (0, fX.pe)(aX)
        }
      }
      forEachEvent(XX) {
        if (this.stopped || null === this.lastHeader) return;
        const RX = this.headerView(),
          CX = RX[fX.lb.EventsPtr],
          aX = RX[fX.lb.EventsLen];
        if (0 === aX) return;
        const nX = this.memory().buffer;
        if (CX % 4 !== 0 || CX + aX > nX.byteLength) return void this.crash(vX, `events of ${aX} bytes at ${CX} outside ${nX.byteLength} bytes of memory`);
        const AX = new DataView(nX, CX, aX);
        let oX = 0;
        for (; oX < aX;) {
          const RX = oX + fX.ab,
            CX = RX <= aX ? AX.getUint32(oX, !0) : -1,
            nX = CX >>> 16;
          if (CX < 0 || nX > aX - RX) return void this.crash(vX, `event record at ${oX} overruns its ${aX} bytes`);
          XX(65535 & CX, AX, RX, nX), oX = RX + (0, fX.pe)(nX)
        }
      }
      crashOn(XX, RX) {
        RX instanceof aX.b ? this.crash(vX, RX.message) : this.crash(XX, RX)
      }
      crash(XX, RX) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: XX,
          error: RX,
          header: this.lastHeader
        }))
      }
      headerWord(XX) {
        return this.headerReadable() ? this.headerView()[XX] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(XX) {
        const RX = this.loadCountWords();
        return null !== RX && (XX.chunksReceived = RX[fX.Jb.ChunksReceived], XX.chunksCancelled = this.headerView()[fX.lb.ChunksCancelled], XX.chunksStored = RX[fX.Jb.ChunksStored], XX.jobsSent = RX[fX.Jb.JobsSent], XX.jobsDone = RX[fX.Jb.JobsDone], XX.jobsInFlight = RX[fX.Jb.JobsInFlight], XX.workersLive = RX[fX.Jb.WorkersLive], XX.workersRetired = RX[fX.Jb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var XX, RX;
        const CX = null !== (XX = null === (RX = this.loadCountWords()) || void 0 === RX ? void 0 : RX[fX.Jb.ViewQueuedPrograms]) && void 0 !== XX ? XX : 0;
        return 0 === CX ? null : CX - 1
      }
      readFirstViewWait(XX, RX) {
        const CX = this.loadCountWords();
        return null === CX ? null : [CX[fX.Jb.FirstViewLinkMs], CX[fX.Jb.FirstViewTerrainMs], CX[fX.Jb.FirstViewHeldMs], CX[fX.Jb.FirstViewOtherMs], CX[fX.Jb.FirstViewGaps], CX[fX.Jb.FirstViewGapMs], XX, RX]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const XX = this.core.ab();
        if (0 === XX) return null;
        const RX = this.memory().buffer;
        return RX !== this.loadCountsBuffer && (this.loadCountsBuffer = RX, this.loadCounts = new Uint32Array(RX, XX, fX.Eb)), this.loadCounts
      }
      headerView() {
        const XX = this.memory().buffer;
        return XX !== this.headerBuffer && (this.headerBuffer = XX, this.header = new Uint32Array(XX, this.core.EP(), fX.kb)), this.header
      }
    }
  },
  42774: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      e: () => nX
    });
    var fX = CX(5438);
    let aX = null;

    function nX(XX) {
      aX = {
        scanned: !1
      };
      try {
        return XX()
      } finally {
        aX = null
      }
    }

    function AX() {
      const XX = aX;
      if (null === XX) return (0, fX.f)();
      const RX = (0, fX.f)(!XX.scanned);
      return XX.scanned = !0, RX
    }
  },
  42857: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    const fX = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  37743: (XX, RX, CX) => {
    function fX() {
      return CX(37745)
    }

    function aX() {
      return CX(37754)
    }

    function nX(XX) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(XX)
    }
    CX.d(RX, {
      c: () => nX,
      g: () => fX,
      h: () => aX
    })
  },
  37745: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  37754: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);