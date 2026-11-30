export const id = 246;
export const ids = [246];
export const modules = {
  38051: (CC, DC, lC) => {
    function oC(CC, DC, lC) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(CC, DC).getContext("2d", lC);
      const oC = document.createElement("canvas");
      return oC.width = CC, oC.height = DC, oC.getContext("2d", lC)
    }

    function aC(CC, DC) {
      return CC.getContext("2d", DC)
    }
    lC.d(DC, {
      e: () => aC,
      g: () => oC
    })
  },
  38294: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC
    });
    const oC = 1 << 20,
      aC = 1 << 21,
      PC = 1024,
      AC = 2048;

    function KC(CC, DC, lC) {
      const KC = CC + oC,
        LC = DC + PC,
        vC = lC + oC;
      return KC < 0 || KC >= aC || vC < 0 || vC >= aC || LC < 0 || LC >= AC ? -1 : (KC * aC + vC) * AC + LC
    }
  },
  38291: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC,
      d: () => AC,
      g: () => aC,
      j: () => PC,
      k: () => bC,
      o: () => vC,
      r: () => LC,
      v: () => KC
    });
    lC(4968);
    lC(38294);

    function oC(CC) {}

    function aC(CC) {}

    function PC(CC) {}

    function AC(CC) {}

    function KC(CC) {}

    function LC(CC, DC, lC) {}

    function vC(CC) {}

    function bC(CC) {}
  },
  38282: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => xC,
      e: () => yC,
      f: () => zC,
      i: () => ZC,
      k: () => fC,
      m: () => dC,
      o: () => MC,
      p: () => EC,
      q: () => XC,
      r: () => RC,
      s: () => sC,
      v: () => HC,
      y: () => uC,
      C: () => FC,
      D: () => gC,
      G: () => IC,
      J: () => qC
    });
    var oC = lC(5928),
      aC = lC(38286),
      PC = (lC(38291), lC(9));
    class AC {
      constructor(CC, DC) {
        this.memory = CC, this.access = DC, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.mc = 0, this.u32 = new PC.g(0), this.f32 = new PC.d(0), this.u8 = new PC.c(0), this.dataView = new PC.e(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.mc = this.access.mc(), this.buffer = (0, PC.I)(this.memory()), this.u32 = new PC.g(this.buffer, this.ptr, this.mc >>> 2), this.f32 = new PC.d(this.buffer, this.ptr, this.mc >>> 2), this.u8 = new PC.c(this.buffer, this.ptr, this.mc), this.dataView = new PC.e(this.buffer, this.ptr, this.mc)
      }
      ensureViews() {
        (0, PC.I)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(CC) {
        return !!this.fits(CC) || (this.dropped++, !1)
      }
      fits(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const lC = DC + CC;
        return lC <= this.mc || lC <= oC.Kc && 0 !== this.access.reserve(lC) && (this.refresh(), lC <= this.mc)
      }
      consume(CC) {
        const DC = this.cursor - CC;
        DC > 0 && CC > 0 && (this.ensureViews(), this.u8.copyWithin(0, CC, this.cursor)), this.cursor = DC > 0 ? DC : 0
      }
      writeRecord(CC, DC, lC, aC, PC) {
        if (!this.room(oC.qb)) return !1;
        const AC = this.cursor >>> 2;
        return this.u32[AC] = 65535 & CC | (65535 & DC) << 16, this.f32[AC + 1] = lC, this.f32[AC + 2] = aC, this.u32[AC + 3] = PC >>> 0, this.cursor += oC.qb, !0
      }
      writeOptions(CC, DC) {
        const lC = DC.byteLength,
          aC = oC.qb + (0, oC.pe)(lC);
        if (!this.fits(aC)) return !1;
        const PC = this.cursor,
          AC = PC >>> 2;
        this.u32[AC] = oC.ub.Options, this.u32[AC + 1] = lC, this.u32[AC + 2] = 0, this.u32[AC + 3] = CC >>> 0;
        const KC = PC + oC.qb;
        return this.u8.set(DC, KC), this.u8.fill(0, KC + lC, PC + aC), this.cursor += aC, !0
      }
      writeWorkerRecord(CC, DC, lC, aC, PC, AC) {
        const KC = AC.byteLength,
          LC = oC.Pd + (0, oC.pe)(KC);
        if (KC > oC.Md) return this.dropped++, !1;
        if (!this.room(LC)) return !1;
        const vC = this.cursor,
          bC = vC >>> 2;
        this.u32[bC] = CC >>> 0, this.u32[bC + 1] = 65535 & DC | (65535 & lC) << 16, this.u32[bC + 2] = aC >>> 0, this.u32[bC + 3] = PC >>> 0, this.u32[bC + 4] = KC;
        const cC = vC + oC.Pd;
        return this.u8.set(AC, cC), this.u8.fill(0, cC + KC, vC + LC), this.cursor += LC, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(CC, DC) {
        return this.writeNet(oC.Ub.Frame, CC, DC)
      }
      writeOpen(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(oC.Ub.Open, CC, LC(DC))
      }
      writeClose(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(oC.Ub.Close, CC, LC(DC))
      }
      writeNet(CC, DC, lC) {
        const aC = lC.byteLength,
          PC = oC.Sb + (0, oC.pe)(aC);
        if (aC > oC.Pb) return this.dropped++, !1;
        if (!this.room(PC)) return !1;
        const AC = this.cursor;
        this.u32[AC >>> 2] = aC, this.u32[1 + (AC >>> 2)] = (0, oC.le)(CC, DC);
        const KC = AC + oC.Sb;
        return this.u8.set(lC, KC), this.u8.fill(0, KC + aC, AC + PC), this.cursor += PC, !0
      }
      rc(CC, DC, lC) {
        const aC = oC.q + (0, oC.pe)(lC);
        if (!this.room(aC)) return -1;
        const PC = this.cursor;
        this.u32[PC >>> 2] = 65535 & CC | (65535 & DC) << 16, this.u32[1 + (PC >>> 2)] = lC;
        const AC = PC + oC.q;
        return this.u8.fill(0, AC, PC + aC), this.cursor += aC, AC
      }
      growForCmd(CC) {
        return this.fits(oC.q + (0, oC.pe)(CC), 0)
      }
      writeCmd(CC, DC, lC) {
        const oC = this.rc(CC, DC, lC.byteLength);
        return !(oC < 0) && (this.u8.set(lC, oC), !0)
      }
      copyWritten(CC, DC) {
        return this.ensureViews(), this.u8.slice(CC, CC + DC)
      }
    }
    const KC = new PC.c(0);

    function LC(CC) {
      if (0 === CC) return KC;
      const DC = new PC.c(oC.Qb);
      for (let lC = 0; lC < oC.Qb; lC++) DC[lC] = CC >>> 8 * lC & 255;
      return DC
    }
    class vC {
      constructor(CC, DC) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new AC(DC, {
          ptr: () => CC.Kh(),
          mc: () => CC.ZPC(),
          reserve: DC => CC.oAC(DC)
        }), this.net = new AC(DC, {
          ptr: () => CC.VPC(),
          mc: () => CC.JPC(),
          reserve: DC => CC.aAC(DC)
        }), this.worker = new AC(DC, {
          ptr: () => CC.eAC(),
          mc: () => CC.IAC(),
          reserve: DC => CC.PAC(DC)
        }), this.cmd = new AC(DC, {
          ptr: () => CC.cPC(),
          mc: () => CC.vPC(),
          reserve: DC => CC.bPC(DC)
        })
      }
      reset(CC, DC, lC) {
        this.input.consume(CC), this.worker.consume(DC), this.cmd.consume(lC)
      }
    }
    var bC = lC(4224),
      cC = lC(37988),
      hC = lC(3541),
      kC = lC(5920),
      QC = lC(38297);
    const rC = 1 << 24,
      yC = "coreFrame",
      iC = "fatalStatus",
      XC = "otherCall",
      RC = "coreRings",
      EC = "netIn",
      xC = "abi",
      nC = "netOut",
      wC = "workerOut",
      uC = "worldgenHost",
      jC = "eventWalker",
      SC = "netEvent",
      BC = "envEvent",
      sC = "sharedTables",
      ZC = "inputAction",
      UC = "frameSends",
      TC = new Set([jC, SC, BC, UC, ZC, sC]),
      dC = "wasmMemory",
      MC = "meshHost";

    function IC(CC, DC) {
      CC.forEachWorkerOut(((lC, aC, PC) => {
        if ((0, oC.fe)(lC)) try {
          var AC;
          null === (AC = DC.worldgen) || void 0 === AC || AC.take(lC, PC)
        } catch (LC) {
          CC.crash(uC, LC)
        } else try {
          var KC;
          null === (KC = DC.mesh) || void 0 === KC || KC.take(lC, aC, PC)
        } catch (LC) {
          CC.crash(MC, LC)
        }
      }))
    }
    const eC = 1048576;

    function qC(CC, DC) {
      let lC = !1;
      const oC = () => {
        lC = !1, DC()
      };
      return () => {
        !lC && CC.cursor >= eC && (lC = !0, queueMicrotask(oC))
      }
    }
    const tC = new Set([iC, XC, uC, MC]);

    function FC(CC) {
      return TC.has(CC.site) ? CC.error instanceof WebAssembly.RuntimeError || (0, aC.j)(CC.error) : !tC.has(CC.site) && CC.error instanceof Error
    }
    const JC = "events",
      OC = [],
      VC = "debugLog",
      HC = "terrainTextures",
      WC = "sunShadowTextures",
      mC = "joinWarm",
      fC = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      GC = new TextDecoder;

    function gC(CC, DC) {
      const {
        site: lC,
        error: aC,
        header: PC
      } = CC, AC = PC ? (0, oC.ae)(PC.lastError) : "noFrame", KC = `CORE-${lC===iC?AC:lC}`, LC = null === aC || void 0 === aC ? "" : ` ${(0,cC.l)(aC)}`, vC = {
        site: lC,
        wasmBuild: DC.wasm,
        clientVersion: DC.client
      };
      return PC && (vC.status = String(PC.status), vC.lastError = AC, vC.lastErrorCode = String(PC.lastError), vC.lastErrorDetail = String(PC.lastErrorDetail), vC.errorCount = String(PC.errorCount), vC.frameIndex = String(PC.frameIndex), vC.tickIndex = String(PC.tickIndex)), {
        code: KC,
        message: `core ${lC}, last error ${AC};${LC}`,
        details: vC
      }
    }
    class zC {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = CC, this.memory = DC, this.handlers = lC, this.webGpu = oC, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: OC,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new vC(CC, DC)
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
      framePaces(CC) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.SPC(CC)
        } catch (DC) {
          return this.crash(yC, DC), !1
        }
      }
      renderMid(CC) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return oC.Kb.Refused;
        try {
          return this.core.Pi(CC, this.rings.input.cursor)
        } catch (DC) {
          return this.crash(yC, DC), oC.Kb.Refused
        }
      }
      midRefusal(CC) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.FPC) return rC;
        try {
          return this.core.FPC(CC)
        } catch (DC) {
          return this.crash(yC, DC), rC
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(CC, DC) {
        var lC;
        let PC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: AC,
          net: KC,
          worker: LC,
          cmd: vC
        } = this.rings, bC = KC.cursor, cC = DC && !this.drawsHeld;
        let hC = oC.K.Fatal;
        const rC = AC.cursor,
          XC = LC.cursor,
          RC = vC.cursor;
        let xC, nC = null;
        const wC = this.handlers.onSends;
        try {
          const DC = (cC ? oC.ab.Draws : 0) | (PC ? oC.ab.NetAll : 0) | (wC ? oC.ab.StopForSends : 0);
          hC = (0, QC.g)((() => {
            let lC = this.core.frame(CC, rC, KC.cursor, XC, DC, RC);
            for (; lC === oC.sd && wC;) {
              var aC;
              if (xC ??= null === (aC = this.gameHost) || void 0 === aC ? void 0 : aC.takeFault(), void 0 === xC && !this.takeSends(wC)) return oC.K.Fatal;
              lC = this.core.Qi()
            }
            return lC
          }))
        } catch (HC) {
          nC = {
            error: HC
          }
        }
        xC ??= null === (lC = this.gameHost) || void 0 === lC ? void 0 : lC.takeFault();
        const uC = this.stopped || null !== nC || void 0 !== xC;
        this.rings.reset(uC ? AC.cursor : rC, uC ? LC.cursor : XC, uC ? vC.cursor : RC);
        const BC = null === nC && void 0 === xC,
          sC = BC && !this.stopped && hC === oC.K.Fatal && 0 === this.core.qk(),
          ZC = BC && !sC ? this.headerView() : null,
          UC = sC ? {
            ...null !== (TC = this.lastHeader) && void 0 !== TC ? TC : (0, oC.te)(new Uint32Array(oC.cb)),
            status: oC.K.Fatal,
            lastError: oC.J.CoreBusy,
            lastErrorDetail: 0
          } : null === ZC ? null : (0, oC.te)(ZC);
        var TC;
        null !== UC && (this.lastHeader = UC);
        const dC = null !== UC && hC !== oC.K.Fatal,
          MC = dC && null !== ZC ? ZC[oC.gb.NetInKept] : 0,
          IC = dC && MC <= bC && MC % 4 === 0 ? MC : null;
        var eC, qC;
        null !== UC && null !== IC && hC === oC.K.Errors && (null === (eC = (qC = this.handlers).onErrors) || void 0 === eC || eC.call(qC, UC));
        const tC = null === IC ? OC : this.readEvents(bC);
        if (KC.consume(bC - (null !== IC && void 0 !== IC ? IC : 0)), this.netKept = null !== IC && void 0 !== IC ? IC : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== nC) return this.crash(yC, void 0 === xC || xC instanceof aC.d ? nC.error : xC), !1;
        if (void 0 !== xC || null === UC) return this.crashOn(yC, xC), !1;
        if (sC) return this.crash(iC, null), !1;
        const FC = this.headerView()[oC.gb.FrameDraw];
        if (this.lastFrameKind = (0, kC.c)(cC, FC), hC === oC.K.Fatal) return this.crash(iC, null), !1;
        if (null === IC) return this.crash(EC, `the core kept ${MC} of ${bC} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const CC = this.frameEvents,
            DC = this.headerView();
          CC.ptr = DC[oC.gb.EventsPtr], CC.len = DC[oC.gb.EventsLen], CC.net = tC, CC.kind = this.lastFrameKind;
          try {
            this.eventWalker(CC)
          } catch (HC) {
            return this.crashOn(jC, HC), !1
          }
          return this.handEnvEvents()
        }
        for (const oC of tC) {
          if (this.stopped) return !1;
          try {
            var JC, VC;
            null === (JC = (VC = this.handlers).onNetEvent) || void 0 === JC || JC.call(VC, oC)
          } catch (HC) {
            return this.crashOn(SC, HC), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const PC of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var CC, DC;
            null === (CC = (DC = this.handlers).onReconnectGrace) || void 0 === CC || CC.call(DC, PC)
          } catch (aC) {
            return this.crashOn(SC, aC), !1
          }
        }
        for (const PC of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var lC, oC;
            null === (lC = (oC = this.handlers).onEnvEvent) || void 0 === lC || lC.call(oC, PC)
          } catch (aC) {
            return this.crashOn(BC, aC), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(CC) {
        this.eventWalker = CC
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: CC
        } = this.rings;
        try {
          const DC = this.unsentUiPrefs;
          DC && CC.writeRecord(oC.ub.UiPrefs, 0, DC.nametagCutDistance, 0, (0, oC.xe)(DC)) && (this.unsentUiPrefs = null);
          const lC = this.unsentEnvPrefs;
          lC && CC.writeRecord(oC.ub.EnvPrefs, (0, oC.de)(lC), lC.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const aC = this.unsentLookPrefs;
          aC && CC.writeRecord(oC.ub.Sensitivity, 0, aC.mouse, aC.touch, (0, hC.g)(aC.fovPercent)) && (this.unsentLookPrefs = null);
          let PC = 0;
          for (const {
              aux: oC,
              payload: AC
            }
            of this.unsentOptions) {
            if (!CC.writeOptions(oC, AC)) {
              if (CC.cursor > 0) break;
              this.optionsDropped++
            }
            PC++
          }
          PC > 0 && this.unsentOptions.splice(0, PC)
        } catch (DC) {
          return this.crash(RC, DC), !1
        }
        return !0
      }
      setHoldDraws(CC) {
        this.drawsHeld = CC
      }
      setUiPrefs(CC) {
        this.unsentUiPrefs = {
          ...CC
        }
      }
      setEnvPrefs(CC) {
        this.unsentEnvPrefs = {
          ...CC
        }
      }
      setLookPrefs(CC) {
        this.unsentLookPrefs = {
          ...CC
        }
      }
      queueOptions(CC, DC) {
        return !this.isStopped && (DC.byteLength > oC.$b.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: CC,
          payload: DC
        }), !0))
      }
      setChunkCap(CC) {
        return this.callCore("setChunkCap", null, (DC => DC.rAC(CC)))
      }
      shedMemory(CC) {
        const DC = this.callCore("shedMemory", null, (DC => DC.BAC(CC)));
        return 0 === DC ? null : DC
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (CC => {
          CC.zPC()
        }))
      }
      addDistanceInUse() {
        const CC = this.callCore("addDistanceInUse", null, (CC => CC.DPC()));
        return 0 === CC ? null : CC
      }
      setChunkAddDistance(CC, DC) {
        return this.callCore("setChunkAddDistance", !1, (lC => lC.kAC(CC, DC)))
      }
      setGameHost(CC) {
        return this.callCore("setGameHost", !1, (DC => (DC.jPC(CC), this.gameHost = CC, !0)))
      }
      setAntiCheatProbes(CC) {
        return this.callCore("setAntiCheatProbes", !1, (DC => DC.cAC(CC)))
      }
      setAmbientOcclusion(CC) {
        this.callCore("setAmbientOcclusion", void 0, (DC => {
          DC.bAC(CC)
        }))
      }
      setPoseLod(CC) {
        this.callCore("setPoseLod", void 0, (DC => {
          DC.RAC(CC)
        }))
      }
      setDebugLog(CC, DC) {
        this.callCore(VC, void 0, (lC => {
          lC.Ki(CC, DC)
        }))
      }
      takeDebugLog(CC) {
        return this.callCore(VC, [], (DC => DC.Li(CC)))
      }
      setTextureLayers(CC) {
        return this.callCore("setTextureLayers", !1, (DC => DC.SAC(CC)))
      }
      setBlockColours(CC) {
        let {
          blocks: DC,
          counts: lC,
          values: oC
        } = CC;
        return this.callCore("setBlockColours", !1, (CC => CC.UaC(DC, lC, oC)))
      }
      terrainTextureNames() {
        return this.callCore(HC, [], (CC => CC.dAC()))
      }
      setTerrainTextures(CC, DC, lC, oC) {
        return this.callCore(HC, !1, (aC => aC.jAC(CC, lC, DC, oC)))
      }
      setShaderPack(CC, DC, lC, oC, aC, PC) {
        return this.callCore("setShaderPack", !1, (AC => {
          var KC, LC;
          return null !== (KC = null === (LC = AC.nAC) || void 0 === LC ? void 0 : LC.call(AC, CC, DC, lC, oC, aC, PC)) && void 0 !== KC && KC
        }))
      }
      warmBeforeJoin(CC, DC) {
        DC !== fC.Joined && (0, bC.c)(this.webGpu) || this.callCore(mC, void 0, (lC => {
          var oC;
          null === (oC = lC.uPC) || void 0 === oC || oC.call(lC, CC, DC)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(mC, null, (CC => {
          var DC, lC;
          return null !== (DC = null === (lC = CC.daC) || void 0 === lC ? void 0 : lC.call(CC)) && void 0 !== DC ? DC : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(WC, null, (CC => {
          var DC, lC;
          return null !== (DC = null === (lC = CC.sAC) || void 0 === lC ? void 0 : lC.call(CC)) && void 0 !== DC ? DC : null
        }))
      }
      setSunShadowTexture(CC, DC, lC, oC, aC) {
        this.callCore(WC, void 0, (PC => {
          var AC;
          null === (AC = PC.wAC) || void 0 === AC || AC.call(PC, CC, DC, lC, oC, aC)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(WC, [], (CC => {
          var DC, lC;
          return null !== (DC = null === (lC = CC.UAC) || void 0 === lC ? void 0 : lC.call(CC)) && void 0 !== DC ? DC : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(WC, null, (CC => {
          var DC, lC;
          return null !== (DC = null === (lC = CC.ZAC) || void 0 === lC ? void 0 : lC.call(CC)) && void 0 !== DC ? DC : null
        }))
      }
      callCore(CC, DC, lC) {
        if (this.stopped) return DC;
        try {
          return lC(this.core)
        } catch (oC) {
          return this.crash(CC, oC), DC
        }
      }
      readEvents(CC) {
        this.netOffsets.length = 0;
        const DC = this.headerView(),
          lC = DC[oC.gb.EventsPtr],
          aC = DC[oC.gb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === aC) return OC;
        const PC = [],
          AC = this.memory().buffer;
        if (lC % 4 !== 0 || lC + aC > AC.byteLength) return this.crash(JC, `events of ${aC} bytes at ${lC} outside ${AC.byteLength} bytes of memory`), OC;
        const KC = new DataView(AC, lC, aC),
          LC = this.rings.net,
          vC = (DC, lC) => DC + lC <= CC ? LC.copyWritten(DC, lC) : null;
        let bC = 0;
        for (; bC < aC;) {
          const CC = bC + oC.T,
            DC = CC <= aC ? KC.getUint32(bC, !0) : -1,
            LC = DC >>> 16;
          if (DC < 0 || LC > aC - CC) return this.crash(JC, `event record at ${bC} overruns its ${aC} bytes`), OC;
          const BC = 65535 & DC,
            sC = DC => KC.getUint32(CC + 4 * DC, !0);
          if (BC === oC.V.RawMessage) {
            const CC = LC >= oC.Mc.BYTES ? 65535 & sC(1) : -1,
              DC = CC === oC.Mc.STRING_TYPE,
              lC = LC === (DC ? oC.Mc.STRING_TYPE_BYTES : oC.Mc.BYTES) ? vC(sC(2), sC(3)) : null,
              aC = DC && lC ? vC(sC(4), sC(5)) : null;
            if (!lC || DC && !aC) return this.crash(JC, `RawMessage at ${bC} of ${LC} bytes names bytes outside net-in`), OC;
            this.netOffsets.push(bC), PC.push({
              type: "message",
              conn: sC(0),
              IA: CC,
              payloadKind: sC(1) >>> 16,
              payload: lC,
              stringType: aC ? GC.decode(aC) : null
            })
          } else if (BC === oC.V.CoreErrors) {
            var cC, hC;
            const CC = LC >= 4 ? sC(0) : -1;
            if (CC < 0 || CC > oC.F.PAIRS_MAX || LC !== 4 * (oC.F.FIXED_WORDS + oC.F.PAIR_WORDS * CC)) return this.crash(JC, `CoreErrors at ${bC} of ${LC} bytes`), OC;
            const DC = [];
            for (let lC = 0; lC < CC; lC++) DC.push({
              code: sC(1 + 2 * lC),
              detail: sC(2 + 2 * lC)
            });
            null === (cC = (hC = this.handlers).onCoreErrors) || void 0 === cC || cC.call(hC, DC, sC(1 + 2 * CC))
          } else if (BC === oC.V.RenderReload) {
            var kC, QC;
            if (LC !== oC.Yc.BYTES) return this.crash(JC, `RenderReload at ${bC} of ${LC} bytes`), OC;
            null === (kC = (QC = this.handlers).onRenderReload) || void 0 === kC || kC.call(QC, sC(0), sC(1), sC(2))
          } else if (BC === oC.V.JoinPreloadEnded) {
            var rC, yC;
            if (LC !== oC.Ab.BYTES) return this.crash(JC, `JoinPreloadEnded at ${bC} of ${LC} bytes`), OC;
            null === (rC = (yC = this.handlers).onJoinPreloadEnded) || void 0 === rC || rC.call(yC, {
              chunks: sC(oC.Ab.CHUNKS),
              bytes: sC(oC.Ab.BYTES_HELD),
              asked: sC(oC.Ab.ASKED),
              replaced: sC(oC.Ab.REPLACED),
              dropped: sC(oC.Ab.DROPPED)
            })
          } else if (BC === oC.V.Images) {
            var iC, XC;
            null === (iC = (XC = this.handlers).onImages) || void 0 === iC || iC.call(XC, new Uint8Array(AC.slice(lC + CC, lC + CC + LC)))
          } else if (BC === oC.V.ModelRequests)
            for (let lC = 0; lC < LC >>> 2; lC++) {
              var RC, EC;
              null === (RC = (EC = this.handlers).onModelRequest) || void 0 === RC || RC.call(EC, sC(lC))
            } else if (BC === oC.V.ModelTaken) {
              var xC, nC;
              if (LC < 4) return this.crash(JC, `ModelTaken at ${bC} of ${LC} bytes`), OC;
              const CC = new Uint32Array((LC >>> 2) - 1);
              for (let DC = 0; DC < CC.length; DC++) CC[DC] = sC(1 + DC);
              null === (xC = (nC = this.handlers).onModelTaken) || void 0 === xC || xC.call(nC, sC(0), CC)
            } else if (BC === oC.V.TerrainTexturesWanted) {
            var wC, uC;
            if (0 !== LC) return this.crash(JC, `TerrainTexturesWanted at ${bC} of ${LC} bytes`), OC;
            null === (wC = (uC = this.handlers).onTerrainTexturesWanted) || void 0 === wC || wC.call(uC)
          } else if (BC === oC.V.KeepAliveDue) {
            var jC, SC;
            if (LC > oC.Db) return this.crash(JC, `KeepAliveDue at ${bC} of ${LC} bytes`), OC;
            null === (jC = (SC = this.handlers).onKeepAlive) || void 0 === jC || jC.call(SC, new Uint8Array(AC, lC + CC, LC).slice())
          } else if (BC === oC.V.ConnectionState) {
            if (LC !== oC.u) return this.crash(JC, `ConnectionState at ${bC} of ${LC} bytes`), OC;
            this.netOffsets.push(bC), PC.push({
              type: "connection",
              conn: sC(0),
              phase: sC(1),
              code: 0 | sC(2)
            })
          } else if (BC === oC.V.EnvLighting || BC === oC.V.SkyImages) {
            if (LC !== (BC === oC.V.EnvLighting ? oC.S : oC.xd)) return this.crash(JC, `event ${BC} at ${bC} of ${LC} bytes`), OC;
            this.envEvents.push({
              kind: BC,
              payload: new Uint8Array(AC.slice(lC + CC, lC + CC + LC))
            })
          } else if (BC === oC.V.ReconnectGrace) {
            if (LC !== oC.oc) return this.crash(JC, `ReconnectGrace at ${bC} of ${LC} bytes`), OC;
            const CC = sC(2);
            this.graceEvents.push({
              conn: sC(0),
              graceMs: sC(1),
              sessionBased: 0 !== (CC & oC.Qc.SessionBased),
              replayOffer: 0 !== (CC & oC.Qc.ReplayOffer)
            })
          }
          bC = CC + (0, oC.pe)(LC)
        }
        return PC
      }
      takeSends(CC) {
        this.atSendsStop = !0;
        try {
          CC()
        } catch (DC) {
          this.crashOn(UC, DC)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(CC) {
        this.forEachOut(nC, "net-out", oC.gb.NetOutPtr, oC.gb.NetOutLen, oC.Sb, 0, ((DC, lC, aC, PC) => {
          const AC = (0, oC.je)(lC);
          AC === oC.Ub.Frame ? CC((0, oC.ie)(lC), aC) : this.crash(nC, `net-out record at ${PC} is kind ${AC}, not a frame`)
        }))
      }
      forEachWorkerOut(CC) {
        this.forEachOut(wC, "worker-out", oC.gb.WorkerOutPtr, oC.gb.WorkerOutLen, oC.Jd, 4, ((DC, lC, aC, PC) => {
          const AC = 255 & DC,
            KC = AC === oC.Vd.Init ? this.initOf(aC, PC) : aC;
          null !== KC && CC(AC, DC >>> 8 & 16777215, KC)
        }))
      }
      initOf(CC, DC) {
        const lC = this.memory().buffer;
        if (CC.byteLength !== oC.kb) return this.crash(wC, `worker-out Init record at ${DC} is ${CC.byteLength} bytes, not a view`), null;
        const aC = new DataView(CC.buffer, CC.byteOffset, oC.kb),
          PC = aC.getUint32(0, !0),
          AC = aC.getUint32(4, !0);
        return PC + AC > lC.byteLength ? (this.crash(wC, `worker-out Init record at ${DC} names ${AC} bytes at ${PC} outside ${lC.byteLength} bytes of memory`), null) : new Uint8Array(lC, PC, AC)
      }
      forEachOut(CC, DC, lC, aC, PC, AC, KC) {
        if (!this.headerReadable()) return;
        const LC = this.headerView(),
          vC = LC[lC],
          bC = LC[aC];
        if (0 === bC) return;
        const cC = this.memory().buffer;
        if (vC % 4 !== 0 || vC + bC > cC.byteLength) return void this.crash(CC, `${DC} of ${bC} bytes at ${vC} outside ${cC.byteLength} bytes of memory`);
        const hC = new DataView(cC, vC, bC);
        let kC = 0;
        for (; kC < bC;) {
          const lC = kC + PC,
            aC = lC <= bC ? hC.getUint32(kC + AC, !0) : -1;
          if (aC < 0 || aC > bC - lC) return void this.crash(CC, `${DC} record at ${kC} overruns its ${bC} bytes`);
          if (KC(hC.getUint32(kC, !0), hC.getUint32(kC + 4, !0), new Uint8Array(cC, vC + lC, aC), kC), this.stopped) return;
          kC = lC + (0, oC.pe)(aC)
        }
      }
      forEachEvent(CC) {
        if (this.stopped || null === this.lastHeader) return;
        const DC = this.headerView(),
          lC = DC[oC.gb.EventsPtr],
          aC = DC[oC.gb.EventsLen];
        if (0 === aC) return;
        const PC = this.memory().buffer;
        if (lC % 4 !== 0 || lC + aC > PC.byteLength) return void this.crash(JC, `events of ${aC} bytes at ${lC} outside ${PC.byteLength} bytes of memory`);
        const AC = new DataView(PC, lC, aC);
        let KC = 0;
        for (; KC < aC;) {
          const DC = KC + oC.T,
            lC = DC <= aC ? AC.getUint32(KC, !0) : -1,
            PC = lC >>> 16;
          if (lC < 0 || PC > aC - DC) return void this.crash(JC, `event record at ${KC} overruns its ${aC} bytes`);
          CC(65535 & lC, AC, DC, PC), KC = DC + (0, oC.pe)(PC)
        }
      }
      crashOn(CC, DC) {
        DC instanceof aC.d ? this.crash(JC, DC.message) : this.crash(CC, DC)
      }
      crash(CC, DC) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: CC,
          error: DC,
          header: this.lastHeader
        }))
      }
      headerWord(CC) {
        return this.headerReadable() ? this.headerView()[CC] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(CC) {
        const DC = this.loadCountWords();
        return null !== DC && (CC.chunksReceived = DC[oC.Jb.ChunksReceived], CC.chunksCancelled = this.headerView()[oC.gb.ChunksCancelled], CC.chunksStored = DC[oC.Jb.ChunksStored], CC.jobsSent = DC[oC.Jb.JobsSent], CC.jobsDone = DC[oC.Jb.JobsDone], CC.jobsInFlight = DC[oC.Jb.JobsInFlight], CC.workersLive = DC[oC.Jb.WorkersLive], CC.workersRetired = DC[oC.Jb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var CC, DC;
        const lC = null !== (CC = null === (DC = this.loadCountWords()) || void 0 === DC ? void 0 : DC[oC.Jb.ViewQueuedPrograms]) && void 0 !== CC ? CC : 0;
        return 0 === lC ? null : lC - 1
      }
      readFirstViewWait(CC, DC) {
        const lC = this.loadCountWords();
        return null === lC ? null : [lC[oC.Jb.FirstViewLinkMs], lC[oC.Jb.FirstViewTerrainMs], lC[oC.Jb.FirstViewHeldMs], lC[oC.Jb.FirstViewOtherMs], lC[oC.Jb.FirstViewGaps], lC[oC.Jb.FirstViewGapMs], CC, DC]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const CC = this.core.Ai();
        if (0 === CC) return null;
        const DC = this.memory().buffer;
        return DC !== this.loadCountsBuffer && (this.loadCountsBuffer = DC, this.loadCounts = new Uint32Array(DC, CC, oC.Eb)), this.loadCounts
      }
      headerView() {
        const CC = this.memory().buffer;
        return CC !== this.headerBuffer && (this.headerBuffer = CC, this.header = new Uint32Array(CC, this.core.qk(), oC.cb)), this.header
      }
    }
  },
  38297: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      g: () => PC
    });
    var oC = lC(5801);
    let aC = null;

    function PC(CC) {
      aC = {
        scanned: !1
      };
      try {
        return CC()
      } finally {
        aC = null
      }
    }

    function AC() {
      const CC = aC;
      if (null === CC) return (0, oC.e)();
      const DC = (0, oC.e)(!CC.scanned);
      return CC.scanned = !0, DC
    }
  },
  38373: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    const oC = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  38156: (CC, DC, lC) => {
    function oC() {
      return lC(38164)
    }

    function aC() {
      return lC(38168)
    }

    function PC(CC) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(CC)
    }
    lC.d(DC, {
      d: () => PC,
      h: () => oC,
      k: () => aC
    })
  },
  37988: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      f: () => vC,
      j: () => AC,
      l: () => cC
    });
    var oC = lC(37977),
      aC = lC(9);
    const PC = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function AC(CC) {
      if (CC instanceof WebAssembly.RuntimeError) return !0;
      const DC = CC instanceof Error ? CC.stack : void 0;
      return "string" === typeof DC && PC.test(DC)
    }

    function KC(CC, DC, lC) {
      var aC;
      const AC = CC instanceof Error ? CC.name : "thrown",
        KC = (CC instanceof Error && null !== (aC = CC.stack) && void 0 !== aC ? aC : "").split("\n").filter((CC => PC.test(CC))).slice(0, 8).map((CC => CC.trim())),
        LC = null === DC ? "wasm memory unknown" : `wasm memory ${Math.round(DC/2**20)} MB`,
        vC = null === lC.panic ? "" : `, panic: ${(0,oC.h)(lC.panic)}`,
        bC = `${AC}: ${CC instanceof Error?CC.message:String(CC)}`;
      return `${(0,oC.l)(lC.kind,lC.refusedBytes)} ${bC} (${LC})${vC}${KC.length>0?` | ${KC.join(" < ")}`:""}`
    }
    const LC = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function vC(CC) {
      var DC;
      let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(CC instanceof Error) || !LC.test(CC.message)) return {};
      if (!("detached" in lC)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, aC.U)(null === (DC = (0, aC.O)(lC, "detached")) || void 0 === DC ? void 0 : DC.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const bC = 500;

    function cC(CC) {
      let DC = "[object Object]";
      try {
        DC = String(CC)
      } catch {}
      if ("[object Object]" !== DC) return DC;
      try {
        var lC, oC;
        return null !== (lC = null === (oC = JSON.stringify(CC)) || void 0 === oC ? void 0 : oC.slice(0, bC)) && void 0 !== lC ? lC : DC
      } catch {
        return DC
      }
    }
  },
  38164: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38168: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  },
  37977: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC,
      e: () => PC,
      h: () => LC,
      k: () => AC,
      l: () => aC
    });
    const oC = /^alloc_failed (\d+) bytes$/;

    function aC(CC, DC) {
      return PC(CC, DC) ? `trap=alloc_failed ${DC} bytes` : `trap=${CC}`
    }

    function PC(CC, DC) {
      return "unreachable" === CC && DC > 0
    }

    function AC(CC, DC, lC) {
      const oC = function(CC) {
        return CC instanceof WebAssembly.RuntimeError ? /unreachable/i.test(CC.message) ? "unreachable" : /out of bounds/i.test(CC.message) ? "out_of_bounds" : "runtime_error" : (CC instanceof RangeError || CC instanceof Error && "InternalError" === CC.name) && /call stack|recursion/i.test(CC.message) ? "stack_overflow" : "js_error"
      }(CC);
      if ("unreachable" !== oC) return {
        kind: oC,
        panic: null,
        refusedBytes: 0
      };
      const aC = DC(),
        PC = lC();
      return {
        kind: oC,
        panic: PC > 0 ? null : aC,
        refusedBytes: PC
      }
    }
    const KC = 300;

    function LC(CC) {
      return CC.replace(/\s*\n\s*/g, " / ").slice(0, KC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);