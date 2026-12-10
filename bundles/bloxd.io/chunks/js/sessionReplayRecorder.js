export const id = 70;
export const ids = [70];
export const modules = {
  44217: (NN, nN, eN) => {
    function tN() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function ON(NN) {
      return NN instanceof Uint8Array && (!tN() || !Buffer.isBuffer(NN))
    }

    function VN(NN) {
      return NN instanceof ArrayBuffer
    }

    function uN(NN) {
      return !!tN() && Buffer.isBuffer(NN)
    }
    var KN = eN(44219).e,
      HN = eN(44228).b,
      FN = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    nN.b = function(NN) {
      if (!ON(NN) && !VN(NN) && !uN(NN)) throw new TypeError(FN);
      var nN = !1,
        eN = !1;
      ON(NN) ? nN = !0 : VN(NN) && (eN = !0, NN = new Uint8Array(NN));
      var tN, KN, fN, rN = new HN(NN),
        dN = rN.maxCompressedLength();
      if (nN ? (tN = new Uint8Array(dN), fN = rN.compressToBuffer(tN)) : eN ? (tN = new ArrayBuffer(dN), KN = new Uint8Array(tN), fN = rN.compressToBuffer(KN)) : (tN = Buffer.alloc(dN), fN = rN.compressToBuffer(tN)), !tN.slice) {
        var LN = new Uint8Array(Array.prototype.slice.call(tN, 0, fN));
        if (nN) return LN;
        if (eN) return LN.buffer;
        throw new Error("Not implemented")
      }
      return tN.slice(0, fN)
    }
  },
  44228: (NN, nN) => {
    var eN = new Array(15);

    function tN(NN, nN) {
      return 506832829 * NN >>> nN
    }

    function ON(NN, nN) {
      return NN[nN] + (NN[nN + 1] << 8) + (NN[nN + 2] << 16) + (NN[nN + 3] << 24)
    }

    function VN(NN, nN, eN) {
      return NN[nN] === NN[eN] && NN[nN + 1] === NN[eN + 1] && NN[nN + 2] === NN[eN + 2] && NN[nN + 3] === NN[eN + 3]
    }

    function uN(NN, nN, eN, tN, ON) {
      return eN <= 60 ? (tN[ON] = eN - 1 << 2, ON += 1) : eN < 256 ? (tN[ON] = 240, tN[ON + 1] = eN - 1, ON += 2) : (tN[ON] = 244, tN[ON + 1] = eN - 1 & 255, tN[ON + 2] = eN - 1 >>> 8, ON += 3),
        function(NN, nN, eN, tN, ON) {
          var VN;
          for (VN = 0; VN < ON; VN++) eN[tN + VN] = NN[nN + VN]
        }(NN, nN, tN, ON, eN), ON + eN
    }

    function KN(NN, nN, eN, tN) {
      return tN < 12 && eN < 2048 ? (NN[nN] = 1 + (tN - 4 << 2) + (eN >>> 8 << 5), NN[nN + 1] = 255 & eN, nN + 2) : (NN[nN] = 2 + (tN - 1 << 2), NN[nN + 1] = 255 & eN, NN[nN + 2] = eN >>> 8, nN + 3)
    }

    function HN(NN, nN, eN, tN) {
      for (; tN >= 68;) nN = KN(NN, nN, eN, 64), tN -= 64;
      return tN > 64 && (nN = KN(NN, nN, eN, 60), tN -= 60), KN(NN, nN, eN, tN)
    }

    function FN(NN, nN, KN, FN, fN) {
      for (var rN = 1; 1 << rN <= KN && rN <= 14;) rN += 1;
      var dN = 32 - (rN -= 1);
      "undefined" === typeof eN[rN] && (eN[rN] = new Uint16Array(1 << rN));
      var LN, BN = eN[rN];
      for (LN = 0; LN < BN.length; LN++) BN[LN] = 0;
      var jN, TN, hN, RN, XN, YN, gN, JN, iN, wN, ZN = nN + KN,
        bN = nN,
        GN = nN,
        sN = !0;
      if (KN >= 15)
        for (jN = ZN - 15, hN = tN(ON(NN, nN += 1), dN); sN;) {
          YN = 32, RN = nN;
          do {
            if (TN = hN, gN = YN >>> 5, YN += 1, RN = (nN = RN) + gN, nN > jN) {
              sN = !1;
              break
            }
            hN = tN(ON(NN, RN), dN), XN = bN + BN[TN], BN[TN] = nN - bN
          } while (!VN(NN, nN, XN));
          if (!sN) break;
          fN = uN(NN, GN, nN - GN, FN, fN);
          do {
            for (JN = nN, iN = 4; nN + iN < ZN && NN[nN + iN] === NN[XN + iN];) iN += 1;
            if (nN += iN, fN = HN(FN, fN, JN - XN, iN), GN = nN, nN >= jN) {
              sN = !1;
              break
            }
            BN[tN(ON(NN, nN - 1), dN)] = nN - 1 - bN, XN = bN + BN[wN = tN(ON(NN, nN), dN)], BN[wN] = nN - bN
          } while (VN(NN, nN, XN));
          if (!sN) break;
          hN = tN(ON(NN, nN += 1), dN)
        }
      return GN < ZN && (fN = uN(NN, GN, ZN - GN, FN, fN)), fN
    }

    function fN(NN) {
      this.array = NN
    }
    fN.prototype.maxCompressedLength = function() {
      var NN = this.array.length;
      return 32 + NN + Math.floor(NN / 6)
    }, fN.prototype.compressToBuffer = function(NN) {
      var nN, eN = this.array,
        tN = eN.length,
        ON = 0,
        VN = 0;
      for (VN = function(NN, nN, eN) {
          do {
            nN[eN] = 127 & NN, (NN >>>= 7) > 0 && (nN[eN] += 128), eN += 1
          } while (NN > 0);
          return eN
        }(tN, NN, VN); ON < tN;) VN = FN(eN, ON, nN = Math.min(tN - ON, 65536), NN, VN), ON += nN;
      return VN
    }, nN.b = fN
  },
  44219: (NN, nN) => {
    var eN = [0, 255, 65535, 16777215, 4294967295];

    function tN(NN, nN, eN, tN, ON) {
      var VN;
      for (VN = 0; VN < ON; VN++) eN[tN + VN] = NN[nN + VN]
    }

    function ON(NN, nN, eN, tN) {
      var ON;
      for (ON = 0; ON < tN; ON++) NN[nN + ON] = NN[nN - eN + ON]
    }

    function VN(NN) {
      this.array = NN, this.pos = 0
    }
    VN.prototype.readUncompressedLength = function() {
      for (var NN, nN, eN = 0, tN = 0; tN < 32 && this.pos < this.array.length;) {
        if (NN = this.array[this.pos], this.pos += 1, (nN = 127 & NN) << tN >>> tN !== nN) return -1;
        if (eN |= nN << tN, NN < 128) return eN;
        tN += 7
      }
      return -1
    }, VN.prototype.uncompressToBuffer = function(NN) {
      for (var nN, VN, uN, KN, HN = this.array, FN = HN.length, fN = this.pos, rN = 0; fN < HN.length;)
        if (nN = HN[fN], fN += 1, 0 === (3 & nN)) {
          if ((VN = 1 + (nN >>> 2)) > 60) {
            if (fN + 3 >= FN) return !1;
            uN = VN - 60, VN = 1 + ((VN = HN[fN] + (HN[fN + 1] << 8) + (HN[fN + 2] << 16) + (HN[fN + 3] << 24)) & eN[uN]), fN += uN
          }
          if (fN + VN > FN) return !1;
          tN(HN, fN, NN, rN, VN), fN += VN, rN += VN
        } else {
          switch (3 & nN) {
            case 1:
              VN = 4 + (nN >>> 2 & 7), KN = HN[fN] + (nN >>> 5 << 8), fN += 1;
              break;
            case 2:
              if (fN + 1 >= FN) return !1;
              VN = 1 + (nN >>> 2), KN = HN[fN] + (HN[fN + 1] << 8), fN += 2;
              break;
            case 3:
              if (fN + 3 >= FN) return !1;
              VN = 1 + (nN >>> 2), KN = HN[fN] + (HN[fN + 1] << 8) + (HN[fN + 2] << 16) + (HN[fN + 3] << 24), fN += 4
          }
          if (0 === KN || KN > rN) return !1;
          ON(NN, rN, KN, VN), rN += VN
        } return !0
    }, nN.e = VN
  },
  44209: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      SessionReplayRecorder: () => ue
    });
    const tN = {
        maxFps: 10,
        bitrate: 89e4,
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
      ON = {
        ...tN,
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
      VN = {
        desktop: tN,
        mobile: {
          ...ON,
          maxFps: 5
        },
        tablet: ON
      };
    var uN = eN(5211),
      KN = eN(5244),
      HN = eN(27),
      FN = eN(37403);
    const fN = [2, 4, 9, 3],
      rN = uN.d,
      dN = [rN.MouseInteraction, rN.MouseMove, rN.TouchMove],
      LN = [rN.MouseMove, rN.MouseInteraction, rN.Scroll, rN.ViewportResize, rN.Input, rN.TouchMove, rN.MediaInteraction, rN.Drag],
      BN = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function jN(NN) {
      if ("object" !== typeof NN || null === NN || Array.isArray(NN)) return !1;
      const nN = NN.timestamp;
      return "number" === typeof nN && nN > 0 && nN <= 864e13
    }

    function TN(NN) {
      var nN;
      return NN.type === uN.b.IncrementalSnapshot ? null === (nN = NN.data) || void 0 === nN ? void 0 : nN.source : void 0
    }
    class hN {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(NN) {
        this.eventCount++;
        const nN = TN(NN);
        this.timestamps.push(NN.timestamp), this.active.push(function(NN) {
          var nN;
          return LN.includes(TN(NN)) || NN.type === uN.b.Custom && (null === (nN = NN.data) || void 0 === nN ? void 0 : nN.tag) === uN.m.active
        }(NN));
        const eN = function(NN) {
          var nN;
          const eN = NN.data;
          if (NN.type === uN.b.Custom && "$json_ld" === (null === eN || void 0 === eN ? void 0 : eN.tag)) return;
          const tN = "string" === typeof(null === eN || void 0 === eN ? void 0 : eN.href) ? eN.href.trim() : void 0,
            ON = "string" === typeof(null === eN || void 0 === eN || null === (nN = eN.payload) || void 0 === nN ? void 0 : nN.href) ? eN.payload.href.trim() : void 0;
          return tN || ON || void 0
        }(NN);
        eN && this.addUrl(eN), nN === rN.MouseInteraction && fN.includes(NN.data.type) && this.clickCount++, nN === rN.Input && this.keypressCount++, dN.includes(nN) && this.mouseActivityCount++;
        const tN = NN.data;
        if (NN.type === uN.b.Plugin && "rrweb/console@1" === (null === tN || void 0 === tN ? void 0 : tN.plugin)) {
          var ON;
          const NN = BN.get(null === (ON = tN.payload) || void 0 === ON ? void 0 : ON.level);
          "warn" === NN ? this.consoleWarnCount++ : "error" === NN ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(NN) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: NN,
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
      addUrl(NN) {
        const nN = NN.slice(0, FN.n);
        this.firstUrl ??= nN, this.urls.size < FN.j && !this.urls.has(nN) && this.urlsLength + nN.length <= FN.i && (this.urls.add(nN), this.urlsLength += nN.length)
      }
      activeMs() {
        var NN;
        const nN = this.timestamps.map(((NN, nN) => nN)).sort(((NN, nN) => this.timestamps[NN] - this.timestamps[nN]));
        let eN = 0,
          tN = null,
          ON = 0;
        for (const uN of nN) {
          const NN = this.timestamps[uN],
            nN = this.active[uN],
            KN = !tN || nN && !tN.isActive || tN.isActive && ON + 5e3 < NN;
          var VN;
          if (ON = nN ? NN : ON, KN) null !== (VN = tN) && void 0 !== VN && VN.isActive && (eN += Math.max(1, tN.end - tN.start)), tN = {
            start: NN,
            end: NN,
            isActive: nN
          };
          else tN.end = NN
        }
        return null !== (NN = tN) && void 0 !== NN && NN.isActive && (eN += Math.max(1, tN.end - tN.start)), Math.floor(eN)
      }
    }
    const RN = FN.h / 3;
    class XN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = NN, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new hN, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get yr() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(NN) {
        const nN = NN.events.filter(jN),
          eN = nN.map((nN => JSON.stringify([NN.windowId, nN]) + "\n"));
        if (0 === eN.length) return [];
        const tN = [],
          ON = eN.reduce(((NN, nN) => NN + nN.length), 0);
        !this.yr && this.chars + ON > this.chunkChars && tN.push(this.finish());
        let VN = !1;
        return nN.forEach(((NN, nN) => {
          const ON = eN[nN];
          !this.yr && this.chars + ON.length > this.chunkChars && (tN.push(this.finish()), VN = !1), VN || (this.counter.addMessage(), VN = !0), this.counter.addEvent(NN), this.lines.push(ON), this.chars += ON.length, this.startMs = Math.min(this.startMs, NN.timestamp), this.endMs = Math.max(this.endMs, NN.timestamp), this.holdsSnapshot ||= NN.type === uN.b.FullSnapshot || NN.type === uN.b.Meta
        })), tN.filter((NN => null !== NN))
      }
      finish() {
        if (this.yr) return null;
        const {
          startMs: NN,
          endMs: nN,
          counter: eN,
          holdsSnapshot: tN,
          chunkIndex: ON,
          tailedChars: VN
        } = this, uN = {
          text: this.lines.join(""),
          startMs: NN,
          endMs: nN,
          counter: eN,
          holdsSnapshot: tN,
          chunkIndex: ON,
          tailedChars: VN
        };
        return this.reset(), uN
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > RN) return null;
        const NN = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, NN
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new hN, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function YN(NN) {
      let {
        text: nN
      } = NN;
      return nN.length <= RN
    }

    function gN(NN) {
      const {
        text: nN,
        startMs: eN,
        endMs: tN,
        counter: ON,
        chunkIndex: VN,
        tailedChars: uN
      } = NN;
      return uN !== nN.length && YN(NN) ? {
        chunkIndex: VN,
        fromChar: uN,
        text: nN.slice(uN),
        startMs: eN,
        endMs: tN,
        summary: ON.finish(0)
      } : null
    }

    function JN(NN, nN) {
      let {
        startMs: eN,
        endMs: tN,
        counter: ON,
        holdsSnapshot: VN
      } = NN, {
        bytes: uN,
        inflatedBytes: KN
      } = nN;
      return uN.byteLength > FN.d || KN > FN.h ? (console.warn(`Session replay: dropped a ${KN}-byte page recording chunk, over the size limits`), null) : {
        bytes: uN,
        startMs: eN,
        endMs: tN,
        summary: ON.finish(KN),
        holdsSnapshot: VN
      }
    }
    var iN = eN(44212);
    class wN {
      constructor(NN, nN, eN, tN, ON) {
        this.uploader = NN, this.timing = nN, this.journal = eN, this.packer = tN, this.exit = ON, this.writer = new XN, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(NN) {
        this.pack(this.writer.add(NN)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const nN = this.journal;
        null === nN || null !== this.tailTimer || this.writer.yr || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const NN = this.writer.takeTail();
          null !== NN && nN.domTail(NN)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const NN = this.writer.finish();
        this.pack(null === NN ? [] : [NN])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.yr) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const NN = this.packing[this.packing.length - 1];
        return void 0 !== NN ? new Promise((nN => {
          const eN = NN.onQueued;
          NN.onQueued = () => {
            null === eN || void 0 === eN || eN(), nN()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(NN) {
        const nN = NN.filter((NN => {
            const nN = function(NN) {
              let {
                text: nN
              } = NN;
              return nN.length <= FN.h || (console.warn(`Session replay: dropped a page recording chunk of ${nN.length} characters, over the size limits`), !1)
            }(NN);
            var eN;
            nN || (null === (eN = this.journal) || void 0 === eN || eN.domTailDropped(NN.chunkIndex));
            return nN
          })),
          eN = this.journalWorks() && nN.every((NN => YN(NN))) && this.packing.every((NN => NN.journalled));
        if (this.timing.packsNow(eN)) {
          for (const NN of nN) this.packing.push({
            text: NN,
            packed: null,
            journalled: this.tailHolds(NN)
          });
          for (const NN of [...this.packing]) this.packHere(NN);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const tN of nN) {
          const NN = null === this.journal ? null : gN(tN);
          null !== NN && this.journal.domTail(NN);
          const nN = {
            text: tN,
            packed: null,
            journalled: this.tailHolds(tN)
          };
          this.packing.push(nN), this.packer.pack(tN.text).then((NN => {
            nN.packed = NN, this.queuePacked()
          }), (() => {
            this.packHere(nN), this.queuePacked()
          }))
        }
      }
      packHere(NN) {
        const nN = this.packing.indexOf(NN);
        if (!(nN < 0)) try {
          NN.packed ??= (0, iN.d)(NN.text.text)
        } catch (ON) {
          var eN, tN;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", ON), this.packing.splice(nN, 1), null === (eN = this.journal) || void 0 === eN || eN.domTailDropped(NN.text.chunkIndex), null === (tN = NN.onQueued) || void 0 === tN || tN.call(NN)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(NN) {
        return this.journalWorks() && YN(NN)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: NN,
            packed: nN,
            onQueued: eN
          } = this.packing.shift();
          this.enqueue(NN.chunkIndex, JN(NN, nN)), null === eN || void 0 === eN || eN()
        }
      }
      enqueue(NN, nN) {
        var eN, tN;
        if (null === nN) return void(null === (tN = this.journal) || void 0 === tN || tN.domTailDropped(NN));
        const {
          startMs: ON,
          endMs: VN,
          summary: uN,
          holdsSnapshot: KN
        } = nN, HN = nN.bytes.buffer, FN = {
          startMs: ON,
          endMs: VN,
          byteLength: HN.byteLength,
          summary: uN
        }, fN = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: HN,
          meta: {
            type: "dom",
            chunk: FN
          },
          dropLast: KN
        };
        if (null !== (eN = this.exit) && void 0 !== eN && eN.takes(HN.byteLength)) return void this.exit.send(fN, NN);
        const rN = this.uploader.enqueue(fN);
        var dN, LN;
        null === rN ? null === (dN = this.journal) || void 0 === dN || dN.domTailDropped(NN) : null === (LN = this.journal) || void 0 === LN || LN.domQueued(rN, HN, FN, NN)
      }
    }
    var ZN = eN(44232),
      bN = eN(44245),
      GN = eN(5676),
      sN = eN(44236),
      cN = eN(8989),
      oN = eN(44238),
      yN = eN(44252),
      CN = eN(44257),
      MN = eN(44263);

    function DN() {
      return (0, oN.c)().manifestUrl
    }
    const pN = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class vN {
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = nN, this.sendEnabled = eN, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...pN,
          ...tN
        };
        const ON = Math.round((0, sN.c)());
        this.manifest = {
          recordingId: NN,
          startedAtMs: ON,
          endedAtMs: ON,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(NN, nN, eN) {
        const tN = {
            sequence: NN,
            ...nN,
            startMs: Math.round(nN.startMs),
            endMs: Math.round(nN.endMs),
            ...null === eN ? {} : {
              parts: eN
            }
          },
          ON = this.manifest.videoSegments.findIndex((nN => nN.sequence === NN)); - 1 === ON ? this.manifest.videoSegments.push(tN) : this.manifest.videoSegments[ON] = tN, this.sendSoon()
      }
      setStill(NN, nN) {
        var eN, tN;
        NN > (null !== (eN = null === (tN = this.manifest.still) || void 0 === tN ? void 0 : tN.atMs) && void 0 !== eN ? eN : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(NN),
          sequence: nN
        }, this.sendSoon())
      }
      addTelemetrySegment(NN, nN, eN) {
        this.manifest.telemetrySegments.push({
          sequence: NN,
          startMs: Math.round(nN),
          endMs: Math.round(eN)
        }), this.sendSoon()
      }
      addDomSegment(NN) {
        this.pendingDom.add(NN), this.sendSoon(2e3)
      }
      addCreatorGrant(NN, nN) {
        this.creatorGrants.set(NN, nN)
      }
      gameJoined(NN) {
        this.gameLeft(), this.manifest.games.push({
          ...NN,
          joinedAtMs: Math.round((0, sN.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(NN) {
        const nN = this.manifest.games.at(-1);
        return !(!nN || (null === NN ? null !== nN.leftAtMs : nN.gameNameWithVariation !== NN)) && (nN.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(NN) {
        const nN = this.manifest.games.at(-1);
        nN && null === nN.leftAtMs && (nN[NN] = !0)
      }
      updateCurrentStay(NN) {
        var nN, eN, tN;
        const ON = this.manifest.games.at(-1);
        if (!ON || null !== ON.leftAtMs) return !1;
        const VN = (0, cN.j)(ON.furthestStep, NN.furthestStep),
          uN = Math.max(null !== (nN = ON.unboundKeyPresses) && void 0 !== nN ? nN : 0, null !== (eN = NN.unboundKeyPresses) && void 0 !== eN ? eN : 0);
        return (VN !== ON.furthestStep || uN !== (null !== (tN = ON.unboundKeyPresses) && void 0 !== tN ? tN : 0)) && (void 0 !== VN && (ON.furthestStep = VN), uN > 0 && (ON.unboundKeyPresses = uN), !0)
      }
      gameLeft() {
        const NN = this.manifest.games.at(-1);
        NN && null === NN.leftAtMs && (NN.leftAtMs = Math.round((0, sN.c)()))
      }
      sendSoon() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(NN, (() => []))
      }
      sendShortly(NN) {
        this.schedule(1e3, NN)
      }
      send() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var nN;
        if (this.sending) return void(this.queuedSend = IN(null !== (nN = this.queuedSend) && void 0 !== nN ? nN : [], NN));
        const eN = this.prepareSend(NN);
        null !== eN && (this.sending = !0, this.postInTurn(eN).then((NN => {
          this.sending = !1, this.retries = "retryLater" === NN ? this.retries + 1 : 0;
          const nN = this.queuedSend;
          null !== nN ? (this.queuedSend = null, this.send(nN)) : "retryLater" === NN && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: eN
          }
          of null !== (nN = this.prepareSend(NN)) && void 0 !== nN ? nN : []) {
          var nN;
          yN.f.sendBeacon(DN(), JSON.stringify(eN)) || (0, CN.c)(DN(), eN)
        }
      }
      async postInTurn(NN) {
        for (const {
            request: nN,
            items: eN
          }
          of NN) {
          const NN = await (0, CN.c)(DN(), nN);
          if ("retryLater" === NN) return NN;
          for (const nN of eN) nN.ack("uploaded" === NN);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(NN, nN) {
        const eN = Date.now() + NN;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= eN) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const tN = setTimeout((() => {
          this.send(nN())
        }), NN);
        this.sendTimer = {
          timer: tN,
          dueMs: eN
        }
      }
      prepareSend(NN) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, sN.c)());
        const nN = this.pendingItems(NN);
        return this.options.onSend({
          ...this.manifest,
          games: nN.flatMap((NN => "games" === NN.list ? [NN.value] : []))
        }), (0, MN.e)(this.requestBase(this.manifest.endedAtMs), nN)
      }
      requestBase(NN) {
        const {
          recordingId: nN,
          startedAtMs: eN,
          still: tN
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: nN,
            startedAtMs: eN,
            endedAtMs: NN,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === tN ? {} : {
              still: tN
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(NN) {
        const nN = [];
        for (const tN of this.creatorGrants.values()) this.ackedGrants.has(tN) || nN.push({
          list: "creatorGrants",
          value: tN,
          ack: () => {
            this.ackedGrants.add(tN)
          }
        });
        for (const tN of this.manifest.games) {
          const NN = JSON.stringify(tN);
          this.ackedGames.get(tN) !== NN && nN.push({
            list: "games",
            value: {
              ...tN
            },
            ack: () => {
              this.ackedGames.set(tN, NN)
            }
          })
        }
        for (const tN of this.manifest.videoSegments) this.ackedVideo.get(tN.sequence) !== tN && nN.push({
          list: "videoSegments",
          value: tN,
          ack: NN => {
            this.ackedVideo.set(tN.sequence, tN), NN && this.options.onListed({
              list: "videoSegments",
              value: tN
            })
          }
        });
        const eN = new Set;
        for (const tN of this.manifest.telemetrySegments) eN.add(tN.sequence), this.ackedTelemetry.has(tN) || nN.push({
          list: "telemetrySegments",
          value: tN,
          ack: NN => {
            this.ackedTelemetry.add(tN), NN && this.options.onListed({
              list: "telemetrySegments",
              value: tN
            })
          }
        });
        for (const tN of this.pendingDom) nN.push({
          list: "domSegments",
          value: tN,
          ack: NN => {
            this.pendingDom.delete(tN), NN && this.options.onListed({
              list: "domSegments",
              value: tN
            })
          }
        });
        for (const tN of IN([], NN)) eN.has(tN.sequence) || nN.push({
          list: "telemetrySegments",
          value: tN,
          ack: () => {}
        });
        return nN
      }
    }

    function IN(NN, nN) {
      const eN = [...NN];
      for (const tN of nN) eN.some((NN => NN.sequence === tN.sequence)) || eN.push({
        sequence: tN.sequence,
        startMs: Math.round(tN.startMs),
        endMs: Math.round(tN.endMs)
      });
      return eN
    }
    class SN {
      constructor(NN, nN, eN, tN) {
        this.manifest = NN, this.uploader = nN, this.journal = eN, this.leaving = tN
      }
      takes(NN) {
        return this.leaving() && NN <= bN.b
      }
      send(NN, nN) {
        var eN;
        const tN = this.uploader.takeSequence("dom"),
          {
            chunk: ON
          } = NN.meta;
        null === (eN = this.journal) || void 0 === eN || eN.domQueued(tN, NN.bytes, ON, nN);
        const VN = this.manifest.requestBase(Math.max(Math.round((0, sN.c)()), ON.endMs)),
          uN = {
            ...VN,
            manifest: {
              ...VN.manifest,
              domSegments: [{
                sequence: tN,
                ...ON
              }]
            },
            domChunks: [(0, GN.g)(new Uint8Array(NN.bytes))]
          };
        (0, CN.c)(DN(), uN).then((nN => {
          var eN;
          "uploaded" === nN ? null === (eN = this.journal) || void 0 === eN || eN.domSettled(tN) : this.uploader.enqueue({
            ...NN,
            sequence: tN
          })
        }))
      }
    }
    var kN = eN(5533),
      UN = eN(125),
      QN = eN(133),
      lN = eN(40),
      xN = eN(6721);
    const aN = {
      logStats: !1
    };

    function PN(NN) {
      const nN = lN.h.getItem(NN);
      return "number" === typeof nN && Number.isFinite(nN) ? nN : null
    }

    function EN(NN, nN, eN, tN) {
      const ON = lN.h.getItem(NN);
      return ON === nN ? [(0, UN.getOperatingSystem)()] : ON === eN ? [] : tN
    }

    function mN(NN) {
      const nN = lN.h.getItem("replayGrab");
      return "stream" === nN ? [(0, kN.b)()] : "videoFrame" === nN || "bitmap" === nN ? [] : NN
    }
    var WN = eN(37396),
      zN = eN(1459),
      qN = eN(44269),
      AN = eN(44278);

    function Nn(NN) {
      return `replayJoiner/${NN}`
    }
    class nn {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yN.f;
        this.baseUrl = NN, this.keepalive = nN
      }
      postPart(NN, nN) {
        const eN = (0, qN.i)(NN, nN),
          tN = WN.q + (0, WN.v)(eN.size);
        return this.post(WN.h, eN, eN.size, tN, NN.sequence)
      }
      finish(NN) {
        const nN = JSON.stringify(NN);
        return this.post(WN.b, nN, (0, yN.i)(nN), 2 * WN.q, NN.sequence)
      }
      release(NN) {
        return !this.keepalive.isInFlight(Nn(NN.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${WN.m}`, JSON.stringify(NN))
      }
      async post(NN, nN, eN, tN, ON) {
        const VN = `${this.baseUrl}${NN}`,
          uN = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: nN,
            signal: (0, zN.x)(tN)
          },
          KN = eN <= yN.d ? await this.keepalive.fetch(VN, uN, eN, Nn(ON)) : await fetch(VN, uN);
        if (!KN.ok) throw new AN.b(`Part joiner ${NN} failed with ${KN.status}`, KN.status);
        return await KN.json()
      }
    }

    function en(NN) {
      return {
        releaseUrl: `${NN.url}${WN.m}`,
        token: NN.token,
        relay: {
          url: `${NN.url}${WN.j}`,
          maxBytes: WN.e
        }
      }
    }
    var tn = eN(6729);

    function On(NN) {
      return {
        ...NN,
        videoSegments: [],
        telemetrySegments: [],
        games: NN.games.map((NN => ({
          ...NN
        })))
      }
    }
    class Vn {
      constructor(NN, nN, eN, tN) {
        var ON;
        this.journal = NN, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: nN.recordingId,
          uploadToken: nN.uploadToken,
          expiresAtMs: nN.expiresAtMs,
          nextVideoSequence: 0,
          manifest: On(eN),
          endpoints: tN,
          lateUploadUntilMs: nN.expiresAtMs + bN.f,
          ...void 0 === nN.partJoiner ? {} : {
            partJoiner: en(nN.partJoiner)
          }
        }, null === (ON = navigator.locks) || void 0 === ON || ON.request((0, tn.r)(nN.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(NN) {
        this.record.manifest = On(NN), this.putRecording()
      }
      videoQueued(NN, nN) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, nN + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), NN, nN)
      }
      videoPartLanded(NN, nN, eN) {
        this.landedVideo.set(NN, {
          segmentId: NN,
          ...nN
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: NN,
          ...nN
        }, eN)
      }
      telemetryQueued(NN, nN, eN, tN) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: NN,
          startMs: eN,
          endMs: tN,
          bytes: nN
        })
      }
      videoUploaded(NN) {
        this.journal.removeVideoChunks(this.record.recordingId, NN)
      }
      videoSettled(NN) {
        this.landedVideo.delete(NN), this.journal.removeVideo(this.record.recordingId, NN)
      }
      telemetryLanded(NN, nN, eN, tN) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: NN,
          startMs: eN,
          endMs: tN,
          bytes: nN,
          landed: !0
        })
      }
      telemetrySettled(NN) {
        this.journal.removeTelemetry(this.record.recordingId, NN)
      }
      domQueued(NN, nN, eN, tN) {
        var ON;
        this.record.nextDomSequence = Math.max(null !== (ON = this.record.nextDomSequence) && void 0 !== ON ? ON : 0, NN + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: NN,
          chunk: eN,
          bytes: nN
        }, tN)
      }
      domTail(NN) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...NN
        })
      }
      domTailDropped(NN) {
        this.journal.removeDomTail(this.record.recordingId, NN)
      }
      domLanded(NN, nN) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: NN,
          chunk: nN,
          bytes: null
        })
      }
      domSettled(NN) {
        this.journal.removeDom(this.record.recordingId, NN)
      }
      timelineQueued(NN) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: NN.uuid,
          event: NN
        })
      }
      timelineSettled(NN) {
        this.journal.removeTimeline(this.record.recordingId, NN)
      }
      setMarker() {
        lN.h.setItem(tn.m, !0)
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
    class un {
      constructor(NN) {
        this.deps = NN, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(NN) {
        document.addEventListener("visibilitychange", (() => {
          const NN = document.hidden;
          this.deps.writeEvent(NN ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: NN
          }), NN ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: NN
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: NN
        }), window.addEventListener("pagehide", (NN => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), NN.persisted || this.deps.releaseJoined()
        }), {
          signal: NN
        })
      }
      flushTelemetryOnExit() {
        const NN = performance.now();
        NN - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = NN)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((NN => {
          let {
            sequence: nN,
            meta: eN
          } = NN;
          return "telemetry" === eN.type ? [{
            sequence: nN,
            startMs: eN.startMs,
            endMs: eN.endMs
          }] : []
        }))
      }
    }
    var Kn = eN(39628),
      Hn = eN.n(Kn);

    function Fn() {
      return Hn()('/*! For license information please see sessionReplayVideo.worker.dff96533.worker.js.LICENSE.txt */\n(()=>{var NN={13:()=>{}},nN={};function eN(tN){var ON=nN[tN];if(void 0!==ON)return ON.exports;var VN=nN[tN]={exports:{}};return NN[tN](VN,VN.exports,eN),VN.exports}(()=>{var NN,nN=Object.getPrototypeOf?NN=>Object.getPrototypeOf(NN):NN=>NN.__proto__;eN.t=function(tN,ON){if(1&ON&&(tN=this(tN)),8&ON)return tN;if("object"===typeof tN&&tN){if(4&ON&&tN.__esModule)return tN;if(16&ON&&"function"===typeof tN.then)return tN}var VN=Object.create(null);eN.r(VN);var uN={};NN=NN||[null,nN({}),nN([]),nN(nN)];for(var KN=2&ON&&tN;"object"==typeof KN&&!~NN.indexOf(KN);KN=nN(KN))Object.getOwnPropertyNames(KN).forEach((NN=>uN[NN]=()=>tN[NN]));return uN.default=()=>tN,eN.d(VN,uN),VN}})(),eN.d=(NN,nN)=>{for(var tN in nN)eN.o(nN,tN)&&!eN.o(NN,tN)&&Object.defineProperty(NN,tN,{enumerable:!0,get:nN[tN]})},eN.o=(NN,nN)=>Object.prototype.hasOwnProperty.call(NN,nN),eN.r=NN=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(NN,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(NN,"__esModule",{value:!0})};const tN="bloxdSessionReplayTails";const ON=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function VN(NN){return new Promise(((nN,eN)=>{NN.onsuccess=()=>{nN(NN.result)},NN.onerror=()=>{eN(NN.error)}}))}function uN(NN){return new Promise(((nN,eN)=>{NN.oncomplete=()=>{nN()},NN.onerror=()=>{eN(NN.error)},NN.onabort=()=>{var nN;eN(null!==(nN=NN.error)&&void 0!==nN?nN:new Error("IndexedDB transaction aborted"))}}))}function KN(NN){return IDBKeyRange.bound([NN],[NN,[]])}function HN(NN,nN){return IDBKeyRange.bound([NN,nN],[NN,nN,[]])}class FN{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(NN){this.write(["recordings"],(nN=>{nN.objectStore("recordings").put(NN)}))}putVideoSequence(NN,nN,eN){this.write(["recordings","videoSequences"],(tN=>{tN.objectStore("recordings").put(NN),tN.objectStore("videoSequences").put({recordingId:NN.recordingId,segmentId:nN,sequence:eN})}))}appendVideo(NN,nN){this.write(["videoHeaders","videoChunks"],(eN=>{eN.objectStore("videoHeaders").put(NN);const tN=eN.objectStore("videoChunks");for(const NN of nN)tN.put(NN)}))}putVideoProgress(NN,nN){this.write(["videoProgress","videoChunks"],(eN=>{if(eN.objectStore("videoProgress").put(NN),nN>0){const{recordingId:tN,segmentId:ON}=NN;eN.objectStore("videoChunks").delete(IDBKeyRange.bound([tN,ON,0],[tN,ON,nN],!1,!0))}}))}removeVideoChunks(NN,nN){this.write(["videoChunks"],(eN=>{eN.objectStore("videoChunks").delete(HN(NN,nN))}))}removeVideo(NN,nN){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(eN=>{eN.objectStore("videoHeaders").delete([NN,nN]),eN.objectStore("videoChunks").delete(HN(NN,nN)),eN.objectStore("videoSequences").delete([NN,nN]),eN.objectStore("videoProgress").delete([NN,nN])}))}putTelemetry(NN){this.write(["telemetry"],(nN=>{nN.objectStore("telemetry").put(NN)}))}removeTelemetry(NN,nN){this.write(["telemetry"],(eN=>{eN.objectStore("telemetry").delete([NN,nN])}))}putDom(NN){this.write(["dom"],(nN=>{nN.objectStore("dom").put(NN)}))}queueDom(NN,nN,eN){this.write(["recordings","dom","domTail"],(tN=>{tN.objectStore("recordings").put(NN),tN.objectStore("dom").put(nN),tN.objectStore("domTail").delete(HN(nN.recordingId,eN))}),(tN=>{console.warn(`Session replay couldn\'t journal page recording chunk ${nN.sequence}; a closing tab may lose it.`,tN),this.write(["recordings","domTail"],(tN=>{tN.objectStore("recordings").put(NN),tN.objectStore("domTail").delete(HN(nN.recordingId,eN))}))}))}putDomTail(NN){this.tailRecordings.add(NN.recordingId),this.write(["domTail"],(nN=>{nN.objectStore("domTail").put(NN)}))}removeDomTail(NN,nN){this.write(["domTail"],(eN=>{eN.objectStore("domTail").delete(HN(NN,nN))}))}removeDom(NN,nN){this.write(["dom"],(eN=>{eN.objectStore("dom").delete([NN,nN])}))}putTimeline(NN){this.write(["timeline"],(nN=>{nN.objectStore("timeline").put(NN)}))}removeTimeline(NN,nN){0!==nN.length&&this.write(["timeline"],(eN=>{const tN=eN.objectStore("timeline");for(const ON of nN)tN.delete([NN,ON])}))}async listRecordings(){const NN=await this.open();return await VN(NN.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(NN){const nN=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),eN=KN(NN.recordingId),tN=NN=>VN(nN.objectStore(NN).getAll(eN)),[ON,uN,HN,FN,fN,rN,dN,LN]=await Promise.all([tN("videoHeaders"),tN("videoChunks"),tN("videoSequences"),tN("videoProgress"),tN("telemetry"),tN("dom"),tN("domTail"),tN("timeline")]);return{recording:NN,telemetry:fN,dom:rN,domTails:dN,timeline:LN,video:ON.map((NN=>{var nN,eN,tN;return{header:NN,sequence:null!==(nN=null===(eN=HN.find((nN=>nN.segmentId===NN.segmentId)))||void 0===eN?void 0:eN.sequence)&&void 0!==nN?nN:null,progress:null!==(tN=FN.find((nN=>nN.segmentId===NN.segmentId)))&&void 0!==tN?tN:null,chunks:uN.filter((nN=>nN.segmentId===NN.segmentId))}}))}}async deleteRecording(NN){const nN=(await this.open()).transaction([...ON],"readwrite");nN.objectStore("recordings").delete(NN);for(const eN of ON.slice(1))nN.objectStore(eN).delete(KN(NN));await uN(nN)}async forgetSent(NN,nN){const eN=(await this.open()).transaction([...ON],"readwrite"),{recordingId:tN}=NN;eN.objectStore("recordings").put(NN);for(const ON of nN.videoSegmentIds)eN.objectStore("videoHeaders").delete([tN,ON]),eN.objectStore("videoChunks").delete(HN(tN,ON)),eN.objectStore("videoSequences").delete([tN,ON]),eN.objectStore("videoProgress").delete([tN,ON]);for(const ON of nN.telemetrySequences)eN.objectStore("telemetry").delete([tN,ON]);for(const ON of nN.domSequences)eN.objectStore("dom").delete([tN,ON]);for(const ON of nN.domTailChunks)eN.objectStore("domTail").delete(HN(tN,ON));for(const ON of nN.timelineUuids)eN.objectStore("timeline").delete([tN,ON]);await uN(eN)}write(NN,nN){let eN=arguments.length>2&&void 0!==arguments[2]?arguments[2]:NN=>{this.fail(NN)};if(this.failed)return;const tN=tN=>{try{var ON;const VN=tN.transaction(NN,"readwrite");nN(VN),null===(ON=VN.commit)||void 0===ON||ON.call(VN),uN(VN).catch(eN)}catch(VN){eN(VN)}};null===this.db?this.open().then(tN,(NN=>{this.fail(NN)})):tN(this.db)}fail(NN){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",NN),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const NN=NN=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",NN)};try{const nN=this.db.transaction(["domTail"],"readwrite");for(const NN of this.tailRecordings)nN.objectStore("domTail").delete(KN(NN));uN(nN).catch(NN)}catch(nN){NN(nN)}}open(){return this.opening??=new Promise(((NN,nN)=>{const eN=indexedDB.open(tN,5);eN.onupgradeneeded=NN=>{const nN=eN.result;NN.oldVersion<1&&(nN.createObjectStore("recordings",{keyPath:"recordingId"}),nN.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),nN.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),nN.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),nN.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),NN.oldVersion<2&&nN.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),NN.oldVersion<3&&nN.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),NN.oldVersion<4&&nN.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),nN.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let ON=!1;eN.onblocked=()=>{ON=!0,nN(new Error("An older tab holds the upload journal at an earlier version"))},eN.onsuccess=()=>{ON?eN.result.close():(this.db=eN.result,this.db.onversionchange=()=>{var NN;this.dropTails(),null===(NN=this.db)||void 0===NN||NN.close(),this.db=null,this.opening=null},NN(eN.result))},eN.onerror=()=>{nN(eN.error)}})),this.opening}}const fN=.56,rN=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:fN},{fpsScale:.5,areaScale:fN},{fpsScale:1/3,areaScale:fN},{fpsScale:1/6,areaScale:fN},{fpsScale:0,areaScale:fN}];function dN(NN,nN){const{maxFps:eN,maxMacroblocks:tN}=NN;return{maxFps:Math.max(Math.min(2,eN),Math.round(eN*nN.fpsScale)),maxMacroblocks:Math.max(Math.min(510,tN),Math.floor(tN*nN.areaScale))}}class LN{constructor(){let NN=arguments.length>0&&void 0!==arguments[0]?arguments[0]:rN.length-1;this.lowestLevel=NN,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return rN[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(NN){this.firstSampleMs??=NN.nowMs;const nN=null!==NN.pingMs&&NN.pingMs>300,eN=NN.nowMs-this.firstSampleMs>=3e4;eN&&(null!==NN.gameFps&&NN.gameFps<24||nN)?this.gameStrugglingSinceMs??=NN.nowMs:this.gameStrugglingSinceMs=null,eN&&NN.encoderBackpressureDrops>0?this.backpressureSinceMs??=NN.nowMs:this.backpressureSinceMs=null;const tN=null!==this.backpressureSinceMs&&NN.nowMs-this.backpressureSinceMs>=3e3,ON=tN||null!==this.gameStrugglingSinceMs&&NN.nowMs-this.gameStrugglingSinceMs>=1e4,VN=this.steppedDownForGameFps?45:24,uN=0===NN.encoderBackpressureDrops&&!nN&&(null===NN.gameFps||NN.gameFps>=VN);return ON?(this.healthySinceMs=null,this.level<this.lowestLevel&&NN.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=NN.nowMs,this.lastChangeReason=tN?"encoderBackpressure":nN?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):uN&&0!==this.level?(this.healthySinceMs??=NN.nowMs,NN.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=NN.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function BN(NN,nN){return NN.width===nN.width&&NN.height===nN.height}function jN(NN){return Math.max(2,2*Math.floor(NN/2))}function TN(NN){return Math.ceil(NN.width/16)*Math.ceil(NN.height/16)}function hN(NN,nN,eN){const tN=NN.bitrate*TN(nN)/NN.maxMacroblocks;return eN*Math.min(NN.bitrate,Math.max(NN.minBitrate,tN/eN))}class RN{constructor(NN){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/NN}setMaxFps(NN){const nN=1e3/NN;this.nextDueMs+=nN-this.intervalMs,this.intervalMs=nN}shouldKeep(NN){return!(NN<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=NN-this.nextDueMs>this.intervalMs?NN+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const XN=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],YN=["variable","constant"],gN=["realtime","quality"],JN=["quality","realtime"];class iN{constructor(){this.canvas=null,this.context=null}scale(NN,nN){if(NN.displayWidth===nN.width&&NN.displayHeight===nN.height)return NN;return this.contextFor(nN).drawImage(NN,0,0,nN.width,nN.height),new VideoFrame(this.canvas,{timestamp:NN.timestamp,alpha:"discard"})}contextFor(NN){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(NN.width,NN.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===NN.width&&this.canvas.height===NN.height||(this.canvas.width=NN.width,this.canvas.height=NN.height),this.context}}const wN=[...[.7,.6,.5,.42,.35].map((NN=>({width:640,quality:NN}))),{width:480,quality:.35},{width:360,quality:.35}],ZN=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class bN{constructor(NN,nN){this.steps=NN,this.targetBytes=nN,this.index=0}get step(){return this.steps[this.index]}record(NN){NN>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):NN<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class GN{constructor(NN){this.post=NN,this.full=new bN(wN,28e3),this.small=new bN(ZN,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(NN,nN){if(!(this.failed||this.encoding||NN.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=NN.timestamp;try{const eN=sN(NN,NN.displayWidth,NN.displayHeight,this.full.step.width),tN=sN(eN,eN.width,eN.height,this.small.step.width);this.encoding=!0,this.encode(eN,tN,nN).finally((()=>{this.encoding=!1}))}catch(eN){this.fail(eN)}}}async encode(NN,nN,eN){try{const[tN,ON]=await Promise.all([NN.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),nN.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(tN.size),this.small.record(ON.size);const VN=await tN.arrayBuffer(),uN=ON.size<=8192?await ON.arrayBuffer():null;this.post({type:"still",bytes:VN,small:uN,atMs:eN},null===uN?[VN]:[VN,uN])}catch(tN){this.fail(tN)}}fail(NN){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",NN)}}function sN(NN,nN,eN,tN){const ON=Math.min(tN,nN),VN=Math.max(1,Math.round(eN*ON/nN)),uN=new OffscreenCanvas(ON,VN),KN=uN.getContext("2d");if(null===KN)throw new Error("no 2D context");return KN.drawImage(NN,0,0,ON,VN),uN}let cN=Date.now()-performance.now();function oN(){const NN=performance.now(),nN=Date.now();return Math.abs(nN-(NN+cN))>20&&(cN=nN-NN),NN+cN}function yN(NN){if(!NN)throw new Error("Assertion failed.")}const CN=Math.PI/180,MN=(Math.PI,[1,0,0,0,1,0,0,0,1]),DN=NN=>{const nN=NN*CN,eN=Math.round(Math.cos(nN)),tN=Math.round(Math.sin(nN));return[eN,tN,0,-tN,eN,0,0,0,1]},pN=(NN,nN)=>[1,0,0,0,1,0,NN,nN,1],vN=(NN,nN)=>{const eN=new Array(9);for(let tN=0;tN<3;tN++)for(let ON=0;ON<3;ON++)eN[3*tN+ON]=NN[3*tN]*nN[ON]+NN[3*tN+1]*nN[3+ON]+NN[3*tN+2]*nN[6+ON];return eN},IN=NN=>NN&&NN[NN.length-1],SN=NN=>NN>=0&&NN<2**32,kN=NN=>{let nN=0;for(;0===NN.readBits(1)&&nN<32;)nN++;if(nN>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<nN)-1+NN.readBits(nN)},UN=NN=>{const nN=kN(NN);return 0===(1&nN)?-(nN>>1):nN+1>>1},QN=NN=>NN.constructor===Uint8Array?NN:ArrayBuffer.isView(NN)?new Uint8Array(NN.buffer,NN.byteOffset,NN.byteLength):new Uint8Array(NN),lN=NN=>NN.constructor===DataView?NN:ArrayBuffer.isView(NN)?new DataView(NN.buffer,NN.byteOffset,NN.byteLength):new DataView(NN),xN="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let NN=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const nN=new Uint8Array(3*NN.length);let eN=0;for(let tN=0;tN<NN.length;tN++){let ON=NN.charCodeAt(tN);if(ON<128)nN[eN++]=ON;else if(ON<2048)nN[eN++]=192|ON>>6,nN[eN++]=128|63&ON;else if(ON<55296||ON>57343)nN[eN++]=224|ON>>12,nN[eN++]=128|ON>>6&63,nN[eN++]=128|63&ON;else{const VN=tN+1<NN.length?NN.charCodeAt(tN+1):0;ON<56320&&VN>=56320&&VN<=57343?(ON=65536+(ON-55296<<10)+(VN-56320),tN++,nN[eN++]=240|ON>>18,nN[eN++]=128|ON>>12&63,nN[eN++]=128|ON>>6&63,nN[eN++]=128|63&ON):(nN[eN++]=239,nN[eN++]=191,nN[eN++]=189)}}return nN.slice(0,eN)}},aN=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new xN),PN={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},EN={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},mN={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},WN=NN=>!NN||null==NN.primaries&&null==NN.transfer&&null==NN.matrix&&null==NN.fullRange,zN=NN=>NN instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&NN instanceof SharedArrayBuffer||ArrayBuffer.isView(NN);class qN{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let NN;const nN=new Promise((nN=>{let eN=!1;NN=()=>{eN||(nN(),this.pending--,eN=!0)}})),eN=this.currentPromise;return this.currentPromise=nN,this.pending++,await eN,NN}}const AN=()=>{let NN,nN;return{promise:new Promise(((eN,tN)=>{NN=eN,nN=tN})),resolve:NN,reject:nN}},Nn=NN=>{throw new Error(`Unexpected value: ${NN}`)},nn=(NN,nN,eN,tN)=>{eN>>>=0,eN&=16777215,tN?(NN.setUint8(nN,255&eN),NN.setUint8(nN+1,eN>>>8&255),NN.setUint8(nN+2,eN>>>16&255)):(NN.setUint8(nN,eN>>>16&255),NN.setUint8(nN+1,eN>>>8&255),NN.setUint8(nN+2,255&eN))},en="und",tn=NN=>{let nN=0;for(;0!==NN;)NN&=NN-1,nN++;return nN},On=/^[a-z]{3}$/,Vn=1e6*(1+Number.EPSILON);const un=(async()=>{})().constructor,Kn=NN=>NN instanceof un||NN instanceof Promise||"function"===typeof NN?.then,Hn=function*(NN){for(const nN in NN){const eN=NN[nN];void 0!==eN&&(yield{key:nN,value:eN})}},Fn=NN=>"number"===typeof NN&&!Number.isNaN(NN),fn=NN=>{yN(Number.isInteger(NN.num)),yN(Number.isInteger(NN.den)),yN(0!==NN.den);let nN=Math.abs(NN.num),eN=Math.abs(NN.den);for(;0!==eN;){const NN=nN%eN;nN=eN,eN=NN}const tN=nN||1;return{num:NN.num/tN,den:NN.den/tN}};new Map,new Map;const rn=NN=>Array.isArray(NN)?NN:[NN];class dn{constructor(){this._listeners=new Map}on(NN,nN,eN){this._listeners.has(NN)||this._listeners.set(NN,new Set);const tN={Xr:nN,once:eN?.once??!1};return this._listeners.get(NN).add(tN),()=>{this._listeners.get(NN)?.delete(tN)}}_emit(){for(var NN=arguments.length,nN=new Array(NN),eN=0;eN<NN;eN++)nN[eN]=arguments[eN];const[tN,ON]=nN,VN=this._listeners.get(tN);if(VN)for(const KN of VN){try{KN.Xr(ON)}catch(uN){console.error(uN)}KN.once&&VN.delete(KN)}}}const Ln=NN=>null!==NN&&"object"===typeof NN&&Object.getPrototypeOf(NN)===Object.prototype&&Object.values(NN).every((NN=>"string"===typeof NN));class Bn{constructor(NN,nN){if(this.data=NN,this.mimeType=nN,!(NN instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof nN)throw new TypeError("mimeType must be a string.")}}class jn{constructor(NN,nN,eN,tN){if(this.data=NN,this.mimeType=nN,this.name=eN,this.description=tN,!(NN instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==nN&&"string"!==typeof nN)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==eN&&"string"!==typeof eN)throw new TypeError("name, when provided, must be a string.");if(void 0!==tN&&"string"!==typeof tN)throw new TypeError("description, when provided, must be a string.")}}class Tn{constructor(NN){this.bytes=NN,this.pos=0}seekToByte(NN){this.pos=8*NN}readBit(){const NN=Math.floor(this.pos/8),nN=this.bytes[NN]??0,eN=7-(7&this.pos),tN=(nN&1<<eN)>>eN;return this.pos++,tN}readBits(NN){if(1===NN)return this.readBit();let nN=0;for(let eN=0;eN<NN;eN++)nN<<=1,nN|=this.readBit();return nN}writeBits(NN,nN){const eN=this.pos+NN;for(let tN=this.pos;tN<eN;tN++){const NN=Math.floor(tN/8);let ON=this.bytes[NN];const VN=7-(7&tN);ON&=~(1<<VN),ON|=(nN&1<<eN-tN-1)>>eN-tN-1<<VN,this.bytes[NN]=ON}this.pos=eN}copyBits(NN,nN){let eN=0;for(;eN<NN-7;eN+=8)this.writeBits(8,nN.readBits(8));const tN=NN-eN;tN>0&&this.writeBits(tN,nN.readBits(tN))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const NN=this.pos/8,nN=this.bytes[NN]??0;return this.pos+=8,nN}skipBits(NN){this.pos+=NN}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const NN=new Tn(this.bytes);return NN.pos=this.pos,NN}}const hn=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Rn=[-1,1,2,3,4,5,6,8],Xn=NN=>{const nN=5===NN.objectType||29===NN.objectType,eN=29===NN.objectType,tN=nN?NN.outputSampleRate/2:NN.outputSampleRate,ON=eN?1:NN.outputNumberOfChannels,VN=Rn.indexOf(ON);if(-1===VN)throw new TypeError(`Unsupported number of channels: ${NN.outputNumberOfChannels}`);let uN=16;NN.objectType>=32&&(uN+=6),15===Jn(tN)&&(uN+=24),nN&&(uN+=9,15===Jn(NN.outputSampleRate)&&(uN+=24));const KN=Math.ceil(uN/8),HN=new Uint8Array(KN),FN=new Tn(HN);return Yn(FN,NN.objectType),gn(FN,tN),FN.writeBits(4,VN),nN&&(gn(FN,NN.outputSampleRate),Yn(FN,2)),FN.writeBits(3,0),HN},Yn=(NN,nN)=>{nN<32?NN.writeBits(5,nN):(NN.writeBits(5,31),NN.writeBits(6,nN-32))},gn=(NN,nN)=>{const eN=Jn(nN);NN.writeBits(4,eN),15===eN&&NN.writeBits(24,nN)},Jn=NN=>{const nN=hn.indexOf(NN);return-1===nN?15:nN};var wn;!function(NN){NN[NN.Silent=0]="Silent",NN[NN.Errors=1]="Errors",NN[NN.Warnings=2]="Warnings",NN[NN.Info=3]="Info"}(wn||(wn={}));class Zn{constructor(){}static get level(){return Zn._level}static set level(NN){if(NN!==wn.Silent&&NN!==wn.Errors&&NN!==wn.Warnings&&NN!==wn.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Zn._level=NN}static get _emitter(){return Zn._emitterInstance??=new dn}static on(NN,nN,eN){return Zn._emitter.on(NN,nN,eN)}static _error(){for(var NN=arguments.length,nN=new Array(NN),eN=0;eN<NN;eN++)nN[eN]=arguments[eN];Zn._emitter._emit("error",nN),Zn._level>=wn.Errors&&console.error(...nN)}static _warn(){for(var NN=arguments.length,nN=new Array(NN),eN=0;eN<NN;eN++)nN[eN]=arguments[eN];Zn._emitter._emit("warn",nN),Zn._level>=wn.Warnings&&console.warn(...nN)}static _info(){for(var NN=arguments.length,nN=new Array(NN),eN=0;eN<NN;eN++)nN[eN]=arguments[eN];Zn._emitter._emit("info",nN),Zn._level>=wn.Info&&console.info(...nN)}}Zn._level=wn.Info,Zn._emitterInstance=null;const bn=[48e3,44100,32e3],Gn=[24e3,22050,16e3],sn="Mediabunny v1.61.3";var cn,yn;!function(NN){NN[NN.NON_IDR_SLICE=1]="NON_IDR_SLICE",NN[NN.SLICE_DPA=2]="SLICE_DPA",NN[NN.SLICE_DPB=3]="SLICE_DPB",NN[NN.SLICE_DPC=4]="SLICE_DPC",NN[NN.IDR=5]="IDR",NN[NN.SEI=6]="SEI",NN[NN.SPS=7]="SPS",NN[NN.PPS=8]="PPS",NN[NN.AUD=9]="AUD",NN[NN.SPS_EXT=13]="SPS_EXT"}(cn||(cn={})),function(NN){NN[NN.RASL_N=8]="RASL_N",NN[NN.RASL_R=9]="RASL_R",NN[NN.BLA_W_LP=16]="BLA_W_LP",NN[NN.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",NN[NN.VPS_NUT=32]="VPS_NUT",NN[NN.SPS_NUT=33]="SPS_NUT",NN[NN.PPS_NUT=34]="PPS_NUT",NN[NN.AUD_NUT=35]="AUD_NUT",NN[NN.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",NN[NN.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(yn||(yn={}));const Cn=function*(NN){let nN=0,eN=-1;for(;nN<NN.length-2;){const tN=NN.indexOf(0,nN);if(-1===tN||tN>=NN.length-2)break;nN=tN;let ON=0;nN+3<NN.length&&0===NN[nN+1]&&0===NN[nN+2]&&1===NN[nN+3]?ON=4:0===NN[nN+1]&&1===NN[nN+2]&&(ON=3),0!==ON?(-1!==eN&&nN>eN&&(yield{offset:eN,length:nN-eN}),eN=nN+ON,nN=eN):nN++}-1!==eN&&eN<NN.length&&(yield{offset:eN,length:NN.length-eN})},Mn=NN=>31&NN,Dn=NN=>{const nN=[],eN=NN.length;for(let tN=0;tN<eN;tN++)tN+2<eN&&0===NN[tN]&&0===NN[tN+1]&&3===NN[tN+2]?(nN.push(0,0),tN+=2):nN.push(NN[tN]);return new Uint8Array(nN)},pn=(new Uint8Array([0,0,0,1]),(NN,nN)=>{const eN=NN.reduce(((NN,eN)=>NN+nN+eN.byteLength),0),tN=new Uint8Array(eN);let ON=0;for(const VN of NN){const NN=new DataView(tN.buffer,tN.byteOffset,tN.byteLength);switch(nN){case 1:NN.setUint8(ON,VN.byteLength);break;case 2:NN.setUint16(ON,VN.byteLength,!1);break;case 3:nn(NN,ON,VN.byteLength,!1);break;case 4:NN.setUint32(ON,VN.byteLength,!1)}ON+=nN,tN.set(VN,ON),ON+=VN.byteLength}return tN}),vn=NN=>{try{const nN=[],eN=[],tN=[];for(const KN of Cn(NN)){const ON=NN.subarray(KN.offset,KN.offset+KN.length),VN=Mn(ON[0]);VN===cn.SPS?nN.push(ON):VN===cn.PPS?eN.push(ON):VN===cn.SPS_EXT&&tN.push(ON)}if(0===nN.length)return null;if(0===eN.length)return null;const ON=nN[0],VN=Sn(ON);yN(null!==VN);const uN=100===VN.profileIdc||110===VN.profileIdc||122===VN.profileIdc||144===VN.profileIdc;return{configurationVersion:1,avcProfileIndication:VN.profileIdc,profileCompatibility:VN.constraintFlags,avcLevelIndication:VN.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:nN,pictureParameterSets:eN,chromaFormat:uN?VN.chromaFormatIdc:null,bitDepthLumaMinus8:uN?VN.bitDepthLumaMinus8:null,bitDepthChromaMinus8:uN?VN.bitDepthChromaMinus8:null,sequenceParameterSetExt:uN?tN:null}}catch(nN){return Zn._error("Error building AVC Decoder Configuration Record:",nN),null}},In={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Sn=NN=>{try{const nN=Dn(NN),eN=new Tn(nN);eN.skipBits(1),eN.skipBits(2);if(7!==eN.readBits(5))return null;const tN=eN.readAlignedByte(),ON=eN.readAlignedByte(),VN=eN.readAlignedByte();kN(eN);let uN=1,KN=0,HN=0,FN=0;if(100===tN||110===tN||122===tN||244===tN||44===tN||83===tN||86===tN||118===tN||128===tN){uN=kN(eN),3===uN&&(FN=eN.readBits(1)),KN=kN(eN),HN=kN(eN),eN.skipBits(1);if(eN.readBits(1))for(let NN=0;NN<(3!==uN?8:12);NN++){if(eN.readBits(1)){const nN=NN<6?16:64;let tN=8,ON=8;for(let NN=0;NN<nN;NN++){if(0!==ON){ON=(tN+UN(eN)+256)%256}tN=0===ON?tN:ON}}}}kN(eN);const fN=kN(eN);if(0===fN)kN(eN);else if(1===fN){eN.skipBits(1),UN(eN),UN(eN);const NN=kN(eN);for(let nN=0;nN<NN;nN++)UN(eN)}kN(eN),eN.skipBits(1);const rN=kN(eN),dN=kN(eN),LN=16*(rN+1),BN=16*(dN+1);let jN=LN,TN=BN;const hN=eN.readBits(1);hN||eN.skipBits(1),eN.skipBits(1);if(eN.readBits(1)){const NN=kN(eN),nN=kN(eN),tN=kN(eN),ON=kN(eN);let VN,KN;if(0===(0===FN?uN:0))VN=1,KN=2-hN;else{VN=3===uN?1:2,KN=(1===uN?2:1)*(2-hN)}jN-=VN*(NN+nN),TN-=KN*(tN+ON)}let RN=2,XN=2,YN=2,gN=0,JN={num:1,den:1},iN=null,wN=null,ZN=null,bN=null;const GN=eN.pos;if(eN.readBits(1)){if(eN.readBits(1)){const NN=eN.readBits(8);if(255===NN)JN={num:eN.readBits(16),den:eN.readBits(16)};else{const nN=In[NN];nN&&(JN=nN)}}eN.readBits(1)&&eN.skipBits(1);if(eN.readBits(1)){eN.skipBits(3),gN=eN.readBits(1);eN.readBits(1)&&(RN=eN.readBits(8),XN=eN.readBits(8),YN=eN.readBits(8))}eN.readBits(1)&&(kN(eN),kN(eN));eN.readBits(1)&&(eN.skipBits(32),eN.skipBits(32),eN.skipBits(1));const NN=eN.readBits(1);NN&&kn(eN);const nN=eN.readBits(1);nN&&kn(eN),(NN||nN)&&eN.skipBits(1),eN.skipBits(1),ZN=eN.pos,bN=eN.readBits(1),bN&&(eN.skipBits(1),kN(eN),kN(eN),kN(eN),kN(eN),iN=kN(eN),wN=kN(eN))}if(null===iN){yN(null===wN);if(44!==tN&&86!==tN&&100!==tN&&110!==tN&&122!==tN&&244!==tN||!(16&ON)){const NN=rN+1,nN=(2-hN)*(dN+1),eN=Xe.find((NN=>NN.level>=VN))??IN(Xe),tN=Math.min(Math.floor(eN.maxDpbMbs/(NN*nN)),16);iN=tN,wN=tN}else iN=0,wN=0}return yN(null!==wN),{emulationUnpreventedBytes:nN,profileIdc:tN,constraintFlags:ON,levelIdc:VN,frameMbsOnlyFlag:hN,chromaFormatIdc:uN,bitDepthLumaMinus8:KN,bitDepthChromaMinus8:HN,codedWidth:LN,codedHeight:BN,displayWidth:jN,displayHeight:TN,pixelAspectRatio:JN,colourPrimaries:RN,matrixCoefficients:YN,transferCharacteristics:XN,fullRangeFlag:gN,numReorderFrames:iN,maxDecFrameBuffering:wN,vuiParametersFlagBitOffset:GN,bitstreamRestrictionFlagBitOffset:ZN,bitstreamRestrictionFlag:bN}}catch(nN){return Zn._error("Error parsing AVC SPS:",nN),null}},kn=NN=>{const nN=kN(NN);NN.skipBits(4),NN.skipBits(4);for(let eN=0;eN<=nN;eN++)kN(NN),kN(NN),NN.skipBits(1);NN.skipBits(5),NN.skipBits(5),NN.skipBits(5),NN.skipBits(5)},Un=NN=>NN>>1&63,Qn=NN=>{try{const nN=[],eN=[],tN=[],ON=[];for(const HN of Cn(NN)){const VN=NN.subarray(HN.offset,HN.offset+HN.length),uN=Un(VN[0]);uN===yn.VPS_NUT?nN.push(VN):uN===yn.SPS_NUT?eN.push(VN):uN===yn.PPS_NUT?tN.push(VN):uN!==yn.PREFIX_SEI_NUT&&uN!==yn.SUFFIX_SEI_NUT||ON.push(VN)}if(0===eN.length||0===tN.length)return null;const VN=(NN=>{try{const nN=new Tn(Dn(NN));nN.skipBits(16),nN.readBits(4);const eN=nN.readBits(3),tN=nN.readBits(1),{general_profile_space:ON,general_tier_flag:VN,general_profile_idc:uN,general_profile_compatibility_flags:KN,general_constraint_indicator_flags:HN,general_level_idc:FN}=xn(nN,eN);kN(nN);const fN=kN(nN);let rN=0;3===fN&&(rN=nN.readBits(1));const dN=kN(nN),LN=kN(nN);let BN=dN,jN=LN;if(nN.readBits(1)){const NN=kN(nN),eN=kN(nN),tN=kN(nN),ON=kN(nN);let VN=1,uN=1;const KN=0===rN?fN:0;1===KN?(VN=2,uN=2):2===KN&&(VN=2,uN=1),BN-=(NN+eN)*VN,jN-=(tN+ON)*uN}const TN=kN(nN),hN=kN(nN);kN(nN);const RN=nN.readBits(1);let XN=0;for(let NN=RN?0:eN;NN<=eN;NN++)kN(nN),XN=kN(nN),kN(nN);kN(nN),kN(nN),kN(nN),kN(nN),kN(nN),kN(nN),nN.readBits(1)&&nN.readBits(1)&&an(nN),nN.skipBits(1),nN.skipBits(1),nN.readBits(1)&&(nN.skipBits(4),nN.skipBits(4),kN(nN),kN(nN),nN.skipBits(1));const YN=kN(nN);if(Pn(nN,YN),nN.readBits(1)){const NN=kN(nN);for(let eN=0;eN<NN;eN++)kN(nN),nN.skipBits(1)}nN.skipBits(1),nN.skipBits(1);let gN=2,JN=2,iN=2,wN=0,ZN=0,bN={num:1,den:1};if(nN.readBits(1)){const NN=mn(nN,eN);bN=NN.pixelAspectRatio,gN=NN.colourPrimaries,JN=NN.transferCharacteristics,iN=NN.matrixCoefficients,wN=NN.fullRangeFlag,ZN=NN.minSpatialSegmentationIdc}return{displayWidth:BN,displayHeight:jN,pixelAspectRatio:bN,colourPrimaries:gN,transferCharacteristics:JN,matrixCoefficients:iN,fullRangeFlag:wN,maxDecFrameBuffering:XN+1,spsMaxSubLayersMinus1:eN,spsTemporalIdNestingFlag:tN,generalProfileSpace:ON,generalTierFlag:VN,generalProfileIdc:uN,generalProfileCompatibilityFlags:KN,generalConstraintIndicatorFlags:HN,generalLevelIdc:FN,chromaFormatIdc:fN,bitDepthLumaMinus8:TN,bitDepthChromaMinus8:hN,minSpatialSegmentationIdc:ZN}}catch(nN){return Zn._error("Error parsing HEVC SPS:",nN),null}})(eN[0]);if(!VN)return null;let uN=0;if(tN.length>0){const NN=tN[0],nN=new Tn(Dn(NN));nN.skipBits(16),kN(nN),kN(nN),nN.skipBits(1),nN.skipBits(1),nN.skipBits(3),nN.skipBits(1),nN.skipBits(1),kN(nN),kN(nN),UN(nN),nN.skipBits(1),nN.skipBits(1),nN.readBits(1)&&kN(nN),UN(nN),UN(nN),nN.skipBits(1),nN.skipBits(1),nN.skipBits(1),nN.skipBits(1);const eN=nN.readBits(1),ON=nN.readBits(1);uN=eN||ON?eN&&!ON?2:!eN&&ON?3:0:0}const KN=[...nN.length?[{arrayCompleteness:1,nalUnitType:yn.VPS_NUT,nalUnits:nN}]:[],...eN.length?[{arrayCompleteness:1,nalUnitType:yn.SPS_NUT,nalUnits:eN}]:[],...tN.length?[{arrayCompleteness:1,nalUnitType:yn.PPS_NUT,nalUnits:tN}]:[],...ON.length?[{arrayCompleteness:1,nalUnitType:Un(ON[0][0]),nalUnits:ON}]:[]];return{configurationVersion:1,generalProfileSpace:VN.generalProfileSpace,generalTierFlag:VN.generalTierFlag,generalProfileIdc:VN.generalProfileIdc,generalProfileCompatibilityFlags:VN.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:VN.generalConstraintIndicatorFlags,generalLevelIdc:VN.generalLevelIdc,minSpatialSegmentationIdc:VN.minSpatialSegmentationIdc,parallelismType:uN,chromaFormatIdc:VN.chromaFormatIdc,bitDepthLumaMinus8:VN.bitDepthLumaMinus8,bitDepthChromaMinus8:VN.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:VN.spsMaxSubLayersMinus1+1,temporalIdNested:VN.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:KN}}catch(nN){return Zn._error("Error building HEVC Decoder Configuration Record:",nN),null}},xn=(NN,nN)=>{const eN=NN.readBits(2),tN=NN.readBits(1),ON=NN.readBits(5);let VN=0;for(let fN=0;fN<32;fN++)VN=VN<<1|NN.readBits(1);const uN=new Uint8Array(6);for(let fN=0;fN<6;fN++)uN[fN]=NN.readBits(8);const KN=NN.readBits(8),HN=[],FN=[];for(let fN=0;fN<nN;fN++)HN.push(NN.readBits(1)),FN.push(NN.readBits(1));if(nN>0)for(let fN=nN;fN<8;fN++)NN.skipBits(2);for(let fN=0;fN<nN;fN++)HN[fN]&&NN.skipBits(88),FN[fN]&&NN.skipBits(8);return{general_profile_space:eN,general_tier_flag:tN,general_profile_idc:ON,general_profile_compatibility_flags:VN,general_constraint_indicator_flags:uN,general_level_idc:KN}},an=NN=>{for(let nN=0;nN<4;nN++)for(let eN=0;eN<(3===nN?2:6);eN++){if(NN.readBits(1)){const eN=Math.min(64,1<<4+(nN<<1));nN>1&&UN(NN);for(let nN=0;nN<eN;nN++)UN(NN)}else kN(NN)}},Pn=(NN,nN)=>{const eN=[];for(let tN=0;tN<nN;tN++)eN[tN]=En(NN,tN,nN,eN)},En=(NN,nN,eN,tN)=>{let ON=0,VN=0,uN=0;if(0!==nN&&(VN=NN.readBits(1)),VN){if(nN===eN){uN=nN-(kN(NN)+1)}else uN=nN-1;NN.readBits(1),kN(NN);const VN=tN[uN]??0;for(let nN=0;nN<=VN;nN++){NN.readBits(1)||NN.readBits(1)}ON=tN[uN]}else{const nN=kN(NN),eN=kN(NN);for(let tN=0;tN<nN;tN++)kN(NN),NN.readBits(1);for(let tN=0;tN<eN;tN++)kN(NN),NN.readBits(1);ON=nN+eN}return ON},mn=(NN,nN)=>{let eN=2,tN=2,ON=2,VN=0,uN=0,KN={num:1,den:1};if(NN.readBits(1)){const nN=NN.readBits(8);if(255===nN)KN={num:NN.readBits(16),den:NN.readBits(16)};else{const NN=In[nN];NN&&(KN=NN)}}return NN.readBits(1)&&NN.readBits(1),NN.readBits(1)&&(NN.readBits(3),VN=NN.readBits(1),NN.readBits(1)&&(eN=NN.readBits(8),tN=NN.readBits(8),ON=NN.readBits(8))),NN.readBits(1)&&(kN(NN),kN(NN)),NN.readBits(1),NN.readBits(1),NN.readBits(1),NN.readBits(1)&&(kN(NN),kN(NN),kN(NN),kN(NN)),NN.readBits(1)&&(NN.readBits(32),NN.readBits(32),NN.readBits(1)&&kN(NN),NN.readBits(1)&&Wn(NN,!0,nN)),NN.readBits(1)&&(NN.readBits(1),NN.readBits(1),NN.readBits(1),uN=kN(NN),kN(NN),kN(NN),kN(NN),kN(NN)),{pixelAspectRatio:KN,colourPrimaries:eN,transferCharacteristics:tN,matrixCoefficients:ON,fullRangeFlag:VN,minSpatialSegmentationIdc:uN}},Wn=(NN,nN,eN)=>{let tN=!1,ON=!1,VN=!1;nN&&(tN=1===NN.readBits(1),ON=1===NN.readBits(1),(tN||ON)&&(VN=1===NN.readBits(1),VN&&(NN.readBits(8),NN.readBits(5),NN.readBits(1),NN.readBits(5)),NN.readBits(4),NN.readBits(4),VN&&NN.readBits(4),NN.readBits(5),NN.readBits(5),NN.readBits(5)));for(let uN=0;uN<=eN;uN++){let nN=!0;1===NN.readBits(1)||(nN=1===NN.readBits(1));let eN=!1;nN?kN(NN):eN=1===NN.readBits(1);let uN=1;if(!eN){uN=kN(NN)+1}tN&&zn(NN,uN,VN),ON&&zn(NN,uN,VN)}},zn=(NN,nN,eN)=>{for(let tN=0;tN<nN;tN++)kN(NN),kN(NN),eN&&(kN(NN),kN(NN)),NN.readBits(1)};var qn;!function(NN){NN[NN.audAllowed=0]="audAllowed",NN[NN.beforeFirstVcl=1]="beforeFirstVcl",NN[NN.afterFirstVcl=2]="afterFirstVcl",NN[NN.eoBitstreamAllowed=3]="eoBitstreamAllowed",NN[NN.noMoreDataAllowed=4]="noMoreDataAllowed"}(qn||(qn={}));const An=NN=>{const nN=lN(NN),eN=nN.getUint8(9),tN=nN.getUint16(10,!0),ON=nN.getUint32(12,!0),VN=nN.getInt16(16,!0),uN=nN.getUint8(18);let KN=null;return uN&&(KN=NN.subarray(19,21+eN)),{outputChannelCount:eN,preSkip:tN,inputSampleRate:ON,outputGain:VN,channelMappingFamily:uN,channelMappingTable:KN}};var Ne;!function(NN){NN[NN.STREAMINFO=0]="STREAMINFO",NN[NN.VORBIS_COMMENT=4]="VORBIS_COMMENT",NN[NN.PICTURE=6]="PICTURE"}(Ne||(Ne={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const ne=[1,2,3,6],ee=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],te=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Oe=[16,16,20,20,0,24,24,0],Ve=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],ue=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],Ke=[32e3,44100,48e3,0],He=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Fe=[512,1024,2048,4096],fe=NN=>{const nN=re(NN),eN=lN(NN);let tN=nN?4*Math.ceil(nN.frameSize/4):0,ON=null;for(;tN+4<=NN.length&&1683496997===eN.getUint32(tN);){const nN=de(NN.subarray(tN));if(!nN)break;ON??=nN,tN+=nN.frameSize}if(nN)return{frameSize:ON?tN:nN.frameSize,sampleRate:nN.sampleRate,numberOfChannels:nN.numberOfChannels,sampleCount:nN.sampleCount,channelLayout:nN.channelLayout,pcmResolution:nN.pcmResolution,bitRate:nN.bitRate,core:nN,hasExtensions:null!==ON};if(!ON?.asset)return null;const{asset:VN}=ON;return{frameSize:tN,sampleRate:VN.sampleRate,numberOfChannels:VN.numberOfChannels,sampleCount:VN.sampleCount,channelLayout:VN.channelLayout,pcmResolution:VN.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},re=NN=>{if(NN.length<18)return null;if(127!==NN[0]||254!==NN[1]||128!==NN[2]||1!==NN[3])return null;const nN=new Tn(NN);if(nN.skipBits(32),nN.skipBits(1),31!==nN.readBits(5))return null;const eN=nN.readBits(1),tN=nN.readBits(7)+1;if(tN%8!==0)return null;const ON=nN.readBits(14)+1;if(ON<96)return null;const VN=nN.readBits(6);if(VN>=Ve.length)return null;const uN=ee[nN.readBits(4)];if(0===uN)return null;const KN=te[nN.readBits(5)];if(0!==nN.readBits(1))return null;nN.skipBits(4),nN.skipBits(5);const HN=nN.readBits(2);if(3===HN)return null;nN.skipBits(1),eN&&nN.skipBits(16),nN.skipBits(7);const FN=Oe[nN.readBits(3)];if(0===FN)return null;const fN=0!==HN;return{frameSize:ON,sampleRate:uN,numberOfChannels:Ve[VN]+(fN?1:0),sampleCount:32*tN,channelLayout:ue[VN]|(fN?8:0),amode:VN,lfePresent:fN,bitRate:KN,pcmResolution:FN}},de=NN=>{if(NN.length<10)return null;if(100!==NN[0]||88!==NN[1]||32!==NN[2]||37!==NN[3])return null;const nN=new Tn(NN);nN.skipBits(32),nN.skipBits(8);const eN=nN.readBits(2),tN=nN.readBits(1),ON=8+4*tN,VN=16+4*tN;nN.skipBits(ON);const uN=nN.readBits(VN)+1,KN={frameSize:uN,asset:null};if(!nN.readBits(1))return KN;const HN=Ke[nN.readBits(2)],FN=512*(nN.readBits(3)+1);nN.readBits(1)&&nN.skipBits(36);const fN=nN.readBits(3)+1,rN=nN.readBits(3)+1,dN=[];for(let hN=0;hN<fN;hN++)dN.push(nN.readBits(eN+1));for(const hN of dN)nN.skipBits(8*tn(hN));if(nN.readBits(1)){nN.skipBits(2);const NN=nN.readBits(2)+1<<2,eN=nN.readBits(2)+1;nN.skipBits(eN*NN)}for(let hN=0;hN<rN;hN++)nN.skipBits(VN);nN.skipBits(9),nN.skipBits(3),nN.readBits(1)&&nN.skipBits(4),nN.readBits(1)&&nN.skipBits(24),nN.readBits(1)&&nN.skipBits(8*(nN.readBits(10)+1));const LN=nN.readBits(5)+1,BN=He[nN.readBits(4)],jN=nN.readBits(8)+1;let TN=0;if(nN.readBits(1)&&(jN>2&&nN.skipBits(1),jN>6&&nN.skipBits(1),nN.readBits(1))){const NN=nN.readBits(2)+1<<2;TN=nN.readBits(NN)}return 0===HN||nN.getBitsLeft()<0?KN:{frameSize:uN,asset:{sampleRate:BN,numberOfChannels:jN,sampleCount:Math.round(FN*BN/HN),channelLayout:TN,pcmResolution:LN}}},Le=NN=>{const nN=new Uint8Array(20),eN=lN(nN);eN.setUint32(0,NN.sampleRate),eN.setUint32(4,NN.bitRate),eN.setUint32(8,NN.bitRate),nN[12]=NN.pcmResolution;const tN=NN.core&&!NN.hasExtensions?1:0,ON=new Tn(nN);return ON.seekToByte(13),ON.writeBits(2,Math.max(Fe.indexOf(NN.sampleCount),0)),ON.writeBits(5,tN),ON.writeBits(1,NN.core?.lfePresent?1:0),ON.writeBits(6,NN.core?.amode??0),ON.writeBits(14,NN.core?NN.core.frameSize-1:0),ON.writeBits(1,0),ON.writeBits(3,0),ON.writeBits(16,NN.channelLayout),ON.writeBits(1,0),ON.writeBits(1,0),ON.writeBits(1,0),ON.writeBits(5,0),nN},Be=["avc","hevc","vp9","av1","vp8","prores"],je=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Te=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],he=[...Te,...je],Re=["webvtt"],Xe=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],Ye=["ap4x","ap4h","apch","apcn","apcs","apco"],ge=["dtsc","dtsh","dtsl","dtse"],Je=NN=>{const nN=NN.split("."),eN=Number(nN[1]),tN=nN[2],ON=(eN<<5)+Number(tN.slice(0,-1)),VN="H"===tN.slice(-1)?1:0,uN=Number(nN[3]);return[129,ON,(VN<<7)+((8===uN?0:1)<<6)+((12===uN?1:0)<<5)+((nN[4]?Number(nN[4]):0)<<4)+((nN[5]?Number(nN[5][0]):1)<<3)+((nN[5]?Number(nN[5][1]):1)<<2)+(nN[5]?Number(nN[5][2]):0),0]},ie=/^pcm-([usf])(\\d+)(be)?$/,we=NN=>{if(yN(je.includes(NN)),"ulaw"===NN)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===NN)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const nN=ie.exec(NN);let eN;yN(nN),eN="u"===nN[1]?"unsigned":"s"===nN[1]?"signed":"float";return{dataType:eN,sampleSize:Number(nN[2])/8,littleEndian:"be"!==nN[3],silentValue:"pcm-u8"===NN?128:0}},Ze=NN=>NN.startsWith("avc1")||NN.startsWith("avc3")?"avc":NN.startsWith("hev1")||NN.startsWith("hvc1")?"hevc":"vp8"===NN?"vp8":NN.startsWith("vp09")?"vp9":NN.startsWith("av01")?"av1":Ye.includes(NN)?"prores":"mp3"===NN||"mp4a.69"===NN||"mp4a.6B"===NN||"mp4a.6b"===NN||"mp4a.40.34"===NN?"mp3":NN.startsWith("mp4a.40.")||"mp4a.67"===NN?"aac":"opus"===NN||"Opus"===NN?"opus":"vorbis"===NN?"vorbis":"flac"===NN?"flac":"ac-3"===NN||"ac3"===NN?"ac3":"ec-3"===NN||"eac3"===NN?"eac3":ge.includes(NN)?"dts":"ulaw"===NN?"ulaw":"alaw"===NN?"alaw":ie.test(NN)?NN:"webvtt"===NN?"webvtt":null,be=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Ye],Ge=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,se=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,ce=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,oe=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,ye=(NN,nN)=>{if(!NN)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof NN)throw new TypeError("Video chunk metadata must be an object.");if(!NN.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof NN.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof NN.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!be.some((nN=>NN.decoderConfig.codec.startsWith(nN))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(NN.decoderConfig.codedWidth)||NN.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(NN.decoderConfig.codedHeight)||NN.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==NN.decoderConfig.displayAspectWidth&&(!Number.isInteger(NN.decoderConfig.displayAspectWidth)||NN.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==NN.decoderConfig.displayAspectHeight&&(!Number.isInteger(NN.decoderConfig.displayAspectHeight)||NN.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==NN.decoderConfig.displayAspectWidth!==(void 0!==NN.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==NN.decoderConfig.description&&!zN(NN.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==NN.decoderConfig.colorSpace){const{colorSpace:nN}=NN.decoderConfig;if("object"!==typeof nN)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const eN=Object.keys(PN);if(null!=nN.primaries&&!eN.includes(nN.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${eN.join(", ")}.`);const tN=Object.keys(EN);if(null!=nN.transfer&&!tN.includes(nN.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${tN.join(", ")}.`);const ON=Object.keys(mN);if(null!=nN.matrix&&!ON.includes(nN.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${ON.join(", ")}.`);if(null!=nN.fullRange&&"boolean"!==typeof nN.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(NN.decoderConfig.codec.startsWith("avc1")||NN.decoderConfig.codec.startsWith("avc3")){if(!Ge.test(NN.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(NN.decoderConfig.codec.startsWith("hev1")||NN.decoderConfig.codec.startsWith("hvc1")){if(!se.test(NN.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(NN.decoderConfig.codec.startsWith("vp8")){if("vp8"!==NN.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(NN.decoderConfig.codec.startsWith("vp09")){if(!ce.test(NN.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(NN.decoderConfig.codec.startsWith("av01")){if(!oe.test(NN.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(Ye.some((nN=>NN.decoderConfig.codec.startsWith(nN)))&&!Ye.some((nN=>NN.decoderConfig.codec===nN)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Ye.join(", ")}.`);if(null!==nN&&Ze(NN.decoderConfig.codec)!==nN)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${NN.decoderConfig.codec}\' does not fit to the track codec \'${nN}\'.`)},Ce=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Me=(NN,nN)=>{if(!NN)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof NN)throw new TypeError("Audio chunk metadata must be an object.");if(!NN.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof NN.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof NN.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!Ce.some((nN=>NN.decoderConfig.codec.startsWith(nN))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(NN.decoderConfig.sampleRate)||NN.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(NN.decoderConfig.numberOfChannels)||NN.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==NN.decoderConfig.description&&!zN(NN.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(NN.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==NN.decoderConfig.codec&&"mp4a.6B"!==NN.decoderConfig.codec&&"mp4a.6b"!==NN.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(NN.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(NN.decoderConfig.codec.startsWith("mp3")||NN.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==NN.decoderConfig.codec&&"mp4a.69"!==NN.decoderConfig.codec&&"mp4a.6B"!==NN.decoderConfig.codec&&"mp4a.6b"!==NN.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(NN.decoderConfig.codec.startsWith("opus")){if("opus"!==NN.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(NN.decoderConfig.description&&NN.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(NN.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==NN.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!NN.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(NN.decoderConfig.codec.startsWith("flac")){if("flac"!==NN.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const nN=42;if(!NN.decoderConfig.description||NN.decoderConfig.description.byteLength<nN)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(NN.decoderConfig.codec.startsWith("ac-3")||NN.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==NN.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(NN.decoderConfig.codec.startsWith("ec-3")||NN.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==NN.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(NN.decoderConfig.codec.startsWith("dts")){if(!ge.includes(NN.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${ge.join(", ")}.`)}else if((NN.decoderConfig.codec.startsWith("pcm")||NN.decoderConfig.codec.startsWith("ulaw")||NN.decoderConfig.codec.startsWith("alaw"))&&!je.includes(NN.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${je.join(", ")}).`);if(null!==nN&&Ze(NN.decoderConfig.codec)!==nN)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${NN.decoderConfig.codec}\' does not fit to the track codec \'${nN}\'.`)},De=NN=>{if(!NN)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof NN)throw new TypeError("Subtitle metadata must be an object.");if(!NN.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof NN.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof NN.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var pe;!function(NN){NN[NN.FrameCount=1]="FrameCount",NN[NN.FileSize=2]="FileSize",NN[NN.Toc=4]="Toc"}(pe||(pe={}));class ve{constructor(NN,nN,eN,tN,ON){this.bytes=NN,this.view=nN,this.offset=eN,this.start=tN,this.end=ON,this.bufferPos=tN-eN}static tempFromBytes(NN){return new ve(NN,lN(NN),0,0,NN.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(NN){this.bufferPos=NN-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(NN){this.bufferPos+=NN}slice(NN){let nN=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-NN;if(NN<this.start||NN+nN>this.end)throw new RangeError("Slicing outside of original slice.");return new ve(this.bytes,this.view,this.offset,NN,NN+nN)}}const Ie=(NN,nN)=>{if(NN.filePos<NN.start||NN.filePos+nN>NN.end)throw new RangeError(`Tried reading [${NN.filePos}, ${NN.filePos+nN}), but slice is [${NN.start}, ${NN.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Se=(NN,nN)=>{Ie(NN,nN);const eN=NN.bytes.subarray(NN.bufferPos,NN.bufferPos+nN);return NN.bufferPos+=nN,eN};var ke,Ue;!function(NN){NN[NN.Unsynchronisation=128]="Unsynchronisation",NN[NN.ExtendedHeader=64]="ExtendedHeader",NN[NN.ExperimentalIndicator=32]="ExperimentalIndicator",NN[NN.Footer=16]="Footer"}(ke||(ke={})),function(NN){NN[NN.ISO_8859_1=0]="ISO_8859_1",NN[NN.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",NN[NN.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",NN[NN.UTF_8=3]="UTF_8"}(Ue||(Ue={}));class Qe{constructor(NN){this.mutex=new qN,this.trackTimestampInfo=new WeakMap,this.output=NN}onTrackClose(NN){}validateTimestamp(NN,nN,eN){let tN=this.trackTimestampInfo.get(NN);if(tN){if(eN&&(tN.maxTimestampBeforeLastKeyPacket=tN.maxTimestamp),null!==tN.maxTimestampBeforeLastKeyPacket&&nN<tN.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${nN}s, but largest timestamp is ${tN.maxTimestampBeforeLastKeyPacket}s.`);tN.maxTimestamp=Math.max(tN.maxTimestamp,nN)}else{if(!eN)throw new Error("First packet must be a key packet.");tN={maxTimestamp:nN,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(NN,tN)}}}const le=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const xe=NN=>{const nN=Math.floor(NN/36e5),eN=Math.floor(NN%36e5/6e4),tN=Math.floor(NN%6e4/1e3),ON=NN%1e3;return nN.toString().padStart(2,"0")+":"+eN.toString().padStart(2,"0")+":"+tN.toString().padStart(2,"0")+"."+ON.toString().padStart(3,"0")};class ae{constructor(NN){this.writer=NN,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(NN){this.helperView.setUint32(0,NN,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(NN){this.helperView.setUint32(0,Math.floor(NN/2**32),!1),this.helperView.setUint32(4,NN,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(NN){for(let nN=0;nN<NN.length;nN++)this.helperView.setUint8(nN%8,NN.charCodeAt(nN)),nN%8===7&&this.writer.write(this.helper);NN.length%8!==0&&this.writer.write(this.helper.subarray(0,NN.length%8))}writeBox(NN){if(this.offsets.set(NN,this.writer.getPos()),NN.contents&&!NN.children)this.writeBoxHeader(NN,NN.size??NN.contents.byteLength+8),this.writer.write(NN.contents);else{const nN=this.writer.getPos();if(this.writeBoxHeader(NN,0),NN.contents&&this.writer.write(NN.contents),NN.children)for(const ON of NN.children)ON&&this.writeBox(ON);const eN=this.writer.getPos(),tN=NN.size??eN-nN;this.writer.seek(nN),this.writeBoxHeader(NN,tN),this.writer.seek(eN)}}writeBoxHeader(NN,nN){this.writeU32(NN.largeSize?1:nN),this.writeAscii(NN.type),NN.largeSize&&this.writeU64(nN)}measureBoxHeader(NN){return 8+(NN.largeSize?8:0)}patchBox(NN){const nN=this.offsets.get(NN);yN(void 0!==nN);const eN=this.writer.getPos();this.writer.seek(nN),this.writeBox(NN),this.writer.seek(eN)}measureBox(NN){if(NN.contents&&!NN.children){return this.measureBoxHeader(NN)+NN.contents.byteLength}{let nN=this.measureBoxHeader(NN);if(NN.contents&&(nN+=NN.contents.byteLength),NN.children)for(const eN of NN.children)eN&&(nN+=this.measureBox(eN));return nN}}}const Pe=new Uint8Array(8),Ee=new DataView(Pe.buffer),me=NN=>[(NN%256+256)%256],We=NN=>(Ee.setUint16(0,NN,!1),[Pe[0],Pe[1]]),ze=NN=>(Ee.setInt16(0,NN,!1),[Pe[0],Pe[1]]),qe=NN=>(Ee.setUint32(0,NN,!1),[Pe[1],Pe[2],Pe[3]]),Ae=NN=>(Ee.setUint32(0,NN,!1),[Pe[0],Pe[1],Pe[2],Pe[3]]),Nt=NN=>(Ee.setInt32(0,NN,!1),[Pe[0],Pe[1],Pe[2],Pe[3]]),nt=NN=>(Ee.setUint32(0,Math.floor(NN/2**32),!1),Ee.setUint32(4,NN,!1),[Pe[0],Pe[1],Pe[2],Pe[3],Pe[4],Pe[5],Pe[6],Pe[7]]),et=NN=>(Ee.setInt32(0,Math.floor(NN/2**32),!1),Ee.setUint32(4,NN,!1),[Pe[0],Pe[1],Pe[2],Pe[3],Pe[4],Pe[5],Pe[6],Pe[7]]),tt=NN=>(Ee.setInt16(0,256*NN,!1),[Pe[0],Pe[1]]),Ot=NN=>(Ee.setInt32(0,65536*NN,!1),[Pe[0],Pe[1],Pe[2],Pe[3]]),Vt=NN=>(Ee.setInt32(0,2**30*NN,!1),[Pe[0],Pe[1],Pe[2],Pe[3]]),ut=(NN,nN)=>{const eN=[];let tN=NN;do{let NN=127&tN;tN>>=7,eN.length>0&&(NN|=128),eN.push(NN),void 0!==nN&&nN--}while(tN>0||nN);return eN.reverse()},Kt=function(NN){let nN=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const eN=Array(NN.length).fill(null).map(((nN,eN)=>NN.charCodeAt(eN)));return nN&&eN.push(0),eN},Ht=NN=>[Ot(NN[0]),Ot(NN[1]),Vt(NN[2]),Ot(NN[3]),Ot(NN[4]),Vt(NN[5]),Ot(NN[6]),Ot(NN[7]),Vt(NN[8])],Ft=(NN,nN,eN)=>({type:NN,contents:nN&&new Uint8Array(nN.flat(10)),children:eN}),ft=(NN,nN,eN,tN,ON)=>Ft(NN,[me(nN),qe(eN),tN??[]],ON),rt=()=>Ft("styp",[Kt("iso5"),Ae(0),Kt("iso5"),Kt("iso6"),Kt("mp41"),Kt("cmfc"),Kt("dash")]),dt=(NN,nN)=>{const eN=Math.max(0,NN.minWrittenTimestamp);let tN=Math.max(0,NN.maxWrittenEndTimestamp-eN);return Number.isFinite(tN)||(tN=0),ft("sidx",1,0,[Ae(1),Ae(lO),nt(aO(eN,lO)),nt(0),We(0),We(1),Ae(2147483647&nN),Ae(aO(tN,lO)),Ae(0)])},Lt=NN=>({type:"mdat",largeSize:NN}),Bt=NN=>Ft("moov",void 0,[jt(NN.creationTime,NN.trackDatas),...NN.trackDatas.map((nN=>Tt(nN,NN.creationTime))),NN.isFragmented?OO(NN.trackDatas):null,RO(NN)]),jt=(NN,nN)=>{const eN=Math.max(0,...nN.map((NN=>Math.max(0,aO(PO(NN),lO)+aO(NN.startTimestampOffset??0,lO))))),tN=Math.max(0,...nN.map((NN=>NN.track.id)))+1,ON=!SN(NN)||!SN(eN),VN=ON?nt:Ae;return ft("mvhd",+ON,0,[VN(NN),VN(NN),Ae(lO),VN(eN),Ot(1),tt(1),Array(10).fill(0),Ht(MN),Array(24).fill(0),Ae(tN)])},Tt=(NN,nN)=>{const eN=xO(NN),tN=null!==NN.startTimestampOffset&&0!==NN.startTimestampOffset;return Ft("trak",void 0,[ht(NN,nN),tN?Rt(NN):null,Xt(NN,nN),void 0!==eN.name?Ft("udta",void 0,[Ft("name",[...aN.encode(eN.name)])]):null])},ht=(NN,nN)=>{const eN=Math.max(0,aO(PO(NN),lO)+aO(NN.startTimestampOffset??0,lO)),tN=!SN(nN)||!SN(eN),ON=tN?nt:Ae;let VN;if("video"===NN.type&&NN.track.metadata.transformationMatrix)VN=NN.track.metadata.transformationMatrix;else if("video"===NN.type){const{rotation:nN,flip:eN}=NN.track.metadata;VN=((NN,nN,eN)=>{const[tN,ON,,VN,uN]=NN,KN=Math.abs(tN)*nN+Math.abs(VN)*eN,HN=Math.abs(ON)*nN+Math.abs(uN)*eN;return vN(vN(pN(-nN/2,-eN/2),NN),pN(KN/2,HN/2))})(vN(DN(nN??0),[eN?-1:1,0,0,0,1,0,0,0,1]),NN.info.width,NN.info.height)}else VN=MN;let uN=2;!1!==NN.track.metadata.disposition?.default&&(uN|=1);const KN="video"===NN.type?0:"audio"===NN.type?1:"subtitle"===NN.type?2:Nn(NN);return ft("tkhd",+tN,uN,[ON(nN),ON(nN),Ae(NN.track.id),Ae(0),ON(eN),Array(8).fill(0),We(0),We(KN),tt("audio"===NN.type?1:0),We(0),Ht(VN),Ot("video"===NN.type?NN.info.width:0),Ot("video"===NN.type?NN.info.height:0)])},Rt=NN=>{const nN=NN.startTimestampOffset;if(yN(null!==nN),nN>0){const eN=aO(nN,lO),tN=aO(PO(NN),lO),ON=!SN(eN)||!SN(tN),VN=ON?nt:Ae,uN=ON?et:Nt;return Ft("edts",void 0,[ft("elst",ON?1:0,0,[Ae(2),VN(eN),uN(-1),Ot(1),VN(tN),uN(0),Ot(1)])])}{const tN=aO(-nN,NN.timescale),ON=Math.max(0,aO(PO(NN),lO)+aO(nN,lO)),VN=!((eN=tN)>=-(2**31)&&eN<2**31)||!SN(ON),uN=VN?nt:Ae,KN=VN?et:Nt;return Ft("edts",void 0,[ft("elst",VN?1:0,0,[Ae(1),uN(ON),KN(tN),Ot(1)])])}var eN},Xt=(NN,nN)=>Ft("mdia",void 0,[Yt(NN,nN),it(!0,gt[NN.type],Jt[NN.type]),wt(NN)]),Yt=(NN,nN)=>{const eN=aO(PO(NN),NN.timescale),tN=!SN(nN)||!SN(eN),ON=tN?nt:Ae;return ft("mdhd",+tN,0,[ON(nN),ON(nN),Ae(NN.timescale),ON(eN),We(CO(NN.track.metadata.languageCode??en)),We(0)])},gt={video:"vide",audio:"soun",subtitle:"text"},Jt={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},it=function(NN,nN,eN){let tN=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return ft("hdlr",0,0,[NN?Kt("mhlr"):Ae(0),Kt(nN),Kt(tN),Ae(0),Ae(0),Kt(eN,!0)])},wt=NN=>Ft("minf",void 0,[Zt[NN.type](),bt(),ct(NN)]),Zt={video:()=>ft("vmhd",0,1,[We(0),We(0),We(0),We(0)]),audio:()=>ft("smhd",0,0,[We(0),We(0)]),subtitle:()=>ft("nmhd",0,0)},bt=()=>Ft("dinf",void 0,[Gt()]),Gt=()=>ft("dref",0,0,[Ae(1)],[st()]),st=()=>ft("url ",0,1),ct=NN=>{const nN=NN.compositionTimeOffsetTable.length>1||NN.compositionTimeOffsetTable.some((NN=>0!==NN.sampleCompositionTimeOffset));return Ft("stbl",void 0,[ot(NN),zt(NN),nN?eO(NN):null,nN?tO(NN):null,At(NN),NO(NN),nO(NN),qt(NN)])},ot=NN=>{let nN;if("video"===NN.type)nN=yt(bO(NN.track.source._codec,NN.info.decoderConfig.codec),NN);else if("audio"===NN.type){const eN=sO(NN.track.source._codec,NN.info.decoderConfig.codec,NN.muxer.isQuickTime);yN(eN),nN=vt(eN,NN)}else"subtitle"===NN.type&&(nN=Wt(oO[NN.track.source._codec],NN));return yN(nN),ft("stsd",0,0,[Ae(1)],[nN])},yt=(NN,nN)=>Ft(NN,[Array(6).fill(0),We(1),We(0),We(0),Array(12).fill(0),We(nN.info.width),We(nN.info.height),Ae(4718592),Ae(4718592),Ae(0),We(1),me(18),Kt(sn),Array(13).fill(0),We(nN.info.hasAlphaChannel?32:24),ze(65535)],[GO[nN.track.source._codec]?.(nN)??null,Mt(nN),WN(nN.info.decoderConfig.colorSpace)?null:Dt(nN),Ct(nN)]),Ct=NN=>0===NN.avgBitrate&&0===NN.maxBitrate?null:Ft("btrt",[Ae(0),Ae(NN.maxBitrate),Ae(NN.avgBitrate)]),Mt=NN=>NN.info.pixelAspectRatio.num===NN.info.pixelAspectRatio.den?null:Ft("pasp",[Ae(NN.info.pixelAspectRatio.num),Ae(NN.info.pixelAspectRatio.den)]),Dt=NN=>{const nN=NN.info.decoderConfig.colorSpace;return Ft("colr",[Kt(NN.muxer.isQuickTime?"nclc":"nclx"),We(null!=nN?.primaries?PN[nN.primaries]:2),We(null!=nN?.transfer?EN[nN.transfer]:2),We(null!=nN?.matrix?mN[nN.matrix]:2),NN.muxer.isQuickTime?[]:me((nN?.fullRange?1:0)<<7)])},pt=NN=>{if(!NN.info.decoderConfig)return null;const nN=NN.info.decoderConfig,eN=nN.codec.split("."),tN=Number(eN[1]),ON=Number(eN[2]),VN=(Number(eN[3])<<4)+((eN[4]?Number(eN[4]):1)<<1)+(eN[8]?Number(eN[8]):Number(nN.colorSpace?.fullRange??0)),uN=eN[5]?Number(eN[5]):nN.colorSpace?.primaries?PN[nN.colorSpace.primaries]:1,KN=eN[6]?Number(eN[6]):nN.colorSpace?.transfer?EN[nN.colorSpace.transfer]:1,HN=eN[7]?Number(eN[7]):nN.colorSpace?.matrix?mN[nN.colorSpace.matrix]:1;return ft("vpcC",1,0,[me(tN),me(ON),me(VN),me(uN),me(KN),me(HN),We(0)])},vt=(NN,nN)=>{let eN,tN=0,ON=16;const VN=je.includes(nN.track.source._codec);if(VN){const NN=nN.track.source._codec,{sampleSize:eN}=we(NN);ON=8*eN,ON>16&&(tN=1)}if(nN.muxer.isQuickTime&&(tN=1),0===tN)eN=[Array(6).fill(0),We(1),We(tN),We(0),Ae(0),We(nN.info.numberOfChannels),We(ON),We(0),We(0),We(nN.info.sampleRate<65536?nN.info.sampleRate:0),We(0)];else{const NN=VN?0:-2;eN=[Array(6).fill(0),We(1),We(tN),We(0),Ae(0),We(nN.info.numberOfChannels),We(Math.min(ON,16)),ze(NN),We(0),We(nN.info.sampleRate<65536?nN.info.sampleRate:0),We(0),VN?[Ae(1),Ae(ON/8),Ae(nN.info.numberOfChannels*ON/8)]:[Ae(0),Ae(0),Ae(0)],Ae(2)]}return Ft(NN,eN,[cO(nN.track.source._codec,nN.muxer.isQuickTime)?.(nN)??null,Ct(nN)])},It=NN=>{let nN;switch(NN.track.source._codec){case"aac":nN=64;break;case"mp3":nN=107;break;case"vorbis":nN=221;break;default:throw new Error(`Unhandled audio codec: ${NN.track.source._codec}`)}let eN=[...me(nN),...me(21),...qe(0),...Ae(NN.maxBitrate),...Ae(NN.avgBitrate)];if(NN.info.decoderConfig.description){const nN=QN(NN.info.decoderConfig.description);eN=[...eN,...me(5),...ut(nN.byteLength),...nN]}return eN=[...We(1),...me(0),...me(4),...ut(eN.length),...eN,...me(6),...me(1),...me(2)],eN=[...me(3),...ut(eN.length),...eN],ft("esds",0,0,eN)},St=NN=>Ft("wave",void 0,[kt(NN),Ut(NN),Ft("\\0\\0\\0\\0")]),kt=NN=>Ft("frma",[Kt(sO(NN.track.source._codec,NN.info.decoderConfig.codec,NN.muxer.isQuickTime))]),Ut=NN=>{const{littleEndian:nN}=we(NN.track.source._codec);return Ft("enda",[We(+nN)])},Qt=NN=>{let nN=NN.info.numberOfChannels,eN=3840,tN=NN.info.sampleRate,ON=0,VN=0,uN=new Uint8Array(0);const KN=NN.info.decoderConfig?.description;if(KN){yN(KN.byteLength>=18);const NN=QN(KN),HN=An(NN);nN=HN.outputChannelCount,eN=HN.preSkip,tN=HN.inputSampleRate,ON=HN.outputGain,VN=HN.channelMappingFamily,HN.channelMappingTable&&(uN=HN.channelMappingTable)}return Ft("dOps",[me(0),me(nN),We(eN),Ae(tN),ze(ON),me(VN),...uN])},lt=NN=>{const nN=NN.info.decoderConfig?.description;yN(nN);const eN=QN(nN);return ft("dfLa",0,0,[...eN.subarray(4)])},xt=NN=>{const{littleEndian:nN,sampleSize:eN}=we(NN.track.source._codec);return ft("pcmC",0,0,[me(+nN),me(8*eN)])},Pt=NN=>{yN(NN.info.primingPacket);const nN=(NN=>{if(NN.length<7)return null;if(11!==NN[0]||119!==NN[1])return null;const nN=new Tn(NN);nN.skipBits(16),nN.skipBits(16);const eN=nN.readBits(2);if(3===eN)return null;const tN=nN.readBits(6),ON=nN.readBits(5);if(ON>8)return null;const VN=nN.readBits(3),uN=nN.readBits(3);return 0!==(1&uN)&&1!==uN&&nN.skipBits(2),0!==(4&uN)&&nN.skipBits(2),2===uN&&nN.skipBits(2),{fscod:eN,bsid:ON,bsmod:VN,acmod:uN,lfeon:nN.readBits(1),bitRateCode:Math.floor(tN/2)}})(NN.info.primingPacket.data);if(!nN)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const eN=new Uint8Array(3),tN=new Tn(eN);return tN.writeBits(2,nN.fscod),tN.writeBits(5,nN.bsid),tN.writeBits(3,nN.bsmod),tN.writeBits(3,nN.acmod),tN.writeBits(1,nN.lfeon),tN.writeBits(5,nN.bitRateCode),tN.writeBits(5,0),Ft("dac3",[...eN])},Et=NN=>{yN(NN.info.primingPacket);const nN=(NN=>{if(NN.length<6)return null;if(11!==NN[0]||119!==NN[1])return null;const nN=new Tn(NN);nN.skipBits(16);const eN=nN.readBits(2);if(nN.skipBits(3),0!==eN&&2!==eN)return null;const tN=nN.readBits(11),ON=nN.readBits(2);let VN,uN=0;3===ON?(uN=nN.readBits(2),VN=3):VN=nN.readBits(2);const KN=nN.readBits(3),HN=nN.readBits(1),FN=nN.readBits(5);if(FN<11||FN>16)return null;const fN=ne[VN];let rN;return rN=ON<3?bn[ON]/1e3:Gn[uN]/1e3,{dataRate:Math.round((tN+1)*rN/(16*fN)),substreams:[{fscod:ON,fscod2:uN,bsid:FN,bsmod:0,acmod:KN,lfeon:HN,numDepSub:0,chanLoc:0}]}})(NN.info.primingPacket.data);if(!nN)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let eN=16;for(const uN of nN.substreams)eN+=23,uN.numDepSub>0?eN+=9:eN+=1;const tN=Math.ceil(eN/8),ON=new Uint8Array(tN),VN=new Tn(ON);VN.writeBits(13,nN.dataRate),VN.writeBits(3,nN.substreams.length-1);for(const uN of nN.substreams)VN.writeBits(2,uN.fscod),VN.writeBits(5,uN.bsid),VN.writeBits(1,0),VN.writeBits(1,0),VN.writeBits(3,uN.bsmod),VN.writeBits(3,uN.acmod),VN.writeBits(1,uN.lfeon),VN.writeBits(3,0),VN.writeBits(4,uN.numDepSub),uN.numDepSub>0?VN.writeBits(9,uN.chanLoc):VN.writeBits(1,0);return Ft("dec3",[...ON])},mt=NN=>{yN(NN.info.primingPacket);const nN=fe(NN.info.primingPacket.data);if(!nN)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Ft("ddts",[...Le(nN)])},Wt=(NN,nN)=>Ft(NN,[Array(6).fill(0),We(1)],[yO[nN.track.source._codec](nN),Ct(nN)]),zt=NN=>ft("stts",0,0,[Ae(NN.timeToSampleTable.length),NN.timeToSampleTable.map((NN=>[Ae(NN.sampleCount),Ae(NN.sampleDelta)]))]),qt=NN=>{if(NN.samples.every((NN=>"key"===NN.type)))return null;const nN=[...NN.samples.entries()].filter((NN=>{let[,nN]=NN;return"key"===nN.type}));return ft("stss",0,0,[Ae(nN.length),nN.map((NN=>{let[nN]=NN;return Ae(nN+1)}))])},At=NN=>ft("stsc",0,0,[Ae(NN.compactlyCodedChunkTable.length),NN.compactlyCodedChunkTable.map((NN=>[Ae(NN.firstChunk),Ae(NN.samplesPerChunk),Ae(1)]))]),NO=NN=>{if("audio"===NN.type&&NN.info.requiresPcmTransformation){const{sampleSize:nN}=we(NN.track.source._codec);return ft("stsz",0,0,[Ae(nN*NN.info.numberOfChannels),Ae(NN.samples.reduce(((nN,eN)=>nN+aO(eN.duration,NN.timescale)),0))])}return ft("stsz",0,0,[Ae(0),Ae(NN.samples.length),NN.samples.map((NN=>Ae(NN.size)))])},nO=NN=>NN.finalizedChunks.length>0&&IN(NN.finalizedChunks).offset>=2**32?ft("co64",0,0,[Ae(NN.finalizedChunks.length),NN.finalizedChunks.map((NN=>nt(NN.offset)))]):ft("stco",0,0,[Ae(NN.finalizedChunks.length),NN.finalizedChunks.map((NN=>Ae(NN.offset)))]),eO=NN=>ft("ctts",1,0,[Ae(NN.compositionTimeOffsetTable.length),NN.compositionTimeOffsetTable.map((NN=>[Ae(NN.sampleCount),Nt(NN.sampleCompositionTimeOffset)]))]),tO=NN=>{let nN=1/0,eN=-1/0,tN=1/0,ON=-1/0;yN(NN.compositionTimeOffsetTable.length>0),yN(NN.samples.length>0);for(let uN=0;uN<NN.compositionTimeOffsetTable.length;uN++){const tN=NN.compositionTimeOffsetTable[uN];nN=Math.min(nN,tN.sampleCompositionTimeOffset),eN=Math.max(eN,tN.sampleCompositionTimeOffset)}for(let uN=0;uN<NN.samples.length;uN++){const nN=NN.samples[uN];tN=Math.min(tN,aO(nN.timestamp,NN.timescale)),ON=Math.max(ON,aO(nN.timestamp+nN.duration,NN.timescale))}const VN=Math.max(-nN,0);return ON>=2**31?null:ft("cslg",0,0,[Nt(VN),Nt(nN),Nt(eN),Nt(tN),Nt(ON)])},OO=NN=>Ft("mvex",void 0,NN.map(VO)),VO=NN=>ft("trex",0,0,[Ae(NN.track.id),Ae(1),Ae(0),Ae(0),Ae(0)]),uO=(NN,nN)=>Ft("moof",void 0,[KO(NN),...nN.map(FO)]),KO=NN=>ft("mfhd",0,0,[Ae(NN)]),HO=NN=>{let nN=0,eN=0;const tN="delta"===NN.type;return eN|=+tN,nN|=tN?1:2,nN<<24|eN<<16},FO=NN=>Ft("traf",void 0,[fO(NN),rO(NN),dO(NN)]),fO=NN=>{yN(NN.currentChunk);let nN=0;nN|=8,nN|=16,nN|=32,nN|=131072;const eN=NN.currentChunk.samples[1]??NN.currentChunk.samples[0],tN={duration:eN.timescaleUnitsToNextSample,size:eN.size,flags:HO(eN)};return ft("tfhd",0,131128,[Ae(NN.track.id),Ae(tN.duration),Ae(tN.size),Ae(tN.flags)])},rO=NN=>(yN(NN.currentChunk),ft("tfdt",1,0,[nt(aO(NN.currentChunk.startTimestamp,NN.timescale))])),dO=NN=>{yN(NN.currentChunk);const nN=NN.currentChunk.samples.map((NN=>NN.timescaleUnitsToNextSample)),eN=NN.currentChunk.samples.map((NN=>NN.size)),tN=NN.currentChunk.samples.map(HO),ON=NN.currentChunk.samples.map((nN=>aO(nN.timestamp-nN.decodeTimestamp,NN.timescale))),VN=new Set(nN),uN=new Set(eN),KN=new Set(tN),HN=new Set(ON),FN=2===KN.size&&tN[0]!==tN[1],fN=VN.size>1,rN=uN.size>1,dN=!FN&&KN.size>1,LN=HN.size>1||[...HN].some((NN=>0!==NN));let BN=0;return BN|=1,BN|=4*+FN,BN|=256*+fN,BN|=512*+rN,BN|=1024*+dN,BN|=2048*+LN,ft("trun",1,BN,[Ae(NN.currentChunk.samples.length),Ae(NN.currentChunk.offset-NN.currentChunk.moofOffset||0),FN?Ae(tN[0]):[],NN.currentChunk.samples.map(((NN,VN)=>[fN?Ae(nN[VN]):[],rN?Ae(eN[VN]):[],dN?Ae(tN[VN]):[],LN?Nt(ON[VN]):[]]))])},LO=NN=>ft("tfra",1,0,[Ae(NN.track.id),Ae(63),Ae(NN.finalizedChunks.length),NN.finalizedChunks.map((nN=>[nt(aO(nN.samples[0].timestamp,NN.timescale)),nt(nN.moofOffset),Ae(nN.trafIndex+1),Ae(1),Ae(1)]))]),BO=()=>ft("mfro",0,0,[Ae(0)]),jO=()=>Ft("vtte"),TO=(NN,nN,eN,tN,ON)=>Ft("vttc",void 0,[null!==ON?Ft("vsid",[Nt(ON)]):null,null!==eN?Ft("iden",[...aN.encode(eN)]):null,null!==nN?Ft("ctim",[...aN.encode(xe(nN))]):null,null!==tN?Ft("sttg",[...aN.encode(tN)]):null,Ft("payl",[...aN.encode(NN)])]),hO=NN=>Ft("vtta",[...aN.encode(NN)]),RO=NN=>{const nN=[],eN=NN.format._options.metadataFormat??"auto",tN=NN.output._metadataTags;if("mdir"===eN||"auto"===eN&&!NN.isQuickTime){const NN=iO(tN);NN&&nN.push(NN)}else if("mdta"===eN){const NN=wO(tN);NN&&nN.push(NN)}else("udta"===eN||"auto"===eN&&NN.isQuickTime)&&XO(nN,NN.output._metadataTags);return 0===nN.length?null:Ft("udta",void 0,nN)},XO=(NN,nN)=>{for(const{key:eN,value:tN}of Hn(nN))switch(eN){case"title":NN.push(YO("\\xa9nam",tN));break;case"description":NN.push(YO("\\xa9des",tN));break;case"artist":NN.push(YO("\\xa9ART",tN));break;case"album":NN.push(YO("\\xa9alb",tN));break;case"albumArtist":NN.push(YO("albr",tN));break;case"genre":NN.push(YO("\\xa9gen",tN));break;case"date":NN.push(YO("\\xa9day",tN.toISOString().slice(0,10)));break;case"comment":NN.push(YO("\\xa9cmt",tN));break;case"lyrics":NN.push(YO("\\xa9lyr",tN));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Nn(eN)}if(nN.raw)for(const eN in nN.raw){const tN=nN.raw[eN];null==tN||4!==eN.length||NN.some((NN=>NN.type===eN))||("string"===typeof tN?NN.push(YO(eN,tN)):tN instanceof Uint8Array&&NN.push(Ft(eN,Array.from(tN))))}},YO=(NN,nN)=>{const eN=aN.encode(nN);return Ft(NN,[We(eN.length),We(CO("und")),Array.from(eN)])},gO={"image/jpeg":13,"image/png":14,"image/bmp":27},JO=(NN,nN)=>{const eN=[];for(const{key:tN,value:ON}of Hn(NN))switch(tN){case"title":eN.push({key:nN?"title":"\\xa9nam",value:ZO(ON)});break;case"description":eN.push({key:nN?"description":"\\xa9des",value:ZO(ON)});break;case"artist":eN.push({key:nN?"artist":"\\xa9ART",value:ZO(ON)});break;case"album":eN.push({key:nN?"album":"\\xa9alb",value:ZO(ON)});break;case"albumArtist":eN.push({key:nN?"album_artist":"aART",value:ZO(ON)});break;case"comment":eN.push({key:nN?"comment":"\\xa9cmt",value:ZO(ON)});break;case"genre":eN.push({key:nN?"genre":"\\xa9gen",value:ZO(ON)});break;case"beatsPerMinute":nN||eN.push({key:"tmpo",value:Ft("data",[Ae(21),Ae(0),We(ON)])});break;case"lyrics":eN.push({key:nN?"lyrics":"\\xa9lyr",value:ZO(ON)});break;case"date":eN.push({key:nN?"date":"\\xa9day",value:ZO(ON.toISOString().slice(0,10))});break;case"images":for(const NN of ON)"coverFront"===NN.kind&&eN.push({key:"covr",value:Ft("data",[Ae(gO[NN.mimeType]??0),Ae(0),Array.from(NN.data)])});break;case"trackNumber":if(nN){const nN=void 0!==NN.tracksTotal?`${ON}/${NN.tracksTotal}`:ON.toString();eN.push({key:"track",value:ZO(nN)})}else eN.push({key:"trkn",value:Ft("data",[Ae(0),Ae(0),We(0),We(ON),We(NN.tracksTotal??0),We(0)])});break;case"discNumber":nN||eN.push({key:"disc",value:Ft("data",[Ae(0),Ae(0),We(0),We(ON),We(NN.discsTotal??0),We(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:Nn(tN)}if(NN.raw)for(const tN in NN.raw){const ON=NN.raw[tN];null==ON||!nN&&4!==tN.length||eN.some((NN=>NN.key===tN))||("string"===typeof ON?eN.push({key:tN,value:ZO(ON)}):ON instanceof Uint8Array?eN.push({key:tN,value:Ft("data",[Ae(0),Ae(0),Array.from(ON)])}):ON instanceof Bn&&eN.push({key:tN,value:Ft("data",[Ae(gO[ON.mimeType]??0),Ae(0),Array.from(ON.data)])}))}return eN},iO=NN=>{const nN=JO(NN,!1);return 0===nN.length?null:ft("meta",0,0,void 0,[it(!1,"mdir","","appl"),Ft("ilst",void 0,nN.map((NN=>Ft(NN.key,void 0,[NN.value]))))])},wO=NN=>{const nN=JO(NN,!0);return 0===nN.length?null:Ft("meta",void 0,[it(!1,"mdta",""),ft("keys",0,0,[Ae(nN.length)],nN.map((NN=>Ft("mdta",[...aN.encode(NN.key)])))),Ft("ilst",void 0,nN.map(((NN,nN)=>{const eN=String.fromCharCode(...Ae(nN+1));return Ft(eN,void 0,[NN.value])})))])},ZO=NN=>Ft("data",[Ae(1),Ae(0),...aN.encode(NN)]),bO=(NN,nN)=>{switch(NN){case"avc":return nN.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return nN}},GO={avc:NN=>NN.info.decoderConfig&&Ft("avcC",[...QN(NN.info.decoderConfig.description)]),hevc:NN=>NN.info.decoderConfig&&Ft("hvcC",[...QN(NN.info.decoderConfig.description)]),vp8:pt,vp9:pt,av1:NN=>Ft("av1C",Je(NN.info.decoderConfig.codec)),prores:null},sO=(NN,nN,eN)=>{switch(NN){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return nN}if(eN)switch(NN){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(NN){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},cO=(NN,nN)=>{switch(NN){case"aac":case"mp3":case"vorbis":return It;case"opus":return Qt;case"flac":return lt;case"ac3":return Pt;case"eac3":return Et;case"dts":return mt}if(nN)switch(NN){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return St}else switch(NN){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return xt}return null},oO={webvtt:"wvtt"},yO={webvtt:NN=>Ft("vttC",[...aN.encode(NN.info.config.description)])},CO=NN=>{yN(3===NN.length);let nN=0;for(let eN=0;eN<3;eN++)nN<<=5,nN+=NN.charCodeAt(eN)-96;return nN};class MO{constructor(NN,nN){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,NN._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=NN,NN._setMonotonicity(nN),NN._writerAcquired=!0}start(){yN(!this.started),this.target._start(),this.started=!0}write(NN){yN(this.started&&!this.finalized),this.maybeTrackWrites(NN),this.target._write(NN,this.pos),this.pos+=NN.byteLength}seek(NN){this.pos=NN}getPos(){return this.pos}async flush(){return yN(this.started&&!this.finalized),this.target._flush()}async finalize(){yN(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(NN){if(!this.trackedWrites)return;let nN=this.getPos();if(nN<this.trackedStart){if(nN+NN.byteLength<=this.trackedStart)return;NN=NN.subarray(this.trackedStart-nN),nN=0}const eN=nN+NN.byteLength-this.trackedStart;let tN=this.trackedWrites.byteLength;for(;tN<eN;)tN*=2;if(tN!==this.trackedWrites.byteLength){const NN=new Uint8Array(tN);NN.set(this.trackedWrites,0),this.trackedWrites=NN}this.trackedWrites.set(NN,nN-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,nN+NN.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const NN={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,NN}}eN(13);class DO extends dn{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(NN){!1!==this._monotonicity&&(this._monotonicity=NN)}_dispatchWrite(NN,nN){this.onwrite?.(NN,nN),this._emit("write",{start:NN,end:nN})}slice(NN){if(!Number.isInteger(NN)||NN<0)throw new TypeError("offset must be a non-negative integer.");return new kO(this,NN)}}const pO=65536,vO=2**32;class IO extends DO{constructor(){let NN=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!NN||"object"!==typeof NN)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==NN.onFinalize&&"function"!==typeof NN.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=NN,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(pO,{maxByteLength:vO})}catch{this._buffer=new ArrayBuffer(pO),this._supportsResize=!1}else this._buffer=new ArrayBuffer(pO);this._bytes=new Uint8Array(this._buffer)}_ensureSize(NN){let nN=this._buffer.byteLength;for(;nN<NN;)nN*=2;if(nN!==this._buffer.byteLength){if(nN>vO)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(nN);else{const NN=new ArrayBuffer(nN),eN=new Uint8Array(NN);eN.set(this._bytes,0),this._buffer=NN,this._bytes=eN}}}_start(){}_write(NN,nN){this._ensureSize(nN+NN.byteLength),this._bytes.set(NN,nN),this._maxPos=Math.max(this._maxPos,nN+NN.byteLength),this._dispatchWrite(nN,nN+NN.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(NN,nN){return this._bytes.slice(NN,nN)}}class SO extends DO{_start(){}_write(NN,nN){this._dispatchWrite(nN,nN+NN.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class kO extends DO{constructor(NN,nN){super(),this._baseTarget=NN,this._offset=nN}_start(){}_write(NN,nN){this._baseTarget._write(NN,this._offset+nN),this._dispatchWrite(nN,nN+NN.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(NN){super._setMonotonicity(NN),this._baseTarget._setMonotonicity(NN)}}class UO{constructor(NN,nN){if(this.rootPath=NN,this.getTarget=nN,"string"!==typeof NN)throw new TypeError("rootPath must be a string.");if("function"!==typeof nN)throw new TypeError("getTarget must be a function.")}}const QO=NN=>{const nN=NN.filePos,eN=Se(NN,9),tN=new Tn(eN);if(4095!==tN.readBits(12))return null;tN.skipBits(1);if(0!==tN.readBits(2))return null;const ON=tN.readBits(1),VN=tN.readBits(2)+1,uN=tN.readBits(4);if(15===uN)return null;tN.skipBits(1);const KN=tN.readBits(3);if(0===KN)throw new Error("ADTS frames with channel configuration 0 are not supported.");tN.skipBits(1),tN.skipBits(1),tN.skipBits(1),tN.skipBits(1);const HN=tN.readBits(13);tN.skipBits(11);const FN=tN.readBits(2)+1;if(1!==FN)throw new Error("ADTS frames with more than one AAC frame are not supported.");let fN=null;return 1===ON?NN.filePos-=2:fN=tN.readBits(16),{objectType:VN,samplingFrequencyIndex:uN,channelConfiguration:KN,frameLength:HN,numberOfAacFrames:FN,crcCheck:fN,startPos:nN}},lO=57600,xO=NN=>{const nN={},eN=NN.track;return void 0!==eN.metadata.name&&(nN.name=eN.metadata.name),nN},aO=function(NN,nN){const eN=NN*nN;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(eN):eN},PO=NN=>{if(0===NN.samples.length)return 0;let nN=1/0,eN=-1/0;for(let tN=0;tN<NN.samples.length;tN++){const ON=NN.samples[tN];ON.timestamp<nN&&(nN=ON.timestamp),ON.timestamp+ON.duration>eN&&(eN=ON.timestamp+ON.duration)}return nN===1/0?0:eN-nN};class EO extends Qe{constructor(NN,nN){super(NN),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new IO,this.auxWriter=new MO(this.auxTarget,!1),this.auxBoxWriter=new ae(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=AN(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=nN,this.formatOptions={...nN._options},this.isQuickTime=nN instanceof hV,this.isCmaf=nN instanceof TV,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(nN instanceof TV?1/0:1),this.auxWriter.start()}async start(){const NN=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((NN=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:NN instanceof IO)),this.boxWriter=new ae(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof IO&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const NN=await this.output._getInitTarget(),nN=new MO(NN,!0);nN.start(),this.initWriter=nN,this.initBoxWriter=new ae(nN)}const nN=this.output.tracks.some((NN=>NN.isVideoTrack()&&"avc"===NN.source._codec));{const NN=this.initBoxWriter??this.boxWriter;if(yN(NN),this.formatOptions.onFtyp&&NN.writer.startTrackingWrites(),NN.writeBox((NN=>{const nN=512;return NN.isQuickTime?Ft("ftyp",[Kt("qt  "),Ae(nN),Kt("qt  ")]):NN.fragmented?NN.cmaf?Ft("ftyp",[Kt("iso5"),Ae(nN),Kt("iso5"),Kt("iso6"),Kt("mp41"),Kt("cmfc"),Kt("dash")]):Ft("ftyp",[Kt("iso5"),Ae(nN),Kt("iso5"),Kt("iso6"),Kt("mp41")]):Ft("ftyp",[Kt("isom"),Ae(nN),Kt("isom"),NN.holdsAvc?Kt("avc1"):[],Kt("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:nN,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:nN,start:eN}=NN.writer.stopTrackingWrites();this.formatOptions.onFtyp(nN,eN)}this.ftypSize=NN.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const eN of this.output.tracks)if(void 0===eN.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(yN(this.writer),yN(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Lt(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const eN of this.output.tracks)eN.isVideoTrack()&&eN.metadata.decoderConfig?this.getVideoTrackData(eN,eN.metadata.primingPacket??null,{decoderConfig:eN.metadata.decoderConfig}):eN.isAudioTrack()&&eN.metadata.decoderConfig&&this.getAudioTrackData(eN,eN.metadata.primingPacket??null,{decoderConfig:eN.metadata.decoderConfig});NN()}allTracksAreKnown(){for(const NN of this.output.tracks)if(!NN.source._closed&&!this.trackDatas.some((nN=>nN.track===NN)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const NN=this.trackDatas.map((NN=>{if("video"===NN.type)return NN.info.decoderConfig.codec;if("audio"===NN.type)return NN.info.decoderConfig.codec;return{webvtt:"wvtt"}[NN.track.source._codec]}));return(NN=>{let nN=(NN.hasVideo?"video/":NN.hasAudio?"audio/":"application/")+(NN.isQuickTime?"quicktime":"mp4");NN.codecStrings.length>0&&(nN+=`; codecs="${[...new Set(NN.codecStrings)].join(", ")}"`);return nN})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((NN=>"video"===NN.type)),hasAudio:this.trackDatas.some((NN=>"audio"===NN.type)),codecStrings:NN})}getVideoTrackData(NN,nN,eN){const tN=this.trackDatas.find((nN=>nN.track===NN));if(tN)return tN;ye(eN,NN.source._codec),yN(eN),yN(eN.decoderConfig);const ON={...eN.decoderConfig};yN(void 0!==ON.codedWidth),yN(void 0!==ON.codedHeight);let VN=!1;if("avc"!==NN.source._codec||ON.description){if("hevc"===NN.source._codec&&!ON.description){if(!nN)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const NN=Qn(nN.data);if(!NN)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");ON.description=(NN=>{const nN=[];nN.push(NN.configurationVersion),nN.push((3&NN.generalProfileSpace)<<6|(1&NN.generalTierFlag)<<5|31&NN.generalProfileIdc),nN.push(NN.generalProfileCompatibilityFlags>>>24&255),nN.push(NN.generalProfileCompatibilityFlags>>>16&255),nN.push(NN.generalProfileCompatibilityFlags>>>8&255),nN.push(255&NN.generalProfileCompatibilityFlags),nN.push(...NN.generalConstraintIndicatorFlags),nN.push(255&NN.generalLevelIdc),nN.push(240|NN.minSpatialSegmentationIdc>>8&15),nN.push(255&NN.minSpatialSegmentationIdc),nN.push(252|3&NN.parallelismType),nN.push(252|3&NN.chromaFormatIdc),nN.push(248|7&NN.bitDepthLumaMinus8),nN.push(248|7&NN.bitDepthChromaMinus8),nN.push(NN.avgFrameRate>>8&255),nN.push(255&NN.avgFrameRate),nN.push((3&NN.constantFrameRate)<<6|(7&NN.numTemporalLayers)<<3|(1&NN.temporalIdNested)<<2|3&NN.lengthSizeMinusOne),nN.push(255&NN.arrays.length);for(const eN of NN.arrays){nN.push((1&eN.arrayCompleteness)<<7|63&eN.nalUnitType),nN.push(eN.nalUnits.length>>8&255),nN.push(255&eN.nalUnits.length);for(const NN of eN.nalUnits){nN.push(NN.length>>8&255),nN.push(255&NN.length);for(let eN=0;eN<NN.length;eN++)nN.push(NN[eN])}}return new Uint8Array(nN)})(NN),VN=!0}}else{if(!nN)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const NN=vn(nN.data);if(!NN)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");ON.description=(NN=>{const nN=[];nN.push(NN.configurationVersion),nN.push(NN.avcProfileIndication),nN.push(NN.profileCompatibility),nN.push(NN.avcLevelIndication),nN.push(252|3&NN.lengthSizeMinusOne),nN.push(224|31&NN.sequenceParameterSets.length);for(const eN of NN.sequenceParameterSets){const NN=eN.byteLength;nN.push(NN>>8),nN.push(255&NN);for(let tN=0;tN<NN;tN++)nN.push(eN[tN])}nN.push(NN.pictureParameterSets.length);for(const eN of NN.pictureParameterSets){const NN=eN.byteLength;nN.push(NN>>8),nN.push(255&NN);for(let tN=0;tN<NN;tN++)nN.push(eN[tN])}if((100===NN.avcProfileIndication||110===NN.avcProfileIndication||122===NN.avcProfileIndication||144===NN.avcProfileIndication)&&null!==NN.chromaFormat){yN(null!==NN.bitDepthLumaMinus8),yN(null!==NN.bitDepthChromaMinus8),yN(null!==NN.sequenceParameterSetExt),nN.push(252|3&NN.chromaFormat),nN.push(248|7&NN.bitDepthLumaMinus8),nN.push(248|7&NN.bitDepthChromaMinus8),nN.push(NN.sequenceParameterSetExt.length);for(const eN of NN.sequenceParameterSetExt){const NN=eN.byteLength;nN.push(NN>>8),nN.push(255&NN);for(let tN=0;tN<NN;tN++)nN.push(eN[tN])}}return new Uint8Array(nN)})(NN),VN=!0}const uN=((NN,nN)=>{const eN=NN<0?-1:1;let tN=0,ON=1,VN=1,uN=0,KN=NN=Math.abs(NN);for(;;){const NN=Math.floor(KN),HN=NN*VN+tN,FN=NN*uN+ON;if(FN>nN)return{num:eN*VN,den:uN};if(tN=VN,ON=uN,VN=HN,uN=FN,KN=1/(KN-NN),!isFinite(KN))break}return{num:eN*VN,den:uN}})(1/(NN.metadata.frameRate??lO),1e6).den,KN=ON.displayAspectWidth,HN=ON.displayAspectHeight,FN=void 0===KN||void 0===HN?{num:1,den:1}:fn({num:KN*ON.codedHeight,den:HN*ON.codedWidth}),fN="ap4h"===ON.codec||"ap4x"===ON.codec,rN={muxer:this,track:NN,type:"video",info:{width:ON.codedWidth,height:ON.codedHeight,pixelAspectRatio:FN,decoderConfig:ON,requiresAnnexBTransformation:VN,hasAlphaChannel:fN},timescale:uN,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:NN.source._nominalBitrate??NN.metadata.averageBitrate??0,maxBitrate:NN.source._nominalBitrate??NN.metadata.bitrate??0};return this.trackDatas.push(rN),this.trackDatas.sort(((NN,nN)=>NN.track.id-nN.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),rN}getAudioTrackData(NN,nN,eN){const tN=this.trackDatas.find((nN=>nN.track===NN));if(tN)return tN;Me(eN,NN.source._codec),yN(eN),yN(eN.decoderConfig);const ON={...eN.decoderConfig};let VN=!1;if("aac"===NN.source._codec&&!ON.description){if(!nN)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const NN=QO(ve.tempFromBytes(nN.data));if(!NN)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const eN=hn[NN.samplingFrequencyIndex],tN=Rn[NN.channelConfiguration];if(void 0===eN||void 0===tN)throw new Error("Invalid ADTS frame header.");ON.description=Xn({objectType:NN.objectType,outputSampleRate:eN,outputNumberOfChannels:tN}),VN=!0}if(!nN){if("ac3"===NN.source._codec||"eac3"===NN.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===NN.source._codec)throw new Error("DTS requires a priming packet.")}const uN={muxer:this,track:NN,type:"audio",info:{numberOfChannels:eN.decoderConfig.numberOfChannels,sampleRate:eN.decoderConfig.sampleRate,decoderConfig:ON,requiresPcmTransformation:!this.isFragmented&&je.includes(NN.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:VN,primingPacket:nN},timescale:ON.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:NN.source._nominalBitrate??NN.metadata.averageBitrate??0,maxBitrate:NN.source._nominalBitrate??NN.metadata.bitrate??0};return this.trackDatas.push(uN),this.trackDatas.sort(((NN,nN)=>NN.track.id-nN.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),uN}getSubtitleTrackData(NN,nN){const eN=this.trackDatas.find((nN=>nN.track===NN));if(eN)return eN;De(nN),yN(nN),yN(nN.config);const tN={muxer:this,track:NN,type:"subtitle",info:{config:nN.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:NN.source._nominalBitrate??NN.metadata.averageBitrate??0,maxBitrate:NN.source._nominalBitrate??NN.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(tN),this.trackDatas.sort(((NN,nN)=>NN.track.id-nN.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),tN}async addEncodedVideoPacket(NN,nN,eN){const tN=await this.mutex.acquire();try{const tN=this.getVideoTrackData(NN,nN,eN);let ON=nN.data;if(tN.info.requiresAnnexBTransformation){const NN=[...Cn(ON)].map((NN=>ON.subarray(NN.offset,NN.offset+NN.length)));if(0===NN.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");ON=pn(NN,4)}this.validateTimestamp(tN.track,nN.timestamp,"key"===nN.type);const VN=this.createSampleForTrack(tN,ON,nN.timestamp,nN.duration,nN.type);await this.registerSample(tN,VN)}finally{tN()}}async addEncodedAudioPacket(NN,nN,eN){const tN=await this.mutex.acquire();try{const tN=this.getAudioTrackData(NN,nN,eN);let ON=nN.data;if(tN.info.requiresAdtsStripping){const NN=QO(ve.tempFromBytes(ON));if(!NN)throw new Error("Expected ADTS frame, didn\'t get one.");const nN=null===NN.crcCheck?7:9;ON=ON.subarray(nN)}this.validateTimestamp(tN.track,nN.timestamp,"key"===nN.type);let VN=nN.timestamp,uN=nN.duration;if(tN.info.requiresPcmTransformation){const NN=we(tN.info.decoderConfig.codec).sampleSize*tN.info.numberOfChannels;if(uN=ON.byteLength/NN/tN.info.sampleRate,null!==tN.info.expectedNextPcmPacketTimestamp){const NN=VN-tN.info.expectedNextPcmPacketTimestamp;if(NN<.01)VN=tN.info.expectedNextPcmPacketTimestamp;else{const nN=await this.padWithSilence(tN,tN.info.expectedNextPcmPacketTimestamp,NN);VN=tN.info.expectedNextPcmPacketTimestamp+nN}}tN.info.expectedNextPcmPacketTimestamp=VN+uN}const KN=this.createSampleForTrack(tN,ON,VN,uN,nN.type);await this.registerSample(tN,KN)}finally{tN()}}async padWithSilence(NN,nN,eN){const tN=aO(eN,NN.timescale);if(eN=tN/NN.timescale,tN>0){const{sampleSize:ON,silentValue:VN}=we(NN.info.decoderConfig.codec),uN=tN*NN.info.numberOfChannels,KN=new Uint8Array(ON*uN).fill(VN),HN=this.createSampleForTrack(NN,new Uint8Array(KN.buffer),nN,eN,"key");await this.registerSample(NN,HN)}return eN}async addSubtitleCue(NN,nN,eN){const tN=await this.mutex.acquire();try{const tN=this.getSubtitleTrackData(NN,eN);this.validateTimestamp(tN.track,nN.timestamp,!0),"webvtt"===NN.source._codec&&(tN.cueQueue.push(nN),await this.processWebVTTCues(tN,nN.timestamp))}finally{tN()}}async processWebVTTCues(NN,nN){for(;NN.cueQueue.length>0;){NN.lastCueEndTimestamp??=Math.min(0,NN.cueQueue[0].timestamp);const eN=new Set([]);for(const HN of NN.cueQueue)yN(HN.timestamp<=nN),yN(NN.lastCueEndTimestamp<=HN.timestamp+HN.duration),eN.add(Math.max(HN.timestamp,NN.lastCueEndTimestamp)),eN.add(HN.timestamp+HN.duration);const tN=[...eN].sort(((NN,nN)=>NN-nN)),ON=tN[0],VN=tN[1]??ON;if(nN<VN)break;if(NN.lastCueEndTimestamp<ON){this.auxWriter.seek(0);const nN=jO();this.auxBoxWriter.writeBox(nN);const eN=this.auxTarget._getSlice(0,this.auxWriter.getPos()),tN=this.createSampleForTrack(NN,eN,NN.lastCueEndTimestamp,ON-NN.lastCueEndTimestamp,"key");await this.registerSample(NN,tN),NN.lastCueEndTimestamp=ON}this.auxWriter.seek(0);for(let nN=0;nN<NN.cueQueue.length;nN++){const eN=NN.cueQueue[nN];if(eN.timestamp>=VN)break;le.lastIndex=0;const tN=le.test(eN.text),uN=eN.timestamp+eN.duration;let KN=NN.cueToSourceId.get(eN);if(void 0===KN&&VN<uN&&(KN=NN.nextSourceId++,NN.cueToSourceId.set(eN,KN)),eN.notes){const NN=hO(eN.notes);this.auxBoxWriter.writeBox(NN)}const HN=TO(eN.text,tN?ON:null,eN.identifier??null,eN.settings??null,KN??null);this.auxBoxWriter.writeBox(HN),uN===VN&&NN.cueQueue.splice(nN--,1)}const uN=this.auxTarget._getSlice(0,this.auxWriter.getPos()),KN=this.createSampleForTrack(NN,uN,ON,VN-ON,"key");await this.registerSample(NN,KN),NN.lastCueEndTimestamp=VN}}createSampleForTrack(NN,nN,eN,tN,ON){return{timestamp:eN,decodeTimestamp:eN,duration:tN,data:nN,size:nN.byteLength,type:ON,timescaleUnitsToNextSample:aO(tN,NN.timescale)}}processTimestamps(NN,nN){if(0===NN.timestampProcessingQueue.length)return;if("audio"===NN.type&&NN.info.requiresPcmTransformation){yN(!this.isFragmented),NN.startTimestampOffset??=NN.timestampProcessingQueue[0].timestamp;let nN=0;for(let eN=0;eN<NN.timestampProcessingQueue.length;eN++){const tN=NN.timestampProcessingQueue[eN];nN+=aO(tN.duration,NN.timescale)}if(0===NN.timeToSampleTable.length)NN.timeToSampleTable.push({sampleCount:nN,sampleDelta:1});else{IN(NN.timeToSampleTable).sampleCount+=nN}return void(NN.timestampProcessingQueue.length=0)}const eN=NN.timestampProcessingQueue.map((NN=>NN.timestamp)).sort(((NN,nN)=>NN-nN));this.isFragmented?NN.startTimestampOffset??=Math.min(eN[0],0):NN.startTimestampOffset??=eN[0];for(let tN=0;tN<NN.timestampProcessingQueue.length;tN++){const nN=NN.timestampProcessingQueue[tN];nN.decodeTimestamp=eN[tN];const ON=aO(nN.timestamp-nN.decodeTimestamp,NN.timescale),VN=aO(nN.duration,NN.timescale);if(null!==NN.lastTimescaleUnits){yN(NN.lastSample);const eN=aO(nN.decodeTimestamp,NN.timescale,!1),tN=Math.round(eN-NN.lastTimescaleUnits);if(yN(tN>=0),NN.lastTimescaleUnits+=tN,NN.lastSample.timescaleUnitsToNextSample=tN,!this.isFragmented){let nN=IN(NN.timeToSampleTable);if(yN(nN),1===nN.sampleCount){nN.sampleDelta=tN;const eN=NN.timeToSampleTable[NN.timeToSampleTable.length-2];eN&&eN.sampleDelta===tN&&(eN.sampleCount++,NN.timeToSampleTable.pop(),nN=eN)}else nN.sampleDelta!==tN&&(nN.sampleCount--,NN.timeToSampleTable.push(nN={sampleCount:1,sampleDelta:tN}));nN.sampleDelta===VN?nN.sampleCount++:NN.timeToSampleTable.push({sampleCount:1,sampleDelta:VN});const eN=IN(NN.compositionTimeOffsetTable);yN(eN),eN.sampleCompositionTimeOffset===ON?eN.sampleCount++:NN.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:ON})}}else NN.lastTimescaleUnits=aO(nN.decodeTimestamp,NN.timescale,!1),this.isFragmented||(NN.timeToSampleTable.push({sampleCount:1,sampleDelta:VN}),NN.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:ON}));NN.lastSample=nN}if(NN.timestampProcessingQueue.length=0,yN(NN.lastSample),yN(null!==NN.lastTimescaleUnits),void 0!==nN&&0===NN.lastSample.timescaleUnitsToNextSample){yN("key"===nN.type);const eN=aO(nN.timestamp,NN.timescale,!1),tN=Math.round(eN-NN.lastTimescaleUnits);NN.lastSample.timescaleUnitsToNextSample=tN}}async registerSample(NN,nN){"key"===nN.type&&this.processTimestamps(NN,nN),NN.timestampProcessingQueue.push(nN),this.isFragmented?(NN.sampleQueue.push(nN),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(NN,nN):await this.addSampleToTrack(NN,nN)}async addSampleToTrack(NN,nN){if(!this.isFragmented&&(NN.samples.push(nN),"reserve"===this.fastStart)){const nN=NN.track.metadata.maximumPacketCount;if(yN(void 0!==nN),NN.samples.length>nN)throw new Error(`Track #${NN.track.id} has already reached the maximum packet count (${nN}). Either add less packets or increase the maximum packet count.`)}let eN=!1;if(NN.currentChunk){NN.currentChunk.startTimestamp=Math.min(NN.currentChunk.startTimestamp,nN.timestamp);const tN=nN.timestamp-NN.currentChunk.startTimestamp;if(this.isFragmented){const ON=this.trackDatas.every((eN=>{if(NN===eN)return"key"===nN.type;const tN=eN.sampleQueue[0];return tN?"key"===tN.type:eN.closed}));tN>=this.minimumFragmentDuration&&ON&&nN.timestamp>this.maxWrittenTimestamp&&(eN=!0,await this.finalizeFragment())}else eN=tN>=.5}else eN=!0;eN&&(NN.currentChunk&&await this.finalizeCurrentChunk(NN),NN.currentChunk={startTimestamp:nN.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),yN(NN.currentChunk),NN.currentChunk.samples.push(nN),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,nN.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,nN.timestamp+nN.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,nN.timestamp))}async finalizeCurrentChunk(NN){if(yN(!this.isFragmented),yN(this.writer),!NN.currentChunk)return;NN.finalizedChunks.push(NN.currentChunk),this.finalizedChunks.push(NN.currentChunk);let nN=NN.currentChunk.samples.length;if("audio"===NN.type&&NN.info.requiresPcmTransformation&&(nN=NN.currentChunk.samples.reduce(((nN,eN)=>nN+aO(eN.duration,NN.timescale)),0)),0!==NN.compactlyCodedChunkTable.length&&IN(NN.compactlyCodedChunkTable).samplesPerChunk===nN||NN.compactlyCodedChunkTable.push({firstChunk:NN.finalizedChunks.length,samplesPerChunk:nN}),"in-memory"!==this.fastStart){NN.currentChunk.offset=this.writer.getPos();for(const nN of NN.currentChunk.samples)yN(nN.data),this.writer.write(nN.data),nN.data=null;await this.writer.flush()}else NN.currentChunk.offset=0}async interleaveSamples(){let NN=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(yN(this.isFragmented),NN||this.allTracksAreKnown())NN:for(;;){let nN=null,eN=1/0;for(const ON of this.trackDatas){if(!NN&&0===ON.sampleQueue.length&&!ON.closed)break NN;ON.sampleQueue.length>0&&ON.sampleQueue[0].timestamp<eN&&(nN=ON,eN=ON.sampleQueue[0].timestamp)}if(!nN)break;const tN=nN.sampleQueue.shift();await this.addSampleToTrack(nN,tN)}}async finalizeFragment(){let NN=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(yN(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const NN=this.initBoxWriter??this.boxWriter;yN(NN),this.formatOptions.onMoov&&NN.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const nN=Bt(this);if(NN.writeBox(nN),this.formatOptions.onMoov){const{data:nN,start:eN}=NN.writer.stopTrackingWrites();this.formatOptions.onMoov(nN,eN)}if(this.isCmaf){yN(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new ae(this.writer);const NN=this.boxWriter.measureBox(rt()),nN=this.boxWriter.measureBox(dt(this,0));this.segmentHeaderSize=NN+nN,this.writer.seek(this.segmentHeaderSize)}}yN(this.writer),yN(this.boxWriter);const nN=this.trackDatas.filter((NN=>NN.currentChunk));if(0===nN.length)return void(NN&&await this.writer.flush());const eN=this.nextFragmentNumber++,tN=uO(eN,nN),ON=this.writer.getPos(),VN=ON+this.boxWriter.measureBox(tN);let uN=VN+8,KN=1/0;for(let dN=0;dN<nN.length;dN++){const NN=nN[dN];yN(NN.currentChunk),yN(null!==NN.startTimestampOffset),NN.currentChunk.offset=uN,NN.currentChunk.moofOffset=ON,NN.currentChunk.trafIndex=dN,NN.currentChunk.startTimestamp-=NN.startTimestampOffset;for(const nN of NN.currentChunk.samples)uN+=nN.size,nN.timestamp-=NN.startTimestampOffset,nN.decodeTimestamp-=NN.startTimestampOffset;KN=Math.min(KN,NN.currentChunk.startTimestamp)}const HN=uN-VN,FN=HN>=2**32;if(FN)for(const dN of nN)dN.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const fN=uO(eN,nN);if(this.boxWriter.writeBox(fN),this.formatOptions.onMoof){const{data:NN,start:nN}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(NN,nN,KN)}yN(this.writer.getPos()===VN),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const rN=Lt(FN);rN.size=HN,this.boxWriter.writeBox(rN),this.writer.seek(VN+(FN?16:8));for(const dN of nN)for(const NN of dN.currentChunk.samples)this.writer.write(NN.data),NN.data=null;if(this.formatOptions.onMdat){const{data:NN,start:nN}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(NN,nN)}for(const dN of nN)dN.finalizedChunks.push(dN.currentChunk),this.finalizedChunks.push(dN.currentChunk),dN.currentChunk=null;NN&&await this.writer.flush()}async registerSampleFastStartReserve(NN,nN){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(NN,nN)):NN.sampleQueue.push(nN)}async createFastStartReserveMdat(){yN(this.writer),yN(this.boxWriter),this.ensureOneEnabledTrack();const NN=Bt(this),nN=this.boxWriter.measureBox(NN)+this.computeSampleTableSizeUpperBound()+4096;yN(null!==this.ftypSize),this.writer.seek(this.ftypSize+nN),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Lt(!0),this.boxWriter.writeBox(this.mdat);for(const eN of this.trackDatas){for(const NN of eN.sampleQueue)await this.addSampleToTrack(eN,NN);eN.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){yN("reserve"===this.fastStart);let NN=0;for(const nN of this.trackDatas){const eN=nN.track.metadata.maximumPacketCount;yN(void 0!==eN),NN+=8*Math.ceil(2/3*eN),NN+=4*eN,NN+=8*Math.ceil(2/3*eN),NN+=12*Math.ceil(2/3*eN),NN+=4*eN,NN+=8*eN}return NN}async onTrackClose(NN){const nN=await this.mutex.acquire(),eN=this.trackDatas.find((nN=>nN.track===NN));eN&&(eN.closed=!0,"subtitle"===eN.type&&"webvtt"===NN.source._codec&&await this.processWebVTTCues(eN,1/0),this.processTimestamps(eN)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),nN()}ensureOneEnabledTrack(){for(const NN of["video","audio","subtitle"]){const nN=this.trackDatas.filter((nN=>nN.type===NN));if(0===nN.length)continue;if(!nN.some((NN=>!1!==NN.track.metadata.disposition?.default))){const NN=nN[0];NN.track.metadata.disposition={...NN.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){yN(this.isFragmented);const NN=await this.mutex.acquire();try{for(const NN of this.trackDatas)"subtitle"===NN.type&&"webvtt"===NN.track.source._codec&&await this.processWebVTTCues(NN,1/0),this.processTimestamps(NN);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{NN()}}async finalize(){const NN=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const eN of this.trackDatas)eN.closed=!0,"subtitle"===eN.type&&"webvtt"===eN.track.source._codec&&await this.processWebVTTCues(eN,1/0),this.processTimestamps(eN);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const eN of this.trackDatas){await this.finalizeCurrentChunk(eN);const NN=PO(eN);if(NN>0){let nN=0;for(const NN of eN.samples)nN+=NN.size;eN.avgBitrate=Math.round(8*nN/NN)}else eN.avgBitrate=0;let nN=0,tN=0,ON=0;for(let VN=0;VN<eN.samples.length;VN++){const NN=eN.samples[VN];for(tN+=NN.size;NN.decodeTimestamp-eN.samples[nN].decodeTimestamp>=1;)tN-=eN.samples[nN].size,nN++;ON=Math.max(ON,tN)}if(eN.maxBitrate=8*ON,null!==eN.startTimestampOffset)for(let VN=0;VN<eN.samples.length;VN++){const NN=eN.samples[VN];NN.timestamp-=eN.startTimestampOffset,NN.decodeTimestamp-=eN.startTimestampOffset}}if(yN(this.writer),yN(this.boxWriter),"in-memory"===this.fastStart){let NN;this.mdat=Lt(!1);for(let eN=0;eN<2;eN++){const nN=Bt(this),eN=this.boxWriter.measureBox(nN);NN=this.boxWriter.measureBox(this.mdat);let tN=this.writer.getPos()+eN+NN;for(const ON of this.finalizedChunks){ON.offset=tN;for(const{data:nN}of ON.samples)yN(nN),tN+=nN.byteLength,NN+=nN.byteLength}if(tN<2**32)break;NN>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const nN=Bt(this);if(this.boxWriter.writeBox(nN),this.formatOptions.onMoov){const{data:NN,start:nN}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(NN,nN)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=NN,this.boxWriter.writeBox(this.mdat);for(const eN of this.finalizedChunks)for(const NN of eN.samples)yN(NN.data),this.writer.write(NN.data),NN.data=null;if(this.formatOptions.onMdat){const{data:NN,start:nN}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(NN,nN)}}else if(this.isFragmented)if(this.isCmaf){const NN=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(rt()),this.boxWriter.writeBox(dt(this,NN))}else{const NN=this.writer.getPos(),eN=(nN=this.trackDatas,Ft("mfra",void 0,[...nN.map(LO),BO()]));this.boxWriter.writeBox(eN);const tN=this.writer.getPos()-NN;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(tN)}else{yN(this.mdat);const NN=this.boxWriter.offsets.get(this.mdat);yN(void 0!==NN);const nN=this.writer.getPos()-NN;if(this.mdat.size=nN,this.mdat.largeSize=nN>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:NN,start:nN}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(NN,nN)}const eN=Bt(this);if("reserve"===this.fastStart){yN(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(eN);const NN=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:NN})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(eN);if(this.formatOptions.onMoov){const{data:NN,start:nN}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(NN,nN)}}var nN;NN()}}var mO;!function(NN){NN[NN.EBML=440786851]="EBML",NN[NN.EBMLVersion=17030]="EBMLVersion",NN[NN.EBMLReadVersion=17143]="EBMLReadVersion",NN[NN.EBMLMaxIDLength=17138]="EBMLMaxIDLength",NN[NN.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",NN[NN.DocType=17026]="DocType",NN[NN.DocTypeVersion=17031]="DocTypeVersion",NN[NN.DocTypeReadVersion=17029]="DocTypeReadVersion",NN[NN.Void=236]="Void",NN[NN.Segment=408125543]="Segment",NN[NN.SeekHead=290298740]="SeekHead",NN[NN.Seek=19899]="Seek",NN[NN.SeekID=21419]="SeekID",NN[NN.SeekPosition=21420]="SeekPosition",NN[NN.Duration=17545]="Duration",NN[NN.Info=357149030]="Info",NN[NN.TimestampScale=2807729]="TimestampScale",NN[NN.MuxingApp=19840]="MuxingApp",NN[NN.WritingApp=22337]="WritingApp",NN[NN.Tracks=374648427]="Tracks",NN[NN.TrackEntry=174]="TrackEntry",NN[NN.TrackNumber=215]="TrackNumber",NN[NN.TrackUID=29637]="TrackUID",NN[NN.TrackType=131]="TrackType",NN[NN.FlagEnabled=185]="FlagEnabled",NN[NN.FlagDefault=136]="FlagDefault",NN[NN.FlagForced=21930]="FlagForced",NN[NN.FlagOriginal=21934]="FlagOriginal",NN[NN.FlagHearingImpaired=21931]="FlagHearingImpaired",NN[NN.FlagVisualImpaired=21932]="FlagVisualImpaired",NN[NN.FlagCommentary=21935]="FlagCommentary",NN[NN.FlagLacing=156]="FlagLacing",NN[NN.Name=21358]="Name",NN[NN.Language=2274716]="Language",NN[NN.LanguageBCP47=2274717]="LanguageBCP47",NN[NN.CodecID=134]="CodecID",NN[NN.CodecPrivate=25506]="CodecPrivate",NN[NN.CodecDelay=22186]="CodecDelay",NN[NN.SeekPreRoll=22203]="SeekPreRoll",NN[NN.DefaultDuration=2352003]="DefaultDuration",NN[NN.Video=224]="Video",NN[NN.PixelWidth=176]="PixelWidth",NN[NN.PixelHeight=186]="PixelHeight",NN[NN.DisplayWidth=21680]="DisplayWidth",NN[NN.DisplayHeight=21690]="DisplayHeight",NN[NN.DisplayUnit=21682]="DisplayUnit",NN[NN.AlphaMode=21440]="AlphaMode",NN[NN.Audio=225]="Audio",NN[NN.SamplingFrequency=181]="SamplingFrequency",NN[NN.Channels=159]="Channels",NN[NN.BitDepth=25188]="BitDepth",NN[NN.SimpleBlock=163]="SimpleBlock",NN[NN.BlockGroup=160]="BlockGroup",NN[NN.Block=161]="Block",NN[NN.BlockAdditions=30113]="BlockAdditions",NN[NN.BlockMore=166]="BlockMore",NN[NN.BlockAdditional=165]="BlockAdditional",NN[NN.BlockAddID=238]="BlockAddID",NN[NN.BlockDuration=155]="BlockDuration",NN[NN.ReferenceBlock=251]="ReferenceBlock",NN[NN.Cluster=524531317]="Cluster",NN[NN.Timestamp=231]="Timestamp",NN[NN.Cues=475249515]="Cues",NN[NN.CuePoint=187]="CuePoint",NN[NN.CueTime=179]="CueTime",NN[NN.CueTrackPositions=183]="CueTrackPositions",NN[NN.CueTrack=247]="CueTrack",NN[NN.CueClusterPosition=241]="CueClusterPosition",NN[NN.Colour=21936]="Colour",NN[NN.MatrixCoefficients=21937]="MatrixCoefficients",NN[NN.TransferCharacteristics=21946]="TransferCharacteristics",NN[NN.Primaries=21947]="Primaries",NN[NN.Range=21945]="Range",NN[NN.Projection=30320]="Projection",NN[NN.ProjectionType=30321]="ProjectionType",NN[NN.ProjectionPoseYaw=30323]="ProjectionPoseYaw",NN[NN.ProjectionPosePitch=30324]="ProjectionPosePitch",NN[NN.ProjectionPoseRoll=30325]="ProjectionPoseRoll",NN[NN.Attachments=423732329]="Attachments",NN[NN.AttachedFile=24999]="AttachedFile",NN[NN.FileDescription=18046]="FileDescription",NN[NN.FileName=18030]="FileName",NN[NN.FileMediaType=18016]="FileMediaType",NN[NN.FileData=18012]="FileData",NN[NN.FileUID=18094]="FileUID",NN[NN.Chapters=272869232]="Chapters",NN[NN.Tags=307544935]="Tags",NN[NN.Tag=29555]="Tag",NN[NN.Targets=25536]="Targets",NN[NN.TargetTypeValue=26826]="TargetTypeValue",NN[NN.TargetType=25546]="TargetType",NN[NN.TagTrackUID=25541]="TagTrackUID",NN[NN.TagEditionUID=25545]="TagEditionUID",NN[NN.TagChapterUID=25540]="TagChapterUID",NN[NN.TagAttachmentUID=25542]="TagAttachmentUID",NN[NN.SimpleTag=26568]="SimpleTag",NN[NN.TagName=17827]="TagName",NN[NN.TagLanguage=17530]="TagLanguage",NN[NN.TagString=17543]="TagString",NN[NN.TagBinary=17541]="TagBinary",NN[NN.ContentEncodings=28032]="ContentEncodings",NN[NN.ContentEncoding=25152]="ContentEncoding",NN[NN.ContentEncodingOrder=20529]="ContentEncodingOrder",NN[NN.ContentEncodingScope=20530]="ContentEncodingScope",NN[NN.ContentCompression=20532]="ContentCompression",NN[NN.ContentCompAlgo=16980]="ContentCompAlgo",NN[NN.ContentCompSettings=16981]="ContentCompSettings",NN[NN.ContentEncryption=20533]="ContentEncryption"}(mO||(mO={}));mO.EBML,mO.Segment,mO.SeekHead,mO.Info,mO.Cluster,mO.Tracks,mO.Cues,mO.Attachments,mO.Chapters,mO.Tags;const WO=new Uint32Array(256);for(let pV=0;pV<256;pV++){let NN=pV<<24;for(let nN=0;nN<8;nN++)NN=2147483648&NN?NN<<1^79764919:NN<<1;WO[pV]=NN>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const zO=new Uint32Array(256);for(let pV=0;pV<256;pV++){let NN=pV<<24;for(let nN=0;nN<8;nN++)NN=2147483648&NN?NN<<1^79764919:NN<<1;zO[pV]=NN>>>0&4294967295}const qO=NN=>{let nN=4294967295;for(let eN=0;eN<NN.length;eN++){const tN=NN[eN];nN=(nN<<8^zO[nN>>>24^tN])>>>0}return nN},AO=new Uint8Array(16);{const NN=lN(AO);AO[0]=0,NN.setUint16(1,45069,!1),NN.setUint16(3,1,!1),AO[5]=193,AO[6]=0,AO[7]=0,NN.setUint16(8,1,!1),NN.setUint16(10,61440,!1),NN.setUint32(12,qO(AO.subarray(0,12)),!1)}const NV=new Uint8Array(0);class nV{constructor(NN,nN,eN,tN){let ON=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,VN=arguments.length>5?arguments[5]:void 0,uN=arguments.length>6?arguments[6]:void 0;if(this.data=NN,this.type=nN,this.timestamp=eN,this.duration=tN,this.sequenceNumber=ON,NN===NV&&void 0===VN)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===VN&&(VN=NN.byteLength),!(NN instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==nN&&"delta"!==nN)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(eN))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(tN)||tN<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(ON))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(VN)||VN<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==uN&&("object"!==typeof uN||!uN))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==uN?.alpha&&!(uN.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==uN?.alphaByteLength&&(!Number.isInteger(uN.alphaByteLength)||uN.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=VN,this.sideData=uN??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===NV}get microsecondTimestamp(){return Math.trunc(Vn*this.timestamp)}get microsecondDuration(){return Math.trunc(Vn*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let NN=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:NN,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(NN,nN){if(!(NN instanceof EncodedVideoChunk||NN instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const eN=new Uint8Array(NN.byteLength);return NN.copyTo(eN),new nV(eN,NN.type,NN.timestamp/1e6,(NN.duration??0)/1e6,void 0,void 0,nN)}clone(NN){if(void 0!==NN&&("object"!==typeof NN||null===NN))throw new TypeError("options, when provided, must be an object.");if(void 0!==NN?.data&&!(NN.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==NN?.type&&"key"!==NN.type&&"delta"!==NN.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==NN?.timestamp&&!Number.isFinite(NN.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==NN?.duration&&!Number.isFinite(NN.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==NN?.sequenceNumber&&!Number.isFinite(NN.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==NN?.sideData&&("object"!==typeof NN.sideData||null===NN.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new nV(NN?.data??this.data,NN?.type??this.type,NN?.timestamp??this.timestamp,NN?.duration??this.duration,NN?.sequenceNumber??this.sequenceNumber,this.byteLength,NN?.sideData??this.sideData)}}var eV;!function(NN){NN[NN.PCM=1]="PCM",NN[NN.IEEE_FLOAT=3]="IEEE_FLOAT",NN[NN.ALAW=6]="ALAW",NN[NN.MULAW=7]="MULAW",NN[NN.EXTENSIBLE=65534]="EXTENSIBLE"}(eV||(eV={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let tV=-1/0,OV=-1/0,VV=null;"undefined"!==typeof FinalizationRegistry&&(VV=new FinalizationRegistry((NN=>{const nN=performance.now();"video"===NN.type?(nN-tV>=1e3&&(Zn._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),tV=nN),"undefined"!==typeof VideoFrame&&NN.data instanceof VideoFrame&&NN.data.close()):(nN-OV>=1e3&&(Zn._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),OV=nN),"undefined"!==typeof AudioData&&NN.data instanceof AudioData&&NN.data.close())})));const uV=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(uV);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class KV{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(NN){}close(){if(this._closingPromise)return;const NN=this._connectedTrack;if(!NN)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===NN.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==NN.output.state&&"finalized"!==NN.output.state&&NN.output._muxer.onTrackClose(NN)})()}async _flushOrWaitForOngoingClose(NN){return this._closingPromise??=(async()=>{await this._flushAndClose(NN),this._closed=!0})()}}class HV extends KV{constructor(NN){if(super(),!Be.includes(NN))throw new TypeError(`Invalid video codec \'${NN}\'. Must be one of: ${Be.join(", ")}.`);this._codec=NN}}const FV=(NN,nN)=>{if(NN.metadata.hasOnlyKeyPackets&&"key"!==nN.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class fV extends HV{constructor(NN){super(NN)}add(NN,nN){if(!(NN instanceof nV))throw new TypeError("packet must be an EncodedPacket.");if(NN.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==nN&&(!nN||"object"!==typeof nN))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),FV(this._connectedTrack,NN),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,NN,nN)}}class rV extends KV{constructor(NN){if(super(),!he.includes(NN))throw new TypeError(`Invalid audio codec \'${NN}\'. Must be one of: ${he.join(", ")}.`);this._codec=NN}}class dV extends KV{constructor(NN){if(super(),!Re.includes(NN))throw new TypeError(`Invalid subtitle codec \'${NN}\'. Must be one of: ${Re.join(", ")}.`);this._codec=NN}}class LV{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((NN=>Be.includes(NN)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((NN=>he.includes(NN)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((NN=>Re.includes(NN)))}_codecUnsupportedHint(NN){return""}_isFragmentedIsobmff(){return!1}}class BV extends LV{constructor(){let NN=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!NN||"object"!==typeof NN)throw new TypeError("options must be an object.");if(void 0!==NN.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(NN.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==NN.minimumFragmentDuration&&(!Fn(NN.minimumFragmentDuration)||NN.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==NN.onFtyp&&"function"!==typeof NN.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==NN.onMoov&&"function"!==typeof NN.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==NN.onMdat&&"function"!==typeof NN.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==NN.onMoof&&"function"!==typeof NN.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==NN.metadataFormat&&!["mdir","mdta","udta","auto"].includes(NN.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=NN}getSupportedTrackCounts(){const NN=2**32-1;return{video:{min:0,max:NN},audio:{min:0,max:NN},subtitle:{min:0,max:NN},total:{min:0,max:NN}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(NN){return new EO(NN,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class jV extends BV{constructor(NN){super(NN)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Be,...Te,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Re]}_codecUnsupportedHint(NN){return(new hV).getSupportedCodecs().includes(NN)?" Switching to MOV will grant support for this codec.":""}}class TV extends BV{constructor(NN){super(NN)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Be,...Te,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Re]}}class hV extends BV{constructor(NN){super(NN)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Be,...he]}_codecUnsupportedHint(NN){return(new jV).getSupportedCodecs().includes(NN)?" Switching to MP4 will grant support for this codec.":""}}const RV=["video","audio","subtitle"];class XV{constructor(NN,nN,eN,tN,ON){this.id=NN,this.output=nN,this.type=eN,this.source=tN,this.metadata=ON}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(NN){if(!(NN instanceof XV))throw new TypeError("other must be an OutputTrack.");if(this===NN)return!1;const nN=rn(this.metadata.group),eN=rn(NN.metadata.group);for(const tN of nN){if(this.type!==NN.type&&eN.some((NN=>tN===NN)))return!0;if(eN.some((NN=>tN._pairedGroups.has(NN))))return!0}return!1}}class YV extends XV{constructor(NN,nN,eN,tN){super(NN,nN,"video",eN,tN)}}class gV extends XV{constructor(NN,nN,eN,tN){super(NN,nN,"audio",eN,tN)}}class JV extends XV{constructor(NN,nN,eN,tN){super(NN,nN,"subtitle",eN,tN)}}class iV{constructor(){this._pairedGroups=new Set}pairWith(NN){if(!(NN instanceof iV))throw new TypeError("other must be an OutputTrackGroup.");if(this===NN)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(NN),NN._pairedGroups.add(this)}}const wV=NN=>{if(!NN||"object"!==typeof NN)throw new TypeError("metadata must be an object.");if(void 0!==NN.languageCode&&(nN=NN.languageCode,!On.test(nN)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var nN;if(void 0!==NN.name&&"string"!==typeof NN.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==NN.disposition&&(NN=>{if(!NN||"object"!==typeof NN)throw new TypeError("disposition must be an object.");if(void 0!==NN.default&&"boolean"!==typeof NN.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==NN.primary&&"boolean"!==typeof NN.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==NN.forced&&"boolean"!==typeof NN.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==NN.original&&"boolean"!==typeof NN.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==NN.commentary&&"boolean"!==typeof NN.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==NN.hearingImpaired&&"boolean"!==typeof NN.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==NN.visuallyImpaired&&"boolean"!==typeof NN.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(NN.disposition),void 0!==NN.maximumPacketCount&&(!Number.isInteger(NN.maximumPacketCount)||NN.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==NN.bitrate&&(!Number.isFinite(NN.bitrate)||NN.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==NN.averageBitrate&&(!Number.isFinite(NN.averageBitrate)||NN.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==NN.group&&!(NN.group instanceof iV)&&(!Array.isArray(NN.group)||NN.group.some((NN=>!(NN instanceof iV)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class ZV extends dn{get target(){const NN="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(NN);const nN=this._getRootTarget();if(Kn(nN))throw new TypeError(NN);return nN}constructor(NN){if(super(),this.state="pending",this.defaultTrackGroup=new iV,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new qN,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!NN||"object"!==typeof NN)throw new TypeError("options must be an object.");if(!(NN.format instanceof LV))throw new TypeError("options.format must be an OutputFormat.");if(!(NN.target instanceof DO||NN.target instanceof UO))throw new TypeError("options.target must be a Target or a PathedTarget.");if(NN.target instanceof DO&&this._rememberTarget(NN.target),void 0!==NN.initTarget&&!(NN.initTarget instanceof DO)&&"function"!==typeof NN.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==NN.onFinalize&&"function"!==typeof NN.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=NN.format,this.Ur=NN.target,this._onFinalize=NN.onFinalize??null,this._initTarget=NN.initTarget??null,this._initTarget instanceof DO&&this._rememberTarget(this._initTarget),this._muxer=NN.format._createMuxer(this)}_getTargetValidated(NN){yN(this.Ur instanceof UO);const nN=this.Ur.getTarget(NN),eN=NN=>{if(!(NN instanceof DO))throw new TypeError("getTarget must return a Target.");return NN};return Kn(nN)?nN.then(eN):eN(nN)}async _getTarget(NN){yN(this.Ur instanceof UO);const nN=await this._getTargetValidated(NN);return this._emit("target",{target:nN,request:NN,isRoot:NN.isRoot}),"canceled"===this.state?await nN._close():this._rememberTarget(nN),nN}_rememberTarget(NN){this._unfinalizedTargets.add(NN),NN.on("finalized",(()=>this._unfinalizedTargets.delete(NN)),{once:!0})}async _getInitTarget(){if(yN(null!==this._initTarget),this._initTarget instanceof DO)return this._initTarget;const NN=await this._initTarget();return"canceled"===this.state?await NN._close():this._rememberTarget(NN),NN}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Ur instanceof DO)return this._emit("target",{target:this.Ur,request:null,isRoot:!0}),this._rootTarget=this.Ur,this.Ur;const NN={path:this.Ur.rootPath,isRoot:!0,mimeType:this.format.mimeType},nN=this._getTargetValidated(NN),eN=nN=>("canceled"===this.state?nN._close():this._rememberTarget(nN),this._emit("target",{target:nN,request:NN,isRoot:!0}),this._rootTarget=nN,nN);return Kn(nN)?this._rootTargetPromise=nN.then(eN):eN(nN)}_getRootWriter(NN){return this._rootWriterPromise??=(async()=>{const nN=await this._getRootTarget(),eN=new MO(nN,"boolean"===typeof NN?NN:NN(nN));return eN.start(),eN})()}addVideoTrack(NN){let nN=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(NN instanceof HV))throw new TypeError("source must be a VideoSource.");if(wV(nN),void 0!==nN.rotation&&![0,90,180,270].includes(nN.rotation))throw new TypeError(`Invalid video rotation: ${nN.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==nN.flip&&"boolean"!==typeof nN.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==nN.transformationMatrix&&(!Array.isArray(nN.transformationMatrix)||9!==nN.transformationMatrix.length||!nN.transformationMatrix.every((NN=>Number.isFinite(NN)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==nN.frameRate&&(!Number.isFinite(nN.frameRate)||nN.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${nN.frameRate}. Must be a positive number.`);if(void 0!==nN.hasOnlyKeyPackets&&"boolean"!==typeof nN.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==nN.canBeTransparent&&"boolean"!==typeof nN.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==nN.decoderConfig&&ye({decoderConfig:nN.decoderConfig},NN._codec),void 0!==nN.primingPacket){if(!(nN.primingPacket instanceof nV))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===nN.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const eN={...nN};return eN.group??=this.defaultTrackGroup,this._addTrack(new YV(this.tracks.length+1,this,NN,eN))}addAudioTrack(NN){let nN=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(NN instanceof rV))throw new TypeError("source must be an AudioSource.");if(wV(nN),void 0!==nN.decoderConfig&&Me({decoderConfig:nN.decoderConfig},NN._codec),void 0!==nN.primingPacket){if(!(nN.primingPacket instanceof nV))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===nN.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const eN={...nN};return eN.group??=this.defaultTrackGroup,this._addTrack(new gV(this.tracks.length+1,this,NN,eN))}addSubtitleTrack(NN){let nN=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(NN instanceof dV))throw new TypeError("source must be a SubtitleSource.");wV(nN);const eN={...nN};return eN.group??=this.defaultTrackGroup,this._addTrack(new JV(this.tracks.length+1,this,NN,eN))}setMetadataTags(NN){if((NN=>{if(!NN||"object"!==typeof NN)throw new TypeError("tags must be an object.");if(void 0!==NN.title&&"string"!==typeof NN.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==NN.description&&"string"!==typeof NN.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==NN.artist&&"string"!==typeof NN.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==NN.album&&"string"!==typeof NN.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==NN.albumArtist&&"string"!==typeof NN.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==NN.trackNumber&&(!Number.isInteger(NN.trackNumber)||NN.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==NN.tracksTotal&&(!Number.isInteger(NN.tracksTotal)||NN.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==NN.discNumber&&(!Number.isInteger(NN.discNumber)||NN.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==NN.discsTotal&&(!Number.isInteger(NN.discsTotal)||NN.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==NN.genre&&"string"!==typeof NN.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==NN.date&&(!(NN.date instanceof Date)||Number.isNaN(NN.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==NN.beatsPerMinute&&(!Number.isInteger(NN.beatsPerMinute)||NN.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==NN.lyrics&&"string"!==typeof NN.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==NN.images){if(!Array.isArray(NN.images))throw new TypeError("tags.images, when provided, must be an array.");for(const nN of NN.images){if(!nN||"object"!==typeof nN)throw new TypeError("Each image in tags.images must be an object.");if(!(nN.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof nN.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(nN.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==NN.comment&&"string"!==typeof NN.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==NN.raw){if(!NN.raw||"object"!==typeof NN.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const nN of Object.values(NN.raw))if(null!==nN&&"string"!==typeof nN&&(!Array.isArray(nN)||!nN.every((NN=>"string"===typeof NN)))&&!(nN instanceof Uint8Array)&&!(nN instanceof Bn)&&!(nN instanceof jn)&&!Ln(nN))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(NN),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=NN}_addTrack(NN){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(NN.source._connectedTrack)throw new Error("Source is already used for a track.");const nN=this.format.getSupportedTrackCounts(),eN=this.tracks.reduce(((nN,eN)=>nN+(eN.type===NN.type?1:0)),0),tN=nN[NN.type].max;if(eN===tN)throw new Error(0===tN?`${this.format._name} does not support ${NN.type} tracks.`:`${this.format._name} does not support more than ${tN} ${NN.type} track`+(1===tN?"":"s")+".");const ON=nN.total.max;if(this.tracks.length===ON)throw new Error(`${this.format._name} does not support more than ${ON} tracks`+(1===ON?"":"s")+" in total.");if(NN.isVideoTrack()){const nN=this.format.getSupportedVideoCodecs();if(0===nN.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(NN.source._codec));if(!nN.includes(NN.source._codec))throw new Error(`Codec \'${NN.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${nN.map((NN=>`\'${NN}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(NN.source._codec))}else if(NN.isAudioTrack()){const nN=this.format.getSupportedAudioCodecs();if(0===nN.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(NN.source._codec));if(!nN.includes(NN.source._codec))throw new Error(`Codec \'${NN.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${nN.map((NN=>`\'${NN}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(NN.source._codec))}else if(NN.isSubtitleTrack()){const nN=this.format.getSupportedSubtitleCodecs();if(0===nN.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(NN.source._codec));if(!nN.includes(NN.source._codec))throw new Error(`Codec \'${NN.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${nN.map((NN=>`\'${NN}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(NN.source._codec))}return this.tracks.push(NN),NN.source._connectedTrack=NN,NN}hasEnoughTracks(){const NN=this.format.getSupportedTrackCounts();for(const eN of RV){if(this.tracks.reduce(((NN,nN)=>NN+(nN.type===eN?1:0)),0)<NN[eN].min)return!1}const nN=NN.total.min;return!(this.tracks.length<nN)}async start(){const NN=this.format.getSupportedTrackCounts();for(const eN of RV){const nN=this.tracks.reduce(((NN,nN)=>NN+(nN.type===eN?1:0)),0),tN=NN[eN].min;if(nN<tN)throw new Error(tN===NN[eN].max?`${this.format._name} requires exactly ${tN} ${eN} track${1===tN?"":"s"}.`:`${this.format._name} requires at least ${tN} ${eN} track${1===tN?"":"s"}.`)}const nN=NN.total.min;if(this.tracks.length<nN)throw new Error(nN===NN.total.max?`${this.format._name} requires exactly ${nN} track`+(1===nN?"":"s")+".":`${this.format._name} requires at least ${nN} track`+(1===nN?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Zn._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const NN=this._mutex.acquire();try{await this._muxer.start();const NN=this.tracks.map((NN=>NN.source._start()));await Promise.all(NN)}finally{(await NN)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const NN=await this._mutex.acquire();try{const NN=this.tracks.map((NN=>NN.source._flushOrWaitForOngoingClose(!0)));await Promise.all(NN),await Promise.all([...this._unfinalizedTargets].map((NN=>NN._close()))),this._unfinalizedTargets.clear()}finally{NN()}})():void("finalized"===this.state&&Zn._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Zn._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const NN=await this._mutex.acquire();try{const NN=this.tracks.map((NN=>NN.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(NN),await this._muxer.finalize(),this._rootWriterPromise){const NN=await this._rootWriterPromise;NN.finalized||(await NN.flush(),await NN.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(nN){throw this.state="canceled",nN}finally{await Promise.all([...this._unfinalizedTargets].map((NN=>NN._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),NN()}})()}}class bV{constructor(NN,nN,eN,tN,ON){this.frameDurationS=eN,this.onFragment=ON,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=nN,this.lastTimestampUs=nN;const VN=NN=>{this.boxes.push(NN)};this.output=new ZV({format:new jV({fastStart:"fragmented",minimumFragmentDuration:tN,onFtyp:VN,onMoov:VN,onMoof:VN,onMdat:NN=>{VN(NN),this.fragmentDone()}}),target:new SO}),this.source=new fV(NN),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(NN,nN){const eN=new Uint8Array(NN.byteLength);NN.copyTo(eN),this.addData(eN,NN.type,NN.timestamp,nN)}addData(NN,nN,eN,tN){const ON=new nV(NN,nN,(eN-this.firstTimestampUs)/1e6,this.frameDurationS),VN=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,eN),this.pending=this.pending.then((()=>(this.addingTimestampUs=eN,this.source.add(ON,VN?{decoderConfig:tN}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var NN;const nN=GV(this.boxes);this.boxes=[],this.onFragment({bytes:nN,endUs:null!==(NN=this.addingTimestampUs)&&void 0!==NN?NN:this.lastTimestampUs+1e6*this.frameDurationS})}}function GV(NN){const nN=new Uint8Array(NN.reduce(((NN,nN)=>NN+nN.byteLength),0));let eN=0;for(const tN of NN)nN.set(tN,eN),eN+=tN.byteLength;return nN}class sV{constructor(NN,nN,eN,tN){this.plan=NN,this.emit=eN,this.onSlotsLow=tN,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=nN}get partCount(){return this.nextIndex}addFragment(NN){let{bytes:nN,endUs:eN}=NN;this.pendingBytes>0&&this.pendingBytes+nN.byteLength>this.plan.maxBytes&&this.emitPending();let tN=0;for(;nN.byteLength-tN>this.plan.maxBytes-this.pendingBytes;){const NN=this.plan.maxBytes-this.pendingBytes;this.hold(nN.subarray(tN,tN+NN)),tN+=NN,this.emitPending()}this.hold(nN.subarray(tN)),this.completeUntilUs=eN,eN-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(NN){this.pending.push(NN),this.pendingBytes+=NN.byteLength}emitPending(){var NN;const nN=GV(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(NN=this.completeUntilUs)&&void 0!==NN?NN:this.partStartUs,this.emit({index:this.nextIndex++,bytes:nN,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class cV{constructor(NN,nN,eN,tN){let ON=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,VN=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=NN,this.partPlan=nN,this.post=eN,this.onSegmentEncoded=tN,this.journal=ON,this.onMuxFailed=VN,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(NN){const nN=oN()-NN;(nN<this.epochOffsetMs||nN-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=nN)}recordingMs(NN){return NN/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(NN){const nN=null===this.segment?0:(NN-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||nN>=this.segmentDurationMs))&&(this.pendingCutUs=NN);const eN=this.keyFrameMissed||this.pendingCutUs===NN;return this.cutRequested=!1,this.keyFrameMissed=!1,eN}onChunk(NN,nN,eN){if(null!==nN&&void 0!==nN&&nN.decoderConfig&&(this.decoderConfig=nN.decoderConfig),null!==this.pendingCutUs&&NN.timestamp>=this.pendingCutUs){if("key"!==NN.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(NN.timestamp,eN),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const tN=this.segment;if(null===tN.journalHeader)return tN.mp4.add(NN,this.decoderConfig),NN.byteLength;const ON=new Uint8Array(NN.byteLength);return NN.copyTo(ON),tN.mp4.addData(ON,NN.type,NN.timestamp,this.decoderConfig),tN.chunkTimestampsUs.push(NN.timestamp),tN.unjournaled.push({recordingId:tN.journalHeader.recordingId,segmentId:tN.journalId,index:tN.chunkCount++,timestampUs:NN.timestamp,key:"key"===NN.type,data:ON}),performance.now()-tN.lastJournalMs>=250&&this.journalChunks(tN),NN.byteLength}openSegment(NN,nN){const eN=this.nextJournalId++,tN=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:eN,containerCodec:nN.containerCodec,codec:nN.codec,width:nN.width,height:nN.height,fps:nN.fps,decoderConfig:this.decoderConfig,firstTimestampUs:NN,epochOffsetMs:this.epochOffsetMs}:null,ON=[],VN=new sV(this.partPlan,NN,(VN=>{this.postPart(eN,nN,NN,VN,null===tN?null:ON)}),(()=>{var NN;(null===(NN=this.segment)||void 0===NN?void 0:NN.journalId)===eN&&this.requestCut()})),uN=this.partPlan.keyframeIntervalMs/1e3*.9,KN=new bV(nN.containerCodec,NN,1/nN.fps,uN,(NN=>{VN.addFragment(NN)}));return this.post({type:"videoSegmentOpened",journalId:eN}),{mp4:KN,parts:VN,format:nN,journalId:eN,journalHeader:tN,unjournaled:[],chunkTimestampsUs:ON,chunkCount:0,lastJournalMs:performance.now()}}postPart(NN,nN,eN,tN,ON){const{width:VN,height:uN,codec:KN,fps:HN}=nN,{startMs:FN}=function(NN,nN,eN,tN){const ON=NN/1e3+eN;return{startMs:ON,endMs:ON+nN/1e3+1e3/tN}}(eN,0,this.epochOffsetMs,HN),{completeUntilUs:fN}=tN,rN=null===fN?FN:this.recordingMs(fN),dN=tN.bytes.buffer,LN=null===ON||null===fN?null:function(NN,nN){let eN=0,tN=NN.length;for(;eN<tN;){const ON=eN+tN>>1;NN[ON]<nN?eN=ON+1:tN=ON}return eN}(ON,fN);this.post({type:"videoPart",journalId:NN,index:tN.index,bytes:dN,meta:{startMs:FN,endMs:rN,width:VN,height:uN,codec:KN},completeUntilUs:fN,completeUntilIndex:LN},[dN])}journalChunks(NN){const nN=NN.journalHeader;null!==this.journal&&null!==nN&&0!==NN.unjournaled.length&&(nN.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...nN},NN.unjournaled),NN.unjournaled=[],NN.lastJournalMs=performance.now())}closeSegment(NN){const nN=this.segment;this.segment=null,this.pendingCutUs=null,null!==nN&&(NN&&this.onSegmentEncoded(),this.journalChunks(nN),this.finishing=this.finishing.then((async()=>{let NN=null;try{await nN.mp4.finish()}catch(eN){NN=eN}nN.parts.finish(),this.post({type:"videoSegmentClosed",journalId:nN.journalId,parts:nN.parts.partCount}),null!==NN&&(console.error("Failed to finish a session replay video segment.",NN),this.onMuxFailed(NN instanceof Error?NN.message:String(NN)))})).catch((NN=>{console.error("Failed to close a session replay video segment.",NN)})))}whenFinished(){return this.finishing}}function oV(NN,nN){return null!==NN&&nN>=NN}class yV{constructor(NN,nN,eN,tN,ON){let VN=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=NN,this.cssSize=eN,this.post=tN,this.encoderPreference=ON,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new iN,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new LN(function(NN){const nN=rN.map((nN=>dN(NN,nN)));let eN=nN.length-1;for(;eN>0&&nN[eN].maxFps===nN[eN-1].maxFps&&nN[eN].maxMacroblocks===nN[eN-1].maxMacroblocks;)eN--;return eN}(NN)),this.limiter=new RN(NN.maxFps),this.captureFps=NN.maxFps,this.segmenter=new cV(NN.segmentDurationMs,nN,tN,(()=>{this.encoderFailures=0}),VN,(NN=>{this.stopVideo(`Muxer failed: ${NN}`)})),this.still=new GN(tN),this.stats=this.emptyStats()}handleFrame(NN,nN,eN){const tN=performance.now();try{this.stats.deliveredFrames++;const ON=NN.timestamp/1e3;if(this.segmenter.noteFrameArrival(ON),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(ON))return void this.stats.droppedForFpsCap++;if(this.still.offer(NN,this.segmenter.recordingMs(NN.timestamp)),null===eN)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(nN),this.noteCaptureFps(eN,tN),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(oV(this.rebuildDueMs,tN)||oV(this.fpsRebuildDueMs,tN)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=oV(this.rebuildDueMs,tN)?null:this.rebuildDueMs,this.fpsRebuildDueMs=oV(this.fpsRebuildDueMs,tN)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,NN)}finally{NN.close();const nN=performance.now()-tN;this.stats.workerBusyMs+=nN,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,nN),this.maybePostStats(tN)}}resize(NN){0!==NN.width&&0!==NN.height&&(this.cssSize=NN,this.scheduleRebuildIfSizeChanged())}updateHealth(NN,nN){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const eN=this.quality.getLevelIndex(),tN=this.levelLimits().maxMacroblocks,ON=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:NN,pingMs:nN});if(this.backpressureDropsSinceHealth=0,ON){const{maxFps:NN,maxMacroblocks:nN}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:NN,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(NN),this.quality.getLevelIndex()<eN?this.rebuildDueMs=performance.now()+2e3:(null===this.active||nN!==tN||NN<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(NN){return this.hidden=NN,NN?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(NN){this.suspended=!0;const nN=this.operations.then(NN).catch((NN=>{console.error("Session replay encoder operation failed.",NN)})).finally((()=>{this.operations===nN&&(this.suspended=!1)}));return this.operations=nN,nN}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var NN;null===(NN=this.active)||void 0===NN||NN.encoder.close(),this.active=null}async drainAndCloseSegment(){const NN=this.active;null===NN||await async function(NN,nN){let eN;const tN=new Promise((NN=>{eN=setTimeout((()=>{NN(!1)}),nN)}));try{return await Promise.race([NN.then((()=>!0)),tN])}finally{clearTimeout(eN)}}(NN.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(NN,"flush timed out")}encode(NN,nN){const eN=this.segmenter.needsKeyFrame(nN.timestamp)||nN.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;eN&&(this.lastKeyframeUs=nN.timestamp);const tN=this.scaleToEncoder(NN,nN);try{NN.encoder.encode(tN,{keyFrame:eN})}catch(ON){return void(ON instanceof DOMException&&("InvalidStateError"===ON.name||"EncodingError"===ON.name)?this.failEncoder(NN,ON.message):++this.refusedFrames>=30?this.failEncoder(NN,`refused 30 frames in a row: ${String(ON)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",ON))}finally{tN!==nN&&tN.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(NN,nN){let eN=nN;if(!this.scalerFailed)try{eN=this.scaler.scale(nN,NN.size)}catch(tN){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",tN)}return eN.displayWidth===NN.size.width&&eN.displayHeight===NN.size.height||(NN.sentMismatchedFrame=!0),eN}onEncoderOutput(NN,nN,eN){const tN=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(NN,nN,{containerCodec:eN.candidate.containerCodec,codec:eN.candidate.config.codec,width:eN.size.width,height:eN.size.height,fps:eN.fps}),this.stats.workerBusyMs+=performance.now()-tN}noteBackingSize(NN){null!==this.backingSize&&BN(this.backingSize,NN)||(this.backingSize=NN,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(NN,nN){this.captureFps=NN,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=nN+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(NN){return!BN(NN.size,this.targetSize())||NN.maxMacroblocks!==this.levelLimits().maxMacroblocks||NN.fps!==this.encodeFps()}targetSize(){var NN;return function(NN,nN,eN){const tN=nN.width*nN.height<NN.width*NN.height?nN:NN;let ON=jN(Math.max(tN.width,64)),VN=jN(Math.max(tN.height,64));if(TN({width:ON,height:VN})>eN){const NN=ON,nN=VN;for(ON=jN(ON*Math.sqrt(16*eN*16/(ON*VN))),VN=jN(ON*nN/NN);TN({width:ON,height:VN})>eN;)ON-=2,VN=jN(ON*nN/NN)}return{width:ON,height:VN}}(this.cssSize,null!==(NN=this.backingSize)&&void 0!==NN?NN:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||BN(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const NN=performance.now(),nN=this.encodeFps(),eN=this.targetSize(),{maxMacroblocks:tN}=this.levelLimits(),ON=tN/this.config.maxMacroblocks,VN=function(NN){const nN={width:NN.width,height:NN.height,bitrate:NN.bitrate,framerate:NN.maxFps},eN=[],tN=[NN.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],ON=NN.preferQualityLatency?JN:gN;for(const VN of tN)for(const NN of XN)for(const tN of YN)for(const uN of ON)eN.push({config:{...nN,codec:NN,hardwareAcceleration:VN,bitrateMode:tN,latencyMode:uN,avc:{format:"avc"}},containerCodec:"avc"});return eN.push({config:{...nN,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),eN}({...eN,bitrate:Math.round(hN(this.config,eN,ON)*nN/this.config.maxFps),maxFps:nN,...this.encoderPreference});let uN=null,KN=0;for(let rN=this.firstViableCandidate;rN<VN.length&&null===uN;rN++){const NN=await VideoEncoder.isConfigSupported(VN[rN].config).catch((NN=>(console.warn("VideoEncoder.isConfigSupported threw.",VN[rN].config,NN),null)));null!==NN&&void 0!==NN&&NN.supported&&(uN=VN[rN],KN=rN,this.firstViableCandidate=rN)}if(null===uN)return void this.markUnavailable(`No supported encoder config at ${eN.width}x${eN.height}`);const HN=new VideoEncoder({output:(NN,nN)=>{this.onEncoderOutput(NN,nN,FN)},error:NN=>{this.failEncoder(FN,NN.message)}}),FN={encoder:HN,candidates:VN,candidateIndex:KN,candidate:uN,size:eN,fps:nN,maxMacroblocks:tN,sentMismatchedFrame:!1};this.active=FN,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=oV(this.rebuildDueMs,NN)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{HN.configure(uN.config)}catch(fN){return void this.failEncoder(FN,fN instanceof Error?fN.message:String(fN))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return dN(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(NN,nN){console.error("Session replay encoder failed.",NN.candidate.config,nN),this.active===NN&&(this.active=null,"closed"!==NN.encoder.state&&NN.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(NN,nN,eN){var tN;let ON=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const VN=null===(tN=NN[nN])||void 0===tN?void 0:tN.config.hardwareAcceleration;if(!("prefer-hardware"===VN&&eN||"no-preference"!==VN&&ON))return nN+1;for(let uN=nN+1;uN<NN.length;uN++)if(NN[uN].config.hardwareAcceleration!==VN)return uN;return NN.length}(NN.candidates,NN.candidateIndex,NN.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${nN}`))}stopVideo(NN){if(this.unavailable)return;const nN=this.active;this.active=null,null!==nN&&"closed"!==nN.encoder.state&&nN.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(NN)}markUnavailable(NN){console.warn(`Session replay video stopped: ${NN}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:NN})}))}maybePostStats(NN){var nN,eN,tN,ON;const VN=NN-this.statsWindowStartMs;if(VN<5e3)return;const uN=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:VN,qualityLevel:this.quality.getLevelIndex(),codec:null!==(nN=null===uN||void 0===uN?void 0:uN.candidate.config.codec)&&void 0!==nN?nN:null,hardwareAcceleration:null!==(eN=null===uN||void 0===uN?void 0:uN.candidate.config.hardwareAcceleration)&&void 0!==eN?eN:null,encodeWidth:null!==(tN=null===uN||void 0===uN?void 0:uN.size.width)&&void 0!==tN?tN:0,encodeHeight:null!==(ON=null===uN||void 0===uN?void 0:uN.size.height)&&void 0!==ON?ON:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=NN}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let CV=null,MV=0;function DV(NN){let nN=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(NN,{transfer:nN})}self.onmessage=NN=>{const nN=NN.data;switch(nN.type){case"init":CV=new yV(nN.videoConfig,nN.partPlan,nN.cssSize,DV,nN.encoderPreference,nN.journalRecordingId&&FN.supported?{recordingId:nN.journalRecordingId,journal:new FN}:null);break;case"frame":if(null===CV){console.warn("Session replay video worker got a frame before its pipeline started"),nN.image.close();break}!function(NN,nN,eN,tN,ON){if(nN instanceof VideoFrame)return void NN.handleFrame(nN,tN,ON);let VN;try{VN=new VideoFrame(nN,{timestamp:eN})}catch(uN){return 0===MV++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",uN),void(30===MV&&NN.stopVideo(`Bitmap frames keep failing: ${uN instanceof Error?uN.message:String(uN)}`))}finally{nN.close()}MV=0,NN.handleFrame(VN,tN,ON)}(CV,nN.image,nN.timestampUs,nN.nd,nN.captureFps);break;case"resize":CV.resize(nN.cssSize);break;case"health":CV.updateHealth(nN.gameFps,nN.pingMs);break;case"hidden":CV.setHidden(nN.hidden);break;case"flush":CV.flushSegment();break;case"cut":CV.cutAtNextFrame();break;case"gameJoined":CV.gameJoined()}}})();', "Worker", void 0, eN.p + "sessionReplayVideo.worker.dff96533.worker.js")
    }

    function fn(NN) {
      return Math.max(2, 2 * Math.floor(NN / 2))
    }

    function rn(NN) {
      return Math.ceil(NN.width / 16) * Math.ceil(NN.height / 16)
    }
    class dn {
      constructor(NN) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / NN
      }
      setMaxFps(NN) {
        const nN = 1e3 / NN;
        this.nextDueMs += nN - this.intervalMs, this.intervalMs = nN
      }
      shouldKeep(NN) {
        return !(NN < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = NN - this.nextDueMs > this.intervalMs ? NN + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Ln {
      constructor(NN, nN, eN) {
        this.budgetMsPerSecond = NN, this.minFps = nN, this.smoothedCostMs = eN
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(NN) {
        const nN = this.paused ? .5 : .05;
        this.smoothedCostMs += (NN - this.smoothedCostMs) * nN
      }
      maxFps(NN) {
        return this.paused ? .1 : Math.min(NN, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class Bn {
      static isSupported() {
        const NN = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== NN && "requestFrame" in NN.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(NN, nN, eN) {
        this.onFrame = nN, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = NN.captureStream(0);
        const tN = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in tN ? tN : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(eN), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const NN of this.stream.getTracks()) NN.stop();
        this.video.srcObject = null
      }
    }
    class jn {
      constructor(NN, nN, eN, tN, ON) {
        this.worker = NN, this.grab = tN, this.events = ON, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = eN.msPerSecond, this.frameCostFloorMs = eN.frameCostFloorMs, this.budget = new Ln(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = nN, this.captureFps = this.budgetedFps(), this.frameLimiter = new dn(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(NN) {
        if (this.stop(), this.render = NN, "stream" === this.grab.path) {
          const nN = new Bn(NN.canvas, (NN => {
            this.onStreamFrame(NN)
          }), (NN => {
            this.stream === nN && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${NN instanceof Error?NN.message:String(NN)}`))
          }));
          this.stream = nN
        }
      }
      stop() {
        var NN;
        this.render = null, this.pendingGrab = null, null === (NN = this.stream) || void 0 === NN || NN.close(), this.stream = null
      }
      setMaxFps(NN) {
        this.wantedFps = NN, this.applyFps()
      }
      onAfterRender() {
        const NN = performance.timeOrigin + performance.now(),
          nN = this.render;
        if (null === nN) return;
        const eN = performance.now();
        if (null !== this.pendingGrab) {
          if (eN - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(NN)) return;
        const tN = {
          startMs: eN,
          timestampUs: Math.round(1e3 * NN),
          nd: {
            width: nN.canvas.width,
            height: nN.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, tN) : "bitmap" === this.grab.path ? this.grabBitmap(nN.canvas, tN) : this.grabVideoFrame(nN.canvas, tN)
      }
      requestStreamFrame(NN, nN) {
        this.pendingGrab = nN;
        try {
          NN.request()
        } catch (eN) {
          return this.pendingGrab = null, void this.grabFailed(eN)
        }
        nN.syncMs = performance.now() - nN.startMs
      }
      grabVideoFrame(NN, nN) {
        let eN;
        try {
          eN = new VideoFrame(NN, {
            timestamp: nN.timestampUs
          })
        } catch (tN) {
          return void this.grabFailed(tN)
        }
        this.deliver(eN, nN), this.recordCost(Math.max(2 * (performance.now() - nN.startMs), this.frameCostFloorMs))
      }
      grabBitmap(NN, nN) {
        const eN = this.grab.cssSize(),
          tN = function(NN, nN, eN) {
            const tN = nN.width * nN.height < NN.width * NN.height ? nN : NN;
            let ON = fn(Math.max(tN.width, 64)),
              VN = fn(Math.max(tN.height, 64));
            if (rn({
                width: ON,
                height: VN
              }) > eN) {
              const NN = ON,
                nN = VN;
              for (ON = fn(ON * Math.sqrt(16 * eN * 16 / (ON * VN))), VN = fn(ON * nN / NN); rn({
                  width: ON,
                  height: VN
                }) > eN;) ON -= 2, VN = fn(ON * nN / NN)
            }
            return {
              width: ON,
              height: VN
            }
          }(0 === eN.width ? nN.nd : eN, nN.nd, this.grab.maxMacroblocks);
        this.pendingGrab = nN, createImageBitmap(NN, {
          resizeWidth: tN.width,
          resizeHeight: tN.height,
          resizeQuality: "low"
        }).then((NN => {
          this.pendingGrab === nN ? (this.pendingGrab = null, this.deliverMeasured(NN, nN)) : NN.close()
        }), (NN => {
          this.pendingGrab === nN && (this.pendingGrab = null, this.grabFailed(NN))
        })), nN.syncMs = performance.now() - nN.startMs
      }
      onStreamFrame(NN) {
        const nN = this.pendingGrab;
        if (null === nN) return;
        this.pendingGrab = null;
        const eN = performance.now();
        let tN;
        try {
          tN = new VideoFrame(NN, {
            timestamp: nN.timestampUs
          })
        } catch (ON) {
          return void this.grabFailed(ON)
        }
        nN.syncMs += performance.now() - eN, this.deliverMeasured(tN, nN)
      }
      deliverMeasured(NN, nN) {
        const eN = performance.now();
        this.deliver(NN, nN), this.recordCost(Math.max(nN.syncMs + performance.now() - eN, this.frameCostFloorMs))
      }
      deliver(NN, nN) {
        const eN = {
          type: "frame",
          image: NN,
          timestampUs: nN.timestampUs,
          nd: nN.nd,
          captureFps: nN.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(eN, [NN])
        } catch (tN) {
          return NN.close(), void this.grabFailed(tN)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(NN) {
        this.budget.record(NN), this.applyFps()
      }
      grabFailed(NN) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", NN);
        !(NN instanceof DOMException && "InvalidStateError" === NN.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${NN instanceof Error?NN.message:String(NN)}`))
      }
      applyFps() {
        const NN = this.budgetedFps();
        if (NN === this.captureFps) return;
        this.captureFps = NN, this.frameLimiter.setMaxFps(NN);
        const nN = this.budgetMsPerSecond > 0 && this.budget.paused;
        nN !== this.paused && (this.paused = nN, this.events.pausedChanged(nN, this.budget.averageCostMs), nN && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var Tn = eN(1542);
    class hn {
      constructor(NN) {
        this.events = NN, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var NN;
        const nN = (0, Tn.W)().gameRender();
        if (null === nN || nN.canvas === this.canvas) return nN;
        const eN = null !== this.canvas;
        return this.canvas = nN.canvas, this.observe(nN.canvas, null !== (NN = nN.contextEvents) && void 0 !== NN ? NN : nN.canvas), eN ? this.events.onCanvasSwapped(nN) : this.events.onFirstCanvas(nN), nN
      }
      stop() {
        var NN, nN;
        null === (NN = this.resizeObserver) || void 0 === NN || NN.disconnect(), null === (nN = this.listeners) || void 0 === nN || nN.abort()
      }
      observe(NN, nN) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: eN
        } = this.listeners;
        nN.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: eN
        }), nN.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: eN
        });
        const tN = NN.getBoundingClientRect();
        this.size = {
          width: Math.round(tN.width),
          height: Math.round(tN.height)
        }, this.resizeObserver = new ResizeObserver((NN => {
          const nN = NN[NN.length - 1].contentRect,
            eN = {
              width: Math.round(nN.width),
              height: Math.round(nN.height)
            };
          0 !== eN.width && 0 !== eN.height && (this.size = eN, this.events.onResized(eN))
        })), this.resizeObserver.observe(NN)
      }
    }
    const Rn = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Xn = 12e4;
    class Yn extends Error {
      constructor(NN, nN) {
        super(nN), this.reason = NN
      }
    }
    class gn {
      constructor(NN, nN, eN, tN, ON) {
        this.access = NN, this.uploadToken = nN, this.transport = eN, this.callbacks = tN, this.options = ON, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(NN) {
        return this.segments.has(NN)
      }
      open(NN, nN) {
        this.segments.set(NN, {
          journalId: NN,
          sequence: nN,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(NN, nN) {
        const eN = this.segments.get(NN);
        if (void 0 !== eN) {
          eN.parts.push(nN), eN.bytes += nN.bytes.byteLength, !eN.cut && null === eN.totalParts && eN.bytes > this.options.maxHeldBytes / 2 && (eN.cut = !0, this.callbacks.cut());
          for (const NN of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(NN, "byteCap"), this.downUntilMs = this.options.nowMs() + Xn
          }
          this.pump()
        }
      }
      close(NN, nN) {
        const eN = this.segments.get(NN);
        void 0 !== eN && (eN.totalParts = nN, this.pump())
      }
      forget(NN) {
        this.segments.delete(NN)
      }
      releaseAll() {
        for (const NN of this.segments.values()) NN.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: NN.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let NN = 0;
        for (const nN of this.segments.values()) NN += nN.bytes;
        return NN
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let nN = this.nextWork(); null !== nN; nN = this.nextWork()) try {
            await this.advance(nN)
          } catch (NN) {
            const eN = NN instanceof Yn ? NN.reason : "unreachable",
              tN = "unreachable" === eN || "refused" === eN;
            console.warn(`Session replay part joiner failed on video segment ${nN.sequence}; uploading ${tN?"every held segment":"it"} straight to storage.`, NN), "unreachable" === eN && (this.downUntilMs = this.options.nowMs() + Xn);
            for (const ON of tN ? [...this.segments.values()] : [nN]) this.handBack(ON, eN)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const NN of this.segments.values())
          if (NN.sentParts < NN.parts.length || NN.totalParts === NN.parts.length) return NN;
        return null
      }
      async advance(NN) {
        if (NN.sentParts < NN.parts.length) return this.expectHeld(await this.sendPart(NN, NN.parts[NN.sentParts])), void NN.sentParts++;
        for (let nN = 0; this.owns(NN.journalId); nN++) {
          const eN = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: NN.sequence,
            parts: NN.parts.length
          })));
          if (!this.owns(NN.journalId)) return;
          if ("stored" === eN.outcome && eN.stored.parts === NN.parts.length) return this.segments.delete(NN.journalId), void this.callbacks.stored(NN.journalId, NN.sequence, eN.stored);
          if ("missing" !== eN.outcome || nN >= 2) throw this.failure(eN);
          for (const nN of eN.parts) {
            if (!this.owns(NN.journalId)) return;
            const eN = NN.parts[nN];
            if (void 0 === eN) throw new Yn("missing", `the joiner asked for part ${nN} of ${NN.parts.length}`);
            this.expectHeld(await this.sendPart(NN, eN))
          }
        }
      }
      sendPart(NN, nN) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: NN.sequence,
          index: nN.index,
          meta: {
            ...nN.meta,
            startMs: Math.round(nN.meta.startMs),
            endMs: Math.round(nN.meta.endMs)
          },
          completeUntilUs: nN.completeUntilUs
        }, nN.bytes)))
      }
      expectHeld(NN) {
        if ("buffered" !== NN.outcome) throw this.failure(NN)
      }
      failure(NN) {
        if ("refused" === NN.outcome) return this.refused = !0, new Yn("refused", `refused: ${NN.reason}`);
        const nN = "stored" === NN.outcome ? "shortStored" : "missing" === NN.outcome ? "missing" : "closed";
        return new Yn(nN, `answered ${NN.outcome}`)
      }
      async request(NN) {
        for (let eN = 1;; eN++) {
          try {
            return await NN()
          } catch (nN) {
            if (eN >= 3) throw nN
          }
          await this.options.wait(1e3 * 2 ** (eN - 1))
        }
      }
      handBack(NN, nN) {
        this.segments.delete(NN.journalId) && (this.stats.handBacks[nN]++, this.callbacks.handBack(NN.journalId, NN.sequence, NN.parts, NN.totalParts))
      }
    }
    const Jn = yN.d;
    class wn {
      constructor(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = NN, this.uploadToken = nN, this.nextTelemetrySequence = eN, this.queuedDomAfter = tN, this.nowMs = ON, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(NN, nN, eN, tN, ON) {
        const VN = this.segment(NN, nN, eN, tN);
        if (void 0 === ON) return void this.request(VN, 0);
        const uN = ON.then((() => {
          this.stopped || this.segments.get(bn(NN, nN)) !== VN || VN.requested || this.request(VN, 0), this.videoDue === uN && (this.videoDue = null)
        }));
        this.videoDue = uN
      }
      async takeDom(NN) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, NN);
        const nN = this.dom;
        if ((null === nN || void 0 === nN ? void 0 : nN.sequence) !== NN) return;
        this.dom = null;
        const eN = await nN.upload;
        return void 0 !== eN && Zn(eN, this.nowMs()) ? eN.upload : void 0
      }
      async get(NN, nN, eN, tN, ON) {
        const VN = this.segment(NN, nN, eN, ON),
          uN = VN.requests.find((NN => tN >= NN.first && tN < NN.end));
        if (void 0 === this.valid(VN, tN) && void 0 !== uN) {
          const NN = await uN.answer.catch((() => null));
          if (null !== NN && "rejected" in NN) return NN
        }
        let KN = this.valid(VN, tN);
        if (void 0 === KN) {
          const NN = await this.request(VN, tN).answer;
          if ("rejected" in NN) return NN;
          KN = NN[0]
        }
        return KN
      }
      takeTelemetry(NN) {
        const nN = this.telemetry;
        if ((null === nN || void 0 === nN ? void 0 : nN.sequence) === NN) return this.telemetry = null, Zn(nN.held, this.nowMs()) ? nN.held.target : void 0
      }
      peek(NN, nN, eN) {
        const tN = this.segments.get(bn(NN, nN));
        return void 0 === tN ? void 0 : this.valid(tN, eN)
      }
      expire(NN, nN, eN) {
        const tN = this.segments.get(bn(NN, nN)),
          ON = null === tN || void 0 === tN ? void 0 : tN.held.get(eN);
        if (void 0 !== tN && void 0 !== ON)
          for (const [VN, uN] of tN.held) uN.expiresAtMs <= ON.expiresAtMs && tN.held.delete(VN)
      }
      stop() {
        this.stopped = !0
      }
      forget(NN, nN) {
        this.segments.delete(bn(NN, nN))
      }
      segment(NN, nN, eN, tN) {
        const ON = bn(NN, nN);
        let VN = this.segments.get(ON);
        return void 0 === VN && (VN = {
          kind: NN,
          sequence: nN,
          contentType: eN,
          slots: tN,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(ON, VN)), VN
      }
      valid(NN, nN) {
        const eN = NN.held.get(nN);
        return void 0 !== eN && Zn(eN, this.nowMs()) ? eN.target : void 0
      }
      telemetryToAskFor() {
        const NN = this.nextTelemetrySequence(),
          nN = this.telemetry;
        return this.telemetryAsked === NN || null !== nN && nN.sequence === NN && Zn(nN.held, this.nowMs()) ? null : NN
      }
      domToAskFor() {
        var NN;
        const nN = this.queuedDomAfter(this.domTaken);
        return null === nN || nN.sequence === (null === (NN = this.dom) || void 0 === NN ? void 0 : NN.sequence) ? null : nN
      }
      request(NN, nN) {
        const eN = nN < NN.slots.count ? NN.slots.count : nN + 1,
          tN = this.nowMs();
        NN.requested = !0;
        const ON = "video" === NN.kind ? this.telemetryToAskFor() : null;
        null !== ON && (this.telemetryAsked = ON);
        const VN = "video" === NN.kind ? this.domToAskFor() : null,
          uN = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: NN.kind,
            sequence: NN.sequence,
            contentType: NN.contentType,
            parts: {
              first: nN,
              count: eN - nN,
              maxBytes: NN.slots.maxBytes
            },
            ...null === ON ? {} : {
              nextTelemetry: {
                sequence: ON,
                maxBytes: Jn
              }
            },
            ...null === VN ? {} : {
              dom: VN
            }
          });
        if (null !== VN) {
          const NN = uN.then((NN => {
            if ("rejected" in NN || void 0 === NN.domUpload) return;
            const {
              expiresInSecs: nN,
              ...eN
            } = NN.domUpload;
            return {
              upload: eN,
              expiresAtMs: tN + 1e3 * nN
            }
          }), (() => {
            var NN;
            (null === (NN = this.dom) || void 0 === NN ? void 0 : NN.sequence) === VN.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: VN.sequence,
            upload: NN
          }
        }
        const KN = uN.then((eN => {
            var VN, uN;
            if ("rejected" in eN) return eN;
            const KN = tN + 1e3 * eN.expiresInSecs;
            eN.targets.forEach(((eN, tN) => {
              NN.held.set(nN + tN, {
                target: eN,
                expiresAtMs: KN
              })
            }));
            return null !== ON && ON >= this.nextTelemetrySequence() && (null !== (VN = null === (uN = this.telemetry) || void 0 === uN ? void 0 : uN.sequence) && void 0 !== VN ? VN : -1) <= ON && void 0 !== eN.telemetryTarget && (this.telemetry = {
              sequence: ON,
              held: {
                target: eN.telemetryTarget,
                expiresAtMs: KN
              }
            }), eN.targets
          })),
          HN = {
            first: nN,
            end: eN,
            answer: KN
          };
        NN.requests.push(HN);
        const FN = () => {
          NN.requests.splice(NN.requests.indexOf(HN), 1), null !== ON && this.telemetryAsked === ON && (this.telemetryAsked = null)
        };
        return KN.then(FN, FN), HN
      }
    }

    function Zn(NN, nN) {
      return NN.expiresAtMs - 6e4 > nN
    }

    function bn(NN, nN) {
      return `${NN}:${nN}`
    }
    const Gn = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function sn(NN) {
      return new Promise((nN => {
        const eN = () => {
            clearTimeout(tN), window.removeEventListener("online", eN), nN()
          },
          tN = setTimeout(eN, NN);
        window.addEventListener("online", eN)
      }))
    }
    const cn = ["video", "dom"],
      yn = "video",
      Cn = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Mn = "an earlier part of its segment was dropped",
      Dn = new Set([403, 408, 409, 429]),
      pn = new Set(["RequestTimeout", "IncompleteBody"]);
    class vn {
      constructor(NN, nN, eN, tN) {
        this.transport = NN, this.uploadToken = nN, this.options = eN, this.callbacks = tN, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new wn(NN, nN, (() => {
          var NN;
          return null !== (NN = this.nextSequence.get("telemetry")) && void 0 !== NN ? NN : 0
        }), (NN => {
          const nN = this.queue.find((nN => "dom" === nN.kind && nN.sequence > NN));
          return void 0 === nN ? null : {
            sequence: nN.sequence,
            byteLength: nN.bytes.byteLength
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
        return this.queue.map((NN => {
          let {
            kind: nN,
            sequence: eN,
            meta: tN
          } = NN;
          return {
            kind: nN,
            sequence: eN,
            meta: tN
          }
        }))
      }
      openSegment(NN, nN, eN, tN) {
        const ON = this.takeSequence(NN);
        return this.prefetchTargets(NN, ON, nN, eN, tN), ON
      }
      prefetchTargets(NN, nN, eN, tN, ON) {
        this.stopped || this.targets.prefetch(NN, nN, eN, tN, ON)
      }
      peekTarget(NN, nN, eN) {
        return this.targets.peek(NN, nN, eN)
      }
      closeSegment(NN, nN) {
        this.targets.forget(NN, nN), NN === yn && this.brokenSegments.delete(nN)
      }
      enqueue(NN) {
        var nN, eN, tN;
        const ON = null !== (nN = null !== (eN = null === (tN = NN.part) || void 0 === tN ? void 0 : tN.sequence) && void 0 !== eN ? eN : NN.sequence) && void 0 !== nN ? nN : null;
        if (this.stopped) return this.callbacks.onDropped(NN, "uploader stopped", ON), null;
        if (null !== ON && NN.kind === yn && this.brokenSegments.has(ON)) return this.callbacks.onDropped(NN, Mn, ON), null;
        "still" === NN.kind && this.removeQueued(NN.kind);
        const VN = {
            ...NN,
            sequence: null !== ON && void 0 !== ON ? ON : this.takeSequence(NN.kind)
          },
          uN = this.queue.findIndex(((nN, eN) => (eN > 0 || !this.uploadInFlight) && Cn[nN.kind] > Cn[NN.kind]));
        return this.queue.splice(-1 === uN ? this.queue.length : uN, 0, VN), this.queuedBytes += NN.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(VN) ? VN.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const NN of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= NN.bytes.byteLength, this.callbacks.onDropped(NN, "uploader stopped", NN.sequence)
      }
      takeSequence(NN) {
        var nN;
        const eN = null !== (nN = this.nextSequence.get(NN)) && void 0 !== nN ? nN : 0;
        return this.nextSequence.set(NN, eN + 1), eN
      }
      removeQueued(NN) {
        for (let nN = this.queue.length - 1; nN >= (this.uploadInFlight ? 1 : 0); nN--)
          if (this.queue[nN].kind === NN) {
            const [NN] = this.queue.splice(nN, 1);
            this.queuedBytes -= NN.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const NN of cn)
          for (const nN of [!1, !0])
            for (let eN = this.uploadInFlight ? 1 : 0; eN < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const tN = this.queue[eN];
              if (tN.kind !== NN || !0 === tN.dropLast && !nN) {
                eN++;
                continue
              }
              const [ON] = this.queue.splice(eN, 1);
              this.queuedBytes -= ON.bytes.byteLength, this.callbacks.onDropped(ON, "backlog over cap", ON.sequence), this.segmentBroken(ON)
            }
      }
      segmentBroken(NN) {
        if (void 0 !== NN.part && NN.kind === yn) {
          this.brokenSegments.add(NN.sequence);
          for (let nN = this.queue.length - 1; nN >= (this.uploadInFlight ? 1 : 0); nN--) {
            const eN = this.queue[nN];
            eN.kind === yn && void 0 !== eN.part && eN.sequence === NN.sequence && (this.queue.splice(nN, 1), this.queuedBytes -= eN.bytes.byteLength, this.callbacks.onDropped(eN, Mn, eN.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const NN = this.queue[0];
            this.uploadInFlight = !0;
            const nN = await this.upload(NN);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= NN.bytes.byteLength, "uploaded" !== nN.type ? (this.callbacks.onDropped(NN, nN.reason, NN.sequence), this.segmentBroken(NN), "refused" !== nN.type || this.stopped || "telemetry" !== NN.kind || (console.warn(`Session replay uploads refused (${nN.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(nN.reason))) : this.callbacks.onUploaded(NN, NN.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(NN) {
        let nN = null,
          eN = 0;
        for (let ON = 1;; ON++) {
          try {
            if (null === nN) {
              const eN = await this.requestTarget(NN);
              if ("rejected" in eN) {
                if (!eN.retryable) return {
                  type: "refused",
                  reason: eN.reason
                };
                throw new Error(`rejected for now: ${eN.reason}`)
              }
              nN = eN
            }
            try {
              "put" === nN.type ? await this.transport.put(nN.url, NN.bytes, NN.contentType, nN.ifNoneMatch) : await this.transport.post(nN.target, NN.bytes, NN.contentType)
            } catch (tN) {
              if (tN instanceof AN.b && null !== tN.status && tN.status < 500 && !Dn.has(tN.status) && (null === tN.storageCode || !pn.has(tN.storageCode))) return console.warn(`Session replay ${NN.kind} segment ${NN.sequence} refused by storage:`, tN), {
                type: "dropped",
                reason: tN.message
              };
              throw tN
            }
            return {
              type: "uploaded"
            }
          } catch (tN) {
            const ON = tN instanceof Error ? tN.message : String(tN),
              VN = void 0 === NN.part ? "" : ` part ${NN.part.index}`;
            if (console.warn(`Session replay ${NN.kind} segment ${NN.sequence}${VN} upload failed:`, tN), tN instanceof AN.b && (403 === tN.status && (nN = null, void 0 !== NN.part && this.targets.expire(NN.kind, NN.sequence, NN.part.index)), ++eN >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: ON
            }
          }
          const VN = Math.min(3e4, this.options.baseBackoffMs * 2 ** (ON - 1));
          if (await this.options.wait(VN * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(NN) {
        const {
          part: nN
        } = NN;
        if (void 0 !== nN) {
          const eN = await this.targets.get(NN.kind, NN.sequence, NN.contentType, nN.index, nN.slots);
          return "rejected" in eN ? eN : {
            type: "post",
            target: eN
          }
        }
        const eN = "dom" === NN.kind ? await this.targets.takeDom(NN.sequence) : void 0;
        if (void 0 !== eN) return {
          type: "put",
          url: eN.uploadUrl,
          ifNoneMatch: eN.ifNoneMatch
        };
        const tN = "telemetry" === NN.kind && NN.bytes.byteLength <= Jn ? this.targets.takeTelemetry(NN.sequence) : void 0;
        if (void 0 !== tN) return {
          type: "post",
          target: tN
        };
        const ON = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: NN.kind,
          sequence: NN.sequence,
          contentType: NN.contentType,
          byteLength: NN.bytes.byteLength
        });
        return "rejected" in ON ? ON : {
          type: "put",
          url: ON.uploadUrl,
          ifNoneMatch: ON.ifNoneMatch
        }
      }
    }
    class In {
      constructor(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = NN, this.slots = nN, this.manifest = eN, this.journal = tN, this.cut = ON, this.joiner = VN, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(NN, nN) {
        switch (NN.type) {
          case "videoSegmentOpened": {
            var eN, tN;
            if (null !== (eN = this.joiner) && void 0 !== eN && eN.accepting) {
              var ON;
              const nN = this.uploader.takeSequence("video");
              this.joiner.open(NN.journalId, nN), this.openJournalId = NN.journalId, null === (ON = this.journal) || void 0 === ON || ON.videoQueued(NN.journalId, nN);
              break
            }
            const VN = this.uploader.openSegment("video", "video/mp4", this.slots, nN);
            this.segments.set(NN.journalId, {
              sequence: VN,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = NN.journalId, null === (tN = this.journal) || void 0 === tN || tN.videoQueued(NN.journalId, VN);
            break
          }
          case "videoPart": {
            var VN;
            if (null !== (VN = this.joiner) && void 0 !== VN && VN.owns(NN.journalId)) {
              const {
                index: nN,
                bytes: eN,
                meta: tN,
                completeUntilUs: ON,
                completeUntilIndex: VN
              } = NN;
              this.joiner.addPart(NN.journalId, {
                index: nN,
                bytes: eN,
                meta: tN,
                completeUntilUs: ON,
                completeUntilIndex: VN
              });
              break
            }
            const nN = this.segments.get(NN.journalId);
            void 0 !== nN && this.enqueuePart(NN.journalId, nN.sequence, NN);
            break
          }
          case "videoSegmentClosed": {
            var uN;
            if (null !== (uN = this.joiner) && void 0 !== uN && uN.owns(NN.journalId)) {
              var KN;
              if (this.openJournalId === NN.journalId && (this.openJournalId = null), NN.parts > 0) this.joiner.close(NN.journalId, NN.parts);
              else this.joiner.forget(NN.journalId), null === (KN = this.journal) || void 0 === KN || KN.videoSettled(NN.journalId);
              break
            }
            const nN = this.segments.get(NN.journalId);
            if (void 0 === nN) break;
            nN.totalParts = NN.parts, this.openJournalId === NN.journalId && (this.openJournalId = null), this.maybeDone(NN.journalId, nN);
            break
          }
        }
      }
      joinedStored(NN, nN, eN) {
        this.manifest.setVideoSegment(nN, eN.meta, null), this.storedWhole.set(nN, NN)
      }
      joinedHandedBack(NN, nN, eN, tN) {
        const ON = {
          sequence: nN,
          settledParts: 0,
          totalParts: tN,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(NN, ON), this.uploader.prefetchTargets("video", nN, "video/mp4", this.slots);
        for (const VN of eN) this.enqueuePart(NN, nN, VN)
      }
      enqueuePart(NN, nN, eN) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: eN.bytes,
          meta: {
            type: "video",
            meta: eN.meta,
            journalId: NN,
            index: eN.index,
            completeUntilUs: eN.completeUntilUs,
            completeUntilIndex: eN.completeUntilIndex
          },
          part: {
            sequence: nN,
            index: eN.index,
            slots: this.slots
          }
        })
      }
      landed(NN, nN) {
        if (null !== NN.completeUntilUs && NN.meta.endMs > NN.meta.startMs) {
          var eN, tN;
          const ON = this.segments.get(NN.journalId);
          void 0 !== ON && (ON.landedParts = NN.index + 1), this.manifest.setVideoSegment(nN, NN.meta, NN.index + 1), null === (eN = this.journal) || void 0 === eN || eN.videoPartLanded(NN.journalId, {
            partsLanded: NN.index + 1,
            completeUntilUs: NN.completeUntilUs,
            meta: NN.meta
          }, null !== (tN = NN.completeUntilIndex) && void 0 !== tN ? tN : 0)
        }
        this.settled(NN)
      }
      dropped(NN) {
        this.settled(NN), NN.journalId === this.openJournalId && NN.journalId !== this.cutJournalId && (this.cutJournalId = NN.journalId, this.cut())
      }
      listed(NN, nN) {
        if (null !== nN)
          for (const [tN, ON] of this.segments) ON.sequence === NN && (ON.listedParts = Math.max(ON.listedParts, nN), this.maybeDone(tN, ON));
        else {
          const nN = this.storedWhole.get(NN);
          var eN;
          void 0 !== nN && (this.storedWhole.delete(NN), null === (eN = this.journal) || void 0 === eN || eN.videoSettled(nN))
        }
      }
      settled(NN) {
        const nN = this.segments.get(NN.journalId);
        void 0 !== nN && (nN.settledParts++, this.maybeDone(NN.journalId, nN))
      }
      maybeDone(NN, nN) {
        if (null === nN.totalParts || nN.settledParts < nN.totalParts) return;
        const eN = nN.listedParts >= nN.landedParts;
        var tN, ON;
        nN.uploaded || (nN.uploaded = !0, this.uploader.closeSegment("video", nN.sequence), eN || null === (tN = this.journal) || void 0 === tN || tN.videoUploaded(NN));
        eN && (this.segments.delete(NN), null === (ON = this.journal) || void 0 === ON || ON.videoSettled(NN))
      }
    }
    var Sn = eN(5531),
      kn = eN(6733),
      Un = eN(6718);
    class Qn {
      constructor(NN, nN) {
        this.deps = NN, this.videoStatus = nN, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new hn({
          onFirstCanvas: NN => {
            void 0 === NN.noVideo ? this.attachToCanvas(NN) : (0, kn.n)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = NN.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: NN => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== NN.noVideo ? this.videoUnavailable(NN.noVideo) : null !== this.capture && (this.capture.start(NN), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: NN => {
            this.postToWorker({
              type: "resize",
              cssSize: NN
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
      attachToCanvas(NN) {
        if (null !== this.deps.videoConfig && "no_game" === this.videoStatus) try {
          this.startVideo(NN, this.deps.videoConfig), this.setVideoStatus("not_filmed", null)
        } catch (nN) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", nN), this.videoUnavailable(`video couldn't start: ${nN instanceof Error?nN.message:String(nN)}`)
        }
      }
      startVideo(NN, nN) {
        var eN, tN, ON;
        const VN = new Fn,
          uN = (0, bN.o)(nN),
          KN = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          HN = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => FN), KN),
          FN = new In(this.deps.uploader, uN, this.deps.manifest, this.deps.journal, KN, HN);
        VN.onmessage = NN => {
          this.onWorkerMessage(NN.data, FN)
        }, VN.onerror = NN => {
          console.error("Session replay video worker error.", NN.message), this.worker === VN && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${NN.message||"it didn't load"}`))
        }, this.worker = VN, this.uploads = FN, this.joiner = HN, this.deps.debug.joiner = null !== (eN = null === HN || void 0 === HN ? void 0 : HN.stats) && void 0 !== eN ? eN : null, this.videoStarted = !0, this.deps.stills.start();
        const fN = (0, UN.getOperatingSystem)(),
          rN = (0, kN.b)();
        this.postToWorker({
          type: "init",
          videoConfig: nN,
          partPlan: {
            ...uN,
            partDurationMs: nN.partDurationMs,
            keyframeIntervalMs: nN.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: nN.softwareEncoderPlatforms.includes(fN),
            preferQualityLatency: "ios" === fN
          },
          journalRecordingId: null !== (tN = null === (ON = this.deps.journal) || void 0 === ON ? void 0 : ON.recordingId) && void 0 !== tN ? tN : null
        });
        const dN = function(NN, nN, eN, tN) {
          const ON = tN && NN.streamGrabEngines.includes(eN) ? "stream" : NN.videoFrameGrabPlatforms.includes(nN) ? "videoFrame" : "bitmap";
          return {
            path: ON,
            frameCostFloorMs: Math.max(NN.captureFrameCostFloorMs, "stream" === ON ? 2.5 : 0, "ios" === nN ? 3.5 : 0)
          }
        }(nN, fN, rN, Bn.isSupported() && !NN.renderer.endsWith("webgpu"));
        this.capture = new jn(VN, nN.maxFps, {
          msPerSecond: nN.captureBudgetMsPerSecond,
          frameCostFloorMs: dN.frameCostFloorMs
        }, {
          path: dN.path,
          maxMacroblocks: nN.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: NN => {
            this.endVideo(), this.videoStopped("stopped_error", NN)
          },
          pausedChanged: Un.k
        }), this.capture.start(NN)
      }
      createJoiner(NN, nN, eN) {
        return new gn(NN, this.deps.recording.uploadToken, new nn(NN.url), {
          stored: (NN, eN, tN) => {
            nN().joinedStored(NN, eN, tN), this.deps.pageExit.segmentLanded()
          },
          handBack: (NN, eN, tN, ON) => {
            nN().joinedHandedBack(NN, eN, tN, ON)
          },
          cut: eN
        }, {
          wait: sn,
          nowMs: Date.now,
          maxHeldBytes: Rn[this.deps.platformType]
        })
      }
      onWorkerMessage(NN, nN) {
        var eN, tN, ON, VN;
        switch (NN.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), nN.onWorkerMessage(NN, "videoSegmentOpened" === NN.type ? null === (eN = this.deps.dom()) || void 0 === eN ? void 0 : eN.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(NN, document.hidden);
            break;
          case "stats":
            ON = this.deps.debug, VN = NN.stats, ON.workerStats.push(VN), ON.workerStats.length > 120 && ON.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(NN.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = NN.level, null === (tN = this.capture) || void 0 === tN || tN.setMaxFps(NN.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, sN.c)(),
              level: NN.level,
              maxFps: NN.maxFps,
              reason: NN.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${NN.level} (${NN.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(NN.reason)
        }
      }
      videoUnavailable(NN) {
        var nN, eN;
        null === (nN = this.capture) || void 0 === nN || nN.stop(), this.capture = null, null === (eN = this.worker) || void 0 === eN || eN.terminate(), this.worker = null, this.videoStopped("stopped_error", NN)
      }
      videoStopped(NN, nN) {
        (0, kn.n)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = nN, "stopped_error" === NN && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(NN, nN))
      }
      setVideoStatus(NN, nN) {
        this.videoStatus = NN, (0, kn.n)(NN) || (0, Sn.j)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, Un.l)(NN, nN)
      }
      maybeLogStats(NN) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const nN = Math.round(1e3 * NN.encodedFrames / NN.windowMs);
        console.warn(`Session replay stats: ${nN} fps encoded, ${NN.encodeWidth}x${NN.encodeHeight} ${NN.hardwareAcceleration}`)
      }
      onCellular() {
        (0, kn.n)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var NN;
        null === (NN = this.capture) || void 0 === NN || NN.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const nN = this.worker;
        this.worker = null, setTimeout((() => {
          null === nN || void 0 === nN || nN.terminate()
        }), 15e3)
      }
      postToWorker(NN) {
        var nN;
        null === (nN = this.worker) || void 0 === nN || nN.postMessage(NN)
      }
    }
    const xn = 3 * yN.d / 4,
      an = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var Pn = eN(44287);
    const En = {
        count: 1,
        maxBytes: bN.k
      },
      mn = "image/jpeg";
    class Wn {
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yN.f;
        this.uploader = NN, this.manifest = nN, this.relay = eN, this.keepalive = tN, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(NN, nN) {
        let {
          bytes: eN,
          small: tN,
          atMs: ON
        } = NN;
        const VN = eN.byteLength <= En.maxBytes ? eN : tN;
        null !== VN && (this.latest = {
          bytes: VN,
          small: tN,
          atMs: ON
        }, nN && this.upload())
      }
      upload() {
        var NN, nN;
        const eN = this.latest;
        if (this.stopped || null === eN || eN.atMs <= (null !== (NN = null === (nN = this.queued) || void 0 === nN ? void 0 : nN.atMs) && void 0 !== NN ? NN : -1 / 0)) return;
        const tN = this.takeSequence();
        this.queued = {
          atMs: eN.atMs,
          sequence: tN
        }, this.uploader.enqueue({
          kind: "still",
          contentType: mn,
          bytes: eN.bytes,
          meta: {
            type: "still",
            atMs: eN.atMs,
            sequence: tN
          },
          part: {
            sequence: tN,
            index: 0,
            slots: En
          }
        })
      }
      landed(NN) {
        this.manifest.setStill(NN.atMs, NN.sequence), this.uploader.closeSegment("still", NN.sequence)
      }
      dropped(NN) {
        this.uploader.closeSegment("still", NN.sequence)
      }
      beacon() {
        var NN, nN, eN, tN;
        const ON = this.latest;
        if (this.stopped || null === ON || ON.atMs <= (null !== (NN = null === (nN = this.manifest.contents.still) || void 0 === nN ? void 0 : nN.atMs) && void 0 !== NN ? NN : -1 / 0)) return;
        const VN = (null === (eN = this.queued) || void 0 === eN ? void 0 : eN.atMs) === ON.atMs ? this.queued : null;
        if (null !== VN && this.keepalive.isInFlight(mn)) return void this.manifest.setStill(ON.atMs, VN.sequence);
        const uN = null !== (tN = null === VN || void 0 === VN ? void 0 : VN.sequence) && void 0 !== tN ? tN : this.nextSequence,
          KN = this.uploader.peekTarget("still", uN, 0);
        if (void 0 !== KN)
          for (const HN of [ON.bytes, ON.small])
            if (null !== HN && this.sendBeacon(KN, HN)) return null === VN && this.takeSequence(), void this.manifest.setStill(ON.atMs, uN)
      }
      sendBeacon(NN, nN) {
        var eN, tN;
        const ON = null !== (eN = null === (tN = this.relay) || void 0 === tN ? void 0 : tN.beacon({
          method: "POST",
          url: NN.url,
          fields: NN.fields
        }, nN, mn, this.keepalive)) && void 0 !== eN ? eN : null;
        if (null !== ON) return ON;
        const {
          form: VN,
          byteLength: uN
        } = (0, Pn.i)(NN, nN, mn);
        return this.keepalive.sendUploadBeacon(NN.url, VN, uN)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const NN = this.nextSequence++;
        return this.prefetchNext(), NN
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, mn, En)
      }
    }
    var zn = eN(6727),
      qn = eN(44289),
      An = eN(44294),
      Ne = eN(44311),
      ne = eN(8993),
      ee = eN(9001);

    function te(NN) {
      return 50 * Math.floor(NN / 50)
    }
    class Oe {
      constructor() {
        this.writer = new ne.c((0, sN.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(NN, nN, eN) {
        null !== NN && (this.setActionBits(NN.getActionBits(), (0, sN.c)()), this.setPointerLocked(NN.isPointerLocked(), (0, sN.c)()), this.unsubscribers.push(NN.onKey(((NN, nN, tN, ON, VN, uN) => {
          const KN = (0, ee.c)(NN);
          VN || !eN ? this.writer.writeKey(te(uN), KN, nN, tN, ON) : 0 !== KN && null === (0, ee.d)(NN) && this.writer.writeKey(te(uN), 0, nN, tN, ON)
        })), NN.onActions(((NN, nN) => {
          this.setActionBits(NN, nN)
        })), NN.onPointerLock(((NN, nN) => {
          this.setPointerLocked(NN, nN)
        })))), this.unsubscribers.push((0, Tn.L)((() => {
          const NN = (0, Tn.j)();
          this.writer.writeFrame((0, sN.c)() - NN, NN), this.framesSinceFpsSample++, nN()
        })))
      }
      writeState(NN, nN) {
        this.writer.writeState((0, sN.c)(), {
          backingWidth: NN.canvas.width,
          backingHeight: NN.canvas.height,
          cssWidth: NN.cssWidth,
          cssHeight: NN.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: NN.renderer,
          pingMs: NN.pingMs,
          hidden: nN,
          qualityLevel: NN.qualityLevel
        })
      }
      writeEvent(NN) {
        this.writer.writeEvent((0, sN.c)(), NN)
      }
      sampleFps() {
        const NN = performance.now(),
          nN = NN - this.lastFpsSampleMs,
          eN = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = NN, this.framesSinceFpsSample = 0, 0 === eN || nN <= 0 ? null : 1e3 * eN / nN
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const NN = this.writer.chunkStartMs,
          nN = (0, sN.c)(),
          eN = this.writer.takeChunk(nN);
        return 0 !== this.actionBits && this.writer.writeActions(nN, this.actionBits), this.pointerLocked && this.writer.writeEvent(nN, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: eN,
          startMs: NN,
          endMs: nN
        }
      }
      stop() {
        for (const NN of this.unsubscribers) NN();
        this.unsubscribers = []
      }
      setPointerLocked(NN, nN) {
        NN !== this.pointerLocked && (this.pointerLocked = NN, this.writer.writeEvent(nN, NN ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(NN, nN) {
        NN !== this.actionBits && (this.actionBits = NN, this.writer.writeActions(te(nN), NN))
      }
    }
    var Ve = eN(44315);
    class ue {
      constructor(NN, nN) {
        var eN;
        this.recording = NN, this.telemetry = new Oe, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const tN = nN.dryRun ? null : null !== (eN = NN.partJoiner) && void 0 !== eN ? eN : null,
          ON = null === tN ? null : (0, qN.k)(en(tN)),
          uN = nN.dryRun ? new Pn.c : new Pn.f((0, oN.c)().segmentUploadUrl, {
            relay: ON
          }),
          KN = nN.dryRun ? function(NN) {
            var nN, eN, tN, ON;
            const uN = VN[NN],
              KN = PN("replayLowMemoryFps");
            return {
              ...uN,
              maxFps: null !== (nN = PN("replayMaxFps")) && void 0 !== nN ? nN : uN.maxFps,
              maxMacroblocks: null !== (eN = PN("replayMaxMacroblocks")) && void 0 !== eN ? eN : uN.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (tN = PN("replayCaptureBudgetMs")) && void 0 !== tN ? tN : uN.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (ON = PN("replayCaptureCostFloorMs")) && void 0 !== ON ? ON : uN.captureFrameCostFloorMs,
              softwareEncoderPlatforms: EN("replayEncoder", "software", "hardware", uN.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: EN("replayGrab", "videoFrame", "bitmap", uN.videoFrameGrabPlatforms),
              streamGrabEngines: mN(uN.streamGrabEngines),
              lowMemoryVideo: null === KN ? uN.lowMemoryVideo : {
                ...uN.lowMemoryVideo,
                maxFps: KN
              }
            }
          }(nN.platformType) : NN.videoConfig && (FN = NN.videoConfig, fN = nN.platformType, {
            ...VN[fN],
            ...FN
          });
        var FN, fN;
        const rN = (0, kn.d)(KN);
        this.videoConfig = KN && (0, kn.h)(KN), (0, Sn.j)((0, kn.n)(rN) ? "video" : "dom_only", NN), this.manifest = new vN(NN.recordingId, NN.uploadToken, !nN.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: NN.expiresAtMs - 6e4,
          onSend: NN => {
            var nN;
            null === (nN = this.journal) || void 0 === nN || nN.manifestSent(NN)
          },
          onListed: NN => {
            let {
              list: nN,
              value: eN
            } = NN;
            var tN, ON;
            if ("videoSegments" === nN) null === (tN = this.video.uploads) || void 0 === tN || tN.listed(eN.sequence, null !== (ON = eN.parts) && void 0 !== ON ? ON : null);
            else if ("telemetrySegments" === nN) {
              var VN;
              null === (VN = this.journal) || void 0 === VN || VN.telemetrySettled(eN.sequence)
            } else {
              var uN;
              null === (uN = this.journal) || void 0 === uN || uN.domSettled(eN.sequence)
            }
          }
        }), !nN.dryRun && Ne.d.supported && (this.journal = new Vn(new Ne.d, NN, this.manifest.contents, (0, oN.c)())), this.debug = function() {
          const NN = {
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
          return window.sessionReplayDebug = NN, NN
        }(), this.uploader = new vn(uN, NN.uploadToken, {
          ...Gn,
          maxBacklogBytes: an[nN.platformType],
          wait: sn
        }, {
          onUploaded: (NN, nN) => {
            var eN;
            this.debug.uploadedBytesByKind[NN.kind] = (null !== (eN = this.debug.uploadedBytesByKind[NN.kind]) && void 0 !== eN ? eN : 0) + NN.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(NN.meta, nN, NN.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (NN, nN, eN) => {
            var tN;
            if (console.warn(`Session replay dropped a ${NN.kind} segment: ${nN}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === NN.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (tN = this.video.uploads) || void 0 === tN || tN.dropped(NN.meta);
            else if ("still" === NN.meta.type) this.stills.dropped(NN.meta);
            else if ("telemetry" === NN.meta.type && null !== eN) {
              var ON;
              null === (ON = this.journal) || void 0 === ON || ON.telemetrySettled(eN)
            } else if ("dom" === NN.meta.type && null !== eN) {
              var VN;
              null === (VN = this.journal) || void 0 === VN || VN.domSettled(eN)
            }
          },
          onStopped: NN => {
            this.stop(`uploads refused: ${NN}`)
          }
        }), this.stills = new Wn(this.uploader, this.manifest, ON), this.pageExit = new un({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var NN, nN;
            null === (NN = this.dom) || void 0 === NN || NN.cut(), null === (nN = this.dom) || void 0 === nN || nN.cutAfterNextBatch()
          },
          postToWorker: NN => {
            this.video.postToWorker(NN)
          },
          writeEvent: NN => {
            this.telemetry.writeEvent(NN)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var NN;
            null === (NN = this.video.joiner) || void 0 === NN || NN.releaseAll()
          }
        }), this.video = new Qn({
          recording: NN,
          videoConfig: this.videoConfig,
          joinerAccess: tN,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: nN.dryRun ? {
            logStats: !0 === lN.h.getItem("replayLogStats")
          } : aN,
          platformType: nN.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, rN);
        const dN = nN.dryRun ? function() {
          var NN;
          const nN = null !== (NN = (0, xN.d)() ? QN.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== NN ? NN : lN.h.getItem("replayPostHogHost");
          return "string" === typeof nN && nN.length > 0 ? {
            apiHost: nN,
            projectApiKey: "dry-run"
          } : null
        }() : NN.posthog;
        if (this.ownFpsMonitor = null === dN ? new Ve.e({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, HN.k.subscribe("sessionReplayLowFps", (NN => {
            let {
              low: nN
            } = NN;
            this.isStopped || this.onLowFps(nN)
          })), HN.k.subscribe("sessionReplayStayProgress", (NN => {
            !this.isStopped && this.manifest.updateCurrentStay(NN) && this.manifest.sendSoon()
          })), HN.k.subscribe("sessionReplayGameQuit", (NN => {
            let {
              reasons: nN,
              gameName: eN
            } = NN;
            nN.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(eN) && this.pageExit.sendManifest()
          })), null !== nN.currentGame && (this.listStay(nN.currentGame), HN.k.dr("sessionReplayStayOpened", nN.currentGame.gameNameWithVariation)), this.start(NN.expiresAtMs), this.dom = null, null !== dN) {
          const eN = new wN(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: NN => this.isStopped || this.pageExit.isHiding || document.hidden && !NN
          }, this.journal, new ZN.e, nN.dryRun ? null : new SN(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = eN, (0, Un.b)({
            recording: NN,
            posthog: dN,
            videoStatus: this.video.videoStatus,
            dryRun: nN.dryRun,
            timelineJournal: this.journal,
            onDomBatch: NN => {
              eN.add(NN)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var NN, nN;
        return null !== (NN = null === (nN = this.videoConfig) || void 0 === nN ? void 0 : nN.manifestIntervalMs) && void 0 !== NN ? NN : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(NN) {
        const {
          lobbyName: nN,
          ...eN
        } = NN;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === nN ? eN : {
          ...eN,
          lobbyName: nN
        })
      }
      gameJoined(NN) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(NN), HN.k.dr("sessionReplayStayOpened", NN.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(NN, nN) {
        this.isStopped || (this.manifest.addCreatorGrant(NN, nN), this.manifest.send())
      }
      onLowFps(NN) {
        this.lowFpsOpen = NN, NN && this.manifest.flagCurrentGame("lowFps")
      }
      start(NN) {
        const nN = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var NN;
          this.flushTelemetry(), null === (NN = this.dom) || void 0 === NN || NN.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, NN - Date.now() - 6e4))), this.pageExit.listen(nN), this.telemetry.attach((0, An.c)(), (() => {
          var NN;
          null === (NN = this.video.capture) || void 0 === NN || NN.onAfterRender()
        }), (0, uN.t)(this.recording));
        for (const eN of ["error", "unhandledrejection"]) window.addEventListener(eN, (NN => {
          (0, qn.b)(NN) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: nN
        });
        (0, kn.e)((() => {
          this.video.onCellular()
        }), nN), null !== this.journal && (0, zn.c)(nN)
      }
      stop(NN) {
        var nN, eN;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${NN}`), this.debug.stoppedReason = NN, this.lifetime.abort();
          for (const NN of this.timers) clearTimeout(NN);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, Un.m)(), this.telemetry.stop(), this.flushTelemetry(), null === (nN = this.dom) || void 0 === nN || nN.cut(), null === (eN = this.dom) || void 0 === eN || eN.close(), this.video.endVideo(), this.manifest.send(), (0, Sn.j)("events_only", this.recording)
        }
      }
      onStateTick() {
        var NN, nN;
        const eN = this.video.canvasWatch.check();
        if (null === eN) return;
        const {
          cssSize: tN
        } = this.video.canvasWatch, ON = KN.b.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (NN = eN.backing) && void 0 !== NN ? NN : eN.canvas,
          cssWidth: tN.width,
          cssHeight: tN.height,
          renderer: eN.renderer,
          pingMs: ON,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= xn && this.flushTelemetry();
        const VN = this.telemetry.sampleFps(),
          uN = document.hidden ? null : VN;
        if (null === (nN = this.ownFpsMonitor) || void 0 === nN || nN.addSample(uN, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: uN,
            pingMs: ON
          }), null !== this.video.capture) {
          const {
            averageMs: NN,
            fps: nN,
            grabPath: eN
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: NN,
            budgetFps: nN,
            grabPath: eN
          }
        }
      }
      onSegmentUploaded(NN, nN, eN) {
        var tN;
        if ("video" === NN.type) null === (tN = this.video.uploads) || void 0 === tN || tN.landed(NN, nN);
        else if ("still" === NN.type) this.stills.landed(NN);
        else if ("dom" === NN.type) {
          var ON;
          null === (ON = this.journal) || void 0 === ON || ON.domLanded(nN, NN.chunk), this.manifest.addDomSegment({
            sequence: nN,
            ...NN.chunk
          })
        } else {
          var VN;
          null === (VN = this.journal) || void 0 === VN || VN.telemetryLanded(nN, eN, NN.startMs, NN.endMs), this.manifest.addTelemetrySegment(nN, NN.startMs, NN.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: NN,
          startMs: nN,
          endMs: eN
        } = this.telemetry.takeChunk(), tN = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: NN,
          meta: {
            type: "telemetry",
            startMs: nN,
            endMs: eN
          }
        });
        var ON;
        null !== tN && (null === (ON = this.journal) || void 0 === ON || ON.telemetryQueued(tN, NN, nN, eN));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  37403: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      h: () => ON,
      i: () => KN,
      j: () => VN,
      n: () => uN
    });
    const tN = 4194304,
      ON = 16777216,
      VN = 25,
      uN = 4096,
      KN = 8192
  },
  37396: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      e: () => HN,
      h: () => ON,
      j: () => KN,
      m: () => uN,
      q: () => fN,
      t: () => FN,
      v: () => rN
    });
    var tN = eN(37403);
    const ON = "/v1/part",
      VN = "/v1/finish",
      uN = "/v1/release",
      KN = "/v1/relay",
      HN = tN.d,
      FN = 6e4,
      fN = 15e3;

    function rN(NN) {
      return Math.ceil(NN / 16384 * 1e3)
    }
  },
  8993: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => bN,
      f: () => GN
    });
    var tN = eN(9001);
    const ON = 827609666,
      VN = 2,
      uN = 1,
      KN = 13,
      HN = 1,
      FN = 2,
      fN = 3,
      rN = 4,
      dN = 5,
      LN = 7,
      BN = 19,
      jN = 6,
      TN = 7,
      hN = 7,
      RN = 1,
      XN = 2,
      YN = 4,
      gN = 65535,
      JN = 10,
      iN = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      wN = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function ZN(NN) {
      return Math.max(0, Math.min(gN, Math.round(NN)))
    }
    class bN {
      constructor(NN) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(NN)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - KN
      }
      writeFrame(NN, nN) {
        this.reserve(LN);
        const eN = this.view,
          tN = this.length;
        eN.setUint8(tN, HN), eN.setUint32(tN + 1, this.timeUnits(NN), !0), eN.setUint16(tN + 5, ZN(100 * nN), !0), this.length += LN
      }
      writeState(NN, nN) {
        this.reserve(BN);
        const eN = this.view,
          tN = this.length;
        eN.setUint8(tN, FN), eN.setUint32(tN + 1, this.timeUnits(NN), !0), eN.setUint16(tN + 5, ZN(nN.backingWidth), !0), eN.setUint16(tN + 7, ZN(nN.backingHeight), !0), eN.setUint16(tN + 9, ZN(nN.cssWidth), !0), eN.setUint16(tN + 11, ZN(nN.cssHeight), !0), eN.setUint16(tN + 13, ZN(100 * nN.devicePixelRatio), !0), eN.setUint8(tN + 15, iN.indexOf(nN.renderer)), eN.setUint16(tN + 16, null === nN.pingMs ? gN : ZN(Math.min(nN.pingMs, gN - 1)), !0), eN.setUint8(tN + 18, (nN.hidden ? 1 : 0) | (7 & nN.qualityLevel) << 1), this.length += BN
      }
      writeEvent(NN, nN) {
        this.reserve(jN);
        const eN = this.length;
        this.view.setUint8(eN, fN), this.view.setUint32(eN + 1, this.timeUnits(NN), !0), this.view.setUint8(eN + 5, wN.indexOf(nN)), this.length += jN
      }
      writeActions(NN, nN) {
        this.reserve(TN);
        const eN = this.length;
        this.view.setUint8(eN, rN), this.view.setUint32(eN + 1, this.timeUnits(NN), !0), this.view.setUint16(eN + 5, nN, !0), this.length += TN
      }
      writeKey(NN, nN, eN, tN, ON) {
        this.reserve(hN);
        const VN = this.length;
        this.view.setUint8(VN, dN), this.view.setUint32(VN + 1, this.timeUnits(NN), !0), this.view.setUint8(VN + 5, nN), this.view.setUint8(VN + 6, (eN ? RN : 0) | (tN ? XN : 0) | (ON ? YN : 0)), this.length += hN
      }
      takeChunk(NN) {
        const nN = this.buffer.slice(0, this.length);
        return this.startChunk(NN), nN
      }
      startChunk(NN) {
        this.baseEpochMs = NN, this.view.setUint32(0, ON, !0), this.view.setUint8(4, VN), this.view.setFloat64(5, NN, !0), this.length = KN
      }
      timeUnits(NN) {
        return Math.max(0, Math.round((NN - this.baseEpochMs) * JN))
      }
      reserve(NN) {
        if (this.length + NN <= this.buffer.byteLength) return;
        const nN = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(nN).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = nN, this.view = new DataView(nN)
      }
    }

    function GN(NN) {
      const nN = new DataView(NN),
        eN = NN.byteLength < KN ? 0 : nN.getUint8(4);
      if (eN < uN || eN > VN || nN.getUint32(0, !0) !== ON) throw new Error(`Not a version ${uN}-${VN} replay telemetry chunk`);
      const ZN = nN.getFloat64(5, !0),
        bN = {
          baseEpochMs: ZN,
          inputRecorded: eN >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        GN = NN => ZN + nN.getUint32(NN, !0) / JN;
      let sN = KN;
      for (; sN < NN.byteLength;) {
        const NN = nN.getUint8(sN);
        if (NN === HN) bN.frames.push({
          atMs: GN(sN + 1),
          cpuFrameMs: nN.getUint16(sN + 5, !0) / 100
        }), sN += LN;
        else if (NN === FN) {
          var cN;
          const NN = nN.getUint16(sN + 16, !0),
            eN = nN.getUint8(sN + 18);
          bN.states.push({
            atMs: GN(sN + 1),
            backingWidth: nN.getUint16(sN + 5, !0),
            backingHeight: nN.getUint16(sN + 7, !0),
            cssWidth: nN.getUint16(sN + 9, !0),
            cssHeight: nN.getUint16(sN + 11, !0),
            devicePixelRatio: nN.getUint16(sN + 13, !0) / 100,
            renderer: null !== (cN = iN[nN.getUint8(sN + 15)]) && void 0 !== cN ? cN : "unknown",
            pingMs: NN === gN ? null : NN,
            hidden: 1 === (1 & eN),
            qualityLevel: eN >> 1 & 7
          }), sN += BN
        } else if (NN === fN) {
          var oN;
          bN.events.push({
            atMs: GN(sN + 1),
            event: null !== (oN = wN[nN.getUint8(sN + 5)]) && void 0 !== oN ? oN : "none"
          }), sN += jN
        } else if (NN === rN && bN.inputRecorded) bN.actions.push({
          atMs: GN(sN + 1),
          bits: nN.getUint16(sN + 5, !0)
        }), sN += TN;
        else {
          if (NN !== dN || !bN.inputRecorded) throw new Error(`Unknown replay telemetry record type ${NN} at byte ${sN}`);
          {
            var yN;
            const NN = nN.getUint8(sN + 6);
            bN.keys.push({
              atMs: GN(sN + 1),
              code: null !== (yN = tN.b[nN.getUint8(sN + 5)]) && void 0 !== yN ? yN : tN.b[0],
              down: 0 !== (NN & RN),
              bound: 0 !== (NN & XN),
              inPlay: 0 !== (NN & YN)
            }), sN += hN
          }
        }
      }
      return bN
    }
  },
  39628: NN => {
    NN.exports = function(NN, nN, eN, tN) {
      var ON = self || window;
      try {
        try {
          var VN;
          try {
            VN = new ON.Blob([NN])
          } catch (FN) {
            (VN = new(ON.BlobBuilder || ON.WebKitBlobBuilder || ON.MozBlobBuilder || ON.MSBlobBuilder)).append(NN), VN = VN.getBlob()
          }
          var uN = ON.URL || ON.webkitURL,
            KN = uN.createObjectURL(VN),
            HN = new ON[nN](KN, eN);
          return uN.revokeObjectURL(KN), HN
        } catch (FN) {
          return new ON[nN]("data:application/javascript,".concat(encodeURIComponent(NN)), eN)
        }
      } catch (FN) {
        if (!tN) throw Error("Inline worker is not supported");
        return new ON[nN](tN, eN)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);