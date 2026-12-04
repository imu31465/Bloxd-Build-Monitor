export const id = 266;
export const ids = [266];
export const modules = {
  38813: (FF, cF, IF) => {
    function KF(FF, cF, IF) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(FF, cF).getContext("2d", IF);
      const KF = document.createElement("canvas");
      return KF.width = FF, KF.height = cF, KF.getContext("2d", IF)
    }

    function sF(FF, cF) {
      return FF.getContext("2d", cF)
    }
    IF.d(cF, {
      e: () => sF,
      g: () => KF
    })
  },
  39062: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF
    });
    const KF = 1 << 20,
      sF = 1 << 21,
      AF = 1024,
      uF = 2048;

    function iF(FF, cF, IF) {
      const iF = FF + KF,
        bF = cF + AF,
        oF = IF + KF;
      return iF < 0 || iF >= sF || oF < 0 || oF >= sF || bF < 0 || bF >= uF ? -1 : (iF * sF + oF) * uF + bF
    }
  },
  39059: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      e: () => uF,
      h: () => sF,
      k: () => AF,
      l: () => rF,
      p: () => oF,
      s: () => bF,
      w: () => iF
    });
    IF(4439);
    IF(39062);

    function KF(FF) {}

    function sF(FF) {}

    function AF(FF) {}

    function uF(FF) {}

    function iF(FF) {}

    function bF(FF, cF, IF) {}

    function oF(FF) {}

    function rF(FF) {}
  },
  39051: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => RF,
      g: () => BF,
      i: () => EF,
      m: () => xF,
      n: () => jF,
      p: () => PF,
      s: () => TF,
      u: () => tF,
      y: () => SF,
      z: () => VF,
      C: () => CF,
      F: () => mF,
      J: () => MF,
      K: () => HF,
      O: () => wF,
      R: () => dF,
      T: () => yF
    });
    var KF = IF(6506),
      sF = IF(39055),
      AF = (IF(39059), IF(13));
    class uF {
      constructor(FF, cF) {
        this.memory = FF, this.access = cF, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new AF.j(0), this.f32 = new AF.h(0), this.u8 = new AF.d(0), this.dataView = new AF.i(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, AF.K)(this.memory()), this.u32 = new AF.j(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new AF.h(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new AF.d(this.buffer, this.ptr, this.capacity), this.dataView = new AF.i(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, AF.K)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(FF) {
        return !!this.fits(FF) || (this.dropped++, !1)
      }
      fits(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const IF = cF + FF;
        return IF <= this.capacity || IF <= KF.yc && 0 !== this.access.reserve(IF) && (this.refresh(), IF <= this.capacity)
      }
      consume(FF) {
        const cF = this.cursor - FF;
        cF > 0 && FF > 0 && (this.ensureViews(), this.u8.copyWithin(0, FF, this.cursor)), this.cursor = cF > 0 ? cF : 0
      }
      writeRecord(FF, cF, IF, sF, AF) {
        if (!this.room(KF.ub)) return !1;
        const uF = this.cursor >>> 2;
        return this.u32[uF] = 65535 & FF | (65535 & cF) << 16, this.f32[uF + 1] = IF, this.f32[uF + 2] = sF, this.u32[uF + 3] = AF >>> 0, this.cursor += KF.ub, !0
      }
      writeOptions(FF, cF) {
        const IF = cF.byteLength,
          sF = KF.ub + (0, KF.oe)(IF);
        if (!this.fits(sF)) return !1;
        const AF = this.cursor,
          uF = AF >>> 2;
        this.u32[uF] = KF.vb.Options, this.u32[uF + 1] = IF, this.u32[uF + 2] = 0, this.u32[uF + 3] = FF >>> 0;
        const iF = AF + KF.ub;
        return this.u8.set(cF, iF), this.u8.fill(0, iF + IF, AF + sF), this.cursor += sF, !0
      }
      writeWorkerRecord(FF, cF, IF, sF, AF, uF) {
        const iF = uF.byteLength,
          bF = KF.Gd + (0, KF.oe)(iF);
        if (iF > KF.Cd) return this.dropped++, !1;
        if (!this.room(bF)) return !1;
        const oF = this.cursor,
          rF = oF >>> 2;
        this.u32[rF] = FF >>> 0, this.u32[rF + 1] = 65535 & cF | (65535 & IF) << 16, this.u32[rF + 2] = sF >>> 0, this.u32[rF + 3] = AF >>> 0, this.u32[rF + 4] = iF;
        const GF = oF + KF.Gd;
        return this.u8.set(uF, GF), this.u8.fill(0, GF + iF, oF + bF), this.cursor += bF, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(FF, cF) {
        return this.writeNet(KF.Yb.Frame, FF, cF)
      }
      writeOpen(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(KF.Yb.Open, FF, bF(cF))
      }
      writeClose(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(KF.Yb.Close, FF, bF(cF))
      }
      writeNet(FF, cF, IF) {
        const sF = IF.byteLength,
          AF = KF.Xb + (0, KF.oe)(sF);
        if (sF > KF.Tb) return this.dropped++, !1;
        if (!this.room(AF)) return !1;
        const uF = this.cursor;
        this.u32[uF >>> 2] = sF, this.u32[1 + (uF >>> 2)] = (0, KF.ke)(FF, cF);
        const iF = uF + KF.Xb;
        return this.u8.set(IF, iF), this.u8.fill(0, iF + sF, uF + AF), this.cursor += AF, !0
      }
      TG(FF, cF, IF) {
        const sF = KF.r + (0, KF.oe)(IF);
        if (!this.room(sF)) return -1;
        const AF = this.cursor;
        this.u32[AF >>> 2] = 65535 & FF | (65535 & cF) << 16, this.u32[1 + (AF >>> 2)] = IF;
        const uF = AF + KF.r;
        return this.u8.fill(0, uF, AF + sF), this.cursor += sF, uF
      }
      growForCmd(FF) {
        return this.fits(KF.r + (0, KF.oe)(FF), 0)
      }
      writeCmd(FF, cF, IF) {
        const KF = this.TG(FF, cF, IF.byteLength);
        return !(KF < 0) && (this.u8.set(IF, KF), !0)
      }
      copyWritten(FF, cF) {
        return this.ensureViews(), this.u8.slice(FF, FF + cF)
      }
    }
    const iF = new AF.d(0);

    function bF(FF) {
      if (0 === FF) return iF;
      const cF = new AF.d(KF.Wb);
      for (let IF = 0; IF < KF.Wb; IF++) cF[IF] = FF >>> 8 * IF & 255;
      return cF
    }
    class oF {
      constructor(FF, cF) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new uF(cF, {
          ptr: () => FF.Lk(),
          capacity: () => FF.riF(),
          reserve: cF => FF.TiF(cF)
        }), this.net = new uF(cF, {
          ptr: () => FF.tiF(),
          capacity: () => FF.ViF(),
          reserve: cF => FF.diF(cF)
        }), this.worker = new uF(cF, {
          ptr: () => FF.obF(),
          capacity: () => FF.bbF(),
          reserve: cF => FF.XiF(cF)
        }), this.cmd = new uF(cF, {
          ptr: () => FF.ZuF(),
          capacity: () => FF.muF(),
          reserve: cF => FF.nuF(cF)
        })
      }
      reset(FF, cF, IF) {
        this.input.consume(FF), this.worker.consume(cF), this.cmd.consume(IF)
      }
    }
    var rF = IF(4615),
      GF = IF(38748),
      kF = IF(3740),
      QF = IF(6499),
      YF = IF(39067);
    const zF = 1 << 24,
      BF = "coreFrame",
      JF = "fatalStatus",
      SF = "otherCall",
      VF = "coreRings",
      tF = "netIn",
      RF = "abi",
      pF = "netOut",
      fF = "workerOut",
      MF = "worldgenHost",
      eF = "eventWalker",
      DF = "netEvent",
      LF = "envEvent",
      CF = "sharedTables",
      xF = "inputAction",
      aF = "frameSends",
      qF = new Set([eF, DF, LF, aF, xF, CF]),
      PF = "wasmMemory",
      TF = "meshHost";

    function dF(FF, cF) {
      FF.forEachWorkerOut(((IF, sF, AF) => {
        if ((0, KF.be)(IF)) try {
          var uF;
          null === (uF = cF.worldgen) || void 0 === uF || uF.take(IF, AF)
        } catch (bF) {
          FF.crash(MF, bF)
        } else try {
          var iF;
          null === (iF = cF.mesh) || void 0 === iF || iF.take(IF, sF, AF)
        } catch (bF) {
          FF.crash(TF, bF)
        }
      }))
    }
    const XF = 1048576;

    function yF(FF, cF) {
      let IF = !1;
      const KF = () => {
        IF = !1, cF()
      };
      return () => {
        !IF && FF.cursor >= XF && (IF = !0, queueMicrotask(KF))
      }
    }
    const lF = new Set([JF, SF, MF, TF]);

    function HF(FF) {
      return qF.has(FF.site) ? FF.error instanceof WebAssembly.RuntimeError || (0, sF.i)(FF.error) : !lF.has(FF.site) && FF.error instanceof Error
    }
    const OF = "events",
      UF = [],
      hF = "debugLog",
      mF = "terrainTextures",
      nF = "sunShadowTextures",
      ZF = "joinWarm",
      jF = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      NF = new TextDecoder;

    function wF(FF, cF) {
      const {
        site: IF,
        error: sF,
        header: AF
      } = FF, uF = AF ? (0, KF.Yd)(AF.lastError) : "noFrame", iF = `CORE-${IF===JF?uF:IF}`, bF = null === sF || void 0 === sF ? "" : ` ${(0,GF.n)(sF)}`, oF = {
        site: IF,
        wasmBuild: cF.wasm,
        clientVersion: cF.client
      };
      return AF && (oF.status = String(AF.status), oF.lastError = uF, oF.lastErrorCode = String(AF.lastError), oF.lastErrorDetail = String(AF.lastErrorDetail), oF.errorCount = String(AF.errorCount), oF.frameIndex = String(AF.frameIndex), oF.tickIndex = String(AF.tickIndex)), {
        code: iF,
        message: `core ${IF}, last error ${uF};${bF}`,
        details: oF
      }
    }
    class EF {
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = FF, this.memory = cF, this.handlers = IF, this.webGpu = KF, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: UF,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new oF(FF, cF)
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
      framePaces(FF) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.iiF(FF)
        } catch (cF) {
          return this.crash(BF, cF), !1
        }
      }
      renderMid(FF) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return KF.Lb.Refused;
        try {
          return this.core.GJ(FF, this.rings.input.cursor)
        } catch (cF) {
          return this.crash(BF, cF), KF.Lb.Refused
        }
      }
      midRefusal(FF) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.SiF) return zF;
        try {
          return this.core.SiF(FF)
        } catch (cF) {
          return this.crash(BF, cF), zF
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(FF, cF) {
        var IF;
        let AF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: uF,
          net: iF,
          worker: bF,
          cmd: oF
        } = this.rings, rF = iF.cursor, GF = cF && !this.drawsHeld;
        let kF = KF.N.Fatal;
        const zF = uF.cursor,
          SF = bF.cursor,
          VF = oF.cursor;
        let RF, pF = null;
        const fF = this.handlers.onSends;
        try {
          const cF = (GF ? KF.hb.Draws : 0) | (AF ? KF.hb.NetAll : 0) | (fF ? KF.hb.StopForSends : 0);
          kF = (0, YF.i)((() => {
            let IF = this.core.frame(FF, zF, iF.cursor, SF, cF, VF);
            for (; IF === KF.dd && fF;) {
              var sF;
              if (RF ??= null === (sF = this.gameHost) || void 0 === sF ? void 0 : sF.takeFault(), void 0 === RF && !this.takeSends(fF)) return KF.N.Fatal;
              IF = this.core.tJ()
            }
            return IF
          }))
        } catch (mF) {
          pF = {
            error: mF
          }
        }
        RF ??= null === (IF = this.gameHost) || void 0 === IF ? void 0 : IF.takeFault();
        const MF = this.stopped || null !== pF || void 0 !== RF;
        this.rings.reset(MF ? uF.cursor : zF, MF ? bF.cursor : SF, MF ? oF.cursor : VF);
        const LF = null === pF && void 0 === RF,
          CF = LF && !this.stopped && kF === KF.N.Fatal && 0 === this.core.WQ(),
          xF = LF && !CF ? this.headerView() : null,
          aF = CF ? {
            ...null !== (qF = this.lastHeader) && void 0 !== qF ? qF : (0, KF.re)(new Uint32Array(KF.nb)),
            status: KF.N.Fatal,
            lastError: KF.L.CoreBusy,
            lastErrorDetail: 0
          } : null === xF ? null : (0, KF.re)(xF);
        var qF;
        null !== aF && (this.lastHeader = aF);
        const PF = null !== aF && kF !== KF.N.Fatal,
          TF = PF && null !== xF ? xF[KF.ob.NetInKept] : 0,
          dF = PF && TF <= rF && TF % 4 === 0 ? TF : null;
        var XF, yF;
        null !== aF && null !== dF && kF === KF.N.Errors && (null === (XF = (yF = this.handlers).onErrors) || void 0 === XF || XF.call(yF, aF));
        const lF = null === dF ? UF : this.readEvents(rF);
        if (iF.consume(rF - (null !== dF && void 0 !== dF ? dF : 0)), this.netKept = null !== dF && void 0 !== dF ? dF : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== pF) return this.crash(BF, void 0 === RF || RF instanceof sF.c ? pF.error : RF), !1;
        if (void 0 !== RF || null === aF) return this.crashOn(BF, RF), !1;
        if (CF) return this.crash(JF, null), !1;
        const HF = this.headerView()[KF.ob.FrameDraw];
        if (this.lastFrameKind = (0, QF.c)(GF, HF), kF === KF.N.Fatal) return this.crash(JF, null), !1;
        if (null === dF) return this.crash(tF, `the core kept ${TF} of ${rF} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const FF = this.frameEvents,
            cF = this.headerView();
          FF.ptr = cF[KF.ob.EventsPtr], FF.len = cF[KF.ob.EventsLen], FF.net = lF, FF.kind = this.lastFrameKind;
          try {
            this.eventWalker(FF)
          } catch (mF) {
            return this.crashOn(eF, mF), !1
          }
          return this.handEnvEvents()
        }
        for (const KF of lF) {
          if (this.stopped) return !1;
          try {
            var OF, hF;
            null === (OF = (hF = this.handlers).onNetEvent) || void 0 === OF || OF.call(hF, KF)
          } catch (mF) {
            return this.crashOn(DF, mF), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const AF of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var FF, cF;
            null === (FF = (cF = this.handlers).onReconnectGrace) || void 0 === FF || FF.call(cF, AF)
          } catch (sF) {
            return this.crashOn(DF, sF), !1
          }
        }
        for (const AF of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var IF, KF;
            null === (IF = (KF = this.handlers).onEnvEvent) || void 0 === IF || IF.call(KF, AF)
          } catch (sF) {
            return this.crashOn(LF, sF), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(FF) {
        this.eventWalker = FF
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: FF
        } = this.rings;
        try {
          const cF = this.unsentUiPrefs;
          cF && FF.writeRecord(KF.vb.UiPrefs, 0, cF.nametagCutDistance, 0, (0, KF.ve)(cF)) && (this.unsentUiPrefs = null);
          const IF = this.unsentEnvPrefs;
          IF && FF.writeRecord(KF.vb.EnvPrefs, (0, KF.Zd)(IF), IF.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const sF = this.unsentLookPrefs;
          sF && FF.writeRecord(KF.vb.Sensitivity, 0, sF.mouse, sF.touch, (0, kF.m)(sF.fovPercent)) && (this.unsentLookPrefs = null);
          let AF = 0;
          for (const {
              aux: KF,
              payload: uF
            }
            of this.unsentOptions) {
            if (!FF.writeOptions(KF, uF)) {
              if (FF.cursor > 0) break;
              this.optionsDropped++
            }
            AF++
          }
          AF > 0 && this.unsentOptions.splice(0, AF)
        } catch (cF) {
          return this.crash(VF, cF), !1
        }
        return !0
      }
      setHoldDraws(FF) {
        this.drawsHeld = FF
      }
      setUiPrefs(FF) {
        this.unsentUiPrefs = {
          ...FF
        }
      }
      setEnvPrefs(FF) {
        this.unsentEnvPrefs = {
          ...FF
        }
      }
      setLookPrefs(FF) {
        this.unsentLookPrefs = {
          ...FF
        }
      }
      queueOptions(FF, cF) {
        return !this.isStopped && (cF.byteLength > KF._b.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: FF,
          payload: cF
        }), !0))
      }
      setChunkCap(FF) {
        return this.callCore("setChunkCap", null, (cF => cF.ZiF(FF)))
      }
      shedMemory(FF) {
        const cF = this.callCore("shedMemory", null, (cF => cF.IbF(FF)));
        return 0 === cF ? null : cF
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (FF => {
          FF.LiF()
        }))
      }
      addDistanceInUse() {
        const FF = this.callCore("addDistanceInUse", null, (FF => FF.XuF()));
        return 0 === FF ? null : FF
      }
      setChunkAddDistance(FF, cF) {
        return this.callCore("setChunkAddDistance", !1, (IF => IF.niF(FF, cF)))
      }
      setGameHost(FF) {
        return this.callCore("setGameHost", !1, (cF => (cF.uiF(FF), this.gameHost = FF, !0)))
      }
      setAntiCheatProbes(FF) {
        return this.callCore("setAntiCheatProbes", !1, (cF => cF.hiF(FF)))
      }
      setAmbientOcclusion(FF) {
        this.callCore("setAmbientOcclusion", void 0, (cF => {
          cF.UiF(FF)
        }))
      }
      setPoseLod(FF) {
        this.callCore("setPoseLod", void 0, (cF => {
          cF.EiF(FF)
        }))
      }
      setDebugLog(FF, cF) {
        this.callCore(hF, void 0, (IF => {
          IF.QJ(FF, cF)
        }))
      }
      takeDebugLog(FF) {
        return this.callCore(hF, [], (cF => cF.YJ(FF)))
      }
      setTextureLayers(FF) {
        return this.callCore("setTextureLayers", !1, (cF => cF.cbF(FF)))
      }
      setBlockColours(FF) {
        let {
          blocks: cF,
          counts: IF,
          values: KF
        } = FF;
        return this.callCore("setBlockColours", !1, (FF => FF.KuF(cF, IF, KF)))
      }
      terrainTextureNames() {
        return this.callCore(mF, [], (FF => FF.ibF()))
      }
      setTerrainTextures(FF, cF, IF, KF) {
        return this.callCore(mF, !1, (sF => sF.FbF(FF, IF, cF, KF)))
      }
      setShaderPack(FF, cF, IF, KF, sF, AF) {
        return this.callCore("setShaderPack", !1, (uF => {
          var iF, bF;
          return null !== (iF = null === (bF = uF.WiF) || void 0 === bF ? void 0 : bF.call(uF, FF, cF, IF, KF, sF, AF)) && void 0 !== iF && iF
        }))
      }
      warmBeforeJoin(FF, cF) {
        cF !== jF.Joined && (0, rF.h)(this.webGpu) || this.callCore(ZF, void 0, (IF => {
          var KF;
          null === (KF = IF.siF) || void 0 === KF || KF.call(IF, FF, cF)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(ZF, null, (FF => {
          var cF, IF;
          return null !== (cF = null === (IF = FF.AiF) || void 0 === IF ? void 0 : IF.call(FF)) && void 0 !== cF ? cF : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(nF, null, (FF => {
          var cF, IF;
          return null !== (cF = null === (IF = FF.KbF) || void 0 === IF ? void 0 : IF.call(FF)) && void 0 !== cF ? cF : null
        }))
      }
      setSunShadowTexture(FF, cF, IF, KF, sF) {
        this.callCore(nF, void 0, (AF => {
          var uF;
          null === (uF = AF.viF) || void 0 === uF || uF.call(AF, FF, cF, IF, KF, sF)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(nF, [], (FF => {
          var cF, IF;
          return null !== (cF = null === (IF = FF.AbF) || void 0 === IF ? void 0 : IF.call(FF)) && void 0 !== cF ? cF : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(nF, null, (FF => {
          var cF, IF;
          return null !== (cF = null === (IF = FF.sbF) || void 0 === IF ? void 0 : IF.call(FF)) && void 0 !== cF ? cF : null
        }))
      }
      callCore(FF, cF, IF) {
        if (this.stopped) return cF;
        try {
          return IF(this.core)
        } catch (KF) {
          return this.crash(FF, KF), cF
        }
      }
      readEvents(FF) {
        this.netOffsets.length = 0;
        const cF = this.headerView(),
          IF = cF[KF.ob.EventsPtr],
          sF = cF[KF.ob.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === sF) return UF;
        const AF = [],
          uF = this.memory().buffer;
        if (IF % 4 !== 0 || IF + sF > uF.byteLength) return this.crash(OF, `events of ${sF} bytes at ${IF} outside ${uF.byteLength} bytes of memory`), UF;
        const iF = new DataView(uF, IF, sF),
          bF = this.rings.net,
          oF = (cF, IF) => cF + IF <= FF ? bF.copyWritten(cF, IF) : null;
        let rF = 0;
        for (; rF < sF;) {
          const FF = rF + KF.$,
            cF = FF <= sF ? iF.getUint32(rF, !0) : -1,
            bF = cF >>> 16;
          if (cF < 0 || bF > sF - FF) return this.crash(OF, `event record at ${rF} overruns its ${sF} bytes`), UF;
          const LF = 65535 & cF,
            CF = cF => iF.getUint32(FF + 4 * cF, !0);
          if (LF === KF.ab.RawMessage) {
            const FF = bF >= KF.Ac.BYTES ? 65535 & CF(1) : -1,
              cF = FF === KF.Ac.STRING_TYPE,
              IF = bF === (cF ? KF.Ac.STRING_TYPE_BYTES : KF.Ac.BYTES) ? oF(CF(2), CF(3)) : null,
              sF = cF && IF ? oF(CF(4), CF(5)) : null;
            if (!IF || cF && !sF) return this.crash(OF, `RawMessage at ${rF} of ${bF} bytes names bytes outside net-in`), UF;
            this.netOffsets.push(rF), AF.push({
              type: "message",
              conn: CF(0),
              FG: FF,
              payloadKind: CF(1) >>> 16,
              payload: IF,
              stringType: sF ? NF.decode(sF) : null
            })
          } else if (LF === KF.ab.CoreErrors) {
            var GF, kF;
            const FF = bF >= 4 ? CF(0) : -1;
            if (FF < 0 || FF > KF.I.PAIRS_MAX || bF !== 4 * (KF.I.FIXED_WORDS + KF.I.PAIR_WORDS * FF)) return this.crash(OF, `CoreErrors at ${rF} of ${bF} bytes`), UF;
            const cF = [];
            for (let IF = 0; IF < FF; IF++) cF.push({
              code: CF(1 + 2 * IF),
              detail: CF(2 + 2 * IF)
            });
            null === (GF = (kF = this.handlers).onCoreErrors) || void 0 === GF || GF.call(kF, cF, CF(1 + 2 * FF))
          } else if (LF === KF.ab.RenderReload) {
            var QF, YF;
            if (bF !== KF.Ic.BYTES) return this.crash(OF, `RenderReload at ${rF} of ${bF} bytes`), UF;
            null === (QF = (YF = this.handlers).onRenderReload) || void 0 === QF || QF.call(YF, CF(0), CF(1), CF(2))
          } else if (LF === KF.ab.JoinPreloadEnded) {
            var zF, BF;
            if (bF !== KF.zb.BYTES) return this.crash(OF, `JoinPreloadEnded at ${rF} of ${bF} bytes`), UF;
            null === (zF = (BF = this.handlers).onJoinPreloadEnded) || void 0 === zF || zF.call(BF, {
              chunks: CF(KF.zb.CHUNKS),
              bytes: CF(KF.zb.BYTES_HELD),
              asked: CF(KF.zb.ASKED),
              replaced: CF(KF.zb.REPLACED),
              dropped: CF(KF.zb.DROPPED)
            })
          } else if (LF === KF.ab.Images) {
            var JF, SF;
            null === (JF = (SF = this.handlers).onImages) || void 0 === JF || JF.call(SF, new Uint8Array(uF.slice(IF + FF, IF + FF + bF)))
          } else if (LF === KF.ab.ModelRequests)
            for (let IF = 0; IF < bF >>> 2; IF++) {
              var VF, tF;
              null === (VF = (tF = this.handlers).onModelRequest) || void 0 === VF || VF.call(tF, CF(IF))
            } else if (LF === KF.ab.ModelTaken) {
              var RF, pF;
              if (bF < 4) return this.crash(OF, `ModelTaken at ${rF} of ${bF} bytes`), UF;
              const FF = new Uint32Array((bF >>> 2) - 1);
              for (let cF = 0; cF < FF.length; cF++) FF[cF] = CF(1 + cF);
              null === (RF = (pF = this.handlers).onModelTaken) || void 0 === RF || RF.call(pF, CF(0), FF)
            } else if (LF === KF.ab.TerrainTexturesWanted) {
            var fF, MF;
            if (0 !== bF) return this.crash(OF, `TerrainTexturesWanted at ${rF} of ${bF} bytes`), UF;
            null === (fF = (MF = this.handlers).onTerrainTexturesWanted) || void 0 === fF || fF.call(MF)
          } else if (LF === KF.ab.KeepAliveDue) {
            var eF, DF;
            if (bF > KF.Ab) return this.crash(OF, `KeepAliveDue at ${rF} of ${bF} bytes`), UF;
            null === (eF = (DF = this.handlers).onKeepAlive) || void 0 === eF || eF.call(DF, new Uint8Array(uF, IF + FF, bF).slice())
          } else if (LF === KF.ab.ConnectionState) {
            if (bF !== KF.v) return this.crash(OF, `ConnectionState at ${rF} of ${bF} bytes`), UF;
            this.netOffsets.push(rF), AF.push({
              type: "connection",
              conn: CF(0),
              phase: CF(1),
              code: 0 | CF(2)
            })
          } else if (LF === KF.ab.EnvLighting || LF === KF.ab.SkyImages) {
            if (bF !== (LF === KF.ab.EnvLighting ? KF.X : KF.jd)) return this.crash(OF, `event ${LF} at ${rF} of ${bF} bytes`), UF;
            this.envEvents.push({
              kind: LF,
              payload: new Uint8Array(uF.slice(IF + FF, IF + FF + bF))
            })
          } else if (LF === KF.ab.ReconnectGrace) {
            if (bF !== KF.hc) return this.crash(OF, `ReconnectGrace at ${rF} of ${bF} bytes`), UF;
            const FF = CF(2);
            this.graceEvents.push({
              conn: CF(0),
              graceMs: CF(1),
              sessionBased: 0 !== (FF & KF.Cc.SessionBased),
              replayOffer: 0 !== (FF & KF.Cc.ReplayOffer)
            })
          }
          rF = FF + (0, KF.oe)(bF)
        }
        return AF
      }
      takeSends(FF) {
        this.atSendsStop = !0;
        try {
          FF()
        } catch (cF) {
          this.crashOn(aF, cF)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(FF) {
        this.forEachOut(pF, "net-out", KF.ob.NetOutPtr, KF.ob.NetOutLen, KF.Xb, 0, ((cF, IF, sF, AF) => {
          const uF = (0, KF.ge)(IF);
          uF === KF.Yb.Frame ? FF((0, KF.ce)(IF), sF) : this.crash(pF, `net-out record at ${AF} is kind ${uF}, not a frame`)
        }))
      }
      forEachWorkerOut(FF) {
        this.forEachOut(fF, "worker-out", KF.ob.WorkerOutPtr, KF.ob.WorkerOutLen, KF.yd, 4, ((cF, IF, sF, AF) => {
          const uF = 255 & cF,
            iF = uF === KF.Rd.Init ? this.initOf(sF, AF) : sF;
          null !== iF && FF(uF, cF >>> 8 & 16777215, iF)
        }))
      }
      initOf(FF, cF) {
        const IF = this.memory().buffer;
        if (FF.byteLength !== KF.pb) return this.crash(fF, `worker-out Init record at ${cF} is ${FF.byteLength} bytes, not a view`), null;
        const sF = new DataView(FF.buffer, FF.byteOffset, KF.pb),
          AF = sF.getUint32(0, !0),
          uF = sF.getUint32(4, !0);
        return AF + uF > IF.byteLength ? (this.crash(fF, `worker-out Init record at ${cF} names ${uF} bytes at ${AF} outside ${IF.byteLength} bytes of memory`), null) : new Uint8Array(IF, AF, uF)
      }
      forEachOut(FF, cF, IF, sF, AF, uF, iF) {
        if (!this.headerReadable()) return;
        const bF = this.headerView(),
          oF = bF[IF],
          rF = bF[sF];
        if (0 === rF) return;
        const GF = this.memory().buffer;
        if (oF % 4 !== 0 || oF + rF > GF.byteLength) return void this.crash(FF, `${cF} of ${rF} bytes at ${oF} outside ${GF.byteLength} bytes of memory`);
        const kF = new DataView(GF, oF, rF);
        let QF = 0;
        for (; QF < rF;) {
          const IF = QF + AF,
            sF = IF <= rF ? kF.getUint32(QF + uF, !0) : -1;
          if (sF < 0 || sF > rF - IF) return void this.crash(FF, `${cF} record at ${QF} overruns its ${rF} bytes`);
          if (iF(kF.getUint32(QF, !0), kF.getUint32(QF + 4, !0), new Uint8Array(GF, oF + IF, sF), QF), this.stopped) return;
          QF = IF + (0, KF.oe)(sF)
        }
      }
      forEachEvent(FF) {
        if (this.stopped || null === this.lastHeader) return;
        const cF = this.headerView(),
          IF = cF[KF.ob.EventsPtr],
          sF = cF[KF.ob.EventsLen];
        if (0 === sF) return;
        const AF = this.memory().buffer;
        if (IF % 4 !== 0 || IF + sF > AF.byteLength) return void this.crash(OF, `events of ${sF} bytes at ${IF} outside ${AF.byteLength} bytes of memory`);
        const uF = new DataView(AF, IF, sF);
        let iF = 0;
        for (; iF < sF;) {
          const cF = iF + KF.$,
            IF = cF <= sF ? uF.getUint32(iF, !0) : -1,
            AF = IF >>> 16;
          if (IF < 0 || AF > sF - cF) return void this.crash(OF, `event record at ${iF} overruns its ${sF} bytes`);
          FF(65535 & IF, uF, cF, AF), iF = cF + (0, KF.oe)(AF)
        }
      }
      crashOn(FF, cF) {
        cF instanceof sF.c ? this.crash(OF, cF.message) : this.crash(FF, cF)
      }
      crash(FF, cF) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: FF,
          error: cF,
          header: this.lastHeader
        }))
      }
      headerWord(FF) {
        return this.headerReadable() ? this.headerView()[FF] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(FF) {
        const cF = this.loadCountWords();
        return null !== cF && (FF.chunksReceived = cF[KF.Kb.ChunksReceived], FF.chunksCancelled = this.headerView()[KF.ob.ChunksCancelled], FF.chunksStored = cF[KF.Kb.ChunksStored], FF.jobsSent = cF[KF.Kb.JobsSent], FF.jobsDone = cF[KF.Kb.JobsDone], FF.jobsInFlight = cF[KF.Kb.JobsInFlight], FF.workersLive = cF[KF.Kb.WorkersLive], FF.workersRetired = cF[KF.Kb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var FF, cF;
        const IF = null !== (FF = null === (cF = this.loadCountWords()) || void 0 === cF ? void 0 : cF[KF.Kb.ViewQueuedPrograms]) && void 0 !== FF ? FF : 0;
        return 0 === IF ? null : IF - 1
      }
      readFirstViewWait(FF, cF) {
        const IF = this.loadCountWords();
        return null === IF ? null : [IF[KF.Kb.FirstViewLinkMs], IF[KF.Kb.FirstViewTerrainMs], IF[KF.Kb.FirstViewHeldMs], IF[KF.Kb.FirstViewOtherMs], IF[KF.Kb.FirstViewGaps], IF[KF.Kb.FirstViewGapMs], FF, cF]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const FF = this.core.kJ();
        if (0 === FF) return null;
        const cF = this.memory().buffer;
        return cF !== this.loadCountsBuffer && (this.loadCountsBuffer = cF, this.loadCounts = new Uint32Array(cF, FF, KF.Bb)), this.loadCounts
      }
      headerView() {
        const FF = this.memory().buffer;
        return FF !== this.headerBuffer && (this.headerBuffer = FF, this.header = new Uint32Array(FF, this.core.WQ(), KF.nb)), this.header
      }
    }
  },
  39067: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      i: () => AF
    });
    var KF = IF(6362);
    let sF = null;

    function AF(FF) {
      sF = {
        scanned: !1
      };
      try {
        return FF()
      } finally {
        sF = null
      }
    }

    function uF() {
      const FF = sF;
      if (null === FF) return (0, KF.d)();
      const cF = (0, KF.d)(!FF.scanned);
      return FF.scanned = !0, cF
    }
  },
  39171: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    const KF = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  38917: (FF, cF, IF) => {
    function KF() {
      return IF(38920)
    }

    function sF() {
      return IF(38928)
    }

    function AF(FF) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(FF)
    }
    IF.d(cF, {
      b: () => AF,
      c: () => KF,
      g: () => sF
    })
  },
  38748: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => oF,
      k: () => uF,
      n: () => GF
    });
    var KF = IF(38735),
      sF = IF(13);
    const AF = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function uF(FF) {
      if (FF instanceof WebAssembly.RuntimeError) return !0;
      const cF = FF instanceof Error ? FF.stack : void 0;
      return "string" === typeof cF && AF.test(cF)
    }

    function iF(FF, cF, IF) {
      var sF;
      const uF = FF instanceof Error ? FF.name : "thrown",
        iF = (FF instanceof Error && null !== (sF = FF.stack) && void 0 !== sF ? sF : "").split("\n").filter((FF => AF.test(FF))).slice(0, 8).map((FF => FF.trim())),
        bF = null === cF ? "wasm memory unknown" : `wasm memory ${Math.round(cF/2**20)} MB`,
        oF = null === IF.panic ? "" : `, panic: ${(0,KF.l)(IF.panic)}`,
        rF = `${uF}: ${FF instanceof Error?FF.message:String(FF)}`;
      return `${(0,KF.n)(IF.kind,IF.refusedBytes)} ${rF} (${bF})${oF}${iF.length>0?` | ${iF.join(" < ")}`:""}`
    }
    const bF = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function oF(FF) {
      var cF;
      let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(FF instanceof Error) || !bF.test(FF.message)) return {};
      if (!("detached" in IF)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, sF.X)(null === (cF = (0, sF.P)(IF, "detached")) || void 0 === cF ? void 0 : cF.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const rF = 500;

    function GF(FF) {
      let cF = "[object Object]";
      try {
        cF = String(FF)
      } catch {}
      if ("[object Object]" !== cF) return cF;
      try {
        var IF, KF;
        return null !== (IF = null === (KF = JSON.stringify(FF)) || void 0 === KF ? void 0 : KF.slice(0, rF)) && void 0 !== IF ? IF : cF
      } catch {
        return cF
      }
    }
  },
  38920: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38928: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  },
  38735: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF,
      h: () => AF,
      l: () => bF,
      m: () => uF,
      n: () => sF
    });
    const KF = /^alloc_failed (\d+) bytes$/;

    function sF(FF, cF) {
      return AF(FF, cF) ? `trap=alloc_failed ${cF} bytes` : `trap=${FF}`
    }

    function AF(FF, cF) {
      return "unreachable" === FF && cF > 0
    }

    function uF(FF, cF, IF) {
      const KF = function(FF) {
        return FF instanceof WebAssembly.RuntimeError ? /unreachable/i.test(FF.message) ? "unreachable" : /out of bounds/i.test(FF.message) ? "out_of_bounds" : "runtime_error" : (FF instanceof RangeError || FF instanceof Error && "InternalError" === FF.name) && /call stack|recursion/i.test(FF.message) ? "stack_overflow" : "js_error"
      }(FF);
      if ("unreachable" !== KF) return {
        kind: KF,
        panic: null,
        refusedBytes: 0
      };
      const sF = cF(),
        AF = IF();
      return {
        kind: KF,
        panic: AF > 0 ? null : sF,
        refusedBytes: AF
      }
    }
    const iF = 300;

    function bF(FF) {
      return FF.replace(/\s*\n\s*/g, " / ").slice(0, iF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);