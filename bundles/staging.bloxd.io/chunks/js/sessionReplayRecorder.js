export const id = 70;
export const ids = [70];
export const modules = {
  42886: (FF, cF, IF) => {
    function KF() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function sF(FF) {
      return FF instanceof Uint8Array && (!KF() || !Buffer.isBuffer(FF))
    }

    function AF(FF) {
      return FF instanceof ArrayBuffer
    }

    function uF(FF) {
      return !!KF() && Buffer.isBuffer(FF)
    }
    var iF = IF(42892).e,
      bF = IF(42896).e,
      oF = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    cF.c = function(FF) {
      if (!sF(FF) && !AF(FF) && !uF(FF)) throw new TypeError(oF);
      var cF = !1,
        IF = !1;
      sF(FF) ? cF = !0 : AF(FF) && (IF = !0, FF = new Uint8Array(FF));
      var KF, iF, rF, GF = new bF(FF),
        kF = GF.maxCompressedLength();
      if (cF ? (KF = new Uint8Array(kF), rF = GF.compressToBuffer(KF)) : IF ? (KF = new ArrayBuffer(kF), iF = new Uint8Array(KF), rF = GF.compressToBuffer(iF)) : (KF = Buffer.alloc(kF), rF = GF.compressToBuffer(KF)), !KF.slice) {
        var QF = new Uint8Array(Array.prototype.slice.call(KF, 0, rF));
        if (cF) return QF;
        if (IF) return QF.buffer;
        throw new Error("Not implemented")
      }
      return KF.slice(0, rF)
    }
  },
  42896: (FF, cF) => {
    var IF = new Array(15);

    function KF(FF, cF) {
      return 506832829 * FF >>> cF
    }

    function sF(FF, cF) {
      return FF[cF] + (FF[cF + 1] << 8) + (FF[cF + 2] << 16) + (FF[cF + 3] << 24)
    }

    function AF(FF, cF, IF) {
      return FF[cF] === FF[IF] && FF[cF + 1] === FF[IF + 1] && FF[cF + 2] === FF[IF + 2] && FF[cF + 3] === FF[IF + 3]
    }

    function uF(FF, cF, IF, KF, sF) {
      return IF <= 60 ? (KF[sF] = IF - 1 << 2, sF += 1) : IF < 256 ? (KF[sF] = 240, KF[sF + 1] = IF - 1, sF += 2) : (KF[sF] = 244, KF[sF + 1] = IF - 1 & 255, KF[sF + 2] = IF - 1 >>> 8, sF += 3),
        function(FF, cF, IF, KF, sF) {
          var AF;
          for (AF = 0; AF < sF; AF++) IF[KF + AF] = FF[cF + AF]
        }(FF, cF, KF, sF, IF), sF + IF
    }

    function iF(FF, cF, IF, KF) {
      return KF < 12 && IF < 2048 ? (FF[cF] = 1 + (KF - 4 << 2) + (IF >>> 8 << 5), FF[cF + 1] = 255 & IF, cF + 2) : (FF[cF] = 2 + (KF - 1 << 2), FF[cF + 1] = 255 & IF, FF[cF + 2] = IF >>> 8, cF + 3)
    }

    function bF(FF, cF, IF, KF) {
      for (; KF >= 68;) cF = iF(FF, cF, IF, 64), KF -= 64;
      return KF > 64 && (cF = iF(FF, cF, IF, 60), KF -= 60), iF(FF, cF, IF, KF)
    }

    function oF(FF, cF, iF, oF, rF) {
      for (var GF = 1; 1 << GF <= iF && GF <= 14;) GF += 1;
      var kF = 32 - (GF -= 1);
      "undefined" === typeof IF[GF] && (IF[GF] = new Uint16Array(1 << GF));
      var QF, YF = IF[GF];
      for (QF = 0; QF < YF.length; QF++) YF[QF] = 0;
      var zF, BF, JF, SF, VF, tF, RF, pF, fF, MF, eF = cF + iF,
        DF = cF,
        LF = cF,
        CF = !0;
      if (iF >= 15)
        for (zF = eF - 15, JF = KF(sF(FF, cF += 1), kF); CF;) {
          tF = 32, SF = cF;
          do {
            if (BF = JF, RF = tF >>> 5, tF += 1, SF = (cF = SF) + RF, cF > zF) {
              CF = !1;
              break
            }
            JF = KF(sF(FF, SF), kF), VF = DF + YF[BF], YF[BF] = cF - DF
          } while (!AF(FF, cF, VF));
          if (!CF) break;
          rF = uF(FF, LF, cF - LF, oF, rF);
          do {
            for (pF = cF, fF = 4; cF + fF < eF && FF[cF + fF] === FF[VF + fF];) fF += 1;
            if (cF += fF, rF = bF(oF, rF, pF - VF, fF), LF = cF, cF >= zF) {
              CF = !1;
              break
            }
            YF[KF(sF(FF, cF - 1), kF)] = cF - 1 - DF, VF = DF + YF[MF = KF(sF(FF, cF), kF)], YF[MF] = cF - DF
          } while (AF(FF, cF, VF));
          if (!CF) break;
          JF = KF(sF(FF, cF += 1), kF)
        }
      return LF < eF && (rF = uF(FF, LF, eF - LF, oF, rF)), rF
    }

    function rF(FF) {
      this.array = FF
    }
    rF.prototype.maxCompressedLength = function() {
      var FF = this.array.length;
      return 32 + FF + Math.floor(FF / 6)
    }, rF.prototype.compressToBuffer = function(FF) {
      var cF, IF = this.array,
        KF = IF.length,
        sF = 0,
        AF = 0;
      for (AF = function(FF, cF, IF) {
          do {
            cF[IF] = 127 & FF, (FF >>>= 7) > 0 && (cF[IF] += 128), IF += 1
          } while (FF > 0);
          return IF
        }(KF, FF, AF); sF < KF;) AF = oF(IF, sF, cF = Math.min(KF - sF, 65536), FF, AF), sF += cF;
      return AF
    }, cF.e = rF
  },
  42892: (FF, cF) => {
    var IF = [0, 255, 65535, 16777215, 4294967295];

    function KF(FF, cF, IF, KF, sF) {
      var AF;
      for (AF = 0; AF < sF; AF++) IF[KF + AF] = FF[cF + AF]
    }

    function sF(FF, cF, IF, KF) {
      var sF;
      for (sF = 0; sF < KF; sF++) FF[cF + sF] = FF[cF - IF + sF]
    }

    function AF(FF) {
      this.array = FF, this.pos = 0
    }
    AF.prototype.readUncompressedLength = function() {
      for (var FF, cF, IF = 0, KF = 0; KF < 32 && this.pos < this.array.length;) {
        if (FF = this.array[this.pos], this.pos += 1, (cF = 127 & FF) << KF >>> KF !== cF) return -1;
        if (IF |= cF << KF, FF < 128) return IF;
        KF += 7
      }
      return -1
    }, AF.prototype.uncompressToBuffer = function(FF) {
      for (var cF, AF, uF, iF, bF = this.array, oF = bF.length, rF = this.pos, GF = 0; rF < bF.length;)
        if (cF = bF[rF], rF += 1, 0 === (3 & cF)) {
          if ((AF = 1 + (cF >>> 2)) > 60) {
            if (rF + 3 >= oF) return !1;
            uF = AF - 60, AF = 1 + ((AF = bF[rF] + (bF[rF + 1] << 8) + (bF[rF + 2] << 16) + (bF[rF + 3] << 24)) & IF[uF]), rF += uF
          }
          if (rF + AF > oF) return !1;
          KF(bF, rF, FF, GF, AF), rF += AF, GF += AF
        } else {
          switch (3 & cF) {
            case 1:
              AF = 4 + (cF >>> 2 & 7), iF = bF[rF] + (cF >>> 5 << 8), rF += 1;
              break;
            case 2:
              if (rF + 1 >= oF) return !1;
              AF = 1 + (cF >>> 2), iF = bF[rF] + (bF[rF + 1] << 8), rF += 2;
              break;
            case 3:
              if (rF + 3 >= oF) return !1;
              AF = 1 + (cF >>> 2), iF = bF[rF] + (bF[rF + 1] << 8) + (bF[rF + 2] << 16) + (bF[rF + 3] << 24), rF += 4
          }
          if (0 === iF || iF > GF) return !1;
          sF(FF, GF, iF, AF), GF += AF
        } return !0
    }, cF.e = AF
  },
  42873: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      SessionReplayRecorder: () => KI
    });
    const KF = {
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
      sF = {
        ...KF,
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
      AF = {
        desktop: KF,
        mobile: sF,
        tablet: sF
      };
    var uF = IF(4374),
      iF = IF(4401),
      bF = IF(34),
      oF = IF(36437);
    const rF = [2, 4, 9, 3],
      GF = uF.h,
      kF = [GF.MouseInteraction, GF.MouseMove, GF.TouchMove],
      QF = [GF.MouseMove, GF.MouseInteraction, GF.Scroll, GF.ViewportResize, GF.Input, GF.TouchMove, GF.MediaInteraction, GF.Drag],
      YF = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function zF(FF) {
      if ("object" !== typeof FF || null === FF || Array.isArray(FF)) return !1;
      const cF = FF.timestamp;
      return "number" === typeof cF && cF > 0 && cF <= 864e13
    }

    function BF(FF) {
      var cF;
      return FF.type === uF.e.IncrementalSnapshot ? null === (cF = FF.data) || void 0 === cF ? void 0 : cF.source : void 0
    }
    class JF {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(FF) {
        this.eventCount++;
        const cF = BF(FF);
        this.timestamps.push(FF.timestamp), this.active.push(function(FF) {
          var cF;
          return QF.includes(BF(FF)) || FF.type === uF.e.Custom && (null === (cF = FF.data) || void 0 === cF ? void 0 : cF.tag) === uF.q.active
        }(FF));
        const IF = function(FF) {
          var cF;
          const IF = FF.data;
          if (FF.type === uF.e.Custom && "$json_ld" === (null === IF || void 0 === IF ? void 0 : IF.tag)) return;
          const KF = "string" === typeof(null === IF || void 0 === IF ? void 0 : IF.href) ? IF.href.trim() : void 0,
            sF = "string" === typeof(null === IF || void 0 === IF || null === (cF = IF.payload) || void 0 === cF ? void 0 : cF.href) ? IF.payload.href.trim() : void 0;
          return KF || sF || void 0
        }(FF);
        IF && this.addUrl(IF), cF === GF.MouseInteraction && rF.includes(FF.data.type) && this.clickCount++, cF === GF.Input && this.keypressCount++, kF.includes(cF) && this.mouseActivityCount++;
        const KF = FF.data;
        if (FF.type === uF.e.Plugin && "rrweb/console@1" === (null === KF || void 0 === KF ? void 0 : KF.plugin)) {
          var sF;
          const FF = YF.get(null === (sF = KF.payload) || void 0 === sF ? void 0 : sF.level);
          "warn" === FF ? this.consoleWarnCount++ : "error" === FF ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(FF) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: FF,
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
      addUrl(FF) {
        const cF = FF.slice(0, oF.g);
        this.firstUrl ??= cF, this.urls.size < oF.f && !this.urls.has(cF) && this.urlsLength + cF.length <= oF.e && (this.urls.add(cF), this.urlsLength += cF.length)
      }
      activeMs() {
        var FF;
        const cF = this.timestamps.map(((FF, cF) => cF)).sort(((FF, cF) => this.timestamps[FF] - this.timestamps[cF]));
        let IF = 0,
          KF = null,
          sF = 0;
        for (const uF of cF) {
          const FF = this.timestamps[uF],
            cF = this.active[uF],
            iF = !KF || cF && !KF.isActive || KF.isActive && sF + 5e3 < FF;
          var AF;
          if (sF = cF ? FF : sF, iF) null !== (AF = KF) && void 0 !== AF && AF.isActive && (IF += Math.max(1, KF.end - KF.start)), KF = {
            start: FF,
            end: FF,
            isActive: cF
          };
          else KF.end = FF
        }
        return null !== (FF = KF) && void 0 !== FF && FF.isActive && (IF += Math.max(1, KF.end - KF.start)), Math.floor(IF)
      }
    }
    const SF = oF.c / 3;
    class VF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = FF, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new JF, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get dG() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(FF) {
        const cF = FF.events.filter(zF),
          IF = cF.map((cF => JSON.stringify([FF.windowId, cF]) + "\n"));
        if (0 === IF.length) return [];
        const KF = [],
          sF = IF.reduce(((FF, cF) => FF + cF.length), 0);
        !this.dG && this.chars + sF > this.chunkChars && KF.push(this.finish());
        let AF = !1;
        return cF.forEach(((FF, cF) => {
          const sF = IF[cF];
          !this.dG && this.chars + sF.length > this.chunkChars && (KF.push(this.finish()), AF = !1), AF || (this.counter.addMessage(), AF = !0), this.counter.addEvent(FF), this.lines.push(sF), this.chars += sF.length, this.startMs = Math.min(this.startMs, FF.timestamp), this.endMs = Math.max(this.endMs, FF.timestamp), this.holdsSnapshot ||= FF.type === uF.e.FullSnapshot || FF.type === uF.e.Meta
        })), KF.filter((FF => null !== FF))
      }
      finish() {
        if (this.dG) return null;
        const {
          startMs: FF,
          endMs: cF,
          counter: IF,
          holdsSnapshot: KF,
          chunkIndex: sF,
          tailedChars: AF
        } = this, uF = {
          text: this.lines.join(""),
          startMs: FF,
          endMs: cF,
          counter: IF,
          holdsSnapshot: KF,
          chunkIndex: sF,
          tailedChars: AF
        };
        return this.reset(), uF
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > SF) return null;
        const FF = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, FF
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new JF, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function tF(FF) {
      let {
        text: cF
      } = FF;
      return cF.length <= SF
    }

    function RF(FF) {
      const {
        text: cF,
        startMs: IF,
        endMs: KF,
        counter: sF,
        chunkIndex: AF,
        tailedChars: uF
      } = FF;
      return uF !== cF.length && tF(FF) ? {
        chunkIndex: AF,
        fromChar: uF,
        text: cF.slice(uF),
        startMs: IF,
        endMs: KF,
        summary: sF.finish(0)
      } : null
    }

    function pF(FF, cF) {
      let {
        startMs: IF,
        endMs: KF,
        counter: sF,
        holdsSnapshot: AF
      } = FF, {
        bytes: uF,
        inflatedBytes: iF
      } = cF;
      return uF.byteLength > oF.b || iF > oF.c ? (console.warn(`Session replay: dropped a ${iF}-byte page recording chunk, over the size limits`), null) : {
        bytes: uF,
        startMs: IF,
        endMs: KF,
        summary: sF.finish(iF),
        holdsSnapshot: AF
      }
    }
    var fF = IF(42880);
    class MF {
      constructor(FF, cF, IF, KF, sF) {
        this.uploader = FF, this.timing = cF, this.journal = IF, this.packer = KF, this.exit = sF, this.writer = new VF, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(FF) {
        this.pack(this.writer.add(FF)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const cF = this.journal;
        null === cF || null !== this.tailTimer || this.writer.dG || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const FF = this.writer.takeTail();
          null !== FF && cF.domTail(FF)
        }), 3e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const FF = this.writer.finish();
        this.pack(null === FF ? [] : [FF])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.dG) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const FF = this.packing[this.packing.length - 1];
        return void 0 !== FF ? new Promise((cF => {
          const IF = FF.onQueued;
          FF.onQueued = () => {
            null === IF || void 0 === IF || IF(), cF()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(FF) {
        const cF = FF.filter((FF => {
            const cF = function(FF) {
              let {
                text: cF
              } = FF;
              return cF.length <= oF.c || (console.warn(`Session replay: dropped a page recording chunk of ${cF.length} characters, over the size limits`), !1)
            }(FF);
            var IF;
            cF || (null === (IF = this.journal) || void 0 === IF || IF.domTailDropped(FF.chunkIndex));
            return cF
          })),
          IF = this.journalWorks() && cF.every((FF => tF(FF))) && this.packing.every((FF => FF.journalled));
        if (this.timing.packsNow(IF)) {
          for (const FF of cF) this.packing.push({
            text: FF,
            packed: null,
            journalled: this.tailHolds(FF)
          });
          for (const FF of [...this.packing]) this.packHere(FF);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const KF of cF) {
          const FF = null === this.journal ? null : RF(KF);
          null !== FF && this.journal.domTail(FF);
          const cF = {
            text: KF,
            packed: null,
            journalled: this.tailHolds(KF)
          };
          this.packing.push(cF), this.packer.pack(KF.text).then((FF => {
            cF.packed = FF, this.queuePacked()
          }), (() => {
            this.packHere(cF), this.queuePacked()
          }))
        }
      }
      packHere(FF) {
        const cF = this.packing.indexOf(FF);
        if (!(cF < 0)) try {
          FF.packed ??= (0, fF.d)(FF.text.text)
        } catch (sF) {
          var IF, KF;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", sF), this.packing.splice(cF, 1), null === (IF = this.journal) || void 0 === IF || IF.domTailDropped(FF.text.chunkIndex), null === (KF = FF.onQueued) || void 0 === KF || KF.call(FF)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(FF) {
        return this.journalWorks() && tF(FF)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: FF,
            packed: cF,
            onQueued: IF
          } = this.packing.shift();
          this.enqueue(FF.chunkIndex, pF(FF, cF)), null === IF || void 0 === IF || IF()
        }
      }
      enqueue(FF, cF) {
        var IF, KF;
        if (null === cF) return void(null === (KF = this.journal) || void 0 === KF || KF.domTailDropped(FF));
        const {
          startMs: sF,
          endMs: AF,
          summary: uF,
          holdsSnapshot: iF
        } = cF, bF = cF.bytes.buffer, oF = {
          startMs: sF,
          endMs: AF,
          byteLength: bF.byteLength,
          summary: uF
        }, rF = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: bF,
          meta: {
            type: "dom",
            chunk: oF
          },
          dropLast: iF
        };
        if (null !== (IF = this.exit) && void 0 !== IF && IF.takes(bF.byteLength)) return void this.exit.send(rF, FF);
        const GF = this.uploader.enqueue(rF);
        var kF, QF;
        null === GF ? null === (kF = this.journal) || void 0 === kF || kF.domTailDropped(FF) : null === (QF = this.journal) || void 0 === QF || QF.domQueued(GF, bF, oF, FF)
      }
    }
    var eF = IF(42903),
      DF = IF(42919),
      LF = IF(5021),
      CF = IF(42909),
      xF = IF(8326),
      aF = IF(42915),
      qF = IF(42927),
      PF = IF(42932),
      TF = IF(42935);

    function dF() {
      return (0, aF.b)().manifestUrl
    }
    const XF = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class yF {
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = cF, this.sendEnabled = IF, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...XF,
          ...KF
        };
        const sF = Math.round((0, CF.d)());
        this.manifest = {
          recordingId: FF,
          startedAtMs: sF,
          endedAtMs: sF,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(FF, cF, IF) {
        const KF = {
            sequence: FF,
            ...cF,
            startMs: Math.round(cF.startMs),
            endMs: Math.round(cF.endMs),
            ...null === IF ? {} : {
              parts: IF
            }
          },
          sF = this.manifest.videoSegments.findIndex((cF => cF.sequence === FF)); - 1 === sF ? this.manifest.videoSegments.push(KF) : this.manifest.videoSegments[sF] = KF, this.sendSoon()
      }
      setStill(FF, cF) {
        var IF, KF;
        FF > (null !== (IF = null === (KF = this.manifest.still) || void 0 === KF ? void 0 : KF.atMs) && void 0 !== IF ? IF : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(FF),
          sequence: cF
        }, this.sendSoon())
      }
      addTelemetrySegment(FF, cF, IF) {
        this.manifest.telemetrySegments.push({
          sequence: FF,
          startMs: Math.round(cF),
          endMs: Math.round(IF)
        }), this.sendSoon()
      }
      addDomSegment(FF) {
        this.pendingDom.add(FF), this.sendSoon(2e3)
      }
      addCreatorGrant(FF, cF) {
        this.creatorGrants.set(FF, cF)
      }
      gameJoined(FF) {
        this.gameLeft(), this.manifest.games.push({
          ...FF,
          joinedAtMs: Math.round((0, CF.d)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(FF) {
        const cF = this.manifest.games.at(-1);
        return !(!cF || (null === FF ? null !== cF.leftAtMs : cF.gameNameWithVariation !== FF)) && (cF.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(FF) {
        const cF = this.manifest.games.at(-1);
        cF && null === cF.leftAtMs && (cF[FF] = !0)
      }
      updateCurrentStay(FF) {
        var cF, IF, KF;
        const sF = this.manifest.games.at(-1);
        if (!sF || null !== sF.leftAtMs) return !1;
        const AF = (0, xF.o)(sF.furthestStep, FF.furthestStep),
          uF = Math.max(null !== (cF = sF.unboundKeyPresses) && void 0 !== cF ? cF : 0, null !== (IF = FF.unboundKeyPresses) && void 0 !== IF ? IF : 0);
        return (AF !== sF.furthestStep || uF !== (null !== (KF = sF.unboundKeyPresses) && void 0 !== KF ? KF : 0)) && (void 0 !== AF && (sF.furthestStep = AF), uF > 0 && (sF.unboundKeyPresses = uF), !0)
      }
      gameLeft() {
        const FF = this.manifest.games.at(-1);
        FF && null === FF.leftAtMs && (FF.leftAtMs = Math.round((0, CF.d)()))
      }
      sendSoon() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(FF, (() => []))
      }
      sendShortly(FF) {
        this.schedule(1e3, FF)
      }
      send() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var cF;
        if (this.sending) return void(this.queuedSend = lF(null !== (cF = this.queuedSend) && void 0 !== cF ? cF : [], FF));
        const IF = this.prepareSend(FF);
        null !== IF && (this.sending = !0, this.postInTurn(IF).then((FF => {
          this.sending = !1, this.retries = "retryLater" === FF ? this.retries + 1 : 0;
          const cF = this.queuedSend;
          null !== cF ? (this.queuedSend = null, this.send(cF)) : "retryLater" === FF && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: IF
          }
          of null !== (cF = this.prepareSend(FF)) && void 0 !== cF ? cF : []) {
          var cF;
          qF.g.sendBeacon(dF(), JSON.stringify(IF)) || (0, PF.d)(dF(), IF)
        }
      }
      async postInTurn(FF) {
        for (const {
            request: cF,
            items: IF
          }
          of FF) {
          const FF = await (0, PF.d)(dF(), cF);
          if ("retryLater" === FF) return FF;
          for (const cF of IF) cF.ack("uploaded" === FF);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(FF, cF) {
        const IF = Date.now() + FF;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= IF) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const KF = setTimeout((() => {
          this.send(cF())
        }), FF);
        this.sendTimer = {
          timer: KF,
          dueMs: IF
        }
      }
      prepareSend(FF) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, CF.d)());
        const cF = this.pendingItems(FF);
        return this.options.onSend({
          ...this.manifest,
          games: cF.flatMap((FF => "games" === FF.list ? [FF.value] : []))
        }), (0, TF.e)(this.requestBase(this.manifest.endedAtMs), cF)
      }
      requestBase(FF) {
        const {
          recordingId: cF,
          startedAtMs: IF,
          still: KF
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: cF,
            startedAtMs: IF,
            endedAtMs: FF,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === KF ? {} : {
              still: KF
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(FF) {
        const cF = [];
        for (const KF of this.creatorGrants.values()) this.ackedGrants.has(KF) || cF.push({
          list: "creatorGrants",
          value: KF,
          ack: () => {
            this.ackedGrants.add(KF)
          }
        });
        for (const KF of this.manifest.games) {
          const FF = JSON.stringify(KF);
          this.ackedGames.get(KF) !== FF && cF.push({
            list: "games",
            value: {
              ...KF
            },
            ack: () => {
              this.ackedGames.set(KF, FF)
            }
          })
        }
        for (const KF of this.manifest.videoSegments) this.ackedVideo.get(KF.sequence) !== KF && cF.push({
          list: "videoSegments",
          value: KF,
          ack: FF => {
            this.ackedVideo.set(KF.sequence, KF), FF && this.options.onListed({
              list: "videoSegments",
              value: KF
            })
          }
        });
        const IF = new Set;
        for (const KF of this.manifest.telemetrySegments) IF.add(KF.sequence), this.ackedTelemetry.has(KF) || cF.push({
          list: "telemetrySegments",
          value: KF,
          ack: FF => {
            this.ackedTelemetry.add(KF), FF && this.options.onListed({
              list: "telemetrySegments",
              value: KF
            })
          }
        });
        for (const KF of this.pendingDom) cF.push({
          list: "domSegments",
          value: KF,
          ack: FF => {
            this.pendingDom.delete(KF), FF && this.options.onListed({
              list: "domSegments",
              value: KF
            })
          }
        });
        for (const KF of lF([], FF)) IF.has(KF.sequence) || cF.push({
          list: "telemetrySegments",
          value: KF,
          ack: () => {}
        });
        return cF
      }
    }

    function lF(FF, cF) {
      const IF = [...FF];
      for (const KF of cF) IF.some((FF => FF.sequence === KF.sequence)) || IF.push({
        sequence: KF.sequence,
        startMs: Math.round(KF.startMs),
        endMs: Math.round(KF.endMs)
      });
      return IF
    }
    class HF {
      constructor(FF, cF, IF, KF) {
        this.manifest = FF, this.uploader = cF, this.journal = IF, this.leaving = KF
      }
      takes(FF) {
        return this.leaving() && FF <= DF.e
      }
      send(FF, cF) {
        var IF;
        const KF = this.uploader.takeSequence("dom"),
          {
            chunk: sF
          } = FF.meta;
        null === (IF = this.journal) || void 0 === IF || IF.domQueued(KF, FF.bytes, sF, cF);
        const AF = this.manifest.requestBase(Math.max(Math.round((0, CF.d)()), sF.endMs)),
          uF = {
            ...AF,
            manifest: {
              ...AF.manifest,
              domSegments: [{
                sequence: KF,
                ...sF
              }]
            },
            domChunks: [(0, LF.h)(new Uint8Array(FF.bytes))]
          };
        (0, PF.d)(dF(), uF).then((cF => {
          var IF;
          "uploaded" === cF ? null === (IF = this.journal) || void 0 === IF || IF.domSettled(KF) : this.uploader.enqueue({
            ...FF,
            sequence: KF
          })
        }))
      }
    }
    var OF = IF(4695),
      UF = IF(120),
      hF = IF(128),
      mF = IF(49),
      nF = IF(6055);
    const ZF = {
      logStats: !1
    };

    function jF(FF) {
      const cF = mF.g.getItem(FF);
      return "number" === typeof cF && Number.isFinite(cF) ? cF : null
    }

    function NF(FF, cF, IF, KF) {
      const sF = mF.g.getItem(FF);
      return sF === cF ? [(0, UF.getOperatingSystem)()] : sF === IF ? [] : KF
    }

    function wF(FF) {
      const cF = mF.g.getItem("replayGrab");
      return "stream" === cF ? [(0, OF.b)()] : "videoFrame" === cF || "bitmap" === cF ? [] : FF
    }
    var EF = IF(36433),
      gF = IF(1413),
      WF = IF(42943),
      vF = IF(42950);

    function Fc(FF) {
      return `replayJoiner/${FF}`
    }
    class cc {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qF.g;
        this.baseUrl = FF, this.keepalive = cF
      }
      postPart(FF, cF) {
        const IF = (0, WF.f)(FF, cF),
          KF = EF.p + (0, EF.v)(IF.size);
        return this.post(EF.j, IF, IF.size, KF, FF.sequence)
      }
      finish(FF) {
        const cF = JSON.stringify(FF);
        return this.post(EF.d, cF, (0, qF.h)(cF), 2 * EF.p, FF.sequence)
      }
      release(FF) {
        return !this.keepalive.isInFlight(Fc(FF.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${EF.o}`, JSON.stringify(FF))
      }
      async post(FF, cF, IF, KF, sF) {
        const AF = `${this.baseUrl}${FF}`,
          uF = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: cF,
            signal: (0, gF.A)(KF)
          },
          iF = IF <= qF.e ? await this.keepalive.fetch(AF, uF, IF, Fc(sF)) : await fetch(AF, uF);
        if (!iF.ok) throw new vF.d(`Part joiner ${FF} failed with ${iF.status}`, iF.status);
        return await iF.json()
      }
    }

    function Ic(FF) {
      return {
        releaseUrl: `${FF.url}${EF.o}`,
        token: FF.token,
        relay: {
          url: `${FF.url}${EF.k}`,
          maxBytes: EF.h
        }
      }
    }
    var Kc = IF(6069);

    function sc(FF) {
      return {
        ...FF,
        videoSegments: [],
        telemetrySegments: [],
        games: FF.games.map((FF => ({
          ...FF
        })))
      }
    }
    class Ac {
      constructor(FF, cF, IF, KF) {
        var sF;
        this.journal = FF, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: cF.recordingId,
          uploadToken: cF.uploadToken,
          expiresAtMs: cF.expiresAtMs,
          nextVideoSequence: 0,
          manifest: sc(IF),
          endpoints: KF,
          lateUploadUntilMs: cF.expiresAtMs + DF.i,
          ...void 0 === cF.partJoiner ? {} : {
            partJoiner: Ic(cF.partJoiner)
          }
        }, null === (sF = navigator.locks) || void 0 === sF || sF.request((0, Kc.x)(cF.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(FF) {
        this.record.manifest = sc(FF), this.putRecording()
      }
      videoQueued(FF, cF) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, cF + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), FF, cF)
      }
      videoPartLanded(FF, cF, IF) {
        this.landedVideo.set(FF, {
          segmentId: FF,
          ...cF
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: FF,
          ...cF
        }, IF)
      }
      telemetryQueued(FF, cF, IF, KF) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: FF,
          startMs: IF,
          endMs: KF,
          bytes: cF
        })
      }
      videoUploaded(FF) {
        this.journal.removeVideoChunks(this.record.recordingId, FF)
      }
      videoSettled(FF) {
        this.landedVideo.delete(FF), this.journal.removeVideo(this.record.recordingId, FF)
      }
      telemetryLanded(FF, cF, IF, KF) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: FF,
          startMs: IF,
          endMs: KF,
          bytes: cF,
          landed: !0
        })
      }
      telemetrySettled(FF) {
        this.journal.removeTelemetry(this.record.recordingId, FF)
      }
      domQueued(FF, cF, IF, KF) {
        var sF;
        this.record.nextDomSequence = Math.max(null !== (sF = this.record.nextDomSequence) && void 0 !== sF ? sF : 0, FF + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: FF,
          chunk: IF,
          bytes: cF
        }, KF)
      }
      domTail(FF) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...FF
        })
      }
      domTailDropped(FF) {
        this.journal.removeDomTail(this.record.recordingId, FF)
      }
      domLanded(FF, cF) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: FF,
          chunk: cF,
          bytes: null
        })
      }
      domSettled(FF) {
        this.journal.removeDom(this.record.recordingId, FF)
      }
      setMarker() {
        mF.g.setItem(Kc.q, !0)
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
    class uc {
      constructor(FF) {
        this.deps = FF, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(FF) {
        document.addEventListener("visibilitychange", (() => {
          const FF = document.hidden;
          this.deps.writeEvent(FF ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: FF
          }), FF ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: FF
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: FF
        }), window.addEventListener("pagehide", (FF => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), FF.persisted || this.deps.releaseJoined()
        }), {
          signal: FF
        })
      }
      flushTelemetryOnExit() {
        const FF = performance.now();
        FF - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = FF)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((FF => {
          let {
            sequence: cF,
            meta: IF
          } = FF;
          return "telemetry" === IF.type ? [{
            sequence: cF,
            startMs: IF.startMs,
            endMs: IF.endMs
          }] : []
        }))
      }
    }
    var ic = IF(38730),
      bc = IF.n(ic);

    function oc() {
      return bc()('/*! For license information please see sessionReplayVideo.worker.82ba0ad4.worker.js.LICENSE.txt */\n(()=>{var FF={10:()=>{}},cF={};function IF(KF){var sF=cF[KF];if(void 0!==sF)return sF.exports;var AF=cF[KF]={exports:{}};return FF[KF](AF,AF.exports,IF),AF.exports}(()=>{var FF,cF=Object.getPrototypeOf?FF=>Object.getPrototypeOf(FF):FF=>FF.__proto__;IF.t=function(KF,sF){if(1&sF&&(KF=this(KF)),8&sF)return KF;if("object"===typeof KF&&KF){if(4&sF&&KF.__esModule)return KF;if(16&sF&&"function"===typeof KF.then)return KF}var AF=Object.create(null);IF.r(AF);var uF={};FF=FF||[null,cF({}),cF([]),cF(cF)];for(var iF=2&sF&&KF;"object"==typeof iF&&!~FF.indexOf(iF);iF=cF(iF))Object.getOwnPropertyNames(iF).forEach((FF=>uF[FF]=()=>KF[FF]));return uF.default=()=>KF,IF.d(AF,uF),AF}})(),IF.d=(FF,cF)=>{for(var KF in cF)IF.o(cF,KF)&&!IF.o(FF,KF)&&Object.defineProperty(FF,KF,{enumerable:!0,get:cF[KF]})},IF.o=(FF,cF)=>Object.prototype.hasOwnProperty.call(FF,cF),IF.r=FF=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(FF,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(FF,"__esModule",{value:!0})};const KF="bloxdSessionReplayTails";const sF=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function AF(FF){return new Promise(((cF,IF)=>{FF.onsuccess=()=>{cF(FF.result)},FF.onerror=()=>{IF(FF.error)}}))}function uF(FF){return new Promise(((cF,IF)=>{FF.oncomplete=()=>{cF()},FF.onerror=()=>{IF(FF.error)},FF.onabort=()=>{var cF;IF(null!==(cF=FF.error)&&void 0!==cF?cF:new Error("IndexedDB transaction aborted"))}}))}function iF(FF){return IDBKeyRange.bound([FF],[FF,[]])}function bF(FF,cF){return IDBKeyRange.bound([FF,cF],[FF,cF,[]])}class oF{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(FF){this.write(["recordings"],(cF=>{cF.objectStore("recordings").put(FF)}))}putVideoSequence(FF,cF,IF){this.write(["recordings","videoSequences"],(KF=>{KF.objectStore("recordings").put(FF),KF.objectStore("videoSequences").put({recordingId:FF.recordingId,segmentId:cF,sequence:IF})}))}appendVideo(FF,cF){this.write(["videoHeaders","videoChunks"],(IF=>{IF.objectStore("videoHeaders").put(FF);const KF=IF.objectStore("videoChunks");for(const FF of cF)KF.put(FF)}))}putVideoProgress(FF,cF){this.write(["videoProgress","videoChunks"],(IF=>{if(IF.objectStore("videoProgress").put(FF),cF>0){const{recordingId:KF,segmentId:sF}=FF;IF.objectStore("videoChunks").delete(IDBKeyRange.bound([KF,sF,0],[KF,sF,cF],!1,!0))}}))}removeVideoChunks(FF,cF){this.write(["videoChunks"],(IF=>{IF.objectStore("videoChunks").delete(bF(FF,cF))}))}removeVideo(FF,cF){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(IF=>{IF.objectStore("videoHeaders").delete([FF,cF]),IF.objectStore("videoChunks").delete(bF(FF,cF)),IF.objectStore("videoSequences").delete([FF,cF]),IF.objectStore("videoProgress").delete([FF,cF])}))}putTelemetry(FF){this.write(["telemetry"],(cF=>{cF.objectStore("telemetry").put(FF)}))}removeTelemetry(FF,cF){this.write(["telemetry"],(IF=>{IF.objectStore("telemetry").delete([FF,cF])}))}putDom(FF){this.write(["dom"],(cF=>{cF.objectStore("dom").put(FF)}))}queueDom(FF,cF,IF){this.write(["recordings","dom","domTail"],(KF=>{KF.objectStore("recordings").put(FF),KF.objectStore("dom").put(cF),KF.objectStore("domTail").delete(bF(cF.recordingId,IF))}),(KF=>{console.warn(`Session replay couldn\'t journal page recording chunk ${cF.sequence}; a closing tab may lose it.`,KF),this.write(["recordings","domTail"],(KF=>{KF.objectStore("recordings").put(FF),KF.objectStore("domTail").delete(bF(cF.recordingId,IF))}))}))}putDomTail(FF){this.tailRecordings.add(FF.recordingId),this.write(["domTail"],(cF=>{cF.objectStore("domTail").put(FF)}))}removeDomTail(FF,cF){this.write(["domTail"],(IF=>{IF.objectStore("domTail").delete(bF(FF,cF))}))}removeDom(FF,cF){this.write(["dom"],(IF=>{IF.objectStore("dom").delete([FF,cF])}))}async listRecordings(){const FF=await this.open();return await AF(FF.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(FF){const cF=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),IF=iF(FF.recordingId),KF=FF=>AF(cF.objectStore(FF).getAll(IF)),[sF,uF,bF,oF,rF,GF,kF]=await Promise.all([KF("videoHeaders"),KF("videoChunks"),KF("videoSequences"),KF("videoProgress"),KF("telemetry"),KF("dom"),KF("domTail")]);return{recording:FF,telemetry:rF,dom:GF,domTails:kF,video:sF.map((FF=>{var cF,IF,KF;return{header:FF,sequence:null!==(cF=null===(IF=bF.find((cF=>cF.segmentId===FF.segmentId)))||void 0===IF?void 0:IF.sequence)&&void 0!==cF?cF:null,progress:null!==(KF=oF.find((cF=>cF.segmentId===FF.segmentId)))&&void 0!==KF?KF:null,chunks:uF.filter((cF=>cF.segmentId===FF.segmentId))}}))}}async deleteRecording(FF){const cF=(await this.open()).transaction([...sF],"readwrite");cF.objectStore("recordings").delete(FF);for(const IF of sF.slice(1))cF.objectStore(IF).delete(iF(FF));await uF(cF)}async forgetSent(FF,cF){const IF=(await this.open()).transaction([...sF],"readwrite"),{recordingId:KF}=FF;IF.objectStore("recordings").put(FF);for(const sF of cF.videoSegmentIds)IF.objectStore("videoHeaders").delete([KF,sF]),IF.objectStore("videoChunks").delete(bF(KF,sF)),IF.objectStore("videoSequences").delete([KF,sF]),IF.objectStore("videoProgress").delete([KF,sF]);for(const sF of cF.telemetrySequences)IF.objectStore("telemetry").delete([KF,sF]);for(const sF of cF.domSequences)IF.objectStore("dom").delete([KF,sF]);for(const sF of cF.domTailChunks)IF.objectStore("domTail").delete(bF(KF,sF));await uF(IF)}write(FF,cF){let IF=arguments.length>2&&void 0!==arguments[2]?arguments[2]:FF=>{this.fail(FF)};if(this.failed)return;const KF=KF=>{try{var sF;const AF=KF.transaction(FF,"readwrite");cF(AF),null===(sF=AF.commit)||void 0===sF||sF.call(AF),uF(AF).catch(IF)}catch(AF){IF(AF)}};null===this.db?this.open().then(KF,(FF=>{this.fail(FF)})):KF(this.db)}fail(FF){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",FF),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const FF=FF=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",FF)};try{const cF=this.db.transaction(["domTail"],"readwrite");for(const FF of this.tailRecordings)cF.objectStore("domTail").delete(iF(FF));uF(cF).catch(FF)}catch(cF){FF(cF)}}open(){return this.opening??=new Promise(((FF,cF)=>{const IF=indexedDB.open(KF,4);IF.onupgradeneeded=FF=>{const cF=IF.result;FF.oldVersion<1&&(cF.createObjectStore("recordings",{keyPath:"recordingId"}),cF.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),cF.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),cF.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),cF.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),FF.oldVersion<2&&cF.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),FF.oldVersion<3&&cF.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),cF.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let sF=!1;IF.onblocked=()=>{sF=!0,cF(new Error("An older tab holds the upload journal at an earlier version"))},IF.onsuccess=()=>{sF?IF.result.close():(this.db=IF.result,this.db.onversionchange=()=>{var FF;this.dropTails(),null===(FF=this.db)||void 0===FF||FF.close(),this.db=null,this.opening=null},FF(IF.result))},IF.onerror=()=>{cF(IF.error)}})),this.opening}}const rF=.56,GF=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:rF},{fpsScale:.5,areaScale:rF},{fpsScale:1/3,areaScale:rF},{fpsScale:1/6,areaScale:rF},{fpsScale:0,areaScale:rF}];function kF(FF,cF){const{maxFps:IF,maxMacroblocks:KF}=FF;return{maxFps:Math.max(Math.min(2,IF),Math.round(IF*cF.fpsScale)),maxMacroblocks:Math.max(Math.min(510,KF),Math.floor(KF*cF.areaScale))}}class QF{constructor(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:GF.length-1;this.lowestLevel=FF,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return GF[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(FF){this.firstSampleMs??=FF.nowMs;const cF=null!==FF.pingMs&&FF.pingMs>300,IF=FF.nowMs-this.firstSampleMs>=3e4;IF&&(null!==FF.gameFps&&FF.gameFps<24||cF)?this.gameStrugglingSinceMs??=FF.nowMs:this.gameStrugglingSinceMs=null,IF&&FF.encoderBackpressureDrops>0?this.backpressureSinceMs??=FF.nowMs:this.backpressureSinceMs=null;const KF=null!==this.backpressureSinceMs&&FF.nowMs-this.backpressureSinceMs>=3e3,sF=KF||null!==this.gameStrugglingSinceMs&&FF.nowMs-this.gameStrugglingSinceMs>=1e4,AF=this.steppedDownForGameFps?45:24,uF=0===FF.encoderBackpressureDrops&&!cF&&(null===FF.gameFps||FF.gameFps>=AF);return sF?(this.healthySinceMs=null,this.level<this.lowestLevel&&FF.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=FF.nowMs,this.lastChangeReason=KF?"encoderBackpressure":cF?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):uF&&0!==this.level?(this.healthySinceMs??=FF.nowMs,FF.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=FF.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function YF(FF,cF){return FF.width===cF.width&&FF.height===cF.height}function zF(FF){return Math.max(2,2*Math.floor(FF/2))}function BF(FF){return Math.ceil(FF.width/16)*Math.ceil(FF.height/16)}function JF(FF,cF,IF){const KF=FF.bitrate*BF(cF)/FF.maxMacroblocks;return IF*Math.min(FF.bitrate,Math.max(FF.minBitrate,KF/IF))}class SF{constructor(FF){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/FF}setMaxFps(FF){const cF=1e3/FF;this.nextDueMs+=cF-this.intervalMs,this.intervalMs=cF}shouldKeep(FF){return!(FF<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=FF-this.nextDueMs>this.intervalMs?FF+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const VF=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],tF=["variable","constant"],RF=["realtime","quality"],pF=["quality","realtime"];class fF{constructor(){this.canvas=null,this.context=null}scale(FF,cF){if(FF.displayWidth===cF.width&&FF.displayHeight===cF.height)return FF;return this.contextFor(cF).drawImage(FF,0,0,cF.width,cF.height),new VideoFrame(this.canvas,{timestamp:FF.timestamp,alpha:"discard"})}contextFor(FF){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(FF.width,FF.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===FF.width&&this.canvas.height===FF.height||(this.canvas.width=FF.width,this.canvas.height=FF.height),this.context}}const MF=[...[.7,.6,.5,.42,.35].map((FF=>({width:640,quality:FF}))),{width:480,quality:.35},{width:360,quality:.35}],eF=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class DF{constructor(FF,cF){this.steps=FF,this.targetBytes=cF,this.index=0}get step(){return this.steps[this.index]}record(FF){FF>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):FF<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class LF{constructor(FF){this.post=FF,this.full=new DF(MF,28e3),this.small=new DF(eF,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(FF,cF){if(!(this.failed||this.encoding||FF.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=FF.timestamp;try{const IF=CF(FF,FF.displayWidth,FF.displayHeight,this.full.step.width),KF=CF(IF,IF.width,IF.height,this.small.step.width);this.encoding=!0,this.encode(IF,KF,cF).finally((()=>{this.encoding=!1}))}catch(IF){this.fail(IF)}}}async encode(FF,cF,IF){try{const[KF,sF]=await Promise.all([FF.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),cF.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(KF.size),this.small.record(sF.size);const AF=await KF.arrayBuffer(),uF=sF.size<=8192?await sF.arrayBuffer():null;this.post({type:"still",bytes:AF,small:uF,atMs:IF},null===uF?[AF]:[AF,uF])}catch(KF){this.fail(KF)}}fail(FF){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",FF)}}function CF(FF,cF,IF,KF){const sF=Math.min(KF,cF),AF=Math.max(1,Math.round(IF*sF/cF)),uF=new OffscreenCanvas(sF,AF),iF=uF.getContext("2d");if(null===iF)throw new Error("no 2D context");return iF.drawImage(FF,0,0,sF,AF),uF}let xF=Date.now()-performance.now();function aF(){const FF=performance.now(),cF=Date.now();return Math.abs(cF-(FF+xF))>20&&(xF=cF-FF),FF+xF}function qF(FF){if(!FF)throw new Error("Assertion failed.")}const PF=Math.PI/180,TF=(Math.PI,[1,0,0,0,1,0,0,0,1]),dF=FF=>{const cF=FF*PF,IF=Math.round(Math.cos(cF)),KF=Math.round(Math.sin(cF));return[IF,KF,0,-KF,IF,0,0,0,1]},XF=(FF,cF)=>[1,0,0,0,1,0,FF,cF,1],yF=(FF,cF)=>{const IF=new Array(9);for(let KF=0;KF<3;KF++)for(let sF=0;sF<3;sF++)IF[3*KF+sF]=FF[3*KF]*cF[sF]+FF[3*KF+1]*cF[3+sF]+FF[3*KF+2]*cF[6+sF];return IF},lF=FF=>FF&&FF[FF.length-1],HF=FF=>FF>=0&&FF<2**32,OF=FF=>{let cF=0;for(;0===FF.readBits(1)&&cF<32;)cF++;if(cF>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<cF)-1+FF.readBits(cF)},UF=FF=>{const cF=OF(FF);return 0===(1&cF)?-(cF>>1):cF+1>>1},hF=FF=>FF.constructor===Uint8Array?FF:ArrayBuffer.isView(FF)?new Uint8Array(FF.buffer,FF.byteOffset,FF.byteLength):new Uint8Array(FF),mF=FF=>FF.constructor===DataView?FF:ArrayBuffer.isView(FF)?new DataView(FF.buffer,FF.byteOffset,FF.byteLength):new DataView(FF),nF="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const cF=new Uint8Array(3*FF.length);let IF=0;for(let KF=0;KF<FF.length;KF++){let sF=FF.charCodeAt(KF);if(sF<128)cF[IF++]=sF;else if(sF<2048)cF[IF++]=192|sF>>6,cF[IF++]=128|63&sF;else if(sF<55296||sF>57343)cF[IF++]=224|sF>>12,cF[IF++]=128|sF>>6&63,cF[IF++]=128|63&sF;else{const AF=KF+1<FF.length?FF.charCodeAt(KF+1):0;sF<56320&&AF>=56320&&AF<=57343?(sF=65536+(sF-55296<<10)+(AF-56320),KF++,cF[IF++]=240|sF>>18,cF[IF++]=128|sF>>12&63,cF[IF++]=128|sF>>6&63,cF[IF++]=128|63&sF):(cF[IF++]=239,cF[IF++]=191,cF[IF++]=189)}}return cF.slice(0,IF)}},ZF=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new nF),jF={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},NF={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},wF={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},EF=FF=>!FF||null==FF.primaries&&null==FF.transfer&&null==FF.matrix&&null==FF.fullRange,gF=FF=>FF instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&FF instanceof SharedArrayBuffer||ArrayBuffer.isView(FF);class WF{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let FF;const cF=new Promise((cF=>{let IF=!1;FF=()=>{IF||(cF(),this.pending--,IF=!0)}})),IF=this.currentPromise;return this.currentPromise=cF,this.pending++,await IF,FF}}const vF=()=>{let FF,cF;return{promise:new Promise(((IF,KF)=>{FF=IF,cF=KF})),resolve:FF,reject:cF}},Fc=FF=>{throw new Error(`Unexpected value: ${FF}`)},cc=(FF,cF,IF,KF)=>{IF>>>=0,IF&=16777215,KF?(FF.setUint8(cF,255&IF),FF.setUint8(cF+1,IF>>>8&255),FF.setUint8(cF+2,IF>>>16&255)):(FF.setUint8(cF,IF>>>16&255),FF.setUint8(cF+1,IF>>>8&255),FF.setUint8(cF+2,255&IF))},Ic="und",Kc=FF=>{let cF=0;for(;0!==FF;)FF&=FF-1,cF++;return cF},sc=/^[a-z]{3}$/,Ac=1e6*(1+Number.EPSILON);const uc=(async()=>{})().constructor,ic=FF=>FF instanceof uc||FF instanceof Promise||"function"===typeof FF?.then,bc=function*(FF){for(const cF in FF){const IF=FF[cF];void 0!==IF&&(yield{key:cF,value:IF})}},oc=FF=>"number"===typeof FF&&!Number.isNaN(FF),rc=FF=>{qF(Number.isInteger(FF.num)),qF(Number.isInteger(FF.den)),qF(0!==FF.den);let cF=Math.abs(FF.num),IF=Math.abs(FF.den);for(;0!==IF;){const FF=cF%IF;cF=IF,IF=FF}const KF=cF||1;return{num:FF.num/KF,den:FF.den/KF}};new Map,new Map;const Gc=FF=>Array.isArray(FF)?FF:[FF];class kc{constructor(){this._listeners=new Map}on(FF,cF,IF){this._listeners.has(FF)||this._listeners.set(FF,new Set);const KF={fG:cF,once:IF?.once??!1};return this._listeners.get(FF).add(KF),()=>{this._listeners.get(FF)?.delete(KF)}}_emit(){for(var FF=arguments.length,cF=new Array(FF),IF=0;IF<FF;IF++)cF[IF]=arguments[IF];const[KF,sF]=cF,AF=this._listeners.get(KF);if(AF)for(const iF of AF){try{iF.fG(sF)}catch(uF){console.error(uF)}iF.once&&AF.delete(iF)}}}const Qc=FF=>null!==FF&&"object"===typeof FF&&Object.getPrototypeOf(FF)===Object.prototype&&Object.values(FF).every((FF=>"string"===typeof FF));class Yc{constructor(FF,cF){if(this.data=FF,this.mimeType=cF,!(FF instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof cF)throw new TypeError("mimeType must be a string.")}}class zc{constructor(FF,cF,IF,KF){if(this.data=FF,this.mimeType=cF,this.name=IF,this.description=KF,!(FF instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==cF&&"string"!==typeof cF)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==IF&&"string"!==typeof IF)throw new TypeError("name, when provided, must be a string.");if(void 0!==KF&&"string"!==typeof KF)throw new TypeError("description, when provided, must be a string.")}}class Bc{constructor(FF){this.bytes=FF,this.pos=0}seekToByte(FF){this.pos=8*FF}readBit(){const FF=Math.floor(this.pos/8),cF=this.bytes[FF]??0,IF=7-(7&this.pos),KF=(cF&1<<IF)>>IF;return this.pos++,KF}readBits(FF){if(1===FF)return this.readBit();let cF=0;for(let IF=0;IF<FF;IF++)cF<<=1,cF|=this.readBit();return cF}writeBits(FF,cF){const IF=this.pos+FF;for(let KF=this.pos;KF<IF;KF++){const FF=Math.floor(KF/8);let sF=this.bytes[FF];const AF=7-(7&KF);sF&=~(1<<AF),sF|=(cF&1<<IF-KF-1)>>IF-KF-1<<AF,this.bytes[FF]=sF}this.pos=IF}copyBits(FF,cF){let IF=0;for(;IF<FF-7;IF+=8)this.writeBits(8,cF.readBits(8));const KF=FF-IF;KF>0&&this.writeBits(KF,cF.readBits(KF))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const FF=this.pos/8,cF=this.bytes[FF]??0;return this.pos+=8,cF}skipBits(FF){this.pos+=FF}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const FF=new Bc(this.bytes);return FF.pos=this.pos,FF}}const Jc=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Sc=[-1,1,2,3,4,5,6,8],Vc=FF=>{const cF=5===FF.objectType||29===FF.objectType,IF=29===FF.objectType,KF=cF?FF.outputSampleRate/2:FF.outputSampleRate,sF=IF?1:FF.outputNumberOfChannels,AF=Sc.indexOf(sF);if(-1===AF)throw new TypeError(`Unsupported number of channels: ${FF.outputNumberOfChannels}`);let uF=16;FF.objectType>=32&&(uF+=6),15===pc(KF)&&(uF+=24),cF&&(uF+=9,15===pc(FF.outputSampleRate)&&(uF+=24));const iF=Math.ceil(uF/8),bF=new Uint8Array(iF),oF=new Bc(bF);return tc(oF,FF.objectType),Rc(oF,KF),oF.writeBits(4,AF),cF&&(Rc(oF,FF.outputSampleRate),tc(oF,2)),oF.writeBits(3,0),bF},tc=(FF,cF)=>{cF<32?FF.writeBits(5,cF):(FF.writeBits(5,31),FF.writeBits(6,cF-32))},Rc=(FF,cF)=>{const IF=pc(cF);FF.writeBits(4,IF),15===IF&&FF.writeBits(24,cF)},pc=FF=>{const cF=Jc.indexOf(FF);return-1===cF?15:cF};var fc;!function(FF){FF[FF.Silent=0]="Silent",FF[FF.Errors=1]="Errors",FF[FF.Warnings=2]="Warnings",FF[FF.Info=3]="Info"}(fc||(fc={}));class Mc{constructor(){}static get level(){return Mc._level}static set level(FF){if(FF!==fc.Silent&&FF!==fc.Errors&&FF!==fc.Warnings&&FF!==fc.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Mc._level=FF}static get _emitter(){return Mc._emitterInstance??=new kc}static on(FF,cF,IF){return Mc._emitter.on(FF,cF,IF)}static _error(){for(var FF=arguments.length,cF=new Array(FF),IF=0;IF<FF;IF++)cF[IF]=arguments[IF];Mc._emitter._emit("error",cF),Mc._level>=fc.Errors&&console.error(...cF)}static _warn(){for(var FF=arguments.length,cF=new Array(FF),IF=0;IF<FF;IF++)cF[IF]=arguments[IF];Mc._emitter._emit("warn",cF),Mc._level>=fc.Warnings&&console.warn(...cF)}static _info(){for(var FF=arguments.length,cF=new Array(FF),IF=0;IF<FF;IF++)cF[IF]=arguments[IF];Mc._emitter._emit("info",cF),Mc._level>=fc.Info&&console.info(...cF)}}Mc._level=fc.Info,Mc._emitterInstance=null;const ec=[48e3,44100,32e3],Dc=[24e3,22050,16e3],Lc="Mediabunny v1.61.3";var Cc,xc;!function(FF){FF[FF.NON_IDR_SLICE=1]="NON_IDR_SLICE",FF[FF.SLICE_DPA=2]="SLICE_DPA",FF[FF.SLICE_DPB=3]="SLICE_DPB",FF[FF.SLICE_DPC=4]="SLICE_DPC",FF[FF.IDR=5]="IDR",FF[FF.SEI=6]="SEI",FF[FF.SPS=7]="SPS",FF[FF.PPS=8]="PPS",FF[FF.AUD=9]="AUD",FF[FF.SPS_EXT=13]="SPS_EXT"}(Cc||(Cc={})),function(FF){FF[FF.RASL_N=8]="RASL_N",FF[FF.RASL_R=9]="RASL_R",FF[FF.BLA_W_LP=16]="BLA_W_LP",FF[FF.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",FF[FF.VPS_NUT=32]="VPS_NUT",FF[FF.SPS_NUT=33]="SPS_NUT",FF[FF.PPS_NUT=34]="PPS_NUT",FF[FF.AUD_NUT=35]="AUD_NUT",FF[FF.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",FF[FF.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(xc||(xc={}));const ac=function*(FF){let cF=0,IF=-1;for(;cF<FF.length-2;){const KF=FF.indexOf(0,cF);if(-1===KF||KF>=FF.length-2)break;cF=KF;let sF=0;cF+3<FF.length&&0===FF[cF+1]&&0===FF[cF+2]&&1===FF[cF+3]?sF=4:0===FF[cF+1]&&1===FF[cF+2]&&(sF=3),0!==sF?(-1!==IF&&cF>IF&&(yield{offset:IF,length:cF-IF}),IF=cF+sF,cF=IF):cF++}-1!==IF&&IF<FF.length&&(yield{offset:IF,length:FF.length-IF})},qc=FF=>31&FF,Pc=FF=>{const cF=[],IF=FF.length;for(let KF=0;KF<IF;KF++)KF+2<IF&&0===FF[KF]&&0===FF[KF+1]&&3===FF[KF+2]?(cF.push(0,0),KF+=2):cF.push(FF[KF]);return new Uint8Array(cF)},Tc=(new Uint8Array([0,0,0,1]),(FF,cF)=>{const IF=FF.reduce(((FF,IF)=>FF+cF+IF.byteLength),0),KF=new Uint8Array(IF);let sF=0;for(const AF of FF){const FF=new DataView(KF.buffer,KF.byteOffset,KF.byteLength);switch(cF){case 1:FF.setUint8(sF,AF.byteLength);break;case 2:FF.setUint16(sF,AF.byteLength,!1);break;case 3:cc(FF,sF,AF.byteLength,!1);break;case 4:FF.setUint32(sF,AF.byteLength,!1)}sF+=cF,KF.set(AF,sF),sF+=AF.byteLength}return KF}),dc=FF=>{try{const cF=[],IF=[],KF=[];for(const iF of ac(FF)){const sF=FF.subarray(iF.offset,iF.offset+iF.length),AF=qc(sF[0]);AF===Cc.SPS?cF.push(sF):AF===Cc.PPS?IF.push(sF):AF===Cc.SPS_EXT&&KF.push(sF)}if(0===cF.length)return null;if(0===IF.length)return null;const sF=cF[0],AF=yc(sF);qF(null!==AF);const uF=100===AF.profileIdc||110===AF.profileIdc||122===AF.profileIdc||144===AF.profileIdc;return{configurationVersion:1,avcProfileIndication:AF.profileIdc,profileCompatibility:AF.constraintFlags,avcLevelIndication:AF.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:cF,pictureParameterSets:IF,chromaFormat:uF?AF.chromaFormatIdc:null,bitDepthLumaMinus8:uF?AF.bitDepthLumaMinus8:null,bitDepthChromaMinus8:uF?AF.bitDepthChromaMinus8:null,sequenceParameterSetExt:uF?KF:null}}catch(cF){return Mc._error("Error building AVC Decoder Configuration Record:",cF),null}},Xc={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},yc=FF=>{try{const cF=Pc(FF),IF=new Bc(cF);IF.skipBits(1),IF.skipBits(2);if(7!==IF.readBits(5))return null;const KF=IF.readAlignedByte(),sF=IF.readAlignedByte(),AF=IF.readAlignedByte();OF(IF);let uF=1,iF=0,bF=0,oF=0;if(100===KF||110===KF||122===KF||244===KF||44===KF||83===KF||86===KF||118===KF||128===KF){uF=OF(IF),3===uF&&(oF=IF.readBits(1)),iF=OF(IF),bF=OF(IF),IF.skipBits(1);if(IF.readBits(1))for(let FF=0;FF<(3!==uF?8:12);FF++){if(IF.readBits(1)){const cF=FF<6?16:64;let KF=8,sF=8;for(let FF=0;FF<cF;FF++){if(0!==sF){sF=(KF+UF(IF)+256)%256}KF=0===sF?KF:sF}}}}OF(IF);const rF=OF(IF);if(0===rF)OF(IF);else if(1===rF){IF.skipBits(1),UF(IF),UF(IF);const FF=OF(IF);for(let cF=0;cF<FF;cF++)UF(IF)}OF(IF),IF.skipBits(1);const GF=OF(IF),kF=OF(IF),QF=16*(GF+1),YF=16*(kF+1);let zF=QF,BF=YF;const JF=IF.readBits(1);JF||IF.skipBits(1),IF.skipBits(1);if(IF.readBits(1)){const FF=OF(IF),cF=OF(IF),KF=OF(IF),sF=OF(IF);let AF,iF;if(0===(0===oF?uF:0))AF=1,iF=2-JF;else{AF=3===uF?1:2,iF=(1===uF?2:1)*(2-JF)}zF-=AF*(FF+cF),BF-=iF*(KF+sF)}let SF=2,VF=2,tF=2,RF=0,pF={num:1,den:1},fF=null,MF=null,eF=null,DF=null;const LF=IF.pos;if(IF.readBits(1)){if(IF.readBits(1)){const FF=IF.readBits(8);if(255===FF)pF={num:IF.readBits(16),den:IF.readBits(16)};else{const cF=Xc[FF];cF&&(pF=cF)}}IF.readBits(1)&&IF.skipBits(1);if(IF.readBits(1)){IF.skipBits(3),RF=IF.readBits(1);IF.readBits(1)&&(SF=IF.readBits(8),VF=IF.readBits(8),tF=IF.readBits(8))}IF.readBits(1)&&(OF(IF),OF(IF));IF.readBits(1)&&(IF.skipBits(32),IF.skipBits(32),IF.skipBits(1));const FF=IF.readBits(1);FF&&lc(IF);const cF=IF.readBits(1);cF&&lc(IF),(FF||cF)&&IF.skipBits(1),IF.skipBits(1),eF=IF.pos,DF=IF.readBits(1),DF&&(IF.skipBits(1),OF(IF),OF(IF),OF(IF),OF(IF),fF=OF(IF),MF=OF(IF))}if(null===fF){qF(null===MF);if(44!==KF&&86!==KF&&100!==KF&&110!==KF&&122!==KF&&244!==KF||!(16&sF)){const FF=GF+1,cF=(2-JF)*(kF+1),IF=BI.find((FF=>FF.level>=AF))??lF(BI),KF=Math.min(Math.floor(IF.maxDpbMbs/(FF*cF)),16);fF=KF,MF=KF}else fF=0,MF=0}return qF(null!==MF),{emulationUnpreventedBytes:cF,profileIdc:KF,constraintFlags:sF,levelIdc:AF,frameMbsOnlyFlag:JF,chromaFormatIdc:uF,bitDepthLumaMinus8:iF,bitDepthChromaMinus8:bF,codedWidth:QF,codedHeight:YF,displayWidth:zF,displayHeight:BF,pixelAspectRatio:pF,colourPrimaries:SF,matrixCoefficients:tF,transferCharacteristics:VF,fullRangeFlag:RF,numReorderFrames:fF,maxDecFrameBuffering:MF,vuiParametersFlagBitOffset:LF,bitstreamRestrictionFlagBitOffset:eF,bitstreamRestrictionFlag:DF}}catch(cF){return Mc._error("Error parsing AVC SPS:",cF),null}},lc=FF=>{const cF=OF(FF);FF.skipBits(4),FF.skipBits(4);for(let IF=0;IF<=cF;IF++)OF(FF),OF(FF),FF.skipBits(1);FF.skipBits(5),FF.skipBits(5),FF.skipBits(5),FF.skipBits(5)},Hc=FF=>FF>>1&63,Oc=FF=>{try{const cF=[],IF=[],KF=[],sF=[];for(const bF of ac(FF)){const AF=FF.subarray(bF.offset,bF.offset+bF.length),uF=Hc(AF[0]);uF===xc.VPS_NUT?cF.push(AF):uF===xc.SPS_NUT?IF.push(AF):uF===xc.PPS_NUT?KF.push(AF):uF!==xc.PREFIX_SEI_NUT&&uF!==xc.SUFFIX_SEI_NUT||sF.push(AF)}if(0===IF.length||0===KF.length)return null;const AF=(FF=>{try{const cF=new Bc(Pc(FF));cF.skipBits(16),cF.readBits(4);const IF=cF.readBits(3),KF=cF.readBits(1),{general_profile_space:sF,general_tier_flag:AF,general_profile_idc:uF,general_profile_compatibility_flags:iF,general_constraint_indicator_flags:bF,general_level_idc:oF}=Uc(cF,IF);OF(cF);const rF=OF(cF);let GF=0;3===rF&&(GF=cF.readBits(1));const kF=OF(cF),QF=OF(cF);let YF=kF,zF=QF;if(cF.readBits(1)){const FF=OF(cF),IF=OF(cF),KF=OF(cF),sF=OF(cF);let AF=1,uF=1;const iF=0===GF?rF:0;1===iF?(AF=2,uF=2):2===iF&&(AF=2,uF=1),YF-=(FF+IF)*AF,zF-=(KF+sF)*uF}const BF=OF(cF),JF=OF(cF);OF(cF);const SF=cF.readBits(1);let VF=0;for(let FF=SF?0:IF;FF<=IF;FF++)OF(cF),VF=OF(cF),OF(cF);OF(cF),OF(cF),OF(cF),OF(cF),OF(cF),OF(cF),cF.readBits(1)&&cF.readBits(1)&&hc(cF),cF.skipBits(1),cF.skipBits(1),cF.readBits(1)&&(cF.skipBits(4),cF.skipBits(4),OF(cF),OF(cF),cF.skipBits(1));const tF=OF(cF);if(mc(cF,tF),cF.readBits(1)){const FF=OF(cF);for(let IF=0;IF<FF;IF++)OF(cF),cF.skipBits(1)}cF.skipBits(1),cF.skipBits(1);let RF=2,pF=2,fF=2,MF=0,eF=0,DF={num:1,den:1};if(cF.readBits(1)){const FF=Zc(cF,IF);DF=FF.pixelAspectRatio,RF=FF.colourPrimaries,pF=FF.transferCharacteristics,fF=FF.matrixCoefficients,MF=FF.fullRangeFlag,eF=FF.minSpatialSegmentationIdc}return{displayWidth:YF,displayHeight:zF,pixelAspectRatio:DF,colourPrimaries:RF,transferCharacteristics:pF,matrixCoefficients:fF,fullRangeFlag:MF,maxDecFrameBuffering:VF+1,spsMaxSubLayersMinus1:IF,spsTemporalIdNestingFlag:KF,generalProfileSpace:sF,generalTierFlag:AF,generalProfileIdc:uF,generalProfileCompatibilityFlags:iF,generalConstraintIndicatorFlags:bF,generalLevelIdc:oF,chromaFormatIdc:rF,bitDepthLumaMinus8:BF,bitDepthChromaMinus8:JF,minSpatialSegmentationIdc:eF}}catch(cF){return Mc._error("Error parsing HEVC SPS:",cF),null}})(IF[0]);if(!AF)return null;let uF=0;if(KF.length>0){const FF=KF[0],cF=new Bc(Pc(FF));cF.skipBits(16),OF(cF),OF(cF),cF.skipBits(1),cF.skipBits(1),cF.skipBits(3),cF.skipBits(1),cF.skipBits(1),OF(cF),OF(cF),UF(cF),cF.skipBits(1),cF.skipBits(1),cF.readBits(1)&&OF(cF),UF(cF),UF(cF),cF.skipBits(1),cF.skipBits(1),cF.skipBits(1),cF.skipBits(1);const IF=cF.readBits(1),sF=cF.readBits(1);uF=IF||sF?IF&&!sF?2:!IF&&sF?3:0:0}const iF=[...cF.length?[{arrayCompleteness:1,nalUnitType:xc.VPS_NUT,nalUnits:cF}]:[],...IF.length?[{arrayCompleteness:1,nalUnitType:xc.SPS_NUT,nalUnits:IF}]:[],...KF.length?[{arrayCompleteness:1,nalUnitType:xc.PPS_NUT,nalUnits:KF}]:[],...sF.length?[{arrayCompleteness:1,nalUnitType:Hc(sF[0][0]),nalUnits:sF}]:[]];return{configurationVersion:1,generalProfileSpace:AF.generalProfileSpace,generalTierFlag:AF.generalTierFlag,generalProfileIdc:AF.generalProfileIdc,generalProfileCompatibilityFlags:AF.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:AF.generalConstraintIndicatorFlags,generalLevelIdc:AF.generalLevelIdc,minSpatialSegmentationIdc:AF.minSpatialSegmentationIdc,parallelismType:uF,chromaFormatIdc:AF.chromaFormatIdc,bitDepthLumaMinus8:AF.bitDepthLumaMinus8,bitDepthChromaMinus8:AF.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:AF.spsMaxSubLayersMinus1+1,temporalIdNested:AF.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:iF}}catch(cF){return Mc._error("Error building HEVC Decoder Configuration Record:",cF),null}},Uc=(FF,cF)=>{const IF=FF.readBits(2),KF=FF.readBits(1),sF=FF.readBits(5);let AF=0;for(let rF=0;rF<32;rF++)AF=AF<<1|FF.readBits(1);const uF=new Uint8Array(6);for(let rF=0;rF<6;rF++)uF[rF]=FF.readBits(8);const iF=FF.readBits(8),bF=[],oF=[];for(let rF=0;rF<cF;rF++)bF.push(FF.readBits(1)),oF.push(FF.readBits(1));if(cF>0)for(let rF=cF;rF<8;rF++)FF.skipBits(2);for(let rF=0;rF<cF;rF++)bF[rF]&&FF.skipBits(88),oF[rF]&&FF.skipBits(8);return{general_profile_space:IF,general_tier_flag:KF,general_profile_idc:sF,general_profile_compatibility_flags:AF,general_constraint_indicator_flags:uF,general_level_idc:iF}},hc=FF=>{for(let cF=0;cF<4;cF++)for(let IF=0;IF<(3===cF?2:6);IF++){if(FF.readBits(1)){const IF=Math.min(64,1<<4+(cF<<1));cF>1&&UF(FF);for(let cF=0;cF<IF;cF++)UF(FF)}else OF(FF)}},mc=(FF,cF)=>{const IF=[];for(let KF=0;KF<cF;KF++)IF[KF]=nc(FF,KF,cF,IF)},nc=(FF,cF,IF,KF)=>{let sF=0,AF=0,uF=0;if(0!==cF&&(AF=FF.readBits(1)),AF){if(cF===IF){uF=cF-(OF(FF)+1)}else uF=cF-1;FF.readBits(1),OF(FF);const AF=KF[uF]??0;for(let cF=0;cF<=AF;cF++){FF.readBits(1)||FF.readBits(1)}sF=KF[uF]}else{const cF=OF(FF),IF=OF(FF);for(let KF=0;KF<cF;KF++)OF(FF),FF.readBits(1);for(let KF=0;KF<IF;KF++)OF(FF),FF.readBits(1);sF=cF+IF}return sF},Zc=(FF,cF)=>{let IF=2,KF=2,sF=2,AF=0,uF=0,iF={num:1,den:1};if(FF.readBits(1)){const cF=FF.readBits(8);if(255===cF)iF={num:FF.readBits(16),den:FF.readBits(16)};else{const FF=Xc[cF];FF&&(iF=FF)}}return FF.readBits(1)&&FF.readBits(1),FF.readBits(1)&&(FF.readBits(3),AF=FF.readBits(1),FF.readBits(1)&&(IF=FF.readBits(8),KF=FF.readBits(8),sF=FF.readBits(8))),FF.readBits(1)&&(OF(FF),OF(FF)),FF.readBits(1),FF.readBits(1),FF.readBits(1),FF.readBits(1)&&(OF(FF),OF(FF),OF(FF),OF(FF)),FF.readBits(1)&&(FF.readBits(32),FF.readBits(32),FF.readBits(1)&&OF(FF),FF.readBits(1)&&jc(FF,!0,cF)),FF.readBits(1)&&(FF.readBits(1),FF.readBits(1),FF.readBits(1),uF=OF(FF),OF(FF),OF(FF),OF(FF),OF(FF)),{pixelAspectRatio:iF,colourPrimaries:IF,transferCharacteristics:KF,matrixCoefficients:sF,fullRangeFlag:AF,minSpatialSegmentationIdc:uF}},jc=(FF,cF,IF)=>{let KF=!1,sF=!1,AF=!1;cF&&(KF=1===FF.readBits(1),sF=1===FF.readBits(1),(KF||sF)&&(AF=1===FF.readBits(1),AF&&(FF.readBits(8),FF.readBits(5),FF.readBits(1),FF.readBits(5)),FF.readBits(4),FF.readBits(4),AF&&FF.readBits(4),FF.readBits(5),FF.readBits(5),FF.readBits(5)));for(let uF=0;uF<=IF;uF++){let cF=!0;1===FF.readBits(1)||(cF=1===FF.readBits(1));let IF=!1;cF?OF(FF):IF=1===FF.readBits(1);let uF=1;if(!IF){uF=OF(FF)+1}KF&&Nc(FF,uF,AF),sF&&Nc(FF,uF,AF)}},Nc=(FF,cF,IF)=>{for(let KF=0;KF<cF;KF++)OF(FF),OF(FF),IF&&(OF(FF),OF(FF)),FF.readBits(1)};var wc;!function(FF){FF[FF.audAllowed=0]="audAllowed",FF[FF.beforeFirstVcl=1]="beforeFirstVcl",FF[FF.afterFirstVcl=2]="afterFirstVcl",FF[FF.eoBitstreamAllowed=3]="eoBitstreamAllowed",FF[FF.noMoreDataAllowed=4]="noMoreDataAllowed"}(wc||(wc={}));const Ec=FF=>{const cF=mF(FF),IF=cF.getUint8(9),KF=cF.getUint16(10,!0),sF=cF.getUint32(12,!0),AF=cF.getInt16(16,!0),uF=cF.getUint8(18);let iF=null;return uF&&(iF=FF.subarray(19,21+IF)),{outputChannelCount:IF,preSkip:KF,inputSampleRate:sF,outputGain:AF,channelMappingFamily:uF,channelMappingTable:iF}};var gc;!function(FF){FF[FF.STREAMINFO=0]="STREAMINFO",FF[FF.VORBIS_COMMENT=4]="VORBIS_COMMENT",FF[FF.PICTURE=6]="PICTURE"}(gc||(gc={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const Wc=[1,2,3,6],vc=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],FI=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],cI=[16,16,20,20,0,24,24,0],II=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],KI=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],sI=[32e3,44100,48e3,0],AI=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],uI=[512,1024,2048,4096],iI=FF=>{const cF=bI(FF),IF=mF(FF);let KF=cF?4*Math.ceil(cF.frameSize/4):0,sF=null;for(;KF+4<=FF.length&&1683496997===IF.getUint32(KF);){const cF=oI(FF.subarray(KF));if(!cF)break;sF??=cF,KF+=cF.frameSize}if(cF)return{frameSize:sF?KF:cF.frameSize,sampleRate:cF.sampleRate,numberOfChannels:cF.numberOfChannels,sampleCount:cF.sampleCount,channelLayout:cF.channelLayout,pcmResolution:cF.pcmResolution,bitRate:cF.bitRate,core:cF,hasExtensions:null!==sF};if(!sF?.asset)return null;const{asset:AF}=sF;return{frameSize:KF,sampleRate:AF.sampleRate,numberOfChannels:AF.numberOfChannels,sampleCount:AF.sampleCount,channelLayout:AF.channelLayout,pcmResolution:AF.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},bI=FF=>{if(FF.length<18)return null;if(127!==FF[0]||254!==FF[1]||128!==FF[2]||1!==FF[3])return null;const cF=new Bc(FF);if(cF.skipBits(32),cF.skipBits(1),31!==cF.readBits(5))return null;const IF=cF.readBits(1),KF=cF.readBits(7)+1;if(KF%8!==0)return null;const sF=cF.readBits(14)+1;if(sF<96)return null;const AF=cF.readBits(6);if(AF>=II.length)return null;const uF=vc[cF.readBits(4)];if(0===uF)return null;const iF=FI[cF.readBits(5)];if(0!==cF.readBits(1))return null;cF.skipBits(4),cF.skipBits(5);const bF=cF.readBits(2);if(3===bF)return null;cF.skipBits(1),IF&&cF.skipBits(16),cF.skipBits(7);const oF=cI[cF.readBits(3)];if(0===oF)return null;const rF=0!==bF;return{frameSize:sF,sampleRate:uF,numberOfChannels:II[AF]+(rF?1:0),sampleCount:32*KF,channelLayout:KI[AF]|(rF?8:0),amode:AF,lfePresent:rF,bitRate:iF,pcmResolution:oF}},oI=FF=>{if(FF.length<10)return null;if(100!==FF[0]||88!==FF[1]||32!==FF[2]||37!==FF[3])return null;const cF=new Bc(FF);cF.skipBits(32),cF.skipBits(8);const IF=cF.readBits(2),KF=cF.readBits(1),sF=8+4*KF,AF=16+4*KF;cF.skipBits(sF);const uF=cF.readBits(AF)+1,iF={frameSize:uF,asset:null};if(!cF.readBits(1))return iF;const bF=sI[cF.readBits(2)],oF=512*(cF.readBits(3)+1);cF.readBits(1)&&cF.skipBits(36);const rF=cF.readBits(3)+1,GF=cF.readBits(3)+1,kF=[];for(let JF=0;JF<rF;JF++)kF.push(cF.readBits(IF+1));for(const JF of kF)cF.skipBits(8*Kc(JF));if(cF.readBits(1)){cF.skipBits(2);const FF=cF.readBits(2)+1<<2,IF=cF.readBits(2)+1;cF.skipBits(IF*FF)}for(let JF=0;JF<GF;JF++)cF.skipBits(AF);cF.skipBits(9),cF.skipBits(3),cF.readBits(1)&&cF.skipBits(4),cF.readBits(1)&&cF.skipBits(24),cF.readBits(1)&&cF.skipBits(8*(cF.readBits(10)+1));const QF=cF.readBits(5)+1,YF=AI[cF.readBits(4)],zF=cF.readBits(8)+1;let BF=0;if(cF.readBits(1)&&(zF>2&&cF.skipBits(1),zF>6&&cF.skipBits(1),cF.readBits(1))){const FF=cF.readBits(2)+1<<2;BF=cF.readBits(FF)}return 0===bF||cF.getBitsLeft()<0?iF:{frameSize:uF,asset:{sampleRate:YF,numberOfChannels:zF,sampleCount:Math.round(oF*YF/bF),channelLayout:BF,pcmResolution:QF}}},rI=FF=>{const cF=new Uint8Array(20),IF=mF(cF);IF.setUint32(0,FF.sampleRate),IF.setUint32(4,FF.bitRate),IF.setUint32(8,FF.bitRate),cF[12]=FF.pcmResolution;const KF=FF.core&&!FF.hasExtensions?1:0,sF=new Bc(cF);return sF.seekToByte(13),sF.writeBits(2,Math.max(uI.indexOf(FF.sampleCount),0)),sF.writeBits(5,KF),sF.writeBits(1,FF.core?.lfePresent?1:0),sF.writeBits(6,FF.core?.amode??0),sF.writeBits(14,FF.core?FF.core.frameSize-1:0),sF.writeBits(1,0),sF.writeBits(3,0),sF.writeBits(16,FF.channelLayout),sF.writeBits(1,0),sF.writeBits(1,0),sF.writeBits(1,0),sF.writeBits(5,0),cF},GI=["avc","hevc","vp9","av1","vp8","prores"],kI=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],QI=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],YI=[...QI,...kI],zI=["webvtt"],BI=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],JI=["ap4x","ap4h","apch","apcn","apcs","apco"],SI=["dtsc","dtsh","dtsl","dtse"],VI=FF=>{const cF=FF.split("."),IF=Number(cF[1]),KF=cF[2],sF=(IF<<5)+Number(KF.slice(0,-1)),AF="H"===KF.slice(-1)?1:0,uF=Number(cF[3]);return[129,sF,(AF<<7)+((8===uF?0:1)<<6)+((12===uF?1:0)<<5)+((cF[4]?Number(cF[4]):0)<<4)+((cF[5]?Number(cF[5][0]):1)<<3)+((cF[5]?Number(cF[5][1]):1)<<2)+(cF[5]?Number(cF[5][2]):0),0]},tI=/^pcm-([usf])(\\d+)(be)?$/,RI=FF=>{if(qF(kI.includes(FF)),"ulaw"===FF)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===FF)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const cF=tI.exec(FF);let IF;qF(cF),IF="u"===cF[1]?"unsigned":"s"===cF[1]?"signed":"float";return{dataType:IF,sampleSize:Number(cF[2])/8,littleEndian:"be"!==cF[3],silentValue:"pcm-u8"===FF?128:0}},pI=FF=>FF.startsWith("avc1")||FF.startsWith("avc3")?"avc":FF.startsWith("hev1")||FF.startsWith("hvc1")?"hevc":"vp8"===FF?"vp8":FF.startsWith("vp09")?"vp9":FF.startsWith("av01")?"av1":JI.includes(FF)?"prores":"mp3"===FF||"mp4a.69"===FF||"mp4a.6B"===FF||"mp4a.6b"===FF||"mp4a.40.34"===FF?"mp3":FF.startsWith("mp4a.40.")||"mp4a.67"===FF?"aac":"opus"===FF||"Opus"===FF?"opus":"vorbis"===FF?"vorbis":"flac"===FF?"flac":"ac-3"===FF||"ac3"===FF?"ac3":"ec-3"===FF||"eac3"===FF?"eac3":SI.includes(FF)?"dts":"ulaw"===FF?"ulaw":"alaw"===FF?"alaw":tI.test(FF)?FF:"webvtt"===FF?"webvtt":null,fI=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...JI],MI=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,eI=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,DI=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,LI=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,CI=(FF,cF)=>{if(!FF)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof FF)throw new TypeError("Video chunk metadata must be an object.");if(!FF.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof FF.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof FF.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!fI.some((cF=>FF.decoderConfig.codec.startsWith(cF))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(FF.decoderConfig.codedWidth)||FF.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(FF.decoderConfig.codedHeight)||FF.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==FF.decoderConfig.displayAspectWidth&&(!Number.isInteger(FF.decoderConfig.displayAspectWidth)||FF.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==FF.decoderConfig.displayAspectHeight&&(!Number.isInteger(FF.decoderConfig.displayAspectHeight)||FF.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==FF.decoderConfig.displayAspectWidth!==(void 0!==FF.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==FF.decoderConfig.description&&!gF(FF.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==FF.decoderConfig.colorSpace){const{colorSpace:cF}=FF.decoderConfig;if("object"!==typeof cF)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const IF=Object.keys(jF);if(null!=cF.primaries&&!IF.includes(cF.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${IF.join(", ")}.`);const KF=Object.keys(NF);if(null!=cF.transfer&&!KF.includes(cF.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${KF.join(", ")}.`);const sF=Object.keys(wF);if(null!=cF.matrix&&!sF.includes(cF.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${sF.join(", ")}.`);if(null!=cF.fullRange&&"boolean"!==typeof cF.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(FF.decoderConfig.codec.startsWith("avc1")||FF.decoderConfig.codec.startsWith("avc3")){if(!MI.test(FF.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(FF.decoderConfig.codec.startsWith("hev1")||FF.decoderConfig.codec.startsWith("hvc1")){if(!eI.test(FF.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(FF.decoderConfig.codec.startsWith("vp8")){if("vp8"!==FF.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(FF.decoderConfig.codec.startsWith("vp09")){if(!DI.test(FF.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(FF.decoderConfig.codec.startsWith("av01")){if(!LI.test(FF.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(JI.some((cF=>FF.decoderConfig.codec.startsWith(cF)))&&!JI.some((cF=>FF.decoderConfig.codec===cF)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${JI.join(", ")}.`);if(null!==cF&&pI(FF.decoderConfig.codec)!==cF)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${FF.decoderConfig.codec}\' does not fit to the track codec \'${cF}\'.`)},xI=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],aI=(FF,cF)=>{if(!FF)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof FF)throw new TypeError("Audio chunk metadata must be an object.");if(!FF.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof FF.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof FF.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!xI.some((cF=>FF.decoderConfig.codec.startsWith(cF))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(FF.decoderConfig.sampleRate)||FF.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(FF.decoderConfig.numberOfChannels)||FF.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==FF.decoderConfig.description&&!gF(FF.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(FF.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==FF.decoderConfig.codec&&"mp4a.6B"!==FF.decoderConfig.codec&&"mp4a.6b"!==FF.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(FF.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(FF.decoderConfig.codec.startsWith("mp3")||FF.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==FF.decoderConfig.codec&&"mp4a.69"!==FF.decoderConfig.codec&&"mp4a.6B"!==FF.decoderConfig.codec&&"mp4a.6b"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(FF.decoderConfig.codec.startsWith("opus")){if("opus"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(FF.decoderConfig.description&&FF.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(FF.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!FF.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(FF.decoderConfig.codec.startsWith("flac")){if("flac"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const cF=42;if(!FF.decoderConfig.description||FF.decoderConfig.description.byteLength<cF)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(FF.decoderConfig.codec.startsWith("ac-3")||FF.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(FF.decoderConfig.codec.startsWith("ec-3")||FF.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(FF.decoderConfig.codec.startsWith("dts")){if(!SI.includes(FF.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${SI.join(", ")}.`)}else if((FF.decoderConfig.codec.startsWith("pcm")||FF.decoderConfig.codec.startsWith("ulaw")||FF.decoderConfig.codec.startsWith("alaw"))&&!kI.includes(FF.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${kI.join(", ")}).`);if(null!==cF&&pI(FF.decoderConfig.codec)!==cF)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${FF.decoderConfig.codec}\' does not fit to the track codec \'${cF}\'.`)},qI=FF=>{if(!FF)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof FF)throw new TypeError("Subtitle metadata must be an object.");if(!FF.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof FF.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof FF.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var PI;!function(FF){FF[FF.FrameCount=1]="FrameCount",FF[FF.FileSize=2]="FileSize",FF[FF.Toc=4]="Toc"}(PI||(PI={}));class TI{constructor(FF,cF,IF,KF,sF){this.bytes=FF,this.view=cF,this.offset=IF,this.start=KF,this.end=sF,this.bufferPos=KF-IF}static tempFromBytes(FF){return new TI(FF,mF(FF),0,0,FF.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(FF){this.bufferPos=FF-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(FF){this.bufferPos+=FF}slice(FF){let cF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-FF;if(FF<this.start||FF+cF>this.end)throw new RangeError("Slicing outside of original slice.");return new TI(this.bytes,this.view,this.offset,FF,FF+cF)}}const dI=(FF,cF)=>{if(FF.filePos<FF.start||FF.filePos+cF>FF.end)throw new RangeError(`Tried reading [${FF.filePos}, ${FF.filePos+cF}), but slice is [${FF.start}, ${FF.end}). This is likely an internal error, please report it alongside the file that caused it.`)},XI=(FF,cF)=>{dI(FF,cF);const IF=FF.bytes.subarray(FF.bufferPos,FF.bufferPos+cF);return FF.bufferPos+=cF,IF};var yI,lI;!function(FF){FF[FF.Unsynchronisation=128]="Unsynchronisation",FF[FF.ExtendedHeader=64]="ExtendedHeader",FF[FF.ExperimentalIndicator=32]="ExperimentalIndicator",FF[FF.Footer=16]="Footer"}(yI||(yI={})),function(FF){FF[FF.ISO_8859_1=0]="ISO_8859_1",FF[FF.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",FF[FF.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",FF[FF.UTF_8=3]="UTF_8"}(lI||(lI={}));class HI{constructor(FF){this.mutex=new WF,this.trackTimestampInfo=new WeakMap,this.output=FF}onTrackClose(FF){}validateTimestamp(FF,cF,IF){let KF=this.trackTimestampInfo.get(FF);if(KF){if(IF&&(KF.maxTimestampBeforeLastKeyPacket=KF.maxTimestamp),null!==KF.maxTimestampBeforeLastKeyPacket&&cF<KF.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${cF}s, but largest timestamp is ${KF.maxTimestampBeforeLastKeyPacket}s.`);KF.maxTimestamp=Math.max(KF.maxTimestamp,cF)}else{if(!IF)throw new Error("First packet must be a key packet.");KF={maxTimestamp:cF,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(FF,KF)}}}const OI=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const UI=FF=>{const cF=Math.floor(FF/36e5),IF=Math.floor(FF%36e5/6e4),KF=Math.floor(FF%6e4/1e3),sF=FF%1e3;return cF.toString().padStart(2,"0")+":"+IF.toString().padStart(2,"0")+":"+KF.toString().padStart(2,"0")+"."+sF.toString().padStart(3,"0")};class hI{constructor(FF){this.writer=FF,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(FF){this.helperView.setUint32(0,FF,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(FF){this.helperView.setUint32(0,Math.floor(FF/2**32),!1),this.helperView.setUint32(4,FF,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(FF){for(let cF=0;cF<FF.length;cF++)this.helperView.setUint8(cF%8,FF.charCodeAt(cF)),cF%8===7&&this.writer.write(this.helper);FF.length%8!==0&&this.writer.write(this.helper.subarray(0,FF.length%8))}writeBox(FF){if(this.offsets.set(FF,this.writer.getPos()),FF.contents&&!FF.children)this.writeBoxHeader(FF,FF.size??FF.contents.byteLength+8),this.writer.write(FF.contents);else{const cF=this.writer.getPos();if(this.writeBoxHeader(FF,0),FF.contents&&this.writer.write(FF.contents),FF.children)for(const sF of FF.children)sF&&this.writeBox(sF);const IF=this.writer.getPos(),KF=FF.size??IF-cF;this.writer.seek(cF),this.writeBoxHeader(FF,KF),this.writer.seek(IF)}}writeBoxHeader(FF,cF){this.writeU32(FF.largeSize?1:cF),this.writeAscii(FF.type),FF.largeSize&&this.writeU64(cF)}measureBoxHeader(FF){return 8+(FF.largeSize?8:0)}patchBox(FF){const cF=this.offsets.get(FF);qF(void 0!==cF);const IF=this.writer.getPos();this.writer.seek(cF),this.writeBox(FF),this.writer.seek(IF)}measureBox(FF){if(FF.contents&&!FF.children){return this.measureBoxHeader(FF)+FF.contents.byteLength}{let cF=this.measureBoxHeader(FF);if(FF.contents&&(cF+=FF.contents.byteLength),FF.children)for(const IF of FF.children)IF&&(cF+=this.measureBox(IF));return cF}}}const mI=new Uint8Array(8),nI=new DataView(mI.buffer),ZI=FF=>[(FF%256+256)%256],jI=FF=>(nI.setUint16(0,FF,!1),[mI[0],mI[1]]),NI=FF=>(nI.setInt16(0,FF,!1),[mI[0],mI[1]]),wI=FF=>(nI.setUint32(0,FF,!1),[mI[1],mI[2],mI[3]]),EI=FF=>(nI.setUint32(0,FF,!1),[mI[0],mI[1],mI[2],mI[3]]),gI=FF=>(nI.setInt32(0,FF,!1),[mI[0],mI[1],mI[2],mI[3]]),WI=FF=>(nI.setUint32(0,Math.floor(FF/2**32),!1),nI.setUint32(4,FF,!1),[mI[0],mI[1],mI[2],mI[3],mI[4],mI[5],mI[6],mI[7]]),vI=FF=>(nI.setInt32(0,Math.floor(FF/2**32),!1),nI.setUint32(4,FF,!1),[mI[0],mI[1],mI[2],mI[3],mI[4],mI[5],mI[6],mI[7]]),FK=FF=>(nI.setInt16(0,256*FF,!1),[mI[0],mI[1]]),cK=FF=>(nI.setInt32(0,65536*FF,!1),[mI[0],mI[1],mI[2],mI[3]]),IK=FF=>(nI.setInt32(0,2**30*FF,!1),[mI[0],mI[1],mI[2],mI[3]]),KK=(FF,cF)=>{const IF=[];let KF=FF;do{let FF=127&KF;KF>>=7,IF.length>0&&(FF|=128),IF.push(FF),void 0!==cF&&cF--}while(KF>0||cF);return IF.reverse()},sK=function(FF){let cF=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const IF=Array(FF.length).fill(null).map(((cF,IF)=>FF.charCodeAt(IF)));return cF&&IF.push(0),IF},AK=FF=>[cK(FF[0]),cK(FF[1]),IK(FF[2]),cK(FF[3]),cK(FF[4]),IK(FF[5]),cK(FF[6]),cK(FF[7]),IK(FF[8])],uK=(FF,cF,IF)=>({type:FF,contents:cF&&new Uint8Array(cF.flat(10)),children:IF}),iK=(FF,cF,IF,KF,sF)=>uK(FF,[ZI(cF),wI(IF),KF??[]],sF),bK=()=>uK("styp",[sK("iso5"),EI(0),sK("iso5"),sK("iso6"),sK("mp41"),sK("cmfc"),sK("dash")]),oK=(FF,cF)=>{const IF=Math.max(0,FF.minWrittenTimestamp);let KF=Math.max(0,FF.maxWrittenEndTimestamp-IF);return Number.isFinite(KF)||(KF=0),iK("sidx",1,0,[EI(1),EI(Os),WI(hs(IF,Os)),WI(0),jI(0),jI(1),EI(2147483647&cF),EI(hs(KF,Os)),EI(0)])},rK=FF=>({type:"mdat",largeSize:FF}),GK=FF=>uK("moov",void 0,[kK(FF.creationTime,FF.trackDatas),...FF.trackDatas.map((cF=>QK(cF,FF.creationTime))),FF.isFragmented?Fs(FF.trackDatas):null,Ys(FF)]),kK=(FF,cF)=>{const IF=Math.max(0,...cF.map((FF=>Math.max(0,hs(ms(FF),Os)+hs(FF.startTimestampOffset??0,Os))))),KF=Math.max(0,...cF.map((FF=>FF.track.id)))+1,sF=!HF(FF)||!HF(IF),AF=sF?WI:EI;return iK("mvhd",+sF,0,[AF(FF),AF(FF),EI(Os),AF(IF),cK(1),FK(1),Array(10).fill(0),AK(TF),Array(24).fill(0),EI(KF)])},QK=(FF,cF)=>{const IF=Us(FF),KF=null!==FF.startTimestampOffset&&0!==FF.startTimestampOffset;return uK("trak",void 0,[YK(FF,cF),KF?zK(FF):null,BK(FF,cF),void 0!==IF.name?uK("udta",void 0,[uK("name",[...ZF.encode(IF.name)])]):null])},YK=(FF,cF)=>{const IF=Math.max(0,hs(ms(FF),Os)+hs(FF.startTimestampOffset??0,Os)),KF=!HF(cF)||!HF(IF),sF=KF?WI:EI;let AF;if("video"===FF.type&&FF.track.metadata.transformationMatrix)AF=FF.track.metadata.transformationMatrix;else if("video"===FF.type){const{rotation:cF,flip:IF}=FF.track.metadata;AF=((FF,cF,IF)=>{const[KF,sF,,AF,uF]=FF,iF=Math.abs(KF)*cF+Math.abs(AF)*IF,bF=Math.abs(sF)*cF+Math.abs(uF)*IF;return yF(yF(XF(-cF/2,-IF/2),FF),XF(iF/2,bF/2))})(yF(dF(cF??0),[IF?-1:1,0,0,0,1,0,0,0,1]),FF.info.width,FF.info.height)}else AF=TF;let uF=2;!1!==FF.track.metadata.disposition?.default&&(uF|=1);const iF="video"===FF.type?0:"audio"===FF.type?1:"subtitle"===FF.type?2:Fc(FF);return iK("tkhd",+KF,uF,[sF(cF),sF(cF),EI(FF.track.id),EI(0),sF(IF),Array(8).fill(0),jI(0),jI(iF),FK("audio"===FF.type?1:0),jI(0),AK(AF),cK("video"===FF.type?FF.info.width:0),cK("video"===FF.type?FF.info.height:0)])},zK=FF=>{const cF=FF.startTimestampOffset;if(qF(null!==cF),cF>0){const IF=hs(cF,Os),KF=hs(ms(FF),Os),sF=!HF(IF)||!HF(KF),AF=sF?WI:EI,uF=sF?vI:gI;return uK("edts",void 0,[iK("elst",sF?1:0,0,[EI(2),AF(IF),uF(-1),cK(1),AF(KF),uF(0),cK(1)])])}{const KF=hs(-cF,FF.timescale),sF=Math.max(0,hs(ms(FF),Os)+hs(cF,Os)),AF=!((IF=KF)>=-(2**31)&&IF<2**31)||!HF(sF),uF=AF?WI:EI,iF=AF?vI:gI;return uK("edts",void 0,[iK("elst",AF?1:0,0,[EI(1),uF(sF),iF(KF),cK(1)])])}var IF},BK=(FF,cF)=>uK("mdia",void 0,[JK(FF,cF),tK(!0,SK[FF.type],VK[FF.type]),RK(FF)]),JK=(FF,cF)=>{const IF=hs(ms(FF),FF.timescale),KF=!HF(cF)||!HF(IF),sF=KF?WI:EI;return iK("mdhd",+KF,0,[sF(cF),sF(cF),EI(FF.timescale),sF(IF),jI(xs(FF.track.metadata.languageCode??Ic)),jI(0)])},SK={video:"vide",audio:"soun",subtitle:"text"},VK={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},tK=function(FF,cF,IF){let KF=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return iK("hdlr",0,0,[FF?sK("mhlr"):EI(0),sK(cF),sK(KF),EI(0),EI(0),sK(IF,!0)])},RK=FF=>uK("minf",void 0,[pK[FF.type](),fK(),DK(FF)]),pK={video:()=>iK("vmhd",0,1,[jI(0),jI(0),jI(0),jI(0)]),audio:()=>iK("smhd",0,0,[jI(0),jI(0)]),subtitle:()=>iK("nmhd",0,0)},fK=()=>uK("dinf",void 0,[MK()]),MK=()=>iK("dref",0,0,[EI(1)],[eK()]),eK=()=>iK("url ",0,1),DK=FF=>{const cF=FF.compositionTimeOffsetTable.length>1||FF.compositionTimeOffsetTable.some((FF=>0!==FF.sampleCompositionTimeOffset));return uK("stbl",void 0,[LK(FF),jK(FF),cF?WK(FF):null,cF?vK(FF):null,wK(FF),EK(FF),gK(FF),NK(FF)])},LK=FF=>{let cF;if("video"===FF.type)cF=CK(fs(FF.track.source._codec,FF.info.decoderConfig.codec),FF);else if("audio"===FF.type){const IF=es(FF.track.source._codec,FF.info.decoderConfig.codec,FF.muxer.isQuickTime);qF(IF),cF=TK(IF,FF)}else"subtitle"===FF.type&&(cF=ZK(Ls[FF.track.source._codec],FF));return qF(cF),iK("stsd",0,0,[EI(1)],[cF])},CK=(FF,cF)=>uK(FF,[Array(6).fill(0),jI(1),jI(0),jI(0),Array(12).fill(0),jI(cF.info.width),jI(cF.info.height),EI(4718592),EI(4718592),EI(0),jI(1),ZI(18),sK(Lc),Array(13).fill(0),jI(cF.info.hasAlphaChannel?32:24),NI(65535)],[Ms[cF.track.source._codec]?.(cF)??null,aK(cF),EF(cF.info.decoderConfig.colorSpace)?null:qK(cF),xK(cF)]),xK=FF=>0===FF.avgBitrate&&0===FF.maxBitrate?null:uK("btrt",[EI(0),EI(FF.maxBitrate),EI(FF.avgBitrate)]),aK=FF=>FF.info.pixelAspectRatio.num===FF.info.pixelAspectRatio.den?null:uK("pasp",[EI(FF.info.pixelAspectRatio.num),EI(FF.info.pixelAspectRatio.den)]),qK=FF=>{const cF=FF.info.decoderConfig.colorSpace;return uK("colr",[sK(FF.muxer.isQuickTime?"nclc":"nclx"),jI(null!=cF?.primaries?jF[cF.primaries]:2),jI(null!=cF?.transfer?NF[cF.transfer]:2),jI(null!=cF?.matrix?wF[cF.matrix]:2),FF.muxer.isQuickTime?[]:ZI((cF?.fullRange?1:0)<<7)])},PK=FF=>{if(!FF.info.decoderConfig)return null;const cF=FF.info.decoderConfig,IF=cF.codec.split("."),KF=Number(IF[1]),sF=Number(IF[2]),AF=(Number(IF[3])<<4)+((IF[4]?Number(IF[4]):1)<<1)+(IF[8]?Number(IF[8]):Number(cF.colorSpace?.fullRange??0)),uF=IF[5]?Number(IF[5]):cF.colorSpace?.primaries?jF[cF.colorSpace.primaries]:1,iF=IF[6]?Number(IF[6]):cF.colorSpace?.transfer?NF[cF.colorSpace.transfer]:1,bF=IF[7]?Number(IF[7]):cF.colorSpace?.matrix?wF[cF.colorSpace.matrix]:1;return iK("vpcC",1,0,[ZI(KF),ZI(sF),ZI(AF),ZI(uF),ZI(iF),ZI(bF),jI(0)])},TK=(FF,cF)=>{let IF,KF=0,sF=16;const AF=kI.includes(cF.track.source._codec);if(AF){const FF=cF.track.source._codec,{sampleSize:IF}=RI(FF);sF=8*IF,sF>16&&(KF=1)}if(cF.muxer.isQuickTime&&(KF=1),0===KF)IF=[Array(6).fill(0),jI(1),jI(KF),jI(0),EI(0),jI(cF.info.numberOfChannels),jI(sF),jI(0),jI(0),jI(cF.info.sampleRate<65536?cF.info.sampleRate:0),jI(0)];else{const FF=AF?0:-2;IF=[Array(6).fill(0),jI(1),jI(KF),jI(0),EI(0),jI(cF.info.numberOfChannels),jI(Math.min(sF,16)),NI(FF),jI(0),jI(cF.info.sampleRate<65536?cF.info.sampleRate:0),jI(0),AF?[EI(1),EI(sF/8),EI(cF.info.numberOfChannels*sF/8)]:[EI(0),EI(0),EI(0)],EI(2)]}return uK(FF,IF,[Ds(cF.track.source._codec,cF.muxer.isQuickTime)?.(cF)??null,xK(cF)])},dK=FF=>{let cF;switch(FF.track.source._codec){case"aac":cF=64;break;case"mp3":cF=107;break;case"vorbis":cF=221;break;default:throw new Error(`Unhandled audio codec: ${FF.track.source._codec}`)}let IF=[...ZI(cF),...ZI(21),...wI(0),...EI(FF.maxBitrate),...EI(FF.avgBitrate)];if(FF.info.decoderConfig.description){const cF=hF(FF.info.decoderConfig.description);IF=[...IF,...ZI(5),...KK(cF.byteLength),...cF]}return IF=[...jI(1),...ZI(0),...ZI(4),...KK(IF.length),...IF,...ZI(6),...ZI(1),...ZI(2)],IF=[...ZI(3),...KK(IF.length),...IF],iK("esds",0,0,IF)},XK=FF=>uK("wave",void 0,[yK(FF),lK(FF),uK("\\0\\0\\0\\0")]),yK=FF=>uK("frma",[sK(es(FF.track.source._codec,FF.info.decoderConfig.codec,FF.muxer.isQuickTime))]),lK=FF=>{const{littleEndian:cF}=RI(FF.track.source._codec);return uK("enda",[jI(+cF)])},HK=FF=>{let cF=FF.info.numberOfChannels,IF=3840,KF=FF.info.sampleRate,sF=0,AF=0,uF=new Uint8Array(0);const iF=FF.info.decoderConfig?.description;if(iF){qF(iF.byteLength>=18);const FF=hF(iF),bF=Ec(FF);cF=bF.outputChannelCount,IF=bF.preSkip,KF=bF.inputSampleRate,sF=bF.outputGain,AF=bF.channelMappingFamily,bF.channelMappingTable&&(uF=bF.channelMappingTable)}return uK("dOps",[ZI(0),ZI(cF),jI(IF),EI(KF),NI(sF),ZI(AF),...uF])},OK=FF=>{const cF=FF.info.decoderConfig?.description;qF(cF);const IF=hF(cF);return iK("dfLa",0,0,[...IF.subarray(4)])},UK=FF=>{const{littleEndian:cF,sampleSize:IF}=RI(FF.track.source._codec);return iK("pcmC",0,0,[ZI(+cF),ZI(8*IF)])},hK=FF=>{qF(FF.info.primingPacket);const cF=(FF=>{if(FF.length<7)return null;if(11!==FF[0]||119!==FF[1])return null;const cF=new Bc(FF);cF.skipBits(16),cF.skipBits(16);const IF=cF.readBits(2);if(3===IF)return null;const KF=cF.readBits(6),sF=cF.readBits(5);if(sF>8)return null;const AF=cF.readBits(3),uF=cF.readBits(3);return 0!==(1&uF)&&1!==uF&&cF.skipBits(2),0!==(4&uF)&&cF.skipBits(2),2===uF&&cF.skipBits(2),{fscod:IF,bsid:sF,bsmod:AF,acmod:uF,lfeon:cF.readBits(1),bitRateCode:Math.floor(KF/2)}})(FF.info.primingPacket.data);if(!cF)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const IF=new Uint8Array(3),KF=new Bc(IF);return KF.writeBits(2,cF.fscod),KF.writeBits(5,cF.bsid),KF.writeBits(3,cF.bsmod),KF.writeBits(3,cF.acmod),KF.writeBits(1,cF.lfeon),KF.writeBits(5,cF.bitRateCode),KF.writeBits(5,0),uK("dac3",[...IF])},mK=FF=>{qF(FF.info.primingPacket);const cF=(FF=>{if(FF.length<6)return null;if(11!==FF[0]||119!==FF[1])return null;const cF=new Bc(FF);cF.skipBits(16);const IF=cF.readBits(2);if(cF.skipBits(3),0!==IF&&2!==IF)return null;const KF=cF.readBits(11),sF=cF.readBits(2);let AF,uF=0;3===sF?(uF=cF.readBits(2),AF=3):AF=cF.readBits(2);const iF=cF.readBits(3),bF=cF.readBits(1),oF=cF.readBits(5);if(oF<11||oF>16)return null;const rF=Wc[AF];let GF;return GF=sF<3?ec[sF]/1e3:Dc[uF]/1e3,{dataRate:Math.round((KF+1)*GF/(16*rF)),substreams:[{fscod:sF,fscod2:uF,bsid:oF,bsmod:0,acmod:iF,lfeon:bF,numDepSub:0,chanLoc:0}]}})(FF.info.primingPacket.data);if(!cF)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let IF=16;for(const uF of cF.substreams)IF+=23,uF.numDepSub>0?IF+=9:IF+=1;const KF=Math.ceil(IF/8),sF=new Uint8Array(KF),AF=new Bc(sF);AF.writeBits(13,cF.dataRate),AF.writeBits(3,cF.substreams.length-1);for(const uF of cF.substreams)AF.writeBits(2,uF.fscod),AF.writeBits(5,uF.bsid),AF.writeBits(1,0),AF.writeBits(1,0),AF.writeBits(3,uF.bsmod),AF.writeBits(3,uF.acmod),AF.writeBits(1,uF.lfeon),AF.writeBits(3,0),AF.writeBits(4,uF.numDepSub),uF.numDepSub>0?AF.writeBits(9,uF.chanLoc):AF.writeBits(1,0);return uK("dec3",[...sF])},nK=FF=>{qF(FF.info.primingPacket);const cF=iI(FF.info.primingPacket.data);if(!cF)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return uK("ddts",[...rI(cF)])},ZK=(FF,cF)=>uK(FF,[Array(6).fill(0),jI(1)],[Cs[cF.track.source._codec](cF),xK(cF)]),jK=FF=>iK("stts",0,0,[EI(FF.timeToSampleTable.length),FF.timeToSampleTable.map((FF=>[EI(FF.sampleCount),EI(FF.sampleDelta)]))]),NK=FF=>{if(FF.samples.every((FF=>"key"===FF.type)))return null;const cF=[...FF.samples.entries()].filter((FF=>{let[,cF]=FF;return"key"===cF.type}));return iK("stss",0,0,[EI(cF.length),cF.map((FF=>{let[cF]=FF;return EI(cF+1)}))])},wK=FF=>iK("stsc",0,0,[EI(FF.compactlyCodedChunkTable.length),FF.compactlyCodedChunkTable.map((FF=>[EI(FF.firstChunk),EI(FF.samplesPerChunk),EI(1)]))]),EK=FF=>{if("audio"===FF.type&&FF.info.requiresPcmTransformation){const{sampleSize:cF}=RI(FF.track.source._codec);return iK("stsz",0,0,[EI(cF*FF.info.numberOfChannels),EI(FF.samples.reduce(((cF,IF)=>cF+hs(IF.duration,FF.timescale)),0))])}return iK("stsz",0,0,[EI(0),EI(FF.samples.length),FF.samples.map((FF=>EI(FF.size)))])},gK=FF=>FF.finalizedChunks.length>0&&lF(FF.finalizedChunks).offset>=2**32?iK("co64",0,0,[EI(FF.finalizedChunks.length),FF.finalizedChunks.map((FF=>WI(FF.offset)))]):iK("stco",0,0,[EI(FF.finalizedChunks.length),FF.finalizedChunks.map((FF=>EI(FF.offset)))]),WK=FF=>iK("ctts",1,0,[EI(FF.compositionTimeOffsetTable.length),FF.compositionTimeOffsetTable.map((FF=>[EI(FF.sampleCount),gI(FF.sampleCompositionTimeOffset)]))]),vK=FF=>{let cF=1/0,IF=-1/0,KF=1/0,sF=-1/0;qF(FF.compositionTimeOffsetTable.length>0),qF(FF.samples.length>0);for(let uF=0;uF<FF.compositionTimeOffsetTable.length;uF++){const KF=FF.compositionTimeOffsetTable[uF];cF=Math.min(cF,KF.sampleCompositionTimeOffset),IF=Math.max(IF,KF.sampleCompositionTimeOffset)}for(let uF=0;uF<FF.samples.length;uF++){const cF=FF.samples[uF];KF=Math.min(KF,hs(cF.timestamp,FF.timescale)),sF=Math.max(sF,hs(cF.timestamp+cF.duration,FF.timescale))}const AF=Math.max(-cF,0);return sF>=2**31?null:iK("cslg",0,0,[gI(AF),gI(cF),gI(IF),gI(KF),gI(sF)])},Fs=FF=>uK("mvex",void 0,FF.map(cs)),cs=FF=>iK("trex",0,0,[EI(FF.track.id),EI(1),EI(0),EI(0),EI(0)]),Is=(FF,cF)=>uK("moof",void 0,[Ks(FF),...cF.map(As)]),Ks=FF=>iK("mfhd",0,0,[EI(FF)]),ss=FF=>{let cF=0,IF=0;const KF="delta"===FF.type;return IF|=+KF,cF|=KF?1:2,cF<<24|IF<<16},As=FF=>uK("traf",void 0,[us(FF),is(FF),bs(FF)]),us=FF=>{qF(FF.currentChunk);let cF=0;cF|=8,cF|=16,cF|=32,cF|=131072;const IF=FF.currentChunk.samples[1]??FF.currentChunk.samples[0],KF={duration:IF.timescaleUnitsToNextSample,size:IF.size,flags:ss(IF)};return iK("tfhd",0,131128,[EI(FF.track.id),EI(KF.duration),EI(KF.size),EI(KF.flags)])},is=FF=>(qF(FF.currentChunk),iK("tfdt",1,0,[WI(hs(FF.currentChunk.startTimestamp,FF.timescale))])),bs=FF=>{qF(FF.currentChunk);const cF=FF.currentChunk.samples.map((FF=>FF.timescaleUnitsToNextSample)),IF=FF.currentChunk.samples.map((FF=>FF.size)),KF=FF.currentChunk.samples.map(ss),sF=FF.currentChunk.samples.map((cF=>hs(cF.timestamp-cF.decodeTimestamp,FF.timescale))),AF=new Set(cF),uF=new Set(IF),iF=new Set(KF),bF=new Set(sF),oF=2===iF.size&&KF[0]!==KF[1],rF=AF.size>1,GF=uF.size>1,kF=!oF&&iF.size>1,QF=bF.size>1||[...bF].some((FF=>0!==FF));let YF=0;return YF|=1,YF|=4*+oF,YF|=256*+rF,YF|=512*+GF,YF|=1024*+kF,YF|=2048*+QF,iK("trun",1,YF,[EI(FF.currentChunk.samples.length),EI(FF.currentChunk.offset-FF.currentChunk.moofOffset||0),oF?EI(KF[0]):[],FF.currentChunk.samples.map(((FF,AF)=>[rF?EI(cF[AF]):[],GF?EI(IF[AF]):[],kF?EI(KF[AF]):[],QF?gI(sF[AF]):[]]))])},os=FF=>iK("tfra",1,0,[EI(FF.track.id),EI(63),EI(FF.finalizedChunks.length),FF.finalizedChunks.map((cF=>[WI(hs(cF.samples[0].timestamp,FF.timescale)),WI(cF.moofOffset),EI(cF.trafIndex+1),EI(1),EI(1)]))]),rs=()=>iK("mfro",0,0,[EI(0)]),Gs=()=>uK("vtte"),ks=(FF,cF,IF,KF,sF)=>uK("vttc",void 0,[null!==sF?uK("vsid",[gI(sF)]):null,null!==IF?uK("iden",[...ZF.encode(IF)]):null,null!==cF?uK("ctim",[...ZF.encode(UI(cF))]):null,null!==KF?uK("sttg",[...ZF.encode(KF)]):null,uK("payl",[...ZF.encode(FF)])]),Qs=FF=>uK("vtta",[...ZF.encode(FF)]),Ys=FF=>{const cF=[],IF=FF.format._options.metadataFormat??"auto",KF=FF.output._metadataTags;if("mdir"===IF||"auto"===IF&&!FF.isQuickTime){const FF=ts(KF);FF&&cF.push(FF)}else if("mdta"===IF){const FF=Rs(KF);FF&&cF.push(FF)}else("udta"===IF||"auto"===IF&&FF.isQuickTime)&&zs(cF,FF.output._metadataTags);return 0===cF.length?null:uK("udta",void 0,cF)},zs=(FF,cF)=>{for(const{key:IF,value:KF}of bc(cF))switch(IF){case"title":FF.push(Bs("\\xa9nam",KF));break;case"description":FF.push(Bs("\\xa9des",KF));break;case"artist":FF.push(Bs("\\xa9ART",KF));break;case"album":FF.push(Bs("\\xa9alb",KF));break;case"albumArtist":FF.push(Bs("albr",KF));break;case"genre":FF.push(Bs("\\xa9gen",KF));break;case"date":FF.push(Bs("\\xa9day",KF.toISOString().slice(0,10)));break;case"comment":FF.push(Bs("\\xa9cmt",KF));break;case"lyrics":FF.push(Bs("\\xa9lyr",KF));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Fc(IF)}if(cF.raw)for(const IF in cF.raw){const KF=cF.raw[IF];null==KF||4!==IF.length||FF.some((FF=>FF.type===IF))||("string"===typeof KF?FF.push(Bs(IF,KF)):KF instanceof Uint8Array&&FF.push(uK(IF,Array.from(KF))))}},Bs=(FF,cF)=>{const IF=ZF.encode(cF);return uK(FF,[jI(IF.length),jI(xs("und")),Array.from(IF)])},Ss={"image/jpeg":13,"image/png":14,"image/bmp":27},Vs=(FF,cF)=>{const IF=[];for(const{key:KF,value:sF}of bc(FF))switch(KF){case"title":IF.push({key:cF?"title":"\\xa9nam",value:ps(sF)});break;case"description":IF.push({key:cF?"description":"\\xa9des",value:ps(sF)});break;case"artist":IF.push({key:cF?"artist":"\\xa9ART",value:ps(sF)});break;case"album":IF.push({key:cF?"album":"\\xa9alb",value:ps(sF)});break;case"albumArtist":IF.push({key:cF?"album_artist":"aART",value:ps(sF)});break;case"comment":IF.push({key:cF?"comment":"\\xa9cmt",value:ps(sF)});break;case"genre":IF.push({key:cF?"genre":"\\xa9gen",value:ps(sF)});break;case"beatsPerMinute":cF||IF.push({key:"tmpo",value:uK("data",[EI(21),EI(0),jI(sF)])});break;case"lyrics":IF.push({key:cF?"lyrics":"\\xa9lyr",value:ps(sF)});break;case"date":IF.push({key:cF?"date":"\\xa9day",value:ps(sF.toISOString().slice(0,10))});break;case"images":for(const FF of sF)"coverFront"===FF.kind&&IF.push({key:"covr",value:uK("data",[EI(Ss[FF.mimeType]??0),EI(0),Array.from(FF.data)])});break;case"trackNumber":if(cF){const cF=void 0!==FF.tracksTotal?`${sF}/${FF.tracksTotal}`:sF.toString();IF.push({key:"track",value:ps(cF)})}else IF.push({key:"trkn",value:uK("data",[EI(0),EI(0),jI(0),jI(sF),jI(FF.tracksTotal??0),jI(0)])});break;case"discNumber":cF||IF.push({key:"disc",value:uK("data",[EI(0),EI(0),jI(0),jI(sF),jI(FF.discsTotal??0),jI(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:Fc(KF)}if(FF.raw)for(const KF in FF.raw){const sF=FF.raw[KF];null==sF||!cF&&4!==KF.length||IF.some((FF=>FF.key===KF))||("string"===typeof sF?IF.push({key:KF,value:ps(sF)}):sF instanceof Uint8Array?IF.push({key:KF,value:uK("data",[EI(0),EI(0),Array.from(sF)])}):sF instanceof Yc&&IF.push({key:KF,value:uK("data",[EI(Ss[sF.mimeType]??0),EI(0),Array.from(sF.data)])}))}return IF},ts=FF=>{const cF=Vs(FF,!1);return 0===cF.length?null:iK("meta",0,0,void 0,[tK(!1,"mdir","","appl"),uK("ilst",void 0,cF.map((FF=>uK(FF.key,void 0,[FF.value]))))])},Rs=FF=>{const cF=Vs(FF,!0);return 0===cF.length?null:uK("meta",void 0,[tK(!1,"mdta",""),iK("keys",0,0,[EI(cF.length)],cF.map((FF=>uK("mdta",[...ZF.encode(FF.key)])))),uK("ilst",void 0,cF.map(((FF,cF)=>{const IF=String.fromCharCode(...EI(cF+1));return uK(IF,void 0,[FF.value])})))])},ps=FF=>uK("data",[EI(1),EI(0),...ZF.encode(FF)]),fs=(FF,cF)=>{switch(FF){case"avc":return cF.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return cF}},Ms={avc:FF=>FF.info.decoderConfig&&uK("avcC",[...hF(FF.info.decoderConfig.description)]),hevc:FF=>FF.info.decoderConfig&&uK("hvcC",[...hF(FF.info.decoderConfig.description)]),vp8:PK,vp9:PK,av1:FF=>uK("av1C",VI(FF.info.decoderConfig.codec)),prores:null},es=(FF,cF,IF)=>{switch(FF){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return cF}if(IF)switch(FF){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(FF){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Ds=(FF,cF)=>{switch(FF){case"aac":case"mp3":case"vorbis":return dK;case"opus":return HK;case"flac":return OK;case"ac3":return hK;case"eac3":return mK;case"dts":return nK}if(cF)switch(FF){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return XK}else switch(FF){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return UK}return null},Ls={webvtt:"wvtt"},Cs={webvtt:FF=>uK("vttC",[...ZF.encode(FF.info.config.description)])},xs=FF=>{qF(3===FF.length);let cF=0;for(let IF=0;IF<3;IF++)cF<<=5,cF+=FF.charCodeAt(IF)-96;return cF};class as{constructor(FF,cF){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,FF._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=FF,FF._setMonotonicity(cF),FF._writerAcquired=!0}start(){qF(!this.started),this.target._start(),this.started=!0}write(FF){qF(this.started&&!this.finalized),this.maybeTrackWrites(FF),this.target._write(FF,this.pos),this.pos+=FF.byteLength}seek(FF){this.pos=FF}getPos(){return this.pos}async flush(){return qF(this.started&&!this.finalized),this.target._flush()}async finalize(){qF(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(FF){if(!this.trackedWrites)return;let cF=this.getPos();if(cF<this.trackedStart){if(cF+FF.byteLength<=this.trackedStart)return;FF=FF.subarray(this.trackedStart-cF),cF=0}const IF=cF+FF.byteLength-this.trackedStart;let KF=this.trackedWrites.byteLength;for(;KF<IF;)KF*=2;if(KF!==this.trackedWrites.byteLength){const FF=new Uint8Array(KF);FF.set(this.trackedWrites,0),this.trackedWrites=FF}this.trackedWrites.set(FF,cF-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,cF+FF.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const FF={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,FF}}IF(10);class qs extends kc{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(FF){!1!==this._monotonicity&&(this._monotonicity=FF)}_dispatchWrite(FF,cF){this.onwrite?.(FF,cF),this._emit("write",{start:FF,end:cF})}slice(FF){if(!Number.isInteger(FF)||FF<0)throw new TypeError("offset must be a non-negative integer.");return new ys(this,FF)}}const Ps=65536,Ts=2**32;class ds extends qs{constructor(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!FF||"object"!==typeof FF)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==FF.onFinalize&&"function"!==typeof FF.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=FF,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Ps,{maxByteLength:Ts})}catch{this._buffer=new ArrayBuffer(Ps),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Ps);this._bytes=new Uint8Array(this._buffer)}_ensureSize(FF){let cF=this._buffer.byteLength;for(;cF<FF;)cF*=2;if(cF!==this._buffer.byteLength){if(cF>Ts)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(cF);else{const FF=new ArrayBuffer(cF),IF=new Uint8Array(FF);IF.set(this._bytes,0),this._buffer=FF,this._bytes=IF}}}_start(){}_write(FF,cF){this._ensureSize(cF+FF.byteLength),this._bytes.set(FF,cF),this._maxPos=Math.max(this._maxPos,cF+FF.byteLength),this._dispatchWrite(cF,cF+FF.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(FF,cF){return this._bytes.slice(FF,cF)}}class Xs extends qs{_start(){}_write(FF,cF){this._dispatchWrite(cF,cF+FF.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class ys extends qs{constructor(FF,cF){super(),this._baseTarget=FF,this._offset=cF}_start(){}_write(FF,cF){this._baseTarget._write(FF,this._offset+cF),this._dispatchWrite(cF,cF+FF.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(FF){super._setMonotonicity(FF),this._baseTarget._setMonotonicity(FF)}}class ls{constructor(FF,cF){if(this.rootPath=FF,this.getTarget=cF,"string"!==typeof FF)throw new TypeError("rootPath must be a string.");if("function"!==typeof cF)throw new TypeError("getTarget must be a function.")}}const Hs=FF=>{const cF=FF.filePos,IF=XI(FF,9),KF=new Bc(IF);if(4095!==KF.readBits(12))return null;KF.skipBits(1);if(0!==KF.readBits(2))return null;const sF=KF.readBits(1),AF=KF.readBits(2)+1,uF=KF.readBits(4);if(15===uF)return null;KF.skipBits(1);const iF=KF.readBits(3);if(0===iF)throw new Error("ADTS frames with channel configuration 0 are not supported.");KF.skipBits(1),KF.skipBits(1),KF.skipBits(1),KF.skipBits(1);const bF=KF.readBits(13);KF.skipBits(11);const oF=KF.readBits(2)+1;if(1!==oF)throw new Error("ADTS frames with more than one AAC frame are not supported.");let rF=null;return 1===sF?FF.filePos-=2:rF=KF.readBits(16),{objectType:AF,samplingFrequencyIndex:uF,channelConfiguration:iF,frameLength:bF,numberOfAacFrames:oF,crcCheck:rF,startPos:cF}},Os=57600,Us=FF=>{const cF={},IF=FF.track;return void 0!==IF.metadata.name&&(cF.name=IF.metadata.name),cF},hs=function(FF,cF){const IF=FF*cF;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(IF):IF},ms=FF=>{if(0===FF.samples.length)return 0;let cF=1/0,IF=-1/0;for(let KF=0;KF<FF.samples.length;KF++){const sF=FF.samples[KF];sF.timestamp<cF&&(cF=sF.timestamp),sF.timestamp+sF.duration>IF&&(IF=sF.timestamp+sF.duration)}return cF===1/0?0:IF-cF};class ns extends HI{constructor(FF,cF){super(FF),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new ds,this.auxWriter=new as(this.auxTarget,!1),this.auxBoxWriter=new hI(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=vF(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=cF,this.formatOptions={...cF._options},this.isQuickTime=cF instanceof zA,this.isCmaf=cF instanceof YA,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(cF instanceof YA?1/0:1),this.auxWriter.start()}async start(){const FF=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((FF=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:FF instanceof ds)),this.boxWriter=new hI(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof ds&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const FF=await this.output._getInitTarget(),cF=new as(FF,!0);cF.start(),this.initWriter=cF,this.initBoxWriter=new hI(cF)}const cF=this.output.tracks.some((FF=>FF.isVideoTrack()&&"avc"===FF.source._codec));{const FF=this.initBoxWriter??this.boxWriter;if(qF(FF),this.formatOptions.onFtyp&&FF.writer.startTrackingWrites(),FF.writeBox((FF=>{const cF=512;return FF.isQuickTime?uK("ftyp",[sK("qt  "),EI(cF),sK("qt  ")]):FF.fragmented?FF.cmaf?uK("ftyp",[sK("iso5"),EI(cF),sK("iso5"),sK("iso6"),sK("mp41"),sK("cmfc"),sK("dash")]):uK("ftyp",[sK("iso5"),EI(cF),sK("iso5"),sK("iso6"),sK("mp41")]):uK("ftyp",[sK("isom"),EI(cF),sK("isom"),FF.holdsAvc?sK("avc1"):[],sK("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:cF,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:cF,start:IF}=FF.writer.stopTrackingWrites();this.formatOptions.onFtyp(cF,IF)}this.ftypSize=FF.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const IF of this.output.tracks)if(void 0===IF.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(qF(this.writer),qF(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=rK(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const IF of this.output.tracks)IF.isVideoTrack()&&IF.metadata.decoderConfig?this.getVideoTrackData(IF,IF.metadata.primingPacket??null,{decoderConfig:IF.metadata.decoderConfig}):IF.isAudioTrack()&&IF.metadata.decoderConfig&&this.getAudioTrackData(IF,IF.metadata.primingPacket??null,{decoderConfig:IF.metadata.decoderConfig});FF()}allTracksAreKnown(){for(const FF of this.output.tracks)if(!FF.source._closed&&!this.trackDatas.some((cF=>cF.track===FF)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const FF=this.trackDatas.map((FF=>{if("video"===FF.type)return FF.info.decoderConfig.codec;if("audio"===FF.type)return FF.info.decoderConfig.codec;return{webvtt:"wvtt"}[FF.track.source._codec]}));return(FF=>{let cF=(FF.hasVideo?"video/":FF.hasAudio?"audio/":"application/")+(FF.isQuickTime?"quicktime":"mp4");FF.codecStrings.length>0&&(cF+=`; codecs="${[...new Set(FF.codecStrings)].join(", ")}"`);return cF})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((FF=>"video"===FF.type)),hasAudio:this.trackDatas.some((FF=>"audio"===FF.type)),codecStrings:FF})}getVideoTrackData(FF,cF,IF){const KF=this.trackDatas.find((cF=>cF.track===FF));if(KF)return KF;CI(IF,FF.source._codec),qF(IF),qF(IF.decoderConfig);const sF={...IF.decoderConfig};qF(void 0!==sF.codedWidth),qF(void 0!==sF.codedHeight);let AF=!1;if("avc"!==FF.source._codec||sF.description){if("hevc"===FF.source._codec&&!sF.description){if(!cF)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const FF=Oc(cF.data);if(!FF)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");sF.description=(FF=>{const cF=[];cF.push(FF.configurationVersion),cF.push((3&FF.generalProfileSpace)<<6|(1&FF.generalTierFlag)<<5|31&FF.generalProfileIdc),cF.push(FF.generalProfileCompatibilityFlags>>>24&255),cF.push(FF.generalProfileCompatibilityFlags>>>16&255),cF.push(FF.generalProfileCompatibilityFlags>>>8&255),cF.push(255&FF.generalProfileCompatibilityFlags),cF.push(...FF.generalConstraintIndicatorFlags),cF.push(255&FF.generalLevelIdc),cF.push(240|FF.minSpatialSegmentationIdc>>8&15),cF.push(255&FF.minSpatialSegmentationIdc),cF.push(252|3&FF.parallelismType),cF.push(252|3&FF.chromaFormatIdc),cF.push(248|7&FF.bitDepthLumaMinus8),cF.push(248|7&FF.bitDepthChromaMinus8),cF.push(FF.avgFrameRate>>8&255),cF.push(255&FF.avgFrameRate),cF.push((3&FF.constantFrameRate)<<6|(7&FF.numTemporalLayers)<<3|(1&FF.temporalIdNested)<<2|3&FF.lengthSizeMinusOne),cF.push(255&FF.arrays.length);for(const IF of FF.arrays){cF.push((1&IF.arrayCompleteness)<<7|63&IF.nalUnitType),cF.push(IF.nalUnits.length>>8&255),cF.push(255&IF.nalUnits.length);for(const FF of IF.nalUnits){cF.push(FF.length>>8&255),cF.push(255&FF.length);for(let IF=0;IF<FF.length;IF++)cF.push(FF[IF])}}return new Uint8Array(cF)})(FF),AF=!0}}else{if(!cF)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const FF=dc(cF.data);if(!FF)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");sF.description=(FF=>{const cF=[];cF.push(FF.configurationVersion),cF.push(FF.avcProfileIndication),cF.push(FF.profileCompatibility),cF.push(FF.avcLevelIndication),cF.push(252|3&FF.lengthSizeMinusOne),cF.push(224|31&FF.sequenceParameterSets.length);for(const IF of FF.sequenceParameterSets){const FF=IF.byteLength;cF.push(FF>>8),cF.push(255&FF);for(let KF=0;KF<FF;KF++)cF.push(IF[KF])}cF.push(FF.pictureParameterSets.length);for(const IF of FF.pictureParameterSets){const FF=IF.byteLength;cF.push(FF>>8),cF.push(255&FF);for(let KF=0;KF<FF;KF++)cF.push(IF[KF])}if((100===FF.avcProfileIndication||110===FF.avcProfileIndication||122===FF.avcProfileIndication||144===FF.avcProfileIndication)&&null!==FF.chromaFormat){qF(null!==FF.bitDepthLumaMinus8),qF(null!==FF.bitDepthChromaMinus8),qF(null!==FF.sequenceParameterSetExt),cF.push(252|3&FF.chromaFormat),cF.push(248|7&FF.bitDepthLumaMinus8),cF.push(248|7&FF.bitDepthChromaMinus8),cF.push(FF.sequenceParameterSetExt.length);for(const IF of FF.sequenceParameterSetExt){const FF=IF.byteLength;cF.push(FF>>8),cF.push(255&FF);for(let KF=0;KF<FF;KF++)cF.push(IF[KF])}}return new Uint8Array(cF)})(FF),AF=!0}const uF=((FF,cF)=>{const IF=FF<0?-1:1;let KF=0,sF=1,AF=1,uF=0,iF=FF=Math.abs(FF);for(;;){const FF=Math.floor(iF),bF=FF*AF+KF,oF=FF*uF+sF;if(oF>cF)return{num:IF*AF,den:uF};if(KF=AF,sF=uF,AF=bF,uF=oF,iF=1/(iF-FF),!isFinite(iF))break}return{num:IF*AF,den:uF}})(1/(FF.metadata.frameRate??Os),1e6).den,iF=sF.displayAspectWidth,bF=sF.displayAspectHeight,oF=void 0===iF||void 0===bF?{num:1,den:1}:rc({num:iF*sF.codedHeight,den:bF*sF.codedWidth}),rF="ap4h"===sF.codec||"ap4x"===sF.codec,GF={muxer:this,track:FF,type:"video",info:{width:sF.codedWidth,height:sF.codedHeight,pixelAspectRatio:oF,decoderConfig:sF,requiresAnnexBTransformation:AF,hasAlphaChannel:rF},timescale:uF,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:FF.source._nominalBitrate??FF.metadata.averageBitrate??0,maxBitrate:FF.source._nominalBitrate??FF.metadata.bitrate??0};return this.trackDatas.push(GF),this.trackDatas.sort(((FF,cF)=>FF.track.id-cF.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),GF}getAudioTrackData(FF,cF,IF){const KF=this.trackDatas.find((cF=>cF.track===FF));if(KF)return KF;aI(IF,FF.source._codec),qF(IF),qF(IF.decoderConfig);const sF={...IF.decoderConfig};let AF=!1;if("aac"===FF.source._codec&&!sF.description){if(!cF)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const FF=Hs(TI.tempFromBytes(cF.data));if(!FF)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const IF=Jc[FF.samplingFrequencyIndex],KF=Sc[FF.channelConfiguration];if(void 0===IF||void 0===KF)throw new Error("Invalid ADTS frame header.");sF.description=Vc({objectType:FF.objectType,outputSampleRate:IF,outputNumberOfChannels:KF}),AF=!0}if(!cF){if("ac3"===FF.source._codec||"eac3"===FF.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===FF.source._codec)throw new Error("DTS requires a priming packet.")}const uF={muxer:this,track:FF,type:"audio",info:{numberOfChannels:IF.decoderConfig.numberOfChannels,sampleRate:IF.decoderConfig.sampleRate,decoderConfig:sF,requiresPcmTransformation:!this.isFragmented&&kI.includes(FF.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:AF,primingPacket:cF},timescale:sF.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:FF.source._nominalBitrate??FF.metadata.averageBitrate??0,maxBitrate:FF.source._nominalBitrate??FF.metadata.bitrate??0};return this.trackDatas.push(uF),this.trackDatas.sort(((FF,cF)=>FF.track.id-cF.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),uF}getSubtitleTrackData(FF,cF){const IF=this.trackDatas.find((cF=>cF.track===FF));if(IF)return IF;qI(cF),qF(cF),qF(cF.config);const KF={muxer:this,track:FF,type:"subtitle",info:{config:cF.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:FF.source._nominalBitrate??FF.metadata.averageBitrate??0,maxBitrate:FF.source._nominalBitrate??FF.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(KF),this.trackDatas.sort(((FF,cF)=>FF.track.id-cF.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),KF}async addEncodedVideoPacket(FF,cF,IF){const KF=await this.mutex.acquire();try{const KF=this.getVideoTrackData(FF,cF,IF);let sF=cF.data;if(KF.info.requiresAnnexBTransformation){const FF=[...ac(sF)].map((FF=>sF.subarray(FF.offset,FF.offset+FF.length)));if(0===FF.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");sF=Tc(FF,4)}this.validateTimestamp(KF.track,cF.timestamp,"key"===cF.type);const AF=this.createSampleForTrack(KF,sF,cF.timestamp,cF.duration,cF.type);await this.registerSample(KF,AF)}finally{KF()}}async addEncodedAudioPacket(FF,cF,IF){const KF=await this.mutex.acquire();try{const KF=this.getAudioTrackData(FF,cF,IF);let sF=cF.data;if(KF.info.requiresAdtsStripping){const FF=Hs(TI.tempFromBytes(sF));if(!FF)throw new Error("Expected ADTS frame, didn\'t get one.");const cF=null===FF.crcCheck?7:9;sF=sF.subarray(cF)}this.validateTimestamp(KF.track,cF.timestamp,"key"===cF.type);let AF=cF.timestamp,uF=cF.duration;if(KF.info.requiresPcmTransformation){const FF=RI(KF.info.decoderConfig.codec).sampleSize*KF.info.numberOfChannels;if(uF=sF.byteLength/FF/KF.info.sampleRate,null!==KF.info.expectedNextPcmPacketTimestamp){const FF=AF-KF.info.expectedNextPcmPacketTimestamp;if(FF<.01)AF=KF.info.expectedNextPcmPacketTimestamp;else{const cF=await this.padWithSilence(KF,KF.info.expectedNextPcmPacketTimestamp,FF);AF=KF.info.expectedNextPcmPacketTimestamp+cF}}KF.info.expectedNextPcmPacketTimestamp=AF+uF}const iF=this.createSampleForTrack(KF,sF,AF,uF,cF.type);await this.registerSample(KF,iF)}finally{KF()}}async padWithSilence(FF,cF,IF){const KF=hs(IF,FF.timescale);if(IF=KF/FF.timescale,KF>0){const{sampleSize:sF,silentValue:AF}=RI(FF.info.decoderConfig.codec),uF=KF*FF.info.numberOfChannels,iF=new Uint8Array(sF*uF).fill(AF),bF=this.createSampleForTrack(FF,new Uint8Array(iF.buffer),cF,IF,"key");await this.registerSample(FF,bF)}return IF}async addSubtitleCue(FF,cF,IF){const KF=await this.mutex.acquire();try{const KF=this.getSubtitleTrackData(FF,IF);this.validateTimestamp(KF.track,cF.timestamp,!0),"webvtt"===FF.source._codec&&(KF.cueQueue.push(cF),await this.processWebVTTCues(KF,cF.timestamp))}finally{KF()}}async processWebVTTCues(FF,cF){for(;FF.cueQueue.length>0;){FF.lastCueEndTimestamp??=Math.min(0,FF.cueQueue[0].timestamp);const IF=new Set([]);for(const bF of FF.cueQueue)qF(bF.timestamp<=cF),qF(FF.lastCueEndTimestamp<=bF.timestamp+bF.duration),IF.add(Math.max(bF.timestamp,FF.lastCueEndTimestamp)),IF.add(bF.timestamp+bF.duration);const KF=[...IF].sort(((FF,cF)=>FF-cF)),sF=KF[0],AF=KF[1]??sF;if(cF<AF)break;if(FF.lastCueEndTimestamp<sF){this.auxWriter.seek(0);const cF=Gs();this.auxBoxWriter.writeBox(cF);const IF=this.auxTarget._getSlice(0,this.auxWriter.getPos()),KF=this.createSampleForTrack(FF,IF,FF.lastCueEndTimestamp,sF-FF.lastCueEndTimestamp,"key");await this.registerSample(FF,KF),FF.lastCueEndTimestamp=sF}this.auxWriter.seek(0);for(let cF=0;cF<FF.cueQueue.length;cF++){const IF=FF.cueQueue[cF];if(IF.timestamp>=AF)break;OI.lastIndex=0;const KF=OI.test(IF.text),uF=IF.timestamp+IF.duration;let iF=FF.cueToSourceId.get(IF);if(void 0===iF&&AF<uF&&(iF=FF.nextSourceId++,FF.cueToSourceId.set(IF,iF)),IF.notes){const FF=Qs(IF.notes);this.auxBoxWriter.writeBox(FF)}const bF=ks(IF.text,KF?sF:null,IF.identifier??null,IF.settings??null,iF??null);this.auxBoxWriter.writeBox(bF),uF===AF&&FF.cueQueue.splice(cF--,1)}const uF=this.auxTarget._getSlice(0,this.auxWriter.getPos()),iF=this.createSampleForTrack(FF,uF,sF,AF-sF,"key");await this.registerSample(FF,iF),FF.lastCueEndTimestamp=AF}}createSampleForTrack(FF,cF,IF,KF,sF){return{timestamp:IF,decodeTimestamp:IF,duration:KF,data:cF,size:cF.byteLength,type:sF,timescaleUnitsToNextSample:hs(KF,FF.timescale)}}processTimestamps(FF,cF){if(0===FF.timestampProcessingQueue.length)return;if("audio"===FF.type&&FF.info.requiresPcmTransformation){qF(!this.isFragmented),FF.startTimestampOffset??=FF.timestampProcessingQueue[0].timestamp;let cF=0;for(let IF=0;IF<FF.timestampProcessingQueue.length;IF++){const KF=FF.timestampProcessingQueue[IF];cF+=hs(KF.duration,FF.timescale)}if(0===FF.timeToSampleTable.length)FF.timeToSampleTable.push({sampleCount:cF,sampleDelta:1});else{lF(FF.timeToSampleTable).sampleCount+=cF}return void(FF.timestampProcessingQueue.length=0)}const IF=FF.timestampProcessingQueue.map((FF=>FF.timestamp)).sort(((FF,cF)=>FF-cF));this.isFragmented?FF.startTimestampOffset??=Math.min(IF[0],0):FF.startTimestampOffset??=IF[0];for(let KF=0;KF<FF.timestampProcessingQueue.length;KF++){const cF=FF.timestampProcessingQueue[KF];cF.decodeTimestamp=IF[KF];const sF=hs(cF.timestamp-cF.decodeTimestamp,FF.timescale),AF=hs(cF.duration,FF.timescale);if(null!==FF.lastTimescaleUnits){qF(FF.lastSample);const IF=hs(cF.decodeTimestamp,FF.timescale,!1),KF=Math.round(IF-FF.lastTimescaleUnits);if(qF(KF>=0),FF.lastTimescaleUnits+=KF,FF.lastSample.timescaleUnitsToNextSample=KF,!this.isFragmented){let cF=lF(FF.timeToSampleTable);if(qF(cF),1===cF.sampleCount){cF.sampleDelta=KF;const IF=FF.timeToSampleTable[FF.timeToSampleTable.length-2];IF&&IF.sampleDelta===KF&&(IF.sampleCount++,FF.timeToSampleTable.pop(),cF=IF)}else cF.sampleDelta!==KF&&(cF.sampleCount--,FF.timeToSampleTable.push(cF={sampleCount:1,sampleDelta:KF}));cF.sampleDelta===AF?cF.sampleCount++:FF.timeToSampleTable.push({sampleCount:1,sampleDelta:AF});const IF=lF(FF.compositionTimeOffsetTable);qF(IF),IF.sampleCompositionTimeOffset===sF?IF.sampleCount++:FF.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:sF})}}else FF.lastTimescaleUnits=hs(cF.decodeTimestamp,FF.timescale,!1),this.isFragmented||(FF.timeToSampleTable.push({sampleCount:1,sampleDelta:AF}),FF.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:sF}));FF.lastSample=cF}if(FF.timestampProcessingQueue.length=0,qF(FF.lastSample),qF(null!==FF.lastTimescaleUnits),void 0!==cF&&0===FF.lastSample.timescaleUnitsToNextSample){qF("key"===cF.type);const IF=hs(cF.timestamp,FF.timescale,!1),KF=Math.round(IF-FF.lastTimescaleUnits);FF.lastSample.timescaleUnitsToNextSample=KF}}async registerSample(FF,cF){"key"===cF.type&&this.processTimestamps(FF,cF),FF.timestampProcessingQueue.push(cF),this.isFragmented?(FF.sampleQueue.push(cF),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(FF,cF):await this.addSampleToTrack(FF,cF)}async addSampleToTrack(FF,cF){if(!this.isFragmented&&(FF.samples.push(cF),"reserve"===this.fastStart)){const cF=FF.track.metadata.maximumPacketCount;if(qF(void 0!==cF),FF.samples.length>cF)throw new Error(`Track #${FF.track.id} has already reached the maximum packet count (${cF}). Either add less packets or increase the maximum packet count.`)}let IF=!1;if(FF.currentChunk){FF.currentChunk.startTimestamp=Math.min(FF.currentChunk.startTimestamp,cF.timestamp);const KF=cF.timestamp-FF.currentChunk.startTimestamp;if(this.isFragmented){const sF=this.trackDatas.every((IF=>{if(FF===IF)return"key"===cF.type;const KF=IF.sampleQueue[0];return KF?"key"===KF.type:IF.closed}));KF>=this.minimumFragmentDuration&&sF&&cF.timestamp>this.maxWrittenTimestamp&&(IF=!0,await this.finalizeFragment())}else IF=KF>=.5}else IF=!0;IF&&(FF.currentChunk&&await this.finalizeCurrentChunk(FF),FF.currentChunk={startTimestamp:cF.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),qF(FF.currentChunk),FF.currentChunk.samples.push(cF),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,cF.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,cF.timestamp+cF.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,cF.timestamp))}async finalizeCurrentChunk(FF){if(qF(!this.isFragmented),qF(this.writer),!FF.currentChunk)return;FF.finalizedChunks.push(FF.currentChunk),this.finalizedChunks.push(FF.currentChunk);let cF=FF.currentChunk.samples.length;if("audio"===FF.type&&FF.info.requiresPcmTransformation&&(cF=FF.currentChunk.samples.reduce(((cF,IF)=>cF+hs(IF.duration,FF.timescale)),0)),0!==FF.compactlyCodedChunkTable.length&&lF(FF.compactlyCodedChunkTable).samplesPerChunk===cF||FF.compactlyCodedChunkTable.push({firstChunk:FF.finalizedChunks.length,samplesPerChunk:cF}),"in-memory"!==this.fastStart){FF.currentChunk.offset=this.writer.getPos();for(const cF of FF.currentChunk.samples)qF(cF.data),this.writer.write(cF.data),cF.data=null;await this.writer.flush()}else FF.currentChunk.offset=0}async interleaveSamples(){let FF=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(qF(this.isFragmented),FF||this.allTracksAreKnown())FF:for(;;){let cF=null,IF=1/0;for(const sF of this.trackDatas){if(!FF&&0===sF.sampleQueue.length&&!sF.closed)break FF;sF.sampleQueue.length>0&&sF.sampleQueue[0].timestamp<IF&&(cF=sF,IF=sF.sampleQueue[0].timestamp)}if(!cF)break;const KF=cF.sampleQueue.shift();await this.addSampleToTrack(cF,KF)}}async finalizeFragment(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(qF(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const FF=this.initBoxWriter??this.boxWriter;qF(FF),this.formatOptions.onMoov&&FF.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const cF=GK(this);if(FF.writeBox(cF),this.formatOptions.onMoov){const{data:cF,start:IF}=FF.writer.stopTrackingWrites();this.formatOptions.onMoov(cF,IF)}if(this.isCmaf){qF(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new hI(this.writer);const FF=this.boxWriter.measureBox(bK()),cF=this.boxWriter.measureBox(oK(this,0));this.segmentHeaderSize=FF+cF,this.writer.seek(this.segmentHeaderSize)}}qF(this.writer),qF(this.boxWriter);const cF=this.trackDatas.filter((FF=>FF.currentChunk));if(0===cF.length)return void(FF&&await this.writer.flush());const IF=this.nextFragmentNumber++,KF=Is(IF,cF),sF=this.writer.getPos(),AF=sF+this.boxWriter.measureBox(KF);let uF=AF+8,iF=1/0;for(let kF=0;kF<cF.length;kF++){const FF=cF[kF];qF(FF.currentChunk),qF(null!==FF.startTimestampOffset),FF.currentChunk.offset=uF,FF.currentChunk.moofOffset=sF,FF.currentChunk.trafIndex=kF,FF.currentChunk.startTimestamp-=FF.startTimestampOffset;for(const cF of FF.currentChunk.samples)uF+=cF.size,cF.timestamp-=FF.startTimestampOffset,cF.decodeTimestamp-=FF.startTimestampOffset;iF=Math.min(iF,FF.currentChunk.startTimestamp)}const bF=uF-AF,oF=bF>=2**32;if(oF)for(const kF of cF)kF.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const rF=Is(IF,cF);if(this.boxWriter.writeBox(rF),this.formatOptions.onMoof){const{data:FF,start:cF}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(FF,cF,iF)}qF(this.writer.getPos()===AF),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const GF=rK(oF);GF.size=bF,this.boxWriter.writeBox(GF),this.writer.seek(AF+(oF?16:8));for(const kF of cF)for(const FF of kF.currentChunk.samples)this.writer.write(FF.data),FF.data=null;if(this.formatOptions.onMdat){const{data:FF,start:cF}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(FF,cF)}for(const kF of cF)kF.finalizedChunks.push(kF.currentChunk),this.finalizedChunks.push(kF.currentChunk),kF.currentChunk=null;FF&&await this.writer.flush()}async registerSampleFastStartReserve(FF,cF){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(FF,cF)):FF.sampleQueue.push(cF)}async createFastStartReserveMdat(){qF(this.writer),qF(this.boxWriter),this.ensureOneEnabledTrack();const FF=GK(this),cF=this.boxWriter.measureBox(FF)+this.computeSampleTableSizeUpperBound()+4096;qF(null!==this.ftypSize),this.writer.seek(this.ftypSize+cF),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=rK(!0),this.boxWriter.writeBox(this.mdat);for(const IF of this.trackDatas){for(const FF of IF.sampleQueue)await this.addSampleToTrack(IF,FF);IF.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){qF("reserve"===this.fastStart);let FF=0;for(const cF of this.trackDatas){const IF=cF.track.metadata.maximumPacketCount;qF(void 0!==IF),FF+=8*Math.ceil(2/3*IF),FF+=4*IF,FF+=8*Math.ceil(2/3*IF),FF+=12*Math.ceil(2/3*IF),FF+=4*IF,FF+=8*IF}return FF}async onTrackClose(FF){const cF=await this.mutex.acquire(),IF=this.trackDatas.find((cF=>cF.track===FF));IF&&(IF.closed=!0,"subtitle"===IF.type&&"webvtt"===FF.source._codec&&await this.processWebVTTCues(IF,1/0),this.processTimestamps(IF)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),cF()}ensureOneEnabledTrack(){for(const FF of["video","audio","subtitle"]){const cF=this.trackDatas.filter((cF=>cF.type===FF));if(0===cF.length)continue;if(!cF.some((FF=>!1!==FF.track.metadata.disposition?.default))){const FF=cF[0];FF.track.metadata.disposition={...FF.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){qF(this.isFragmented);const FF=await this.mutex.acquire();try{for(const FF of this.trackDatas)"subtitle"===FF.type&&"webvtt"===FF.track.source._codec&&await this.processWebVTTCues(FF,1/0),this.processTimestamps(FF);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{FF()}}async finalize(){const FF=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const IF of this.trackDatas)IF.closed=!0,"subtitle"===IF.type&&"webvtt"===IF.track.source._codec&&await this.processWebVTTCues(IF,1/0),this.processTimestamps(IF);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const IF of this.trackDatas){await this.finalizeCurrentChunk(IF);const FF=ms(IF);if(FF>0){let cF=0;for(const FF of IF.samples)cF+=FF.size;IF.avgBitrate=Math.round(8*cF/FF)}else IF.avgBitrate=0;let cF=0,KF=0,sF=0;for(let AF=0;AF<IF.samples.length;AF++){const FF=IF.samples[AF];for(KF+=FF.size;FF.decodeTimestamp-IF.samples[cF].decodeTimestamp>=1;)KF-=IF.samples[cF].size,cF++;sF=Math.max(sF,KF)}if(IF.maxBitrate=8*sF,null!==IF.startTimestampOffset)for(let AF=0;AF<IF.samples.length;AF++){const FF=IF.samples[AF];FF.timestamp-=IF.startTimestampOffset,FF.decodeTimestamp-=IF.startTimestampOffset}}if(qF(this.writer),qF(this.boxWriter),"in-memory"===this.fastStart){let FF;this.mdat=rK(!1);for(let IF=0;IF<2;IF++){const cF=GK(this),IF=this.boxWriter.measureBox(cF);FF=this.boxWriter.measureBox(this.mdat);let KF=this.writer.getPos()+IF+FF;for(const sF of this.finalizedChunks){sF.offset=KF;for(const{data:cF}of sF.samples)qF(cF),KF+=cF.byteLength,FF+=cF.byteLength}if(KF<2**32)break;FF>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const cF=GK(this);if(this.boxWriter.writeBox(cF),this.formatOptions.onMoov){const{data:FF,start:cF}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(FF,cF)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=FF,this.boxWriter.writeBox(this.mdat);for(const IF of this.finalizedChunks)for(const FF of IF.samples)qF(FF.data),this.writer.write(FF.data),FF.data=null;if(this.formatOptions.onMdat){const{data:FF,start:cF}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(FF,cF)}}else if(this.isFragmented)if(this.isCmaf){const FF=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(bK()),this.boxWriter.writeBox(oK(this,FF))}else{const FF=this.writer.getPos(),IF=(cF=this.trackDatas,uK("mfra",void 0,[...cF.map(os),rs()]));this.boxWriter.writeBox(IF);const KF=this.writer.getPos()-FF;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(KF)}else{qF(this.mdat);const FF=this.boxWriter.offsets.get(this.mdat);qF(void 0!==FF);const cF=this.writer.getPos()-FF;if(this.mdat.size=cF,this.mdat.largeSize=cF>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:FF,start:cF}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(FF,cF)}const IF=GK(this);if("reserve"===this.fastStart){qF(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(IF);const FF=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:FF})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(IF);if(this.formatOptions.onMoov){const{data:FF,start:cF}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(FF,cF)}}var cF;FF()}}var Zs;!function(FF){FF[FF.EBML=440786851]="EBML",FF[FF.EBMLVersion=17030]="EBMLVersion",FF[FF.EBMLReadVersion=17143]="EBMLReadVersion",FF[FF.EBMLMaxIDLength=17138]="EBMLMaxIDLength",FF[FF.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",FF[FF.DocType=17026]="DocType",FF[FF.DocTypeVersion=17031]="DocTypeVersion",FF[FF.DocTypeReadVersion=17029]="DocTypeReadVersion",FF[FF.Void=236]="Void",FF[FF.Segment=408125543]="Segment",FF[FF.SeekHead=290298740]="SeekHead",FF[FF.Seek=19899]="Seek",FF[FF.SeekID=21419]="SeekID",FF[FF.SeekPosition=21420]="SeekPosition",FF[FF.Duration=17545]="Duration",FF[FF.Info=357149030]="Info",FF[FF.TimestampScale=2807729]="TimestampScale",FF[FF.MuxingApp=19840]="MuxingApp",FF[FF.WritingApp=22337]="WritingApp",FF[FF.Tracks=374648427]="Tracks",FF[FF.TrackEntry=174]="TrackEntry",FF[FF.TrackNumber=215]="TrackNumber",FF[FF.TrackUID=29637]="TrackUID",FF[FF.TrackType=131]="TrackType",FF[FF.FlagEnabled=185]="FlagEnabled",FF[FF.FlagDefault=136]="FlagDefault",FF[FF.FlagForced=21930]="FlagForced",FF[FF.FlagOriginal=21934]="FlagOriginal",FF[FF.FlagHearingImpaired=21931]="FlagHearingImpaired",FF[FF.FlagVisualImpaired=21932]="FlagVisualImpaired",FF[FF.FlagCommentary=21935]="FlagCommentary",FF[FF.FlagLacing=156]="FlagLacing",FF[FF.Name=21358]="Name",FF[FF.Language=2274716]="Language",FF[FF.LanguageBCP47=2274717]="LanguageBCP47",FF[FF.CodecID=134]="CodecID",FF[FF.CodecPrivate=25506]="CodecPrivate",FF[FF.CodecDelay=22186]="CodecDelay",FF[FF.SeekPreRoll=22203]="SeekPreRoll",FF[FF.DefaultDuration=2352003]="DefaultDuration",FF[FF.Video=224]="Video",FF[FF.PixelWidth=176]="PixelWidth",FF[FF.PixelHeight=186]="PixelHeight",FF[FF.DisplayWidth=21680]="DisplayWidth",FF[FF.DisplayHeight=21690]="DisplayHeight",FF[FF.DisplayUnit=21682]="DisplayUnit",FF[FF.AlphaMode=21440]="AlphaMode",FF[FF.Audio=225]="Audio",FF[FF.SamplingFrequency=181]="SamplingFrequency",FF[FF.Channels=159]="Channels",FF[FF.BitDepth=25188]="BitDepth",FF[FF.SimpleBlock=163]="SimpleBlock",FF[FF.BlockGroup=160]="BlockGroup",FF[FF.Block=161]="Block",FF[FF.BlockAdditions=30113]="BlockAdditions",FF[FF.BlockMore=166]="BlockMore",FF[FF.BlockAdditional=165]="BlockAdditional",FF[FF.BlockAddID=238]="BlockAddID",FF[FF.BlockDuration=155]="BlockDuration",FF[FF.ReferenceBlock=251]="ReferenceBlock",FF[FF.Cluster=524531317]="Cluster",FF[FF.Timestamp=231]="Timestamp",FF[FF.Cues=475249515]="Cues",FF[FF.CuePoint=187]="CuePoint",FF[FF.CueTime=179]="CueTime",FF[FF.CueTrackPositions=183]="CueTrackPositions",FF[FF.CueTrack=247]="CueTrack",FF[FF.CueClusterPosition=241]="CueClusterPosition",FF[FF.Colour=21936]="Colour",FF[FF.MatrixCoefficients=21937]="MatrixCoefficients",FF[FF.TransferCharacteristics=21946]="TransferCharacteristics",FF[FF.Primaries=21947]="Primaries",FF[FF.Range=21945]="Range",FF[FF.Projection=30320]="Projection",FF[FF.ProjectionType=30321]="ProjectionType",FF[FF.ProjectionPoseYaw=30323]="ProjectionPoseYaw",FF[FF.ProjectionPosePitch=30324]="ProjectionPosePitch",FF[FF.ProjectionPoseRoll=30325]="ProjectionPoseRoll",FF[FF.Attachments=423732329]="Attachments",FF[FF.AttachedFile=24999]="AttachedFile",FF[FF.FileDescription=18046]="FileDescription",FF[FF.FileName=18030]="FileName",FF[FF.FileMediaType=18016]="FileMediaType",FF[FF.FileData=18012]="FileData",FF[FF.FileUID=18094]="FileUID",FF[FF.Chapters=272869232]="Chapters",FF[FF.Tags=307544935]="Tags",FF[FF.Tag=29555]="Tag",FF[FF.Targets=25536]="Targets",FF[FF.TargetTypeValue=26826]="TargetTypeValue",FF[FF.TargetType=25546]="TargetType",FF[FF.TagTrackUID=25541]="TagTrackUID",FF[FF.TagEditionUID=25545]="TagEditionUID",FF[FF.TagChapterUID=25540]="TagChapterUID",FF[FF.TagAttachmentUID=25542]="TagAttachmentUID",FF[FF.SimpleTag=26568]="SimpleTag",FF[FF.TagName=17827]="TagName",FF[FF.TagLanguage=17530]="TagLanguage",FF[FF.TagString=17543]="TagString",FF[FF.TagBinary=17541]="TagBinary",FF[FF.ContentEncodings=28032]="ContentEncodings",FF[FF.ContentEncoding=25152]="ContentEncoding",FF[FF.ContentEncodingOrder=20529]="ContentEncodingOrder",FF[FF.ContentEncodingScope=20530]="ContentEncodingScope",FF[FF.ContentCompression=20532]="ContentCompression",FF[FF.ContentCompAlgo=16980]="ContentCompAlgo",FF[FF.ContentCompSettings=16981]="ContentCompSettings",FF[FF.ContentEncryption=20533]="ContentEncryption"}(Zs||(Zs={}));Zs.EBML,Zs.Segment,Zs.SeekHead,Zs.Info,Zs.Cluster,Zs.Tracks,Zs.Cues,Zs.Attachments,Zs.Chapters,Zs.Tags;const Ns=new Uint32Array(256);for(let TA=0;TA<256;TA++){let FF=TA<<24;for(let cF=0;cF<8;cF++)FF=2147483648&FF?FF<<1^79764919:FF<<1;Ns[TA]=FF>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const ws=new Uint32Array(256);for(let TA=0;TA<256;TA++){let FF=TA<<24;for(let cF=0;cF<8;cF++)FF=2147483648&FF?FF<<1^79764919:FF<<1;ws[TA]=FF>>>0&4294967295}const Es=FF=>{let cF=4294967295;for(let IF=0;IF<FF.length;IF++){const KF=FF[IF];cF=(cF<<8^ws[cF>>>24^KF])>>>0}return cF},gs=new Uint8Array(16);{const FF=mF(gs);gs[0]=0,FF.setUint16(1,45069,!1),FF.setUint16(3,1,!1),gs[5]=193,gs[6]=0,gs[7]=0,FF.setUint16(8,1,!1),FF.setUint16(10,61440,!1),FF.setUint32(12,Es(gs.subarray(0,12)),!1)}const Ws=new Uint8Array(0);class vs{constructor(FF,cF,IF,KF){let sF=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,AF=arguments.length>5?arguments[5]:void 0,uF=arguments.length>6?arguments[6]:void 0;if(this.data=FF,this.type=cF,this.timestamp=IF,this.duration=KF,this.sequenceNumber=sF,FF===Ws&&void 0===AF)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===AF&&(AF=FF.byteLength),!(FF instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==cF&&"delta"!==cF)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(IF))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(KF)||KF<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(sF))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(AF)||AF<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==uF&&("object"!==typeof uF||!uF))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==uF?.alpha&&!(uF.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==uF?.alphaByteLength&&(!Number.isInteger(uF.alphaByteLength)||uF.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=AF,this.sideData=uF??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Ws}get microsecondTimestamp(){return Math.trunc(Ac*this.timestamp)}get microsecondDuration(){return Math.trunc(Ac*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:FF,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(FF,cF){if(!(FF instanceof EncodedVideoChunk||FF instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const IF=new Uint8Array(FF.byteLength);return FF.copyTo(IF),new vs(IF,FF.type,FF.timestamp/1e6,(FF.duration??0)/1e6,void 0,void 0,cF)}clone(FF){if(void 0!==FF&&("object"!==typeof FF||null===FF))throw new TypeError("options, when provided, must be an object.");if(void 0!==FF?.data&&!(FF.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==FF?.type&&"key"!==FF.type&&"delta"!==FF.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==FF?.timestamp&&!Number.isFinite(FF.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==FF?.duration&&!Number.isFinite(FF.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==FF?.sequenceNumber&&!Number.isFinite(FF.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==FF?.sideData&&("object"!==typeof FF.sideData||null===FF.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new vs(FF?.data??this.data,FF?.type??this.type,FF?.timestamp??this.timestamp,FF?.duration??this.duration,FF?.sequenceNumber??this.sequenceNumber,this.byteLength,FF?.sideData??this.sideData)}}var FA;!function(FF){FF[FF.PCM=1]="PCM",FF[FF.IEEE_FLOAT=3]="IEEE_FLOAT",FF[FF.ALAW=6]="ALAW",FF[FF.MULAW=7]="MULAW",FF[FF.EXTENSIBLE=65534]="EXTENSIBLE"}(FA||(FA={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let cA=-1/0,IA=-1/0,KA=null;"undefined"!==typeof FinalizationRegistry&&(KA=new FinalizationRegistry((FF=>{const cF=performance.now();"video"===FF.type?(cF-cA>=1e3&&(Mc._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),cA=cF),"undefined"!==typeof VideoFrame&&FF.data instanceof VideoFrame&&FF.data.close()):(cF-IA>=1e3&&(Mc._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),IA=cF),"undefined"!==typeof AudioData&&FF.data instanceof AudioData&&FF.data.close())})));const sA=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(sA);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class AA{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(FF){}close(){if(this._closingPromise)return;const FF=this._connectedTrack;if(!FF)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===FF.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==FF.output.state&&"finalized"!==FF.output.state&&FF.output._muxer.onTrackClose(FF)})()}async _flushOrWaitForOngoingClose(FF){return this._closingPromise??=(async()=>{await this._flushAndClose(FF),this._closed=!0})()}}class uA extends AA{constructor(FF){if(super(),!GI.includes(FF))throw new TypeError(`Invalid video codec \'${FF}\'. Must be one of: ${GI.join(", ")}.`);this._codec=FF}}const iA=(FF,cF)=>{if(FF.metadata.hasOnlyKeyPackets&&"key"!==cF.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class bA extends uA{constructor(FF){super(FF)}add(FF,cF){if(!(FF instanceof vs))throw new TypeError("packet must be an EncodedPacket.");if(FF.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==cF&&(!cF||"object"!==typeof cF))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),iA(this._connectedTrack,FF),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,FF,cF)}}class oA extends AA{constructor(FF){if(super(),!YI.includes(FF))throw new TypeError(`Invalid audio codec \'${FF}\'. Must be one of: ${YI.join(", ")}.`);this._codec=FF}}class rA extends AA{constructor(FF){if(super(),!zI.includes(FF))throw new TypeError(`Invalid subtitle codec \'${FF}\'. Must be one of: ${zI.join(", ")}.`);this._codec=FF}}class GA{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((FF=>GI.includes(FF)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((FF=>YI.includes(FF)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((FF=>zI.includes(FF)))}_codecUnsupportedHint(FF){return""}_isFragmentedIsobmff(){return!1}}class kA extends GA{constructor(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!FF||"object"!==typeof FF)throw new TypeError("options must be an object.");if(void 0!==FF.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(FF.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==FF.minimumFragmentDuration&&(!oc(FF.minimumFragmentDuration)||FF.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==FF.onFtyp&&"function"!==typeof FF.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==FF.onMoov&&"function"!==typeof FF.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==FF.onMdat&&"function"!==typeof FF.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==FF.onMoof&&"function"!==typeof FF.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==FF.metadataFormat&&!["mdir","mdta","udta","auto"].includes(FF.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=FF}getSupportedTrackCounts(){const FF=2**32-1;return{video:{min:0,max:FF},audio:{min:0,max:FF},subtitle:{min:0,max:FF},total:{min:0,max:FF}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(FF){return new ns(FF,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class QA extends kA{constructor(FF){super(FF)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...GI,...QI,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...zI]}_codecUnsupportedHint(FF){return(new zA).getSupportedCodecs().includes(FF)?" Switching to MOV will grant support for this codec.":""}}class YA extends kA{constructor(FF){super(FF)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...GI,...QI,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...zI]}}class zA extends kA{constructor(FF){super(FF)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...GI,...YI]}_codecUnsupportedHint(FF){return(new QA).getSupportedCodecs().includes(FF)?" Switching to MP4 will grant support for this codec.":""}}const BA=["video","audio","subtitle"];class JA{constructor(FF,cF,IF,KF,sF){this.id=FF,this.output=cF,this.type=IF,this.source=KF,this.metadata=sF}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(FF){if(!(FF instanceof JA))throw new TypeError("other must be an OutputTrack.");if(this===FF)return!1;const cF=Gc(this.metadata.group),IF=Gc(FF.metadata.group);for(const KF of cF){if(this.type!==FF.type&&IF.some((FF=>KF===FF)))return!0;if(IF.some((FF=>KF._pairedGroups.has(FF))))return!0}return!1}}class SA extends JA{constructor(FF,cF,IF,KF){super(FF,cF,"video",IF,KF)}}class VA extends JA{constructor(FF,cF,IF,KF){super(FF,cF,"audio",IF,KF)}}class tA extends JA{constructor(FF,cF,IF,KF){super(FF,cF,"subtitle",IF,KF)}}class RA{constructor(){this._pairedGroups=new Set}pairWith(FF){if(!(FF instanceof RA))throw new TypeError("other must be an OutputTrackGroup.");if(this===FF)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(FF),FF._pairedGroups.add(this)}}const pA=FF=>{if(!FF||"object"!==typeof FF)throw new TypeError("metadata must be an object.");if(void 0!==FF.languageCode&&(cF=FF.languageCode,!sc.test(cF)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var cF;if(void 0!==FF.name&&"string"!==typeof FF.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==FF.disposition&&(FF=>{if(!FF||"object"!==typeof FF)throw new TypeError("disposition must be an object.");if(void 0!==FF.default&&"boolean"!==typeof FF.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==FF.primary&&"boolean"!==typeof FF.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==FF.forced&&"boolean"!==typeof FF.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==FF.original&&"boolean"!==typeof FF.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==FF.commentary&&"boolean"!==typeof FF.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==FF.hearingImpaired&&"boolean"!==typeof FF.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==FF.visuallyImpaired&&"boolean"!==typeof FF.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(FF.disposition),void 0!==FF.maximumPacketCount&&(!Number.isInteger(FF.maximumPacketCount)||FF.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==FF.bitrate&&(!Number.isFinite(FF.bitrate)||FF.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==FF.averageBitrate&&(!Number.isFinite(FF.averageBitrate)||FF.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==FF.group&&!(FF.group instanceof RA)&&(!Array.isArray(FF.group)||FF.group.some((FF=>!(FF instanceof RA)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class fA extends kc{get target(){const FF="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(FF);const cF=this._getRootTarget();if(ic(cF))throw new TypeError(FF);return cF}constructor(FF){if(super(),this.state="pending",this.defaultTrackGroup=new RA,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new WF,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!FF||"object"!==typeof FF)throw new TypeError("options must be an object.");if(!(FF.format instanceof GA))throw new TypeError("options.format must be an OutputFormat.");if(!(FF.target instanceof qs||FF.target instanceof ls))throw new TypeError("options.target must be a Target or a PathedTarget.");if(FF.target instanceof qs&&this._rememberTarget(FF.target),void 0!==FF.initTarget&&!(FF.initTarget instanceof qs)&&"function"!==typeof FF.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==FF.onFinalize&&"function"!==typeof FF.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=FF.format,this.nG=FF.target,this._onFinalize=FF.onFinalize??null,this._initTarget=FF.initTarget??null,this._initTarget instanceof qs&&this._rememberTarget(this._initTarget),this._muxer=FF.format._createMuxer(this)}_getTargetValidated(FF){qF(this.nG instanceof ls);const cF=this.nG.getTarget(FF),IF=FF=>{if(!(FF instanceof qs))throw new TypeError("getTarget must return a Target.");return FF};return ic(cF)?cF.then(IF):IF(cF)}async _getTarget(FF){qF(this.nG instanceof ls);const cF=await this._getTargetValidated(FF);return this._emit("target",{target:cF,request:FF,isRoot:FF.isRoot}),"canceled"===this.state?await cF._close():this._rememberTarget(cF),cF}_rememberTarget(FF){this._unfinalizedTargets.add(FF),FF.on("finalized",(()=>this._unfinalizedTargets.delete(FF)),{once:!0})}async _getInitTarget(){if(qF(null!==this._initTarget),this._initTarget instanceof qs)return this._initTarget;const FF=await this._initTarget();return"canceled"===this.state?await FF._close():this._rememberTarget(FF),FF}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.nG instanceof qs)return this._emit("target",{target:this.nG,request:null,isRoot:!0}),this._rootTarget=this.nG,this.nG;const FF={path:this.nG.rootPath,isRoot:!0,mimeType:this.format.mimeType},cF=this._getTargetValidated(FF),IF=cF=>("canceled"===this.state?cF._close():this._rememberTarget(cF),this._emit("target",{target:cF,request:FF,isRoot:!0}),this._rootTarget=cF,cF);return ic(cF)?this._rootTargetPromise=cF.then(IF):IF(cF)}_getRootWriter(FF){return this._rootWriterPromise??=(async()=>{const cF=await this._getRootTarget(),IF=new as(cF,"boolean"===typeof FF?FF:FF(cF));return IF.start(),IF})()}addVideoTrack(FF){let cF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(FF instanceof uA))throw new TypeError("source must be a VideoSource.");if(pA(cF),void 0!==cF.rotation&&![0,90,180,270].includes(cF.rotation))throw new TypeError(`Invalid video rotation: ${cF.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==cF.flip&&"boolean"!==typeof cF.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==cF.transformationMatrix&&(!Array.isArray(cF.transformationMatrix)||9!==cF.transformationMatrix.length||!cF.transformationMatrix.every((FF=>Number.isFinite(FF)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==cF.frameRate&&(!Number.isFinite(cF.frameRate)||cF.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${cF.frameRate}. Must be a positive number.`);if(void 0!==cF.hasOnlyKeyPackets&&"boolean"!==typeof cF.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==cF.canBeTransparent&&"boolean"!==typeof cF.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==cF.decoderConfig&&CI({decoderConfig:cF.decoderConfig},FF._codec),void 0!==cF.primingPacket){if(!(cF.primingPacket instanceof vs))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===cF.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const IF={...cF};return IF.group??=this.defaultTrackGroup,this._addTrack(new SA(this.tracks.length+1,this,FF,IF))}addAudioTrack(FF){let cF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(FF instanceof oA))throw new TypeError("source must be an AudioSource.");if(pA(cF),void 0!==cF.decoderConfig&&aI({decoderConfig:cF.decoderConfig},FF._codec),void 0!==cF.primingPacket){if(!(cF.primingPacket instanceof vs))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===cF.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const IF={...cF};return IF.group??=this.defaultTrackGroup,this._addTrack(new VA(this.tracks.length+1,this,FF,IF))}addSubtitleTrack(FF){let cF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(FF instanceof rA))throw new TypeError("source must be a SubtitleSource.");pA(cF);const IF={...cF};return IF.group??=this.defaultTrackGroup,this._addTrack(new tA(this.tracks.length+1,this,FF,IF))}setMetadataTags(FF){if((FF=>{if(!FF||"object"!==typeof FF)throw new TypeError("tags must be an object.");if(void 0!==FF.title&&"string"!==typeof FF.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==FF.description&&"string"!==typeof FF.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==FF.artist&&"string"!==typeof FF.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==FF.album&&"string"!==typeof FF.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==FF.albumArtist&&"string"!==typeof FF.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==FF.trackNumber&&(!Number.isInteger(FF.trackNumber)||FF.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==FF.tracksTotal&&(!Number.isInteger(FF.tracksTotal)||FF.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==FF.discNumber&&(!Number.isInteger(FF.discNumber)||FF.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==FF.discsTotal&&(!Number.isInteger(FF.discsTotal)||FF.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==FF.genre&&"string"!==typeof FF.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==FF.date&&(!(FF.date instanceof Date)||Number.isNaN(FF.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==FF.beatsPerMinute&&(!Number.isInteger(FF.beatsPerMinute)||FF.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==FF.lyrics&&"string"!==typeof FF.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==FF.images){if(!Array.isArray(FF.images))throw new TypeError("tags.images, when provided, must be an array.");for(const cF of FF.images){if(!cF||"object"!==typeof cF)throw new TypeError("Each image in tags.images must be an object.");if(!(cF.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof cF.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(cF.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==FF.comment&&"string"!==typeof FF.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==FF.raw){if(!FF.raw||"object"!==typeof FF.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const cF of Object.values(FF.raw))if(null!==cF&&"string"!==typeof cF&&(!Array.isArray(cF)||!cF.every((FF=>"string"===typeof FF)))&&!(cF instanceof Uint8Array)&&!(cF instanceof Yc)&&!(cF instanceof zc)&&!Qc(cF))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(FF),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=FF}_addTrack(FF){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(FF.source._connectedTrack)throw new Error("Source is already used for a track.");const cF=this.format.getSupportedTrackCounts(),IF=this.tracks.reduce(((cF,IF)=>cF+(IF.type===FF.type?1:0)),0),KF=cF[FF.type].max;if(IF===KF)throw new Error(0===KF?`${this.format._name} does not support ${FF.type} tracks.`:`${this.format._name} does not support more than ${KF} ${FF.type} track`+(1===KF?"":"s")+".");const sF=cF.total.max;if(this.tracks.length===sF)throw new Error(`${this.format._name} does not support more than ${sF} tracks`+(1===sF?"":"s")+" in total.");if(FF.isVideoTrack()){const cF=this.format.getSupportedVideoCodecs();if(0===cF.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(FF.source._codec));if(!cF.includes(FF.source._codec))throw new Error(`Codec \'${FF.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${cF.map((FF=>`\'${FF}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(FF.source._codec))}else if(FF.isAudioTrack()){const cF=this.format.getSupportedAudioCodecs();if(0===cF.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(FF.source._codec));if(!cF.includes(FF.source._codec))throw new Error(`Codec \'${FF.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${cF.map((FF=>`\'${FF}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(FF.source._codec))}else if(FF.isSubtitleTrack()){const cF=this.format.getSupportedSubtitleCodecs();if(0===cF.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(FF.source._codec));if(!cF.includes(FF.source._codec))throw new Error(`Codec \'${FF.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${cF.map((FF=>`\'${FF}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(FF.source._codec))}return this.tracks.push(FF),FF.source._connectedTrack=FF,FF}hasEnoughTracks(){const FF=this.format.getSupportedTrackCounts();for(const IF of BA){if(this.tracks.reduce(((FF,cF)=>FF+(cF.type===IF?1:0)),0)<FF[IF].min)return!1}const cF=FF.total.min;return!(this.tracks.length<cF)}async start(){const FF=this.format.getSupportedTrackCounts();for(const IF of BA){const cF=this.tracks.reduce(((FF,cF)=>FF+(cF.type===IF?1:0)),0),KF=FF[IF].min;if(cF<KF)throw new Error(KF===FF[IF].max?`${this.format._name} requires exactly ${KF} ${IF} track${1===KF?"":"s"}.`:`${this.format._name} requires at least ${KF} ${IF} track${1===KF?"":"s"}.`)}const cF=FF.total.min;if(this.tracks.length<cF)throw new Error(cF===FF.total.max?`${this.format._name} requires exactly ${cF} track`+(1===cF?"":"s")+".":`${this.format._name} requires at least ${cF} track`+(1===cF?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Mc._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const FF=this._mutex.acquire();try{await this._muxer.start();const FF=this.tracks.map((FF=>FF.source._start()));await Promise.all(FF)}finally{(await FF)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const FF=await this._mutex.acquire();try{const FF=this.tracks.map((FF=>FF.source._flushOrWaitForOngoingClose(!0)));await Promise.all(FF),await Promise.all([...this._unfinalizedTargets].map((FF=>FF._close()))),this._unfinalizedTargets.clear()}finally{FF()}})():void("finalized"===this.state&&Mc._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Mc._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const FF=await this._mutex.acquire();try{const FF=this.tracks.map((FF=>FF.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(FF),await this._muxer.finalize(),this._rootWriterPromise){const FF=await this._rootWriterPromise;FF.finalized||(await FF.flush(),await FF.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(cF){throw this.state="canceled",cF}finally{await Promise.all([...this._unfinalizedTargets].map((FF=>FF._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),FF()}})()}}class MA{constructor(FF,cF,IF,KF,sF){this.frameDurationS=IF,this.onFragment=sF,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=cF,this.lastTimestampUs=cF;const AF=FF=>{this.boxes.push(FF)};this.output=new fA({format:new QA({fastStart:"fragmented",minimumFragmentDuration:KF,onFtyp:AF,onMoov:AF,onMoof:AF,onMdat:FF=>{AF(FF),this.fragmentDone()}}),target:new Xs}),this.source=new bA(FF),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(FF,cF){const IF=new Uint8Array(FF.byteLength);FF.copyTo(IF),this.addData(IF,FF.type,FF.timestamp,cF)}addData(FF,cF,IF,KF){const sF=new vs(FF,cF,(IF-this.firstTimestampUs)/1e6,this.frameDurationS),AF=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,IF),this.pending=this.pending.then((()=>(this.addingTimestampUs=IF,this.source.add(sF,AF?{decoderConfig:KF}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var FF;const cF=eA(this.boxes);this.boxes=[],this.onFragment({bytes:cF,endUs:null!==(FF=this.addingTimestampUs)&&void 0!==FF?FF:this.lastTimestampUs+1e6*this.frameDurationS})}}function eA(FF){const cF=new Uint8Array(FF.reduce(((FF,cF)=>FF+cF.byteLength),0));let IF=0;for(const KF of FF)cF.set(KF,IF),IF+=KF.byteLength;return cF}class DA{constructor(FF,cF,IF,KF){this.plan=FF,this.emit=IF,this.onSlotsLow=KF,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=cF}get partCount(){return this.nextIndex}addFragment(FF){let{bytes:cF,endUs:IF}=FF;this.pendingBytes>0&&this.pendingBytes+cF.byteLength>this.plan.maxBytes&&this.emitPending();let KF=0;for(;cF.byteLength-KF>this.plan.maxBytes-this.pendingBytes;){const FF=this.plan.maxBytes-this.pendingBytes;this.hold(cF.subarray(KF,KF+FF)),KF+=FF,this.emitPending()}this.hold(cF.subarray(KF)),this.completeUntilUs=IF,IF-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(FF){this.pending.push(FF),this.pendingBytes+=FF.byteLength}emitPending(){var FF;const cF=eA(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(FF=this.completeUntilUs)&&void 0!==FF?FF:this.partStartUs,this.emit({index:this.nextIndex++,bytes:cF,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class LA{constructor(FF,cF,IF,KF){let sF=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,AF=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=FF,this.partPlan=cF,this.post=IF,this.onSegmentEncoded=KF,this.journal=sF,this.onMuxFailed=AF,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(FF){const cF=aF()-FF;(cF<this.epochOffsetMs||cF-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=cF)}recordingMs(FF){return FF/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(FF){const cF=null===this.segment?0:(FF-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||cF>=this.segmentDurationMs))&&(this.pendingCutUs=FF);const IF=this.keyFrameMissed||this.pendingCutUs===FF;return this.cutRequested=!1,this.keyFrameMissed=!1,IF}onChunk(FF,cF,IF){if(null!==cF&&void 0!==cF&&cF.decoderConfig&&(this.decoderConfig=cF.decoderConfig),null!==this.pendingCutUs&&FF.timestamp>=this.pendingCutUs){if("key"!==FF.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(FF.timestamp,IF),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const KF=this.segment;if(null===KF.journalHeader)return KF.mp4.add(FF,this.decoderConfig),FF.byteLength;const sF=new Uint8Array(FF.byteLength);return FF.copyTo(sF),KF.mp4.addData(sF,FF.type,FF.timestamp,this.decoderConfig),KF.chunkTimestampsUs.push(FF.timestamp),KF.unjournaled.push({recordingId:KF.journalHeader.recordingId,segmentId:KF.journalId,index:KF.chunkCount++,timestampUs:FF.timestamp,key:"key"===FF.type,data:sF}),performance.now()-KF.lastJournalMs>=250&&this.journalChunks(KF),FF.byteLength}openSegment(FF,cF){const IF=this.nextJournalId++,KF=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:IF,containerCodec:cF.containerCodec,codec:cF.codec,width:cF.width,height:cF.height,fps:cF.fps,decoderConfig:this.decoderConfig,firstTimestampUs:FF,epochOffsetMs:this.epochOffsetMs}:null,sF=[],AF=new DA(this.partPlan,FF,(AF=>{this.postPart(IF,cF,FF,AF,null===KF?null:sF)}),(()=>{var FF;(null===(FF=this.segment)||void 0===FF?void 0:FF.journalId)===IF&&this.requestCut()})),uF=this.partPlan.keyframeIntervalMs/1e3*.9,iF=new MA(cF.containerCodec,FF,1/cF.fps,uF,(FF=>{AF.addFragment(FF)}));return this.post({type:"videoSegmentOpened",journalId:IF}),{mp4:iF,parts:AF,format:cF,journalId:IF,journalHeader:KF,unjournaled:[],chunkTimestampsUs:sF,chunkCount:0,lastJournalMs:performance.now()}}postPart(FF,cF,IF,KF,sF){const{width:AF,height:uF,codec:iF,fps:bF}=cF,{startMs:oF}=function(FF,cF,IF,KF){const sF=FF/1e3+IF;return{startMs:sF,endMs:sF+cF/1e3+1e3/KF}}(IF,0,this.epochOffsetMs,bF),{completeUntilUs:rF}=KF,GF=null===rF?oF:this.recordingMs(rF),kF=KF.bytes.buffer,QF=null===sF||null===rF?null:function(FF,cF){let IF=0,KF=FF.length;for(;IF<KF;){const sF=IF+KF>>1;FF[sF]<cF?IF=sF+1:KF=sF}return IF}(sF,rF);this.post({type:"videoPart",journalId:FF,index:KF.index,bytes:kF,meta:{startMs:oF,endMs:GF,width:AF,height:uF,codec:iF},completeUntilUs:rF,completeUntilIndex:QF},[kF])}journalChunks(FF){const cF=FF.journalHeader;null!==this.journal&&null!==cF&&0!==FF.unjournaled.length&&(cF.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...cF},FF.unjournaled),FF.unjournaled=[],FF.lastJournalMs=performance.now())}closeSegment(FF){const cF=this.segment;this.segment=null,this.pendingCutUs=null,null!==cF&&(FF&&this.onSegmentEncoded(),this.journalChunks(cF),this.finishing=this.finishing.then((async()=>{let FF=null;try{await cF.mp4.finish()}catch(IF){FF=IF}cF.parts.finish(),this.post({type:"videoSegmentClosed",journalId:cF.journalId,parts:cF.parts.partCount}),null!==FF&&(console.error("Failed to finish a session replay video segment.",FF),this.onMuxFailed(FF instanceof Error?FF.message:String(FF)))})).catch((FF=>{console.error("Failed to close a session replay video segment.",FF)})))}whenFinished(){return this.finishing}}function CA(FF,cF){return null!==FF&&cF>=FF}class xA{constructor(FF,cF,IF,KF,sF){let AF=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=FF,this.cssSize=IF,this.post=KF,this.encoderPreference=sF,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new fF,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new QF(function(FF){const cF=GF.map((cF=>kF(FF,cF)));let IF=cF.length-1;for(;IF>0&&cF[IF].maxFps===cF[IF-1].maxFps&&cF[IF].maxMacroblocks===cF[IF-1].maxMacroblocks;)IF--;return IF}(FF)),this.limiter=new SF(FF.maxFps),this.captureFps=FF.maxFps,this.segmenter=new LA(FF.segmentDurationMs,cF,KF,(()=>{this.encoderFailures=0}),AF,(FF=>{this.stopVideo(`Muxer failed: ${FF}`)})),this.still=new LF(KF),this.stats=this.emptyStats()}handleFrame(FF,cF,IF){const KF=performance.now();try{this.stats.deliveredFrames++;const sF=FF.timestamp/1e3;if(this.segmenter.noteFrameArrival(sF),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(sF))return void this.stats.droppedForFpsCap++;if(this.still.offer(FF,this.segmenter.recordingMs(FF.timestamp)),null===IF)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(cF),this.noteCaptureFps(IF,KF),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(CA(this.rebuildDueMs,KF)||CA(this.fpsRebuildDueMs,KF)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=CA(this.rebuildDueMs,KF)?null:this.rebuildDueMs,this.fpsRebuildDueMs=CA(this.fpsRebuildDueMs,KF)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,FF)}finally{FF.close();const cF=performance.now()-KF;this.stats.workerBusyMs+=cF,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,cF),this.maybePostStats(KF)}}resize(FF){0!==FF.width&&0!==FF.height&&(this.cssSize=FF,this.scheduleRebuildIfSizeChanged())}updateHealth(FF,cF){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const IF=this.quality.getLevelIndex(),KF=this.levelLimits().maxMacroblocks,sF=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:FF,pingMs:cF});if(this.backpressureDropsSinceHealth=0,sF){const{maxFps:FF,maxMacroblocks:cF}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:FF,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(FF),this.quality.getLevelIndex()<IF?this.rebuildDueMs=performance.now()+2e3:(null===this.active||cF!==KF||FF<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(FF){return this.hidden=FF,FF?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(FF){this.suspended=!0;const cF=this.operations.then(FF).catch((FF=>{console.error("Session replay encoder operation failed.",FF)})).finally((()=>{this.operations===cF&&(this.suspended=!1)}));return this.operations=cF,cF}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var FF;null===(FF=this.active)||void 0===FF||FF.encoder.close(),this.active=null}async drainAndCloseSegment(){const FF=this.active;null===FF||await async function(FF,cF){let IF;const KF=new Promise((FF=>{IF=setTimeout((()=>{FF(!1)}),cF)}));try{return await Promise.race([FF.then((()=>!0)),KF])}finally{clearTimeout(IF)}}(FF.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(FF,"flush timed out")}encode(FF,cF){const IF=this.segmenter.needsKeyFrame(cF.timestamp)||cF.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;IF&&(this.lastKeyframeUs=cF.timestamp);const KF=this.scaleToEncoder(FF,cF);try{FF.encoder.encode(KF,{keyFrame:IF})}catch(sF){return void(sF instanceof DOMException&&("InvalidStateError"===sF.name||"EncodingError"===sF.name)?this.failEncoder(FF,sF.message):++this.refusedFrames>=30?this.failEncoder(FF,`refused 30 frames in a row: ${String(sF)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",sF))}finally{KF!==cF&&KF.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(FF,cF){let IF=cF;if(!this.scalerFailed)try{IF=this.scaler.scale(cF,FF.size)}catch(KF){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",KF)}return IF.displayWidth===FF.size.width&&IF.displayHeight===FF.size.height||(FF.sentMismatchedFrame=!0),IF}onEncoderOutput(FF,cF,IF){const KF=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(FF,cF,{containerCodec:IF.candidate.containerCodec,codec:IF.candidate.config.codec,width:IF.size.width,height:IF.size.height,fps:IF.fps}),this.stats.workerBusyMs+=performance.now()-KF}noteBackingSize(FF){null!==this.backingSize&&YF(this.backingSize,FF)||(this.backingSize=FF,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(FF,cF){this.captureFps=FF,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=cF+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(FF){return!YF(FF.size,this.targetSize())||FF.maxMacroblocks!==this.levelLimits().maxMacroblocks||FF.fps!==this.encodeFps()}targetSize(){var FF;return function(FF,cF,IF){const KF=cF.width*cF.height<FF.width*FF.height?cF:FF;let sF=zF(Math.max(KF.width,64)),AF=zF(Math.max(KF.height,64));if(BF({width:sF,height:AF})>IF){const FF=sF,cF=AF;for(sF=zF(sF*Math.sqrt(16*IF*16/(sF*AF))),AF=zF(sF*cF/FF);BF({width:sF,height:AF})>IF;)sF-=2,AF=zF(sF*cF/FF)}return{width:sF,height:AF}}(this.cssSize,null!==(FF=this.backingSize)&&void 0!==FF?FF:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||YF(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const FF=performance.now(),cF=this.encodeFps(),IF=this.targetSize(),{maxMacroblocks:KF}=this.levelLimits(),sF=KF/this.config.maxMacroblocks,AF=function(FF){const cF={width:FF.width,height:FF.height,bitrate:FF.bitrate,framerate:FF.maxFps},IF=[],KF=[FF.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],sF=FF.preferQualityLatency?pF:RF;for(const AF of KF)for(const FF of VF)for(const KF of tF)for(const uF of sF)IF.push({config:{...cF,codec:FF,hardwareAcceleration:AF,bitrateMode:KF,latencyMode:uF,avc:{format:"avc"}},containerCodec:"avc"});return IF.push({config:{...cF,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),IF}({...IF,bitrate:Math.round(JF(this.config,IF,sF)*cF/this.config.maxFps),maxFps:cF,...this.encoderPreference});let uF=null,iF=0;for(let GF=this.firstViableCandidate;GF<AF.length&&null===uF;GF++){const FF=await VideoEncoder.isConfigSupported(AF[GF].config).catch((FF=>(console.warn("VideoEncoder.isConfigSupported threw.",AF[GF].config,FF),null)));null!==FF&&void 0!==FF&&FF.supported&&(uF=AF[GF],iF=GF,this.firstViableCandidate=GF)}if(null===uF)return void this.markUnavailable(`No supported encoder config at ${IF.width}x${IF.height}`);const bF=new VideoEncoder({output:(FF,cF)=>{this.onEncoderOutput(FF,cF,oF)},error:FF=>{this.failEncoder(oF,FF.message)}}),oF={encoder:bF,candidates:AF,candidateIndex:iF,candidate:uF,size:IF,fps:cF,maxMacroblocks:KF,sentMismatchedFrame:!1};this.active=oF,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=CA(this.rebuildDueMs,FF)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{bF.configure(uF.config)}catch(rF){return void this.failEncoder(oF,rF instanceof Error?rF.message:String(rF))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return kF(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(FF,cF){console.error("Session replay encoder failed.",FF.candidate.config,cF),this.active===FF&&(this.active=null,"closed"!==FF.encoder.state&&FF.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(FF,cF,IF){var KF;let sF=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const AF=null===(KF=FF[cF])||void 0===KF?void 0:KF.config.hardwareAcceleration;if(!("prefer-hardware"===AF&&IF||"no-preference"!==AF&&sF))return cF+1;for(let uF=cF+1;uF<FF.length;uF++)if(FF[uF].config.hardwareAcceleration!==AF)return uF;return FF.length}(FF.candidates,FF.candidateIndex,FF.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${cF}`))}stopVideo(FF){if(this.unavailable)return;const cF=this.active;this.active=null,null!==cF&&"closed"!==cF.encoder.state&&cF.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(FF)}markUnavailable(FF){console.warn(`Session replay video stopped: ${FF}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:FF})}))}maybePostStats(FF){var cF,IF,KF,sF;const AF=FF-this.statsWindowStartMs;if(AF<5e3)return;const uF=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:AF,qualityLevel:this.quality.getLevelIndex(),codec:null!==(cF=null===uF||void 0===uF?void 0:uF.candidate.config.codec)&&void 0!==cF?cF:null,hardwareAcceleration:null!==(IF=null===uF||void 0===uF?void 0:uF.candidate.config.hardwareAcceleration)&&void 0!==IF?IF:null,encodeWidth:null!==(KF=null===uF||void 0===uF?void 0:uF.size.width)&&void 0!==KF?KF:0,encodeHeight:null!==(sF=null===uF||void 0===uF?void 0:uF.size.height)&&void 0!==sF?sF:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=FF}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let aA=null,qA=0;function PA(FF){let cF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(FF,{transfer:cF})}self.onmessage=FF=>{const cF=FF.data;switch(cF.type){case"init":aA=new xA(cF.videoConfig,cF.partPlan,cF.cssSize,PA,cF.encoderPreference,cF.journalRecordingId&&oF.supported?{recordingId:cF.journalRecordingId,journal:new oF}:null);break;case"frame":if(null===aA){console.warn("Session replay video worker got a frame before its pipeline started"),cF.image.close();break}!function(FF,cF,IF,KF,sF){if(cF instanceof VideoFrame)return void FF.handleFrame(cF,KF,sF);let AF;try{AF=new VideoFrame(cF,{timestamp:IF})}catch(uF){return 0===qA++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",uF),void(30===qA&&FF.stopVideo(`Bitmap frames keep failing: ${uF instanceof Error?uF.message:String(uF)}`))}finally{cF.close()}qA=0,FF.handleFrame(AF,KF,sF)}(aA,cF.image,cF.timestampUs,cF.ck,cF.captureFps);break;case"resize":aA.resize(cF.cssSize);break;case"health":aA.updateHealth(cF.gameFps,cF.pingMs);break;case"hidden":aA.setHidden(cF.hidden);break;case"flush":aA.flushSegment();break;case"cut":aA.cutAtNextFrame();break;case"gameJoined":aA.gameJoined()}}})();', "Worker", void 0, IF.p + "sessionReplayVideo.worker.82ba0ad4.worker.js")
    }

    function rc(FF) {
      return Math.max(2, 2 * Math.floor(FF / 2))
    }

    function Gc(FF) {
      return Math.ceil(FF.width / 16) * Math.ceil(FF.height / 16)
    }
    class kc {
      constructor(FF) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / FF
      }
      setMaxFps(FF) {
        const cF = 1e3 / FF;
        this.nextDueMs += cF - this.intervalMs, this.intervalMs = cF
      }
      shouldKeep(FF) {
        return !(FF < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = FF - this.nextDueMs > this.intervalMs ? FF + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Qc {
      constructor(FF, cF, IF) {
        this.budgetMsPerSecond = FF, this.minFps = cF, this.smoothedCostMs = IF
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(FF) {
        const cF = this.paused ? .5 : .05;
        this.smoothedCostMs += (FF - this.smoothedCostMs) * cF
      }
      maxFps(FF) {
        return this.paused ? .1 : Math.min(FF, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class Yc {
      static isSupported() {
        const FF = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== FF && "requestFrame" in FF.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(FF, cF, IF) {
        this.onFrame = cF, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = FF.captureStream(0);
        const KF = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in KF ? KF : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(IF), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const FF of this.stream.getTracks()) FF.stop();
        this.video.srcObject = null
      }
    }
    class zc {
      constructor(FF, cF, IF, KF, sF) {
        this.worker = FF, this.grab = KF, this.events = sF, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = IF.msPerSecond, this.frameCostFloorMs = IF.frameCostFloorMs, this.budget = new Qc(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = cF, this.captureFps = this.budgetedFps(), this.frameLimiter = new kc(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(FF) {
        if (this.stop(), this.render = FF, "stream" === this.grab.path) {
          const cF = new Yc(FF.canvas, (FF => {
            this.onStreamFrame(FF)
          }), (FF => {
            this.stream === cF && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${FF instanceof Error?FF.message:String(FF)}`))
          }));
          this.stream = cF
        }
      }
      stop() {
        var FF;
        this.render = null, this.pendingGrab = null, null === (FF = this.stream) || void 0 === FF || FF.close(), this.stream = null
      }
      setMaxFps(FF) {
        this.wantedFps = FF, this.applyFps()
      }
      onAfterRender() {
        const FF = performance.timeOrigin + performance.now(),
          cF = this.render;
        if (null === cF) return;
        const IF = performance.now();
        if (null !== this.pendingGrab) {
          if (IF - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(FF)) return;
        const KF = {
          startMs: IF,
          timestampUs: Math.round(1e3 * FF),
          ck: {
            width: cF.canvas.width,
            height: cF.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, KF) : "bitmap" === this.grab.path ? this.grabBitmap(cF.canvas, KF) : this.grabVideoFrame(cF.canvas, KF)
      }
      requestStreamFrame(FF, cF) {
        this.pendingGrab = cF;
        try {
          FF.request()
        } catch (IF) {
          return this.pendingGrab = null, void this.grabFailed(IF)
        }
        cF.syncMs = performance.now() - cF.startMs
      }
      grabVideoFrame(FF, cF) {
        let IF;
        try {
          IF = new VideoFrame(FF, {
            timestamp: cF.timestampUs
          })
        } catch (KF) {
          return void this.grabFailed(KF)
        }
        this.deliver(IF, cF), this.recordCost(Math.max(2 * (performance.now() - cF.startMs), this.frameCostFloorMs))
      }
      grabBitmap(FF, cF) {
        const IF = this.grab.cssSize(),
          KF = function(FF, cF, IF) {
            const KF = cF.width * cF.height < FF.width * FF.height ? cF : FF;
            let sF = rc(Math.max(KF.width, 64)),
              AF = rc(Math.max(KF.height, 64));
            if (Gc({
                width: sF,
                height: AF
              }) > IF) {
              const FF = sF,
                cF = AF;
              for (sF = rc(sF * Math.sqrt(16 * IF * 16 / (sF * AF))), AF = rc(sF * cF / FF); Gc({
                  width: sF,
                  height: AF
                }) > IF;) sF -= 2, AF = rc(sF * cF / FF)
            }
            return {
              width: sF,
              height: AF
            }
          }(0 === IF.width ? cF.ck : IF, cF.ck, this.grab.maxMacroblocks);
        this.pendingGrab = cF, createImageBitmap(FF, {
          resizeWidth: KF.width,
          resizeHeight: KF.height,
          resizeQuality: "low"
        }).then((FF => {
          this.pendingGrab === cF ? (this.pendingGrab = null, this.deliverMeasured(FF, cF)) : FF.close()
        }), (FF => {
          this.pendingGrab === cF && (this.pendingGrab = null, this.grabFailed(FF))
        })), cF.syncMs = performance.now() - cF.startMs
      }
      onStreamFrame(FF) {
        const cF = this.pendingGrab;
        if (null === cF) return;
        this.pendingGrab = null;
        const IF = performance.now();
        let KF;
        try {
          KF = new VideoFrame(FF, {
            timestamp: cF.timestampUs
          })
        } catch (sF) {
          return void this.grabFailed(sF)
        }
        cF.syncMs += performance.now() - IF, this.deliverMeasured(KF, cF)
      }
      deliverMeasured(FF, cF) {
        const IF = performance.now();
        this.deliver(FF, cF), this.recordCost(Math.max(cF.syncMs + performance.now() - IF, this.frameCostFloorMs))
      }
      deliver(FF, cF) {
        const IF = {
          type: "frame",
          image: FF,
          timestampUs: cF.timestampUs,
          ck: cF.ck,
          captureFps: cF.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(IF, [FF])
        } catch (KF) {
          return FF.close(), void this.grabFailed(KF)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(FF) {
        this.budget.record(FF), this.applyFps()
      }
      grabFailed(FF) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", FF);
        !(FF instanceof DOMException && "InvalidStateError" === FF.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${FF instanceof Error?FF.message:String(FF)}`))
      }
      applyFps() {
        const FF = this.budgetedFps();
        if (FF === this.captureFps) return;
        this.captureFps = FF, this.frameLimiter.setMaxFps(FF);
        const cF = this.budgetMsPerSecond > 0 && this.budget.paused;
        cF !== this.paused && (this.paused = cF, this.events.pausedChanged(cF, this.budget.averageCostMs), cF && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var Bc = IF(1509);
    class Jc {
      constructor(FF) {
        this.events = FF, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var FF;
        const cF = (0, Bc.U)().gameRender();
        if (null === cF || cF.canvas === this.canvas) return cF;
        const IF = null !== this.canvas;
        return this.canvas = cF.canvas, this.observe(cF.canvas, null !== (FF = cF.contextEvents) && void 0 !== FF ? FF : cF.canvas), IF ? this.events.onCanvasSwapped(cF) : this.events.onFirstCanvas(cF), cF
      }
      stop() {
        var FF, cF;
        null === (FF = this.resizeObserver) || void 0 === FF || FF.disconnect(), null === (cF = this.listeners) || void 0 === cF || cF.abort()
      }
      observe(FF, cF) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: IF
        } = this.listeners;
        cF.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: IF
        }), cF.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: IF
        });
        const KF = FF.getBoundingClientRect();
        this.size = {
          width: Math.round(KF.width),
          height: Math.round(KF.height)
        }, this.resizeObserver = new ResizeObserver((FF => {
          const cF = FF[FF.length - 1].contentRect,
            IF = {
              width: Math.round(cF.width),
              height: Math.round(cF.height)
            };
          0 !== IF.width && 0 !== IF.height && (this.size = IF, this.events.onResized(IF))
        })), this.resizeObserver.observe(FF)
      }
    }
    const Sc = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Vc = 12e4;
    class tc extends Error {
      constructor(FF, cF) {
        super(cF), this.reason = FF
      }
    }
    class Rc {
      constructor(FF, cF, IF, KF, sF) {
        this.access = FF, this.uploadToken = cF, this.transport = IF, this.callbacks = KF, this.options = sF, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(FF) {
        return this.segments.has(FF)
      }
      open(FF, cF) {
        this.segments.set(FF, {
          journalId: FF,
          sequence: cF,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(FF, cF) {
        const IF = this.segments.get(FF);
        if (void 0 !== IF) {
          IF.parts.push(cF), IF.bytes += cF.bytes.byteLength, !IF.cut && null === IF.totalParts && IF.bytes > this.options.maxHeldBytes / 2 && (IF.cut = !0, this.callbacks.cut());
          for (const FF of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(FF, "byteCap"), this.downUntilMs = this.options.nowMs() + Vc
          }
          this.pump()
        }
      }
      close(FF, cF) {
        const IF = this.segments.get(FF);
        void 0 !== IF && (IF.totalParts = cF, this.pump())
      }
      forget(FF) {
        this.segments.delete(FF)
      }
      releaseAll() {
        for (const FF of this.segments.values()) FF.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: FF.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let FF = 0;
        for (const cF of this.segments.values()) FF += cF.bytes;
        return FF
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let cF = this.nextWork(); null !== cF; cF = this.nextWork()) try {
            await this.advance(cF)
          } catch (FF) {
            const IF = FF instanceof tc ? FF.reason : "unreachable",
              KF = "unreachable" === IF || "refused" === IF;
            console.warn(`Session replay part joiner failed on video segment ${cF.sequence}; uploading ${KF?"every held segment":"it"} straight to storage.`, FF), "unreachable" === IF && (this.downUntilMs = this.options.nowMs() + Vc);
            for (const sF of KF ? [...this.segments.values()] : [cF]) this.handBack(sF, IF)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const FF of this.segments.values())
          if (FF.sentParts < FF.parts.length || FF.totalParts === FF.parts.length) return FF;
        return null
      }
      async advance(FF) {
        if (FF.sentParts < FF.parts.length) return this.expectHeld(await this.sendPart(FF, FF.parts[FF.sentParts])), void FF.sentParts++;
        for (let cF = 0; this.owns(FF.journalId); cF++) {
          const IF = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: FF.sequence,
            parts: FF.parts.length
          })));
          if (!this.owns(FF.journalId)) return;
          if ("stored" === IF.outcome && IF.stored.parts === FF.parts.length) return this.segments.delete(FF.journalId), void this.callbacks.stored(FF.journalId, FF.sequence, IF.stored);
          if ("missing" !== IF.outcome || cF >= 2) throw this.failure(IF);
          for (const cF of IF.parts) {
            if (!this.owns(FF.journalId)) return;
            const IF = FF.parts[cF];
            if (void 0 === IF) throw new tc("missing", `the joiner asked for part ${cF} of ${FF.parts.length}`);
            this.expectHeld(await this.sendPart(FF, IF))
          }
        }
      }
      sendPart(FF, cF) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: FF.sequence,
          index: cF.index,
          meta: {
            ...cF.meta,
            startMs: Math.round(cF.meta.startMs),
            endMs: Math.round(cF.meta.endMs)
          },
          completeUntilUs: cF.completeUntilUs
        }, cF.bytes)))
      }
      expectHeld(FF) {
        if ("buffered" !== FF.outcome) throw this.failure(FF)
      }
      failure(FF) {
        if ("refused" === FF.outcome) return this.refused = !0, new tc("refused", `refused: ${FF.reason}`);
        const cF = "stored" === FF.outcome ? "shortStored" : "missing" === FF.outcome ? "missing" : "closed";
        return new tc(cF, `answered ${FF.outcome}`)
      }
      async request(FF) {
        for (let IF = 1;; IF++) {
          try {
            return await FF()
          } catch (cF) {
            if (IF >= 3) throw cF
          }
          await this.options.wait(1e3 * 2 ** (IF - 1))
        }
      }
      handBack(FF, cF) {
        this.segments.delete(FF.journalId) && (this.stats.handBacks[cF]++, this.callbacks.handBack(FF.journalId, FF.sequence, FF.parts, FF.totalParts))
      }
    }
    const pc = qF.e;
    class fc {
      constructor(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = FF, this.uploadToken = cF, this.nextTelemetrySequence = IF, this.queuedDomAfter = KF, this.nowMs = sF, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(FF, cF, IF, KF, sF) {
        const AF = this.segment(FF, cF, IF, KF);
        if (void 0 === sF) return void this.request(AF, 0);
        const uF = sF.then((() => {
          this.stopped || this.segments.get(ec(FF, cF)) !== AF || AF.requested || this.request(AF, 0), this.videoDue === uF && (this.videoDue = null)
        }));
        this.videoDue = uF
      }
      async takeDom(FF) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, FF);
        const cF = this.dom;
        if ((null === cF || void 0 === cF ? void 0 : cF.sequence) !== FF) return;
        this.dom = null;
        const IF = await cF.upload;
        return void 0 !== IF && Mc(IF, this.nowMs()) ? IF.upload : void 0
      }
      async get(FF, cF, IF, KF, sF) {
        const AF = this.segment(FF, cF, IF, sF),
          uF = AF.requests.find((FF => KF >= FF.first && KF < FF.end));
        if (void 0 === this.valid(AF, KF) && void 0 !== uF) {
          const FF = await uF.answer.catch((() => null));
          if (null !== FF && "rejected" in FF) return FF
        }
        let iF = this.valid(AF, KF);
        if (void 0 === iF) {
          const FF = await this.request(AF, KF).answer;
          if ("rejected" in FF) return FF;
          iF = FF[0]
        }
        return iF
      }
      takeTelemetry(FF) {
        const cF = this.telemetry;
        if ((null === cF || void 0 === cF ? void 0 : cF.sequence) === FF) return this.telemetry = null, Mc(cF.nu, this.nowMs()) ? cF.nu.target : void 0
      }
      peek(FF, cF, IF) {
        const KF = this.segments.get(ec(FF, cF));
        return void 0 === KF ? void 0 : this.valid(KF, IF)
      }
      expire(FF, cF, IF) {
        const KF = this.segments.get(ec(FF, cF)),
          sF = null === KF || void 0 === KF ? void 0 : KF.nu.get(IF);
        if (void 0 !== KF && void 0 !== sF)
          for (const [AF, uF] of KF.nu) uF.expiresAtMs <= sF.expiresAtMs && KF.nu.delete(AF)
      }
      stop() {
        this.stopped = !0
      }
      forget(FF, cF) {
        this.segments.delete(ec(FF, cF))
      }
      segment(FF, cF, IF, KF) {
        const sF = ec(FF, cF);
        let AF = this.segments.get(sF);
        return void 0 === AF && (AF = {
          kind: FF,
          sequence: cF,
          contentType: IF,
          slots: KF,
          nu: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(sF, AF)), AF
      }
      valid(FF, cF) {
        const IF = FF.nu.get(cF);
        return void 0 !== IF && Mc(IF, this.nowMs()) ? IF.target : void 0
      }
      telemetryToAskFor() {
        const FF = this.nextTelemetrySequence(),
          cF = this.telemetry;
        return this.telemetryAsked === FF || null !== cF && cF.sequence === FF && Mc(cF.nu, this.nowMs()) ? null : FF
      }
      domToAskFor() {
        var FF;
        const cF = this.queuedDomAfter(this.domTaken);
        return null === cF || cF.sequence === (null === (FF = this.dom) || void 0 === FF ? void 0 : FF.sequence) ? null : cF
      }
      request(FF, cF) {
        const IF = cF < FF.slots.count ? FF.slots.count : cF + 1,
          KF = this.nowMs();
        FF.requested = !0;
        const sF = "video" === FF.kind ? this.telemetryToAskFor() : null;
        null !== sF && (this.telemetryAsked = sF);
        const AF = "video" === FF.kind ? this.domToAskFor() : null,
          uF = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: FF.kind,
            sequence: FF.sequence,
            contentType: FF.contentType,
            parts: {
              first: cF,
              count: IF - cF,
              maxBytes: FF.slots.maxBytes
            },
            ...null === sF ? {} : {
              nextTelemetry: {
                sequence: sF,
                maxBytes: pc
              }
            },
            ...null === AF ? {} : {
              dom: AF
            }
          });
        if (null !== AF) {
          const FF = uF.then((FF => {
            if ("rejected" in FF || void 0 === FF.domUpload) return;
            const {
              expiresInSecs: cF,
              ...IF
            } = FF.domUpload;
            return {
              upload: IF,
              expiresAtMs: KF + 1e3 * cF
            }
          }), (() => {
            var FF;
            (null === (FF = this.dom) || void 0 === FF ? void 0 : FF.sequence) === AF.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: AF.sequence,
            upload: FF
          }
        }
        const iF = uF.then((IF => {
            var AF, uF;
            if ("rejected" in IF) return IF;
            const iF = KF + 1e3 * IF.expiresInSecs;
            IF.targets.forEach(((IF, KF) => {
              FF.nu.set(cF + KF, {
                target: IF,
                expiresAtMs: iF
              })
            }));
            return null !== sF && sF >= this.nextTelemetrySequence() && (null !== (AF = null === (uF = this.telemetry) || void 0 === uF ? void 0 : uF.sequence) && void 0 !== AF ? AF : -1) <= sF && void 0 !== IF.telemetryTarget && (this.telemetry = {
              sequence: sF,
              nu: {
                target: IF.telemetryTarget,
                expiresAtMs: iF
              }
            }), IF.targets
          })),
          bF = {
            first: cF,
            end: IF,
            answer: iF
          };
        FF.requests.push(bF);
        const oF = () => {
          FF.requests.splice(FF.requests.indexOf(bF), 1), null !== sF && this.telemetryAsked === sF && (this.telemetryAsked = null)
        };
        return iF.then(oF, oF), bF
      }
    }

    function Mc(FF, cF) {
      return FF.expiresAtMs - 6e4 > cF
    }

    function ec(FF, cF) {
      return `${FF}:${cF}`
    }
    const Dc = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function Lc(FF) {
      return new Promise((cF => {
        const IF = () => {
            clearTimeout(KF), window.removeEventListener("online", IF), cF()
          },
          KF = setTimeout(IF, FF);
        window.addEventListener("online", IF)
      }))
    }
    const Cc = ["video", "dom"],
      xc = "video",
      ac = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      qc = "an earlier part of its segment was dropped",
      Pc = new Set([403, 408, 409, 429]),
      Tc = new Set(["RequestTimeout", "IncompleteBody"]);
    class dc {
      constructor(FF, cF, IF, KF) {
        this.transport = FF, this.uploadToken = cF, this.options = IF, this.callbacks = KF, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new fc(FF, cF, (() => {
          var FF;
          return null !== (FF = this.nextSequence.get("telemetry")) && void 0 !== FF ? FF : 0
        }), (FF => {
          const cF = this.queue.find((cF => "dom" === cF.kind && cF.sequence > FF));
          return void 0 === cF ? null : {
            sequence: cF.sequence,
            byteLength: cF.bytes.byteLength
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
        return this.queue.map((FF => {
          let {
            kind: cF,
            sequence: IF,
            meta: KF
          } = FF;
          return {
            kind: cF,
            sequence: IF,
            meta: KF
          }
        }))
      }
      openSegment(FF, cF, IF, KF) {
        const sF = this.takeSequence(FF);
        return this.prefetchTargets(FF, sF, cF, IF, KF), sF
      }
      prefetchTargets(FF, cF, IF, KF, sF) {
        this.stopped || this.targets.prefetch(FF, cF, IF, KF, sF)
      }
      peekTarget(FF, cF, IF) {
        return this.targets.peek(FF, cF, IF)
      }
      closeSegment(FF, cF) {
        this.targets.forget(FF, cF), FF === xc && this.brokenSegments.delete(cF)
      }
      enqueue(FF) {
        var cF, IF, KF;
        const sF = null !== (cF = null !== (IF = null === (KF = FF.part) || void 0 === KF ? void 0 : KF.sequence) && void 0 !== IF ? IF : FF.sequence) && void 0 !== cF ? cF : null;
        if (this.stopped) return this.callbacks.onDropped(FF, "uploader stopped", sF), null;
        if (null !== sF && FF.kind === xc && this.brokenSegments.has(sF)) return this.callbacks.onDropped(FF, qc, sF), null;
        "still" === FF.kind && this.removeQueued(FF.kind);
        const AF = {
            ...FF,
            sequence: null !== sF && void 0 !== sF ? sF : this.takeSequence(FF.kind)
          },
          uF = this.queue.findIndex(((cF, IF) => (IF > 0 || !this.uploadInFlight) && ac[cF.kind] > ac[FF.kind]));
        return this.queue.splice(-1 === uF ? this.queue.length : uF, 0, AF), this.queuedBytes += FF.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(AF) ? AF.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const FF of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= FF.bytes.byteLength, this.callbacks.onDropped(FF, "uploader stopped", FF.sequence)
      }
      takeSequence(FF) {
        var cF;
        const IF = null !== (cF = this.nextSequence.get(FF)) && void 0 !== cF ? cF : 0;
        return this.nextSequence.set(FF, IF + 1), IF
      }
      removeQueued(FF) {
        for (let cF = this.queue.length - 1; cF >= (this.uploadInFlight ? 1 : 0); cF--)
          if (this.queue[cF].kind === FF) {
            const [FF] = this.queue.splice(cF, 1);
            this.queuedBytes -= FF.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const FF of Cc)
          for (const cF of [!1, !0])
            for (let IF = this.uploadInFlight ? 1 : 0; IF < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const KF = this.queue[IF];
              if (KF.kind !== FF || !0 === KF.dropLast && !cF) {
                IF++;
                continue
              }
              const [sF] = this.queue.splice(IF, 1);
              this.queuedBytes -= sF.bytes.byteLength, this.callbacks.onDropped(sF, "backlog over cap", sF.sequence), this.segmentBroken(sF)
            }
      }
      segmentBroken(FF) {
        if (void 0 !== FF.part && FF.kind === xc) {
          this.brokenSegments.add(FF.sequence);
          for (let cF = this.queue.length - 1; cF >= (this.uploadInFlight ? 1 : 0); cF--) {
            const IF = this.queue[cF];
            IF.kind === xc && void 0 !== IF.part && IF.sequence === FF.sequence && (this.queue.splice(cF, 1), this.queuedBytes -= IF.bytes.byteLength, this.callbacks.onDropped(IF, qc, IF.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const FF = this.queue[0];
            this.uploadInFlight = !0;
            const cF = await this.upload(FF);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= FF.bytes.byteLength, "uploaded" !== cF.type ? (this.callbacks.onDropped(FF, cF.reason, FF.sequence), this.segmentBroken(FF), "refused" !== cF.type || this.stopped || "telemetry" !== FF.kind || (console.warn(`Session replay uploads refused (${cF.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(cF.reason))) : this.callbacks.onUploaded(FF, FF.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(FF) {
        let cF = null,
          IF = 0;
        for (let sF = 1;; sF++) {
          try {
            if (null === cF) {
              const IF = await this.requestTarget(FF);
              if ("rejected" in IF) {
                if (!IF.retryable) return {
                  type: "refused",
                  reason: IF.reason
                };
                throw new Error(`rejected for now: ${IF.reason}`)
              }
              cF = IF
            }
            try {
              "put" === cF.type ? await this.transport.put(cF.url, FF.bytes, FF.contentType, cF.ifNoneMatch) : await this.transport.post(cF.target, FF.bytes, FF.contentType)
            } catch (KF) {
              if (KF instanceof vF.d && null !== KF.status && KF.status < 500 && !Pc.has(KF.status) && (null === KF.storageCode || !Tc.has(KF.storageCode))) return console.warn(`Session replay ${FF.kind} segment ${FF.sequence} refused by storage:`, KF), {
                type: "dropped",
                reason: KF.message
              };
              throw KF
            }
            return {
              type: "uploaded"
            }
          } catch (KF) {
            const sF = KF instanceof Error ? KF.message : String(KF),
              AF = void 0 === FF.part ? "" : ` part ${FF.part.index}`;
            if (console.warn(`Session replay ${FF.kind} segment ${FF.sequence}${AF} upload failed:`, KF), KF instanceof vF.d && (403 === KF.status && (cF = null, void 0 !== FF.part && this.targets.expire(FF.kind, FF.sequence, FF.part.index)), ++IF >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: sF
            }
          }
          const AF = Math.min(3e4, this.options.baseBackoffMs * 2 ** (sF - 1));
          if (await this.options.wait(AF * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(FF) {
        const {
          part: cF
        } = FF;
        if (void 0 !== cF) {
          const IF = await this.targets.get(FF.kind, FF.sequence, FF.contentType, cF.index, cF.slots);
          return "rejected" in IF ? IF : {
            type: "post",
            target: IF
          }
        }
        const IF = "dom" === FF.kind ? await this.targets.takeDom(FF.sequence) : void 0;
        if (void 0 !== IF) return {
          type: "put",
          url: IF.uploadUrl,
          ifNoneMatch: IF.ifNoneMatch
        };
        const KF = "telemetry" === FF.kind && FF.bytes.byteLength <= pc ? this.targets.takeTelemetry(FF.sequence) : void 0;
        if (void 0 !== KF) return {
          type: "post",
          target: KF
        };
        const sF = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: FF.kind,
          sequence: FF.sequence,
          contentType: FF.contentType,
          byteLength: FF.bytes.byteLength
        });
        return "rejected" in sF ? sF : {
          type: "put",
          url: sF.uploadUrl,
          ifNoneMatch: sF.ifNoneMatch
        }
      }
    }
    class Xc {
      constructor(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = FF, this.slots = cF, this.manifest = IF, this.journal = KF, this.cut = sF, this.joiner = AF, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(FF, cF) {
        switch (FF.type) {
          case "videoSegmentOpened": {
            var IF, KF;
            if (null !== (IF = this.joiner) && void 0 !== IF && IF.accepting) {
              var sF;
              const cF = this.uploader.takeSequence("video");
              this.joiner.open(FF.journalId, cF), this.openJournalId = FF.journalId, null === (sF = this.journal) || void 0 === sF || sF.videoQueued(FF.journalId, cF);
              break
            }
            const AF = this.uploader.openSegment("video", "video/mp4", this.slots, cF);
            this.segments.set(FF.journalId, {
              sequence: AF,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = FF.journalId, null === (KF = this.journal) || void 0 === KF || KF.videoQueued(FF.journalId, AF);
            break
          }
          case "videoPart": {
            var AF;
            if (null !== (AF = this.joiner) && void 0 !== AF && AF.owns(FF.journalId)) {
              const {
                index: cF,
                bytes: IF,
                meta: KF,
                completeUntilUs: sF,
                completeUntilIndex: AF
              } = FF;
              this.joiner.addPart(FF.journalId, {
                index: cF,
                bytes: IF,
                meta: KF,
                completeUntilUs: sF,
                completeUntilIndex: AF
              });
              break
            }
            const cF = this.segments.get(FF.journalId);
            void 0 !== cF && this.enqueuePart(FF.journalId, cF.sequence, FF);
            break
          }
          case "videoSegmentClosed": {
            var uF;
            if (null !== (uF = this.joiner) && void 0 !== uF && uF.owns(FF.journalId)) {
              var iF;
              if (this.openJournalId === FF.journalId && (this.openJournalId = null), FF.parts > 0) this.joiner.close(FF.journalId, FF.parts);
              else this.joiner.forget(FF.journalId), null === (iF = this.journal) || void 0 === iF || iF.videoSettled(FF.journalId);
              break
            }
            const cF = this.segments.get(FF.journalId);
            if (void 0 === cF) break;
            cF.totalParts = FF.parts, this.openJournalId === FF.journalId && (this.openJournalId = null), this.maybeDone(FF.journalId, cF);
            break
          }
        }
      }
      joinedStored(FF, cF, IF) {
        this.manifest.setVideoSegment(cF, IF.meta, null), this.storedWhole.set(cF, FF)
      }
      joinedHandedBack(FF, cF, IF, KF) {
        const sF = {
          sequence: cF,
          settledParts: 0,
          totalParts: KF,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(FF, sF), this.uploader.prefetchTargets("video", cF, "video/mp4", this.slots);
        for (const AF of IF) this.enqueuePart(FF, cF, AF)
      }
      enqueuePart(FF, cF, IF) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: IF.bytes,
          meta: {
            type: "video",
            meta: IF.meta,
            journalId: FF,
            index: IF.index,
            completeUntilUs: IF.completeUntilUs,
            completeUntilIndex: IF.completeUntilIndex
          },
          part: {
            sequence: cF,
            index: IF.index,
            slots: this.slots
          }
        })
      }
      landed(FF, cF) {
        if (null !== FF.completeUntilUs && FF.meta.endMs > FF.meta.startMs) {
          var IF, KF;
          const sF = this.segments.get(FF.journalId);
          void 0 !== sF && (sF.landedParts = FF.index + 1), this.manifest.setVideoSegment(cF, FF.meta, FF.index + 1), null === (IF = this.journal) || void 0 === IF || IF.videoPartLanded(FF.journalId, {
            partsLanded: FF.index + 1,
            completeUntilUs: FF.completeUntilUs,
            meta: FF.meta
          }, null !== (KF = FF.completeUntilIndex) && void 0 !== KF ? KF : 0)
        }
        this.settled(FF)
      }
      dropped(FF) {
        this.settled(FF), FF.journalId === this.openJournalId && FF.journalId !== this.cutJournalId && (this.cutJournalId = FF.journalId, this.cut())
      }
      listed(FF, cF) {
        if (null !== cF)
          for (const [KF, sF] of this.segments) sF.sequence === FF && (sF.listedParts = Math.max(sF.listedParts, cF), this.maybeDone(KF, sF));
        else {
          const cF = this.storedWhole.get(FF);
          var IF;
          void 0 !== cF && (this.storedWhole.delete(FF), null === (IF = this.journal) || void 0 === IF || IF.videoSettled(cF))
        }
      }
      settled(FF) {
        const cF = this.segments.get(FF.journalId);
        void 0 !== cF && (cF.settledParts++, this.maybeDone(FF.journalId, cF))
      }
      maybeDone(FF, cF) {
        if (null === cF.totalParts || cF.settledParts < cF.totalParts) return;
        const IF = cF.listedParts >= cF.landedParts;
        var KF, sF;
        cF.uploaded || (cF.uploaded = !0, this.uploader.closeSegment("video", cF.sequence), IF || null === (KF = this.journal) || void 0 === KF || KF.videoUploaded(FF));
        IF && (this.segments.delete(FF), null === (sF = this.journal) || void 0 === sF || sF.videoSettled(FF))
      }
    }
    var yc = IF(4689),
      lc = IF(6049);
    class Hc {
      constructor(FF, cF) {
        this.deps = FF, this.videoStatus = cF, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new Jc({
          onFirstCanvas: FF => {
            void 0 === FF.noVideo ? this.attachToCanvas(FF) : "recorded" === this.videoStatus && (this.deps.debug.videoUnavailableReason = FF.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: FF => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== FF.noVideo ? this.videoUnavailable(FF.noVideo) : null !== this.capture && (this.capture.start(FF), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: FF => {
            this.postToWorker({
              type: "resize",
              cssSize: FF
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
      attachToCanvas(FF) {
        if (null !== this.deps.videoConfig && "recorded" === this.videoStatus) try {
          this.startVideo(FF, this.deps.videoConfig)
        } catch (cF) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", cF), this.videoUnavailable(`video couldn't start: ${cF instanceof Error?cF.message:String(cF)}`)
        }
      }
      startVideo(FF, cF) {
        var IF, KF, sF;
        const AF = new oc,
          uF = (0, DF.r)(cF),
          iF = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          bF = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => oF), iF),
          oF = new Xc(this.deps.uploader, uF, this.deps.manifest, this.deps.journal, iF, bF);
        AF.onmessage = FF => {
          this.onWorkerMessage(FF.data, oF)
        }, AF.onerror = FF => {
          console.error("Session replay video worker error.", FF.message), this.worker === AF && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${FF.message||"it didn't load"}`))
        }, this.worker = AF, this.uploads = oF, this.joiner = bF, this.deps.debug.joiner = null !== (IF = null === bF || void 0 === bF ? void 0 : bF.stats) && void 0 !== IF ? IF : null, this.videoStarted = !0, this.deps.stills.start();
        const rF = (0, UF.getOperatingSystem)(),
          GF = (0, OF.b)();
        this.postToWorker({
          type: "init",
          videoConfig: cF,
          partPlan: {
            ...uF,
            partDurationMs: cF.partDurationMs,
            keyframeIntervalMs: cF.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: cF.softwareEncoderPlatforms.includes(rF),
            preferQualityLatency: "ios" === rF
          },
          journalRecordingId: null !== (KF = null === (sF = this.deps.journal) || void 0 === sF ? void 0 : sF.recordingId) && void 0 !== KF ? KF : null
        });
        const kF = function(FF, cF, IF, KF) {
          const sF = KF && FF.streamGrabEngines.includes(IF) ? "stream" : FF.videoFrameGrabPlatforms.includes(cF) ? "videoFrame" : "bitmap";
          return {
            path: sF,
            frameCostFloorMs: Math.max(FF.captureFrameCostFloorMs, "stream" === sF ? 2.5 : 0, "ios" === cF ? 3.5 : 0)
          }
        }(cF, rF, GF, Yc.isSupported() && !FF.renderer.endsWith("webgpu"));
        this.capture = new zc(AF, cF.maxFps, {
          msPerSecond: cF.captureBudgetMsPerSecond,
          frameCostFloorMs: kF.frameCostFloorMs
        }, {
          path: kF.path,
          maxMacroblocks: cF.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: FF => {
            this.endVideo(), this.videoStopped("stopped_error", FF)
          },
          pausedChanged: lc.l
        }), this.capture.start(FF)
      }
      createJoiner(FF, cF, IF) {
        return new Rc(FF, this.deps.recording.uploadToken, new cc(FF.url), {
          stored: (FF, IF, KF) => {
            cF().joinedStored(FF, IF, KF), this.deps.pageExit.segmentLanded()
          },
          handBack: (FF, IF, KF, sF) => {
            cF().joinedHandedBack(FF, IF, KF, sF)
          },
          cut: IF
        }, {
          wait: Lc,
          nowMs: Date.now,
          maxHeldBytes: Sc[this.deps.platformType]
        })
      }
      onWorkerMessage(FF, cF) {
        var IF, KF, sF, AF;
        switch (FF.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            cF.onWorkerMessage(FF, "videoSegmentOpened" === FF.type ? null === (IF = this.deps.dom()) || void 0 === IF ? void 0 : IF.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(FF, document.hidden);
            break;
          case "stats":
            sF = this.deps.debug, AF = FF.stats, sF.workerStats.push(AF), sF.workerStats.length > 120 && sF.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(FF.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = FF.level, null === (KF = this.capture) || void 0 === KF || KF.setMaxFps(FF.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, CF.d)(),
              level: FF.level,
              maxFps: FF.maxFps,
              reason: FF.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${FF.level} (${FF.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(FF.reason)
        }
      }
      videoUnavailable(FF) {
        var cF, IF;
        null === (cF = this.capture) || void 0 === cF || cF.stop(), this.capture = null, null === (IF = this.worker) || void 0 === IF || IF.terminate(), this.worker = null, this.videoStopped("stopped_error", FF)
      }
      videoStopped(FF, cF) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = cF, "stopped_error" === FF && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(FF, cF))
      }
      setVideoStatus(FF, cF) {
        this.videoStatus = FF, (0, yc.l)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, lc.n)(FF, cF)
      }
      maybeLogStats(FF) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const cF = Math.round(1e3 * FF.encodedFrames / FF.windowMs);
        console.warn(`Session replay stats: ${cF} fps encoded, ${FF.encodeWidth}x${FF.encodeHeight} ${FF.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var FF;
        null === (FF = this.capture) || void 0 === FF || FF.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const cF = this.worker;
        this.worker = null, setTimeout((() => {
          null === cF || void 0 === cF || cF.terminate()
        }), 15e3)
      }
      postToWorker(FF) {
        var cF;
        null === (cF = this.worker) || void 0 === cF || cF.postMessage(FF)
      }
    }
    const Oc = 3 * qF.e / 4,
      Uc = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var hc = IF(42952);
    const mc = {
        count: 1,
        maxBytes: DF.n
      },
      nc = "image/jpeg";
    class Zc {
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qF.g;
        this.uploader = FF, this.manifest = cF, this.relay = IF, this.keepalive = KF, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(FF, cF) {
        let {
          bytes: IF,
          small: KF,
          atMs: sF
        } = FF;
        const AF = IF.byteLength <= mc.maxBytes ? IF : KF;
        null !== AF && (this.latest = {
          bytes: AF,
          small: KF,
          atMs: sF
        }, cF && this.upload())
      }
      upload() {
        var FF, cF;
        const IF = this.latest;
        if (this.stopped || null === IF || IF.atMs <= (null !== (FF = null === (cF = this.queued) || void 0 === cF ? void 0 : cF.atMs) && void 0 !== FF ? FF : -1 / 0)) return;
        const KF = this.takeSequence();
        this.queued = {
          atMs: IF.atMs,
          sequence: KF
        }, this.uploader.enqueue({
          kind: "still",
          contentType: nc,
          bytes: IF.bytes,
          meta: {
            type: "still",
            atMs: IF.atMs,
            sequence: KF
          },
          part: {
            sequence: KF,
            index: 0,
            slots: mc
          }
        })
      }
      landed(FF) {
        this.manifest.setStill(FF.atMs, FF.sequence), this.uploader.closeSegment("still", FF.sequence)
      }
      dropped(FF) {
        this.uploader.closeSegment("still", FF.sequence)
      }
      beacon() {
        var FF, cF, IF, KF;
        const sF = this.latest;
        if (this.stopped || null === sF || sF.atMs <= (null !== (FF = null === (cF = this.manifest.contents.still) || void 0 === cF ? void 0 : cF.atMs) && void 0 !== FF ? FF : -1 / 0)) return;
        const AF = (null === (IF = this.queued) || void 0 === IF ? void 0 : IF.atMs) === sF.atMs ? this.queued : null;
        if (null !== AF && this.keepalive.isInFlight(nc)) return void this.manifest.setStill(sF.atMs, AF.sequence);
        const uF = null !== (KF = null === AF || void 0 === AF ? void 0 : AF.sequence) && void 0 !== KF ? KF : this.nextSequence,
          iF = this.uploader.peekTarget("still", uF, 0);
        if (void 0 !== iF)
          for (const bF of [sF.bytes, sF.small])
            if (null !== bF && this.sendBeacon(iF, bF)) return null === AF && this.takeSequence(), void this.manifest.setStill(sF.atMs, uF)
      }
      sendBeacon(FF, cF) {
        var IF, KF;
        const sF = null !== (IF = null === (KF = this.relay) || void 0 === KF ? void 0 : KF.beacon({
          method: "POST",
          url: FF.url,
          fields: FF.fields
        }, cF, nc, this.keepalive)) && void 0 !== IF ? IF : null;
        if (null !== sF) return sF;
        const {
          form: AF,
          byteLength: uF
        } = (0, hc.j)(FF, cF, nc);
        return this.keepalive.sendUploadBeacon(FF.url, AF, uF)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const FF = this.nextSequence++;
        return this.prefetchNext(), FF
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, nc, mc)
      }
    }
    var jc = IF(6062),
      Nc = IF(42959),
      wc = IF(42965),
      Ec = IF(42973),
      gc = IF(8330),
      Wc = IF(8335);

    function vc(FF) {
      return 50 * Math.floor(FF / 50)
    }
    class FI {
      constructor() {
        this.writer = new gc.b((0, CF.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(FF, cF, IF) {
        null !== FF && (this.setActionBits(FF.getActionBits(), (0, CF.d)()), this.setPointerLocked(FF.isPointerLocked(), (0, CF.d)()), this.unsubscribers.push(FF.onKey(((FF, cF, KF, sF, AF, uF) => {
          const iF = (0, Wc.h)(FF);
          AF || !IF ? this.writer.writeKey(vc(uF), iF, cF, KF, sF) : 0 !== iF && null === (0, Wc.l)(FF) && this.writer.writeKey(vc(uF), 0, cF, KF, sF)
        })), FF.onActions(((FF, cF) => {
          this.setActionBits(FF, cF)
        })), FF.onPointerLock(((FF, cF) => {
          this.setPointerLocked(FF, cF)
        })))), this.unsubscribers.push((0, Bc.L)((() => {
          const FF = (0, Bc.j)();
          this.writer.writeFrame((0, CF.d)() - FF, FF), this.framesSinceFpsSample++, cF()
        })))
      }
      writeState(FF, cF) {
        this.writer.writeState((0, CF.d)(), {
          backingWidth: FF.canvas.width,
          backingHeight: FF.canvas.height,
          cssWidth: FF.cssWidth,
          cssHeight: FF.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: FF.renderer,
          pingMs: FF.pingMs,
          hidden: cF,
          qualityLevel: FF.qualityLevel
        })
      }
      writeEvent(FF) {
        this.writer.writeEvent((0, CF.d)(), FF)
      }
      sampleFps() {
        const FF = performance.now(),
          cF = FF - this.lastFpsSampleMs,
          IF = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = FF, this.framesSinceFpsSample = 0, 0 === IF || cF <= 0 ? null : 1e3 * IF / cF
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const FF = this.writer.chunkStartMs,
          cF = (0, CF.d)(),
          IF = this.writer.takeChunk(cF);
        return 0 !== this.actionBits && this.writer.writeActions(cF, this.actionBits), this.pointerLocked && this.writer.writeEvent(cF, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: IF,
          startMs: FF,
          endMs: cF
        }
      }
      stop() {
        for (const FF of this.unsubscribers) FF();
        this.unsubscribers = []
      }
      setPointerLocked(FF, cF) {
        FF !== this.pointerLocked && (this.pointerLocked = FF, this.writer.writeEvent(cF, FF ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(FF, cF) {
        FF !== this.actionBits && (this.actionBits = FF, this.writer.writeActions(vc(cF), FF))
      }
    }
    var cI = IF(6078),
      II = IF(42981);
    class KI {
      constructor(FF, cF) {
        var IF;
        this.recording = FF, this.telemetry = new FI, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const KF = cF.dryRun ? null : null !== (IF = FF.partJoiner) && void 0 !== IF ? IF : null,
          sF = null === KF ? null : (0, WF.i)(Ic(KF)),
          uF = cF.dryRun ? new hc.b : new hc.f((0, aF.b)().segmentUploadUrl, {
            relay: sF
          }),
          iF = cF.dryRun ? function(FF) {
            var cF, IF, KF, sF;
            const uF = AF[FF],
              iF = jF("replayLowMemoryFps");
            return {
              ...uF,
              maxFps: null !== (cF = jF("replayMaxFps")) && void 0 !== cF ? cF : uF.maxFps,
              maxMacroblocks: null !== (IF = jF("replayMaxMacroblocks")) && void 0 !== IF ? IF : uF.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (KF = jF("replayCaptureBudgetMs")) && void 0 !== KF ? KF : uF.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (sF = jF("replayCaptureCostFloorMs")) && void 0 !== sF ? sF : uF.captureFrameCostFloorMs,
              softwareEncoderPlatforms: NF("replayEncoder", "software", "hardware", uF.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: NF("replayGrab", "videoFrame", "bitmap", uF.videoFrameGrabPlatforms),
              streamGrabEngines: wF(uF.streamGrabEngines),
              lowMemoryVideo: null === iF ? uF.lowMemoryVideo : {
                ...uF.lowMemoryVideo,
                maxFps: iF
              }
            }
          }(cF.platformType) : FF.videoConfig && (oF = FF.videoConfig, rF = cF.platformType, {
            ...AF[rF],
            ...oF
          });
        var oF, rF;
        const GF = (0, cI.c)(iF);
        this.videoConfig = iF && (0, cI.g)(iF), (0, yc.l)("recorded" === GF ? "video" : "dom_only", FF), this.manifest = new yF(FF.recordingId, FF.uploadToken, !cF.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: FF.expiresAtMs - 6e4,
          onSend: FF => {
            var cF;
            null === (cF = this.journal) || void 0 === cF || cF.manifestSent(FF)
          },
          onListed: FF => {
            let {
              list: cF,
              value: IF
            } = FF;
            var KF, sF;
            if ("videoSegments" === cF) null === (KF = this.video.uploads) || void 0 === KF || KF.listed(IF.sequence, null !== (sF = IF.parts) && void 0 !== sF ? sF : null);
            else if ("telemetrySegments" === cF) {
              var AF;
              null === (AF = this.journal) || void 0 === AF || AF.telemetrySettled(IF.sequence)
            } else {
              var uF;
              null === (uF = this.journal) || void 0 === uF || uF.domSettled(IF.sequence)
            }
          }
        }), !cF.dryRun && Ec.e.supported && (this.journal = new Ac(new Ec.e, FF, this.manifest.contents, (0, aF.b)())), this.debug = function() {
          const FF = {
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
          return window.sessionReplayDebug = FF, FF
        }(), this.uploader = new dc(uF, FF.uploadToken, {
          ...Dc,
          maxBacklogBytes: Uc[cF.platformType],
          wait: Lc
        }, {
          onUploaded: (FF, cF) => {
            var IF;
            this.debug.uploadedBytesByKind[FF.kind] = (null !== (IF = this.debug.uploadedBytesByKind[FF.kind]) && void 0 !== IF ? IF : 0) + FF.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(FF.meta, cF, FF.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (FF, cF, IF) => {
            var KF;
            if (console.warn(`Session replay dropped a ${FF.kind} segment: ${cF}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === FF.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (KF = this.video.uploads) || void 0 === KF || KF.dropped(FF.meta);
            else if ("still" === FF.meta.type) this.stills.dropped(FF.meta);
            else if ("telemetry" === FF.meta.type && null !== IF) {
              var sF;
              null === (sF = this.journal) || void 0 === sF || sF.telemetrySettled(IF)
            } else if ("dom" === FF.meta.type && null !== IF) {
              var AF;
              null === (AF = this.journal) || void 0 === AF || AF.domSettled(IF)
            }
          },
          onStopped: FF => {
            this.stop(`uploads refused: ${FF}`)
          }
        }), this.stills = new Zc(this.uploader, this.manifest, sF), this.pageExit = new uc({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var FF, cF;
            null === (FF = this.dom) || void 0 === FF || FF.cut(), null === (cF = this.dom) || void 0 === cF || cF.cutAfterNextBatch()
          },
          postToWorker: FF => {
            this.video.postToWorker(FF)
          },
          writeEvent: FF => {
            this.telemetry.writeEvent(FF)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var FF;
            null === (FF = this.video.joiner) || void 0 === FF || FF.releaseAll()
          }
        }), this.video = new Hc({
          recording: FF,
          videoConfig: this.videoConfig,
          joinerAccess: KF,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: cF.dryRun ? {
            logStats: !0 === mF.g.getItem("replayLogStats")
          } : ZF,
          platformType: cF.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, GF);
        const kF = cF.dryRun ? function() {
          var FF;
          const cF = null !== (FF = (0, nF.i)() ? hF.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== FF ? FF : mF.g.getItem("replayPostHogHost");
          return "string" === typeof cF && cF.length > 0 ? {
            apiHost: cF,
            projectApiKey: "dry-run"
          } : null
        }() : FF.posthog;
        if (this.ownFpsMonitor = null === kF ? new II.b({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, bF.k.subscribe("sessionReplayLowFps", (FF => {
            let {
              low: cF
            } = FF;
            this.isStopped || this.onLowFps(cF)
          })), bF.k.subscribe("sessionReplayStayProgress", (FF => {
            !this.isStopped && this.manifest.updateCurrentStay(FF) && this.manifest.sendSoon()
          })), bF.k.subscribe("sessionReplayGameQuit", (FF => {
            let {
              reasons: cF,
              gameName: IF
            } = FF;
            cF.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(IF) && this.pageExit.sendManifest()
          })), null !== cF.currentGame && (this.listStay(cF.currentGame), bF.k.YG("sessionReplayStayOpened", cF.currentGame.gameNameWithVariation)), this.start(FF.expiresAtMs), this.dom = null, null !== kF) {
          const IF = new MF(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: FF => this.isStopped || this.pageExit.isHiding || document.hidden && !FF
          }, this.journal, new eF.d, cF.dryRun ? null : new HF(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = IF, (0, lc.d)({
            recording: FF,
            posthog: kF,
            videoStatus: this.video.videoStatus,
            dryRun: cF.dryRun,
            onDomBatch: FF => {
              IF.add(FF)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var FF, cF;
        return null !== (FF = null === (cF = this.videoConfig) || void 0 === cF ? void 0 : cF.manifestIntervalMs) && void 0 !== FF ? FF : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(FF) {
        const {
          lobbyName: cF,
          ...IF
        } = FF;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === cF ? IF : {
          ...IF,
          lobbyName: cF
        })
      }
      gameJoined(FF) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(FF), bF.k.YG("sessionReplayStayOpened", FF.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(FF, cF) {
        this.isStopped || (this.manifest.addCreatorGrant(FF, cF), this.manifest.send())
      }
      onLowFps(FF) {
        this.lowFpsOpen = FF, FF && this.manifest.flagCurrentGame("lowFps")
      }
      start(FF) {
        const cF = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var FF;
          this.flushTelemetry(), null === (FF = this.dom) || void 0 === FF || FF.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, FF - Date.now() - 6e4))), this.pageExit.listen(cF), this.telemetry.attach((0, wc.e)(), (() => {
          var FF;
          null === (FF = this.video.capture) || void 0 === FF || FF.onAfterRender()
        }), (0, uF.x)(this.recording));
        for (const IF of ["error", "unhandledrejection"]) window.addEventListener(IF, (FF => {
          (0, Nc.d)(FF) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: cF
        });
        (0, cI.d)((() => {
          this.video.onCellular()
        }), cF), null !== this.journal && (0, jc.b)(cF)
      }
      stop(FF) {
        var cF, IF;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${FF}`), this.debug.stoppedReason = FF, this.lifetime.abort();
          for (const FF of this.timers) clearTimeout(FF);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, lc.q)(), this.telemetry.stop(), this.flushTelemetry(), null === (cF = this.dom) || void 0 === cF || cF.cut(), null === (IF = this.dom) || void 0 === IF || IF.close(), this.video.endVideo(), this.manifest.send(), (0, yc.l)("events_only", this.recording)
        }
      }
      onStateTick() {
        var FF, cF;
        const IF = this.video.canvasWatch.check();
        if (null === IF) return;
        const {
          cssSize: KF
        } = this.video.canvasWatch, sF = iF.d.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (FF = IF.backing) && void 0 !== FF ? FF : IF.canvas,
          cssWidth: KF.width,
          cssHeight: KF.height,
          renderer: IF.renderer,
          pingMs: sF,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= Oc && this.flushTelemetry();
        const AF = this.telemetry.sampleFps(),
          uF = document.hidden ? null : AF;
        if (null === (cF = this.ownFpsMonitor) || void 0 === cF || cF.addSample(uF, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: uF,
            pingMs: sF
          }), null !== this.video.capture) {
          const {
            averageMs: FF,
            fps: cF,
            grabPath: IF
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: FF,
            budgetFps: cF,
            grabPath: IF
          }
        }
      }
      onSegmentUploaded(FF, cF, IF) {
        var KF;
        if ("video" === FF.type) null === (KF = this.video.uploads) || void 0 === KF || KF.landed(FF, cF);
        else if ("still" === FF.type) this.stills.landed(FF);
        else if ("dom" === FF.type) {
          var sF;
          null === (sF = this.journal) || void 0 === sF || sF.domLanded(cF, FF.chunk), this.manifest.addDomSegment({
            sequence: cF,
            ...FF.chunk
          })
        } else {
          var AF;
          null === (AF = this.journal) || void 0 === AF || AF.telemetryLanded(cF, IF, FF.startMs, FF.endMs), this.manifest.addTelemetrySegment(cF, FF.startMs, FF.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: FF,
          startMs: cF,
          endMs: IF
        } = this.telemetry.takeChunk(), KF = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: FF,
          meta: {
            type: "telemetry",
            startMs: cF,
            endMs: IF
          }
        });
        var sF;
        null !== KF && (null === (sF = this.journal) || void 0 === sF || sF.telemetryQueued(KF, FF, cF, IF));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  36437: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF,
      c: () => sF,
      e: () => iF,
      f: () => AF,
      g: () => uF
    });
    const KF = 4194304,
      sF = 16777216,
      AF = 25,
      uF = 4096,
      iF = 8192
  },
  36433: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF,
      h: () => bF,
      j: () => sF,
      k: () => iF,
      o: () => uF,
      p: () => rF,
      s: () => oF,
      v: () => GF
    });
    var KF = IF(36437);
    const sF = "/v1/part",
      AF = "/v1/finish",
      uF = "/v1/release",
      iF = "/v1/relay",
      bF = KF.b,
      oF = 6e4,
      rF = 15e3;

    function GF(FF) {
      return Math.ceil(FF / 16384 * 1e3)
    }
  },
  8330: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => DF,
      f: () => LF
    });
    var KF = IF(8335);
    const sF = 827609666,
      AF = 2,
      uF = 1,
      iF = 13,
      bF = 1,
      oF = 2,
      rF = 3,
      GF = 4,
      kF = 5,
      QF = 7,
      YF = 19,
      zF = 6,
      BF = 7,
      JF = 7,
      SF = 1,
      VF = 2,
      tF = 4,
      RF = 65535,
      pF = 10,
      fF = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      MF = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function eF(FF) {
      return Math.max(0, Math.min(RF, Math.round(FF)))
    }
    class DF {
      constructor(FF) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(FF)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - iF
      }
      writeFrame(FF, cF) {
        this.reserve(QF);
        const IF = this.view,
          KF = this.length;
        IF.setUint8(KF, bF), IF.setUint32(KF + 1, this.timeUnits(FF), !0), IF.setUint16(KF + 5, eF(100 * cF), !0), this.length += QF
      }
      writeState(FF, cF) {
        this.reserve(YF);
        const IF = this.view,
          KF = this.length;
        IF.setUint8(KF, oF), IF.setUint32(KF + 1, this.timeUnits(FF), !0), IF.setUint16(KF + 5, eF(cF.backingWidth), !0), IF.setUint16(KF + 7, eF(cF.backingHeight), !0), IF.setUint16(KF + 9, eF(cF.cssWidth), !0), IF.setUint16(KF + 11, eF(cF.cssHeight), !0), IF.setUint16(KF + 13, eF(100 * cF.devicePixelRatio), !0), IF.setUint8(KF + 15, fF.indexOf(cF.renderer)), IF.setUint16(KF + 16, null === cF.pingMs ? RF : eF(Math.min(cF.pingMs, RF - 1)), !0), IF.setUint8(KF + 18, (cF.hidden ? 1 : 0) | (7 & cF.qualityLevel) << 1), this.length += YF
      }
      writeEvent(FF, cF) {
        this.reserve(zF);
        const IF = this.length;
        this.view.setUint8(IF, rF), this.view.setUint32(IF + 1, this.timeUnits(FF), !0), this.view.setUint8(IF + 5, MF.indexOf(cF)), this.length += zF
      }
      writeActions(FF, cF) {
        this.reserve(BF);
        const IF = this.length;
        this.view.setUint8(IF, GF), this.view.setUint32(IF + 1, this.timeUnits(FF), !0), this.view.setUint16(IF + 5, cF, !0), this.length += BF
      }
      writeKey(FF, cF, IF, KF, sF) {
        this.reserve(JF);
        const AF = this.length;
        this.view.setUint8(AF, kF), this.view.setUint32(AF + 1, this.timeUnits(FF), !0), this.view.setUint8(AF + 5, cF), this.view.setUint8(AF + 6, (IF ? SF : 0) | (KF ? VF : 0) | (sF ? tF : 0)), this.length += JF
      }
      takeChunk(FF) {
        const cF = this.buffer.slice(0, this.length);
        return this.startChunk(FF), cF
      }
      startChunk(FF) {
        this.baseEpochMs = FF, this.view.setUint32(0, sF, !0), this.view.setUint8(4, AF), this.view.setFloat64(5, FF, !0), this.length = iF
      }
      timeUnits(FF) {
        return Math.max(0, Math.round((FF - this.baseEpochMs) * pF))
      }
      reserve(FF) {
        if (this.length + FF <= this.buffer.byteLength) return;
        const cF = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(cF).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = cF, this.view = new DataView(cF)
      }
    }

    function LF(FF) {
      const cF = new DataView(FF),
        IF = FF.byteLength < iF ? 0 : cF.getUint8(4);
      if (IF < uF || IF > AF || cF.getUint32(0, !0) !== sF) throw new Error(`Not a version ${uF}-${AF} replay telemetry chunk`);
      const eF = cF.getFloat64(5, !0),
        DF = {
          baseEpochMs: eF,
          inputRecorded: IF >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        LF = FF => eF + cF.getUint32(FF, !0) / pF;
      let CF = iF;
      for (; CF < FF.byteLength;) {
        const FF = cF.getUint8(CF);
        if (FF === bF) DF.frames.push({
          atMs: LF(CF + 1),
          cpuFrameMs: cF.getUint16(CF + 5, !0) / 100
        }), CF += QF;
        else if (FF === oF) {
          var xF;
          const FF = cF.getUint16(CF + 16, !0),
            IF = cF.getUint8(CF + 18);
          DF.states.push({
            atMs: LF(CF + 1),
            backingWidth: cF.getUint16(CF + 5, !0),
            backingHeight: cF.getUint16(CF + 7, !0),
            cssWidth: cF.getUint16(CF + 9, !0),
            cssHeight: cF.getUint16(CF + 11, !0),
            devicePixelRatio: cF.getUint16(CF + 13, !0) / 100,
            renderer: null !== (xF = fF[cF.getUint8(CF + 15)]) && void 0 !== xF ? xF : "unknown",
            pingMs: FF === RF ? null : FF,
            hidden: 1 === (1 & IF),
            qualityLevel: IF >> 1 & 7
          }), CF += YF
        } else if (FF === rF) {
          var aF;
          DF.events.push({
            atMs: LF(CF + 1),
            event: null !== (aF = MF[cF.getUint8(CF + 5)]) && void 0 !== aF ? aF : "none"
          }), CF += zF
        } else if (FF === GF && DF.inputRecorded) DF.actions.push({
          atMs: LF(CF + 1),
          bits: cF.getUint16(CF + 5, !0)
        }), CF += BF;
        else {
          if (FF !== kF || !DF.inputRecorded) throw new Error(`Unknown replay telemetry record type ${FF} at byte ${CF}`);
          {
            var qF;
            const FF = cF.getUint8(CF + 6);
            DF.keys.push({
              atMs: LF(CF + 1),
              code: null !== (qF = KF.d[cF.getUint8(CF + 5)]) && void 0 !== qF ? qF : KF.d[0],
              down: 0 !== (FF & SF),
              bound: 0 !== (FF & VF),
              inPlay: 0 !== (FF & tF)
            }), CF += JF
          }
        }
      }
      return DF
    }
  },
  38730: FF => {
    FF.exports = function(FF, cF, IF, KF) {
      var sF = self || window;
      try {
        try {
          var AF;
          try {
            AF = new sF.Blob([FF])
          } catch (oF) {
            (AF = new(sF.BlobBuilder || sF.WebKitBlobBuilder || sF.MozBlobBuilder || sF.MSBlobBuilder)).append(FF), AF = AF.getBlob()
          }
          var uF = sF.URL || sF.webkitURL,
            iF = uF.createObjectURL(AF),
            bF = new sF[cF](iF, IF);
          return uF.revokeObjectURL(iF), bF
        } catch (oF) {
          return new sF[cF]("data:application/javascript,".concat(encodeURIComponent(FF)), IF)
        }
      } catch (oF) {
        if (!KF) throw Error("Inline worker is not supported");
        return new sF[cF](KF, IF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);