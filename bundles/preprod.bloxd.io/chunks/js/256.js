export const id = 256;
export const ids = [256];
export const modules = {
  38316: (FF, jF, pF) => {
    function HF(FF, jF, pF) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(FF, jF).getContext("2d", pF);
      const HF = document.createElement("canvas");
      return HF.width = FF, HF.height = jF, HF.getContext("2d", pF)
    }

    function oF(FF, jF) {
      return FF.getContext("2d", jF)
    }
    pF.d(jF, {
      e: () => oF,
      f: () => HF
    })
  },
  38563: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF
    });
    const HF = 1 << 20,
      oF = 1 << 21,
      vF = 1024,
      WF = 2048;

    function tF(FF, jF, pF) {
      const tF = FF + HF,
        KF = jF + vF,
        zF = pF + HF;
      return tF < 0 || tF >= oF || zF < 0 || zF >= oF || KF < 0 || KF >= WF ? -1 : (tF * oF + zF) * WF + KF
    }
  },
  38555: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF,
      f: () => WF,
      i: () => oF,
      j: () => vF,
      l: () => CF,
      p: () => zF,
      q: () => KF,
      t: () => tF
    });
    pF(4094);
    pF(38563);

    function HF(FF) {}

    function oF(FF) {}

    function vF(FF) {}

    function WF(FF) {}

    function tF(FF) {}

    function KF(FF, jF, pF) {}

    function zF(FF) {}

    function CF(FF) {}
  },
  38545: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => hF,
      g: () => ZF,
      i: () => rF,
      k: () => MF,
      o: () => wF,
      s: () => xF,
      t: () => fF,
      u: () => DF,
      y: () => JF,
      z: () => RF,
      B: () => IF,
      F: () => eF,
      G: () => YF,
      H: () => nF,
      K: () => uF,
      O: () => aF,
      S: () => EF
    });
    var HF = pF(6064),
      oF = pF(38551),
      vF = (pF(38555), pF(4));
    class WF {
      constructor(FF, jF) {
        this.memory = FF, this.access = jF, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.Nq = 0, this.u32 = new vF.j(0), this.f32 = new vF.f(0), this.u8 = new vF.d(0), this.dataView = new vF.i(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.Nq = this.access.Nq(), this.buffer = (0, vF.D)(this.memory()), this.u32 = new vF.j(this.buffer, this.ptr, this.Nq >>> 2), this.f32 = new vF.f(this.buffer, this.ptr, this.Nq >>> 2), this.u8 = new vF.d(this.buffer, this.ptr, this.Nq), this.dataView = new vF.i(this.buffer, this.ptr, this.Nq)
      }
      ensureViews() {
        (0, vF.D)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(FF) {
        return !!this.fits(FF) || (this.dropped++, !1)
      }
      fits(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const pF = jF + FF;
        return pF <= this.Nq || pF <= HF.Nc && 0 !== this.access.reserve(pF) && (this.refresh(), pF <= this.Nq)
      }
      consume(FF) {
        const jF = this.cursor - FF;
        jF > 0 && FF > 0 && (this.ensureViews(), this.u8.copyWithin(0, FF, this.cursor)), this.cursor = jF > 0 ? jF : 0
      }
      writeRecord(FF, jF, pF, oF, vF) {
        if (!this.room(HF.nb)) return !1;
        const WF = this.cursor >>> 2;
        return this.u32[WF] = 65535 & FF | (65535 & jF) << 16, this.f32[WF + 1] = pF, this.f32[WF + 2] = oF, this.u32[WF + 3] = vF >>> 0, this.cursor += HF.nb, !0
      }
      writeOptions(FF, jF) {
        const pF = jF.byteLength,
          oF = HF.nb + (0, HF.Be)(pF);
        if (!this.fits(oF)) return !1;
        const vF = this.cursor,
          WF = vF >>> 2;
        this.u32[WF] = HF.rb.Options, this.u32[WF + 1] = pF, this.u32[WF + 2] = 0, this.u32[WF + 3] = FF >>> 0;
        const tF = vF + HF.nb;
        return this.u8.set(jF, tF), this.u8.fill(0, tF + pF, vF + oF), this.cursor += oF, !0
      }
      writeWorkerRecord(FF, jF, pF, oF, vF, WF) {
        const tF = WF.byteLength,
          KF = HF.Sd + (0, HF.Be)(tF);
        if (tF > HF.Qd) return this.dropped++, !1;
        if (!this.room(KF)) return !1;
        const zF = this.cursor,
          CF = zF >>> 2;
        this.u32[CF] = FF >>> 0, this.u32[CF + 1] = 65535 & jF | (65535 & pF) << 16, this.u32[CF + 2] = oF >>> 0, this.u32[CF + 3] = vF >>> 0, this.u32[CF + 4] = tF;
        const qF = zF + HF.Sd;
        return this.u8.set(WF, qF), this.u8.fill(0, qF + tF, zF + KF), this.cursor += KF, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(FF, jF) {
        return this.writeNet(HF.bc.Frame, FF, jF)
      }
      writeOpen(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(HF.bc.Open, FF, KF(jF))
      }
      writeClose(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(HF.bc.Close, FF, KF(jF))
      }
      writeNet(FF, jF, pF) {
        const oF = pF.byteLength,
          vF = HF.Zb + (0, HF.Be)(oF);
        if (oF > HF.Vb) return this.dropped++, !1;
        if (!this.room(vF)) return !1;
        const WF = this.cursor;
        this.u32[WF >>> 2] = oF, this.u32[1 + (WF >>> 2)] = (0, HF.we)(FF, jF);
        const tF = WF + HF.Zb;
        return this.u8.set(pF, tF), this.u8.fill(0, tF + oF, WF + vF), this.cursor += vF, !0
      }
      Dq(FF, jF, pF) {
        const oF = HF.u + (0, HF.Be)(pF);
        if (!this.room(oF)) return -1;
        const vF = this.cursor;
        this.u32[vF >>> 2] = 65535 & FF | (65535 & jF) << 16, this.u32[1 + (vF >>> 2)] = pF;
        const WF = vF + HF.u;
        return this.u8.fill(0, WF, vF + oF), this.cursor += oF, WF
      }
      growForCmd(FF) {
        return this.fits(HF.u + (0, HF.Be)(FF), 0)
      }
      writeCmd(FF, jF, pF) {
        const HF = this.Dq(FF, jF, pF.byteLength);
        return !(HF < 0) && (this.u8.set(pF, HF), !0)
      }
      copyWritten(FF, jF) {
        return this.ensureViews(), this.u8.slice(FF, FF + jF)
      }
    }
    const tF = new vF.d(0);

    function KF(FF) {
      if (0 === FF) return tF;
      const jF = new vF.d(HF.Wb);
      for (let pF = 0; pF < HF.Wb; pF++) jF[pF] = FF >>> 8 * pF & 255;
      return jF
    }
    class zF {
      constructor(FF, jF) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new WF(jF, {
          ptr: () => FF.ig(),
          Nq: () => FF.WWF(),
          reserve: jF => FF.LWF(jF)
        }), this.net = new WF(jF, {
          ptr: () => FF.ZWF(),
          Nq: () => FF.sWF(),
          reserve: jF => FF.xWF(jF)
        }), this.worker = new WF(jF, {
          ptr: () => FF.WtF(),
          Nq: () => FF.vtF(),
          reserve: jF => FF.fWF(jF)
        }), this.cmd = new WF(jF, {
          ptr: () => FF.UvF(),
          Nq: () => FF.BvF(),
          reserve: jF => FF.AvF(jF)
        })
      }
      reset(FF, jF, pF) {
        this.input.consume(FF), this.worker.consume(jF), this.cmd.consume(pF)
      }
    }
    var CF = pF(4281),
      qF = pF(38253),
      gF = pF(3524),
      iF = pF(6062),
      lF = pF(38572);
    const sF = 1 << 24,
      ZF = "coreFrame",
      yF = "fatalStatus",
      JF = "otherCall",
      RF = "coreRings",
      DF = "netIn",
      hF = "abi",
      bF = "netOut",
      OF = "workerOut",
      YF = "worldgenHost",
      XF = "eventWalker",
      QF = "netEvent",
      mF = "envEvent",
      IF = "sharedTables",
      MF = "inputAction",
      TF = "frameSends",
      LF = new Set([XF, QF, mF, TF, MF, IF]),
      xF = "wasmMemory",
      fF = "meshHost";

    function aF(FF, jF) {
      FF.forEachWorkerOut(((pF, oF, vF) => {
        if ((0, HF.le)(pF)) try {
          var WF;
          null === (WF = jF.worldgen) || void 0 === WF || WF.take(pF, vF)
        } catch (KF) {
          FF.crash(YF, KF)
        } else try {
          var tF;
          null === (tF = jF.mesh) || void 0 === tF || tF.take(pF, oF, vF)
        } catch (KF) {
          FF.crash(fF, KF)
        }
      }))
    }
    const VF = 1048576;

    function EF(FF, jF) {
      let pF = !1;
      const HF = () => {
        pF = !1, jF()
      };
      return () => {
        !pF && FF.cursor >= VF && (pF = !0, queueMicrotask(HF))
      }
    }
    const dF = new Set([yF, JF, YF, fF]);

    function nF(FF) {
      return LF.has(FF.site) ? FF.error instanceof WebAssembly.RuntimeError || (0, oF.h)(FF.error) : !dF.has(FF.site) && FF.error instanceof Error
    }
    const BF = "events",
      AF = [],
      UF = "debugLog",
      eF = "terrainTextures",
      GF = "sunShadowTextures",
      SF = "joinWarm",
      wF = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      cF = new TextDecoder;

    function uF(FF, jF) {
      const {
        site: pF,
        error: oF,
        header: vF
      } = FF, WF = vF ? (0, HF.ge)(vF.lastError) : "noFrame", tF = `CORE-${pF===yF?WF:pF}`, KF = null === oF || void 0 === oF ? "" : ` ${(0,qF.l)(oF)}`, zF = {
        site: pF,
        wasmBuild: jF.wasm,
        clientVersion: jF.client
      };
      return vF && (zF.status = String(vF.status), zF.lastError = WF, zF.lastErrorCode = String(vF.lastError), zF.lastErrorDetail = String(vF.lastErrorDetail), zF.errorCount = String(vF.errorCount), zF.frameIndex = String(vF.frameIndex), zF.tickIndex = String(vF.tickIndex)), {
        code: tF,
        message: `core ${pF}, last error ${WF};${KF}`,
        details: zF
      }
    }
    class rF {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = FF, this.memory = jF, this.handlers = pF, this.webGpu = HF, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: AF,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new zF(FF, jF)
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
          return this.core.HWF(FF)
        } catch (jF) {
          return this.crash(ZF, jF), !1
        }
      }
      renderMid(FF) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return HF.Mb.Refused;
        try {
          return this.core.ty(FF, this.rings.input.cursor)
        } catch (jF) {
          return this.crash(ZF, jF), HF.Mb.Refused
        }
      }
      midRefusal(FF) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.lWF) return sF;
        try {
          return this.core.lWF(FF)
        } catch (jF) {
          return this.crash(ZF, jF), sF
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(FF, jF) {
        var pF;
        let vF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: WF,
          net: tF,
          worker: KF,
          cmd: zF
        } = this.rings, CF = tF.cursor, qF = jF && !this.drawsHeld;
        let gF = HF.F.Fatal;
        const sF = WF.cursor,
          JF = KF.cursor,
          RF = zF.cursor;
        let hF, bF = null;
        const OF = this.handlers.onSends;
        try {
          const jF = (qF ? HF.$.Draws : 0) | (vF ? HF.$.NetAll : 0) | (OF ? HF.$.StopForSends : 0);
          gF = (0, lF.d)((() => {
            let pF = this.core.frame(FF, sF, tF.cursor, JF, jF, RF);
            for (; pF === HF.ud && OF;) {
              var oF;
              if (hF ??= null === (oF = this.gameHost) || void 0 === oF ? void 0 : oF.takeFault(), void 0 === hF && !this.takeSends(OF)) return HF.F.Fatal;
              pF = this.core.ly()
            }
            return pF
          }))
        } catch (eF) {
          bF = {
            error: eF
          }
        }
        hF ??= null === (pF = this.gameHost) || void 0 === pF ? void 0 : pF.takeFault();
        const YF = this.stopped || null !== bF || void 0 !== hF;
        this.rings.reset(YF ? WF.cursor : sF, YF ? KF.cursor : JF, YF ? zF.cursor : RF);
        const mF = null === bF && void 0 === hF,
          IF = mF && !this.stopped && gF === HF.F.Fatal && 0 === this.core.Gi(),
          MF = mF && !IF ? this.headerView() : null,
          TF = IF ? {
            ...null !== (LF = this.lastHeader) && void 0 !== LF ? LF : (0, HF.De)(new Uint32Array(HF.db)),
            status: HF.F.Fatal,
            lastError: HF.E.CoreBusy,
            lastErrorDetail: 0
          } : null === MF ? null : (0, HF.De)(MF);
        var LF;
        null !== TF && (this.lastHeader = TF);
        const xF = null !== TF && gF !== HF.F.Fatal,
          fF = xF && null !== MF ? MF[HF.fb.NetInKept] : 0,
          aF = xF && fF <= CF && fF % 4 === 0 ? fF : null;
        var VF, EF;
        null !== TF && null !== aF && gF === HF.F.Errors && (null === (VF = (EF = this.handlers).onErrors) || void 0 === VF || VF.call(EF, TF));
        const dF = null === aF ? AF : this.readEvents(CF);
        if (tF.consume(CF - (null !== aF && void 0 !== aF ? aF : 0)), this.netKept = null !== aF && void 0 !== aF ? aF : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== bF) return this.crash(ZF, void 0 === hF || hF instanceof oF.c ? bF.error : hF), !1;
        if (void 0 !== hF || null === TF) return this.crashOn(ZF, hF), !1;
        if (IF) return this.crash(yF, null), !1;
        const nF = this.headerView()[HF.fb.FrameDraw];
        if (this.lastFrameKind = (0, iF.g)(qF, nF), gF === HF.F.Fatal) return this.crash(yF, null), !1;
        if (null === aF) return this.crash(DF, `the core kept ${fF} of ${CF} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const FF = this.frameEvents,
            jF = this.headerView();
          FF.ptr = jF[HF.fb.EventsPtr], FF.len = jF[HF.fb.EventsLen], FF.net = dF, FF.kind = this.lastFrameKind;
          try {
            this.eventWalker(FF)
          } catch (eF) {
            return this.crashOn(XF, eF), !1
          }
          return this.handEnvEvents()
        }
        for (const HF of dF) {
          if (this.stopped) return !1;
          try {
            var BF, UF;
            null === (BF = (UF = this.handlers).onNetEvent) || void 0 === BF || BF.call(UF, HF)
          } catch (eF) {
            return this.crashOn(QF, eF), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const vF of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var FF, jF;
            null === (FF = (jF = this.handlers).onReconnectGrace) || void 0 === FF || FF.call(jF, vF)
          } catch (oF) {
            return this.crashOn(QF, oF), !1
          }
        }
        for (const vF of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var pF, HF;
            null === (pF = (HF = this.handlers).onEnvEvent) || void 0 === pF || pF.call(HF, vF)
          } catch (oF) {
            return this.crashOn(mF, oF), !1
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
          const jF = this.unsentUiPrefs;
          jF && FF.writeRecord(HF.rb.UiPrefs, 0, jF.nametagCutDistance, 0, (0, HF.Ge)(jF)) && (this.unsentUiPrefs = null);
          const pF = this.unsentEnvPrefs;
          pF && FF.writeRecord(HF.rb.EnvPrefs, (0, HF.ie)(pF), pF.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const oF = this.unsentLookPrefs;
          oF && FF.writeRecord(HF.rb.Sensitivity, 0, oF.mouse, oF.touch, (0, gF.k)(oF.fovPercent)) && (this.unsentLookPrefs = null);
          let vF = 0;
          for (const {
              aux: HF,
              payload: WF
            }
            of this.unsentOptions) {
            if (!FF.writeOptions(HF, WF)) {
              if (FF.cursor > 0) break;
              this.optionsDropped++
            }
            vF++
          }
          vF > 0 && this.unsentOptions.splice(0, vF)
        } catch (jF) {
          return this.crash(RF, jF), !1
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
      queueOptions(FF, jF) {
        return !this.isStopped && (jF.byteLength > HF.gc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: FF,
          payload: jF
        }), !0))
      }
      setChunkCap(FF) {
        return this.callCore("setChunkCap", null, (jF => jF.UWF(FF)))
      }
      shedMemory(FF) {
        const jF = this.callCore("shedMemory", null, (jF => jF.NWF(FF)));
        return 0 === jF ? null : jF
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (FF => {
          FF.YWF()
        }))
      }
      addDistanceInUse() {
        const FF = this.callCore("addDistanceInUse", null, (FF => FF.LvF()));
        return 0 === FF ? null : FF
      }
      setChunkAddDistance(FF, jF) {
        return this.callCore("setChunkAddDistance", !1, (pF => pF.AWF(FF, jF)))
      }
      setGameHost(FF) {
        return this.callCore("setGameHost", !1, (jF => (jF.pWF(FF), this.gameHost = FF, !0)))
      }
      setAntiCheatProbes(FF) {
        return this.callCore("setAntiCheatProbes", !1, (jF => jF.nWF(FF)))
      }
      setAmbientOcclusion(FF) {
        this.callCore("setAmbientOcclusion", void 0, (jF => {
          jF.dWF(FF)
        }))
      }
      setPoseLod(FF) {
        this.callCore("setPoseLod", void 0, (jF => {
          jF.wWF(FF)
        }))
      }
      setDebugLog(FF, jF) {
        this.callCore(UF, void 0, (pF => {
          pF.zy(FF, jF)
        }))
      }
      takeDebugLog(FF) {
        return this.callCore(UF, [], (jF => jF.Cy(FF)))
      }
      setTextureLayers(FF) {
        return this.callCore("setTextureLayers", !1, (jF => jF.PWF(FF)))
      }
      setBlockColours(FF) {
        let {
          blocks: jF,
          counts: pF,
          values: HF
        } = FF;
        return this.callCore("setBlockColours", !1, (FF => FF.FvF(jF, pF, HF)))
      }
      terrainTextureNames() {
        return this.callCore(eF, [], (FF => FF.otF()))
      }
      setTerrainTextures(FF, jF, pF, HF) {
        return this.callCore(eF, !1, (oF => oF.kWF(FF, pF, jF, HF)))
      }
      setShaderPack(FF, jF, pF, HF, oF, vF) {
        return this.callCore("setShaderPack", !1, (WF => {
          var tF, KF;
          return null !== (tF = null === (KF = WF.uWF) || void 0 === KF ? void 0 : KF.call(WF, FF, jF, pF, HF, oF, vF)) && void 0 !== tF && tF
        }))
      }
      warmBeforeJoin(FF, jF) {
        jF !== wF.Joined && (0, CF.i)(this.webGpu) || this.callCore(SF, void 0, (pF => {
          var HF;
          null === (HF = pF.jWF) || void 0 === HF || HF.call(pF, FF, jF)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(SF, null, (FF => {
          var jF, pF;
          return null !== (jF = null === (pF = FF.pvF) || void 0 === pF ? void 0 : pF.call(FF)) && void 0 !== jF ? jF : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(GF, null, (FF => {
          var jF, pF;
          return null !== (jF = null === (pF = FF.FtF) || void 0 === pF ? void 0 : pF.call(FF)) && void 0 !== jF ? jF : null
        }))
      }
      setSunShadowTexture(FF, jF, pF, HF, oF) {
        this.callCore(GF, void 0, (vF => {
          var WF;
          null === (WF = vF.rWF) || void 0 === WF || WF.call(vF, FF, jF, pF, HF, oF)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(GF, [], (FF => {
          var jF, pF;
          return null !== (jF = null === (pF = FF.ptF) || void 0 === pF ? void 0 : pF.call(FF)) && void 0 !== jF ? jF : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(GF, null, (FF => {
          var jF, pF;
          return null !== (jF = null === (pF = FF.jtF) || void 0 === pF ? void 0 : pF.call(FF)) && void 0 !== jF ? jF : null
        }))
      }
      callCore(FF, jF, pF) {
        if (this.stopped) return jF;
        try {
          return pF(this.core)
        } catch (HF) {
          return this.crash(FF, HF), jF
        }
      }
      readEvents(FF) {
        this.netOffsets.length = 0;
        const jF = this.headerView(),
          pF = jF[HF.fb.EventsPtr],
          oF = jF[HF.fb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === oF) return AF;
        const vF = [],
          WF = this.memory().buffer;
        if (pF % 4 !== 0 || pF + oF > WF.byteLength) return this.crash(BF, `events of ${oF} bytes at ${pF} outside ${WF.byteLength} bytes of memory`), AF;
        const tF = new DataView(WF, pF, oF),
          KF = this.rings.net,
          zF = (jF, pF) => jF + pF <= FF ? KF.copyWritten(jF, pF) : null;
        let CF = 0;
        for (; CF < oF;) {
          const FF = CF + HF.Q,
            jF = FF <= oF ? tF.getUint32(CF, !0) : -1,
            KF = jF >>> 16;
          if (jF < 0 || KF > oF - FF) return this.crash(BF, `event record at ${CF} overruns its ${oF} bytes`), AF;
          const mF = 65535 & jF,
            IF = jF => tF.getUint32(FF + 4 * jF, !0);
          if (mF === HF.T.RawMessage) {
            const FF = KF >= HF.Qc.BYTES ? 65535 & IF(1) : -1,
              jF = FF === HF.Qc.STRING_TYPE,
              pF = KF === (jF ? HF.Qc.STRING_TYPE_BYTES : HF.Qc.BYTES) ? zF(IF(2), IF(3)) : null,
              oF = jF && pF ? zF(IF(4), IF(5)) : null;
            if (!pF || jF && !oF) return this.crash(BF, `RawMessage at ${CF} of ${KF} bytes names bytes outside net-in`), AF;
            this.netOffsets.push(CF), vF.push({
              type: "message",
              conn: IF(0),
              fW: FF,
              payloadKind: IF(1) >>> 16,
              payload: pF,
              stringType: oF ? cF.decode(oF) : null
            })
          } else if (mF === HF.T.CoreErrors) {
            var qF, gF;
            const FF = KF >= 4 ? IF(0) : -1;
            if (FF < 0 || FF > HF.C.PAIRS_MAX || KF !== 4 * (HF.C.FIXED_WORDS + HF.C.PAIR_WORDS * FF)) return this.crash(BF, `CoreErrors at ${CF} of ${KF} bytes`), AF;
            const jF = [];
            for (let pF = 0; pF < FF; pF++) jF.push({
              code: IF(1 + 2 * pF),
              detail: IF(2 + 2 * pF)
            });
            null === (qF = (gF = this.handlers).onCoreErrors) || void 0 === qF || qF.call(gF, jF, IF(1 + 2 * FF))
          } else if (mF === HF.T.RenderReload) {
            var iF, lF;
            if (KF !== HF.ad.BYTES) return this.crash(BF, `RenderReload at ${CF} of ${KF} bytes`), AF;
            null === (iF = (lF = this.handlers).onRenderReload) || void 0 === iF || iF.call(lF, IF(0), IF(1), IF(2))
          } else if (mF === HF.T.JoinPreloadEnded) {
            var sF, ZF;
            if (KF !== HF.xb.BYTES) return this.crash(BF, `JoinPreloadEnded at ${CF} of ${KF} bytes`), AF;
            null === (sF = (ZF = this.handlers).onJoinPreloadEnded) || void 0 === sF || sF.call(ZF, {
              chunks: IF(HF.xb.CHUNKS),
              bytes: IF(HF.xb.BYTES_HELD),
              asked: IF(HF.xb.ASKED),
              replaced: IF(HF.xb.REPLACED),
              dropped: IF(HF.xb.DROPPED)
            })
          } else if (mF === HF.T.Images) {
            var yF, JF;
            null === (yF = (JF = this.handlers).onImages) || void 0 === yF || yF.call(JF, new Uint8Array(WF.slice(pF + FF, pF + FF + KF)))
          } else if (mF === HF.T.ModelRequests)
            for (let pF = 0; pF < KF >>> 2; pF++) {
              var RF, DF;
              null === (RF = (DF = this.handlers).onModelRequest) || void 0 === RF || RF.call(DF, IF(pF))
            } else if (mF === HF.T.ModelTaken) {
              var hF, bF;
              if (KF < 4) return this.crash(BF, `ModelTaken at ${CF} of ${KF} bytes`), AF;
              const FF = new Uint32Array((KF >>> 2) - 1);
              for (let jF = 0; jF < FF.length; jF++) FF[jF] = IF(1 + jF);
              null === (hF = (bF = this.handlers).onModelTaken) || void 0 === hF || hF.call(bF, IF(0), FF)
            } else if (mF === HF.T.TerrainTexturesWanted) {
            var OF, YF;
            if (0 !== KF) return this.crash(BF, `TerrainTexturesWanted at ${CF} of ${KF} bytes`), AF;
            null === (OF = (YF = this.handlers).onTerrainTexturesWanted) || void 0 === OF || OF.call(YF)
          } else if (mF === HF.T.KeepAliveDue) {
            var XF, QF;
            if (KF > HF.zb) return this.crash(BF, `KeepAliveDue at ${CF} of ${KF} bytes`), AF;
            null === (XF = (QF = this.handlers).onKeepAlive) || void 0 === XF || XF.call(QF, new Uint8Array(WF, pF + FF, KF).slice())
          } else if (mF === HF.T.ConnectionState) {
            if (KF !== HF.w) return this.crash(BF, `ConnectionState at ${CF} of ${KF} bytes`), AF;
            this.netOffsets.push(CF), vF.push({
              type: "connection",
              conn: IF(0),
              phase: IF(1),
              code: 0 | IF(2)
            })
          } else if (mF === HF.T.EnvLighting || mF === HF.T.SkyImages) {
            if (KF !== (mF === HF.T.EnvLighting ? HF.N : HF.zd)) return this.crash(BF, `event ${mF} at ${CF} of ${KF} bytes`), AF;
            this.envEvents.push({
              kind: mF,
              payload: new Uint8Array(WF.slice(pF + FF, pF + FF + KF))
            })
          } else if (mF === HF.T.ReconnectGrace) {
            if (KF !== HF.wc) return this.crash(BF, `ReconnectGrace at ${CF} of ${KF} bytes`), AF;
            const FF = IF(2);
            this.graceEvents.push({
              conn: IF(0),
              graceMs: IF(1),
              sessionBased: 0 !== (FF & HF.Sc.SessionBased),
              replayOffer: 0 !== (FF & HF.Sc.ReplayOffer)
            })
          }
          CF = FF + (0, HF.Be)(KF)
        }
        return vF
      }
      takeSends(FF) {
        this.atSendsStop = !0;
        try {
          FF()
        } catch (jF) {
          this.crashOn(TF, jF)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(FF) {
        this.forEachOut(bF, "net-out", HF.fb.NetOutPtr, HF.fb.NetOutLen, HF.Zb, 0, ((jF, pF, oF, vF) => {
          const WF = (0, HF.se)(pF);
          WF === HF.bc.Frame ? FF((0, HF.pe)(pF), oF) : this.crash(bF, `net-out record at ${vF} is kind ${WF}, not a frame`)
        }))
      }
      forEachWorkerOut(FF) {
        this.forEachOut(OF, "worker-out", HF.fb.WorkerOutPtr, HF.fb.WorkerOutLen, HF.Pd, 4, ((jF, pF, oF, vF) => {
          const WF = 255 & jF,
            tF = WF === HF.$d.Init ? this.initOf(oF, vF) : oF;
          null !== tF && FF(WF, jF >>> 8 & 16777215, tF)
        }))
      }
      initOf(FF, jF) {
        const pF = this.memory().buffer;
        if (FF.byteLength !== HF.ib) return this.crash(OF, `worker-out Init record at ${jF} is ${FF.byteLength} bytes, not a view`), null;
        const oF = new DataView(FF.buffer, FF.byteOffset, HF.ib),
          vF = oF.getUint32(0, !0),
          WF = oF.getUint32(4, !0);
        return vF + WF > pF.byteLength ? (this.crash(OF, `worker-out Init record at ${jF} names ${WF} bytes at ${vF} outside ${pF.byteLength} bytes of memory`), null) : new Uint8Array(pF, vF, WF)
      }
      forEachOut(FF, jF, pF, oF, vF, WF, tF) {
        if (!this.headerReadable()) return;
        const KF = this.headerView(),
          zF = KF[pF],
          CF = KF[oF];
        if (0 === CF) return;
        const qF = this.memory().buffer;
        if (zF % 4 !== 0 || zF + CF > qF.byteLength) return void this.crash(FF, `${jF} of ${CF} bytes at ${zF} outside ${qF.byteLength} bytes of memory`);
        const gF = new DataView(qF, zF, CF);
        let iF = 0;
        for (; iF < CF;) {
          const pF = iF + vF,
            oF = pF <= CF ? gF.getUint32(iF + WF, !0) : -1;
          if (oF < 0 || oF > CF - pF) return void this.crash(FF, `${jF} record at ${iF} overruns its ${CF} bytes`);
          if (tF(gF.getUint32(iF, !0), gF.getUint32(iF + 4, !0), new Uint8Array(qF, zF + pF, oF), iF), this.stopped) return;
          iF = pF + (0, HF.Be)(oF)
        }
      }
      forEachEvent(FF) {
        if (this.stopped || null === this.lastHeader) return;
        const jF = this.headerView(),
          pF = jF[HF.fb.EventsPtr],
          oF = jF[HF.fb.EventsLen];
        if (0 === oF) return;
        const vF = this.memory().buffer;
        if (pF % 4 !== 0 || pF + oF > vF.byteLength) return void this.crash(BF, `events of ${oF} bytes at ${pF} outside ${vF.byteLength} bytes of memory`);
        const WF = new DataView(vF, pF, oF);
        let tF = 0;
        for (; tF < oF;) {
          const jF = tF + HF.Q,
            pF = jF <= oF ? WF.getUint32(tF, !0) : -1,
            vF = pF >>> 16;
          if (pF < 0 || vF > oF - jF) return void this.crash(BF, `event record at ${tF} overruns its ${oF} bytes`);
          FF(65535 & pF, WF, jF, vF), tF = jF + (0, HF.Be)(vF)
        }
      }
      crashOn(FF, jF) {
        jF instanceof oF.c ? this.crash(BF, jF.message) : this.crash(FF, jF)
      }
      crash(FF, jF) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: FF,
          error: jF,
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
        const jF = this.loadCountWords();
        return null !== jF && (FF.chunksReceived = jF[HF.Jb.ChunksReceived], FF.chunksCancelled = this.headerView()[HF.fb.ChunksCancelled], FF.chunksStored = jF[HF.Jb.ChunksStored], FF.jobsSent = jF[HF.Jb.JobsSent], FF.jobsDone = jF[HF.Jb.JobsDone], FF.jobsInFlight = jF[HF.Jb.JobsInFlight], FF.workersLive = jF[HF.Jb.WorkersLive], FF.workersRetired = jF[HF.Jb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var FF, jF;
        const pF = null !== (FF = null === (jF = this.loadCountWords()) || void 0 === jF ? void 0 : jF[HF.Jb.ViewQueuedPrograms]) && void 0 !== FF ? FF : 0;
        return 0 === pF ? null : pF - 1
      }
      readFirstViewWait(FF, jF) {
        const pF = this.loadCountWords();
        return null === pF ? null : [pF[HF.Jb.FirstViewLinkMs], pF[HF.Jb.FirstViewTerrainMs], pF[HF.Jb.FirstViewHeldMs], pF[HF.Jb.FirstViewOtherMs], pF[HF.Jb.FirstViewGaps], pF[HF.Jb.FirstViewGapMs], FF, jF]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const FF = this.core.Ky();
        if (0 === FF) return null;
        const jF = this.memory().buffer;
        return jF !== this.loadCountsBuffer && (this.loadCountsBuffer = jF, this.loadCounts = new Uint32Array(jF, FF, HF.Db)), this.loadCounts
      }
      headerView() {
        const FF = this.memory().buffer;
        return FF !== this.headerBuffer && (this.headerBuffer = FF, this.header = new Uint32Array(FF, this.core.Gi(), HF.db)), this.header
      }
    }
  },
  38572: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF,
      d: () => vF
    });
    var HF = pF(5933);
    let oF = null;

    function vF(FF) {
      oF = {
        scanned: !1
      };
      try {
        return FF()
      } finally {
        oF = null
      }
    }

    function WF() {
      const FF = oF;
      if (null === FF) return (0, HF.h)();
      const jF = (0, HF.h)(!FF.scanned);
      return FF.scanned = !0, jF
    }
  },
  38660: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    const HF = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  38433: (FF, jF, pF) => {
    function HF() {
      return pF(38437)
    }

    function oF() {
      return pF(38443)
    }

    function vF(FF) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(FF)
    }
    pF.d(jF, {
      b: () => vF,
      f: () => HF,
      j: () => oF
    })
  },
  38253: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      g: () => zF,
      k: () => WF,
      l: () => qF
    });
    var HF = pF(38247),
      oF = pF(4);
    const vF = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function WF(FF) {
      if (FF instanceof WebAssembly.RuntimeError) return !0;
      const jF = FF instanceof Error ? FF.stack : void 0;
      return "string" === typeof jF && vF.test(jF)
    }

    function tF(FF, jF, pF) {
      var oF;
      const WF = FF instanceof Error ? FF.name : "thrown",
        tF = (FF instanceof Error && null !== (oF = FF.stack) && void 0 !== oF ? oF : "").split("\n").filter((FF => vF.test(FF))).slice(0, 8).map((FF => FF.trim())),
        KF = null === jF ? "wasm memory unknown" : `wasm memory ${Math.round(jF/2**20)} MB`,
        zF = null === pF.panic ? "" : `, panic: ${(0,HF.j)(pF.panic)}`,
        CF = `${WF}: ${FF instanceof Error?FF.message:String(FF)}`;
      return `${(0,HF.q)(pF.kind,pF.refusedBytes)} ${CF} (${KF})${zF}${tF.length>0?` | ${tF.join(" < ")}`:""}`
    }
    const KF = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function zF(FF) {
      var jF;
      let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(FF instanceof Error) || !KF.test(FF.message)) return {};
      if (!("detached" in pF)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, oF.P)(null === (jF = (0, oF.H)(pF, "detached")) || void 0 === jF ? void 0 : jF.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const CF = 500;

    function qF(FF) {
      let jF = "[object Object]";
      try {
        jF = String(FF)
      } catch {}
      if ("[object Object]" !== jF) return jF;
      try {
        var pF, HF;
        return null !== (pF = null === (HF = JSON.stringify(FF)) || void 0 === HF ? void 0 : HF.slice(0, CF)) && void 0 !== pF ? pF : jF
      } catch {
        return jF
      }
    }
  },
  38437: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38443: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  },
  38247: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF,
      g: () => vF,
      j: () => KF,
      m: () => WF,
      q: () => oF
    });
    const HF = /^alloc_failed (\d+) bytes$/;

    function oF(FF, jF) {
      return vF(FF, jF) ? `trap=alloc_failed ${jF} bytes` : `trap=${FF}`
    }

    function vF(FF, jF) {
      return "unreachable" === FF && jF > 0
    }

    function WF(FF, jF, pF) {
      const HF = function(FF) {
        return FF instanceof WebAssembly.RuntimeError ? /unreachable/i.test(FF.message) ? "unreachable" : /out of bounds/i.test(FF.message) ? "out_of_bounds" : "runtime_error" : (FF instanceof RangeError || FF instanceof Error && "InternalError" === FF.name) && /call stack|recursion/i.test(FF.message) ? "stack_overflow" : "js_error"
      }(FF);
      if ("unreachable" !== HF) return {
        kind: HF,
        panic: null,
        refusedBytes: 0
      };
      const oF = jF(),
        vF = pF();
      return {
        kind: HF,
        panic: vF > 0 ? null : oF,
        refusedBytes: vF
      }
    }
    const tF = 300;

    function KF(FF) {
      return FF.replace(/\s*\n\s*/g, " / ").slice(0, tF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);