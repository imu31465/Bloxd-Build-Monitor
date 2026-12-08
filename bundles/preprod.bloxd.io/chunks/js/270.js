export const id = 270;
export const ids = [270];
export const modules = {
  39762: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP
    });
    const AP = 1 << 20,
      fP = 1 << 21,
      sP = 1024,
      SP = 2048;

    function GP(PP, JP, RP) {
      const GP = PP + AP,
        lP = JP + sP,
        wP = RP + AP;
      return GP < 0 || GP >= fP || wP < 0 || wP >= fP || lP < 0 || lP >= SP ? -1 : (GP * fP + wP) * SP + lP
    }
  },
  39753: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP,
      e: () => SP,
      i: () => fP,
      j: () => sP,
      k: () => IP,
      n: () => wP,
      r: () => lP,
      u: () => GP
    });
    RP(4995);
    RP(39762);

    function AP(PP) {}

    function fP(PP) {}

    function sP(PP) {}

    function SP(PP) {}

    function GP(PP) {}

    function lP(PP, JP, RP) {}

    function wP(PP) {}

    function IP(PP) {}
  },
  39746: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => nP,
      g: () => pP,
      k: () => bP,
      n: () => mP,
      o: () => MP,
      s: () => XP,
      w: () => oP,
      z: () => ZP,
      B: () => LP,
      E: () => HP,
      G: () => WP,
      H: () => BP,
      I: () => hP,
      K: () => qP,
      O: () => tP,
      R: () => NP,
      U: () => FP
    });
    var AP = RP(6846),
      fP = RP(39748),
      sP = (RP(39753), RP(5));
    class SP {
      constructor(PP, JP) {
        this.memory = PP, this.access = JP, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new sP.n(0), this.f32 = new sP.f(0), this.u8 = new sP.e(0), this.dataView = new sP.j(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, sP.K)(this.memory()), this.u32 = new sP.n(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new sP.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new sP.e(this.buffer, this.ptr, this.capacity), this.dataView = new sP.j(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, sP.K)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(PP) {
        return !!this.fits(PP) || (this.dropped++, !1)
      }
      fits(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const RP = JP + PP;
        return RP <= this.capacity || RP <= AP.Gc && 0 !== this.access.reserve(RP) && (this.refresh(), RP <= this.capacity)
      }
      consume(PP) {
        const JP = this.cursor - PP;
        JP > 0 && PP > 0 && (this.ensureViews(), this.u8.copyWithin(0, PP, this.cursor)), this.cursor = JP > 0 ? JP : 0
      }
      writeRecord(PP, JP, RP, fP, sP) {
        if (!this.room(AP.nb)) return !1;
        const SP = this.cursor >>> 2;
        return this.u32[SP] = 65535 & PP | (65535 & JP) << 16, this.f32[SP + 1] = RP, this.f32[SP + 2] = fP, this.u32[SP + 3] = sP >>> 0, this.cursor += AP.nb, !0
      }
      writeOptions(PP, JP) {
        const RP = JP.byteLength,
          fP = AP.nb + (0, AP.ve)(RP);
        if (!this.fits(fP)) return !1;
        const sP = this.cursor,
          SP = sP >>> 2;
        this.u32[SP] = AP.qb.Options, this.u32[SP + 1] = RP, this.u32[SP + 2] = 0, this.u32[SP + 3] = PP >>> 0;
        const GP = sP + AP.nb;
        return this.u8.set(JP, GP), this.u8.fill(0, GP + RP, sP + fP), this.cursor += fP, !0
      }
      writeWorkerRecord(PP, JP, RP, fP, sP, SP) {
        const GP = SP.byteLength,
          lP = AP.Jd + (0, AP.ve)(GP);
        if (GP > AP.Id) return this.dropped++, !1;
        if (!this.room(lP)) return !1;
        const wP = this.cursor,
          IP = wP >>> 2;
        this.u32[IP] = PP >>> 0, this.u32[IP + 1] = 65535 & JP | (65535 & RP) << 16, this.u32[IP + 2] = fP >>> 0, this.u32[IP + 3] = sP >>> 0, this.u32[IP + 4] = GP;
        const gP = wP + AP.Jd;
        return this.u8.set(SP, gP), this.u8.fill(0, gP + GP, wP + lP), this.cursor += lP, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(PP, JP) {
        return this.writeNet(AP.Yb.Frame, PP, JP)
      }
      writeOpen(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(AP.Yb.Open, PP, lP(JP))
      }
      writeClose(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(AP.Yb.Close, PP, lP(JP))
      }
      writeNet(PP, JP, RP) {
        const fP = RP.byteLength,
          sP = AP.Ub + (0, AP.ve)(fP);
        if (fP > AP.Pb) return this.dropped++, !1;
        if (!this.room(sP)) return !1;
        const SP = this.cursor;
        this.u32[SP >>> 2] = fP, this.u32[1 + (SP >>> 2)] = (0, AP.qe)(PP, JP);
        const GP = SP + AP.Ub;
        return this.u8.set(RP, GP), this.u8.fill(0, GP + fP, SP + sP), this.cursor += sP, !0
      }
      Yg(PP, JP, RP) {
        const fP = AP.l + (0, AP.ve)(RP);
        if (!this.room(fP)) return -1;
        const sP = this.cursor;
        this.u32[sP >>> 2] = 65535 & PP | (65535 & JP) << 16, this.u32[1 + (sP >>> 2)] = RP;
        const SP = sP + AP.l;
        return this.u8.fill(0, SP, sP + fP), this.cursor += fP, SP
      }
      growForCmd(PP) {
        return this.fits(AP.l + (0, AP.ve)(PP), 0)
      }
      writeCmd(PP, JP, RP) {
        const AP = this.Yg(PP, JP, RP.byteLength);
        return !(AP < 0) && (this.u8.set(RP, AP), !0)
      }
      copyWritten(PP, JP) {
        return this.ensureViews(), this.u8.slice(PP, PP + JP)
      }
    }
    const GP = new sP.e(0);

    function lP(PP) {
      if (0 === PP) return GP;
      const JP = new sP.e(AP.Qb);
      for (let RP = 0; RP < AP.Qb; RP++) JP[RP] = PP >>> 8 * RP & 255;
      return JP
    }
    class wP {
      constructor(PP, JP) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new SP(JP, {
          ptr: () => PP.gj(),
          capacity: () => PP.VGP(),
          reserve: JP => PP.DlP(JP)
        }), this.net = new SP(JP, {
          ptr: () => PP.llP(),
          capacity: () => PP.GlP(),
          reserve: JP => PP.TlP(JP)
        }), this.worker = new SP(JP, {
          ptr: () => PP.ulP(),
          capacity: () => PP.ElP(),
          reserve: JP => PP.hlP(JP)
        }), this.cmd = new SP(JP, {
          ptr: () => PP.OGP(),
          capacity: () => PP.WGP(),
          reserve: JP => PP.mGP(JP)
        })
      }
      reset(PP, JP, RP) {
        this.input.consume(PP), this.worker.consume(JP), this.cmd.consume(RP)
      }
    }
    var IP = RP(5162),
      gP = RP(39415),
      jP = RP(3833),
      vP = RP(6837),
      yP = RP(39770);
    const zP = 1 << 24,
      pP = "coreFrame",
      xP = "fatalStatus",
      LP = "otherCall",
      HP = "coreRings",
      ZP = "netIn",
      nP = "abi",
      DP = "netOut",
      TP = "workerOut",
      hP = "worldgenHost",
      aP = "eventWalker",
      YP = "netEvent",
      iP = "envEvent",
      WP = "sharedTables",
      mP = "inputAction",
      OP = "frameSends",
      rP = new Set([aP, YP, iP, OP, mP, WP]),
      XP = "wasmMemory",
      oP = "meshHost";

    function NP(PP, JP) {
      PP.forEachWorkerOut(((RP, fP, sP) => {
        if ((0, AP.ge)(RP)) try {
          var SP;
          null === (SP = JP.worldgen) || void 0 === SP || SP.take(RP, sP)
        } catch (lP) {
          PP.crash(hP, lP)
        } else try {
          var GP;
          null === (GP = JP.mesh) || void 0 === GP || GP.take(RP, fP, sP)
        } catch (lP) {
          PP.crash(oP, lP)
        }
      }))
    }
    const cP = 1048576;

    function FP(PP, JP) {
      let RP = !1;
      const AP = () => {
        RP = !1, JP()
      };
      return () => {
        !RP && PP.cursor >= cP && (RP = !0, queueMicrotask(AP))
      }
    }
    const kP = new Set([xP, LP, hP, oP]);

    function qP(PP) {
      return rP.has(PP.site) ? PP.error instanceof WebAssembly.RuntimeError || (0, fP.k)(PP.error) : !kP.has(PP.site) && PP.error instanceof Error
    }
    const eP = "events",
      dP = [],
      KP = "debugLog",
      BP = "terrainTextures",
      QP = "sunShadowTextures",
      CP = "joinWarm",
      MP = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      UP = new TextDecoder;

    function tP(PP, JP) {
      const {
        site: RP,
        error: fP,
        header: sP
      } = PP, SP = sP ? (0, AP.be)(sP.lastError) : "noFrame", GP = `CORE-${RP===xP?SP:RP}`, lP = null === fP || void 0 === fP ? "" : ` ${(0,gP.j)(fP)}`, wP = {
        site: RP,
        wasmBuild: JP.wasm,
        clientVersion: JP.client
      };
      return sP && (wP.status = String(sP.status), wP.lastError = SP, wP.lastErrorCode = String(sP.lastError), wP.lastErrorDetail = String(sP.lastErrorDetail), wP.errorCount = String(sP.errorCount), wP.frameIndex = String(sP.frameIndex), wP.tickIndex = String(sP.tickIndex)), {
        code: GP,
        message: `core ${RP}, last error ${SP};${lP}`,
        details: wP
      }
    }
    class bP {
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = PP, this.memory = JP, this.handlers = RP, this.webGpu = AP, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: dP,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new wP(PP, JP)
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
      framePaces(PP) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.UGP(PP)
        } catch (JP) {
          return this.crash(pP, JP), !1
        }
      }
      renderMid(PP) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return AP.Jb.Refused;
        try {
          return this.core.lx(PP, this.rings.input.cursor)
        } catch (JP) {
          return this.crash(pP, JP), AP.Jb.Refused
        }
      }
      midRefusal(PP) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.SlP) return zP;
        try {
          return this.core.SlP(PP)
        } catch (JP) {
          return this.crash(pP, JP), zP
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(PP, JP) {
        var RP;
        let sP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: SP,
          net: GP,
          worker: lP,
          cmd: wP
        } = this.rings, IP = GP.cursor, gP = JP && !this.drawsHeld;
        let jP = AP.E.Fatal;
        const zP = SP.cursor,
          LP = lP.cursor,
          HP = wP.cursor;
        let nP, DP = null;
        const TP = this.handlers.onSends;
        try {
          const JP = (gP ? AP.Y.Draws : 0) | (sP ? AP.Y.NetAll : 0) | (TP ? AP.Y.StopForSends : 0);
          jP = (0, yP.e)((() => {
            let RP = this.core.frame(PP, zP, GP.cursor, LP, JP, HP);
            for (; RP === AP.md && TP;) {
              var fP;
              if (nP ??= null === (fP = this.gameHost) || void 0 === fP ? void 0 : fP.takeFault(), void 0 === nP && !this.takeSends(TP)) return AP.E.Fatal;
              RP = this.core.zx()
            }
            return RP
          }))
        } catch (BP) {
          DP = {
            error: BP
          }
        }
        nP ??= null === (RP = this.gameHost) || void 0 === RP ? void 0 : RP.takeFault();
        const hP = this.stopped || null !== DP || void 0 !== nP;
        this.rings.reset(hP ? SP.cursor : zP, hP ? lP.cursor : LP, hP ? wP.cursor : HP);
        const iP = null === DP && void 0 === nP,
          WP = iP && !this.stopped && jP === AP.E.Fatal && 0 === this.core.cv(),
          mP = iP && !WP ? this.headerView() : null,
          OP = WP ? {
            ...null !== (rP = this.lastHeader) && void 0 !== rP ? rP : (0, AP.xe)(new Uint32Array(AP.cb)),
            status: AP.E.Fatal,
            lastError: AP.B.CoreBusy,
            lastErrorDetail: 0
          } : null === mP ? null : (0, AP.xe)(mP);
        var rP;
        null !== OP && (this.lastHeader = OP);
        const XP = null !== OP && jP !== AP.E.Fatal,
          oP = XP && null !== mP ? mP[AP.fb.NetInKept] : 0,
          NP = XP && oP <= IP && oP % 4 === 0 ? oP : null;
        var cP, FP;
        null !== OP && null !== NP && jP === AP.E.Errors && (null === (cP = (FP = this.handlers).onErrors) || void 0 === cP || cP.call(FP, OP));
        const kP = null === NP ? dP : this.readEvents(IP);
        if (GP.consume(IP - (null !== NP && void 0 !== NP ? NP : 0)), this.netKept = null !== NP && void 0 !== NP ? NP : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== DP) return this.crash(pP, void 0 === nP || nP instanceof fP.e ? DP.error : nP), !1;
        if (void 0 !== nP || null === OP) return this.crashOn(pP, nP), !1;
        if (WP) return this.crash(xP, null), !1;
        const qP = this.headerView()[AP.fb.FrameDraw];
        if (this.lastFrameKind = (0, vP.g)(gP, qP), jP === AP.E.Fatal) return this.crash(xP, null), !1;
        if (null === NP) return this.crash(ZP, `the core kept ${oP} of ${IP} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const PP = this.frameEvents,
            JP = this.headerView();
          PP.ptr = JP[AP.fb.EventsPtr], PP.len = JP[AP.fb.EventsLen], PP.net = kP, PP.kind = this.lastFrameKind;
          try {
            this.eventWalker(PP)
          } catch (BP) {
            return this.crashOn(aP, BP), !1
          }
          return this.handEnvEvents()
        }
        for (const AP of kP) {
          if (this.stopped) return !1;
          try {
            var eP, KP;
            null === (eP = (KP = this.handlers).onNetEvent) || void 0 === eP || eP.call(KP, AP)
          } catch (BP) {
            return this.crashOn(YP, BP), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const sP of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var PP, JP;
            null === (PP = (JP = this.handlers).onReconnectGrace) || void 0 === PP || PP.call(JP, sP)
          } catch (fP) {
            return this.crashOn(YP, fP), !1
          }
        }
        for (const sP of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var RP, AP;
            null === (RP = (AP = this.handlers).onEnvEvent) || void 0 === RP || RP.call(AP, sP)
          } catch (fP) {
            return this.crashOn(iP, fP), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(PP) {
        this.eventWalker = PP
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: PP
        } = this.rings;
        try {
          const JP = this.unsentUiPrefs;
          JP && PP.writeRecord(AP.qb.UiPrefs, 0, JP.nametagCutDistance, 0, (0, AP.Be)(JP)) && (this.unsentUiPrefs = null);
          const RP = this.unsentEnvPrefs;
          RP && PP.writeRecord(AP.qb.EnvPrefs, (0, AP.de)(RP), RP.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const fP = this.unsentLookPrefs;
          fP && PP.writeRecord(AP.qb.Sensitivity, 0, fP.mouse, fP.touch, (0, jP.j)(fP.fovPercent)) && (this.unsentLookPrefs = null);
          let sP = 0;
          for (const {
              aux: AP,
              payload: SP
            }
            of this.unsentOptions) {
            if (!PP.writeOptions(AP, SP)) {
              if (PP.cursor > 0) break;
              this.optionsDropped++
            }
            sP++
          }
          sP > 0 && this.unsentOptions.splice(0, sP)
        } catch (JP) {
          return this.crash(HP, JP), !1
        }
        return !0
      }
      setHoldDraws(PP) {
        this.drawsHeld = PP
      }
      setUiPrefs(PP) {
        this.unsentUiPrefs = {
          ...PP
        }
      }
      setEnvPrefs(PP) {
        this.unsentEnvPrefs = {
          ...PP
        }
      }
      setLookPrefs(PP) {
        this.unsentLookPrefs = {
          ...PP
        }
      }
      queueOptions(PP, JP) {
        return !this.isStopped && (JP.byteLength > AP.bc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: PP,
          payload: JP
        }), !0))
      }
      setChunkCap(PP) {
        return this.callCore("setChunkCap", null, (JP => JP.olP(PP)))
      }
      shedMemory(PP) {
        const JP = this.callCore("shedMemory", null, (JP => JP.QlP(PP)));
        return 0 === JP ? null : JP
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (PP => {
          PP.plP()
        }))
      }
      addDistanceInUse() {
        const PP = this.callCore("addDistanceInUse", null, (PP => PP.ZGP()));
        return 0 === PP ? null : PP
      }
      setChunkAddDistance(PP, JP) {
        return this.callCore("setChunkAddDistance", !1, (RP => RP.rlP(PP, JP)))
      }
      setGameHost(PP) {
        return this.callCore("setGameHost", !1, (JP => (JP.MGP(PP), this.gameHost = PP, !0)))
      }
      setAntiCheatProbes(PP) {
        return this.callCore("setAntiCheatProbes", !1, (JP => JP.mlP(PP)))
      }
      setAmbientOcclusion(PP) {
        this.callCore("setAmbientOcclusion", void 0, (JP => {
          JP.WlP(PP)
        }))
      }
      setPoseLod(PP) {
        this.callCore("setPoseLod", void 0, (JP => {
          JP.klP(PP)
        }))
      }
      setDebugLog(PP, JP) {
        this.callCore(KP, void 0, (RP => {
          RP.Ix(PP, JP)
        }))
      }
      takeDebugLog(PP) {
        return this.callCore(KP, [], (JP => JP.gx(PP)))
      }
      setTextureLayers(PP) {
        return this.callCore("setTextureLayers", !1, (JP => JP.BlP(PP)))
      }
      setBlockColours(PP) {
        let {
          blocks: JP,
          counts: RP,
          values: AP
        } = PP;
        return this.callCore("setBlockColours", !1, (PP => PP.cSP(JP, RP, AP)))
      }
      terrainTextureNames() {
        return this.callCore(BP, [], (PP => PP.VlP()))
      }
      setTerrainTextures(PP, JP, RP, AP) {
        return this.callCore(BP, !1, (fP => fP.KlP(PP, RP, JP, AP)))
      }
      setShaderPack(PP, JP, RP, AP, fP, sP) {
        return this.callCore("setShaderPack", !1, (SP => {
          var GP, lP;
          return null !== (GP = null === (lP = SP.elP) || void 0 === lP ? void 0 : lP.call(SP, PP, JP, RP, AP, fP, sP)) && void 0 !== GP && GP
        }))
      }
      warmBeforeJoin(PP, JP) {
        JP !== MP.Joined && (0, IP.f)(this.webGpu) || this.callCore(CP, void 0, (RP => {
          var AP;
          null === (AP = RP.QGP) || void 0 === AP || AP.call(RP, PP, JP)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(CP, null, (PP => {
          var JP, RP;
          return null !== (JP = null === (RP = PP.CGP) || void 0 === RP ? void 0 : RP.call(PP)) && void 0 !== JP ? JP : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(QP, null, (PP => {
          var JP, RP;
          return null !== (JP = null === (RP = PP.ClP) || void 0 === RP ? void 0 : RP.call(PP)) && void 0 !== JP ? JP : null
        }))
      }
      setSunShadowTexture(PP, JP, RP, AP, fP) {
        this.callCore(QP, void 0, (sP => {
          var SP;
          null === (SP = sP.dlP) || void 0 === SP || SP.call(sP, PP, JP, RP, AP, fP)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(QP, [], (PP => {
          var JP, RP;
          return null !== (JP = null === (RP = PP.UlP) || void 0 === RP ? void 0 : RP.call(PP)) && void 0 !== JP ? JP : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(QP, null, (PP => {
          var JP, RP;
          return null !== (JP = null === (RP = PP.MlP) || void 0 === RP ? void 0 : RP.call(PP)) && void 0 !== JP ? JP : null
        }))
      }
      callCore(PP, JP, RP) {
        if (this.stopped) return JP;
        try {
          return RP(this.core)
        } catch (AP) {
          return this.crash(PP, AP), JP
        }
      }
      readEvents(PP) {
        this.netOffsets.length = 0;
        const JP = this.headerView(),
          RP = JP[AP.fb.EventsPtr],
          fP = JP[AP.fb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === fP) return dP;
        const sP = [],
          SP = this.memory().buffer;
        if (RP % 4 !== 0 || RP + fP > SP.byteLength) return this.crash(eP, `events of ${fP} bytes at ${RP} outside ${SP.byteLength} bytes of memory`), dP;
        const GP = new DataView(SP, RP, fP),
          lP = this.rings.net,
          wP = (JP, RP) => JP + RP <= PP ? lP.copyWritten(JP, RP) : null;
        let IP = 0;
        for (; IP < fP;) {
          const PP = IP + AP.P,
            JP = PP <= fP ? GP.getUint32(IP, !0) : -1,
            lP = JP >>> 16;
          if (JP < 0 || lP > fP - PP) return this.crash(eP, `event record at ${IP} overruns its ${fP} bytes`), dP;
          const iP = 65535 & JP,
            WP = JP => GP.getUint32(PP + 4 * JP, !0);
          if (iP === AP.Q.RawMessage) {
            const PP = lP >= AP.Ic.BYTES ? 65535 & WP(1) : -1,
              JP = PP === AP.Ic.STRING_TYPE,
              RP = lP === (JP ? AP.Ic.STRING_TYPE_BYTES : AP.Ic.BYTES) ? wP(WP(2), WP(3)) : null,
              fP = JP && RP ? wP(WP(4), WP(5)) : null;
            if (!RP || JP && !fP) return this.crash(eP, `RawMessage at ${IP} of ${lP} bytes names bytes outside net-in`), dP;
            this.netOffsets.push(IP), sP.push({
              type: "message",
              conn: WP(0),
              GI: PP,
              payloadKind: WP(1) >>> 16,
              payload: RP,
              stringType: fP ? UP.decode(fP) : null
            })
          } else if (iP === AP.Q.CoreErrors) {
            var gP, jP;
            const PP = lP >= 4 ? WP(0) : -1;
            if (PP < 0 || PP > AP.A.PAIRS_MAX || lP !== 4 * (AP.A.FIXED_WORDS + AP.A.PAIR_WORDS * PP)) return this.crash(eP, `CoreErrors at ${IP} of ${lP} bytes`), dP;
            const JP = [];
            for (let RP = 0; RP < PP; RP++) JP.push({
              code: WP(1 + 2 * RP),
              detail: WP(2 + 2 * RP)
            });
            null === (gP = (jP = this.handlers).onCoreErrors) || void 0 === gP || gP.call(jP, JP, WP(1 + 2 * PP))
          } else if (iP === AP.Q.RenderReload) {
            var vP, yP;
            if (lP !== AP.Vc.BYTES) return this.crash(eP, `RenderReload at ${IP} of ${lP} bytes`), dP;
            null === (vP = (yP = this.handlers).onRenderReload) || void 0 === vP || vP.call(yP, WP(0), WP(1), WP(2))
          } else if (iP === AP.Q.JoinPreloadEnded) {
            var zP, pP;
            if (lP !== AP.ub.BYTES) return this.crash(eP, `JoinPreloadEnded at ${IP} of ${lP} bytes`), dP;
            null === (zP = (pP = this.handlers).onJoinPreloadEnded) || void 0 === zP || zP.call(pP, {
              chunks: WP(AP.ub.CHUNKS),
              bytes: WP(AP.ub.BYTES_HELD),
              asked: WP(AP.ub.ASKED),
              replaced: WP(AP.ub.REPLACED),
              dropped: WP(AP.ub.DROPPED)
            })
          } else if (iP === AP.Q.Images) {
            var xP, LP;
            null === (xP = (LP = this.handlers).onImages) || void 0 === xP || xP.call(LP, new Uint8Array(SP.slice(RP + PP, RP + PP + lP)))
          } else if (iP === AP.Q.ModelRequests)
            for (let RP = 0; RP < lP >>> 2; RP++) {
              var HP, ZP;
              null === (HP = (ZP = this.handlers).onModelRequest) || void 0 === HP || HP.call(ZP, WP(RP))
            } else if (iP === AP.Q.ModelTaken) {
              var nP, DP;
              if (lP < 4) return this.crash(eP, `ModelTaken at ${IP} of ${lP} bytes`), dP;
              const PP = new Uint32Array((lP >>> 2) - 1);
              for (let JP = 0; JP < PP.length; JP++) PP[JP] = WP(1 + JP);
              null === (nP = (DP = this.handlers).onModelTaken) || void 0 === nP || nP.call(DP, WP(0), PP)
            } else if (iP === AP.Q.TerrainTexturesWanted) {
            var TP, hP;
            if (0 !== lP) return this.crash(eP, `TerrainTexturesWanted at ${IP} of ${lP} bytes`), dP;
            null === (TP = (hP = this.handlers).onTerrainTexturesWanted) || void 0 === TP || TP.call(hP)
          } else if (iP === AP.Q.KeepAliveDue) {
            var aP, YP;
            if (lP > AP.wb) return this.crash(eP, `KeepAliveDue at ${IP} of ${lP} bytes`), dP;
            null === (aP = (YP = this.handlers).onKeepAlive) || void 0 === aP || aP.call(YP, new Uint8Array(SP, RP + PP, lP).slice())
          } else if (iP === AP.Q.ConnectionState) {
            if (lP !== AP.p) return this.crash(eP, `ConnectionState at ${IP} of ${lP} bytes`), dP;
            this.netOffsets.push(IP), sP.push({
              type: "connection",
              conn: WP(0),
              phase: WP(1),
              code: 0 | WP(2)
            })
          } else if (iP === AP.Q.EnvLighting || iP === AP.Q.SkyImages) {
            if (lP !== (iP === AP.Q.EnvLighting ? AP.N : AP.qd)) return this.crash(eP, `event ${iP} at ${IP} of ${lP} bytes`), dP;
            this.envEvents.push({
              kind: iP,
              payload: new Uint8Array(SP.slice(RP + PP, RP + PP + lP))
            })
          } else if (iP === AP.Q.ReconnectGrace) {
            if (lP !== AP.oc) return this.crash(eP, `ReconnectGrace at ${IP} of ${lP} bytes`), dP;
            const PP = WP(2);
            this.graceEvents.push({
              conn: WP(0),
              graceMs: WP(1),
              sessionBased: 0 !== (PP & AP.Jc.SessionBased),
              replayOffer: 0 !== (PP & AP.Jc.ReplayOffer)
            })
          }
          IP = PP + (0, AP.ve)(lP)
        }
        return sP
      }
      takeSends(PP) {
        this.atSendsStop = !0;
        try {
          PP()
        } catch (JP) {
          this.crashOn(OP, JP)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(PP) {
        this.forEachOut(DP, "net-out", AP.fb.NetOutPtr, AP.fb.NetOutLen, AP.Ub, 0, ((JP, RP, fP, sP) => {
          const SP = (0, AP.ne)(RP);
          SP === AP.Yb.Frame ? PP((0, AP.ke)(RP), fP) : this.crash(DP, `net-out record at ${sP} is kind ${SP}, not a frame`)
        }))
      }
      forEachWorkerOut(PP) {
        this.forEachOut(TP, "worker-out", AP.fb.WorkerOutPtr, AP.fb.WorkerOutLen, AP.Ed, 4, ((JP, RP, fP, sP) => {
          const SP = 255 & JP,
            GP = SP === AP.Ud.Init ? this.initOf(fP, sP) : fP;
          null !== GP && PP(SP, JP >>> 8 & 16777215, GP)
        }))
      }
      initOf(PP, JP) {
        const RP = this.memory().buffer;
        if (PP.byteLength !== AP.hb) return this.crash(TP, `worker-out Init record at ${JP} is ${PP.byteLength} bytes, not a view`), null;
        const fP = new DataView(PP.buffer, PP.byteOffset, AP.hb),
          sP = fP.getUint32(0, !0),
          SP = fP.getUint32(4, !0);
        return sP + SP > RP.byteLength ? (this.crash(TP, `worker-out Init record at ${JP} names ${SP} bytes at ${sP} outside ${RP.byteLength} bytes of memory`), null) : new Uint8Array(RP, sP, SP)
      }
      forEachOut(PP, JP, RP, fP, sP, SP, GP) {
        if (!this.headerReadable()) return;
        const lP = this.headerView(),
          wP = lP[RP],
          IP = lP[fP];
        if (0 === IP) return;
        const gP = this.memory().buffer;
        if (wP % 4 !== 0 || wP + IP > gP.byteLength) return void this.crash(PP, `${JP} of ${IP} bytes at ${wP} outside ${gP.byteLength} bytes of memory`);
        const jP = new DataView(gP, wP, IP);
        let vP = 0;
        for (; vP < IP;) {
          const RP = vP + sP,
            fP = RP <= IP ? jP.getUint32(vP + SP, !0) : -1;
          if (fP < 0 || fP > IP - RP) return void this.crash(PP, `${JP} record at ${vP} overruns its ${IP} bytes`);
          if (GP(jP.getUint32(vP, !0), jP.getUint32(vP + 4, !0), new Uint8Array(gP, wP + RP, fP), vP), this.stopped) return;
          vP = RP + (0, AP.ve)(fP)
        }
      }
      forEachEvent(PP) {
        if (this.stopped || null === this.lastHeader) return;
        const JP = this.headerView(),
          RP = JP[AP.fb.EventsPtr],
          fP = JP[AP.fb.EventsLen];
        if (0 === fP) return;
        const sP = this.memory().buffer;
        if (RP % 4 !== 0 || RP + fP > sP.byteLength) return void this.crash(eP, `events of ${fP} bytes at ${RP} outside ${sP.byteLength} bytes of memory`);
        const SP = new DataView(sP, RP, fP);
        let GP = 0;
        for (; GP < fP;) {
          const JP = GP + AP.P,
            RP = JP <= fP ? SP.getUint32(GP, !0) : -1,
            sP = RP >>> 16;
          if (RP < 0 || sP > fP - JP) return void this.crash(eP, `event record at ${GP} overruns its ${fP} bytes`);
          PP(65535 & RP, SP, JP, sP), GP = JP + (0, AP.ve)(sP)
        }
      }
      crashOn(PP, JP) {
        JP instanceof fP.e ? this.crash(eP, JP.message) : this.crash(PP, JP)
      }
      crash(PP, JP) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: PP,
          error: JP,
          header: this.lastHeader
        }))
      }
      headerWord(PP) {
        return this.headerReadable() ? this.headerView()[PP] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(PP) {
        const JP = this.loadCountWords();
        return null !== JP && (PP.chunksReceived = JP[AP.Ib.ChunksReceived], PP.chunksCancelled = this.headerView()[AP.fb.ChunksCancelled], PP.chunksStored = JP[AP.Ib.ChunksStored], PP.jobsSent = JP[AP.Ib.JobsSent], PP.jobsDone = JP[AP.Ib.JobsDone], PP.jobsInFlight = JP[AP.Ib.JobsInFlight], PP.workersLive = JP[AP.Ib.WorkersLive], PP.workersRetired = JP[AP.Ib.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var PP, JP;
        const RP = null !== (PP = null === (JP = this.loadCountWords()) || void 0 === JP ? void 0 : JP[AP.Ib.ViewQueuedPrograms]) && void 0 !== PP ? PP : 0;
        return 0 === RP ? null : RP - 1
      }
      readFirstViewWait(PP, JP) {
        const RP = this.loadCountWords();
        return null === RP ? null : [RP[AP.Ib.FirstViewLinkMs], RP[AP.Ib.FirstViewTerrainMs], RP[AP.Ib.FirstViewHeldMs], RP[AP.Ib.FirstViewOtherMs], RP[AP.Ib.FirstViewGaps], RP[AP.Ib.FirstViewGapMs], PP, JP]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const PP = this.core.wx();
        if (0 === PP) return null;
        const JP = this.memory().buffer;
        return JP !== this.loadCountsBuffer && (this.loadCountsBuffer = JP, this.loadCounts = new Uint32Array(JP, PP, AP.yb)), this.loadCounts
      }
      headerView() {
        const PP = this.memory().buffer;
        return PP !== this.headerBuffer && (this.headerBuffer = PP, this.header = new Uint32Array(PP, this.core.cv(), AP.cb)), this.header
      }
    }
  },
  39770: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      e: () => sP
    });
    var AP = RP(6693);
    let fP = null;

    function sP(PP) {
      fP = {
        scanned: !1
      };
      try {
        return PP()
      } finally {
        fP = null
      }
    }

    function SP() {
      const PP = fP;
      if (null === PP) return (0, AP.e)();
      const JP = (0, AP.e)(!PP.scanned);
      return PP.scanned = !0, JP
    }
  },
  39846: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    const AP = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  39415: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      e: () => wP,
      h: () => SP,
      j: () => gP
    });
    var AP = RP(39405),
      fP = RP(5);
    const sP = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function SP(PP) {
      if (PP instanceof WebAssembly.RuntimeError) return !0;
      const JP = PP instanceof Error ? PP.stack : void 0;
      return "string" === typeof JP && sP.test(JP)
    }

    function GP(PP, JP, RP) {
      var fP;
      const SP = PP instanceof Error ? PP.name : "thrown",
        GP = (PP instanceof Error && null !== (fP = PP.stack) && void 0 !== fP ? fP : "").split("\n").filter((PP => sP.test(PP))).slice(0, 8).map((PP => PP.trim())),
        lP = null === JP ? "wasm memory unknown" : `wasm memory ${Math.round(JP/2**20)} MB`,
        wP = null === RP.panic ? "" : `, panic: ${(0,AP.i)(RP.panic)}`,
        IP = `${SP}: ${PP instanceof Error?PP.message:String(PP)}`;
      return `${(0,AP.o)(RP.kind,RP.refusedBytes)} ${IP} (${lP})${wP}${GP.length>0?` | ${GP.join(" < ")}`:""}`
    }
    const lP = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function wP(PP) {
      var JP;
      let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(PP instanceof Error) || !lP.test(PP.message)) return {};
      if (!("detached" in RP)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, fP.U)(null === (JP = (0, fP.O)(RP, "detached")) || void 0 === JP ? void 0 : JP.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const IP = 500;

    function gP(PP) {
      let JP = "[object Object]";
      try {
        JP = String(PP)
      } catch {}
      if ("[object Object]" !== JP) return JP;
      try {
        var RP, AP;
        return null !== (RP = null === (AP = JSON.stringify(PP)) || void 0 === AP ? void 0 : AP.slice(0, IP)) && void 0 !== RP ? RP : JP
      } catch {
        return JP
      }
    }
  },
  39405: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      g: () => sP,
      i: () => lP,
      k: () => SP,
      o: () => fP
    });
    const AP = /^alloc_failed (\d+) bytes$/;

    function fP(PP, JP) {
      return sP(PP, JP) ? `trap=alloc_failed ${JP} bytes` : `trap=${PP}`
    }

    function sP(PP, JP) {
      return "unreachable" === PP && JP > 0
    }

    function SP(PP, JP, RP) {
      const AP = function(PP) {
        return PP instanceof WebAssembly.RuntimeError ? /unreachable/i.test(PP.message) ? "unreachable" : /out of bounds/i.test(PP.message) ? "out_of_bounds" : "runtime_error" : (PP instanceof RangeError || PP instanceof Error && "InternalError" === PP.name) && /call stack|recursion/i.test(PP.message) ? "stack_overflow" : "js_error"
      }(PP);
      if ("unreachable" !== AP) return {
        kind: AP,
        panic: null,
        refusedBytes: 0
      };
      const fP = JP(),
        sP = RP();
      return {
        kind: AP,
        panic: sP > 0 ? null : fP,
        refusedBytes: sP
      }
    }
    const GP = 300;

    function lP(PP) {
      return PP.replace(/\s*\n\s*/g, " / ").slice(0, GP)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);