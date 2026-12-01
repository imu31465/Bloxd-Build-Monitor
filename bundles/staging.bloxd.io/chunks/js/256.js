export const id = 256;
export const ids = [256];
export const modules = {
  38433: (ee, Me, Pe) => {
    function Be(ee, Me, Pe) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ee, Me).getContext("2d", Pe);
      const Be = document.createElement("canvas");
      return Be.width = ee, Be.height = Me, Be.getContext("2d", Pe)
    }

    function fe(ee, Me) {
      return ee.getContext("2d", Me)
    }
    Pe.d(Me, {
      d: () => fe,
      f: () => Be
    })
  },
  38688: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe
    });
    const Be = 1 << 20,
      fe = 1 << 21,
      Ee = 1024,
      Ne = 2048;

    function Qe(ee, Me, Pe) {
      const Qe = ee + Be,
        Fe = Me + Ee,
        ge = Pe + Be;
      return Qe < 0 || Qe >= fe || ge < 0 || ge >= fe || Fe < 0 || Fe >= Ne ? -1 : (Qe * fe + ge) * Ne + Fe
    }
  },
  38680: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be,
      f: () => Ne,
      g: () => fe,
      i: () => Ee,
      l: () => Ue,
      n: () => ge,
      r: () => Fe,
      t: () => Qe
    });
    Pe(4057);
    Pe(38688);

    function Be(ee) {}

    function fe(ee) {}

    function Ee(ee) {}

    function Ne(ee) {}

    function Qe(ee) {}

    function Fe(ee, Me, Pe) {}

    function ge(ee) {}

    function Ue(ee) {}
  },
  38667: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => re,
      h: () => Oe,
      l: () => je,
      o: () => oe,
      s: () => ze,
      w: () => Xe,
      A: () => le,
      D: () => Se,
      H: () => ue,
      I: () => Ze,
      J: () => ae,
      N: () => xe,
      R: () => be,
      T: () => Ce,
      V: () => ce,
      Y: () => Ge,
      _: () => ye
    });
    var Be = Pe(5944),
      fe = Pe(38676),
      Ee = (Pe(38680), Pe(11));
    class Ne {
      constructor(ee, Me) {
        this.memory = ee, this.access = Me, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.TK = 0, this.u32 = new Ee.j(0), this.f32 = new Ee.e(0), this.u8 = new Ee.d(0), this.dataView = new Ee.i(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.TK = this.access.TK(), this.buffer = (0, Ee.L)(this.memory()), this.u32 = new Ee.j(this.buffer, this.ptr, this.TK >>> 2), this.f32 = new Ee.e(this.buffer, this.ptr, this.TK >>> 2), this.u8 = new Ee.d(this.buffer, this.ptr, this.TK), this.dataView = new Ee.i(this.buffer, this.ptr, this.TK)
      }
      ensureViews() {
        (0, Ee.L)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(ee) {
        return !!this.fits(ee) || (this.dropped++, !1)
      }
      fits(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const Pe = Me + ee;
        return Pe <= this.TK || Pe <= Be.Ac && 0 !== this.access.reserve(Pe) && (this.refresh(), Pe <= this.TK)
      }
      consume(ee) {
        const Me = this.cursor - ee;
        Me > 0 && ee > 0 && (this.ensureViews(), this.u8.copyWithin(0, ee, this.cursor)), this.cursor = Me > 0 ? Me : 0
      }
      writeRecord(ee, Me, Pe, fe, Ee) {
        if (!this.room(Be.jb)) return !1;
        const Ne = this.cursor >>> 2;
        return this.u32[Ne] = 65535 & ee | (65535 & Me) << 16, this.f32[Ne + 1] = Pe, this.f32[Ne + 2] = fe, this.u32[Ne + 3] = Ee >>> 0, this.cursor += Be.jb, !0
      }
      writeOptions(ee, Me) {
        const Pe = Me.byteLength,
          fe = Be.jb + (0, Be.ne)(Pe);
        if (!this.fits(fe)) return !1;
        const Ee = this.cursor,
          Ne = Ee >>> 2;
        this.u32[Ne] = Be.mb.Options, this.u32[Ne + 1] = Pe, this.u32[Ne + 2] = 0, this.u32[Ne + 3] = ee >>> 0;
        const Qe = Ee + Be.jb;
        return this.u8.set(Me, Qe), this.u8.fill(0, Qe + Pe, Ee + fe), this.cursor += fe, !0
      }
      writeWorkerRecord(ee, Me, Pe, fe, Ee, Ne) {
        const Qe = Ne.byteLength,
          Fe = Be.Cd + (0, Be.ne)(Qe);
        if (Qe > Be.yd) return this.dropped++, !1;
        if (!this.room(Fe)) return !1;
        const ge = this.cursor,
          Ue = ge >>> 2;
        this.u32[Ue] = ee >>> 0, this.u32[Ue + 1] = 65535 & Me | (65535 & Pe) << 16, this.u32[Ue + 2] = fe >>> 0, this.u32[Ue + 3] = Ee >>> 0, this.u32[Ue + 4] = Qe;
        const Ke = ge + Be.Cd;
        return this.u8.set(Ne, Ke), this.u8.fill(0, Ke + Qe, ge + Fe), this.cursor += Fe, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(ee, Me) {
        return this.writeNet(Be.Sb.Frame, ee, Me)
      }
      writeOpen(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Be.Sb.Open, ee, Fe(Me))
      }
      writeClose(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Be.Sb.Close, ee, Fe(Me))
      }
      writeNet(ee, Me, Pe) {
        const fe = Pe.byteLength,
          Ee = Be.Ob + (0, Be.ne)(fe);
        if (fe > Be.Mb) return this.dropped++, !1;
        if (!this.room(Ee)) return !1;
        const Ne = this.cursor;
        this.u32[Ne >>> 2] = fe, this.u32[1 + (Ne >>> 2)] = (0, Be.ie)(ee, Me);
        const Qe = Ne + Be.Ob;
        return this.u8.set(Pe, Qe), this.u8.fill(0, Qe + fe, Ne + Ee), this.cursor += Ee, !0
      }
      kK(ee, Me, Pe) {
        const fe = Be.p + (0, Be.ne)(Pe);
        if (!this.room(fe)) return -1;
        const Ee = this.cursor;
        this.u32[Ee >>> 2] = 65535 & ee | (65535 & Me) << 16, this.u32[1 + (Ee >>> 2)] = Pe;
        const Ne = Ee + Be.p;
        return this.u8.fill(0, Ne, Ee + fe), this.cursor += fe, Ne
      }
      growForCmd(ee) {
        return this.fits(Be.p + (0, Be.ne)(ee), 0)
      }
      writeCmd(ee, Me, Pe) {
        const Be = this.kK(ee, Me, Pe.byteLength);
        return !(Be < 0) && (this.u8.set(Pe, Be), !0)
      }
      copyWritten(ee, Me) {
        return this.ensureViews(), this.u8.slice(ee, ee + Me)
      }
    }
    const Qe = new Ee.d(0);

    function Fe(ee) {
      if (0 === ee) return Qe;
      const Me = new Ee.d(Be.Nb);
      for (let Pe = 0; Pe < Be.Nb; Pe++) Me[Pe] = ee >>> 8 * Pe & 255;
      return Me
    }
    class ge {
      constructor(ee, Me) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Ne(Me, {
          ptr: () => ee.Bk(),
          TK: () => ee.rNe(),
          reserve: Me => ee.qNe(Me)
        }), this.net = new Ne(Me, {
          ptr: () => ee.JNe(),
          TK: () => ee.wNe(),
          reserve: Me => ee.zNe(Me)
        }), this.worker = new Ne(Me, {
          ptr: () => ee.ZQe(),
          TK: () => ee.uQe(),
          reserve: Me => ee.pNe(Me)
        }), this.cmd = new Ne(Me, {
          ptr: () => ee.fNe(),
          TK: () => ee.PNe(),
          reserve: Me => ee.BNe(Me)
        })
      }
      reset(ee, Me, Pe) {
        this.input.consume(ee), this.worker.consume(Me), this.cmd.consume(Pe)
      }
    }
    var Ue = Pe(4208),
      Ke = Pe(38361),
      ke = Pe(3506),
      ie = Pe(5936),
      de = Pe(38694);
    const me = 1 << 24,
      Oe = "coreFrame",
      Re = "fatalStatus",
      ue = "otherCall",
      Ze = "coreRings",
      Se = "netIn",
      re = "abi",
      Ie = "netOut",
      De = "workerOut",
      be = "worldgenHost",
      ve = "eventWalker",
      ne = "netEvent",
      Ae = "envEvent",
      ae = "sharedTables",
      oe = "inputAction",
      we = "frameSends",
      Je = new Set([ve, ne, Ae, we, oe, ae]),
      Xe = "wasmMemory",
      le = "meshHost";

    function Ge(ee, Me) {
      ee.forEachWorkerOut(((Pe, fe, Ee) => {
        if ((0, Be.ae)(Pe)) try {
          var Ne;
          null === (Ne = Me.worldgen) || void 0 === Ne || Ne.take(Pe, Ee)
        } catch (Fe) {
          ee.crash(be, Fe)
        } else try {
          var Qe;
          null === (Qe = Me.mesh) || void 0 === Qe || Qe.take(Pe, fe, Ee)
        } catch (Fe) {
          ee.crash(le, Fe)
        }
      }))
    }
    const Ve = 1048576;

    function ye(ee, Me) {
      let Pe = !1;
      const Be = () => {
        Pe = !1, Me()
      };
      return () => {
        !Pe && ee.cursor >= Ve && (Pe = !0, queueMicrotask(Be))
      }
    }
    const Le = new Set([Re, ue, be, le]);

    function Ce(ee) {
      return Je.has(ee.site) ? ee.error instanceof WebAssembly.RuntimeError || (0, fe.m)(ee.error) : !Le.has(ee.site) && ee.error instanceof Error
    }
    const We = "events",
      Ye = [],
      Te = "debugLog",
      xe = "terrainTextures",
      He = "sunShadowTextures",
      qe = "joinWarm",
      ze = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      pe = new TextDecoder;

    function ce(ee, Me) {
      const {
        site: Pe,
        error: fe,
        header: Ee
      } = ee, Ne = Ee ? (0, Be.Xd)(Ee.lastError) : "noFrame", Qe = `CORE-${Pe===Re?Ne:Pe}`, Fe = null === fe || void 0 === fe ? "" : ` ${(0,Ke.k)(fe)}`, ge = {
        site: Pe,
        wasmBuild: Me.wasm,
        clientVersion: Me.client
      };
      return Ee && (ge.status = String(Ee.status), ge.lastError = Ne, ge.lastErrorCode = String(Ee.lastError), ge.lastErrorDetail = String(Ee.lastErrorDetail), ge.errorCount = String(Ee.errorCount), ge.frameIndex = String(Ee.frameIndex), ge.tickIndex = String(Ee.tickIndex)), {
        code: Qe,
        message: `core ${Pe}, last error ${Ne};${Fe}`,
        details: ge
      }
    }
    class je {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = ee, this.memory = Me, this.handlers = Pe, this.webGpu = Be, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: Ye,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new ge(ee, Me)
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
      framePaces(ee) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.uNe(ee)
        } catch (Me) {
          return this.crash(Oe, Me), !1
        }
      }
      renderMid(ee) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return Be.Eb.Refused;
        try {
          return this.core.tO(ee, this.rings.input.cursor)
        } catch (Me) {
          return this.crash(Oe, Me), Be.Eb.Refused
        }
      }
      midRefusal(ee) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.oNe) return me;
        try {
          return this.core.oNe(ee)
        } catch (Me) {
          return this.crash(Oe, Me), me
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(ee, Me) {
        var Pe;
        let Ee = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Ne,
          net: Qe,
          worker: Fe,
          cmd: ge
        } = this.rings, Ue = Qe.cursor, Ke = Me && !this.drawsHeld;
        let ke = Be.F.Fatal;
        const me = Ne.cursor,
          ue = Fe.cursor,
          Ze = ge.cursor;
        let re, Ie = null;
        const De = this.handlers.onSends;
        try {
          const Me = (Ke ? Be.Y.Draws : 0) | (Ee ? Be.Y.NetAll : 0) | (De ? Be.Y.StopForSends : 0);
          ke = (0, de.f)((() => {
            let Pe = this.core.frame(ee, me, Qe.cursor, ue, Me, Ze);
            for (; Pe === Be.dd && De;) {
              var fe;
              if (re ??= null === (fe = this.gameHost) || void 0 === fe ? void 0 : fe.takeFault(), void 0 === re && !this.takeSends(De)) return Be.F.Fatal;
              Pe = this.core.NR()
            }
            return Pe
          }))
        } catch (xe) {
          Ie = {
            error: xe
          }
        }
        re ??= null === (Pe = this.gameHost) || void 0 === Pe ? void 0 : Pe.takeFault();
        const be = this.stopped || null !== Ie || void 0 !== re;
        this.rings.reset(be ? Ne.cursor : me, be ? Fe.cursor : ue, be ? ge.cursor : Ze);
        const Ae = null === Ie && void 0 === re,
          ae = Ae && !this.stopped && ke === Be.F.Fatal && 0 === this.core.Gi(),
          oe = Ae && !ae ? this.headerView() : null,
          we = ae ? {
            ...null !== (Je = this.lastHeader) && void 0 !== Je ? Je : (0, Be.re)(new Uint32Array(Be.cb)),
            status: Be.F.Fatal,
            lastError: Be.B.CoreBusy,
            lastErrorDetail: 0
          } : null === oe ? null : (0, Be.re)(oe);
        var Je;
        null !== we && (this.lastHeader = we);
        const Xe = null !== we && ke !== Be.F.Fatal,
          le = Xe && null !== oe ? oe[Be.eb.NetInKept] : 0,
          Ge = Xe && le <= Ue && le % 4 === 0 ? le : null;
        var Ve, ye;
        null !== we && null !== Ge && ke === Be.F.Errors && (null === (Ve = (ye = this.handlers).onErrors) || void 0 === Ve || Ve.call(ye, we));
        const Le = null === Ge ? Ye : this.readEvents(Ue);
        if (Qe.consume(Ue - (null !== Ge && void 0 !== Ge ? Ge : 0)), this.netKept = null !== Ge && void 0 !== Ge ? Ge : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Ie) return this.crash(Oe, void 0 === re || re instanceof fe.d ? Ie.error : re), !1;
        if (void 0 !== re || null === we) return this.crashOn(Oe, re), !1;
        if (ae) return this.crash(Re, null), !1;
        const Ce = this.headerView()[Be.eb.FrameDraw];
        if (this.lastFrameKind = (0, ie.c)(Ke, Ce), ke === Be.F.Fatal) return this.crash(Re, null), !1;
        if (null === Ge) return this.crash(Se, `the core kept ${le} of ${Ue} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const ee = this.frameEvents,
            Me = this.headerView();
          ee.ptr = Me[Be.eb.EventsPtr], ee.len = Me[Be.eb.EventsLen], ee.net = Le, ee.kind = this.lastFrameKind;
          try {
            this.eventWalker(ee)
          } catch (xe) {
            return this.crashOn(ve, xe), !1
          }
          return this.handEnvEvents()
        }
        for (const Be of Le) {
          if (this.stopped) return !1;
          try {
            var We, Te;
            null === (We = (Te = this.handlers).onNetEvent) || void 0 === We || We.call(Te, Be)
          } catch (xe) {
            return this.crashOn(ne, xe), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Ee of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var ee, Me;
            null === (ee = (Me = this.handlers).onReconnectGrace) || void 0 === ee || ee.call(Me, Ee)
          } catch (fe) {
            return this.crashOn(ne, fe), !1
          }
        }
        for (const Ee of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var Pe, Be;
            null === (Pe = (Be = this.handlers).onEnvEvent) || void 0 === Pe || Pe.call(Be, Ee)
          } catch (fe) {
            return this.crashOn(Ae, fe), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(ee) {
        this.eventWalker = ee
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: ee
        } = this.rings;
        try {
          const Me = this.unsentUiPrefs;
          Me && ee.writeRecord(Be.mb.UiPrefs, 0, Me.nametagCutDistance, 0, (0, Be.te)(Me)) && (this.unsentUiPrefs = null);
          const Pe = this.unsentEnvPrefs;
          Pe && ee.writeRecord(Be.mb.EnvPrefs, (0, Be.$d)(Pe), Pe.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const fe = this.unsentLookPrefs;
          fe && ee.writeRecord(Be.mb.Sensitivity, 0, fe.mouse, fe.touch, (0, ke.j)(fe.fovPercent)) && (this.unsentLookPrefs = null);
          let Ee = 0;
          for (const {
              aux: Be,
              payload: Ne
            }
            of this.unsentOptions) {
            if (!ee.writeOptions(Be, Ne)) {
              if (ee.cursor > 0) break;
              this.optionsDropped++
            }
            Ee++
          }
          Ee > 0 && this.unsentOptions.splice(0, Ee)
        } catch (Me) {
          return this.crash(Ze, Me), !1
        }
        return !0
      }
      setHoldDraws(ee) {
        this.drawsHeld = ee
      }
      setUiPrefs(ee) {
        this.unsentUiPrefs = {
          ...ee
        }
      }
      setEnvPrefs(ee) {
        this.unsentEnvPrefs = {
          ...ee
        }
      }
      setLookPrefs(ee) {
        this.unsentLookPrefs = {
          ...ee
        }
      }
      queueOptions(ee, Me) {
        return !this.isStopped && (Me.byteLength > Be.Xb.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: ee,
          payload: Me
        }), !0))
      }
      setChunkCap(ee) {
        return this.callCore("setChunkCap", null, (Me => Me.PQe(ee)))
      }
      shedMemory(ee) {
        const Me = this.callCore("shedMemory", null, (Me => Me.kQe(ee)));
        return 0 === Me ? null : Me
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (ee => {
          ee.CNe()
        }))
      }
      addDistanceInUse() {
        const ee = this.callCore("addDistanceInUse", null, (ee => ee.cEe()));
        return 0 === ee ? null : ee
      }
      setChunkAddDistance(ee, Me) {
        return this.callCore("setChunkAddDistance", !1, (Pe => Pe.MQe(ee, Me)))
      }
      setGameHost(ee) {
        return this.callCore("setGameHost", !1, (Me => (Me.RNe(ee), this.gameHost = ee, !0)))
      }
      setAntiCheatProbes(ee) {
        return this.callCore("setAntiCheatProbes", !1, (Me => Me.tNe(ee)))
      }
      setAmbientOcclusion(ee) {
        this.callCore("setAmbientOcclusion", void 0, (Me => {
          Me.hNe(ee)
        }))
      }
      setPoseLod(ee) {
        this.callCore("setPoseLod", void 0, (Me => {
          Me.NQe(ee)
        }))
      }
      setDebugLog(ee, Me) {
        this.callCore(Te, void 0, (Pe => {
          Pe.MR(ee, Me)
        }))
      }
      takeDebugLog(ee) {
        return this.callCore(Te, [], (Me => Me.PR(ee)))
      }
      setTextureLayers(ee) {
        return this.callCore("setTextureLayers", !1, (Me => Me.KQe(ee)))
      }
      setBlockColours(ee) {
        let {
          blocks: Me,
          counts: Pe,
          values: Be
        } = ee;
        return this.callCore("setBlockColours", !1, (ee => ee.dEe(Me, Pe, Be)))
      }
      terrainTextureNames() {
        return this.callCore(xe, [], (ee => ee.RQe()))
      }
      setTerrainTextures(ee, Me, Pe, Be) {
        return this.callCore(xe, !1, (fe => fe.UQe(ee, Pe, Me, Be)))
      }
      setShaderPack(ee, Me, Pe, Be, fe, Ee) {
        return this.callCore("setShaderPack", !1, (Ne => {
          var Qe, Fe;
          return null !== (Qe = null === (Fe = Ne.FQe) || void 0 === Fe ? void 0 : Fe.call(Ne, ee, Me, Pe, Be, fe, Ee)) && void 0 !== Qe && Qe
        }))
      }
      warmBeforeJoin(ee, Me) {
        Me !== ze.Joined && (0, Ue.g)(this.webGpu) || this.callCore(qe, void 0, (Pe => {
          var Be;
          null === (Be = Pe.ONe) || void 0 === Be || Be.call(Pe, ee, Me)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(qe, null, (ee => {
          var Me, Pe;
          return null !== (Me = null === (Pe = ee.OEe) || void 0 === Pe ? void 0 : Pe.call(ee)) && void 0 !== Me ? Me : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(He, null, (ee => {
          var Me, Pe;
          return null !== (Me = null === (Pe = ee.iQe) || void 0 === Pe ? void 0 : Pe.call(ee)) && void 0 !== Me ? Me : null
        }))
      }
      setSunShadowTexture(ee, Me, Pe, Be, fe) {
        this.callCore(He, void 0, (Ee => {
          var Ne;
          null === (Ne = Ee.gQe) || void 0 === Ne || Ne.call(Ee, ee, Me, Pe, Be, fe)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(He, [], (ee => {
          var Me, Pe;
          return null !== (Me = null === (Pe = ee.mQe) || void 0 === Pe ? void 0 : Pe.call(ee)) && void 0 !== Me ? Me : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(He, null, (ee => {
          var Me, Pe;
          return null !== (Me = null === (Pe = ee.dQe) || void 0 === Pe ? void 0 : Pe.call(ee)) && void 0 !== Me ? Me : null
        }))
      }
      callCore(ee, Me, Pe) {
        if (this.stopped) return Me;
        try {
          return Pe(this.core)
        } catch (Be) {
          return this.crash(ee, Be), Me
        }
      }
      readEvents(ee) {
        this.netOffsets.length = 0;
        const Me = this.headerView(),
          Pe = Me[Be.eb.EventsPtr],
          fe = Me[Be.eb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === fe) return Ye;
        const Ee = [],
          Ne = this.memory().buffer;
        if (Pe % 4 !== 0 || Pe + fe > Ne.byteLength) return this.crash(We, `events of ${fe} bytes at ${Pe} outside ${Ne.byteLength} bytes of memory`), Ye;
        const Qe = new DataView(Ne, Pe, fe),
          Fe = this.rings.net,
          ge = (Me, Pe) => Me + Pe <= ee ? Fe.copyWritten(Me, Pe) : null;
        let Ue = 0;
        for (; Ue < fe;) {
          const ee = Ue + Be.N,
            Me = ee <= fe ? Qe.getUint32(Ue, !0) : -1,
            Fe = Me >>> 16;
          if (Me < 0 || Fe > fe - ee) return this.crash(We, `event record at ${Ue} overruns its ${fe} bytes`), Ye;
          const Ae = 65535 & Me,
            ae = Me => Qe.getUint32(ee + 4 * Me, !0);
          if (Ae === Be.Q.RawMessage) {
            const ee = Fe >= Be.Dc.BYTES ? 65535 & ae(1) : -1,
              Me = ee === Be.Dc.STRING_TYPE,
              Pe = Fe === (Me ? Be.Dc.STRING_TYPE_BYTES : Be.Dc.BYTES) ? ge(ae(2), ae(3)) : null,
              fe = Me && Pe ? ge(ae(4), ae(5)) : null;
            if (!Pe || Me && !fe) return this.crash(We, `RawMessage at ${Ue} of ${Fe} bytes names bytes outside net-in`), Ye;
            this.netOffsets.push(Ue), Ee.push({
              type: "message",
              conn: ae(0),
              lN: ee,
              payloadKind: ae(1) >>> 16,
              payload: Pe,
              stringType: fe ? pe.decode(fe) : null
            })
          } else if (Ae === Be.Q.CoreErrors) {
            var Ke, ke;
            const ee = Fe >= 4 ? ae(0) : -1;
            if (ee < 0 || ee > Be.z.PAIRS_MAX || Fe !== 4 * (Be.z.FIXED_WORDS + Be.z.PAIR_WORDS * ee)) return this.crash(We, `CoreErrors at ${Ue} of ${Fe} bytes`), Ye;
            const Me = [];
            for (let Pe = 0; Pe < ee; Pe++) Me.push({
              code: ae(1 + 2 * Pe),
              detail: ae(2 + 2 * Pe)
            });
            null === (Ke = (ke = this.handlers).onCoreErrors) || void 0 === Ke || Ke.call(ke, Me, ae(1 + 2 * ee))
          } else if (Ae === Be.Q.RenderReload) {
            var ie, de;
            if (Fe !== Be.Mc.BYTES) return this.crash(We, `RenderReload at ${Ue} of ${Fe} bytes`), Ye;
            null === (ie = (de = this.handlers).onRenderReload) || void 0 === ie || ie.call(de, ae(0), ae(1), ae(2))
          } else if (Ae === Be.Q.JoinPreloadEnded) {
            var me, Oe;
            if (Fe !== Be.rb.BYTES) return this.crash(We, `JoinPreloadEnded at ${Ue} of ${Fe} bytes`), Ye;
            null === (me = (Oe = this.handlers).onJoinPreloadEnded) || void 0 === me || me.call(Oe, {
              chunks: ae(Be.rb.CHUNKS),
              bytes: ae(Be.rb.BYTES_HELD),
              asked: ae(Be.rb.ASKED),
              replaced: ae(Be.rb.REPLACED),
              dropped: ae(Be.rb.DROPPED)
            })
          } else if (Ae === Be.Q.Images) {
            var Re, ue;
            null === (Re = (ue = this.handlers).onImages) || void 0 === Re || Re.call(ue, new Uint8Array(Ne.slice(Pe + ee, Pe + ee + Fe)))
          } else if (Ae === Be.Q.ModelRequests)
            for (let Pe = 0; Pe < Fe >>> 2; Pe++) {
              var Ze, Se;
              null === (Ze = (Se = this.handlers).onModelRequest) || void 0 === Ze || Ze.call(Se, ae(Pe))
            } else if (Ae === Be.Q.ModelTaken) {
              var re, Ie;
              if (Fe < 4) return this.crash(We, `ModelTaken at ${Ue} of ${Fe} bytes`), Ye;
              const ee = new Uint32Array((Fe >>> 2) - 1);
              for (let Me = 0; Me < ee.length; Me++) ee[Me] = ae(1 + Me);
              null === (re = (Ie = this.handlers).onModelTaken) || void 0 === re || re.call(Ie, ae(0), ee)
            } else if (Ae === Be.Q.TerrainTexturesWanted) {
            var De, be;
            if (0 !== Fe) return this.crash(We, `TerrainTexturesWanted at ${Ue} of ${Fe} bytes`), Ye;
            null === (De = (be = this.handlers).onTerrainTexturesWanted) || void 0 === De || De.call(be)
          } else if (Ae === Be.Q.KeepAliveDue) {
            var ve, ne;
            if (Fe > Be.ub) return this.crash(We, `KeepAliveDue at ${Ue} of ${Fe} bytes`), Ye;
            null === (ve = (ne = this.handlers).onKeepAlive) || void 0 === ve || ve.call(ne, new Uint8Array(Ne, Pe + ee, Fe).slice())
          } else if (Ae === Be.Q.ConnectionState) {
            if (Fe !== Be.r) return this.crash(We, `ConnectionState at ${Ue} of ${Fe} bytes`), Ye;
            this.netOffsets.push(Ue), Ee.push({
              type: "connection",
              conn: ae(0),
              phase: ae(1),
              code: 0 | ae(2)
            })
          } else if (Ae === Be.Q.EnvLighting || Ae === Be.Q.SkyImages) {
            if (Fe !== (Ae === Be.Q.EnvLighting ? Be.M : Be.gd)) return this.crash(We, `event ${Ae} at ${Ue} of ${Fe} bytes`), Ye;
            this.envEvents.push({
              kind: Ae,
              payload: new Uint8Array(Ne.slice(Pe + ee, Pe + ee + Fe))
            })
          } else if (Ae === Be.Q.ReconnectGrace) {
            if (Fe !== Be.lc) return this.crash(We, `ReconnectGrace at ${Ue} of ${Fe} bytes`), Ye;
            const ee = ae(2);
            this.graceEvents.push({
              conn: ae(0),
              graceMs: ae(1),
              sessionBased: 0 !== (ee & Be.Gc.SessionBased),
              replayOffer: 0 !== (ee & Be.Gc.ReplayOffer)
            })
          }
          Ue = ee + (0, Be.ne)(Fe)
        }
        return Ee
      }
      takeSends(ee) {
        this.atSendsStop = !0;
        try {
          ee()
        } catch (Me) {
          this.crashOn(we, Me)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(ee) {
        this.forEachOut(Ie, "net-out", Be.eb.NetOutPtr, Be.eb.NetOutLen, Be.Ob, 0, ((Me, Pe, fe, Ee) => {
          const Ne = (0, Be.ge)(Pe);
          Ne === Be.Sb.Frame ? ee((0, Be.ee)(Pe), fe) : this.crash(Ie, `net-out record at ${Ee} is kind ${Ne}, not a frame`)
        }))
      }
      forEachWorkerOut(ee) {
        this.forEachOut(De, "worker-out", Be.eb.WorkerOutPtr, Be.eb.WorkerOutLen, Be.ud, 4, ((Me, Pe, fe, Ee) => {
          const Ne = 255 & Me,
            Qe = Ne === Be.Pd.Init ? this.initOf(fe, Ee) : fe;
          null !== Qe && ee(Ne, Me >>> 8 & 16777215, Qe)
        }))
      }
      initOf(ee, Me) {
        const Pe = this.memory().buffer;
        if (ee.byteLength !== Be.gb) return this.crash(De, `worker-out Init record at ${Me} is ${ee.byteLength} bytes, not a view`), null;
        const fe = new DataView(ee.buffer, ee.byteOffset, Be.gb),
          Ee = fe.getUint32(0, !0),
          Ne = fe.getUint32(4, !0);
        return Ee + Ne > Pe.byteLength ? (this.crash(De, `worker-out Init record at ${Me} names ${Ne} bytes at ${Ee} outside ${Pe.byteLength} bytes of memory`), null) : new Uint8Array(Pe, Ee, Ne)
      }
      forEachOut(ee, Me, Pe, fe, Ee, Ne, Qe) {
        if (!this.headerReadable()) return;
        const Fe = this.headerView(),
          ge = Fe[Pe],
          Ue = Fe[fe];
        if (0 === Ue) return;
        const Ke = this.memory().buffer;
        if (ge % 4 !== 0 || ge + Ue > Ke.byteLength) return void this.crash(ee, `${Me} of ${Ue} bytes at ${ge} outside ${Ke.byteLength} bytes of memory`);
        const ke = new DataView(Ke, ge, Ue);
        let ie = 0;
        for (; ie < Ue;) {
          const Pe = ie + Ee,
            fe = Pe <= Ue ? ke.getUint32(ie + Ne, !0) : -1;
          if (fe < 0 || fe > Ue - Pe) return void this.crash(ee, `${Me} record at ${ie} overruns its ${Ue} bytes`);
          if (Qe(ke.getUint32(ie, !0), ke.getUint32(ie + 4, !0), new Uint8Array(Ke, ge + Pe, fe), ie), this.stopped) return;
          ie = Pe + (0, Be.ne)(fe)
        }
      }
      forEachEvent(ee) {
        if (this.stopped || null === this.lastHeader) return;
        const Me = this.headerView(),
          Pe = Me[Be.eb.EventsPtr],
          fe = Me[Be.eb.EventsLen];
        if (0 === fe) return;
        const Ee = this.memory().buffer;
        if (Pe % 4 !== 0 || Pe + fe > Ee.byteLength) return void this.crash(We, `events of ${fe} bytes at ${Pe} outside ${Ee.byteLength} bytes of memory`);
        const Ne = new DataView(Ee, Pe, fe);
        let Qe = 0;
        for (; Qe < fe;) {
          const Me = Qe + Be.N,
            Pe = Me <= fe ? Ne.getUint32(Qe, !0) : -1,
            Ee = Pe >>> 16;
          if (Pe < 0 || Ee > fe - Me) return void this.crash(We, `event record at ${Qe} overruns its ${fe} bytes`);
          ee(65535 & Pe, Ne, Me, Ee), Qe = Me + (0, Be.ne)(Ee)
        }
      }
      crashOn(ee, Me) {
        Me instanceof fe.d ? this.crash(We, Me.message) : this.crash(ee, Me)
      }
      crash(ee, Me) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: ee,
          error: Me,
          header: this.lastHeader
        }))
      }
      headerWord(ee) {
        return this.headerReadable() ? this.headerView()[ee] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(ee) {
        const Me = this.loadCountWords();
        return null !== Me && (ee.chunksReceived = Me[Be.Cb.ChunksReceived], ee.chunksCancelled = this.headerView()[Be.eb.ChunksCancelled], ee.chunksStored = Me[Be.Cb.ChunksStored], ee.jobsSent = Me[Be.Cb.JobsSent], ee.jobsDone = Me[Be.Cb.JobsDone], ee.jobsInFlight = Me[Be.Cb.JobsInFlight], ee.workersLive = Me[Be.Cb.WorkersLive], ee.workersRetired = Me[Be.Cb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var ee, Me;
        const Pe = null !== (ee = null === (Me = this.loadCountWords()) || void 0 === Me ? void 0 : Me[Be.Cb.ViewQueuedPrograms]) && void 0 !== ee ? ee : 0;
        return 0 === Pe ? null : Pe - 1
      }
      readFirstViewWait(ee, Me) {
        const Pe = this.loadCountWords();
        return null === Pe ? null : [Pe[Be.Cb.FirstViewLinkMs], Pe[Be.Cb.FirstViewTerrainMs], Pe[Be.Cb.FirstViewHeldMs], Pe[Be.Cb.FirstViewOtherMs], Pe[Be.Cb.FirstViewGaps], Pe[Be.Cb.FirstViewGapMs], ee, Me]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const ee = this.core.eR();
        if (0 === ee) return null;
        const Me = this.memory().buffer;
        return Me !== this.loadCountsBuffer && (this.loadCountsBuffer = Me, this.loadCounts = new Uint32Array(Me, ee, Be.vb)), this.loadCounts
      }
      headerView() {
        const ee = this.memory().buffer;
        return ee !== this.headerBuffer && (this.headerBuffer = ee, this.header = new Uint32Array(ee, this.core.Gi(), Be.cb)), this.header
      }
    }
  },
  38694: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      f: () => Ee
    });
    var Be = Pe(5785);
    let fe = null;

    function Ee(ee) {
      fe = {
        scanned: !1
      };
      try {
        return ee()
      } finally {
        fe = null
      }
    }

    function Ne() {
      const ee = fe;
      if (null === ee) return (0, Be.h)();
      const Me = (0, Be.h)(!ee.scanned);
      return ee.scanned = !0, Me
    }
  },
  38781: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    const Be = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  38550: (ee, Me, Pe) => {
    function Be() {
      return Pe(38553)
    }

    function fe() {
      return Pe(38562)
    }

    function Ee(ee) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ee)
    }
    Pe.d(Me, {
      d: () => Ee,
      f: () => Be,
      j: () => fe
    })
  },
  38361: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      f: () => ge,
      i: () => Ne,
      k: () => Ke
    });
    var Be = Pe(38350),
      fe = Pe(11);
    const Ee = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Ne(ee) {
      if (ee instanceof WebAssembly.RuntimeError) return !0;
      const Me = ee instanceof Error ? ee.stack : void 0;
      return "string" === typeof Me && Ee.test(Me)
    }

    function Qe(ee, Me, Pe) {
      var fe;
      const Ne = ee instanceof Error ? ee.name : "thrown",
        Qe = (ee instanceof Error && null !== (fe = ee.stack) && void 0 !== fe ? fe : "").split("\n").filter((ee => Ee.test(ee))).slice(0, 8).map((ee => ee.trim())),
        Fe = null === Me ? "wasm memory unknown" : `wasm memory ${Math.round(Me/2**20)} MB`,
        ge = null === Pe.panic ? "" : `, panic: ${(0,Be.g)(Pe.panic)}`,
        Ue = `${Ne}: ${ee instanceof Error?ee.message:String(ee)}`;
      return `${(0,Be.k)(Pe.kind,Pe.refusedBytes)} ${Ue} (${Fe})${ge}${Qe.length>0?` | ${Qe.join(" < ")}`:""}`
    }
    const Fe = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function ge(ee) {
      var Me;
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ee instanceof Error) || !Fe.test(ee.message)) return {};
      if (!("detached" in Pe)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, fe.Z)(null === (Me = (0, fe.R)(Pe, "detached")) || void 0 === Me ? void 0 : Me.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Ue = 500;

    function Ke(ee) {
      let Me = "[object Object]";
      try {
        Me = String(ee)
      } catch {}
      if ("[object Object]" !== Me) return Me;
      try {
        var Pe, Be;
        return null !== (Pe = null === (Be = JSON.stringify(ee)) || void 0 === Be ? void 0 : Be.slice(0, Ue)) && void 0 !== Pe ? Pe : Me
      } catch {
        return Me
      }
    }
  },
  38553: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38562: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  },
  38350: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be,
      e: () => Ee,
      g: () => Fe,
      h: () => Ne,
      k: () => fe
    });
    const Be = /^alloc_failed (\d+) bytes$/;

    function fe(ee, Me) {
      return Ee(ee, Me) ? `trap=alloc_failed ${Me} bytes` : `trap=${ee}`
    }

    function Ee(ee, Me) {
      return "unreachable" === ee && Me > 0
    }

    function Ne(ee, Me, Pe) {
      const Be = function(ee) {
        return ee instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ee.message) ? "unreachable" : /out of bounds/i.test(ee.message) ? "out_of_bounds" : "runtime_error" : (ee instanceof RangeError || ee instanceof Error && "InternalError" === ee.name) && /call stack|recursion/i.test(ee.message) ? "stack_overflow" : "js_error"
      }(ee);
      if ("unreachable" !== Be) return {
        kind: Be,
        panic: null,
        refusedBytes: 0
      };
      const fe = Me(),
        Ee = Pe();
      return {
        kind: Be,
        panic: Ee > 0 ? null : fe,
        refusedBytes: Ee
      }
    }
    const Qe = 300;

    function Fe(ee) {
      return ee.replace(/\s*\n\s*/g, " / ").slice(0, Qe)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);