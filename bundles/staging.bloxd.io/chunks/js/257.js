export const id = 257;
export const ids = [257];
export const modules = {
  38138: (rr, Lr, tr) => {
    function pr(rr, Lr, tr) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(rr, Lr).getContext("2d", tr);
      const pr = document.createElement("canvas");
      return pr.width = rr, pr.height = Lr, pr.getContext("2d", tr)
    }

    function sr(rr, Lr) {
      return rr.getContext("2d", Lr)
    }
    tr.d(Lr, {
      d: () => sr,
      g: () => pr
    })
  },
  38389: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br
    });
    const pr = 1 << 20,
      sr = 1 << 21,
      Kr = 1024,
      Cr = 2048;

    function br(rr, Lr, tr) {
      const br = rr + pr,
        kr = Lr + Kr,
        Sr = tr + pr;
      return br < 0 || br >= sr || Sr < 0 || Sr >= sr || kr < 0 || kr >= Cr ? -1 : (br * sr + Sr) * Cr + kr
    }
  },
  38385: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr,
      e: () => Cr,
      h: () => sr,
      j: () => Kr,
      n: () => Rr,
      q: () => Sr,
      t: () => kr,
      w: () => br
    });
    tr(4161);
    tr(38389);

    function pr(rr) {}

    function sr(rr) {}

    function Kr(rr) {}

    function Cr(rr) {}

    function br(rr) {}

    function kr(rr, Lr, tr) {}

    function Sr(rr) {}

    function Rr(rr) {}
  },
  38370: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => jr,
      c: () => er,
      f: () => Qr,
      g: () => Yr,
      i: () => hr,
      j: () => nr,
      n: () => Dr,
      r: () => xr,
      t: () => vr,
      u: () => wr,
      y: () => Er,
      A: () => Ir,
      C: () => lr,
      G: () => or,
      I: () => Gr,
      M: () => Tr,
      Q: () => Wr
    });
    var pr = tr(6077),
      sr = tr(38376),
      Kr = (tr(38385), tr(12));
    class Cr {
      constructor(rr, Lr) {
        this.memory = rr, this.access = Lr, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.Ky = 0, this.u32 = new Kr.l(0), this.f32 = new Kr.f(0), this.u8 = new Kr.b(0), this.dataView = new Kr.j(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.Ky = this.access.Ky(), this.buffer = (0, Kr.G)(this.memory()), this.u32 = new Kr.l(this.buffer, this.ptr, this.Ky >>> 2), this.f32 = new Kr.f(this.buffer, this.ptr, this.Ky >>> 2), this.u8 = new Kr.b(this.buffer, this.ptr, this.Ky), this.dataView = new Kr.j(this.buffer, this.ptr, this.Ky)
      }
      ensureViews() {
        (0, Kr.G)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(rr) {
        return !!this.fits(rr) || (this.dropped++, !1)
      }
      fits(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const tr = Lr + rr;
        return tr <= this.Ky || tr <= pr.Vc && 0 !== this.access.reserve(tr) && (this.refresh(), tr <= this.Ky)
      }
      consume(rr) {
        const Lr = this.cursor - rr;
        Lr > 0 && rr > 0 && (this.ensureViews(), this.u8.copyWithin(0, rr, this.cursor)), this.cursor = Lr > 0 ? Lr : 0
      }
      writeRecord(rr, Lr, tr, sr, Kr) {
        if (!this.room(pr.Cb)) return !1;
        const Cr = this.cursor >>> 2;
        return this.u32[Cr] = 65535 & rr | (65535 & Lr) << 16, this.f32[Cr + 1] = tr, this.f32[Cr + 2] = sr, this.u32[Cr + 3] = Kr >>> 0, this.cursor += pr.Cb, !0
      }
      writeOptions(rr, Lr) {
        const tr = Lr.byteLength,
          sr = pr.Cb + (0, pr.ve)(tr);
        if (!this.fits(sr)) return !1;
        const Kr = this.cursor,
          Cr = Kr >>> 2;
        this.u32[Cr] = pr.Gb.Options, this.u32[Cr + 1] = tr, this.u32[Cr + 2] = 0, this.u32[Cr + 3] = rr >>> 0;
        const br = Kr + pr.Cb;
        return this.u8.set(Lr, br), this.u8.fill(0, br + tr, Kr + sr), this.cursor += sr, !0
      }
      writeWorkerRecord(rr, Lr, tr, sr, Kr, Cr) {
        const br = Cr.byteLength,
          kr = pr.Xd + (0, pr.ve)(br);
        if (br > pr.Ud) return this.dropped++, !1;
        if (!this.room(kr)) return !1;
        const Sr = this.cursor,
          Rr = Sr >>> 2;
        this.u32[Rr] = rr >>> 0, this.u32[Rr + 1] = 65535 & Lr | (65535 & tr) << 16, this.u32[Rr + 2] = sr >>> 0, this.u32[Rr + 3] = Kr >>> 0, this.u32[Rr + 4] = br;
        const Nr = Sr + pr.Xd;
        return this.u8.set(Cr, Nr), this.u8.fill(0, Nr + br, Sr + kr), this.cursor += kr, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(rr, Lr) {
        return this.writeNet(pr.nc.Frame, rr, Lr)
      }
      writeOpen(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(pr.nc.Open, rr, kr(Lr))
      }
      writeClose(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(pr.nc.Close, rr, kr(Lr))
      }
      writeNet(rr, Lr, tr) {
        const sr = tr.byteLength,
          Kr = pr.lc + (0, pr.ve)(sr);
        if (sr > pr.gc) return this.dropped++, !1;
        if (!this.room(Kr)) return !1;
        const Cr = this.cursor;
        this.u32[Cr >>> 2] = sr, this.u32[1 + (Cr >>> 2)] = (0, pr.se)(rr, Lr);
        const br = Cr + pr.lc;
        return this.u8.set(tr, br), this.u8.fill(0, br + sr, Cr + Kr), this.cursor += Kr, !0
      }
      FN(rr, Lr, tr) {
        const sr = pr.t + (0, pr.ve)(tr);
        if (!this.room(sr)) return -1;
        const Kr = this.cursor;
        this.u32[Kr >>> 2] = 65535 & rr | (65535 & Lr) << 16, this.u32[1 + (Kr >>> 2)] = tr;
        const Cr = Kr + pr.t;
        return this.u8.fill(0, Cr, Kr + sr), this.cursor += sr, Cr
      }
      growForCmd(rr) {
        return this.fits(pr.t + (0, pr.ve)(rr), 0)
      }
      writeCmd(rr, Lr, tr) {
        const pr = this.FN(rr, Lr, tr.byteLength);
        return !(pr < 0) && (this.u8.set(tr, pr), !0)
      }
      copyWritten(rr, Lr) {
        return this.ensureViews(), this.u8.slice(rr, rr + Lr)
      }
    }
    const br = new Kr.b(0);

    function kr(rr) {
      if (0 === rr) return br;
      const Lr = new Kr.b(pr.kc);
      for (let tr = 0; tr < pr.kc; tr++) Lr[tr] = rr >>> 8 * tr & 255;
      return Lr
    }
    class Sr {
      constructor(rr, Lr) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Cr(Lr, {
          ptr: () => rr.jy(),
          Ky: () => rr.PCr(),
          reserve: Lr => rr.Nbr(Lr)
        }), this.net = new Cr(Lr, {
          ptr: () => rr.QCr(),
          Ky: () => rr.GCr(),
          reserve: Lr => rr.ybr(Lr)
        }), this.worker = new Cr(Lr, {
          ptr: () => rr.Obr(),
          Ky: () => rr.obr(),
          reserve: Lr => rr.qbr(Lr)
        }), this.cmd = new Cr(Lr, {
          ptr: () => rr.xCr(),
          Ky: () => rr.vCr(),
          reserve: Lr => rr.wCr(Lr)
        })
      }
      reset(rr, Lr, tr) {
        this.input.consume(rr), this.worker.consume(Lr), this.cmd.consume(tr)
      }
    }
    var Rr = tr(4354),
      Nr = tr(38070),
      yr = tr(3617),
      qr = tr(6074),
      Br = tr(38397);
    const ar = 1 << 24,
      er = "coreFrame",
      Zr = "fatalStatus",
      vr = "otherCall",
      wr = "coreRings",
      xr = "netIn",
      jr = "abi",
      gr = "netOut",
      cr = "workerOut",
      lr = "worldgenHost",
      fr = "eventWalker",
      ur = "netEvent",
      Hr = "envEvent",
      Er = "sharedTables",
      Yr = "inputAction",
      Fr = "frameSends",
      ir = new Set([fr, ur, Hr, Fr, Yr, Er]),
      nr = "wasmMemory",
      Dr = "meshHost";

    function Tr(rr, Lr) {
      rr.forEachWorkerOut(((tr, sr, Kr) => {
        if ((0, pr.ne)(tr)) try {
          var Cr;
          null === (Cr = Lr.worldgen) || void 0 === Cr || Cr.take(tr, Kr)
        } catch (kr) {
          rr.crash(lr, kr)
        } else try {
          var br;
          null === (br = Lr.mesh) || void 0 === br || br.take(tr, sr, Kr)
        } catch (kr) {
          rr.crash(Dr, kr)
        }
      }))
    }
    const Jr = 1048576;

    function Wr(rr, Lr) {
      let tr = !1;
      const pr = () => {
        tr = !1, Lr()
      };
      return () => {
        !tr && rr.cursor >= Jr && (tr = !0, queueMicrotask(pr))
      }
    }
    const Pr = new Set([Zr, vr, lr, Dr]);

    function or(rr) {
      return ir.has(rr.site) ? rr.error instanceof WebAssembly.RuntimeError || (0, sr.l)(rr.error) : !Pr.has(rr.site) && rr.error instanceof Error
    }
    const Or = "events",
      Ar = [],
      dr = "debugLog",
      Ir = "terrainTextures",
      Xr = "sunShadowTextures",
      Mr = "joinWarm",
      hr = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      mr = new TextDecoder;

    function Gr(rr, Lr) {
      const {
        site: tr,
        error: sr,
        header: Kr
      } = rr, Cr = Kr ? (0, pr.ge)(Kr.lastError) : "noFrame", br = `CORE-${tr===Zr?Cr:tr}`, kr = null === sr || void 0 === sr ? "" : ` ${(0,Nr.n)(sr)}`, Sr = {
        site: tr,
        wasmBuild: Lr.wasm,
        clientVersion: Lr.client
      };
      return Kr && (Sr.status = String(Kr.status), Sr.lastError = Cr, Sr.lastErrorCode = String(Kr.lastError), Sr.lastErrorDetail = String(Kr.lastErrorDetail), Sr.errorCount = String(Kr.errorCount), Sr.frameIndex = String(Kr.frameIndex), Sr.tickIndex = String(Kr.tickIndex)), {
        code: br,
        message: `core ${tr}, last error ${Cr};${kr}`,
        details: Sr
      }
    }
    class Qr {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = rr, this.memory = Lr, this.handlers = tr, this.webGpu = pr, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: Ar,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Sr(rr, Lr)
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
      framePaces(rr) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.TCr(rr)
        } catch (Lr) {
          return this.crash(er, Lr), !1
        }
      }
      renderMid(rr) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return pr.$b.Refused;
        try {
          return this.core.SZ(rr, this.rings.input.cursor)
        } catch (Lr) {
          return this.crash(er, Lr), pr.$b.Refused
        }
      }
      midRefusal(rr) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.mCr) return ar;
        try {
          return this.core.mCr(rr)
        } catch (Lr) {
          return this.crash(er, Lr), ar
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(rr, Lr) {
        var tr;
        let Kr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Cr,
          net: br,
          worker: kr,
          cmd: Sr
        } = this.rings, Rr = br.cursor, Nr = Lr && !this.drawsHeld;
        let yr = pr.U.Fatal;
        const ar = Cr.cursor,
          vr = kr.cursor,
          wr = Sr.cursor;
        let jr, gr = null;
        const cr = this.handlers.onSends;
        try {
          const Lr = (Nr ? pr.mb.Draws : 0) | (Kr ? pr.mb.NetAll : 0) | (cr ? pr.mb.StopForSends : 0);
          yr = (0, Br.g)((() => {
            let tr = this.core.frame(rr, ar, br.cursor, vr, Lr, wr);
            for (; tr === pr.yd && cr;) {
              var sr;
              if (jr ??= null === (sr = this.gameHost) || void 0 === sr ? void 0 : sr.takeFault(), void 0 === jr && !this.takeSends(cr)) return pr.U.Fatal;
              tr = this.core.eZ()
            }
            return tr
          }))
        } catch (Ir) {
          gr = {
            error: Ir
          }
        }
        jr ??= null === (tr = this.gameHost) || void 0 === tr ? void 0 : tr.takeFault();
        const lr = this.stopped || null !== gr || void 0 !== jr;
        this.rings.reset(lr ? Cr.cursor : ar, lr ? kr.cursor : vr, lr ? Sr.cursor : wr);
        const Hr = null === gr && void 0 === jr,
          Er = Hr && !this.stopped && yr === pr.U.Fatal && 0 === this.core.zq(),
          Yr = Hr && !Er ? this.headerView() : null,
          Fr = Er ? {
            ...null !== (ir = this.lastHeader) && void 0 !== ir ? ir : (0, pr.we)(new Uint32Array(pr.sb)),
            status: pr.U.Fatal,
            lastError: pr.R.CoreBusy,
            lastErrorDetail: 0
          } : null === Yr ? null : (0, pr.we)(Yr);
        var ir;
        null !== Fr && (this.lastHeader = Fr);
        const nr = null !== Fr && yr !== pr.U.Fatal,
          Dr = nr && null !== Yr ? Yr[pr.wb.NetInKept] : 0,
          Tr = nr && Dr <= Rr && Dr % 4 === 0 ? Dr : null;
        var Jr, Wr;
        null !== Fr && null !== Tr && yr === pr.U.Errors && (null === (Jr = (Wr = this.handlers).onErrors) || void 0 === Jr || Jr.call(Wr, Fr));
        const Pr = null === Tr ? Ar : this.readEvents(Rr);
        if (br.consume(Rr - (null !== Tr && void 0 !== Tr ? Tr : 0)), this.netKept = null !== Tr && void 0 !== Tr ? Tr : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== gr) return this.crash(er, void 0 === jr || jr instanceof sr.d ? gr.error : jr), !1;
        if (void 0 !== jr || null === Fr) return this.crashOn(er, jr), !1;
        if (Er) return this.crash(Zr, null), !1;
        const or = this.headerView()[pr.wb.FrameDraw];
        if (this.lastFrameKind = (0, qr.d)(Nr, or), yr === pr.U.Fatal) return this.crash(Zr, null), !1;
        if (null === Tr) return this.crash(xr, `the core kept ${Dr} of ${Rr} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const rr = this.frameEvents,
            Lr = this.headerView();
          rr.ptr = Lr[pr.wb.EventsPtr], rr.len = Lr[pr.wb.EventsLen], rr.net = Pr, rr.kind = this.lastFrameKind;
          try {
            this.eventWalker(rr)
          } catch (Ir) {
            return this.crashOn(fr, Ir), !1
          }
          return this.handEnvEvents()
        }
        for (const pr of Pr) {
          if (this.stopped) return !1;
          try {
            var Or, dr;
            null === (Or = (dr = this.handlers).onNetEvent) || void 0 === Or || Or.call(dr, pr)
          } catch (Ir) {
            return this.crashOn(ur, Ir), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Kr of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var rr, Lr;
            null === (rr = (Lr = this.handlers).onReconnectGrace) || void 0 === rr || rr.call(Lr, Kr)
          } catch (sr) {
            return this.crashOn(ur, sr), !1
          }
        }
        for (const Kr of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var tr, pr;
            null === (tr = (pr = this.handlers).onEnvEvent) || void 0 === tr || tr.call(pr, Kr)
          } catch (sr) {
            return this.crashOn(Hr, sr), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(rr) {
        this.eventWalker = rr
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: rr
        } = this.rings;
        try {
          const Lr = this.unsentUiPrefs;
          Lr && rr.writeRecord(pr.Gb.UiPrefs, 0, Lr.nametagCutDistance, 0, (0, pr.ye)(Lr)) && (this.unsentUiPrefs = null);
          const tr = this.unsentEnvPrefs;
          tr && rr.writeRecord(pr.Gb.EnvPrefs, (0, pr.je)(tr), tr.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const sr = this.unsentLookPrefs;
          sr && rr.writeRecord(pr.Gb.Sensitivity, 0, sr.mouse, sr.touch, (0, yr.i)(sr.fovPercent)) && (this.unsentLookPrefs = null);
          let Kr = 0;
          for (const {
              aux: pr,
              payload: Cr
            }
            of this.unsentOptions) {
            if (!rr.writeOptions(pr, Cr)) {
              if (rr.cursor > 0) break;
              this.optionsDropped++
            }
            Kr++
          }
          Kr > 0 && this.unsentOptions.splice(0, Kr)
        } catch (Lr) {
          return this.crash(wr, Lr), !1
        }
        return !0
      }
      setHoldDraws(rr) {
        this.drawsHeld = rr
      }
      setUiPrefs(rr) {
        this.unsentUiPrefs = {
          ...rr
        }
      }
      setEnvPrefs(rr) {
        this.unsentEnvPrefs = {
          ...rr
        }
      }
      setLookPrefs(rr) {
        this.unsentLookPrefs = {
          ...rr
        }
      }
      queueOptions(rr, Lr) {
        return !this.isStopped && (Lr.byteLength > pr.sc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: rr,
          payload: Lr
        }), !0))
      }
      setChunkCap(rr) {
        return this.callCore("setChunkCap", null, (Lr => Lr.gbr(rr)))
      }
      shedMemory(rr) {
        const Lr = this.callCore("shedMemory", null, (Lr => Lr.nbr(rr)));
        return 0 === Lr ? null : Lr
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (rr => {
          rr.sbr()
        }))
      }
      addDistanceInUse() {
        const rr = this.callCore("addDistanceInUse", null, (rr => rr.NCr()));
        return 0 === rr ? null : rr
      }
      setChunkAddDistance(rr, Lr) {
        return this.callCore("setChunkAddDistance", !1, (tr => tr.jbr(rr, Lr)))
      }
      setGameHost(rr) {
        return this.callCore("setGameHost", !1, (Lr => (Lr.DCr(rr), this.gameHost = rr, !0)))
      }
      setAntiCheatProbes(rr) {
        return this.callCore("setAntiCheatProbes", !1, (Lr => Lr.vbr(rr)))
      }
      setAmbientOcclusion(rr) {
        this.callCore("setAmbientOcclusion", void 0, (Lr => {
          Lr.Zbr(rr)
        }))
      }
      setPoseLod(rr) {
        this.callCore("setPoseLod", void 0, (Lr => {
          Lr.ubr(rr)
        }))
      }
      setDebugLog(rr, Lr) {
        this.callCore(dr, void 0, (tr => {
          tr.NZ(rr, Lr)
        }))
      }
      takeDebugLog(rr) {
        return this.callCore(dr, [], (Lr => Lr.yZ(rr)))
      }
      setTextureLayers(rr) {
        return this.callCore("setTextureLayers", !1, (Lr => Lr.ibr(rr)))
      }
      setBlockColours(rr) {
        let {
          blocks: Lr,
          counts: tr,
          values: pr
        } = rr;
        return this.callCore("setBlockColours", !1, (rr => rr.FKr(Lr, tr, pr)))
      }
      terrainTextureNames() {
        return this.callCore(Ir, [], (rr => rr.Pbr()))
      }
      setTerrainTextures(rr, Lr, tr, pr) {
        return this.callCore(Ir, !1, (sr => sr.Fbr(rr, tr, Lr, pr)))
      }
      setShaderPack(rr, Lr, tr, pr, sr, Kr) {
        return this.callCore("setShaderPack", !1, (Cr => {
          var br, kr;
          return null !== (br = null === (kr = Cr.Ebr) || void 0 === kr ? void 0 : kr.call(Cr, rr, Lr, tr, pr, sr, Kr)) && void 0 !== br && br
        }))
      }
      warmBeforeJoin(rr, Lr) {
        Lr !== hr.Joined && (0, Rr.g)(this.webGpu) || this.callCore(Mr, void 0, (tr => {
          var pr;
          null === (pr = tr.nCr) || void 0 === pr || pr.call(tr, rr, Lr)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Mr, null, (rr => {
          var Lr, tr;
          return null !== (Lr = null === (tr = rr.nKr) || void 0 === tr ? void 0 : tr.call(rr)) && void 0 !== Lr ? Lr : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(Xr, null, (rr => {
          var Lr, tr;
          return null !== (Lr = null === (tr = rr.Dbr) || void 0 === tr ? void 0 : tr.call(rr)) && void 0 !== Lr ? Lr : null
        }))
      }
      setSunShadowTexture(rr, Lr, tr, pr, sr) {
        this.callCore(Xr, void 0, (Kr => {
          var Cr;
          null === (Cr = Kr.Ybr) || void 0 === Cr || Cr.call(Kr, rr, Lr, tr, pr, sr)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(Xr, [], (rr => {
          var Lr, tr;
          return null !== (Lr = null === (tr = rr.Jbr) || void 0 === tr ? void 0 : tr.call(rr)) && void 0 !== Lr ? Lr : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(Xr, null, (rr => {
          var Lr, tr;
          return null !== (Lr = null === (tr = rr.Tbr) || void 0 === tr ? void 0 : tr.call(rr)) && void 0 !== Lr ? Lr : null
        }))
      }
      callCore(rr, Lr, tr) {
        if (this.stopped) return Lr;
        try {
          return tr(this.core)
        } catch (pr) {
          return this.crash(rr, pr), Lr
        }
      }
      readEvents(rr) {
        this.netOffsets.length = 0;
        const Lr = this.headerView(),
          tr = Lr[pr.wb.EventsPtr],
          sr = Lr[pr.wb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === sr) return Ar;
        const Kr = [],
          Cr = this.memory().buffer;
        if (tr % 4 !== 0 || tr + sr > Cr.byteLength) return this.crash(Or, `events of ${sr} bytes at ${tr} outside ${Cr.byteLength} bytes of memory`), Ar;
        const br = new DataView(Cr, tr, sr),
          kr = this.rings.net,
          Sr = (Lr, tr) => Lr + tr <= rr ? kr.copyWritten(Lr, tr) : null;
        let Rr = 0;
        for (; Rr < sr;) {
          const rr = Rr + pr.cb,
            Lr = rr <= sr ? br.getUint32(Rr, !0) : -1,
            kr = Lr >>> 16;
          if (Lr < 0 || kr > sr - rr) return this.crash(Or, `event record at ${Rr} overruns its ${sr} bytes`), Ar;
          const Hr = 65535 & Lr,
            Er = Lr => br.getUint32(rr + 4 * Lr, !0);
          if (Hr === pr.gb.RawMessage) {
            const rr = kr >= pr.Wc.BYTES ? 65535 & Er(1) : -1,
              Lr = rr === pr.Wc.STRING_TYPE,
              tr = kr === (Lr ? pr.Wc.STRING_TYPE_BYTES : pr.Wc.BYTES) ? Sr(Er(2), Er(3)) : null,
              sr = Lr && tr ? Sr(Er(4), Er(5)) : null;
            if (!tr || Lr && !sr) return this.crash(Or, `RawMessage at ${Rr} of ${kr} bytes names bytes outside net-in`), Ar;
            this.netOffsets.push(Rr), Kr.push({
              type: "message",
              conn: Er(0),
              XC: rr,
              payloadKind: Er(1) >>> 16,
              payload: tr,
              stringType: sr ? mr.decode(sr) : null
            })
          } else if (Hr === pr.gb.CoreErrors) {
            var Nr, yr;
            const rr = kr >= 4 ? Er(0) : -1;
            if (rr < 0 || rr > pr.O.PAIRS_MAX || kr !== 4 * (pr.O.FIXED_WORDS + pr.O.PAIR_WORDS * rr)) return this.crash(Or, `CoreErrors at ${Rr} of ${kr} bytes`), Ar;
            const Lr = [];
            for (let tr = 0; tr < rr; tr++) Lr.push({
              code: Er(1 + 2 * tr),
              detail: Er(2 + 2 * tr)
            });
            null === (Nr = (yr = this.handlers).onCoreErrors) || void 0 === Nr || Nr.call(yr, Lr, Er(1 + 2 * rr))
          } else if (Hr === pr.gb.RenderReload) {
            var qr, Br;
            if (kr !== pr.id.BYTES) return this.crash(Or, `RenderReload at ${Rr} of ${kr} bytes`), Ar;
            null === (qr = (Br = this.handlers).onRenderReload) || void 0 === qr || qr.call(Br, Er(0), Er(1), Er(2))
          } else if (Hr === pr.gb.JoinPreloadEnded) {
            var ar, er;
            if (kr !== pr.Nb.BYTES) return this.crash(Or, `JoinPreloadEnded at ${Rr} of ${kr} bytes`), Ar;
            null === (ar = (er = this.handlers).onJoinPreloadEnded) || void 0 === ar || ar.call(er, {
              chunks: Er(pr.Nb.CHUNKS),
              bytes: Er(pr.Nb.BYTES_HELD),
              asked: Er(pr.Nb.ASKED),
              replaced: Er(pr.Nb.REPLACED),
              dropped: Er(pr.Nb.DROPPED)
            })
          } else if (Hr === pr.gb.Images) {
            var Zr, vr;
            null === (Zr = (vr = this.handlers).onImages) || void 0 === Zr || Zr.call(vr, new Uint8Array(Cr.slice(tr + rr, tr + rr + kr)))
          } else if (Hr === pr.gb.ModelRequests)
            for (let tr = 0; tr < kr >>> 2; tr++) {
              var wr, xr;
              null === (wr = (xr = this.handlers).onModelRequest) || void 0 === wr || wr.call(xr, Er(tr))
            } else if (Hr === pr.gb.ModelTaken) {
              var jr, gr;
              if (kr < 4) return this.crash(Or, `ModelTaken at ${Rr} of ${kr} bytes`), Ar;
              const rr = new Uint32Array((kr >>> 2) - 1);
              for (let Lr = 0; Lr < rr.length; Lr++) rr[Lr] = Er(1 + Lr);
              null === (jr = (gr = this.handlers).onModelTaken) || void 0 === jr || jr.call(gr, Er(0), rr)
            } else if (Hr === pr.gb.TerrainTexturesWanted) {
            var cr, lr;
            if (0 !== kr) return this.crash(Or, `TerrainTexturesWanted at ${Rr} of ${kr} bytes`), Ar;
            null === (cr = (lr = this.handlers).onTerrainTexturesWanted) || void 0 === cr || cr.call(lr)
          } else if (Hr === pr.gb.KeepAliveDue) {
            var fr, ur;
            if (kr > pr.Rb) return this.crash(Or, `KeepAliveDue at ${Rr} of ${kr} bytes`), Ar;
            null === (fr = (ur = this.handlers).onKeepAlive) || void 0 === fr || fr.call(ur, new Uint8Array(Cr, tr + rr, kr).slice())
          } else if (Hr === pr.gb.ConnectionState) {
            if (kr !== pr.x) return this.crash(Or, `ConnectionState at ${Rr} of ${kr} bytes`), Ar;
            this.netOffsets.push(Rr), Kr.push({
              type: "connection",
              conn: Er(0),
              phase: Er(1),
              code: 0 | Er(2)
            })
          } else if (Hr === pr.gb.EnvLighting || Hr === pr.gb.SkyImages) {
            if (kr !== (Hr === pr.gb.EnvLighting ? pr._ : pr.Cd)) return this.crash(Or, `event ${Hr} at ${Rr} of ${kr} bytes`), Ar;
            this.envEvents.push({
              kind: Hr,
              payload: new Uint8Array(Cr.slice(tr + rr, tr + rr + kr))
            })
          } else if (Hr === pr.gb.ReconnectGrace) {
            if (kr !== pr.Ic) return this.crash(Or, `ReconnectGrace at ${Rr} of ${kr} bytes`), Ar;
            const rr = Er(2);
            this.graceEvents.push({
              conn: Er(0),
              graceMs: Er(1),
              sessionBased: 0 !== (rr & pr._c.SessionBased),
              replayOffer: 0 !== (rr & pr._c.ReplayOffer)
            })
          }
          Rr = rr + (0, pr.ve)(kr)
        }
        return Kr
      }
      takeSends(rr) {
        this.atSendsStop = !0;
        try {
          rr()
        } catch (Lr) {
          this.crashOn(Fr, Lr)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(rr) {
        this.forEachOut(gr, "net-out", pr.wb.NetOutPtr, pr.wb.NetOutLen, pr.lc, 0, ((Lr, tr, sr, Kr) => {
          const Cr = (0, pr.pe)(tr);
          Cr === pr.nc.Frame ? rr((0, pr.oe)(tr), sr) : this.crash(gr, `net-out record at ${Kr} is kind ${Cr}, not a frame`)
        }))
      }
      forEachWorkerOut(rr) {
        this.forEachOut(cr, "worker-out", pr.wb.WorkerOutPtr, pr.wb.WorkerOutLen, pr.Sd, 4, ((Lr, tr, sr, Kr) => {
          const Cr = 255 & Lr,
            br = Cr === pr.de.Init ? this.initOf(sr, Kr) : sr;
          null !== br && rr(Cr, Lr >>> 8 & 16777215, br)
        }))
      }
      initOf(rr, Lr) {
        const tr = this.memory().buffer;
        if (rr.byteLength !== pr.xb) return this.crash(cr, `worker-out Init record at ${Lr} is ${rr.byteLength} bytes, not a view`), null;
        const sr = new DataView(rr.buffer, rr.byteOffset, pr.xb),
          Kr = sr.getUint32(0, !0),
          Cr = sr.getUint32(4, !0);
        return Kr + Cr > tr.byteLength ? (this.crash(cr, `worker-out Init record at ${Lr} names ${Cr} bytes at ${Kr} outside ${tr.byteLength} bytes of memory`), null) : new Uint8Array(tr, Kr, Cr)
      }
      forEachOut(rr, Lr, tr, sr, Kr, Cr, br) {
        if (!this.headerReadable()) return;
        const kr = this.headerView(),
          Sr = kr[tr],
          Rr = kr[sr];
        if (0 === Rr) return;
        const Nr = this.memory().buffer;
        if (Sr % 4 !== 0 || Sr + Rr > Nr.byteLength) return void this.crash(rr, `${Lr} of ${Rr} bytes at ${Sr} outside ${Nr.byteLength} bytes of memory`);
        const yr = new DataView(Nr, Sr, Rr);
        let qr = 0;
        for (; qr < Rr;) {
          const tr = qr + Kr,
            sr = tr <= Rr ? yr.getUint32(qr + Cr, !0) : -1;
          if (sr < 0 || sr > Rr - tr) return void this.crash(rr, `${Lr} record at ${qr} overruns its ${Rr} bytes`);
          if (br(yr.getUint32(qr, !0), yr.getUint32(qr + 4, !0), new Uint8Array(Nr, Sr + tr, sr), qr), this.stopped) return;
          qr = tr + (0, pr.ve)(sr)
        }
      }
      forEachEvent(rr) {
        if (this.stopped || null === this.lastHeader) return;
        const Lr = this.headerView(),
          tr = Lr[pr.wb.EventsPtr],
          sr = Lr[pr.wb.EventsLen];
        if (0 === sr) return;
        const Kr = this.memory().buffer;
        if (tr % 4 !== 0 || tr + sr > Kr.byteLength) return void this.crash(Or, `events of ${sr} bytes at ${tr} outside ${Kr.byteLength} bytes of memory`);
        const Cr = new DataView(Kr, tr, sr);
        let br = 0;
        for (; br < sr;) {
          const Lr = br + pr.cb,
            tr = Lr <= sr ? Cr.getUint32(br, !0) : -1,
            Kr = tr >>> 16;
          if (tr < 0 || Kr > sr - Lr) return void this.crash(Or, `event record at ${br} overruns its ${sr} bytes`);
          rr(65535 & tr, Cr, Lr, Kr), br = Lr + (0, pr.ve)(Kr)
        }
      }
      crashOn(rr, Lr) {
        Lr instanceof sr.d ? this.crash(Or, Lr.message) : this.crash(rr, Lr)
      }
      crash(rr, Lr) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: rr,
          error: Lr,
          header: this.lastHeader
        }))
      }
      headerWord(rr) {
        return this.headerReadable() ? this.headerView()[rr] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(rr) {
        const Lr = this.loadCountWords();
        return null !== Lr && (rr.chunksReceived = Lr[pr.Yb.ChunksReceived], rr.chunksCancelled = this.headerView()[pr.wb.ChunksCancelled], rr.chunksStored = Lr[pr.Yb.ChunksStored], rr.jobsSent = Lr[pr.Yb.JobsSent], rr.jobsDone = Lr[pr.Yb.JobsDone], rr.jobsInFlight = Lr[pr.Yb.JobsInFlight], rr.workersLive = Lr[pr.Yb.WorkersLive], rr.workersRetired = Lr[pr.Yb.WorkersRetired], !0)
      }
      readViewQueuedPrograms() {
        var rr, Lr;
        const tr = null !== (rr = null === (Lr = this.loadCountWords()) || void 0 === Lr ? void 0 : Lr[pr.Yb.ViewQueuedPrograms]) && void 0 !== rr ? rr : 0;
        return 0 === tr ? null : tr - 1
      }
      readFirstViewWait(rr, Lr) {
        const tr = this.loadCountWords();
        return null === tr ? null : [tr[pr.Yb.FirstViewLinkMs], tr[pr.Yb.FirstViewTerrainMs], tr[pr.Yb.FirstViewHeldMs], tr[pr.Yb.FirstViewOtherMs], tr[pr.Yb.FirstViewGaps], tr[pr.Yb.FirstViewGapMs], rr, Lr]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const rr = this.core.RZ();
        if (0 === rr) return null;
        const Lr = this.memory().buffer;
        return Lr !== this.loadCountsBuffer && (this.loadCountsBuffer = Lr, this.loadCounts = new Uint32Array(Lr, rr, pr.Sb)), this.loadCounts
      }
      headerView() {
        const rr = this.memory().buffer;
        return rr !== this.headerBuffer && (this.headerBuffer = rr, this.header = new Uint32Array(rr, this.core.zq(), pr.sb)), this.header
      }
    }
  },
  38397: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      g: () => Kr
    });
    var pr = tr(5943);
    let sr = null;

    function Kr(rr) {
      sr = {
        scanned: !1
      };
      try {
        return rr()
      } finally {
        sr = null
      }
    }

    function Cr() {
      const rr = sr;
      if (null === rr) return (0, pr.f)();
      const Lr = (0, pr.f)(!rr.scanned);
      return rr.scanned = !0, Lr
    }
  },
  38490: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr
    });
    const pr = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  38250: (rr, Lr, tr) => {
    function pr() {
      return tr(38254)
    }

    function sr() {
      return tr(38259)
    }

    function Kr(rr) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(rr)
    }
    tr.d(Lr, {
      b: () => Kr,
      d: () => pr,
      g: () => sr
    })
  },
  38070: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      f: () => Sr,
      j: () => Cr,
      n: () => Nr
    });
    var pr = tr(38057),
      sr = tr(12);
    const Kr = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Cr(rr) {
      if (rr instanceof WebAssembly.RuntimeError) return !0;
      const Lr = rr instanceof Error ? rr.stack : void 0;
      return "string" === typeof Lr && Kr.test(Lr)
    }

    function br(rr, Lr, tr) {
      var sr;
      const Cr = rr instanceof Error ? rr.name : "thrown",
        br = (rr instanceof Error && null !== (sr = rr.stack) && void 0 !== sr ? sr : "").split("\n").filter((rr => Kr.test(rr))).slice(0, 8).map((rr => rr.trim())),
        kr = null === Lr ? "wasm memory unknown" : `wasm memory ${Math.round(Lr/2**20)} MB`,
        Sr = null === tr.panic ? "" : `, panic: ${(0,pr.i)(tr.panic)}`,
        Rr = `${Cr}: ${rr instanceof Error?rr.message:String(rr)}`;
      return `${(0,pr.n)(tr.kind,tr.refusedBytes)} ${Rr} (${kr})${Sr}${br.length>0?` | ${br.join(" < ")}`:""}`
    }
    const kr = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Sr(rr) {
      var Lr;
      let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(rr instanceof Error) || !kr.test(rr.message)) return {};
      if (!("detached" in tr)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, sr.S)(null === (Lr = (0, sr.J)(tr, "detached")) || void 0 === Lr ? void 0 : Lr.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Rr = 500;

    function Nr(rr) {
      let Lr = "[object Object]";
      try {
        Lr = String(rr)
      } catch {}
      if ("[object Object]" !== Lr) return Lr;
      try {
        var tr, pr;
        return null !== (tr = null === (pr = JSON.stringify(rr)) || void 0 === pr ? void 0 : pr.slice(0, Rr)) && void 0 !== tr ? tr : Lr
      } catch {
        return Lr
      }
    }
  },
  38254: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  38259: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  },
  38057: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr,
      e: () => Kr,
      i: () => kr,
      j: () => Cr,
      n: () => sr
    });
    const pr = /^alloc_failed (\d+) bytes$/;

    function sr(rr, Lr) {
      return Kr(rr, Lr) ? `trap=alloc_failed ${Lr} bytes` : `trap=${rr}`
    }

    function Kr(rr, Lr) {
      return "unreachable" === rr && Lr > 0
    }

    function Cr(rr, Lr, tr) {
      const pr = function(rr) {
        return rr instanceof WebAssembly.RuntimeError ? /unreachable/i.test(rr.message) ? "unreachable" : /out of bounds/i.test(rr.message) ? "out_of_bounds" : "runtime_error" : (rr instanceof RangeError || rr instanceof Error && "InternalError" === rr.name) && /call stack|recursion/i.test(rr.message) ? "stack_overflow" : "js_error"
      }(rr);
      if ("unreachable" !== pr) return {
        kind: pr,
        panic: null,
        refusedBytes: 0
      };
      const sr = Lr(),
        Kr = tr();
      return {
        kind: pr,
        panic: Kr > 0 ? null : sr,
        refusedBytes: Kr
      }
    }
    const br = 300;

    function kr(rr) {
      return rr.replace(/\s*\n\s*/g, " / ").slice(0, br)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);