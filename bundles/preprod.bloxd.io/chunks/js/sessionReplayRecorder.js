export const id = 71;
export const ids = [71];
export const modules = {
  40792: (TT, wT, NT) => {
    function dT() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function yT(TT) {
      return TT instanceof Uint8Array && (!dT() || !Buffer.isBuffer(TT))
    }

    function rT(TT) {
      return TT instanceof ArrayBuffer
    }

    function xT(TT) {
      return !!dT() && Buffer.isBuffer(TT)
    }
    var YT = NT(40799).b,
      GT = NT(40802).c,
      oT = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    wT.b = function(TT) {
      if (!yT(TT) && !rT(TT) && !xT(TT)) throw new TypeError(oT);
      var wT = !1,
        NT = !1;
      yT(TT) ? wT = !0 : rT(TT) && (NT = !0, TT = new Uint8Array(TT));
      var dT, YT, VT, hT = new GT(TT),
        mT = hT.maxCompressedLength();
      if (wT ? (dT = new Uint8Array(mT), VT = hT.compressToBuffer(dT)) : NT ? (dT = new ArrayBuffer(mT), YT = new Uint8Array(dT), VT = hT.compressToBuffer(YT)) : (dT = Buffer.alloc(mT), VT = hT.compressToBuffer(dT)), !dT.slice) {
        var WT = new Uint8Array(Array.prototype.slice.call(dT, 0, VT));
        if (wT) return WT;
        if (NT) return WT.buffer;
        throw new Error("Not implemented")
      }
      return dT.slice(0, VT)
    }
  },
  40802: (TT, wT) => {
    var NT = new Array(15);

    function dT(TT, wT) {
      return 506832829 * TT >>> wT
    }

    function yT(TT, wT) {
      return TT[wT] + (TT[wT + 1] << 8) + (TT[wT + 2] << 16) + (TT[wT + 3] << 24)
    }

    function rT(TT, wT, NT) {
      return TT[wT] === TT[NT] && TT[wT + 1] === TT[NT + 1] && TT[wT + 2] === TT[NT + 2] && TT[wT + 3] === TT[NT + 3]
    }

    function xT(TT, wT, NT, dT, yT) {
      return NT <= 60 ? (dT[yT] = NT - 1 << 2, yT += 1) : NT < 256 ? (dT[yT] = 240, dT[yT + 1] = NT - 1, yT += 2) : (dT[yT] = 244, dT[yT + 1] = NT - 1 & 255, dT[yT + 2] = NT - 1 >>> 8, yT += 3),
        function(TT, wT, NT, dT, yT) {
          var rT;
          for (rT = 0; rT < yT; rT++) NT[dT + rT] = TT[wT + rT]
        }(TT, wT, dT, yT, NT), yT + NT
    }

    function YT(TT, wT, NT, dT) {
      return dT < 12 && NT < 2048 ? (TT[wT] = 1 + (dT - 4 << 2) + (NT >>> 8 << 5), TT[wT + 1] = 255 & NT, wT + 2) : (TT[wT] = 2 + (dT - 1 << 2), TT[wT + 1] = 255 & NT, TT[wT + 2] = NT >>> 8, wT + 3)
    }

    function GT(TT, wT, NT, dT) {
      for (; dT >= 68;) wT = YT(TT, wT, NT, 64), dT -= 64;
      return dT > 64 && (wT = YT(TT, wT, NT, 60), dT -= 60), YT(TT, wT, NT, dT)
    }

    function oT(TT, wT, YT, oT, VT) {
      for (var hT = 1; 1 << hT <= YT && hT <= 14;) hT += 1;
      var mT = 32 - (hT -= 1);
      "undefined" === typeof NT[hT] && (NT[hT] = new Uint16Array(1 << hT));
      var WT, BT = NT[hT];
      for (WT = 0; WT < BT.length; WT++) BT[WT] = 0;
      var FT, RT, ST, AT, DT, MT, uT, fT, kT, XT, UT = wT + YT,
        lT = wT,
        bT = wT,
        gT = !0;
      if (YT >= 15)
        for (FT = UT - 15, ST = dT(yT(TT, wT += 1), mT); gT;) {
          MT = 32, AT = wT;
          do {
            if (RT = ST, uT = MT >>> 5, MT += 1, AT = (wT = AT) + uT, wT > FT) {
              gT = !1;
              break
            }
            ST = dT(yT(TT, AT), mT), DT = lT + BT[RT], BT[RT] = wT - lT
          } while (!rT(TT, wT, DT));
          if (!gT) break;
          VT = xT(TT, bT, wT - bT, oT, VT);
          do {
            for (fT = wT, kT = 4; wT + kT < UT && TT[wT + kT] === TT[DT + kT];) kT += 1;
            if (wT += kT, VT = GT(oT, VT, fT - DT, kT), bT = wT, wT >= FT) {
              gT = !1;
              break
            }
            BT[dT(yT(TT, wT - 1), mT)] = wT - 1 - lT, DT = lT + BT[XT = dT(yT(TT, wT), mT)], BT[XT] = wT - lT
          } while (rT(TT, wT, DT));
          if (!gT) break;
          ST = dT(yT(TT, wT += 1), mT)
        }
      return bT < UT && (VT = xT(TT, bT, UT - bT, oT, VT)), VT
    }

    function VT(TT) {
      this.array = TT
    }
    VT.prototype.maxCompressedLength = function() {
      var TT = this.array.length;
      return 32 + TT + Math.floor(TT / 6)
    }, VT.prototype.compressToBuffer = function(TT) {
      var wT, NT = this.array,
        dT = NT.length,
        yT = 0,
        rT = 0;
      for (rT = function(TT, wT, NT) {
          do {
            wT[NT] = 127 & TT, (TT >>>= 7) > 0 && (wT[NT] += 128), NT += 1
          } while (TT > 0);
          return NT
        }(dT, TT, rT); yT < dT;) rT = oT(NT, yT, wT = Math.min(dT - yT, 65536), TT, rT), yT += wT;
      return rT
    }, wT.c = VT
  },
  40799: (TT, wT) => {
    var NT = [0, 255, 65535, 16777215, 4294967295];

    function dT(TT, wT, NT, dT, yT) {
      var rT;
      for (rT = 0; rT < yT; rT++) NT[dT + rT] = TT[wT + rT]
    }

    function yT(TT, wT, NT, dT) {
      var yT;
      for (yT = 0; yT < dT; yT++) TT[wT + yT] = TT[wT - NT + yT]
    }

    function rT(TT) {
      this.array = TT, this.pos = 0
    }
    rT.prototype.readUncompressedLength = function() {
      for (var TT, wT, NT = 0, dT = 0; dT < 32 && this.pos < this.array.length;) {
        if (TT = this.array[this.pos], this.pos += 1, (wT = 127 & TT) << dT >>> dT !== wT) return -1;
        if (NT |= wT << dT, TT < 128) return NT;
        dT += 7
      }
      return -1
    }, rT.prototype.uncompressToBuffer = function(TT) {
      for (var wT, rT, xT, YT, GT = this.array, oT = GT.length, VT = this.pos, hT = 0; VT < GT.length;)
        if (wT = GT[VT], VT += 1, 0 === (3 & wT)) {
          if ((rT = 1 + (wT >>> 2)) > 60) {
            if (VT + 3 >= oT) return !1;
            xT = rT - 60, rT = 1 + ((rT = GT[VT] + (GT[VT + 1] << 8) + (GT[VT + 2] << 16) + (GT[VT + 3] << 24)) & NT[xT]), VT += xT
          }
          if (VT + rT > oT) return !1;
          dT(GT, VT, TT, hT, rT), VT += rT, hT += rT
        } else {
          switch (3 & wT) {
            case 1:
              rT = 4 + (wT >>> 2 & 7), YT = GT[VT] + (wT >>> 5 << 8), VT += 1;
              break;
            case 2:
              if (VT + 1 >= oT) return !1;
              rT = 1 + (wT >>> 2), YT = GT[VT] + (GT[VT + 1] << 8), VT += 2;
              break;
            case 3:
              if (VT + 3 >= oT) return !1;
              rT = 1 + (wT >>> 2), YT = GT[VT] + (GT[VT + 1] << 8) + (GT[VT + 2] << 16) + (GT[VT + 3] << 24), VT += 4
          }
          if (0 === YT || YT > hT) return !1;
          yT(TT, hT, YT, rT), hT += rT
        } return !0
    }, wT.b = rT
  },
  40776: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      SessionReplayRecorder: () => VN
    });
    const dT = {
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
      yT = {
        ...dT,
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
      rT = {
        desktop: dT,
        mobile: {
          ...yT,
          maxFps: 5
        },
        tablet: yT
      };
    var xT = NT(5312),
      YT = NT(1711),
      GT = NT(32),
      oT = NT(37344);
    const VT = [2, 4, 9, 3],
      hT = xT.g,
      mT = [hT.MouseInteraction, hT.MouseMove, hT.TouchMove],
      WT = [hT.MouseMove, hT.MouseInteraction, hT.Scroll, hT.ViewportResize, hT.Input, hT.TouchMove, hT.MediaInteraction, hT.Drag],
      BT = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function FT(TT) {
      if ("object" !== typeof TT || null === TT || Array.isArray(TT)) return !1;
      const wT = TT.timestamp;
      return "number" === typeof wT && wT > 0 && wT <= 864e13
    }

    function RT(TT) {
      var wT;
      return TT.type === xT.e.IncrementalSnapshot ? null === (wT = TT.data) || void 0 === wT ? void 0 : wT.source : void 0
    }
    class ST {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(TT) {
        this.eventCount++;
        const wT = RT(TT);
        this.timestamps.push(TT.timestamp), this.active.push(function(TT) {
          var wT;
          return WT.includes(RT(TT)) || TT.type === xT.e.Custom && (null === (wT = TT.data) || void 0 === wT ? void 0 : wT.tag) === xT.q.active
        }(TT));
        const NT = function(TT) {
          var wT;
          const NT = TT.data;
          if (TT.type === xT.e.Custom && "$json_ld" === (null === NT || void 0 === NT ? void 0 : NT.tag)) return;
          const dT = "string" === typeof(null === NT || void 0 === NT ? void 0 : NT.href) ? NT.href.trim() : void 0,
            yT = "string" === typeof(null === NT || void 0 === NT || null === (wT = NT.payload) || void 0 === wT ? void 0 : wT.href) ? NT.payload.href.trim() : void 0;
          return dT || yT || void 0
        }(TT);
        NT && this.addUrl(NT), wT === hT.MouseInteraction && VT.includes(TT.data.type) && this.clickCount++, wT === hT.Input && this.keypressCount++, mT.includes(wT) && this.mouseActivityCount++;
        const dT = TT.data;
        if (TT.type === xT.e.Plugin && "rrweb/console@1" === (null === dT || void 0 === dT ? void 0 : dT.plugin)) {
          var yT;
          const TT = BT.get(null === (yT = dT.payload) || void 0 === yT ? void 0 : yT.level);
          "warn" === TT ? this.consoleWarnCount++ : "error" === TT ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(TT) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: TT,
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
      addUrl(TT) {
        const wT = TT.slice(0, oT.j);
        this.firstUrl ??= wT, this.urls.size < oT.h && !this.urls.has(wT) && this.urlsLength + wT.length <= oT.g && (this.urls.add(wT), this.urlsLength += wT.length)
      }
      activeMs() {
        var TT;
        const wT = this.timestamps.map(((TT, wT) => wT)).sort(((TT, wT) => this.timestamps[TT] - this.timestamps[wT]));
        let NT = 0,
          dT = null,
          yT = 0;
        for (const xT of wT) {
          const TT = this.timestamps[xT],
            wT = this.active[xT],
            YT = !dT || wT && !dT.isActive || dT.isActive && yT + 5e3 < TT;
          var rT;
          if (yT = wT ? TT : yT, YT) null !== (rT = dT) && void 0 !== rT && rT.isActive && (NT += Math.max(1, dT.end - dT.start)), dT = {
            start: TT,
            end: TT,
            isActive: wT
          };
          else dT.end = TT
        }
        return null !== (TT = dT) && void 0 !== TT && TT.isActive && (NT += Math.max(1, dT.end - dT.start)), Math.floor(NT)
      }
    }
    const AT = oT.c / 3;
    class DT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = TT, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new ST, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(TT) {
        const wT = TT.events.filter(FT),
          NT = wT.map((wT => JSON.stringify([TT.windowId, wT]) + "\n"));
        if (0 === NT.length) return [];
        const dT = [],
          yT = NT.reduce(((TT, wT) => TT + wT.length), 0);
        !this.isEmpty && this.chars + yT > this.chunkChars && dT.push(this.finish());
        let rT = !1;
        return wT.forEach(((TT, wT) => {
          const yT = NT[wT];
          !this.isEmpty && this.chars + yT.length > this.chunkChars && (dT.push(this.finish()), rT = !1), rT || (this.counter.addMessage(), rT = !0), this.counter.addEvent(TT), this.lines.push(yT), this.chars += yT.length, this.startMs = Math.min(this.startMs, TT.timestamp), this.endMs = Math.max(this.endMs, TT.timestamp), this.holdsSnapshot ||= TT.type === xT.e.FullSnapshot || TT.type === xT.e.Meta
        })), dT.filter((TT => null !== TT))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: TT,
          endMs: wT,
          counter: NT,
          holdsSnapshot: dT,
          chunkIndex: yT,
          tailedChars: rT
        } = this, xT = {
          text: this.lines.join(""),
          startMs: TT,
          endMs: wT,
          counter: NT,
          holdsSnapshot: dT,
          chunkIndex: yT,
          tailedChars: rT
        };
        return this.reset(), xT
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > AT) return null;
        const TT = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, TT
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new ST, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function MT(TT) {
      let {
        text: wT
      } = TT;
      return wT.length <= AT
    }

    function uT(TT) {
      const {
        text: wT,
        startMs: NT,
        endMs: dT,
        counter: yT,
        chunkIndex: rT,
        tailedChars: xT
      } = TT;
      return xT !== wT.length && MT(TT) ? {
        chunkIndex: rT,
        fromChar: xT,
        text: wT.slice(xT),
        startMs: NT,
        endMs: dT,
        summary: yT.finish(0)
      } : null
    }

    function fT(TT, wT) {
      let {
        startMs: NT,
        endMs: dT,
        counter: yT,
        holdsSnapshot: rT
      } = TT, {
        bytes: xT,
        inflatedBytes: YT
      } = wT;
      return xT.byteLength > oT.b || YT > oT.c ? (console.warn(`Session replay: dropped a ${YT}-byte page recording chunk, over the size limits`), null) : {
        bytes: xT,
        startMs: NT,
        endMs: dT,
        summary: yT.finish(YT),
        holdsSnapshot: rT
      }
    }
    var kT = NT(40784);
    class XT {
      constructor(TT, wT, NT, dT, yT) {
        this.uploader = TT, this.timing = wT, this.journal = NT, this.packer = dT, this.exit = yT, this.writer = new DT, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(TT) {
        this.pack(this.writer.add(TT)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const wT = this.journal;
        null === wT || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const TT = this.writer.takeTail();
          null !== TT && wT.domTail(TT)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const TT = this.writer.finish();
        this.pack(null === TT ? [] : [TT])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const TT = this.packing[this.packing.length - 1];
        return void 0 !== TT ? new Promise((wT => {
          const NT = TT.onQueued;
          TT.onQueued = () => {
            null === NT || void 0 === NT || NT(), wT()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(TT) {
        const wT = TT.filter((TT => {
            const wT = function(TT) {
              let {
                text: wT
              } = TT;
              return wT.length <= oT.c || (console.warn(`Session replay: dropped a page recording chunk of ${wT.length} characters, over the size limits`), !1)
            }(TT);
            var NT;
            wT || (null === (NT = this.journal) || void 0 === NT || NT.domTailDropped(TT.chunkIndex));
            return wT
          })),
          NT = this.journalWorks() && wT.every((TT => MT(TT))) && this.packing.every((TT => TT.journalled));
        if (this.timing.packsNow(NT)) {
          for (const TT of wT) this.packing.push({
            text: TT,
            packed: null,
            journalled: this.tailHolds(TT)
          });
          for (const TT of [...this.packing]) this.packHere(TT);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const dT of wT) {
          const TT = null === this.journal ? null : uT(dT);
          null !== TT && this.journal.domTail(TT);
          const wT = {
            text: dT,
            packed: null,
            journalled: this.tailHolds(dT)
          };
          this.packing.push(wT), this.packer.pack(dT.text).then((TT => {
            wT.packed = TT, this.queuePacked()
          }), (() => {
            this.packHere(wT), this.queuePacked()
          }))
        }
      }
      packHere(TT) {
        const wT = this.packing.indexOf(TT);
        if (!(wT < 0)) try {
          TT.packed ??= (0, kT.c)(TT.text.text)
        } catch (yT) {
          var NT, dT;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", yT), this.packing.splice(wT, 1), null === (NT = this.journal) || void 0 === NT || NT.domTailDropped(TT.text.chunkIndex), null === (dT = TT.onQueued) || void 0 === dT || dT.call(TT)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(TT) {
        return this.journalWorks() && MT(TT)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: TT,
            packed: wT,
            onQueued: NT
          } = this.packing.shift();
          this.enqueue(TT.chunkIndex, fT(TT, wT)), null === NT || void 0 === NT || NT()
        }
      }
      enqueue(TT, wT) {
        var NT, dT;
        if (null === wT) return void(null === (dT = this.journal) || void 0 === dT || dT.domTailDropped(TT));
        const {
          startMs: yT,
          endMs: rT,
          summary: xT,
          holdsSnapshot: YT
        } = wT, GT = wT.bytes.buffer, oT = {
          startMs: yT,
          endMs: rT,
          byteLength: GT.byteLength,
          summary: xT
        }, VT = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: GT,
          meta: {
            type: "dom",
            chunk: oT
          },
          dropLast: YT
        };
        if (null !== (NT = this.exit) && void 0 !== NT && NT.takes(GT.byteLength)) return void this.exit.send(VT, TT);
        const hT = this.uploader.enqueue(VT);
        var mT, WT;
        null === hT ? null === (mT = this.journal) || void 0 === mT || mT.domTailDropped(TT) : null === (WT = this.journal) || void 0 === WT || WT.domQueued(hT, GT, oT, TT)
      }
    }
    var UT = NT(40809),
      lT = NT(40826),
      bT = NT(5755),
      gT = NT(40817),
      eT = NT(8880),
      LT = NT(40824),
      ET = NT(40841),
      iT = NT(40843),
      cT = NT(40852);

    function KT() {
      return (0, LT.e)().manifestUrl
    }
    const jT = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class PT {
      constructor(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = wT, this.sendEnabled = NT, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...jT,
          ...dT
        };
        const yT = Math.round((0, gT.e)());
        this.manifest = {
          recordingId: TT,
          startedAtMs: yT,
          endedAtMs: yT,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(TT, wT, NT) {
        const dT = {
            sequence: TT,
            ...wT,
            startMs: Math.round(wT.startMs),
            endMs: Math.round(wT.endMs),
            ...null === NT ? {} : {
              parts: NT
            }
          },
          yT = this.manifest.videoSegments.findIndex((wT => wT.sequence === TT)); - 1 === yT ? this.manifest.videoSegments.push(dT) : this.manifest.videoSegments[yT] = dT, this.sendSoon()
      }
      setStill(TT, wT) {
        var NT, dT;
        TT > (null !== (NT = null === (dT = this.manifest.still) || void 0 === dT ? void 0 : dT.atMs) && void 0 !== NT ? NT : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(TT),
          sequence: wT
        }, this.sendSoon())
      }
      addTelemetrySegment(TT, wT, NT) {
        this.manifest.telemetrySegments.push({
          sequence: TT,
          startMs: Math.round(wT),
          endMs: Math.round(NT)
        }), this.sendSoon()
      }
      addDomSegment(TT) {
        this.pendingDom.add(TT), this.sendSoon(2e3)
      }
      addCreatorGrant(TT, wT) {
        this.creatorGrants.set(TT, wT)
      }
      gameJoined(TT) {
        this.gameLeft(), this.manifest.games.push({
          ...TT,
          joinedAtMs: Math.round((0, gT.e)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(TT) {
        const wT = this.manifest.games.at(-1);
        return !(!wT || (null === TT ? null !== wT.leftAtMs : wT.gameNameWithVariation !== TT)) && (wT.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(TT) {
        const wT = this.manifest.games.at(-1);
        wT && null === wT.leftAtMs && (wT[TT] = !0)
      }
      updateCurrentStay(TT) {
        var wT, NT, dT;
        const yT = this.manifest.games.at(-1);
        if (!yT || null !== yT.leftAtMs) return !1;
        const rT = (0, eT.p)(yT.furthestStep, TT.furthestStep),
          xT = Math.max(null !== (wT = yT.unboundKeyPresses) && void 0 !== wT ? wT : 0, null !== (NT = TT.unboundKeyPresses) && void 0 !== NT ? NT : 0);
        return (rT !== yT.furthestStep || xT !== (null !== (dT = yT.unboundKeyPresses) && void 0 !== dT ? dT : 0)) && (void 0 !== rT && (yT.furthestStep = rT), xT > 0 && (yT.unboundKeyPresses = xT), !0)
      }
      gameLeft() {
        const TT = this.manifest.games.at(-1);
        TT && null === TT.leftAtMs && (TT.leftAtMs = Math.round((0, gT.e)()))
      }
      sendSoon() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(TT, (() => []))
      }
      sendShortly(TT) {
        this.schedule(1e3, TT)
      }
      send() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var wT;
        if (this.sending) return void(this.queuedSend = qT(null !== (wT = this.queuedSend) && void 0 !== wT ? wT : [], TT));
        const NT = this.prepareSend(TT);
        null !== NT && (this.sending = !0, this.postInTurn(NT).then((TT => {
          this.sending = !1, this.retries = "retryLater" === TT ? this.retries + 1 : 0;
          const wT = this.queuedSend;
          null !== wT ? (this.queuedSend = null, this.send(wT)) : "retryLater" === TT && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: NT
          }
          of null !== (wT = this.prepareSend(TT)) && void 0 !== wT ? wT : []) {
          var wT;
          ET.i.sendBeacon(KT(), JSON.stringify(NT)) || (0, iT.e)(KT(), NT)
        }
      }
      async postInTurn(TT) {
        for (const {
            request: wT,
            items: NT
          }
          of TT) {
          const TT = await (0, iT.e)(KT(), wT);
          if ("retryLater" === TT) return TT;
          for (const wT of NT) wT.ack("uploaded" === TT);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(TT, wT) {
        const NT = Date.now() + TT;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= NT) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const dT = setTimeout((() => {
          this.send(wT())
        }), TT);
        this.sendTimer = {
          timer: dT,
          dueMs: NT
        }
      }
      prepareSend(TT) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, gT.e)());
        const wT = this.pendingItems(TT);
        return this.options.onSend({
          ...this.manifest,
          games: wT.flatMap((TT => "games" === TT.list ? [TT.value] : []))
        }), (0, cT.d)(this.requestBase(this.manifest.endedAtMs), wT)
      }
      requestBase(TT) {
        const {
          recordingId: wT,
          startedAtMs: NT,
          still: dT
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: wT,
            startedAtMs: NT,
            endedAtMs: TT,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === dT ? {} : {
              still: dT
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(TT) {
        const wT = [];
        for (const dT of this.creatorGrants.values()) this.ackedGrants.has(dT) || wT.push({
          list: "creatorGrants",
          value: dT,
          ack: () => {
            this.ackedGrants.add(dT)
          }
        });
        for (const dT of this.manifest.games) {
          const TT = JSON.stringify(dT);
          this.ackedGames.get(dT) !== TT && wT.push({
            list: "games",
            value: {
              ...dT
            },
            ack: () => {
              this.ackedGames.set(dT, TT)
            }
          })
        }
        for (const dT of this.manifest.videoSegments) this.ackedVideo.get(dT.sequence) !== dT && wT.push({
          list: "videoSegments",
          value: dT,
          ack: TT => {
            this.ackedVideo.set(dT.sequence, dT), TT && this.options.onListed({
              list: "videoSegments",
              value: dT
            })
          }
        });
        const NT = new Set;
        for (const dT of this.manifest.telemetrySegments) NT.add(dT.sequence), this.ackedTelemetry.has(dT) || wT.push({
          list: "telemetrySegments",
          value: dT,
          ack: TT => {
            this.ackedTelemetry.add(dT), TT && this.options.onListed({
              list: "telemetrySegments",
              value: dT
            })
          }
        });
        for (const dT of this.pendingDom) wT.push({
          list: "domSegments",
          value: dT,
          ack: TT => {
            this.pendingDom.delete(dT), TT && this.options.onListed({
              list: "domSegments",
              value: dT
            })
          }
        });
        for (const dT of qT([], TT)) NT.has(dT.sequence) || wT.push({
          list: "telemetrySegments",
          value: dT,
          ack: () => {}
        });
        return wT
      }
    }

    function qT(TT, wT) {
      const NT = [...TT];
      for (const dT of wT) NT.some((TT => TT.sequence === dT.sequence)) || NT.push({
        sequence: dT.sequence,
        startMs: Math.round(dT.startMs),
        endMs: Math.round(dT.endMs)
      });
      return NT
    }
    class zT {
      constructor(TT, wT, NT, dT) {
        this.manifest = TT, this.uploader = wT, this.journal = NT, this.leaving = dT
      }
      takes(TT) {
        return this.leaving() && TT <= lT.b
      }
      send(TT, wT) {
        var NT;
        const dT = this.uploader.takeSequence("dom"),
          {
            chunk: yT
          } = TT.meta;
        null === (NT = this.journal) || void 0 === NT || NT.domQueued(dT, TT.bytes, yT, wT);
        const rT = this.manifest.requestBase(Math.max(Math.round((0, gT.e)()), yT.endMs)),
          xT = {
            ...rT,
            manifest: {
              ...rT.manifest,
              domSegments: [{
                sequence: dT,
                ...yT
              }]
            },
            domChunks: [(0, bT.j)(new Uint8Array(TT.bytes))]
          };
        (0, iT.e)(KT(), xT).then((wT => {
          var NT;
          "uploaded" === wT ? null === (NT = this.journal) || void 0 === NT || NT.domSettled(dT) : this.uploader.enqueue({
            ...TT,
            sequence: dT
          })
        }))
      }
    }
    var sT = NT(5379),
      aT = NT(120),
      pT = NT(129),
      nT = NT(46),
      vT = NT(6768);
    const JT = {
      logStats: !1
    };

    function OT(TT) {
      const wT = nT.i.getItem(TT);
      return "number" === typeof wT && Number.isFinite(wT) ? wT : null
    }

    function CT(TT, wT, NT, dT) {
      const yT = nT.i.getItem(TT);
      return yT === wT ? [(0, aT.getOperatingSystem)()] : yT === NT ? [] : dT
    }

    function ZT(TT) {
      const wT = nT.i.getItem("replayGrab");
      return "stream" === wT ? [(0, sT.c)()] : "videoFrame" === wT || "bitmap" === wT ? [] : TT
    }
    var IT = NT(37339),
      tT = NT(1444),
      QT = NT(40858),
      HT = NT(40864);

    function Tw(TT) {
      return `replayJoiner/${TT}`
    }
    class ww {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ET.i;
        this.baseUrl = TT, this.keepalive = wT
      }
      postPart(TT, wT) {
        const NT = (0, QT.e)(TT, wT),
          dT = IT.q + (0, IT.t)(NT.size);
        return this.post(IT.g, NT, NT.size, dT, TT.sequence)
      }
      finish(TT) {
        const wT = JSON.stringify(TT);
        return this.post(IT.b, wT, (0, ET.k)(wT), 2 * IT.q, TT.sequence)
      }
      release(TT) {
        return !this.keepalive.isInFlight(Tw(TT.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${IT.o}`, JSON.stringify(TT))
      }
      async post(TT, wT, NT, dT, yT) {
        const rT = `${this.baseUrl}${TT}`,
          xT = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: wT,
            signal: (0, tT.t)(dT)
          },
          YT = NT <= ET.e ? await this.keepalive.fetch(rT, xT, NT, Tw(yT)) : await fetch(rT, xT);
        if (!YT.ok) throw new HT.d(`Part joiner ${TT} failed with ${YT.status}`, YT.status);
        return await YT.json()
      }
    }

    function Nw(TT) {
      return {
        releaseUrl: `${TT.url}${IT.o}`,
        token: TT.token,
        relay: {
          url: `${TT.url}${IT.k}`,
          maxBytes: IT.d
        }
      }
    }
    var dw = NT(6783);

    function yw(TT) {
      return {
        ...TT,
        videoSegments: [],
        telemetrySegments: [],
        games: TT.games.map((TT => ({
          ...TT
        })))
      }
    }
    class rw {
      constructor(TT, wT, NT, dT) {
        var yT;
        this.journal = TT, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: wT.recordingId,
          uploadToken: wT.uploadToken,
          expiresAtMs: wT.expiresAtMs,
          nextVideoSequence: 0,
          manifest: yw(NT),
          endpoints: dT,
          lateUploadUntilMs: wT.expiresAtMs + lT.d,
          ...void 0 === wT.partJoiner ? {} : {
            partJoiner: Nw(wT.partJoiner)
          }
        }, null === (yT = navigator.locks) || void 0 === yT || yT.request((0, dw.y)(wT.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(TT) {
        this.record.manifest = yw(TT), this.putRecording()
      }
      videoQueued(TT, wT) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, wT + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), TT, wT)
      }
      videoPartLanded(TT, wT, NT) {
        this.landedVideo.set(TT, {
          segmentId: TT,
          ...wT
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: TT,
          ...wT
        }, NT)
      }
      telemetryQueued(TT, wT, NT, dT) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: TT,
          startMs: NT,
          endMs: dT,
          bytes: wT
        })
      }
      videoUploaded(TT) {
        this.journal.removeVideoChunks(this.record.recordingId, TT)
      }
      videoSettled(TT) {
        this.landedVideo.delete(TT), this.journal.removeVideo(this.record.recordingId, TT)
      }
      telemetryLanded(TT, wT, NT, dT) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: TT,
          startMs: NT,
          endMs: dT,
          bytes: wT,
          landed: !0
        })
      }
      telemetrySettled(TT) {
        this.journal.removeTelemetry(this.record.recordingId, TT)
      }
      domQueued(TT, wT, NT, dT) {
        var yT;
        this.record.nextDomSequence = Math.max(null !== (yT = this.record.nextDomSequence) && void 0 !== yT ? yT : 0, TT + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: TT,
          chunk: NT,
          bytes: wT
        }, dT)
      }
      domTail(TT) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...TT
        })
      }
      domTailDropped(TT) {
        this.journal.removeDomTail(this.record.recordingId, TT)
      }
      domLanded(TT, wT) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: TT,
          chunk: wT,
          bytes: null
        })
      }
      domSettled(TT) {
        this.journal.removeDom(this.record.recordingId, TT)
      }
      timelineQueued(TT) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: TT.uuid,
          event: TT
        })
      }
      timelineSettled(TT) {
        this.journal.removeTimeline(this.record.recordingId, TT)
      }
      setMarker() {
        nT.i.setItem(dw.n, !0)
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
    class xw {
      constructor(TT) {
        this.deps = TT, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(TT) {
        document.addEventListener("visibilitychange", (() => {
          const TT = document.hidden;
          this.deps.writeEvent(TT ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: TT
          }), TT ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: TT
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: TT
        }), window.addEventListener("pagehide", (TT => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), TT.persisted || this.deps.releaseJoined()
        }), {
          signal: TT
        })
      }
      flushTelemetryOnExit() {
        const TT = performance.now();
        TT - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = TT)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((TT => {
          let {
            sequence: wT,
            meta: NT
          } = TT;
          return "telemetry" === NT.type ? [{
            sequence: wT,
            startMs: NT.startMs,
            endMs: NT.endMs
          }] : []
        }))
      }
    }
    var Yw = NT(39531),
      Gw = NT.n(Yw);

    function ow() {
      return Gw()('/*! For license information please see sessionReplayVideo.worker.e42dabd6.worker.js.LICENSE.txt */\n(()=>{var TT={13:()=>{}},wT={};function NT(dT){var yT=wT[dT];if(void 0!==yT)return yT.exports;var rT=wT[dT]={exports:{}};return TT[dT](rT,rT.exports,NT),rT.exports}(()=>{var TT,wT=Object.getPrototypeOf?TT=>Object.getPrototypeOf(TT):TT=>TT.__proto__;NT.t=function(dT,yT){if(1&yT&&(dT=this(dT)),8&yT)return dT;if("object"===typeof dT&&dT){if(4&yT&&dT.__esModule)return dT;if(16&yT&&"function"===typeof dT.then)return dT}var rT=Object.create(null);NT.r(rT);var xT={};TT=TT||[null,wT({}),wT([]),wT(wT)];for(var YT=2&yT&&dT;"object"==typeof YT&&!~TT.indexOf(YT);YT=wT(YT))Object.getOwnPropertyNames(YT).forEach((TT=>xT[TT]=()=>dT[TT]));return xT.default=()=>dT,NT.d(rT,xT),rT}})(),NT.d=(TT,wT)=>{for(var dT in wT)NT.o(wT,dT)&&!NT.o(TT,dT)&&Object.defineProperty(TT,dT,{enumerable:!0,get:wT[dT]})},NT.o=(TT,wT)=>Object.prototype.hasOwnProperty.call(TT,wT),NT.r=TT=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(TT,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(TT,"__esModule",{value:!0})};let dT=Date.now()-performance.now();function yT(){const TT=performance.now(),wT=Date.now();return Math.abs(wT-(TT+dT))>20&&(dT=wT-TT),TT+dT}class rT{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(TT){const wT=yT()-TT;(wT<this.offsetMs||wT-this.offsetMs>1e3)&&(this.offsetMs=wT)}recordingMs(TT){return TT/1e3+this.offsetMs}}const xT=[66,88,70,80];function YT(TT){return 8+TT}function GT(TT){const wT=new Uint8Array(function(TT){return TT.reduce(((TT,wT)=>TT+YT(wT.bytes.byteLength)),9)}(TT)),NT=new DataView(wT.buffer);wT.set(xT,0),NT.setUint8(4,1),NT.setUint32(5,TT.length,!0);let dT=9,yT=9+8*TT.length;for(const rT of TT)NT.setUint32(dT,Math.max(0,Math.round(rT.offsetMs)),!0),NT.setUint32(dT+4,rT.bytes.byteLength,!0),wT.set(new Uint8Array(rT.bytes),yT),dT+=8,yT+=rT.bytes.byteLength;return wT.buffer}const oT=[...[.7,.6,.5,.42,.35].map((TT=>({width:640,quality:TT}))),{width:480,quality:.35},{width:360,quality:.35}],VT=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function hT(){return new mT(oT,28e3)}class mT{constructor(TT,wT){this.steps=TT,this.targetBytes=wT,this.index=0}get step(){return this.steps[this.index]}record(TT){TT>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):TT<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class WT{constructor(TT){this.post=TT,this.full=hT(),this.small=new mT(VT,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(TT,wT){if(this.due(TT.timestamp))try{this.start(BT(TT,TT.displayWidth,TT.displayHeight,this.full.step.width),null,wT)}catch(NT){this.fail(NT)}}offerEncoded(TT,wT,NT,dT){if(this.due(NT))try{this.start(TT,wT.slice(0),dT)}catch(yT){this.fail(yT)}}due(TT){return!(this.failed||this.encoding||TT-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=TT,!0)}start(TT,wT,NT){const dT=BT(TT,TT.width,TT.height,this.small.step.width);this.encoding=!0,this.encode(TT,wT,dT,NT).finally((()=>{this.encoding=!1}))}async encode(TT,wT,NT,dT){try{const[yT,rT]=await Promise.all([null!==wT&&void 0!==wT?wT:this.encodeFull(TT),NT.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(rT.size);const xT=rT.size<=8192?await rT.arrayBuffer():null;this.post({type:"still",bytes:yT,small:xT,atMs:dT},null===xT?[yT]:[yT,xT])}catch(yT){this.fail(yT)}}async encodeFull(TT){const wT=await TT.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(wT.size),wT.arrayBuffer()}fail(TT){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",TT)}}function BT(TT,wT,NT,dT){const yT=Math.min(dT,wT),rT=Math.max(1,Math.round(NT*yT/wT)),xT=new OffscreenCanvas(yT,rT),YT=xT.getContext("2d");if(null===YT)throw new Error("no 2D context");return YT.drawImage(TT,0,0,yT,rT),xT}class FT{constructor(TT,wT){this.plan=TT,this.post=wT,this.ladder=hT(),this.clock=new rT,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new WT(wT)}handleFrame(TT,wT,NT){if(this.clock.noteArrival(wT/1e3),this.stopped||this.encoding||this.hidden)return void TT.close();const dT=this.clock.recordingMs(wT),yT=this.pack,rT=null===yT||this.endsPack(yT,dT)?this.ladder.step.width:yT.maxWidth;let xT;try{if(xT=BT(TT,TT.width,TT.height,rT),function(TT){const wT=BT(TT,TT.width,TT.height,16),NT=wT.getContext("2d");if(null===NT)return!1;const{data:dT}=NT.getImageData(0,0,wT.width,wT.height);for(let yT=0;yT<dT.length;yT+=4)if(0!==dT[yT]||0!==dT[yT+1]||0!==dT[yT+2])return!1;return!0}(xT))return void(null!==yT&&this.endsPack(yT,dT)&&this.flush())}catch(YT){return void this.fail(YT)}finally{TT.close()}this.encoding=!0,this.encode(xT,{atMs:dT,timestampUs:wT,maxWidth:rT,generation:this.generation},NT).finally((()=>{this.encoding=!1}))}setHidden(TT){this.hidden=TT,TT&&this.flush()}flush(){this.generation++;const TT=this.pack;if(this.pack=null,null===TT||0===TT.frames.length)return;const wT=this.nextJournalId++,NT=GT(TT.frames);this.post({type:"videoSegmentOpened",journalId:wT}),this.post({type:"videoPart",journalId:wT,index:0,bytes:NT,meta:{startMs:TT.startMs,endMs:TT.lastMs+TT.frameMs,width:TT.width,height:TT.height,codec:"jpeg"},completeUntilUs:TT.lastUs,completeUntilIndex:null},[NT]),this.post({type:"videoSegmentClosed",journalId:wT,parts:1})}endsPack(TT,wT){return wT-TT.startMs>=this.plan.segmentDurationMs||TT.frames.length>=this.plan.maxFrames}async encode(TT,wT,NT){try{const dT=await TT.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});wT.maxWidth===this.ladder.step.width&&this.ladder.record(dT.size);const yT=await dT.arrayBuffer();if(this.stopped)return;null===NT||this.hidden||wT.generation!==this.generation?null===NT&&null!==this.pack&&this.endsPack(this.pack,wT.atMs)&&this.flush():this.add(yT,wT,NT,TT),this.still.offerEncoded(TT,yT,wT.timestampUs,wT.atMs)}catch(dT){this.fail(dT)}}add(TT,wT,NT,dT){var yT;let{atMs:rT,timestampUs:xT,maxWidth:GT}=wT;const oT=YT(TT.byteLength),VT=this.pack;if(null!==VT&&(VT.width!==dT.width||VT.height!==dT.height||this.endsPack(VT,rT)||VT.bytes+oT>this.plan.maxBytes)&&this.flush(),9+oT>this.plan.maxBytes)return;const hT=null!==(yT=this.pack)&&void 0!==yT?yT:{startMs:rT,lastMs:rT,lastUs:xT,frameMs:0,maxWidth:GT,width:dT.width,height:dT.height,bytes:9,frames:[]};hT.frames.push({offsetMs:rT-hT.startMs,bytes:TT}),hT.bytes+=oT,hT.lastMs=rT,hT.lastUs=xT,hT.frameMs=1e3/NT,this.pack=hT}fail(TT){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${TT instanceof Error?TT.message:String(TT)}`}))}}const RT="bloxdSessionReplayTails";const ST=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function AT(TT){return new Promise(((wT,NT)=>{TT.onsuccess=()=>{wT(TT.result)},TT.onerror=()=>{NT(TT.error)}}))}function DT(TT){return new Promise(((wT,NT)=>{TT.oncomplete=()=>{wT()},TT.onerror=()=>{NT(TT.error)},TT.onabort=()=>{var wT;NT(null!==(wT=TT.error)&&void 0!==wT?wT:new Error("IndexedDB transaction aborted"))}}))}function MT(TT){return IDBKeyRange.bound([TT],[TT,[]])}function uT(TT,wT){return IDBKeyRange.bound([TT,wT],[TT,wT,[]])}class fT{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(TT){this.write(["recordings"],(wT=>{wT.objectStore("recordings").put(TT)}))}putVideoSequence(TT,wT,NT){this.write(["recordings","videoSequences"],(dT=>{dT.objectStore("recordings").put(TT),dT.objectStore("videoSequences").put({recordingId:TT.recordingId,segmentId:wT,sequence:NT})}))}appendVideo(TT,wT){this.write(["videoHeaders","videoChunks"],(NT=>{NT.objectStore("videoHeaders").put(TT);const dT=NT.objectStore("videoChunks");for(const TT of wT)dT.put(TT)}))}putVideoProgress(TT,wT){this.write(["videoProgress","videoChunks"],(NT=>{if(NT.objectStore("videoProgress").put(TT),wT>0){const{recordingId:dT,segmentId:yT}=TT;NT.objectStore("videoChunks").delete(IDBKeyRange.bound([dT,yT,0],[dT,yT,wT],!1,!0))}}))}removeVideoChunks(TT,wT){this.write(["videoChunks"],(NT=>{NT.objectStore("videoChunks").delete(uT(TT,wT))}))}removeVideo(TT,wT){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(NT=>{NT.objectStore("videoHeaders").delete([TT,wT]),NT.objectStore("videoChunks").delete(uT(TT,wT)),NT.objectStore("videoSequences").delete([TT,wT]),NT.objectStore("videoProgress").delete([TT,wT])}))}putTelemetry(TT){this.write(["telemetry"],(wT=>{wT.objectStore("telemetry").put(TT)}))}removeTelemetry(TT,wT){this.write(["telemetry"],(NT=>{NT.objectStore("telemetry").delete([TT,wT])}))}putDom(TT){this.write(["dom"],(wT=>{wT.objectStore("dom").put(TT)}))}queueDom(TT,wT,NT){this.write(["recordings","dom","domTail"],(dT=>{dT.objectStore("recordings").put(TT),dT.objectStore("dom").put(wT),dT.objectStore("domTail").delete(uT(wT.recordingId,NT))}),(dT=>{console.warn(`Session replay couldn\'t journal page recording chunk ${wT.sequence}; a closing tab may lose it.`,dT),this.write(["recordings","domTail"],(dT=>{dT.objectStore("recordings").put(TT),dT.objectStore("domTail").delete(uT(wT.recordingId,NT))}))}))}putDomTail(TT){this.tailRecordings.add(TT.recordingId),this.write(["domTail"],(wT=>{wT.objectStore("domTail").put(TT)}))}removeDomTail(TT,wT){this.write(["domTail"],(NT=>{NT.objectStore("domTail").delete(uT(TT,wT))}))}removeDom(TT,wT){this.write(["dom"],(NT=>{NT.objectStore("dom").delete([TT,wT])}))}putTimeline(TT){this.write(["timeline"],(wT=>{wT.objectStore("timeline").put(TT)}))}removeTimeline(TT,wT){0!==wT.length&&this.write(["timeline"],(NT=>{const dT=NT.objectStore("timeline");for(const yT of wT)dT.delete([TT,yT])}))}async listRecordings(){const TT=await this.open();return await AT(TT.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(TT){const wT=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),NT=MT(TT.recordingId),dT=TT=>AT(wT.objectStore(TT).getAll(NT)),[yT,rT,xT,YT,GT,oT,VT,hT]=await Promise.all([dT("videoHeaders"),dT("videoChunks"),dT("videoSequences"),dT("videoProgress"),dT("telemetry"),dT("dom"),dT("domTail"),dT("timeline")]);return{recording:TT,telemetry:GT,dom:oT,domTails:VT,timeline:hT,video:yT.map((TT=>{var wT,NT,dT;return{header:TT,sequence:null!==(wT=null===(NT=xT.find((wT=>wT.segmentId===TT.segmentId)))||void 0===NT?void 0:NT.sequence)&&void 0!==wT?wT:null,progress:null!==(dT=YT.find((wT=>wT.segmentId===TT.segmentId)))&&void 0!==dT?dT:null,chunks:rT.filter((wT=>wT.segmentId===TT.segmentId))}}))}}async deleteRecording(TT){const wT=(await this.open()).transaction([...ST],"readwrite");wT.objectStore("recordings").delete(TT);for(const NT of ST.slice(1))wT.objectStore(NT).delete(MT(TT));await DT(wT)}async forgetSent(TT,wT){const NT=(await this.open()).transaction([...ST],"readwrite"),{recordingId:dT}=TT;NT.objectStore("recordings").put(TT);for(const yT of wT.videoSegmentIds)NT.objectStore("videoHeaders").delete([dT,yT]),NT.objectStore("videoChunks").delete(uT(dT,yT)),NT.objectStore("videoSequences").delete([dT,yT]),NT.objectStore("videoProgress").delete([dT,yT]);for(const yT of wT.telemetrySequences)NT.objectStore("telemetry").delete([dT,yT]);for(const yT of wT.domSequences)NT.objectStore("dom").delete([dT,yT]);for(const yT of wT.domTailChunks)NT.objectStore("domTail").delete(uT(dT,yT));for(const yT of wT.timelineUuids)NT.objectStore("timeline").delete([dT,yT]);await DT(NT)}write(TT,wT){let NT=arguments.length>2&&void 0!==arguments[2]?arguments[2]:TT=>{this.fail(TT)};if(this.failed)return;const dT=dT=>{try{var yT;const rT=dT.transaction(TT,"readwrite");wT(rT),null===(yT=rT.commit)||void 0===yT||yT.call(rT),DT(rT).catch(NT)}catch(rT){NT(rT)}};null===this.db?this.open().then(dT,(TT=>{this.fail(TT)})):dT(this.db)}fail(TT){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",TT),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const TT=TT=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",TT)};try{const wT=this.db.transaction(["domTail"],"readwrite");for(const TT of this.tailRecordings)wT.objectStore("domTail").delete(MT(TT));DT(wT).catch(TT)}catch(wT){TT(wT)}}open(){return this.opening??=new Promise(((TT,wT)=>{const NT=indexedDB.open(RT,5);NT.onupgradeneeded=TT=>{const wT=NT.result;TT.oldVersion<1&&(wT.createObjectStore("recordings",{keyPath:"recordingId"}),wT.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),wT.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),wT.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),wT.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),TT.oldVersion<2&&wT.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),TT.oldVersion<3&&wT.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),TT.oldVersion<4&&wT.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),wT.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let dT=!1;NT.onblocked=()=>{dT=!0,wT(new Error("An older tab holds the upload journal at an earlier version"))},NT.onsuccess=()=>{dT?NT.result.close():(this.db=NT.result,this.db.onversionchange=()=>{var TT;this.dropTails(),null===(TT=this.db)||void 0===TT||TT.close(),this.db=null,this.opening=null},TT(NT.result))},NT.onerror=()=>{wT(NT.error)}})),this.opening}}const kT=.56,XT=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:kT},{fpsScale:.5,areaScale:kT},{fpsScale:1/3,areaScale:kT},{fpsScale:1/6,areaScale:kT},{fpsScale:0,areaScale:kT}];function UT(TT,wT){const{maxFps:NT,maxMacroblocks:dT}=TT;return{maxFps:Math.max(Math.min(2,NT),Math.round(NT*wT.fpsScale)),maxMacroblocks:Math.max(Math.min(510,dT),Math.floor(dT*wT.areaScale))}}class lT{constructor(){let TT=arguments.length>0&&void 0!==arguments[0]?arguments[0]:XT.length-1;this.lowestLevel=TT,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return XT[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(TT){this.firstSampleMs??=TT.nowMs;const wT=null!==TT.pingMs&&TT.pingMs>300,NT=TT.nowMs-this.firstSampleMs>=3e4;NT&&(null!==TT.gameFps&&TT.gameFps<24||wT)?this.gameStrugglingSinceMs??=TT.nowMs:this.gameStrugglingSinceMs=null,NT&&TT.encoderBackpressureDrops>0?this.backpressureSinceMs??=TT.nowMs:this.backpressureSinceMs=null;const dT=null!==this.backpressureSinceMs&&TT.nowMs-this.backpressureSinceMs>=3e3,yT=dT||null!==this.gameStrugglingSinceMs&&TT.nowMs-this.gameStrugglingSinceMs>=1e4,rT=this.steppedDownForGameFps?45:24,xT=0===TT.encoderBackpressureDrops&&!wT&&(null===TT.gameFps||TT.gameFps>=rT);return yT?(this.healthySinceMs=null,this.level<this.lowestLevel&&TT.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=TT.nowMs,this.lastChangeReason=dT?"encoderBackpressure":wT?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):xT&&0!==this.level?(this.healthySinceMs??=TT.nowMs,TT.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=TT.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function bT(TT,wT){return TT.width===wT.width&&TT.height===wT.height}function gT(TT){return Math.max(2,2*Math.floor(TT/2))}function eT(TT){return Math.ceil(TT.width/16)*Math.ceil(TT.height/16)}function LT(TT,wT,NT){const dT=TT.bitrate*eT(wT)/TT.maxMacroblocks;return NT*Math.min(TT.bitrate,Math.max(TT.minBitrate,dT/NT))}class ET{constructor(TT){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/TT}setMaxFps(TT){const wT=1e3/TT;this.nextDueMs+=wT-this.intervalMs,this.intervalMs=wT}shouldKeep(TT){return!(TT<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=TT-this.nextDueMs>this.intervalMs?TT+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const iT=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],cT=["variable","constant"],KT=["realtime","quality"],jT=["quality","realtime"];class PT{constructor(){this.canvas=null,this.context=null}scale(TT,wT){if(TT.displayWidth===wT.width&&TT.displayHeight===wT.height)return TT;return this.contextFor(wT).drawImage(TT,0,0,wT.width,wT.height),new VideoFrame(this.canvas,{timestamp:TT.timestamp,alpha:"discard"})}contextFor(TT){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(TT.width,TT.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===TT.width&&this.canvas.height===TT.height||(this.canvas.width=TT.width,this.canvas.height=TT.height),this.context}}function qT(TT){if(!TT)throw new Error("Assertion failed.")}const zT=Math.PI/180,sT=(Math.PI,[1,0,0,0,1,0,0,0,1]),aT=TT=>{const wT=TT*zT,NT=Math.round(Math.cos(wT)),dT=Math.round(Math.sin(wT));return[NT,dT,0,-dT,NT,0,0,0,1]},pT=(TT,wT)=>[1,0,0,0,1,0,TT,wT,1],nT=(TT,wT)=>{const NT=new Array(9);for(let dT=0;dT<3;dT++)for(let yT=0;yT<3;yT++)NT[3*dT+yT]=TT[3*dT]*wT[yT]+TT[3*dT+1]*wT[3+yT]+TT[3*dT+2]*wT[6+yT];return NT},vT=TT=>TT&&TT[TT.length-1],JT=TT=>TT>=0&&TT<2**32,OT=TT=>{let wT=0;for(;0===TT.readBits(1)&&wT<32;)wT++;if(wT>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<wT)-1+TT.readBits(wT)},CT=TT=>{const wT=OT(TT);return 0===(1&wT)?-(wT>>1):wT+1>>1},ZT=TT=>TT.constructor===Uint8Array?TT:ArrayBuffer.isView(TT)?new Uint8Array(TT.buffer,TT.byteOffset,TT.byteLength):new Uint8Array(TT),IT=TT=>TT.constructor===DataView?TT:ArrayBuffer.isView(TT)?new DataView(TT.buffer,TT.byteOffset,TT.byteLength):new DataView(TT),tT="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let TT=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const wT=new Uint8Array(3*TT.length);let NT=0;for(let dT=0;dT<TT.length;dT++){let yT=TT.charCodeAt(dT);if(yT<128)wT[NT++]=yT;else if(yT<2048)wT[NT++]=192|yT>>6,wT[NT++]=128|63&yT;else if(yT<55296||yT>57343)wT[NT++]=224|yT>>12,wT[NT++]=128|yT>>6&63,wT[NT++]=128|63&yT;else{const rT=dT+1<TT.length?TT.charCodeAt(dT+1):0;yT<56320&&rT>=56320&&rT<=57343?(yT=65536+(yT-55296<<10)+(rT-56320),dT++,wT[NT++]=240|yT>>18,wT[NT++]=128|yT>>12&63,wT[NT++]=128|yT>>6&63,wT[NT++]=128|63&yT):(wT[NT++]=239,wT[NT++]=191,wT[NT++]=189)}}return wT.slice(0,NT)}},QT=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new tT),HT={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},Tw={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},ww={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Nw=TT=>!TT||null==TT.primaries&&null==TT.transfer&&null==TT.matrix&&null==TT.fullRange,dw=TT=>TT instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&TT instanceof SharedArrayBuffer||ArrayBuffer.isView(TT);class yw{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let TT;const wT=new Promise((wT=>{let NT=!1;TT=()=>{NT||(wT(),this.pending--,NT=!0)}})),NT=this.currentPromise;return this.currentPromise=wT,this.pending++,await NT,TT}}const rw=()=>{let TT,wT;return{promise:new Promise(((NT,dT)=>{TT=NT,wT=dT})),resolve:TT,reject:wT}},xw=TT=>{throw new Error(`Unexpected value: ${TT}`)},Yw=(TT,wT,NT,dT)=>{NT>>>=0,NT&=16777215,dT?(TT.setUint8(wT,255&NT),TT.setUint8(wT+1,NT>>>8&255),TT.setUint8(wT+2,NT>>>16&255)):(TT.setUint8(wT,NT>>>16&255),TT.setUint8(wT+1,NT>>>8&255),TT.setUint8(wT+2,255&NT))},Gw="und",ow=TT=>{let wT=0;for(;0!==TT;)TT&=TT-1,wT++;return wT},Vw=/^[a-z]{3}$/,hw=1e6*(1+Number.EPSILON);const mw=(async()=>{})().constructor,Ww=TT=>TT instanceof mw||TT instanceof Promise||"function"===typeof TT?.then,Bw=function*(TT){for(const wT in TT){const NT=TT[wT];void 0!==NT&&(yield{key:wT,value:NT})}},Fw=TT=>"number"===typeof TT&&!Number.isNaN(TT),Rw=TT=>{qT(Number.isInteger(TT.num)),qT(Number.isInteger(TT.den)),qT(0!==TT.den);let wT=Math.abs(TT.num),NT=Math.abs(TT.den);for(;0!==NT;){const TT=wT%NT;wT=NT,NT=TT}const dT=wT||1;return{num:TT.num/dT,den:TT.den/dT}};new Map,new Map;const Sw=TT=>Array.isArray(TT)?TT:[TT];class Aw{constructor(){this._listeners=new Map}on(TT,wT,NT){this._listeners.has(TT)||this._listeners.set(TT,new Set);const dT={ih:wT,once:NT?.once??!1};return this._listeners.get(TT).add(dT),()=>{this._listeners.get(TT)?.delete(dT)}}_emit(){for(var TT=arguments.length,wT=new Array(TT),NT=0;NT<TT;NT++)wT[NT]=arguments[NT];const[dT,yT]=wT,rT=this._listeners.get(dT);if(rT)for(const YT of rT){try{YT.ih(yT)}catch(xT){console.error(xT)}YT.once&&rT.delete(YT)}}}const Dw=TT=>null!==TT&&"object"===typeof TT&&Object.getPrototypeOf(TT)===Object.prototype&&Object.values(TT).every((TT=>"string"===typeof TT));class Mw{constructor(TT,wT){if(this.data=TT,this.mimeType=wT,!(TT instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof wT)throw new TypeError("mimeType must be a string.")}}class uw{constructor(TT,wT,NT,dT){if(this.data=TT,this.mimeType=wT,this.name=NT,this.description=dT,!(TT instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==wT&&"string"!==typeof wT)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==NT&&"string"!==typeof NT)throw new TypeError("name, when provided, must be a string.");if(void 0!==dT&&"string"!==typeof dT)throw new TypeError("description, when provided, must be a string.")}}class fw{constructor(TT){this.bytes=TT,this.pos=0}seekToByte(TT){this.pos=8*TT}readBit(){const TT=Math.floor(this.pos/8),wT=this.bytes[TT]??0,NT=7-(7&this.pos),dT=(wT&1<<NT)>>NT;return this.pos++,dT}readBits(TT){if(1===TT)return this.readBit();let wT=0;for(let NT=0;NT<TT;NT++)wT<<=1,wT|=this.readBit();return wT}writeBits(TT,wT){const NT=this.pos+TT;for(let dT=this.pos;dT<NT;dT++){const TT=Math.floor(dT/8);let yT=this.bytes[TT];const rT=7-(7&dT);yT&=~(1<<rT),yT|=(wT&1<<NT-dT-1)>>NT-dT-1<<rT,this.bytes[TT]=yT}this.pos=NT}copyBits(TT,wT){let NT=0;for(;NT<TT-7;NT+=8)this.writeBits(8,wT.readBits(8));const dT=TT-NT;dT>0&&this.writeBits(dT,wT.readBits(dT))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const TT=this.pos/8,wT=this.bytes[TT]??0;return this.pos+=8,wT}skipBits(TT){this.pos+=TT}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const TT=new fw(this.bytes);return TT.pos=this.pos,TT}}const kw=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Xw=[-1,1,2,3,4,5,6,8],Uw=TT=>{const wT=5===TT.objectType||29===TT.objectType,NT=29===TT.objectType,dT=wT?TT.outputSampleRate/2:TT.outputSampleRate,yT=NT?1:TT.outputNumberOfChannels,rT=Xw.indexOf(yT);if(-1===rT)throw new TypeError(`Unsupported number of channels: ${TT.outputNumberOfChannels}`);let xT=16;TT.objectType>=32&&(xT+=6),15===gw(dT)&&(xT+=24),wT&&(xT+=9,15===gw(TT.outputSampleRate)&&(xT+=24));const YT=Math.ceil(xT/8),GT=new Uint8Array(YT),oT=new fw(GT);return lw(oT,TT.objectType),bw(oT,dT),oT.writeBits(4,rT),wT&&(bw(oT,TT.outputSampleRate),lw(oT,2)),oT.writeBits(3,0),GT},lw=(TT,wT)=>{wT<32?TT.writeBits(5,wT):(TT.writeBits(5,31),TT.writeBits(6,wT-32))},bw=(TT,wT)=>{const NT=gw(wT);TT.writeBits(4,NT),15===NT&&TT.writeBits(24,wT)},gw=TT=>{const wT=kw.indexOf(TT);return-1===wT?15:wT};var ew;!function(TT){TT[TT.Silent=0]="Silent",TT[TT.Errors=1]="Errors",TT[TT.Warnings=2]="Warnings",TT[TT.Info=3]="Info"}(ew||(ew={}));class Lw{constructor(){}static get level(){return Lw._level}static set level(TT){if(TT!==ew.Silent&&TT!==ew.Errors&&TT!==ew.Warnings&&TT!==ew.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Lw._level=TT}static get _emitter(){return Lw._emitterInstance??=new Aw}static on(TT,wT,NT){return Lw._emitter.on(TT,wT,NT)}static _error(){for(var TT=arguments.length,wT=new Array(TT),NT=0;NT<TT;NT++)wT[NT]=arguments[NT];Lw._emitter._emit("error",wT),Lw._level>=ew.Errors&&console.error(...wT)}static _warn(){for(var TT=arguments.length,wT=new Array(TT),NT=0;NT<TT;NT++)wT[NT]=arguments[NT];Lw._emitter._emit("warn",wT),Lw._level>=ew.Warnings&&console.warn(...wT)}static _info(){for(var TT=arguments.length,wT=new Array(TT),NT=0;NT<TT;NT++)wT[NT]=arguments[NT];Lw._emitter._emit("info",wT),Lw._level>=ew.Info&&console.info(...wT)}}Lw._level=ew.Info,Lw._emitterInstance=null;const Ew=[48e3,44100,32e3],iw=[24e3,22050,16e3],Kw="Mediabunny v1.61.3";var jw,Pw;!function(TT){TT[TT.NON_IDR_SLICE=1]="NON_IDR_SLICE",TT[TT.SLICE_DPA=2]="SLICE_DPA",TT[TT.SLICE_DPB=3]="SLICE_DPB",TT[TT.SLICE_DPC=4]="SLICE_DPC",TT[TT.IDR=5]="IDR",TT[TT.SEI=6]="SEI",TT[TT.SPS=7]="SPS",TT[TT.PPS=8]="PPS",TT[TT.AUD=9]="AUD",TT[TT.SPS_EXT=13]="SPS_EXT"}(jw||(jw={})),function(TT){TT[TT.RASL_N=8]="RASL_N",TT[TT.RASL_R=9]="RASL_R",TT[TT.BLA_W_LP=16]="BLA_W_LP",TT[TT.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",TT[TT.VPS_NUT=32]="VPS_NUT",TT[TT.SPS_NUT=33]="SPS_NUT",TT[TT.PPS_NUT=34]="PPS_NUT",TT[TT.AUD_NUT=35]="AUD_NUT",TT[TT.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",TT[TT.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(Pw||(Pw={}));const qw=function*(TT){let wT=0,NT=-1;for(;wT<TT.length-2;){const dT=TT.indexOf(0,wT);if(-1===dT||dT>=TT.length-2)break;wT=dT;let yT=0;wT+3<TT.length&&0===TT[wT+1]&&0===TT[wT+2]&&1===TT[wT+3]?yT=4:0===TT[wT+1]&&1===TT[wT+2]&&(yT=3),0!==yT?(-1!==NT&&wT>NT&&(yield{offset:NT,length:wT-NT}),NT=wT+yT,wT=NT):wT++}-1!==NT&&NT<TT.length&&(yield{offset:NT,length:TT.length-NT})},zw=TT=>31&TT,sw=TT=>{const wT=[],NT=TT.length;for(let dT=0;dT<NT;dT++)dT+2<NT&&0===TT[dT]&&0===TT[dT+1]&&3===TT[dT+2]?(wT.push(0,0),dT+=2):wT.push(TT[dT]);return new Uint8Array(wT)},aw=(new Uint8Array([0,0,0,1]),(TT,wT)=>{const NT=TT.reduce(((TT,NT)=>TT+wT+NT.byteLength),0),dT=new Uint8Array(NT);let yT=0;for(const rT of TT){const TT=new DataView(dT.buffer,dT.byteOffset,dT.byteLength);switch(wT){case 1:TT.setUint8(yT,rT.byteLength);break;case 2:TT.setUint16(yT,rT.byteLength,!1);break;case 3:Yw(TT,yT,rT.byteLength,!1);break;case 4:TT.setUint32(yT,rT.byteLength,!1)}yT+=wT,dT.set(rT,yT),yT+=rT.byteLength}return dT}),pw=TT=>{try{const wT=[],NT=[],dT=[];for(const YT of qw(TT)){const yT=TT.subarray(YT.offset,YT.offset+YT.length),rT=zw(yT[0]);rT===jw.SPS?wT.push(yT):rT===jw.PPS?NT.push(yT):rT===jw.SPS_EXT&&dT.push(yT)}if(0===wT.length)return null;if(0===NT.length)return null;const yT=wT[0],rT=vw(yT);qT(null!==rT);const xT=100===rT.profileIdc||110===rT.profileIdc||122===rT.profileIdc||144===rT.profileIdc;return{configurationVersion:1,avcProfileIndication:rT.profileIdc,profileCompatibility:rT.constraintFlags,avcLevelIndication:rT.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:wT,pictureParameterSets:NT,chromaFormat:xT?rT.chromaFormatIdc:null,bitDepthLumaMinus8:xT?rT.bitDepthLumaMinus8:null,bitDepthChromaMinus8:xT?rT.bitDepthChromaMinus8:null,sequenceParameterSetExt:xT?dT:null}}catch(wT){return Lw._error("Error building AVC Decoder Configuration Record:",wT),null}},nw={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},vw=TT=>{try{const wT=sw(TT),NT=new fw(wT);NT.skipBits(1),NT.skipBits(2);if(7!==NT.readBits(5))return null;const dT=NT.readAlignedByte(),yT=NT.readAlignedByte(),rT=NT.readAlignedByte();OT(NT);let xT=1,YT=0,GT=0,oT=0;if(100===dT||110===dT||122===dT||244===dT||44===dT||83===dT||86===dT||118===dT||128===dT){xT=OT(NT),3===xT&&(oT=NT.readBits(1)),YT=OT(NT),GT=OT(NT),NT.skipBits(1);if(NT.readBits(1))for(let TT=0;TT<(3!==xT?8:12);TT++){if(NT.readBits(1)){const wT=TT<6?16:64;let dT=8,yT=8;for(let TT=0;TT<wT;TT++){if(0!==yT){yT=(dT+CT(NT)+256)%256}dT=0===yT?dT:yT}}}}OT(NT);const VT=OT(NT);if(0===VT)OT(NT);else if(1===VT){NT.skipBits(1),CT(NT),CT(NT);const TT=OT(NT);for(let wT=0;wT<TT;wT++)CT(NT)}OT(NT),NT.skipBits(1);const hT=OT(NT),mT=OT(NT),WT=16*(hT+1),BT=16*(mT+1);let FT=WT,RT=BT;const ST=NT.readBits(1);ST||NT.skipBits(1),NT.skipBits(1);if(NT.readBits(1)){const TT=OT(NT),wT=OT(NT),dT=OT(NT),yT=OT(NT);let rT,YT;if(0===(0===oT?xT:0))rT=1,YT=2-ST;else{rT=3===xT?1:2,YT=(1===xT?2:1)*(2-ST)}FT-=rT*(TT+wT),RT-=YT*(dT+yT)}let AT=2,DT=2,MT=2,uT=0,fT={num:1,den:1},kT=null,XT=null,UT=null,lT=null;const bT=NT.pos;if(NT.readBits(1)){if(NT.readBits(1)){const TT=NT.readBits(8);if(255===TT)fT={num:NT.readBits(16),den:NT.readBits(16)};else{const wT=nw[TT];wT&&(fT=wT)}}NT.readBits(1)&&NT.skipBits(1);if(NT.readBits(1)){NT.skipBits(3),uT=NT.readBits(1);NT.readBits(1)&&(AT=NT.readBits(8),DT=NT.readBits(8),MT=NT.readBits(8))}NT.readBits(1)&&(OT(NT),OT(NT));NT.readBits(1)&&(NT.skipBits(32),NT.skipBits(32),NT.skipBits(1));const TT=NT.readBits(1);TT&&Jw(NT);const wT=NT.readBits(1);wT&&Jw(NT),(TT||wT)&&NT.skipBits(1),NT.skipBits(1),UT=NT.pos,lT=NT.readBits(1),lT&&(NT.skipBits(1),OT(NT),OT(NT),OT(NT),OT(NT),kT=OT(NT),XT=OT(NT))}if(null===kT){qT(null===XT);if(44!==dT&&86!==dT&&100!==dT&&110!==dT&&122!==dT&&244!==dT||!(16&yT)){const TT=hT+1,wT=(2-ST)*(mT+1),NT=kN.find((TT=>TT.level>=rT))??vT(kN),dT=Math.min(Math.floor(NT.maxDpbMbs/(TT*wT)),16);kT=dT,XT=dT}else kT=0,XT=0}return qT(null!==XT),{emulationUnpreventedBytes:wT,profileIdc:dT,constraintFlags:yT,levelIdc:rT,frameMbsOnlyFlag:ST,chromaFormatIdc:xT,bitDepthLumaMinus8:YT,bitDepthChromaMinus8:GT,codedWidth:WT,codedHeight:BT,displayWidth:FT,displayHeight:RT,pixelAspectRatio:fT,colourPrimaries:AT,matrixCoefficients:MT,transferCharacteristics:DT,fullRangeFlag:uT,numReorderFrames:kT,maxDecFrameBuffering:XT,vuiParametersFlagBitOffset:bT,bitstreamRestrictionFlagBitOffset:UT,bitstreamRestrictionFlag:lT}}catch(wT){return Lw._error("Error parsing AVC SPS:",wT),null}},Jw=TT=>{const wT=OT(TT);TT.skipBits(4),TT.skipBits(4);for(let NT=0;NT<=wT;NT++)OT(TT),OT(TT),TT.skipBits(1);TT.skipBits(5),TT.skipBits(5),TT.skipBits(5),TT.skipBits(5)},Ow=TT=>TT>>1&63,Cw=TT=>{try{const wT=[],NT=[],dT=[],yT=[];for(const GT of qw(TT)){const rT=TT.subarray(GT.offset,GT.offset+GT.length),xT=Ow(rT[0]);xT===Pw.VPS_NUT?wT.push(rT):xT===Pw.SPS_NUT?NT.push(rT):xT===Pw.PPS_NUT?dT.push(rT):xT!==Pw.PREFIX_SEI_NUT&&xT!==Pw.SUFFIX_SEI_NUT||yT.push(rT)}if(0===NT.length||0===dT.length)return null;const rT=(TT=>{try{const wT=new fw(sw(TT));wT.skipBits(16),wT.readBits(4);const NT=wT.readBits(3),dT=wT.readBits(1),{general_profile_space:yT,general_tier_flag:rT,general_profile_idc:xT,general_profile_compatibility_flags:YT,general_constraint_indicator_flags:GT,general_level_idc:oT}=Zw(wT,NT);OT(wT);const VT=OT(wT);let hT=0;3===VT&&(hT=wT.readBits(1));const mT=OT(wT),WT=OT(wT);let BT=mT,FT=WT;if(wT.readBits(1)){const TT=OT(wT),NT=OT(wT),dT=OT(wT),yT=OT(wT);let rT=1,xT=1;const YT=0===hT?VT:0;1===YT?(rT=2,xT=2):2===YT&&(rT=2,xT=1),BT-=(TT+NT)*rT,FT-=(dT+yT)*xT}const RT=OT(wT),ST=OT(wT);OT(wT);const AT=wT.readBits(1);let DT=0;for(let TT=AT?0:NT;TT<=NT;TT++)OT(wT),DT=OT(wT),OT(wT);OT(wT),OT(wT),OT(wT),OT(wT),OT(wT),OT(wT),wT.readBits(1)&&wT.readBits(1)&&Iw(wT),wT.skipBits(1),wT.skipBits(1),wT.readBits(1)&&(wT.skipBits(4),wT.skipBits(4),OT(wT),OT(wT),wT.skipBits(1));const MT=OT(wT);if(tw(wT,MT),wT.readBits(1)){const TT=OT(wT);for(let NT=0;NT<TT;NT++)OT(wT),wT.skipBits(1)}wT.skipBits(1),wT.skipBits(1);let uT=2,fT=2,kT=2,XT=0,UT=0,lT={num:1,den:1};if(wT.readBits(1)){const TT=Hw(wT,NT);lT=TT.pixelAspectRatio,uT=TT.colourPrimaries,fT=TT.transferCharacteristics,kT=TT.matrixCoefficients,XT=TT.fullRangeFlag,UT=TT.minSpatialSegmentationIdc}return{displayWidth:BT,displayHeight:FT,pixelAspectRatio:lT,colourPrimaries:uT,transferCharacteristics:fT,matrixCoefficients:kT,fullRangeFlag:XT,maxDecFrameBuffering:DT+1,spsMaxSubLayersMinus1:NT,spsTemporalIdNestingFlag:dT,generalProfileSpace:yT,generalTierFlag:rT,generalProfileIdc:xT,generalProfileCompatibilityFlags:YT,generalConstraintIndicatorFlags:GT,generalLevelIdc:oT,chromaFormatIdc:VT,bitDepthLumaMinus8:RT,bitDepthChromaMinus8:ST,minSpatialSegmentationIdc:UT}}catch(wT){return Lw._error("Error parsing HEVC SPS:",wT),null}})(NT[0]);if(!rT)return null;let xT=0;if(dT.length>0){const TT=dT[0],wT=new fw(sw(TT));wT.skipBits(16),OT(wT),OT(wT),wT.skipBits(1),wT.skipBits(1),wT.skipBits(3),wT.skipBits(1),wT.skipBits(1),OT(wT),OT(wT),CT(wT),wT.skipBits(1),wT.skipBits(1),wT.readBits(1)&&OT(wT),CT(wT),CT(wT),wT.skipBits(1),wT.skipBits(1),wT.skipBits(1),wT.skipBits(1);const NT=wT.readBits(1),yT=wT.readBits(1);xT=NT||yT?NT&&!yT?2:!NT&&yT?3:0:0}const YT=[...wT.length?[{arrayCompleteness:1,nalUnitType:Pw.VPS_NUT,nalUnits:wT}]:[],...NT.length?[{arrayCompleteness:1,nalUnitType:Pw.SPS_NUT,nalUnits:NT}]:[],...dT.length?[{arrayCompleteness:1,nalUnitType:Pw.PPS_NUT,nalUnits:dT}]:[],...yT.length?[{arrayCompleteness:1,nalUnitType:Ow(yT[0][0]),nalUnits:yT}]:[]];return{configurationVersion:1,generalProfileSpace:rT.generalProfileSpace,generalTierFlag:rT.generalTierFlag,generalProfileIdc:rT.generalProfileIdc,generalProfileCompatibilityFlags:rT.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:rT.generalConstraintIndicatorFlags,generalLevelIdc:rT.generalLevelIdc,minSpatialSegmentationIdc:rT.minSpatialSegmentationIdc,parallelismType:xT,chromaFormatIdc:rT.chromaFormatIdc,bitDepthLumaMinus8:rT.bitDepthLumaMinus8,bitDepthChromaMinus8:rT.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:rT.spsMaxSubLayersMinus1+1,temporalIdNested:rT.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:YT}}catch(wT){return Lw._error("Error building HEVC Decoder Configuration Record:",wT),null}},Zw=(TT,wT)=>{const NT=TT.readBits(2),dT=TT.readBits(1),yT=TT.readBits(5);let rT=0;for(let VT=0;VT<32;VT++)rT=rT<<1|TT.readBits(1);const xT=new Uint8Array(6);for(let VT=0;VT<6;VT++)xT[VT]=TT.readBits(8);const YT=TT.readBits(8),GT=[],oT=[];for(let VT=0;VT<wT;VT++)GT.push(TT.readBits(1)),oT.push(TT.readBits(1));if(wT>0)for(let VT=wT;VT<8;VT++)TT.skipBits(2);for(let VT=0;VT<wT;VT++)GT[VT]&&TT.skipBits(88),oT[VT]&&TT.skipBits(8);return{general_profile_space:NT,general_tier_flag:dT,general_profile_idc:yT,general_profile_compatibility_flags:rT,general_constraint_indicator_flags:xT,general_level_idc:YT}},Iw=TT=>{for(let wT=0;wT<4;wT++)for(let NT=0;NT<(3===wT?2:6);NT++){if(TT.readBits(1)){const NT=Math.min(64,1<<4+(wT<<1));wT>1&&CT(TT);for(let wT=0;wT<NT;wT++)CT(TT)}else OT(TT)}},tw=(TT,wT)=>{const NT=[];for(let dT=0;dT<wT;dT++)NT[dT]=Qw(TT,dT,wT,NT)},Qw=(TT,wT,NT,dT)=>{let yT=0,rT=0,xT=0;if(0!==wT&&(rT=TT.readBits(1)),rT){if(wT===NT){xT=wT-(OT(TT)+1)}else xT=wT-1;TT.readBits(1),OT(TT);const rT=dT[xT]??0;for(let wT=0;wT<=rT;wT++){TT.readBits(1)||TT.readBits(1)}yT=dT[xT]}else{const wT=OT(TT),NT=OT(TT);for(let dT=0;dT<wT;dT++)OT(TT),TT.readBits(1);for(let dT=0;dT<NT;dT++)OT(TT),TT.readBits(1);yT=wT+NT}return yT},Hw=(TT,wT)=>{let NT=2,dT=2,yT=2,rT=0,xT=0,YT={num:1,den:1};if(TT.readBits(1)){const wT=TT.readBits(8);if(255===wT)YT={num:TT.readBits(16),den:TT.readBits(16)};else{const TT=nw[wT];TT&&(YT=TT)}}return TT.readBits(1)&&TT.readBits(1),TT.readBits(1)&&(TT.readBits(3),rT=TT.readBits(1),TT.readBits(1)&&(NT=TT.readBits(8),dT=TT.readBits(8),yT=TT.readBits(8))),TT.readBits(1)&&(OT(TT),OT(TT)),TT.readBits(1),TT.readBits(1),TT.readBits(1),TT.readBits(1)&&(OT(TT),OT(TT),OT(TT),OT(TT)),TT.readBits(1)&&(TT.readBits(32),TT.readBits(32),TT.readBits(1)&&OT(TT),TT.readBits(1)&&TN(TT,!0,wT)),TT.readBits(1)&&(TT.readBits(1),TT.readBits(1),TT.readBits(1),xT=OT(TT),OT(TT),OT(TT),OT(TT),OT(TT)),{pixelAspectRatio:YT,colourPrimaries:NT,transferCharacteristics:dT,matrixCoefficients:yT,fullRangeFlag:rT,minSpatialSegmentationIdc:xT}},TN=(TT,wT,NT)=>{let dT=!1,yT=!1,rT=!1;wT&&(dT=1===TT.readBits(1),yT=1===TT.readBits(1),(dT||yT)&&(rT=1===TT.readBits(1),rT&&(TT.readBits(8),TT.readBits(5),TT.readBits(1),TT.readBits(5)),TT.readBits(4),TT.readBits(4),rT&&TT.readBits(4),TT.readBits(5),TT.readBits(5),TT.readBits(5)));for(let xT=0;xT<=NT;xT++){let wT=!0;1===TT.readBits(1)||(wT=1===TT.readBits(1));let NT=!1;wT?OT(TT):NT=1===TT.readBits(1);let xT=1;if(!NT){xT=OT(TT)+1}dT&&wN(TT,xT,rT),yT&&wN(TT,xT,rT)}},wN=(TT,wT,NT)=>{for(let dT=0;dT<wT;dT++)OT(TT),OT(TT),NT&&(OT(TT),OT(TT)),TT.readBits(1)};var NN;!function(TT){TT[TT.audAllowed=0]="audAllowed",TT[TT.beforeFirstVcl=1]="beforeFirstVcl",TT[TT.afterFirstVcl=2]="afterFirstVcl",TT[TT.eoBitstreamAllowed=3]="eoBitstreamAllowed",TT[TT.noMoreDataAllowed=4]="noMoreDataAllowed"}(NN||(NN={}));const dN=TT=>{const wT=IT(TT),NT=wT.getUint8(9),dT=wT.getUint16(10,!0),yT=wT.getUint32(12,!0),rT=wT.getInt16(16,!0),xT=wT.getUint8(18);let YT=null;return xT&&(YT=TT.subarray(19,21+NT)),{outputChannelCount:NT,preSkip:dT,inputSampleRate:yT,outputGain:rT,channelMappingFamily:xT,channelMappingTable:YT}};var yN;!function(TT){TT[TT.STREAMINFO=0]="STREAMINFO",TT[TT.VORBIS_COMMENT=4]="VORBIS_COMMENT",TT[TT.PICTURE=6]="PICTURE"}(yN||(yN={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const rN=[1,2,3,6],xN=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],YN=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],GN=[16,16,20,20,0,24,24,0],oN=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],VN=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],hN=[32e3,44100,48e3,0],mN=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],WN=[512,1024,2048,4096],BN=TT=>{const wT=FN(TT),NT=IT(TT);let dT=wT?4*Math.ceil(wT.frameSize/4):0,yT=null;for(;dT+4<=TT.length&&1683496997===NT.getUint32(dT);){const wT=RN(TT.subarray(dT));if(!wT)break;yT??=wT,dT+=wT.frameSize}if(wT)return{frameSize:yT?dT:wT.frameSize,sampleRate:wT.sampleRate,numberOfChannels:wT.numberOfChannels,sampleCount:wT.sampleCount,channelLayout:wT.channelLayout,pcmResolution:wT.pcmResolution,bitRate:wT.bitRate,core:wT,hasExtensions:null!==yT};if(!yT?.asset)return null;const{asset:rT}=yT;return{frameSize:dT,sampleRate:rT.sampleRate,numberOfChannels:rT.numberOfChannels,sampleCount:rT.sampleCount,channelLayout:rT.channelLayout,pcmResolution:rT.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},FN=TT=>{if(TT.length<18)return null;if(127!==TT[0]||254!==TT[1]||128!==TT[2]||1!==TT[3])return null;const wT=new fw(TT);if(wT.skipBits(32),wT.skipBits(1),31!==wT.readBits(5))return null;const NT=wT.readBits(1),dT=wT.readBits(7)+1;if(dT%8!==0)return null;const yT=wT.readBits(14)+1;if(yT<96)return null;const rT=wT.readBits(6);if(rT>=oN.length)return null;const xT=xN[wT.readBits(4)];if(0===xT)return null;const YT=YN[wT.readBits(5)];if(0!==wT.readBits(1))return null;wT.skipBits(4),wT.skipBits(5);const GT=wT.readBits(2);if(3===GT)return null;wT.skipBits(1),NT&&wT.skipBits(16),wT.skipBits(7);const oT=GN[wT.readBits(3)];if(0===oT)return null;const VT=0!==GT;return{frameSize:yT,sampleRate:xT,numberOfChannels:oN[rT]+(VT?1:0),sampleCount:32*dT,channelLayout:VN[rT]|(VT?8:0),amode:rT,lfePresent:VT,bitRate:YT,pcmResolution:oT}},RN=TT=>{if(TT.length<10)return null;if(100!==TT[0]||88!==TT[1]||32!==TT[2]||37!==TT[3])return null;const wT=new fw(TT);wT.skipBits(32),wT.skipBits(8);const NT=wT.readBits(2),dT=wT.readBits(1),yT=8+4*dT,rT=16+4*dT;wT.skipBits(yT);const xT=wT.readBits(rT)+1,YT={frameSize:xT,asset:null};if(!wT.readBits(1))return YT;const GT=hN[wT.readBits(2)],oT=512*(wT.readBits(3)+1);wT.readBits(1)&&wT.skipBits(36);const VT=wT.readBits(3)+1,hT=wT.readBits(3)+1,mT=[];for(let ST=0;ST<VT;ST++)mT.push(wT.readBits(NT+1));for(const ST of mT)wT.skipBits(8*ow(ST));if(wT.readBits(1)){wT.skipBits(2);const TT=wT.readBits(2)+1<<2,NT=wT.readBits(2)+1;wT.skipBits(NT*TT)}for(let ST=0;ST<hT;ST++)wT.skipBits(rT);wT.skipBits(9),wT.skipBits(3),wT.readBits(1)&&wT.skipBits(4),wT.readBits(1)&&wT.skipBits(24),wT.readBits(1)&&wT.skipBits(8*(wT.readBits(10)+1));const WT=wT.readBits(5)+1,BT=mN[wT.readBits(4)],FT=wT.readBits(8)+1;let RT=0;if(wT.readBits(1)&&(FT>2&&wT.skipBits(1),FT>6&&wT.skipBits(1),wT.readBits(1))){const TT=wT.readBits(2)+1<<2;RT=wT.readBits(TT)}return 0===GT||wT.getBitsLeft()<0?YT:{frameSize:xT,asset:{sampleRate:BT,numberOfChannels:FT,sampleCount:Math.round(oT*BT/GT),channelLayout:RT,pcmResolution:WT}}},SN=TT=>{const wT=new Uint8Array(20),NT=IT(wT);NT.setUint32(0,TT.sampleRate),NT.setUint32(4,TT.bitRate),NT.setUint32(8,TT.bitRate),wT[12]=TT.pcmResolution;const dT=TT.core&&!TT.hasExtensions?1:0,yT=new fw(wT);return yT.seekToByte(13),yT.writeBits(2,Math.max(WN.indexOf(TT.sampleCount),0)),yT.writeBits(5,dT),yT.writeBits(1,TT.core?.lfePresent?1:0),yT.writeBits(6,TT.core?.amode??0),yT.writeBits(14,TT.core?TT.core.frameSize-1:0),yT.writeBits(1,0),yT.writeBits(3,0),yT.writeBits(16,TT.channelLayout),yT.writeBits(1,0),yT.writeBits(1,0),yT.writeBits(1,0),yT.writeBits(5,0),wT},AN=["avc","hevc","vp9","av1","vp8","prores"],DN=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],MN=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],uN=[...MN,...DN],fN=["webvtt"],kN=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],XN=["ap4x","ap4h","apch","apcn","apcs","apco"],UN=["dtsc","dtsh","dtsl","dtse"],lN=TT=>{const wT=TT.split("."),NT=Number(wT[1]),dT=wT[2],yT=(NT<<5)+Number(dT.slice(0,-1)),rT="H"===dT.slice(-1)?1:0,xT=Number(wT[3]);return[129,yT,(rT<<7)+((8===xT?0:1)<<6)+((12===xT?1:0)<<5)+((wT[4]?Number(wT[4]):0)<<4)+((wT[5]?Number(wT[5][0]):1)<<3)+((wT[5]?Number(wT[5][1]):1)<<2)+(wT[5]?Number(wT[5][2]):0),0]},bN=/^pcm-([usf])(\\d+)(be)?$/,gN=TT=>{if(qT(DN.includes(TT)),"ulaw"===TT)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===TT)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const wT=bN.exec(TT);let NT;qT(wT),NT="u"===wT[1]?"unsigned":"s"===wT[1]?"signed":"float";return{dataType:NT,sampleSize:Number(wT[2])/8,littleEndian:"be"!==wT[3],silentValue:"pcm-u8"===TT?128:0}},eN=TT=>TT.startsWith("avc1")||TT.startsWith("avc3")?"avc":TT.startsWith("hev1")||TT.startsWith("hvc1")?"hevc":"vp8"===TT?"vp8":TT.startsWith("vp09")?"vp9":TT.startsWith("av01")?"av1":XN.includes(TT)?"prores":"mp3"===TT||"mp4a.69"===TT||"mp4a.6B"===TT||"mp4a.6b"===TT||"mp4a.40.34"===TT?"mp3":TT.startsWith("mp4a.40.")||"mp4a.67"===TT?"aac":"opus"===TT||"Opus"===TT?"opus":"vorbis"===TT?"vorbis":"flac"===TT?"flac":"ac-3"===TT||"ac3"===TT?"ac3":"ec-3"===TT||"eac3"===TT?"eac3":UN.includes(TT)?"dts":"ulaw"===TT?"ulaw":"alaw"===TT?"alaw":bN.test(TT)?TT:"webvtt"===TT?"webvtt":null,LN=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...XN],EN=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,iN=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,cN=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,KN=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,jN=(TT,wT)=>{if(!TT)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof TT)throw new TypeError("Video chunk metadata must be an object.");if(!TT.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof TT.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof TT.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!LN.some((wT=>TT.decoderConfig.codec.startsWith(wT))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(TT.decoderConfig.codedWidth)||TT.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(TT.decoderConfig.codedHeight)||TT.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==TT.decoderConfig.displayAspectWidth&&(!Number.isInteger(TT.decoderConfig.displayAspectWidth)||TT.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==TT.decoderConfig.displayAspectHeight&&(!Number.isInteger(TT.decoderConfig.displayAspectHeight)||TT.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==TT.decoderConfig.displayAspectWidth!==(void 0!==TT.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==TT.decoderConfig.description&&!dw(TT.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==TT.decoderConfig.colorSpace){const{colorSpace:wT}=TT.decoderConfig;if("object"!==typeof wT)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const NT=Object.keys(HT);if(null!=wT.primaries&&!NT.includes(wT.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${NT.join(", ")}.`);const dT=Object.keys(Tw);if(null!=wT.transfer&&!dT.includes(wT.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${dT.join(", ")}.`);const yT=Object.keys(ww);if(null!=wT.matrix&&!yT.includes(wT.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${yT.join(", ")}.`);if(null!=wT.fullRange&&"boolean"!==typeof wT.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(TT.decoderConfig.codec.startsWith("avc1")||TT.decoderConfig.codec.startsWith("avc3")){if(!EN.test(TT.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(TT.decoderConfig.codec.startsWith("hev1")||TT.decoderConfig.codec.startsWith("hvc1")){if(!iN.test(TT.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(TT.decoderConfig.codec.startsWith("vp8")){if("vp8"!==TT.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(TT.decoderConfig.codec.startsWith("vp09")){if(!cN.test(TT.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(TT.decoderConfig.codec.startsWith("av01")){if(!KN.test(TT.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(XN.some((wT=>TT.decoderConfig.codec.startsWith(wT)))&&!XN.some((wT=>TT.decoderConfig.codec===wT)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${XN.join(", ")}.`);if(null!==wT&&eN(TT.decoderConfig.codec)!==wT)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${TT.decoderConfig.codec}\' does not fit to the track codec \'${wT}\'.`)},PN=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],qN=(TT,wT)=>{if(!TT)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof TT)throw new TypeError("Audio chunk metadata must be an object.");if(!TT.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof TT.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof TT.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!PN.some((wT=>TT.decoderConfig.codec.startsWith(wT))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(TT.decoderConfig.sampleRate)||TT.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(TT.decoderConfig.numberOfChannels)||TT.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==TT.decoderConfig.description&&!dw(TT.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(TT.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==TT.decoderConfig.codec&&"mp4a.6B"!==TT.decoderConfig.codec&&"mp4a.6b"!==TT.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(TT.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(TT.decoderConfig.codec.startsWith("mp3")||TT.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==TT.decoderConfig.codec&&"mp4a.69"!==TT.decoderConfig.codec&&"mp4a.6B"!==TT.decoderConfig.codec&&"mp4a.6b"!==TT.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(TT.decoderConfig.codec.startsWith("opus")){if("opus"!==TT.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(TT.decoderConfig.description&&TT.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(TT.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==TT.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!TT.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(TT.decoderConfig.codec.startsWith("flac")){if("flac"!==TT.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const wT=42;if(!TT.decoderConfig.description||TT.decoderConfig.description.byteLength<wT)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(TT.decoderConfig.codec.startsWith("ac-3")||TT.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==TT.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(TT.decoderConfig.codec.startsWith("ec-3")||TT.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==TT.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(TT.decoderConfig.codec.startsWith("dts")){if(!UN.includes(TT.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${UN.join(", ")}.`)}else if((TT.decoderConfig.codec.startsWith("pcm")||TT.decoderConfig.codec.startsWith("ulaw")||TT.decoderConfig.codec.startsWith("alaw"))&&!DN.includes(TT.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${DN.join(", ")}).`);if(null!==wT&&eN(TT.decoderConfig.codec)!==wT)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${TT.decoderConfig.codec}\' does not fit to the track codec \'${wT}\'.`)},zN=TT=>{if(!TT)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof TT)throw new TypeError("Subtitle metadata must be an object.");if(!TT.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof TT.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof TT.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var sN;!function(TT){TT[TT.FrameCount=1]="FrameCount",TT[TT.FileSize=2]="FileSize",TT[TT.Toc=4]="Toc"}(sN||(sN={}));class aN{constructor(TT,wT,NT,dT,yT){this.bytes=TT,this.view=wT,this.offset=NT,this.start=dT,this.end=yT,this.bufferPos=dT-NT}static tempFromBytes(TT){return new aN(TT,IT(TT),0,0,TT.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(TT){this.bufferPos=TT-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(TT){this.bufferPos+=TT}slice(TT){let wT=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-TT;if(TT<this.start||TT+wT>this.end)throw new RangeError("Slicing outside of original slice.");return new aN(this.bytes,this.view,this.offset,TT,TT+wT)}}const pN=(TT,wT)=>{if(TT.filePos<TT.start||TT.filePos+wT>TT.end)throw new RangeError(`Tried reading [${TT.filePos}, ${TT.filePos+wT}), but slice is [${TT.start}, ${TT.end}). This is likely an internal error, please report it alongside the file that caused it.`)},nN=(TT,wT)=>{pN(TT,wT);const NT=TT.bytes.subarray(TT.bufferPos,TT.bufferPos+wT);return TT.bufferPos+=wT,NT};var vN,JN;!function(TT){TT[TT.Unsynchronisation=128]="Unsynchronisation",TT[TT.ExtendedHeader=64]="ExtendedHeader",TT[TT.ExperimentalIndicator=32]="ExperimentalIndicator",TT[TT.Footer=16]="Footer"}(vN||(vN={})),function(TT){TT[TT.ISO_8859_1=0]="ISO_8859_1",TT[TT.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",TT[TT.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",TT[TT.UTF_8=3]="UTF_8"}(JN||(JN={}));class ON{constructor(TT){this.mutex=new yw,this.trackTimestampInfo=new WeakMap,this.output=TT}onTrackClose(TT){}validateTimestamp(TT,wT,NT){let dT=this.trackTimestampInfo.get(TT);if(dT){if(NT&&(dT.maxTimestampBeforeLastKeyPacket=dT.maxTimestamp),null!==dT.maxTimestampBeforeLastKeyPacket&&wT<dT.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${wT}s, but largest timestamp is ${dT.maxTimestampBeforeLastKeyPacket}s.`);dT.maxTimestamp=Math.max(dT.maxTimestamp,wT)}else{if(!NT)throw new Error("First packet must be a key packet.");dT={maxTimestamp:wT,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(TT,dT)}}}const CN=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const ZN=TT=>{const wT=Math.floor(TT/36e5),NT=Math.floor(TT%36e5/6e4),dT=Math.floor(TT%6e4/1e3),yT=TT%1e3;return wT.toString().padStart(2,"0")+":"+NT.toString().padStart(2,"0")+":"+dT.toString().padStart(2,"0")+"."+yT.toString().padStart(3,"0")};class IN{constructor(TT){this.writer=TT,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(TT){this.helperView.setUint32(0,TT,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(TT){this.helperView.setUint32(0,Math.floor(TT/2**32),!1),this.helperView.setUint32(4,TT,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(TT){for(let wT=0;wT<TT.length;wT++)this.helperView.setUint8(wT%8,TT.charCodeAt(wT)),wT%8===7&&this.writer.write(this.helper);TT.length%8!==0&&this.writer.write(this.helper.subarray(0,TT.length%8))}writeBox(TT){if(this.offsets.set(TT,this.writer.getPos()),TT.contents&&!TT.children)this.writeBoxHeader(TT,TT.size??TT.contents.byteLength+8),this.writer.write(TT.contents);else{const wT=this.writer.getPos();if(this.writeBoxHeader(TT,0),TT.contents&&this.writer.write(TT.contents),TT.children)for(const yT of TT.children)yT&&this.writeBox(yT);const NT=this.writer.getPos(),dT=TT.size??NT-wT;this.writer.seek(wT),this.writeBoxHeader(TT,dT),this.writer.seek(NT)}}writeBoxHeader(TT,wT){this.writeU32(TT.largeSize?1:wT),this.writeAscii(TT.type),TT.largeSize&&this.writeU64(wT)}measureBoxHeader(TT){return 8+(TT.largeSize?8:0)}patchBox(TT){const wT=this.offsets.get(TT);qT(void 0!==wT);const NT=this.writer.getPos();this.writer.seek(wT),this.writeBox(TT),this.writer.seek(NT)}measureBox(TT){if(TT.contents&&!TT.children){return this.measureBoxHeader(TT)+TT.contents.byteLength}{let wT=this.measureBoxHeader(TT);if(TT.contents&&(wT+=TT.contents.byteLength),TT.children)for(const NT of TT.children)NT&&(wT+=this.measureBox(NT));return wT}}}const tN=new Uint8Array(8),QN=new DataView(tN.buffer),HN=TT=>[(TT%256+256)%256],Td=TT=>(QN.setUint16(0,TT,!1),[tN[0],tN[1]]),wd=TT=>(QN.setInt16(0,TT,!1),[tN[0],tN[1]]),Nd=TT=>(QN.setUint32(0,TT,!1),[tN[1],tN[2],tN[3]]),dd=TT=>(QN.setUint32(0,TT,!1),[tN[0],tN[1],tN[2],tN[3]]),yd=TT=>(QN.setInt32(0,TT,!1),[tN[0],tN[1],tN[2],tN[3]]),rd=TT=>(QN.setUint32(0,Math.floor(TT/2**32),!1),QN.setUint32(4,TT,!1),[tN[0],tN[1],tN[2],tN[3],tN[4],tN[5],tN[6],tN[7]]),xd=TT=>(QN.setInt32(0,Math.floor(TT/2**32),!1),QN.setUint32(4,TT,!1),[tN[0],tN[1],tN[2],tN[3],tN[4],tN[5],tN[6],tN[7]]),Yd=TT=>(QN.setInt16(0,256*TT,!1),[tN[0],tN[1]]),Gd=TT=>(QN.setInt32(0,65536*TT,!1),[tN[0],tN[1],tN[2],tN[3]]),od=TT=>(QN.setInt32(0,2**30*TT,!1),[tN[0],tN[1],tN[2],tN[3]]),Vd=(TT,wT)=>{const NT=[];let dT=TT;do{let TT=127&dT;dT>>=7,NT.length>0&&(TT|=128),NT.push(TT),void 0!==wT&&wT--}while(dT>0||wT);return NT.reverse()},hd=function(TT){let wT=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const NT=Array(TT.length).fill(null).map(((wT,NT)=>TT.charCodeAt(NT)));return wT&&NT.push(0),NT},md=TT=>[Gd(TT[0]),Gd(TT[1]),od(TT[2]),Gd(TT[3]),Gd(TT[4]),od(TT[5]),Gd(TT[6]),Gd(TT[7]),od(TT[8])],Wd=(TT,wT,NT)=>({type:TT,contents:wT&&new Uint8Array(wT.flat(10)),children:NT}),Bd=(TT,wT,NT,dT,yT)=>Wd(TT,[HN(wT),Nd(NT),dT??[]],yT),Fd=()=>Wd("styp",[hd("iso5"),dd(0),hd("iso5"),hd("iso6"),hd("mp41"),hd("cmfc"),hd("dash")]),Rd=(TT,wT)=>{const NT=Math.max(0,TT.minWrittenTimestamp);let dT=Math.max(0,TT.maxWrittenEndTimestamp-NT);return Number.isFinite(dT)||(dT=0),Bd("sidx",1,0,[dd(1),dd(Cy),rd(Iy(NT,Cy)),rd(0),Td(0),Td(1),dd(2147483647&wT),dd(Iy(dT,Cy)),dd(0)])},Sd=TT=>({type:"mdat",largeSize:TT}),Ad=TT=>Wd("moov",void 0,[Dd(TT.creationTime,TT.trackDatas),...TT.trackDatas.map((wT=>Md(wT,TT.creationTime))),TT.isFragmented?Gy(TT.trackDatas):null,fy(TT)]),Dd=(TT,wT)=>{const NT=Math.max(0,...wT.map((TT=>Math.max(0,Iy(ty(TT),Cy)+Iy(TT.startTimestampOffset??0,Cy))))),dT=Math.max(0,...wT.map((TT=>TT.track.id)))+1,yT=!JT(TT)||!JT(NT),rT=yT?rd:dd;return Bd("mvhd",+yT,0,[rT(TT),rT(TT),dd(Cy),rT(NT),Gd(1),Yd(1),Array(10).fill(0),md(sT),Array(24).fill(0),dd(dT)])},Md=(TT,wT)=>{const NT=Zy(TT),dT=null!==TT.startTimestampOffset&&0!==TT.startTimestampOffset;return Wd("trak",void 0,[ud(TT,wT),dT?fd(TT):null,kd(TT,wT),void 0!==NT.name?Wd("udta",void 0,[Wd("name",[...QT.encode(NT.name)])]):null])},ud=(TT,wT)=>{const NT=Math.max(0,Iy(ty(TT),Cy)+Iy(TT.startTimestampOffset??0,Cy)),dT=!JT(wT)||!JT(NT),yT=dT?rd:dd;let rT;if("video"===TT.type&&TT.track.metadata.transformationMatrix)rT=TT.track.metadata.transformationMatrix;else if("video"===TT.type){const{rotation:wT,flip:NT}=TT.track.metadata;rT=((TT,wT,NT)=>{const[dT,yT,,rT,xT]=TT,YT=Math.abs(dT)*wT+Math.abs(rT)*NT,GT=Math.abs(yT)*wT+Math.abs(xT)*NT;return nT(nT(pT(-wT/2,-NT/2),TT),pT(YT/2,GT/2))})(nT(aT(wT??0),[NT?-1:1,0,0,0,1,0,0,0,1]),TT.info.width,TT.info.height)}else rT=sT;let xT=2;!1!==TT.track.metadata.disposition?.default&&(xT|=1);const YT="video"===TT.type?0:"audio"===TT.type?1:"subtitle"===TT.type?2:xw(TT);return Bd("tkhd",+dT,xT,[yT(wT),yT(wT),dd(TT.track.id),dd(0),yT(NT),Array(8).fill(0),Td(0),Td(YT),Yd("audio"===TT.type?1:0),Td(0),md(rT),Gd("video"===TT.type?TT.info.width:0),Gd("video"===TT.type?TT.info.height:0)])},fd=TT=>{const wT=TT.startTimestampOffset;if(qT(null!==wT),wT>0){const NT=Iy(wT,Cy),dT=Iy(ty(TT),Cy),yT=!JT(NT)||!JT(dT),rT=yT?rd:dd,xT=yT?xd:yd;return Wd("edts",void 0,[Bd("elst",yT?1:0,0,[dd(2),rT(NT),xT(-1),Gd(1),rT(dT),xT(0),Gd(1)])])}{const dT=Iy(-wT,TT.timescale),yT=Math.max(0,Iy(ty(TT),Cy)+Iy(wT,Cy)),rT=!((NT=dT)>=-(2**31)&&NT<2**31)||!JT(yT),xT=rT?rd:dd,YT=rT?xd:yd;return Wd("edts",void 0,[Bd("elst",rT?1:0,0,[dd(1),xT(yT),YT(dT),Gd(1)])])}var NT},kd=(TT,wT)=>Wd("mdia",void 0,[Xd(TT,wT),bd(!0,Ud[TT.type],ld[TT.type]),gd(TT)]),Xd=(TT,wT)=>{const NT=Iy(ty(TT),TT.timescale),dT=!JT(wT)||!JT(NT),yT=dT?rd:dd;return Bd("mdhd",+dT,0,[yT(wT),yT(wT),dd(TT.timescale),yT(NT),Td(Py(TT.track.metadata.languageCode??Gw)),Td(0)])},Ud={video:"vide",audio:"soun",subtitle:"text"},ld={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},bd=function(TT,wT,NT){let dT=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Bd("hdlr",0,0,[TT?hd("mhlr"):dd(0),hd(wT),hd(dT),dd(0),dd(0),hd(NT,!0)])},gd=TT=>Wd("minf",void 0,[ed[TT.type](),Ld(),cd(TT)]),ed={video:()=>Bd("vmhd",0,1,[Td(0),Td(0),Td(0),Td(0)]),audio:()=>Bd("smhd",0,0,[Td(0),Td(0)]),subtitle:()=>Bd("nmhd",0,0)},Ld=()=>Wd("dinf",void 0,[Ed()]),Ed=()=>Bd("dref",0,0,[dd(1)],[id()]),id=()=>Bd("url ",0,1),cd=TT=>{const wT=TT.compositionTimeOffsetTable.length>1||TT.compositionTimeOffsetTable.some((TT=>0!==TT.sampleCompositionTimeOffset));return Wd("stbl",void 0,[Kd(TT),wy(TT),wT?xy(TT):null,wT?Yy(TT):null,dy(TT),yy(TT),ry(TT),Ny(TT)])},Kd=TT=>{let wT;if("video"===TT.type)wT=jd(Ly(TT.track.source._codec,TT.info.decoderConfig.codec),TT);else if("audio"===TT.type){const NT=iy(TT.track.source._codec,TT.info.decoderConfig.codec,TT.muxer.isQuickTime);qT(NT),wT=pd(NT,TT)}else"subtitle"===TT.type&&(wT=Ty(Ky[TT.track.source._codec],TT));return qT(wT),Bd("stsd",0,0,[dd(1)],[wT])},jd=(TT,wT)=>Wd(TT,[Array(6).fill(0),Td(1),Td(0),Td(0),Array(12).fill(0),Td(wT.info.width),Td(wT.info.height),dd(4718592),dd(4718592),dd(0),Td(1),HN(18),hd(Kw),Array(13).fill(0),Td(wT.info.hasAlphaChannel?32:24),wd(65535)],[Ey[wT.track.source._codec]?.(wT)??null,qd(wT),Nw(wT.info.decoderConfig.colorSpace)?null:zd(wT),Pd(wT)]),Pd=TT=>0===TT.avgBitrate&&0===TT.maxBitrate?null:Wd("btrt",[dd(0),dd(TT.maxBitrate),dd(TT.avgBitrate)]),qd=TT=>TT.info.pixelAspectRatio.num===TT.info.pixelAspectRatio.den?null:Wd("pasp",[dd(TT.info.pixelAspectRatio.num),dd(TT.info.pixelAspectRatio.den)]),zd=TT=>{const wT=TT.info.decoderConfig.colorSpace;return Wd("colr",[hd(TT.muxer.isQuickTime?"nclc":"nclx"),Td(null!=wT?.primaries?HT[wT.primaries]:2),Td(null!=wT?.transfer?Tw[wT.transfer]:2),Td(null!=wT?.matrix?ww[wT.matrix]:2),TT.muxer.isQuickTime?[]:HN((wT?.fullRange?1:0)<<7)])},sd=TT=>{if(!TT.info.decoderConfig)return null;const wT=TT.info.decoderConfig,NT=wT.codec.split("."),dT=Number(NT[1]),yT=Number(NT[2]),rT=(Number(NT[3])<<4)+((NT[4]?Number(NT[4]):1)<<1)+(NT[8]?Number(NT[8]):Number(wT.colorSpace?.fullRange??0)),xT=NT[5]?Number(NT[5]):wT.colorSpace?.primaries?HT[wT.colorSpace.primaries]:1,YT=NT[6]?Number(NT[6]):wT.colorSpace?.transfer?Tw[wT.colorSpace.transfer]:1,GT=NT[7]?Number(NT[7]):wT.colorSpace?.matrix?ww[wT.colorSpace.matrix]:1;return Bd("vpcC",1,0,[HN(dT),HN(yT),HN(rT),HN(xT),HN(YT),HN(GT),Td(0)])},pd=(TT,wT)=>{let NT,dT=0,yT=16;const rT=DN.includes(wT.track.source._codec);if(rT){const TT=wT.track.source._codec,{sampleSize:NT}=gN(TT);yT=8*NT,yT>16&&(dT=1)}if(wT.muxer.isQuickTime&&(dT=1),0===dT)NT=[Array(6).fill(0),Td(1),Td(dT),Td(0),dd(0),Td(wT.info.numberOfChannels),Td(yT),Td(0),Td(0),Td(wT.info.sampleRate<65536?wT.info.sampleRate:0),Td(0)];else{const TT=rT?0:-2;NT=[Array(6).fill(0),Td(1),Td(dT),Td(0),dd(0),Td(wT.info.numberOfChannels),Td(Math.min(yT,16)),wd(TT),Td(0),Td(wT.info.sampleRate<65536?wT.info.sampleRate:0),Td(0),rT?[dd(1),dd(yT/8),dd(wT.info.numberOfChannels*yT/8)]:[dd(0),dd(0),dd(0)],dd(2)]}return Wd(TT,NT,[cy(wT.track.source._codec,wT.muxer.isQuickTime)?.(wT)??null,Pd(wT)])},nd=TT=>{let wT;switch(TT.track.source._codec){case"aac":wT=64;break;case"mp3":wT=107;break;case"vorbis":wT=221;break;default:throw new Error(`Unhandled audio codec: ${TT.track.source._codec}`)}let NT=[...HN(wT),...HN(21),...Nd(0),...dd(TT.maxBitrate),...dd(TT.avgBitrate)];if(TT.info.decoderConfig.description){const wT=ZT(TT.info.decoderConfig.description);NT=[...NT,...HN(5),...Vd(wT.byteLength),...wT]}return NT=[...Td(1),...HN(0),...HN(4),...Vd(NT.length),...NT,...HN(6),...HN(1),...HN(2)],NT=[...HN(3),...Vd(NT.length),...NT],Bd("esds",0,0,NT)},vd=TT=>Wd("wave",void 0,[Jd(TT),Od(TT),Wd("\\0\\0\\0\\0")]),Jd=TT=>Wd("frma",[hd(iy(TT.track.source._codec,TT.info.decoderConfig.codec,TT.muxer.isQuickTime))]),Od=TT=>{const{littleEndian:wT}=gN(TT.track.source._codec);return Wd("enda",[Td(+wT)])},Cd=TT=>{let wT=TT.info.numberOfChannels,NT=3840,dT=TT.info.sampleRate,yT=0,rT=0,xT=new Uint8Array(0);const YT=TT.info.decoderConfig?.description;if(YT){qT(YT.byteLength>=18);const TT=ZT(YT),GT=dN(TT);wT=GT.outputChannelCount,NT=GT.preSkip,dT=GT.inputSampleRate,yT=GT.outputGain,rT=GT.channelMappingFamily,GT.channelMappingTable&&(xT=GT.channelMappingTable)}return Wd("dOps",[HN(0),HN(wT),Td(NT),dd(dT),wd(yT),HN(rT),...xT])},Zd=TT=>{const wT=TT.info.decoderConfig?.description;qT(wT);const NT=ZT(wT);return Bd("dfLa",0,0,[...NT.subarray(4)])},Id=TT=>{const{littleEndian:wT,sampleSize:NT}=gN(TT.track.source._codec);return Bd("pcmC",0,0,[HN(+wT),HN(8*NT)])},td=TT=>{qT(TT.info.primingPacket);const wT=(TT=>{if(TT.length<7)return null;if(11!==TT[0]||119!==TT[1])return null;const wT=new fw(TT);wT.skipBits(16),wT.skipBits(16);const NT=wT.readBits(2);if(3===NT)return null;const dT=wT.readBits(6),yT=wT.readBits(5);if(yT>8)return null;const rT=wT.readBits(3),xT=wT.readBits(3);return 0!==(1&xT)&&1!==xT&&wT.skipBits(2),0!==(4&xT)&&wT.skipBits(2),2===xT&&wT.skipBits(2),{fscod:NT,bsid:yT,bsmod:rT,acmod:xT,lfeon:wT.readBits(1),bitRateCode:Math.floor(dT/2)}})(TT.info.primingPacket.data);if(!wT)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const NT=new Uint8Array(3),dT=new fw(NT);return dT.writeBits(2,wT.fscod),dT.writeBits(5,wT.bsid),dT.writeBits(3,wT.bsmod),dT.writeBits(3,wT.acmod),dT.writeBits(1,wT.lfeon),dT.writeBits(5,wT.bitRateCode),dT.writeBits(5,0),Wd("dac3",[...NT])},Qd=TT=>{qT(TT.info.primingPacket);const wT=(TT=>{if(TT.length<6)return null;if(11!==TT[0]||119!==TT[1])return null;const wT=new fw(TT);wT.skipBits(16);const NT=wT.readBits(2);if(wT.skipBits(3),0!==NT&&2!==NT)return null;const dT=wT.readBits(11),yT=wT.readBits(2);let rT,xT=0;3===yT?(xT=wT.readBits(2),rT=3):rT=wT.readBits(2);const YT=wT.readBits(3),GT=wT.readBits(1),oT=wT.readBits(5);if(oT<11||oT>16)return null;const VT=rN[rT];let hT;return hT=yT<3?Ew[yT]/1e3:iw[xT]/1e3,{dataRate:Math.round((dT+1)*hT/(16*VT)),substreams:[{fscod:yT,fscod2:xT,bsid:oT,bsmod:0,acmod:YT,lfeon:GT,numDepSub:0,chanLoc:0}]}})(TT.info.primingPacket.data);if(!wT)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let NT=16;for(const xT of wT.substreams)NT+=23,xT.numDepSub>0?NT+=9:NT+=1;const dT=Math.ceil(NT/8),yT=new Uint8Array(dT),rT=new fw(yT);rT.writeBits(13,wT.dataRate),rT.writeBits(3,wT.substreams.length-1);for(const xT of wT.substreams)rT.writeBits(2,xT.fscod),rT.writeBits(5,xT.bsid),rT.writeBits(1,0),rT.writeBits(1,0),rT.writeBits(3,xT.bsmod),rT.writeBits(3,xT.acmod),rT.writeBits(1,xT.lfeon),rT.writeBits(3,0),rT.writeBits(4,xT.numDepSub),xT.numDepSub>0?rT.writeBits(9,xT.chanLoc):rT.writeBits(1,0);return Wd("dec3",[...yT])},Hd=TT=>{qT(TT.info.primingPacket);const wT=BN(TT.info.primingPacket.data);if(!wT)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Wd("ddts",[...SN(wT)])},Ty=(TT,wT)=>Wd(TT,[Array(6).fill(0),Td(1)],[jy[wT.track.source._codec](wT),Pd(wT)]),wy=TT=>Bd("stts",0,0,[dd(TT.timeToSampleTable.length),TT.timeToSampleTable.map((TT=>[dd(TT.sampleCount),dd(TT.sampleDelta)]))]),Ny=TT=>{if(TT.samples.every((TT=>"key"===TT.type)))return null;const wT=[...TT.samples.entries()].filter((TT=>{let[,wT]=TT;return"key"===wT.type}));return Bd("stss",0,0,[dd(wT.length),wT.map((TT=>{let[wT]=TT;return dd(wT+1)}))])},dy=TT=>Bd("stsc",0,0,[dd(TT.compactlyCodedChunkTable.length),TT.compactlyCodedChunkTable.map((TT=>[dd(TT.firstChunk),dd(TT.samplesPerChunk),dd(1)]))]),yy=TT=>{if("audio"===TT.type&&TT.info.requiresPcmTransformation){const{sampleSize:wT}=gN(TT.track.source._codec);return Bd("stsz",0,0,[dd(wT*TT.info.numberOfChannels),dd(TT.samples.reduce(((wT,NT)=>wT+Iy(NT.duration,TT.timescale)),0))])}return Bd("stsz",0,0,[dd(0),dd(TT.samples.length),TT.samples.map((TT=>dd(TT.size)))])},ry=TT=>TT.finalizedChunks.length>0&&vT(TT.finalizedChunks).offset>=2**32?Bd("co64",0,0,[dd(TT.finalizedChunks.length),TT.finalizedChunks.map((TT=>rd(TT.offset)))]):Bd("stco",0,0,[dd(TT.finalizedChunks.length),TT.finalizedChunks.map((TT=>dd(TT.offset)))]),xy=TT=>Bd("ctts",1,0,[dd(TT.compositionTimeOffsetTable.length),TT.compositionTimeOffsetTable.map((TT=>[dd(TT.sampleCount),yd(TT.sampleCompositionTimeOffset)]))]),Yy=TT=>{let wT=1/0,NT=-1/0,dT=1/0,yT=-1/0;qT(TT.compositionTimeOffsetTable.length>0),qT(TT.samples.length>0);for(let xT=0;xT<TT.compositionTimeOffsetTable.length;xT++){const dT=TT.compositionTimeOffsetTable[xT];wT=Math.min(wT,dT.sampleCompositionTimeOffset),NT=Math.max(NT,dT.sampleCompositionTimeOffset)}for(let xT=0;xT<TT.samples.length;xT++){const wT=TT.samples[xT];dT=Math.min(dT,Iy(wT.timestamp,TT.timescale)),yT=Math.max(yT,Iy(wT.timestamp+wT.duration,TT.timescale))}const rT=Math.max(-wT,0);return yT>=2**31?null:Bd("cslg",0,0,[yd(rT),yd(wT),yd(NT),yd(dT),yd(yT)])},Gy=TT=>Wd("mvex",void 0,TT.map(oy)),oy=TT=>Bd("trex",0,0,[dd(TT.track.id),dd(1),dd(0),dd(0),dd(0)]),Vy=(TT,wT)=>Wd("moof",void 0,[hy(TT),...wT.map(Wy)]),hy=TT=>Bd("mfhd",0,0,[dd(TT)]),my=TT=>{let wT=0,NT=0;const dT="delta"===TT.type;return NT|=+dT,wT|=dT?1:2,wT<<24|NT<<16},Wy=TT=>Wd("traf",void 0,[By(TT),Fy(TT),Ry(TT)]),By=TT=>{qT(TT.currentChunk);let wT=0;wT|=8,wT|=16,wT|=32,wT|=131072;const NT=TT.currentChunk.samples[1]??TT.currentChunk.samples[0],dT={duration:NT.timescaleUnitsToNextSample,size:NT.size,flags:my(NT)};return Bd("tfhd",0,131128,[dd(TT.track.id),dd(dT.duration),dd(dT.size),dd(dT.flags)])},Fy=TT=>(qT(TT.currentChunk),Bd("tfdt",1,0,[rd(Iy(TT.currentChunk.startTimestamp,TT.timescale))])),Ry=TT=>{qT(TT.currentChunk);const wT=TT.currentChunk.samples.map((TT=>TT.timescaleUnitsToNextSample)),NT=TT.currentChunk.samples.map((TT=>TT.size)),dT=TT.currentChunk.samples.map(my),yT=TT.currentChunk.samples.map((wT=>Iy(wT.timestamp-wT.decodeTimestamp,TT.timescale))),rT=new Set(wT),xT=new Set(NT),YT=new Set(dT),GT=new Set(yT),oT=2===YT.size&&dT[0]!==dT[1],VT=rT.size>1,hT=xT.size>1,mT=!oT&&YT.size>1,WT=GT.size>1||[...GT].some((TT=>0!==TT));let BT=0;return BT|=1,BT|=4*+oT,BT|=256*+VT,BT|=512*+hT,BT|=1024*+mT,BT|=2048*+WT,Bd("trun",1,BT,[dd(TT.currentChunk.samples.length),dd(TT.currentChunk.offset-TT.currentChunk.moofOffset||0),oT?dd(dT[0]):[],TT.currentChunk.samples.map(((TT,rT)=>[VT?dd(wT[rT]):[],hT?dd(NT[rT]):[],mT?dd(dT[rT]):[],WT?yd(yT[rT]):[]]))])},Sy=TT=>Bd("tfra",1,0,[dd(TT.track.id),dd(63),dd(TT.finalizedChunks.length),TT.finalizedChunks.map((wT=>[rd(Iy(wT.samples[0].timestamp,TT.timescale)),rd(wT.moofOffset),dd(wT.trafIndex+1),dd(1),dd(1)]))]),Ay=()=>Bd("mfro",0,0,[dd(0)]),Dy=()=>Wd("vtte"),My=(TT,wT,NT,dT,yT)=>Wd("vttc",void 0,[null!==yT?Wd("vsid",[yd(yT)]):null,null!==NT?Wd("iden",[...QT.encode(NT)]):null,null!==wT?Wd("ctim",[...QT.encode(ZN(wT))]):null,null!==dT?Wd("sttg",[...QT.encode(dT)]):null,Wd("payl",[...QT.encode(TT)])]),uy=TT=>Wd("vtta",[...QT.encode(TT)]),fy=TT=>{const wT=[],NT=TT.format._options.metadataFormat??"auto",dT=TT.output._metadataTags;if("mdir"===NT||"auto"===NT&&!TT.isQuickTime){const TT=by(dT);TT&&wT.push(TT)}else if("mdta"===NT){const TT=gy(dT);TT&&wT.push(TT)}else("udta"===NT||"auto"===NT&&TT.isQuickTime)&&ky(wT,TT.output._metadataTags);return 0===wT.length?null:Wd("udta",void 0,wT)},ky=(TT,wT)=>{for(const{key:NT,value:dT}of Bw(wT))switch(NT){case"title":TT.push(Xy("\\xa9nam",dT));break;case"description":TT.push(Xy("\\xa9des",dT));break;case"artist":TT.push(Xy("\\xa9ART",dT));break;case"album":TT.push(Xy("\\xa9alb",dT));break;case"albumArtist":TT.push(Xy("albr",dT));break;case"genre":TT.push(Xy("\\xa9gen",dT));break;case"date":TT.push(Xy("\\xa9day",dT.toISOString().slice(0,10)));break;case"comment":TT.push(Xy("\\xa9cmt",dT));break;case"lyrics":TT.push(Xy("\\xa9lyr",dT));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:xw(NT)}if(wT.raw)for(const NT in wT.raw){const dT=wT.raw[NT];null==dT||4!==NT.length||TT.some((TT=>TT.type===NT))||("string"===typeof dT?TT.push(Xy(NT,dT)):dT instanceof Uint8Array&&TT.push(Wd(NT,Array.from(dT))))}},Xy=(TT,wT)=>{const NT=QT.encode(wT);return Wd(TT,[Td(NT.length),Td(Py("und")),Array.from(NT)])},Uy={"image/jpeg":13,"image/png":14,"image/bmp":27},ly=(TT,wT)=>{const NT=[];for(const{key:dT,value:yT}of Bw(TT))switch(dT){case"title":NT.push({key:wT?"title":"\\xa9nam",value:ey(yT)});break;case"description":NT.push({key:wT?"description":"\\xa9des",value:ey(yT)});break;case"artist":NT.push({key:wT?"artist":"\\xa9ART",value:ey(yT)});break;case"album":NT.push({key:wT?"album":"\\xa9alb",value:ey(yT)});break;case"albumArtist":NT.push({key:wT?"album_artist":"aART",value:ey(yT)});break;case"comment":NT.push({key:wT?"comment":"\\xa9cmt",value:ey(yT)});break;case"genre":NT.push({key:wT?"genre":"\\xa9gen",value:ey(yT)});break;case"beatsPerMinute":wT||NT.push({key:"tmpo",value:Wd("data",[dd(21),dd(0),Td(yT)])});break;case"lyrics":NT.push({key:wT?"lyrics":"\\xa9lyr",value:ey(yT)});break;case"date":NT.push({key:wT?"date":"\\xa9day",value:ey(yT.toISOString().slice(0,10))});break;case"images":for(const TT of yT)"coverFront"===TT.kind&&NT.push({key:"covr",value:Wd("data",[dd(Uy[TT.mimeType]??0),dd(0),Array.from(TT.data)])});break;case"trackNumber":if(wT){const wT=void 0!==TT.tracksTotal?`${yT}/${TT.tracksTotal}`:yT.toString();NT.push({key:"track",value:ey(wT)})}else NT.push({key:"trkn",value:Wd("data",[dd(0),dd(0),Td(0),Td(yT),Td(TT.tracksTotal??0),Td(0)])});break;case"discNumber":wT||NT.push({key:"disc",value:Wd("data",[dd(0),dd(0),Td(0),Td(yT),Td(TT.discsTotal??0),Td(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:xw(dT)}if(TT.raw)for(const dT in TT.raw){const yT=TT.raw[dT];null==yT||!wT&&4!==dT.length||NT.some((TT=>TT.key===dT))||("string"===typeof yT?NT.push({key:dT,value:ey(yT)}):yT instanceof Uint8Array?NT.push({key:dT,value:Wd("data",[dd(0),dd(0),Array.from(yT)])}):yT instanceof Mw&&NT.push({key:dT,value:Wd("data",[dd(Uy[yT.mimeType]??0),dd(0),Array.from(yT.data)])}))}return NT},by=TT=>{const wT=ly(TT,!1);return 0===wT.length?null:Bd("meta",0,0,void 0,[bd(!1,"mdir","","appl"),Wd("ilst",void 0,wT.map((TT=>Wd(TT.key,void 0,[TT.value]))))])},gy=TT=>{const wT=ly(TT,!0);return 0===wT.length?null:Wd("meta",void 0,[bd(!1,"mdta",""),Bd("keys",0,0,[dd(wT.length)],wT.map((TT=>Wd("mdta",[...QT.encode(TT.key)])))),Wd("ilst",void 0,wT.map(((TT,wT)=>{const NT=String.fromCharCode(...dd(wT+1));return Wd(NT,void 0,[TT.value])})))])},ey=TT=>Wd("data",[dd(1),dd(0),...QT.encode(TT)]),Ly=(TT,wT)=>{switch(TT){case"avc":return wT.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return wT}},Ey={avc:TT=>TT.info.decoderConfig&&Wd("avcC",[...ZT(TT.info.decoderConfig.description)]),hevc:TT=>TT.info.decoderConfig&&Wd("hvcC",[...ZT(TT.info.decoderConfig.description)]),vp8:sd,vp9:sd,av1:TT=>Wd("av1C",lN(TT.info.decoderConfig.codec)),prores:null},iy=(TT,wT,NT)=>{switch(TT){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return wT}if(NT)switch(TT){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(TT){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},cy=(TT,wT)=>{switch(TT){case"aac":case"mp3":case"vorbis":return nd;case"opus":return Cd;case"flac":return Zd;case"ac3":return td;case"eac3":return Qd;case"dts":return Hd}if(wT)switch(TT){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return vd}else switch(TT){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Id}return null},Ky={webvtt:"wvtt"},jy={webvtt:TT=>Wd("vttC",[...QT.encode(TT.info.config.description)])},Py=TT=>{qT(3===TT.length);let wT=0;for(let NT=0;NT<3;NT++)wT<<=5,wT+=TT.charCodeAt(NT)-96;return wT};class qy{constructor(TT,wT){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,TT._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=TT,TT._setMonotonicity(wT),TT._writerAcquired=!0}start(){qT(!this.started),this.target._start(),this.started=!0}write(TT){qT(this.started&&!this.finalized),this.maybeTrackWrites(TT),this.target._write(TT,this.pos),this.pos+=TT.byteLength}seek(TT){this.pos=TT}getPos(){return this.pos}async flush(){return qT(this.started&&!this.finalized),this.target._flush()}async finalize(){qT(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(TT){if(!this.trackedWrites)return;let wT=this.getPos();if(wT<this.trackedStart){if(wT+TT.byteLength<=this.trackedStart)return;TT=TT.subarray(this.trackedStart-wT),wT=0}const NT=wT+TT.byteLength-this.trackedStart;let dT=this.trackedWrites.byteLength;for(;dT<NT;)dT*=2;if(dT!==this.trackedWrites.byteLength){const TT=new Uint8Array(dT);TT.set(this.trackedWrites,0),this.trackedWrites=TT}this.trackedWrites.set(TT,wT-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,wT+TT.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const TT={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,TT}}NT(13);class zy extends Aw{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(TT){!1!==this._monotonicity&&(this._monotonicity=TT)}_dispatchWrite(TT,wT){this.onwrite?.(TT,wT),this._emit("write",{start:TT,end:wT})}slice(TT){if(!Number.isInteger(TT)||TT<0)throw new TypeError("offset must be a non-negative integer.");return new vy(this,TT)}}const sy=65536,ay=2**32;class py extends zy{constructor(){let TT=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!TT||"object"!==typeof TT)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==TT.onFinalize&&"function"!==typeof TT.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=TT,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(sy,{maxByteLength:ay})}catch{this._buffer=new ArrayBuffer(sy),this._supportsResize=!1}else this._buffer=new ArrayBuffer(sy);this._bytes=new Uint8Array(this._buffer)}_ensureSize(TT){let wT=this._buffer.byteLength;for(;wT<TT;)wT*=2;if(wT!==this._buffer.byteLength){if(wT>ay)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(wT);else{const TT=new ArrayBuffer(wT),NT=new Uint8Array(TT);NT.set(this._bytes,0),this._buffer=TT,this._bytes=NT}}}_start(){}_write(TT,wT){this._ensureSize(wT+TT.byteLength),this._bytes.set(TT,wT),this._maxPos=Math.max(this._maxPos,wT+TT.byteLength),this._dispatchWrite(wT,wT+TT.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(TT,wT){return this._bytes.slice(TT,wT)}}class ny extends zy{_start(){}_write(TT,wT){this._dispatchWrite(wT,wT+TT.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class vy extends zy{constructor(TT,wT){super(),this._baseTarget=TT,this._offset=wT}_start(){}_write(TT,wT){this._baseTarget._write(TT,this._offset+wT),this._dispatchWrite(wT,wT+TT.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(TT){super._setMonotonicity(TT),this._baseTarget._setMonotonicity(TT)}}class Jy{constructor(TT,wT){if(this.rootPath=TT,this.getTarget=wT,"string"!==typeof TT)throw new TypeError("rootPath must be a string.");if("function"!==typeof wT)throw new TypeError("getTarget must be a function.")}}const Oy=TT=>{const wT=TT.filePos,NT=nN(TT,9),dT=new fw(NT);if(4095!==dT.readBits(12))return null;dT.skipBits(1);if(0!==dT.readBits(2))return null;const yT=dT.readBits(1),rT=dT.readBits(2)+1,xT=dT.readBits(4);if(15===xT)return null;dT.skipBits(1);const YT=dT.readBits(3);if(0===YT)throw new Error("ADTS frames with channel configuration 0 are not supported.");dT.skipBits(1),dT.skipBits(1),dT.skipBits(1),dT.skipBits(1);const GT=dT.readBits(13);dT.skipBits(11);const oT=dT.readBits(2)+1;if(1!==oT)throw new Error("ADTS frames with more than one AAC frame are not supported.");let VT=null;return 1===yT?TT.filePos-=2:VT=dT.readBits(16),{objectType:rT,samplingFrequencyIndex:xT,channelConfiguration:YT,frameLength:GT,numberOfAacFrames:oT,crcCheck:VT,startPos:wT}},Cy=57600,Zy=TT=>{const wT={},NT=TT.track;return void 0!==NT.metadata.name&&(wT.name=NT.metadata.name),wT},Iy=function(TT,wT){const NT=TT*wT;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(NT):NT},ty=TT=>{if(0===TT.samples.length)return 0;let wT=1/0,NT=-1/0;for(let dT=0;dT<TT.samples.length;dT++){const yT=TT.samples[dT];yT.timestamp<wT&&(wT=yT.timestamp),yT.timestamp+yT.duration>NT&&(NT=yT.timestamp+yT.duration)}return wT===1/0?0:NT-wT};class Qy extends ON{constructor(TT,wT){super(TT),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new py,this.auxWriter=new qy(this.auxTarget,!1),this.auxBoxWriter=new IN(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=rw(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=wT,this.formatOptions={...wT._options},this.isQuickTime=wT instanceof ur,this.isCmaf=wT instanceof Mr,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(wT instanceof Mr?1/0:1),this.auxWriter.start()}async start(){const TT=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((TT=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:TT instanceof py)),this.boxWriter=new IN(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof py&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const TT=await this.output._getInitTarget(),wT=new qy(TT,!0);wT.start(),this.initWriter=wT,this.initBoxWriter=new IN(wT)}const wT=this.output.tracks.some((TT=>TT.isVideoTrack()&&"avc"===TT.source._codec));{const TT=this.initBoxWriter??this.boxWriter;if(qT(TT),this.formatOptions.onFtyp&&TT.writer.startTrackingWrites(),TT.writeBox((TT=>{const wT=512;return TT.isQuickTime?Wd("ftyp",[hd("qt  "),dd(wT),hd("qt  ")]):TT.fragmented?TT.cmaf?Wd("ftyp",[hd("iso5"),dd(wT),hd("iso5"),hd("iso6"),hd("mp41"),hd("cmfc"),hd("dash")]):Wd("ftyp",[hd("iso5"),dd(wT),hd("iso5"),hd("iso6"),hd("mp41")]):Wd("ftyp",[hd("isom"),dd(wT),hd("isom"),TT.holdsAvc?hd("avc1"):[],hd("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:wT,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:wT,start:NT}=TT.writer.stopTrackingWrites();this.formatOptions.onFtyp(wT,NT)}this.ftypSize=TT.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const NT of this.output.tracks)if(void 0===NT.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(qT(this.writer),qT(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Sd(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const NT of this.output.tracks)NT.isVideoTrack()&&NT.metadata.decoderConfig?this.getVideoTrackData(NT,NT.metadata.primingPacket??null,{decoderConfig:NT.metadata.decoderConfig}):NT.isAudioTrack()&&NT.metadata.decoderConfig&&this.getAudioTrackData(NT,NT.metadata.primingPacket??null,{decoderConfig:NT.metadata.decoderConfig});TT()}allTracksAreKnown(){for(const TT of this.output.tracks)if(!TT.source._closed&&!this.trackDatas.some((wT=>wT.track===TT)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const TT=this.trackDatas.map((TT=>{if("video"===TT.type)return TT.info.decoderConfig.codec;if("audio"===TT.type)return TT.info.decoderConfig.codec;return{webvtt:"wvtt"}[TT.track.source._codec]}));return(TT=>{let wT=(TT.hasVideo?"video/":TT.hasAudio?"audio/":"application/")+(TT.isQuickTime?"quicktime":"mp4");TT.codecStrings.length>0&&(wT+=`; codecs="${[...new Set(TT.codecStrings)].join(", ")}"`);return wT})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((TT=>"video"===TT.type)),hasAudio:this.trackDatas.some((TT=>"audio"===TT.type)),codecStrings:TT})}getVideoTrackData(TT,wT,NT){const dT=this.trackDatas.find((wT=>wT.track===TT));if(dT)return dT;jN(NT,TT.source._codec),qT(NT),qT(NT.decoderConfig);const yT={...NT.decoderConfig};qT(void 0!==yT.codedWidth),qT(void 0!==yT.codedHeight);let rT=!1;if("avc"!==TT.source._codec||yT.description){if("hevc"===TT.source._codec&&!yT.description){if(!wT)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const TT=Cw(wT.data);if(!TT)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");yT.description=(TT=>{const wT=[];wT.push(TT.configurationVersion),wT.push((3&TT.generalProfileSpace)<<6|(1&TT.generalTierFlag)<<5|31&TT.generalProfileIdc),wT.push(TT.generalProfileCompatibilityFlags>>>24&255),wT.push(TT.generalProfileCompatibilityFlags>>>16&255),wT.push(TT.generalProfileCompatibilityFlags>>>8&255),wT.push(255&TT.generalProfileCompatibilityFlags),wT.push(...TT.generalConstraintIndicatorFlags),wT.push(255&TT.generalLevelIdc),wT.push(240|TT.minSpatialSegmentationIdc>>8&15),wT.push(255&TT.minSpatialSegmentationIdc),wT.push(252|3&TT.parallelismType),wT.push(252|3&TT.chromaFormatIdc),wT.push(248|7&TT.bitDepthLumaMinus8),wT.push(248|7&TT.bitDepthChromaMinus8),wT.push(TT.avgFrameRate>>8&255),wT.push(255&TT.avgFrameRate),wT.push((3&TT.constantFrameRate)<<6|(7&TT.numTemporalLayers)<<3|(1&TT.temporalIdNested)<<2|3&TT.lengthSizeMinusOne),wT.push(255&TT.arrays.length);for(const NT of TT.arrays){wT.push((1&NT.arrayCompleteness)<<7|63&NT.nalUnitType),wT.push(NT.nalUnits.length>>8&255),wT.push(255&NT.nalUnits.length);for(const TT of NT.nalUnits){wT.push(TT.length>>8&255),wT.push(255&TT.length);for(let NT=0;NT<TT.length;NT++)wT.push(TT[NT])}}return new Uint8Array(wT)})(TT),rT=!0}}else{if(!wT)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const TT=pw(wT.data);if(!TT)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");yT.description=(TT=>{const wT=[];wT.push(TT.configurationVersion),wT.push(TT.avcProfileIndication),wT.push(TT.profileCompatibility),wT.push(TT.avcLevelIndication),wT.push(252|3&TT.lengthSizeMinusOne),wT.push(224|31&TT.sequenceParameterSets.length);for(const NT of TT.sequenceParameterSets){const TT=NT.byteLength;wT.push(TT>>8),wT.push(255&TT);for(let dT=0;dT<TT;dT++)wT.push(NT[dT])}wT.push(TT.pictureParameterSets.length);for(const NT of TT.pictureParameterSets){const TT=NT.byteLength;wT.push(TT>>8),wT.push(255&TT);for(let dT=0;dT<TT;dT++)wT.push(NT[dT])}if((100===TT.avcProfileIndication||110===TT.avcProfileIndication||122===TT.avcProfileIndication||144===TT.avcProfileIndication)&&null!==TT.chromaFormat){qT(null!==TT.bitDepthLumaMinus8),qT(null!==TT.bitDepthChromaMinus8),qT(null!==TT.sequenceParameterSetExt),wT.push(252|3&TT.chromaFormat),wT.push(248|7&TT.bitDepthLumaMinus8),wT.push(248|7&TT.bitDepthChromaMinus8),wT.push(TT.sequenceParameterSetExt.length);for(const NT of TT.sequenceParameterSetExt){const TT=NT.byteLength;wT.push(TT>>8),wT.push(255&TT);for(let dT=0;dT<TT;dT++)wT.push(NT[dT])}}return new Uint8Array(wT)})(TT),rT=!0}const xT=((TT,wT)=>{const NT=TT<0?-1:1;let dT=0,yT=1,rT=1,xT=0,YT=TT=Math.abs(TT);for(;;){const TT=Math.floor(YT),GT=TT*rT+dT,oT=TT*xT+yT;if(oT>wT)return{num:NT*rT,den:xT};if(dT=rT,yT=xT,rT=GT,xT=oT,YT=1/(YT-TT),!isFinite(YT))break}return{num:NT*rT,den:xT}})(1/(TT.metadata.frameRate??Cy),1e6).den,YT=yT.displayAspectWidth,GT=yT.displayAspectHeight,oT=void 0===YT||void 0===GT?{num:1,den:1}:Rw({num:YT*yT.codedHeight,den:GT*yT.codedWidth}),VT="ap4h"===yT.codec||"ap4x"===yT.codec,hT={muxer:this,track:TT,type:"video",info:{width:yT.codedWidth,height:yT.codedHeight,pixelAspectRatio:oT,decoderConfig:yT,requiresAnnexBTransformation:rT,hasAlphaChannel:VT},timescale:xT,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:TT.source._nominalBitrate??TT.metadata.averageBitrate??0,maxBitrate:TT.source._nominalBitrate??TT.metadata.bitrate??0};return this.trackDatas.push(hT),this.trackDatas.sort(((TT,wT)=>TT.track.id-wT.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),hT}getAudioTrackData(TT,wT,NT){const dT=this.trackDatas.find((wT=>wT.track===TT));if(dT)return dT;qN(NT,TT.source._codec),qT(NT),qT(NT.decoderConfig);const yT={...NT.decoderConfig};let rT=!1;if("aac"===TT.source._codec&&!yT.description){if(!wT)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const TT=Oy(aN.tempFromBytes(wT.data));if(!TT)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const NT=kw[TT.samplingFrequencyIndex],dT=Xw[TT.channelConfiguration];if(void 0===NT||void 0===dT)throw new Error("Invalid ADTS frame header.");yT.description=Uw({objectType:TT.objectType,outputSampleRate:NT,outputNumberOfChannels:dT}),rT=!0}if(!wT){if("ac3"===TT.source._codec||"eac3"===TT.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===TT.source._codec)throw new Error("DTS requires a priming packet.")}const xT={muxer:this,track:TT,type:"audio",info:{numberOfChannels:NT.decoderConfig.numberOfChannels,sampleRate:NT.decoderConfig.sampleRate,decoderConfig:yT,requiresPcmTransformation:!this.isFragmented&&DN.includes(TT.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:rT,primingPacket:wT},timescale:yT.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:TT.source._nominalBitrate??TT.metadata.averageBitrate??0,maxBitrate:TT.source._nominalBitrate??TT.metadata.bitrate??0};return this.trackDatas.push(xT),this.trackDatas.sort(((TT,wT)=>TT.track.id-wT.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),xT}getSubtitleTrackData(TT,wT){const NT=this.trackDatas.find((wT=>wT.track===TT));if(NT)return NT;zN(wT),qT(wT),qT(wT.config);const dT={muxer:this,track:TT,type:"subtitle",info:{config:wT.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:TT.source._nominalBitrate??TT.metadata.averageBitrate??0,maxBitrate:TT.source._nominalBitrate??TT.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(dT),this.trackDatas.sort(((TT,wT)=>TT.track.id-wT.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),dT}async addEncodedVideoPacket(TT,wT,NT){const dT=await this.mutex.acquire();try{const dT=this.getVideoTrackData(TT,wT,NT);let yT=wT.data;if(dT.info.requiresAnnexBTransformation){const TT=[...qw(yT)].map((TT=>yT.subarray(TT.offset,TT.offset+TT.length)));if(0===TT.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");yT=aw(TT,4)}this.validateTimestamp(dT.track,wT.timestamp,"key"===wT.type);const rT=this.createSampleForTrack(dT,yT,wT.timestamp,wT.duration,wT.type);await this.registerSample(dT,rT)}finally{dT()}}async addEncodedAudioPacket(TT,wT,NT){const dT=await this.mutex.acquire();try{const dT=this.getAudioTrackData(TT,wT,NT);let yT=wT.data;if(dT.info.requiresAdtsStripping){const TT=Oy(aN.tempFromBytes(yT));if(!TT)throw new Error("Expected ADTS frame, didn\'t get one.");const wT=null===TT.crcCheck?7:9;yT=yT.subarray(wT)}this.validateTimestamp(dT.track,wT.timestamp,"key"===wT.type);let rT=wT.timestamp,xT=wT.duration;if(dT.info.requiresPcmTransformation){const TT=gN(dT.info.decoderConfig.codec).sampleSize*dT.info.numberOfChannels;if(xT=yT.byteLength/TT/dT.info.sampleRate,null!==dT.info.expectedNextPcmPacketTimestamp){const TT=rT-dT.info.expectedNextPcmPacketTimestamp;if(TT<.01)rT=dT.info.expectedNextPcmPacketTimestamp;else{const wT=await this.padWithSilence(dT,dT.info.expectedNextPcmPacketTimestamp,TT);rT=dT.info.expectedNextPcmPacketTimestamp+wT}}dT.info.expectedNextPcmPacketTimestamp=rT+xT}const YT=this.createSampleForTrack(dT,yT,rT,xT,wT.type);await this.registerSample(dT,YT)}finally{dT()}}async padWithSilence(TT,wT,NT){const dT=Iy(NT,TT.timescale);if(NT=dT/TT.timescale,dT>0){const{sampleSize:yT,silentValue:rT}=gN(TT.info.decoderConfig.codec),xT=dT*TT.info.numberOfChannels,YT=new Uint8Array(yT*xT).fill(rT),GT=this.createSampleForTrack(TT,new Uint8Array(YT.buffer),wT,NT,"key");await this.registerSample(TT,GT)}return NT}async addSubtitleCue(TT,wT,NT){const dT=await this.mutex.acquire();try{const dT=this.getSubtitleTrackData(TT,NT);this.validateTimestamp(dT.track,wT.timestamp,!0),"webvtt"===TT.source._codec&&(dT.cueQueue.push(wT),await this.processWebVTTCues(dT,wT.timestamp))}finally{dT()}}async processWebVTTCues(TT,wT){for(;TT.cueQueue.length>0;){TT.lastCueEndTimestamp??=Math.min(0,TT.cueQueue[0].timestamp);const NT=new Set([]);for(const GT of TT.cueQueue)qT(GT.timestamp<=wT),qT(TT.lastCueEndTimestamp<=GT.timestamp+GT.duration),NT.add(Math.max(GT.timestamp,TT.lastCueEndTimestamp)),NT.add(GT.timestamp+GT.duration);const dT=[...NT].sort(((TT,wT)=>TT-wT)),yT=dT[0],rT=dT[1]??yT;if(wT<rT)break;if(TT.lastCueEndTimestamp<yT){this.auxWriter.seek(0);const wT=Dy();this.auxBoxWriter.writeBox(wT);const NT=this.auxTarget._getSlice(0,this.auxWriter.getPos()),dT=this.createSampleForTrack(TT,NT,TT.lastCueEndTimestamp,yT-TT.lastCueEndTimestamp,"key");await this.registerSample(TT,dT),TT.lastCueEndTimestamp=yT}this.auxWriter.seek(0);for(let wT=0;wT<TT.cueQueue.length;wT++){const NT=TT.cueQueue[wT];if(NT.timestamp>=rT)break;CN.lastIndex=0;const dT=CN.test(NT.text),xT=NT.timestamp+NT.duration;let YT=TT.cueToSourceId.get(NT);if(void 0===YT&&rT<xT&&(YT=TT.nextSourceId++,TT.cueToSourceId.set(NT,YT)),NT.notes){const TT=uy(NT.notes);this.auxBoxWriter.writeBox(TT)}const GT=My(NT.text,dT?yT:null,NT.identifier??null,NT.settings??null,YT??null);this.auxBoxWriter.writeBox(GT),xT===rT&&TT.cueQueue.splice(wT--,1)}const xT=this.auxTarget._getSlice(0,this.auxWriter.getPos()),YT=this.createSampleForTrack(TT,xT,yT,rT-yT,"key");await this.registerSample(TT,YT),TT.lastCueEndTimestamp=rT}}createSampleForTrack(TT,wT,NT,dT,yT){return{timestamp:NT,decodeTimestamp:NT,duration:dT,data:wT,size:wT.byteLength,type:yT,timescaleUnitsToNextSample:Iy(dT,TT.timescale)}}processTimestamps(TT,wT){if(0===TT.timestampProcessingQueue.length)return;if("audio"===TT.type&&TT.info.requiresPcmTransformation){qT(!this.isFragmented),TT.startTimestampOffset??=TT.timestampProcessingQueue[0].timestamp;let wT=0;for(let NT=0;NT<TT.timestampProcessingQueue.length;NT++){const dT=TT.timestampProcessingQueue[NT];wT+=Iy(dT.duration,TT.timescale)}if(0===TT.timeToSampleTable.length)TT.timeToSampleTable.push({sampleCount:wT,sampleDelta:1});else{vT(TT.timeToSampleTable).sampleCount+=wT}return void(TT.timestampProcessingQueue.length=0)}const NT=TT.timestampProcessingQueue.map((TT=>TT.timestamp)).sort(((TT,wT)=>TT-wT));this.isFragmented?TT.startTimestampOffset??=Math.min(NT[0],0):TT.startTimestampOffset??=NT[0];for(let dT=0;dT<TT.timestampProcessingQueue.length;dT++){const wT=TT.timestampProcessingQueue[dT];wT.decodeTimestamp=NT[dT];const yT=Iy(wT.timestamp-wT.decodeTimestamp,TT.timescale),rT=Iy(wT.duration,TT.timescale);if(null!==TT.lastTimescaleUnits){qT(TT.lastSample);const NT=Iy(wT.decodeTimestamp,TT.timescale,!1),dT=Math.round(NT-TT.lastTimescaleUnits);if(qT(dT>=0),TT.lastTimescaleUnits+=dT,TT.lastSample.timescaleUnitsToNextSample=dT,!this.isFragmented){let wT=vT(TT.timeToSampleTable);if(qT(wT),1===wT.sampleCount){wT.sampleDelta=dT;const NT=TT.timeToSampleTable[TT.timeToSampleTable.length-2];NT&&NT.sampleDelta===dT&&(NT.sampleCount++,TT.timeToSampleTable.pop(),wT=NT)}else wT.sampleDelta!==dT&&(wT.sampleCount--,TT.timeToSampleTable.push(wT={sampleCount:1,sampleDelta:dT}));wT.sampleDelta===rT?wT.sampleCount++:TT.timeToSampleTable.push({sampleCount:1,sampleDelta:rT});const NT=vT(TT.compositionTimeOffsetTable);qT(NT),NT.sampleCompositionTimeOffset===yT?NT.sampleCount++:TT.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:yT})}}else TT.lastTimescaleUnits=Iy(wT.decodeTimestamp,TT.timescale,!1),this.isFragmented||(TT.timeToSampleTable.push({sampleCount:1,sampleDelta:rT}),TT.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:yT}));TT.lastSample=wT}if(TT.timestampProcessingQueue.length=0,qT(TT.lastSample),qT(null!==TT.lastTimescaleUnits),void 0!==wT&&0===TT.lastSample.timescaleUnitsToNextSample){qT("key"===wT.type);const NT=Iy(wT.timestamp,TT.timescale,!1),dT=Math.round(NT-TT.lastTimescaleUnits);TT.lastSample.timescaleUnitsToNextSample=dT}}async registerSample(TT,wT){"key"===wT.type&&this.processTimestamps(TT,wT),TT.timestampProcessingQueue.push(wT),this.isFragmented?(TT.sampleQueue.push(wT),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(TT,wT):await this.addSampleToTrack(TT,wT)}async addSampleToTrack(TT,wT){if(!this.isFragmented&&(TT.samples.push(wT),"reserve"===this.fastStart)){const wT=TT.track.metadata.maximumPacketCount;if(qT(void 0!==wT),TT.samples.length>wT)throw new Error(`Track #${TT.track.id} has already reached the maximum packet count (${wT}). Either add less packets or increase the maximum packet count.`)}let NT=!1;if(TT.currentChunk){TT.currentChunk.startTimestamp=Math.min(TT.currentChunk.startTimestamp,wT.timestamp);const dT=wT.timestamp-TT.currentChunk.startTimestamp;if(this.isFragmented){const yT=this.trackDatas.every((NT=>{if(TT===NT)return"key"===wT.type;const dT=NT.sampleQueue[0];return dT?"key"===dT.type:NT.closed}));dT>=this.minimumFragmentDuration&&yT&&wT.timestamp>this.maxWrittenTimestamp&&(NT=!0,await this.finalizeFragment())}else NT=dT>=.5}else NT=!0;NT&&(TT.currentChunk&&await this.finalizeCurrentChunk(TT),TT.currentChunk={startTimestamp:wT.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),qT(TT.currentChunk),TT.currentChunk.samples.push(wT),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,wT.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,wT.timestamp+wT.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,wT.timestamp))}async finalizeCurrentChunk(TT){if(qT(!this.isFragmented),qT(this.writer),!TT.currentChunk)return;TT.finalizedChunks.push(TT.currentChunk),this.finalizedChunks.push(TT.currentChunk);let wT=TT.currentChunk.samples.length;if("audio"===TT.type&&TT.info.requiresPcmTransformation&&(wT=TT.currentChunk.samples.reduce(((wT,NT)=>wT+Iy(NT.duration,TT.timescale)),0)),0!==TT.compactlyCodedChunkTable.length&&vT(TT.compactlyCodedChunkTable).samplesPerChunk===wT||TT.compactlyCodedChunkTable.push({firstChunk:TT.finalizedChunks.length,samplesPerChunk:wT}),"in-memory"!==this.fastStart){TT.currentChunk.offset=this.writer.getPos();for(const wT of TT.currentChunk.samples)qT(wT.data),this.writer.write(wT.data),wT.data=null;await this.writer.flush()}else TT.currentChunk.offset=0}async interleaveSamples(){let TT=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(qT(this.isFragmented),TT||this.allTracksAreKnown())TT:for(;;){let wT=null,NT=1/0;for(const yT of this.trackDatas){if(!TT&&0===yT.sampleQueue.length&&!yT.closed)break TT;yT.sampleQueue.length>0&&yT.sampleQueue[0].timestamp<NT&&(wT=yT,NT=yT.sampleQueue[0].timestamp)}if(!wT)break;const dT=wT.sampleQueue.shift();await this.addSampleToTrack(wT,dT)}}async finalizeFragment(){let TT=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(qT(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const TT=this.initBoxWriter??this.boxWriter;qT(TT),this.formatOptions.onMoov&&TT.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const wT=Ad(this);if(TT.writeBox(wT),this.formatOptions.onMoov){const{data:wT,start:NT}=TT.writer.stopTrackingWrites();this.formatOptions.onMoov(wT,NT)}if(this.isCmaf){qT(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new IN(this.writer);const TT=this.boxWriter.measureBox(Fd()),wT=this.boxWriter.measureBox(Rd(this,0));this.segmentHeaderSize=TT+wT,this.writer.seek(this.segmentHeaderSize)}}qT(this.writer),qT(this.boxWriter);const wT=this.trackDatas.filter((TT=>TT.currentChunk));if(0===wT.length)return void(TT&&await this.writer.flush());const NT=this.nextFragmentNumber++,dT=Vy(NT,wT),yT=this.writer.getPos(),rT=yT+this.boxWriter.measureBox(dT);let xT=rT+8,YT=1/0;for(let mT=0;mT<wT.length;mT++){const TT=wT[mT];qT(TT.currentChunk),qT(null!==TT.startTimestampOffset),TT.currentChunk.offset=xT,TT.currentChunk.moofOffset=yT,TT.currentChunk.trafIndex=mT,TT.currentChunk.startTimestamp-=TT.startTimestampOffset;for(const wT of TT.currentChunk.samples)xT+=wT.size,wT.timestamp-=TT.startTimestampOffset,wT.decodeTimestamp-=TT.startTimestampOffset;YT=Math.min(YT,TT.currentChunk.startTimestamp)}const GT=xT-rT,oT=GT>=2**32;if(oT)for(const mT of wT)mT.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const VT=Vy(NT,wT);if(this.boxWriter.writeBox(VT),this.formatOptions.onMoof){const{data:TT,start:wT}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(TT,wT,YT)}qT(this.writer.getPos()===rT),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const hT=Sd(oT);hT.size=GT,this.boxWriter.writeBox(hT),this.writer.seek(rT+(oT?16:8));for(const mT of wT)for(const TT of mT.currentChunk.samples)this.writer.write(TT.data),TT.data=null;if(this.formatOptions.onMdat){const{data:TT,start:wT}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(TT,wT)}for(const mT of wT)mT.finalizedChunks.push(mT.currentChunk),this.finalizedChunks.push(mT.currentChunk),mT.currentChunk=null;TT&&await this.writer.flush()}async registerSampleFastStartReserve(TT,wT){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(TT,wT)):TT.sampleQueue.push(wT)}async createFastStartReserveMdat(){qT(this.writer),qT(this.boxWriter),this.ensureOneEnabledTrack();const TT=Ad(this),wT=this.boxWriter.measureBox(TT)+this.computeSampleTableSizeUpperBound()+4096;qT(null!==this.ftypSize),this.writer.seek(this.ftypSize+wT),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Sd(!0),this.boxWriter.writeBox(this.mdat);for(const NT of this.trackDatas){for(const TT of NT.sampleQueue)await this.addSampleToTrack(NT,TT);NT.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){qT("reserve"===this.fastStart);let TT=0;for(const wT of this.trackDatas){const NT=wT.track.metadata.maximumPacketCount;qT(void 0!==NT),TT+=8*Math.ceil(2/3*NT),TT+=4*NT,TT+=8*Math.ceil(2/3*NT),TT+=12*Math.ceil(2/3*NT),TT+=4*NT,TT+=8*NT}return TT}async onTrackClose(TT){const wT=await this.mutex.acquire(),NT=this.trackDatas.find((wT=>wT.track===TT));NT&&(NT.closed=!0,"subtitle"===NT.type&&"webvtt"===TT.source._codec&&await this.processWebVTTCues(NT,1/0),this.processTimestamps(NT)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),wT()}ensureOneEnabledTrack(){for(const TT of["video","audio","subtitle"]){const wT=this.trackDatas.filter((wT=>wT.type===TT));if(0===wT.length)continue;if(!wT.some((TT=>!1!==TT.track.metadata.disposition?.default))){const TT=wT[0];TT.track.metadata.disposition={...TT.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){qT(this.isFragmented);const TT=await this.mutex.acquire();try{for(const TT of this.trackDatas)"subtitle"===TT.type&&"webvtt"===TT.track.source._codec&&await this.processWebVTTCues(TT,1/0),this.processTimestamps(TT);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{TT()}}async finalize(){const TT=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const NT of this.trackDatas)NT.closed=!0,"subtitle"===NT.type&&"webvtt"===NT.track.source._codec&&await this.processWebVTTCues(NT,1/0),this.processTimestamps(NT);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const NT of this.trackDatas){await this.finalizeCurrentChunk(NT);const TT=ty(NT);if(TT>0){let wT=0;for(const TT of NT.samples)wT+=TT.size;NT.avgBitrate=Math.round(8*wT/TT)}else NT.avgBitrate=0;let wT=0,dT=0,yT=0;for(let rT=0;rT<NT.samples.length;rT++){const TT=NT.samples[rT];for(dT+=TT.size;TT.decodeTimestamp-NT.samples[wT].decodeTimestamp>=1;)dT-=NT.samples[wT].size,wT++;yT=Math.max(yT,dT)}if(NT.maxBitrate=8*yT,null!==NT.startTimestampOffset)for(let rT=0;rT<NT.samples.length;rT++){const TT=NT.samples[rT];TT.timestamp-=NT.startTimestampOffset,TT.decodeTimestamp-=NT.startTimestampOffset}}if(qT(this.writer),qT(this.boxWriter),"in-memory"===this.fastStart){let TT;this.mdat=Sd(!1);for(let NT=0;NT<2;NT++){const wT=Ad(this),NT=this.boxWriter.measureBox(wT);TT=this.boxWriter.measureBox(this.mdat);let dT=this.writer.getPos()+NT+TT;for(const yT of this.finalizedChunks){yT.offset=dT;for(const{data:wT}of yT.samples)qT(wT),dT+=wT.byteLength,TT+=wT.byteLength}if(dT<2**32)break;TT>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const wT=Ad(this);if(this.boxWriter.writeBox(wT),this.formatOptions.onMoov){const{data:TT,start:wT}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(TT,wT)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=TT,this.boxWriter.writeBox(this.mdat);for(const NT of this.finalizedChunks)for(const TT of NT.samples)qT(TT.data),this.writer.write(TT.data),TT.data=null;if(this.formatOptions.onMdat){const{data:TT,start:wT}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(TT,wT)}}else if(this.isFragmented)if(this.isCmaf){const TT=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Fd()),this.boxWriter.writeBox(Rd(this,TT))}else{const TT=this.writer.getPos(),NT=(wT=this.trackDatas,Wd("mfra",void 0,[...wT.map(Sy),Ay()]));this.boxWriter.writeBox(NT);const dT=this.writer.getPos()-TT;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(dT)}else{qT(this.mdat);const TT=this.boxWriter.offsets.get(this.mdat);qT(void 0!==TT);const wT=this.writer.getPos()-TT;if(this.mdat.size=wT,this.mdat.largeSize=wT>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:TT,start:wT}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(TT,wT)}const NT=Ad(this);if("reserve"===this.fastStart){qT(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(NT);const TT=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:TT})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(NT);if(this.formatOptions.onMoov){const{data:TT,start:wT}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(TT,wT)}}var wT;TT()}}var Hy;!function(TT){TT[TT.EBML=440786851]="EBML",TT[TT.EBMLVersion=17030]="EBMLVersion",TT[TT.EBMLReadVersion=17143]="EBMLReadVersion",TT[TT.EBMLMaxIDLength=17138]="EBMLMaxIDLength",TT[TT.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",TT[TT.DocType=17026]="DocType",TT[TT.DocTypeVersion=17031]="DocTypeVersion",TT[TT.DocTypeReadVersion=17029]="DocTypeReadVersion",TT[TT.Void=236]="Void",TT[TT.Segment=408125543]="Segment",TT[TT.SeekHead=290298740]="SeekHead",TT[TT.Seek=19899]="Seek",TT[TT.SeekID=21419]="SeekID",TT[TT.SeekPosition=21420]="SeekPosition",TT[TT.Duration=17545]="Duration",TT[TT.Info=357149030]="Info",TT[TT.TimestampScale=2807729]="TimestampScale",TT[TT.MuxingApp=19840]="MuxingApp",TT[TT.WritingApp=22337]="WritingApp",TT[TT.Tracks=374648427]="Tracks",TT[TT.TrackEntry=174]="TrackEntry",TT[TT.TrackNumber=215]="TrackNumber",TT[TT.TrackUID=29637]="TrackUID",TT[TT.TrackType=131]="TrackType",TT[TT.FlagEnabled=185]="FlagEnabled",TT[TT.FlagDefault=136]="FlagDefault",TT[TT.FlagForced=21930]="FlagForced",TT[TT.FlagOriginal=21934]="FlagOriginal",TT[TT.FlagHearingImpaired=21931]="FlagHearingImpaired",TT[TT.FlagVisualImpaired=21932]="FlagVisualImpaired",TT[TT.FlagCommentary=21935]="FlagCommentary",TT[TT.FlagLacing=156]="FlagLacing",TT[TT.Name=21358]="Name",TT[TT.Language=2274716]="Language",TT[TT.LanguageBCP47=2274717]="LanguageBCP47",TT[TT.CodecID=134]="CodecID",TT[TT.CodecPrivate=25506]="CodecPrivate",TT[TT.CodecDelay=22186]="CodecDelay",TT[TT.SeekPreRoll=22203]="SeekPreRoll",TT[TT.DefaultDuration=2352003]="DefaultDuration",TT[TT.Video=224]="Video",TT[TT.PixelWidth=176]="PixelWidth",TT[TT.PixelHeight=186]="PixelHeight",TT[TT.DisplayWidth=21680]="DisplayWidth",TT[TT.DisplayHeight=21690]="DisplayHeight",TT[TT.DisplayUnit=21682]="DisplayUnit",TT[TT.AlphaMode=21440]="AlphaMode",TT[TT.Audio=225]="Audio",TT[TT.SamplingFrequency=181]="SamplingFrequency",TT[TT.Channels=159]="Channels",TT[TT.BitDepth=25188]="BitDepth",TT[TT.SimpleBlock=163]="SimpleBlock",TT[TT.BlockGroup=160]="BlockGroup",TT[TT.Block=161]="Block",TT[TT.BlockAdditions=30113]="BlockAdditions",TT[TT.BlockMore=166]="BlockMore",TT[TT.BlockAdditional=165]="BlockAdditional",TT[TT.BlockAddID=238]="BlockAddID",TT[TT.BlockDuration=155]="BlockDuration",TT[TT.ReferenceBlock=251]="ReferenceBlock",TT[TT.Cluster=524531317]="Cluster",TT[TT.Timestamp=231]="Timestamp",TT[TT.Cues=475249515]="Cues",TT[TT.CuePoint=187]="CuePoint",TT[TT.CueTime=179]="CueTime",TT[TT.CueTrackPositions=183]="CueTrackPositions",TT[TT.CueTrack=247]="CueTrack",TT[TT.CueClusterPosition=241]="CueClusterPosition",TT[TT.Colour=21936]="Colour",TT[TT.MatrixCoefficients=21937]="MatrixCoefficients",TT[TT.TransferCharacteristics=21946]="TransferCharacteristics",TT[TT.Primaries=21947]="Primaries",TT[TT.Range=21945]="Range",TT[TT.Projection=30320]="Projection",TT[TT.ProjectionType=30321]="ProjectionType",TT[TT.ProjectionPoseYaw=30323]="ProjectionPoseYaw",TT[TT.ProjectionPosePitch=30324]="ProjectionPosePitch",TT[TT.ProjectionPoseRoll=30325]="ProjectionPoseRoll",TT[TT.Attachments=423732329]="Attachments",TT[TT.AttachedFile=24999]="AttachedFile",TT[TT.FileDescription=18046]="FileDescription",TT[TT.FileName=18030]="FileName",TT[TT.FileMediaType=18016]="FileMediaType",TT[TT.FileData=18012]="FileData",TT[TT.FileUID=18094]="FileUID",TT[TT.Chapters=272869232]="Chapters",TT[TT.Tags=307544935]="Tags",TT[TT.Tag=29555]="Tag",TT[TT.Targets=25536]="Targets",TT[TT.TargetTypeValue=26826]="TargetTypeValue",TT[TT.TargetType=25546]="TargetType",TT[TT.TagTrackUID=25541]="TagTrackUID",TT[TT.TagEditionUID=25545]="TagEditionUID",TT[TT.TagChapterUID=25540]="TagChapterUID",TT[TT.TagAttachmentUID=25542]="TagAttachmentUID",TT[TT.SimpleTag=26568]="SimpleTag",TT[TT.TagName=17827]="TagName",TT[TT.TagLanguage=17530]="TagLanguage",TT[TT.TagString=17543]="TagString",TT[TT.TagBinary=17541]="TagBinary",TT[TT.ContentEncodings=28032]="ContentEncodings",TT[TT.ContentEncoding=25152]="ContentEncoding",TT[TT.ContentEncodingOrder=20529]="ContentEncodingOrder",TT[TT.ContentEncodingScope=20530]="ContentEncodingScope",TT[TT.ContentCompression=20532]="ContentCompression",TT[TT.ContentCompAlgo=16980]="ContentCompAlgo",TT[TT.ContentCompSettings=16981]="ContentCompSettings",TT[TT.ContentEncryption=20533]="ContentEncryption"}(Hy||(Hy={}));Hy.EBML,Hy.Segment,Hy.SeekHead,Hy.Info,Hy.Cluster,Hy.Tracks,Hy.Cues,Hy.Attachments,Hy.Chapters,Hy.Tags;const Tr=new Uint32Array(256);for(let ar=0;ar<256;ar++){let TT=ar<<24;for(let wT=0;wT<8;wT++)TT=2147483648&TT?TT<<1^79764919:TT<<1;Tr[ar]=TT>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const wr=new Uint32Array(256);for(let ar=0;ar<256;ar++){let TT=ar<<24;for(let wT=0;wT<8;wT++)TT=2147483648&TT?TT<<1^79764919:TT<<1;wr[ar]=TT>>>0&4294967295}const Nr=TT=>{let wT=4294967295;for(let NT=0;NT<TT.length;NT++){const dT=TT[NT];wT=(wT<<8^wr[wT>>>24^dT])>>>0}return wT},dr=new Uint8Array(16);{const TT=IT(dr);dr[0]=0,TT.setUint16(1,45069,!1),TT.setUint16(3,1,!1),dr[5]=193,dr[6]=0,dr[7]=0,TT.setUint16(8,1,!1),TT.setUint16(10,61440,!1),TT.setUint32(12,Nr(dr.subarray(0,12)),!1)}const yr=new Uint8Array(0);class rr{constructor(TT,wT,NT,dT){let yT=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,rT=arguments.length>5?arguments[5]:void 0,xT=arguments.length>6?arguments[6]:void 0;if(this.data=TT,this.type=wT,this.timestamp=NT,this.duration=dT,this.sequenceNumber=yT,TT===yr&&void 0===rT)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===rT&&(rT=TT.byteLength),!(TT instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==wT&&"delta"!==wT)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(NT))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(dT)||dT<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(yT))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(rT)||rT<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==xT&&("object"!==typeof xT||!xT))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==xT?.alpha&&!(xT.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==xT?.alphaByteLength&&(!Number.isInteger(xT.alphaByteLength)||xT.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=rT,this.sideData=xT??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===yr}get microsecondTimestamp(){return Math.trunc(hw*this.timestamp)}get microsecondDuration(){return Math.trunc(hw*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let TT=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:TT,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(TT,wT){if(!(TT instanceof EncodedVideoChunk||TT instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const NT=new Uint8Array(TT.byteLength);return TT.copyTo(NT),new rr(NT,TT.type,TT.timestamp/1e6,(TT.duration??0)/1e6,void 0,void 0,wT)}clone(TT){if(void 0!==TT&&("object"!==typeof TT||null===TT))throw new TypeError("options, when provided, must be an object.");if(void 0!==TT?.data&&!(TT.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==TT?.type&&"key"!==TT.type&&"delta"!==TT.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==TT?.timestamp&&!Number.isFinite(TT.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==TT?.duration&&!Number.isFinite(TT.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==TT?.sequenceNumber&&!Number.isFinite(TT.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==TT?.sideData&&("object"!==typeof TT.sideData||null===TT.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new rr(TT?.data??this.data,TT?.type??this.type,TT?.timestamp??this.timestamp,TT?.duration??this.duration,TT?.sequenceNumber??this.sequenceNumber,this.byteLength,TT?.sideData??this.sideData)}}var xr;!function(TT){TT[TT.PCM=1]="PCM",TT[TT.IEEE_FLOAT=3]="IEEE_FLOAT",TT[TT.ALAW=6]="ALAW",TT[TT.MULAW=7]="MULAW",TT[TT.EXTENSIBLE=65534]="EXTENSIBLE"}(xr||(xr={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let Yr=-1/0,Gr=-1/0,or=null;"undefined"!==typeof FinalizationRegistry&&(or=new FinalizationRegistry((TT=>{const wT=performance.now();"video"===TT.type?(wT-Yr>=1e3&&(Lw._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),Yr=wT),"undefined"!==typeof VideoFrame&&TT.data instanceof VideoFrame&&TT.data.close()):(wT-Gr>=1e3&&(Lw._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Gr=wT),"undefined"!==typeof AudioData&&TT.data instanceof AudioData&&TT.data.close())})));const Vr=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(Vr);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class hr{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(TT){}close(){if(this._closingPromise)return;const TT=this._connectedTrack;if(!TT)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===TT.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==TT.output.state&&"finalized"!==TT.output.state&&TT.output._muxer.onTrackClose(TT)})()}async _flushOrWaitForOngoingClose(TT){return this._closingPromise??=(async()=>{await this._flushAndClose(TT),this._closed=!0})()}}class mr extends hr{constructor(TT){if(super(),!AN.includes(TT))throw new TypeError(`Invalid video codec \'${TT}\'. Must be one of: ${AN.join(", ")}.`);this._codec=TT}}const Wr=(TT,wT)=>{if(TT.metadata.hasOnlyKeyPackets&&"key"!==wT.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Br extends mr{constructor(TT){super(TT)}add(TT,wT){if(!(TT instanceof rr))throw new TypeError("packet must be an EncodedPacket.");if(TT.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==wT&&(!wT||"object"!==typeof wT))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),Wr(this._connectedTrack,TT),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,TT,wT)}}class Fr extends hr{constructor(TT){if(super(),!uN.includes(TT))throw new TypeError(`Invalid audio codec \'${TT}\'. Must be one of: ${uN.join(", ")}.`);this._codec=TT}}class Rr extends hr{constructor(TT){if(super(),!fN.includes(TT))throw new TypeError(`Invalid subtitle codec \'${TT}\'. Must be one of: ${fN.join(", ")}.`);this._codec=TT}}class Sr{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((TT=>AN.includes(TT)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((TT=>uN.includes(TT)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((TT=>fN.includes(TT)))}_codecUnsupportedHint(TT){return""}_isFragmentedIsobmff(){return!1}}class Ar extends Sr{constructor(){let TT=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!TT||"object"!==typeof TT)throw new TypeError("options must be an object.");if(void 0!==TT.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(TT.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==TT.minimumFragmentDuration&&(!Fw(TT.minimumFragmentDuration)||TT.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==TT.onFtyp&&"function"!==typeof TT.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==TT.onMoov&&"function"!==typeof TT.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==TT.onMdat&&"function"!==typeof TT.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==TT.onMoof&&"function"!==typeof TT.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==TT.metadataFormat&&!["mdir","mdta","udta","auto"].includes(TT.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=TT}getSupportedTrackCounts(){const TT=2**32-1;return{video:{min:0,max:TT},audio:{min:0,max:TT},subtitle:{min:0,max:TT},total:{min:0,max:TT}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(TT){return new Qy(TT,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Dr extends Ar{constructor(TT){super(TT)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...AN,...MN,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...fN]}_codecUnsupportedHint(TT){return(new ur).getSupportedCodecs().includes(TT)?" Switching to MOV will grant support for this codec.":""}}class Mr extends Ar{constructor(TT){super(TT)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...AN,...MN,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...fN]}}class ur extends Ar{constructor(TT){super(TT)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...AN,...uN]}_codecUnsupportedHint(TT){return(new Dr).getSupportedCodecs().includes(TT)?" Switching to MP4 will grant support for this codec.":""}}const fr=["video","audio","subtitle"];class kr{constructor(TT,wT,NT,dT,yT){this.id=TT,this.output=wT,this.type=NT,this.source=dT,this.metadata=yT}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(TT){if(!(TT instanceof kr))throw new TypeError("other must be an OutputTrack.");if(this===TT)return!1;const wT=Sw(this.metadata.group),NT=Sw(TT.metadata.group);for(const dT of wT){if(this.type!==TT.type&&NT.some((TT=>dT===TT)))return!0;if(NT.some((TT=>dT._pairedGroups.has(TT))))return!0}return!1}}class Xr extends kr{constructor(TT,wT,NT,dT){super(TT,wT,"video",NT,dT)}}class Ur extends kr{constructor(TT,wT,NT,dT){super(TT,wT,"audio",NT,dT)}}class lr extends kr{constructor(TT,wT,NT,dT){super(TT,wT,"subtitle",NT,dT)}}class br{constructor(){this._pairedGroups=new Set}pairWith(TT){if(!(TT instanceof br))throw new TypeError("other must be an OutputTrackGroup.");if(this===TT)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(TT),TT._pairedGroups.add(this)}}const gr=TT=>{if(!TT||"object"!==typeof TT)throw new TypeError("metadata must be an object.");if(void 0!==TT.languageCode&&(wT=TT.languageCode,!Vw.test(wT)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var wT;if(void 0!==TT.name&&"string"!==typeof TT.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==TT.disposition&&(TT=>{if(!TT||"object"!==typeof TT)throw new TypeError("disposition must be an object.");if(void 0!==TT.default&&"boolean"!==typeof TT.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==TT.primary&&"boolean"!==typeof TT.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==TT.forced&&"boolean"!==typeof TT.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==TT.original&&"boolean"!==typeof TT.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==TT.commentary&&"boolean"!==typeof TT.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==TT.hearingImpaired&&"boolean"!==typeof TT.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==TT.visuallyImpaired&&"boolean"!==typeof TT.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(TT.disposition),void 0!==TT.maximumPacketCount&&(!Number.isInteger(TT.maximumPacketCount)||TT.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==TT.bitrate&&(!Number.isFinite(TT.bitrate)||TT.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==TT.averageBitrate&&(!Number.isFinite(TT.averageBitrate)||TT.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==TT.group&&!(TT.group instanceof br)&&(!Array.isArray(TT.group)||TT.group.some((TT=>!(TT instanceof br)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class er extends Aw{get target(){const TT="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(TT);const wT=this._getRootTarget();if(Ww(wT))throw new TypeError(TT);return wT}constructor(TT){if(super(),this.state="pending",this.defaultTrackGroup=new br,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new yw,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!TT||"object"!==typeof TT)throw new TypeError("options must be an object.");if(!(TT.format instanceof Sr))throw new TypeError("options.format must be an OutputFormat.");if(!(TT.target instanceof zy||TT.target instanceof Jy))throw new TypeError("options.target must be a Target or a PathedTarget.");if(TT.target instanceof zy&&this._rememberTarget(TT.target),void 0!==TT.initTarget&&!(TT.initTarget instanceof zy)&&"function"!==typeof TT.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==TT.onFinalize&&"function"!==typeof TT.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=TT.format,this.Nm=TT.target,this._onFinalize=TT.onFinalize??null,this._initTarget=TT.initTarget??null,this._initTarget instanceof zy&&this._rememberTarget(this._initTarget),this._muxer=TT.format._createMuxer(this)}_getTargetValidated(TT){qT(this.Nm instanceof Jy);const wT=this.Nm.getTarget(TT),NT=TT=>{if(!(TT instanceof zy))throw new TypeError("getTarget must return a Target.");return TT};return Ww(wT)?wT.then(NT):NT(wT)}async _getTarget(TT){qT(this.Nm instanceof Jy);const wT=await this._getTargetValidated(TT);return this._emit("target",{target:wT,request:TT,isRoot:TT.isRoot}),"canceled"===this.state?await wT._close():this._rememberTarget(wT),wT}_rememberTarget(TT){this._unfinalizedTargets.add(TT),TT.on("finalized",(()=>this._unfinalizedTargets.delete(TT)),{once:!0})}async _getInitTarget(){if(qT(null!==this._initTarget),this._initTarget instanceof zy)return this._initTarget;const TT=await this._initTarget();return"canceled"===this.state?await TT._close():this._rememberTarget(TT),TT}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Nm instanceof zy)return this._emit("target",{target:this.Nm,request:null,isRoot:!0}),this._rootTarget=this.Nm,this.Nm;const TT={path:this.Nm.rootPath,isRoot:!0,mimeType:this.format.mimeType},wT=this._getTargetValidated(TT),NT=wT=>("canceled"===this.state?wT._close():this._rememberTarget(wT),this._emit("target",{target:wT,request:TT,isRoot:!0}),this._rootTarget=wT,wT);return Ww(wT)?this._rootTargetPromise=wT.then(NT):NT(wT)}_getRootWriter(TT){return this._rootWriterPromise??=(async()=>{const wT=await this._getRootTarget(),NT=new qy(wT,"boolean"===typeof TT?TT:TT(wT));return NT.start(),NT})()}addVideoTrack(TT){let wT=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(TT instanceof mr))throw new TypeError("source must be a VideoSource.");if(gr(wT),void 0!==wT.rotation&&![0,90,180,270].includes(wT.rotation))throw new TypeError(`Invalid video rotation: ${wT.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==wT.flip&&"boolean"!==typeof wT.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==wT.transformationMatrix&&(!Array.isArray(wT.transformationMatrix)||9!==wT.transformationMatrix.length||!wT.transformationMatrix.every((TT=>Number.isFinite(TT)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==wT.frameRate&&(!Number.isFinite(wT.frameRate)||wT.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${wT.frameRate}. Must be a positive number.`);if(void 0!==wT.hasOnlyKeyPackets&&"boolean"!==typeof wT.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==wT.canBeTransparent&&"boolean"!==typeof wT.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==wT.decoderConfig&&jN({decoderConfig:wT.decoderConfig},TT._codec),void 0!==wT.primingPacket){if(!(wT.primingPacket instanceof rr))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===wT.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const NT={...wT};return NT.group??=this.defaultTrackGroup,this._addTrack(new Xr(this.tracks.length+1,this,TT,NT))}addAudioTrack(TT){let wT=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(TT instanceof Fr))throw new TypeError("source must be an AudioSource.");if(gr(wT),void 0!==wT.decoderConfig&&qN({decoderConfig:wT.decoderConfig},TT._codec),void 0!==wT.primingPacket){if(!(wT.primingPacket instanceof rr))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===wT.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const NT={...wT};return NT.group??=this.defaultTrackGroup,this._addTrack(new Ur(this.tracks.length+1,this,TT,NT))}addSubtitleTrack(TT){let wT=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(TT instanceof Rr))throw new TypeError("source must be a SubtitleSource.");gr(wT);const NT={...wT};return NT.group??=this.defaultTrackGroup,this._addTrack(new lr(this.tracks.length+1,this,TT,NT))}setMetadataTags(TT){if((TT=>{if(!TT||"object"!==typeof TT)throw new TypeError("tags must be an object.");if(void 0!==TT.title&&"string"!==typeof TT.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==TT.description&&"string"!==typeof TT.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==TT.artist&&"string"!==typeof TT.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==TT.album&&"string"!==typeof TT.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==TT.albumArtist&&"string"!==typeof TT.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==TT.trackNumber&&(!Number.isInteger(TT.trackNumber)||TT.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==TT.tracksTotal&&(!Number.isInteger(TT.tracksTotal)||TT.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==TT.discNumber&&(!Number.isInteger(TT.discNumber)||TT.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==TT.discsTotal&&(!Number.isInteger(TT.discsTotal)||TT.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==TT.genre&&"string"!==typeof TT.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==TT.date&&(!(TT.date instanceof Date)||Number.isNaN(TT.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==TT.beatsPerMinute&&(!Number.isInteger(TT.beatsPerMinute)||TT.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==TT.lyrics&&"string"!==typeof TT.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==TT.images){if(!Array.isArray(TT.images))throw new TypeError("tags.images, when provided, must be an array.");for(const wT of TT.images){if(!wT||"object"!==typeof wT)throw new TypeError("Each image in tags.images must be an object.");if(!(wT.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof wT.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(wT.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==TT.comment&&"string"!==typeof TT.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==TT.raw){if(!TT.raw||"object"!==typeof TT.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const wT of Object.values(TT.raw))if(null!==wT&&"string"!==typeof wT&&(!Array.isArray(wT)||!wT.every((TT=>"string"===typeof TT)))&&!(wT instanceof Uint8Array)&&!(wT instanceof Mw)&&!(wT instanceof uw)&&!Dw(wT))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(TT),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=TT}_addTrack(TT){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(TT.source._connectedTrack)throw new Error("Source is already used for a track.");const wT=this.format.getSupportedTrackCounts(),NT=this.tracks.reduce(((wT,NT)=>wT+(NT.type===TT.type?1:0)),0),dT=wT[TT.type].max;if(NT===dT)throw new Error(0===dT?`${this.format._name} does not support ${TT.type} tracks.`:`${this.format._name} does not support more than ${dT} ${TT.type} track`+(1===dT?"":"s")+".");const yT=wT.total.max;if(this.tracks.length===yT)throw new Error(`${this.format._name} does not support more than ${yT} tracks`+(1===yT?"":"s")+" in total.");if(TT.isVideoTrack()){const wT=this.format.getSupportedVideoCodecs();if(0===wT.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(TT.source._codec));if(!wT.includes(TT.source._codec))throw new Error(`Codec \'${TT.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${wT.map((TT=>`\'${TT}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(TT.source._codec))}else if(TT.isAudioTrack()){const wT=this.format.getSupportedAudioCodecs();if(0===wT.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(TT.source._codec));if(!wT.includes(TT.source._codec))throw new Error(`Codec \'${TT.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${wT.map((TT=>`\'${TT}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(TT.source._codec))}else if(TT.isSubtitleTrack()){const wT=this.format.getSupportedSubtitleCodecs();if(0===wT.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(TT.source._codec));if(!wT.includes(TT.source._codec))throw new Error(`Codec \'${TT.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${wT.map((TT=>`\'${TT}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(TT.source._codec))}return this.tracks.push(TT),TT.source._connectedTrack=TT,TT}hasEnoughTracks(){const TT=this.format.getSupportedTrackCounts();for(const NT of fr){if(this.tracks.reduce(((TT,wT)=>TT+(wT.type===NT?1:0)),0)<TT[NT].min)return!1}const wT=TT.total.min;return!(this.tracks.length<wT)}async start(){const TT=this.format.getSupportedTrackCounts();for(const NT of fr){const wT=this.tracks.reduce(((TT,wT)=>TT+(wT.type===NT?1:0)),0),dT=TT[NT].min;if(wT<dT)throw new Error(dT===TT[NT].max?`${this.format._name} requires exactly ${dT} ${NT} track${1===dT?"":"s"}.`:`${this.format._name} requires at least ${dT} ${NT} track${1===dT?"":"s"}.`)}const wT=TT.total.min;if(this.tracks.length<wT)throw new Error(wT===TT.total.max?`${this.format._name} requires exactly ${wT} track`+(1===wT?"":"s")+".":`${this.format._name} requires at least ${wT} track`+(1===wT?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Lw._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const TT=this._mutex.acquire();try{await this._muxer.start();const TT=this.tracks.map((TT=>TT.source._start()));await Promise.all(TT)}finally{(await TT)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const TT=await this._mutex.acquire();try{const TT=this.tracks.map((TT=>TT.source._flushOrWaitForOngoingClose(!0)));await Promise.all(TT),await Promise.all([...this._unfinalizedTargets].map((TT=>TT._close()))),this._unfinalizedTargets.clear()}finally{TT()}})():void("finalized"===this.state&&Lw._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Lw._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const TT=await this._mutex.acquire();try{const TT=this.tracks.map((TT=>TT.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(TT),await this._muxer.finalize(),this._rootWriterPromise){const TT=await this._rootWriterPromise;TT.finalized||(await TT.flush(),await TT.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(wT){throw this.state="canceled",wT}finally{await Promise.all([...this._unfinalizedTargets].map((TT=>TT._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),TT()}})()}}class Lr{constructor(TT,wT,NT,dT,yT){this.frameDurationS=NT,this.onFragment=yT,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=wT,this.lastTimestampUs=wT;const rT=TT=>{this.boxes.push(TT)};this.output=new er({format:new Dr({fastStart:"fragmented",minimumFragmentDuration:dT,onFtyp:rT,onMoov:rT,onMoof:rT,onMdat:TT=>{rT(TT),this.fragmentDone()}}),target:new ny}),this.source=new Br(TT),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(TT,wT){const NT=new Uint8Array(TT.byteLength);TT.copyTo(NT),this.addData(NT,TT.type,TT.timestamp,wT)}addData(TT,wT,NT,dT){const yT=new rr(TT,wT,(NT-this.firstTimestampUs)/1e6,this.frameDurationS),rT=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,NT),this.pending=this.pending.then((()=>(this.addingTimestampUs=NT,this.source.add(yT,rT?{decoderConfig:dT}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var TT;const wT=Er(this.boxes);this.boxes=[],this.onFragment({bytes:wT,endUs:null!==(TT=this.addingTimestampUs)&&void 0!==TT?TT:this.lastTimestampUs+1e6*this.frameDurationS})}}function Er(TT){const wT=new Uint8Array(TT.reduce(((TT,wT)=>TT+wT.byteLength),0));let NT=0;for(const dT of TT)wT.set(dT,NT),NT+=dT.byteLength;return wT}class ir{constructor(TT,wT,NT,dT){this.plan=TT,this.emit=NT,this.onSlotsLow=dT,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=wT}get partCount(){return this.nextIndex}addFragment(TT){let{bytes:wT,endUs:NT}=TT;this.pendingBytes>0&&this.pendingBytes+wT.byteLength>this.plan.maxBytes&&this.emitPending();let dT=0;for(;wT.byteLength-dT>this.plan.maxBytes-this.pendingBytes;){const TT=this.plan.maxBytes-this.pendingBytes;this.hold(wT.subarray(dT,dT+TT)),dT+=TT,this.emitPending()}this.hold(wT.subarray(dT)),this.completeUntilUs=NT,NT-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(TT){this.pending.push(TT),this.pendingBytes+=TT.byteLength}emitPending(){var TT;const wT=Er(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(TT=this.completeUntilUs)&&void 0!==TT?TT:this.partStartUs,this.emit({index:this.nextIndex++,bytes:wT,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class cr{constructor(TT,wT,NT,dT){let yT=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,xT=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=TT,this.partPlan=wT,this.post=NT,this.onSegmentEncoded=dT,this.journal=yT,this.onMuxFailed=xT,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new rT,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(TT){this.clock.noteArrival(TT)}recordingMs(TT){return this.clock.recordingMs(TT)}requestCut(){this.cutRequested=!0}needsKeyFrame(TT){const wT=null===this.segment?0:(TT-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||wT>=this.segmentDurationMs))&&(this.pendingCutUs=TT);const NT=this.keyFrameMissed||this.pendingCutUs===TT;return this.cutRequested=!1,this.keyFrameMissed=!1,NT}onChunk(TT,wT,NT){if(null!==wT&&void 0!==wT&&wT.decoderConfig&&(this.decoderConfig=wT.decoderConfig),null!==this.pendingCutUs&&TT.timestamp>=this.pendingCutUs){if("key"!==TT.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(TT.timestamp,NT),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const dT=this.segment;if(null===dT.journalHeader)return dT.mp4.add(TT,this.decoderConfig),TT.byteLength;const yT=new Uint8Array(TT.byteLength);return TT.copyTo(yT),dT.mp4.addData(yT,TT.type,TT.timestamp,this.decoderConfig),dT.chunkTimestampsUs.push(TT.timestamp),dT.unjournaled.push({recordingId:dT.journalHeader.recordingId,segmentId:dT.journalId,index:dT.chunkCount++,timestampUs:TT.timestamp,key:"key"===TT.type,data:yT}),performance.now()-dT.lastJournalMs>=250&&this.journalChunks(dT),TT.byteLength}openSegment(TT,wT){const NT=this.nextJournalId++,dT=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:NT,containerCodec:wT.containerCodec,codec:wT.codec,width:wT.width,height:wT.height,fps:wT.fps,decoderConfig:this.decoderConfig,firstTimestampUs:TT,epochOffsetMs:this.clock.epochOffsetMs}:null,yT=[],rT=new ir(this.partPlan,TT,(rT=>{this.postPart(NT,wT,TT,rT,null===dT?null:yT)}),(()=>{var TT;(null===(TT=this.segment)||void 0===TT?void 0:TT.journalId)===NT&&this.requestCut()})),xT=this.partPlan.keyframeIntervalMs/1e3*.9,YT=new Lr(wT.containerCodec,TT,1/wT.fps,xT,(TT=>{rT.addFragment(TT)}));return this.post({type:"videoSegmentOpened",journalId:NT}),{mp4:YT,parts:rT,format:wT,journalId:NT,journalHeader:dT,unjournaled:[],chunkTimestampsUs:yT,chunkCount:0,lastJournalMs:performance.now()}}postPart(TT,wT,NT,dT,yT){const{width:rT,height:xT,codec:YT,fps:GT}=wT,{startMs:oT}=function(TT,wT,NT,dT){const yT=TT/1e3+NT;return{startMs:yT,endMs:yT+wT/1e3+1e3/dT}}(NT,0,this.clock.epochOffsetMs,GT),{completeUntilUs:VT}=dT,hT=null===VT?oT:this.recordingMs(VT),mT=dT.bytes.buffer,WT=null===yT||null===VT?null:function(TT,wT){let NT=0,dT=TT.length;for(;NT<dT;){const yT=NT+dT>>1;TT[yT]<wT?NT=yT+1:dT=yT}return NT}(yT,VT);this.post({type:"videoPart",journalId:TT,index:dT.index,bytes:mT,meta:{startMs:oT,endMs:hT,width:rT,height:xT,codec:YT},completeUntilUs:VT,completeUntilIndex:WT},[mT])}journalChunks(TT){const wT=TT.journalHeader;null!==this.journal&&null!==wT&&0!==TT.unjournaled.length&&(wT.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...wT},TT.unjournaled),TT.unjournaled=[],TT.lastJournalMs=performance.now())}closeSegment(TT){const wT=this.segment;this.segment=null,this.pendingCutUs=null,null!==wT&&(TT&&this.onSegmentEncoded(),this.journalChunks(wT),this.finishing=this.finishing.then((async()=>{let TT=null;try{await wT.mp4.finish()}catch(NT){TT=NT}wT.parts.finish(),this.post({type:"videoSegmentClosed",journalId:wT.journalId,parts:wT.parts.partCount}),null!==TT&&(console.error("Failed to finish a session replay video segment.",TT),this.onMuxFailed(TT instanceof Error?TT.message:String(TT)))})).catch((TT=>{console.error("Failed to close a session replay video segment.",TT)})))}whenFinished(){return this.finishing}}function Kr(TT,wT){return null!==TT&&wT>=TT}class jr{constructor(TT,wT,NT,dT,yT){let rT=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=TT,this.cssSize=NT,this.post=dT,this.encoderPreference=yT,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new PT,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new lT(function(TT){const wT=XT.map((wT=>UT(TT,wT)));let NT=wT.length-1;for(;NT>0&&wT[NT].maxFps===wT[NT-1].maxFps&&wT[NT].maxMacroblocks===wT[NT-1].maxMacroblocks;)NT--;return NT}(TT)),this.limiter=new ET(TT.maxFps),this.captureFps=TT.maxFps,this.segmenter=new cr(TT.segmentDurationMs,wT,dT,(()=>{this.encoderFailures=0}),rT,(TT=>{this.stopVideo(`Muxer failed: ${TT}`)})),this.still=new WT(dT),this.stats=this.emptyStats()}handleFrame(TT,wT,NT){const dT=performance.now();try{this.stats.deliveredFrames++;const yT=TT.timestamp/1e3;if(this.segmenter.noteFrameArrival(yT),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(yT))return void this.stats.droppedForFpsCap++;if(this.still.offer(TT,this.segmenter.recordingMs(TT.timestamp)),null===NT)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(wT),this.noteCaptureFps(NT,dT),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Kr(this.rebuildDueMs,dT)||Kr(this.fpsRebuildDueMs,dT)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=Kr(this.rebuildDueMs,dT)?null:this.rebuildDueMs,this.fpsRebuildDueMs=Kr(this.fpsRebuildDueMs,dT)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,TT)}finally{TT.close();const wT=performance.now()-dT;this.stats.workerBusyMs+=wT,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,wT),this.maybePostStats(dT)}}resize(TT){0!==TT.width&&0!==TT.height&&(this.cssSize=TT,this.scheduleRebuildIfSizeChanged())}updateHealth(TT,wT){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const NT=this.quality.getLevelIndex(),dT=this.levelLimits().maxMacroblocks,yT=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:TT,pingMs:wT});if(this.backpressureDropsSinceHealth=0,yT){const{maxFps:TT,maxMacroblocks:wT}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:TT,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(TT),this.quality.getLevelIndex()<NT?this.rebuildDueMs=performance.now()+2e3:(null===this.active||wT!==dT||TT<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(TT){return this.hidden=TT,TT?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(TT){this.suspended=!0;const wT=this.operations.then(TT).catch((TT=>{console.error("Session replay encoder operation failed.",TT)})).finally((()=>{this.operations===wT&&(this.suspended=!1)}));return this.operations=wT,wT}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var TT;null===(TT=this.active)||void 0===TT||TT.encoder.close(),this.active=null}async drainAndCloseSegment(){const TT=this.active;null===TT||await async function(TT,wT){let NT;const dT=new Promise((TT=>{NT=setTimeout((()=>{TT(!1)}),wT)}));try{return await Promise.race([TT.then((()=>!0)),dT])}finally{clearTimeout(NT)}}(TT.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(TT,"flush timed out")}encode(TT,wT){const NT=this.segmenter.needsKeyFrame(wT.timestamp)||wT.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;NT&&(this.lastKeyframeUs=wT.timestamp);const dT=this.scaleToEncoder(TT,wT);try{TT.encoder.encode(dT,{keyFrame:NT})}catch(yT){return void(yT instanceof DOMException&&("InvalidStateError"===yT.name||"EncodingError"===yT.name)?this.failEncoder(TT,yT.message):++this.refusedFrames>=30?this.failEncoder(TT,`refused 30 frames in a row: ${String(yT)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",yT))}finally{dT!==wT&&dT.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(TT,wT){let NT=wT;if(!this.scalerFailed)try{NT=this.scaler.scale(wT,TT.size)}catch(dT){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",dT)}return NT.displayWidth===TT.size.width&&NT.displayHeight===TT.size.height||(TT.sentMismatchedFrame=!0),NT}onEncoderOutput(TT,wT,NT){const dT=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(TT,wT,{containerCodec:NT.candidate.containerCodec,codec:NT.candidate.config.codec,width:NT.size.width,height:NT.size.height,fps:NT.fps}),this.stats.workerBusyMs+=performance.now()-dT}noteBackingSize(TT){null!==this.backingSize&&bT(this.backingSize,TT)||(this.backingSize=TT,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(TT,wT){this.captureFps=TT,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=wT+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(TT){return!bT(TT.size,this.targetSize())||TT.maxMacroblocks!==this.levelLimits().maxMacroblocks||TT.fps!==this.encodeFps()}targetSize(){var TT;return function(TT,wT,NT){const dT=wT.width*wT.height<TT.width*TT.height?wT:TT;let yT=gT(Math.max(dT.width,64)),rT=gT(Math.max(dT.height,64));if(eT({width:yT,height:rT})>NT){const TT=yT,wT=rT;for(yT=gT(yT*Math.sqrt(16*NT*16/(yT*rT))),rT=gT(yT*wT/TT);eT({width:yT,height:rT})>NT;)yT-=2,rT=gT(yT*wT/TT)}return{width:yT,height:rT}}(this.cssSize,null!==(TT=this.backingSize)&&void 0!==TT?TT:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||bT(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const TT=performance.now(),wT=this.encodeFps(),NT=this.targetSize(),{maxMacroblocks:dT}=this.levelLimits(),yT=dT/this.config.maxMacroblocks,rT=function(TT){const wT={width:TT.width,height:TT.height,bitrate:TT.bitrate,framerate:TT.maxFps},NT=[],dT=[TT.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],yT=TT.preferQualityLatency?jT:KT;for(const rT of dT)for(const TT of iT)for(const dT of cT)for(const xT of yT)NT.push({config:{...wT,codec:TT,hardwareAcceleration:rT,bitrateMode:dT,latencyMode:xT,avc:{format:"avc"}},containerCodec:"avc"});return NT.push({config:{...wT,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),NT}({...NT,bitrate:Math.round(LT(this.config,NT,yT)*wT/this.config.maxFps),maxFps:wT,...this.encoderPreference});let xT=null,YT=0;for(let hT=this.firstViableCandidate;hT<rT.length&&null===xT;hT++){const TT=await VideoEncoder.isConfigSupported(rT[hT].config).catch((TT=>(console.warn("VideoEncoder.isConfigSupported threw.",rT[hT].config,TT),null)));null!==TT&&void 0!==TT&&TT.supported&&(xT=rT[hT],YT=hT,this.firstViableCandidate=hT)}if(null===xT)return void this.markUnavailable(`No supported encoder config at ${NT.width}x${NT.height}`);const GT=new VideoEncoder({output:(TT,wT)=>{this.onEncoderOutput(TT,wT,oT)},error:TT=>{this.failEncoder(oT,TT.message)}}),oT={encoder:GT,candidates:rT,candidateIndex:YT,candidate:xT,size:NT,fps:wT,maxMacroblocks:dT,sentMismatchedFrame:!1};this.active=oT,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=Kr(this.rebuildDueMs,TT)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{GT.configure(xT.config)}catch(VT){return void this.failEncoder(oT,VT instanceof Error?VT.message:String(VT))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return UT(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(TT,wT){console.error("Session replay encoder failed.",TT.candidate.config,wT),this.active===TT&&(this.active=null,"closed"!==TT.encoder.state&&TT.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(TT,wT,NT){var dT;let yT=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const rT=null===(dT=TT[wT])||void 0===dT?void 0:dT.config.hardwareAcceleration;if(!("prefer-hardware"===rT&&NT||"no-preference"!==rT&&yT))return wT+1;for(let xT=wT+1;xT<TT.length;xT++)if(TT[xT].config.hardwareAcceleration!==rT)return xT;return TT.length}(TT.candidates,TT.candidateIndex,TT.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${wT}`))}stopVideo(TT){if(this.unavailable)return;const wT=this.active;this.active=null,null!==wT&&"closed"!==wT.encoder.state&&wT.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(TT)}markUnavailable(TT){console.warn(`Session replay video stopped: ${TT}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:TT})}))}maybePostStats(TT){var wT,NT,dT,yT;const rT=TT-this.statsWindowStartMs;if(rT<5e3)return;const xT=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:rT,qualityLevel:this.quality.getLevelIndex(),codec:null!==(wT=null===xT||void 0===xT?void 0:xT.candidate.config.codec)&&void 0!==wT?wT:null,hardwareAcceleration:null!==(NT=null===xT||void 0===xT?void 0:xT.candidate.config.hardwareAcceleration)&&void 0!==NT?NT:null,encodeWidth:null!==(dT=null===xT||void 0===xT?void 0:xT.size.width)&&void 0!==dT?dT:0,encodeHeight:null!==(yT=null===xT||void 0===xT?void 0:xT.size.height)&&void 0!==yT?yT:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=TT}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Pr=null,qr=null,zr=0;function sr(TT){let wT=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(TT,{transfer:wT})}self.onmessage=TT=>{const wT=TT.data;if("stillsInit"!==wT.type)if(null===qr)switch(wT.type){case"init":Pr=new jr(wT.videoConfig,wT.partPlan,wT.cssSize,sr,wT.encoderPreference,wT.journalRecordingId&&fT.supported?{recordingId:wT.journalRecordingId,journal:new fT}:null);break;case"frame":if(null===Pr){console.warn("Session replay video worker got a frame before its pipeline started"),wT.image.close();break}!function(TT,wT,NT,dT,yT){if(wT instanceof VideoFrame)return void TT.handleFrame(wT,dT,yT);let rT;try{rT=new VideoFrame(wT,{timestamp:NT})}catch(xT){return 0===zr++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",xT),void(30===zr&&TT.stopVideo(`Bitmap frames keep failing: ${xT instanceof Error?xT.message:String(xT)}`))}finally{wT.close()}zr=0,TT.handleFrame(rT,dT,yT)}(Pr,wT.image,wT.timestampUs,wT.IN,wT.captureFps);break;case"resize":Pr.resize(wT.cssSize);break;case"health":Pr.updateHealth(wT.gameFps,wT.pingMs);break;case"hidden":Pr.setHidden(wT.hidden);break;case"flush":Pr.flushSegment();break;case"cut":Pr.cutAtNextFrame();break;case"gameJoined":Pr.gameJoined()}else!function(TT,wT){switch(wT.type){case"frame":wT.image instanceof ImageBitmap?TT.handleFrame(wT.image,wT.timestampUs,wT.captureFps):wT.image.close();break;case"hidden":TT.setHidden(wT.hidden);break;case"flush":case"cut":case"gameJoined":TT.flush()}}(qr,wT);else qr=new FT(wT.plan,sr)}})();', "Worker", void 0, NT.p + "sessionReplayVideo.worker.e42dabd6.worker.js")
    }

    function Vw(TT) {
      return Math.max(2, 2 * Math.floor(TT / 2))
    }

    function hw(TT) {
      return Math.ceil(TT.width / 16) * Math.ceil(TT.height / 16)
    }
    class mw {
      constructor(TT) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / TT
      }
      setMaxFps(TT) {
        const wT = 1e3 / TT;
        this.nextDueMs += wT - this.intervalMs, this.intervalMs = wT
      }
      shouldKeep(TT) {
        return !(TT < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = TT - this.nextDueMs > this.intervalMs ? TT + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Ww {
      constructor(TT, wT, NT) {
        this.budgetMsPerSecond = TT, this.minFps = wT, this.smoothedCostMs = NT
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(TT) {
        const wT = this.paused ? .5 : .05;
        this.smoothedCostMs += (TT - this.smoothedCostMs) * wT
      }
      maxFps(TT) {
        return this.paused ? .1 : Math.min(TT, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class Bw {
      static isSupported() {
        const TT = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== TT && "requestFrame" in TT.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(TT, wT, NT) {
        this.onFrame = wT, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = TT.captureStream(0);
        const dT = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in dT ? dT : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(NT), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const TT of this.stream.getTracks()) TT.stop();
        this.video.srcObject = null
      }
    }
    class Fw {
      constructor(TT, wT, NT, dT, yT) {
        this.worker = TT, this.grab = dT, this.events = yT, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = NT.msPerSecond, this.frameCostFloorMs = NT.frameCostFloorMs, this.budget = new Ww(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = wT, this.captureFps = this.budgetedFps(), this.frameLimiter = new mw(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(TT) {
        if (this.stop(), this.render = TT, "stream" === this.grab.path) {
          const wT = new Bw(TT.canvas, (TT => {
            this.onStreamFrame(TT)
          }), (TT => {
            this.stream === wT && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${TT instanceof Error?TT.message:String(TT)}`))
          }));
          this.stream = wT
        }
      }
      stop() {
        var TT;
        this.render = null, this.pendingGrab = null, null === (TT = this.stream) || void 0 === TT || TT.close(), this.stream = null
      }
      setMaxFps(TT) {
        this.wantedFps = TT, this.applyFps()
      }
      onAfterRender() {
        const TT = performance.timeOrigin + performance.now(),
          wT = this.render;
        if (null === wT) return;
        const NT = performance.now();
        if (null !== this.pendingGrab) {
          if (NT - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(TT)) return;
        const dT = {
          startMs: NT,
          timestampUs: Math.round(1e3 * TT),
          IN: {
            width: wT.canvas.width,
            height: wT.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, dT) : "bitmap" === this.grab.path ? this.grabBitmap(wT.canvas, dT) : this.grabVideoFrame(wT.canvas, dT)
      }
      requestStreamFrame(TT, wT) {
        this.pendingGrab = wT;
        try {
          TT.request()
        } catch (NT) {
          return this.pendingGrab = null, void this.grabFailed(NT)
        }
        wT.syncMs = performance.now() - wT.startMs
      }
      grabVideoFrame(TT, wT) {
        let NT;
        try {
          NT = new VideoFrame(TT, {
            timestamp: wT.timestampUs
          })
        } catch (dT) {
          return void this.grabFailed(dT)
        }
        this.deliver(NT, wT), this.recordCost(Math.max(2 * (performance.now() - wT.startMs), this.frameCostFloorMs))
      }
      grabBitmap(TT, wT) {
        const NT = this.grab.cssSize(),
          dT = function(TT, wT, NT) {
            const dT = wT.width * wT.height < TT.width * TT.height ? wT : TT;
            let yT = Vw(Math.max(dT.width, 64)),
              rT = Vw(Math.max(dT.height, 64));
            if (hw({
                width: yT,
                height: rT
              }) > NT) {
              const TT = yT,
                wT = rT;
              for (yT = Vw(yT * Math.sqrt(16 * NT * 16 / (yT * rT))), rT = Vw(yT * wT / TT); hw({
                  width: yT,
                  height: rT
                }) > NT;) yT -= 2, rT = Vw(yT * wT / TT)
            }
            return {
              width: yT,
              height: rT
            }
          }(0 === NT.width ? wT.IN : NT, wT.IN, this.grab.maxMacroblocks);
        this.pendingGrab = wT, createImageBitmap(TT, {
          resizeWidth: dT.width,
          resizeHeight: dT.height,
          resizeQuality: "low"
        }).then((TT => {
          this.pendingGrab === wT ? (this.pendingGrab = null, this.deliverMeasured(TT, wT)) : TT.close()
        }), (TT => {
          this.pendingGrab === wT && (this.pendingGrab = null, this.grabFailed(TT))
        })), wT.syncMs = performance.now() - wT.startMs
      }
      onStreamFrame(TT) {
        const wT = this.pendingGrab;
        if (null === wT) return;
        this.pendingGrab = null;
        const NT = performance.now();
        let dT;
        try {
          dT = new VideoFrame(TT, {
            timestamp: wT.timestampUs
          })
        } catch (yT) {
          return void this.grabFailed(yT)
        }
        wT.syncMs += performance.now() - NT, this.deliverMeasured(dT, wT)
      }
      deliverMeasured(TT, wT) {
        const NT = performance.now();
        this.deliver(TT, wT), this.recordCost(Math.max(wT.syncMs + performance.now() - NT, this.frameCostFloorMs))
      }
      deliver(TT, wT) {
        const NT = {
          type: "frame",
          image: TT,
          timestampUs: wT.timestampUs,
          IN: wT.IN,
          captureFps: wT.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(NT, [TT])
        } catch (dT) {
          return TT.close(), void this.grabFailed(dT)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(TT) {
        this.budget.record(TT), this.applyFps()
      }
      grabFailed(TT) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", TT);
        !(TT instanceof DOMException && "InvalidStateError" === TT.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${TT instanceof Error?TT.message:String(TT)}`))
      }
      applyFps() {
        const TT = this.budgetedFps();
        if (TT === this.captureFps) return;
        this.captureFps = TT, this.frameLimiter.setMaxFps(TT);
        const wT = this.budgetMsPerSecond > 0 && this.budget.paused;
        wT !== this.paused && (this.paused = wT, this.events.pausedChanged(wT, this.budget.averageCostMs), wT && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var Rw = NT(1553);
    class Sw {
      constructor(TT) {
        this.events = TT, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var TT;
        const wT = (0, Rw.$)().gameRender();
        if (null === wT || wT.canvas === this.canvas) return wT;
        const NT = null !== this.canvas;
        return this.canvas = wT.canvas, this.observe(wT.canvas, null !== (TT = wT.contextEvents) && void 0 !== TT ? TT : wT.canvas), NT ? this.events.onCanvasSwapped(wT) : this.events.onFirstCanvas(wT), wT
      }
      stop() {
        var TT, wT;
        null === (TT = this.resizeObserver) || void 0 === TT || TT.disconnect(), null === (wT = this.listeners) || void 0 === wT || wT.abort()
      }
      observe(TT, wT) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: NT
        } = this.listeners;
        wT.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: NT
        }), wT.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: NT
        });
        const dT = TT.getBoundingClientRect();
        this.size = {
          width: Math.round(dT.width),
          height: Math.round(dT.height)
        }, this.resizeObserver = new ResizeObserver((TT => {
          const wT = TT[TT.length - 1].contentRect,
            NT = {
              width: Math.round(wT.width),
              height: Math.round(wT.height)
            };
          0 !== NT.width && 0 !== NT.height && (this.size = NT, this.events.onResized(NT))
        })), this.resizeObserver.observe(TT)
      }
    }
    const Aw = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Dw = 12e4;
    class Mw extends Error {
      constructor(TT, wT) {
        super(wT), this.reason = TT
      }
    }
    class uw {
      constructor(TT, wT, NT, dT, yT) {
        this.access = TT, this.uploadToken = wT, this.transport = NT, this.callbacks = dT, this.options = yT, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(TT) {
        return this.segments.has(TT)
      }
      open(TT, wT) {
        this.segments.set(TT, {
          journalId: TT,
          sequence: wT,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(TT, wT) {
        const NT = this.segments.get(TT);
        if (void 0 !== NT) {
          NT.parts.push(wT), NT.bytes += wT.bytes.byteLength, !NT.cut && null === NT.totalParts && NT.bytes > this.options.maxHeldBytes / 2 && (NT.cut = !0, this.callbacks.cut());
          for (const TT of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(TT, "byteCap"), this.downUntilMs = this.options.nowMs() + Dw
          }
          this.pump()
        }
      }
      close(TT, wT) {
        const NT = this.segments.get(TT);
        void 0 !== NT && (NT.totalParts = wT, this.pump())
      }
      forget(TT) {
        this.segments.delete(TT)
      }
      releaseAll() {
        for (const TT of this.segments.values()) TT.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: TT.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let TT = 0;
        for (const wT of this.segments.values()) TT += wT.bytes;
        return TT
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let wT = this.nextWork(); null !== wT; wT = this.nextWork()) try {
            await this.advance(wT)
          } catch (TT) {
            const NT = TT instanceof Mw ? TT.reason : "unreachable",
              dT = "unreachable" === NT || "refused" === NT;
            console.warn(`Session replay part joiner failed on video segment ${wT.sequence}; uploading ${dT?"every held segment":"it"} straight to storage.`, TT), "unreachable" === NT && (this.downUntilMs = this.options.nowMs() + Dw);
            for (const yT of dT ? [...this.segments.values()] : [wT]) this.handBack(yT, NT)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const TT of this.segments.values())
          if (TT.sentParts < TT.parts.length || TT.totalParts === TT.parts.length) return TT;
        return null
      }
      async advance(TT) {
        if (TT.sentParts < TT.parts.length) return this.expectHeld(await this.sendPart(TT, TT.parts[TT.sentParts])), void TT.sentParts++;
        for (let wT = 0; this.owns(TT.journalId); wT++) {
          const NT = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: TT.sequence,
            parts: TT.parts.length
          })));
          if (!this.owns(TT.journalId)) return;
          if ("stored" === NT.outcome && NT.stored.parts === TT.parts.length) return this.segments.delete(TT.journalId), void this.callbacks.stored(TT.journalId, TT.sequence, NT.stored);
          if ("missing" !== NT.outcome || wT >= 2) throw this.failure(NT);
          for (const wT of NT.parts) {
            if (!this.owns(TT.journalId)) return;
            const NT = TT.parts[wT];
            if (void 0 === NT) throw new Mw("missing", `the joiner asked for part ${wT} of ${TT.parts.length}`);
            this.expectHeld(await this.sendPart(TT, NT))
          }
        }
      }
      sendPart(TT, wT) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: TT.sequence,
          index: wT.index,
          meta: {
            ...wT.meta,
            startMs: Math.round(wT.meta.startMs),
            endMs: Math.round(wT.meta.endMs)
          },
          completeUntilUs: wT.completeUntilUs
        }, wT.bytes)))
      }
      expectHeld(TT) {
        if ("buffered" !== TT.outcome) throw this.failure(TT)
      }
      failure(TT) {
        if ("refused" === TT.outcome) return this.refused = !0, new Mw("refused", `refused: ${TT.reason}`);
        const wT = "stored" === TT.outcome ? "shortStored" : "missing" === TT.outcome ? "missing" : "closed";
        return new Mw(wT, `answered ${TT.outcome}`)
      }
      async request(TT) {
        for (let NT = 1;; NT++) {
          try {
            return await TT()
          } catch (wT) {
            if (NT >= 3) throw wT
          }
          await this.options.wait(1e3 * 2 ** (NT - 1))
        }
      }
      handBack(TT, wT) {
        this.segments.delete(TT.journalId) && (this.stats.handBacks[wT]++, this.callbacks.handBack(TT.journalId, TT.sequence, TT.parts, TT.totalParts))
      }
    }
    const fw = ET.e;
    class kw {
      constructor(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = TT, this.uploadToken = wT, this.nextTelemetrySequence = NT, this.queuedDomAfter = dT, this.nowMs = yT, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(TT, wT, NT, dT, yT) {
        const rT = this.segment(TT, wT, NT, dT);
        if (void 0 === yT) return void this.request(rT, 0);
        const xT = yT.then((() => {
          this.stopped || this.segments.get(Uw(TT, wT)) !== rT || rT.requested || this.request(rT, 0), this.videoDue === xT && (this.videoDue = null)
        }));
        this.videoDue = xT
      }
      async takeDom(TT) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, TT);
        const wT = this.dom;
        if ((null === wT || void 0 === wT ? void 0 : wT.sequence) !== TT) return;
        this.dom = null;
        const NT = await wT.upload;
        return void 0 !== NT && Xw(NT, this.nowMs()) ? NT.upload : void 0
      }
      async get(TT, wT, NT, dT, yT) {
        const rT = this.segment(TT, wT, NT, yT),
          xT = rT.requests.find((TT => dT >= TT.first && dT < TT.end));
        if (void 0 === this.valid(rT, dT) && void 0 !== xT) {
          const TT = await xT.answer.catch((() => null));
          if (null !== TT && "rejected" in TT) return TT
        }
        let YT = this.valid(rT, dT);
        if (void 0 === YT) {
          const TT = await this.request(rT, dT).answer;
          if ("rejected" in TT) return TT;
          YT = TT[0]
        }
        return YT
      }
      takeTelemetry(TT) {
        const wT = this.telemetry;
        if ((null === wT || void 0 === wT ? void 0 : wT.sequence) === TT) return this.telemetry = null, Xw(wT.held, this.nowMs()) ? wT.held.target : void 0
      }
      peek(TT, wT, NT) {
        const dT = this.segments.get(Uw(TT, wT));
        return void 0 === dT ? void 0 : this.valid(dT, NT)
      }
      expire(TT, wT, NT) {
        const dT = this.segments.get(Uw(TT, wT)),
          yT = null === dT || void 0 === dT ? void 0 : dT.held.get(NT);
        if (void 0 !== dT && void 0 !== yT)
          for (const [rT, xT] of dT.held) xT.expiresAtMs <= yT.expiresAtMs && dT.held.delete(rT)
      }
      stop() {
        this.stopped = !0
      }
      forget(TT, wT) {
        this.segments.delete(Uw(TT, wT))
      }
      segment(TT, wT, NT, dT) {
        const yT = Uw(TT, wT);
        let rT = this.segments.get(yT);
        return void 0 === rT && (rT = {
          kind: TT,
          sequence: wT,
          contentType: NT,
          slots: dT,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(yT, rT)), rT
      }
      valid(TT, wT) {
        const NT = TT.held.get(wT);
        return void 0 !== NT && Xw(NT, this.nowMs()) ? NT.target : void 0
      }
      telemetryToAskFor() {
        const TT = this.nextTelemetrySequence(),
          wT = this.telemetry;
        return this.telemetryAsked === TT || null !== wT && wT.sequence === TT && Xw(wT.held, this.nowMs()) ? null : TT
      }
      domToAskFor() {
        var TT;
        const wT = this.queuedDomAfter(this.domTaken);
        return null === wT || wT.sequence === (null === (TT = this.dom) || void 0 === TT ? void 0 : TT.sequence) ? null : wT
      }
      request(TT, wT) {
        const NT = wT < TT.slots.count ? TT.slots.count : wT + 1,
          dT = this.nowMs();
        TT.requested = !0;
        const yT = "video" === TT.kind ? this.telemetryToAskFor() : null;
        null !== yT && (this.telemetryAsked = yT);
        const rT = "video" === TT.kind ? this.domToAskFor() : null,
          xT = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: TT.kind,
            sequence: TT.sequence,
            contentType: TT.contentType,
            parts: {
              first: wT,
              count: NT - wT,
              maxBytes: TT.slots.maxBytes
            },
            ...null === yT ? {} : {
              nextTelemetry: {
                sequence: yT,
                maxBytes: fw
              }
            },
            ...null === rT ? {} : {
              dom: rT
            }
          });
        if (null !== rT) {
          const TT = xT.then((TT => {
            if ("rejected" in TT || void 0 === TT.domUpload) return;
            const {
              expiresInSecs: wT,
              ...NT
            } = TT.domUpload;
            return {
              upload: NT,
              expiresAtMs: dT + 1e3 * wT
            }
          }), (() => {
            var TT;
            (null === (TT = this.dom) || void 0 === TT ? void 0 : TT.sequence) === rT.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: rT.sequence,
            upload: TT
          }
        }
        const YT = xT.then((NT => {
            var rT, xT;
            if ("rejected" in NT) return NT;
            const YT = dT + 1e3 * NT.expiresInSecs;
            NT.targets.forEach(((NT, dT) => {
              TT.held.set(wT + dT, {
                target: NT,
                expiresAtMs: YT
              })
            }));
            return null !== yT && yT >= this.nextTelemetrySequence() && (null !== (rT = null === (xT = this.telemetry) || void 0 === xT ? void 0 : xT.sequence) && void 0 !== rT ? rT : -1) <= yT && void 0 !== NT.telemetryTarget && (this.telemetry = {
              sequence: yT,
              held: {
                target: NT.telemetryTarget,
                expiresAtMs: YT
              }
            }), NT.targets
          })),
          GT = {
            first: wT,
            end: NT,
            answer: YT
          };
        TT.requests.push(GT);
        const oT = () => {
          TT.requests.splice(TT.requests.indexOf(GT), 1), null !== yT && this.telemetryAsked === yT && (this.telemetryAsked = null)
        };
        return YT.then(oT, oT), GT
      }
    }

    function Xw(TT, wT) {
      return TT.expiresAtMs - 6e4 > wT
    }

    function Uw(TT, wT) {
      return `${TT}:${wT}`
    }
    const lw = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function bw(TT) {
      return new Promise((wT => {
        const NT = () => {
            clearTimeout(dT), window.removeEventListener("online", NT), wT()
          },
          dT = setTimeout(NT, TT);
        window.addEventListener("online", NT)
      }))
    }
    const gw = ["video", "dom"],
      ew = "video",
      Lw = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Ew = "an earlier part of its segment was dropped",
      iw = new Set([403, 408, 409, 429]),
      Kw = new Set(["RequestTimeout", "IncompleteBody"]);
    class jw {
      constructor(TT, wT, NT, dT) {
        this.transport = TT, this.uploadToken = wT, this.options = NT, this.callbacks = dT, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new kw(TT, wT, (() => {
          var TT;
          return null !== (TT = this.nextSequence.get("telemetry")) && void 0 !== TT ? TT : 0
        }), (TT => {
          const wT = this.queue.find((wT => "dom" === wT.kind && wT.sequence > TT));
          return void 0 === wT ? null : {
            sequence: wT.sequence,
            byteLength: wT.bytes.byteLength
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
        return this.queue.map((TT => {
          let {
            kind: wT,
            sequence: NT,
            meta: dT
          } = TT;
          return {
            kind: wT,
            sequence: NT,
            meta: dT
          }
        }))
      }
      openSegment(TT, wT, NT, dT) {
        const yT = this.takeSequence(TT);
        return this.prefetchTargets(TT, yT, wT, NT, dT), yT
      }
      prefetchTargets(TT, wT, NT, dT, yT) {
        this.stopped || this.targets.prefetch(TT, wT, NT, dT, yT)
      }
      peekTarget(TT, wT, NT) {
        return this.targets.peek(TT, wT, NT)
      }
      closeSegment(TT, wT) {
        this.targets.forget(TT, wT), TT === ew && this.brokenSegments.delete(wT)
      }
      enqueue(TT) {
        var wT, NT, dT;
        const yT = null !== (wT = null !== (NT = null === (dT = TT.part) || void 0 === dT ? void 0 : dT.sequence) && void 0 !== NT ? NT : TT.sequence) && void 0 !== wT ? wT : null;
        if (this.stopped) return this.callbacks.onDropped(TT, "uploader stopped", yT), null;
        if (null !== yT && TT.kind === ew && this.brokenSegments.has(yT)) return this.callbacks.onDropped(TT, Ew, yT), null;
        "still" === TT.kind && this.removeQueued(TT.kind);
        const rT = {
            ...TT,
            sequence: null !== yT && void 0 !== yT ? yT : this.takeSequence(TT.kind)
          },
          xT = this.queue.findIndex(((wT, NT) => (NT > 0 || !this.uploadInFlight) && Lw[wT.kind] > Lw[TT.kind]));
        return this.queue.splice(-1 === xT ? this.queue.length : xT, 0, rT), this.queuedBytes += TT.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(rT) ? rT.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const TT of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= TT.bytes.byteLength, this.callbacks.onDropped(TT, "uploader stopped", TT.sequence)
      }
      takeSequence(TT) {
        var wT;
        const NT = null !== (wT = this.nextSequence.get(TT)) && void 0 !== wT ? wT : 0;
        return this.nextSequence.set(TT, NT + 1), NT
      }
      removeQueued(TT) {
        for (let wT = this.queue.length - 1; wT >= (this.uploadInFlight ? 1 : 0); wT--)
          if (this.queue[wT].kind === TT) {
            const [TT] = this.queue.splice(wT, 1);
            this.queuedBytes -= TT.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const TT of gw)
          for (const wT of [!1, !0])
            for (let NT = this.uploadInFlight ? 1 : 0; NT < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const dT = this.queue[NT];
              if (dT.kind !== TT || !0 === dT.dropLast && !wT) {
                NT++;
                continue
              }
              const [yT] = this.queue.splice(NT, 1);
              this.queuedBytes -= yT.bytes.byteLength, this.callbacks.onDropped(yT, "backlog over cap", yT.sequence), this.segmentBroken(yT)
            }
      }
      segmentBroken(TT) {
        if (void 0 !== TT.part && TT.kind === ew) {
          this.brokenSegments.add(TT.sequence);
          for (let wT = this.queue.length - 1; wT >= (this.uploadInFlight ? 1 : 0); wT--) {
            const NT = this.queue[wT];
            NT.kind === ew && void 0 !== NT.part && NT.sequence === TT.sequence && (this.queue.splice(wT, 1), this.queuedBytes -= NT.bytes.byteLength, this.callbacks.onDropped(NT, Ew, NT.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const TT = this.queue[0];
            this.uploadInFlight = !0;
            const wT = await this.upload(TT);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= TT.bytes.byteLength, "uploaded" !== wT.type ? (this.callbacks.onDropped(TT, wT.reason, TT.sequence), this.segmentBroken(TT), "refused" !== wT.type || this.stopped || "telemetry" !== TT.kind || (console.warn(`Session replay uploads refused (${wT.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(wT.reason))) : this.callbacks.onUploaded(TT, TT.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(TT) {
        let wT = null,
          NT = 0;
        for (let yT = 1;; yT++) {
          try {
            if (null === wT) {
              const NT = await this.requestTarget(TT);
              if ("rejected" in NT) {
                if (!NT.retryable) return {
                  type: "refused",
                  reason: NT.reason
                };
                throw new Error(`rejected for now: ${NT.reason}`)
              }
              wT = NT
            }
            try {
              "put" === wT.type ? await this.transport.put(wT.url, TT.bytes, TT.contentType, wT.ifNoneMatch) : await this.transport.post(wT.target, TT.bytes, TT.contentType)
            } catch (dT) {
              if (dT instanceof HT.d && null !== dT.status && dT.status < 500 && !iw.has(dT.status) && (null === dT.storageCode || !Kw.has(dT.storageCode))) return console.warn(`Session replay ${TT.kind} segment ${TT.sequence} refused by storage:`, dT), {
                type: "dropped",
                reason: dT.message
              };
              throw dT
            }
            return {
              type: "uploaded"
            }
          } catch (dT) {
            const yT = dT instanceof Error ? dT.message : String(dT),
              rT = void 0 === TT.part ? "" : ` part ${TT.part.index}`;
            if (console.warn(`Session replay ${TT.kind} segment ${TT.sequence}${rT} upload failed:`, dT), dT instanceof HT.d && (403 === dT.status && (wT = null, void 0 !== TT.part && this.targets.expire(TT.kind, TT.sequence, TT.part.index)), ++NT >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: yT
            }
          }
          const rT = Math.min(3e4, this.options.baseBackoffMs * 2 ** (yT - 1));
          if (await this.options.wait(rT * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(TT) {
        const {
          part: wT
        } = TT;
        if (void 0 !== wT) {
          const NT = await this.targets.get(TT.kind, TT.sequence, TT.contentType, wT.index, wT.slots);
          return "rejected" in NT ? NT : {
            type: "post",
            target: NT
          }
        }
        const NT = "dom" === TT.kind ? await this.targets.takeDom(TT.sequence) : void 0;
        if (void 0 !== NT) return {
          type: "put",
          url: NT.uploadUrl,
          ifNoneMatch: NT.ifNoneMatch
        };
        const dT = "telemetry" === TT.kind && TT.bytes.byteLength <= fw ? this.targets.takeTelemetry(TT.sequence) : void 0;
        if (void 0 !== dT) return {
          type: "post",
          target: dT
        };
        const yT = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: TT.kind,
          sequence: TT.sequence,
          contentType: TT.contentType,
          byteLength: TT.bytes.byteLength
        });
        return "rejected" in yT ? yT : {
          type: "put",
          url: yT.uploadUrl,
          ifNoneMatch: yT.ifNoneMatch
        }
      }
    }

    function Pw(TT) {
      return 8 + TT
    }
    class qw {
      constructor(TT, wT, NT, dT, yT) {
        let rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = TT, this.slots = wT, this.manifest = NT, this.journal = dT, this.cut = yT, this.joiner = rT, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(TT, wT) {
        switch (TT.type) {
          case "videoSegmentOpened": {
            var NT, dT;
            if (null !== (NT = this.joiner) && void 0 !== NT && NT.accepting) {
              var yT;
              const wT = this.uploader.takeSequence("video");
              this.joiner.open(TT.journalId, wT), this.openJournalId = TT.journalId, null === (yT = this.journal) || void 0 === yT || yT.videoQueued(TT.journalId, wT);
              break
            }
            const rT = this.uploader.openSegment("video", "video/mp4", this.slots, wT);
            this.segments.set(TT.journalId, {
              sequence: rT,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = TT.journalId, null === (dT = this.journal) || void 0 === dT || dT.videoQueued(TT.journalId, rT);
            break
          }
          case "videoPart": {
            var rT;
            if (null !== (rT = this.joiner) && void 0 !== rT && rT.owns(TT.journalId)) {
              const {
                index: wT,
                bytes: NT,
                meta: dT,
                completeUntilUs: yT,
                completeUntilIndex: rT
              } = TT;
              this.joiner.addPart(TT.journalId, {
                index: wT,
                bytes: NT,
                meta: dT,
                completeUntilUs: yT,
                completeUntilIndex: rT
              });
              break
            }
            const wT = this.segments.get(TT.journalId);
            void 0 !== wT && this.enqueuePart(TT.journalId, wT.sequence, TT);
            break
          }
          case "videoSegmentClosed": {
            var xT;
            if (null !== (xT = this.joiner) && void 0 !== xT && xT.owns(TT.journalId)) {
              var YT;
              if (this.openJournalId === TT.journalId && (this.openJournalId = null), TT.parts > 0) this.joiner.close(TT.journalId, TT.parts);
              else this.joiner.forget(TT.journalId), null === (YT = this.journal) || void 0 === YT || YT.videoSettled(TT.journalId);
              break
            }
            const wT = this.segments.get(TT.journalId);
            if (void 0 === wT) break;
            wT.totalParts = TT.parts, this.openJournalId === TT.journalId && (this.openJournalId = null), this.maybeDone(TT.journalId, wT);
            break
          }
        }
      }
      joinedStored(TT, wT, NT) {
        this.manifest.setVideoSegment(wT, NT.meta, null), this.storedWhole.set(wT, TT)
      }
      joinedHandedBack(TT, wT, NT, dT) {
        const yT = {
          sequence: wT,
          settledParts: 0,
          totalParts: dT,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(TT, yT), this.uploader.prefetchTargets("video", wT, "video/mp4", this.slots);
        for (const rT of NT) this.enqueuePart(TT, wT, rT)
      }
      enqueuePart(TT, wT, NT) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: NT.bytes,
          meta: {
            type: "video",
            meta: NT.meta,
            journalId: TT,
            index: NT.index,
            completeUntilUs: NT.completeUntilUs,
            completeUntilIndex: NT.completeUntilIndex
          },
          part: {
            sequence: wT,
            index: NT.index,
            slots: this.slots
          }
        })
      }
      landed(TT, wT) {
        if (null !== TT.completeUntilUs && TT.meta.endMs > TT.meta.startMs) {
          var NT, dT;
          const yT = this.segments.get(TT.journalId);
          void 0 !== yT && (yT.landedParts = TT.index + 1), this.manifest.setVideoSegment(wT, TT.meta, TT.index + 1), null === (NT = this.journal) || void 0 === NT || NT.videoPartLanded(TT.journalId, {
            partsLanded: TT.index + 1,
            completeUntilUs: TT.completeUntilUs,
            meta: TT.meta
          }, null !== (dT = TT.completeUntilIndex) && void 0 !== dT ? dT : 0)
        }
        this.settled(TT)
      }
      dropped(TT) {
        this.settled(TT), TT.journalId === this.openJournalId && TT.journalId !== this.cutJournalId && (this.cutJournalId = TT.journalId, this.cut())
      }
      listed(TT, wT) {
        if (null !== wT)
          for (const [dT, yT] of this.segments) yT.sequence === TT && (yT.listedParts = Math.max(yT.listedParts, wT), this.maybeDone(dT, yT));
        else {
          const wT = this.storedWhole.get(TT);
          var NT;
          void 0 !== wT && (this.storedWhole.delete(TT), null === (NT = this.journal) || void 0 === NT || NT.videoSettled(wT))
        }
      }
      settled(TT) {
        const wT = this.segments.get(TT.journalId);
        void 0 !== wT && (wT.settledParts++, this.maybeDone(TT.journalId, wT))
      }
      maybeDone(TT, wT) {
        if (null === wT.totalParts || wT.settledParts < wT.totalParts) return;
        const NT = wT.listedParts >= wT.landedParts;
        var dT, yT;
        wT.uploaded || (wT.uploaded = !0, this.uploader.closeSegment("video", wT.sequence), NT || null === (dT = this.journal) || void 0 === dT || dT.videoUploaded(TT));
        NT && (this.segments.delete(TT), null === (yT = this.journal) || void 0 === yT || yT.videoSettled(TT))
      }
    }
    var zw = NT(5623),
      sw = NT(6786),
      aw = NT(6765);
    const pw = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (nw = 64, vw = lT.i, 9 + nw * Pw(vw))
    };
    var nw, vw;
    const Jw = {
        msPerSecond: rT.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: rT.desktop.captureFrameCostFloorMs
      },
      Ow = {
        count: 1,
        maxBytes: pw.maxBytes
      };
    class Cw {
      constructor(TT, wT) {
        this.deps = TT, this.videoStatus = wT, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new Sw({
          onFirstCanvas: TT => {
            void 0 === TT.noVideo ? this.attachToCanvas(TT) : (0, sw.h)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = TT.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: TT => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== TT.noVideo ? this.videoUnavailable(TT.noVideo) : null !== this.capture && (this.capture.start(TT), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: TT => {
            this.postToWorker({
              type: "resize",
              cssSize: TT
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
      attachToCanvas(TT) {
        const wT = this.deps.videoConfig;
        let NT = null,
          dT = "video";
        if ("recorded_stills" === this.videoStatus ? (NT = () => {
            this.startStills(TT)
          }, dT = "stills") : "no_game" === this.videoStatus && null !== wT && (NT = () => {
            this.startVideo(TT, wT), this.setVideoStatus("not_filmed", null)
          }), null !== NT) try {
          NT()
        } catch (yT) {
          console.warn(`Session replay couldn't start its ${dT}; recording DOM and events without it.`, yT), this.videoUnavailable(`${dT} couldn't start: ${yT instanceof Error?yT.message:String(yT)}`)
        }
      }
      startVideo(TT, wT) {
        var NT, dT, yT;
        const rT = new ow,
          xT = (0, lT.p)(wT),
          YT = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          GT = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => oT), YT),
          oT = new qw(this.deps.uploader, xT, this.deps.manifest, this.deps.journal, YT, GT);
        this.beginCapture(rT, oT), this.joiner = GT, this.deps.debug.joiner = null !== (NT = null === GT || void 0 === GT ? void 0 : GT.stats) && void 0 !== NT ? NT : null;
        const VT = (0, aT.getOperatingSystem)(),
          hT = (0, sT.c)();
        this.postToWorker({
          type: "init",
          videoConfig: wT,
          partPlan: {
            ...xT,
            partDurationMs: wT.partDurationMs,
            keyframeIntervalMs: wT.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: wT.softwareEncoderPlatforms.includes(VT),
            preferQualityLatency: "ios" === VT
          },
          journalRecordingId: null !== (dT = null === (yT = this.deps.journal) || void 0 === yT ? void 0 : yT.recordingId) && void 0 !== dT ? dT : null
        });
        const mT = function(TT, wT, NT, dT) {
          const yT = dT && TT.streamGrabEngines.includes(NT) ? "stream" : TT.videoFrameGrabPlatforms.includes(wT) ? "videoFrame" : "bitmap";
          return {
            path: yT,
            frameCostFloorMs: Math.max(TT.captureFrameCostFloorMs, "stream" === yT ? 2.5 : 0, "ios" === wT ? 3.5 : 0)
          }
        }(wT, VT, hT, Bw.isSupported() && !TT.renderer.endsWith("webgpu"));
        this.capture = new Fw(rT, wT.maxFps, {
          msPerSecond: wT.captureBudgetMsPerSecond,
          frameCostFloorMs: mT.frameCostFloorMs
        }, {
          path: mT.path,
          maxMacroblocks: wT.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: TT => {
            this.endVideo(), this.videoStopped("stopped_error", TT)
          },
          pausedChanged: aw.i
        }), this.capture.start(TT)
      }
      startStills(TT) {
        const wT = new ow,
          NT = new qw(this.deps.uploader, Ow, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(wT, NT), this.postToWorker({
          type: "stillsInit",
          plan: pw
        }), this.capture = new Fw(wT, 2, Jw, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: TT => {
            this.endVideo(), this.videoStopped("stopped_error", TT)
          },
          pausedChanged: aw.i
        }), this.capture.start(TT)
      }
      beginCapture(TT, wT) {
        TT.onmessage = TT => {
          this.onWorkerMessage(TT.data, wT)
        }, TT.onerror = wT => {
          console.error("Session replay video worker error.", wT.message), this.worker === TT && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${wT.message||"it didn't load"}`))
        }, this.worker = TT, this.uploads = wT, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(TT, wT, NT) {
        return new uw(TT, this.deps.recording.uploadToken, new ww(TT.url), {
          stored: (TT, NT, dT) => {
            wT().joinedStored(TT, NT, dT), this.deps.pageExit.segmentLanded()
          },
          handBack: (TT, NT, dT, yT) => {
            wT().joinedHandedBack(TT, NT, dT, yT)
          },
          cut: NT
        }, {
          wait: bw,
          nowMs: Date.now,
          maxHeldBytes: Aw[this.deps.platformType]
        })
      }
      onWorkerMessage(TT, wT) {
        var NT, dT, yT, rT;
        switch (TT.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), wT.onWorkerMessage(TT, "videoSegmentOpened" === TT.type ? null === (NT = this.deps.dom()) || void 0 === NT ? void 0 : NT.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(TT, document.hidden);
            break;
          case "stats":
            yT = this.deps.debug, rT = TT.stats, yT.workerStats.push(rT), yT.workerStats.length > 120 && yT.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(TT.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = TT.level, null === (dT = this.capture) || void 0 === dT || dT.setMaxFps(TT.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, gT.e)(),
              level: TT.level,
              maxFps: TT.maxFps,
              reason: TT.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${TT.level} (${TT.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(TT.reason)
        }
      }
      videoUnavailable(TT) {
        var wT, NT;
        null === (wT = this.capture) || void 0 === wT || wT.stop(), this.capture = null, null === (NT = this.worker) || void 0 === NT || NT.terminate(), this.worker = null, this.videoStopped("stopped_error", TT)
      }
      videoStopped(TT, wT) {
        (0, sw.h)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = wT, "stopped_error" === TT && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(TT, wT))
      }
      setVideoStatus(TT, wT) {
        this.videoStatus = TT, (0, sw.h)(TT) || (0, zw.i)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, aw.m)(TT, wT)
      }
      maybeLogStats(TT) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const wT = Math.round(1e3 * TT.encodedFrames / TT.windowMs);
        console.warn(`Session replay stats: ${wT} fps encoded, ${TT.encodeWidth}x${TT.encodeHeight} ${TT.hardwareAcceleration}`)
      }
      onCellular() {
        (0, sw.h)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var TT;
        null === (TT = this.capture) || void 0 === TT || TT.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const wT = this.worker;
        this.worker = null, setTimeout((() => {
          null === wT || void 0 === wT || wT.terminate()
        }), 15e3)
      }
      postToWorker(TT) {
        var wT;
        null === (wT = this.worker) || void 0 === wT || wT.postMessage(TT)
      }
    }
    const Zw = 3 * ET.e / 4,
      Iw = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var tw = NT(40870);
    const Qw = {
        count: 1,
        maxBytes: lT.i
      },
      Hw = "image/jpeg";
    class TN {
      constructor(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ET.i;
        this.uploader = TT, this.manifest = wT, this.relay = NT, this.keepalive = dT, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(TT, wT) {
        let {
          bytes: NT,
          small: dT,
          atMs: yT
        } = TT;
        const rT = NT.byteLength <= Qw.maxBytes ? NT : dT;
        null !== rT && (this.latest = {
          bytes: rT,
          small: dT,
          atMs: yT
        }, wT && this.upload())
      }
      upload() {
        var TT, wT;
        const NT = this.latest;
        if (this.stopped || null === NT || NT.atMs <= (null !== (TT = null === (wT = this.queued) || void 0 === wT ? void 0 : wT.atMs) && void 0 !== TT ? TT : -1 / 0)) return;
        const dT = this.takeSequence();
        this.queued = {
          atMs: NT.atMs,
          sequence: dT
        }, this.uploader.enqueue({
          kind: "still",
          contentType: Hw,
          bytes: NT.bytes,
          meta: {
            type: "still",
            atMs: NT.atMs,
            sequence: dT
          },
          part: {
            sequence: dT,
            index: 0,
            slots: Qw
          }
        })
      }
      landed(TT) {
        this.manifest.setStill(TT.atMs, TT.sequence), this.uploader.closeSegment("still", TT.sequence)
      }
      dropped(TT) {
        this.uploader.closeSegment("still", TT.sequence)
      }
      beacon() {
        var TT, wT, NT, dT;
        const yT = this.latest;
        if (this.stopped || null === yT || yT.atMs <= (null !== (TT = null === (wT = this.manifest.contents.still) || void 0 === wT ? void 0 : wT.atMs) && void 0 !== TT ? TT : -1 / 0)) return;
        const rT = (null === (NT = this.queued) || void 0 === NT ? void 0 : NT.atMs) === yT.atMs ? this.queued : null;
        if (null !== rT && this.keepalive.isInFlight(Hw)) return void this.manifest.setStill(yT.atMs, rT.sequence);
        const xT = null !== (dT = null === rT || void 0 === rT ? void 0 : rT.sequence) && void 0 !== dT ? dT : this.nextSequence,
          YT = this.uploader.peekTarget("still", xT, 0);
        if (void 0 !== YT)
          for (const GT of [yT.bytes, yT.small])
            if (null !== GT && this.sendBeacon(YT, GT)) return null === rT && this.takeSequence(), void this.manifest.setStill(yT.atMs, xT)
      }
      sendBeacon(TT, wT) {
        var NT, dT;
        const yT = null !== (NT = null === (dT = this.relay) || void 0 === dT ? void 0 : dT.beacon({
          method: "POST",
          url: TT.url,
          fields: TT.fields
        }, wT, Hw, this.keepalive)) && void 0 !== NT ? NT : null;
        if (null !== yT) return yT;
        const {
          form: rT,
          byteLength: xT
        } = (0, tw.i)(TT, wT, Hw);
        return this.keepalive.sendUploadBeacon(TT.url, rT, xT)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const TT = this.nextSequence++;
        return this.prefetchNext(), TT
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, Hw, Qw)
      }
    }
    var wN = NT(6777),
      NN = NT(40877),
      dN = NT(40886),
      yN = NT(40896),
      rN = NT(8885),
      xN = NT(8892);

    function YN(TT) {
      return 50 * Math.floor(TT / 50)
    }
    class GN {
      constructor() {
        this.writer = new rN.b((0, gT.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(TT, wT, NT) {
        null !== TT && (this.setActionBits(TT.getActionBits(), (0, gT.e)()), this.setPointerLocked(TT.isPointerLocked(), (0, gT.e)()), this.unsubscribers.push(TT.onKey(((TT, wT, dT, yT, rT, xT) => {
          const YT = (0, xN.d)(TT);
          rT || !NT ? this.writer.writeKey(YN(xT), YT, wT, dT, yT) : 0 !== YT && null === (0, xN.f)(TT) && this.writer.writeKey(YN(xT), 0, wT, dT, yT)
        })), TT.onActions(((TT, wT) => {
          this.setActionBits(TT, wT)
        })), TT.onPointerLock(((TT, wT) => {
          this.setPointerLocked(TT, wT)
        })))), this.unsubscribers.push((0, Rw.T)((() => {
          const TT = (0, Rw.i)();
          this.writer.writeFrame((0, gT.e)() - TT, TT), this.framesSinceFpsSample++, wT()
        })))
      }
      writeState(TT, wT) {
        this.writer.writeState((0, gT.e)(), {
          backingWidth: TT.canvas.width,
          backingHeight: TT.canvas.height,
          cssWidth: TT.cssWidth,
          cssHeight: TT.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: TT.renderer,
          pingMs: TT.pingMs,
          hidden: wT,
          qualityLevel: TT.qualityLevel
        })
      }
      writeEvent(TT) {
        this.writer.writeEvent((0, gT.e)(), TT)
      }
      sampleFps() {
        const TT = performance.now(),
          wT = TT - this.lastFpsSampleMs,
          NT = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = TT, this.framesSinceFpsSample = 0, 0 === NT || wT <= 0 ? null : 1e3 * NT / wT
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const TT = this.writer.chunkStartMs,
          wT = (0, gT.e)(),
          NT = this.writer.takeChunk(wT);
        return 0 !== this.actionBits && this.writer.writeActions(wT, this.actionBits), this.pointerLocked && this.writer.writeEvent(wT, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: NT,
          startMs: TT,
          endMs: wT
        }
      }
      stop() {
        for (const TT of this.unsubscribers) TT();
        this.unsubscribers = []
      }
      setPointerLocked(TT, wT) {
        TT !== this.pointerLocked && (this.pointerLocked = TT, this.writer.writeEvent(wT, TT ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(TT, wT) {
        TT !== this.actionBits && (this.actionBits = TT, this.writer.writeActions(YN(wT), TT))
      }
    }
    var oN = NT(40903);
    class VN {
      constructor(TT, wT) {
        var NT;
        this.recording = TT, this.telemetry = new GN, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const dT = wT.dryRun ? null : null !== (NT = TT.partJoiner) && void 0 !== NT ? NT : null,
          yT = null === dT ? null : (0, QT.g)(Nw(dT)),
          xT = wT.dryRun ? new tw.c : new tw.e((0, LT.e)().segmentUploadUrl, {
            relay: yT
          }),
          YT = wT.dryRun ? function(TT) {
            var wT, NT, dT, yT;
            const xT = rT[TT],
              YT = OT("replayLowMemoryFps");
            return {
              ...xT,
              maxFps: null !== (wT = OT("replayMaxFps")) && void 0 !== wT ? wT : xT.maxFps,
              maxMacroblocks: null !== (NT = OT("replayMaxMacroblocks")) && void 0 !== NT ? NT : xT.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (dT = OT("replayCaptureBudgetMs")) && void 0 !== dT ? dT : xT.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (yT = OT("replayCaptureCostFloorMs")) && void 0 !== yT ? yT : xT.captureFrameCostFloorMs,
              softwareEncoderPlatforms: CT("replayEncoder", "software", "hardware", xT.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: CT("replayGrab", "videoFrame", "bitmap", xT.videoFrameGrabPlatforms),
              streamGrabEngines: ZT(xT.streamGrabEngines),
              lowMemoryVideo: null === YT ? xT.lowMemoryVideo : {
                ...xT.lowMemoryVideo,
                maxFps: YT
              }
            }
          }(wT.platformType) : TT.videoConfig && (oT = TT.videoConfig, VT = wT.platformType, {
            ...rT[VT],
            ...oT
          });
        var oT, VT;
        const hT = (0, sw.b)(YT);
        this.videoConfig = YT && (0, sw.e)(YT), (0, zw.i)((0, sw.h)(hT) ? "video" : "dom_only", TT), this.manifest = new PT(TT.recordingId, TT.uploadToken, !wT.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: TT.expiresAtMs - 6e4,
          onSend: TT => {
            var wT;
            null === (wT = this.journal) || void 0 === wT || wT.manifestSent(TT)
          },
          onListed: TT => {
            let {
              list: wT,
              value: NT
            } = TT;
            var dT, yT;
            if ("videoSegments" === wT) null === (dT = this.video.uploads) || void 0 === dT || dT.listed(NT.sequence, null !== (yT = NT.parts) && void 0 !== yT ? yT : null);
            else if ("telemetrySegments" === wT) {
              var rT;
              null === (rT = this.journal) || void 0 === rT || rT.telemetrySettled(NT.sequence)
            } else {
              var xT;
              null === (xT = this.journal) || void 0 === xT || xT.domSettled(NT.sequence)
            }
          }
        }), !wT.dryRun && yN.c.supported && (this.journal = new rw(new yN.c, TT, this.manifest.contents, (0, LT.e)())), this.debug = function() {
          const TT = {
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
          return window.sessionReplayDebug = TT, TT
        }(), this.uploader = new jw(xT, TT.uploadToken, {
          ...lw,
          maxBacklogBytes: Iw[wT.platformType],
          wait: bw
        }, {
          onUploaded: (TT, wT) => {
            var NT;
            this.debug.uploadedBytesByKind[TT.kind] = (null !== (NT = this.debug.uploadedBytesByKind[TT.kind]) && void 0 !== NT ? NT : 0) + TT.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(TT.meta, wT, TT.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (TT, wT, NT) => {
            var dT;
            if (console.warn(`Session replay dropped a ${TT.kind} segment: ${wT}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === TT.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (dT = this.video.uploads) || void 0 === dT || dT.dropped(TT.meta);
            else if ("still" === TT.meta.type) this.stills.dropped(TT.meta);
            else if ("telemetry" === TT.meta.type && null !== NT) {
              var yT;
              null === (yT = this.journal) || void 0 === yT || yT.telemetrySettled(NT)
            } else if ("dom" === TT.meta.type && null !== NT) {
              var rT;
              null === (rT = this.journal) || void 0 === rT || rT.domSettled(NT)
            }
          },
          onStopped: TT => {
            this.stop(`uploads refused: ${TT}`)
          }
        }), this.stills = new TN(this.uploader, this.manifest, yT), this.pageExit = new xw({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var TT, wT;
            null === (TT = this.dom) || void 0 === TT || TT.cut(), null === (wT = this.dom) || void 0 === wT || wT.cutAfterNextBatch()
          },
          postToWorker: TT => {
            this.video.postToWorker(TT)
          },
          writeEvent: TT => {
            this.telemetry.writeEvent(TT)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var TT;
            null === (TT = this.video.joiner) || void 0 === TT || TT.releaseAll()
          }
        }), this.video = new Cw({
          recording: TT,
          videoConfig: this.videoConfig,
          joinerAccess: dT,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: wT.dryRun ? {
            logStats: !0 === nT.i.getItem("replayLogStats")
          } : JT,
          platformType: wT.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, hT);
        const mT = wT.dryRun ? function() {
          var TT;
          const wT = null !== (TT = (0, vT.i)() ? pT.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== TT ? TT : nT.i.getItem("replayPostHogHost");
          return "string" === typeof wT && wT.length > 0 ? {
            apiHost: wT,
            projectApiKey: "dry-run"
          } : null
        }() : TT.posthog;
        if (this.ownFpsMonitor = null === mT ? new oN.e({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, GT.h.subscribe("sessionReplayLowFps", (TT => {
            let {
              low: wT
            } = TT;
            this.isStopped || this.onLowFps(wT)
          })), GT.h.subscribe("sessionReplayStayProgress", (TT => {
            !this.isStopped && this.manifest.updateCurrentStay(TT) && this.manifest.sendSoon()
          })), GT.h.subscribe("sessionReplayGameQuit", (TT => {
            let {
              reasons: wT,
              gameName: NT
            } = TT;
            wT.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(NT) && this.pageExit.sendManifest()
          })), null !== wT.currentGame && (this.listStay(wT.currentGame), GT.h.Xh("sessionReplayStayOpened", wT.currentGame.gameNameWithVariation)), this.start(TT.expiresAtMs), this.dom = null, null !== mT) {
          const NT = new XT(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: TT => this.isStopped || this.pageExit.isHiding || document.hidden && !TT
          }, this.journal, new UT.d, wT.dryRun ? null : new zT(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = NT, (0, aw.c)({
            recording: TT,
            posthog: mT,
            videoStatus: this.video.videoStatus,
            dryRun: wT.dryRun,
            timelineJournal: this.journal,
            onDomBatch: TT => {
              NT.add(TT)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var TT, wT;
        return null !== (TT = null === (wT = this.videoConfig) || void 0 === wT ? void 0 : wT.manifestIntervalMs) && void 0 !== TT ? TT : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(TT) {
        const {
          lobbyName: wT,
          ...NT
        } = TT;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === wT ? NT : {
          ...NT,
          lobbyName: wT
        })
      }
      gameJoined(TT) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(TT), GT.h.Xh("sessionReplayStayOpened", TT.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(TT, wT) {
        this.isStopped || (this.manifest.addCreatorGrant(TT, wT), this.manifest.send())
      }
      onLowFps(TT) {
        this.lowFpsOpen = TT, TT && this.manifest.flagCurrentGame("lowFps")
      }
      start(TT) {
        const wT = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var TT;
          this.flushTelemetry(), null === (TT = this.dom) || void 0 === TT || TT.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, TT - Date.now() - 6e4))), this.pageExit.listen(wT), this.telemetry.attach((0, dN.d)(), (() => {
          var TT;
          null === (TT = this.video.capture) || void 0 === TT || TT.onAfterRender()
        }), (0, xT.x)(this.recording));
        for (const NT of ["error", "unhandledrejection"]) window.addEventListener(NT, (TT => {
          (0, NN.c)(TT) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: wT
        });
        (0, sw.c)((() => {
          this.video.onCellular()
        }), wT), null !== this.journal && (0, wN.c)(wT)
      }
      stop(TT) {
        var wT, NT;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${TT}`), this.debug.stoppedReason = TT, this.lifetime.abort();
          for (const TT of this.timers) clearTimeout(TT);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, aw.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (wT = this.dom) || void 0 === wT || wT.cut(), null === (NT = this.dom) || void 0 === NT || NT.close(), this.video.endVideo(), this.manifest.send(), (0, zw.i)("events_only", this.recording)
        }
      }
      onStateTick() {
        var TT, wT;
        const NT = this.video.canvasWatch.check();
        if (null === NT) return;
        const {
          cssSize: dT
        } = this.video.canvasWatch, yT = (0, YT.h)();
        this.telemetry.writeState({
          canvas: null !== (TT = NT.backing) && void 0 !== TT ? TT : NT.canvas,
          cssWidth: dT.width,
          cssHeight: dT.height,
          renderer: NT.renderer,
          pingMs: yT,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= Zw && this.flushTelemetry();
        const rT = this.telemetry.sampleFps(),
          xT = document.hidden ? null : rT;
        if (null === (wT = this.ownFpsMonitor) || void 0 === wT || wT.addSample(xT, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: xT,
            pingMs: yT
          }), null !== this.video.capture) {
          const {
            averageMs: TT,
            fps: wT,
            grabPath: NT
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: TT,
            budgetFps: wT,
            grabPath: NT
          }
        }
      }
      onSegmentUploaded(TT, wT, NT) {
        var dT;
        if ("video" === TT.type) null === (dT = this.video.uploads) || void 0 === dT || dT.landed(TT, wT);
        else if ("still" === TT.type) this.stills.landed(TT);
        else if ("dom" === TT.type) {
          var yT;
          null === (yT = this.journal) || void 0 === yT || yT.domLanded(wT, TT.chunk), this.manifest.addDomSegment({
            sequence: wT,
            ...TT.chunk
          })
        } else {
          var rT;
          null === (rT = this.journal) || void 0 === rT || rT.telemetryLanded(wT, NT, TT.startMs, TT.endMs), this.manifest.addTelemetrySegment(wT, TT.startMs, TT.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: TT,
          startMs: wT,
          endMs: NT
        } = this.telemetry.takeChunk(), dT = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: TT,
          meta: {
            type: "telemetry",
            startMs: wT,
            endMs: NT
          }
        });
        var yT;
        null !== dT && (null === (yT = this.journal) || void 0 === yT || yT.telemetryQueued(dT, TT, wT, NT));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  37344: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT,
      c: () => yT,
      g: () => YT,
      h: () => rT,
      j: () => xT
    });
    const dT = 4194304,
      yT = 16777216,
      rT = 25,
      xT = 4096,
      YT = 8192
  },
  37339: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      d: () => GT,
      g: () => yT,
      k: () => YT,
      o: () => xT,
      q: () => VT,
      r: () => oT,
      t: () => hT
    });
    var dT = NT(37344);
    const yT = "/v1/part",
      rT = "/v1/finish",
      xT = "/v1/release",
      YT = "/v1/relay",
      GT = dT.b,
      oT = 6e4,
      VT = 15e3;

    function hT(TT) {
      return Math.ceil(TT / 16384 * 1e3)
    }
  },
  8885: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => lT,
      f: () => bT
    });
    var dT = NT(8892);
    const yT = 827609666,
      rT = 2,
      xT = 1,
      YT = 13,
      GT = 1,
      oT = 2,
      VT = 3,
      hT = 4,
      mT = 5,
      WT = 7,
      BT = 19,
      FT = 6,
      RT = 7,
      ST = 7,
      AT = 1,
      DT = 2,
      MT = 4,
      uT = 65535,
      fT = 10,
      kT = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      XT = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function UT(TT) {
      return Math.max(0, Math.min(uT, Math.round(TT)))
    }
    class lT {
      constructor(TT) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(TT)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - YT
      }
      writeFrame(TT, wT) {
        this.reserve(WT);
        const NT = this.view,
          dT = this.length;
        NT.setUint8(dT, GT), NT.setUint32(dT + 1, this.timeUnits(TT), !0), NT.setUint16(dT + 5, UT(100 * wT), !0), this.length += WT
      }
      writeState(TT, wT) {
        this.reserve(BT);
        const NT = this.view,
          dT = this.length;
        NT.setUint8(dT, oT), NT.setUint32(dT + 1, this.timeUnits(TT), !0), NT.setUint16(dT + 5, UT(wT.backingWidth), !0), NT.setUint16(dT + 7, UT(wT.backingHeight), !0), NT.setUint16(dT + 9, UT(wT.cssWidth), !0), NT.setUint16(dT + 11, UT(wT.cssHeight), !0), NT.setUint16(dT + 13, UT(100 * wT.devicePixelRatio), !0), NT.setUint8(dT + 15, kT.indexOf(wT.renderer)), NT.setUint16(dT + 16, null === wT.pingMs ? uT : UT(Math.min(wT.pingMs, uT - 1)), !0), NT.setUint8(dT + 18, (wT.hidden ? 1 : 0) | (7 & wT.qualityLevel) << 1), this.length += BT
      }
      writeEvent(TT, wT) {
        this.reserve(FT);
        const NT = this.length;
        this.view.setUint8(NT, VT), this.view.setUint32(NT + 1, this.timeUnits(TT), !0), this.view.setUint8(NT + 5, XT.indexOf(wT)), this.length += FT
      }
      writeActions(TT, wT) {
        this.reserve(RT);
        const NT = this.length;
        this.view.setUint8(NT, hT), this.view.setUint32(NT + 1, this.timeUnits(TT), !0), this.view.setUint16(NT + 5, wT, !0), this.length += RT
      }
      writeKey(TT, wT, NT, dT, yT) {
        this.reserve(ST);
        const rT = this.length;
        this.view.setUint8(rT, mT), this.view.setUint32(rT + 1, this.timeUnits(TT), !0), this.view.setUint8(rT + 5, wT), this.view.setUint8(rT + 6, (NT ? AT : 0) | (dT ? DT : 0) | (yT ? MT : 0)), this.length += ST
      }
      takeChunk(TT) {
        const wT = this.buffer.slice(0, this.length);
        return this.startChunk(TT), wT
      }
      startChunk(TT) {
        this.baseEpochMs = TT, this.view.setUint32(0, yT, !0), this.view.setUint8(4, rT), this.view.setFloat64(5, TT, !0), this.length = YT
      }
      timeUnits(TT) {
        return Math.max(0, Math.round((TT - this.baseEpochMs) * fT))
      }
      reserve(TT) {
        if (this.length + TT <= this.buffer.byteLength) return;
        const wT = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(wT).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = wT, this.view = new DataView(wT)
      }
    }

    function bT(TT) {
      const wT = new DataView(TT),
        NT = TT.byteLength < YT ? 0 : wT.getUint8(4);
      if (NT < xT || NT > rT || wT.getUint32(0, !0) !== yT) throw new Error(`Not a version ${xT}-${rT} replay telemetry chunk`);
      const UT = wT.getFloat64(5, !0),
        lT = {
          baseEpochMs: UT,
          inputRecorded: NT >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        bT = TT => UT + wT.getUint32(TT, !0) / fT;
      let gT = YT;
      for (; gT < TT.byteLength;) {
        const TT = wT.getUint8(gT);
        if (TT === GT) lT.frames.push({
          atMs: bT(gT + 1),
          cpuFrameMs: wT.getUint16(gT + 5, !0) / 100
        }), gT += WT;
        else if (TT === oT) {
          var eT;
          const TT = wT.getUint16(gT + 16, !0),
            NT = wT.getUint8(gT + 18);
          lT.states.push({
            atMs: bT(gT + 1),
            backingWidth: wT.getUint16(gT + 5, !0),
            backingHeight: wT.getUint16(gT + 7, !0),
            cssWidth: wT.getUint16(gT + 9, !0),
            cssHeight: wT.getUint16(gT + 11, !0),
            devicePixelRatio: wT.getUint16(gT + 13, !0) / 100,
            renderer: null !== (eT = kT[wT.getUint8(gT + 15)]) && void 0 !== eT ? eT : "unknown",
            pingMs: TT === uT ? null : TT,
            hidden: 1 === (1 & NT),
            qualityLevel: NT >> 1 & 7
          }), gT += BT
        } else if (TT === VT) {
          var LT;
          lT.events.push({
            atMs: bT(gT + 1),
            event: null !== (LT = XT[wT.getUint8(gT + 5)]) && void 0 !== LT ? LT : "none"
          }), gT += FT
        } else if (TT === hT && lT.inputRecorded) lT.actions.push({
          atMs: bT(gT + 1),
          bits: wT.getUint16(gT + 5, !0)
        }), gT += RT;
        else {
          if (TT !== mT || !lT.inputRecorded) throw new Error(`Unknown replay telemetry record type ${TT} at byte ${gT}`);
          {
            var ET;
            const TT = wT.getUint8(gT + 6);
            lT.keys.push({
              atMs: bT(gT + 1),
              code: null !== (ET = dT.c[wT.getUint8(gT + 5)]) && void 0 !== ET ? ET : dT.c[0],
              down: 0 !== (TT & AT),
              bound: 0 !== (TT & DT),
              inPlay: 0 !== (TT & MT)
            }), gT += ST
          }
        }
      }
      return lT
    }
  },
  39531: TT => {
    TT.exports = function(TT, wT, NT, dT) {
      var yT = self || window;
      try {
        try {
          var rT;
          try {
            rT = new yT.Blob([TT])
          } catch (oT) {
            (rT = new(yT.BlobBuilder || yT.WebKitBlobBuilder || yT.MozBlobBuilder || yT.MSBlobBuilder)).append(TT), rT = rT.getBlob()
          }
          var xT = yT.URL || yT.webkitURL,
            YT = xT.createObjectURL(rT),
            GT = new yT[wT](YT, NT);
          return xT.revokeObjectURL(YT), GT
        } catch (oT) {
          return new yT[wT]("data:application/javascript,".concat(encodeURIComponent(TT)), NT)
        }
      } catch (oT) {
        if (!dT) throw Error("Inline worker is not supported");
        return new yT[wT](dT, NT)
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);