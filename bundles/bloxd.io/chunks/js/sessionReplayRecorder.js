export const id = 64;
export const ids = [64];
export const modules = {
  41401: (JJ, ZJ, cJ) => {
    function eJ() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function sJ(JJ) {
      return JJ instanceof Uint8Array && (!eJ() || !Buffer.isBuffer(JJ))
    }

    function nJ(JJ) {
      return JJ instanceof ArrayBuffer
    }

    function WJ(JJ) {
      return !!eJ() && Buffer.isBuffer(JJ)
    }
    var PJ = cJ(41407).e,
      xJ = cJ(41409).b,
      FJ = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    ZJ.c = function(JJ) {
      if (!sJ(JJ) && !nJ(JJ) && !WJ(JJ)) throw new TypeError(FJ);
      var ZJ = !1,
        cJ = !1;
      sJ(JJ) ? ZJ = !0 : nJ(JJ) && (cJ = !0, JJ = new Uint8Array(JJ));
      var eJ, PJ, iJ, hJ = new xJ(JJ),
        SJ = hJ.maxCompressedLength();
      if (ZJ ? (eJ = new Uint8Array(SJ), iJ = hJ.compressToBuffer(eJ)) : cJ ? (eJ = new ArrayBuffer(SJ), PJ = new Uint8Array(eJ), iJ = hJ.compressToBuffer(PJ)) : (eJ = Buffer.alloc(SJ), iJ = hJ.compressToBuffer(eJ)), !eJ.slice) {
        var RJ = new Uint8Array(Array.prototype.slice.call(eJ, 0, iJ));
        if (ZJ) return RJ;
        if (cJ) return RJ.buffer;
        throw new Error("Not implemented")
      }
      return eJ.slice(0, iJ)
    }
  },
  41409: (JJ, ZJ) => {
    var cJ = new Array(15);

    function eJ(JJ, ZJ) {
      return 506832829 * JJ >>> ZJ
    }

    function sJ(JJ, ZJ) {
      return JJ[ZJ] + (JJ[ZJ + 1] << 8) + (JJ[ZJ + 2] << 16) + (JJ[ZJ + 3] << 24)
    }

    function nJ(JJ, ZJ, cJ) {
      return JJ[ZJ] === JJ[cJ] && JJ[ZJ + 1] === JJ[cJ + 1] && JJ[ZJ + 2] === JJ[cJ + 2] && JJ[ZJ + 3] === JJ[cJ + 3]
    }

    function WJ(JJ, ZJ, cJ, eJ, sJ) {
      return cJ <= 60 ? (eJ[sJ] = cJ - 1 << 2, sJ += 1) : cJ < 256 ? (eJ[sJ] = 240, eJ[sJ + 1] = cJ - 1, sJ += 2) : (eJ[sJ] = 244, eJ[sJ + 1] = cJ - 1 & 255, eJ[sJ + 2] = cJ - 1 >>> 8, sJ += 3),
        function(JJ, ZJ, cJ, eJ, sJ) {
          var nJ;
          for (nJ = 0; nJ < sJ; nJ++) cJ[eJ + nJ] = JJ[ZJ + nJ]
        }(JJ, ZJ, eJ, sJ, cJ), sJ + cJ
    }

    function PJ(JJ, ZJ, cJ, eJ) {
      return eJ < 12 && cJ < 2048 ? (JJ[ZJ] = 1 + (eJ - 4 << 2) + (cJ >>> 8 << 5), JJ[ZJ + 1] = 255 & cJ, ZJ + 2) : (JJ[ZJ] = 2 + (eJ - 1 << 2), JJ[ZJ + 1] = 255 & cJ, JJ[ZJ + 2] = cJ >>> 8, ZJ + 3)
    }

    function xJ(JJ, ZJ, cJ, eJ) {
      for (; eJ >= 68;) ZJ = PJ(JJ, ZJ, cJ, 64), eJ -= 64;
      return eJ > 64 && (ZJ = PJ(JJ, ZJ, cJ, 60), eJ -= 60), PJ(JJ, ZJ, cJ, eJ)
    }

    function FJ(JJ, ZJ, PJ, FJ, iJ) {
      for (var hJ = 1; 1 << hJ <= PJ && hJ <= 14;) hJ += 1;
      var SJ = 32 - (hJ -= 1);
      "undefined" === typeof cJ[hJ] && (cJ[hJ] = new Uint16Array(1 << hJ));
      var RJ, CJ = cJ[hJ];
      for (RJ = 0; RJ < CJ.length; RJ++) CJ[RJ] = 0;
      var tJ, gJ, pJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ, EJ = ZJ + PJ,
        HJ = ZJ,
        aJ = ZJ,
        vJ = !0;
      if (PJ >= 15)
        for (tJ = EJ - 15, pJ = eJ(sJ(JJ, ZJ += 1), SJ); vJ;) {
          IJ = 32, qJ = ZJ;
          do {
            if (gJ = pJ, wJ = IJ >>> 5, IJ += 1, qJ = (ZJ = qJ) + wJ, ZJ > tJ) {
              vJ = !1;
              break
            }
            pJ = eJ(sJ(JJ, qJ), SJ), jJ = HJ + CJ[gJ], CJ[gJ] = ZJ - HJ
          } while (!nJ(JJ, ZJ, jJ));
          if (!vJ) break;
          iJ = WJ(JJ, aJ, ZJ - aJ, FJ, iJ);
          do {
            for (LJ = ZJ, AJ = 4; ZJ + AJ < EJ && JJ[ZJ + AJ] === JJ[jJ + AJ];) AJ += 1;
            if (ZJ += AJ, iJ = xJ(FJ, iJ, LJ - jJ, AJ), aJ = ZJ, ZJ >= tJ) {
              vJ = !1;
              break
            }
            CJ[eJ(sJ(JJ, ZJ - 1), SJ)] = ZJ - 1 - HJ, jJ = HJ + CJ[bJ = eJ(sJ(JJ, ZJ), SJ)], CJ[bJ] = ZJ - HJ
          } while (nJ(JJ, ZJ, jJ));
          if (!vJ) break;
          pJ = eJ(sJ(JJ, ZJ += 1), SJ)
        }
      return aJ < EJ && (iJ = WJ(JJ, aJ, EJ - aJ, FJ, iJ)), iJ
    }

    function iJ(JJ) {
      this.array = JJ
    }
    iJ.prototype.maxCompressedLength = function() {
      var JJ = this.array.length;
      return 32 + JJ + Math.floor(JJ / 6)
    }, iJ.prototype.compressToBuffer = function(JJ) {
      var ZJ, cJ = this.array,
        eJ = cJ.length,
        sJ = 0,
        nJ = 0;
      for (nJ = function(JJ, ZJ, cJ) {
          do {
            ZJ[cJ] = 127 & JJ, (JJ >>>= 7) > 0 && (ZJ[cJ] += 128), cJ += 1
          } while (JJ > 0);
          return cJ
        }(eJ, JJ, nJ); sJ < eJ;) nJ = FJ(cJ, sJ, ZJ = Math.min(eJ - sJ, 65536), JJ, nJ), sJ += ZJ;
      return nJ
    }, ZJ.b = iJ
  },
  41407: (JJ, ZJ) => {
    var cJ = [0, 255, 65535, 16777215, 4294967295];

    function eJ(JJ, ZJ, cJ, eJ, sJ) {
      var nJ;
      for (nJ = 0; nJ < sJ; nJ++) cJ[eJ + nJ] = JJ[ZJ + nJ]
    }

    function sJ(JJ, ZJ, cJ, eJ) {
      var sJ;
      for (sJ = 0; sJ < eJ; sJ++) JJ[ZJ + sJ] = JJ[ZJ - cJ + sJ]
    }

    function nJ(JJ) {
      this.array = JJ, this.pos = 0
    }
    nJ.prototype.readUncompressedLength = function() {
      for (var JJ, ZJ, cJ = 0, eJ = 0; eJ < 32 && this.pos < this.array.length;) {
        if (JJ = this.array[this.pos], this.pos += 1, (ZJ = 127 & JJ) << eJ >>> eJ !== ZJ) return -1;
        if (cJ |= ZJ << eJ, JJ < 128) return cJ;
        eJ += 7
      }
      return -1
    }, nJ.prototype.uncompressToBuffer = function(JJ) {
      for (var ZJ, nJ, WJ, PJ, xJ = this.array, FJ = xJ.length, iJ = this.pos, hJ = 0; iJ < xJ.length;)
        if (ZJ = xJ[iJ], iJ += 1, 0 === (3 & ZJ)) {
          if ((nJ = 1 + (ZJ >>> 2)) > 60) {
            if (iJ + 3 >= FJ) return !1;
            WJ = nJ - 60, nJ = 1 + ((nJ = xJ[iJ] + (xJ[iJ + 1] << 8) + (xJ[iJ + 2] << 16) + (xJ[iJ + 3] << 24)) & cJ[WJ]), iJ += WJ
          }
          if (iJ + nJ > FJ) return !1;
          eJ(xJ, iJ, JJ, hJ, nJ), iJ += nJ, hJ += nJ
        } else {
          switch (3 & ZJ) {
            case 1:
              nJ = 4 + (ZJ >>> 2 & 7), PJ = xJ[iJ] + (ZJ >>> 5 << 8), iJ += 1;
              break;
            case 2:
              if (iJ + 1 >= FJ) return !1;
              nJ = 1 + (ZJ >>> 2), PJ = xJ[iJ] + (xJ[iJ + 1] << 8), iJ += 2;
              break;
            case 3:
              if (iJ + 3 >= FJ) return !1;
              nJ = 1 + (ZJ >>> 2), PJ = xJ[iJ] + (xJ[iJ + 1] << 8) + (xJ[iJ + 2] << 16) + (xJ[iJ + 3] << 24), iJ += 4
          }
          if (0 === PJ || PJ > hJ) return !1;
          sJ(JJ, hJ, PJ, nJ), hJ += nJ
        } return !0
    }, ZJ.e = nJ
  },
  41390: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      SessionReplayRecorder: () => ec
    });
    const eJ = {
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
        skipLowMemoryDevices: !1
      },
      sJ = {
        ...eJ,
        maxFps: 15,
        bitrate: 5e5,
        maxMacroblocks: 2040,
        captureBudgetMsPerSecond: 60,
        skipLowMemoryDevices: !0
      },
      nJ = {
        desktop: eJ,
        mobile: sJ,
        tablet: sJ
      };
    var WJ = cJ(3950),
      PJ = cJ(18);
    const xJ = 4194304,
      FJ = 16777216;
    var iJ = cJ(4716);
    const hJ = [2, 4, 9, 3],
      SJ = iJ.e,
      RJ = [SJ.MouseInteraction, SJ.MouseMove, SJ.TouchMove],
      CJ = [SJ.MouseMove, SJ.MouseInteraction, SJ.Scroll, SJ.ViewportResize, SJ.Input, SJ.TouchMove, SJ.MediaInteraction, SJ.Drag],
      tJ = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function gJ(JJ) {
      if ("object" !== typeof JJ || null === JJ || Array.isArray(JJ)) return !1;
      const ZJ = JJ.timestamp;
      return "number" === typeof ZJ && ZJ > 0 && ZJ <= 864e13
    }

    function pJ(JJ) {
      var ZJ;
      return JJ.type === iJ.d.IncrementalSnapshot ? null === (ZJ = JJ.data) || void 0 === ZJ ? void 0 : ZJ.source : void 0
    }
    class qJ {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(JJ) {
        this.eventCount++;
        const ZJ = pJ(JJ);
        this.timestamps.push(JJ.timestamp), this.active.push(function(JJ) {
          var ZJ;
          return CJ.includes(pJ(JJ)) || JJ.type === iJ.d.Custom && (null === (ZJ = JJ.data) || void 0 === ZJ ? void 0 : ZJ.tag) === iJ.k.active
        }(JJ));
        const cJ = function(JJ) {
          var ZJ;
          const cJ = JJ.data;
          if (JJ.type === iJ.d.Custom && "$json_ld" === (null === cJ || void 0 === cJ ? void 0 : cJ.tag)) return;
          const eJ = "string" === typeof(null === cJ || void 0 === cJ ? void 0 : cJ.href) ? cJ.href.trim() : void 0,
            sJ = "string" === typeof(null === cJ || void 0 === cJ || null === (ZJ = cJ.payload) || void 0 === ZJ ? void 0 : ZJ.href) ? cJ.payload.href.trim() : void 0;
          return eJ || sJ || void 0
        }(JJ);
        cJ && this.addUrl(cJ), ZJ === SJ.MouseInteraction && hJ.includes(JJ.data.type) && this.clickCount++, ZJ === SJ.Input && this.keypressCount++, RJ.includes(ZJ) && this.mouseActivityCount++;
        const eJ = JJ.data;
        if (JJ.type === iJ.d.Plugin && "rrweb/console@1" === (null === eJ || void 0 === eJ ? void 0 : eJ.plugin)) {
          var sJ;
          const JJ = tJ.get(null === (sJ = eJ.payload) || void 0 === sJ ? void 0 : sJ.level);
          "warn" === JJ ? this.consoleWarnCount++ : "error" === JJ ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(JJ) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: JJ,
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
      addUrl(JJ) {
        const ZJ = JJ.slice(0, 4096);
        this.firstUrl ??= ZJ, this.urls.size < 25 && !this.urls.has(ZJ) && this.urlsLength + ZJ.length <= 8192 && (this.urls.add(ZJ), this.urlsLength += ZJ.length)
      }
      activeMs() {
        var JJ;
        const ZJ = this.timestamps.map(((JJ, ZJ) => ZJ)).sort(((JJ, ZJ) => this.timestamps[JJ] - this.timestamps[ZJ]));
        let cJ = 0,
          eJ = null,
          sJ = 0;
        for (const WJ of ZJ) {
          const JJ = this.timestamps[WJ],
            ZJ = this.active[WJ],
            PJ = !eJ || ZJ && !eJ.isActive || eJ.isActive && sJ + 5e3 < JJ;
          var nJ;
          if (sJ = ZJ ? JJ : sJ, PJ) null !== (nJ = eJ) && void 0 !== nJ && nJ.isActive && (cJ += Math.max(1, eJ.end - eJ.start)), eJ = {
            start: JJ,
            end: JJ,
            isActive: ZJ
          };
          else eJ.end = JJ
        }
        return null !== (JJ = eJ) && void 0 !== JJ && JJ.isActive && (cJ += Math.max(1, eJ.end - eJ.start)), Math.floor(cJ)
      }
    }
    const jJ = 5592405.333333333;
    class IJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = JJ, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new qJ, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get Yh() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(JJ) {
        const ZJ = JJ.events.filter(gJ),
          cJ = ZJ.map((ZJ => JSON.stringify([JJ.windowId, ZJ]) + "\n"));
        if (0 === cJ.length) return [];
        const eJ = [],
          sJ = cJ.reduce(((JJ, ZJ) => JJ + ZJ.length), 0);
        !this.Yh && this.chars + sJ > this.chunkChars && eJ.push(this.finish());
        let nJ = !1;
        return ZJ.forEach(((JJ, ZJ) => {
          const sJ = cJ[ZJ];
          !this.Yh && this.chars + sJ.length > this.chunkChars && (eJ.push(this.finish()), nJ = !1), nJ || (this.counter.addMessage(), nJ = !0), this.counter.addEvent(JJ), this.lines.push(sJ), this.chars += sJ.length, this.startMs = Math.min(this.startMs, JJ.timestamp), this.endMs = Math.max(this.endMs, JJ.timestamp), this.holdsSnapshot ||= JJ.type === iJ.d.FullSnapshot || JJ.type === iJ.d.Meta
        })), eJ.filter((JJ => null !== JJ))
      }
      finish() {
        if (this.Yh) return null;
        const {
          startMs: JJ,
          endMs: ZJ,
          counter: cJ,
          holdsSnapshot: eJ,
          chunkIndex: sJ,
          tailedChars: nJ
        } = this, WJ = {
          text: this.lines.join(""),
          startMs: JJ,
          endMs: ZJ,
          counter: cJ,
          holdsSnapshot: eJ,
          chunkIndex: sJ,
          tailedChars: nJ
        };
        return this.reset(), WJ
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > jJ) return null;
        const JJ = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, JJ
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new qJ, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function wJ(JJ) {
      let {
        text: ZJ
      } = JJ;
      return ZJ.length <= jJ
    }

    function LJ(JJ) {
      const {
        text: ZJ,
        startMs: cJ,
        endMs: eJ,
        counter: sJ,
        chunkIndex: nJ,
        tailedChars: WJ
      } = JJ;
      return WJ !== ZJ.length && wJ(JJ) ? {
        chunkIndex: nJ,
        fromChar: WJ,
        text: ZJ.slice(WJ),
        startMs: cJ,
        endMs: eJ,
        summary: sJ.finish(0)
      } : null
    }

    function AJ(JJ, ZJ) {
      let {
        startMs: cJ,
        endMs: eJ,
        counter: sJ,
        holdsSnapshot: nJ
      } = JJ, {
        bytes: WJ,
        inflatedBytes: PJ
      } = ZJ;
      return WJ.byteLength > xJ || PJ > FJ ? (console.warn(`Session replay: dropped a ${PJ}-byte page recording chunk, over the size limits`), null) : {
        bytes: WJ,
        startMs: cJ,
        endMs: eJ,
        summary: sJ.finish(PJ),
        holdsSnapshot: nJ
      }
    }
    var bJ = cJ(41398);
    class EJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.uploader = JJ, this.timing = ZJ, this.journal = cJ, this.packer = eJ, this.writer = new IJ, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(JJ) {
        this.pack(this.writer.add(JJ)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const ZJ = this.journal;
        null === ZJ || null !== this.tailTimer || this.writer.Yh || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const JJ = this.writer.takeTail();
          null !== JJ && ZJ.domTail(JJ)
        }), 3e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const JJ = this.writer.finish();
        this.pack(null === JJ ? [] : [JJ])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.Yh) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const JJ = this.packing[this.packing.length - 1];
        return void 0 !== JJ ? new Promise((ZJ => {
          const cJ = JJ.onQueued;
          JJ.onQueued = () => {
            null === cJ || void 0 === cJ || cJ(), ZJ()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(JJ) {
        const ZJ = JJ.filter((JJ => {
            const ZJ = function(JJ) {
              let {
                text: ZJ
              } = JJ;
              return ZJ.length <= FJ || (console.warn(`Session replay: dropped a page recording chunk of ${ZJ.length} characters, over the size limits`), !1)
            }(JJ);
            var cJ;
            ZJ || (null === (cJ = this.journal) || void 0 === cJ || cJ.domTailDropped(JJ.chunkIndex));
            return ZJ
          })),
          cJ = this.journalWorks() && ZJ.every((JJ => wJ(JJ))) && this.packing.every((JJ => JJ.journalled));
        if (this.timing.packsNow(cJ)) {
          for (const JJ of ZJ) this.packing.push({
            text: JJ,
            packed: null,
            journalled: this.tailHolds(JJ)
          });
          for (const JJ of [...this.packing]) this.packHere(JJ);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const eJ of ZJ) {
          const JJ = null === this.journal ? null : LJ(eJ);
          null !== JJ && this.journal.domTail(JJ);
          const ZJ = {
            text: eJ,
            packed: null,
            journalled: this.tailHolds(eJ)
          };
          this.packing.push(ZJ), this.packer.pack(eJ.text).then((JJ => {
            ZJ.packed = JJ, this.queuePacked()
          }), (() => {
            this.packHere(ZJ), this.queuePacked()
          }))
        }
      }
      packHere(JJ) {
        const ZJ = this.packing.indexOf(JJ);
        if (!(ZJ < 0)) try {
          JJ.packed ??= (0, bJ.e)(JJ.text.text)
        } catch (sJ) {
          var cJ, eJ;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", sJ), this.packing.splice(ZJ, 1), null === (cJ = this.journal) || void 0 === cJ || cJ.domTailDropped(JJ.text.chunkIndex), null === (eJ = JJ.onQueued) || void 0 === eJ || eJ.call(JJ)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(JJ) {
        return this.journalWorks() && wJ(JJ)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: JJ,
            packed: ZJ,
            onQueued: cJ
          } = this.packing.shift();
          this.enqueue(JJ.chunkIndex, AJ(JJ, ZJ)), null === cJ || void 0 === cJ || cJ()
        }
      }
      enqueue(JJ, ZJ) {
        var cJ;
        if (null === ZJ) return void(null === (cJ = this.journal) || void 0 === cJ || cJ.domTailDropped(JJ));
        const {
          startMs: eJ,
          endMs: sJ,
          summary: nJ,
          holdsSnapshot: WJ
        } = ZJ, PJ = ZJ.bytes.buffer, xJ = {
          startMs: eJ,
          endMs: sJ,
          byteLength: PJ.byteLength,
          summary: nJ
        }, FJ = this.uploader.enqueue({
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: PJ,
          meta: {
            type: "dom",
            chunk: xJ
          },
          dropLast: WJ
        });
        var iJ, hJ;
        null === FJ ? null === (iJ = this.journal) || void 0 === iJ || iJ.domTailDropped(JJ) : null === (hJ = this.journal) || void 0 === hJ || hJ.domQueued(FJ, PJ, xJ, JJ)
      }
    }
    var HJ = cJ(41414);
    var aJ = cJ(41422),
      vJ = cJ(4199),
      zJ = cJ(80),
      QJ = cJ(90),
      VJ = cJ(31),
      GJ = cJ(5513);
    const kJ = {
      logStats: !1
    };

    function dJ(JJ) {
      const ZJ = VJ.k.getItem(JJ);
      return "number" === typeof ZJ && Number.isFinite(ZJ) ? ZJ : null
    }

    function MJ(JJ, ZJ, cJ, eJ) {
      const sJ = VJ.k.getItem(JJ);
      return sJ === ZJ ? [(0, zJ.getOperatingSystem)()] : sJ === cJ ? [] : eJ
    }

    function YJ(JJ) {
      const ZJ = VJ.k.getItem("replayGrab");
      return "stream" === ZJ ? [(0, vJ.b)()] : "videoFrame" === ZJ || "bitmap" === ZJ ? [] : JJ
    }
    const uJ = "/v1/release",
      OJ = xJ;
    var KJ = cJ(1229),
      lJ = cJ(41428),
      NJ = cJ(41435),
      yJ = cJ(41438);

    function DJ(JJ) {
      return `replayJoiner/${JJ}`
    }
    class BJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lJ.c;
        this.baseUrl = JJ, this.keepalive = ZJ
      }
      postPart(JJ, ZJ) {
        const cJ = (0, NJ.e)(JJ, ZJ),
          eJ = 15e3 + (sJ = cJ.size, Math.ceil(sJ / 16384 * 1e3));
        var sJ;
        return this.post("/v1/part", cJ, cJ.size, eJ, JJ.sequence)
      }
      finish(JJ) {
        const ZJ = JSON.stringify(JJ);
        return this.post("/v1/finish", ZJ, (0, lJ.e)(ZJ), 3e4, JJ.sequence)
      }
      release(JJ) {
        return !this.keepalive.isInFlight(DJ(JJ.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${uJ}`, JSON.stringify(JJ))
      }
      async post(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = `${this.baseUrl}${JJ}`,
          WJ = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: ZJ,
            signal: (0, KJ.n)(eJ)
          },
          PJ = cJ <= lJ.b ? await this.keepalive.fetch(nJ, WJ, cJ, DJ(sJ)) : await fetch(nJ, WJ);
        if (!PJ.ok) throw new yJ.e(`Part joiner ${JJ} failed with ${PJ.status}`, PJ.status);
        return await PJ.json()
      }
    }

    function rJ(JJ) {
      return {
        releaseUrl: `${JJ.url}${uJ}`,
        token: JJ.token,
        relay: {
          url: `${JJ.url}/v1/relay`,
          maxBytes: OJ
        }
      }
    }
    var mJ = cJ(7580),
      fJ = cJ(41447),
      XJ = cJ(41454),
      UJ = cJ(41462);

    function TJ() {
      return (0, aJ.d)().manifestUrl
    }
    const oJ = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class JZ {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = ZJ, this.sendEnabled = cJ, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...oJ,
          ...eJ
        };
        const sJ = Math.round((0, fJ.b)());
        this.manifest = {
          recordingId: JJ,
          startedAtMs: sJ,
          endedAtMs: sJ,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(JJ, ZJ, cJ) {
        const eJ = {
            sequence: JJ,
            ...ZJ,
            startMs: Math.round(ZJ.startMs),
            endMs: Math.round(ZJ.endMs),
            ...null === cJ ? {} : {
              parts: cJ
            }
          },
          sJ = this.manifest.videoSegments.findIndex((ZJ => ZJ.sequence === JJ)); - 1 === sJ ? this.manifest.videoSegments.push(eJ) : this.manifest.videoSegments[sJ] = eJ, this.sendSoon()
      }
      setStill(JJ, ZJ) {
        var cJ, eJ;
        JJ > (null !== (cJ = null === (eJ = this.manifest.still) || void 0 === eJ ? void 0 : eJ.atMs) && void 0 !== cJ ? cJ : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(JJ),
          sequence: ZJ
        }, this.sendSoon())
      }
      addTelemetrySegment(JJ, ZJ, cJ) {
        this.manifest.telemetrySegments.push({
          sequence: JJ,
          startMs: Math.round(ZJ),
          endMs: Math.round(cJ)
        }), this.sendSoon()
      }
      addDomSegment(JJ) {
        this.pendingDom.add(JJ), this.sendSoon()
      }
      addCreatorGrant(JJ, ZJ) {
        this.creatorGrants.set(JJ, ZJ)
      }
      gameJoined(JJ) {
        this.gameLeft(), this.manifest.games.push({
          ...JJ,
          joinedAtMs: Math.round((0, fJ.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(JJ) {
        const ZJ = this.manifest.games.at(-1);
        return !(!ZJ || (null === JJ ? null !== ZJ.leftAtMs : ZJ.gameNameWithVariation !== JJ)) && (ZJ.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(JJ) {
        const ZJ = this.manifest.games.at(-1);
        ZJ && null === ZJ.leftAtMs && (ZJ[JJ] = !0)
      }
      updateCurrentStay(JJ) {
        var ZJ, cJ, eJ;
        const sJ = this.manifest.games.at(-1);
        if (!sJ || null !== sJ.leftAtMs) return !1;
        const nJ = (0, mJ.l)(sJ.furthestStep, JJ.furthestStep),
          WJ = Math.max(null !== (ZJ = sJ.unboundKeyPresses) && void 0 !== ZJ ? ZJ : 0, null !== (cJ = JJ.unboundKeyPresses) && void 0 !== cJ ? cJ : 0);
        return (nJ !== sJ.furthestStep || WJ !== (null !== (eJ = sJ.unboundKeyPresses) && void 0 !== eJ ? eJ : 0)) && (void 0 !== nJ && (sJ.furthestStep = nJ), WJ > 0 && (sJ.unboundKeyPresses = WJ), !0)
      }
      gameLeft() {
        const JJ = this.manifest.games.at(-1);
        JJ && null === JJ.leftAtMs && (JJ.leftAtMs = Math.round((0, fJ.b)()))
      }
      sendSoon() {
        this.schedule(this.options.sendIntervalMs, (() => []))
      }
      sendShortly(JJ) {
        this.schedule(1e3, JJ)
      }
      send() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var ZJ;
        if (this.sending) return void(this.queuedSend = ZZ(null !== (ZJ = this.queuedSend) && void 0 !== ZJ ? ZJ : [], JJ));
        const cJ = this.prepareSend(JJ);
        null !== cJ && (this.sending = !0, this.postInTurn(cJ).then((JJ => {
          this.sending = !1, this.retries = "retryLater" === JJ ? this.retries + 1 : 0;
          const ZJ = this.queuedSend;
          null !== ZJ ? (this.queuedSend = null, this.send(ZJ)) : "retryLater" === JJ && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: cJ
          }
          of null !== (ZJ = this.prepareSend(JJ)) && void 0 !== ZJ ? ZJ : []) {
          var ZJ;
          lJ.c.sendBeacon(TJ(), JSON.stringify(cJ)) || (0, XJ.e)(TJ(), cJ)
        }
      }
      async postInTurn(JJ) {
        for (const {
            request: ZJ,
            items: cJ
          }
          of JJ) {
          const JJ = await (0, XJ.e)(TJ(), ZJ);
          if ("retryLater" === JJ) return JJ;
          for (const ZJ of cJ) ZJ.ack("uploaded" === JJ);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(JJ, ZJ) {
        const cJ = Date.now() + JJ;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= cJ) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const eJ = setTimeout((() => {
          this.send(ZJ())
        }), JJ);
        this.sendTimer = {
          timer: eJ,
          dueMs: cJ
        }
      }
      prepareSend(JJ) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, fJ.b)());
        const ZJ = this.pendingItems(JJ);
        this.options.onSend({
          ...this.manifest,
          games: ZJ.flatMap((JJ => "games" === JJ.list ? [JJ.value] : []))
        });
        const {
          recordingId: cJ,
          startedAtMs: eJ,
          endedAtMs: sJ,
          still: nJ
        } = this.manifest, WJ = {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: cJ,
            startedAtMs: eJ,
            endedAtMs: sJ,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === nJ ? {} : {
              still: nJ
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        };
        return (0, UJ.e)(WJ, ZJ)
      }
      pendingItems(JJ) {
        const ZJ = [];
        for (const eJ of this.creatorGrants.values()) this.ackedGrants.has(eJ) || ZJ.push({
          list: "creatorGrants",
          value: eJ,
          ack: () => {
            this.ackedGrants.add(eJ)
          }
        });
        for (const eJ of this.manifest.games) {
          const JJ = JSON.stringify(eJ);
          this.ackedGames.get(eJ) !== JJ && ZJ.push({
            list: "games",
            value: {
              ...eJ
            },
            ack: () => {
              this.ackedGames.set(eJ, JJ)
            }
          })
        }
        for (const eJ of this.manifest.videoSegments) this.ackedVideo.get(eJ.sequence) !== eJ && ZJ.push({
          list: "videoSegments",
          value: eJ,
          ack: JJ => {
            this.ackedVideo.set(eJ.sequence, eJ), JJ && this.options.onListed({
              list: "videoSegments",
              value: eJ
            })
          }
        });
        const cJ = new Set;
        for (const eJ of this.manifest.telemetrySegments) cJ.add(eJ.sequence), this.ackedTelemetry.has(eJ) || ZJ.push({
          list: "telemetrySegments",
          value: eJ,
          ack: JJ => {
            this.ackedTelemetry.add(eJ), JJ && this.options.onListed({
              list: "telemetrySegments",
              value: eJ
            })
          }
        });
        for (const eJ of this.pendingDom) ZJ.push({
          list: "domSegments",
          value: eJ,
          ack: JJ => {
            this.pendingDom.delete(eJ), JJ && this.options.onListed({
              list: "domSegments",
              value: eJ
            })
          }
        });
        for (const eJ of ZZ([], JJ)) cJ.has(eJ.sequence) || ZJ.push({
          list: "telemetrySegments",
          value: eJ,
          ack: () => {}
        });
        return ZJ
      }
    }

    function ZZ(JJ, ZJ) {
      const cJ = [...JJ];
      for (const eJ of ZJ) cJ.some((JJ => JJ.sequence === eJ.sequence)) || cJ.push({
        sequence: eJ.sequence,
        startMs: Math.round(eJ.startMs),
        endMs: Math.round(eJ.endMs)
      });
      return cJ
    }
    var cZ = cJ(41425),
      eZ = cJ(5521);

    function sZ(JJ) {
      return {
        ...JJ,
        videoSegments: [],
        telemetrySegments: [],
        games: JJ.games.map((JJ => ({
          ...JJ
        })))
      }
    }
    class nZ {
      constructor(JJ, ZJ, cJ, eJ) {
        var sJ;
        this.journal = JJ, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: ZJ.recordingId,
          uploadToken: ZJ.uploadToken,
          expiresAtMs: ZJ.expiresAtMs,
          nextVideoSequence: 0,
          manifest: sZ(cJ),
          endpoints: eJ,
          lateUploadUntilMs: ZJ.expiresAtMs + cZ.e,
          ...void 0 === ZJ.partJoiner ? {} : {
            partJoiner: rJ(ZJ.partJoiner)
          }
        }, null === (sJ = navigator.locks) || void 0 === sJ || sJ.request((0, eZ.x)(ZJ.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(JJ) {
        this.record.manifest = sZ(JJ), this.putRecording()
      }
      videoQueued(JJ, ZJ) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, ZJ + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), JJ, ZJ)
      }
      videoPartLanded(JJ, ZJ, cJ) {
        this.landedVideo.set(JJ, {
          segmentId: JJ,
          ...ZJ
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: JJ,
          ...ZJ
        }, cJ)
      }
      telemetryQueued(JJ, ZJ, cJ, eJ) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: JJ,
          startMs: cJ,
          endMs: eJ,
          bytes: ZJ
        })
      }
      videoUploaded(JJ) {
        this.journal.removeVideoChunks(this.record.recordingId, JJ)
      }
      videoSettled(JJ) {
        this.landedVideo.delete(JJ), this.journal.removeVideo(this.record.recordingId, JJ)
      }
      telemetryLanded(JJ, ZJ, cJ, eJ) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: JJ,
          startMs: cJ,
          endMs: eJ,
          bytes: ZJ,
          landed: !0
        })
      }
      telemetrySettled(JJ) {
        this.journal.removeTelemetry(this.record.recordingId, JJ)
      }
      domQueued(JJ, ZJ, cJ, eJ) {
        var sJ;
        this.record.nextDomSequence = Math.max(null !== (sJ = this.record.nextDomSequence) && void 0 !== sJ ? sJ : 0, JJ + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: JJ,
          chunk: cJ,
          bytes: ZJ
        }, eJ)
      }
      domTail(JJ) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...JJ
        })
      }
      domTailDropped(JJ) {
        this.journal.removeDomTail(this.record.recordingId, JJ)
      }
      domLanded(JJ, ZJ) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: JJ,
          chunk: ZJ,
          bytes: null
        })
      }
      domSettled(JJ) {
        this.journal.removeDom(this.record.recordingId, JJ)
      }
      setMarker() {
        VJ.k.setItem(eZ.p, !0)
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
    class WZ {
      constructor(JJ) {
        this.deps = JJ, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(JJ) {
        document.addEventListener("visibilitychange", (() => {
          const JJ = document.hidden;
          this.deps.writeEvent(JJ ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: JJ
          }), JJ ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: JJ
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: JJ
        }), window.addEventListener("pagehide", (JJ => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.stills.beacon(), this.sendManifest(), JJ.persisted || this.deps.releaseJoined(), this.deps.cutPageRecording()
        }), {
          signal: JJ
        })
      }
      flushTelemetryOnExit() {
        const JJ = performance.now();
        JJ - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = JJ)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((JJ => {
          let {
            sequence: ZJ,
            meta: cJ
          } = JJ;
          return "telemetry" === cJ.type ? [{
            sequence: ZJ,
            startMs: cJ.startMs,
            endMs: cJ.endMs
          }] : []
        }))
      }
    }
    var PZ = cJ(37563),
      xZ = cJ.n(PZ);

    function FZ() {
      return xZ()('/*! For license information please see sessionReplayVideo.worker.8fcd6190.worker.js.LICENSE.txt */\n(()=>{var JJ={13:()=>{}},ZJ={};function cJ(eJ){var sJ=ZJ[eJ];if(void 0!==sJ)return sJ.exports;var nJ=ZJ[eJ]={exports:{}};return JJ[eJ](nJ,nJ.exports,cJ),nJ.exports}(()=>{var JJ,ZJ=Object.getPrototypeOf?JJ=>Object.getPrototypeOf(JJ):JJ=>JJ.__proto__;cJ.t=function(eJ,sJ){if(1&sJ&&(eJ=this(eJ)),8&sJ)return eJ;if("object"===typeof eJ&&eJ){if(4&sJ&&eJ.__esModule)return eJ;if(16&sJ&&"function"===typeof eJ.then)return eJ}var nJ=Object.create(null);cJ.r(nJ);var WJ={};JJ=JJ||[null,ZJ({}),ZJ([]),ZJ(ZJ)];for(var PJ=2&sJ&&eJ;"object"==typeof PJ&&!~JJ.indexOf(PJ);PJ=ZJ(PJ))Object.getOwnPropertyNames(PJ).forEach((JJ=>WJ[JJ]=()=>eJ[JJ]));return WJ.default=()=>eJ,cJ.d(nJ,WJ),nJ}})(),cJ.d=(JJ,ZJ)=>{for(var eJ in ZJ)cJ.o(ZJ,eJ)&&!cJ.o(JJ,eJ)&&Object.defineProperty(JJ,eJ,{enumerable:!0,get:ZJ[eJ]})},cJ.o=(JJ,ZJ)=>Object.prototype.hasOwnProperty.call(JJ,ZJ),cJ.r=JJ=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(JJ,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(JJ,"__esModule",{value:!0})};const eJ="bloxdSessionReplayTails";const sJ=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function nJ(JJ){return new Promise(((ZJ,cJ)=>{JJ.onsuccess=()=>{ZJ(JJ.result)},JJ.onerror=()=>{cJ(JJ.error)}}))}function WJ(JJ){return new Promise(((ZJ,cJ)=>{JJ.oncomplete=()=>{ZJ()},JJ.onerror=()=>{cJ(JJ.error)},JJ.onabort=()=>{var ZJ;cJ(null!==(ZJ=JJ.error)&&void 0!==ZJ?ZJ:new Error("IndexedDB transaction aborted"))}}))}function PJ(JJ){return IDBKeyRange.bound([JJ],[JJ,[]])}function xJ(JJ,ZJ){return IDBKeyRange.bound([JJ,ZJ],[JJ,ZJ,[]])}class FJ{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(JJ){this.write(["recordings"],(ZJ=>{ZJ.objectStore("recordings").put(JJ)}))}putVideoSequence(JJ,ZJ,cJ){this.write(["recordings","videoSequences"],(eJ=>{eJ.objectStore("recordings").put(JJ),eJ.objectStore("videoSequences").put({recordingId:JJ.recordingId,segmentId:ZJ,sequence:cJ})}))}appendVideo(JJ,ZJ){this.write(["videoHeaders","videoChunks"],(cJ=>{cJ.objectStore("videoHeaders").put(JJ);const eJ=cJ.objectStore("videoChunks");for(const JJ of ZJ)eJ.put(JJ)}))}putVideoProgress(JJ,ZJ){this.write(["videoProgress","videoChunks"],(cJ=>{if(cJ.objectStore("videoProgress").put(JJ),ZJ>0){const{recordingId:eJ,segmentId:sJ}=JJ;cJ.objectStore("videoChunks").delete(IDBKeyRange.bound([eJ,sJ,0],[eJ,sJ,ZJ],!1,!0))}}))}removeVideoChunks(JJ,ZJ){this.write(["videoChunks"],(cJ=>{cJ.objectStore("videoChunks").delete(xJ(JJ,ZJ))}))}removeVideo(JJ,ZJ){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(cJ=>{cJ.objectStore("videoHeaders").delete([JJ,ZJ]),cJ.objectStore("videoChunks").delete(xJ(JJ,ZJ)),cJ.objectStore("videoSequences").delete([JJ,ZJ]),cJ.objectStore("videoProgress").delete([JJ,ZJ])}))}putTelemetry(JJ){this.write(["telemetry"],(ZJ=>{ZJ.objectStore("telemetry").put(JJ)}))}removeTelemetry(JJ,ZJ){this.write(["telemetry"],(cJ=>{cJ.objectStore("telemetry").delete([JJ,ZJ])}))}putDom(JJ){this.write(["dom"],(ZJ=>{ZJ.objectStore("dom").put(JJ)}))}queueDom(JJ,ZJ,cJ){this.write(["recordings","dom","domTail"],(eJ=>{eJ.objectStore("recordings").put(JJ),eJ.objectStore("dom").put(ZJ),eJ.objectStore("domTail").delete(xJ(ZJ.recordingId,cJ))}),(eJ=>{console.warn(`Session replay couldn\'t journal page recording chunk ${ZJ.sequence}; a closing tab may lose it.`,eJ),this.write(["recordings","domTail"],(eJ=>{eJ.objectStore("recordings").put(JJ),eJ.objectStore("domTail").delete(xJ(ZJ.recordingId,cJ))}))}))}putDomTail(JJ){this.tailRecordings.add(JJ.recordingId),this.write(["domTail"],(ZJ=>{ZJ.objectStore("domTail").put(JJ)}))}removeDomTail(JJ,ZJ){this.write(["domTail"],(cJ=>{cJ.objectStore("domTail").delete(xJ(JJ,ZJ))}))}removeDom(JJ,ZJ){this.write(["dom"],(cJ=>{cJ.objectStore("dom").delete([JJ,ZJ])}))}async listRecordings(){const JJ=await this.open();return await nJ(JJ.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(JJ){const ZJ=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),cJ=PJ(JJ.recordingId),eJ=JJ=>nJ(ZJ.objectStore(JJ).getAll(cJ)),[sJ,WJ,xJ,FJ,iJ,hJ,SJ]=await Promise.all([eJ("videoHeaders"),eJ("videoChunks"),eJ("videoSequences"),eJ("videoProgress"),eJ("telemetry"),eJ("dom"),eJ("domTail")]);return{recording:JJ,telemetry:iJ,dom:hJ,domTails:SJ,video:sJ.map((JJ=>{var ZJ,cJ,eJ;return{header:JJ,sequence:null!==(ZJ=null===(cJ=xJ.find((ZJ=>ZJ.segmentId===JJ.segmentId)))||void 0===cJ?void 0:cJ.sequence)&&void 0!==ZJ?ZJ:null,progress:null!==(eJ=FJ.find((ZJ=>ZJ.segmentId===JJ.segmentId)))&&void 0!==eJ?eJ:null,chunks:WJ.filter((ZJ=>ZJ.segmentId===JJ.segmentId))}}))}}async deleteRecording(JJ){const ZJ=(await this.open()).transaction([...sJ],"readwrite");ZJ.objectStore("recordings").delete(JJ);for(const cJ of sJ.slice(1))ZJ.objectStore(cJ).delete(PJ(JJ));await WJ(ZJ)}async forgetSent(JJ,ZJ){const cJ=(await this.open()).transaction([...sJ],"readwrite"),{recordingId:eJ}=JJ;cJ.objectStore("recordings").put(JJ);for(const sJ of ZJ.videoSegmentIds)cJ.objectStore("videoHeaders").delete([eJ,sJ]),cJ.objectStore("videoChunks").delete(xJ(eJ,sJ)),cJ.objectStore("videoSequences").delete([eJ,sJ]),cJ.objectStore("videoProgress").delete([eJ,sJ]);for(const sJ of ZJ.telemetrySequences)cJ.objectStore("telemetry").delete([eJ,sJ]);for(const sJ of ZJ.domSequences)cJ.objectStore("dom").delete([eJ,sJ]);for(const sJ of ZJ.domTailChunks)cJ.objectStore("domTail").delete(xJ(eJ,sJ));await WJ(cJ)}write(JJ,ZJ){let cJ=arguments.length>2&&void 0!==arguments[2]?arguments[2]:JJ=>{this.fail(JJ)};if(this.failed)return;const eJ=eJ=>{try{var sJ;const nJ=eJ.transaction(JJ,"readwrite");ZJ(nJ),null===(sJ=nJ.commit)||void 0===sJ||sJ.call(nJ),WJ(nJ).catch(cJ)}catch(nJ){cJ(nJ)}};null===this.db?this.open().then(eJ,(JJ=>{this.fail(JJ)})):eJ(this.db)}fail(JJ){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",JJ),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const JJ=JJ=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",JJ)};try{const ZJ=this.db.transaction(["domTail"],"readwrite");for(const JJ of this.tailRecordings)ZJ.objectStore("domTail").delete(PJ(JJ));WJ(ZJ).catch(JJ)}catch(ZJ){JJ(ZJ)}}open(){return this.opening??=new Promise(((JJ,ZJ)=>{const cJ=indexedDB.open(eJ,4);cJ.onupgradeneeded=JJ=>{const ZJ=cJ.result;JJ.oldVersion<1&&(ZJ.createObjectStore("recordings",{keyPath:"recordingId"}),ZJ.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),ZJ.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),ZJ.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),ZJ.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),JJ.oldVersion<2&&ZJ.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),JJ.oldVersion<3&&ZJ.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),ZJ.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let sJ=!1;cJ.onblocked=()=>{sJ=!0,ZJ(new Error("An older tab holds the upload journal at an earlier version"))},cJ.onsuccess=()=>{sJ?cJ.result.close():(this.db=cJ.result,this.db.onversionchange=()=>{var JJ;this.dropTails(),null===(JJ=this.db)||void 0===JJ||JJ.close(),this.db=null,this.opening=null},JJ(cJ.result))},cJ.onerror=()=>{ZJ(cJ.error)}})),this.opening}}const iJ=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:.56},{fpsScale:.5,areaScale:.36},{fpsScale:1/3,areaScale:.25}];class hJ{constructor(){this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return iJ[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(JJ){this.firstSampleMs??=JJ.nowMs;const ZJ=null!==JJ.pingMs&&JJ.pingMs>300,cJ=JJ.nowMs-this.firstSampleMs>=3e4;cJ&&(null!==JJ.gameFps&&JJ.gameFps<24||ZJ)?this.gameStrugglingSinceMs??=JJ.nowMs:this.gameStrugglingSinceMs=null,cJ&&JJ.encoderBackpressureDrops>0?this.backpressureSinceMs??=JJ.nowMs:this.backpressureSinceMs=null;const eJ=null!==this.backpressureSinceMs&&JJ.nowMs-this.backpressureSinceMs>=3e3,sJ=eJ||null!==this.gameStrugglingSinceMs&&JJ.nowMs-this.gameStrugglingSinceMs>=1e4,nJ=this.steppedDownForGameFps?45:24,WJ=0===JJ.encoderBackpressureDrops&&!ZJ&&(null===JJ.gameFps||JJ.gameFps>=nJ);return sJ?(this.healthySinceMs=null,this.level<iJ.length-1&&JJ.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=JJ.nowMs,this.lastChangeReason=eJ?"encoderBackpressure":ZJ?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):WJ&&0!==this.level?(this.healthySinceMs??=JJ.nowMs,JJ.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=JJ.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function SJ(JJ,ZJ){return JJ.width===ZJ.width&&JJ.height===ZJ.height}function RJ(JJ){return Math.max(2,2*Math.floor(JJ/2))}function CJ(JJ){return Math.ceil(JJ.width/16)*Math.ceil(JJ.height/16)}function tJ(JJ,ZJ,cJ){const eJ=JJ.bitrate*CJ(ZJ)/JJ.maxMacroblocks;return cJ*Math.min(JJ.bitrate,Math.max(JJ.minBitrate,eJ/cJ))}class gJ{constructor(JJ){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/JJ}setMaxFps(JJ){this.intervalMs=1e3/JJ}shouldKeep(JJ){return!(JJ<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=JJ-this.nextDueMs>this.intervalMs?JJ+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const pJ=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],qJ=["variable","constant"],jJ=["realtime","quality"],IJ=["quality","realtime"];class wJ{constructor(){this.canvas=null,this.context=null}scale(JJ,ZJ){if(JJ.displayWidth===ZJ.width&&JJ.displayHeight===ZJ.height)return JJ;return this.contextFor(ZJ).drawImage(JJ,0,0,ZJ.width,ZJ.height),new VideoFrame(this.canvas,{timestamp:JJ.timestamp,alpha:"discard"})}contextFor(JJ){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(JJ.width,JJ.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===JJ.width&&this.canvas.height===JJ.height||(this.canvas.width=JJ.width,this.canvas.height=JJ.height),this.context}}const LJ=[...[.7,.6,.5,.42,.35].map((JJ=>({width:640,quality:JJ}))),{width:480,quality:.35},{width:360,quality:.35}],AJ=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class bJ{constructor(JJ,ZJ){this.steps=JJ,this.targetBytes=ZJ,this.index=0}get step(){return this.steps[this.index]}record(JJ){JJ>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):JJ<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class EJ{constructor(JJ){this.post=JJ,this.full=new bJ(LJ,28e3),this.small=new bJ(AJ,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(JJ,ZJ){if(!(this.failed||this.encoding||JJ.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=JJ.timestamp;try{const cJ=HJ(JJ,JJ.displayWidth,JJ.displayHeight,this.full.step.width),eJ=HJ(cJ,cJ.width,cJ.height,this.small.step.width);this.encoding=!0,this.encode(cJ,eJ,ZJ).finally((()=>{this.encoding=!1}))}catch(cJ){this.fail(cJ)}}}async encode(JJ,ZJ,cJ){try{const[eJ,sJ]=await Promise.all([JJ.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),ZJ.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(eJ.size),this.small.record(sJ.size);const nJ=await eJ.arrayBuffer(),WJ=sJ.size<=8192?await sJ.arrayBuffer():null;this.post({type:"still",bytes:nJ,small:WJ,atMs:cJ},null===WJ?[nJ]:[nJ,WJ])}catch(eJ){this.fail(eJ)}}fail(JJ){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",JJ)}}function HJ(JJ,ZJ,cJ,eJ){const sJ=Math.min(eJ,ZJ),nJ=Math.max(1,Math.round(cJ*sJ/ZJ)),WJ=new OffscreenCanvas(sJ,nJ),PJ=WJ.getContext("2d");if(null===PJ)throw new Error("no 2D context");return PJ.drawImage(JJ,0,0,sJ,nJ),WJ}let aJ=Date.now()-performance.now();function vJ(){const JJ=performance.now(),ZJ=Date.now();return Math.abs(ZJ-(JJ+aJ))>20&&(aJ=ZJ-JJ),JJ+aJ}function zJ(JJ){if(!JJ)throw new Error("Assertion failed.")}const QJ=Math.PI/180,VJ=(Math.PI,[1,0,0,0,1,0,0,0,1]),GJ=JJ=>{const ZJ=JJ*QJ,cJ=Math.round(Math.cos(ZJ)),eJ=Math.round(Math.sin(ZJ));return[cJ,eJ,0,-eJ,cJ,0,0,0,1]},kJ=(JJ,ZJ)=>[1,0,0,0,1,0,JJ,ZJ,1],dJ=(JJ,ZJ)=>{const cJ=new Array(9);for(let eJ=0;eJ<3;eJ++)for(let sJ=0;sJ<3;sJ++)cJ[3*eJ+sJ]=JJ[3*eJ]*ZJ[sJ]+JJ[3*eJ+1]*ZJ[3+sJ]+JJ[3*eJ+2]*ZJ[6+sJ];return cJ},MJ=JJ=>JJ&&JJ[JJ.length-1],YJ=JJ=>JJ>=0&&JJ<2**32,uJ=JJ=>{let ZJ=0;for(;0===JJ.readBits(1)&&ZJ<32;)ZJ++;if(ZJ>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<ZJ)-1+JJ.readBits(ZJ)},OJ=JJ=>{const ZJ=uJ(JJ);return 0===(1&ZJ)?-(ZJ>>1):ZJ+1>>1},KJ=JJ=>JJ.constructor===Uint8Array?JJ:ArrayBuffer.isView(JJ)?new Uint8Array(JJ.buffer,JJ.byteOffset,JJ.byteLength):new Uint8Array(JJ),lJ=JJ=>JJ.constructor===DataView?JJ:ArrayBuffer.isView(JJ)?new DataView(JJ.buffer,JJ.byteOffset,JJ.byteLength):new DataView(JJ),NJ="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let JJ=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const ZJ=new Uint8Array(3*JJ.length);let cJ=0;for(let eJ=0;eJ<JJ.length;eJ++){let sJ=JJ.charCodeAt(eJ);if(sJ<128)ZJ[cJ++]=sJ;else if(sJ<2048)ZJ[cJ++]=192|sJ>>6,ZJ[cJ++]=128|63&sJ;else if(sJ<55296||sJ>57343)ZJ[cJ++]=224|sJ>>12,ZJ[cJ++]=128|sJ>>6&63,ZJ[cJ++]=128|63&sJ;else{const nJ=eJ+1<JJ.length?JJ.charCodeAt(eJ+1):0;sJ<56320&&nJ>=56320&&nJ<=57343?(sJ=65536+(sJ-55296<<10)+(nJ-56320),eJ++,ZJ[cJ++]=240|sJ>>18,ZJ[cJ++]=128|sJ>>12&63,ZJ[cJ++]=128|sJ>>6&63,ZJ[cJ++]=128|63&sJ):(ZJ[cJ++]=239,ZJ[cJ++]=191,ZJ[cJ++]=189)}}return ZJ.slice(0,cJ)}},yJ=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new NJ),DJ={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},BJ={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},rJ={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},mJ=JJ=>!JJ||null==JJ.primaries&&null==JJ.transfer&&null==JJ.matrix&&null==JJ.fullRange,fJ=JJ=>JJ instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&JJ instanceof SharedArrayBuffer||ArrayBuffer.isView(JJ);class XJ{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let JJ;const ZJ=new Promise((ZJ=>{let cJ=!1;JJ=()=>{cJ||(ZJ(),this.pending--,cJ=!0)}})),cJ=this.currentPromise;return this.currentPromise=ZJ,this.pending++,await cJ,JJ}}const UJ=()=>{let JJ,ZJ;return{promise:new Promise(((cJ,eJ)=>{JJ=cJ,ZJ=eJ})),resolve:JJ,reject:ZJ}},TJ=JJ=>{throw new Error(`Unexpected value: ${JJ}`)},oJ=(JJ,ZJ,cJ,eJ)=>{cJ>>>=0,cJ&=16777215,eJ?(JJ.setUint8(ZJ,255&cJ),JJ.setUint8(ZJ+1,cJ>>>8&255),JJ.setUint8(ZJ+2,cJ>>>16&255)):(JJ.setUint8(ZJ,cJ>>>16&255),JJ.setUint8(ZJ+1,cJ>>>8&255),JJ.setUint8(ZJ+2,255&cJ))},JZ="und",ZZ=JJ=>{let ZJ=0;for(;0!==JJ;)JJ&=JJ-1,ZJ++;return ZJ},cZ=/^[a-z]{3}$/,eZ=1e6*(1+Number.EPSILON);const sZ=(async()=>{})().constructor,nZ=JJ=>JJ instanceof sZ||JJ instanceof Promise||"function"===typeof JJ?.then,WZ=function*(JJ){for(const ZJ in JJ){const cJ=JJ[ZJ];void 0!==cJ&&(yield{key:ZJ,value:cJ})}},PZ=JJ=>"number"===typeof JJ&&!Number.isNaN(JJ),xZ=JJ=>{zJ(Number.isInteger(JJ.num)),zJ(Number.isInteger(JJ.den)),zJ(0!==JJ.den);let ZJ=Math.abs(JJ.num),cJ=Math.abs(JJ.den);for(;0!==cJ;){const JJ=ZJ%cJ;ZJ=cJ,cJ=JJ}const eJ=ZJ||1;return{num:JJ.num/eJ,den:JJ.den/eJ}};new Map,new Map;const FZ=JJ=>Array.isArray(JJ)?JJ:[JJ];class iZ{constructor(){this._listeners=new Map}on(JJ,ZJ,cJ){this._listeners.has(JJ)||this._listeners.set(JJ,new Set);const eJ={bh:ZJ,once:cJ?.once??!1};return this._listeners.get(JJ).add(eJ),()=>{this._listeners.get(JJ)?.delete(eJ)}}_emit(){for(var JJ=arguments.length,ZJ=new Array(JJ),cJ=0;cJ<JJ;cJ++)ZJ[cJ]=arguments[cJ];const[eJ,sJ]=ZJ,nJ=this._listeners.get(eJ);if(nJ)for(const PJ of nJ){try{PJ.bh(sJ)}catch(WJ){console.error(WJ)}PJ.once&&nJ.delete(PJ)}}}const hZ=JJ=>null!==JJ&&"object"===typeof JJ&&Object.getPrototypeOf(JJ)===Object.prototype&&Object.values(JJ).every((JJ=>"string"===typeof JJ));class SZ{constructor(JJ,ZJ){if(this.data=JJ,this.mimeType=ZJ,!(JJ instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof ZJ)throw new TypeError("mimeType must be a string.")}}class RZ{constructor(JJ,ZJ,cJ,eJ){if(this.data=JJ,this.mimeType=ZJ,this.name=cJ,this.description=eJ,!(JJ instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==ZJ&&"string"!==typeof ZJ)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==cJ&&"string"!==typeof cJ)throw new TypeError("name, when provided, must be a string.");if(void 0!==eJ&&"string"!==typeof eJ)throw new TypeError("description, when provided, must be a string.")}}class CZ{constructor(JJ){this.bytes=JJ,this.pos=0}seekToByte(JJ){this.pos=8*JJ}readBit(){const JJ=Math.floor(this.pos/8),ZJ=this.bytes[JJ]??0,cJ=7-(7&this.pos),eJ=(ZJ&1<<cJ)>>cJ;return this.pos++,eJ}readBits(JJ){if(1===JJ)return this.readBit();let ZJ=0;for(let cJ=0;cJ<JJ;cJ++)ZJ<<=1,ZJ|=this.readBit();return ZJ}writeBits(JJ,ZJ){const cJ=this.pos+JJ;for(let eJ=this.pos;eJ<cJ;eJ++){const JJ=Math.floor(eJ/8);let sJ=this.bytes[JJ];const nJ=7-(7&eJ);sJ&=~(1<<nJ),sJ|=(ZJ&1<<cJ-eJ-1)>>cJ-eJ-1<<nJ,this.bytes[JJ]=sJ}this.pos=cJ}copyBits(JJ,ZJ){let cJ=0;for(;cJ<JJ-7;cJ+=8)this.writeBits(8,ZJ.readBits(8));const eJ=JJ-cJ;eJ>0&&this.writeBits(eJ,ZJ.readBits(eJ))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const JJ=this.pos/8,ZJ=this.bytes[JJ]??0;return this.pos+=8,ZJ}skipBits(JJ){this.pos+=JJ}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const JJ=new CZ(this.bytes);return JJ.pos=this.pos,JJ}}const tZ=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],gZ=[-1,1,2,3,4,5,6,8],pZ=JJ=>{const ZJ=5===JJ.objectType||29===JJ.objectType,cJ=29===JJ.objectType,eJ=ZJ?JJ.outputSampleRate/2:JJ.outputSampleRate,sJ=cJ?1:JJ.outputNumberOfChannels,nJ=gZ.indexOf(sJ);if(-1===nJ)throw new TypeError(`Unsupported number of channels: ${JJ.outputNumberOfChannels}`);let WJ=16;JJ.objectType>=32&&(WJ+=6),15===IZ(eJ)&&(WJ+=24),ZJ&&(WJ+=9,15===IZ(JJ.outputSampleRate)&&(WJ+=24));const PJ=Math.ceil(WJ/8),xJ=new Uint8Array(PJ),FJ=new CZ(xJ);return qZ(FJ,JJ.objectType),jZ(FJ,eJ),FJ.writeBits(4,nJ),ZJ&&(jZ(FJ,JJ.outputSampleRate),qZ(FJ,2)),FJ.writeBits(3,0),xJ},qZ=(JJ,ZJ)=>{ZJ<32?JJ.writeBits(5,ZJ):(JJ.writeBits(5,31),JJ.writeBits(6,ZJ-32))},jZ=(JJ,ZJ)=>{const cJ=IZ(ZJ);JJ.writeBits(4,cJ),15===cJ&&JJ.writeBits(24,ZJ)},IZ=JJ=>{const ZJ=tZ.indexOf(JJ);return-1===ZJ?15:ZJ};var wZ;!function(JJ){JJ[JJ.Silent=0]="Silent",JJ[JJ.Errors=1]="Errors",JJ[JJ.Warnings=2]="Warnings",JJ[JJ.Info=3]="Info"}(wZ||(wZ={}));class LZ{constructor(){}static get level(){return LZ._level}static set level(JJ){if(JJ!==wZ.Silent&&JJ!==wZ.Errors&&JJ!==wZ.Warnings&&JJ!==wZ.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");LZ._level=JJ}static get _emitter(){return LZ._emitterInstance??=new iZ}static on(JJ,ZJ,cJ){return LZ._emitter.on(JJ,ZJ,cJ)}static _error(){for(var JJ=arguments.length,ZJ=new Array(JJ),cJ=0;cJ<JJ;cJ++)ZJ[cJ]=arguments[cJ];LZ._emitter._emit("error",ZJ),LZ._level>=wZ.Errors&&console.error(...ZJ)}static _warn(){for(var JJ=arguments.length,ZJ=new Array(JJ),cJ=0;cJ<JJ;cJ++)ZJ[cJ]=arguments[cJ];LZ._emitter._emit("warn",ZJ),LZ._level>=wZ.Warnings&&console.warn(...ZJ)}static _info(){for(var JJ=arguments.length,ZJ=new Array(JJ),cJ=0;cJ<JJ;cJ++)ZJ[cJ]=arguments[cJ];LZ._emitter._emit("info",ZJ),LZ._level>=wZ.Info&&console.info(...ZJ)}}LZ._level=wZ.Info,LZ._emitterInstance=null;const AZ=[48e3,44100,32e3],bZ=[24e3,22050,16e3],EZ="Mediabunny v1.61.3";var HZ,aZ;!function(JJ){JJ[JJ.NON_IDR_SLICE=1]="NON_IDR_SLICE",JJ[JJ.SLICE_DPA=2]="SLICE_DPA",JJ[JJ.SLICE_DPB=3]="SLICE_DPB",JJ[JJ.SLICE_DPC=4]="SLICE_DPC",JJ[JJ.IDR=5]="IDR",JJ[JJ.SEI=6]="SEI",JJ[JJ.SPS=7]="SPS",JJ[JJ.PPS=8]="PPS",JJ[JJ.AUD=9]="AUD",JJ[JJ.SPS_EXT=13]="SPS_EXT"}(HZ||(HZ={})),function(JJ){JJ[JJ.RASL_N=8]="RASL_N",JJ[JJ.RASL_R=9]="RASL_R",JJ[JJ.BLA_W_LP=16]="BLA_W_LP",JJ[JJ.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",JJ[JJ.VPS_NUT=32]="VPS_NUT",JJ[JJ.SPS_NUT=33]="SPS_NUT",JJ[JJ.PPS_NUT=34]="PPS_NUT",JJ[JJ.AUD_NUT=35]="AUD_NUT",JJ[JJ.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",JJ[JJ.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(aZ||(aZ={}));const vZ=function*(JJ){let ZJ=0,cJ=-1;for(;ZJ<JJ.length-2;){const eJ=JJ.indexOf(0,ZJ);if(-1===eJ||eJ>=JJ.length-2)break;ZJ=eJ;let sJ=0;ZJ+3<JJ.length&&0===JJ[ZJ+1]&&0===JJ[ZJ+2]&&1===JJ[ZJ+3]?sJ=4:0===JJ[ZJ+1]&&1===JJ[ZJ+2]&&(sJ=3),0!==sJ?(-1!==cJ&&ZJ>cJ&&(yield{offset:cJ,length:ZJ-cJ}),cJ=ZJ+sJ,ZJ=cJ):ZJ++}-1!==cJ&&cJ<JJ.length&&(yield{offset:cJ,length:JJ.length-cJ})},zZ=JJ=>31&JJ,QZ=JJ=>{const ZJ=[],cJ=JJ.length;for(let eJ=0;eJ<cJ;eJ++)eJ+2<cJ&&0===JJ[eJ]&&0===JJ[eJ+1]&&3===JJ[eJ+2]?(ZJ.push(0,0),eJ+=2):ZJ.push(JJ[eJ]);return new Uint8Array(ZJ)},VZ=(new Uint8Array([0,0,0,1]),(JJ,ZJ)=>{const cJ=JJ.reduce(((JJ,cJ)=>JJ+ZJ+cJ.byteLength),0),eJ=new Uint8Array(cJ);let sJ=0;for(const nJ of JJ){const JJ=new DataView(eJ.buffer,eJ.byteOffset,eJ.byteLength);switch(ZJ){case 1:JJ.setUint8(sJ,nJ.byteLength);break;case 2:JJ.setUint16(sJ,nJ.byteLength,!1);break;case 3:oJ(JJ,sJ,nJ.byteLength,!1);break;case 4:JJ.setUint32(sJ,nJ.byteLength,!1)}sJ+=ZJ,eJ.set(nJ,sJ),sJ+=nJ.byteLength}return eJ}),GZ=JJ=>{try{const ZJ=[],cJ=[],eJ=[];for(const PJ of vZ(JJ)){const sJ=JJ.subarray(PJ.offset,PJ.offset+PJ.length),nJ=zZ(sJ[0]);nJ===HZ.SPS?ZJ.push(sJ):nJ===HZ.PPS?cJ.push(sJ):nJ===HZ.SPS_EXT&&eJ.push(sJ)}if(0===ZJ.length)return null;if(0===cJ.length)return null;const sJ=ZJ[0],nJ=dZ(sJ);zJ(null!==nJ);const WJ=100===nJ.profileIdc||110===nJ.profileIdc||122===nJ.profileIdc||144===nJ.profileIdc;return{configurationVersion:1,avcProfileIndication:nJ.profileIdc,profileCompatibility:nJ.constraintFlags,avcLevelIndication:nJ.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:ZJ,pictureParameterSets:cJ,chromaFormat:WJ?nJ.chromaFormatIdc:null,bitDepthLumaMinus8:WJ?nJ.bitDepthLumaMinus8:null,bitDepthChromaMinus8:WJ?nJ.bitDepthChromaMinus8:null,sequenceParameterSetExt:WJ?eJ:null}}catch(ZJ){return LZ._error("Error building AVC Decoder Configuration Record:",ZJ),null}},kZ={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},dZ=JJ=>{try{const ZJ=QZ(JJ),cJ=new CZ(ZJ);cJ.skipBits(1),cJ.skipBits(2);if(7!==cJ.readBits(5))return null;const eJ=cJ.readAlignedByte(),sJ=cJ.readAlignedByte(),nJ=cJ.readAlignedByte();uJ(cJ);let WJ=1,PJ=0,xJ=0,FJ=0;if(100===eJ||110===eJ||122===eJ||244===eJ||44===eJ||83===eJ||86===eJ||118===eJ||128===eJ){WJ=uJ(cJ),3===WJ&&(FJ=cJ.readBits(1)),PJ=uJ(cJ),xJ=uJ(cJ),cJ.skipBits(1);if(cJ.readBits(1))for(let JJ=0;JJ<(3!==WJ?8:12);JJ++){if(cJ.readBits(1)){const ZJ=JJ<6?16:64;let eJ=8,sJ=8;for(let JJ=0;JJ<ZJ;JJ++){if(0!==sJ){sJ=(eJ+OJ(cJ)+256)%256}eJ=0===sJ?eJ:sJ}}}}uJ(cJ);const iJ=uJ(cJ);if(0===iJ)uJ(cJ);else if(1===iJ){cJ.skipBits(1),OJ(cJ),OJ(cJ);const JJ=uJ(cJ);for(let ZJ=0;ZJ<JJ;ZJ++)OJ(cJ)}uJ(cJ),cJ.skipBits(1);const hJ=uJ(cJ),SJ=uJ(cJ),RJ=16*(hJ+1),CJ=16*(SJ+1);let tJ=RJ,gJ=CJ;const pJ=cJ.readBits(1);pJ||cJ.skipBits(1),cJ.skipBits(1);if(cJ.readBits(1)){const JJ=uJ(cJ),ZJ=uJ(cJ),eJ=uJ(cJ),sJ=uJ(cJ);let nJ,PJ;if(0===(0===FJ?WJ:0))nJ=1,PJ=2-pJ;else{nJ=3===WJ?1:2,PJ=(1===WJ?2:1)*(2-pJ)}tJ-=nJ*(JJ+ZJ),gJ-=PJ*(eJ+sJ)}let qJ=2,jJ=2,IJ=2,wJ=0,LJ={num:1,den:1},AJ=null,bJ=null,EJ=null,HJ=null;const aJ=cJ.pos;if(cJ.readBits(1)){if(cJ.readBits(1)){const JJ=cJ.readBits(8);if(255===JJ)LJ={num:cJ.readBits(16),den:cJ.readBits(16)};else{const ZJ=kZ[JJ];ZJ&&(LJ=ZJ)}}cJ.readBits(1)&&cJ.skipBits(1);if(cJ.readBits(1)){cJ.skipBits(3),wJ=cJ.readBits(1);cJ.readBits(1)&&(qJ=cJ.readBits(8),jJ=cJ.readBits(8),IJ=cJ.readBits(8))}cJ.readBits(1)&&(uJ(cJ),uJ(cJ));cJ.readBits(1)&&(cJ.skipBits(32),cJ.skipBits(32),cJ.skipBits(1));const JJ=cJ.readBits(1);JJ&&MZ(cJ);const ZJ=cJ.readBits(1);ZJ&&MZ(cJ),(JJ||ZJ)&&cJ.skipBits(1),cJ.skipBits(1),EJ=cJ.pos,HJ=cJ.readBits(1),HJ&&(cJ.skipBits(1),uJ(cJ),uJ(cJ),uJ(cJ),uJ(cJ),AJ=uJ(cJ),bJ=uJ(cJ))}if(null===AJ){zJ(null===bJ);if(44!==eJ&&86!==eJ&&100!==eJ&&110!==eJ&&122!==eJ&&244!==eJ||!(16&sJ)){const JJ=hJ+1,ZJ=(2-pJ)*(SJ+1),cJ=Cc.find((JJ=>JJ.level>=nJ))??MJ(Cc),eJ=Math.min(Math.floor(cJ.maxDpbMbs/(JJ*ZJ)),16);AJ=eJ,bJ=eJ}else AJ=0,bJ=0}return zJ(null!==bJ),{emulationUnpreventedBytes:ZJ,profileIdc:eJ,constraintFlags:sJ,levelIdc:nJ,frameMbsOnlyFlag:pJ,chromaFormatIdc:WJ,bitDepthLumaMinus8:PJ,bitDepthChromaMinus8:xJ,codedWidth:RJ,codedHeight:CJ,displayWidth:tJ,displayHeight:gJ,pixelAspectRatio:LJ,colourPrimaries:qJ,matrixCoefficients:IJ,transferCharacteristics:jJ,fullRangeFlag:wJ,numReorderFrames:AJ,maxDecFrameBuffering:bJ,vuiParametersFlagBitOffset:aJ,bitstreamRestrictionFlagBitOffset:EJ,bitstreamRestrictionFlag:HJ}}catch(ZJ){return LZ._error("Error parsing AVC SPS:",ZJ),null}},MZ=JJ=>{const ZJ=uJ(JJ);JJ.skipBits(4),JJ.skipBits(4);for(let cJ=0;cJ<=ZJ;cJ++)uJ(JJ),uJ(JJ),JJ.skipBits(1);JJ.skipBits(5),JJ.skipBits(5),JJ.skipBits(5),JJ.skipBits(5)},YZ=JJ=>JJ>>1&63,uZ=JJ=>{try{const ZJ=[],cJ=[],eJ=[],sJ=[];for(const xJ of vZ(JJ)){const nJ=JJ.subarray(xJ.offset,xJ.offset+xJ.length),WJ=YZ(nJ[0]);WJ===aZ.VPS_NUT?ZJ.push(nJ):WJ===aZ.SPS_NUT?cJ.push(nJ):WJ===aZ.PPS_NUT?eJ.push(nJ):WJ!==aZ.PREFIX_SEI_NUT&&WJ!==aZ.SUFFIX_SEI_NUT||sJ.push(nJ)}if(0===cJ.length||0===eJ.length)return null;const nJ=(JJ=>{try{const ZJ=new CZ(QZ(JJ));ZJ.skipBits(16),ZJ.readBits(4);const cJ=ZJ.readBits(3),eJ=ZJ.readBits(1),{general_profile_space:sJ,general_tier_flag:nJ,general_profile_idc:WJ,general_profile_compatibility_flags:PJ,general_constraint_indicator_flags:xJ,general_level_idc:FJ}=OZ(ZJ,cJ);uJ(ZJ);const iJ=uJ(ZJ);let hJ=0;3===iJ&&(hJ=ZJ.readBits(1));const SJ=uJ(ZJ),RJ=uJ(ZJ);let CJ=SJ,tJ=RJ;if(ZJ.readBits(1)){const JJ=uJ(ZJ),cJ=uJ(ZJ),eJ=uJ(ZJ),sJ=uJ(ZJ);let nJ=1,WJ=1;const PJ=0===hJ?iJ:0;1===PJ?(nJ=2,WJ=2):2===PJ&&(nJ=2,WJ=1),CJ-=(JJ+cJ)*nJ,tJ-=(eJ+sJ)*WJ}const gJ=uJ(ZJ),pJ=uJ(ZJ);uJ(ZJ);const qJ=ZJ.readBits(1);let jJ=0;for(let JJ=qJ?0:cJ;JJ<=cJ;JJ++)uJ(ZJ),jJ=uJ(ZJ),uJ(ZJ);uJ(ZJ),uJ(ZJ),uJ(ZJ),uJ(ZJ),uJ(ZJ),uJ(ZJ),ZJ.readBits(1)&&ZJ.readBits(1)&&KZ(ZJ),ZJ.skipBits(1),ZJ.skipBits(1),ZJ.readBits(1)&&(ZJ.skipBits(4),ZJ.skipBits(4),uJ(ZJ),uJ(ZJ),ZJ.skipBits(1));const IJ=uJ(ZJ);if(lZ(ZJ,IJ),ZJ.readBits(1)){const JJ=uJ(ZJ);for(let cJ=0;cJ<JJ;cJ++)uJ(ZJ),ZJ.skipBits(1)}ZJ.skipBits(1),ZJ.skipBits(1);let wJ=2,LJ=2,AJ=2,bJ=0,EJ=0,HJ={num:1,den:1};if(ZJ.readBits(1)){const JJ=yZ(ZJ,cJ);HJ=JJ.pixelAspectRatio,wJ=JJ.colourPrimaries,LJ=JJ.transferCharacteristics,AJ=JJ.matrixCoefficients,bJ=JJ.fullRangeFlag,EJ=JJ.minSpatialSegmentationIdc}return{displayWidth:CJ,displayHeight:tJ,pixelAspectRatio:HJ,colourPrimaries:wJ,transferCharacteristics:LJ,matrixCoefficients:AJ,fullRangeFlag:bJ,maxDecFrameBuffering:jJ+1,spsMaxSubLayersMinus1:cJ,spsTemporalIdNestingFlag:eJ,generalProfileSpace:sJ,generalTierFlag:nJ,generalProfileIdc:WJ,generalProfileCompatibilityFlags:PJ,generalConstraintIndicatorFlags:xJ,generalLevelIdc:FJ,chromaFormatIdc:iJ,bitDepthLumaMinus8:gJ,bitDepthChromaMinus8:pJ,minSpatialSegmentationIdc:EJ}}catch(ZJ){return LZ._error("Error parsing HEVC SPS:",ZJ),null}})(cJ[0]);if(!nJ)return null;let WJ=0;if(eJ.length>0){const JJ=eJ[0],ZJ=new CZ(QZ(JJ));ZJ.skipBits(16),uJ(ZJ),uJ(ZJ),ZJ.skipBits(1),ZJ.skipBits(1),ZJ.skipBits(3),ZJ.skipBits(1),ZJ.skipBits(1),uJ(ZJ),uJ(ZJ),OJ(ZJ),ZJ.skipBits(1),ZJ.skipBits(1),ZJ.readBits(1)&&uJ(ZJ),OJ(ZJ),OJ(ZJ),ZJ.skipBits(1),ZJ.skipBits(1),ZJ.skipBits(1),ZJ.skipBits(1);const cJ=ZJ.readBits(1),sJ=ZJ.readBits(1);WJ=cJ||sJ?cJ&&!sJ?2:!cJ&&sJ?3:0:0}const PJ=[...ZJ.length?[{arrayCompleteness:1,nalUnitType:aZ.VPS_NUT,nalUnits:ZJ}]:[],...cJ.length?[{arrayCompleteness:1,nalUnitType:aZ.SPS_NUT,nalUnits:cJ}]:[],...eJ.length?[{arrayCompleteness:1,nalUnitType:aZ.PPS_NUT,nalUnits:eJ}]:[],...sJ.length?[{arrayCompleteness:1,nalUnitType:YZ(sJ[0][0]),nalUnits:sJ}]:[]];return{configurationVersion:1,generalProfileSpace:nJ.generalProfileSpace,generalTierFlag:nJ.generalTierFlag,generalProfileIdc:nJ.generalProfileIdc,generalProfileCompatibilityFlags:nJ.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:nJ.generalConstraintIndicatorFlags,generalLevelIdc:nJ.generalLevelIdc,minSpatialSegmentationIdc:nJ.minSpatialSegmentationIdc,parallelismType:WJ,chromaFormatIdc:nJ.chromaFormatIdc,bitDepthLumaMinus8:nJ.bitDepthLumaMinus8,bitDepthChromaMinus8:nJ.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:nJ.spsMaxSubLayersMinus1+1,temporalIdNested:nJ.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:PJ}}catch(ZJ){return LZ._error("Error building HEVC Decoder Configuration Record:",ZJ),null}},OZ=(JJ,ZJ)=>{const cJ=JJ.readBits(2),eJ=JJ.readBits(1),sJ=JJ.readBits(5);let nJ=0;for(let iJ=0;iJ<32;iJ++)nJ=nJ<<1|JJ.readBits(1);const WJ=new Uint8Array(6);for(let iJ=0;iJ<6;iJ++)WJ[iJ]=JJ.readBits(8);const PJ=JJ.readBits(8),xJ=[],FJ=[];for(let iJ=0;iJ<ZJ;iJ++)xJ.push(JJ.readBits(1)),FJ.push(JJ.readBits(1));if(ZJ>0)for(let iJ=ZJ;iJ<8;iJ++)JJ.skipBits(2);for(let iJ=0;iJ<ZJ;iJ++)xJ[iJ]&&JJ.skipBits(88),FJ[iJ]&&JJ.skipBits(8);return{general_profile_space:cJ,general_tier_flag:eJ,general_profile_idc:sJ,general_profile_compatibility_flags:nJ,general_constraint_indicator_flags:WJ,general_level_idc:PJ}},KZ=JJ=>{for(let ZJ=0;ZJ<4;ZJ++)for(let cJ=0;cJ<(3===ZJ?2:6);cJ++){if(JJ.readBits(1)){const cJ=Math.min(64,1<<4+(ZJ<<1));ZJ>1&&OJ(JJ);for(let ZJ=0;ZJ<cJ;ZJ++)OJ(JJ)}else uJ(JJ)}},lZ=(JJ,ZJ)=>{const cJ=[];for(let eJ=0;eJ<ZJ;eJ++)cJ[eJ]=NZ(JJ,eJ,ZJ,cJ)},NZ=(JJ,ZJ,cJ,eJ)=>{let sJ=0,nJ=0,WJ=0;if(0!==ZJ&&(nJ=JJ.readBits(1)),nJ){if(ZJ===cJ){WJ=ZJ-(uJ(JJ)+1)}else WJ=ZJ-1;JJ.readBits(1),uJ(JJ);const nJ=eJ[WJ]??0;for(let ZJ=0;ZJ<=nJ;ZJ++){JJ.readBits(1)||JJ.readBits(1)}sJ=eJ[WJ]}else{const ZJ=uJ(JJ),cJ=uJ(JJ);for(let eJ=0;eJ<ZJ;eJ++)uJ(JJ),JJ.readBits(1);for(let eJ=0;eJ<cJ;eJ++)uJ(JJ),JJ.readBits(1);sJ=ZJ+cJ}return sJ},yZ=(JJ,ZJ)=>{let cJ=2,eJ=2,sJ=2,nJ=0,WJ=0,PJ={num:1,den:1};if(JJ.readBits(1)){const ZJ=JJ.readBits(8);if(255===ZJ)PJ={num:JJ.readBits(16),den:JJ.readBits(16)};else{const JJ=kZ[ZJ];JJ&&(PJ=JJ)}}return JJ.readBits(1)&&JJ.readBits(1),JJ.readBits(1)&&(JJ.readBits(3),nJ=JJ.readBits(1),JJ.readBits(1)&&(cJ=JJ.readBits(8),eJ=JJ.readBits(8),sJ=JJ.readBits(8))),JJ.readBits(1)&&(uJ(JJ),uJ(JJ)),JJ.readBits(1),JJ.readBits(1),JJ.readBits(1),JJ.readBits(1)&&(uJ(JJ),uJ(JJ),uJ(JJ),uJ(JJ)),JJ.readBits(1)&&(JJ.readBits(32),JJ.readBits(32),JJ.readBits(1)&&uJ(JJ),JJ.readBits(1)&&DZ(JJ,!0,ZJ)),JJ.readBits(1)&&(JJ.readBits(1),JJ.readBits(1),JJ.readBits(1),WJ=uJ(JJ),uJ(JJ),uJ(JJ),uJ(JJ),uJ(JJ)),{pixelAspectRatio:PJ,colourPrimaries:cJ,transferCharacteristics:eJ,matrixCoefficients:sJ,fullRangeFlag:nJ,minSpatialSegmentationIdc:WJ}},DZ=(JJ,ZJ,cJ)=>{let eJ=!1,sJ=!1,nJ=!1;ZJ&&(eJ=1===JJ.readBits(1),sJ=1===JJ.readBits(1),(eJ||sJ)&&(nJ=1===JJ.readBits(1),nJ&&(JJ.readBits(8),JJ.readBits(5),JJ.readBits(1),JJ.readBits(5)),JJ.readBits(4),JJ.readBits(4),nJ&&JJ.readBits(4),JJ.readBits(5),JJ.readBits(5),JJ.readBits(5)));for(let WJ=0;WJ<=cJ;WJ++){let ZJ=!0;1===JJ.readBits(1)||(ZJ=1===JJ.readBits(1));let cJ=!1;ZJ?uJ(JJ):cJ=1===JJ.readBits(1);let WJ=1;if(!cJ){WJ=uJ(JJ)+1}eJ&&BZ(JJ,WJ,nJ),sJ&&BZ(JJ,WJ,nJ)}},BZ=(JJ,ZJ,cJ)=>{for(let eJ=0;eJ<ZJ;eJ++)uJ(JJ),uJ(JJ),cJ&&(uJ(JJ),uJ(JJ)),JJ.readBits(1)};var rZ;!function(JJ){JJ[JJ.audAllowed=0]="audAllowed",JJ[JJ.beforeFirstVcl=1]="beforeFirstVcl",JJ[JJ.afterFirstVcl=2]="afterFirstVcl",JJ[JJ.eoBitstreamAllowed=3]="eoBitstreamAllowed",JJ[JJ.noMoreDataAllowed=4]="noMoreDataAllowed"}(rZ||(rZ={}));const mZ=JJ=>{const ZJ=lJ(JJ),cJ=ZJ.getUint8(9),eJ=ZJ.getUint16(10,!0),sJ=ZJ.getUint32(12,!0),nJ=ZJ.getInt16(16,!0),WJ=ZJ.getUint8(18);let PJ=null;return WJ&&(PJ=JJ.subarray(19,21+cJ)),{outputChannelCount:cJ,preSkip:eJ,inputSampleRate:sJ,outputGain:nJ,channelMappingFamily:WJ,channelMappingTable:PJ}};var fZ;!function(JJ){JJ[JJ.STREAMINFO=0]="STREAMINFO",JJ[JJ.VORBIS_COMMENT=4]="VORBIS_COMMENT",JJ[JJ.PICTURE=6]="PICTURE"}(fZ||(fZ={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const XZ=[1,2,3,6],UZ=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],TZ=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],oZ=[16,16,20,20,0,24,24,0],Jc=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Zc=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],cc=[32e3,44100,48e3,0],ec=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],sc=[512,1024,2048,4096],nc=JJ=>{const ZJ=Wc(JJ),cJ=lJ(JJ);let eJ=ZJ?4*Math.ceil(ZJ.frameSize/4):0,sJ=null;for(;eJ+4<=JJ.length&&1683496997===cJ.getUint32(eJ);){const ZJ=Pc(JJ.subarray(eJ));if(!ZJ)break;sJ??=ZJ,eJ+=ZJ.frameSize}if(ZJ)return{frameSize:sJ?eJ:ZJ.frameSize,sampleRate:ZJ.sampleRate,numberOfChannels:ZJ.numberOfChannels,sampleCount:ZJ.sampleCount,channelLayout:ZJ.channelLayout,pcmResolution:ZJ.pcmResolution,bitRate:ZJ.bitRate,core:ZJ,hasExtensions:null!==sJ};if(!sJ?.asset)return null;const{asset:nJ}=sJ;return{frameSize:eJ,sampleRate:nJ.sampleRate,numberOfChannels:nJ.numberOfChannels,sampleCount:nJ.sampleCount,channelLayout:nJ.channelLayout,pcmResolution:nJ.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Wc=JJ=>{if(JJ.length<18)return null;if(127!==JJ[0]||254!==JJ[1]||128!==JJ[2]||1!==JJ[3])return null;const ZJ=new CZ(JJ);if(ZJ.skipBits(32),ZJ.skipBits(1),31!==ZJ.readBits(5))return null;const cJ=ZJ.readBits(1),eJ=ZJ.readBits(7)+1;if(eJ%8!==0)return null;const sJ=ZJ.readBits(14)+1;if(sJ<96)return null;const nJ=ZJ.readBits(6);if(nJ>=Jc.length)return null;const WJ=UZ[ZJ.readBits(4)];if(0===WJ)return null;const PJ=TZ[ZJ.readBits(5)];if(0!==ZJ.readBits(1))return null;ZJ.skipBits(4),ZJ.skipBits(5);const xJ=ZJ.readBits(2);if(3===xJ)return null;ZJ.skipBits(1),cJ&&ZJ.skipBits(16),ZJ.skipBits(7);const FJ=oZ[ZJ.readBits(3)];if(0===FJ)return null;const iJ=0!==xJ;return{frameSize:sJ,sampleRate:WJ,numberOfChannels:Jc[nJ]+(iJ?1:0),sampleCount:32*eJ,channelLayout:Zc[nJ]|(iJ?8:0),amode:nJ,lfePresent:iJ,bitRate:PJ,pcmResolution:FJ}},Pc=JJ=>{if(JJ.length<10)return null;if(100!==JJ[0]||88!==JJ[1]||32!==JJ[2]||37!==JJ[3])return null;const ZJ=new CZ(JJ);ZJ.skipBits(32),ZJ.skipBits(8);const cJ=ZJ.readBits(2),eJ=ZJ.readBits(1),sJ=8+4*eJ,nJ=16+4*eJ;ZJ.skipBits(sJ);const WJ=ZJ.readBits(nJ)+1,PJ={frameSize:WJ,asset:null};if(!ZJ.readBits(1))return PJ;const xJ=cc[ZJ.readBits(2)],FJ=512*(ZJ.readBits(3)+1);ZJ.readBits(1)&&ZJ.skipBits(36);const iJ=ZJ.readBits(3)+1,hJ=ZJ.readBits(3)+1,SJ=[];for(let pJ=0;pJ<iJ;pJ++)SJ.push(ZJ.readBits(cJ+1));for(const pJ of SJ)ZJ.skipBits(8*ZZ(pJ));if(ZJ.readBits(1)){ZJ.skipBits(2);const JJ=ZJ.readBits(2)+1<<2,cJ=ZJ.readBits(2)+1;ZJ.skipBits(cJ*JJ)}for(let pJ=0;pJ<hJ;pJ++)ZJ.skipBits(nJ);ZJ.skipBits(9),ZJ.skipBits(3),ZJ.readBits(1)&&ZJ.skipBits(4),ZJ.readBits(1)&&ZJ.skipBits(24),ZJ.readBits(1)&&ZJ.skipBits(8*(ZJ.readBits(10)+1));const RJ=ZJ.readBits(5)+1,CJ=ec[ZJ.readBits(4)],tJ=ZJ.readBits(8)+1;let gJ=0;if(ZJ.readBits(1)&&(tJ>2&&ZJ.skipBits(1),tJ>6&&ZJ.skipBits(1),ZJ.readBits(1))){const JJ=ZJ.readBits(2)+1<<2;gJ=ZJ.readBits(JJ)}return 0===xJ||ZJ.getBitsLeft()<0?PJ:{frameSize:WJ,asset:{sampleRate:CJ,numberOfChannels:tJ,sampleCount:Math.round(FJ*CJ/xJ),channelLayout:gJ,pcmResolution:RJ}}},xc=JJ=>{const ZJ=new Uint8Array(20),cJ=lJ(ZJ);cJ.setUint32(0,JJ.sampleRate),cJ.setUint32(4,JJ.bitRate),cJ.setUint32(8,JJ.bitRate),ZJ[12]=JJ.pcmResolution;const eJ=JJ.core&&!JJ.hasExtensions?1:0,sJ=new CZ(ZJ);return sJ.seekToByte(13),sJ.writeBits(2,Math.max(sc.indexOf(JJ.sampleCount),0)),sJ.writeBits(5,eJ),sJ.writeBits(1,JJ.core?.lfePresent?1:0),sJ.writeBits(6,JJ.core?.amode??0),sJ.writeBits(14,JJ.core?JJ.core.frameSize-1:0),sJ.writeBits(1,0),sJ.writeBits(3,0),sJ.writeBits(16,JJ.channelLayout),sJ.writeBits(1,0),sJ.writeBits(1,0),sJ.writeBits(1,0),sJ.writeBits(5,0),ZJ},Fc=["avc","hevc","vp9","av1","vp8","prores"],ic=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],hc=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],Sc=[...hc,...ic],Rc=["webvtt"],Cc=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],tc=["ap4x","ap4h","apch","apcn","apcs","apco"],gc=["dtsc","dtsh","dtsl","dtse"],pc=JJ=>{const ZJ=JJ.split("."),cJ=Number(ZJ[1]),eJ=ZJ[2],sJ=(cJ<<5)+Number(eJ.slice(0,-1)),nJ="H"===eJ.slice(-1)?1:0,WJ=Number(ZJ[3]);return[129,sJ,(nJ<<7)+((8===WJ?0:1)<<6)+((12===WJ?1:0)<<5)+((ZJ[4]?Number(ZJ[4]):0)<<4)+((ZJ[5]?Number(ZJ[5][0]):1)<<3)+((ZJ[5]?Number(ZJ[5][1]):1)<<2)+(ZJ[5]?Number(ZJ[5][2]):0),0]},qc=/^pcm-([usf])(\\d+)(be)?$/,jc=JJ=>{if(zJ(ic.includes(JJ)),"ulaw"===JJ)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===JJ)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const ZJ=qc.exec(JJ);let cJ;zJ(ZJ),cJ="u"===ZJ[1]?"unsigned":"s"===ZJ[1]?"signed":"float";return{dataType:cJ,sampleSize:Number(ZJ[2])/8,littleEndian:"be"!==ZJ[3],silentValue:"pcm-u8"===JJ?128:0}},Ic=JJ=>JJ.startsWith("avc1")||JJ.startsWith("avc3")?"avc":JJ.startsWith("hev1")||JJ.startsWith("hvc1")?"hevc":"vp8"===JJ?"vp8":JJ.startsWith("vp09")?"vp9":JJ.startsWith("av01")?"av1":tc.includes(JJ)?"prores":"mp3"===JJ||"mp4a.69"===JJ||"mp4a.6B"===JJ||"mp4a.6b"===JJ||"mp4a.40.34"===JJ?"mp3":JJ.startsWith("mp4a.40.")||"mp4a.67"===JJ?"aac":"opus"===JJ||"Opus"===JJ?"opus":"vorbis"===JJ?"vorbis":"flac"===JJ?"flac":"ac-3"===JJ||"ac3"===JJ?"ac3":"ec-3"===JJ||"eac3"===JJ?"eac3":gc.includes(JJ)?"dts":"ulaw"===JJ?"ulaw":"alaw"===JJ?"alaw":qc.test(JJ)?JJ:"webvtt"===JJ?"webvtt":null,wc=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...tc],Lc=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,Ac=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,bc=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,Ec=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Hc=(JJ,ZJ)=>{if(!JJ)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof JJ)throw new TypeError("Video chunk metadata must be an object.");if(!JJ.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof JJ.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof JJ.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!wc.some((ZJ=>JJ.decoderConfig.codec.startsWith(ZJ))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(JJ.decoderConfig.codedWidth)||JJ.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(JJ.decoderConfig.codedHeight)||JJ.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==JJ.decoderConfig.displayAspectWidth&&(!Number.isInteger(JJ.decoderConfig.displayAspectWidth)||JJ.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==JJ.decoderConfig.displayAspectHeight&&(!Number.isInteger(JJ.decoderConfig.displayAspectHeight)||JJ.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==JJ.decoderConfig.displayAspectWidth!==(void 0!==JJ.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==JJ.decoderConfig.description&&!fJ(JJ.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==JJ.decoderConfig.colorSpace){const{colorSpace:ZJ}=JJ.decoderConfig;if("object"!==typeof ZJ)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const cJ=Object.keys(DJ);if(null!=ZJ.primaries&&!cJ.includes(ZJ.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${cJ.join(", ")}.`);const eJ=Object.keys(BJ);if(null!=ZJ.transfer&&!eJ.includes(ZJ.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${eJ.join(", ")}.`);const sJ=Object.keys(rJ);if(null!=ZJ.matrix&&!sJ.includes(ZJ.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${sJ.join(", ")}.`);if(null!=ZJ.fullRange&&"boolean"!==typeof ZJ.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(JJ.decoderConfig.codec.startsWith("avc1")||JJ.decoderConfig.codec.startsWith("avc3")){if(!Lc.test(JJ.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(JJ.decoderConfig.codec.startsWith("hev1")||JJ.decoderConfig.codec.startsWith("hvc1")){if(!Ac.test(JJ.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(JJ.decoderConfig.codec.startsWith("vp8")){if("vp8"!==JJ.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(JJ.decoderConfig.codec.startsWith("vp09")){if(!bc.test(JJ.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(JJ.decoderConfig.codec.startsWith("av01")){if(!Ec.test(JJ.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(tc.some((ZJ=>JJ.decoderConfig.codec.startsWith(ZJ)))&&!tc.some((ZJ=>JJ.decoderConfig.codec===ZJ)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${tc.join(", ")}.`);if(null!==ZJ&&Ic(JJ.decoderConfig.codec)!==ZJ)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${JJ.decoderConfig.codec}\' does not fit to the track codec \'${ZJ}\'.`)},ac=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],vc=(JJ,ZJ)=>{if(!JJ)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof JJ)throw new TypeError("Audio chunk metadata must be an object.");if(!JJ.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof JJ.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof JJ.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!ac.some((ZJ=>JJ.decoderConfig.codec.startsWith(ZJ))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(JJ.decoderConfig.sampleRate)||JJ.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(JJ.decoderConfig.numberOfChannels)||JJ.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==JJ.decoderConfig.description&&!fJ(JJ.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(JJ.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==JJ.decoderConfig.codec&&"mp4a.6B"!==JJ.decoderConfig.codec&&"mp4a.6b"!==JJ.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(JJ.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(JJ.decoderConfig.codec.startsWith("mp3")||JJ.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==JJ.decoderConfig.codec&&"mp4a.69"!==JJ.decoderConfig.codec&&"mp4a.6B"!==JJ.decoderConfig.codec&&"mp4a.6b"!==JJ.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(JJ.decoderConfig.codec.startsWith("opus")){if("opus"!==JJ.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(JJ.decoderConfig.description&&JJ.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(JJ.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==JJ.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!JJ.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(JJ.decoderConfig.codec.startsWith("flac")){if("flac"!==JJ.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const ZJ=42;if(!JJ.decoderConfig.description||JJ.decoderConfig.description.byteLength<ZJ)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(JJ.decoderConfig.codec.startsWith("ac-3")||JJ.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==JJ.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(JJ.decoderConfig.codec.startsWith("ec-3")||JJ.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==JJ.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(JJ.decoderConfig.codec.startsWith("dts")){if(!gc.includes(JJ.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${gc.join(", ")}.`)}else if((JJ.decoderConfig.codec.startsWith("pcm")||JJ.decoderConfig.codec.startsWith("ulaw")||JJ.decoderConfig.codec.startsWith("alaw"))&&!ic.includes(JJ.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${ic.join(", ")}).`);if(null!==ZJ&&Ic(JJ.decoderConfig.codec)!==ZJ)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${JJ.decoderConfig.codec}\' does not fit to the track codec \'${ZJ}\'.`)},zc=JJ=>{if(!JJ)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof JJ)throw new TypeError("Subtitle metadata must be an object.");if(!JJ.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof JJ.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof JJ.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var Qc;!function(JJ){JJ[JJ.FrameCount=1]="FrameCount",JJ[JJ.FileSize=2]="FileSize",JJ[JJ.Toc=4]="Toc"}(Qc||(Qc={}));class Vc{constructor(JJ,ZJ,cJ,eJ,sJ){this.bytes=JJ,this.view=ZJ,this.offset=cJ,this.start=eJ,this.end=sJ,this.bufferPos=eJ-cJ}static tempFromBytes(JJ){return new Vc(JJ,lJ(JJ),0,0,JJ.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(JJ){this.bufferPos=JJ-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(JJ){this.bufferPos+=JJ}slice(JJ){let ZJ=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-JJ;if(JJ<this.start||JJ+ZJ>this.end)throw new RangeError("Slicing outside of original slice.");return new Vc(this.bytes,this.view,this.offset,JJ,JJ+ZJ)}}const Gc=(JJ,ZJ)=>{if(JJ.filePos<JJ.start||JJ.filePos+ZJ>JJ.end)throw new RangeError(`Tried reading [${JJ.filePos}, ${JJ.filePos+ZJ}), but slice is [${JJ.start}, ${JJ.end}). This is likely an internal error, please report it alongside the file that caused it.`)},kc=(JJ,ZJ)=>{Gc(JJ,ZJ);const cJ=JJ.bytes.subarray(JJ.bufferPos,JJ.bufferPos+ZJ);return JJ.bufferPos+=ZJ,cJ};var dc,Mc;!function(JJ){JJ[JJ.Unsynchronisation=128]="Unsynchronisation",JJ[JJ.ExtendedHeader=64]="ExtendedHeader",JJ[JJ.ExperimentalIndicator=32]="ExperimentalIndicator",JJ[JJ.Footer=16]="Footer"}(dc||(dc={})),function(JJ){JJ[JJ.ISO_8859_1=0]="ISO_8859_1",JJ[JJ.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",JJ[JJ.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",JJ[JJ.UTF_8=3]="UTF_8"}(Mc||(Mc={}));class Yc{constructor(JJ){this.mutex=new XJ,this.trackTimestampInfo=new WeakMap,this.output=JJ}onTrackClose(JJ){}validateTimestamp(JJ,ZJ,cJ){let eJ=this.trackTimestampInfo.get(JJ);if(eJ){if(cJ&&(eJ.maxTimestampBeforeLastKeyPacket=eJ.maxTimestamp),null!==eJ.maxTimestampBeforeLastKeyPacket&&ZJ<eJ.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${ZJ}s, but largest timestamp is ${eJ.maxTimestampBeforeLastKeyPacket}s.`);eJ.maxTimestamp=Math.max(eJ.maxTimestamp,ZJ)}else{if(!cJ)throw new Error("First packet must be a key packet.");eJ={maxTimestamp:ZJ,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(JJ,eJ)}}}const uc=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const Oc=JJ=>{const ZJ=Math.floor(JJ/36e5),cJ=Math.floor(JJ%36e5/6e4),eJ=Math.floor(JJ%6e4/1e3),sJ=JJ%1e3;return ZJ.toString().padStart(2,"0")+":"+cJ.toString().padStart(2,"0")+":"+eJ.toString().padStart(2,"0")+"."+sJ.toString().padStart(3,"0")};class Kc{constructor(JJ){this.writer=JJ,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(JJ){this.helperView.setUint32(0,JJ,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(JJ){this.helperView.setUint32(0,Math.floor(JJ/2**32),!1),this.helperView.setUint32(4,JJ,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(JJ){for(let ZJ=0;ZJ<JJ.length;ZJ++)this.helperView.setUint8(ZJ%8,JJ.charCodeAt(ZJ)),ZJ%8===7&&this.writer.write(this.helper);JJ.length%8!==0&&this.writer.write(this.helper.subarray(0,JJ.length%8))}writeBox(JJ){if(this.offsets.set(JJ,this.writer.getPos()),JJ.contents&&!JJ.children)this.writeBoxHeader(JJ,JJ.size??JJ.contents.byteLength+8),this.writer.write(JJ.contents);else{const ZJ=this.writer.getPos();if(this.writeBoxHeader(JJ,0),JJ.contents&&this.writer.write(JJ.contents),JJ.children)for(const sJ of JJ.children)sJ&&this.writeBox(sJ);const cJ=this.writer.getPos(),eJ=JJ.size??cJ-ZJ;this.writer.seek(ZJ),this.writeBoxHeader(JJ,eJ),this.writer.seek(cJ)}}writeBoxHeader(JJ,ZJ){this.writeU32(JJ.largeSize?1:ZJ),this.writeAscii(JJ.type),JJ.largeSize&&this.writeU64(ZJ)}measureBoxHeader(JJ){return 8+(JJ.largeSize?8:0)}patchBox(JJ){const ZJ=this.offsets.get(JJ);zJ(void 0!==ZJ);const cJ=this.writer.getPos();this.writer.seek(ZJ),this.writeBox(JJ),this.writer.seek(cJ)}measureBox(JJ){if(JJ.contents&&!JJ.children){return this.measureBoxHeader(JJ)+JJ.contents.byteLength}{let ZJ=this.measureBoxHeader(JJ);if(JJ.contents&&(ZJ+=JJ.contents.byteLength),JJ.children)for(const cJ of JJ.children)cJ&&(ZJ+=this.measureBox(cJ));return ZJ}}}const lc=new Uint8Array(8),Nc=new DataView(lc.buffer),yc=JJ=>[(JJ%256+256)%256],Dc=JJ=>(Nc.setUint16(0,JJ,!1),[lc[0],lc[1]]),Bc=JJ=>(Nc.setInt16(0,JJ,!1),[lc[0],lc[1]]),rc=JJ=>(Nc.setUint32(0,JJ,!1),[lc[1],lc[2],lc[3]]),mc=JJ=>(Nc.setUint32(0,JJ,!1),[lc[0],lc[1],lc[2],lc[3]]),fc=JJ=>(Nc.setInt32(0,JJ,!1),[lc[0],lc[1],lc[2],lc[3]]),Xc=JJ=>(Nc.setUint32(0,Math.floor(JJ/2**32),!1),Nc.setUint32(4,JJ,!1),[lc[0],lc[1],lc[2],lc[3],lc[4],lc[5],lc[6],lc[7]]),Uc=JJ=>(Nc.setInt32(0,Math.floor(JJ/2**32),!1),Nc.setUint32(4,JJ,!1),[lc[0],lc[1],lc[2],lc[3],lc[4],lc[5],lc[6],lc[7]]),Tc=JJ=>(Nc.setInt16(0,256*JJ,!1),[lc[0],lc[1]]),oc=JJ=>(Nc.setInt32(0,65536*JJ,!1),[lc[0],lc[1],lc[2],lc[3]]),Je=JJ=>(Nc.setInt32(0,2**30*JJ,!1),[lc[0],lc[1],lc[2],lc[3]]),Ze=(JJ,ZJ)=>{const cJ=[];let eJ=JJ;do{let JJ=127&eJ;eJ>>=7,cJ.length>0&&(JJ|=128),cJ.push(JJ),void 0!==ZJ&&ZJ--}while(eJ>0||ZJ);return cJ.reverse()},ce=function(JJ){let ZJ=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const cJ=Array(JJ.length).fill(null).map(((ZJ,cJ)=>JJ.charCodeAt(cJ)));return ZJ&&cJ.push(0),cJ},ee=JJ=>[oc(JJ[0]),oc(JJ[1]),Je(JJ[2]),oc(JJ[3]),oc(JJ[4]),Je(JJ[5]),oc(JJ[6]),oc(JJ[7]),Je(JJ[8])],se=(JJ,ZJ,cJ)=>({type:JJ,contents:ZJ&&new Uint8Array(ZJ.flat(10)),children:cJ}),ne=(JJ,ZJ,cJ,eJ,sJ)=>se(JJ,[yc(ZJ),rc(cJ),eJ??[]],sJ),We=()=>se("styp",[ce("iso5"),mc(0),ce("iso5"),ce("iso6"),ce("mp41"),ce("cmfc"),ce("dash")]),Pe=(JJ,ZJ)=>{const cJ=Math.max(0,JJ.minWrittenTimestamp);let eJ=Math.max(0,JJ.maxWrittenEndTimestamp-cJ);return Number.isFinite(eJ)||(eJ=0),ne("sidx",1,0,[mc(1),mc(Os),Xc(ls(cJ,Os)),Xc(0),Dc(0),Dc(1),mc(2147483647&ZJ),mc(ls(eJ,Os)),mc(0)])},xe=JJ=>({type:"mdat",largeSize:JJ}),Fe=JJ=>se("moov",void 0,[ie(JJ.creationTime,JJ.trackDatas),...JJ.trackDatas.map((ZJ=>he(ZJ,JJ.creationTime))),JJ.isFragmented?Te(JJ.trackDatas):null,Rs(JJ)]),ie=(JJ,ZJ)=>{const cJ=Math.max(0,...ZJ.map((JJ=>Math.max(0,ls(Ns(JJ),Os)+ls(JJ.startTimestampOffset??0,Os))))),eJ=Math.max(0,...ZJ.map((JJ=>JJ.track.id)))+1,sJ=!YJ(JJ)||!YJ(cJ),nJ=sJ?Xc:mc;return ne("mvhd",+sJ,0,[nJ(JJ),nJ(JJ),mc(Os),nJ(cJ),oc(1),Tc(1),Array(10).fill(0),ee(VJ),Array(24).fill(0),mc(eJ)])},he=(JJ,ZJ)=>{const cJ=Ks(JJ),eJ=null!==JJ.startTimestampOffset&&0!==JJ.startTimestampOffset;return se("trak",void 0,[Se(JJ,ZJ),eJ?Re(JJ):null,Ce(JJ,ZJ),void 0!==cJ.name?se("udta",void 0,[se("name",[...yJ.encode(cJ.name)])]):null])},Se=(JJ,ZJ)=>{const cJ=Math.max(0,ls(Ns(JJ),Os)+ls(JJ.startTimestampOffset??0,Os)),eJ=!YJ(ZJ)||!YJ(cJ),sJ=eJ?Xc:mc;let nJ;if("video"===JJ.type&&JJ.track.metadata.transformationMatrix)nJ=JJ.track.metadata.transformationMatrix;else if("video"===JJ.type){const{rotation:ZJ,flip:cJ}=JJ.track.metadata;nJ=((JJ,ZJ,cJ)=>{const[eJ,sJ,,nJ,WJ]=JJ,PJ=Math.abs(eJ)*ZJ+Math.abs(nJ)*cJ,xJ=Math.abs(sJ)*ZJ+Math.abs(WJ)*cJ;return dJ(dJ(kJ(-ZJ/2,-cJ/2),JJ),kJ(PJ/2,xJ/2))})(dJ(GJ(ZJ??0),[cJ?-1:1,0,0,0,1,0,0,0,1]),JJ.info.width,JJ.info.height)}else nJ=VJ;let WJ=2;!1!==JJ.track.metadata.disposition?.default&&(WJ|=1);const PJ="video"===JJ.type?0:"audio"===JJ.type?1:"subtitle"===JJ.type?2:TJ(JJ);return ne("tkhd",+eJ,WJ,[sJ(ZJ),sJ(ZJ),mc(JJ.track.id),mc(0),sJ(cJ),Array(8).fill(0),Dc(0),Dc(PJ),Tc("audio"===JJ.type?1:0),Dc(0),ee(nJ),oc("video"===JJ.type?JJ.info.width:0),oc("video"===JJ.type?JJ.info.height:0)])},Re=JJ=>{const ZJ=JJ.startTimestampOffset;if(zJ(null!==ZJ),ZJ>0){const cJ=ls(ZJ,Os),eJ=ls(Ns(JJ),Os),sJ=!YJ(cJ)||!YJ(eJ),nJ=sJ?Xc:mc,WJ=sJ?Uc:fc;return se("edts",void 0,[ne("elst",sJ?1:0,0,[mc(2),nJ(cJ),WJ(-1),oc(1),nJ(eJ),WJ(0),oc(1)])])}{const eJ=ls(-ZJ,JJ.timescale),sJ=Math.max(0,ls(Ns(JJ),Os)+ls(ZJ,Os)),nJ=!((cJ=eJ)>=-(2**31)&&cJ<2**31)||!YJ(sJ),WJ=nJ?Xc:mc,PJ=nJ?Uc:fc;return se("edts",void 0,[ne("elst",nJ?1:0,0,[mc(1),WJ(sJ),PJ(eJ),oc(1)])])}var cJ},Ce=(JJ,ZJ)=>se("mdia",void 0,[te(JJ,ZJ),qe(!0,ge[JJ.type],pe[JJ.type]),je(JJ)]),te=(JJ,ZJ)=>{const cJ=ls(Ns(JJ),JJ.timescale),eJ=!YJ(ZJ)||!YJ(cJ),sJ=eJ?Xc:mc;return ne("mdhd",+eJ,0,[sJ(ZJ),sJ(ZJ),mc(JJ.timescale),sJ(cJ),Dc(vs(JJ.track.metadata.languageCode??JZ)),Dc(0)])},ge={video:"vide",audio:"soun",subtitle:"text"},pe={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},qe=function(JJ,ZJ,cJ){let eJ=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return ne("hdlr",0,0,[JJ?ce("mhlr"):mc(0),ce(ZJ),ce(eJ),mc(0),mc(0),ce(cJ,!0)])},je=JJ=>se("minf",void 0,[Ie[JJ.type](),we(),be(JJ)]),Ie={video:()=>ne("vmhd",0,1,[Dc(0),Dc(0),Dc(0),Dc(0)]),audio:()=>ne("smhd",0,0,[Dc(0),Dc(0)]),subtitle:()=>ne("nmhd",0,0)},we=()=>se("dinf",void 0,[Le()]),Le=()=>ne("dref",0,0,[mc(1)],[Ae()]),Ae=()=>ne("url ",0,1),be=JJ=>{const ZJ=JJ.compositionTimeOffsetTable.length>1||JJ.compositionTimeOffsetTable.some((JJ=>0!==JJ.sampleCompositionTimeOffset));return se("stbl",void 0,[Ee(JJ),De(JJ),ZJ?Xe(JJ):null,ZJ?Ue(JJ):null,re(JJ),me(JJ),fe(JJ),Be(JJ)])},Ee=JJ=>{let ZJ;if("video"===JJ.type)ZJ=He(Ls(JJ.track.source._codec,JJ.info.decoderConfig.codec),JJ);else if("audio"===JJ.type){const cJ=bs(JJ.track.source._codec,JJ.info.decoderConfig.codec,JJ.muxer.isQuickTime);zJ(cJ),ZJ=Ve(cJ,JJ)}else"subtitle"===JJ.type&&(ZJ=ye(Hs[JJ.track.source._codec],JJ));return zJ(ZJ),ne("stsd",0,0,[mc(1)],[ZJ])},He=(JJ,ZJ)=>se(JJ,[Array(6).fill(0),Dc(1),Dc(0),Dc(0),Array(12).fill(0),Dc(ZJ.info.width),Dc(ZJ.info.height),mc(4718592),mc(4718592),mc(0),Dc(1),yc(18),ce(EZ),Array(13).fill(0),Dc(ZJ.info.hasAlphaChannel?32:24),Bc(65535)],[As[ZJ.track.source._codec]?.(ZJ)??null,ve(ZJ),mJ(ZJ.info.decoderConfig.colorSpace)?null:ze(ZJ),ae(ZJ)]),ae=JJ=>0===JJ.avgBitrate&&0===JJ.maxBitrate?null:se("btrt",[mc(0),mc(JJ.maxBitrate),mc(JJ.avgBitrate)]),ve=JJ=>JJ.info.pixelAspectRatio.num===JJ.info.pixelAspectRatio.den?null:se("pasp",[mc(JJ.info.pixelAspectRatio.num),mc(JJ.info.pixelAspectRatio.den)]),ze=JJ=>{const ZJ=JJ.info.decoderConfig.colorSpace;return se("colr",[ce(JJ.muxer.isQuickTime?"nclc":"nclx"),Dc(null!=ZJ?.primaries?DJ[ZJ.primaries]:2),Dc(null!=ZJ?.transfer?BJ[ZJ.transfer]:2),Dc(null!=ZJ?.matrix?rJ[ZJ.matrix]:2),JJ.muxer.isQuickTime?[]:yc((ZJ?.fullRange?1:0)<<7)])},Qe=JJ=>{if(!JJ.info.decoderConfig)return null;const ZJ=JJ.info.decoderConfig,cJ=ZJ.codec.split("."),eJ=Number(cJ[1]),sJ=Number(cJ[2]),nJ=(Number(cJ[3])<<4)+((cJ[4]?Number(cJ[4]):1)<<1)+(cJ[8]?Number(cJ[8]):Number(ZJ.colorSpace?.fullRange??0)),WJ=cJ[5]?Number(cJ[5]):ZJ.colorSpace?.primaries?DJ[ZJ.colorSpace.primaries]:1,PJ=cJ[6]?Number(cJ[6]):ZJ.colorSpace?.transfer?BJ[ZJ.colorSpace.transfer]:1,xJ=cJ[7]?Number(cJ[7]):ZJ.colorSpace?.matrix?rJ[ZJ.colorSpace.matrix]:1;return ne("vpcC",1,0,[yc(eJ),yc(sJ),yc(nJ),yc(WJ),yc(PJ),yc(xJ),Dc(0)])},Ve=(JJ,ZJ)=>{let cJ,eJ=0,sJ=16;const nJ=ic.includes(ZJ.track.source._codec);if(nJ){const JJ=ZJ.track.source._codec,{sampleSize:cJ}=jc(JJ);sJ=8*cJ,sJ>16&&(eJ=1)}if(ZJ.muxer.isQuickTime&&(eJ=1),0===eJ)cJ=[Array(6).fill(0),Dc(1),Dc(eJ),Dc(0),mc(0),Dc(ZJ.info.numberOfChannels),Dc(sJ),Dc(0),Dc(0),Dc(ZJ.info.sampleRate<65536?ZJ.info.sampleRate:0),Dc(0)];else{const JJ=nJ?0:-2;cJ=[Array(6).fill(0),Dc(1),Dc(eJ),Dc(0),mc(0),Dc(ZJ.info.numberOfChannels),Dc(Math.min(sJ,16)),Bc(JJ),Dc(0),Dc(ZJ.info.sampleRate<65536?ZJ.info.sampleRate:0),Dc(0),nJ?[mc(1),mc(sJ/8),mc(ZJ.info.numberOfChannels*sJ/8)]:[mc(0),mc(0),mc(0)],mc(2)]}return se(JJ,cJ,[Es(ZJ.track.source._codec,ZJ.muxer.isQuickTime)?.(ZJ)??null,ae(ZJ)])},Ge=JJ=>{let ZJ;switch(JJ.track.source._codec){case"aac":ZJ=64;break;case"mp3":ZJ=107;break;case"vorbis":ZJ=221;break;default:throw new Error(`Unhandled audio codec: ${JJ.track.source._codec}`)}let cJ=[...yc(ZJ),...yc(21),...rc(0),...mc(JJ.maxBitrate),...mc(JJ.avgBitrate)];if(JJ.info.decoderConfig.description){const ZJ=KJ(JJ.info.decoderConfig.description);cJ=[...cJ,...yc(5),...Ze(ZJ.byteLength),...ZJ]}return cJ=[...Dc(1),...yc(0),...yc(4),...Ze(cJ.length),...cJ,...yc(6),...yc(1),...yc(2)],cJ=[...yc(3),...Ze(cJ.length),...cJ],ne("esds",0,0,cJ)},ke=JJ=>se("wave",void 0,[de(JJ),Me(JJ),se("\\0\\0\\0\\0")]),de=JJ=>se("frma",[ce(bs(JJ.track.source._codec,JJ.info.decoderConfig.codec,JJ.muxer.isQuickTime))]),Me=JJ=>{const{littleEndian:ZJ}=jc(JJ.track.source._codec);return se("enda",[Dc(+ZJ)])},Ye=JJ=>{let ZJ=JJ.info.numberOfChannels,cJ=3840,eJ=JJ.info.sampleRate,sJ=0,nJ=0,WJ=new Uint8Array(0);const PJ=JJ.info.decoderConfig?.description;if(PJ){zJ(PJ.byteLength>=18);const JJ=KJ(PJ),xJ=mZ(JJ);ZJ=xJ.outputChannelCount,cJ=xJ.preSkip,eJ=xJ.inputSampleRate,sJ=xJ.outputGain,nJ=xJ.channelMappingFamily,xJ.channelMappingTable&&(WJ=xJ.channelMappingTable)}return se("dOps",[yc(0),yc(ZJ),Dc(cJ),mc(eJ),Bc(sJ),yc(nJ),...WJ])},ue=JJ=>{const ZJ=JJ.info.decoderConfig?.description;zJ(ZJ);const cJ=KJ(ZJ);return ne("dfLa",0,0,[...cJ.subarray(4)])},Oe=JJ=>{const{littleEndian:ZJ,sampleSize:cJ}=jc(JJ.track.source._codec);return ne("pcmC",0,0,[yc(+ZJ),yc(8*cJ)])},Ke=JJ=>{zJ(JJ.info.primingPacket);const ZJ=(JJ=>{if(JJ.length<7)return null;if(11!==JJ[0]||119!==JJ[1])return null;const ZJ=new CZ(JJ);ZJ.skipBits(16),ZJ.skipBits(16);const cJ=ZJ.readBits(2);if(3===cJ)return null;const eJ=ZJ.readBits(6),sJ=ZJ.readBits(5);if(sJ>8)return null;const nJ=ZJ.readBits(3),WJ=ZJ.readBits(3);return 0!==(1&WJ)&&1!==WJ&&ZJ.skipBits(2),0!==(4&WJ)&&ZJ.skipBits(2),2===WJ&&ZJ.skipBits(2),{fscod:cJ,bsid:sJ,bsmod:nJ,acmod:WJ,lfeon:ZJ.readBits(1),bitRateCode:Math.floor(eJ/2)}})(JJ.info.primingPacket.data);if(!ZJ)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const cJ=new Uint8Array(3),eJ=new CZ(cJ);return eJ.writeBits(2,ZJ.fscod),eJ.writeBits(5,ZJ.bsid),eJ.writeBits(3,ZJ.bsmod),eJ.writeBits(3,ZJ.acmod),eJ.writeBits(1,ZJ.lfeon),eJ.writeBits(5,ZJ.bitRateCode),eJ.writeBits(5,0),se("dac3",[...cJ])},le=JJ=>{zJ(JJ.info.primingPacket);const ZJ=(JJ=>{if(JJ.length<6)return null;if(11!==JJ[0]||119!==JJ[1])return null;const ZJ=new CZ(JJ);ZJ.skipBits(16);const cJ=ZJ.readBits(2);if(ZJ.skipBits(3),0!==cJ&&2!==cJ)return null;const eJ=ZJ.readBits(11),sJ=ZJ.readBits(2);let nJ,WJ=0;3===sJ?(WJ=ZJ.readBits(2),nJ=3):nJ=ZJ.readBits(2);const PJ=ZJ.readBits(3),xJ=ZJ.readBits(1),FJ=ZJ.readBits(5);if(FJ<11||FJ>16)return null;const iJ=XZ[nJ];let hJ;return hJ=sJ<3?AZ[sJ]/1e3:bZ[WJ]/1e3,{dataRate:Math.round((eJ+1)*hJ/(16*iJ)),substreams:[{fscod:sJ,fscod2:WJ,bsid:FJ,bsmod:0,acmod:PJ,lfeon:xJ,numDepSub:0,chanLoc:0}]}})(JJ.info.primingPacket.data);if(!ZJ)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let cJ=16;for(const WJ of ZJ.substreams)cJ+=23,WJ.numDepSub>0?cJ+=9:cJ+=1;const eJ=Math.ceil(cJ/8),sJ=new Uint8Array(eJ),nJ=new CZ(sJ);nJ.writeBits(13,ZJ.dataRate),nJ.writeBits(3,ZJ.substreams.length-1);for(const WJ of ZJ.substreams)nJ.writeBits(2,WJ.fscod),nJ.writeBits(5,WJ.bsid),nJ.writeBits(1,0),nJ.writeBits(1,0),nJ.writeBits(3,WJ.bsmod),nJ.writeBits(3,WJ.acmod),nJ.writeBits(1,WJ.lfeon),nJ.writeBits(3,0),nJ.writeBits(4,WJ.numDepSub),WJ.numDepSub>0?nJ.writeBits(9,WJ.chanLoc):nJ.writeBits(1,0);return se("dec3",[...sJ])},Ne=JJ=>{zJ(JJ.info.primingPacket);const ZJ=nc(JJ.info.primingPacket.data);if(!ZJ)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return se("ddts",[...xc(ZJ)])},ye=(JJ,ZJ)=>se(JJ,[Array(6).fill(0),Dc(1)],[as[ZJ.track.source._codec](ZJ),ae(ZJ)]),De=JJ=>ne("stts",0,0,[mc(JJ.timeToSampleTable.length),JJ.timeToSampleTable.map((JJ=>[mc(JJ.sampleCount),mc(JJ.sampleDelta)]))]),Be=JJ=>{if(JJ.samples.every((JJ=>"key"===JJ.type)))return null;const ZJ=[...JJ.samples.entries()].filter((JJ=>{let[,ZJ]=JJ;return"key"===ZJ.type}));return ne("stss",0,0,[mc(ZJ.length),ZJ.map((JJ=>{let[ZJ]=JJ;return mc(ZJ+1)}))])},re=JJ=>ne("stsc",0,0,[mc(JJ.compactlyCodedChunkTable.length),JJ.compactlyCodedChunkTable.map((JJ=>[mc(JJ.firstChunk),mc(JJ.samplesPerChunk),mc(1)]))]),me=JJ=>{if("audio"===JJ.type&&JJ.info.requiresPcmTransformation){const{sampleSize:ZJ}=jc(JJ.track.source._codec);return ne("stsz",0,0,[mc(ZJ*JJ.info.numberOfChannels),mc(JJ.samples.reduce(((ZJ,cJ)=>ZJ+ls(cJ.duration,JJ.timescale)),0))])}return ne("stsz",0,0,[mc(0),mc(JJ.samples.length),JJ.samples.map((JJ=>mc(JJ.size)))])},fe=JJ=>JJ.finalizedChunks.length>0&&MJ(JJ.finalizedChunks).offset>=2**32?ne("co64",0,0,[mc(JJ.finalizedChunks.length),JJ.finalizedChunks.map((JJ=>Xc(JJ.offset)))]):ne("stco",0,0,[mc(JJ.finalizedChunks.length),JJ.finalizedChunks.map((JJ=>mc(JJ.offset)))]),Xe=JJ=>ne("ctts",1,0,[mc(JJ.compositionTimeOffsetTable.length),JJ.compositionTimeOffsetTable.map((JJ=>[mc(JJ.sampleCount),fc(JJ.sampleCompositionTimeOffset)]))]),Ue=JJ=>{let ZJ=1/0,cJ=-1/0,eJ=1/0,sJ=-1/0;zJ(JJ.compositionTimeOffsetTable.length>0),zJ(JJ.samples.length>0);for(let WJ=0;WJ<JJ.compositionTimeOffsetTable.length;WJ++){const eJ=JJ.compositionTimeOffsetTable[WJ];ZJ=Math.min(ZJ,eJ.sampleCompositionTimeOffset),cJ=Math.max(cJ,eJ.sampleCompositionTimeOffset)}for(let WJ=0;WJ<JJ.samples.length;WJ++){const ZJ=JJ.samples[WJ];eJ=Math.min(eJ,ls(ZJ.timestamp,JJ.timescale)),sJ=Math.max(sJ,ls(ZJ.timestamp+ZJ.duration,JJ.timescale))}const nJ=Math.max(-ZJ,0);return sJ>=2**31?null:ne("cslg",0,0,[fc(nJ),fc(ZJ),fc(cJ),fc(eJ),fc(sJ)])},Te=JJ=>se("mvex",void 0,JJ.map(oe)),oe=JJ=>ne("trex",0,0,[mc(JJ.track.id),mc(1),mc(0),mc(0),mc(0)]),Zs=(JJ,ZJ)=>se("moof",void 0,[cs(JJ),...ZJ.map(ss)]),cs=JJ=>ne("mfhd",0,0,[mc(JJ)]),es=JJ=>{let ZJ=0,cJ=0;const eJ="delta"===JJ.type;return cJ|=+eJ,ZJ|=eJ?1:2,ZJ<<24|cJ<<16},ss=JJ=>se("traf",void 0,[ns(JJ),Ws(JJ),Ps(JJ)]),ns=JJ=>{zJ(JJ.currentChunk);let ZJ=0;ZJ|=8,ZJ|=16,ZJ|=32,ZJ|=131072;const cJ=JJ.currentChunk.samples[1]??JJ.currentChunk.samples[0],eJ={duration:cJ.timescaleUnitsToNextSample,size:cJ.size,flags:es(cJ)};return ne("tfhd",0,131128,[mc(JJ.track.id),mc(eJ.duration),mc(eJ.size),mc(eJ.flags)])},Ws=JJ=>(zJ(JJ.currentChunk),ne("tfdt",1,0,[Xc(ls(JJ.currentChunk.startTimestamp,JJ.timescale))])),Ps=JJ=>{zJ(JJ.currentChunk);const ZJ=JJ.currentChunk.samples.map((JJ=>JJ.timescaleUnitsToNextSample)),cJ=JJ.currentChunk.samples.map((JJ=>JJ.size)),eJ=JJ.currentChunk.samples.map(es),sJ=JJ.currentChunk.samples.map((ZJ=>ls(ZJ.timestamp-ZJ.decodeTimestamp,JJ.timescale))),nJ=new Set(ZJ),WJ=new Set(cJ),PJ=new Set(eJ),xJ=new Set(sJ),FJ=2===PJ.size&&eJ[0]!==eJ[1],iJ=nJ.size>1,hJ=WJ.size>1,SJ=!FJ&&PJ.size>1,RJ=xJ.size>1||[...xJ].some((JJ=>0!==JJ));let CJ=0;return CJ|=1,CJ|=4*+FJ,CJ|=256*+iJ,CJ|=512*+hJ,CJ|=1024*+SJ,CJ|=2048*+RJ,ne("trun",1,CJ,[mc(JJ.currentChunk.samples.length),mc(JJ.currentChunk.offset-JJ.currentChunk.moofOffset||0),FJ?mc(eJ[0]):[],JJ.currentChunk.samples.map(((JJ,nJ)=>[iJ?mc(ZJ[nJ]):[],hJ?mc(cJ[nJ]):[],SJ?mc(eJ[nJ]):[],RJ?fc(sJ[nJ]):[]]))])},xs=JJ=>ne("tfra",1,0,[mc(JJ.track.id),mc(63),mc(JJ.finalizedChunks.length),JJ.finalizedChunks.map((ZJ=>[Xc(ls(ZJ.samples[0].timestamp,JJ.timescale)),Xc(ZJ.moofOffset),mc(ZJ.trafIndex+1),mc(1),mc(1)]))]),Fs=()=>ne("mfro",0,0,[mc(0)]),is=()=>se("vtte"),hs=(JJ,ZJ,cJ,eJ,sJ)=>se("vttc",void 0,[null!==sJ?se("vsid",[fc(sJ)]):null,null!==cJ?se("iden",[...yJ.encode(cJ)]):null,null!==ZJ?se("ctim",[...yJ.encode(Oc(ZJ))]):null,null!==eJ?se("sttg",[...yJ.encode(eJ)]):null,se("payl",[...yJ.encode(JJ)])]),Ss=JJ=>se("vtta",[...yJ.encode(JJ)]),Rs=JJ=>{const ZJ=[],cJ=JJ.format._options.metadataFormat??"auto",eJ=JJ.output._metadataTags;if("mdir"===cJ||"auto"===cJ&&!JJ.isQuickTime){const JJ=qs(eJ);JJ&&ZJ.push(JJ)}else if("mdta"===cJ){const JJ=Is(eJ);JJ&&ZJ.push(JJ)}else("udta"===cJ||"auto"===cJ&&JJ.isQuickTime)&&Cs(ZJ,JJ.output._metadataTags);return 0===ZJ.length?null:se("udta",void 0,ZJ)},Cs=(JJ,ZJ)=>{for(const{key:cJ,value:eJ}of WZ(ZJ))switch(cJ){case"title":JJ.push(ts("\\xa9nam",eJ));break;case"description":JJ.push(ts("\\xa9des",eJ));break;case"artist":JJ.push(ts("\\xa9ART",eJ));break;case"album":JJ.push(ts("\\xa9alb",eJ));break;case"albumArtist":JJ.push(ts("albr",eJ));break;case"genre":JJ.push(ts("\\xa9gen",eJ));break;case"date":JJ.push(ts("\\xa9day",eJ.toISOString().slice(0,10)));break;case"comment":JJ.push(ts("\\xa9cmt",eJ));break;case"lyrics":JJ.push(ts("\\xa9lyr",eJ));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:TJ(cJ)}if(ZJ.raw)for(const cJ in ZJ.raw){const eJ=ZJ.raw[cJ];null==eJ||4!==cJ.length||JJ.some((JJ=>JJ.type===cJ))||("string"===typeof eJ?JJ.push(ts(cJ,eJ)):eJ instanceof Uint8Array&&JJ.push(se(cJ,Array.from(eJ))))}},ts=(JJ,ZJ)=>{const cJ=yJ.encode(ZJ);return se(JJ,[Dc(cJ.length),Dc(vs("und")),Array.from(cJ)])},gs={"image/jpeg":13,"image/png":14,"image/bmp":27},ps=(JJ,ZJ)=>{const cJ=[];for(const{key:eJ,value:sJ}of WZ(JJ))switch(eJ){case"title":cJ.push({key:ZJ?"title":"\\xa9nam",value:ws(sJ)});break;case"description":cJ.push({key:ZJ?"description":"\\xa9des",value:ws(sJ)});break;case"artist":cJ.push({key:ZJ?"artist":"\\xa9ART",value:ws(sJ)});break;case"album":cJ.push({key:ZJ?"album":"\\xa9alb",value:ws(sJ)});break;case"albumArtist":cJ.push({key:ZJ?"album_artist":"aART",value:ws(sJ)});break;case"comment":cJ.push({key:ZJ?"comment":"\\xa9cmt",value:ws(sJ)});break;case"genre":cJ.push({key:ZJ?"genre":"\\xa9gen",value:ws(sJ)});break;case"beatsPerMinute":ZJ||cJ.push({key:"tmpo",value:se("data",[mc(21),mc(0),Dc(sJ)])});break;case"lyrics":cJ.push({key:ZJ?"lyrics":"\\xa9lyr",value:ws(sJ)});break;case"date":cJ.push({key:ZJ?"date":"\\xa9day",value:ws(sJ.toISOString().slice(0,10))});break;case"images":for(const JJ of sJ)"coverFront"===JJ.kind&&cJ.push({key:"covr",value:se("data",[mc(gs[JJ.mimeType]??0),mc(0),Array.from(JJ.data)])});break;case"trackNumber":if(ZJ){const ZJ=void 0!==JJ.tracksTotal?`${sJ}/${JJ.tracksTotal}`:sJ.toString();cJ.push({key:"track",value:ws(ZJ)})}else cJ.push({key:"trkn",value:se("data",[mc(0),mc(0),Dc(0),Dc(sJ),Dc(JJ.tracksTotal??0),Dc(0)])});break;case"discNumber":ZJ||cJ.push({key:"disc",value:se("data",[mc(0),mc(0),Dc(0),Dc(sJ),Dc(JJ.discsTotal??0),Dc(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:TJ(eJ)}if(JJ.raw)for(const eJ in JJ.raw){const sJ=JJ.raw[eJ];null==sJ||!ZJ&&4!==eJ.length||cJ.some((JJ=>JJ.key===eJ))||("string"===typeof sJ?cJ.push({key:eJ,value:ws(sJ)}):sJ instanceof Uint8Array?cJ.push({key:eJ,value:se("data",[mc(0),mc(0),Array.from(sJ)])}):sJ instanceof SZ&&cJ.push({key:eJ,value:se("data",[mc(gs[sJ.mimeType]??0),mc(0),Array.from(sJ.data)])}))}return cJ},qs=JJ=>{const ZJ=ps(JJ,!1);return 0===ZJ.length?null:ne("meta",0,0,void 0,[qe(!1,"mdir","","appl"),se("ilst",void 0,ZJ.map((JJ=>se(JJ.key,void 0,[JJ.value]))))])},Is=JJ=>{const ZJ=ps(JJ,!0);return 0===ZJ.length?null:se("meta",void 0,[qe(!1,"mdta",""),ne("keys",0,0,[mc(ZJ.length)],ZJ.map((JJ=>se("mdta",[...yJ.encode(JJ.key)])))),se("ilst",void 0,ZJ.map(((JJ,ZJ)=>{const cJ=String.fromCharCode(...mc(ZJ+1));return se(cJ,void 0,[JJ.value])})))])},ws=JJ=>se("data",[mc(1),mc(0),...yJ.encode(JJ)]),Ls=(JJ,ZJ)=>{switch(JJ){case"avc":return ZJ.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return ZJ}},As={avc:JJ=>JJ.info.decoderConfig&&se("avcC",[...KJ(JJ.info.decoderConfig.description)]),hevc:JJ=>JJ.info.decoderConfig&&se("hvcC",[...KJ(JJ.info.decoderConfig.description)]),vp8:Qe,vp9:Qe,av1:JJ=>se("av1C",pc(JJ.info.decoderConfig.codec)),prores:null},bs=(JJ,ZJ,cJ)=>{switch(JJ){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return ZJ}if(cJ)switch(JJ){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(JJ){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Es=(JJ,ZJ)=>{switch(JJ){case"aac":case"mp3":case"vorbis":return Ge;case"opus":return Ye;case"flac":return ue;case"ac3":return Ke;case"eac3":return le;case"dts":return Ne}if(ZJ)switch(JJ){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return ke}else switch(JJ){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Oe}return null},Hs={webvtt:"wvtt"},as={webvtt:JJ=>se("vttC",[...yJ.encode(JJ.info.config.description)])},vs=JJ=>{zJ(3===JJ.length);let ZJ=0;for(let cJ=0;cJ<3;cJ++)ZJ<<=5,ZJ+=JJ.charCodeAt(cJ)-96;return ZJ};class zs{constructor(JJ,ZJ){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,JJ._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=JJ,JJ._setMonotonicity(ZJ),JJ._writerAcquired=!0}start(){zJ(!this.started),this.target._start(),this.started=!0}write(JJ){zJ(this.started&&!this.finalized),this.maybeTrackWrites(JJ),this.target._write(JJ,this.pos),this.pos+=JJ.byteLength}seek(JJ){this.pos=JJ}getPos(){return this.pos}async flush(){return zJ(this.started&&!this.finalized),this.target._flush()}async finalize(){zJ(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(JJ){if(!this.trackedWrites)return;let ZJ=this.getPos();if(ZJ<this.trackedStart){if(ZJ+JJ.byteLength<=this.trackedStart)return;JJ=JJ.subarray(this.trackedStart-ZJ),ZJ=0}const cJ=ZJ+JJ.byteLength-this.trackedStart;let eJ=this.trackedWrites.byteLength;for(;eJ<cJ;)eJ*=2;if(eJ!==this.trackedWrites.byteLength){const JJ=new Uint8Array(eJ);JJ.set(this.trackedWrites,0),this.trackedWrites=JJ}this.trackedWrites.set(JJ,ZJ-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,ZJ+JJ.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const JJ={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,JJ}}cJ(13);class Qs extends iZ{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(JJ){!1!==this._monotonicity&&(this._monotonicity=JJ)}_dispatchWrite(JJ,ZJ){this.onwrite?.(JJ,ZJ),this._emit("write",{start:JJ,end:ZJ})}slice(JJ){if(!Number.isInteger(JJ)||JJ<0)throw new TypeError("offset must be a non-negative integer.");return new Ms(this,JJ)}}const Vs=65536,Gs=2**32;class ks extends Qs{constructor(){let JJ=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!JJ||"object"!==typeof JJ)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==JJ.onFinalize&&"function"!==typeof JJ.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=JJ,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Vs,{maxByteLength:Gs})}catch{this._buffer=new ArrayBuffer(Vs),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Vs);this._bytes=new Uint8Array(this._buffer)}_ensureSize(JJ){let ZJ=this._buffer.byteLength;for(;ZJ<JJ;)ZJ*=2;if(ZJ!==this._buffer.byteLength){if(ZJ>Gs)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(ZJ);else{const JJ=new ArrayBuffer(ZJ),cJ=new Uint8Array(JJ);cJ.set(this._bytes,0),this._buffer=JJ,this._bytes=cJ}}}_start(){}_write(JJ,ZJ){this._ensureSize(ZJ+JJ.byteLength),this._bytes.set(JJ,ZJ),this._maxPos=Math.max(this._maxPos,ZJ+JJ.byteLength),this._dispatchWrite(ZJ,ZJ+JJ.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(JJ,ZJ){return this._bytes.slice(JJ,ZJ)}}class ds extends Qs{_start(){}_write(JJ,ZJ){this._dispatchWrite(ZJ,ZJ+JJ.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Ms extends Qs{constructor(JJ,ZJ){super(),this._baseTarget=JJ,this._offset=ZJ}_start(){}_write(JJ,ZJ){this._baseTarget._write(JJ,this._offset+ZJ),this._dispatchWrite(ZJ,ZJ+JJ.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(JJ){super._setMonotonicity(JJ),this._baseTarget._setMonotonicity(JJ)}}class Ys{constructor(JJ,ZJ){if(this.rootPath=JJ,this.getTarget=ZJ,"string"!==typeof JJ)throw new TypeError("rootPath must be a string.");if("function"!==typeof ZJ)throw new TypeError("getTarget must be a function.")}}const us=JJ=>{const ZJ=JJ.filePos,cJ=kc(JJ,9),eJ=new CZ(cJ);if(4095!==eJ.readBits(12))return null;eJ.skipBits(1);if(0!==eJ.readBits(2))return null;const sJ=eJ.readBits(1),nJ=eJ.readBits(2)+1,WJ=eJ.readBits(4);if(15===WJ)return null;eJ.skipBits(1);const PJ=eJ.readBits(3);if(0===PJ)throw new Error("ADTS frames with channel configuration 0 are not supported.");eJ.skipBits(1),eJ.skipBits(1),eJ.skipBits(1),eJ.skipBits(1);const xJ=eJ.readBits(13);eJ.skipBits(11);const FJ=eJ.readBits(2)+1;if(1!==FJ)throw new Error("ADTS frames with more than one AAC frame are not supported.");let iJ=null;return 1===sJ?JJ.filePos-=2:iJ=eJ.readBits(16),{objectType:nJ,samplingFrequencyIndex:WJ,channelConfiguration:PJ,frameLength:xJ,numberOfAacFrames:FJ,crcCheck:iJ,startPos:ZJ}},Os=57600,Ks=JJ=>{const ZJ={},cJ=JJ.track;return void 0!==cJ.metadata.name&&(ZJ.name=cJ.metadata.name),ZJ},ls=function(JJ,ZJ){const cJ=JJ*ZJ;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(cJ):cJ},Ns=JJ=>{if(0===JJ.samples.length)return 0;let ZJ=1/0,cJ=-1/0;for(let eJ=0;eJ<JJ.samples.length;eJ++){const sJ=JJ.samples[eJ];sJ.timestamp<ZJ&&(ZJ=sJ.timestamp),sJ.timestamp+sJ.duration>cJ&&(cJ=sJ.timestamp+sJ.duration)}return ZJ===1/0?0:cJ-ZJ};class ys extends Yc{constructor(JJ,ZJ){super(JJ),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new ks,this.auxWriter=new zs(this.auxTarget,!1),this.auxBoxWriter=new Kc(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=UJ(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=ZJ,this.formatOptions={...ZJ._options},this.isQuickTime=ZJ instanceof Cn,this.isCmaf=ZJ instanceof Rn,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(ZJ instanceof Rn?1/0:1),this.auxWriter.start()}async start(){const JJ=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((JJ=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:JJ instanceof ks)),this.boxWriter=new Kc(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof ks&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const JJ=await this.output._getInitTarget(),ZJ=new zs(JJ,!0);ZJ.start(),this.initWriter=ZJ,this.initBoxWriter=new Kc(ZJ)}const ZJ=this.output.tracks.some((JJ=>JJ.isVideoTrack()&&"avc"===JJ.source._codec));{const JJ=this.initBoxWriter??this.boxWriter;if(zJ(JJ),this.formatOptions.onFtyp&&JJ.writer.startTrackingWrites(),JJ.writeBox((JJ=>{const ZJ=512;return JJ.isQuickTime?se("ftyp",[ce("qt  "),mc(ZJ),ce("qt  ")]):JJ.fragmented?JJ.cmaf?se("ftyp",[ce("iso5"),mc(ZJ),ce("iso5"),ce("iso6"),ce("mp41"),ce("cmfc"),ce("dash")]):se("ftyp",[ce("iso5"),mc(ZJ),ce("iso5"),ce("iso6"),ce("mp41")]):se("ftyp",[ce("isom"),mc(ZJ),ce("isom"),JJ.holdsAvc?ce("avc1"):[],ce("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:ZJ,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:ZJ,start:cJ}=JJ.writer.stopTrackingWrites();this.formatOptions.onFtyp(ZJ,cJ)}this.ftypSize=JJ.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const cJ of this.output.tracks)if(void 0===cJ.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(zJ(this.writer),zJ(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=xe(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const cJ of this.output.tracks)cJ.isVideoTrack()&&cJ.metadata.decoderConfig?this.getVideoTrackData(cJ,cJ.metadata.primingPacket??null,{decoderConfig:cJ.metadata.decoderConfig}):cJ.isAudioTrack()&&cJ.metadata.decoderConfig&&this.getAudioTrackData(cJ,cJ.metadata.primingPacket??null,{decoderConfig:cJ.metadata.decoderConfig});JJ()}allTracksAreKnown(){for(const JJ of this.output.tracks)if(!JJ.source._closed&&!this.trackDatas.some((ZJ=>ZJ.track===JJ)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const JJ=this.trackDatas.map((JJ=>{if("video"===JJ.type)return JJ.info.decoderConfig.codec;if("audio"===JJ.type)return JJ.info.decoderConfig.codec;return{webvtt:"wvtt"}[JJ.track.source._codec]}));return(JJ=>{let ZJ=(JJ.hasVideo?"video/":JJ.hasAudio?"audio/":"application/")+(JJ.isQuickTime?"quicktime":"mp4");JJ.codecStrings.length>0&&(ZJ+=`; codecs="${[...new Set(JJ.codecStrings)].join(", ")}"`);return ZJ})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((JJ=>"video"===JJ.type)),hasAudio:this.trackDatas.some((JJ=>"audio"===JJ.type)),codecStrings:JJ})}getVideoTrackData(JJ,ZJ,cJ){const eJ=this.trackDatas.find((ZJ=>ZJ.track===JJ));if(eJ)return eJ;Hc(cJ,JJ.source._codec),zJ(cJ),zJ(cJ.decoderConfig);const sJ={...cJ.decoderConfig};zJ(void 0!==sJ.codedWidth),zJ(void 0!==sJ.codedHeight);let nJ=!1;if("avc"!==JJ.source._codec||sJ.description){if("hevc"===JJ.source._codec&&!sJ.description){if(!ZJ)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const JJ=uZ(ZJ.data);if(!JJ)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");sJ.description=(JJ=>{const ZJ=[];ZJ.push(JJ.configurationVersion),ZJ.push((3&JJ.generalProfileSpace)<<6|(1&JJ.generalTierFlag)<<5|31&JJ.generalProfileIdc),ZJ.push(JJ.generalProfileCompatibilityFlags>>>24&255),ZJ.push(JJ.generalProfileCompatibilityFlags>>>16&255),ZJ.push(JJ.generalProfileCompatibilityFlags>>>8&255),ZJ.push(255&JJ.generalProfileCompatibilityFlags),ZJ.push(...JJ.generalConstraintIndicatorFlags),ZJ.push(255&JJ.generalLevelIdc),ZJ.push(240|JJ.minSpatialSegmentationIdc>>8&15),ZJ.push(255&JJ.minSpatialSegmentationIdc),ZJ.push(252|3&JJ.parallelismType),ZJ.push(252|3&JJ.chromaFormatIdc),ZJ.push(248|7&JJ.bitDepthLumaMinus8),ZJ.push(248|7&JJ.bitDepthChromaMinus8),ZJ.push(JJ.avgFrameRate>>8&255),ZJ.push(255&JJ.avgFrameRate),ZJ.push((3&JJ.constantFrameRate)<<6|(7&JJ.numTemporalLayers)<<3|(1&JJ.temporalIdNested)<<2|3&JJ.lengthSizeMinusOne),ZJ.push(255&JJ.arrays.length);for(const cJ of JJ.arrays){ZJ.push((1&cJ.arrayCompleteness)<<7|63&cJ.nalUnitType),ZJ.push(cJ.nalUnits.length>>8&255),ZJ.push(255&cJ.nalUnits.length);for(const JJ of cJ.nalUnits){ZJ.push(JJ.length>>8&255),ZJ.push(255&JJ.length);for(let cJ=0;cJ<JJ.length;cJ++)ZJ.push(JJ[cJ])}}return new Uint8Array(ZJ)})(JJ),nJ=!0}}else{if(!ZJ)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const JJ=GZ(ZJ.data);if(!JJ)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");sJ.description=(JJ=>{const ZJ=[];ZJ.push(JJ.configurationVersion),ZJ.push(JJ.avcProfileIndication),ZJ.push(JJ.profileCompatibility),ZJ.push(JJ.avcLevelIndication),ZJ.push(252|3&JJ.lengthSizeMinusOne),ZJ.push(224|31&JJ.sequenceParameterSets.length);for(const cJ of JJ.sequenceParameterSets){const JJ=cJ.byteLength;ZJ.push(JJ>>8),ZJ.push(255&JJ);for(let eJ=0;eJ<JJ;eJ++)ZJ.push(cJ[eJ])}ZJ.push(JJ.pictureParameterSets.length);for(const cJ of JJ.pictureParameterSets){const JJ=cJ.byteLength;ZJ.push(JJ>>8),ZJ.push(255&JJ);for(let eJ=0;eJ<JJ;eJ++)ZJ.push(cJ[eJ])}if((100===JJ.avcProfileIndication||110===JJ.avcProfileIndication||122===JJ.avcProfileIndication||144===JJ.avcProfileIndication)&&null!==JJ.chromaFormat){zJ(null!==JJ.bitDepthLumaMinus8),zJ(null!==JJ.bitDepthChromaMinus8),zJ(null!==JJ.sequenceParameterSetExt),ZJ.push(252|3&JJ.chromaFormat),ZJ.push(248|7&JJ.bitDepthLumaMinus8),ZJ.push(248|7&JJ.bitDepthChromaMinus8),ZJ.push(JJ.sequenceParameterSetExt.length);for(const cJ of JJ.sequenceParameterSetExt){const JJ=cJ.byteLength;ZJ.push(JJ>>8),ZJ.push(255&JJ);for(let eJ=0;eJ<JJ;eJ++)ZJ.push(cJ[eJ])}}return new Uint8Array(ZJ)})(JJ),nJ=!0}const WJ=((JJ,ZJ)=>{const cJ=JJ<0?-1:1;let eJ=0,sJ=1,nJ=1,WJ=0,PJ=JJ=Math.abs(JJ);for(;;){const JJ=Math.floor(PJ),xJ=JJ*nJ+eJ,FJ=JJ*WJ+sJ;if(FJ>ZJ)return{num:cJ*nJ,den:WJ};if(eJ=nJ,sJ=WJ,nJ=xJ,WJ=FJ,PJ=1/(PJ-JJ),!isFinite(PJ))break}return{num:cJ*nJ,den:WJ}})(1/(JJ.metadata.frameRate??Os),1e6).den,PJ=sJ.displayAspectWidth,xJ=sJ.displayAspectHeight,FJ=void 0===PJ||void 0===xJ?{num:1,den:1}:xZ({num:PJ*sJ.codedHeight,den:xJ*sJ.codedWidth}),iJ="ap4h"===sJ.codec||"ap4x"===sJ.codec,hJ={muxer:this,track:JJ,type:"video",info:{width:sJ.codedWidth,height:sJ.codedHeight,pixelAspectRatio:FJ,decoderConfig:sJ,requiresAnnexBTransformation:nJ,hasAlphaChannel:iJ},timescale:WJ,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:JJ.source._nominalBitrate??JJ.metadata.averageBitrate??0,maxBitrate:JJ.source._nominalBitrate??JJ.metadata.bitrate??0};return this.trackDatas.push(hJ),this.trackDatas.sort(((JJ,ZJ)=>JJ.track.id-ZJ.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),hJ}getAudioTrackData(JJ,ZJ,cJ){const eJ=this.trackDatas.find((ZJ=>ZJ.track===JJ));if(eJ)return eJ;vc(cJ,JJ.source._codec),zJ(cJ),zJ(cJ.decoderConfig);const sJ={...cJ.decoderConfig};let nJ=!1;if("aac"===JJ.source._codec&&!sJ.description){if(!ZJ)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const JJ=us(Vc.tempFromBytes(ZJ.data));if(!JJ)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const cJ=tZ[JJ.samplingFrequencyIndex],eJ=gZ[JJ.channelConfiguration];if(void 0===cJ||void 0===eJ)throw new Error("Invalid ADTS frame header.");sJ.description=pZ({objectType:JJ.objectType,outputSampleRate:cJ,outputNumberOfChannels:eJ}),nJ=!0}if(!ZJ){if("ac3"===JJ.source._codec||"eac3"===JJ.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===JJ.source._codec)throw new Error("DTS requires a priming packet.")}const WJ={muxer:this,track:JJ,type:"audio",info:{numberOfChannels:cJ.decoderConfig.numberOfChannels,sampleRate:cJ.decoderConfig.sampleRate,decoderConfig:sJ,requiresPcmTransformation:!this.isFragmented&&ic.includes(JJ.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:nJ,primingPacket:ZJ},timescale:sJ.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:JJ.source._nominalBitrate??JJ.metadata.averageBitrate??0,maxBitrate:JJ.source._nominalBitrate??JJ.metadata.bitrate??0};return this.trackDatas.push(WJ),this.trackDatas.sort(((JJ,ZJ)=>JJ.track.id-ZJ.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),WJ}getSubtitleTrackData(JJ,ZJ){const cJ=this.trackDatas.find((ZJ=>ZJ.track===JJ));if(cJ)return cJ;zc(ZJ),zJ(ZJ),zJ(ZJ.config);const eJ={muxer:this,track:JJ,type:"subtitle",info:{config:ZJ.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:JJ.source._nominalBitrate??JJ.metadata.averageBitrate??0,maxBitrate:JJ.source._nominalBitrate??JJ.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(eJ),this.trackDatas.sort(((JJ,ZJ)=>JJ.track.id-ZJ.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),eJ}async addEncodedVideoPacket(JJ,ZJ,cJ){const eJ=await this.mutex.acquire();try{const eJ=this.getVideoTrackData(JJ,ZJ,cJ);let sJ=ZJ.data;if(eJ.info.requiresAnnexBTransformation){const JJ=[...vZ(sJ)].map((JJ=>sJ.subarray(JJ.offset,JJ.offset+JJ.length)));if(0===JJ.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");sJ=VZ(JJ,4)}this.validateTimestamp(eJ.track,ZJ.timestamp,"key"===ZJ.type);const nJ=this.createSampleForTrack(eJ,sJ,ZJ.timestamp,ZJ.duration,ZJ.type);await this.registerSample(eJ,nJ)}finally{eJ()}}async addEncodedAudioPacket(JJ,ZJ,cJ){const eJ=await this.mutex.acquire();try{const eJ=this.getAudioTrackData(JJ,ZJ,cJ);let sJ=ZJ.data;if(eJ.info.requiresAdtsStripping){const JJ=us(Vc.tempFromBytes(sJ));if(!JJ)throw new Error("Expected ADTS frame, didn\'t get one.");const ZJ=null===JJ.crcCheck?7:9;sJ=sJ.subarray(ZJ)}this.validateTimestamp(eJ.track,ZJ.timestamp,"key"===ZJ.type);let nJ=ZJ.timestamp,WJ=ZJ.duration;if(eJ.info.requiresPcmTransformation){const JJ=jc(eJ.info.decoderConfig.codec).sampleSize*eJ.info.numberOfChannels;if(WJ=sJ.byteLength/JJ/eJ.info.sampleRate,null!==eJ.info.expectedNextPcmPacketTimestamp){const JJ=nJ-eJ.info.expectedNextPcmPacketTimestamp;if(JJ<.01)nJ=eJ.info.expectedNextPcmPacketTimestamp;else{const ZJ=await this.padWithSilence(eJ,eJ.info.expectedNextPcmPacketTimestamp,JJ);nJ=eJ.info.expectedNextPcmPacketTimestamp+ZJ}}eJ.info.expectedNextPcmPacketTimestamp=nJ+WJ}const PJ=this.createSampleForTrack(eJ,sJ,nJ,WJ,ZJ.type);await this.registerSample(eJ,PJ)}finally{eJ()}}async padWithSilence(JJ,ZJ,cJ){const eJ=ls(cJ,JJ.timescale);if(cJ=eJ/JJ.timescale,eJ>0){const{sampleSize:sJ,silentValue:nJ}=jc(JJ.info.decoderConfig.codec),WJ=eJ*JJ.info.numberOfChannels,PJ=new Uint8Array(sJ*WJ).fill(nJ),xJ=this.createSampleForTrack(JJ,new Uint8Array(PJ.buffer),ZJ,cJ,"key");await this.registerSample(JJ,xJ)}return cJ}async addSubtitleCue(JJ,ZJ,cJ){const eJ=await this.mutex.acquire();try{const eJ=this.getSubtitleTrackData(JJ,cJ);this.validateTimestamp(eJ.track,ZJ.timestamp,!0),"webvtt"===JJ.source._codec&&(eJ.cueQueue.push(ZJ),await this.processWebVTTCues(eJ,ZJ.timestamp))}finally{eJ()}}async processWebVTTCues(JJ,ZJ){for(;JJ.cueQueue.length>0;){JJ.lastCueEndTimestamp??=Math.min(0,JJ.cueQueue[0].timestamp);const cJ=new Set([]);for(const xJ of JJ.cueQueue)zJ(xJ.timestamp<=ZJ),zJ(JJ.lastCueEndTimestamp<=xJ.timestamp+xJ.duration),cJ.add(Math.max(xJ.timestamp,JJ.lastCueEndTimestamp)),cJ.add(xJ.timestamp+xJ.duration);const eJ=[...cJ].sort(((JJ,ZJ)=>JJ-ZJ)),sJ=eJ[0],nJ=eJ[1]??sJ;if(ZJ<nJ)break;if(JJ.lastCueEndTimestamp<sJ){this.auxWriter.seek(0);const ZJ=is();this.auxBoxWriter.writeBox(ZJ);const cJ=this.auxTarget._getSlice(0,this.auxWriter.getPos()),eJ=this.createSampleForTrack(JJ,cJ,JJ.lastCueEndTimestamp,sJ-JJ.lastCueEndTimestamp,"key");await this.registerSample(JJ,eJ),JJ.lastCueEndTimestamp=sJ}this.auxWriter.seek(0);for(let ZJ=0;ZJ<JJ.cueQueue.length;ZJ++){const cJ=JJ.cueQueue[ZJ];if(cJ.timestamp>=nJ)break;uc.lastIndex=0;const eJ=uc.test(cJ.text),WJ=cJ.timestamp+cJ.duration;let PJ=JJ.cueToSourceId.get(cJ);if(void 0===PJ&&nJ<WJ&&(PJ=JJ.nextSourceId++,JJ.cueToSourceId.set(cJ,PJ)),cJ.notes){const JJ=Ss(cJ.notes);this.auxBoxWriter.writeBox(JJ)}const xJ=hs(cJ.text,eJ?sJ:null,cJ.identifier??null,cJ.settings??null,PJ??null);this.auxBoxWriter.writeBox(xJ),WJ===nJ&&JJ.cueQueue.splice(ZJ--,1)}const WJ=this.auxTarget._getSlice(0,this.auxWriter.getPos()),PJ=this.createSampleForTrack(JJ,WJ,sJ,nJ-sJ,"key");await this.registerSample(JJ,PJ),JJ.lastCueEndTimestamp=nJ}}createSampleForTrack(JJ,ZJ,cJ,eJ,sJ){return{timestamp:cJ,decodeTimestamp:cJ,duration:eJ,data:ZJ,size:ZJ.byteLength,type:sJ,timescaleUnitsToNextSample:ls(eJ,JJ.timescale)}}processTimestamps(JJ,ZJ){if(0===JJ.timestampProcessingQueue.length)return;if("audio"===JJ.type&&JJ.info.requiresPcmTransformation){zJ(!this.isFragmented),JJ.startTimestampOffset??=JJ.timestampProcessingQueue[0].timestamp;let ZJ=0;for(let cJ=0;cJ<JJ.timestampProcessingQueue.length;cJ++){const eJ=JJ.timestampProcessingQueue[cJ];ZJ+=ls(eJ.duration,JJ.timescale)}if(0===JJ.timeToSampleTable.length)JJ.timeToSampleTable.push({sampleCount:ZJ,sampleDelta:1});else{MJ(JJ.timeToSampleTable).sampleCount+=ZJ}return void(JJ.timestampProcessingQueue.length=0)}const cJ=JJ.timestampProcessingQueue.map((JJ=>JJ.timestamp)).sort(((JJ,ZJ)=>JJ-ZJ));this.isFragmented?JJ.startTimestampOffset??=Math.min(cJ[0],0):JJ.startTimestampOffset??=cJ[0];for(let eJ=0;eJ<JJ.timestampProcessingQueue.length;eJ++){const ZJ=JJ.timestampProcessingQueue[eJ];ZJ.decodeTimestamp=cJ[eJ];const sJ=ls(ZJ.timestamp-ZJ.decodeTimestamp,JJ.timescale),nJ=ls(ZJ.duration,JJ.timescale);if(null!==JJ.lastTimescaleUnits){zJ(JJ.lastSample);const cJ=ls(ZJ.decodeTimestamp,JJ.timescale,!1),eJ=Math.round(cJ-JJ.lastTimescaleUnits);if(zJ(eJ>=0),JJ.lastTimescaleUnits+=eJ,JJ.lastSample.timescaleUnitsToNextSample=eJ,!this.isFragmented){let ZJ=MJ(JJ.timeToSampleTable);if(zJ(ZJ),1===ZJ.sampleCount){ZJ.sampleDelta=eJ;const cJ=JJ.timeToSampleTable[JJ.timeToSampleTable.length-2];cJ&&cJ.sampleDelta===eJ&&(cJ.sampleCount++,JJ.timeToSampleTable.pop(),ZJ=cJ)}else ZJ.sampleDelta!==eJ&&(ZJ.sampleCount--,JJ.timeToSampleTable.push(ZJ={sampleCount:1,sampleDelta:eJ}));ZJ.sampleDelta===nJ?ZJ.sampleCount++:JJ.timeToSampleTable.push({sampleCount:1,sampleDelta:nJ});const cJ=MJ(JJ.compositionTimeOffsetTable);zJ(cJ),cJ.sampleCompositionTimeOffset===sJ?cJ.sampleCount++:JJ.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:sJ})}}else JJ.lastTimescaleUnits=ls(ZJ.decodeTimestamp,JJ.timescale,!1),this.isFragmented||(JJ.timeToSampleTable.push({sampleCount:1,sampleDelta:nJ}),JJ.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:sJ}));JJ.lastSample=ZJ}if(JJ.timestampProcessingQueue.length=0,zJ(JJ.lastSample),zJ(null!==JJ.lastTimescaleUnits),void 0!==ZJ&&0===JJ.lastSample.timescaleUnitsToNextSample){zJ("key"===ZJ.type);const cJ=ls(ZJ.timestamp,JJ.timescale,!1),eJ=Math.round(cJ-JJ.lastTimescaleUnits);JJ.lastSample.timescaleUnitsToNextSample=eJ}}async registerSample(JJ,ZJ){"key"===ZJ.type&&this.processTimestamps(JJ,ZJ),JJ.timestampProcessingQueue.push(ZJ),this.isFragmented?(JJ.sampleQueue.push(ZJ),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(JJ,ZJ):await this.addSampleToTrack(JJ,ZJ)}async addSampleToTrack(JJ,ZJ){if(!this.isFragmented&&(JJ.samples.push(ZJ),"reserve"===this.fastStart)){const ZJ=JJ.track.metadata.maximumPacketCount;if(zJ(void 0!==ZJ),JJ.samples.length>ZJ)throw new Error(`Track #${JJ.track.id} has already reached the maximum packet count (${ZJ}). Either add less packets or increase the maximum packet count.`)}let cJ=!1;if(JJ.currentChunk){JJ.currentChunk.startTimestamp=Math.min(JJ.currentChunk.startTimestamp,ZJ.timestamp);const eJ=ZJ.timestamp-JJ.currentChunk.startTimestamp;if(this.isFragmented){const sJ=this.trackDatas.every((cJ=>{if(JJ===cJ)return"key"===ZJ.type;const eJ=cJ.sampleQueue[0];return eJ?"key"===eJ.type:cJ.closed}));eJ>=this.minimumFragmentDuration&&sJ&&ZJ.timestamp>this.maxWrittenTimestamp&&(cJ=!0,await this.finalizeFragment())}else cJ=eJ>=.5}else cJ=!0;cJ&&(JJ.currentChunk&&await this.finalizeCurrentChunk(JJ),JJ.currentChunk={startTimestamp:ZJ.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),zJ(JJ.currentChunk),JJ.currentChunk.samples.push(ZJ),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,ZJ.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,ZJ.timestamp+ZJ.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,ZJ.timestamp))}async finalizeCurrentChunk(JJ){if(zJ(!this.isFragmented),zJ(this.writer),!JJ.currentChunk)return;JJ.finalizedChunks.push(JJ.currentChunk),this.finalizedChunks.push(JJ.currentChunk);let ZJ=JJ.currentChunk.samples.length;if("audio"===JJ.type&&JJ.info.requiresPcmTransformation&&(ZJ=JJ.currentChunk.samples.reduce(((ZJ,cJ)=>ZJ+ls(cJ.duration,JJ.timescale)),0)),0!==JJ.compactlyCodedChunkTable.length&&MJ(JJ.compactlyCodedChunkTable).samplesPerChunk===ZJ||JJ.compactlyCodedChunkTable.push({firstChunk:JJ.finalizedChunks.length,samplesPerChunk:ZJ}),"in-memory"!==this.fastStart){JJ.currentChunk.offset=this.writer.getPos();for(const ZJ of JJ.currentChunk.samples)zJ(ZJ.data),this.writer.write(ZJ.data),ZJ.data=null;await this.writer.flush()}else JJ.currentChunk.offset=0}async interleaveSamples(){let JJ=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(zJ(this.isFragmented),JJ||this.allTracksAreKnown())JJ:for(;;){let ZJ=null,cJ=1/0;for(const sJ of this.trackDatas){if(!JJ&&0===sJ.sampleQueue.length&&!sJ.closed)break JJ;sJ.sampleQueue.length>0&&sJ.sampleQueue[0].timestamp<cJ&&(ZJ=sJ,cJ=sJ.sampleQueue[0].timestamp)}if(!ZJ)break;const eJ=ZJ.sampleQueue.shift();await this.addSampleToTrack(ZJ,eJ)}}async finalizeFragment(){let JJ=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(zJ(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const JJ=this.initBoxWriter??this.boxWriter;zJ(JJ),this.formatOptions.onMoov&&JJ.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const ZJ=Fe(this);if(JJ.writeBox(ZJ),this.formatOptions.onMoov){const{data:ZJ,start:cJ}=JJ.writer.stopTrackingWrites();this.formatOptions.onMoov(ZJ,cJ)}if(this.isCmaf){zJ(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Kc(this.writer);const JJ=this.boxWriter.measureBox(We()),ZJ=this.boxWriter.measureBox(Pe(this,0));this.segmentHeaderSize=JJ+ZJ,this.writer.seek(this.segmentHeaderSize)}}zJ(this.writer),zJ(this.boxWriter);const ZJ=this.trackDatas.filter((JJ=>JJ.currentChunk));if(0===ZJ.length)return void(JJ&&await this.writer.flush());const cJ=this.nextFragmentNumber++,eJ=Zs(cJ,ZJ),sJ=this.writer.getPos(),nJ=sJ+this.boxWriter.measureBox(eJ);let WJ=nJ+8,PJ=1/0;for(let SJ=0;SJ<ZJ.length;SJ++){const JJ=ZJ[SJ];zJ(JJ.currentChunk),zJ(null!==JJ.startTimestampOffset),JJ.currentChunk.offset=WJ,JJ.currentChunk.moofOffset=sJ,JJ.currentChunk.trafIndex=SJ,JJ.currentChunk.startTimestamp-=JJ.startTimestampOffset;for(const ZJ of JJ.currentChunk.samples)WJ+=ZJ.size,ZJ.timestamp-=JJ.startTimestampOffset,ZJ.decodeTimestamp-=JJ.startTimestampOffset;PJ=Math.min(PJ,JJ.currentChunk.startTimestamp)}const xJ=WJ-nJ,FJ=xJ>=2**32;if(FJ)for(const SJ of ZJ)SJ.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const iJ=Zs(cJ,ZJ);if(this.boxWriter.writeBox(iJ),this.formatOptions.onMoof){const{data:JJ,start:ZJ}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(JJ,ZJ,PJ)}zJ(this.writer.getPos()===nJ),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const hJ=xe(FJ);hJ.size=xJ,this.boxWriter.writeBox(hJ),this.writer.seek(nJ+(FJ?16:8));for(const SJ of ZJ)for(const JJ of SJ.currentChunk.samples)this.writer.write(JJ.data),JJ.data=null;if(this.formatOptions.onMdat){const{data:JJ,start:ZJ}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(JJ,ZJ)}for(const SJ of ZJ)SJ.finalizedChunks.push(SJ.currentChunk),this.finalizedChunks.push(SJ.currentChunk),SJ.currentChunk=null;JJ&&await this.writer.flush()}async registerSampleFastStartReserve(JJ,ZJ){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(JJ,ZJ)):JJ.sampleQueue.push(ZJ)}async createFastStartReserveMdat(){zJ(this.writer),zJ(this.boxWriter),this.ensureOneEnabledTrack();const JJ=Fe(this),ZJ=this.boxWriter.measureBox(JJ)+this.computeSampleTableSizeUpperBound()+4096;zJ(null!==this.ftypSize),this.writer.seek(this.ftypSize+ZJ),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=xe(!0),this.boxWriter.writeBox(this.mdat);for(const cJ of this.trackDatas){for(const JJ of cJ.sampleQueue)await this.addSampleToTrack(cJ,JJ);cJ.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){zJ("reserve"===this.fastStart);let JJ=0;for(const ZJ of this.trackDatas){const cJ=ZJ.track.metadata.maximumPacketCount;zJ(void 0!==cJ),JJ+=8*Math.ceil(2/3*cJ),JJ+=4*cJ,JJ+=8*Math.ceil(2/3*cJ),JJ+=12*Math.ceil(2/3*cJ),JJ+=4*cJ,JJ+=8*cJ}return JJ}async onTrackClose(JJ){const ZJ=await this.mutex.acquire(),cJ=this.trackDatas.find((ZJ=>ZJ.track===JJ));cJ&&(cJ.closed=!0,"subtitle"===cJ.type&&"webvtt"===JJ.source._codec&&await this.processWebVTTCues(cJ,1/0),this.processTimestamps(cJ)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),ZJ()}ensureOneEnabledTrack(){for(const JJ of["video","audio","subtitle"]){const ZJ=this.trackDatas.filter((ZJ=>ZJ.type===JJ));if(0===ZJ.length)continue;if(!ZJ.some((JJ=>!1!==JJ.track.metadata.disposition?.default))){const JJ=ZJ[0];JJ.track.metadata.disposition={...JJ.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){zJ(this.isFragmented);const JJ=await this.mutex.acquire();try{for(const JJ of this.trackDatas)"subtitle"===JJ.type&&"webvtt"===JJ.track.source._codec&&await this.processWebVTTCues(JJ,1/0),this.processTimestamps(JJ);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{JJ()}}async finalize(){const JJ=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const cJ of this.trackDatas)cJ.closed=!0,"subtitle"===cJ.type&&"webvtt"===cJ.track.source._codec&&await this.processWebVTTCues(cJ,1/0),this.processTimestamps(cJ);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const cJ of this.trackDatas){await this.finalizeCurrentChunk(cJ);const JJ=Ns(cJ);if(JJ>0){let ZJ=0;for(const JJ of cJ.samples)ZJ+=JJ.size;cJ.avgBitrate=Math.round(8*ZJ/JJ)}else cJ.avgBitrate=0;let ZJ=0,eJ=0,sJ=0;for(let nJ=0;nJ<cJ.samples.length;nJ++){const JJ=cJ.samples[nJ];for(eJ+=JJ.size;JJ.decodeTimestamp-cJ.samples[ZJ].decodeTimestamp>=1;)eJ-=cJ.samples[ZJ].size,ZJ++;sJ=Math.max(sJ,eJ)}if(cJ.maxBitrate=8*sJ,null!==cJ.startTimestampOffset)for(let nJ=0;nJ<cJ.samples.length;nJ++){const JJ=cJ.samples[nJ];JJ.timestamp-=cJ.startTimestampOffset,JJ.decodeTimestamp-=cJ.startTimestampOffset}}if(zJ(this.writer),zJ(this.boxWriter),"in-memory"===this.fastStart){let JJ;this.mdat=xe(!1);for(let cJ=0;cJ<2;cJ++){const ZJ=Fe(this),cJ=this.boxWriter.measureBox(ZJ);JJ=this.boxWriter.measureBox(this.mdat);let eJ=this.writer.getPos()+cJ+JJ;for(const sJ of this.finalizedChunks){sJ.offset=eJ;for(const{data:ZJ}of sJ.samples)zJ(ZJ),eJ+=ZJ.byteLength,JJ+=ZJ.byteLength}if(eJ<2**32)break;JJ>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const ZJ=Fe(this);if(this.boxWriter.writeBox(ZJ),this.formatOptions.onMoov){const{data:JJ,start:ZJ}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(JJ,ZJ)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=JJ,this.boxWriter.writeBox(this.mdat);for(const cJ of this.finalizedChunks)for(const JJ of cJ.samples)zJ(JJ.data),this.writer.write(JJ.data),JJ.data=null;if(this.formatOptions.onMdat){const{data:JJ,start:ZJ}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(JJ,ZJ)}}else if(this.isFragmented)if(this.isCmaf){const JJ=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(We()),this.boxWriter.writeBox(Pe(this,JJ))}else{const JJ=this.writer.getPos(),cJ=(ZJ=this.trackDatas,se("mfra",void 0,[...ZJ.map(xs),Fs()]));this.boxWriter.writeBox(cJ);const eJ=this.writer.getPos()-JJ;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(eJ)}else{zJ(this.mdat);const JJ=this.boxWriter.offsets.get(this.mdat);zJ(void 0!==JJ);const ZJ=this.writer.getPos()-JJ;if(this.mdat.size=ZJ,this.mdat.largeSize=ZJ>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:JJ,start:ZJ}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(JJ,ZJ)}const cJ=Fe(this);if("reserve"===this.fastStart){zJ(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(cJ);const JJ=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:JJ})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(cJ);if(this.formatOptions.onMoov){const{data:JJ,start:ZJ}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(JJ,ZJ)}}var ZJ;JJ()}}var Ds;!function(JJ){JJ[JJ.EBML=440786851]="EBML",JJ[JJ.EBMLVersion=17030]="EBMLVersion",JJ[JJ.EBMLReadVersion=17143]="EBMLReadVersion",JJ[JJ.EBMLMaxIDLength=17138]="EBMLMaxIDLength",JJ[JJ.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",JJ[JJ.DocType=17026]="DocType",JJ[JJ.DocTypeVersion=17031]="DocTypeVersion",JJ[JJ.DocTypeReadVersion=17029]="DocTypeReadVersion",JJ[JJ.Void=236]="Void",JJ[JJ.Segment=408125543]="Segment",JJ[JJ.SeekHead=290298740]="SeekHead",JJ[JJ.Seek=19899]="Seek",JJ[JJ.SeekID=21419]="SeekID",JJ[JJ.SeekPosition=21420]="SeekPosition",JJ[JJ.Duration=17545]="Duration",JJ[JJ.Info=357149030]="Info",JJ[JJ.TimestampScale=2807729]="TimestampScale",JJ[JJ.MuxingApp=19840]="MuxingApp",JJ[JJ.WritingApp=22337]="WritingApp",JJ[JJ.Tracks=374648427]="Tracks",JJ[JJ.TrackEntry=174]="TrackEntry",JJ[JJ.TrackNumber=215]="TrackNumber",JJ[JJ.TrackUID=29637]="TrackUID",JJ[JJ.TrackType=131]="TrackType",JJ[JJ.FlagEnabled=185]="FlagEnabled",JJ[JJ.FlagDefault=136]="FlagDefault",JJ[JJ.FlagForced=21930]="FlagForced",JJ[JJ.FlagOriginal=21934]="FlagOriginal",JJ[JJ.FlagHearingImpaired=21931]="FlagHearingImpaired",JJ[JJ.FlagVisualImpaired=21932]="FlagVisualImpaired",JJ[JJ.FlagCommentary=21935]="FlagCommentary",JJ[JJ.FlagLacing=156]="FlagLacing",JJ[JJ.Name=21358]="Name",JJ[JJ.Language=2274716]="Language",JJ[JJ.LanguageBCP47=2274717]="LanguageBCP47",JJ[JJ.CodecID=134]="CodecID",JJ[JJ.CodecPrivate=25506]="CodecPrivate",JJ[JJ.CodecDelay=22186]="CodecDelay",JJ[JJ.SeekPreRoll=22203]="SeekPreRoll",JJ[JJ.DefaultDuration=2352003]="DefaultDuration",JJ[JJ.Video=224]="Video",JJ[JJ.PixelWidth=176]="PixelWidth",JJ[JJ.PixelHeight=186]="PixelHeight",JJ[JJ.DisplayWidth=21680]="DisplayWidth",JJ[JJ.DisplayHeight=21690]="DisplayHeight",JJ[JJ.DisplayUnit=21682]="DisplayUnit",JJ[JJ.AlphaMode=21440]="AlphaMode",JJ[JJ.Audio=225]="Audio",JJ[JJ.SamplingFrequency=181]="SamplingFrequency",JJ[JJ.Channels=159]="Channels",JJ[JJ.BitDepth=25188]="BitDepth",JJ[JJ.SimpleBlock=163]="SimpleBlock",JJ[JJ.BlockGroup=160]="BlockGroup",JJ[JJ.Block=161]="Block",JJ[JJ.BlockAdditions=30113]="BlockAdditions",JJ[JJ.BlockMore=166]="BlockMore",JJ[JJ.BlockAdditional=165]="BlockAdditional",JJ[JJ.BlockAddID=238]="BlockAddID",JJ[JJ.BlockDuration=155]="BlockDuration",JJ[JJ.ReferenceBlock=251]="ReferenceBlock",JJ[JJ.Cluster=524531317]="Cluster",JJ[JJ.Timestamp=231]="Timestamp",JJ[JJ.Cues=475249515]="Cues",JJ[JJ.CuePoint=187]="CuePoint",JJ[JJ.CueTime=179]="CueTime",JJ[JJ.CueTrackPositions=183]="CueTrackPositions",JJ[JJ.CueTrack=247]="CueTrack",JJ[JJ.CueClusterPosition=241]="CueClusterPosition",JJ[JJ.Colour=21936]="Colour",JJ[JJ.MatrixCoefficients=21937]="MatrixCoefficients",JJ[JJ.TransferCharacteristics=21946]="TransferCharacteristics",JJ[JJ.Primaries=21947]="Primaries",JJ[JJ.Range=21945]="Range",JJ[JJ.Projection=30320]="Projection",JJ[JJ.ProjectionType=30321]="ProjectionType",JJ[JJ.ProjectionPoseYaw=30323]="ProjectionPoseYaw",JJ[JJ.ProjectionPosePitch=30324]="ProjectionPosePitch",JJ[JJ.ProjectionPoseRoll=30325]="ProjectionPoseRoll",JJ[JJ.Attachments=423732329]="Attachments",JJ[JJ.AttachedFile=24999]="AttachedFile",JJ[JJ.FileDescription=18046]="FileDescription",JJ[JJ.FileName=18030]="FileName",JJ[JJ.FileMediaType=18016]="FileMediaType",JJ[JJ.FileData=18012]="FileData",JJ[JJ.FileUID=18094]="FileUID",JJ[JJ.Chapters=272869232]="Chapters",JJ[JJ.Tags=307544935]="Tags",JJ[JJ.Tag=29555]="Tag",JJ[JJ.Targets=25536]="Targets",JJ[JJ.TargetTypeValue=26826]="TargetTypeValue",JJ[JJ.TargetType=25546]="TargetType",JJ[JJ.TagTrackUID=25541]="TagTrackUID",JJ[JJ.TagEditionUID=25545]="TagEditionUID",JJ[JJ.TagChapterUID=25540]="TagChapterUID",JJ[JJ.TagAttachmentUID=25542]="TagAttachmentUID",JJ[JJ.SimpleTag=26568]="SimpleTag",JJ[JJ.TagName=17827]="TagName",JJ[JJ.TagLanguage=17530]="TagLanguage",JJ[JJ.TagString=17543]="TagString",JJ[JJ.TagBinary=17541]="TagBinary",JJ[JJ.ContentEncodings=28032]="ContentEncodings",JJ[JJ.ContentEncoding=25152]="ContentEncoding",JJ[JJ.ContentEncodingOrder=20529]="ContentEncodingOrder",JJ[JJ.ContentEncodingScope=20530]="ContentEncodingScope",JJ[JJ.ContentCompression=20532]="ContentCompression",JJ[JJ.ContentCompAlgo=16980]="ContentCompAlgo",JJ[JJ.ContentCompSettings=16981]="ContentCompSettings",JJ[JJ.ContentEncryption=20533]="ContentEncryption"}(Ds||(Ds={}));Ds.EBML,Ds.Segment,Ds.SeekHead,Ds.Info,Ds.Cluster,Ds.Tracks,Ds.Cues,Ds.Attachments,Ds.Chapters,Ds.Tags;const Bs=new Uint32Array(256);for(let Gn=0;Gn<256;Gn++){let JJ=Gn<<24;for(let ZJ=0;ZJ<8;ZJ++)JJ=2147483648&JJ?JJ<<1^79764919:JJ<<1;Bs[Gn]=JJ>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const rs=new Uint32Array(256);for(let Gn=0;Gn<256;Gn++){let JJ=Gn<<24;for(let ZJ=0;ZJ<8;ZJ++)JJ=2147483648&JJ?JJ<<1^79764919:JJ<<1;rs[Gn]=JJ>>>0&4294967295}const ms=JJ=>{let ZJ=4294967295;for(let cJ=0;cJ<JJ.length;cJ++){const eJ=JJ[cJ];ZJ=(ZJ<<8^rs[ZJ>>>24^eJ])>>>0}return ZJ},fs=new Uint8Array(16);{const JJ=lJ(fs);fs[0]=0,JJ.setUint16(1,45069,!1),JJ.setUint16(3,1,!1),fs[5]=193,fs[6]=0,fs[7]=0,JJ.setUint16(8,1,!1),JJ.setUint16(10,61440,!1),JJ.setUint32(12,ms(fs.subarray(0,12)),!1)}const Xs=new Uint8Array(0);class Us{constructor(JJ,ZJ,cJ,eJ){let sJ=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,nJ=arguments.length>5?arguments[5]:void 0,WJ=arguments.length>6?arguments[6]:void 0;if(this.data=JJ,this.type=ZJ,this.timestamp=cJ,this.duration=eJ,this.sequenceNumber=sJ,JJ===Xs&&void 0===nJ)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===nJ&&(nJ=JJ.byteLength),!(JJ instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==ZJ&&"delta"!==ZJ)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(cJ))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(eJ)||eJ<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(sJ))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(nJ)||nJ<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==WJ&&("object"!==typeof WJ||!WJ))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==WJ?.alpha&&!(WJ.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==WJ?.alphaByteLength&&(!Number.isInteger(WJ.alphaByteLength)||WJ.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=nJ,this.sideData=WJ??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Xs}get microsecondTimestamp(){return Math.trunc(eZ*this.timestamp)}get microsecondDuration(){return Math.trunc(eZ*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let JJ=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:JJ,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(JJ,ZJ){if(!(JJ instanceof EncodedVideoChunk||JJ instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const cJ=new Uint8Array(JJ.byteLength);return JJ.copyTo(cJ),new Us(cJ,JJ.type,JJ.timestamp/1e6,(JJ.duration??0)/1e6,void 0,void 0,ZJ)}clone(JJ){if(void 0!==JJ&&("object"!==typeof JJ||null===JJ))throw new TypeError("options, when provided, must be an object.");if(void 0!==JJ?.data&&!(JJ.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==JJ?.type&&"key"!==JJ.type&&"delta"!==JJ.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==JJ?.timestamp&&!Number.isFinite(JJ.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==JJ?.duration&&!Number.isFinite(JJ.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==JJ?.sequenceNumber&&!Number.isFinite(JJ.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==JJ?.sideData&&("object"!==typeof JJ.sideData||null===JJ.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new Us(JJ?.data??this.data,JJ?.type??this.type,JJ?.timestamp??this.timestamp,JJ?.duration??this.duration,JJ?.sequenceNumber??this.sequenceNumber,this.byteLength,JJ?.sideData??this.sideData)}}var Ts;!function(JJ){JJ[JJ.PCM=1]="PCM",JJ[JJ.IEEE_FLOAT=3]="IEEE_FLOAT",JJ[JJ.ALAW=6]="ALAW",JJ[JJ.MULAW=7]="MULAW",JJ[JJ.EXTENSIBLE=65534]="EXTENSIBLE"}(Ts||(Ts={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let os=-1/0,Jn=-1/0,Zn=null;"undefined"!==typeof FinalizationRegistry&&(Zn=new FinalizationRegistry((JJ=>{const ZJ=performance.now();"video"===JJ.type?(ZJ-os>=1e3&&(LZ._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),os=ZJ),"undefined"!==typeof VideoFrame&&JJ.data instanceof VideoFrame&&JJ.data.close()):(ZJ-Jn>=1e3&&(LZ._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Jn=ZJ),"undefined"!==typeof AudioData&&JJ.data instanceof AudioData&&JJ.data.close())})));const cn=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(cn);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class en{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(JJ){}close(){if(this._closingPromise)return;const JJ=this._connectedTrack;if(!JJ)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===JJ.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==JJ.output.state&&"finalized"!==JJ.output.state&&JJ.output._muxer.onTrackClose(JJ)})()}async _flushOrWaitForOngoingClose(JJ){return this._closingPromise??=(async()=>{await this._flushAndClose(JJ),this._closed=!0})()}}class sn extends en{constructor(JJ){if(super(),!Fc.includes(JJ))throw new TypeError(`Invalid video codec \'${JJ}\'. Must be one of: ${Fc.join(", ")}.`);this._codec=JJ}}const nn=(JJ,ZJ)=>{if(JJ.metadata.hasOnlyKeyPackets&&"key"!==ZJ.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Wn extends sn{constructor(JJ){super(JJ)}add(JJ,ZJ){if(!(JJ instanceof Us))throw new TypeError("packet must be an EncodedPacket.");if(JJ.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==ZJ&&(!ZJ||"object"!==typeof ZJ))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),nn(this._connectedTrack,JJ),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,JJ,ZJ)}}class Pn extends en{constructor(JJ){if(super(),!Sc.includes(JJ))throw new TypeError(`Invalid audio codec \'${JJ}\'. Must be one of: ${Sc.join(", ")}.`);this._codec=JJ}}class xn extends en{constructor(JJ){if(super(),!Rc.includes(JJ))throw new TypeError(`Invalid subtitle codec \'${JJ}\'. Must be one of: ${Rc.join(", ")}.`);this._codec=JJ}}class Fn{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((JJ=>Fc.includes(JJ)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((JJ=>Sc.includes(JJ)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((JJ=>Rc.includes(JJ)))}_codecUnsupportedHint(JJ){return""}_isFragmentedIsobmff(){return!1}}class hn extends Fn{constructor(){let JJ=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!JJ||"object"!==typeof JJ)throw new TypeError("options must be an object.");if(void 0!==JJ.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(JJ.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==JJ.minimumFragmentDuration&&(!PZ(JJ.minimumFragmentDuration)||JJ.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==JJ.onFtyp&&"function"!==typeof JJ.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==JJ.onMoov&&"function"!==typeof JJ.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==JJ.onMdat&&"function"!==typeof JJ.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==JJ.onMoof&&"function"!==typeof JJ.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==JJ.metadataFormat&&!["mdir","mdta","udta","auto"].includes(JJ.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=JJ}getSupportedTrackCounts(){const JJ=2**32-1;return{video:{min:0,max:JJ},audio:{min:0,max:JJ},subtitle:{min:0,max:JJ},total:{min:0,max:JJ}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(JJ){return new ys(JJ,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Sn extends hn{constructor(JJ){super(JJ)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Fc,...hc,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Rc]}_codecUnsupportedHint(JJ){return(new Cn).getSupportedCodecs().includes(JJ)?" Switching to MOV will grant support for this codec.":""}}class Rn extends hn{constructor(JJ){super(JJ)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Fc,...hc,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Rc]}}class Cn extends hn{constructor(JJ){super(JJ)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Fc,...Sc]}_codecUnsupportedHint(JJ){return(new Sn).getSupportedCodecs().includes(JJ)?" Switching to MP4 will grant support for this codec.":""}}const tn=["video","audio","subtitle"];class gn{constructor(JJ,ZJ,cJ,eJ,sJ){this.id=JJ,this.output=ZJ,this.type=cJ,this.source=eJ,this.metadata=sJ}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(JJ){if(!(JJ instanceof gn))throw new TypeError("other must be an OutputTrack.");if(this===JJ)return!1;const ZJ=FZ(this.metadata.group),cJ=FZ(JJ.metadata.group);for(const eJ of ZJ){if(this.type!==JJ.type&&cJ.some((JJ=>eJ===JJ)))return!0;if(cJ.some((JJ=>eJ._pairedGroups.has(JJ))))return!0}return!1}}class pn extends gn{constructor(JJ,ZJ,cJ,eJ){super(JJ,ZJ,"video",cJ,eJ)}}class qn extends gn{constructor(JJ,ZJ,cJ,eJ){super(JJ,ZJ,"audio",cJ,eJ)}}class jn extends gn{constructor(JJ,ZJ,cJ,eJ){super(JJ,ZJ,"subtitle",cJ,eJ)}}class In{constructor(){this._pairedGroups=new Set}pairWith(JJ){if(!(JJ instanceof In))throw new TypeError("other must be an OutputTrackGroup.");if(this===JJ)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(JJ),JJ._pairedGroups.add(this)}}const wn=JJ=>{if(!JJ||"object"!==typeof JJ)throw new TypeError("metadata must be an object.");if(void 0!==JJ.languageCode&&(ZJ=JJ.languageCode,!cZ.test(ZJ)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var ZJ;if(void 0!==JJ.name&&"string"!==typeof JJ.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==JJ.disposition&&(JJ=>{if(!JJ||"object"!==typeof JJ)throw new TypeError("disposition must be an object.");if(void 0!==JJ.default&&"boolean"!==typeof JJ.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==JJ.primary&&"boolean"!==typeof JJ.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==JJ.forced&&"boolean"!==typeof JJ.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==JJ.original&&"boolean"!==typeof JJ.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==JJ.commentary&&"boolean"!==typeof JJ.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==JJ.hearingImpaired&&"boolean"!==typeof JJ.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==JJ.visuallyImpaired&&"boolean"!==typeof JJ.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(JJ.disposition),void 0!==JJ.maximumPacketCount&&(!Number.isInteger(JJ.maximumPacketCount)||JJ.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==JJ.bitrate&&(!Number.isFinite(JJ.bitrate)||JJ.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==JJ.averageBitrate&&(!Number.isFinite(JJ.averageBitrate)||JJ.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==JJ.group&&!(JJ.group instanceof In)&&(!Array.isArray(JJ.group)||JJ.group.some((JJ=>!(JJ instanceof In)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class Ln extends iZ{get target(){const JJ="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(JJ);const ZJ=this._getRootTarget();if(nZ(ZJ))throw new TypeError(JJ);return ZJ}constructor(JJ){if(super(),this.state="pending",this.defaultTrackGroup=new In,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new XJ,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!JJ||"object"!==typeof JJ)throw new TypeError("options must be an object.");if(!(JJ.format instanceof Fn))throw new TypeError("options.format must be an OutputFormat.");if(!(JJ.target instanceof Qs||JJ.target instanceof Ys))throw new TypeError("options.target must be a Target or a PathedTarget.");if(JJ.target instanceof Qs&&this._rememberTarget(JJ.target),void 0!==JJ.initTarget&&!(JJ.initTarget instanceof Qs)&&"function"!==typeof JJ.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==JJ.onFinalize&&"function"!==typeof JJ.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=JJ.format,this.mh=JJ.target,this._onFinalize=JJ.onFinalize??null,this._initTarget=JJ.initTarget??null,this._initTarget instanceof Qs&&this._rememberTarget(this._initTarget),this._muxer=JJ.format._createMuxer(this)}_getTargetValidated(JJ){zJ(this.mh instanceof Ys);const ZJ=this.mh.getTarget(JJ),cJ=JJ=>{if(!(JJ instanceof Qs))throw new TypeError("getTarget must return a Target.");return JJ};return nZ(ZJ)?ZJ.then(cJ):cJ(ZJ)}async _getTarget(JJ){zJ(this.mh instanceof Ys);const ZJ=await this._getTargetValidated(JJ);return this._emit("target",{target:ZJ,request:JJ,isRoot:JJ.isRoot}),"canceled"===this.state?await ZJ._close():this._rememberTarget(ZJ),ZJ}_rememberTarget(JJ){this._unfinalizedTargets.add(JJ),JJ.on("finalized",(()=>this._unfinalizedTargets.delete(JJ)),{once:!0})}async _getInitTarget(){if(zJ(null!==this._initTarget),this._initTarget instanceof Qs)return this._initTarget;const JJ=await this._initTarget();return"canceled"===this.state?await JJ._close():this._rememberTarget(JJ),JJ}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.mh instanceof Qs)return this._emit("target",{target:this.mh,request:null,isRoot:!0}),this._rootTarget=this.mh,this.mh;const JJ={path:this.mh.rootPath,isRoot:!0,mimeType:this.format.mimeType},ZJ=this._getTargetValidated(JJ),cJ=ZJ=>("canceled"===this.state?ZJ._close():this._rememberTarget(ZJ),this._emit("target",{target:ZJ,request:JJ,isRoot:!0}),this._rootTarget=ZJ,ZJ);return nZ(ZJ)?this._rootTargetPromise=ZJ.then(cJ):cJ(ZJ)}_getRootWriter(JJ){return this._rootWriterPromise??=(async()=>{const ZJ=await this._getRootTarget(),cJ=new zs(ZJ,"boolean"===typeof JJ?JJ:JJ(ZJ));return cJ.start(),cJ})()}addVideoTrack(JJ){let ZJ=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(JJ instanceof sn))throw new TypeError("source must be a VideoSource.");if(wn(ZJ),void 0!==ZJ.rotation&&![0,90,180,270].includes(ZJ.rotation))throw new TypeError(`Invalid video rotation: ${ZJ.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==ZJ.flip&&"boolean"!==typeof ZJ.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==ZJ.transformationMatrix&&(!Array.isArray(ZJ.transformationMatrix)||9!==ZJ.transformationMatrix.length||!ZJ.transformationMatrix.every((JJ=>Number.isFinite(JJ)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==ZJ.frameRate&&(!Number.isFinite(ZJ.frameRate)||ZJ.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${ZJ.frameRate}. Must be a positive number.`);if(void 0!==ZJ.hasOnlyKeyPackets&&"boolean"!==typeof ZJ.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==ZJ.canBeTransparent&&"boolean"!==typeof ZJ.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==ZJ.decoderConfig&&Hc({decoderConfig:ZJ.decoderConfig},JJ._codec),void 0!==ZJ.primingPacket){if(!(ZJ.primingPacket instanceof Us))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===ZJ.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const cJ={...ZJ};return cJ.group??=this.defaultTrackGroup,this._addTrack(new pn(this.tracks.length+1,this,JJ,cJ))}addAudioTrack(JJ){let ZJ=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(JJ instanceof Pn))throw new TypeError("source must be an AudioSource.");if(wn(ZJ),void 0!==ZJ.decoderConfig&&vc({decoderConfig:ZJ.decoderConfig},JJ._codec),void 0!==ZJ.primingPacket){if(!(ZJ.primingPacket instanceof Us))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===ZJ.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const cJ={...ZJ};return cJ.group??=this.defaultTrackGroup,this._addTrack(new qn(this.tracks.length+1,this,JJ,cJ))}addSubtitleTrack(JJ){let ZJ=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(JJ instanceof xn))throw new TypeError("source must be a SubtitleSource.");wn(ZJ);const cJ={...ZJ};return cJ.group??=this.defaultTrackGroup,this._addTrack(new jn(this.tracks.length+1,this,JJ,cJ))}setMetadataTags(JJ){if((JJ=>{if(!JJ||"object"!==typeof JJ)throw new TypeError("tags must be an object.");if(void 0!==JJ.title&&"string"!==typeof JJ.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==JJ.description&&"string"!==typeof JJ.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==JJ.artist&&"string"!==typeof JJ.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==JJ.album&&"string"!==typeof JJ.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==JJ.albumArtist&&"string"!==typeof JJ.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==JJ.trackNumber&&(!Number.isInteger(JJ.trackNumber)||JJ.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==JJ.tracksTotal&&(!Number.isInteger(JJ.tracksTotal)||JJ.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==JJ.discNumber&&(!Number.isInteger(JJ.discNumber)||JJ.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==JJ.discsTotal&&(!Number.isInteger(JJ.discsTotal)||JJ.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==JJ.genre&&"string"!==typeof JJ.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==JJ.date&&(!(JJ.date instanceof Date)||Number.isNaN(JJ.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==JJ.beatsPerMinute&&(!Number.isInteger(JJ.beatsPerMinute)||JJ.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==JJ.lyrics&&"string"!==typeof JJ.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==JJ.images){if(!Array.isArray(JJ.images))throw new TypeError("tags.images, when provided, must be an array.");for(const ZJ of JJ.images){if(!ZJ||"object"!==typeof ZJ)throw new TypeError("Each image in tags.images must be an object.");if(!(ZJ.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof ZJ.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(ZJ.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==JJ.comment&&"string"!==typeof JJ.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==JJ.raw){if(!JJ.raw||"object"!==typeof JJ.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const ZJ of Object.values(JJ.raw))if(null!==ZJ&&"string"!==typeof ZJ&&(!Array.isArray(ZJ)||!ZJ.every((JJ=>"string"===typeof JJ)))&&!(ZJ instanceof Uint8Array)&&!(ZJ instanceof SZ)&&!(ZJ instanceof RZ)&&!hZ(ZJ))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(JJ),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=JJ}_addTrack(JJ){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(JJ.source._connectedTrack)throw new Error("Source is already used for a track.");const ZJ=this.format.getSupportedTrackCounts(),cJ=this.tracks.reduce(((ZJ,cJ)=>ZJ+(cJ.type===JJ.type?1:0)),0),eJ=ZJ[JJ.type].max;if(cJ===eJ)throw new Error(0===eJ?`${this.format._name} does not support ${JJ.type} tracks.`:`${this.format._name} does not support more than ${eJ} ${JJ.type} track`+(1===eJ?"":"s")+".");const sJ=ZJ.total.max;if(this.tracks.length===sJ)throw new Error(`${this.format._name} does not support more than ${sJ} tracks`+(1===sJ?"":"s")+" in total.");if(JJ.isVideoTrack()){const ZJ=this.format.getSupportedVideoCodecs();if(0===ZJ.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(JJ.source._codec));if(!ZJ.includes(JJ.source._codec))throw new Error(`Codec \'${JJ.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${ZJ.map((JJ=>`\'${JJ}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(JJ.source._codec))}else if(JJ.isAudioTrack()){const ZJ=this.format.getSupportedAudioCodecs();if(0===ZJ.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(JJ.source._codec));if(!ZJ.includes(JJ.source._codec))throw new Error(`Codec \'${JJ.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${ZJ.map((JJ=>`\'${JJ}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(JJ.source._codec))}else if(JJ.isSubtitleTrack()){const ZJ=this.format.getSupportedSubtitleCodecs();if(0===ZJ.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(JJ.source._codec));if(!ZJ.includes(JJ.source._codec))throw new Error(`Codec \'${JJ.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${ZJ.map((JJ=>`\'${JJ}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(JJ.source._codec))}return this.tracks.push(JJ),JJ.source._connectedTrack=JJ,JJ}hasEnoughTracks(){const JJ=this.format.getSupportedTrackCounts();for(const cJ of tn){if(this.tracks.reduce(((JJ,ZJ)=>JJ+(ZJ.type===cJ?1:0)),0)<JJ[cJ].min)return!1}const ZJ=JJ.total.min;return!(this.tracks.length<ZJ)}async start(){const JJ=this.format.getSupportedTrackCounts();for(const cJ of tn){const ZJ=this.tracks.reduce(((JJ,ZJ)=>JJ+(ZJ.type===cJ?1:0)),0),eJ=JJ[cJ].min;if(ZJ<eJ)throw new Error(eJ===JJ[cJ].max?`${this.format._name} requires exactly ${eJ} ${cJ} track${1===eJ?"":"s"}.`:`${this.format._name} requires at least ${eJ} ${cJ} track${1===eJ?"":"s"}.`)}const ZJ=JJ.total.min;if(this.tracks.length<ZJ)throw new Error(ZJ===JJ.total.max?`${this.format._name} requires exactly ${ZJ} track`+(1===ZJ?"":"s")+".":`${this.format._name} requires at least ${ZJ} track`+(1===ZJ?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(LZ._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const JJ=this._mutex.acquire();try{await this._muxer.start();const JJ=this.tracks.map((JJ=>JJ.source._start()));await Promise.all(JJ)}finally{(await JJ)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const JJ=await this._mutex.acquire();try{const JJ=this.tracks.map((JJ=>JJ.source._flushOrWaitForOngoingClose(!0)));await Promise.all(JJ),await Promise.all([...this._unfinalizedTargets].map((JJ=>JJ._close()))),this._unfinalizedTargets.clear()}finally{JJ()}})():void("finalized"===this.state&&LZ._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(LZ._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const JJ=await this._mutex.acquire();try{const JJ=this.tracks.map((JJ=>JJ.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(JJ),await this._muxer.finalize(),this._rootWriterPromise){const JJ=await this._rootWriterPromise;JJ.finalized||(await JJ.flush(),await JJ.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(ZJ){throw this.state="canceled",ZJ}finally{await Promise.all([...this._unfinalizedTargets].map((JJ=>JJ._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),JJ()}})()}}class An{constructor(JJ,ZJ,cJ,eJ,sJ){this.frameDurationS=cJ,this.onFragment=sJ,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=ZJ,this.lastTimestampUs=ZJ;const nJ=JJ=>{this.boxes.push(JJ)};this.output=new Ln({format:new Sn({fastStart:"fragmented",minimumFragmentDuration:eJ,onFtyp:nJ,onMoov:nJ,onMoof:nJ,onMdat:JJ=>{nJ(JJ),this.fragmentDone()}}),target:new ds}),this.source=new Wn(JJ),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(JJ,ZJ){const cJ=new Uint8Array(JJ.byteLength);JJ.copyTo(cJ),this.addData(cJ,JJ.type,JJ.timestamp,ZJ)}addData(JJ,ZJ,cJ,eJ){const sJ=new Us(JJ,ZJ,(cJ-this.firstTimestampUs)/1e6,this.frameDurationS),nJ=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,cJ),this.pending=this.pending.then((()=>(this.addingTimestampUs=cJ,this.source.add(sJ,nJ?{decoderConfig:eJ}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var JJ;const ZJ=bn(this.boxes);this.boxes=[],this.onFragment({bytes:ZJ,endUs:null!==(JJ=this.addingTimestampUs)&&void 0!==JJ?JJ:this.lastTimestampUs+1e6*this.frameDurationS})}}function bn(JJ){const ZJ=new Uint8Array(JJ.reduce(((JJ,ZJ)=>JJ+ZJ.byteLength),0));let cJ=0;for(const eJ of JJ)ZJ.set(eJ,cJ),cJ+=eJ.byteLength;return ZJ}class En{constructor(JJ,ZJ,cJ,eJ){this.plan=JJ,this.emit=cJ,this.onSlotsLow=eJ,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=ZJ}get partCount(){return this.nextIndex}addFragment(JJ){let{bytes:ZJ,endUs:cJ}=JJ;this.pendingBytes>0&&this.pendingBytes+ZJ.byteLength>this.plan.maxBytes&&this.emitPending();let eJ=0;for(;ZJ.byteLength-eJ>this.plan.maxBytes-this.pendingBytes;){const JJ=this.plan.maxBytes-this.pendingBytes;this.hold(ZJ.subarray(eJ,eJ+JJ)),eJ+=JJ,this.emitPending()}this.hold(ZJ.subarray(eJ)),this.completeUntilUs=cJ,cJ-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(JJ){this.pending.push(JJ),this.pendingBytes+=JJ.byteLength}emitPending(){var JJ;const ZJ=bn(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(JJ=this.completeUntilUs)&&void 0!==JJ?JJ:this.partStartUs,this.emit({index:this.nextIndex++,bytes:ZJ,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class Hn{constructor(JJ,ZJ,cJ,eJ){let sJ=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,nJ=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=JJ,this.partPlan=ZJ,this.post=cJ,this.onSegmentEncoded=eJ,this.journal=sJ,this.onMuxFailed=nJ,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(JJ){const ZJ=vJ()-JJ;(ZJ<this.epochOffsetMs||ZJ-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=ZJ)}recordingMs(JJ){return JJ/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(JJ){const ZJ=null===this.segment?0:(JJ-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||ZJ>=this.segmentDurationMs))&&(this.pendingCutUs=JJ);const cJ=this.keyFrameMissed||this.pendingCutUs===JJ;return this.cutRequested=!1,this.keyFrameMissed=!1,cJ}onChunk(JJ,ZJ,cJ){if(null!==ZJ&&void 0!==ZJ&&ZJ.decoderConfig&&(this.decoderConfig=ZJ.decoderConfig),null!==this.pendingCutUs&&JJ.timestamp>=this.pendingCutUs){if("key"!==JJ.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(JJ.timestamp,cJ),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const eJ=this.segment;if(null===eJ.journalHeader)return eJ.mp4.add(JJ,this.decoderConfig),JJ.byteLength;const sJ=new Uint8Array(JJ.byteLength);return JJ.copyTo(sJ),eJ.mp4.addData(sJ,JJ.type,JJ.timestamp,this.decoderConfig),eJ.chunkTimestampsUs.push(JJ.timestamp),eJ.unjournaled.push({recordingId:eJ.journalHeader.recordingId,segmentId:eJ.journalId,index:eJ.chunkCount++,timestampUs:JJ.timestamp,key:"key"===JJ.type,data:sJ}),performance.now()-eJ.lastJournalMs>=250&&this.journalChunks(eJ),JJ.byteLength}openSegment(JJ,ZJ){const cJ=this.nextJournalId++,eJ=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:cJ,containerCodec:ZJ.containerCodec,codec:ZJ.codec,width:ZJ.width,height:ZJ.height,fps:ZJ.fps,decoderConfig:this.decoderConfig,firstTimestampUs:JJ,epochOffsetMs:this.epochOffsetMs}:null,sJ=[],nJ=new En(this.partPlan,JJ,(nJ=>{this.postPart(cJ,ZJ,JJ,nJ,null===eJ?null:sJ)}),(()=>{var JJ;(null===(JJ=this.segment)||void 0===JJ?void 0:JJ.journalId)===cJ&&this.requestCut()})),WJ=this.partPlan.keyframeIntervalMs/1e3*.9,PJ=new An(ZJ.containerCodec,JJ,1/ZJ.fps,WJ,(JJ=>{nJ.addFragment(JJ)}));return this.post({type:"videoSegmentOpened",journalId:cJ}),{mp4:PJ,parts:nJ,format:ZJ,journalId:cJ,journalHeader:eJ,unjournaled:[],chunkTimestampsUs:sJ,chunkCount:0,lastJournalMs:performance.now()}}postPart(JJ,ZJ,cJ,eJ,sJ){const{width:nJ,height:WJ,codec:PJ,fps:xJ}=ZJ,{startMs:FJ}=function(JJ,ZJ,cJ,eJ){const sJ=JJ/1e3+cJ;return{startMs:sJ,endMs:sJ+ZJ/1e3+1e3/eJ}}(cJ,0,this.epochOffsetMs,xJ),{completeUntilUs:iJ}=eJ,hJ=null===iJ?FJ:this.recordingMs(iJ),SJ=eJ.bytes.buffer,RJ=null===sJ||null===iJ?null:function(JJ,ZJ){let cJ=0,eJ=JJ.length;for(;cJ<eJ;){const sJ=cJ+eJ>>1;JJ[sJ]<ZJ?cJ=sJ+1:eJ=sJ}return cJ}(sJ,iJ);this.post({type:"videoPart",journalId:JJ,index:eJ.index,bytes:SJ,meta:{startMs:FJ,endMs:hJ,width:nJ,height:WJ,codec:PJ},completeUntilUs:iJ,completeUntilIndex:RJ},[SJ])}journalChunks(JJ){const ZJ=JJ.journalHeader;null!==this.journal&&null!==ZJ&&0!==JJ.unjournaled.length&&(ZJ.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...ZJ},JJ.unjournaled),JJ.unjournaled=[],JJ.lastJournalMs=performance.now())}closeSegment(JJ){const ZJ=this.segment;this.segment=null,this.pendingCutUs=null,null!==ZJ&&(JJ&&this.onSegmentEncoded(),this.journalChunks(ZJ),this.finishing=this.finishing.then((async()=>{let JJ=null;try{await ZJ.mp4.finish()}catch(cJ){JJ=cJ}ZJ.parts.finish(),this.post({type:"videoSegmentClosed",journalId:ZJ.journalId,parts:ZJ.parts.partCount}),null!==JJ&&(console.error("Failed to finish a session replay video segment.",JJ),this.onMuxFailed(JJ instanceof Error?JJ.message:String(JJ)))})).catch((JJ=>{console.error("Failed to close a session replay video segment.",JJ)})))}whenFinished(){return this.finishing}}function an(JJ,ZJ){return null!==JJ&&ZJ>=JJ}class vn{constructor(JJ,ZJ,cJ,eJ,sJ){let nJ=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=JJ,this.cssSize=cJ,this.post=eJ,this.encoderPreference=sJ,this.quality=new hJ,this.limiter=void 0,this.segmenter=void 0,this.scaler=new wJ,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.limiter=new gJ(JJ.maxFps),this.captureFps=JJ.maxFps,this.segmenter=new Hn(JJ.segmentDurationMs,ZJ,eJ,(()=>{this.encoderFailures=0}),nJ,(JJ=>{this.stopVideo(`Muxer failed: ${JJ}`)})),this.still=new EJ(eJ),this.stats=this.emptyStats()}handleFrame(JJ,ZJ,cJ){const eJ=performance.now();try{this.stats.deliveredFrames++;const sJ=JJ.timestamp/1e3;if(this.segmenter.noteFrameArrival(sJ),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(sJ))return void this.stats.droppedForFpsCap++;if(this.still.offer(JJ,this.segmenter.recordingMs(JJ.timestamp)),null===cJ)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(ZJ),this.noteCaptureFps(cJ,eJ),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(an(this.rebuildDueMs,eJ)||an(this.fpsRebuildDueMs,eJ))return void this.rebuild();if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,JJ)}finally{JJ.close();const ZJ=performance.now()-eJ;this.stats.workerBusyMs+=ZJ,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,ZJ),this.maybePostStats(eJ)}}resize(JJ){0!==JJ.width&&0!==JJ.height&&(this.cssSize=JJ,this.scheduleRebuildIfSizeChanged())}updateHealth(JJ,ZJ){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const cJ=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:JJ,pingMs:ZJ});this.backpressureDropsSinceHealth=0,cJ&&(this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:this.levelMaxFps(),reason:this.quality.getLastChangeReason()}),this.rebuildDueMs=performance.now())}setHidden(JJ){return this.hidden=JJ,JJ?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(JJ){this.suspended=!0;const ZJ=this.operations.then(JJ).catch((JJ=>{console.error("Session replay encoder operation failed.",JJ)})).finally((()=>{this.operations===ZJ&&(this.suspended=!1)}));return this.operations=ZJ,ZJ}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var JJ;null===(JJ=this.active)||void 0===JJ||JJ.encoder.close(),this.active=null}async drainAndCloseSegment(){const JJ=this.active;null===JJ||await async function(JJ,ZJ){let cJ;const eJ=new Promise((JJ=>{cJ=setTimeout((()=>{JJ(!1)}),ZJ)}));try{return await Promise.race([JJ.then((()=>!0)),eJ])}finally{clearTimeout(cJ)}}(JJ.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(JJ,"flush timed out")}encode(JJ,ZJ){const cJ=this.segmenter.needsKeyFrame(ZJ.timestamp)||ZJ.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;cJ&&(this.lastKeyframeUs=ZJ.timestamp);const eJ=this.scaleToEncoder(JJ,ZJ);try{JJ.encoder.encode(eJ,{keyFrame:cJ})}catch(sJ){return void(sJ instanceof DOMException&&("InvalidStateError"===sJ.name||"EncodingError"===sJ.name)?this.failEncoder(JJ,sJ.message):++this.refusedFrames>=30?this.failEncoder(JJ,`refused 30 frames in a row: ${String(sJ)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",sJ))}finally{eJ!==ZJ&&eJ.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(JJ,ZJ){let cJ=ZJ;if(!this.scalerFailed)try{cJ=this.scaler.scale(ZJ,JJ.size)}catch(eJ){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",eJ)}return cJ.displayWidth===JJ.size.width&&cJ.displayHeight===JJ.size.height||(JJ.sentMismatchedFrame=!0),cJ}onEncoderOutput(JJ,ZJ,cJ){const eJ=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(JJ,ZJ,{containerCodec:cJ.candidate.containerCodec,codec:cJ.candidate.config.codec,width:cJ.size.width,height:cJ.size.height,fps:cJ.fps}),this.stats.workerBusyMs+=performance.now()-eJ}noteBackingSize(JJ){null!==this.backingSize&&SJ(this.backingSize,JJ)||(this.backingSize=JJ,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(JJ,ZJ){this.captureFps=JJ,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>.3*this.active.fps?this.fpsRebuildDueMs??=ZJ+2e3:this.fpsRebuildDueMs=null}targetSize(){var JJ;const ZJ=Math.floor(this.config.maxMacroblocks*this.quality.getLevel().areaScale);return function(JJ,ZJ,cJ){const eJ=ZJ.width*ZJ.height<JJ.width*JJ.height?ZJ:JJ;let sJ=RJ(Math.max(eJ.width,64)),nJ=RJ(Math.max(eJ.height,64));if(CJ({width:sJ,height:nJ})>cJ){const JJ=sJ,ZJ=nJ;for(sJ=RJ(sJ*Math.sqrt(16*cJ*16/(sJ*nJ))),nJ=RJ(sJ*ZJ/JJ);CJ({width:sJ,height:nJ})>cJ;)sJ-=2,nJ=RJ(sJ*ZJ/JJ)}return{width:sJ,height:nJ}}(this.cssSize,null!==(JJ=this.backingSize)&&void 0!==JJ?JJ:this.cssSize,ZJ)}scheduleRebuildIfSizeChanged(){null===this.active||SJ(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const JJ=this.quality.getLevel(),ZJ=this.encodeFps(),cJ=this.targetSize(),eJ=function(JJ){const ZJ={width:JJ.width,height:JJ.height,bitrate:JJ.bitrate,framerate:JJ.maxFps},cJ=[],eJ=[JJ.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],sJ=JJ.preferQualityLatency?IJ:jJ;for(const nJ of eJ)for(const JJ of pJ)for(const eJ of qJ)for(const WJ of sJ)cJ.push({config:{...ZJ,codec:JJ,hardwareAcceleration:nJ,bitrateMode:eJ,latencyMode:WJ,avc:{format:"avc"}},containerCodec:"avc"});return cJ.push({config:{...ZJ,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),cJ}({...cJ,bitrate:Math.round(tJ(this.config,cJ,JJ.areaScale)*ZJ/this.config.maxFps),maxFps:ZJ,...this.encoderPreference});let sJ=null,nJ=0;for(let FJ=this.firstViableCandidate;FJ<eJ.length&&null===sJ;FJ++){const JJ=await VideoEncoder.isConfigSupported(eJ[FJ].config).catch((JJ=>(console.warn("VideoEncoder.isConfigSupported threw.",eJ[FJ].config,JJ),null)));null!==JJ&&void 0!==JJ&&JJ.supported&&(sJ=eJ[FJ],nJ=FJ,this.firstViableCandidate=FJ)}if(null===sJ)return void this.markUnavailable(`No supported encoder config at ${cJ.width}x${cJ.height}`);const WJ=new VideoEncoder({output:(JJ,ZJ)=>{this.onEncoderOutput(JJ,ZJ,PJ)},error:JJ=>{this.failEncoder(PJ,JJ.message)}}),PJ={encoder:WJ,candidates:eJ,candidateIndex:nJ,candidate:sJ,size:cJ,fps:ZJ,sentMismatchedFrame:!1};this.active=PJ,this.refusedFrames=0,this.limiter.setMaxFps(this.levelMaxFps()),this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{WJ.configure(sJ.config)}catch(xJ){return void this.failEncoder(PJ,xJ instanceof Error?xJ.message:String(xJ))}this.scheduleRebuildIfSizeChanged()}levelMaxFps(){return Math.max(8,Math.round(this.config.maxFps*this.quality.getLevel().fpsScale))}encodeFps(){return Math.max(1,Math.min(this.levelMaxFps(),Math.round(this.captureFps)))}failEncoder(JJ,ZJ){console.error("Session replay encoder failed.",JJ.candidate.config,ZJ),this.active===JJ&&(this.active=null,"closed"!==JJ.encoder.state&&JJ.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(JJ,ZJ,cJ){var eJ;let sJ=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const nJ=null===(eJ=JJ[ZJ])||void 0===eJ?void 0:eJ.config.hardwareAcceleration;if(!("prefer-hardware"===nJ&&cJ||"no-preference"!==nJ&&sJ))return ZJ+1;for(let WJ=ZJ+1;WJ<JJ.length;WJ++)if(JJ[WJ].config.hardwareAcceleration!==nJ)return WJ;return JJ.length}(JJ.candidates,JJ.candidateIndex,JJ.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${ZJ}`))}stopVideo(JJ){if(this.unavailable)return;const ZJ=this.active;this.active=null,null!==ZJ&&"closed"!==ZJ.encoder.state&&ZJ.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(JJ)}markUnavailable(JJ){console.warn(`Session replay video stopped: ${JJ}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:JJ})}))}maybePostStats(JJ){var ZJ,cJ,eJ,sJ;const nJ=JJ-this.statsWindowStartMs;if(nJ<5e3)return;const WJ=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:nJ,qualityLevel:this.quality.getLevelIndex(),codec:null!==(ZJ=null===WJ||void 0===WJ?void 0:WJ.candidate.config.codec)&&void 0!==ZJ?ZJ:null,hardwareAcceleration:null!==(cJ=null===WJ||void 0===WJ?void 0:WJ.candidate.config.hardwareAcceleration)&&void 0!==cJ?cJ:null,encodeWidth:null!==(eJ=null===WJ||void 0===WJ?void 0:WJ.size.width)&&void 0!==eJ?eJ:0,encodeHeight:null!==(sJ=null===WJ||void 0===WJ?void 0:WJ.size.height)&&void 0!==sJ?sJ:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=JJ}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let zn=null,Qn=0;function Vn(JJ){let ZJ=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(JJ,{transfer:ZJ})}self.onmessage=JJ=>{const ZJ=JJ.data;switch(ZJ.type){case"init":zn=new vn(ZJ.videoConfig,ZJ.partPlan,ZJ.cssSize,Vn,ZJ.encoderPreference,ZJ.journalRecordingId&&FJ.supported?{recordingId:ZJ.journalRecordingId,journal:new FJ}:null);break;case"frame":if(null===zn){console.warn("Session replay video worker got a frame before its pipeline started"),ZJ.image.close();break}!function(JJ,ZJ,cJ,eJ,sJ){if(ZJ instanceof VideoFrame)return void JJ.handleFrame(ZJ,eJ,sJ);let nJ;try{nJ=new VideoFrame(ZJ,{timestamp:cJ})}catch(WJ){return 0===Qn++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",WJ),void(30===Qn&&JJ.stopVideo(`Bitmap frames keep failing: ${WJ instanceof Error?WJ.message:String(WJ)}`))}finally{ZJ.close()}Qn=0,JJ.handleFrame(nJ,eJ,sJ)}(zn,ZJ.image,ZJ.timestampUs,ZJ.OR,ZJ.captureFps);break;case"resize":zn.resize(ZJ.cssSize);break;case"health":zn.updateHealth(ZJ.gameFps,ZJ.pingMs);break;case"hidden":zn.setHidden(ZJ.hidden);break;case"flush":zn.flushSegment();break;case"cut":zn.cutAtNextFrame();break;case"gameJoined":zn.gameJoined()}}})();', "Worker", void 0, cJ.p + "sessionReplayVideo.worker.8fcd6190.worker.js")
    }

    function iZ(JJ) {
      return Math.max(2, 2 * Math.floor(JJ / 2))
    }

    function hZ(JJ) {
      return Math.ceil(JJ.width / 16) * Math.ceil(JJ.height / 16)
    }
    class SZ {
      constructor(JJ) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / JJ
      }
      setMaxFps(JJ) {
        this.intervalMs = 1e3 / JJ
      }
      shouldKeep(JJ) {
        return !(JJ < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = JJ - this.nextDueMs > this.intervalMs ? JJ + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class RZ {
      constructor(JJ, ZJ, cJ) {
        this.budgetMsPerSecond = JJ, this.minFps = ZJ, this.smoothedCostMs = cJ
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.affordableFps() < this.minFps
      }
      record(JJ) {
        const ZJ = this.paused ? .5 : .05;
        this.smoothedCostMs += (JJ - this.smoothedCostMs) * ZJ
      }
      maxFps(JJ) {
        return this.paused ? .1 : Math.min(JJ, this.affordableFps())
      }
      affordableFps() {
        return this.budgetMsPerSecond / this.smoothedCostMs
      }
    }
    class CZ {
      static isSupported() {
        const JJ = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== JJ && "requestFrame" in JJ.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(JJ, ZJ, cJ) {
        this.onFrame = ZJ, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = JJ.captureStream(0);
        const eJ = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in eJ ? eJ : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(cJ), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const JJ of this.stream.getTracks()) JJ.stop();
        this.video.srcObject = null
      }
    }
    class tZ {
      constructor(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.worker = JJ, this.grab = eJ, this.onUnavailable = sJ, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = cJ.msPerSecond, this.frameCostFloorMs = cJ.frameCostFloorMs, this.budget = new RZ(this.budgetMsPerSecond, 5, this.frameCostFloorMs), this.wantedFps = ZJ, this.captureFps = this.budgetedFps(), this.frameLimiter = new SZ(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(JJ) {
        if (this.stop(), this.render = JJ, "stream" === this.grab.path) {
          const ZJ = new CZ(JJ.canvas, (JJ => {
            this.onStreamFrame(JJ)
          }), (JJ => {
            this.stream === ZJ && (this.stop(), this.onUnavailable(`the canvas capture stream didn't play: ${JJ instanceof Error?JJ.message:String(JJ)}`))
          }));
          this.stream = ZJ
        }
      }
      stop() {
        var JJ;
        this.render = null, this.pendingGrab = null, null === (JJ = this.stream) || void 0 === JJ || JJ.close(), this.stream = null
      }
      setMaxFps(JJ) {
        this.wantedFps = JJ, this.applyFps()
      }
      onAfterRender() {
        const JJ = performance.timeOrigin + performance.now(),
          ZJ = this.render;
        if (null === ZJ) return;
        const cJ = performance.now();
        if (null !== this.pendingGrab) {
          if (cJ - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(JJ)) return;
        const eJ = {
          startMs: cJ,
          timestampUs: Math.round(1e3 * JJ),
          OR: {
            width: ZJ.canvas.width,
            height: ZJ.canvas.height
          },
          syncMs: 0,
          paused: this.isPaused()
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, eJ) : "bitmap" === this.grab.path ? this.grabBitmap(ZJ.canvas, eJ) : this.grabVideoFrame(ZJ.canvas, eJ)
      }
      requestStreamFrame(JJ, ZJ) {
        this.pendingGrab = ZJ;
        try {
          JJ.request()
        } catch (cJ) {
          return this.pendingGrab = null, void this.grabFailed(cJ)
        }
        ZJ.syncMs = performance.now() - ZJ.startMs
      }
      grabVideoFrame(JJ, ZJ) {
        let cJ;
        try {
          cJ = new VideoFrame(JJ, {
            timestamp: ZJ.timestampUs
          })
        } catch (eJ) {
          return void this.grabFailed(eJ)
        }
        this.deliver(cJ, ZJ), this.recordCost(Math.max(2 * (performance.now() - ZJ.startMs), this.frameCostFloorMs))
      }
      grabBitmap(JJ, ZJ) {
        const cJ = this.grab.cssSize(),
          eJ = function(JJ, ZJ, cJ) {
            const eJ = ZJ.width * ZJ.height < JJ.width * JJ.height ? ZJ : JJ;
            let sJ = iZ(Math.max(eJ.width, 64)),
              nJ = iZ(Math.max(eJ.height, 64));
            if (hZ({
                width: sJ,
                height: nJ
              }) > cJ) {
              const JJ = sJ,
                ZJ = nJ;
              for (sJ = iZ(sJ * Math.sqrt(16 * cJ * 16 / (sJ * nJ))), nJ = iZ(sJ * ZJ / JJ); hZ({
                  width: sJ,
                  height: nJ
                }) > cJ;) sJ -= 2, nJ = iZ(sJ * ZJ / JJ)
            }
            return {
              width: sJ,
              height: nJ
            }
          }(0 === cJ.width ? ZJ.OR : cJ, ZJ.OR, this.grab.maxMacroblocks);
        this.pendingGrab = ZJ, createImageBitmap(JJ, {
          resizeWidth: eJ.width,
          resizeHeight: eJ.height,
          resizeQuality: "low"
        }).then((JJ => {
          this.pendingGrab === ZJ ? (this.pendingGrab = null, this.deliverMeasured(JJ, ZJ)) : JJ.close()
        }), (JJ => {
          this.pendingGrab === ZJ && (this.pendingGrab = null, this.grabFailed(JJ))
        })), ZJ.syncMs = performance.now() - ZJ.startMs
      }
      onStreamFrame(JJ) {
        const ZJ = this.pendingGrab;
        if (null === ZJ) return;
        this.pendingGrab = null;
        const cJ = performance.now();
        let eJ;
        try {
          eJ = new VideoFrame(JJ, {
            timestamp: ZJ.timestampUs
          })
        } catch (sJ) {
          return void this.grabFailed(sJ)
        }
        ZJ.syncMs += performance.now() - cJ, this.deliverMeasured(eJ, ZJ)
      }
      deliverMeasured(JJ, ZJ) {
        const cJ = performance.now();
        this.deliver(JJ, ZJ), this.recordCost(Math.max(ZJ.syncMs + performance.now() - cJ, this.frameCostFloorMs))
      }
      deliver(JJ, ZJ) {
        const cJ = {
          type: "frame",
          image: JJ,
          timestampUs: ZJ.timestampUs,
          OR: ZJ.OR,
          captureFps: ZJ.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(cJ, [JJ])
        } catch (eJ) {
          return JJ.close(), void this.grabFailed(eJ)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(JJ) {
        this.budget.record(JJ), this.applyFps()
      }
      grabFailed(JJ) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", JJ);
        !(JJ instanceof DOMException && "InvalidStateError" === JJ.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.onUnavailable(`canvas grabs keep failing: ${JJ instanceof Error?JJ.message:String(JJ)}`))
      }
      applyFps() {
        const JJ = this.budgetedFps();
        JJ !== this.captureFps && (this.captureFps = JJ, this.frameLimiter.setMaxFps(JJ), this.isPaused() && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over a budget of ${this.budgetMsPerSecond} ms/s at 5 fps.`)))
      }
      isPaused() {
        return this.budgetMsPerSecond > 0 && this.budget.paused
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var gZ = cJ(1332);
    class pZ {
      constructor(JJ) {
        this.events = JJ, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        const JJ = (0, gZ.N)().gameRender();
        if (null === JJ || JJ.canvas === this.canvas) return JJ;
        const ZJ = null !== this.canvas;
        return this.canvas = JJ.canvas, this.observe(JJ.canvas), ZJ ? this.events.onCanvasSwapped(JJ) : this.events.onFirstCanvas(JJ), JJ
      }
      stop() {
        var JJ, ZJ;
        null === (JJ = this.resizeObserver) || void 0 === JJ || JJ.disconnect(), null === (ZJ = this.listeners) || void 0 === ZJ || ZJ.abort()
      }
      observe(JJ) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: ZJ
        } = this.listeners;
        JJ.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: ZJ
        }), JJ.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: ZJ
        });
        const cJ = JJ.getBoundingClientRect();
        this.size = {
          width: Math.round(cJ.width),
          height: Math.round(cJ.height)
        }, this.resizeObserver = new ResizeObserver((JJ => {
          const ZJ = JJ[JJ.length - 1].contentRect,
            cJ = {
              width: Math.round(ZJ.width),
              height: Math.round(ZJ.height)
            };
          0 !== cJ.width && 0 !== cJ.height && (this.size = cJ, this.events.onResized(cJ))
        })), this.resizeObserver.observe(JJ)
      }
    }
    const qZ = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      jZ = 12e4;
    class IZ extends Error {
      constructor(JJ, ZJ) {
        super(ZJ), this.reason = JJ
      }
    }
    class wZ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.access = JJ, this.uploadToken = ZJ, this.transport = cJ, this.callbacks = eJ, this.options = sJ, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(JJ) {
        return this.segments.has(JJ)
      }
      open(JJ, ZJ) {
        this.segments.set(JJ, {
          journalId: JJ,
          sequence: ZJ,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(JJ, ZJ) {
        const cJ = this.segments.get(JJ);
        if (void 0 !== cJ) {
          cJ.parts.push(ZJ), cJ.bytes += ZJ.bytes.byteLength, !cJ.cut && null === cJ.totalParts && cJ.bytes > this.options.maxHeldBytes / 2 && (cJ.cut = !0, this.callbacks.cut());
          for (const JJ of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(JJ, "byteCap"), this.downUntilMs = this.options.nowMs() + jZ
          }
          this.pump()
        }
      }
      close(JJ, ZJ) {
        const cJ = this.segments.get(JJ);
        void 0 !== cJ && (cJ.totalParts = ZJ, this.pump())
      }
      forget(JJ) {
        this.segments.delete(JJ)
      }
      releaseAll() {
        for (const JJ of this.segments.values()) JJ.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: JJ.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let JJ = 0;
        for (const ZJ of this.segments.values()) JJ += ZJ.bytes;
        return JJ
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let ZJ = this.nextWork(); null !== ZJ; ZJ = this.nextWork()) try {
            await this.advance(ZJ)
          } catch (JJ) {
            console.warn(`Session replay part joiner failed on video segment ${ZJ.sequence}; uploading it straight to storage.`, JJ), JJ instanceof IZ || (this.downUntilMs = this.options.nowMs() + jZ), this.handBack(ZJ, JJ instanceof IZ ? JJ.reason : "unreachable")
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const JJ of this.segments.values())
          if (JJ.sentParts < JJ.parts.length || JJ.totalParts === JJ.parts.length) return JJ;
        return null
      }
      async advance(JJ) {
        if (JJ.sentParts < JJ.parts.length) return this.expectHeld(await this.sendPart(JJ, JJ.parts[JJ.sentParts])), void JJ.sentParts++;
        for (let ZJ = 0; this.owns(JJ.journalId); ZJ++) {
          const cJ = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: JJ.sequence,
            parts: JJ.parts.length
          })));
          if (!this.owns(JJ.journalId)) return;
          if ("stored" === cJ.outcome && cJ.stored.parts === JJ.parts.length) return this.segments.delete(JJ.journalId), void this.callbacks.stored(JJ.journalId, JJ.sequence, cJ.stored);
          if ("missing" !== cJ.outcome || ZJ >= 2) throw this.failure(cJ);
          for (const ZJ of cJ.parts) {
            if (!this.owns(JJ.journalId)) return;
            const cJ = JJ.parts[ZJ];
            if (void 0 === cJ) throw new IZ("missing", `the joiner asked for part ${ZJ} of ${JJ.parts.length}`);
            this.expectHeld(await this.sendPart(JJ, cJ))
          }
        }
      }
      sendPart(JJ, ZJ) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: JJ.sequence,
          index: ZJ.index,
          meta: {
            ...ZJ.meta,
            startMs: Math.round(ZJ.meta.startMs),
            endMs: Math.round(ZJ.meta.endMs)
          },
          completeUntilUs: ZJ.completeUntilUs
        }, ZJ.bytes)))
      }
      expectHeld(JJ) {
        if ("buffered" !== JJ.outcome) throw this.failure(JJ)
      }
      failure(JJ) {
        if ("refused" === JJ.outcome) {
          this.refused = !0;
          for (const JJ of [...this.segments.values()]) this.handBack(JJ, "refused");
          return new IZ("refused", `refused: ${JJ.reason}`)
        }
        const ZJ = "stored" === JJ.outcome ? "shortStored" : "missing" === JJ.outcome ? "missing" : "closed";
        return new IZ(ZJ, `answered ${JJ.outcome}`)
      }
      async request(JJ) {
        for (let cJ = 1;; cJ++) {
          try {
            return await JJ()
          } catch (ZJ) {
            if (cJ >= 3) throw ZJ
          }
          await this.options.wait(1e3 * 2 ** (cJ - 1))
        }
      }
      handBack(JJ, ZJ) {
        this.segments.delete(JJ.journalId) && (this.stats.handBacks[ZJ]++, this.callbacks.handBack(JJ.journalId, JJ.sequence, JJ.parts, JJ.totalParts))
      }
    }
    const LZ = lJ.b;
    class AZ {
      constructor(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = JJ, this.uploadToken = ZJ, this.nextTelemetrySequence = cJ, this.queuedDomAfter = eJ, this.nowMs = sJ, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = this.segment(JJ, ZJ, cJ, eJ);
        if (void 0 === sJ) return void this.request(nJ, 0);
        const WJ = sJ.then((() => {
          this.stopped || this.segments.get(EZ(JJ, ZJ)) !== nJ || nJ.requested || this.request(nJ, 0), this.videoDue === WJ && (this.videoDue = null)
        }));
        this.videoDue = WJ
      }
      async takeDom(JJ) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, JJ);
        const ZJ = this.dom;
        if ((null === ZJ || void 0 === ZJ ? void 0 : ZJ.sequence) !== JJ) return;
        this.dom = null;
        const cJ = await ZJ.upload;
        return void 0 !== cJ && bZ(cJ, this.nowMs()) ? cJ.upload : void 0
      }
      async get(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = this.segment(JJ, ZJ, cJ, sJ),
          WJ = nJ.requests.find((JJ => eJ >= JJ.first && eJ < JJ.end));
        if (void 0 === this.valid(nJ, eJ) && void 0 !== WJ) {
          const JJ = await WJ.answer.catch((() => null));
          if (null !== JJ && "rejected" in JJ) return JJ
        }
        let PJ = this.valid(nJ, eJ);
        if (void 0 === PJ) {
          const JJ = await this.request(nJ, eJ).answer;
          if ("rejected" in JJ) return JJ;
          PJ = JJ[0]
        }
        return PJ
      }
      takeTelemetry(JJ) {
        const ZJ = this.telemetry;
        if ((null === ZJ || void 0 === ZJ ? void 0 : ZJ.sequence) === JJ) return this.telemetry = null, bZ(ZJ.xx, this.nowMs()) ? ZJ.xx.target : void 0
      }
      peek(JJ, ZJ, cJ) {
        const eJ = this.segments.get(EZ(JJ, ZJ));
        return void 0 === eJ ? void 0 : this.valid(eJ, cJ)
      }
      expire(JJ, ZJ, cJ) {
        const eJ = this.segments.get(EZ(JJ, ZJ)),
          sJ = null === eJ || void 0 === eJ ? void 0 : eJ.xx.get(cJ);
        if (void 0 !== eJ && void 0 !== sJ)
          for (const [nJ, WJ] of eJ.xx) WJ.expiresAtMs <= sJ.expiresAtMs && eJ.xx.delete(nJ)
      }
      stop() {
        this.stopped = !0
      }
      forget(JJ, ZJ) {
        this.segments.delete(EZ(JJ, ZJ))
      }
      segment(JJ, ZJ, cJ, eJ) {
        const sJ = EZ(JJ, ZJ);
        let nJ = this.segments.get(sJ);
        return void 0 === nJ && (nJ = {
          kind: JJ,
          sequence: ZJ,
          contentType: cJ,
          slots: eJ,
          xx: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(sJ, nJ)), nJ
      }
      valid(JJ, ZJ) {
        const cJ = JJ.xx.get(ZJ);
        return void 0 !== cJ && bZ(cJ, this.nowMs()) ? cJ.target : void 0
      }
      telemetryToAskFor() {
        const JJ = this.nextTelemetrySequence(),
          ZJ = this.telemetry;
        return this.telemetryAsked === JJ || null !== ZJ && ZJ.sequence === JJ && bZ(ZJ.xx, this.nowMs()) ? null : JJ
      }
      domToAskFor() {
        var JJ;
        const ZJ = this.queuedDomAfter(this.domTaken);
        return null === ZJ || ZJ.sequence === (null === (JJ = this.dom) || void 0 === JJ ? void 0 : JJ.sequence) ? null : ZJ
      }
      request(JJ, ZJ) {
        const cJ = ZJ < JJ.slots.count ? JJ.slots.count : ZJ + 1,
          eJ = this.nowMs();
        JJ.requested = !0;
        const sJ = "video" === JJ.kind ? this.telemetryToAskFor() : null;
        null !== sJ && (this.telemetryAsked = sJ);
        const nJ = "video" === JJ.kind ? this.domToAskFor() : null,
          WJ = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: JJ.kind,
            sequence: JJ.sequence,
            contentType: JJ.contentType,
            parts: {
              first: ZJ,
              count: cJ - ZJ,
              maxBytes: JJ.slots.maxBytes
            },
            ...null === sJ ? {} : {
              nextTelemetry: {
                sequence: sJ,
                maxBytes: LZ
              }
            },
            ...null === nJ ? {} : {
              dom: nJ
            }
          });
        if (null !== nJ) {
          const JJ = WJ.then((JJ => {
            if ("rejected" in JJ || void 0 === JJ.domUpload) return;
            const {
              expiresInSecs: ZJ,
              ...cJ
            } = JJ.domUpload;
            return {
              upload: cJ,
              expiresAtMs: eJ + 1e3 * ZJ
            }
          }), (() => {
            var JJ;
            (null === (JJ = this.dom) || void 0 === JJ ? void 0 : JJ.sequence) === nJ.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: nJ.sequence,
            upload: JJ
          }
        }
        const PJ = WJ.then((cJ => {
            var nJ, WJ;
            if ("rejected" in cJ) return cJ;
            const PJ = eJ + 1e3 * cJ.expiresInSecs;
            cJ.targets.forEach(((cJ, eJ) => {
              JJ.xx.set(ZJ + eJ, {
                target: cJ,
                expiresAtMs: PJ
              })
            }));
            return null !== sJ && sJ >= this.nextTelemetrySequence() && (null !== (nJ = null === (WJ = this.telemetry) || void 0 === WJ ? void 0 : WJ.sequence) && void 0 !== nJ ? nJ : -1) <= sJ && void 0 !== cJ.telemetryTarget && (this.telemetry = {
              sequence: sJ,
              xx: {
                target: cJ.telemetryTarget,
                expiresAtMs: PJ
              }
            }), cJ.targets
          })),
          xJ = {
            first: ZJ,
            end: cJ,
            answer: PJ
          };
        JJ.requests.push(xJ);
        const FJ = () => {
          JJ.requests.splice(JJ.requests.indexOf(xJ), 1), null !== sJ && this.telemetryAsked === sJ && (this.telemetryAsked = null)
        };
        return PJ.then(FJ, FJ), xJ
      }
    }

    function bZ(JJ, ZJ) {
      return JJ.expiresAtMs - 6e4 > ZJ
    }

    function EZ(JJ, ZJ) {
      return `${JJ}:${ZJ}`
    }
    const HZ = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function aZ(JJ) {
      return new Promise((ZJ => {
        const cJ = () => {
            clearTimeout(eJ), window.removeEventListener("online", cJ), ZJ()
          },
          eJ = setTimeout(cJ, JJ);
        window.addEventListener("online", cJ)
      }))
    }
    const vZ = ["video", "dom"],
      zZ = "video",
      QZ = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      VZ = "an earlier part of its segment was dropped",
      GZ = new Set([403, 408, 409, 429]),
      kZ = new Set(["RequestTimeout", "IncompleteBody"]);
    class dZ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.transport = JJ, this.uploadToken = ZJ, this.options = cJ, this.callbacks = eJ, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new AZ(JJ, ZJ, (() => {
          var JJ;
          return null !== (JJ = this.nextSequence.get("telemetry")) && void 0 !== JJ ? JJ : 0
        }), (JJ => {
          const ZJ = this.queue.find((ZJ => "dom" === ZJ.kind && ZJ.sequence > JJ));
          return void 0 === ZJ ? null : {
            sequence: ZJ.sequence,
            byteLength: ZJ.bytes.byteLength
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
        return this.queue.map((JJ => {
          let {
            kind: ZJ,
            sequence: cJ,
            meta: eJ
          } = JJ;
          return {
            kind: ZJ,
            sequence: cJ,
            meta: eJ
          }
        }))
      }
      openSegment(JJ, ZJ, cJ, eJ) {
        const sJ = this.takeSequence(JJ);
        return this.prefetchTargets(JJ, sJ, ZJ, cJ, eJ), sJ
      }
      prefetchTargets(JJ, ZJ, cJ, eJ, sJ) {
        this.stopped || this.targets.prefetch(JJ, ZJ, cJ, eJ, sJ)
      }
      peekTarget(JJ, ZJ, cJ) {
        return this.targets.peek(JJ, ZJ, cJ)
      }
      closeSegment(JJ, ZJ) {
        this.targets.forget(JJ, ZJ), JJ === zZ && this.brokenSegments.delete(ZJ)
      }
      enqueue(JJ) {
        var ZJ, cJ;
        const eJ = null !== (ZJ = null === (cJ = JJ.part) || void 0 === cJ ? void 0 : cJ.sequence) && void 0 !== ZJ ? ZJ : null;
        if (this.stopped) return this.callbacks.onDropped(JJ, "uploader stopped", eJ), null;
        if (null !== eJ && JJ.kind === zZ && this.brokenSegments.has(eJ)) return this.callbacks.onDropped(JJ, VZ, eJ), null;
        "still" === JJ.kind && this.removeQueued(JJ.kind);
        const sJ = {
            ...JJ,
            sequence: null !== eJ && void 0 !== eJ ? eJ : this.takeSequence(JJ.kind)
          },
          nJ = this.queue.findIndex(((ZJ, cJ) => (cJ > 0 || !this.uploadInFlight) && QZ[ZJ.kind] > QZ[JJ.kind]));
        return this.queue.splice(-1 === nJ ? this.queue.length : nJ, 0, sJ), this.queuedBytes += JJ.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(sJ) ? sJ.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const JJ of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= JJ.bytes.byteLength, this.callbacks.onDropped(JJ, "uploader stopped", JJ.sequence)
      }
      takeSequence(JJ) {
        var ZJ;
        const cJ = null !== (ZJ = this.nextSequence.get(JJ)) && void 0 !== ZJ ? ZJ : 0;
        return this.nextSequence.set(JJ, cJ + 1), cJ
      }
      removeQueued(JJ) {
        for (let ZJ = this.queue.length - 1; ZJ >= (this.uploadInFlight ? 1 : 0); ZJ--)
          if (this.queue[ZJ].kind === JJ) {
            const [JJ] = this.queue.splice(ZJ, 1);
            this.queuedBytes -= JJ.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const JJ of vZ)
          for (const ZJ of [!1, !0])
            for (let cJ = this.uploadInFlight ? 1 : 0; cJ < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const eJ = this.queue[cJ];
              if (eJ.kind !== JJ || !0 === eJ.dropLast && !ZJ) {
                cJ++;
                continue
              }
              const [sJ] = this.queue.splice(cJ, 1);
              this.queuedBytes -= sJ.bytes.byteLength, this.callbacks.onDropped(sJ, "backlog over cap", sJ.sequence), this.segmentBroken(sJ)
            }
      }
      segmentBroken(JJ) {
        if (void 0 !== JJ.part && JJ.kind === zZ) {
          this.brokenSegments.add(JJ.sequence);
          for (let ZJ = this.queue.length - 1; ZJ >= (this.uploadInFlight ? 1 : 0); ZJ--) {
            const cJ = this.queue[ZJ];
            cJ.kind === zZ && void 0 !== cJ.part && cJ.sequence === JJ.sequence && (this.queue.splice(ZJ, 1), this.queuedBytes -= cJ.bytes.byteLength, this.callbacks.onDropped(cJ, VZ, cJ.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const JJ = this.queue[0];
            this.uploadInFlight = !0;
            const ZJ = await this.upload(JJ);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= JJ.bytes.byteLength, "uploaded" !== ZJ.type ? (this.callbacks.onDropped(JJ, ZJ.reason, JJ.sequence), this.segmentBroken(JJ), "refused" !== ZJ.type || this.stopped || "telemetry" !== JJ.kind || (console.warn(`Session replay uploads refused (${ZJ.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(ZJ.reason))) : this.callbacks.onUploaded(JJ, JJ.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(JJ) {
        let ZJ = null,
          cJ = 0;
        for (let sJ = 1;; sJ++) {
          try {
            if (null === ZJ) {
              const cJ = await this.requestTarget(JJ);
              if ("rejected" in cJ) {
                if (!cJ.retryable) return {
                  type: "refused",
                  reason: cJ.reason
                };
                throw new Error(`rejected for now: ${cJ.reason}`)
              }
              ZJ = cJ
            }
            try {
              "put" === ZJ.type ? await this.transport.put(ZJ.url, JJ.bytes, JJ.contentType, ZJ.ifNoneMatch) : await this.transport.post(ZJ.target, JJ.bytes, JJ.contentType)
            } catch (eJ) {
              if (eJ instanceof yJ.e && null !== eJ.status && eJ.status < 500 && !GZ.has(eJ.status) && (null === eJ.storageCode || !kZ.has(eJ.storageCode))) return console.warn(`Session replay ${JJ.kind} segment ${JJ.sequence} refused by storage:`, eJ), {
                type: "dropped",
                reason: eJ.message
              };
              throw eJ
            }
            return {
              type: "uploaded"
            }
          } catch (eJ) {
            const sJ = eJ instanceof Error ? eJ.message : String(eJ),
              nJ = void 0 === JJ.part ? "" : ` part ${JJ.part.index}`;
            if (console.warn(`Session replay ${JJ.kind} segment ${JJ.sequence}${nJ} upload failed:`, eJ), eJ instanceof yJ.e && (403 === eJ.status && (ZJ = null, void 0 !== JJ.part && this.targets.expire(JJ.kind, JJ.sequence, JJ.part.index)), ++cJ >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: sJ
            }
          }
          const nJ = Math.min(3e4, this.options.baseBackoffMs * 2 ** (sJ - 1));
          if (await this.options.wait(nJ * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(JJ) {
        const {
          part: ZJ
        } = JJ;
        if (void 0 !== ZJ) {
          const cJ = await this.targets.get(JJ.kind, JJ.sequence, JJ.contentType, ZJ.index, ZJ.slots);
          return "rejected" in cJ ? cJ : {
            type: "post",
            target: cJ
          }
        }
        const cJ = "dom" === JJ.kind ? await this.targets.takeDom(JJ.sequence) : void 0;
        if (void 0 !== cJ) return {
          type: "put",
          url: cJ.uploadUrl,
          ifNoneMatch: cJ.ifNoneMatch
        };
        const eJ = "telemetry" === JJ.kind && JJ.bytes.byteLength <= LZ ? this.targets.takeTelemetry(JJ.sequence) : void 0;
        if (void 0 !== eJ) return {
          type: "post",
          target: eJ
        };
        const sJ = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: JJ.kind,
          sequence: JJ.sequence,
          contentType: JJ.contentType,
          byteLength: JJ.bytes.byteLength
        });
        return "rejected" in sJ ? sJ : {
          type: "put",
          url: sJ.uploadUrl,
          ifNoneMatch: sJ.ifNoneMatch
        }
      }
    }
    class MZ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = JJ, this.slots = ZJ, this.manifest = cJ, this.journal = eJ, this.cut = sJ, this.joiner = nJ, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(JJ, ZJ) {
        switch (JJ.type) {
          case "videoSegmentOpened": {
            var cJ, eJ;
            if (null !== (cJ = this.joiner) && void 0 !== cJ && cJ.accepting) {
              var sJ;
              const ZJ = this.uploader.takeSequence("video");
              this.joiner.open(JJ.journalId, ZJ), this.openJournalId = JJ.journalId, null === (sJ = this.journal) || void 0 === sJ || sJ.videoQueued(JJ.journalId, ZJ);
              break
            }
            const nJ = this.uploader.openSegment("video", "video/mp4", this.slots, ZJ);
            this.segments.set(JJ.journalId, {
              sequence: nJ,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = JJ.journalId, null === (eJ = this.journal) || void 0 === eJ || eJ.videoQueued(JJ.journalId, nJ);
            break
          }
          case "videoPart": {
            var nJ;
            if (null !== (nJ = this.joiner) && void 0 !== nJ && nJ.owns(JJ.journalId)) {
              const {
                index: ZJ,
                bytes: cJ,
                meta: eJ,
                completeUntilUs: sJ,
                completeUntilIndex: nJ
              } = JJ;
              this.joiner.addPart(JJ.journalId, {
                index: ZJ,
                bytes: cJ,
                meta: eJ,
                completeUntilUs: sJ,
                completeUntilIndex: nJ
              });
              break
            }
            const ZJ = this.segments.get(JJ.journalId);
            void 0 !== ZJ && this.enqueuePart(JJ.journalId, ZJ.sequence, JJ);
            break
          }
          case "videoSegmentClosed": {
            var WJ;
            if (null !== (WJ = this.joiner) && void 0 !== WJ && WJ.owns(JJ.journalId)) {
              var PJ;
              if (this.openJournalId === JJ.journalId && (this.openJournalId = null), JJ.parts > 0) this.joiner.close(JJ.journalId, JJ.parts);
              else this.joiner.forget(JJ.journalId), null === (PJ = this.journal) || void 0 === PJ || PJ.videoSettled(JJ.journalId);
              break
            }
            const ZJ = this.segments.get(JJ.journalId);
            if (void 0 === ZJ) break;
            ZJ.totalParts = JJ.parts, this.openJournalId === JJ.journalId && (this.openJournalId = null), this.maybeDone(JJ.journalId, ZJ);
            break
          }
        }
      }
      joinedStored(JJ, ZJ, cJ) {
        this.manifest.setVideoSegment(ZJ, cJ.meta, null), this.storedWhole.set(ZJ, JJ)
      }
      joinedHandedBack(JJ, ZJ, cJ, eJ) {
        const sJ = {
          sequence: ZJ,
          settledParts: 0,
          totalParts: eJ,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(JJ, sJ), this.uploader.prefetchTargets("video", ZJ, "video/mp4", this.slots);
        for (const nJ of cJ) this.enqueuePart(JJ, ZJ, nJ)
      }
      enqueuePart(JJ, ZJ, cJ) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: cJ.bytes,
          meta: {
            type: "video",
            meta: cJ.meta,
            journalId: JJ,
            index: cJ.index,
            completeUntilUs: cJ.completeUntilUs,
            completeUntilIndex: cJ.completeUntilIndex
          },
          part: {
            sequence: ZJ,
            index: cJ.index,
            slots: this.slots
          }
        })
      }
      landed(JJ, ZJ) {
        if (null !== JJ.completeUntilUs && JJ.meta.endMs > JJ.meta.startMs) {
          var cJ, eJ;
          const sJ = this.segments.get(JJ.journalId);
          void 0 !== sJ && (sJ.landedParts = JJ.index + 1), this.manifest.setVideoSegment(ZJ, JJ.meta, JJ.index + 1), null === (cJ = this.journal) || void 0 === cJ || cJ.videoPartLanded(JJ.journalId, {
            partsLanded: JJ.index + 1,
            completeUntilUs: JJ.completeUntilUs,
            meta: JJ.meta
          }, null !== (eJ = JJ.completeUntilIndex) && void 0 !== eJ ? eJ : 0)
        }
        this.settled(JJ)
      }
      dropped(JJ) {
        this.settled(JJ), JJ.journalId === this.openJournalId && JJ.journalId !== this.cutJournalId && (this.cutJournalId = JJ.journalId, this.cut())
      }
      listed(JJ, ZJ) {
        if (null !== ZJ)
          for (const [eJ, sJ] of this.segments) sJ.sequence === JJ && (sJ.listedParts = Math.max(sJ.listedParts, ZJ), this.maybeDone(eJ, sJ));
        else {
          const ZJ = this.storedWhole.get(JJ);
          var cJ;
          void 0 !== ZJ && (this.storedWhole.delete(JJ), null === (cJ = this.journal) || void 0 === cJ || cJ.videoSettled(ZJ))
        }
      }
      settled(JJ) {
        const ZJ = this.segments.get(JJ.journalId);
        void 0 !== ZJ && (ZJ.settledParts++, this.maybeDone(JJ.journalId, ZJ))
      }
      maybeDone(JJ, ZJ) {
        if (null === ZJ.totalParts || ZJ.settledParts < ZJ.totalParts) return;
        const cJ = ZJ.listedParts >= ZJ.landedParts;
        var eJ, sJ;
        ZJ.uploaded || (ZJ.uploaded = !0, this.uploader.closeSegment("video", ZJ.sequence), cJ || null === (eJ = this.journal) || void 0 === eJ || eJ.videoUploaded(JJ));
        cJ && (this.segments.delete(JJ), null === (sJ = this.journal) || void 0 === sJ || sJ.videoSettled(JJ))
      }
    }
    var YZ = cJ(4195),
      uZ = cJ(5504);
    class OZ {
      constructor(JJ, ZJ) {
        this.deps = JJ, this.videoStatus = ZJ, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new pZ({
          onFirstCanvas: JJ => {
            this.attachToCanvas(JJ)
          },
          onCanvasSwapped: JJ => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && (this.capture.start(JJ), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: JJ => {
            this.postToWorker({
              type: "resize",
              cssSize: JJ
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
      attachToCanvas(JJ) {
        if (null !== this.deps.videoConfig && "recorded" === this.videoStatus) try {
          this.startVideo(JJ, this.deps.videoConfig)
        } catch (ZJ) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", ZJ), this.videoUnavailable(`video couldn't start: ${ZJ instanceof Error?ZJ.message:String(ZJ)}`)
        }
      }
      startVideo(JJ, ZJ) {
        var cJ, eJ, sJ;
        const nJ = new FZ,
          WJ = (0, cZ.l)(ZJ),
          PJ = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          xJ = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => FJ), PJ),
          FJ = new MZ(this.deps.uploader, WJ, this.deps.manifest, this.deps.journal, PJ, xJ);
        nJ.onmessage = JJ => {
          this.onWorkerMessage(JJ.data, FJ)
        }, nJ.onerror = JJ => {
          console.error("Session replay video worker error.", JJ.message), this.worker === nJ && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${JJ.message||"it didn't load"}`))
        }, this.worker = nJ, this.uploads = FJ, this.joiner = xJ, this.deps.debug.joiner = null !== (cJ = null === xJ || void 0 === xJ ? void 0 : xJ.stats) && void 0 !== cJ ? cJ : null, this.videoStarted = !0, this.deps.stills.start();
        const iJ = (0, zJ.getOperatingSystem)(),
          hJ = (0, vJ.b)();
        this.postToWorker({
          type: "init",
          videoConfig: ZJ,
          partPlan: {
            ...WJ,
            partDurationMs: ZJ.partDurationMs,
            keyframeIntervalMs: ZJ.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: ZJ.softwareEncoderPlatforms.includes(iJ),
            preferQualityLatency: "ios" === iJ
          },
          journalRecordingId: null !== (eJ = null === (sJ = this.deps.journal) || void 0 === sJ ? void 0 : sJ.recordingId) && void 0 !== eJ ? eJ : null
        });
        const SJ = function(JJ, ZJ, cJ, eJ) {
          const sJ = eJ && JJ.streamGrabEngines.includes(cJ) ? "stream" : JJ.videoFrameGrabPlatforms.includes(ZJ) ? "videoFrame" : "bitmap";
          return {
            path: sJ,
            frameCostFloorMs: Math.max(JJ.captureFrameCostFloorMs, "stream" === sJ ? 2.5 : 0, "ios" === ZJ ? 3.5 : 0)
          }
        }(ZJ, iJ, hJ, CZ.isSupported() && !JJ.renderer.endsWith("webgpu"));
        this.capture = new tZ(nJ, ZJ.maxFps, {
          msPerSecond: ZJ.captureBudgetMsPerSecond,
          frameCostFloorMs: SJ.frameCostFloorMs
        }, {
          path: SJ.path,
          maxMacroblocks: ZJ.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, (JJ => {
          this.endVideo(), this.videoStopped("stopped_error", JJ)
        })), this.capture.start(JJ)
      }
      createJoiner(JJ, ZJ, cJ) {
        return new wZ(JJ, this.deps.recording.uploadToken, new BJ(JJ.url), {
          stored: (JJ, cJ, eJ) => {
            ZJ().joinedStored(JJ, cJ, eJ), this.deps.pageExit.segmentLanded()
          },
          handBack: (JJ, cJ, eJ, sJ) => {
            ZJ().joinedHandedBack(JJ, cJ, eJ, sJ)
          },
          cut: cJ
        }, {
          wait: aZ,
          nowMs: Date.now,
          maxHeldBytes: qZ[this.deps.platformType]
        })
      }
      onWorkerMessage(JJ, ZJ) {
        var cJ, eJ, sJ, nJ;
        switch (JJ.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            ZJ.onWorkerMessage(JJ, "videoSegmentOpened" === JJ.type ? null === (cJ = this.deps.dom()) || void 0 === cJ ? void 0 : cJ.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(JJ, document.hidden);
            break;
          case "stats":
            sJ = this.deps.debug, nJ = JJ.stats, sJ.workerStats.push(nJ), sJ.workerStats.length > 120 && sJ.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(JJ.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = JJ.level, null === (eJ = this.capture) || void 0 === eJ || eJ.setMaxFps(JJ.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, fJ.b)(),
              level: JJ.level,
              maxFps: JJ.maxFps,
              reason: JJ.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${JJ.level} (${JJ.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(JJ.reason)
        }
      }
      videoUnavailable(JJ) {
        var ZJ, cJ;
        null === (ZJ = this.capture) || void 0 === ZJ || ZJ.stop(), this.capture = null, null === (cJ = this.worker) || void 0 === cJ || cJ.terminate(), this.worker = null, this.videoStopped("stopped_error", JJ)
      }
      videoStopped(JJ, ZJ) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = ZJ, "stopped_error" === JJ && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(JJ, ZJ))
      }
      setVideoStatus(JJ, ZJ) {
        this.videoStatus = JJ, (0, YZ.i)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, uZ.i)(JJ, ZJ)
      }
      maybeLogStats(JJ) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const ZJ = Math.round(1e3 * JJ.encodedFrames / JJ.windowMs);
        console.warn(`Session replay stats: ${ZJ} fps encoded, ${JJ.encodeWidth}x${JJ.encodeHeight} ${JJ.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var JJ;
        null === (JJ = this.capture) || void 0 === JJ || JJ.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const ZJ = this.worker;
        this.worker = null, setTimeout((() => {
          null === ZJ || void 0 === ZJ || ZJ.terminate()
        }), 15e3)
      }
      postToWorker(JJ) {
        var ZJ;
        null === (ZJ = this.worker) || void 0 === ZJ || ZJ.postMessage(JJ)
      }
    }
    const KZ = 3 * lJ.b / 4,
      lZ = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var NZ = cJ(41470);
    const yZ = {
        count: 1,
        maxBytes: cZ.h
      },
      DZ = "image/jpeg";
    class BZ {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lJ.c;
        this.uploader = JJ, this.manifest = ZJ, this.relay = cJ, this.keepalive = eJ, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(JJ, ZJ) {
        let {
          bytes: cJ,
          small: eJ,
          atMs: sJ
        } = JJ;
        const nJ = cJ.byteLength <= yZ.maxBytes ? cJ : eJ;
        null !== nJ && (this.latest = {
          bytes: nJ,
          small: eJ,
          atMs: sJ
        }, ZJ && this.upload())
      }
      upload() {
        var JJ, ZJ;
        const cJ = this.latest;
        if (this.stopped || null === cJ || cJ.atMs <= (null !== (JJ = null === (ZJ = this.queued) || void 0 === ZJ ? void 0 : ZJ.atMs) && void 0 !== JJ ? JJ : -1 / 0)) return;
        const eJ = this.takeSequence();
        this.queued = {
          atMs: cJ.atMs,
          sequence: eJ
        }, this.uploader.enqueue({
          kind: "still",
          contentType: DZ,
          bytes: cJ.bytes,
          meta: {
            type: "still",
            atMs: cJ.atMs,
            sequence: eJ
          },
          part: {
            sequence: eJ,
            index: 0,
            slots: yZ
          }
        })
      }
      landed(JJ) {
        this.manifest.setStill(JJ.atMs, JJ.sequence), this.uploader.closeSegment("still", JJ.sequence)
      }
      dropped(JJ) {
        this.uploader.closeSegment("still", JJ.sequence)
      }
      beacon() {
        var JJ, ZJ, cJ, eJ;
        const sJ = this.latest;
        if (this.stopped || null === sJ || sJ.atMs <= (null !== (JJ = null === (ZJ = this.manifest.contents.still) || void 0 === ZJ ? void 0 : ZJ.atMs) && void 0 !== JJ ? JJ : -1 / 0)) return;
        const nJ = (null === (cJ = this.queued) || void 0 === cJ ? void 0 : cJ.atMs) === sJ.atMs ? this.queued : null;
        if (null !== nJ && this.keepalive.isInFlight(DZ)) return void this.manifest.setStill(sJ.atMs, nJ.sequence);
        const WJ = null !== (eJ = null === nJ || void 0 === nJ ? void 0 : nJ.sequence) && void 0 !== eJ ? eJ : this.nextSequence,
          PJ = this.uploader.peekTarget("still", WJ, 0);
        if (void 0 !== PJ)
          for (const xJ of [sJ.bytes, sJ.small])
            if (null !== xJ && this.sendBeacon(PJ, xJ)) return null === nJ && this.takeSequence(), void this.manifest.setStill(sJ.atMs, WJ)
      }
      sendBeacon(JJ, ZJ) {
        var cJ, eJ;
        const sJ = null !== (cJ = null === (eJ = this.relay) || void 0 === eJ ? void 0 : eJ.beacon({
          method: "POST",
          url: JJ.url,
          fields: JJ.fields
        }, ZJ, DZ, this.keepalive)) && void 0 !== cJ ? cJ : null;
        if (null !== sJ) return sJ;
        const {
          form: nJ,
          byteLength: WJ
        } = (0, NZ.l)(JJ, ZJ, DZ);
        return this.keepalive.sendUploadBeacon(JJ.url, nJ, WJ)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const JJ = this.nextSequence++;
        return this.prefetchNext(), JJ
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, DZ, yZ)
      }
    }
    var rZ = cJ(5516),
      mZ = cJ(41476),
      fZ = cJ(41481),
      XZ = cJ(41485),
      UZ = cJ(7582),
      TZ = cJ(7587);

    function oZ(JJ) {
      return 50 * Math.floor(JJ / 50)
    }
    class Jc {
      constructor() {
        this.writer = new UZ.d((0, fJ.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.carriedBytes = 0
      }
      attach(JJ, ZJ) {
        null !== JJ && (this.setActionBits(JJ.getActionBits(), (0, fJ.b)()), this.unsubscribers.push(JJ.onKey(((JJ, ZJ, cJ, eJ, sJ, nJ) => {
          const WJ = (0, TZ.g)(JJ);
          sJ ? this.writer.writeKey(oZ(nJ), WJ, ZJ, cJ, eJ) : 0 !== WJ && null === (0, TZ.h)(JJ) && this.writer.writeKey(oZ(nJ), 0, ZJ, cJ, eJ)
        })), JJ.onActions(((JJ, ZJ) => {
          this.setActionBits(JJ, ZJ)
        })), JJ.onPointerLock(((JJ, ZJ) => {
          this.writer.writeEvent(ZJ, JJ ? "pointerLocked" : "pointerUnlocked")
        })))), this.unsubscribers.push((0, gZ.A)((() => {
          const JJ = (0, gZ.i)();
          this.writer.writeFrame((0, fJ.b)() - JJ, JJ), this.framesSinceFpsSample++, ZJ()
        })))
      }
      writeState(JJ, ZJ) {
        this.writer.writeState((0, fJ.b)(), {
          backingWidth: JJ.canvas.width,
          backingHeight: JJ.canvas.height,
          cssWidth: JJ.cssWidth,
          cssHeight: JJ.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: JJ.renderer,
          pingMs: JJ.pingMs,
          hidden: ZJ,
          qualityLevel: JJ.qualityLevel
        })
      }
      writeEvent(JJ) {
        this.writer.writeEvent((0, fJ.b)(), JJ)
      }
      sampleFps() {
        const JJ = performance.now(),
          ZJ = JJ - this.lastFpsSampleMs,
          cJ = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = JJ, this.framesSinceFpsSample = 0, 0 === cJ || ZJ <= 0 ? null : 1e3 * cJ / ZJ
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const JJ = this.writer.chunkStartMs,
          ZJ = (0, fJ.b)(),
          cJ = this.writer.takeChunk(ZJ);
        return this.carriedBytes = 0, 0 !== this.actionBits && (this.writer.writeActions(ZJ, this.actionBits), this.carriedBytes = this.writer.recordBytes), {
          bytes: cJ,
          startMs: JJ,
          endMs: ZJ
        }
      }
      stop() {
        for (const JJ of this.unsubscribers) JJ();
        this.unsubscribers = []
      }
      setActionBits(JJ, ZJ) {
        JJ !== this.actionBits && (this.actionBits = JJ, this.writer.writeActions(oZ(ZJ), JJ))
      }
    }
    var Zc = cJ(5523),
      cc = cJ(41488);
    class ec {
      constructor(JJ, ZJ) {
        var cJ;
        this.recording = JJ, this.telemetry = new Jc, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const eJ = ZJ.dryRun ? null : null !== (cJ = JJ.partJoiner) && void 0 !== cJ ? cJ : null,
          sJ = null === eJ ? null : (0, NJ.i)(rJ(eJ)),
          WJ = ZJ.dryRun ? new NZ.e : new NZ.i((0, aJ.d)().segmentUploadUrl, {
            relay: sJ
          });
        var xJ, FJ;
        this.videoConfig = ZJ.dryRun ? function(JJ) {
          var ZJ, cJ, eJ, sJ;
          const WJ = nJ[JJ],
            PJ = VJ.k.getItem("replaySkipLowMemory"),
            xJ = "boolean" === typeof PJ ? PJ : null;
          return {
            ...WJ,
            maxFps: null !== (ZJ = dJ("replayMaxFps")) && void 0 !== ZJ ? ZJ : WJ.maxFps,
            maxMacroblocks: null !== (cJ = dJ("replayMaxMacroblocks")) && void 0 !== cJ ? cJ : WJ.maxMacroblocks,
            captureBudgetMsPerSecond: null !== (eJ = dJ("replayCaptureBudgetMs")) && void 0 !== eJ ? eJ : WJ.captureBudgetMsPerSecond,
            captureFrameCostFloorMs: null !== (sJ = dJ("replayCaptureCostFloorMs")) && void 0 !== sJ ? sJ : WJ.captureFrameCostFloorMs,
            softwareEncoderPlatforms: MJ("replayEncoder", "software", "hardware", WJ.softwareEncoderPlatforms),
            videoFrameGrabPlatforms: MJ("replayGrab", "videoFrame", "bitmap", WJ.videoFrameGrabPlatforms),
            streamGrabEngines: YJ(WJ.streamGrabEngines),
            skipLowMemoryDevices: null !== xJ && void 0 !== xJ ? xJ : WJ.skipLowMemoryDevices
          }
        }(ZJ.platformType) : JJ.videoConfig && (xJ = JJ.videoConfig, FJ = ZJ.platformType, {
          ...nJ[FJ],
          ...xJ
        });
        const iJ = (0, Zc.d)(this.videoConfig);
        (0, YZ.i)("recorded" === iJ ? "video" : "dom_only", JJ), this.manifest = new JZ(JJ.recordingId, JJ.uploadToken, !ZJ.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: JJ.expiresAtMs - 6e4,
          onSend: JJ => {
            var ZJ;
            null === (ZJ = this.journal) || void 0 === ZJ || ZJ.manifestSent(JJ)
          },
          onListed: JJ => {
            let {
              list: ZJ,
              value: cJ
            } = JJ;
            var eJ, sJ;
            if ("videoSegments" === ZJ) null === (eJ = this.video.uploads) || void 0 === eJ || eJ.listed(cJ.sequence, null !== (sJ = cJ.parts) && void 0 !== sJ ? sJ : null);
            else if ("telemetrySegments" === ZJ) {
              var nJ;
              null === (nJ = this.journal) || void 0 === nJ || nJ.telemetrySettled(cJ.sequence)
            } else {
              var WJ;
              null === (WJ = this.journal) || void 0 === WJ || WJ.domSettled(cJ.sequence)
            }
          }
        }), !ZJ.dryRun && XZ.d.supported && (this.journal = new nZ(new XZ.d, JJ, this.manifest.contents, (0, aJ.d)())), this.debug = function() {
          const JJ = {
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
          return window.sessionReplayDebug = JJ, JJ
        }(), this.uploader = new dZ(WJ, JJ.uploadToken, {
          ...HZ,
          maxBacklogBytes: lZ[ZJ.platformType],
          wait: aZ
        }, {
          onUploaded: (JJ, ZJ) => {
            var cJ;
            this.debug.uploadedBytesByKind[JJ.kind] = (null !== (cJ = this.debug.uploadedBytesByKind[JJ.kind]) && void 0 !== cJ ? cJ : 0) + JJ.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(JJ.meta, ZJ, JJ.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (JJ, ZJ, cJ) => {
            var eJ;
            if (console.warn(`Session replay dropped a ${JJ.kind} segment: ${ZJ}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === JJ.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (eJ = this.video.uploads) || void 0 === eJ || eJ.dropped(JJ.meta);
            else if ("still" === JJ.meta.type) this.stills.dropped(JJ.meta);
            else if ("telemetry" === JJ.meta.type && null !== cJ) {
              var sJ;
              null === (sJ = this.journal) || void 0 === sJ || sJ.telemetrySettled(cJ)
            } else if ("dom" === JJ.meta.type && null !== cJ) {
              var nJ;
              null === (nJ = this.journal) || void 0 === nJ || nJ.domSettled(cJ)
            }
          },
          onStopped: JJ => {
            this.stop(`uploads refused: ${JJ}`)
          }
        }), this.stills = new BZ(this.uploader, this.manifest, sJ), this.pageExit = new WZ({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var JJ, ZJ;
            null === (JJ = this.dom) || void 0 === JJ || JJ.cut(), null === (ZJ = this.dom) || void 0 === ZJ || ZJ.cutAfterNextBatch()
          },
          postToWorker: JJ => {
            this.video.postToWorker(JJ)
          },
          writeEvent: JJ => {
            this.telemetry.writeEvent(JJ)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var JJ;
            null === (JJ = this.video.joiner) || void 0 === JJ || JJ.releaseAll()
          }
        }), this.video = new OZ({
          recording: JJ,
          videoConfig: this.videoConfig,
          joinerAccess: eJ,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: ZJ.dryRun ? {
            logStats: !0 === VJ.k.getItem("replayLogStats")
          } : kJ,
          platformType: ZJ.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, iJ);
        const hJ = ZJ.dryRun ? function() {
          var JJ;
          const ZJ = null !== (JJ = (0, GJ.g)() ? QJ.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== JJ ? JJ : VJ.k.getItem("replayPostHogHost");
          return "string" === typeof ZJ && ZJ.length > 0 ? {
            apiHost: ZJ,
            projectApiKey: "dry-run"
          } : null
        }() : JJ.posthog;
        if (this.ownFpsMonitor = null === hJ ? new cc.e({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, PJ.j.subscribe("sessionReplayLowFps", (JJ => {
            let {
              low: ZJ
            } = JJ;
            this.isStopped || this.onLowFps(ZJ)
          })), PJ.j.subscribe("sessionReplayStayProgress", (JJ => {
            !this.isStopped && this.manifest.updateCurrentStay(JJ) && this.manifest.sendSoon()
          })), PJ.j.subscribe("sessionReplayGameQuit", (JJ => {
            let {
              reasons: ZJ,
              gameName: cJ
            } = JJ;
            ZJ.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(cJ) && this.pageExit.sendManifest()
          })), null !== ZJ.currentGame && (this.listStay(ZJ.currentGame), PJ.j.ph("sessionReplayStayOpened", ZJ.currentGame.gameNameWithVariation)), this.start(JJ.expiresAtMs), this.dom = null, null !== hJ) {
          const cJ = new EJ(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: JJ => this.isStopped || this.pageExit.isHiding || document.hidden && !JJ
          }, this.journal, new HJ.b);
          this.dom = cJ, (0, uZ.e)({
            recording: JJ,
            posthog: hJ,
            videoStatus: this.video.videoStatus,
            dryRun: ZJ.dryRun,
            onDomBatch: JJ => {
              cJ.add(JJ)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.videoConfig) || void 0 === ZJ ? void 0 : ZJ.manifestIntervalMs) && void 0 !== JJ ? JJ : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(JJ) {
        const {
          lobbyName: ZJ,
          ...cJ
        } = JJ;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === ZJ ? cJ : {
          ...cJ,
          lobbyName: ZJ
        })
      }
      gameJoined(JJ) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(JJ), PJ.j.ph("sessionReplayStayOpened", JJ.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(JJ, ZJ) {
        this.isStopped || (this.manifest.addCreatorGrant(JJ, ZJ), this.manifest.send())
      }
      onLowFps(JJ) {
        this.lowFpsOpen = JJ, JJ && this.manifest.flagCurrentGame("lowFps")
      }
      start(JJ) {
        const ZJ = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var JJ;
          this.flushTelemetry(), null === (JJ = this.dom) || void 0 === JJ || JJ.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, JJ - Date.now() - 6e4))), this.pageExit.listen(ZJ), this.telemetry.attach((0, fZ.d)(), (() => {
          var JJ;
          null === (JJ = this.video.capture) || void 0 === JJ || JJ.onAfterRender()
        }));
        for (const cJ of ["error", "unhandledrejection"]) window.addEventListener(cJ, (JJ => {
          (0, mZ.b)(JJ) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: ZJ
        });
        (0, Zc.e)((() => {
          this.video.onCellular()
        }), ZJ), null !== this.journal && (0, rZ.d)(ZJ)
      }
      stop(JJ) {
        var ZJ, cJ;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${JJ}`), this.debug.stoppedReason = JJ, this.lifetime.abort();
          for (const JJ of this.timers) clearTimeout(JJ);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, uZ.m)(), this.telemetry.stop(), this.flushTelemetry(), null === (ZJ = this.dom) || void 0 === ZJ || ZJ.cut(), null === (cJ = this.dom) || void 0 === cJ || cJ.close(), this.video.endVideo(), this.manifest.send(), (0, YZ.i)("events_only", this.recording)
        }
      }
      onStateTick() {
        var JJ;
        const ZJ = this.video.canvasWatch.check();
        if (null === ZJ) return;
        const {
          cssSize: cJ
        } = this.video.canvasWatch, eJ = WJ.c.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: ZJ.canvas,
          cssWidth: cJ.width,
          cssHeight: cJ.height,
          renderer: ZJ.renderer,
          pingMs: eJ,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= KZ && this.flushTelemetry();
        const sJ = this.telemetry.sampleFps(),
          nJ = document.hidden ? null : sJ;
        if (null === (JJ = this.ownFpsMonitor) || void 0 === JJ || JJ.addSample(nJ, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: nJ,
            pingMs: eJ
          }), null !== this.video.capture) {
          const {
            averageMs: JJ,
            fps: ZJ,
            grabPath: cJ
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: JJ,
            budgetFps: ZJ,
            grabPath: cJ
          }
        }
      }
      onSegmentUploaded(JJ, ZJ, cJ) {
        var eJ;
        if ("video" === JJ.type) null === (eJ = this.video.uploads) || void 0 === eJ || eJ.landed(JJ, ZJ);
        else if ("still" === JJ.type) this.stills.landed(JJ);
        else if ("dom" === JJ.type) {
          var sJ;
          null === (sJ = this.journal) || void 0 === sJ || sJ.domLanded(ZJ, JJ.chunk), this.manifest.addDomSegment({
            sequence: ZJ,
            ...JJ.chunk
          })
        } else {
          var nJ;
          null === (nJ = this.journal) || void 0 === nJ || nJ.telemetryLanded(ZJ, cJ, JJ.startMs, JJ.endMs), this.manifest.addTelemetrySegment(ZJ, JJ.startMs, JJ.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: JJ,
          startMs: ZJ,
          endMs: cJ
        } = this.telemetry.takeChunk(), eJ = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: JJ,
          meta: {
            type: "telemetry",
            startMs: ZJ,
            endMs: cJ
          }
        });
        var sJ;
        null !== eJ && (null === (sJ = this.journal) || void 0 === sJ || sJ.telemetryQueued(eJ, JJ, ZJ, cJ));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  7582: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => HJ,
      g: () => aJ
    });
    var eJ = cJ(7587);
    const sJ = 827609666,
      nJ = 2,
      WJ = 1,
      PJ = 13,
      xJ = 1,
      FJ = 2,
      iJ = 3,
      hJ = 4,
      SJ = 5,
      RJ = 7,
      CJ = 19,
      tJ = 6,
      gJ = 7,
      pJ = 7,
      qJ = 1,
      jJ = 2,
      IJ = 4,
      wJ = 65535,
      LJ = 10,
      AJ = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      bJ = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function EJ(JJ) {
      return Math.max(0, Math.min(wJ, Math.round(JJ)))
    }
    class HJ {
      constructor(JJ) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(JJ)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - PJ
      }
      writeFrame(JJ, ZJ) {
        this.reserve(RJ);
        const cJ = this.view,
          eJ = this.length;
        cJ.setUint8(eJ, xJ), cJ.setUint32(eJ + 1, this.timeUnits(JJ), !0), cJ.setUint16(eJ + 5, EJ(100 * ZJ), !0), this.length += RJ
      }
      writeState(JJ, ZJ) {
        this.reserve(CJ);
        const cJ = this.view,
          eJ = this.length;
        cJ.setUint8(eJ, FJ), cJ.setUint32(eJ + 1, this.timeUnits(JJ), !0), cJ.setUint16(eJ + 5, EJ(ZJ.backingWidth), !0), cJ.setUint16(eJ + 7, EJ(ZJ.backingHeight), !0), cJ.setUint16(eJ + 9, EJ(ZJ.cssWidth), !0), cJ.setUint16(eJ + 11, EJ(ZJ.cssHeight), !0), cJ.setUint16(eJ + 13, EJ(100 * ZJ.devicePixelRatio), !0), cJ.setUint8(eJ + 15, AJ.indexOf(ZJ.renderer)), cJ.setUint16(eJ + 16, null === ZJ.pingMs ? wJ : EJ(Math.min(ZJ.pingMs, wJ - 1)), !0), cJ.setUint8(eJ + 18, (ZJ.hidden ? 1 : 0) | (7 & ZJ.qualityLevel) << 1), this.length += CJ
      }
      writeEvent(JJ, ZJ) {
        this.reserve(tJ);
        const cJ = this.length;
        this.view.setUint8(cJ, iJ), this.view.setUint32(cJ + 1, this.timeUnits(JJ), !0), this.view.setUint8(cJ + 5, bJ.indexOf(ZJ)), this.length += tJ
      }
      writeActions(JJ, ZJ) {
        this.reserve(gJ);
        const cJ = this.length;
        this.view.setUint8(cJ, hJ), this.view.setUint32(cJ + 1, this.timeUnits(JJ), !0), this.view.setUint16(cJ + 5, ZJ, !0), this.length += gJ
      }
      writeKey(JJ, ZJ, cJ, eJ, sJ) {
        this.reserve(pJ);
        const nJ = this.length;
        this.view.setUint8(nJ, SJ), this.view.setUint32(nJ + 1, this.timeUnits(JJ), !0), this.view.setUint8(nJ + 5, ZJ), this.view.setUint8(nJ + 6, (cJ ? qJ : 0) | (eJ ? jJ : 0) | (sJ ? IJ : 0)), this.length += pJ
      }
      takeChunk(JJ) {
        const ZJ = this.buffer.slice(0, this.length);
        return this.startChunk(JJ), ZJ
      }
      startChunk(JJ) {
        this.baseEpochMs = JJ, this.view.setUint32(0, sJ, !0), this.view.setUint8(4, nJ), this.view.setFloat64(5, JJ, !0), this.length = PJ
      }
      timeUnits(JJ) {
        return Math.max(0, Math.round((JJ - this.baseEpochMs) * LJ))
      }
      reserve(JJ) {
        if (this.length + JJ <= this.buffer.byteLength) return;
        const ZJ = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(ZJ).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = ZJ, this.view = new DataView(ZJ)
      }
    }

    function aJ(JJ) {
      const ZJ = new DataView(JJ),
        cJ = JJ.byteLength < PJ ? 0 : ZJ.getUint8(4);
      if (cJ < WJ || cJ > nJ || ZJ.getUint32(0, !0) !== sJ) throw new Error(`Not a version ${WJ}-${nJ} replay telemetry chunk`);
      const EJ = ZJ.getFloat64(5, !0),
        HJ = {
          baseEpochMs: EJ,
          inputRecorded: cJ >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        aJ = JJ => EJ + ZJ.getUint32(JJ, !0) / LJ;
      let vJ = PJ;
      for (; vJ < JJ.byteLength;) {
        const JJ = ZJ.getUint8(vJ);
        if (JJ === xJ) HJ.frames.push({
          atMs: aJ(vJ + 1),
          cpuFrameMs: ZJ.getUint16(vJ + 5, !0) / 100
        }), vJ += RJ;
        else if (JJ === FJ) {
          var zJ;
          const JJ = ZJ.getUint16(vJ + 16, !0),
            cJ = ZJ.getUint8(vJ + 18);
          HJ.states.push({
            atMs: aJ(vJ + 1),
            backingWidth: ZJ.getUint16(vJ + 5, !0),
            backingHeight: ZJ.getUint16(vJ + 7, !0),
            cssWidth: ZJ.getUint16(vJ + 9, !0),
            cssHeight: ZJ.getUint16(vJ + 11, !0),
            devicePixelRatio: ZJ.getUint16(vJ + 13, !0) / 100,
            renderer: null !== (zJ = AJ[ZJ.getUint8(vJ + 15)]) && void 0 !== zJ ? zJ : "unknown",
            pingMs: JJ === wJ ? null : JJ,
            hidden: 1 === (1 & cJ),
            qualityLevel: cJ >> 1 & 7
          }), vJ += CJ
        } else if (JJ === iJ) {
          var QJ;
          HJ.events.push({
            atMs: aJ(vJ + 1),
            event: null !== (QJ = bJ[ZJ.getUint8(vJ + 5)]) && void 0 !== QJ ? QJ : "none"
          }), vJ += tJ
        } else if (JJ === hJ && HJ.inputRecorded) HJ.actions.push({
          atMs: aJ(vJ + 1),
          bits: ZJ.getUint16(vJ + 5, !0)
        }), vJ += gJ;
        else {
          if (JJ !== SJ || !HJ.inputRecorded) throw new Error(`Unknown replay telemetry record type ${JJ} at byte ${vJ}`);
          {
            var VJ;
            const JJ = ZJ.getUint8(vJ + 6);
            HJ.keys.push({
              atMs: aJ(vJ + 1),
              code: null !== (VJ = eJ.d[ZJ.getUint8(vJ + 5)]) && void 0 !== VJ ? VJ : eJ.d[0],
              down: 0 !== (JJ & qJ),
              bound: 0 !== (JJ & jJ),
              inPlay: 0 !== (JJ & IJ)
            }), vJ += pJ
          }
        }
      }
      return HJ
    }
  },
  37563: JJ => {
    JJ.exports = function(JJ, ZJ, cJ, eJ) {
      var sJ = self || window;
      try {
        try {
          var nJ;
          try {
            nJ = new sJ.Blob([JJ])
          } catch (FJ) {
            (nJ = new(sJ.BlobBuilder || sJ.WebKitBlobBuilder || sJ.MozBlobBuilder || sJ.MSBlobBuilder)).append(JJ), nJ = nJ.getBlob()
          }
          var WJ = sJ.URL || sJ.webkitURL,
            PJ = WJ.createObjectURL(nJ),
            xJ = new sJ[ZJ](PJ, cJ);
          return WJ.revokeObjectURL(PJ), xJ
        } catch (FJ) {
          return new sJ[ZJ]("data:application/javascript,".concat(encodeURIComponent(JJ)), cJ)
        }
      } catch (FJ) {
        if (!eJ) throw Error("Inline worker is not supported");
        return new sJ[ZJ](eJ, cJ)
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);