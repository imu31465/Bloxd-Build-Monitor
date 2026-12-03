export const id = 70;
export const ids = [70];
export const modules = {
  43237: (UU, uU, FU) => {
    function tU() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function aU(UU) {
      return UU instanceof Uint8Array && (!tU() || !Buffer.isBuffer(UU))
    }

    function gU(UU) {
      return UU instanceof ArrayBuffer
    }

    function pU(UU) {
      return !!tU() && Buffer.isBuffer(UU)
    }
    var nU = FU(43239).c,
      NU = FU(43247).b,
      dU = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    uU.e = function(UU) {
      if (!aU(UU) && !gU(UU) && !pU(UU)) throw new TypeError(dU);
      var uU = !1,
        FU = !1;
      aU(UU) ? uU = !0 : gU(UU) && (FU = !0, UU = new Uint8Array(UU));
      var tU, nU, AU, oU = new NU(UU),
        WU = oU.maxCompressedLength();
      if (uU ? (tU = new Uint8Array(WU), AU = oU.compressToBuffer(tU)) : FU ? (tU = new ArrayBuffer(WU), nU = new Uint8Array(tU), AU = oU.compressToBuffer(nU)) : (tU = Buffer.alloc(WU), AU = oU.compressToBuffer(tU)), !tU.slice) {
        var KU = new Uint8Array(Array.prototype.slice.call(tU, 0, AU));
        if (uU) return KU;
        if (FU) return KU.buffer;
        throw new Error("Not implemented")
      }
      return tU.slice(0, AU)
    }
  },
  43247: (UU, uU) => {
    var FU = new Array(15);

    function tU(UU, uU) {
      return 506832829 * UU >>> uU
    }

    function aU(UU, uU) {
      return UU[uU] + (UU[uU + 1] << 8) + (UU[uU + 2] << 16) + (UU[uU + 3] << 24)
    }

    function gU(UU, uU, FU) {
      return UU[uU] === UU[FU] && UU[uU + 1] === UU[FU + 1] && UU[uU + 2] === UU[FU + 2] && UU[uU + 3] === UU[FU + 3]
    }

    function pU(UU, uU, FU, tU, aU) {
      return FU <= 60 ? (tU[aU] = FU - 1 << 2, aU += 1) : FU < 256 ? (tU[aU] = 240, tU[aU + 1] = FU - 1, aU += 2) : (tU[aU] = 244, tU[aU + 1] = FU - 1 & 255, tU[aU + 2] = FU - 1 >>> 8, aU += 3),
        function(UU, uU, FU, tU, aU) {
          var gU;
          for (gU = 0; gU < aU; gU++) FU[tU + gU] = UU[uU + gU]
        }(UU, uU, tU, aU, FU), aU + FU
    }

    function nU(UU, uU, FU, tU) {
      return tU < 12 && FU < 2048 ? (UU[uU] = 1 + (tU - 4 << 2) + (FU >>> 8 << 5), UU[uU + 1] = 255 & FU, uU + 2) : (UU[uU] = 2 + (tU - 1 << 2), UU[uU + 1] = 255 & FU, UU[uU + 2] = FU >>> 8, uU + 3)
    }

    function NU(UU, uU, FU, tU) {
      for (; tU >= 68;) uU = nU(UU, uU, FU, 64), tU -= 64;
      return tU > 64 && (uU = nU(UU, uU, FU, 60), tU -= 60), nU(UU, uU, FU, tU)
    }

    function dU(UU, uU, nU, dU, AU) {
      for (var oU = 1; 1 << oU <= nU && oU <= 14;) oU += 1;
      var WU = 32 - (oU -= 1);
      "undefined" === typeof FU[oU] && (FU[oU] = new Uint16Array(1 << oU));
      var KU, xU = FU[oU];
      for (KU = 0; KU < xU.length; KU++) xU[KU] = 0;
      var LU, eU, bU, qU, CU, vU, iU, sU, GU, PU, hU = uU + nU,
        EU = uU,
        yU = uU,
        cU = !0;
      if (nU >= 15)
        for (LU = hU - 15, bU = tU(aU(UU, uU += 1), WU); cU;) {
          vU = 32, qU = uU;
          do {
            if (eU = bU, iU = vU >>> 5, vU += 1, qU = (uU = qU) + iU, uU > LU) {
              cU = !1;
              break
            }
            bU = tU(aU(UU, qU), WU), CU = EU + xU[eU], xU[eU] = uU - EU
          } while (!gU(UU, uU, CU));
          if (!cU) break;
          AU = pU(UU, yU, uU - yU, dU, AU);
          do {
            for (sU = uU, GU = 4; uU + GU < hU && UU[uU + GU] === UU[CU + GU];) GU += 1;
            if (uU += GU, AU = NU(dU, AU, sU - CU, GU), yU = uU, uU >= LU) {
              cU = !1;
              break
            }
            xU[tU(aU(UU, uU - 1), WU)] = uU - 1 - EU, CU = EU + xU[PU = tU(aU(UU, uU), WU)], xU[PU] = uU - EU
          } while (gU(UU, uU, CU));
          if (!cU) break;
          bU = tU(aU(UU, uU += 1), WU)
        }
      return yU < hU && (AU = pU(UU, yU, hU - yU, dU, AU)), AU
    }

    function AU(UU) {
      this.array = UU
    }
    AU.prototype.maxCompressedLength = function() {
      var UU = this.array.length;
      return 32 + UU + Math.floor(UU / 6)
    }, AU.prototype.compressToBuffer = function(UU) {
      var uU, FU = this.array,
        tU = FU.length,
        aU = 0,
        gU = 0;
      for (gU = function(UU, uU, FU) {
          do {
            uU[FU] = 127 & UU, (UU >>>= 7) > 0 && (uU[FU] += 128), FU += 1
          } while (UU > 0);
          return FU
        }(tU, UU, gU); aU < tU;) gU = dU(FU, aU, uU = Math.min(tU - aU, 65536), UU, gU), aU += uU;
      return gU
    }, uU.b = AU
  },
  43239: (UU, uU) => {
    var FU = [0, 255, 65535, 16777215, 4294967295];

    function tU(UU, uU, FU, tU, aU) {
      var gU;
      for (gU = 0; gU < aU; gU++) FU[tU + gU] = UU[uU + gU]
    }

    function aU(UU, uU, FU, tU) {
      var aU;
      for (aU = 0; aU < tU; aU++) UU[uU + aU] = UU[uU - FU + aU]
    }

    function gU(UU) {
      this.array = UU, this.pos = 0
    }
    gU.prototype.readUncompressedLength = function() {
      for (var UU, uU, FU = 0, tU = 0; tU < 32 && this.pos < this.array.length;) {
        if (UU = this.array[this.pos], this.pos += 1, (uU = 127 & UU) << tU >>> tU !== uU) return -1;
        if (FU |= uU << tU, UU < 128) return FU;
        tU += 7
      }
      return -1
    }, gU.prototype.uncompressToBuffer = function(UU) {
      for (var uU, gU, pU, nU, NU = this.array, dU = NU.length, AU = this.pos, oU = 0; AU < NU.length;)
        if (uU = NU[AU], AU += 1, 0 === (3 & uU)) {
          if ((gU = 1 + (uU >>> 2)) > 60) {
            if (AU + 3 >= dU) return !1;
            pU = gU - 60, gU = 1 + ((gU = NU[AU] + (NU[AU + 1] << 8) + (NU[AU + 2] << 16) + (NU[AU + 3] << 24)) & FU[pU]), AU += pU
          }
          if (AU + gU > dU) return !1;
          tU(NU, AU, UU, oU, gU), AU += gU, oU += gU
        } else {
          switch (3 & uU) {
            case 1:
              gU = 4 + (uU >>> 2 & 7), nU = NU[AU] + (uU >>> 5 << 8), AU += 1;
              break;
            case 2:
              if (AU + 1 >= dU) return !1;
              gU = 1 + (uU >>> 2), nU = NU[AU] + (NU[AU + 1] << 8), AU += 2;
              break;
            case 3:
              if (AU + 3 >= dU) return !1;
              gU = 1 + (uU >>> 2), nU = NU[AU] + (NU[AU + 1] << 8) + (NU[AU + 2] << 16) + (NU[AU + 3] << 24), AU += 4
          }
          if (0 === nU || nU > oU) return !1;
          aU(UU, oU, nU, gU), oU += gU
        } return !0
    }, uU.c = gU
  },
  43232: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      SessionReplayRecorder: () => tF
    });
    const tU = {
        maxFps: 30,
        bitrate: 178e4,
        minBitrate: 5e5,
        maxMacroblocks: 3600,
        keyframeIntervalMs: 2e3,
        segmentDurationMs: 3e4,
        manifestIntervalMs: 3e4,
        partDurationMs: 4e3,
        captureBudgetMsPerSecond: 20,
        captureFrameCostFloorMs: .6,
        softwareEncoderPlatforms: ["windows", "macos"],
        videoFrameGrabPlatforms: ["android"],
        streamGrabEngines: ["gecko"],
        lowMemoryVideo: {}
      },
      aU = {
        ...tU,
        maxFps: 15,
        bitrate: 5e5,
        maxMacroblocks: 2040,
        captureBudgetMsPerSecond: 60,
        lowMemoryVideo: {
          maxFps: 4,
          bitrate: 96e3,
          minBitrate: 24e3,
          maxMacroblocks: 510
        }
      },
      gU = {
        desktop: tU,
        mobile: aU,
        tablet: aU
      };
    var pU = FU(4542),
      nU = FU(25),
      NU = FU(36724),
      dU = FU(4512);
    const AU = [2, 4, 9, 3],
      oU = dU.h,
      WU = [oU.MouseInteraction, oU.MouseMove, oU.TouchMove],
      KU = [oU.MouseMove, oU.MouseInteraction, oU.Scroll, oU.ViewportResize, oU.Input, oU.TouchMove, oU.MediaInteraction, oU.Drag],
      xU = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function LU(UU) {
      if ("object" !== typeof UU || null === UU || Array.isArray(UU)) return !1;
      const uU = UU.timestamp;
      return "number" === typeof uU && uU > 0 && uU <= 864e13
    }

    function eU(UU) {
      var uU;
      return UU.type === dU.d.IncrementalSnapshot ? null === (uU = UU.data) || void 0 === uU ? void 0 : uU.source : void 0
    }
    class bU {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(UU) {
        this.eventCount++;
        const uU = eU(UU);
        this.timestamps.push(UU.timestamp), this.active.push(function(UU) {
          var uU;
          return KU.includes(eU(UU)) || UU.type === dU.d.Custom && (null === (uU = UU.data) || void 0 === uU ? void 0 : uU.tag) === dU.m.active
        }(UU));
        const FU = function(UU) {
          var uU;
          const FU = UU.data;
          if (UU.type === dU.d.Custom && "$json_ld" === (null === FU || void 0 === FU ? void 0 : FU.tag)) return;
          const tU = "string" === typeof(null === FU || void 0 === FU ? void 0 : FU.href) ? FU.href.trim() : void 0,
            aU = "string" === typeof(null === FU || void 0 === FU || null === (uU = FU.payload) || void 0 === uU ? void 0 : uU.href) ? FU.payload.href.trim() : void 0;
          return tU || aU || void 0
        }(UU);
        FU && this.addUrl(FU), uU === oU.MouseInteraction && AU.includes(UU.data.type) && this.clickCount++, uU === oU.Input && this.keypressCount++, WU.includes(uU) && this.mouseActivityCount++;
        const tU = UU.data;
        if (UU.type === dU.d.Plugin && "rrweb/console@1" === (null === tU || void 0 === tU ? void 0 : tU.plugin)) {
          var aU;
          const UU = xU.get(null === (aU = tU.payload) || void 0 === aU ? void 0 : aU.level);
          "warn" === UU ? this.consoleWarnCount++ : "error" === UU ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(UU) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: UU,
          clickCount: this.clickCount,
          keypressCount: this.keypressCount,
          mouseActivityCount: this.mouseActivityCount,
          activeMs: this.activeMs(),
          consoleLogCount: this.consoleLogCount,
          consoleWarnCount: this.consoleWarnCount,
          consoleErrorCount: this.consoleErrorCount,
          firstUrl: this.firstUrl,
          urls: [...this.urls]
        }
      }
      addUrl(UU) {
        const uU = UU.slice(0, NU.p);
        this.firstUrl ??= uU, this.urls.size < NU.l && !this.urls.has(uU) && this.urlsLength + uU.length <= NU.i && (this.urls.add(uU), this.urlsLength += uU.length)
      }
      activeMs() {
        var UU;
        const uU = this.timestamps.map(((UU, uU) => uU)).sort(((UU, uU) => this.timestamps[UU] - this.timestamps[uU]));
        let FU = 0,
          tU = null,
          aU = 0;
        for (const pU of uU) {
          const UU = this.timestamps[pU],
            uU = this.active[pU],
            nU = !tU || uU && !tU.isActive || tU.isActive && aU + 5e3 < UU;
          var gU;
          if (aU = uU ? UU : aU, nU) null !== (gU = tU) && void 0 !== gU && gU.isActive && (FU += Math.max(1, tU.end - tU.start)), tU = {
            start: UU,
            end: UU,
            isActive: uU
          };
          else tU.end = UU
        }
        return null !== (UU = tU) && void 0 !== UU && UU.isActive && (FU += Math.max(1, tU.end - tU.start)), Math.floor(FU)
      }
    }
    const qU = NU.f / 3;
    class CU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = UU, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new bU, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get zo() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(UU) {
        const uU = UU.events.filter(LU),
          FU = uU.map((uU => JSON.stringify([UU.windowId, uU]) + "\n"));
        if (0 === FU.length) return [];
        const tU = [],
          aU = FU.reduce(((UU, uU) => UU + uU.length), 0);
        !this.zo && this.chars + aU > this.chunkChars && tU.push(this.finish());
        let gU = !1;
        return uU.forEach(((UU, uU) => {
          const aU = FU[uU];
          !this.zo && this.chars + aU.length > this.chunkChars && (tU.push(this.finish()), gU = !1), gU || (this.counter.addMessage(), gU = !0), this.counter.addEvent(UU), this.lines.push(aU), this.chars += aU.length, this.startMs = Math.min(this.startMs, UU.timestamp), this.endMs = Math.max(this.endMs, UU.timestamp), this.holdsSnapshot ||= UU.type === dU.d.FullSnapshot || UU.type === dU.d.Meta
        })), tU.filter((UU => null !== UU))
      }
      finish() {
        if (this.zo) return null;
        const {
          startMs: UU,
          endMs: uU,
          counter: FU,
          holdsSnapshot: tU,
          chunkIndex: aU,
          tailedChars: gU
        } = this, pU = {
          text: this.lines.join(""),
          startMs: UU,
          endMs: uU,
          counter: FU,
          holdsSnapshot: tU,
          chunkIndex: aU,
          tailedChars: gU
        };
        return this.reset(), pU
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > qU) return null;
        const UU = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, UU
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new bU, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function vU(UU) {
      let {
        text: uU
      } = UU;
      return uU.length <= qU
    }

    function iU(UU) {
      const {
        text: uU,
        startMs: FU,
        endMs: tU,
        counter: aU,
        chunkIndex: gU,
        tailedChars: pU
      } = UU;
      return pU !== uU.length && vU(UU) ? {
        chunkIndex: gU,
        fromChar: pU,
        text: uU.slice(pU),
        startMs: FU,
        endMs: tU,
        summary: aU.finish(0)
      } : null
    }

    function sU(UU, uU) {
      let {
        startMs: FU,
        endMs: tU,
        counter: aU,
        holdsSnapshot: gU
      } = UU, {
        bytes: pU,
        inflatedBytes: nU
      } = uU;
      return pU.byteLength > NU.e || nU > NU.f ? (console.warn(`Session replay: dropped a ${nU}-byte page recording chunk, over the size limits`), null) : {
        bytes: pU,
        startMs: FU,
        endMs: tU,
        summary: aU.finish(nU),
        holdsSnapshot: gU
      }
    }
    var GU = FU(43235);
    class PU {
      constructor(UU, uU, FU, tU, aU) {
        this.uploader = UU, this.timing = uU, this.journal = FU, this.packer = tU, this.exit = aU, this.writer = new CU, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(UU) {
        this.pack(this.writer.add(UU)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const uU = this.journal;
        null === uU || null !== this.tailTimer || this.writer.zo || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const UU = this.writer.takeTail();
          null !== UU && uU.domTail(UU)
        }), 3e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const UU = this.writer.finish();
        this.pack(null === UU ? [] : [UU])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.zo) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const UU = this.packing[this.packing.length - 1];
        return void 0 !== UU ? new Promise((uU => {
          const FU = UU.onQueued;
          UU.onQueued = () => {
            null === FU || void 0 === FU || FU(), uU()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(UU) {
        const uU = UU.filter((UU => {
            const uU = function(UU) {
              let {
                text: uU
              } = UU;
              return uU.length <= NU.f || (console.warn(`Session replay: dropped a page recording chunk of ${uU.length} characters, over the size limits`), !1)
            }(UU);
            var FU;
            uU || (null === (FU = this.journal) || void 0 === FU || FU.domTailDropped(UU.chunkIndex));
            return uU
          })),
          FU = this.journalWorks() && uU.every((UU => vU(UU))) && this.packing.every((UU => UU.journalled));
        if (this.timing.packsNow(FU)) {
          for (const UU of uU) this.packing.push({
            text: UU,
            packed: null,
            journalled: this.tailHolds(UU)
          });
          for (const UU of [...this.packing]) this.packHere(UU);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const tU of uU) {
          const UU = null === this.journal ? null : iU(tU);
          null !== UU && this.journal.domTail(UU);
          const uU = {
            text: tU,
            packed: null,
            journalled: this.tailHolds(tU)
          };
          this.packing.push(uU), this.packer.pack(tU.text).then((UU => {
            uU.packed = UU, this.queuePacked()
          }), (() => {
            this.packHere(uU), this.queuePacked()
          }))
        }
      }
      packHere(UU) {
        const uU = this.packing.indexOf(UU);
        if (!(uU < 0)) try {
          UU.packed ??= (0, GU.e)(UU.text.text)
        } catch (aU) {
          var FU, tU;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", aU), this.packing.splice(uU, 1), null === (FU = this.journal) || void 0 === FU || FU.domTailDropped(UU.text.chunkIndex), null === (tU = UU.onQueued) || void 0 === tU || tU.call(UU)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(UU) {
        return this.journalWorks() && vU(UU)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: UU,
            packed: uU,
            onQueued: FU
          } = this.packing.shift();
          this.enqueue(UU.chunkIndex, sU(UU, uU)), null === FU || void 0 === FU || FU()
        }
      }
      enqueue(UU, uU) {
        var FU, tU;
        if (null === uU) return void(null === (tU = this.journal) || void 0 === tU || tU.domTailDropped(UU));
        const {
          startMs: aU,
          endMs: gU,
          summary: pU,
          holdsSnapshot: nU
        } = uU, NU = uU.bytes.buffer, dU = {
          startMs: aU,
          endMs: gU,
          byteLength: NU.byteLength,
          summary: pU
        }, AU = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: NU,
          meta: {
            type: "dom",
            chunk: dU
          },
          dropLast: nU
        };
        if (null !== (FU = this.exit) && void 0 !== FU && FU.takes(NU.byteLength)) return void this.exit.send(AU, UU);
        const oU = this.uploader.enqueue(AU);
        var WU, KU;
        null === oU ? null === (WU = this.journal) || void 0 === WU || WU.domTailDropped(UU) : null === (KU = this.journal) || void 0 === KU || KU.domQueued(oU, NU, dU, UU)
      }
    }
    var hU = FU(43254),
      EU = FU(43272),
      yU = FU(5196),
      cU = FU(43258),
      zU = FU(8186),
      JU = FU(43267),
      SU = FU(43277),
      ZU = FU(43286),
      jU = FU(43295);

    function QU() {
      return (0, JU.e)().manifestUrl
    }
    const rU = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class IU {
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = uU, this.sendEnabled = FU, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...rU,
          ...tU
        };
        const aU = Math.round((0, cU.d)());
        this.manifest = {
          recordingId: UU,
          startedAtMs: aU,
          endedAtMs: aU,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(UU, uU, FU) {
        const tU = {
            sequence: UU,
            ...uU,
            startMs: Math.round(uU.startMs),
            endMs: Math.round(uU.endMs),
            ...null === FU ? {} : {
              parts: FU
            }
          },
          aU = this.manifest.videoSegments.findIndex((uU => uU.sequence === UU)); - 1 === aU ? this.manifest.videoSegments.push(tU) : this.manifest.videoSegments[aU] = tU, this.sendSoon()
      }
      setStill(UU, uU) {
        var FU, tU;
        UU > (null !== (FU = null === (tU = this.manifest.still) || void 0 === tU ? void 0 : tU.atMs) && void 0 !== FU ? FU : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(UU),
          sequence: uU
        }, this.sendSoon())
      }
      addTelemetrySegment(UU, uU, FU) {
        this.manifest.telemetrySegments.push({
          sequence: UU,
          startMs: Math.round(uU),
          endMs: Math.round(FU)
        }), this.sendSoon()
      }
      addDomSegment(UU) {
        this.pendingDom.add(UU), this.sendSoon(2e3)
      }
      addCreatorGrant(UU, uU) {
        this.creatorGrants.set(UU, uU)
      }
      gameJoined(UU) {
        this.gameLeft(), this.manifest.games.push({
          ...UU,
          joinedAtMs: Math.round((0, cU.d)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(UU) {
        const uU = this.manifest.games.at(-1);
        return !(!uU || (null === UU ? null !== uU.leftAtMs : uU.gameNameWithVariation !== UU)) && (uU.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(UU) {
        const uU = this.manifest.games.at(-1);
        uU && null === uU.leftAtMs && (uU[UU] = !0)
      }
      updateCurrentStay(UU) {
        var uU, FU, tU;
        const aU = this.manifest.games.at(-1);
        if (!aU || null !== aU.leftAtMs) return !1;
        const gU = (0, zU.j)(aU.furthestStep, UU.furthestStep),
          pU = Math.max(null !== (uU = aU.unboundKeyPresses) && void 0 !== uU ? uU : 0, null !== (FU = UU.unboundKeyPresses) && void 0 !== FU ? FU : 0);
        return (gU !== aU.furthestStep || pU !== (null !== (tU = aU.unboundKeyPresses) && void 0 !== tU ? tU : 0)) && (void 0 !== gU && (aU.furthestStep = gU), pU > 0 && (aU.unboundKeyPresses = pU), !0)
      }
      gameLeft() {
        const UU = this.manifest.games.at(-1);
        UU && null === UU.leftAtMs && (UU.leftAtMs = Math.round((0, cU.d)()))
      }
      sendSoon() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(UU, (() => []))
      }
      sendShortly(UU) {
        this.schedule(1e3, UU)
      }
      send() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var uU;
        if (this.sending) return void(this.queuedSend = kU(null !== (uU = this.queuedSend) && void 0 !== uU ? uU : [], UU));
        const FU = this.prepareSend(UU);
        null !== FU && (this.sending = !0, this.postInTurn(FU).then((UU => {
          this.sending = !1, this.retries = "retryLater" === UU ? this.retries + 1 : 0;
          const uU = this.queuedSend;
          null !== uU ? (this.queuedSend = null, this.send(uU)) : "retryLater" === UU && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: FU
          }
          of null !== (uU = this.prepareSend(UU)) && void 0 !== uU ? uU : []) {
          var uU;
          SU.d.sendBeacon(QU(), JSON.stringify(FU)) || (0, ZU.e)(QU(), FU)
        }
      }
      async postInTurn(UU) {
        for (const {
            request: uU,
            items: FU
          }
          of UU) {
          const UU = await (0, ZU.e)(QU(), uU);
          if ("retryLater" === UU) return UU;
          for (const uU of FU) uU.ack("uploaded" === UU);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(UU, uU) {
        const FU = Date.now() + UU;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= FU) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const tU = setTimeout((() => {
          this.send(uU())
        }), UU);
        this.sendTimer = {
          timer: tU,
          dueMs: FU
        }
      }
      prepareSend(UU) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, cU.d)());
        const uU = this.pendingItems(UU);
        return this.options.onSend({
          ...this.manifest,
          games: uU.flatMap((UU => "games" === UU.list ? [UU.value] : []))
        }), (0, jU.b)(this.requestBase(this.manifest.endedAtMs), uU)
      }
      requestBase(UU) {
        const {
          recordingId: uU,
          startedAtMs: FU,
          still: tU
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: uU,
            startedAtMs: FU,
            endedAtMs: UU,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === tU ? {} : {
              still: tU
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(UU) {
        const uU = [];
        for (const tU of this.creatorGrants.values()) this.ackedGrants.has(tU) || uU.push({
          list: "creatorGrants",
          value: tU,
          ack: () => {
            this.ackedGrants.add(tU)
          }
        });
        for (const tU of this.manifest.games) {
          const UU = JSON.stringify(tU);
          this.ackedGames.get(tU) !== UU && uU.push({
            list: "games",
            value: {
              ...tU
            },
            ack: () => {
              this.ackedGames.set(tU, UU)
            }
          })
        }
        for (const tU of this.manifest.videoSegments) this.ackedVideo.get(tU.sequence) !== tU && uU.push({
          list: "videoSegments",
          value: tU,
          ack: UU => {
            this.ackedVideo.set(tU.sequence, tU), UU && this.options.onListed({
              list: "videoSegments",
              value: tU
            })
          }
        });
        const FU = new Set;
        for (const tU of this.manifest.telemetrySegments) FU.add(tU.sequence), this.ackedTelemetry.has(tU) || uU.push({
          list: "telemetrySegments",
          value: tU,
          ack: UU => {
            this.ackedTelemetry.add(tU), UU && this.options.onListed({
              list: "telemetrySegments",
              value: tU
            })
          }
        });
        for (const tU of this.pendingDom) uU.push({
          list: "domSegments",
          value: tU,
          ack: UU => {
            this.pendingDom.delete(tU), UU && this.options.onListed({
              list: "domSegments",
              value: tU
            })
          }
        });
        for (const tU of kU([], UU)) FU.has(tU.sequence) || uU.push({
          list: "telemetrySegments",
          value: tU,
          ack: () => {}
        });
        return uU
      }
    }

    function kU(UU, uU) {
      const FU = [...UU];
      for (const tU of uU) FU.some((UU => UU.sequence === tU.sequence)) || FU.push({
        sequence: tU.sequence,
        startMs: Math.round(tU.startMs),
        endMs: Math.round(tU.endMs)
      });
      return FU
    }
    class BU {
      constructor(UU, uU, FU, tU) {
        this.manifest = UU, this.uploader = uU, this.journal = FU, this.leaving = tU
      }
      takes(UU) {
        return this.leaving() && UU <= EU.e
      }
      send(UU, uU) {
        var FU;
        const tU = this.uploader.takeSequence("dom"),
          {
            chunk: aU
          } = UU.meta;
        null === (FU = this.journal) || void 0 === FU || FU.domQueued(tU, UU.bytes, aU, uU);
        const gU = this.manifest.requestBase(Math.max(Math.round((0, cU.d)()), aU.endMs)),
          pU = {
            ...gU,
            manifest: {
              ...gU.manifest,
              domSegments: [{
                sequence: tU,
                ...aU
              }]
            },
            domChunks: [(0, yU.i)(new Uint8Array(UU.bytes))]
          };
        (0, ZU.e)(QU(), pU).then((uU => {
          var FU;
          "uploaded" === uU ? null === (FU = this.journal) || void 0 === FU || FU.domSettled(tU) : this.uploader.enqueue({
            ...UU,
            sequence: tU
          })
        }))
      }
    }
    var MU = FU(4862),
      XU = FU(101),
      RU = FU(112),
      fU = FU(34),
      lU = FU(6227);
    const OU = {
      logStats: !1
    };

    function TU(UU) {
      const uU = fU.g.getItem(UU);
      return "number" === typeof uU && Number.isFinite(uU) ? uU : null
    }

    function HU(UU, uU, FU, tU) {
      const aU = fU.g.getItem(UU);
      return aU === uU ? [(0, XU.getOperatingSystem)()] : aU === FU ? [] : tU
    }

    function mU(UU) {
      const uU = fU.g.getItem("replayGrab");
      return "stream" === uU ? [(0, MU.c)()] : "videoFrame" === uU || "bitmap" === uU ? [] : UU
    }
    var wU = FU(36722),
      YU = FU(1448),
      VU = FU(43297),
      DU = FU(43301);

    function Uu(UU) {
      return `replayJoiner/${UU}`
    }
    class uu {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SU.d;
        this.baseUrl = UU, this.keepalive = uU
      }
      postPart(UU, uU) {
        const FU = (0, VU.e)(UU, uU),
          tU = wU.o + (0, wU.s)(FU.size);
        return this.post(wU.g, FU, FU.size, tU, UU.sequence)
      }
      finish(UU) {
        const uU = JSON.stringify(UU);
        return this.post(wU.c, uU, (0, SU.f)(uU), 2 * wU.o, UU.sequence)
      }
      release(UU) {
        return !this.keepalive.isInFlight(Uu(UU.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${wU.m}`, JSON.stringify(UU))
      }
      async post(UU, uU, FU, tU, aU) {
        const gU = `${this.baseUrl}${UU}`,
          pU = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: uU,
            signal: (0, YU.t)(tU)
          },
          nU = FU <= SU.b ? await this.keepalive.fetch(gU, pU, FU, Uu(aU)) : await fetch(gU, pU);
        if (!nU.ok) throw new DU.c(`Part joiner ${UU} failed with ${nU.status}`, nU.status);
        return await nU.json()
      }
    }

    function Fu(UU) {
      return {
        releaseUrl: `${UU.url}${wU.m}`,
        token: UU.token,
        relay: {
          url: `${UU.url}${wU.k}`,
          maxBytes: wU.d
        }
      }
    }
    var tu = FU(6238);

    function au(UU) {
      return {
        ...UU,
        videoSegments: [],
        telemetrySegments: [],
        games: UU.games.map((UU => ({
          ...UU
        })))
      }
    }
    class gu {
      constructor(UU, uU, FU, tU) {
        var aU;
        this.journal = UU, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: uU.recordingId,
          uploadToken: uU.uploadToken,
          expiresAtMs: uU.expiresAtMs,
          nextVideoSequence: 0,
          manifest: au(FU),
          endpoints: tU,
          lateUploadUntilMs: uU.expiresAtMs + EU.f,
          ...void 0 === uU.partJoiner ? {} : {
            partJoiner: Fu(uU.partJoiner)
          }
        }, null === (aU = navigator.locks) || void 0 === aU || aU.request((0, tu.t)(uU.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(UU) {
        this.record.manifest = au(UU), this.putRecording()
      }
      videoQueued(UU, uU) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, uU + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), UU, uU)
      }
      videoPartLanded(UU, uU, FU) {
        this.landedVideo.set(UU, {
          segmentId: UU,
          ...uU
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: UU,
          ...uU
        }, FU)
      }
      telemetryQueued(UU, uU, FU, tU) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: UU,
          startMs: FU,
          endMs: tU,
          bytes: uU
        })
      }
      videoUploaded(UU) {
        this.journal.removeVideoChunks(this.record.recordingId, UU)
      }
      videoSettled(UU) {
        this.landedVideo.delete(UU), this.journal.removeVideo(this.record.recordingId, UU)
      }
      telemetryLanded(UU, uU, FU, tU) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: UU,
          startMs: FU,
          endMs: tU,
          bytes: uU,
          landed: !0
        })
      }
      telemetrySettled(UU) {
        this.journal.removeTelemetry(this.record.recordingId, UU)
      }
      domQueued(UU, uU, FU, tU) {
        var aU;
        this.record.nextDomSequence = Math.max(null !== (aU = this.record.nextDomSequence) && void 0 !== aU ? aU : 0, UU + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: UU,
          chunk: FU,
          bytes: uU
        }, tU)
      }
      domTail(UU) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...UU
        })
      }
      domTailDropped(UU) {
        this.journal.removeDomTail(this.record.recordingId, UU)
      }
      domLanded(UU, uU) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: UU,
          chunk: uU,
          bytes: null
        })
      }
      domSettled(UU) {
        this.journal.removeDom(this.record.recordingId, UU)
      }
      setMarker() {
        fU.g.setItem(tu.l, !0)
      }
      putRecording() {
        this.setMarker(), this.journal.putRecording(this.snapshot())
      }
      snapshot() {
        return {
          ...this.record,
          videoProgress: [...this.landedVideo.values()]
        }
      }
    }
    class pu {
      constructor(UU) {
        this.deps = UU, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(UU) {
        document.addEventListener("visibilitychange", (() => {
          const UU = document.hidden;
          this.deps.writeEvent(UU ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: UU
          }), UU ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: UU
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: UU
        }), window.addEventListener("pagehide", (UU => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), UU.persisted || this.deps.releaseJoined()
        }), {
          signal: UU
        })
      }
      flushTelemetryOnExit() {
        const UU = performance.now();
        UU - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = UU)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((UU => {
          let {
            sequence: uU,
            meta: FU
          } = UU;
          return "telemetry" === FU.type ? [{
            sequence: uU,
            startMs: FU.startMs,
            endMs: FU.endMs
          }] : []
        }))
      }
    }
    var nu = FU(39003),
      Nu = FU.n(nu);

    function du() {
      return Nu()('/*! For license information please see sessionReplayVideo.worker.8868428d.worker.js.LICENSE.txt */\n(()=>{var UU={14:()=>{}},uU={};function FU(tU){var aU=uU[tU];if(void 0!==aU)return aU.exports;var gU=uU[tU]={exports:{}};return UU[tU](gU,gU.exports,FU),gU.exports}(()=>{var UU,uU=Object.getPrototypeOf?UU=>Object.getPrototypeOf(UU):UU=>UU.__proto__;FU.t=function(tU,aU){if(1&aU&&(tU=this(tU)),8&aU)return tU;if("object"===typeof tU&&tU){if(4&aU&&tU.__esModule)return tU;if(16&aU&&"function"===typeof tU.then)return tU}var gU=Object.create(null);FU.r(gU);var pU={};UU=UU||[null,uU({}),uU([]),uU(uU)];for(var nU=2&aU&&tU;"object"==typeof nU&&!~UU.indexOf(nU);nU=uU(nU))Object.getOwnPropertyNames(nU).forEach((UU=>pU[UU]=()=>tU[UU]));return pU.default=()=>tU,FU.d(gU,pU),gU}})(),FU.d=(UU,uU)=>{for(var tU in uU)FU.o(uU,tU)&&!FU.o(UU,tU)&&Object.defineProperty(UU,tU,{enumerable:!0,get:uU[tU]})},FU.o=(UU,uU)=>Object.prototype.hasOwnProperty.call(UU,uU),FU.r=UU=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(UU,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(UU,"__esModule",{value:!0})};const tU="bloxdSessionReplayTails";const aU=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function gU(UU){return new Promise(((uU,FU)=>{UU.onsuccess=()=>{uU(UU.result)},UU.onerror=()=>{FU(UU.error)}}))}function pU(UU){return new Promise(((uU,FU)=>{UU.oncomplete=()=>{uU()},UU.onerror=()=>{FU(UU.error)},UU.onabort=()=>{var uU;FU(null!==(uU=UU.error)&&void 0!==uU?uU:new Error("IndexedDB transaction aborted"))}}))}function nU(UU){return IDBKeyRange.bound([UU],[UU,[]])}function NU(UU,uU){return IDBKeyRange.bound([UU,uU],[UU,uU,[]])}class dU{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(UU){this.write(["recordings"],(uU=>{uU.objectStore("recordings").put(UU)}))}putVideoSequence(UU,uU,FU){this.write(["recordings","videoSequences"],(tU=>{tU.objectStore("recordings").put(UU),tU.objectStore("videoSequences").put({recordingId:UU.recordingId,segmentId:uU,sequence:FU})}))}appendVideo(UU,uU){this.write(["videoHeaders","videoChunks"],(FU=>{FU.objectStore("videoHeaders").put(UU);const tU=FU.objectStore("videoChunks");for(const UU of uU)tU.put(UU)}))}putVideoProgress(UU,uU){this.write(["videoProgress","videoChunks"],(FU=>{if(FU.objectStore("videoProgress").put(UU),uU>0){const{recordingId:tU,segmentId:aU}=UU;FU.objectStore("videoChunks").delete(IDBKeyRange.bound([tU,aU,0],[tU,aU,uU],!1,!0))}}))}removeVideoChunks(UU,uU){this.write(["videoChunks"],(FU=>{FU.objectStore("videoChunks").delete(NU(UU,uU))}))}removeVideo(UU,uU){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(FU=>{FU.objectStore("videoHeaders").delete([UU,uU]),FU.objectStore("videoChunks").delete(NU(UU,uU)),FU.objectStore("videoSequences").delete([UU,uU]),FU.objectStore("videoProgress").delete([UU,uU])}))}putTelemetry(UU){this.write(["telemetry"],(uU=>{uU.objectStore("telemetry").put(UU)}))}removeTelemetry(UU,uU){this.write(["telemetry"],(FU=>{FU.objectStore("telemetry").delete([UU,uU])}))}putDom(UU){this.write(["dom"],(uU=>{uU.objectStore("dom").put(UU)}))}queueDom(UU,uU,FU){this.write(["recordings","dom","domTail"],(tU=>{tU.objectStore("recordings").put(UU),tU.objectStore("dom").put(uU),tU.objectStore("domTail").delete(NU(uU.recordingId,FU))}),(tU=>{console.warn(`Session replay couldn\'t journal page recording chunk ${uU.sequence}; a closing tab may lose it.`,tU),this.write(["recordings","domTail"],(tU=>{tU.objectStore("recordings").put(UU),tU.objectStore("domTail").delete(NU(uU.recordingId,FU))}))}))}putDomTail(UU){this.tailRecordings.add(UU.recordingId),this.write(["domTail"],(uU=>{uU.objectStore("domTail").put(UU)}))}removeDomTail(UU,uU){this.write(["domTail"],(FU=>{FU.objectStore("domTail").delete(NU(UU,uU))}))}removeDom(UU,uU){this.write(["dom"],(FU=>{FU.objectStore("dom").delete([UU,uU])}))}async listRecordings(){const UU=await this.open();return await gU(UU.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(UU){const uU=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),FU=nU(UU.recordingId),tU=UU=>gU(uU.objectStore(UU).getAll(FU)),[aU,pU,NU,dU,AU,oU,WU]=await Promise.all([tU("videoHeaders"),tU("videoChunks"),tU("videoSequences"),tU("videoProgress"),tU("telemetry"),tU("dom"),tU("domTail")]);return{recording:UU,telemetry:AU,dom:oU,domTails:WU,video:aU.map((UU=>{var uU,FU,tU;return{header:UU,sequence:null!==(uU=null===(FU=NU.find((uU=>uU.segmentId===UU.segmentId)))||void 0===FU?void 0:FU.sequence)&&void 0!==uU?uU:null,progress:null!==(tU=dU.find((uU=>uU.segmentId===UU.segmentId)))&&void 0!==tU?tU:null,chunks:pU.filter((uU=>uU.segmentId===UU.segmentId))}}))}}async deleteRecording(UU){const uU=(await this.open()).transaction([...aU],"readwrite");uU.objectStore("recordings").delete(UU);for(const FU of aU.slice(1))uU.objectStore(FU).delete(nU(UU));await pU(uU)}async forgetSent(UU,uU){const FU=(await this.open()).transaction([...aU],"readwrite"),{recordingId:tU}=UU;FU.objectStore("recordings").put(UU);for(const aU of uU.videoSegmentIds)FU.objectStore("videoHeaders").delete([tU,aU]),FU.objectStore("videoChunks").delete(NU(tU,aU)),FU.objectStore("videoSequences").delete([tU,aU]),FU.objectStore("videoProgress").delete([tU,aU]);for(const aU of uU.telemetrySequences)FU.objectStore("telemetry").delete([tU,aU]);for(const aU of uU.domSequences)FU.objectStore("dom").delete([tU,aU]);for(const aU of uU.domTailChunks)FU.objectStore("domTail").delete(NU(tU,aU));await pU(FU)}write(UU,uU){let FU=arguments.length>2&&void 0!==arguments[2]?arguments[2]:UU=>{this.fail(UU)};if(this.failed)return;const tU=tU=>{try{var aU;const gU=tU.transaction(UU,"readwrite");uU(gU),null===(aU=gU.commit)||void 0===aU||aU.call(gU),pU(gU).catch(FU)}catch(gU){FU(gU)}};null===this.db?this.open().then(tU,(UU=>{this.fail(UU)})):tU(this.db)}fail(UU){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",UU),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const UU=UU=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",UU)};try{const uU=this.db.transaction(["domTail"],"readwrite");for(const UU of this.tailRecordings)uU.objectStore("domTail").delete(nU(UU));pU(uU).catch(UU)}catch(uU){UU(uU)}}open(){return this.opening??=new Promise(((UU,uU)=>{const FU=indexedDB.open(tU,4);FU.onupgradeneeded=UU=>{const uU=FU.result;UU.oldVersion<1&&(uU.createObjectStore("recordings",{keyPath:"recordingId"}),uU.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),uU.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),uU.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),uU.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),UU.oldVersion<2&&uU.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),UU.oldVersion<3&&uU.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),uU.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let aU=!1;FU.onblocked=()=>{aU=!0,uU(new Error("An older tab holds the upload journal at an earlier version"))},FU.onsuccess=()=>{aU?FU.result.close():(this.db=FU.result,this.db.onversionchange=()=>{var UU;this.dropTails(),null===(UU=this.db)||void 0===UU||UU.close(),this.db=null,this.opening=null},UU(FU.result))},FU.onerror=()=>{uU(FU.error)}})),this.opening}}const AU=.56,oU=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:AU},{fpsScale:.5,areaScale:AU},{fpsScale:1/3,areaScale:AU},{fpsScale:1/6,areaScale:AU},{fpsScale:0,areaScale:AU}];function WU(UU,uU){const{maxFps:FU,maxMacroblocks:tU}=UU;return{maxFps:Math.max(Math.min(2,FU),Math.round(FU*uU.fpsScale)),maxMacroblocks:Math.max(Math.min(510,tU),Math.floor(tU*uU.areaScale))}}class KU{constructor(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:oU.length-1;this.lowestLevel=UU,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return oU[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(UU){this.firstSampleMs??=UU.nowMs;const uU=null!==UU.pingMs&&UU.pingMs>300,FU=UU.nowMs-this.firstSampleMs>=3e4;FU&&(null!==UU.gameFps&&UU.gameFps<24||uU)?this.gameStrugglingSinceMs??=UU.nowMs:this.gameStrugglingSinceMs=null,FU&&UU.encoderBackpressureDrops>0?this.backpressureSinceMs??=UU.nowMs:this.backpressureSinceMs=null;const tU=null!==this.backpressureSinceMs&&UU.nowMs-this.backpressureSinceMs>=3e3,aU=tU||null!==this.gameStrugglingSinceMs&&UU.nowMs-this.gameStrugglingSinceMs>=1e4,gU=this.steppedDownForGameFps?45:24,pU=0===UU.encoderBackpressureDrops&&!uU&&(null===UU.gameFps||UU.gameFps>=gU);return aU?(this.healthySinceMs=null,this.level<this.lowestLevel&&UU.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=UU.nowMs,this.lastChangeReason=tU?"encoderBackpressure":uU?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):pU&&0!==this.level?(this.healthySinceMs??=UU.nowMs,UU.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=UU.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function xU(UU,uU){return UU.width===uU.width&&UU.height===uU.height}function LU(UU){return Math.max(2,2*Math.floor(UU/2))}function eU(UU){return Math.ceil(UU.width/16)*Math.ceil(UU.height/16)}function bU(UU,uU,FU){const tU=UU.bitrate*eU(uU)/UU.maxMacroblocks;return FU*Math.min(UU.bitrate,Math.max(UU.minBitrate,tU/FU))}class qU{constructor(UU){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/UU}setMaxFps(UU){const uU=1e3/UU;this.nextDueMs+=uU-this.intervalMs,this.intervalMs=uU}shouldKeep(UU){return!(UU<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=UU-this.nextDueMs>this.intervalMs?UU+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const CU=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],vU=["variable","constant"],iU=["realtime","quality"],sU=["quality","realtime"];class GU{constructor(){this.canvas=null,this.context=null}scale(UU,uU){if(UU.displayWidth===uU.width&&UU.displayHeight===uU.height)return UU;return this.contextFor(uU).drawImage(UU,0,0,uU.width,uU.height),new VideoFrame(this.canvas,{timestamp:UU.timestamp,alpha:"discard"})}contextFor(UU){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(UU.width,UU.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===UU.width&&this.canvas.height===UU.height||(this.canvas.width=UU.width,this.canvas.height=UU.height),this.context}}const PU=[...[.7,.6,.5,.42,.35].map((UU=>({width:640,quality:UU}))),{width:480,quality:.35},{width:360,quality:.35}],hU=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class EU{constructor(UU,uU){this.steps=UU,this.targetBytes=uU,this.index=0}get step(){return this.steps[this.index]}record(UU){UU>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):UU<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class yU{constructor(UU){this.post=UU,this.full=new EU(PU,28e3),this.small=new EU(hU,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(UU,uU){if(!(this.failed||this.encoding||UU.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=UU.timestamp;try{const FU=cU(UU,UU.displayWidth,UU.displayHeight,this.full.step.width),tU=cU(FU,FU.width,FU.height,this.small.step.width);this.encoding=!0,this.encode(FU,tU,uU).finally((()=>{this.encoding=!1}))}catch(FU){this.fail(FU)}}}async encode(UU,uU,FU){try{const[tU,aU]=await Promise.all([UU.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),uU.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(tU.size),this.small.record(aU.size);const gU=await tU.arrayBuffer(),pU=aU.size<=8192?await aU.arrayBuffer():null;this.post({type:"still",bytes:gU,small:pU,atMs:FU},null===pU?[gU]:[gU,pU])}catch(tU){this.fail(tU)}}fail(UU){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",UU)}}function cU(UU,uU,FU,tU){const aU=Math.min(tU,uU),gU=Math.max(1,Math.round(FU*aU/uU)),pU=new OffscreenCanvas(aU,gU),nU=pU.getContext("2d");if(null===nU)throw new Error("no 2D context");return nU.drawImage(UU,0,0,aU,gU),pU}let zU=Date.now()-performance.now();function JU(){const UU=performance.now(),uU=Date.now();return Math.abs(uU-(UU+zU))>20&&(zU=uU-UU),UU+zU}function SU(UU){if(!UU)throw new Error("Assertion failed.")}const ZU=Math.PI/180,jU=(Math.PI,[1,0,0,0,1,0,0,0,1]),QU=UU=>{const uU=UU*ZU,FU=Math.round(Math.cos(uU)),tU=Math.round(Math.sin(uU));return[FU,tU,0,-tU,FU,0,0,0,1]},rU=(UU,uU)=>[1,0,0,0,1,0,UU,uU,1],IU=(UU,uU)=>{const FU=new Array(9);for(let tU=0;tU<3;tU++)for(let aU=0;aU<3;aU++)FU[3*tU+aU]=UU[3*tU]*uU[aU]+UU[3*tU+1]*uU[3+aU]+UU[3*tU+2]*uU[6+aU];return FU},kU=UU=>UU&&UU[UU.length-1],BU=UU=>UU>=0&&UU<2**32,MU=UU=>{let uU=0;for(;0===UU.readBits(1)&&uU<32;)uU++;if(uU>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<uU)-1+UU.readBits(uU)},XU=UU=>{const uU=MU(UU);return 0===(1&uU)?-(uU>>1):uU+1>>1},RU=UU=>UU.constructor===Uint8Array?UU:ArrayBuffer.isView(UU)?new Uint8Array(UU.buffer,UU.byteOffset,UU.byteLength):new Uint8Array(UU),fU=UU=>UU.constructor===DataView?UU:ArrayBuffer.isView(UU)?new DataView(UU.buffer,UU.byteOffset,UU.byteLength):new DataView(UU),lU="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const uU=new Uint8Array(3*UU.length);let FU=0;for(let tU=0;tU<UU.length;tU++){let aU=UU.charCodeAt(tU);if(aU<128)uU[FU++]=aU;else if(aU<2048)uU[FU++]=192|aU>>6,uU[FU++]=128|63&aU;else if(aU<55296||aU>57343)uU[FU++]=224|aU>>12,uU[FU++]=128|aU>>6&63,uU[FU++]=128|63&aU;else{const gU=tU+1<UU.length?UU.charCodeAt(tU+1):0;aU<56320&&gU>=56320&&gU<=57343?(aU=65536+(aU-55296<<10)+(gU-56320),tU++,uU[FU++]=240|aU>>18,uU[FU++]=128|aU>>12&63,uU[FU++]=128|aU>>6&63,uU[FU++]=128|63&aU):(uU[FU++]=239,uU[FU++]=191,uU[FU++]=189)}}return uU.slice(0,FU)}},OU=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new lU),TU={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},HU={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},mU={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},wU=UU=>!UU||null==UU.primaries&&null==UU.transfer&&null==UU.matrix&&null==UU.fullRange,YU=UU=>UU instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&UU instanceof SharedArrayBuffer||ArrayBuffer.isView(UU);class VU{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let UU;const uU=new Promise((uU=>{let FU=!1;UU=()=>{FU||(uU(),this.pending--,FU=!0)}})),FU=this.currentPromise;return this.currentPromise=uU,this.pending++,await FU,UU}}const DU=()=>{let UU,uU;return{promise:new Promise(((FU,tU)=>{UU=FU,uU=tU})),resolve:UU,reject:uU}},Uu=UU=>{throw new Error(`Unexpected value: ${UU}`)},uu=(UU,uU,FU,tU)=>{FU>>>=0,FU&=16777215,tU?(UU.setUint8(uU,255&FU),UU.setUint8(uU+1,FU>>>8&255),UU.setUint8(uU+2,FU>>>16&255)):(UU.setUint8(uU,FU>>>16&255),UU.setUint8(uU+1,FU>>>8&255),UU.setUint8(uU+2,255&FU))},Fu="und",tu=UU=>{let uU=0;for(;0!==UU;)UU&=UU-1,uU++;return uU},au=/^[a-z]{3}$/,gu=1e6*(1+Number.EPSILON);const pu=(async()=>{})().constructor,nu=UU=>UU instanceof pu||UU instanceof Promise||"function"===typeof UU?.then,Nu=function*(UU){for(const uU in UU){const FU=UU[uU];void 0!==FU&&(yield{key:uU,value:FU})}},du=UU=>"number"===typeof UU&&!Number.isNaN(UU),Au=UU=>{SU(Number.isInteger(UU.num)),SU(Number.isInteger(UU.den)),SU(0!==UU.den);let uU=Math.abs(UU.num),FU=Math.abs(UU.den);for(;0!==FU;){const UU=uU%FU;uU=FU,FU=UU}const tU=uU||1;return{num:UU.num/tU,den:UU.den/tU}};new Map,new Map;const ou=UU=>Array.isArray(UU)?UU:[UU];class Wu{constructor(){this._listeners=new Map}on(UU,uU,FU){this._listeners.has(UU)||this._listeners.set(UU,new Set);const tU={eo:uU,once:FU?.once??!1};return this._listeners.get(UU).add(tU),()=>{this._listeners.get(UU)?.delete(tU)}}_emit(){for(var UU=arguments.length,uU=new Array(UU),FU=0;FU<UU;FU++)uU[FU]=arguments[FU];const[tU,aU]=uU,gU=this._listeners.get(tU);if(gU)for(const nU of gU){try{nU.eo(aU)}catch(pU){console.error(pU)}nU.once&&gU.delete(nU)}}}const Ku=UU=>null!==UU&&"object"===typeof UU&&Object.getPrototypeOf(UU)===Object.prototype&&Object.values(UU).every((UU=>"string"===typeof UU));class xu{constructor(UU,uU){if(this.data=UU,this.mimeType=uU,!(UU instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof uU)throw new TypeError("mimeType must be a string.")}}class Lu{constructor(UU,uU,FU,tU){if(this.data=UU,this.mimeType=uU,this.name=FU,this.description=tU,!(UU instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==uU&&"string"!==typeof uU)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==FU&&"string"!==typeof FU)throw new TypeError("name, when provided, must be a string.");if(void 0!==tU&&"string"!==typeof tU)throw new TypeError("description, when provided, must be a string.")}}class eu{constructor(UU){this.bytes=UU,this.pos=0}seekToByte(UU){this.pos=8*UU}readBit(){const UU=Math.floor(this.pos/8),uU=this.bytes[UU]??0,FU=7-(7&this.pos),tU=(uU&1<<FU)>>FU;return this.pos++,tU}readBits(UU){if(1===UU)return this.readBit();let uU=0;for(let FU=0;FU<UU;FU++)uU<<=1,uU|=this.readBit();return uU}writeBits(UU,uU){const FU=this.pos+UU;for(let tU=this.pos;tU<FU;tU++){const UU=Math.floor(tU/8);let aU=this.bytes[UU];const gU=7-(7&tU);aU&=~(1<<gU),aU|=(uU&1<<FU-tU-1)>>FU-tU-1<<gU,this.bytes[UU]=aU}this.pos=FU}copyBits(UU,uU){let FU=0;for(;FU<UU-7;FU+=8)this.writeBits(8,uU.readBits(8));const tU=UU-FU;tU>0&&this.writeBits(tU,uU.readBits(tU))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const UU=this.pos/8,uU=this.bytes[UU]??0;return this.pos+=8,uU}skipBits(UU){this.pos+=UU}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const UU=new eu(this.bytes);return UU.pos=this.pos,UU}}const bu=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],qu=[-1,1,2,3,4,5,6,8],Cu=UU=>{const uU=5===UU.objectType||29===UU.objectType,FU=29===UU.objectType,tU=uU?UU.outputSampleRate/2:UU.outputSampleRate,aU=FU?1:UU.outputNumberOfChannels,gU=qu.indexOf(aU);if(-1===gU)throw new TypeError(`Unsupported number of channels: ${UU.outputNumberOfChannels}`);let pU=16;UU.objectType>=32&&(pU+=6),15===su(tU)&&(pU+=24),uU&&(pU+=9,15===su(UU.outputSampleRate)&&(pU+=24));const nU=Math.ceil(pU/8),NU=new Uint8Array(nU),dU=new eu(NU);return vu(dU,UU.objectType),iu(dU,tU),dU.writeBits(4,gU),uU&&(iu(dU,UU.outputSampleRate),vu(dU,2)),dU.writeBits(3,0),NU},vu=(UU,uU)=>{uU<32?UU.writeBits(5,uU):(UU.writeBits(5,31),UU.writeBits(6,uU-32))},iu=(UU,uU)=>{const FU=su(uU);UU.writeBits(4,FU),15===FU&&UU.writeBits(24,uU)},su=UU=>{const uU=bu.indexOf(UU);return-1===uU?15:uU};var Gu;!function(UU){UU[UU.Silent=0]="Silent",UU[UU.Errors=1]="Errors",UU[UU.Warnings=2]="Warnings",UU[UU.Info=3]="Info"}(Gu||(Gu={}));class Pu{constructor(){}static get level(){return Pu._level}static set level(UU){if(UU!==Gu.Silent&&UU!==Gu.Errors&&UU!==Gu.Warnings&&UU!==Gu.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Pu._level=UU}static get _emitter(){return Pu._emitterInstance??=new Wu}static on(UU,uU,FU){return Pu._emitter.on(UU,uU,FU)}static _error(){for(var UU=arguments.length,uU=new Array(UU),FU=0;FU<UU;FU++)uU[FU]=arguments[FU];Pu._emitter._emit("error",uU),Pu._level>=Gu.Errors&&console.error(...uU)}static _warn(){for(var UU=arguments.length,uU=new Array(UU),FU=0;FU<UU;FU++)uU[FU]=arguments[FU];Pu._emitter._emit("warn",uU),Pu._level>=Gu.Warnings&&console.warn(...uU)}static _info(){for(var UU=arguments.length,uU=new Array(UU),FU=0;FU<UU;FU++)uU[FU]=arguments[FU];Pu._emitter._emit("info",uU),Pu._level>=Gu.Info&&console.info(...uU)}}Pu._level=Gu.Info,Pu._emitterInstance=null;const hu=[48e3,44100,32e3],Eu=[24e3,22050,16e3],yu="Mediabunny v1.61.3";var cu,zu;!function(UU){UU[UU.NON_IDR_SLICE=1]="NON_IDR_SLICE",UU[UU.SLICE_DPA=2]="SLICE_DPA",UU[UU.SLICE_DPB=3]="SLICE_DPB",UU[UU.SLICE_DPC=4]="SLICE_DPC",UU[UU.IDR=5]="IDR",UU[UU.SEI=6]="SEI",UU[UU.SPS=7]="SPS",UU[UU.PPS=8]="PPS",UU[UU.AUD=9]="AUD",UU[UU.SPS_EXT=13]="SPS_EXT"}(cu||(cu={})),function(UU){UU[UU.RASL_N=8]="RASL_N",UU[UU.RASL_R=9]="RASL_R",UU[UU.BLA_W_LP=16]="BLA_W_LP",UU[UU.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",UU[UU.VPS_NUT=32]="VPS_NUT",UU[UU.SPS_NUT=33]="SPS_NUT",UU[UU.PPS_NUT=34]="PPS_NUT",UU[UU.AUD_NUT=35]="AUD_NUT",UU[UU.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",UU[UU.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(zu||(zu={}));const Ju=function*(UU){let uU=0,FU=-1;for(;uU<UU.length-2;){const tU=UU.indexOf(0,uU);if(-1===tU||tU>=UU.length-2)break;uU=tU;let aU=0;uU+3<UU.length&&0===UU[uU+1]&&0===UU[uU+2]&&1===UU[uU+3]?aU=4:0===UU[uU+1]&&1===UU[uU+2]&&(aU=3),0!==aU?(-1!==FU&&uU>FU&&(yield{offset:FU,length:uU-FU}),FU=uU+aU,uU=FU):uU++}-1!==FU&&FU<UU.length&&(yield{offset:FU,length:UU.length-FU})},Su=UU=>31&UU,Zu=UU=>{const uU=[],FU=UU.length;for(let tU=0;tU<FU;tU++)tU+2<FU&&0===UU[tU]&&0===UU[tU+1]&&3===UU[tU+2]?(uU.push(0,0),tU+=2):uU.push(UU[tU]);return new Uint8Array(uU)},ju=(new Uint8Array([0,0,0,1]),(UU,uU)=>{const FU=UU.reduce(((UU,FU)=>UU+uU+FU.byteLength),0),tU=new Uint8Array(FU);let aU=0;for(const gU of UU){const UU=new DataView(tU.buffer,tU.byteOffset,tU.byteLength);switch(uU){case 1:UU.setUint8(aU,gU.byteLength);break;case 2:UU.setUint16(aU,gU.byteLength,!1);break;case 3:uu(UU,aU,gU.byteLength,!1);break;case 4:UU.setUint32(aU,gU.byteLength,!1)}aU+=uU,tU.set(gU,aU),aU+=gU.byteLength}return tU}),Qu=UU=>{try{const uU=[],FU=[],tU=[];for(const nU of Ju(UU)){const aU=UU.subarray(nU.offset,nU.offset+nU.length),gU=Su(aU[0]);gU===cu.SPS?uU.push(aU):gU===cu.PPS?FU.push(aU):gU===cu.SPS_EXT&&tU.push(aU)}if(0===uU.length)return null;if(0===FU.length)return null;const aU=uU[0],gU=Iu(aU);SU(null!==gU);const pU=100===gU.profileIdc||110===gU.profileIdc||122===gU.profileIdc||144===gU.profileIdc;return{configurationVersion:1,avcProfileIndication:gU.profileIdc,profileCompatibility:gU.constraintFlags,avcLevelIndication:gU.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:uU,pictureParameterSets:FU,chromaFormat:pU?gU.chromaFormatIdc:null,bitDepthLumaMinus8:pU?gU.bitDepthLumaMinus8:null,bitDepthChromaMinus8:pU?gU.bitDepthChromaMinus8:null,sequenceParameterSetExt:pU?tU:null}}catch(uU){return Pu._error("Error building AVC Decoder Configuration Record:",uU),null}},ru={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Iu=UU=>{try{const uU=Zu(UU),FU=new eu(uU);FU.skipBits(1),FU.skipBits(2);if(7!==FU.readBits(5))return null;const tU=FU.readAlignedByte(),aU=FU.readAlignedByte(),gU=FU.readAlignedByte();MU(FU);let pU=1,nU=0,NU=0,dU=0;if(100===tU||110===tU||122===tU||244===tU||44===tU||83===tU||86===tU||118===tU||128===tU){pU=MU(FU),3===pU&&(dU=FU.readBits(1)),nU=MU(FU),NU=MU(FU),FU.skipBits(1);if(FU.readBits(1))for(let UU=0;UU<(3!==pU?8:12);UU++){if(FU.readBits(1)){const uU=UU<6?16:64;let tU=8,aU=8;for(let UU=0;UU<uU;UU++){if(0!==aU){aU=(tU+XU(FU)+256)%256}tU=0===aU?tU:aU}}}}MU(FU);const AU=MU(FU);if(0===AU)MU(FU);else if(1===AU){FU.skipBits(1),XU(FU),XU(FU);const UU=MU(FU);for(let uU=0;uU<UU;uU++)XU(FU)}MU(FU),FU.skipBits(1);const oU=MU(FU),WU=MU(FU),KU=16*(oU+1),xU=16*(WU+1);let LU=KU,eU=xU;const bU=FU.readBits(1);bU||FU.skipBits(1),FU.skipBits(1);if(FU.readBits(1)){const UU=MU(FU),uU=MU(FU),tU=MU(FU),aU=MU(FU);let gU,nU;if(0===(0===dU?pU:0))gU=1,nU=2-bU;else{gU=3===pU?1:2,nU=(1===pU?2:1)*(2-bU)}LU-=gU*(UU+uU),eU-=nU*(tU+aU)}let qU=2,CU=2,vU=2,iU=0,sU={num:1,den:1},GU=null,PU=null,hU=null,EU=null;const yU=FU.pos;if(FU.readBits(1)){if(FU.readBits(1)){const UU=FU.readBits(8);if(255===UU)sU={num:FU.readBits(16),den:FU.readBits(16)};else{const uU=ru[UU];uU&&(sU=uU)}}FU.readBits(1)&&FU.skipBits(1);if(FU.readBits(1)){FU.skipBits(3),iU=FU.readBits(1);FU.readBits(1)&&(qU=FU.readBits(8),CU=FU.readBits(8),vU=FU.readBits(8))}FU.readBits(1)&&(MU(FU),MU(FU));FU.readBits(1)&&(FU.skipBits(32),FU.skipBits(32),FU.skipBits(1));const UU=FU.readBits(1);UU&&ku(FU);const uU=FU.readBits(1);uU&&ku(FU),(UU||uU)&&FU.skipBits(1),FU.skipBits(1),hU=FU.pos,EU=FU.readBits(1),EU&&(FU.skipBits(1),MU(FU),MU(FU),MU(FU),MU(FU),GU=MU(FU),PU=MU(FU))}if(null===GU){SU(null===PU);if(44!==tU&&86!==tU&&100!==tU&&110!==tU&&122!==tU&&244!==tU||!(16&aU)){const UU=oU+1,uU=(2-bU)*(WU+1),FU=eF.find((UU=>UU.level>=gU))??kU(eF),tU=Math.min(Math.floor(FU.maxDpbMbs/(UU*uU)),16);GU=tU,PU=tU}else GU=0,PU=0}return SU(null!==PU),{emulationUnpreventedBytes:uU,profileIdc:tU,constraintFlags:aU,levelIdc:gU,frameMbsOnlyFlag:bU,chromaFormatIdc:pU,bitDepthLumaMinus8:nU,bitDepthChromaMinus8:NU,codedWidth:KU,codedHeight:xU,displayWidth:LU,displayHeight:eU,pixelAspectRatio:sU,colourPrimaries:qU,matrixCoefficients:vU,transferCharacteristics:CU,fullRangeFlag:iU,numReorderFrames:GU,maxDecFrameBuffering:PU,vuiParametersFlagBitOffset:yU,bitstreamRestrictionFlagBitOffset:hU,bitstreamRestrictionFlag:EU}}catch(uU){return Pu._error("Error parsing AVC SPS:",uU),null}},ku=UU=>{const uU=MU(UU);UU.skipBits(4),UU.skipBits(4);for(let FU=0;FU<=uU;FU++)MU(UU),MU(UU),UU.skipBits(1);UU.skipBits(5),UU.skipBits(5),UU.skipBits(5),UU.skipBits(5)},Bu=UU=>UU>>1&63,Mu=UU=>{try{const uU=[],FU=[],tU=[],aU=[];for(const NU of Ju(UU)){const gU=UU.subarray(NU.offset,NU.offset+NU.length),pU=Bu(gU[0]);pU===zu.VPS_NUT?uU.push(gU):pU===zu.SPS_NUT?FU.push(gU):pU===zu.PPS_NUT?tU.push(gU):pU!==zu.PREFIX_SEI_NUT&&pU!==zu.SUFFIX_SEI_NUT||aU.push(gU)}if(0===FU.length||0===tU.length)return null;const gU=(UU=>{try{const uU=new eu(Zu(UU));uU.skipBits(16),uU.readBits(4);const FU=uU.readBits(3),tU=uU.readBits(1),{general_profile_space:aU,general_tier_flag:gU,general_profile_idc:pU,general_profile_compatibility_flags:nU,general_constraint_indicator_flags:NU,general_level_idc:dU}=Xu(uU,FU);MU(uU);const AU=MU(uU);let oU=0;3===AU&&(oU=uU.readBits(1));const WU=MU(uU),KU=MU(uU);let xU=WU,LU=KU;if(uU.readBits(1)){const UU=MU(uU),FU=MU(uU),tU=MU(uU),aU=MU(uU);let gU=1,pU=1;const nU=0===oU?AU:0;1===nU?(gU=2,pU=2):2===nU&&(gU=2,pU=1),xU-=(UU+FU)*gU,LU-=(tU+aU)*pU}const eU=MU(uU),bU=MU(uU);MU(uU);const qU=uU.readBits(1);let CU=0;for(let UU=qU?0:FU;UU<=FU;UU++)MU(uU),CU=MU(uU),MU(uU);MU(uU),MU(uU),MU(uU),MU(uU),MU(uU),MU(uU),uU.readBits(1)&&uU.readBits(1)&&Ru(uU),uU.skipBits(1),uU.skipBits(1),uU.readBits(1)&&(uU.skipBits(4),uU.skipBits(4),MU(uU),MU(uU),uU.skipBits(1));const vU=MU(uU);if(fu(uU,vU),uU.readBits(1)){const UU=MU(uU);for(let FU=0;FU<UU;FU++)MU(uU),uU.skipBits(1)}uU.skipBits(1),uU.skipBits(1);let iU=2,sU=2,GU=2,PU=0,hU=0,EU={num:1,den:1};if(uU.readBits(1)){const UU=Ou(uU,FU);EU=UU.pixelAspectRatio,iU=UU.colourPrimaries,sU=UU.transferCharacteristics,GU=UU.matrixCoefficients,PU=UU.fullRangeFlag,hU=UU.minSpatialSegmentationIdc}return{displayWidth:xU,displayHeight:LU,pixelAspectRatio:EU,colourPrimaries:iU,transferCharacteristics:sU,matrixCoefficients:GU,fullRangeFlag:PU,maxDecFrameBuffering:CU+1,spsMaxSubLayersMinus1:FU,spsTemporalIdNestingFlag:tU,generalProfileSpace:aU,generalTierFlag:gU,generalProfileIdc:pU,generalProfileCompatibilityFlags:nU,generalConstraintIndicatorFlags:NU,generalLevelIdc:dU,chromaFormatIdc:AU,bitDepthLumaMinus8:eU,bitDepthChromaMinus8:bU,minSpatialSegmentationIdc:hU}}catch(uU){return Pu._error("Error parsing HEVC SPS:",uU),null}})(FU[0]);if(!gU)return null;let pU=0;if(tU.length>0){const UU=tU[0],uU=new eu(Zu(UU));uU.skipBits(16),MU(uU),MU(uU),uU.skipBits(1),uU.skipBits(1),uU.skipBits(3),uU.skipBits(1),uU.skipBits(1),MU(uU),MU(uU),XU(uU),uU.skipBits(1),uU.skipBits(1),uU.readBits(1)&&MU(uU),XU(uU),XU(uU),uU.skipBits(1),uU.skipBits(1),uU.skipBits(1),uU.skipBits(1);const FU=uU.readBits(1),aU=uU.readBits(1);pU=FU||aU?FU&&!aU?2:!FU&&aU?3:0:0}const nU=[...uU.length?[{arrayCompleteness:1,nalUnitType:zu.VPS_NUT,nalUnits:uU}]:[],...FU.length?[{arrayCompleteness:1,nalUnitType:zu.SPS_NUT,nalUnits:FU}]:[],...tU.length?[{arrayCompleteness:1,nalUnitType:zu.PPS_NUT,nalUnits:tU}]:[],...aU.length?[{arrayCompleteness:1,nalUnitType:Bu(aU[0][0]),nalUnits:aU}]:[]];return{configurationVersion:1,generalProfileSpace:gU.generalProfileSpace,generalTierFlag:gU.generalTierFlag,generalProfileIdc:gU.generalProfileIdc,generalProfileCompatibilityFlags:gU.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:gU.generalConstraintIndicatorFlags,generalLevelIdc:gU.generalLevelIdc,minSpatialSegmentationIdc:gU.minSpatialSegmentationIdc,parallelismType:pU,chromaFormatIdc:gU.chromaFormatIdc,bitDepthLumaMinus8:gU.bitDepthLumaMinus8,bitDepthChromaMinus8:gU.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:gU.spsMaxSubLayersMinus1+1,temporalIdNested:gU.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:nU}}catch(uU){return Pu._error("Error building HEVC Decoder Configuration Record:",uU),null}},Xu=(UU,uU)=>{const FU=UU.readBits(2),tU=UU.readBits(1),aU=UU.readBits(5);let gU=0;for(let AU=0;AU<32;AU++)gU=gU<<1|UU.readBits(1);const pU=new Uint8Array(6);for(let AU=0;AU<6;AU++)pU[AU]=UU.readBits(8);const nU=UU.readBits(8),NU=[],dU=[];for(let AU=0;AU<uU;AU++)NU.push(UU.readBits(1)),dU.push(UU.readBits(1));if(uU>0)for(let AU=uU;AU<8;AU++)UU.skipBits(2);for(let AU=0;AU<uU;AU++)NU[AU]&&UU.skipBits(88),dU[AU]&&UU.skipBits(8);return{general_profile_space:FU,general_tier_flag:tU,general_profile_idc:aU,general_profile_compatibility_flags:gU,general_constraint_indicator_flags:pU,general_level_idc:nU}},Ru=UU=>{for(let uU=0;uU<4;uU++)for(let FU=0;FU<(3===uU?2:6);FU++){if(UU.readBits(1)){const FU=Math.min(64,1<<4+(uU<<1));uU>1&&XU(UU);for(let uU=0;uU<FU;uU++)XU(UU)}else MU(UU)}},fu=(UU,uU)=>{const FU=[];for(let tU=0;tU<uU;tU++)FU[tU]=lu(UU,tU,uU,FU)},lu=(UU,uU,FU,tU)=>{let aU=0,gU=0,pU=0;if(0!==uU&&(gU=UU.readBits(1)),gU){if(uU===FU){pU=uU-(MU(UU)+1)}else pU=uU-1;UU.readBits(1),MU(UU);const gU=tU[pU]??0;for(let uU=0;uU<=gU;uU++){UU.readBits(1)||UU.readBits(1)}aU=tU[pU]}else{const uU=MU(UU),FU=MU(UU);for(let tU=0;tU<uU;tU++)MU(UU),UU.readBits(1);for(let tU=0;tU<FU;tU++)MU(UU),UU.readBits(1);aU=uU+FU}return aU},Ou=(UU,uU)=>{let FU=2,tU=2,aU=2,gU=0,pU=0,nU={num:1,den:1};if(UU.readBits(1)){const uU=UU.readBits(8);if(255===uU)nU={num:UU.readBits(16),den:UU.readBits(16)};else{const UU=ru[uU];UU&&(nU=UU)}}return UU.readBits(1)&&UU.readBits(1),UU.readBits(1)&&(UU.readBits(3),gU=UU.readBits(1),UU.readBits(1)&&(FU=UU.readBits(8),tU=UU.readBits(8),aU=UU.readBits(8))),UU.readBits(1)&&(MU(UU),MU(UU)),UU.readBits(1),UU.readBits(1),UU.readBits(1),UU.readBits(1)&&(MU(UU),MU(UU),MU(UU),MU(UU)),UU.readBits(1)&&(UU.readBits(32),UU.readBits(32),UU.readBits(1)&&MU(UU),UU.readBits(1)&&Tu(UU,!0,uU)),UU.readBits(1)&&(UU.readBits(1),UU.readBits(1),UU.readBits(1),pU=MU(UU),MU(UU),MU(UU),MU(UU),MU(UU)),{pixelAspectRatio:nU,colourPrimaries:FU,transferCharacteristics:tU,matrixCoefficients:aU,fullRangeFlag:gU,minSpatialSegmentationIdc:pU}},Tu=(UU,uU,FU)=>{let tU=!1,aU=!1,gU=!1;uU&&(tU=1===UU.readBits(1),aU=1===UU.readBits(1),(tU||aU)&&(gU=1===UU.readBits(1),gU&&(UU.readBits(8),UU.readBits(5),UU.readBits(1),UU.readBits(5)),UU.readBits(4),UU.readBits(4),gU&&UU.readBits(4),UU.readBits(5),UU.readBits(5),UU.readBits(5)));for(let pU=0;pU<=FU;pU++){let uU=!0;1===UU.readBits(1)||(uU=1===UU.readBits(1));let FU=!1;uU?MU(UU):FU=1===UU.readBits(1);let pU=1;if(!FU){pU=MU(UU)+1}tU&&Hu(UU,pU,gU),aU&&Hu(UU,pU,gU)}},Hu=(UU,uU,FU)=>{for(let tU=0;tU<uU;tU++)MU(UU),MU(UU),FU&&(MU(UU),MU(UU)),UU.readBits(1)};var mu;!function(UU){UU[UU.audAllowed=0]="audAllowed",UU[UU.beforeFirstVcl=1]="beforeFirstVcl",UU[UU.afterFirstVcl=2]="afterFirstVcl",UU[UU.eoBitstreamAllowed=3]="eoBitstreamAllowed",UU[UU.noMoreDataAllowed=4]="noMoreDataAllowed"}(mu||(mu={}));const wu=UU=>{const uU=fU(UU),FU=uU.getUint8(9),tU=uU.getUint16(10,!0),aU=uU.getUint32(12,!0),gU=uU.getInt16(16,!0),pU=uU.getUint8(18);let nU=null;return pU&&(nU=UU.subarray(19,21+FU)),{outputChannelCount:FU,preSkip:tU,inputSampleRate:aU,outputGain:gU,channelMappingFamily:pU,channelMappingTable:nU}};var Yu;!function(UU){UU[UU.STREAMINFO=0]="STREAMINFO",UU[UU.VORBIS_COMMENT=4]="VORBIS_COMMENT",UU[UU.PICTURE=6]="PICTURE"}(Yu||(Yu={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const Vu=[1,2,3,6],Du=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],UF=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],uF=[16,16,20,20,0,24,24,0],FF=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],tF=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],aF=[32e3,44100,48e3,0],gF=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],pF=[512,1024,2048,4096],nF=UU=>{const uU=NF(UU),FU=fU(UU);let tU=uU?4*Math.ceil(uU.frameSize/4):0,aU=null;for(;tU+4<=UU.length&&1683496997===FU.getUint32(tU);){const uU=dF(UU.subarray(tU));if(!uU)break;aU??=uU,tU+=uU.frameSize}if(uU)return{frameSize:aU?tU:uU.frameSize,sampleRate:uU.sampleRate,numberOfChannels:uU.numberOfChannels,sampleCount:uU.sampleCount,channelLayout:uU.channelLayout,pcmResolution:uU.pcmResolution,bitRate:uU.bitRate,core:uU,hasExtensions:null!==aU};if(!aU?.asset)return null;const{asset:gU}=aU;return{frameSize:tU,sampleRate:gU.sampleRate,numberOfChannels:gU.numberOfChannels,sampleCount:gU.sampleCount,channelLayout:gU.channelLayout,pcmResolution:gU.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},NF=UU=>{if(UU.length<18)return null;if(127!==UU[0]||254!==UU[1]||128!==UU[2]||1!==UU[3])return null;const uU=new eu(UU);if(uU.skipBits(32),uU.skipBits(1),31!==uU.readBits(5))return null;const FU=uU.readBits(1),tU=uU.readBits(7)+1;if(tU%8!==0)return null;const aU=uU.readBits(14)+1;if(aU<96)return null;const gU=uU.readBits(6);if(gU>=FF.length)return null;const pU=Du[uU.readBits(4)];if(0===pU)return null;const nU=UF[uU.readBits(5)];if(0!==uU.readBits(1))return null;uU.skipBits(4),uU.skipBits(5);const NU=uU.readBits(2);if(3===NU)return null;uU.skipBits(1),FU&&uU.skipBits(16),uU.skipBits(7);const dU=uF[uU.readBits(3)];if(0===dU)return null;const AU=0!==NU;return{frameSize:aU,sampleRate:pU,numberOfChannels:FF[gU]+(AU?1:0),sampleCount:32*tU,channelLayout:tF[gU]|(AU?8:0),amode:gU,lfePresent:AU,bitRate:nU,pcmResolution:dU}},dF=UU=>{if(UU.length<10)return null;if(100!==UU[0]||88!==UU[1]||32!==UU[2]||37!==UU[3])return null;const uU=new eu(UU);uU.skipBits(32),uU.skipBits(8);const FU=uU.readBits(2),tU=uU.readBits(1),aU=8+4*tU,gU=16+4*tU;uU.skipBits(aU);const pU=uU.readBits(gU)+1,nU={frameSize:pU,asset:null};if(!uU.readBits(1))return nU;const NU=aF[uU.readBits(2)],dU=512*(uU.readBits(3)+1);uU.readBits(1)&&uU.skipBits(36);const AU=uU.readBits(3)+1,oU=uU.readBits(3)+1,WU=[];for(let bU=0;bU<AU;bU++)WU.push(uU.readBits(FU+1));for(const bU of WU)uU.skipBits(8*tu(bU));if(uU.readBits(1)){uU.skipBits(2);const UU=uU.readBits(2)+1<<2,FU=uU.readBits(2)+1;uU.skipBits(FU*UU)}for(let bU=0;bU<oU;bU++)uU.skipBits(gU);uU.skipBits(9),uU.skipBits(3),uU.readBits(1)&&uU.skipBits(4),uU.readBits(1)&&uU.skipBits(24),uU.readBits(1)&&uU.skipBits(8*(uU.readBits(10)+1));const KU=uU.readBits(5)+1,xU=gF[uU.readBits(4)],LU=uU.readBits(8)+1;let eU=0;if(uU.readBits(1)&&(LU>2&&uU.skipBits(1),LU>6&&uU.skipBits(1),uU.readBits(1))){const UU=uU.readBits(2)+1<<2;eU=uU.readBits(UU)}return 0===NU||uU.getBitsLeft()<0?nU:{frameSize:pU,asset:{sampleRate:xU,numberOfChannels:LU,sampleCount:Math.round(dU*xU/NU),channelLayout:eU,pcmResolution:KU}}},AF=UU=>{const uU=new Uint8Array(20),FU=fU(uU);FU.setUint32(0,UU.sampleRate),FU.setUint32(4,UU.bitRate),FU.setUint32(8,UU.bitRate),uU[12]=UU.pcmResolution;const tU=UU.core&&!UU.hasExtensions?1:0,aU=new eu(uU);return aU.seekToByte(13),aU.writeBits(2,Math.max(pF.indexOf(UU.sampleCount),0)),aU.writeBits(5,tU),aU.writeBits(1,UU.core?.lfePresent?1:0),aU.writeBits(6,UU.core?.amode??0),aU.writeBits(14,UU.core?UU.core.frameSize-1:0),aU.writeBits(1,0),aU.writeBits(3,0),aU.writeBits(16,UU.channelLayout),aU.writeBits(1,0),aU.writeBits(1,0),aU.writeBits(1,0),aU.writeBits(5,0),uU},oF=["avc","hevc","vp9","av1","vp8","prores"],WF=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],KF=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],xF=[...KF,...WF],LF=["webvtt"],eF=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],bF=["ap4x","ap4h","apch","apcn","apcs","apco"],qF=["dtsc","dtsh","dtsl","dtse"],CF=UU=>{const uU=UU.split("."),FU=Number(uU[1]),tU=uU[2],aU=(FU<<5)+Number(tU.slice(0,-1)),gU="H"===tU.slice(-1)?1:0,pU=Number(uU[3]);return[129,aU,(gU<<7)+((8===pU?0:1)<<6)+((12===pU?1:0)<<5)+((uU[4]?Number(uU[4]):0)<<4)+((uU[5]?Number(uU[5][0]):1)<<3)+((uU[5]?Number(uU[5][1]):1)<<2)+(uU[5]?Number(uU[5][2]):0),0]},vF=/^pcm-([usf])(\\d+)(be)?$/,iF=UU=>{if(SU(WF.includes(UU)),"ulaw"===UU)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===UU)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const uU=vF.exec(UU);let FU;SU(uU),FU="u"===uU[1]?"unsigned":"s"===uU[1]?"signed":"float";return{dataType:FU,sampleSize:Number(uU[2])/8,littleEndian:"be"!==uU[3],silentValue:"pcm-u8"===UU?128:0}},sF=UU=>UU.startsWith("avc1")||UU.startsWith("avc3")?"avc":UU.startsWith("hev1")||UU.startsWith("hvc1")?"hevc":"vp8"===UU?"vp8":UU.startsWith("vp09")?"vp9":UU.startsWith("av01")?"av1":bF.includes(UU)?"prores":"mp3"===UU||"mp4a.69"===UU||"mp4a.6B"===UU||"mp4a.6b"===UU||"mp4a.40.34"===UU?"mp3":UU.startsWith("mp4a.40.")||"mp4a.67"===UU?"aac":"opus"===UU||"Opus"===UU?"opus":"vorbis"===UU?"vorbis":"flac"===UU?"flac":"ac-3"===UU||"ac3"===UU?"ac3":"ec-3"===UU||"eac3"===UU?"eac3":qF.includes(UU)?"dts":"ulaw"===UU?"ulaw":"alaw"===UU?"alaw":vF.test(UU)?UU:"webvtt"===UU?"webvtt":null,GF=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...bF],PF=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,hF=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,EF=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,yF=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,cF=(UU,uU)=>{if(!UU)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof UU)throw new TypeError("Video chunk metadata must be an object.");if(!UU.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof UU.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof UU.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!GF.some((uU=>UU.decoderConfig.codec.startsWith(uU))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(UU.decoderConfig.codedWidth)||UU.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(UU.decoderConfig.codedHeight)||UU.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==UU.decoderConfig.displayAspectWidth&&(!Number.isInteger(UU.decoderConfig.displayAspectWidth)||UU.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==UU.decoderConfig.displayAspectHeight&&(!Number.isInteger(UU.decoderConfig.displayAspectHeight)||UU.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==UU.decoderConfig.displayAspectWidth!==(void 0!==UU.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==UU.decoderConfig.description&&!YU(UU.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==UU.decoderConfig.colorSpace){const{colorSpace:uU}=UU.decoderConfig;if("object"!==typeof uU)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const FU=Object.keys(TU);if(null!=uU.primaries&&!FU.includes(uU.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${FU.join(", ")}.`);const tU=Object.keys(HU);if(null!=uU.transfer&&!tU.includes(uU.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${tU.join(", ")}.`);const aU=Object.keys(mU);if(null!=uU.matrix&&!aU.includes(uU.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${aU.join(", ")}.`);if(null!=uU.fullRange&&"boolean"!==typeof uU.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(UU.decoderConfig.codec.startsWith("avc1")||UU.decoderConfig.codec.startsWith("avc3")){if(!PF.test(UU.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(UU.decoderConfig.codec.startsWith("hev1")||UU.decoderConfig.codec.startsWith("hvc1")){if(!hF.test(UU.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(UU.decoderConfig.codec.startsWith("vp8")){if("vp8"!==UU.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(UU.decoderConfig.codec.startsWith("vp09")){if(!EF.test(UU.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(UU.decoderConfig.codec.startsWith("av01")){if(!yF.test(UU.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(bF.some((uU=>UU.decoderConfig.codec.startsWith(uU)))&&!bF.some((uU=>UU.decoderConfig.codec===uU)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${bF.join(", ")}.`);if(null!==uU&&sF(UU.decoderConfig.codec)!==uU)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${UU.decoderConfig.codec}\' does not fit to the track codec \'${uU}\'.`)},zF=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],JF=(UU,uU)=>{if(!UU)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof UU)throw new TypeError("Audio chunk metadata must be an object.");if(!UU.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof UU.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof UU.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!zF.some((uU=>UU.decoderConfig.codec.startsWith(uU))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(UU.decoderConfig.sampleRate)||UU.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(UU.decoderConfig.numberOfChannels)||UU.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==UU.decoderConfig.description&&!YU(UU.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(UU.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==UU.decoderConfig.codec&&"mp4a.6B"!==UU.decoderConfig.codec&&"mp4a.6b"!==UU.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(UU.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(UU.decoderConfig.codec.startsWith("mp3")||UU.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==UU.decoderConfig.codec&&"mp4a.69"!==UU.decoderConfig.codec&&"mp4a.6B"!==UU.decoderConfig.codec&&"mp4a.6b"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(UU.decoderConfig.codec.startsWith("opus")){if("opus"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(UU.decoderConfig.description&&UU.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(UU.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!UU.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(UU.decoderConfig.codec.startsWith("flac")){if("flac"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const uU=42;if(!UU.decoderConfig.description||UU.decoderConfig.description.byteLength<uU)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(UU.decoderConfig.codec.startsWith("ac-3")||UU.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(UU.decoderConfig.codec.startsWith("ec-3")||UU.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(UU.decoderConfig.codec.startsWith("dts")){if(!qF.includes(UU.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${qF.join(", ")}.`)}else if((UU.decoderConfig.codec.startsWith("pcm")||UU.decoderConfig.codec.startsWith("ulaw")||UU.decoderConfig.codec.startsWith("alaw"))&&!WF.includes(UU.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${WF.join(", ")}).`);if(null!==uU&&sF(UU.decoderConfig.codec)!==uU)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${UU.decoderConfig.codec}\' does not fit to the track codec \'${uU}\'.`)},SF=UU=>{if(!UU)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof UU)throw new TypeError("Subtitle metadata must be an object.");if(!UU.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof UU.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof UU.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var ZF;!function(UU){UU[UU.FrameCount=1]="FrameCount",UU[UU.FileSize=2]="FileSize",UU[UU.Toc=4]="Toc"}(ZF||(ZF={}));class jF{constructor(UU,uU,FU,tU,aU){this.bytes=UU,this.view=uU,this.offset=FU,this.start=tU,this.end=aU,this.bufferPos=tU-FU}static tempFromBytes(UU){return new jF(UU,fU(UU),0,0,UU.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(UU){this.bufferPos=UU-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(UU){this.bufferPos+=UU}slice(UU){let uU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-UU;if(UU<this.start||UU+uU>this.end)throw new RangeError("Slicing outside of original slice.");return new jF(this.bytes,this.view,this.offset,UU,UU+uU)}}const QF=(UU,uU)=>{if(UU.filePos<UU.start||UU.filePos+uU>UU.end)throw new RangeError(`Tried reading [${UU.filePos}, ${UU.filePos+uU}), but slice is [${UU.start}, ${UU.end}). This is likely an internal error, please report it alongside the file that caused it.`)},rF=(UU,uU)=>{QF(UU,uU);const FU=UU.bytes.subarray(UU.bufferPos,UU.bufferPos+uU);return UU.bufferPos+=uU,FU};var IF,kF;!function(UU){UU[UU.Unsynchronisation=128]="Unsynchronisation",UU[UU.ExtendedHeader=64]="ExtendedHeader",UU[UU.ExperimentalIndicator=32]="ExperimentalIndicator",UU[UU.Footer=16]="Footer"}(IF||(IF={})),function(UU){UU[UU.ISO_8859_1=0]="ISO_8859_1",UU[UU.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",UU[UU.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",UU[UU.UTF_8=3]="UTF_8"}(kF||(kF={}));class BF{constructor(UU){this.mutex=new VU,this.trackTimestampInfo=new WeakMap,this.output=UU}onTrackClose(UU){}validateTimestamp(UU,uU,FU){let tU=this.trackTimestampInfo.get(UU);if(tU){if(FU&&(tU.maxTimestampBeforeLastKeyPacket=tU.maxTimestamp),null!==tU.maxTimestampBeforeLastKeyPacket&&uU<tU.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${uU}s, but largest timestamp is ${tU.maxTimestampBeforeLastKeyPacket}s.`);tU.maxTimestamp=Math.max(tU.maxTimestamp,uU)}else{if(!FU)throw new Error("First packet must be a key packet.");tU={maxTimestamp:uU,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(UU,tU)}}}const MF=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const XF=UU=>{const uU=Math.floor(UU/36e5),FU=Math.floor(UU%36e5/6e4),tU=Math.floor(UU%6e4/1e3),aU=UU%1e3;return uU.toString().padStart(2,"0")+":"+FU.toString().padStart(2,"0")+":"+tU.toString().padStart(2,"0")+"."+aU.toString().padStart(3,"0")};class RF{constructor(UU){this.writer=UU,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(UU){this.helperView.setUint32(0,UU,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(UU){this.helperView.setUint32(0,Math.floor(UU/2**32),!1),this.helperView.setUint32(4,UU,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(UU){for(let uU=0;uU<UU.length;uU++)this.helperView.setUint8(uU%8,UU.charCodeAt(uU)),uU%8===7&&this.writer.write(this.helper);UU.length%8!==0&&this.writer.write(this.helper.subarray(0,UU.length%8))}writeBox(UU){if(this.offsets.set(UU,this.writer.getPos()),UU.contents&&!UU.children)this.writeBoxHeader(UU,UU.size??UU.contents.byteLength+8),this.writer.write(UU.contents);else{const uU=this.writer.getPos();if(this.writeBoxHeader(UU,0),UU.contents&&this.writer.write(UU.contents),UU.children)for(const aU of UU.children)aU&&this.writeBox(aU);const FU=this.writer.getPos(),tU=UU.size??FU-uU;this.writer.seek(uU),this.writeBoxHeader(UU,tU),this.writer.seek(FU)}}writeBoxHeader(UU,uU){this.writeU32(UU.largeSize?1:uU),this.writeAscii(UU.type),UU.largeSize&&this.writeU64(uU)}measureBoxHeader(UU){return 8+(UU.largeSize?8:0)}patchBox(UU){const uU=this.offsets.get(UU);SU(void 0!==uU);const FU=this.writer.getPos();this.writer.seek(uU),this.writeBox(UU),this.writer.seek(FU)}measureBox(UU){if(UU.contents&&!UU.children){return this.measureBoxHeader(UU)+UU.contents.byteLength}{let uU=this.measureBoxHeader(UU);if(UU.contents&&(uU+=UU.contents.byteLength),UU.children)for(const FU of UU.children)FU&&(uU+=this.measureBox(FU));return uU}}}const fF=new Uint8Array(8),lF=new DataView(fF.buffer),OF=UU=>[(UU%256+256)%256],TF=UU=>(lF.setUint16(0,UU,!1),[fF[0],fF[1]]),HF=UU=>(lF.setInt16(0,UU,!1),[fF[0],fF[1]]),mF=UU=>(lF.setUint32(0,UU,!1),[fF[1],fF[2],fF[3]]),wF=UU=>(lF.setUint32(0,UU,!1),[fF[0],fF[1],fF[2],fF[3]]),YF=UU=>(lF.setInt32(0,UU,!1),[fF[0],fF[1],fF[2],fF[3]]),VF=UU=>(lF.setUint32(0,Math.floor(UU/2**32),!1),lF.setUint32(4,UU,!1),[fF[0],fF[1],fF[2],fF[3],fF[4],fF[5],fF[6],fF[7]]),DF=UU=>(lF.setInt32(0,Math.floor(UU/2**32),!1),lF.setUint32(4,UU,!1),[fF[0],fF[1],fF[2],fF[3],fF[4],fF[5],fF[6],fF[7]]),Ut=UU=>(lF.setInt16(0,256*UU,!1),[fF[0],fF[1]]),ut=UU=>(lF.setInt32(0,65536*UU,!1),[fF[0],fF[1],fF[2],fF[3]]),Ft=UU=>(lF.setInt32(0,2**30*UU,!1),[fF[0],fF[1],fF[2],fF[3]]),tt=(UU,uU)=>{const FU=[];let tU=UU;do{let UU=127&tU;tU>>=7,FU.length>0&&(UU|=128),FU.push(UU),void 0!==uU&&uU--}while(tU>0||uU);return FU.reverse()},gt=function(UU){let uU=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const FU=Array(UU.length).fill(null).map(((uU,FU)=>UU.charCodeAt(FU)));return uU&&FU.push(0),FU},pt=UU=>[ut(UU[0]),ut(UU[1]),Ft(UU[2]),ut(UU[3]),ut(UU[4]),Ft(UU[5]),ut(UU[6]),ut(UU[7]),Ft(UU[8])],nt=(UU,uU,FU)=>({type:UU,contents:uU&&new Uint8Array(uU.flat(10)),children:FU}),Nt=(UU,uU,FU,tU,aU)=>nt(UU,[OF(uU),mF(FU),tU??[]],aU),dt=()=>nt("styp",[gt("iso5"),wF(0),gt("iso5"),gt("iso6"),gt("mp41"),gt("cmfc"),gt("dash")]),At=(UU,uU)=>{const FU=Math.max(0,UU.minWrittenTimestamp);let tU=Math.max(0,UU.maxWrittenEndTimestamp-FU);return Number.isFinite(tU)||(tU=0),Nt("sidx",1,0,[wF(1),wF(Ma),VF(Ra(FU,Ma)),VF(0),TF(0),TF(1),wF(2147483647&uU),wF(Ra(tU,Ma)),wF(0)])},ot=UU=>({type:"mdat",largeSize:UU}),Wt=UU=>nt("moov",void 0,[Kt(UU.creationTime,UU.trackDatas),...UU.trackDatas.map((uU=>xt(uU,UU.creationTime))),UU.isFragmented?ua(UU.trackDatas):null,La(UU)]),Kt=(UU,uU)=>{const FU=Math.max(0,...uU.map((UU=>Math.max(0,Ra(fa(UU),Ma)+Ra(UU.startTimestampOffset??0,Ma))))),tU=Math.max(0,...uU.map((UU=>UU.track.id)))+1,aU=!BU(UU)||!BU(FU),gU=aU?VF:wF;return Nt("mvhd",+aU,0,[gU(UU),gU(UU),wF(Ma),gU(FU),ut(1),Ut(1),Array(10).fill(0),pt(jU),Array(24).fill(0),wF(tU)])},xt=(UU,uU)=>{const FU=Xa(UU),tU=null!==UU.startTimestampOffset&&0!==UU.startTimestampOffset;return nt("trak",void 0,[Lt(UU,uU),tU?et(UU):null,bt(UU,uU),void 0!==FU.name?nt("udta",void 0,[nt("name",[...OU.encode(FU.name)])]):null])},Lt=(UU,uU)=>{const FU=Math.max(0,Ra(fa(UU),Ma)+Ra(UU.startTimestampOffset??0,Ma)),tU=!BU(uU)||!BU(FU),aU=tU?VF:wF;let gU;if("video"===UU.type&&UU.track.metadata.transformationMatrix)gU=UU.track.metadata.transformationMatrix;else if("video"===UU.type){const{rotation:uU,flip:FU}=UU.track.metadata;gU=((UU,uU,FU)=>{const[tU,aU,,gU,pU]=UU,nU=Math.abs(tU)*uU+Math.abs(gU)*FU,NU=Math.abs(aU)*uU+Math.abs(pU)*FU;return IU(IU(rU(-uU/2,-FU/2),UU),rU(nU/2,NU/2))})(IU(QU(uU??0),[FU?-1:1,0,0,0,1,0,0,0,1]),UU.info.width,UU.info.height)}else gU=jU;let pU=2;!1!==UU.track.metadata.disposition?.default&&(pU|=1);const nU="video"===UU.type?0:"audio"===UU.type?1:"subtitle"===UU.type?2:Uu(UU);return Nt("tkhd",+tU,pU,[aU(uU),aU(uU),wF(UU.track.id),wF(0),aU(FU),Array(8).fill(0),TF(0),TF(nU),Ut("audio"===UU.type?1:0),TF(0),pt(gU),ut("video"===UU.type?UU.info.width:0),ut("video"===UU.type?UU.info.height:0)])},et=UU=>{const uU=UU.startTimestampOffset;if(SU(null!==uU),uU>0){const FU=Ra(uU,Ma),tU=Ra(fa(UU),Ma),aU=!BU(FU)||!BU(tU),gU=aU?VF:wF,pU=aU?DF:YF;return nt("edts",void 0,[Nt("elst",aU?1:0,0,[wF(2),gU(FU),pU(-1),ut(1),gU(tU),pU(0),ut(1)])])}{const tU=Ra(-uU,UU.timescale),aU=Math.max(0,Ra(fa(UU),Ma)+Ra(uU,Ma)),gU=!((FU=tU)>=-(2**31)&&FU<2**31)||!BU(aU),pU=gU?VF:wF,nU=gU?DF:YF;return nt("edts",void 0,[Nt("elst",gU?1:0,0,[wF(1),pU(aU),nU(tU),ut(1)])])}var FU},bt=(UU,uU)=>nt("mdia",void 0,[qt(UU,uU),it(!0,Ct[UU.type],vt[UU.type]),st(UU)]),qt=(UU,uU)=>{const FU=Ra(fa(UU),UU.timescale),tU=!BU(uU)||!BU(FU),aU=tU?VF:wF;return Nt("mdhd",+tU,0,[aU(uU),aU(uU),wF(UU.timescale),aU(FU),TF(za(UU.track.metadata.languageCode??Fu)),TF(0)])},Ct={video:"vide",audio:"soun",subtitle:"text"},vt={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},it=function(UU,uU,FU){let tU=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Nt("hdlr",0,0,[UU?gt("mhlr"):wF(0),gt(uU),gt(tU),wF(0),wF(0),gt(FU,!0)])},st=UU=>nt("minf",void 0,[Gt[UU.type](),Pt(),yt(UU)]),Gt={video:()=>Nt("vmhd",0,1,[TF(0),TF(0),TF(0),TF(0)]),audio:()=>Nt("smhd",0,0,[TF(0),TF(0)]),subtitle:()=>Nt("nmhd",0,0)},Pt=()=>nt("dinf",void 0,[ht()]),ht=()=>Nt("dref",0,0,[wF(1)],[Et()]),Et=()=>Nt("url ",0,1),yt=UU=>{const uU=UU.compositionTimeOffsetTable.length>1||UU.compositionTimeOffsetTable.some((UU=>0!==UU.sampleCompositionTimeOffset));return nt("stbl",void 0,[ct(UU),Ht(UU),uU?Dt(UU):null,uU?Ua(UU):null,wt(UU),Yt(UU),Vt(UU),mt(UU)])},ct=UU=>{let uU;if("video"===UU.type)uU=zt(Ga(UU.track.source._codec,UU.info.decoderConfig.codec),UU);else if("audio"===UU.type){const FU=ha(UU.track.source._codec,UU.info.decoderConfig.codec,UU.muxer.isQuickTime);SU(FU),uU=Qt(FU,UU)}else"subtitle"===UU.type&&(uU=Tt(ya[UU.track.source._codec],UU));return SU(uU),Nt("stsd",0,0,[wF(1)],[uU])},zt=(UU,uU)=>nt(UU,[Array(6).fill(0),TF(1),TF(0),TF(0),Array(12).fill(0),TF(uU.info.width),TF(uU.info.height),wF(4718592),wF(4718592),wF(0),TF(1),OF(18),gt(yu),Array(13).fill(0),TF(uU.info.hasAlphaChannel?32:24),HF(65535)],[Pa[uU.track.source._codec]?.(uU)??null,St(uU),wU(uU.info.decoderConfig.colorSpace)?null:Zt(uU),Jt(uU)]),Jt=UU=>0===UU.avgBitrate&&0===UU.maxBitrate?null:nt("btrt",[wF(0),wF(UU.maxBitrate),wF(UU.avgBitrate)]),St=UU=>UU.info.pixelAspectRatio.num===UU.info.pixelAspectRatio.den?null:nt("pasp",[wF(UU.info.pixelAspectRatio.num),wF(UU.info.pixelAspectRatio.den)]),Zt=UU=>{const uU=UU.info.decoderConfig.colorSpace;return nt("colr",[gt(UU.muxer.isQuickTime?"nclc":"nclx"),TF(null!=uU?.primaries?TU[uU.primaries]:2),TF(null!=uU?.transfer?HU[uU.transfer]:2),TF(null!=uU?.matrix?mU[uU.matrix]:2),UU.muxer.isQuickTime?[]:OF((uU?.fullRange?1:0)<<7)])},jt=UU=>{if(!UU.info.decoderConfig)return null;const uU=UU.info.decoderConfig,FU=uU.codec.split("."),tU=Number(FU[1]),aU=Number(FU[2]),gU=(Number(FU[3])<<4)+((FU[4]?Number(FU[4]):1)<<1)+(FU[8]?Number(FU[8]):Number(uU.colorSpace?.fullRange??0)),pU=FU[5]?Number(FU[5]):uU.colorSpace?.primaries?TU[uU.colorSpace.primaries]:1,nU=FU[6]?Number(FU[6]):uU.colorSpace?.transfer?HU[uU.colorSpace.transfer]:1,NU=FU[7]?Number(FU[7]):uU.colorSpace?.matrix?mU[uU.colorSpace.matrix]:1;return Nt("vpcC",1,0,[OF(tU),OF(aU),OF(gU),OF(pU),OF(nU),OF(NU),TF(0)])},Qt=(UU,uU)=>{let FU,tU=0,aU=16;const gU=WF.includes(uU.track.source._codec);if(gU){const UU=uU.track.source._codec,{sampleSize:FU}=iF(UU);aU=8*FU,aU>16&&(tU=1)}if(uU.muxer.isQuickTime&&(tU=1),0===tU)FU=[Array(6).fill(0),TF(1),TF(tU),TF(0),wF(0),TF(uU.info.numberOfChannels),TF(aU),TF(0),TF(0),TF(uU.info.sampleRate<65536?uU.info.sampleRate:0),TF(0)];else{const UU=gU?0:-2;FU=[Array(6).fill(0),TF(1),TF(tU),TF(0),wF(0),TF(uU.info.numberOfChannels),TF(Math.min(aU,16)),HF(UU),TF(0),TF(uU.info.sampleRate<65536?uU.info.sampleRate:0),TF(0),gU?[wF(1),wF(aU/8),wF(uU.info.numberOfChannels*aU/8)]:[wF(0),wF(0),wF(0)],wF(2)]}return nt(UU,FU,[Ea(uU.track.source._codec,uU.muxer.isQuickTime)?.(uU)??null,Jt(uU)])},rt=UU=>{let uU;switch(UU.track.source._codec){case"aac":uU=64;break;case"mp3":uU=107;break;case"vorbis":uU=221;break;default:throw new Error(`Unhandled audio codec: ${UU.track.source._codec}`)}let FU=[...OF(uU),...OF(21),...mF(0),...wF(UU.maxBitrate),...wF(UU.avgBitrate)];if(UU.info.decoderConfig.description){const uU=RU(UU.info.decoderConfig.description);FU=[...FU,...OF(5),...tt(uU.byteLength),...uU]}return FU=[...TF(1),...OF(0),...OF(4),...tt(FU.length),...FU,...OF(6),...OF(1),...OF(2)],FU=[...OF(3),...tt(FU.length),...FU],Nt("esds",0,0,FU)},It=UU=>nt("wave",void 0,[kt(UU),Bt(UU),nt("\\0\\0\\0\\0")]),kt=UU=>nt("frma",[gt(ha(UU.track.source._codec,UU.info.decoderConfig.codec,UU.muxer.isQuickTime))]),Bt=UU=>{const{littleEndian:uU}=iF(UU.track.source._codec);return nt("enda",[TF(+uU)])},Mt=UU=>{let uU=UU.info.numberOfChannels,FU=3840,tU=UU.info.sampleRate,aU=0,gU=0,pU=new Uint8Array(0);const nU=UU.info.decoderConfig?.description;if(nU){SU(nU.byteLength>=18);const UU=RU(nU),NU=wu(UU);uU=NU.outputChannelCount,FU=NU.preSkip,tU=NU.inputSampleRate,aU=NU.outputGain,gU=NU.channelMappingFamily,NU.channelMappingTable&&(pU=NU.channelMappingTable)}return nt("dOps",[OF(0),OF(uU),TF(FU),wF(tU),HF(aU),OF(gU),...pU])},Xt=UU=>{const uU=UU.info.decoderConfig?.description;SU(uU);const FU=RU(uU);return Nt("dfLa",0,0,[...FU.subarray(4)])},Rt=UU=>{const{littleEndian:uU,sampleSize:FU}=iF(UU.track.source._codec);return Nt("pcmC",0,0,[OF(+uU),OF(8*FU)])},ft=UU=>{SU(UU.info.primingPacket);const uU=(UU=>{if(UU.length<7)return null;if(11!==UU[0]||119!==UU[1])return null;const uU=new eu(UU);uU.skipBits(16),uU.skipBits(16);const FU=uU.readBits(2);if(3===FU)return null;const tU=uU.readBits(6),aU=uU.readBits(5);if(aU>8)return null;const gU=uU.readBits(3),pU=uU.readBits(3);return 0!==(1&pU)&&1!==pU&&uU.skipBits(2),0!==(4&pU)&&uU.skipBits(2),2===pU&&uU.skipBits(2),{fscod:FU,bsid:aU,bsmod:gU,acmod:pU,lfeon:uU.readBits(1),bitRateCode:Math.floor(tU/2)}})(UU.info.primingPacket.data);if(!uU)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const FU=new Uint8Array(3),tU=new eu(FU);return tU.writeBits(2,uU.fscod),tU.writeBits(5,uU.bsid),tU.writeBits(3,uU.bsmod),tU.writeBits(3,uU.acmod),tU.writeBits(1,uU.lfeon),tU.writeBits(5,uU.bitRateCode),tU.writeBits(5,0),nt("dac3",[...FU])},lt=UU=>{SU(UU.info.primingPacket);const uU=(UU=>{if(UU.length<6)return null;if(11!==UU[0]||119!==UU[1])return null;const uU=new eu(UU);uU.skipBits(16);const FU=uU.readBits(2);if(uU.skipBits(3),0!==FU&&2!==FU)return null;const tU=uU.readBits(11),aU=uU.readBits(2);let gU,pU=0;3===aU?(pU=uU.readBits(2),gU=3):gU=uU.readBits(2);const nU=uU.readBits(3),NU=uU.readBits(1),dU=uU.readBits(5);if(dU<11||dU>16)return null;const AU=Vu[gU];let oU;return oU=aU<3?hu[aU]/1e3:Eu[pU]/1e3,{dataRate:Math.round((tU+1)*oU/(16*AU)),substreams:[{fscod:aU,fscod2:pU,bsid:dU,bsmod:0,acmod:nU,lfeon:NU,numDepSub:0,chanLoc:0}]}})(UU.info.primingPacket.data);if(!uU)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let FU=16;for(const pU of uU.substreams)FU+=23,pU.numDepSub>0?FU+=9:FU+=1;const tU=Math.ceil(FU/8),aU=new Uint8Array(tU),gU=new eu(aU);gU.writeBits(13,uU.dataRate),gU.writeBits(3,uU.substreams.length-1);for(const pU of uU.substreams)gU.writeBits(2,pU.fscod),gU.writeBits(5,pU.bsid),gU.writeBits(1,0),gU.writeBits(1,0),gU.writeBits(3,pU.bsmod),gU.writeBits(3,pU.acmod),gU.writeBits(1,pU.lfeon),gU.writeBits(3,0),gU.writeBits(4,pU.numDepSub),pU.numDepSub>0?gU.writeBits(9,pU.chanLoc):gU.writeBits(1,0);return nt("dec3",[...aU])},Ot=UU=>{SU(UU.info.primingPacket);const uU=nF(UU.info.primingPacket.data);if(!uU)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return nt("ddts",[...AF(uU)])},Tt=(UU,uU)=>nt(UU,[Array(6).fill(0),TF(1)],[ca[uU.track.source._codec](uU),Jt(uU)]),Ht=UU=>Nt("stts",0,0,[wF(UU.timeToSampleTable.length),UU.timeToSampleTable.map((UU=>[wF(UU.sampleCount),wF(UU.sampleDelta)]))]),mt=UU=>{if(UU.samples.every((UU=>"key"===UU.type)))return null;const uU=[...UU.samples.entries()].filter((UU=>{let[,uU]=UU;return"key"===uU.type}));return Nt("stss",0,0,[wF(uU.length),uU.map((UU=>{let[uU]=UU;return wF(uU+1)}))])},wt=UU=>Nt("stsc",0,0,[wF(UU.compactlyCodedChunkTable.length),UU.compactlyCodedChunkTable.map((UU=>[wF(UU.firstChunk),wF(UU.samplesPerChunk),wF(1)]))]),Yt=UU=>{if("audio"===UU.type&&UU.info.requiresPcmTransformation){const{sampleSize:uU}=iF(UU.track.source._codec);return Nt("stsz",0,0,[wF(uU*UU.info.numberOfChannels),wF(UU.samples.reduce(((uU,FU)=>uU+Ra(FU.duration,UU.timescale)),0))])}return Nt("stsz",0,0,[wF(0),wF(UU.samples.length),UU.samples.map((UU=>wF(UU.size)))])},Vt=UU=>UU.finalizedChunks.length>0&&kU(UU.finalizedChunks).offset>=2**32?Nt("co64",0,0,[wF(UU.finalizedChunks.length),UU.finalizedChunks.map((UU=>VF(UU.offset)))]):Nt("stco",0,0,[wF(UU.finalizedChunks.length),UU.finalizedChunks.map((UU=>wF(UU.offset)))]),Dt=UU=>Nt("ctts",1,0,[wF(UU.compositionTimeOffsetTable.length),UU.compositionTimeOffsetTable.map((UU=>[wF(UU.sampleCount),YF(UU.sampleCompositionTimeOffset)]))]),Ua=UU=>{let uU=1/0,FU=-1/0,tU=1/0,aU=-1/0;SU(UU.compositionTimeOffsetTable.length>0),SU(UU.samples.length>0);for(let pU=0;pU<UU.compositionTimeOffsetTable.length;pU++){const tU=UU.compositionTimeOffsetTable[pU];uU=Math.min(uU,tU.sampleCompositionTimeOffset),FU=Math.max(FU,tU.sampleCompositionTimeOffset)}for(let pU=0;pU<UU.samples.length;pU++){const uU=UU.samples[pU];tU=Math.min(tU,Ra(uU.timestamp,UU.timescale)),aU=Math.max(aU,Ra(uU.timestamp+uU.duration,UU.timescale))}const gU=Math.max(-uU,0);return aU>=2**31?null:Nt("cslg",0,0,[YF(gU),YF(uU),YF(FU),YF(tU),YF(aU)])},ua=UU=>nt("mvex",void 0,UU.map(Fa)),Fa=UU=>Nt("trex",0,0,[wF(UU.track.id),wF(1),wF(0),wF(0),wF(0)]),ta=(UU,uU)=>nt("moof",void 0,[aa(UU),...uU.map(pa)]),aa=UU=>Nt("mfhd",0,0,[wF(UU)]),ga=UU=>{let uU=0,FU=0;const tU="delta"===UU.type;return FU|=+tU,uU|=tU?1:2,uU<<24|FU<<16},pa=UU=>nt("traf",void 0,[na(UU),Na(UU),da(UU)]),na=UU=>{SU(UU.currentChunk);let uU=0;uU|=8,uU|=16,uU|=32,uU|=131072;const FU=UU.currentChunk.samples[1]??UU.currentChunk.samples[0],tU={duration:FU.timescaleUnitsToNextSample,size:FU.size,flags:ga(FU)};return Nt("tfhd",0,131128,[wF(UU.track.id),wF(tU.duration),wF(tU.size),wF(tU.flags)])},Na=UU=>(SU(UU.currentChunk),Nt("tfdt",1,0,[VF(Ra(UU.currentChunk.startTimestamp,UU.timescale))])),da=UU=>{SU(UU.currentChunk);const uU=UU.currentChunk.samples.map((UU=>UU.timescaleUnitsToNextSample)),FU=UU.currentChunk.samples.map((UU=>UU.size)),tU=UU.currentChunk.samples.map(ga),aU=UU.currentChunk.samples.map((uU=>Ra(uU.timestamp-uU.decodeTimestamp,UU.timescale))),gU=new Set(uU),pU=new Set(FU),nU=new Set(tU),NU=new Set(aU),dU=2===nU.size&&tU[0]!==tU[1],AU=gU.size>1,oU=pU.size>1,WU=!dU&&nU.size>1,KU=NU.size>1||[...NU].some((UU=>0!==UU));let xU=0;return xU|=1,xU|=4*+dU,xU|=256*+AU,xU|=512*+oU,xU|=1024*+WU,xU|=2048*+KU,Nt("trun",1,xU,[wF(UU.currentChunk.samples.length),wF(UU.currentChunk.offset-UU.currentChunk.moofOffset||0),dU?wF(tU[0]):[],UU.currentChunk.samples.map(((UU,gU)=>[AU?wF(uU[gU]):[],oU?wF(FU[gU]):[],WU?wF(tU[gU]):[],KU?YF(aU[gU]):[]]))])},Aa=UU=>Nt("tfra",1,0,[wF(UU.track.id),wF(63),wF(UU.finalizedChunks.length),UU.finalizedChunks.map((uU=>[VF(Ra(uU.samples[0].timestamp,UU.timescale)),VF(uU.moofOffset),wF(uU.trafIndex+1),wF(1),wF(1)]))]),oa=()=>Nt("mfro",0,0,[wF(0)]),Wa=()=>nt("vtte"),Ka=(UU,uU,FU,tU,aU)=>nt("vttc",void 0,[null!==aU?nt("vsid",[YF(aU)]):null,null!==FU?nt("iden",[...OU.encode(FU)]):null,null!==uU?nt("ctim",[...OU.encode(XF(uU))]):null,null!==tU?nt("sttg",[...OU.encode(tU)]):null,nt("payl",[...OU.encode(UU)])]),xa=UU=>nt("vtta",[...OU.encode(UU)]),La=UU=>{const uU=[],FU=UU.format._options.metadataFormat??"auto",tU=UU.output._metadataTags;if("mdir"===FU||"auto"===FU&&!UU.isQuickTime){const UU=va(tU);UU&&uU.push(UU)}else if("mdta"===FU){const UU=ia(tU);UU&&uU.push(UU)}else("udta"===FU||"auto"===FU&&UU.isQuickTime)&&ea(uU,UU.output._metadataTags);return 0===uU.length?null:nt("udta",void 0,uU)},ea=(UU,uU)=>{for(const{key:FU,value:tU}of Nu(uU))switch(FU){case"title":UU.push(ba("\\xa9nam",tU));break;case"description":UU.push(ba("\\xa9des",tU));break;case"artist":UU.push(ba("\\xa9ART",tU));break;case"album":UU.push(ba("\\xa9alb",tU));break;case"albumArtist":UU.push(ba("albr",tU));break;case"genre":UU.push(ba("\\xa9gen",tU));break;case"date":UU.push(ba("\\xa9day",tU.toISOString().slice(0,10)));break;case"comment":UU.push(ba("\\xa9cmt",tU));break;case"lyrics":UU.push(ba("\\xa9lyr",tU));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Uu(FU)}if(uU.raw)for(const FU in uU.raw){const tU=uU.raw[FU];null==tU||4!==FU.length||UU.some((UU=>UU.type===FU))||("string"===typeof tU?UU.push(ba(FU,tU)):tU instanceof Uint8Array&&UU.push(nt(FU,Array.from(tU))))}},ba=(UU,uU)=>{const FU=OU.encode(uU);return nt(UU,[TF(FU.length),TF(za("und")),Array.from(FU)])},qa={"image/jpeg":13,"image/png":14,"image/bmp":27},Ca=(UU,uU)=>{const FU=[];for(const{key:tU,value:aU}of Nu(UU))switch(tU){case"title":FU.push({key:uU?"title":"\\xa9nam",value:sa(aU)});break;case"description":FU.push({key:uU?"description":"\\xa9des",value:sa(aU)});break;case"artist":FU.push({key:uU?"artist":"\\xa9ART",value:sa(aU)});break;case"album":FU.push({key:uU?"album":"\\xa9alb",value:sa(aU)});break;case"albumArtist":FU.push({key:uU?"album_artist":"aART",value:sa(aU)});break;case"comment":FU.push({key:uU?"comment":"\\xa9cmt",value:sa(aU)});break;case"genre":FU.push({key:uU?"genre":"\\xa9gen",value:sa(aU)});break;case"beatsPerMinute":uU||FU.push({key:"tmpo",value:nt("data",[wF(21),wF(0),TF(aU)])});break;case"lyrics":FU.push({key:uU?"lyrics":"\\xa9lyr",value:sa(aU)});break;case"date":FU.push({key:uU?"date":"\\xa9day",value:sa(aU.toISOString().slice(0,10))});break;case"images":for(const UU of aU)"coverFront"===UU.kind&&FU.push({key:"covr",value:nt("data",[wF(qa[UU.mimeType]??0),wF(0),Array.from(UU.data)])});break;case"trackNumber":if(uU){const uU=void 0!==UU.tracksTotal?`${aU}/${UU.tracksTotal}`:aU.toString();FU.push({key:"track",value:sa(uU)})}else FU.push({key:"trkn",value:nt("data",[wF(0),wF(0),TF(0),TF(aU),TF(UU.tracksTotal??0),TF(0)])});break;case"discNumber":uU||FU.push({key:"disc",value:nt("data",[wF(0),wF(0),TF(0),TF(aU),TF(UU.discsTotal??0),TF(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:Uu(tU)}if(UU.raw)for(const tU in UU.raw){const aU=UU.raw[tU];null==aU||!uU&&4!==tU.length||FU.some((UU=>UU.key===tU))||("string"===typeof aU?FU.push({key:tU,value:sa(aU)}):aU instanceof Uint8Array?FU.push({key:tU,value:nt("data",[wF(0),wF(0),Array.from(aU)])}):aU instanceof xu&&FU.push({key:tU,value:nt("data",[wF(qa[aU.mimeType]??0),wF(0),Array.from(aU.data)])}))}return FU},va=UU=>{const uU=Ca(UU,!1);return 0===uU.length?null:Nt("meta",0,0,void 0,[it(!1,"mdir","","appl"),nt("ilst",void 0,uU.map((UU=>nt(UU.key,void 0,[UU.value]))))])},ia=UU=>{const uU=Ca(UU,!0);return 0===uU.length?null:nt("meta",void 0,[it(!1,"mdta",""),Nt("keys",0,0,[wF(uU.length)],uU.map((UU=>nt("mdta",[...OU.encode(UU.key)])))),nt("ilst",void 0,uU.map(((UU,uU)=>{const FU=String.fromCharCode(...wF(uU+1));return nt(FU,void 0,[UU.value])})))])},sa=UU=>nt("data",[wF(1),wF(0),...OU.encode(UU)]),Ga=(UU,uU)=>{switch(UU){case"avc":return uU.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return uU}},Pa={avc:UU=>UU.info.decoderConfig&&nt("avcC",[...RU(UU.info.decoderConfig.description)]),hevc:UU=>UU.info.decoderConfig&&nt("hvcC",[...RU(UU.info.decoderConfig.description)]),vp8:jt,vp9:jt,av1:UU=>nt("av1C",CF(UU.info.decoderConfig.codec)),prores:null},ha=(UU,uU,FU)=>{switch(UU){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return uU}if(FU)switch(UU){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(UU){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Ea=(UU,uU)=>{switch(UU){case"aac":case"mp3":case"vorbis":return rt;case"opus":return Mt;case"flac":return Xt;case"ac3":return ft;case"eac3":return lt;case"dts":return Ot}if(uU)switch(UU){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return It}else switch(UU){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Rt}return null},ya={webvtt:"wvtt"},ca={webvtt:UU=>nt("vttC",[...OU.encode(UU.info.config.description)])},za=UU=>{SU(3===UU.length);let uU=0;for(let FU=0;FU<3;FU++)uU<<=5,uU+=UU.charCodeAt(FU)-96;return uU};class Ja{constructor(UU,uU){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,UU._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=UU,UU._setMonotonicity(uU),UU._writerAcquired=!0}start(){SU(!this.started),this.target._start(),this.started=!0}write(UU){SU(this.started&&!this.finalized),this.maybeTrackWrites(UU),this.target._write(UU,this.pos),this.pos+=UU.byteLength}seek(UU){this.pos=UU}getPos(){return this.pos}async flush(){return SU(this.started&&!this.finalized),this.target._flush()}async finalize(){SU(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(UU){if(!this.trackedWrites)return;let uU=this.getPos();if(uU<this.trackedStart){if(uU+UU.byteLength<=this.trackedStart)return;UU=UU.subarray(this.trackedStart-uU),uU=0}const FU=uU+UU.byteLength-this.trackedStart;let tU=this.trackedWrites.byteLength;for(;tU<FU;)tU*=2;if(tU!==this.trackedWrites.byteLength){const UU=new Uint8Array(tU);UU.set(this.trackedWrites,0),this.trackedWrites=UU}this.trackedWrites.set(UU,uU-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,uU+UU.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const UU={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,UU}}FU(14);class Sa extends Wu{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(UU){!1!==this._monotonicity&&(this._monotonicity=UU)}_dispatchWrite(UU,uU){this.onwrite?.(UU,uU),this._emit("write",{start:UU,end:uU})}slice(UU){if(!Number.isInteger(UU)||UU<0)throw new TypeError("offset must be a non-negative integer.");return new Ia(this,UU)}}const Za=65536,ja=2**32;class Qa extends Sa{constructor(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!UU||"object"!==typeof UU)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==UU.onFinalize&&"function"!==typeof UU.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=UU,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Za,{maxByteLength:ja})}catch{this._buffer=new ArrayBuffer(Za),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Za);this._bytes=new Uint8Array(this._buffer)}_ensureSize(UU){let uU=this._buffer.byteLength;for(;uU<UU;)uU*=2;if(uU!==this._buffer.byteLength){if(uU>ja)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(uU);else{const UU=new ArrayBuffer(uU),FU=new Uint8Array(UU);FU.set(this._bytes,0),this._buffer=UU,this._bytes=FU}}}_start(){}_write(UU,uU){this._ensureSize(uU+UU.byteLength),this._bytes.set(UU,uU),this._maxPos=Math.max(this._maxPos,uU+UU.byteLength),this._dispatchWrite(uU,uU+UU.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(UU,uU){return this._bytes.slice(UU,uU)}}class ra extends Sa{_start(){}_write(UU,uU){this._dispatchWrite(uU,uU+UU.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Ia extends Sa{constructor(UU,uU){super(),this._baseTarget=UU,this._offset=uU}_start(){}_write(UU,uU){this._baseTarget._write(UU,this._offset+uU),this._dispatchWrite(uU,uU+UU.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(UU){super._setMonotonicity(UU),this._baseTarget._setMonotonicity(UU)}}class ka{constructor(UU,uU){if(this.rootPath=UU,this.getTarget=uU,"string"!==typeof UU)throw new TypeError("rootPath must be a string.");if("function"!==typeof uU)throw new TypeError("getTarget must be a function.")}}const Ba=UU=>{const uU=UU.filePos,FU=rF(UU,9),tU=new eu(FU);if(4095!==tU.readBits(12))return null;tU.skipBits(1);if(0!==tU.readBits(2))return null;const aU=tU.readBits(1),gU=tU.readBits(2)+1,pU=tU.readBits(4);if(15===pU)return null;tU.skipBits(1);const nU=tU.readBits(3);if(0===nU)throw new Error("ADTS frames with channel configuration 0 are not supported.");tU.skipBits(1),tU.skipBits(1),tU.skipBits(1),tU.skipBits(1);const NU=tU.readBits(13);tU.skipBits(11);const dU=tU.readBits(2)+1;if(1!==dU)throw new Error("ADTS frames with more than one AAC frame are not supported.");let AU=null;return 1===aU?UU.filePos-=2:AU=tU.readBits(16),{objectType:gU,samplingFrequencyIndex:pU,channelConfiguration:nU,frameLength:NU,numberOfAacFrames:dU,crcCheck:AU,startPos:uU}},Ma=57600,Xa=UU=>{const uU={},FU=UU.track;return void 0!==FU.metadata.name&&(uU.name=FU.metadata.name),uU},Ra=function(UU,uU){const FU=UU*uU;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(FU):FU},fa=UU=>{if(0===UU.samples.length)return 0;let uU=1/0,FU=-1/0;for(let tU=0;tU<UU.samples.length;tU++){const aU=UU.samples[tU];aU.timestamp<uU&&(uU=aU.timestamp),aU.timestamp+aU.duration>FU&&(FU=aU.timestamp+aU.duration)}return uU===1/0?0:FU-uU};class la extends BF{constructor(UU,uU){super(UU),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new Qa,this.auxWriter=new Ja(this.auxTarget,!1),this.auxBoxWriter=new RF(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=DU(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=uU,this.formatOptions={...uU._options},this.isQuickTime=uU instanceof xg,this.isCmaf=uU instanceof Kg,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(uU instanceof Kg?1/0:1),this.auxWriter.start()}async start(){const UU=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((UU=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:UU instanceof Qa)),this.boxWriter=new RF(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof Qa&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const UU=await this.output._getInitTarget(),uU=new Ja(UU,!0);uU.start(),this.initWriter=uU,this.initBoxWriter=new RF(uU)}const uU=this.output.tracks.some((UU=>UU.isVideoTrack()&&"avc"===UU.source._codec));{const UU=this.initBoxWriter??this.boxWriter;if(SU(UU),this.formatOptions.onFtyp&&UU.writer.startTrackingWrites(),UU.writeBox((UU=>{const uU=512;return UU.isQuickTime?nt("ftyp",[gt("qt  "),wF(uU),gt("qt  ")]):UU.fragmented?UU.cmaf?nt("ftyp",[gt("iso5"),wF(uU),gt("iso5"),gt("iso6"),gt("mp41"),gt("cmfc"),gt("dash")]):nt("ftyp",[gt("iso5"),wF(uU),gt("iso5"),gt("iso6"),gt("mp41")]):nt("ftyp",[gt("isom"),wF(uU),gt("isom"),UU.holdsAvc?gt("avc1"):[],gt("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:uU,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:uU,start:FU}=UU.writer.stopTrackingWrites();this.formatOptions.onFtyp(uU,FU)}this.ftypSize=UU.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const FU of this.output.tracks)if(void 0===FU.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(SU(this.writer),SU(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=ot(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const FU of this.output.tracks)FU.isVideoTrack()&&FU.metadata.decoderConfig?this.getVideoTrackData(FU,FU.metadata.primingPacket??null,{decoderConfig:FU.metadata.decoderConfig}):FU.isAudioTrack()&&FU.metadata.decoderConfig&&this.getAudioTrackData(FU,FU.metadata.primingPacket??null,{decoderConfig:FU.metadata.decoderConfig});UU()}allTracksAreKnown(){for(const UU of this.output.tracks)if(!UU.source._closed&&!this.trackDatas.some((uU=>uU.track===UU)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const UU=this.trackDatas.map((UU=>{if("video"===UU.type)return UU.info.decoderConfig.codec;if("audio"===UU.type)return UU.info.decoderConfig.codec;return{webvtt:"wvtt"}[UU.track.source._codec]}));return(UU=>{let uU=(UU.hasVideo?"video/":UU.hasAudio?"audio/":"application/")+(UU.isQuickTime?"quicktime":"mp4");UU.codecStrings.length>0&&(uU+=`; codecs="${[...new Set(UU.codecStrings)].join(", ")}"`);return uU})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((UU=>"video"===UU.type)),hasAudio:this.trackDatas.some((UU=>"audio"===UU.type)),codecStrings:UU})}getVideoTrackData(UU,uU,FU){const tU=this.trackDatas.find((uU=>uU.track===UU));if(tU)return tU;cF(FU,UU.source._codec),SU(FU),SU(FU.decoderConfig);const aU={...FU.decoderConfig};SU(void 0!==aU.codedWidth),SU(void 0!==aU.codedHeight);let gU=!1;if("avc"!==UU.source._codec||aU.description){if("hevc"===UU.source._codec&&!aU.description){if(!uU)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const UU=Mu(uU.data);if(!UU)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");aU.description=(UU=>{const uU=[];uU.push(UU.configurationVersion),uU.push((3&UU.generalProfileSpace)<<6|(1&UU.generalTierFlag)<<5|31&UU.generalProfileIdc),uU.push(UU.generalProfileCompatibilityFlags>>>24&255),uU.push(UU.generalProfileCompatibilityFlags>>>16&255),uU.push(UU.generalProfileCompatibilityFlags>>>8&255),uU.push(255&UU.generalProfileCompatibilityFlags),uU.push(...UU.generalConstraintIndicatorFlags),uU.push(255&UU.generalLevelIdc),uU.push(240|UU.minSpatialSegmentationIdc>>8&15),uU.push(255&UU.minSpatialSegmentationIdc),uU.push(252|3&UU.parallelismType),uU.push(252|3&UU.chromaFormatIdc),uU.push(248|7&UU.bitDepthLumaMinus8),uU.push(248|7&UU.bitDepthChromaMinus8),uU.push(UU.avgFrameRate>>8&255),uU.push(255&UU.avgFrameRate),uU.push((3&UU.constantFrameRate)<<6|(7&UU.numTemporalLayers)<<3|(1&UU.temporalIdNested)<<2|3&UU.lengthSizeMinusOne),uU.push(255&UU.arrays.length);for(const FU of UU.arrays){uU.push((1&FU.arrayCompleteness)<<7|63&FU.nalUnitType),uU.push(FU.nalUnits.length>>8&255),uU.push(255&FU.nalUnits.length);for(const UU of FU.nalUnits){uU.push(UU.length>>8&255),uU.push(255&UU.length);for(let FU=0;FU<UU.length;FU++)uU.push(UU[FU])}}return new Uint8Array(uU)})(UU),gU=!0}}else{if(!uU)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const UU=Qu(uU.data);if(!UU)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");aU.description=(UU=>{const uU=[];uU.push(UU.configurationVersion),uU.push(UU.avcProfileIndication),uU.push(UU.profileCompatibility),uU.push(UU.avcLevelIndication),uU.push(252|3&UU.lengthSizeMinusOne),uU.push(224|31&UU.sequenceParameterSets.length);for(const FU of UU.sequenceParameterSets){const UU=FU.byteLength;uU.push(UU>>8),uU.push(255&UU);for(let tU=0;tU<UU;tU++)uU.push(FU[tU])}uU.push(UU.pictureParameterSets.length);for(const FU of UU.pictureParameterSets){const UU=FU.byteLength;uU.push(UU>>8),uU.push(255&UU);for(let tU=0;tU<UU;tU++)uU.push(FU[tU])}if((100===UU.avcProfileIndication||110===UU.avcProfileIndication||122===UU.avcProfileIndication||144===UU.avcProfileIndication)&&null!==UU.chromaFormat){SU(null!==UU.bitDepthLumaMinus8),SU(null!==UU.bitDepthChromaMinus8),SU(null!==UU.sequenceParameterSetExt),uU.push(252|3&UU.chromaFormat),uU.push(248|7&UU.bitDepthLumaMinus8),uU.push(248|7&UU.bitDepthChromaMinus8),uU.push(UU.sequenceParameterSetExt.length);for(const FU of UU.sequenceParameterSetExt){const UU=FU.byteLength;uU.push(UU>>8),uU.push(255&UU);for(let tU=0;tU<UU;tU++)uU.push(FU[tU])}}return new Uint8Array(uU)})(UU),gU=!0}const pU=((UU,uU)=>{const FU=UU<0?-1:1;let tU=0,aU=1,gU=1,pU=0,nU=UU=Math.abs(UU);for(;;){const UU=Math.floor(nU),NU=UU*gU+tU,dU=UU*pU+aU;if(dU>uU)return{num:FU*gU,den:pU};if(tU=gU,aU=pU,gU=NU,pU=dU,nU=1/(nU-UU),!isFinite(nU))break}return{num:FU*gU,den:pU}})(1/(UU.metadata.frameRate??Ma),1e6).den,nU=aU.displayAspectWidth,NU=aU.displayAspectHeight,dU=void 0===nU||void 0===NU?{num:1,den:1}:Au({num:nU*aU.codedHeight,den:NU*aU.codedWidth}),AU="ap4h"===aU.codec||"ap4x"===aU.codec,oU={muxer:this,track:UU,type:"video",info:{width:aU.codedWidth,height:aU.codedHeight,pixelAspectRatio:dU,decoderConfig:aU,requiresAnnexBTransformation:gU,hasAlphaChannel:AU},timescale:pU,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:UU.source._nominalBitrate??UU.metadata.averageBitrate??0,maxBitrate:UU.source._nominalBitrate??UU.metadata.bitrate??0};return this.trackDatas.push(oU),this.trackDatas.sort(((UU,uU)=>UU.track.id-uU.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),oU}getAudioTrackData(UU,uU,FU){const tU=this.trackDatas.find((uU=>uU.track===UU));if(tU)return tU;JF(FU,UU.source._codec),SU(FU),SU(FU.decoderConfig);const aU={...FU.decoderConfig};let gU=!1;if("aac"===UU.source._codec&&!aU.description){if(!uU)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const UU=Ba(jF.tempFromBytes(uU.data));if(!UU)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const FU=bu[UU.samplingFrequencyIndex],tU=qu[UU.channelConfiguration];if(void 0===FU||void 0===tU)throw new Error("Invalid ADTS frame header.");aU.description=Cu({objectType:UU.objectType,outputSampleRate:FU,outputNumberOfChannels:tU}),gU=!0}if(!uU){if("ac3"===UU.source._codec||"eac3"===UU.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===UU.source._codec)throw new Error("DTS requires a priming packet.")}const pU={muxer:this,track:UU,type:"audio",info:{numberOfChannels:FU.decoderConfig.numberOfChannels,sampleRate:FU.decoderConfig.sampleRate,decoderConfig:aU,requiresPcmTransformation:!this.isFragmented&&WF.includes(UU.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:gU,primingPacket:uU},timescale:aU.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:UU.source._nominalBitrate??UU.metadata.averageBitrate??0,maxBitrate:UU.source._nominalBitrate??UU.metadata.bitrate??0};return this.trackDatas.push(pU),this.trackDatas.sort(((UU,uU)=>UU.track.id-uU.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),pU}getSubtitleTrackData(UU,uU){const FU=this.trackDatas.find((uU=>uU.track===UU));if(FU)return FU;SF(uU),SU(uU),SU(uU.config);const tU={muxer:this,track:UU,type:"subtitle",info:{config:uU.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:UU.source._nominalBitrate??UU.metadata.averageBitrate??0,maxBitrate:UU.source._nominalBitrate??UU.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(tU),this.trackDatas.sort(((UU,uU)=>UU.track.id-uU.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),tU}async addEncodedVideoPacket(UU,uU,FU){const tU=await this.mutex.acquire();try{const tU=this.getVideoTrackData(UU,uU,FU);let aU=uU.data;if(tU.info.requiresAnnexBTransformation){const UU=[...Ju(aU)].map((UU=>aU.subarray(UU.offset,UU.offset+UU.length)));if(0===UU.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");aU=ju(UU,4)}this.validateTimestamp(tU.track,uU.timestamp,"key"===uU.type);const gU=this.createSampleForTrack(tU,aU,uU.timestamp,uU.duration,uU.type);await this.registerSample(tU,gU)}finally{tU()}}async addEncodedAudioPacket(UU,uU,FU){const tU=await this.mutex.acquire();try{const tU=this.getAudioTrackData(UU,uU,FU);let aU=uU.data;if(tU.info.requiresAdtsStripping){const UU=Ba(jF.tempFromBytes(aU));if(!UU)throw new Error("Expected ADTS frame, didn\'t get one.");const uU=null===UU.crcCheck?7:9;aU=aU.subarray(uU)}this.validateTimestamp(tU.track,uU.timestamp,"key"===uU.type);let gU=uU.timestamp,pU=uU.duration;if(tU.info.requiresPcmTransformation){const UU=iF(tU.info.decoderConfig.codec).sampleSize*tU.info.numberOfChannels;if(pU=aU.byteLength/UU/tU.info.sampleRate,null!==tU.info.expectedNextPcmPacketTimestamp){const UU=gU-tU.info.expectedNextPcmPacketTimestamp;if(UU<.01)gU=tU.info.expectedNextPcmPacketTimestamp;else{const uU=await this.padWithSilence(tU,tU.info.expectedNextPcmPacketTimestamp,UU);gU=tU.info.expectedNextPcmPacketTimestamp+uU}}tU.info.expectedNextPcmPacketTimestamp=gU+pU}const nU=this.createSampleForTrack(tU,aU,gU,pU,uU.type);await this.registerSample(tU,nU)}finally{tU()}}async padWithSilence(UU,uU,FU){const tU=Ra(FU,UU.timescale);if(FU=tU/UU.timescale,tU>0){const{sampleSize:aU,silentValue:gU}=iF(UU.info.decoderConfig.codec),pU=tU*UU.info.numberOfChannels,nU=new Uint8Array(aU*pU).fill(gU),NU=this.createSampleForTrack(UU,new Uint8Array(nU.buffer),uU,FU,"key");await this.registerSample(UU,NU)}return FU}async addSubtitleCue(UU,uU,FU){const tU=await this.mutex.acquire();try{const tU=this.getSubtitleTrackData(UU,FU);this.validateTimestamp(tU.track,uU.timestamp,!0),"webvtt"===UU.source._codec&&(tU.cueQueue.push(uU),await this.processWebVTTCues(tU,uU.timestamp))}finally{tU()}}async processWebVTTCues(UU,uU){for(;UU.cueQueue.length>0;){UU.lastCueEndTimestamp??=Math.min(0,UU.cueQueue[0].timestamp);const FU=new Set([]);for(const NU of UU.cueQueue)SU(NU.timestamp<=uU),SU(UU.lastCueEndTimestamp<=NU.timestamp+NU.duration),FU.add(Math.max(NU.timestamp,UU.lastCueEndTimestamp)),FU.add(NU.timestamp+NU.duration);const tU=[...FU].sort(((UU,uU)=>UU-uU)),aU=tU[0],gU=tU[1]??aU;if(uU<gU)break;if(UU.lastCueEndTimestamp<aU){this.auxWriter.seek(0);const uU=Wa();this.auxBoxWriter.writeBox(uU);const FU=this.auxTarget._getSlice(0,this.auxWriter.getPos()),tU=this.createSampleForTrack(UU,FU,UU.lastCueEndTimestamp,aU-UU.lastCueEndTimestamp,"key");await this.registerSample(UU,tU),UU.lastCueEndTimestamp=aU}this.auxWriter.seek(0);for(let uU=0;uU<UU.cueQueue.length;uU++){const FU=UU.cueQueue[uU];if(FU.timestamp>=gU)break;MF.lastIndex=0;const tU=MF.test(FU.text),pU=FU.timestamp+FU.duration;let nU=UU.cueToSourceId.get(FU);if(void 0===nU&&gU<pU&&(nU=UU.nextSourceId++,UU.cueToSourceId.set(FU,nU)),FU.notes){const UU=xa(FU.notes);this.auxBoxWriter.writeBox(UU)}const NU=Ka(FU.text,tU?aU:null,FU.identifier??null,FU.settings??null,nU??null);this.auxBoxWriter.writeBox(NU),pU===gU&&UU.cueQueue.splice(uU--,1)}const pU=this.auxTarget._getSlice(0,this.auxWriter.getPos()),nU=this.createSampleForTrack(UU,pU,aU,gU-aU,"key");await this.registerSample(UU,nU),UU.lastCueEndTimestamp=gU}}createSampleForTrack(UU,uU,FU,tU,aU){return{timestamp:FU,decodeTimestamp:FU,duration:tU,data:uU,size:uU.byteLength,type:aU,timescaleUnitsToNextSample:Ra(tU,UU.timescale)}}processTimestamps(UU,uU){if(0===UU.timestampProcessingQueue.length)return;if("audio"===UU.type&&UU.info.requiresPcmTransformation){SU(!this.isFragmented),UU.startTimestampOffset??=UU.timestampProcessingQueue[0].timestamp;let uU=0;for(let FU=0;FU<UU.timestampProcessingQueue.length;FU++){const tU=UU.timestampProcessingQueue[FU];uU+=Ra(tU.duration,UU.timescale)}if(0===UU.timeToSampleTable.length)UU.timeToSampleTable.push({sampleCount:uU,sampleDelta:1});else{kU(UU.timeToSampleTable).sampleCount+=uU}return void(UU.timestampProcessingQueue.length=0)}const FU=UU.timestampProcessingQueue.map((UU=>UU.timestamp)).sort(((UU,uU)=>UU-uU));this.isFragmented?UU.startTimestampOffset??=Math.min(FU[0],0):UU.startTimestampOffset??=FU[0];for(let tU=0;tU<UU.timestampProcessingQueue.length;tU++){const uU=UU.timestampProcessingQueue[tU];uU.decodeTimestamp=FU[tU];const aU=Ra(uU.timestamp-uU.decodeTimestamp,UU.timescale),gU=Ra(uU.duration,UU.timescale);if(null!==UU.lastTimescaleUnits){SU(UU.lastSample);const FU=Ra(uU.decodeTimestamp,UU.timescale,!1),tU=Math.round(FU-UU.lastTimescaleUnits);if(SU(tU>=0),UU.lastTimescaleUnits+=tU,UU.lastSample.timescaleUnitsToNextSample=tU,!this.isFragmented){let uU=kU(UU.timeToSampleTable);if(SU(uU),1===uU.sampleCount){uU.sampleDelta=tU;const FU=UU.timeToSampleTable[UU.timeToSampleTable.length-2];FU&&FU.sampleDelta===tU&&(FU.sampleCount++,UU.timeToSampleTable.pop(),uU=FU)}else uU.sampleDelta!==tU&&(uU.sampleCount--,UU.timeToSampleTable.push(uU={sampleCount:1,sampleDelta:tU}));uU.sampleDelta===gU?uU.sampleCount++:UU.timeToSampleTable.push({sampleCount:1,sampleDelta:gU});const FU=kU(UU.compositionTimeOffsetTable);SU(FU),FU.sampleCompositionTimeOffset===aU?FU.sampleCount++:UU.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:aU})}}else UU.lastTimescaleUnits=Ra(uU.decodeTimestamp,UU.timescale,!1),this.isFragmented||(UU.timeToSampleTable.push({sampleCount:1,sampleDelta:gU}),UU.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:aU}));UU.lastSample=uU}if(UU.timestampProcessingQueue.length=0,SU(UU.lastSample),SU(null!==UU.lastTimescaleUnits),void 0!==uU&&0===UU.lastSample.timescaleUnitsToNextSample){SU("key"===uU.type);const FU=Ra(uU.timestamp,UU.timescale,!1),tU=Math.round(FU-UU.lastTimescaleUnits);UU.lastSample.timescaleUnitsToNextSample=tU}}async registerSample(UU,uU){"key"===uU.type&&this.processTimestamps(UU,uU),UU.timestampProcessingQueue.push(uU),this.isFragmented?(UU.sampleQueue.push(uU),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(UU,uU):await this.addSampleToTrack(UU,uU)}async addSampleToTrack(UU,uU){if(!this.isFragmented&&(UU.samples.push(uU),"reserve"===this.fastStart)){const uU=UU.track.metadata.maximumPacketCount;if(SU(void 0!==uU),UU.samples.length>uU)throw new Error(`Track #${UU.track.id} has already reached the maximum packet count (${uU}). Either add less packets or increase the maximum packet count.`)}let FU=!1;if(UU.currentChunk){UU.currentChunk.startTimestamp=Math.min(UU.currentChunk.startTimestamp,uU.timestamp);const tU=uU.timestamp-UU.currentChunk.startTimestamp;if(this.isFragmented){const aU=this.trackDatas.every((FU=>{if(UU===FU)return"key"===uU.type;const tU=FU.sampleQueue[0];return tU?"key"===tU.type:FU.closed}));tU>=this.minimumFragmentDuration&&aU&&uU.timestamp>this.maxWrittenTimestamp&&(FU=!0,await this.finalizeFragment())}else FU=tU>=.5}else FU=!0;FU&&(UU.currentChunk&&await this.finalizeCurrentChunk(UU),UU.currentChunk={startTimestamp:uU.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),SU(UU.currentChunk),UU.currentChunk.samples.push(uU),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,uU.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,uU.timestamp+uU.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,uU.timestamp))}async finalizeCurrentChunk(UU){if(SU(!this.isFragmented),SU(this.writer),!UU.currentChunk)return;UU.finalizedChunks.push(UU.currentChunk),this.finalizedChunks.push(UU.currentChunk);let uU=UU.currentChunk.samples.length;if("audio"===UU.type&&UU.info.requiresPcmTransformation&&(uU=UU.currentChunk.samples.reduce(((uU,FU)=>uU+Ra(FU.duration,UU.timescale)),0)),0!==UU.compactlyCodedChunkTable.length&&kU(UU.compactlyCodedChunkTable).samplesPerChunk===uU||UU.compactlyCodedChunkTable.push({firstChunk:UU.finalizedChunks.length,samplesPerChunk:uU}),"in-memory"!==this.fastStart){UU.currentChunk.offset=this.writer.getPos();for(const uU of UU.currentChunk.samples)SU(uU.data),this.writer.write(uU.data),uU.data=null;await this.writer.flush()}else UU.currentChunk.offset=0}async interleaveSamples(){let UU=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(SU(this.isFragmented),UU||this.allTracksAreKnown())UU:for(;;){let uU=null,FU=1/0;for(const aU of this.trackDatas){if(!UU&&0===aU.sampleQueue.length&&!aU.closed)break UU;aU.sampleQueue.length>0&&aU.sampleQueue[0].timestamp<FU&&(uU=aU,FU=aU.sampleQueue[0].timestamp)}if(!uU)break;const tU=uU.sampleQueue.shift();await this.addSampleToTrack(uU,tU)}}async finalizeFragment(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(SU(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const UU=this.initBoxWriter??this.boxWriter;SU(UU),this.formatOptions.onMoov&&UU.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const uU=Wt(this);if(UU.writeBox(uU),this.formatOptions.onMoov){const{data:uU,start:FU}=UU.writer.stopTrackingWrites();this.formatOptions.onMoov(uU,FU)}if(this.isCmaf){SU(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new RF(this.writer);const UU=this.boxWriter.measureBox(dt()),uU=this.boxWriter.measureBox(At(this,0));this.segmentHeaderSize=UU+uU,this.writer.seek(this.segmentHeaderSize)}}SU(this.writer),SU(this.boxWriter);const uU=this.trackDatas.filter((UU=>UU.currentChunk));if(0===uU.length)return void(UU&&await this.writer.flush());const FU=this.nextFragmentNumber++,tU=ta(FU,uU),aU=this.writer.getPos(),gU=aU+this.boxWriter.measureBox(tU);let pU=gU+8,nU=1/0;for(let WU=0;WU<uU.length;WU++){const UU=uU[WU];SU(UU.currentChunk),SU(null!==UU.startTimestampOffset),UU.currentChunk.offset=pU,UU.currentChunk.moofOffset=aU,UU.currentChunk.trafIndex=WU,UU.currentChunk.startTimestamp-=UU.startTimestampOffset;for(const uU of UU.currentChunk.samples)pU+=uU.size,uU.timestamp-=UU.startTimestampOffset,uU.decodeTimestamp-=UU.startTimestampOffset;nU=Math.min(nU,UU.currentChunk.startTimestamp)}const NU=pU-gU,dU=NU>=2**32;if(dU)for(const WU of uU)WU.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const AU=ta(FU,uU);if(this.boxWriter.writeBox(AU),this.formatOptions.onMoof){const{data:UU,start:uU}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(UU,uU,nU)}SU(this.writer.getPos()===gU),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const oU=ot(dU);oU.size=NU,this.boxWriter.writeBox(oU),this.writer.seek(gU+(dU?16:8));for(const WU of uU)for(const UU of WU.currentChunk.samples)this.writer.write(UU.data),UU.data=null;if(this.formatOptions.onMdat){const{data:UU,start:uU}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(UU,uU)}for(const WU of uU)WU.finalizedChunks.push(WU.currentChunk),this.finalizedChunks.push(WU.currentChunk),WU.currentChunk=null;UU&&await this.writer.flush()}async registerSampleFastStartReserve(UU,uU){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(UU,uU)):UU.sampleQueue.push(uU)}async createFastStartReserveMdat(){SU(this.writer),SU(this.boxWriter),this.ensureOneEnabledTrack();const UU=Wt(this),uU=this.boxWriter.measureBox(UU)+this.computeSampleTableSizeUpperBound()+4096;SU(null!==this.ftypSize),this.writer.seek(this.ftypSize+uU),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=ot(!0),this.boxWriter.writeBox(this.mdat);for(const FU of this.trackDatas){for(const UU of FU.sampleQueue)await this.addSampleToTrack(FU,UU);FU.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){SU("reserve"===this.fastStart);let UU=0;for(const uU of this.trackDatas){const FU=uU.track.metadata.maximumPacketCount;SU(void 0!==FU),UU+=8*Math.ceil(2/3*FU),UU+=4*FU,UU+=8*Math.ceil(2/3*FU),UU+=12*Math.ceil(2/3*FU),UU+=4*FU,UU+=8*FU}return UU}async onTrackClose(UU){const uU=await this.mutex.acquire(),FU=this.trackDatas.find((uU=>uU.track===UU));FU&&(FU.closed=!0,"subtitle"===FU.type&&"webvtt"===UU.source._codec&&await this.processWebVTTCues(FU,1/0),this.processTimestamps(FU)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),uU()}ensureOneEnabledTrack(){for(const UU of["video","audio","subtitle"]){const uU=this.trackDatas.filter((uU=>uU.type===UU));if(0===uU.length)continue;if(!uU.some((UU=>!1!==UU.track.metadata.disposition?.default))){const UU=uU[0];UU.track.metadata.disposition={...UU.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){SU(this.isFragmented);const UU=await this.mutex.acquire();try{for(const UU of this.trackDatas)"subtitle"===UU.type&&"webvtt"===UU.track.source._codec&&await this.processWebVTTCues(UU,1/0),this.processTimestamps(UU);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{UU()}}async finalize(){const UU=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const FU of this.trackDatas)FU.closed=!0,"subtitle"===FU.type&&"webvtt"===FU.track.source._codec&&await this.processWebVTTCues(FU,1/0),this.processTimestamps(FU);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const FU of this.trackDatas){await this.finalizeCurrentChunk(FU);const UU=fa(FU);if(UU>0){let uU=0;for(const UU of FU.samples)uU+=UU.size;FU.avgBitrate=Math.round(8*uU/UU)}else FU.avgBitrate=0;let uU=0,tU=0,aU=0;for(let gU=0;gU<FU.samples.length;gU++){const UU=FU.samples[gU];for(tU+=UU.size;UU.decodeTimestamp-FU.samples[uU].decodeTimestamp>=1;)tU-=FU.samples[uU].size,uU++;aU=Math.max(aU,tU)}if(FU.maxBitrate=8*aU,null!==FU.startTimestampOffset)for(let gU=0;gU<FU.samples.length;gU++){const UU=FU.samples[gU];UU.timestamp-=FU.startTimestampOffset,UU.decodeTimestamp-=FU.startTimestampOffset}}if(SU(this.writer),SU(this.boxWriter),"in-memory"===this.fastStart){let UU;this.mdat=ot(!1);for(let FU=0;FU<2;FU++){const uU=Wt(this),FU=this.boxWriter.measureBox(uU);UU=this.boxWriter.measureBox(this.mdat);let tU=this.writer.getPos()+FU+UU;for(const aU of this.finalizedChunks){aU.offset=tU;for(const{data:uU}of aU.samples)SU(uU),tU+=uU.byteLength,UU+=uU.byteLength}if(tU<2**32)break;UU>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const uU=Wt(this);if(this.boxWriter.writeBox(uU),this.formatOptions.onMoov){const{data:UU,start:uU}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(UU,uU)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=UU,this.boxWriter.writeBox(this.mdat);for(const FU of this.finalizedChunks)for(const UU of FU.samples)SU(UU.data),this.writer.write(UU.data),UU.data=null;if(this.formatOptions.onMdat){const{data:UU,start:uU}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(UU,uU)}}else if(this.isFragmented)if(this.isCmaf){const UU=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(dt()),this.boxWriter.writeBox(At(this,UU))}else{const UU=this.writer.getPos(),FU=(uU=this.trackDatas,nt("mfra",void 0,[...uU.map(Aa),oa()]));this.boxWriter.writeBox(FU);const tU=this.writer.getPos()-UU;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(tU)}else{SU(this.mdat);const UU=this.boxWriter.offsets.get(this.mdat);SU(void 0!==UU);const uU=this.writer.getPos()-UU;if(this.mdat.size=uU,this.mdat.largeSize=uU>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:UU,start:uU}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(UU,uU)}const FU=Wt(this);if("reserve"===this.fastStart){SU(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(FU);const UU=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:UU})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(FU);if(this.formatOptions.onMoov){const{data:UU,start:uU}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(UU,uU)}}var uU;UU()}}var Oa;!function(UU){UU[UU.EBML=440786851]="EBML",UU[UU.EBMLVersion=17030]="EBMLVersion",UU[UU.EBMLReadVersion=17143]="EBMLReadVersion",UU[UU.EBMLMaxIDLength=17138]="EBMLMaxIDLength",UU[UU.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",UU[UU.DocType=17026]="DocType",UU[UU.DocTypeVersion=17031]="DocTypeVersion",UU[UU.DocTypeReadVersion=17029]="DocTypeReadVersion",UU[UU.Void=236]="Void",UU[UU.Segment=408125543]="Segment",UU[UU.SeekHead=290298740]="SeekHead",UU[UU.Seek=19899]="Seek",UU[UU.SeekID=21419]="SeekID",UU[UU.SeekPosition=21420]="SeekPosition",UU[UU.Duration=17545]="Duration",UU[UU.Info=357149030]="Info",UU[UU.TimestampScale=2807729]="TimestampScale",UU[UU.MuxingApp=19840]="MuxingApp",UU[UU.WritingApp=22337]="WritingApp",UU[UU.Tracks=374648427]="Tracks",UU[UU.TrackEntry=174]="TrackEntry",UU[UU.TrackNumber=215]="TrackNumber",UU[UU.TrackUID=29637]="TrackUID",UU[UU.TrackType=131]="TrackType",UU[UU.FlagEnabled=185]="FlagEnabled",UU[UU.FlagDefault=136]="FlagDefault",UU[UU.FlagForced=21930]="FlagForced",UU[UU.FlagOriginal=21934]="FlagOriginal",UU[UU.FlagHearingImpaired=21931]="FlagHearingImpaired",UU[UU.FlagVisualImpaired=21932]="FlagVisualImpaired",UU[UU.FlagCommentary=21935]="FlagCommentary",UU[UU.FlagLacing=156]="FlagLacing",UU[UU.Name=21358]="Name",UU[UU.Language=2274716]="Language",UU[UU.LanguageBCP47=2274717]="LanguageBCP47",UU[UU.CodecID=134]="CodecID",UU[UU.CodecPrivate=25506]="CodecPrivate",UU[UU.CodecDelay=22186]="CodecDelay",UU[UU.SeekPreRoll=22203]="SeekPreRoll",UU[UU.DefaultDuration=2352003]="DefaultDuration",UU[UU.Video=224]="Video",UU[UU.PixelWidth=176]="PixelWidth",UU[UU.PixelHeight=186]="PixelHeight",UU[UU.DisplayWidth=21680]="DisplayWidth",UU[UU.DisplayHeight=21690]="DisplayHeight",UU[UU.DisplayUnit=21682]="DisplayUnit",UU[UU.AlphaMode=21440]="AlphaMode",UU[UU.Audio=225]="Audio",UU[UU.SamplingFrequency=181]="SamplingFrequency",UU[UU.Channels=159]="Channels",UU[UU.BitDepth=25188]="BitDepth",UU[UU.SimpleBlock=163]="SimpleBlock",UU[UU.BlockGroup=160]="BlockGroup",UU[UU.Block=161]="Block",UU[UU.BlockAdditions=30113]="BlockAdditions",UU[UU.BlockMore=166]="BlockMore",UU[UU.BlockAdditional=165]="BlockAdditional",UU[UU.BlockAddID=238]="BlockAddID",UU[UU.BlockDuration=155]="BlockDuration",UU[UU.ReferenceBlock=251]="ReferenceBlock",UU[UU.Cluster=524531317]="Cluster",UU[UU.Timestamp=231]="Timestamp",UU[UU.Cues=475249515]="Cues",UU[UU.CuePoint=187]="CuePoint",UU[UU.CueTime=179]="CueTime",UU[UU.CueTrackPositions=183]="CueTrackPositions",UU[UU.CueTrack=247]="CueTrack",UU[UU.CueClusterPosition=241]="CueClusterPosition",UU[UU.Colour=21936]="Colour",UU[UU.MatrixCoefficients=21937]="MatrixCoefficients",UU[UU.TransferCharacteristics=21946]="TransferCharacteristics",UU[UU.Primaries=21947]="Primaries",UU[UU.Range=21945]="Range",UU[UU.Projection=30320]="Projection",UU[UU.ProjectionType=30321]="ProjectionType",UU[UU.ProjectionPoseYaw=30323]="ProjectionPoseYaw",UU[UU.ProjectionPosePitch=30324]="ProjectionPosePitch",UU[UU.ProjectionPoseRoll=30325]="ProjectionPoseRoll",UU[UU.Attachments=423732329]="Attachments",UU[UU.AttachedFile=24999]="AttachedFile",UU[UU.FileDescription=18046]="FileDescription",UU[UU.FileName=18030]="FileName",UU[UU.FileMediaType=18016]="FileMediaType",UU[UU.FileData=18012]="FileData",UU[UU.FileUID=18094]="FileUID",UU[UU.Chapters=272869232]="Chapters",UU[UU.Tags=307544935]="Tags",UU[UU.Tag=29555]="Tag",UU[UU.Targets=25536]="Targets",UU[UU.TargetTypeValue=26826]="TargetTypeValue",UU[UU.TargetType=25546]="TargetType",UU[UU.TagTrackUID=25541]="TagTrackUID",UU[UU.TagEditionUID=25545]="TagEditionUID",UU[UU.TagChapterUID=25540]="TagChapterUID",UU[UU.TagAttachmentUID=25542]="TagAttachmentUID",UU[UU.SimpleTag=26568]="SimpleTag",UU[UU.TagName=17827]="TagName",UU[UU.TagLanguage=17530]="TagLanguage",UU[UU.TagString=17543]="TagString",UU[UU.TagBinary=17541]="TagBinary",UU[UU.ContentEncodings=28032]="ContentEncodings",UU[UU.ContentEncoding=25152]="ContentEncoding",UU[UU.ContentEncodingOrder=20529]="ContentEncodingOrder",UU[UU.ContentEncodingScope=20530]="ContentEncodingScope",UU[UU.ContentCompression=20532]="ContentCompression",UU[UU.ContentCompAlgo=16980]="ContentCompAlgo",UU[UU.ContentCompSettings=16981]="ContentCompSettings",UU[UU.ContentEncryption=20533]="ContentEncryption"}(Oa||(Oa={}));Oa.EBML,Oa.Segment,Oa.SeekHead,Oa.Info,Oa.Cluster,Oa.Tracks,Oa.Cues,Oa.Attachments,Oa.Chapters,Oa.Tags;const Ta=new Uint32Array(256);for(let Zg=0;Zg<256;Zg++){let UU=Zg<<24;for(let uU=0;uU<8;uU++)UU=2147483648&UU?UU<<1^79764919:UU<<1;Ta[Zg]=UU>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const Ha=new Uint32Array(256);for(let Zg=0;Zg<256;Zg++){let UU=Zg<<24;for(let uU=0;uU<8;uU++)UU=2147483648&UU?UU<<1^79764919:UU<<1;Ha[Zg]=UU>>>0&4294967295}const ma=UU=>{let uU=4294967295;for(let FU=0;FU<UU.length;FU++){const tU=UU[FU];uU=(uU<<8^Ha[uU>>>24^tU])>>>0}return uU},wa=new Uint8Array(16);{const UU=fU(wa);wa[0]=0,UU.setUint16(1,45069,!1),UU.setUint16(3,1,!1),wa[5]=193,wa[6]=0,wa[7]=0,UU.setUint16(8,1,!1),UU.setUint16(10,61440,!1),UU.setUint32(12,ma(wa.subarray(0,12)),!1)}const Ya=new Uint8Array(0);class Va{constructor(UU,uU,FU,tU){let aU=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,gU=arguments.length>5?arguments[5]:void 0,pU=arguments.length>6?arguments[6]:void 0;if(this.data=UU,this.type=uU,this.timestamp=FU,this.duration=tU,this.sequenceNumber=aU,UU===Ya&&void 0===gU)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===gU&&(gU=UU.byteLength),!(UU instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==uU&&"delta"!==uU)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(FU))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(tU)||tU<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(aU))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(gU)||gU<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==pU&&("object"!==typeof pU||!pU))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==pU?.alpha&&!(pU.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==pU?.alphaByteLength&&(!Number.isInteger(pU.alphaByteLength)||pU.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=gU,this.sideData=pU??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Ya}get microsecondTimestamp(){return Math.trunc(gu*this.timestamp)}get microsecondDuration(){return Math.trunc(gu*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:UU,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(UU,uU){if(!(UU instanceof EncodedVideoChunk||UU instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const FU=new Uint8Array(UU.byteLength);return UU.copyTo(FU),new Va(FU,UU.type,UU.timestamp/1e6,(UU.duration??0)/1e6,void 0,void 0,uU)}clone(UU){if(void 0!==UU&&("object"!==typeof UU||null===UU))throw new TypeError("options, when provided, must be an object.");if(void 0!==UU?.data&&!(UU.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==UU?.type&&"key"!==UU.type&&"delta"!==UU.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==UU?.timestamp&&!Number.isFinite(UU.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==UU?.duration&&!Number.isFinite(UU.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==UU?.sequenceNumber&&!Number.isFinite(UU.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==UU?.sideData&&("object"!==typeof UU.sideData||null===UU.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new Va(UU?.data??this.data,UU?.type??this.type,UU?.timestamp??this.timestamp,UU?.duration??this.duration,UU?.sequenceNumber??this.sequenceNumber,this.byteLength,UU?.sideData??this.sideData)}}var Da;!function(UU){UU[UU.PCM=1]="PCM",UU[UU.IEEE_FLOAT=3]="IEEE_FLOAT",UU[UU.ALAW=6]="ALAW",UU[UU.MULAW=7]="MULAW",UU[UU.EXTENSIBLE=65534]="EXTENSIBLE"}(Da||(Da={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let Ug=-1/0,ug=-1/0,Fg=null;"undefined"!==typeof FinalizationRegistry&&(Fg=new FinalizationRegistry((UU=>{const uU=performance.now();"video"===UU.type?(uU-Ug>=1e3&&(Pu._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),Ug=uU),"undefined"!==typeof VideoFrame&&UU.data instanceof VideoFrame&&UU.data.close()):(uU-ug>=1e3&&(Pu._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),ug=uU),"undefined"!==typeof AudioData&&UU.data instanceof AudioData&&UU.data.close())})));const tg=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(tg);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class ag{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(UU){}close(){if(this._closingPromise)return;const UU=this._connectedTrack;if(!UU)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===UU.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==UU.output.state&&"finalized"!==UU.output.state&&UU.output._muxer.onTrackClose(UU)})()}async _flushOrWaitForOngoingClose(UU){return this._closingPromise??=(async()=>{await this._flushAndClose(UU),this._closed=!0})()}}class gg extends ag{constructor(UU){if(super(),!oF.includes(UU))throw new TypeError(`Invalid video codec \'${UU}\'. Must be one of: ${oF.join(", ")}.`);this._codec=UU}}const pg=(UU,uU)=>{if(UU.metadata.hasOnlyKeyPackets&&"key"!==uU.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class ng extends gg{constructor(UU){super(UU)}add(UU,uU){if(!(UU instanceof Va))throw new TypeError("packet must be an EncodedPacket.");if(UU.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==uU&&(!uU||"object"!==typeof uU))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),pg(this._connectedTrack,UU),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,UU,uU)}}class Ng extends ag{constructor(UU){if(super(),!xF.includes(UU))throw new TypeError(`Invalid audio codec \'${UU}\'. Must be one of: ${xF.join(", ")}.`);this._codec=UU}}class dg extends ag{constructor(UU){if(super(),!LF.includes(UU))throw new TypeError(`Invalid subtitle codec \'${UU}\'. Must be one of: ${LF.join(", ")}.`);this._codec=UU}}class Ag{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((UU=>oF.includes(UU)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((UU=>xF.includes(UU)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((UU=>LF.includes(UU)))}_codecUnsupportedHint(UU){return""}_isFragmentedIsobmff(){return!1}}class og extends Ag{constructor(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!UU||"object"!==typeof UU)throw new TypeError("options must be an object.");if(void 0!==UU.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(UU.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==UU.minimumFragmentDuration&&(!du(UU.minimumFragmentDuration)||UU.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==UU.onFtyp&&"function"!==typeof UU.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==UU.onMoov&&"function"!==typeof UU.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==UU.onMdat&&"function"!==typeof UU.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==UU.onMoof&&"function"!==typeof UU.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==UU.metadataFormat&&!["mdir","mdta","udta","auto"].includes(UU.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=UU}getSupportedTrackCounts(){const UU=2**32-1;return{video:{min:0,max:UU},audio:{min:0,max:UU},subtitle:{min:0,max:UU},total:{min:0,max:UU}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(UU){return new la(UU,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Wg extends og{constructor(UU){super(UU)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...oF,...KF,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...LF]}_codecUnsupportedHint(UU){return(new xg).getSupportedCodecs().includes(UU)?" Switching to MOV will grant support for this codec.":""}}class Kg extends og{constructor(UU){super(UU)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...oF,...KF,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...LF]}}class xg extends og{constructor(UU){super(UU)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...oF,...xF]}_codecUnsupportedHint(UU){return(new Wg).getSupportedCodecs().includes(UU)?" Switching to MP4 will grant support for this codec.":""}}const Lg=["video","audio","subtitle"];class eg{constructor(UU,uU,FU,tU,aU){this.id=UU,this.output=uU,this.type=FU,this.source=tU,this.metadata=aU}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(UU){if(!(UU instanceof eg))throw new TypeError("other must be an OutputTrack.");if(this===UU)return!1;const uU=ou(this.metadata.group),FU=ou(UU.metadata.group);for(const tU of uU){if(this.type!==UU.type&&FU.some((UU=>tU===UU)))return!0;if(FU.some((UU=>tU._pairedGroups.has(UU))))return!0}return!1}}class bg extends eg{constructor(UU,uU,FU,tU){super(UU,uU,"video",FU,tU)}}class qg extends eg{constructor(UU,uU,FU,tU){super(UU,uU,"audio",FU,tU)}}class Cg extends eg{constructor(UU,uU,FU,tU){super(UU,uU,"subtitle",FU,tU)}}class vg{constructor(){this._pairedGroups=new Set}pairWith(UU){if(!(UU instanceof vg))throw new TypeError("other must be an OutputTrackGroup.");if(this===UU)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(UU),UU._pairedGroups.add(this)}}const ig=UU=>{if(!UU||"object"!==typeof UU)throw new TypeError("metadata must be an object.");if(void 0!==UU.languageCode&&(uU=UU.languageCode,!au.test(uU)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var uU;if(void 0!==UU.name&&"string"!==typeof UU.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==UU.disposition&&(UU=>{if(!UU||"object"!==typeof UU)throw new TypeError("disposition must be an object.");if(void 0!==UU.default&&"boolean"!==typeof UU.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==UU.primary&&"boolean"!==typeof UU.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==UU.forced&&"boolean"!==typeof UU.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==UU.original&&"boolean"!==typeof UU.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==UU.commentary&&"boolean"!==typeof UU.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==UU.hearingImpaired&&"boolean"!==typeof UU.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==UU.visuallyImpaired&&"boolean"!==typeof UU.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(UU.disposition),void 0!==UU.maximumPacketCount&&(!Number.isInteger(UU.maximumPacketCount)||UU.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==UU.bitrate&&(!Number.isFinite(UU.bitrate)||UU.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==UU.averageBitrate&&(!Number.isFinite(UU.averageBitrate)||UU.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==UU.group&&!(UU.group instanceof vg)&&(!Array.isArray(UU.group)||UU.group.some((UU=>!(UU instanceof vg)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class sg extends Wu{get target(){const UU="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(UU);const uU=this._getRootTarget();if(nu(uU))throw new TypeError(UU);return uU}constructor(UU){if(super(),this.state="pending",this.defaultTrackGroup=new vg,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new VU,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!UU||"object"!==typeof UU)throw new TypeError("options must be an object.");if(!(UU.format instanceof Ag))throw new TypeError("options.format must be an OutputFormat.");if(!(UU.target instanceof Sa||UU.target instanceof ka))throw new TypeError("options.target must be a Target or a PathedTarget.");if(UU.target instanceof Sa&&this._rememberTarget(UU.target),void 0!==UU.initTarget&&!(UU.initTarget instanceof Sa)&&"function"!==typeof UU.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==UU.onFinalize&&"function"!==typeof UU.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=UU.format,this.Mo=UU.target,this._onFinalize=UU.onFinalize??null,this._initTarget=UU.initTarget??null,this._initTarget instanceof Sa&&this._rememberTarget(this._initTarget),this._muxer=UU.format._createMuxer(this)}_getTargetValidated(UU){SU(this.Mo instanceof ka);const uU=this.Mo.getTarget(UU),FU=UU=>{if(!(UU instanceof Sa))throw new TypeError("getTarget must return a Target.");return UU};return nu(uU)?uU.then(FU):FU(uU)}async _getTarget(UU){SU(this.Mo instanceof ka);const uU=await this._getTargetValidated(UU);return this._emit("target",{target:uU,request:UU,isRoot:UU.isRoot}),"canceled"===this.state?await uU._close():this._rememberTarget(uU),uU}_rememberTarget(UU){this._unfinalizedTargets.add(UU),UU.on("finalized",(()=>this._unfinalizedTargets.delete(UU)),{once:!0})}async _getInitTarget(){if(SU(null!==this._initTarget),this._initTarget instanceof Sa)return this._initTarget;const UU=await this._initTarget();return"canceled"===this.state?await UU._close():this._rememberTarget(UU),UU}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Mo instanceof Sa)return this._emit("target",{target:this.Mo,request:null,isRoot:!0}),this._rootTarget=this.Mo,this.Mo;const UU={path:this.Mo.rootPath,isRoot:!0,mimeType:this.format.mimeType},uU=this._getTargetValidated(UU),FU=uU=>("canceled"===this.state?uU._close():this._rememberTarget(uU),this._emit("target",{target:uU,request:UU,isRoot:!0}),this._rootTarget=uU,uU);return nu(uU)?this._rootTargetPromise=uU.then(FU):FU(uU)}_getRootWriter(UU){return this._rootWriterPromise??=(async()=>{const uU=await this._getRootTarget(),FU=new Ja(uU,"boolean"===typeof UU?UU:UU(uU));return FU.start(),FU})()}addVideoTrack(UU){let uU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(UU instanceof gg))throw new TypeError("source must be a VideoSource.");if(ig(uU),void 0!==uU.rotation&&![0,90,180,270].includes(uU.rotation))throw new TypeError(`Invalid video rotation: ${uU.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==uU.flip&&"boolean"!==typeof uU.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==uU.transformationMatrix&&(!Array.isArray(uU.transformationMatrix)||9!==uU.transformationMatrix.length||!uU.transformationMatrix.every((UU=>Number.isFinite(UU)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==uU.frameRate&&(!Number.isFinite(uU.frameRate)||uU.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${uU.frameRate}. Must be a positive number.`);if(void 0!==uU.hasOnlyKeyPackets&&"boolean"!==typeof uU.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==uU.canBeTransparent&&"boolean"!==typeof uU.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==uU.decoderConfig&&cF({decoderConfig:uU.decoderConfig},UU._codec),void 0!==uU.primingPacket){if(!(uU.primingPacket instanceof Va))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===uU.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const FU={...uU};return FU.group??=this.defaultTrackGroup,this._addTrack(new bg(this.tracks.length+1,this,UU,FU))}addAudioTrack(UU){let uU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(UU instanceof Ng))throw new TypeError("source must be an AudioSource.");if(ig(uU),void 0!==uU.decoderConfig&&JF({decoderConfig:uU.decoderConfig},UU._codec),void 0!==uU.primingPacket){if(!(uU.primingPacket instanceof Va))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===uU.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const FU={...uU};return FU.group??=this.defaultTrackGroup,this._addTrack(new qg(this.tracks.length+1,this,UU,FU))}addSubtitleTrack(UU){let uU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(UU instanceof dg))throw new TypeError("source must be a SubtitleSource.");ig(uU);const FU={...uU};return FU.group??=this.defaultTrackGroup,this._addTrack(new Cg(this.tracks.length+1,this,UU,FU))}setMetadataTags(UU){if((UU=>{if(!UU||"object"!==typeof UU)throw new TypeError("tags must be an object.");if(void 0!==UU.title&&"string"!==typeof UU.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==UU.description&&"string"!==typeof UU.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==UU.artist&&"string"!==typeof UU.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==UU.album&&"string"!==typeof UU.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==UU.albumArtist&&"string"!==typeof UU.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==UU.trackNumber&&(!Number.isInteger(UU.trackNumber)||UU.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==UU.tracksTotal&&(!Number.isInteger(UU.tracksTotal)||UU.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==UU.discNumber&&(!Number.isInteger(UU.discNumber)||UU.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==UU.discsTotal&&(!Number.isInteger(UU.discsTotal)||UU.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==UU.genre&&"string"!==typeof UU.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==UU.date&&(!(UU.date instanceof Date)||Number.isNaN(UU.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==UU.beatsPerMinute&&(!Number.isInteger(UU.beatsPerMinute)||UU.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==UU.lyrics&&"string"!==typeof UU.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==UU.images){if(!Array.isArray(UU.images))throw new TypeError("tags.images, when provided, must be an array.");for(const uU of UU.images){if(!uU||"object"!==typeof uU)throw new TypeError("Each image in tags.images must be an object.");if(!(uU.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof uU.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(uU.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==UU.comment&&"string"!==typeof UU.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==UU.raw){if(!UU.raw||"object"!==typeof UU.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const uU of Object.values(UU.raw))if(null!==uU&&"string"!==typeof uU&&(!Array.isArray(uU)||!uU.every((UU=>"string"===typeof UU)))&&!(uU instanceof Uint8Array)&&!(uU instanceof xu)&&!(uU instanceof Lu)&&!Ku(uU))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(UU),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=UU}_addTrack(UU){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(UU.source._connectedTrack)throw new Error("Source is already used for a track.");const uU=this.format.getSupportedTrackCounts(),FU=this.tracks.reduce(((uU,FU)=>uU+(FU.type===UU.type?1:0)),0),tU=uU[UU.type].max;if(FU===tU)throw new Error(0===tU?`${this.format._name} does not support ${UU.type} tracks.`:`${this.format._name} does not support more than ${tU} ${UU.type} track`+(1===tU?"":"s")+".");const aU=uU.total.max;if(this.tracks.length===aU)throw new Error(`${this.format._name} does not support more than ${aU} tracks`+(1===aU?"":"s")+" in total.");if(UU.isVideoTrack()){const uU=this.format.getSupportedVideoCodecs();if(0===uU.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(UU.source._codec));if(!uU.includes(UU.source._codec))throw new Error(`Codec \'${UU.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${uU.map((UU=>`\'${UU}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(UU.source._codec))}else if(UU.isAudioTrack()){const uU=this.format.getSupportedAudioCodecs();if(0===uU.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(UU.source._codec));if(!uU.includes(UU.source._codec))throw new Error(`Codec \'${UU.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${uU.map((UU=>`\'${UU}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(UU.source._codec))}else if(UU.isSubtitleTrack()){const uU=this.format.getSupportedSubtitleCodecs();if(0===uU.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(UU.source._codec));if(!uU.includes(UU.source._codec))throw new Error(`Codec \'${UU.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${uU.map((UU=>`\'${UU}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(UU.source._codec))}return this.tracks.push(UU),UU.source._connectedTrack=UU,UU}hasEnoughTracks(){const UU=this.format.getSupportedTrackCounts();for(const FU of Lg){if(this.tracks.reduce(((UU,uU)=>UU+(uU.type===FU?1:0)),0)<UU[FU].min)return!1}const uU=UU.total.min;return!(this.tracks.length<uU)}async start(){const UU=this.format.getSupportedTrackCounts();for(const FU of Lg){const uU=this.tracks.reduce(((UU,uU)=>UU+(uU.type===FU?1:0)),0),tU=UU[FU].min;if(uU<tU)throw new Error(tU===UU[FU].max?`${this.format._name} requires exactly ${tU} ${FU} track${1===tU?"":"s"}.`:`${this.format._name} requires at least ${tU} ${FU} track${1===tU?"":"s"}.`)}const uU=UU.total.min;if(this.tracks.length<uU)throw new Error(uU===UU.total.max?`${this.format._name} requires exactly ${uU} track`+(1===uU?"":"s")+".":`${this.format._name} requires at least ${uU} track`+(1===uU?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Pu._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const UU=this._mutex.acquire();try{await this._muxer.start();const UU=this.tracks.map((UU=>UU.source._start()));await Promise.all(UU)}finally{(await UU)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const UU=await this._mutex.acquire();try{const UU=this.tracks.map((UU=>UU.source._flushOrWaitForOngoingClose(!0)));await Promise.all(UU),await Promise.all([...this._unfinalizedTargets].map((UU=>UU._close()))),this._unfinalizedTargets.clear()}finally{UU()}})():void("finalized"===this.state&&Pu._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Pu._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const UU=await this._mutex.acquire();try{const UU=this.tracks.map((UU=>UU.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(UU),await this._muxer.finalize(),this._rootWriterPromise){const UU=await this._rootWriterPromise;UU.finalized||(await UU.flush(),await UU.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(uU){throw this.state="canceled",uU}finally{await Promise.all([...this._unfinalizedTargets].map((UU=>UU._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),UU()}})()}}class Gg{constructor(UU,uU,FU,tU,aU){this.frameDurationS=FU,this.onFragment=aU,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=uU,this.lastTimestampUs=uU;const gU=UU=>{this.boxes.push(UU)};this.output=new sg({format:new Wg({fastStart:"fragmented",minimumFragmentDuration:tU,onFtyp:gU,onMoov:gU,onMoof:gU,onMdat:UU=>{gU(UU),this.fragmentDone()}}),target:new ra}),this.source=new ng(UU),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(UU,uU){const FU=new Uint8Array(UU.byteLength);UU.copyTo(FU),this.addData(FU,UU.type,UU.timestamp,uU)}addData(UU,uU,FU,tU){const aU=new Va(UU,uU,(FU-this.firstTimestampUs)/1e6,this.frameDurationS),gU=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,FU),this.pending=this.pending.then((()=>(this.addingTimestampUs=FU,this.source.add(aU,gU?{decoderConfig:tU}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var UU;const uU=Pg(this.boxes);this.boxes=[],this.onFragment({bytes:uU,endUs:null!==(UU=this.addingTimestampUs)&&void 0!==UU?UU:this.lastTimestampUs+1e6*this.frameDurationS})}}function Pg(UU){const uU=new Uint8Array(UU.reduce(((UU,uU)=>UU+uU.byteLength),0));let FU=0;for(const tU of UU)uU.set(tU,FU),FU+=tU.byteLength;return uU}class hg{constructor(UU,uU,FU,tU){this.plan=UU,this.emit=FU,this.onSlotsLow=tU,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=uU}get partCount(){return this.nextIndex}addFragment(UU){let{bytes:uU,endUs:FU}=UU;this.pendingBytes>0&&this.pendingBytes+uU.byteLength>this.plan.maxBytes&&this.emitPending();let tU=0;for(;uU.byteLength-tU>this.plan.maxBytes-this.pendingBytes;){const UU=this.plan.maxBytes-this.pendingBytes;this.hold(uU.subarray(tU,tU+UU)),tU+=UU,this.emitPending()}this.hold(uU.subarray(tU)),this.completeUntilUs=FU,FU-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(UU){this.pending.push(UU),this.pendingBytes+=UU.byteLength}emitPending(){var UU;const uU=Pg(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(UU=this.completeUntilUs)&&void 0!==UU?UU:this.partStartUs,this.emit({index:this.nextIndex++,bytes:uU,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class Eg{constructor(UU,uU,FU,tU){let aU=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,gU=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=UU,this.partPlan=uU,this.post=FU,this.onSegmentEncoded=tU,this.journal=aU,this.onMuxFailed=gU,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(UU){const uU=JU()-UU;(uU<this.epochOffsetMs||uU-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=uU)}recordingMs(UU){return UU/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(UU){const uU=null===this.segment?0:(UU-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||uU>=this.segmentDurationMs))&&(this.pendingCutUs=UU);const FU=this.keyFrameMissed||this.pendingCutUs===UU;return this.cutRequested=!1,this.keyFrameMissed=!1,FU}onChunk(UU,uU,FU){if(null!==uU&&void 0!==uU&&uU.decoderConfig&&(this.decoderConfig=uU.decoderConfig),null!==this.pendingCutUs&&UU.timestamp>=this.pendingCutUs){if("key"!==UU.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(UU.timestamp,FU),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const tU=this.segment;if(null===tU.journalHeader)return tU.mp4.add(UU,this.decoderConfig),UU.byteLength;const aU=new Uint8Array(UU.byteLength);return UU.copyTo(aU),tU.mp4.addData(aU,UU.type,UU.timestamp,this.decoderConfig),tU.chunkTimestampsUs.push(UU.timestamp),tU.unjournaled.push({recordingId:tU.journalHeader.recordingId,segmentId:tU.journalId,index:tU.chunkCount++,timestampUs:UU.timestamp,key:"key"===UU.type,data:aU}),performance.now()-tU.lastJournalMs>=250&&this.journalChunks(tU),UU.byteLength}openSegment(UU,uU){const FU=this.nextJournalId++,tU=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:FU,containerCodec:uU.containerCodec,codec:uU.codec,width:uU.width,height:uU.height,fps:uU.fps,decoderConfig:this.decoderConfig,firstTimestampUs:UU,epochOffsetMs:this.epochOffsetMs}:null,aU=[],gU=new hg(this.partPlan,UU,(gU=>{this.postPart(FU,uU,UU,gU,null===tU?null:aU)}),(()=>{var UU;(null===(UU=this.segment)||void 0===UU?void 0:UU.journalId)===FU&&this.requestCut()})),pU=this.partPlan.keyframeIntervalMs/1e3*.9,nU=new Gg(uU.containerCodec,UU,1/uU.fps,pU,(UU=>{gU.addFragment(UU)}));return this.post({type:"videoSegmentOpened",journalId:FU}),{mp4:nU,parts:gU,format:uU,journalId:FU,journalHeader:tU,unjournaled:[],chunkTimestampsUs:aU,chunkCount:0,lastJournalMs:performance.now()}}postPart(UU,uU,FU,tU,aU){const{width:gU,height:pU,codec:nU,fps:NU}=uU,{startMs:dU}=function(UU,uU,FU,tU){const aU=UU/1e3+FU;return{startMs:aU,endMs:aU+uU/1e3+1e3/tU}}(FU,0,this.epochOffsetMs,NU),{completeUntilUs:AU}=tU,oU=null===AU?dU:this.recordingMs(AU),WU=tU.bytes.buffer,KU=null===aU||null===AU?null:function(UU,uU){let FU=0,tU=UU.length;for(;FU<tU;){const aU=FU+tU>>1;UU[aU]<uU?FU=aU+1:tU=aU}return FU}(aU,AU);this.post({type:"videoPart",journalId:UU,index:tU.index,bytes:WU,meta:{startMs:dU,endMs:oU,width:gU,height:pU,codec:nU},completeUntilUs:AU,completeUntilIndex:KU},[WU])}journalChunks(UU){const uU=UU.journalHeader;null!==this.journal&&null!==uU&&0!==UU.unjournaled.length&&(uU.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...uU},UU.unjournaled),UU.unjournaled=[],UU.lastJournalMs=performance.now())}closeSegment(UU){const uU=this.segment;this.segment=null,this.pendingCutUs=null,null!==uU&&(UU&&this.onSegmentEncoded(),this.journalChunks(uU),this.finishing=this.finishing.then((async()=>{let UU=null;try{await uU.mp4.finish()}catch(FU){UU=FU}uU.parts.finish(),this.post({type:"videoSegmentClosed",journalId:uU.journalId,parts:uU.parts.partCount}),null!==UU&&(console.error("Failed to finish a session replay video segment.",UU),this.onMuxFailed(UU instanceof Error?UU.message:String(UU)))})).catch((UU=>{console.error("Failed to close a session replay video segment.",UU)})))}whenFinished(){return this.finishing}}function yg(UU,uU){return null!==UU&&uU>=UU}class cg{constructor(UU,uU,FU,tU,aU){let gU=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=UU,this.cssSize=FU,this.post=tU,this.encoderPreference=aU,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new GU,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new KU(function(UU){const uU=oU.map((uU=>WU(UU,uU)));let FU=uU.length-1;for(;FU>0&&uU[FU].maxFps===uU[FU-1].maxFps&&uU[FU].maxMacroblocks===uU[FU-1].maxMacroblocks;)FU--;return FU}(UU)),this.limiter=new qU(UU.maxFps),this.captureFps=UU.maxFps,this.segmenter=new Eg(UU.segmentDurationMs,uU,tU,(()=>{this.encoderFailures=0}),gU,(UU=>{this.stopVideo(`Muxer failed: ${UU}`)})),this.still=new yU(tU),this.stats=this.emptyStats()}handleFrame(UU,uU,FU){const tU=performance.now();try{this.stats.deliveredFrames++;const aU=UU.timestamp/1e3;if(this.segmenter.noteFrameArrival(aU),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(aU))return void this.stats.droppedForFpsCap++;if(this.still.offer(UU,this.segmenter.recordingMs(UU.timestamp)),null===FU)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(uU),this.noteCaptureFps(FU,tU),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(yg(this.rebuildDueMs,tU)||yg(this.fpsRebuildDueMs,tU)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=yg(this.rebuildDueMs,tU)?null:this.rebuildDueMs,this.fpsRebuildDueMs=yg(this.fpsRebuildDueMs,tU)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,UU)}finally{UU.close();const uU=performance.now()-tU;this.stats.workerBusyMs+=uU,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,uU),this.maybePostStats(tU)}}resize(UU){0!==UU.width&&0!==UU.height&&(this.cssSize=UU,this.scheduleRebuildIfSizeChanged())}updateHealth(UU,uU){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const FU=this.quality.getLevelIndex(),tU=this.levelLimits().maxMacroblocks,aU=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:UU,pingMs:uU});if(this.backpressureDropsSinceHealth=0,aU){const{maxFps:UU,maxMacroblocks:uU}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:UU,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(UU),this.quality.getLevelIndex()<FU?this.rebuildDueMs=performance.now()+2e3:(null===this.active||uU!==tU||UU<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(UU){return this.hidden=UU,UU?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(UU){this.suspended=!0;const uU=this.operations.then(UU).catch((UU=>{console.error("Session replay encoder operation failed.",UU)})).finally((()=>{this.operations===uU&&(this.suspended=!1)}));return this.operations=uU,uU}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var UU;null===(UU=this.active)||void 0===UU||UU.encoder.close(),this.active=null}async drainAndCloseSegment(){const UU=this.active;null===UU||await async function(UU,uU){let FU;const tU=new Promise((UU=>{FU=setTimeout((()=>{UU(!1)}),uU)}));try{return await Promise.race([UU.then((()=>!0)),tU])}finally{clearTimeout(FU)}}(UU.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(UU,"flush timed out")}encode(UU,uU){const FU=this.segmenter.needsKeyFrame(uU.timestamp)||uU.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;FU&&(this.lastKeyframeUs=uU.timestamp);const tU=this.scaleToEncoder(UU,uU);try{UU.encoder.encode(tU,{keyFrame:FU})}catch(aU){return void(aU instanceof DOMException&&("InvalidStateError"===aU.name||"EncodingError"===aU.name)?this.failEncoder(UU,aU.message):++this.refusedFrames>=30?this.failEncoder(UU,`refused 30 frames in a row: ${String(aU)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",aU))}finally{tU!==uU&&tU.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(UU,uU){let FU=uU;if(!this.scalerFailed)try{FU=this.scaler.scale(uU,UU.size)}catch(tU){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",tU)}return FU.displayWidth===UU.size.width&&FU.displayHeight===UU.size.height||(UU.sentMismatchedFrame=!0),FU}onEncoderOutput(UU,uU,FU){const tU=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(UU,uU,{containerCodec:FU.candidate.containerCodec,codec:FU.candidate.config.codec,width:FU.size.width,height:FU.size.height,fps:FU.fps}),this.stats.workerBusyMs+=performance.now()-tU}noteBackingSize(UU){null!==this.backingSize&&xU(this.backingSize,UU)||(this.backingSize=UU,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(UU,uU){this.captureFps=UU,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=uU+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(UU){return!xU(UU.size,this.targetSize())||UU.maxMacroblocks!==this.levelLimits().maxMacroblocks||UU.fps!==this.encodeFps()}targetSize(){var UU;return function(UU,uU,FU){const tU=uU.width*uU.height<UU.width*UU.height?uU:UU;let aU=LU(Math.max(tU.width,64)),gU=LU(Math.max(tU.height,64));if(eU({width:aU,height:gU})>FU){const UU=aU,uU=gU;for(aU=LU(aU*Math.sqrt(16*FU*16/(aU*gU))),gU=LU(aU*uU/UU);eU({width:aU,height:gU})>FU;)aU-=2,gU=LU(aU*uU/UU)}return{width:aU,height:gU}}(this.cssSize,null!==(UU=this.backingSize)&&void 0!==UU?UU:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||xU(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const UU=performance.now(),uU=this.encodeFps(),FU=this.targetSize(),{maxMacroblocks:tU}=this.levelLimits(),aU=tU/this.config.maxMacroblocks,gU=function(UU){const uU={width:UU.width,height:UU.height,bitrate:UU.bitrate,framerate:UU.maxFps},FU=[],tU=[UU.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],aU=UU.preferQualityLatency?sU:iU;for(const gU of tU)for(const UU of CU)for(const tU of vU)for(const pU of aU)FU.push({config:{...uU,codec:UU,hardwareAcceleration:gU,bitrateMode:tU,latencyMode:pU,avc:{format:"avc"}},containerCodec:"avc"});return FU.push({config:{...uU,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),FU}({...FU,bitrate:Math.round(bU(this.config,FU,aU)*uU/this.config.maxFps),maxFps:uU,...this.encoderPreference});let pU=null,nU=0;for(let oU=this.firstViableCandidate;oU<gU.length&&null===pU;oU++){const UU=await VideoEncoder.isConfigSupported(gU[oU].config).catch((UU=>(console.warn("VideoEncoder.isConfigSupported threw.",gU[oU].config,UU),null)));null!==UU&&void 0!==UU&&UU.supported&&(pU=gU[oU],nU=oU,this.firstViableCandidate=oU)}if(null===pU)return void this.markUnavailable(`No supported encoder config at ${FU.width}x${FU.height}`);const NU=new VideoEncoder({output:(UU,uU)=>{this.onEncoderOutput(UU,uU,dU)},error:UU=>{this.failEncoder(dU,UU.message)}}),dU={encoder:NU,candidates:gU,candidateIndex:nU,candidate:pU,size:FU,fps:uU,maxMacroblocks:tU,sentMismatchedFrame:!1};this.active=dU,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=yg(this.rebuildDueMs,UU)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{NU.configure(pU.config)}catch(AU){return void this.failEncoder(dU,AU instanceof Error?AU.message:String(AU))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return WU(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(UU,uU){console.error("Session replay encoder failed.",UU.candidate.config,uU),this.active===UU&&(this.active=null,"closed"!==UU.encoder.state&&UU.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(UU,uU,FU){var tU;let aU=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const gU=null===(tU=UU[uU])||void 0===tU?void 0:tU.config.hardwareAcceleration;if(!("prefer-hardware"===gU&&FU||"no-preference"!==gU&&aU))return uU+1;for(let pU=uU+1;pU<UU.length;pU++)if(UU[pU].config.hardwareAcceleration!==gU)return pU;return UU.length}(UU.candidates,UU.candidateIndex,UU.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${uU}`))}stopVideo(UU){if(this.unavailable)return;const uU=this.active;this.active=null,null!==uU&&"closed"!==uU.encoder.state&&uU.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(UU)}markUnavailable(UU){console.warn(`Session replay video stopped: ${UU}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:UU})}))}maybePostStats(UU){var uU,FU,tU,aU;const gU=UU-this.statsWindowStartMs;if(gU<5e3)return;const pU=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:gU,qualityLevel:this.quality.getLevelIndex(),codec:null!==(uU=null===pU||void 0===pU?void 0:pU.candidate.config.codec)&&void 0!==uU?uU:null,hardwareAcceleration:null!==(FU=null===pU||void 0===pU?void 0:pU.candidate.config.hardwareAcceleration)&&void 0!==FU?FU:null,encodeWidth:null!==(tU=null===pU||void 0===pU?void 0:pU.size.width)&&void 0!==tU?tU:0,encodeHeight:null!==(aU=null===pU||void 0===pU?void 0:pU.size.height)&&void 0!==aU?aU:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=UU}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let zg=null,Jg=0;function Sg(UU){let uU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(UU,{transfer:uU})}self.onmessage=UU=>{const uU=UU.data;switch(uU.type){case"init":zg=new cg(uU.videoConfig,uU.partPlan,uU.cssSize,Sg,uU.encoderPreference,uU.journalRecordingId&&dU.supported?{recordingId:uU.journalRecordingId,journal:new dU}:null);break;case"frame":if(null===zg){console.warn("Session replay video worker got a frame before its pipeline started"),uU.image.close();break}!function(UU,uU,FU,tU,aU){if(uU instanceof VideoFrame)return void UU.handleFrame(uU,tU,aU);let gU;try{gU=new VideoFrame(uU,{timestamp:FU})}catch(pU){return 0===Jg++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",pU),void(30===Jg&&UU.stopVideo(`Bitmap frames keep failing: ${pU instanceof Error?pU.message:String(pU)}`))}finally{uU.close()}Jg=0,UU.handleFrame(gU,tU,aU)}(zg,uU.image,uU.timestampUs,uU.mo,uU.captureFps);break;case"resize":zg.resize(uU.cssSize);break;case"health":zg.updateHealth(uU.gameFps,uU.pingMs);break;case"hidden":zg.setHidden(uU.hidden);break;case"flush":zg.flushSegment();break;case"cut":zg.cutAtNextFrame();break;case"gameJoined":zg.gameJoined()}}})();', "Worker", void 0, FU.p + "sessionReplayVideo.worker.8868428d.worker.js")
    }

    function Au(UU) {
      return Math.max(2, 2 * Math.floor(UU / 2))
    }

    function ou(UU) {
      return Math.ceil(UU.width / 16) * Math.ceil(UU.height / 16)
    }
    class Wu {
      constructor(UU) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / UU
      }
      setMaxFps(UU) {
        const uU = 1e3 / UU;
        this.nextDueMs += uU - this.intervalMs, this.intervalMs = uU
      }
      shouldKeep(UU) {
        return !(UU < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = UU - this.nextDueMs > this.intervalMs ? UU + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Ku {
      constructor(UU, uU, FU) {
        this.budgetMsPerSecond = UU, this.minFps = uU, this.smoothedCostMs = FU
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(UU) {
        const uU = this.paused ? .5 : .05;
        this.smoothedCostMs += (UU - this.smoothedCostMs) * uU
      }
      maxFps(UU) {
        return this.paused ? .1 : Math.min(UU, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class xu {
      static isSupported() {
        const UU = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== UU && "requestFrame" in UU.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(UU, uU, FU) {
        this.onFrame = uU, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = UU.captureStream(0);
        const tU = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in tU ? tU : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(FU), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const UU of this.stream.getTracks()) UU.stop();
        this.video.srcObject = null
      }
    }
    class Lu {
      constructor(UU, uU, FU, tU, aU) {
        this.worker = UU, this.grab = tU, this.events = aU, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = FU.msPerSecond, this.frameCostFloorMs = FU.frameCostFloorMs, this.budget = new Ku(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = uU, this.captureFps = this.budgetedFps(), this.frameLimiter = new Wu(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(UU) {
        if (this.stop(), this.render = UU, "stream" === this.grab.path) {
          const uU = new xu(UU.canvas, (UU => {
            this.onStreamFrame(UU)
          }), (UU => {
            this.stream === uU && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${UU instanceof Error?UU.message:String(UU)}`))
          }));
          this.stream = uU
        }
      }
      stop() {
        var UU;
        this.render = null, this.pendingGrab = null, null === (UU = this.stream) || void 0 === UU || UU.close(), this.stream = null
      }
      setMaxFps(UU) {
        this.wantedFps = UU, this.applyFps()
      }
      onAfterRender() {
        const UU = performance.timeOrigin + performance.now(),
          uU = this.render;
        if (null === uU) return;
        const FU = performance.now();
        if (null !== this.pendingGrab) {
          if (FU - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(UU)) return;
        const tU = {
          startMs: FU,
          timestampUs: Math.round(1e3 * UU),
          mo: {
            width: uU.canvas.width,
            height: uU.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, tU) : "bitmap" === this.grab.path ? this.grabBitmap(uU.canvas, tU) : this.grabVideoFrame(uU.canvas, tU)
      }
      requestStreamFrame(UU, uU) {
        this.pendingGrab = uU;
        try {
          UU.request()
        } catch (FU) {
          return this.pendingGrab = null, void this.grabFailed(FU)
        }
        uU.syncMs = performance.now() - uU.startMs
      }
      grabVideoFrame(UU, uU) {
        let FU;
        try {
          FU = new VideoFrame(UU, {
            timestamp: uU.timestampUs
          })
        } catch (tU) {
          return void this.grabFailed(tU)
        }
        this.deliver(FU, uU), this.recordCost(Math.max(2 * (performance.now() - uU.startMs), this.frameCostFloorMs))
      }
      grabBitmap(UU, uU) {
        const FU = this.grab.cssSize(),
          tU = function(UU, uU, FU) {
            const tU = uU.width * uU.height < UU.width * UU.height ? uU : UU;
            let aU = Au(Math.max(tU.width, 64)),
              gU = Au(Math.max(tU.height, 64));
            if (ou({
                width: aU,
                height: gU
              }) > FU) {
              const UU = aU,
                uU = gU;
              for (aU = Au(aU * Math.sqrt(16 * FU * 16 / (aU * gU))), gU = Au(aU * uU / UU); ou({
                  width: aU,
                  height: gU
                }) > FU;) aU -= 2, gU = Au(aU * uU / UU)
            }
            return {
              width: aU,
              height: gU
            }
          }(0 === FU.width ? uU.mo : FU, uU.mo, this.grab.maxMacroblocks);
        this.pendingGrab = uU, createImageBitmap(UU, {
          resizeWidth: tU.width,
          resizeHeight: tU.height,
          resizeQuality: "low"
        }).then((UU => {
          this.pendingGrab === uU ? (this.pendingGrab = null, this.deliverMeasured(UU, uU)) : UU.close()
        }), (UU => {
          this.pendingGrab === uU && (this.pendingGrab = null, this.grabFailed(UU))
        })), uU.syncMs = performance.now() - uU.startMs
      }
      onStreamFrame(UU) {
        const uU = this.pendingGrab;
        if (null === uU) return;
        this.pendingGrab = null;
        const FU = performance.now();
        let tU;
        try {
          tU = new VideoFrame(UU, {
            timestamp: uU.timestampUs
          })
        } catch (aU) {
          return void this.grabFailed(aU)
        }
        uU.syncMs += performance.now() - FU, this.deliverMeasured(tU, uU)
      }
      deliverMeasured(UU, uU) {
        const FU = performance.now();
        this.deliver(UU, uU), this.recordCost(Math.max(uU.syncMs + performance.now() - FU, this.frameCostFloorMs))
      }
      deliver(UU, uU) {
        const FU = {
          type: "frame",
          image: UU,
          timestampUs: uU.timestampUs,
          mo: uU.mo,
          captureFps: uU.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(FU, [UU])
        } catch (tU) {
          return UU.close(), void this.grabFailed(tU)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(UU) {
        this.budget.record(UU), this.applyFps()
      }
      grabFailed(UU) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", UU);
        !(UU instanceof DOMException && "InvalidStateError" === UU.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${UU instanceof Error?UU.message:String(UU)}`))
      }
      applyFps() {
        const UU = this.budgetedFps();
        if (UU === this.captureFps) return;
        this.captureFps = UU, this.frameLimiter.setMaxFps(UU);
        const uU = this.budgetMsPerSecond > 0 && this.budget.paused;
        uU !== this.paused && (this.paused = uU, this.events.pausedChanged(uU, this.budget.averageCostMs), uU && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var eu = FU(1576);
    class bu {
      constructor(UU) {
        this.events = UU, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var UU;
        const uU = (0, eu.O)().gameRender();
        if (null === uU || uU.canvas === this.canvas) return uU;
        const FU = null !== this.canvas;
        return this.canvas = uU.canvas, this.observe(uU.canvas, null !== (UU = uU.contextEvents) && void 0 !== UU ? UU : uU.canvas), FU ? this.events.onCanvasSwapped(uU) : this.events.onFirstCanvas(uU), uU
      }
      stop() {
        var UU, uU;
        null === (UU = this.resizeObserver) || void 0 === UU || UU.disconnect(), null === (uU = this.listeners) || void 0 === uU || uU.abort()
      }
      observe(UU, uU) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: FU
        } = this.listeners;
        uU.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: FU
        }), uU.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: FU
        });
        const tU = UU.getBoundingClientRect();
        this.size = {
          width: Math.round(tU.width),
          height: Math.round(tU.height)
        }, this.resizeObserver = new ResizeObserver((UU => {
          const uU = UU[UU.length - 1].contentRect,
            FU = {
              width: Math.round(uU.width),
              height: Math.round(uU.height)
            };
          0 !== FU.width && 0 !== FU.height && (this.size = FU, this.events.onResized(FU))
        })), this.resizeObserver.observe(UU)
      }
    }
    const qu = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Cu = 12e4;
    class vu extends Error {
      constructor(UU, uU) {
        super(uU), this.reason = UU
      }
    }
    class iu {
      constructor(UU, uU, FU, tU, aU) {
        this.access = UU, this.uploadToken = uU, this.transport = FU, this.callbacks = tU, this.options = aU, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
          handBacks: {
            unreachable: 0,
            refused: 0,
            closed: 0,
            shortStored: 0,
            missing: 0,
            byteCap: 0
          },
          releases: 0
        }
      }
      get accepting() {
        return !this.refused && this.options.nowMs() >= this.downUntilMs && this.segments.size < 2 && this.heldBytes() < this.options.maxHeldBytes
      }
      owns(UU) {
        return this.segments.has(UU)
      }
      open(UU, uU) {
        this.segments.set(UU, {
          journalId: UU,
          sequence: uU,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(UU, uU) {
        const FU = this.segments.get(UU);
        if (void 0 !== FU) {
          FU.parts.push(uU), FU.bytes += uU.bytes.byteLength, !FU.cut && null === FU.totalParts && FU.bytes > this.options.maxHeldBytes / 2 && (FU.cut = !0, this.callbacks.cut());
          for (const UU of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(UU, "byteCap"), this.downUntilMs = this.options.nowMs() + Cu
          }
          this.pump()
        }
      }
      close(UU, uU) {
        const FU = this.segments.get(UU);
        void 0 !== FU && (FU.totalParts = uU, this.pump())
      }
      forget(UU) {
        this.segments.delete(UU)
      }
      releaseAll() {
        for (const UU of this.segments.values()) UU.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: UU.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let UU = 0;
        for (const uU of this.segments.values()) UU += uU.bytes;
        return UU
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let uU = this.nextWork(); null !== uU; uU = this.nextWork()) try {
            await this.advance(uU)
          } catch (UU) {
            const FU = UU instanceof vu ? UU.reason : "unreachable",
              tU = "unreachable" === FU || "refused" === FU;
            console.warn(`Session replay part joiner failed on video segment ${uU.sequence}; uploading ${tU?"every held segment":"it"} straight to storage.`, UU), "unreachable" === FU && (this.downUntilMs = this.options.nowMs() + Cu);
            for (const aU of tU ? [...this.segments.values()] : [uU]) this.handBack(aU, FU)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const UU of this.segments.values())
          if (UU.sentParts < UU.parts.length || UU.totalParts === UU.parts.length) return UU;
        return null
      }
      async advance(UU) {
        if (UU.sentParts < UU.parts.length) return this.expectHeld(await this.sendPart(UU, UU.parts[UU.sentParts])), void UU.sentParts++;
        for (let uU = 0; this.owns(UU.journalId); uU++) {
          const FU = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: UU.sequence,
            parts: UU.parts.length
          })));
          if (!this.owns(UU.journalId)) return;
          if ("stored" === FU.outcome && FU.stored.parts === UU.parts.length) return this.segments.delete(UU.journalId), void this.callbacks.stored(UU.journalId, UU.sequence, FU.stored);
          if ("missing" !== FU.outcome || uU >= 2) throw this.failure(FU);
          for (const uU of FU.parts) {
            if (!this.owns(UU.journalId)) return;
            const FU = UU.parts[uU];
            if (void 0 === FU) throw new vu("missing", `the joiner asked for part ${uU} of ${UU.parts.length}`);
            this.expectHeld(await this.sendPart(UU, FU))
          }
        }
      }
      sendPart(UU, uU) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: UU.sequence,
          index: uU.index,
          meta: {
            ...uU.meta,
            startMs: Math.round(uU.meta.startMs),
            endMs: Math.round(uU.meta.endMs)
          },
          completeUntilUs: uU.completeUntilUs
        }, uU.bytes)))
      }
      expectHeld(UU) {
        if ("buffered" !== UU.outcome) throw this.failure(UU)
      }
      failure(UU) {
        if ("refused" === UU.outcome) return this.refused = !0, new vu("refused", `refused: ${UU.reason}`);
        const uU = "stored" === UU.outcome ? "shortStored" : "missing" === UU.outcome ? "missing" : "closed";
        return new vu(uU, `answered ${UU.outcome}`)
      }
      async request(UU) {
        for (let FU = 1;; FU++) {
          try {
            return await UU()
          } catch (uU) {
            if (FU >= 3) throw uU
          }
          await this.options.wait(1e3 * 2 ** (FU - 1))
        }
      }
      handBack(UU, uU) {
        this.segments.delete(UU.journalId) && (this.stats.handBacks[uU]++, this.callbacks.handBack(UU.journalId, UU.sequence, UU.parts, UU.totalParts))
      }
    }
    const su = SU.b;
    class Gu {
      constructor(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = UU, this.uploadToken = uU, this.nextTelemetrySequence = FU, this.queuedDomAfter = tU, this.nowMs = aU, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(UU, uU, FU, tU, aU) {
        const gU = this.segment(UU, uU, FU, tU);
        if (void 0 === aU) return void this.request(gU, 0);
        const pU = aU.then((() => {
          this.stopped || this.segments.get(hu(UU, uU)) !== gU || gU.requested || this.request(gU, 0), this.videoDue === pU && (this.videoDue = null)
        }));
        this.videoDue = pU
      }
      async takeDom(UU) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, UU);
        const uU = this.dom;
        if ((null === uU || void 0 === uU ? void 0 : uU.sequence) !== UU) return;
        this.dom = null;
        const FU = await uU.upload;
        return void 0 !== FU && Pu(FU, this.nowMs()) ? FU.upload : void 0
      }
      async get(UU, uU, FU, tU, aU) {
        const gU = this.segment(UU, uU, FU, aU),
          pU = gU.requests.find((UU => tU >= UU.first && tU < UU.end));
        if (void 0 === this.valid(gU, tU) && void 0 !== pU) {
          const UU = await pU.answer.catch((() => null));
          if (null !== UU && "rejected" in UU) return UU
        }
        let nU = this.valid(gU, tU);
        if (void 0 === nU) {
          const UU = await this.request(gU, tU).answer;
          if ("rejected" in UU) return UU;
          nU = UU[0]
        }
        return nU
      }
      takeTelemetry(UU) {
        const uU = this.telemetry;
        if ((null === uU || void 0 === uU ? void 0 : uU.sequence) === UU) return this.telemetry = null, Pu(uU.ld, this.nowMs()) ? uU.ld.target : void 0
      }
      peek(UU, uU, FU) {
        const tU = this.segments.get(hu(UU, uU));
        return void 0 === tU ? void 0 : this.valid(tU, FU)
      }
      expire(UU, uU, FU) {
        const tU = this.segments.get(hu(UU, uU)),
          aU = null === tU || void 0 === tU ? void 0 : tU.ld.get(FU);
        if (void 0 !== tU && void 0 !== aU)
          for (const [gU, pU] of tU.ld) pU.expiresAtMs <= aU.expiresAtMs && tU.ld.delete(gU)
      }
      stop() {
        this.stopped = !0
      }
      forget(UU, uU) {
        this.segments.delete(hu(UU, uU))
      }
      segment(UU, uU, FU, tU) {
        const aU = hu(UU, uU);
        let gU = this.segments.get(aU);
        return void 0 === gU && (gU = {
          kind: UU,
          sequence: uU,
          contentType: FU,
          slots: tU,
          ld: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(aU, gU)), gU
      }
      valid(UU, uU) {
        const FU = UU.ld.get(uU);
        return void 0 !== FU && Pu(FU, this.nowMs()) ? FU.target : void 0
      }
      telemetryToAskFor() {
        const UU = this.nextTelemetrySequence(),
          uU = this.telemetry;
        return this.telemetryAsked === UU || null !== uU && uU.sequence === UU && Pu(uU.ld, this.nowMs()) ? null : UU
      }
      domToAskFor() {
        var UU;
        const uU = this.queuedDomAfter(this.domTaken);
        return null === uU || uU.sequence === (null === (UU = this.dom) || void 0 === UU ? void 0 : UU.sequence) ? null : uU
      }
      request(UU, uU) {
        const FU = uU < UU.slots.count ? UU.slots.count : uU + 1,
          tU = this.nowMs();
        UU.requested = !0;
        const aU = "video" === UU.kind ? this.telemetryToAskFor() : null;
        null !== aU && (this.telemetryAsked = aU);
        const gU = "video" === UU.kind ? this.domToAskFor() : null,
          pU = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: UU.kind,
            sequence: UU.sequence,
            contentType: UU.contentType,
            parts: {
              first: uU,
              count: FU - uU,
              maxBytes: UU.slots.maxBytes
            },
            ...null === aU ? {} : {
              nextTelemetry: {
                sequence: aU,
                maxBytes: su
              }
            },
            ...null === gU ? {} : {
              dom: gU
            }
          });
        if (null !== gU) {
          const UU = pU.then((UU => {
            if ("rejected" in UU || void 0 === UU.domUpload) return;
            const {
              expiresInSecs: uU,
              ...FU
            } = UU.domUpload;
            return {
              upload: FU,
              expiresAtMs: tU + 1e3 * uU
            }
          }), (() => {
            var UU;
            (null === (UU = this.dom) || void 0 === UU ? void 0 : UU.sequence) === gU.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: gU.sequence,
            upload: UU
          }
        }
        const nU = pU.then((FU => {
            var gU, pU;
            if ("rejected" in FU) return FU;
            const nU = tU + 1e3 * FU.expiresInSecs;
            FU.targets.forEach(((FU, tU) => {
              UU.ld.set(uU + tU, {
                target: FU,
                expiresAtMs: nU
              })
            }));
            return null !== aU && aU >= this.nextTelemetrySequence() && (null !== (gU = null === (pU = this.telemetry) || void 0 === pU ? void 0 : pU.sequence) && void 0 !== gU ? gU : -1) <= aU && void 0 !== FU.telemetryTarget && (this.telemetry = {
              sequence: aU,
              ld: {
                target: FU.telemetryTarget,
                expiresAtMs: nU
              }
            }), FU.targets
          })),
          NU = {
            first: uU,
            end: FU,
            answer: nU
          };
        UU.requests.push(NU);
        const dU = () => {
          UU.requests.splice(UU.requests.indexOf(NU), 1), null !== aU && this.telemetryAsked === aU && (this.telemetryAsked = null)
        };
        return nU.then(dU, dU), NU
      }
    }

    function Pu(UU, uU) {
      return UU.expiresAtMs - 6e4 > uU
    }

    function hu(UU, uU) {
      return `${UU}:${uU}`
    }
    const Eu = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function yu(UU) {
      return new Promise((uU => {
        const FU = () => {
            clearTimeout(tU), window.removeEventListener("online", FU), uU()
          },
          tU = setTimeout(FU, UU);
        window.addEventListener("online", FU)
      }))
    }
    const cu = ["video", "dom"],
      zu = "video",
      Ju = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Su = "an earlier part of its segment was dropped",
      Zu = new Set([403, 408, 409, 429]),
      ju = new Set(["RequestTimeout", "IncompleteBody"]);
    class Qu {
      constructor(UU, uU, FU, tU) {
        this.transport = UU, this.uploadToken = uU, this.options = FU, this.callbacks = tU, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new Gu(UU, uU, (() => {
          var UU;
          return null !== (UU = this.nextSequence.get("telemetry")) && void 0 !== UU ? UU : 0
        }), (UU => {
          const uU = this.queue.find((uU => "dom" === uU.kind && uU.sequence > UU));
          return void 0 === uU ? null : {
            sequence: uU.sequence,
            byteLength: uU.bytes.byteLength
          }
        }))
      }
      get backlogBytes() {
        return this.queuedBytes
      }
      get uploadingKind() {
        return this.uploadInFlight ? this.queue[0].kind : null
      }
      queued() {
        return this.queue.map((UU => {
          let {
            kind: uU,
            sequence: FU,
            meta: tU
          } = UU;
          return {
            kind: uU,
            sequence: FU,
            meta: tU
          }
        }))
      }
      openSegment(UU, uU, FU, tU) {
        const aU = this.takeSequence(UU);
        return this.prefetchTargets(UU, aU, uU, FU, tU), aU
      }
      prefetchTargets(UU, uU, FU, tU, aU) {
        this.stopped || this.targets.prefetch(UU, uU, FU, tU, aU)
      }
      peekTarget(UU, uU, FU) {
        return this.targets.peek(UU, uU, FU)
      }
      closeSegment(UU, uU) {
        this.targets.forget(UU, uU), UU === zu && this.brokenSegments.delete(uU)
      }
      enqueue(UU) {
        var uU, FU, tU;
        const aU = null !== (uU = null !== (FU = null === (tU = UU.part) || void 0 === tU ? void 0 : tU.sequence) && void 0 !== FU ? FU : UU.sequence) && void 0 !== uU ? uU : null;
        if (this.stopped) return this.callbacks.onDropped(UU, "uploader stopped", aU), null;
        if (null !== aU && UU.kind === zu && this.brokenSegments.has(aU)) return this.callbacks.onDropped(UU, Su, aU), null;
        "still" === UU.kind && this.removeQueued(UU.kind);
        const gU = {
            ...UU,
            sequence: null !== aU && void 0 !== aU ? aU : this.takeSequence(UU.kind)
          },
          pU = this.queue.findIndex(((uU, FU) => (FU > 0 || !this.uploadInFlight) && Ju[uU.kind] > Ju[UU.kind]));
        return this.queue.splice(-1 === pU ? this.queue.length : pU, 0, gU), this.queuedBytes += UU.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(gU) ? gU.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const UU of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= UU.bytes.byteLength, this.callbacks.onDropped(UU, "uploader stopped", UU.sequence)
      }
      takeSequence(UU) {
        var uU;
        const FU = null !== (uU = this.nextSequence.get(UU)) && void 0 !== uU ? uU : 0;
        return this.nextSequence.set(UU, FU + 1), FU
      }
      removeQueued(UU) {
        for (let uU = this.queue.length - 1; uU >= (this.uploadInFlight ? 1 : 0); uU--)
          if (this.queue[uU].kind === UU) {
            const [UU] = this.queue.splice(uU, 1);
            this.queuedBytes -= UU.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const UU of cu)
          for (const uU of [!1, !0])
            for (let FU = this.uploadInFlight ? 1 : 0; FU < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const tU = this.queue[FU];
              if (tU.kind !== UU || !0 === tU.dropLast && !uU) {
                FU++;
                continue
              }
              const [aU] = this.queue.splice(FU, 1);
              this.queuedBytes -= aU.bytes.byteLength, this.callbacks.onDropped(aU, "backlog over cap", aU.sequence), this.segmentBroken(aU)
            }
      }
      segmentBroken(UU) {
        if (void 0 !== UU.part && UU.kind === zu) {
          this.brokenSegments.add(UU.sequence);
          for (let uU = this.queue.length - 1; uU >= (this.uploadInFlight ? 1 : 0); uU--) {
            const FU = this.queue[uU];
            FU.kind === zu && void 0 !== FU.part && FU.sequence === UU.sequence && (this.queue.splice(uU, 1), this.queuedBytes -= FU.bytes.byteLength, this.callbacks.onDropped(FU, Su, FU.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const UU = this.queue[0];
            this.uploadInFlight = !0;
            const uU = await this.upload(UU);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= UU.bytes.byteLength, "uploaded" !== uU.type ? (this.callbacks.onDropped(UU, uU.reason, UU.sequence), this.segmentBroken(UU), "refused" !== uU.type || this.stopped || "telemetry" !== UU.kind || (console.warn(`Session replay uploads refused (${uU.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(uU.reason))) : this.callbacks.onUploaded(UU, UU.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(UU) {
        let uU = null,
          FU = 0;
        for (let aU = 1;; aU++) {
          try {
            if (null === uU) {
              const FU = await this.requestTarget(UU);
              if ("rejected" in FU) {
                if (!FU.retryable) return {
                  type: "refused",
                  reason: FU.reason
                };
                throw new Error(`rejected for now: ${FU.reason}`)
              }
              uU = FU
            }
            try {
              "put" === uU.type ? await this.transport.put(uU.url, UU.bytes, UU.contentType, uU.ifNoneMatch) : await this.transport.post(uU.target, UU.bytes, UU.contentType)
            } catch (tU) {
              if (tU instanceof DU.c && null !== tU.status && tU.status < 500 && !Zu.has(tU.status) && (null === tU.storageCode || !ju.has(tU.storageCode))) return console.warn(`Session replay ${UU.kind} segment ${UU.sequence} refused by storage:`, tU), {
                type: "dropped",
                reason: tU.message
              };
              throw tU
            }
            return {
              type: "uploaded"
            }
          } catch (tU) {
            const aU = tU instanceof Error ? tU.message : String(tU),
              gU = void 0 === UU.part ? "" : ` part ${UU.part.index}`;
            if (console.warn(`Session replay ${UU.kind} segment ${UU.sequence}${gU} upload failed:`, tU), tU instanceof DU.c && (403 === tU.status && (uU = null, void 0 !== UU.part && this.targets.expire(UU.kind, UU.sequence, UU.part.index)), ++FU >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: aU
            }
          }
          const gU = Math.min(3e4, this.options.baseBackoffMs * 2 ** (aU - 1));
          if (await this.options.wait(gU * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(UU) {
        const {
          part: uU
        } = UU;
        if (void 0 !== uU) {
          const FU = await this.targets.get(UU.kind, UU.sequence, UU.contentType, uU.index, uU.slots);
          return "rejected" in FU ? FU : {
            type: "post",
            target: FU
          }
        }
        const FU = "dom" === UU.kind ? await this.targets.takeDom(UU.sequence) : void 0;
        if (void 0 !== FU) return {
          type: "put",
          url: FU.uploadUrl,
          ifNoneMatch: FU.ifNoneMatch
        };
        const tU = "telemetry" === UU.kind && UU.bytes.byteLength <= su ? this.targets.takeTelemetry(UU.sequence) : void 0;
        if (void 0 !== tU) return {
          type: "post",
          target: tU
        };
        const aU = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: UU.kind,
          sequence: UU.sequence,
          contentType: UU.contentType,
          byteLength: UU.bytes.byteLength
        });
        return "rejected" in aU ? aU : {
          type: "put",
          url: aU.uploadUrl,
          ifNoneMatch: aU.ifNoneMatch
        }
      }
    }
    class ru {
      constructor(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = UU, this.slots = uU, this.manifest = FU, this.journal = tU, this.cut = aU, this.joiner = gU, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(UU, uU) {
        switch (UU.type) {
          case "videoSegmentOpened": {
            var FU, tU;
            if (null !== (FU = this.joiner) && void 0 !== FU && FU.accepting) {
              var aU;
              const uU = this.uploader.takeSequence("video");
              this.joiner.open(UU.journalId, uU), this.openJournalId = UU.journalId, null === (aU = this.journal) || void 0 === aU || aU.videoQueued(UU.journalId, uU);
              break
            }
            const gU = this.uploader.openSegment("video", "video/mp4", this.slots, uU);
            this.segments.set(UU.journalId, {
              sequence: gU,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = UU.journalId, null === (tU = this.journal) || void 0 === tU || tU.videoQueued(UU.journalId, gU);
            break
          }
          case "videoPart": {
            var gU;
            if (null !== (gU = this.joiner) && void 0 !== gU && gU.owns(UU.journalId)) {
              const {
                index: uU,
                bytes: FU,
                meta: tU,
                completeUntilUs: aU,
                completeUntilIndex: gU
              } = UU;
              this.joiner.addPart(UU.journalId, {
                index: uU,
                bytes: FU,
                meta: tU,
                completeUntilUs: aU,
                completeUntilIndex: gU
              });
              break
            }
            const uU = this.segments.get(UU.journalId);
            void 0 !== uU && this.enqueuePart(UU.journalId, uU.sequence, UU);
            break
          }
          case "videoSegmentClosed": {
            var pU;
            if (null !== (pU = this.joiner) && void 0 !== pU && pU.owns(UU.journalId)) {
              var nU;
              if (this.openJournalId === UU.journalId && (this.openJournalId = null), UU.parts > 0) this.joiner.close(UU.journalId, UU.parts);
              else this.joiner.forget(UU.journalId), null === (nU = this.journal) || void 0 === nU || nU.videoSettled(UU.journalId);
              break
            }
            const uU = this.segments.get(UU.journalId);
            if (void 0 === uU) break;
            uU.totalParts = UU.parts, this.openJournalId === UU.journalId && (this.openJournalId = null), this.maybeDone(UU.journalId, uU);
            break
          }
        }
      }
      joinedStored(UU, uU, FU) {
        this.manifest.setVideoSegment(uU, FU.meta, null), this.storedWhole.set(uU, UU)
      }
      joinedHandedBack(UU, uU, FU, tU) {
        const aU = {
          sequence: uU,
          settledParts: 0,
          totalParts: tU,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(UU, aU), this.uploader.prefetchTargets("video", uU, "video/mp4", this.slots);
        for (const gU of FU) this.enqueuePart(UU, uU, gU)
      }
      enqueuePart(UU, uU, FU) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: FU.bytes,
          meta: {
            type: "video",
            meta: FU.meta,
            journalId: UU,
            index: FU.index,
            completeUntilUs: FU.completeUntilUs,
            completeUntilIndex: FU.completeUntilIndex
          },
          part: {
            sequence: uU,
            index: FU.index,
            slots: this.slots
          }
        })
      }
      landed(UU, uU) {
        if (null !== UU.completeUntilUs && UU.meta.endMs > UU.meta.startMs) {
          var FU, tU;
          const aU = this.segments.get(UU.journalId);
          void 0 !== aU && (aU.landedParts = UU.index + 1), this.manifest.setVideoSegment(uU, UU.meta, UU.index + 1), null === (FU = this.journal) || void 0 === FU || FU.videoPartLanded(UU.journalId, {
            partsLanded: UU.index + 1,
            completeUntilUs: UU.completeUntilUs,
            meta: UU.meta
          }, null !== (tU = UU.completeUntilIndex) && void 0 !== tU ? tU : 0)
        }
        this.settled(UU)
      }
      dropped(UU) {
        this.settled(UU), UU.journalId === this.openJournalId && UU.journalId !== this.cutJournalId && (this.cutJournalId = UU.journalId, this.cut())
      }
      listed(UU, uU) {
        if (null !== uU)
          for (const [tU, aU] of this.segments) aU.sequence === UU && (aU.listedParts = Math.max(aU.listedParts, uU), this.maybeDone(tU, aU));
        else {
          const uU = this.storedWhole.get(UU);
          var FU;
          void 0 !== uU && (this.storedWhole.delete(UU), null === (FU = this.journal) || void 0 === FU || FU.videoSettled(uU))
        }
      }
      settled(UU) {
        const uU = this.segments.get(UU.journalId);
        void 0 !== uU && (uU.settledParts++, this.maybeDone(UU.journalId, uU))
      }
      maybeDone(UU, uU) {
        if (null === uU.totalParts || uU.settledParts < uU.totalParts) return;
        const FU = uU.listedParts >= uU.landedParts;
        var tU, aU;
        uU.uploaded || (uU.uploaded = !0, this.uploader.closeSegment("video", uU.sequence), FU || null === (tU = this.journal) || void 0 === tU || tU.videoUploaded(UU));
        FU && (this.segments.delete(UU), null === (aU = this.journal) || void 0 === aU || aU.videoSettled(UU))
      }
    }
    var Iu = FU(4853),
      ku = FU(6221);
    class Bu {
      constructor(UU, uU) {
        this.deps = UU, this.videoStatus = uU, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new bu({
          onFirstCanvas: UU => {
            void 0 === UU.noVideo ? this.attachToCanvas(UU) : "recorded" === this.videoStatus && (this.deps.debug.videoUnavailableReason = UU.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: UU => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== UU.noVideo ? this.videoUnavailable(UU.noVideo) : null !== this.capture && (this.capture.start(UU), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: UU => {
            this.postToWorker({
              type: "resize",
              cssSize: UU
            })
          },
          onContextLost: () => {
            this.deps.telemetry.writeEvent("contextLost"), this.deps.manifest.flagCurrentGame("hadError")
          },
          onContextRestored: () => {
            this.deps.telemetry.writeEvent("contextRestored")
          }
        })
      }
      attachToCanvas(UU) {
        if (null !== this.deps.videoConfig && "recorded" === this.videoStatus) try {
          this.startVideo(UU, this.deps.videoConfig)
        } catch (uU) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", uU), this.videoUnavailable(`video couldn't start: ${uU instanceof Error?uU.message:String(uU)}`)
        }
      }
      startVideo(UU, uU) {
        var FU, tU, aU;
        const gU = new du,
          pU = (0, EU.n)(uU),
          nU = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          NU = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => dU), nU),
          dU = new ru(this.deps.uploader, pU, this.deps.manifest, this.deps.journal, nU, NU);
        gU.onmessage = UU => {
          this.onWorkerMessage(UU.data, dU)
        }, gU.onerror = UU => {
          console.error("Session replay video worker error.", UU.message), this.worker === gU && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${UU.message||"it didn't load"}`))
        }, this.worker = gU, this.uploads = dU, this.joiner = NU, this.deps.debug.joiner = null !== (FU = null === NU || void 0 === NU ? void 0 : NU.stats) && void 0 !== FU ? FU : null, this.videoStarted = !0, this.deps.stills.start();
        const AU = (0, XU.getOperatingSystem)(),
          oU = (0, MU.c)();
        this.postToWorker({
          type: "init",
          videoConfig: uU,
          partPlan: {
            ...pU,
            partDurationMs: uU.partDurationMs,
            keyframeIntervalMs: uU.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: uU.softwareEncoderPlatforms.includes(AU),
            preferQualityLatency: "ios" === AU
          },
          journalRecordingId: null !== (tU = null === (aU = this.deps.journal) || void 0 === aU ? void 0 : aU.recordingId) && void 0 !== tU ? tU : null
        });
        const WU = function(UU, uU, FU, tU) {
          const aU = tU && UU.streamGrabEngines.includes(FU) ? "stream" : UU.videoFrameGrabPlatforms.includes(uU) ? "videoFrame" : "bitmap";
          return {
            path: aU,
            frameCostFloorMs: Math.max(UU.captureFrameCostFloorMs, "stream" === aU ? 2.5 : 0, "ios" === uU ? 3.5 : 0)
          }
        }(uU, AU, oU, xu.isSupported() && !UU.renderer.endsWith("webgpu"));
        this.capture = new Lu(gU, uU.maxFps, {
          msPerSecond: uU.captureBudgetMsPerSecond,
          frameCostFloorMs: WU.frameCostFloorMs
        }, {
          path: WU.path,
          maxMacroblocks: uU.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: UU => {
            this.endVideo(), this.videoStopped("stopped_error", UU)
          },
          pausedChanged: ku.j
        }), this.capture.start(UU)
      }
      createJoiner(UU, uU, FU) {
        return new iu(UU, this.deps.recording.uploadToken, new uu(UU.url), {
          stored: (UU, FU, tU) => {
            uU().joinedStored(UU, FU, tU), this.deps.pageExit.segmentLanded()
          },
          handBack: (UU, FU, tU, aU) => {
            uU().joinedHandedBack(UU, FU, tU, aU)
          },
          cut: FU
        }, {
          wait: yu,
          nowMs: Date.now,
          maxHeldBytes: qu[this.deps.platformType]
        })
      }
      onWorkerMessage(UU, uU) {
        var FU, tU, aU, gU;
        switch (UU.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            uU.onWorkerMessage(UU, "videoSegmentOpened" === UU.type ? null === (FU = this.deps.dom()) || void 0 === FU ? void 0 : FU.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(UU, document.hidden);
            break;
          case "stats":
            aU = this.deps.debug, gU = UU.stats, aU.workerStats.push(gU), aU.workerStats.length > 120 && aU.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(UU.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = UU.level, null === (tU = this.capture) || void 0 === tU || tU.setMaxFps(UU.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, cU.d)(),
              level: UU.level,
              maxFps: UU.maxFps,
              reason: UU.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${UU.level} (${UU.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(UU.reason)
        }
      }
      videoUnavailable(UU) {
        var uU, FU;
        null === (uU = this.capture) || void 0 === uU || uU.stop(), this.capture = null, null === (FU = this.worker) || void 0 === FU || FU.terminate(), this.worker = null, this.videoStopped("stopped_error", UU)
      }
      videoStopped(UU, uU) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = uU, "stopped_error" === UU && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(UU, uU))
      }
      setVideoStatus(UU, uU) {
        this.videoStatus = UU, (0, Iu.g)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, ku.l)(UU, uU)
      }
      maybeLogStats(UU) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const uU = Math.round(1e3 * UU.encodedFrames / UU.windowMs);
        console.warn(`Session replay stats: ${uU} fps encoded, ${UU.encodeWidth}x${UU.encodeHeight} ${UU.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var UU;
        null === (UU = this.capture) || void 0 === UU || UU.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const uU = this.worker;
        this.worker = null, setTimeout((() => {
          null === uU || void 0 === uU || uU.terminate()
        }), 15e3)
      }
      postToWorker(UU) {
        var uU;
        null === (uU = this.worker) || void 0 === uU || uU.postMessage(UU)
      }
    }
    const Mu = 3 * SU.b / 4,
      Xu = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var Ru = FU(43303);
    const fu = {
        count: 1,
        maxBytes: EU.j
      },
      lu = "image/jpeg";
    class Ou {
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : SU.d;
        this.uploader = UU, this.manifest = uU, this.relay = FU, this.keepalive = tU, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(UU, uU) {
        let {
          bytes: FU,
          small: tU,
          atMs: aU
        } = UU;
        const gU = FU.byteLength <= fu.maxBytes ? FU : tU;
        null !== gU && (this.latest = {
          bytes: gU,
          small: tU,
          atMs: aU
        }, uU && this.upload())
      }
      upload() {
        var UU, uU;
        const FU = this.latest;
        if (this.stopped || null === FU || FU.atMs <= (null !== (UU = null === (uU = this.queued) || void 0 === uU ? void 0 : uU.atMs) && void 0 !== UU ? UU : -1 / 0)) return;
        const tU = this.takeSequence();
        this.queued = {
          atMs: FU.atMs,
          sequence: tU
        }, this.uploader.enqueue({
          kind: "still",
          contentType: lu,
          bytes: FU.bytes,
          meta: {
            type: "still",
            atMs: FU.atMs,
            sequence: tU
          },
          part: {
            sequence: tU,
            index: 0,
            slots: fu
          }
        })
      }
      landed(UU) {
        this.manifest.setStill(UU.atMs, UU.sequence), this.uploader.closeSegment("still", UU.sequence)
      }
      dropped(UU) {
        this.uploader.closeSegment("still", UU.sequence)
      }
      beacon() {
        var UU, uU, FU, tU;
        const aU = this.latest;
        if (this.stopped || null === aU || aU.atMs <= (null !== (UU = null === (uU = this.manifest.contents.still) || void 0 === uU ? void 0 : uU.atMs) && void 0 !== UU ? UU : -1 / 0)) return;
        const gU = (null === (FU = this.queued) || void 0 === FU ? void 0 : FU.atMs) === aU.atMs ? this.queued : null;
        if (null !== gU && this.keepalive.isInFlight(lu)) return void this.manifest.setStill(aU.atMs, gU.sequence);
        const pU = null !== (tU = null === gU || void 0 === gU ? void 0 : gU.sequence) && void 0 !== tU ? tU : this.nextSequence,
          nU = this.uploader.peekTarget("still", pU, 0);
        if (void 0 !== nU)
          for (const NU of [aU.bytes, aU.small])
            if (null !== NU && this.sendBeacon(nU, NU)) return null === gU && this.takeSequence(), void this.manifest.setStill(aU.atMs, pU)
      }
      sendBeacon(UU, uU) {
        var FU, tU;
        const aU = null !== (FU = null === (tU = this.relay) || void 0 === tU ? void 0 : tU.beacon({
          method: "POST",
          url: UU.url,
          fields: UU.fields
        }, uU, lu, this.keepalive)) && void 0 !== FU ? FU : null;
        if (null !== aU) return aU;
        const {
          form: gU,
          byteLength: pU
        } = (0, Ru.j)(UU, uU, lu);
        return this.keepalive.sendUploadBeacon(UU.url, gU, pU)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const UU = this.nextSequence++;
        return this.prefetchNext(), UU
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, lu, fu)
      }
    }
    var Tu = FU(6235),
      Hu = FU(43309),
      mu = FU(43312),
      wu = FU(43316),
      Yu = FU(8188),
      Vu = FU(8195);

    function Du(UU) {
      return 50 * Math.floor(UU / 50)
    }
    class UF {
      constructor() {
        this.writer = new Yu.e((0, cU.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(UU, uU) {
        null !== UU && (this.setActionBits(UU.getActionBits(), (0, cU.d)()), this.setPointerLocked(UU.isPointerLocked(), (0, cU.d)()), this.unsubscribers.push(UU.onKey(((UU, uU, FU, tU, aU, gU) => {
          const pU = (0, Vu.g)(UU);
          aU ? this.writer.writeKey(Du(gU), pU, uU, FU, tU) : 0 !== pU && null === (0, Vu.j)(UU) && this.writer.writeKey(Du(gU), 0, uU, FU, tU)
        })), UU.onActions(((UU, uU) => {
          this.setActionBits(UU, uU)
        })), UU.onPointerLock(((UU, uU) => {
          this.setPointerLocked(UU, uU)
        })))), this.unsubscribers.push((0, eu.F)((() => {
          const UU = (0, eu.i)();
          this.writer.writeFrame((0, cU.d)() - UU, UU), this.framesSinceFpsSample++, uU()
        })))
      }
      writeState(UU, uU) {
        this.writer.writeState((0, cU.d)(), {
          backingWidth: UU.canvas.width,
          backingHeight: UU.canvas.height,
          cssWidth: UU.cssWidth,
          cssHeight: UU.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: UU.renderer,
          pingMs: UU.pingMs,
          hidden: uU,
          qualityLevel: UU.qualityLevel
        })
      }
      writeEvent(UU) {
        this.writer.writeEvent((0, cU.d)(), UU)
      }
      sampleFps() {
        const UU = performance.now(),
          uU = UU - this.lastFpsSampleMs,
          FU = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = UU, this.framesSinceFpsSample = 0, 0 === FU || uU <= 0 ? null : 1e3 * FU / uU
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const UU = this.writer.chunkStartMs,
          uU = (0, cU.d)(),
          FU = this.writer.takeChunk(uU);
        return 0 !== this.actionBits && this.writer.writeActions(uU, this.actionBits), this.pointerLocked && this.writer.writeEvent(uU, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: FU,
          startMs: UU,
          endMs: uU
        }
      }
      stop() {
        for (const UU of this.unsubscribers) UU();
        this.unsubscribers = []
      }
      setPointerLocked(UU, uU) {
        UU !== this.pointerLocked && (this.pointerLocked = UU, this.writer.writeEvent(uU, UU ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(UU, uU) {
        UU !== this.actionBits && (this.actionBits = UU, this.writer.writeActions(Du(uU), UU))
      }
    }
    var uF = FU(6244),
      FF = FU(43320);
    class tF {
      constructor(UU, uU) {
        var FU;
        this.recording = UU, this.telemetry = new UF, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const tU = uU.dryRun ? null : null !== (FU = UU.partJoiner) && void 0 !== FU ? FU : null,
          aU = null === tU ? null : (0, VU.i)(Fu(tU)),
          pU = uU.dryRun ? new Ru.e : new Ru.i((0, JU.e)().segmentUploadUrl, {
            relay: aU
          }),
          NU = uU.dryRun ? function(UU) {
            var uU, FU, tU, aU;
            const pU = gU[UU],
              nU = TU("replayLowMemoryFps");
            return {
              ...pU,
              maxFps: null !== (uU = TU("replayMaxFps")) && void 0 !== uU ? uU : pU.maxFps,
              maxMacroblocks: null !== (FU = TU("replayMaxMacroblocks")) && void 0 !== FU ? FU : pU.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (tU = TU("replayCaptureBudgetMs")) && void 0 !== tU ? tU : pU.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (aU = TU("replayCaptureCostFloorMs")) && void 0 !== aU ? aU : pU.captureFrameCostFloorMs,
              softwareEncoderPlatforms: HU("replayEncoder", "software", "hardware", pU.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: HU("replayGrab", "videoFrame", "bitmap", pU.videoFrameGrabPlatforms),
              streamGrabEngines: mU(pU.streamGrabEngines),
              lowMemoryVideo: null === nU ? pU.lowMemoryVideo : {
                ...pU.lowMemoryVideo,
                maxFps: nU
              }
            }
          }(uU.platformType) : UU.videoConfig && (dU = UU.videoConfig, AU = uU.platformType, {
            ...gU[AU],
            ...dU
          });
        var dU, AU;
        const oU = (0, uF.c)(NU);
        this.videoConfig = NU && (0, uF.g)(NU), (0, Iu.g)("recorded" === oU ? "video" : "dom_only", UU), this.manifest = new IU(UU.recordingId, UU.uploadToken, !uU.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: UU.expiresAtMs - 6e4,
          onSend: UU => {
            var uU;
            null === (uU = this.journal) || void 0 === uU || uU.manifestSent(UU)
          },
          onListed: UU => {
            let {
              list: uU,
              value: FU
            } = UU;
            var tU, aU;
            if ("videoSegments" === uU) null === (tU = this.video.uploads) || void 0 === tU || tU.listed(FU.sequence, null !== (aU = FU.parts) && void 0 !== aU ? aU : null);
            else if ("telemetrySegments" === uU) {
              var gU;
              null === (gU = this.journal) || void 0 === gU || gU.telemetrySettled(FU.sequence)
            } else {
              var pU;
              null === (pU = this.journal) || void 0 === pU || pU.domSettled(FU.sequence)
            }
          }
        }), !uU.dryRun && wu.e.supported && (this.journal = new gu(new wu.e, UU, this.manifest.contents, (0, JU.e)())), this.debug = function() {
          const UU = {
            stoppedReason: null,
            videoUnavailableReason: null,
            uploadBacklogBytes: 0,
            uploadedBytesByKind: {},
            droppedSegments: 0,
            workerStats: [],
            qualityChanges: [],
            captureFrameCost: null,
            joiner: null
          };
          return window.sessionReplayDebug = UU, UU
        }(), this.uploader = new Qu(pU, UU.uploadToken, {
          ...Eu,
          maxBacklogBytes: Xu[uU.platformType],
          wait: yu
        }, {
          onUploaded: (UU, uU) => {
            var FU;
            this.debug.uploadedBytesByKind[UU.kind] = (null !== (FU = this.debug.uploadedBytesByKind[UU.kind]) && void 0 !== FU ? FU : 0) + UU.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(UU.meta, uU, UU.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (UU, uU, FU) => {
            var tU;
            if (console.warn(`Session replay dropped a ${UU.kind} segment: ${uU}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === UU.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (tU = this.video.uploads) || void 0 === tU || tU.dropped(UU.meta);
            else if ("still" === UU.meta.type) this.stills.dropped(UU.meta);
            else if ("telemetry" === UU.meta.type && null !== FU) {
              var aU;
              null === (aU = this.journal) || void 0 === aU || aU.telemetrySettled(FU)
            } else if ("dom" === UU.meta.type && null !== FU) {
              var gU;
              null === (gU = this.journal) || void 0 === gU || gU.domSettled(FU)
            }
          },
          onStopped: UU => {
            this.stop(`uploads refused: ${UU}`)
          }
        }), this.stills = new Ou(this.uploader, this.manifest, aU), this.pageExit = new pu({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var UU, uU;
            null === (UU = this.dom) || void 0 === UU || UU.cut(), null === (uU = this.dom) || void 0 === uU || uU.cutAfterNextBatch()
          },
          postToWorker: UU => {
            this.video.postToWorker(UU)
          },
          writeEvent: UU => {
            this.telemetry.writeEvent(UU)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var UU;
            null === (UU = this.video.joiner) || void 0 === UU || UU.releaseAll()
          }
        }), this.video = new Bu({
          recording: UU,
          videoConfig: this.videoConfig,
          joinerAccess: tU,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: uU.dryRun ? {
            logStats: !0 === fU.g.getItem("replayLogStats")
          } : OU,
          platformType: uU.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, oU);
        const WU = uU.dryRun ? function() {
          var UU;
          const uU = null !== (UU = (0, lU.e)() ? RU.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== UU ? UU : fU.g.getItem("replayPostHogHost");
          return "string" === typeof uU && uU.length > 0 ? {
            apiHost: uU,
            projectApiKey: "dry-run"
          } : null
        }() : UU.posthog;
        if (this.ownFpsMonitor = null === WU ? new FF.d({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, nU.h.subscribe("sessionReplayLowFps", (UU => {
            let {
              low: uU
            } = UU;
            this.isStopped || this.onLowFps(uU)
          })), nU.h.subscribe("sessionReplayStayProgress", (UU => {
            !this.isStopped && this.manifest.updateCurrentStay(UU) && this.manifest.sendSoon()
          })), nU.h.subscribe("sessionReplayGameQuit", (UU => {
            let {
              reasons: uU,
              gameName: FU
            } = UU;
            uU.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(FU) && this.pageExit.sendManifest()
          })), null !== uU.currentGame && (this.listStay(uU.currentGame), nU.h.ao("sessionReplayStayOpened", uU.currentGame.gameNameWithVariation)), this.start(UU.expiresAtMs), this.dom = null, null !== WU) {
          const FU = new PU(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: UU => this.isStopped || this.pageExit.isHiding || document.hidden && !UU
          }, this.journal, new hU.b, uU.dryRun ? null : new BU(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = FU, (0, ku.e)({
            recording: UU,
            posthog: WU,
            videoStatus: this.video.videoStatus,
            dryRun: uU.dryRun,
            onDomBatch: UU => {
              FU.add(UU)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var UU, uU;
        return null !== (UU = null === (uU = this.videoConfig) || void 0 === uU ? void 0 : uU.manifestIntervalMs) && void 0 !== UU ? UU : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(UU) {
        const {
          lobbyName: uU,
          ...FU
        } = UU;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === uU ? FU : {
          ...FU,
          lobbyName: uU
        })
      }
      gameJoined(UU) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(UU), nU.h.ao("sessionReplayStayOpened", UU.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(UU, uU) {
        this.isStopped || (this.manifest.addCreatorGrant(UU, uU), this.manifest.send())
      }
      onLowFps(UU) {
        this.lowFpsOpen = UU, UU && this.manifest.flagCurrentGame("lowFps")
      }
      start(UU) {
        const uU = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var UU;
          this.flushTelemetry(), null === (UU = this.dom) || void 0 === UU || UU.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, UU - Date.now() - 6e4))), this.pageExit.listen(uU), this.telemetry.attach((0, mu.e)(), (() => {
          var UU;
          null === (UU = this.video.capture) || void 0 === UU || UU.onAfterRender()
        }));
        for (const FU of ["error", "unhandledrejection"]) window.addEventListener(FU, (UU => {
          (0, Hu.e)(UU) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: uU
        });
        (0, uF.e)((() => {
          this.video.onCellular()
        }), uU), null !== this.journal && (0, Tu.d)(uU)
      }
      stop(UU) {
        var uU, FU;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${UU}`), this.debug.stoppedReason = UU, this.lifetime.abort();
          for (const UU of this.timers) clearTimeout(UU);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, ku.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (uU = this.dom) || void 0 === uU || uU.cut(), null === (FU = this.dom) || void 0 === FU || FU.close(), this.video.endVideo(), this.manifest.send(), (0, Iu.g)("events_only", this.recording)
        }
      }
      onStateTick() {
        var UU, uU;
        const FU = this.video.canvasWatch.check();
        if (null === FU) return;
        const {
          cssSize: tU
        } = this.video.canvasWatch, aU = pU.b.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (UU = FU.backing) && void 0 !== UU ? UU : FU.canvas,
          cssWidth: tU.width,
          cssHeight: tU.height,
          renderer: FU.renderer,
          pingMs: aU,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= Mu && this.flushTelemetry();
        const gU = this.telemetry.sampleFps(),
          nU = document.hidden ? null : gU;
        if (null === (uU = this.ownFpsMonitor) || void 0 === uU || uU.addSample(nU, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: nU,
            pingMs: aU
          }), null !== this.video.capture) {
          const {
            averageMs: UU,
            fps: uU,
            grabPath: FU
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: UU,
            budgetFps: uU,
            grabPath: FU
          }
        }
      }
      onSegmentUploaded(UU, uU, FU) {
        var tU;
        if ("video" === UU.type) null === (tU = this.video.uploads) || void 0 === tU || tU.landed(UU, uU);
        else if ("still" === UU.type) this.stills.landed(UU);
        else if ("dom" === UU.type) {
          var aU;
          null === (aU = this.journal) || void 0 === aU || aU.domLanded(uU, UU.chunk), this.manifest.addDomSegment({
            sequence: uU,
            ...UU.chunk
          })
        } else {
          var gU;
          null === (gU = this.journal) || void 0 === gU || gU.telemetryLanded(uU, FU, UU.startMs, UU.endMs), this.manifest.addTelemetrySegment(uU, UU.startMs, UU.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: UU,
          startMs: uU,
          endMs: FU
        } = this.telemetry.takeChunk(), tU = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: UU,
          meta: {
            type: "telemetry",
            startMs: uU,
            endMs: FU
          }
        });
        var aU;
        null !== tU && (null === (aU = this.journal) || void 0 === aU || aU.telemetryQueued(tU, UU, uU, FU));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  36724: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      f: () => aU,
      i: () => nU,
      l: () => gU,
      p: () => pU
    });
    const tU = 4194304,
      aU = 16777216,
      gU = 25,
      pU = 4096,
      nU = 8192
  },
  36722: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      d: () => NU,
      g: () => aU,
      k: () => nU,
      m: () => pU,
      o: () => AU,
      r: () => dU,
      s: () => oU
    });
    var tU = FU(36724);
    const aU = "/v1/part",
      gU = "/v1/finish",
      pU = "/v1/release",
      nU = "/v1/relay",
      NU = tU.e,
      dU = 6e4,
      AU = 15e3;

    function oU(UU) {
      return Math.ceil(UU / 16384 * 1e3)
    }
  },
  8188: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => EU,
      g: () => yU
    });
    var tU = FU(8195);
    const aU = 827609666,
      gU = 2,
      pU = 1,
      nU = 13,
      NU = 1,
      dU = 2,
      AU = 3,
      oU = 4,
      WU = 5,
      KU = 7,
      xU = 19,
      LU = 6,
      eU = 7,
      bU = 7,
      qU = 1,
      CU = 2,
      vU = 4,
      iU = 65535,
      sU = 10,
      GU = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      PU = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function hU(UU) {
      return Math.max(0, Math.min(iU, Math.round(UU)))
    }
    class EU {
      constructor(UU) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(UU)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - nU
      }
      writeFrame(UU, uU) {
        this.reserve(KU);
        const FU = this.view,
          tU = this.length;
        FU.setUint8(tU, NU), FU.setUint32(tU + 1, this.timeUnits(UU), !0), FU.setUint16(tU + 5, hU(100 * uU), !0), this.length += KU
      }
      writeState(UU, uU) {
        this.reserve(xU);
        const FU = this.view,
          tU = this.length;
        FU.setUint8(tU, dU), FU.setUint32(tU + 1, this.timeUnits(UU), !0), FU.setUint16(tU + 5, hU(uU.backingWidth), !0), FU.setUint16(tU + 7, hU(uU.backingHeight), !0), FU.setUint16(tU + 9, hU(uU.cssWidth), !0), FU.setUint16(tU + 11, hU(uU.cssHeight), !0), FU.setUint16(tU + 13, hU(100 * uU.devicePixelRatio), !0), FU.setUint8(tU + 15, GU.indexOf(uU.renderer)), FU.setUint16(tU + 16, null === uU.pingMs ? iU : hU(Math.min(uU.pingMs, iU - 1)), !0), FU.setUint8(tU + 18, (uU.hidden ? 1 : 0) | (7 & uU.qualityLevel) << 1), this.length += xU
      }
      writeEvent(UU, uU) {
        this.reserve(LU);
        const FU = this.length;
        this.view.setUint8(FU, AU), this.view.setUint32(FU + 1, this.timeUnits(UU), !0), this.view.setUint8(FU + 5, PU.indexOf(uU)), this.length += LU
      }
      writeActions(UU, uU) {
        this.reserve(eU);
        const FU = this.length;
        this.view.setUint8(FU, oU), this.view.setUint32(FU + 1, this.timeUnits(UU), !0), this.view.setUint16(FU + 5, uU, !0), this.length += eU
      }
      writeKey(UU, uU, FU, tU, aU) {
        this.reserve(bU);
        const gU = this.length;
        this.view.setUint8(gU, WU), this.view.setUint32(gU + 1, this.timeUnits(UU), !0), this.view.setUint8(gU + 5, uU), this.view.setUint8(gU + 6, (FU ? qU : 0) | (tU ? CU : 0) | (aU ? vU : 0)), this.length += bU
      }
      takeChunk(UU) {
        const uU = this.buffer.slice(0, this.length);
        return this.startChunk(UU), uU
      }
      startChunk(UU) {
        this.baseEpochMs = UU, this.view.setUint32(0, aU, !0), this.view.setUint8(4, gU), this.view.setFloat64(5, UU, !0), this.length = nU
      }
      timeUnits(UU) {
        return Math.max(0, Math.round((UU - this.baseEpochMs) * sU))
      }
      reserve(UU) {
        if (this.length + UU <= this.buffer.byteLength) return;
        const uU = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(uU).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = uU, this.view = new DataView(uU)
      }
    }

    function yU(UU) {
      const uU = new DataView(UU),
        FU = UU.byteLength < nU ? 0 : uU.getUint8(4);
      if (FU < pU || FU > gU || uU.getUint32(0, !0) !== aU) throw new Error(`Not a version ${pU}-${gU} replay telemetry chunk`);
      const hU = uU.getFloat64(5, !0),
        EU = {
          baseEpochMs: hU,
          inputRecorded: FU >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        yU = UU => hU + uU.getUint32(UU, !0) / sU;
      let cU = nU;
      for (; cU < UU.byteLength;) {
        const UU = uU.getUint8(cU);
        if (UU === NU) EU.frames.push({
          atMs: yU(cU + 1),
          cpuFrameMs: uU.getUint16(cU + 5, !0) / 100
        }), cU += KU;
        else if (UU === dU) {
          var zU;
          const UU = uU.getUint16(cU + 16, !0),
            FU = uU.getUint8(cU + 18);
          EU.states.push({
            atMs: yU(cU + 1),
            backingWidth: uU.getUint16(cU + 5, !0),
            backingHeight: uU.getUint16(cU + 7, !0),
            cssWidth: uU.getUint16(cU + 9, !0),
            cssHeight: uU.getUint16(cU + 11, !0),
            devicePixelRatio: uU.getUint16(cU + 13, !0) / 100,
            renderer: null !== (zU = GU[uU.getUint8(cU + 15)]) && void 0 !== zU ? zU : "unknown",
            pingMs: UU === iU ? null : UU,
            hidden: 1 === (1 & FU),
            qualityLevel: FU >> 1 & 7
          }), cU += xU
        } else if (UU === AU) {
          var JU;
          EU.events.push({
            atMs: yU(cU + 1),
            event: null !== (JU = PU[uU.getUint8(cU + 5)]) && void 0 !== JU ? JU : "none"
          }), cU += LU
        } else if (UU === oU && EU.inputRecorded) EU.actions.push({
          atMs: yU(cU + 1),
          bits: uU.getUint16(cU + 5, !0)
        }), cU += eU;
        else {
          if (UU !== WU || !EU.inputRecorded) throw new Error(`Unknown replay telemetry record type ${UU} at byte ${cU}`);
          {
            var SU;
            const UU = uU.getUint8(cU + 6);
            EU.keys.push({
              atMs: yU(cU + 1),
              code: null !== (SU = tU.d[uU.getUint8(cU + 5)]) && void 0 !== SU ? SU : tU.d[0],
              down: 0 !== (UU & qU),
              bound: 0 !== (UU & CU),
              inPlay: 0 !== (UU & vU)
            }), cU += bU
          }
        }
      }
      return EU
    }
  },
  39003: UU => {
    UU.exports = function(UU, uU, FU, tU) {
      var aU = self || window;
      try {
        try {
          var gU;
          try {
            gU = new aU.Blob([UU])
          } catch (dU) {
            (gU = new(aU.BlobBuilder || aU.WebKitBlobBuilder || aU.MozBlobBuilder || aU.MSBlobBuilder)).append(UU), gU = gU.getBlob()
          }
          var pU = aU.URL || aU.webkitURL,
            nU = pU.createObjectURL(gU),
            NU = new aU[uU](nU, FU);
          return pU.revokeObjectURL(nU), NU
        } catch (dU) {
          return new aU[uU]("data:application/javascript,".concat(encodeURIComponent(UU)), FU)
        }
      } catch (dU) {
        if (!tU) throw Error("Inline worker is not supported");
        return new aU[uU](tU, FU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);