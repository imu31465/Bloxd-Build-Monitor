export const id = 76;
export const ids = [76];
export const modules = {
  42842: (II, JI, iI) => {
    function pI() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function rI(II) {
      return II instanceof Uint8Array && (!pI() || !Buffer.isBuffer(II))
    }

    function mI(II) {
      return II instanceof ArrayBuffer
    }

    function EI(II) {
      return !!pI() && Buffer.isBuffer(II)
    }
    var gI = iI(42850).b,
      wI = iI(42854).e,
      MI = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    JI.e = function(II) {
      if (!rI(II) && !mI(II) && !EI(II)) throw new TypeError(MI);
      var JI = !1,
        iI = !1;
      rI(II) ? JI = !0 : mI(II) && (iI = !0, II = new Uint8Array(II));
      var pI, gI, uI, xI = new wI(II),
        kI = xI.maxCompressedLength();
      if (JI ? (pI = new Uint8Array(kI), uI = xI.compressToBuffer(pI)) : iI ? (pI = new ArrayBuffer(kI), gI = new Uint8Array(pI), uI = xI.compressToBuffer(gI)) : (pI = Buffer.alloc(kI), uI = xI.compressToBuffer(pI)), !pI.slice) {
        var eI = new Uint8Array(Array.prototype.slice.call(pI, 0, uI));
        if (JI) return eI;
        if (iI) return eI.buffer;
        throw new Error("Not implemented")
      }
      return pI.slice(0, uI)
    }
  },
  42854: (II, JI) => {
    var iI = new Array(15);

    function pI(II, JI) {
      return 506832829 * II >>> JI
    }

    function rI(II, JI) {
      return II[JI] + (II[JI + 1] << 8) + (II[JI + 2] << 16) + (II[JI + 3] << 24)
    }

    function mI(II, JI, iI) {
      return II[JI] === II[iI] && II[JI + 1] === II[iI + 1] && II[JI + 2] === II[iI + 2] && II[JI + 3] === II[iI + 3]
    }

    function EI(II, JI, iI, pI, rI) {
      return iI <= 60 ? (pI[rI] = iI - 1 << 2, rI += 1) : iI < 256 ? (pI[rI] = 240, pI[rI + 1] = iI - 1, rI += 2) : (pI[rI] = 244, pI[rI + 1] = iI - 1 & 255, pI[rI + 2] = iI - 1 >>> 8, rI += 3),
        function(II, JI, iI, pI, rI) {
          var mI;
          for (mI = 0; mI < rI; mI++) iI[pI + mI] = II[JI + mI]
        }(II, JI, pI, rI, iI), rI + iI
    }

    function gI(II, JI, iI, pI) {
      return pI < 12 && iI < 2048 ? (II[JI] = 1 + (pI - 4 << 2) + (iI >>> 8 << 5), II[JI + 1] = 255 & iI, JI + 2) : (II[JI] = 2 + (pI - 1 << 2), II[JI + 1] = 255 & iI, II[JI + 2] = iI >>> 8, JI + 3)
    }

    function wI(II, JI, iI, pI) {
      for (; pI >= 68;) JI = gI(II, JI, iI, 64), pI -= 64;
      return pI > 64 && (JI = gI(II, JI, iI, 60), pI -= 60), gI(II, JI, iI, pI)
    }

    function MI(II, JI, gI, MI, uI) {
      for (var xI = 1; 1 << xI <= gI && xI <= 14;) xI += 1;
      var kI = 32 - (xI -= 1);
      "undefined" === typeof iI[xI] && (iI[xI] = new Uint16Array(1 << xI));
      var eI, PI = iI[xI];
      for (eI = 0; eI < PI.length; eI++) PI[eI] = 0;
      var DI, LI, XI, HI, qI, hI, ZI, KI, yI, cI, nI = JI + gI,
        CI = JI,
        FI = JI,
        NI = !0;
      if (gI >= 15)
        for (DI = nI - 15, XI = pI(rI(II, JI += 1), kI); NI;) {
          hI = 32, HI = JI;
          do {
            if (LI = XI, ZI = hI >>> 5, hI += 1, HI = (JI = HI) + ZI, JI > DI) {
              NI = !1;
              break
            }
            XI = pI(rI(II, HI), kI), qI = CI + PI[LI], PI[LI] = JI - CI
          } while (!mI(II, JI, qI));
          if (!NI) break;
          uI = EI(II, FI, JI - FI, MI, uI);
          do {
            for (KI = JI, yI = 4; JI + yI < nI && II[JI + yI] === II[qI + yI];) yI += 1;
            if (JI += yI, uI = wI(MI, uI, KI - qI, yI), FI = JI, JI >= DI) {
              NI = !1;
              break
            }
            PI[pI(rI(II, JI - 1), kI)] = JI - 1 - CI, qI = CI + PI[cI = pI(rI(II, JI), kI)], PI[cI] = JI - CI
          } while (mI(II, JI, qI));
          if (!NI) break;
          XI = pI(rI(II, JI += 1), kI)
        }
      return FI < nI && (uI = EI(II, FI, nI - FI, MI, uI)), uI
    }

    function uI(II) {
      this.array = II
    }
    uI.prototype.maxCompressedLength = function() {
      var II = this.array.length;
      return 32 + II + Math.floor(II / 6)
    }, uI.prototype.compressToBuffer = function(II) {
      var JI, iI = this.array,
        pI = iI.length,
        rI = 0,
        mI = 0;
      for (mI = function(II, JI, iI) {
          do {
            JI[iI] = 127 & II, (II >>>= 7) > 0 && (JI[iI] += 128), iI += 1
          } while (II > 0);
          return iI
        }(pI, II, mI); rI < pI;) mI = MI(iI, rI, JI = Math.min(pI - rI, 65536), II, mI), rI += JI;
      return mI
    }, JI.e = uI
  },
  42850: (II, JI) => {
    var iI = [0, 255, 65535, 16777215, 4294967295];

    function pI(II, JI, iI, pI, rI) {
      var mI;
      for (mI = 0; mI < rI; mI++) iI[pI + mI] = II[JI + mI]
    }

    function rI(II, JI, iI, pI) {
      var rI;
      for (rI = 0; rI < pI; rI++) II[JI + rI] = II[JI - iI + rI]
    }

    function mI(II) {
      this.array = II, this.pos = 0
    }
    mI.prototype.readUncompressedLength = function() {
      for (var II, JI, iI = 0, pI = 0; pI < 32 && this.pos < this.array.length;) {
        if (II = this.array[this.pos], this.pos += 1, (JI = 127 & II) << pI >>> pI !== JI) return -1;
        if (iI |= JI << pI, II < 128) return iI;
        pI += 7
      }
      return -1
    }, mI.prototype.uncompressToBuffer = function(II) {
      for (var JI, mI, EI, gI, wI = this.array, MI = wI.length, uI = this.pos, xI = 0; uI < wI.length;)
        if (JI = wI[uI], uI += 1, 0 === (3 & JI)) {
          if ((mI = 1 + (JI >>> 2)) > 60) {
            if (uI + 3 >= MI) return !1;
            EI = mI - 60, mI = 1 + ((mI = wI[uI] + (wI[uI + 1] << 8) + (wI[uI + 2] << 16) + (wI[uI + 3] << 24)) & iI[EI]), uI += EI
          }
          if (uI + mI > MI) return !1;
          pI(wI, uI, II, xI, mI), uI += mI, xI += mI
        } else {
          switch (3 & JI) {
            case 1:
              mI = 4 + (JI >>> 2 & 7), gI = wI[uI] + (JI >>> 5 << 8), uI += 1;
              break;
            case 2:
              if (uI + 1 >= MI) return !1;
              mI = 1 + (JI >>> 2), gI = wI[uI] + (wI[uI + 1] << 8), uI += 2;
              break;
            case 3:
              if (uI + 3 >= MI) return !1;
              mI = 1 + (JI >>> 2), gI = wI[uI] + (wI[uI + 1] << 8) + (wI[uI + 2] << 16) + (wI[uI + 3] << 24), uI += 4
          }
          if (0 === gI || gI > xI) return !1;
          rI(II, xI, gI, mI), xI += mI
        } return !0
    }, JI.b = mI
  },
  42831: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      SessionReplayRecorder: () => ui
    });
    const pI = {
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
      rI = {
        ...pI,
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
      mI = {
        desktop: pI,
        mobile: {
          ...rI,
          maxFps: 5
        },
        tablet: rI
      };
    var EI = iI(5765),
      gI = iI(1836),
      wI = iI(19),
      MI = iI(38615);
    const uI = [2, 4, 9, 3],
      xI = EI.e,
      kI = [xI.MouseInteraction, xI.MouseMove, xI.TouchMove],
      eI = [xI.MouseMove, xI.MouseInteraction, xI.Scroll, xI.ViewportResize, xI.Input, xI.TouchMove, xI.MediaInteraction, xI.Drag],
      PI = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function DI(II) {
      if ("object" !== typeof II || null === II || Array.isArray(II)) return !1;
      const JI = II.timestamp;
      return "number" === typeof JI && JI > 0 && JI <= 864e13
    }

    function LI(II) {
      var JI;
      return II.type === EI.b.IncrementalSnapshot ? null === (JI = II.data) || void 0 === JI ? void 0 : JI.source : void 0
    }
    class XI {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(II) {
        this.eventCount++;
        const JI = LI(II);
        this.timestamps.push(II.timestamp), this.active.push(function(II) {
          var JI;
          return eI.includes(LI(II)) || II.type === EI.b.Custom && (null === (JI = II.data) || void 0 === JI ? void 0 : JI.tag) === EI.q.active
        }(II));
        const iI = function(II) {
          var JI;
          const iI = II.data;
          if (II.type === EI.b.Custom && "$json_ld" === (null === iI || void 0 === iI ? void 0 : iI.tag)) return;
          const pI = "string" === typeof(null === iI || void 0 === iI ? void 0 : iI.href) ? iI.href.trim() : void 0,
            rI = "string" === typeof(null === iI || void 0 === iI || null === (JI = iI.payload) || void 0 === JI ? void 0 : JI.href) ? iI.payload.href.trim() : void 0;
          return pI || rI || void 0
        }(II);
        iI && this.addUrl(iI), JI === xI.MouseInteraction && uI.includes(II.data.type) && this.clickCount++, JI === xI.Input && this.keypressCount++, kI.includes(JI) && this.mouseActivityCount++;
        const pI = II.data;
        if (II.type === EI.b.Plugin && "rrweb/console@1" === (null === pI || void 0 === pI ? void 0 : pI.plugin)) {
          var rI;
          const II = PI.get(null === (rI = pI.payload) || void 0 === rI ? void 0 : rI.level);
          "warn" === II ? this.consoleWarnCount++ : "error" === II ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(II) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: II,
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
      addUrl(II) {
        const JI = II.slice(0, MI.q);
        this.firstUrl ??= JI, this.urls.size < MI.n && !this.urls.has(JI) && this.urlsLength + JI.length <= MI.j && (this.urls.add(JI), this.urlsLength += JI.length)
      }
      activeMs() {
        var II;
        const JI = this.timestamps.map(((II, JI) => JI)).sort(((II, JI) => this.timestamps[II] - this.timestamps[JI]));
        let iI = 0,
          pI = null,
          rI = 0;
        for (const EI of JI) {
          const II = this.timestamps[EI],
            JI = this.active[EI],
            gI = !pI || JI && !pI.isActive || pI.isActive && rI + 5e3 < II;
          var mI;
          if (rI = JI ? II : rI, gI) null !== (mI = pI) && void 0 !== mI && mI.isActive && (iI += Math.max(1, pI.end - pI.start)), pI = {
            start: II,
            end: II,
            isActive: JI
          };
          else pI.end = II
        }
        return null !== (II = pI) && void 0 !== II && II.isActive && (iI += Math.max(1, pI.end - pI.start)), Math.floor(iI)
      }
    }
    const HI = MI.f / 3;
    class qI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = II, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new XI, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(II) {
        const JI = II.events.filter(DI),
          iI = JI.map((JI => JSON.stringify([II.windowId, JI]) + "\n"));
        if (0 === iI.length) return [];
        const pI = [],
          rI = iI.reduce(((II, JI) => II + JI.length), 0);
        !this.isEmpty && this.chars + rI > this.chunkChars && pI.push(this.finish());
        let mI = !1;
        return JI.forEach(((II, JI) => {
          const rI = iI[JI];
          !this.isEmpty && this.chars + rI.length > this.chunkChars && (pI.push(this.finish()), mI = !1), mI || (this.counter.addMessage(), mI = !0), this.counter.addEvent(II), this.lines.push(rI), this.chars += rI.length, this.startMs = Math.min(this.startMs, II.timestamp), this.endMs = Math.max(this.endMs, II.timestamp), this.holdsSnapshot ||= II.type === EI.b.FullSnapshot || II.type === EI.b.Meta
        })), pI.filter((II => null !== II))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: II,
          endMs: JI,
          counter: iI,
          holdsSnapshot: pI,
          chunkIndex: rI,
          tailedChars: mI
        } = this, EI = {
          text: this.lines.join(""),
          startMs: II,
          endMs: JI,
          counter: iI,
          holdsSnapshot: pI,
          chunkIndex: rI,
          tailedChars: mI
        };
        return this.reset(), EI
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > HI) return null;
        const II = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, II
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new XI, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function hI(II) {
      let {
        text: JI
      } = II;
      return JI.length <= HI
    }

    function ZI(II) {
      const {
        text: JI,
        startMs: iI,
        endMs: pI,
        counter: rI,
        chunkIndex: mI,
        tailedChars: EI
      } = II;
      return EI !== JI.length && hI(II) ? {
        chunkIndex: mI,
        fromChar: EI,
        text: JI.slice(EI),
        startMs: iI,
        endMs: pI,
        summary: rI.finish(0)
      } : null
    }

    function KI(II, JI) {
      let {
        startMs: iI,
        endMs: pI,
        counter: rI,
        holdsSnapshot: mI
      } = II, {
        bytes: EI,
        inflatedBytes: gI
      } = JI;
      return EI.byteLength > MI.c || gI > MI.f ? (console.warn(`Session replay: dropped a ${gI}-byte page recording chunk, over the size limits`), null) : {
        bytes: EI,
        startMs: iI,
        endMs: pI,
        summary: rI.finish(gI),
        holdsSnapshot: mI
      }
    }
    var yI = iI(42838);
    class cI {
      constructor(II, JI, iI, pI, rI) {
        this.uploader = II, this.timing = JI, this.journal = iI, this.packer = pI, this.exit = rI, this.writer = new qI, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(II) {
        this.pack(this.writer.add(II)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const JI = this.journal;
        null === JI || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const II = this.writer.takeTail();
          null !== II && JI.domTail(II)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const II = this.writer.finish();
        this.pack(null === II ? [] : [II])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const II = this.packing[this.packing.length - 1];
        return void 0 !== II ? new Promise((JI => {
          const iI = II.onQueued;
          II.onQueued = () => {
            null === iI || void 0 === iI || iI(), JI()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(II) {
        const JI = II.filter((II => {
            const JI = function(II) {
              let {
                text: JI
              } = II;
              return JI.length <= MI.f || (console.warn(`Session replay: dropped a page recording chunk of ${JI.length} characters, over the size limits`), !1)
            }(II);
            var iI;
            JI || (null === (iI = this.journal) || void 0 === iI || iI.domTailDropped(II.chunkIndex));
            return JI
          })),
          iI = this.journalWorks() && JI.every((II => hI(II))) && this.packing.every((II => II.journalled));
        if (this.timing.packsNow(iI)) {
          for (const II of JI) this.packing.push({
            text: II,
            packed: null,
            journalled: this.tailHolds(II)
          });
          for (const II of [...this.packing]) this.packHere(II);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const pI of JI) {
          const II = null === this.journal ? null : ZI(pI);
          null !== II && this.journal.domTail(II);
          const JI = {
            text: pI,
            packed: null,
            journalled: this.tailHolds(pI)
          };
          this.packing.push(JI), this.packer.pack(pI.text).then((II => {
            JI.packed = II, this.queuePacked()
          }), (() => {
            this.packHere(JI), this.queuePacked()
          }))
        }
      }
      packHere(II) {
        const JI = this.packing.indexOf(II);
        if (!(JI < 0)) try {
          II.packed ??= (0, yI.d)(II.text.text)
        } catch (rI) {
          var iI, pI;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", rI), this.packing.splice(JI, 1), null === (iI = this.journal) || void 0 === iI || iI.domTailDropped(II.text.chunkIndex), null === (pI = II.onQueued) || void 0 === pI || pI.call(II)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(II) {
        return this.journalWorks() && hI(II)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: II,
            packed: JI,
            onQueued: iI
          } = this.packing.shift();
          this.enqueue(II.chunkIndex, KI(II, JI)), null === iI || void 0 === iI || iI()
        }
      }
      enqueue(II, JI) {
        var iI, pI;
        if (null === JI) return void(null === (pI = this.journal) || void 0 === pI || pI.domTailDropped(II));
        const {
          startMs: rI,
          endMs: mI,
          summary: EI,
          holdsSnapshot: gI
        } = JI, wI = JI.bytes.buffer, MI = {
          startMs: rI,
          endMs: mI,
          byteLength: wI.byteLength,
          summary: EI
        }, uI = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: wI,
          meta: {
            type: "dom",
            chunk: MI
          },
          dropLast: gI
        };
        if (null !== (iI = this.exit) && void 0 !== iI && iI.takes(wI.byteLength)) return void this.exit.send(uI, II);
        const xI = this.uploader.enqueue(uI);
        var kI, eI;
        null === xI ? null === (kI = this.journal) || void 0 === kI || kI.domTailDropped(II) : null === (eI = this.journal) || void 0 === eI || eI.domQueued(xI, wI, MI, II)
      }
    }
    var nI = iI(42857),
      CI = iI(42872),
      FI = iI(6252),
      NI = iI(42865),
      AI = iI(9698),
      VI = iI(42869),
      bI = iI(42882),
      WI = iI(42884),
      GI = iI(42887);

    function jI() {
      return (0, VI.e)().manifestUrl
    }
    const oI = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class fI {
      constructor(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = JI, this.sendEnabled = iI, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...oI,
          ...pI
        };
        const rI = Math.round((0, NI.b)());
        this.manifest = {
          recordingId: II,
          startedAtMs: rI,
          endedAtMs: rI,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(II, JI, iI) {
        const pI = {
            sequence: II,
            ...JI,
            startMs: Math.round(JI.startMs),
            endMs: Math.round(JI.endMs),
            ...null === iI ? {} : {
              parts: iI
            }
          },
          rI = this.manifest.videoSegments.findIndex((JI => JI.sequence === II)); - 1 === rI ? this.manifest.videoSegments.push(pI) : this.manifest.videoSegments[rI] = pI, this.sendSoon()
      }
      setStill(II, JI) {
        var iI, pI;
        II > (null !== (iI = null === (pI = this.manifest.still) || void 0 === pI ? void 0 : pI.atMs) && void 0 !== iI ? iI : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(II),
          sequence: JI
        }, this.sendSoon())
      }
      addTelemetrySegment(II, JI, iI) {
        this.manifest.telemetrySegments.push({
          sequence: II,
          startMs: Math.round(JI),
          endMs: Math.round(iI)
        }), this.sendSoon()
      }
      addDomSegment(II) {
        this.pendingDom.add(II), this.sendSoon(2e3)
      }
      addCreatorGrant(II, JI) {
        this.creatorGrants.set(II, JI)
      }
      gameJoined(II) {
        this.gameLeft(), this.manifest.games.push({
          ...II,
          joinedAtMs: Math.round((0, NI.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(II) {
        const JI = this.manifest.games.at(-1);
        return !(!JI || (null === II ? null !== JI.leftAtMs : JI.gameNameWithVariation !== II)) && (JI.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(II) {
        const JI = this.manifest.games.at(-1);
        JI && null === JI.leftAtMs && (JI[II] = !0)
      }
      updateCurrentStay(II) {
        var JI, iI, pI;
        const rI = this.manifest.games.at(-1);
        if (!rI || null !== rI.leftAtMs) return !1;
        const mI = (0, AI.j)(rI.furthestStep, II.furthestStep),
          EI = Math.max(null !== (JI = rI.unboundKeyPresses) && void 0 !== JI ? JI : 0, null !== (iI = II.unboundKeyPresses) && void 0 !== iI ? iI : 0);
        return (mI !== rI.furthestStep || EI !== (null !== (pI = rI.unboundKeyPresses) && void 0 !== pI ? pI : 0)) && (void 0 !== mI && (rI.furthestStep = mI), EI > 0 && (rI.unboundKeyPresses = EI), !0)
      }
      gameLeft() {
        const II = this.manifest.games.at(-1);
        II && null === II.leftAtMs && (II.leftAtMs = Math.round((0, NI.b)()))
      }
      sendSoon() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(II, (() => []))
      }
      sendShortly(II) {
        this.schedule(1e3, II)
      }
      send() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var JI;
        if (this.sending) return void(this.queuedSend = sI(null !== (JI = this.queuedSend) && void 0 !== JI ? JI : [], II));
        const iI = this.prepareSend(II);
        null !== iI && (this.sending = !0, this.postInTurn(iI).then((II => {
          this.sending = !1, this.retries = "retryLater" === II ? this.retries + 1 : 0;
          const JI = this.queuedSend;
          null !== JI ? (this.queuedSend = null, this.send(JI)) : "retryLater" === II && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: iI
          }
          of null !== (JI = this.prepareSend(II)) && void 0 !== JI ? JI : []) {
          var JI;
          bI.h.sendBeacon(jI(), JSON.stringify(iI)) || (0, WI.e)(jI(), iI)
        }
      }
      async postInTurn(II) {
        for (const {
            request: JI,
            items: iI
          }
          of II) {
          const II = await (0, WI.e)(jI(), JI);
          if ("retryLater" === II) return II;
          for (const JI of iI) JI.ack("uploaded" === II);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(II, JI) {
        const iI = Date.now() + II;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= iI) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const pI = setTimeout((() => {
          this.send(JI())
        }), II);
        this.sendTimer = {
          timer: pI,
          dueMs: iI
        }
      }
      prepareSend(II) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, NI.b)());
        const JI = this.pendingItems(II);
        return this.options.onSend({
          ...this.manifest,
          games: JI.flatMap((II => "games" === II.list ? [II.value] : []))
        }), (0, GI.d)(this.requestBase(this.manifest.endedAtMs), JI)
      }
      requestBase(II) {
        const {
          recordingId: JI,
          startedAtMs: iI,
          still: pI
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: JI,
            startedAtMs: iI,
            endedAtMs: II,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === pI ? {} : {
              still: pI
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(II) {
        const JI = [];
        for (const pI of this.creatorGrants.values()) this.ackedGrants.has(pI) || JI.push({
          list: "creatorGrants",
          value: pI,
          ack: () => {
            this.ackedGrants.add(pI)
          }
        });
        for (const pI of this.manifest.games) {
          const II = JSON.stringify(pI);
          this.ackedGames.get(pI) !== II && JI.push({
            list: "games",
            value: {
              ...pI
            },
            ack: () => {
              this.ackedGames.set(pI, II)
            }
          })
        }
        for (const pI of this.manifest.videoSegments) this.ackedVideo.get(pI.sequence) !== pI && JI.push({
          list: "videoSegments",
          value: pI,
          ack: II => {
            this.ackedVideo.set(pI.sequence, pI), II && this.options.onListed({
              list: "videoSegments",
              value: pI
            })
          }
        });
        const iI = new Set;
        for (const pI of this.manifest.telemetrySegments) iI.add(pI.sequence), this.ackedTelemetry.has(pI) || JI.push({
          list: "telemetrySegments",
          value: pI,
          ack: II => {
            this.ackedTelemetry.add(pI), II && this.options.onListed({
              list: "telemetrySegments",
              value: pI
            })
          }
        });
        for (const pI of this.pendingDom) JI.push({
          list: "domSegments",
          value: pI,
          ack: II => {
            this.pendingDom.delete(pI), II && this.options.onListed({
              list: "domSegments",
              value: pI
            })
          }
        });
        for (const pI of sI([], II)) iI.has(pI.sequence) || JI.push({
          list: "telemetrySegments",
          value: pI,
          ack: () => {}
        });
        return JI
      }
    }

    function sI(II, JI) {
      const iI = [...II];
      for (const pI of JI) iI.some((II => II.sequence === pI.sequence)) || iI.push({
        sequence: pI.sequence,
        startMs: Math.round(pI.startMs),
        endMs: Math.round(pI.endMs)
      });
      return iI
    }
    class tI {
      constructor(II, JI, iI, pI) {
        this.manifest = II, this.uploader = JI, this.journal = iI, this.leaving = pI
      }
      takes(II) {
        return this.leaving() && II <= CI.d
      }
      send(II, JI) {
        var iI;
        const pI = this.uploader.takeSequence("dom"),
          {
            chunk: rI
          } = II.meta;
        null === (iI = this.journal) || void 0 === iI || iI.domQueued(pI, II.bytes, rI, JI);
        const mI = this.manifest.requestBase(Math.max(Math.round((0, NI.b)()), rI.endMs)),
          EI = {
            ...mI,
            manifest: {
              ...mI.manifest,
              domSegments: [{
                sequence: pI,
                ...rI
              }]
            },
            domChunks: [(0, FI.l)(new Uint8Array(II.bytes))]
          };
        (0, WI.e)(jI(), EI).then((JI => {
          var iI;
          "uploaded" === JI ? null === (iI = this.journal) || void 0 === iI || iI.domSettled(pI) : this.uploader.enqueue({
            ...II,
            sequence: pI
          })
        }))
      }
    }
    var SI = iI(5811),
      TI = iI(114),
      dI = iI(121),
      aI = iI(32),
      OI = iI(7347);
    const YI = {
      logStats: !1
    };

    function RI(II) {
      const JI = aI.g.getItem(II);
      return "number" === typeof JI && Number.isFinite(JI) ? JI : null
    }

    function QI(II, JI, iI, pI) {
      const rI = aI.g.getItem(II);
      return rI === JI ? [(0, TI.getOperatingSystem)()] : rI === iI ? [] : pI
    }

    function UI(II) {
      const JI = aI.g.getItem("replayGrab");
      return "stream" === JI ? [(0, SI.c)()] : "videoFrame" === JI || "bitmap" === JI ? [] : II
    }
    var lI = iI(38613),
      vI = iI(1592),
      zI = iI(42894),
      BI = iI(42898);

    function IJ(II) {
      return `replayJoiner/${II}`
    }
    class JJ {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bI.h;
        this.baseUrl = II, this.keepalive = JI
      }
      postPart(II, JI) {
        const iI = (0, zI.g)(II, JI),
          pI = lI.q + (0, lI.x)(iI.size);
        return this.post(lI.i, iI, iI.size, pI, II.sequence)
      }
      finish(II) {
        const JI = JSON.stringify(II);
        return this.post(lI.c, JI, (0, bI.k)(JI), 2 * lI.q, II.sequence)
      }
      release(II) {
        return !this.keepalive.isInFlight(IJ(II.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${lI.m}`, JSON.stringify(II))
      }
      async post(II, JI, iI, pI, rI) {
        const mI = `${this.baseUrl}${II}`,
          EI = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JI,
            signal: (0, vI.v)(pI)
          },
          gI = iI <= bI.e ? await this.keepalive.fetch(mI, EI, iI, IJ(rI)) : await fetch(mI, EI);
        if (!gI.ok) throw new BI.c(`Part joiner ${II} failed with ${gI.status}`, gI.status);
        return await gI.json()
      }
    }

    function iJ(II) {
      return {
        releaseUrl: `${II.url}${lI.m}`,
        token: II.token,
        relay: {
          url: `${II.url}${lI.k}`,
          maxBytes: lI.f
        }
      }
    }
    var pJ = iI(7359);

    function rJ(II) {
      return {
        ...II,
        videoSegments: [],
        telemetrySegments: [],
        games: II.games.map((II => ({
          ...II
        })))
      }
    }
    class mJ {
      constructor(II, JI, iI, pI) {
        var rI;
        this.journal = II, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: JI.recordingId,
          uploadToken: JI.uploadToken,
          expiresAtMs: JI.expiresAtMs,
          nextVideoSequence: 0,
          manifest: rJ(iI),
          endpoints: pI,
          lateUploadUntilMs: JI.expiresAtMs + CI.g,
          ...void 0 === JI.partJoiner ? {} : {
            partJoiner: iJ(JI.partJoiner)
          }
        }, null === (rI = navigator.locks) || void 0 === rI || rI.request((0, pJ.n)(JI.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(II) {
        this.record.manifest = rJ(II), this.putRecording()
      }
      videoQueued(II, JI) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, JI + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), II, JI)
      }
      videoPartLanded(II, JI, iI) {
        this.landedVideo.set(II, {
          segmentId: II,
          ...JI
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: II,
          ...JI
        }, iI)
      }
      telemetryQueued(II, JI, iI, pI) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: II,
          startMs: iI,
          endMs: pI,
          bytes: JI
        })
      }
      videoUploaded(II) {
        this.journal.removeVideoChunks(this.record.recordingId, II)
      }
      videoSettled(II) {
        this.landedVideo.delete(II), this.journal.removeVideo(this.record.recordingId, II)
      }
      telemetryLanded(II, JI, iI, pI) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: II,
          startMs: iI,
          endMs: pI,
          bytes: JI,
          landed: !0
        })
      }
      telemetrySettled(II) {
        this.journal.removeTelemetry(this.record.recordingId, II)
      }
      domQueued(II, JI, iI, pI) {
        var rI;
        this.record.nextDomSequence = Math.max(null !== (rI = this.record.nextDomSequence) && void 0 !== rI ? rI : 0, II + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: II,
          chunk: iI,
          bytes: JI
        }, pI)
      }
      domTail(II) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...II
        })
      }
      domTailDropped(II) {
        this.journal.removeDomTail(this.record.recordingId, II)
      }
      domLanded(II, JI) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: II,
          chunk: JI,
          bytes: null
        })
      }
      domSettled(II) {
        this.journal.removeDom(this.record.recordingId, II)
      }
      timelineQueued(II) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: II.uuid,
          event: II
        })
      }
      timelineSettled(II) {
        this.journal.removeTimeline(this.record.recordingId, II)
      }
      setMarker() {
        aI.g.setItem(pJ.i, !0)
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
    class EJ {
      constructor(II) {
        this.deps = II, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(II) {
        document.addEventListener("visibilitychange", (() => {
          const II = document.hidden;
          this.deps.writeEvent(II ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: II
          }), II ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: II
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: II
        }), window.addEventListener("pagehide", (II => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), II.persisted || this.deps.releaseJoined()
        }), {
          signal: II
        })
      }
      flushTelemetryOnExit() {
        const II = performance.now();
        II - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = II)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((II => {
          let {
            sequence: JI,
            meta: iI
          } = II;
          return "telemetry" === iI.type ? [{
            sequence: JI,
            startMs: iI.startMs,
            endMs: iI.endMs
          }] : []
        }))
      }
    }
    var gJ = iI(41562),
      wJ = iI.n(gJ);

    function MJ() {
      return wJ()('/*! For license information please see sessionReplayVideo.worker.8faed0f5.worker.js.LICENSE.txt */\n(()=>{var II={11:()=>{}},JI={};function iI(pI){var rI=JI[pI];if(void 0!==rI)return rI.exports;var mI=JI[pI]={exports:{}};return II[pI](mI,mI.exports,iI),mI.exports}(()=>{var II,JI=Object.getPrototypeOf?II=>Object.getPrototypeOf(II):II=>II.__proto__;iI.t=function(pI,rI){if(1&rI&&(pI=this(pI)),8&rI)return pI;if("object"===typeof pI&&pI){if(4&rI&&pI.__esModule)return pI;if(16&rI&&"function"===typeof pI.then)return pI}var mI=Object.create(null);iI.r(mI);var EI={};II=II||[null,JI({}),JI([]),JI(JI)];for(var gI=2&rI&&pI;"object"==typeof gI&&!~II.indexOf(gI);gI=JI(gI))Object.getOwnPropertyNames(gI).forEach((II=>EI[II]=()=>pI[II]));return EI.default=()=>pI,iI.d(mI,EI),mI}})(),iI.d=(II,JI)=>{for(var pI in JI)iI.o(JI,pI)&&!iI.o(II,pI)&&Object.defineProperty(II,pI,{enumerable:!0,get:JI[pI]})},iI.o=(II,JI)=>Object.prototype.hasOwnProperty.call(II,JI),iI.r=II=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(II,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(II,"__esModule",{value:!0})};let pI=Date.now()-performance.now();function rI(){const II=performance.now(),JI=Date.now();return Math.abs(JI-(II+pI))>20&&(pI=JI-II),II+pI}class mI{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(II){const JI=rI()-II;(JI<this.offsetMs||JI-this.offsetMs>1e3)&&(this.offsetMs=JI)}recordingMs(II){return II/1e3+this.offsetMs}}const EI=[66,88,70,80];function gI(II){return 8+II}function wI(II){const JI=new Uint8Array(function(II){return II.reduce(((II,JI)=>II+gI(JI.bytes.byteLength)),9)}(II)),iI=new DataView(JI.buffer);JI.set(EI,0),iI.setUint8(4,1),iI.setUint32(5,II.length,!0);let pI=9,rI=9+8*II.length;for(const mI of II)iI.setUint32(pI,Math.max(0,Math.round(mI.offsetMs)),!0),iI.setUint32(pI+4,mI.bytes.byteLength,!0),JI.set(new Uint8Array(mI.bytes),rI),pI+=8,rI+=mI.bytes.byteLength;return JI.buffer}const MI=[...[.7,.6,.5,.42,.35].map((II=>({width:640,quality:II}))),{width:480,quality:.35},{width:360,quality:.35}],uI=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function xI(){return new kI(MI,28e3)}class kI{constructor(II,JI){this.steps=II,this.targetBytes=JI,this.index=0}get step(){return this.steps[this.index]}record(II){II>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):II<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class eI{constructor(II){this.post=II,this.full=xI(),this.small=new kI(uI,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(II,JI){if(this.due(II.timestamp))try{this.start(PI(II,II.displayWidth,II.displayHeight,this.full.step.width),null,JI)}catch(iI){this.fail(iI)}}offerEncoded(II,JI,iI,pI){if(this.due(iI))try{this.start(II,JI.slice(0),pI)}catch(rI){this.fail(rI)}}due(II){return!(this.failed||this.encoding||II-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=II,!0)}start(II,JI,iI){const pI=PI(II,II.width,II.height,this.small.step.width);this.encoding=!0,this.encode(II,JI,pI,iI).finally((()=>{this.encoding=!1}))}async encode(II,JI,iI,pI){try{const[rI,mI]=await Promise.all([null!==JI&&void 0!==JI?JI:this.encodeFull(II),iI.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(mI.size);const EI=mI.size<=8192?await mI.arrayBuffer():null;this.post({type:"still",bytes:rI,small:EI,atMs:pI},null===EI?[rI]:[rI,EI])}catch(rI){this.fail(rI)}}async encodeFull(II){const JI=await II.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(JI.size),JI.arrayBuffer()}fail(II){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",II)}}function PI(II,JI,iI,pI){const rI=Math.min(pI,JI),mI=Math.max(1,Math.round(iI*rI/JI)),EI=new OffscreenCanvas(rI,mI),gI=EI.getContext("2d");if(null===gI)throw new Error("no 2D context");return gI.drawImage(II,0,0,rI,mI),EI}class DI{constructor(II,JI){this.plan=II,this.post=JI,this.ladder=xI(),this.clock=new mI,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new eI(JI)}handleFrame(II,JI,iI){if(this.clock.noteArrival(JI/1e3),this.stopped||this.encoding||this.hidden)return void II.close();const pI=this.clock.recordingMs(JI),rI=this.pack,mI=null===rI||this.endsPack(rI,pI)?this.ladder.step.width:rI.maxWidth;let EI;try{if(EI=PI(II,II.width,II.height,mI),function(II){const JI=PI(II,II.width,II.height,16),iI=JI.getContext("2d");if(null===iI)return!1;const{data:pI}=iI.getImageData(0,0,JI.width,JI.height);for(let rI=0;rI<pI.length;rI+=4)if(0!==pI[rI]||0!==pI[rI+1]||0!==pI[rI+2])return!1;return!0}(EI))return void(null!==rI&&this.endsPack(rI,pI)&&this.flush())}catch(gI){return void this.fail(gI)}finally{II.close()}this.encoding=!0,this.encode(EI,{atMs:pI,timestampUs:JI,maxWidth:mI,generation:this.generation},iI).finally((()=>{this.encoding=!1}))}setHidden(II){this.hidden=II,II&&this.flush()}flush(){this.generation++;const II=this.pack;if(this.pack=null,null===II||0===II.frames.length)return;const JI=this.nextJournalId++,iI=wI(II.frames);this.post({type:"videoSegmentOpened",journalId:JI}),this.post({type:"videoPart",journalId:JI,index:0,bytes:iI,meta:{startMs:II.startMs,endMs:II.lastMs+II.frameMs,width:II.width,height:II.height,codec:"jpeg"},completeUntilUs:II.lastUs,completeUntilIndex:null},[iI]),this.post({type:"videoSegmentClosed",journalId:JI,parts:1})}endsPack(II,JI){return JI-II.startMs>=this.plan.segmentDurationMs||II.frames.length>=this.plan.maxFrames}async encode(II,JI,iI){try{const pI=await II.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});JI.maxWidth===this.ladder.step.width&&this.ladder.record(pI.size);const rI=await pI.arrayBuffer();if(this.stopped)return;null===iI||this.hidden||JI.generation!==this.generation?null===iI&&null!==this.pack&&this.endsPack(this.pack,JI.atMs)&&this.flush():this.add(rI,JI,iI,II),this.still.offerEncoded(II,rI,JI.timestampUs,JI.atMs)}catch(pI){this.fail(pI)}}add(II,JI,iI,pI){var rI;let{atMs:mI,timestampUs:EI,maxWidth:wI}=JI;const MI=gI(II.byteLength),uI=this.pack;if(null!==uI&&(uI.width!==pI.width||uI.height!==pI.height||this.endsPack(uI,mI)||uI.bytes+MI>this.plan.maxBytes)&&this.flush(),9+MI>this.plan.maxBytes)return;const xI=null!==(rI=this.pack)&&void 0!==rI?rI:{startMs:mI,lastMs:mI,lastUs:EI,frameMs:0,maxWidth:wI,width:pI.width,height:pI.height,bytes:9,frames:[]};xI.frames.push({offsetMs:mI-xI.startMs,bytes:II}),xI.bytes+=MI,xI.lastMs=mI,xI.lastUs=EI,xI.frameMs=1e3/iI,this.pack=xI}fail(II){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${II instanceof Error?II.message:String(II)}`}))}}const LI="bloxdSessionReplayTails";const XI=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function HI(II){return new Promise(((JI,iI)=>{II.onsuccess=()=>{JI(II.result)},II.onerror=()=>{iI(II.error)}}))}function qI(II){return new Promise(((JI,iI)=>{II.oncomplete=()=>{JI()},II.onerror=()=>{iI(II.error)},II.onabort=()=>{var JI;iI(null!==(JI=II.error)&&void 0!==JI?JI:new Error("IndexedDB transaction aborted"))}}))}function hI(II){return IDBKeyRange.bound([II],[II,[]])}function ZI(II,JI){return IDBKeyRange.bound([II,JI],[II,JI,[]])}class KI{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(II){this.write(["recordings"],(JI=>{JI.objectStore("recordings").put(II)}))}putVideoSequence(II,JI,iI){this.write(["recordings","videoSequences"],(pI=>{pI.objectStore("recordings").put(II),pI.objectStore("videoSequences").put({recordingId:II.recordingId,segmentId:JI,sequence:iI})}))}appendVideo(II,JI){this.write(["videoHeaders","videoChunks"],(iI=>{iI.objectStore("videoHeaders").put(II);const pI=iI.objectStore("videoChunks");for(const II of JI)pI.put(II)}))}putVideoProgress(II,JI){this.write(["videoProgress","videoChunks"],(iI=>{if(iI.objectStore("videoProgress").put(II),JI>0){const{recordingId:pI,segmentId:rI}=II;iI.objectStore("videoChunks").delete(IDBKeyRange.bound([pI,rI,0],[pI,rI,JI],!1,!0))}}))}removeVideoChunks(II,JI){this.write(["videoChunks"],(iI=>{iI.objectStore("videoChunks").delete(ZI(II,JI))}))}removeVideo(II,JI){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(iI=>{iI.objectStore("videoHeaders").delete([II,JI]),iI.objectStore("videoChunks").delete(ZI(II,JI)),iI.objectStore("videoSequences").delete([II,JI]),iI.objectStore("videoProgress").delete([II,JI])}))}putTelemetry(II){this.write(["telemetry"],(JI=>{JI.objectStore("telemetry").put(II)}))}removeTelemetry(II,JI){this.write(["telemetry"],(iI=>{iI.objectStore("telemetry").delete([II,JI])}))}putDom(II){this.write(["dom"],(JI=>{JI.objectStore("dom").put(II)}))}queueDom(II,JI,iI){this.write(["recordings","dom","domTail"],(pI=>{pI.objectStore("recordings").put(II),pI.objectStore("dom").put(JI),pI.objectStore("domTail").delete(ZI(JI.recordingId,iI))}),(pI=>{console.warn(`Session replay couldn\'t journal page recording chunk ${JI.sequence}; a closing tab may lose it.`,pI),this.write(["recordings","domTail"],(pI=>{pI.objectStore("recordings").put(II),pI.objectStore("domTail").delete(ZI(JI.recordingId,iI))}))}))}putDomTail(II){this.tailRecordings.add(II.recordingId),this.write(["domTail"],(JI=>{JI.objectStore("domTail").put(II)}))}removeDomTail(II,JI){this.write(["domTail"],(iI=>{iI.objectStore("domTail").delete(ZI(II,JI))}))}removeDom(II,JI){this.write(["dom"],(iI=>{iI.objectStore("dom").delete([II,JI])}))}putTimeline(II){this.write(["timeline"],(JI=>{JI.objectStore("timeline").put(II)}))}removeTimeline(II,JI){0!==JI.length&&this.write(["timeline"],(iI=>{const pI=iI.objectStore("timeline");for(const rI of JI)pI.delete([II,rI])}))}async listRecordings(){const II=await this.open();return await HI(II.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(II){const JI=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),iI=hI(II.recordingId),pI=II=>HI(JI.objectStore(II).getAll(iI)),[rI,mI,EI,gI,wI,MI,uI,xI]=await Promise.all([pI("videoHeaders"),pI("videoChunks"),pI("videoSequences"),pI("videoProgress"),pI("telemetry"),pI("dom"),pI("domTail"),pI("timeline")]);return{recording:II,telemetry:wI,dom:MI,domTails:uI,timeline:xI,video:rI.map((II=>{var JI,iI,pI;return{header:II,sequence:null!==(JI=null===(iI=EI.find((JI=>JI.segmentId===II.segmentId)))||void 0===iI?void 0:iI.sequence)&&void 0!==JI?JI:null,progress:null!==(pI=gI.find((JI=>JI.segmentId===II.segmentId)))&&void 0!==pI?pI:null,chunks:mI.filter((JI=>JI.segmentId===II.segmentId))}}))}}async deleteRecording(II){const JI=(await this.open()).transaction([...XI],"readwrite");JI.objectStore("recordings").delete(II);for(const iI of XI.slice(1))JI.objectStore(iI).delete(hI(II));await qI(JI)}async forgetSent(II,JI){const iI=(await this.open()).transaction([...XI],"readwrite"),{recordingId:pI}=II;iI.objectStore("recordings").put(II);for(const rI of JI.videoSegmentIds)iI.objectStore("videoHeaders").delete([pI,rI]),iI.objectStore("videoChunks").delete(ZI(pI,rI)),iI.objectStore("videoSequences").delete([pI,rI]),iI.objectStore("videoProgress").delete([pI,rI]);for(const rI of JI.telemetrySequences)iI.objectStore("telemetry").delete([pI,rI]);for(const rI of JI.domSequences)iI.objectStore("dom").delete([pI,rI]);for(const rI of JI.domTailChunks)iI.objectStore("domTail").delete(ZI(pI,rI));for(const rI of JI.timelineUuids)iI.objectStore("timeline").delete([pI,rI]);await qI(iI)}write(II,JI){let iI=arguments.length>2&&void 0!==arguments[2]?arguments[2]:II=>{this.fail(II)};if(this.failed)return;const pI=pI=>{try{var rI;const mI=pI.transaction(II,"readwrite");JI(mI),null===(rI=mI.commit)||void 0===rI||rI.call(mI),qI(mI).catch(iI)}catch(mI){iI(mI)}};null===this.db?this.open().then(pI,(II=>{this.fail(II)})):pI(this.db)}fail(II){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",II),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const II=II=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",II)};try{const JI=this.db.transaction(["domTail"],"readwrite");for(const II of this.tailRecordings)JI.objectStore("domTail").delete(hI(II));qI(JI).catch(II)}catch(JI){II(JI)}}open(){return this.opening??=new Promise(((II,JI)=>{const iI=indexedDB.open(LI,5);iI.onupgradeneeded=II=>{const JI=iI.result;II.oldVersion<1&&(JI.createObjectStore("recordings",{keyPath:"recordingId"}),JI.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),JI.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),JI.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),JI.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),II.oldVersion<2&&JI.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),II.oldVersion<3&&JI.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),II.oldVersion<4&&JI.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),JI.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let pI=!1;iI.onblocked=()=>{pI=!0,JI(new Error("An older tab holds the upload journal at an earlier version"))},iI.onsuccess=()=>{pI?iI.result.close():(this.db=iI.result,this.db.onversionchange=()=>{var II;this.dropTails(),null===(II=this.db)||void 0===II||II.close(),this.db=null,this.opening=null},II(iI.result))},iI.onerror=()=>{JI(iI.error)}})),this.opening}}const yI=.56,cI=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:yI},{fpsScale:.5,areaScale:yI},{fpsScale:1/3,areaScale:yI},{fpsScale:1/6,areaScale:yI},{fpsScale:0,areaScale:yI}];function nI(II,JI){const{maxFps:iI,maxMacroblocks:pI}=II;return{maxFps:Math.max(Math.min(2,iI),Math.round(iI*JI.fpsScale)),maxMacroblocks:Math.max(Math.min(510,pI),Math.floor(pI*JI.areaScale))}}class CI{constructor(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:cI.length-1;this.lowestLevel=II,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return cI[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(II){this.firstSampleMs??=II.nowMs;const JI=null!==II.pingMs&&II.pingMs>300,iI=II.nowMs-this.firstSampleMs>=3e4;iI&&(null!==II.gameFps&&II.gameFps<24||JI)?this.gameStrugglingSinceMs??=II.nowMs:this.gameStrugglingSinceMs=null,iI&&II.encoderBackpressureDrops>0?this.backpressureSinceMs??=II.nowMs:this.backpressureSinceMs=null;const pI=null!==this.backpressureSinceMs&&II.nowMs-this.backpressureSinceMs>=3e3,rI=pI||null!==this.gameStrugglingSinceMs&&II.nowMs-this.gameStrugglingSinceMs>=1e4,mI=this.steppedDownForGameFps?45:24,EI=0===II.encoderBackpressureDrops&&!JI&&(null===II.gameFps||II.gameFps>=mI);return rI?(this.healthySinceMs=null,this.level<this.lowestLevel&&II.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=II.nowMs,this.lastChangeReason=pI?"encoderBackpressure":JI?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):EI&&0!==this.level?(this.healthySinceMs??=II.nowMs,II.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=II.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function FI(II,JI){return II.width===JI.width&&II.height===JI.height}function NI(II){return Math.max(2,2*Math.floor(II/2))}function AI(II){return Math.ceil(II.width/16)*Math.ceil(II.height/16)}function VI(II,JI,iI){const pI=II.bitrate*AI(JI)/II.maxMacroblocks;return iI*Math.min(II.bitrate,Math.max(II.minBitrate,pI/iI))}class bI{constructor(II){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/II}setMaxFps(II){const JI=1e3/II;this.nextDueMs+=JI-this.intervalMs,this.intervalMs=JI}shouldKeep(II){return!(II<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=II-this.nextDueMs>this.intervalMs?II+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const WI=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],GI=["variable","constant"],jI=["realtime","quality"],oI=["quality","realtime"];class fI{constructor(){this.canvas=null,this.context=null}scale(II,JI){if(II.displayWidth===JI.width&&II.displayHeight===JI.height)return II;return this.contextFor(JI).drawImage(II,0,0,JI.width,JI.height),new VideoFrame(this.canvas,{timestamp:II.timestamp,alpha:"discard"})}contextFor(II){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(II.width,II.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===II.width&&this.canvas.height===II.height||(this.canvas.width=II.width,this.canvas.height=II.height),this.context}}function sI(II){if(!II)throw new Error("Assertion failed.")}const tI=Math.PI/180,SI=(Math.PI,[1,0,0,0,1,0,0,0,1]),TI=II=>{const JI=II*tI,iI=Math.round(Math.cos(JI)),pI=Math.round(Math.sin(JI));return[iI,pI,0,-pI,iI,0,0,0,1]},dI=(II,JI)=>[1,0,0,0,1,0,II,JI,1],aI=(II,JI)=>{const iI=new Array(9);for(let pI=0;pI<3;pI++)for(let rI=0;rI<3;rI++)iI[3*pI+rI]=II[3*pI]*JI[rI]+II[3*pI+1]*JI[3+rI]+II[3*pI+2]*JI[6+rI];return iI},OI=II=>II&&II[II.length-1],YI=II=>II>=0&&II<2**32,RI=II=>{let JI=0;for(;0===II.readBits(1)&&JI<32;)JI++;if(JI>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<JI)-1+II.readBits(JI)},QI=II=>{const JI=RI(II);return 0===(1&JI)?-(JI>>1):JI+1>>1},UI=II=>II.constructor===Uint8Array?II:ArrayBuffer.isView(II)?new Uint8Array(II.buffer,II.byteOffset,II.byteLength):new Uint8Array(II),lI=II=>II.constructor===DataView?II:ArrayBuffer.isView(II)?new DataView(II.buffer,II.byteOffset,II.byteLength):new DataView(II),vI="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const JI=new Uint8Array(3*II.length);let iI=0;for(let pI=0;pI<II.length;pI++){let rI=II.charCodeAt(pI);if(rI<128)JI[iI++]=rI;else if(rI<2048)JI[iI++]=192|rI>>6,JI[iI++]=128|63&rI;else if(rI<55296||rI>57343)JI[iI++]=224|rI>>12,JI[iI++]=128|rI>>6&63,JI[iI++]=128|63&rI;else{const mI=pI+1<II.length?II.charCodeAt(pI+1):0;rI<56320&&mI>=56320&&mI<=57343?(rI=65536+(rI-55296<<10)+(mI-56320),pI++,JI[iI++]=240|rI>>18,JI[iI++]=128|rI>>12&63,JI[iI++]=128|rI>>6&63,JI[iI++]=128|63&rI):(JI[iI++]=239,JI[iI++]=191,JI[iI++]=189)}}return JI.slice(0,iI)}},zI=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new vI),BI={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},IJ={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},JJ={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},iJ=II=>!II||null==II.primaries&&null==II.transfer&&null==II.matrix&&null==II.fullRange,pJ=II=>II instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&II instanceof SharedArrayBuffer||ArrayBuffer.isView(II);class rJ{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let II;const JI=new Promise((JI=>{let iI=!1;II=()=>{iI||(JI(),this.pending--,iI=!0)}})),iI=this.currentPromise;return this.currentPromise=JI,this.pending++,await iI,II}}const mJ=()=>{let II,JI;return{promise:new Promise(((iI,pI)=>{II=iI,JI=pI})),resolve:II,reject:JI}},EJ=II=>{throw new Error(`Unexpected value: ${II}`)},gJ=(II,JI,iI,pI)=>{iI>>>=0,iI&=16777215,pI?(II.setUint8(JI,255&iI),II.setUint8(JI+1,iI>>>8&255),II.setUint8(JI+2,iI>>>16&255)):(II.setUint8(JI,iI>>>16&255),II.setUint8(JI+1,iI>>>8&255),II.setUint8(JI+2,255&iI))},wJ="und",MJ=II=>{let JI=0;for(;0!==II;)II&=II-1,JI++;return JI},uJ=/^[a-z]{3}$/,xJ=1e6*(1+Number.EPSILON);const kJ=(async()=>{})().constructor,eJ=II=>II instanceof kJ||II instanceof Promise||"function"===typeof II?.then,PJ=function*(II){for(const JI in II){const iI=II[JI];void 0!==iI&&(yield{key:JI,value:iI})}},DJ=II=>"number"===typeof II&&!Number.isNaN(II),LJ=II=>{sI(Number.isInteger(II.num)),sI(Number.isInteger(II.den)),sI(0!==II.den);let JI=Math.abs(II.num),iI=Math.abs(II.den);for(;0!==iI;){const II=JI%iI;JI=iI,iI=II}const pI=JI||1;return{num:II.num/pI,den:II.den/pI}};new Map,new Map;const XJ=II=>Array.isArray(II)?II:[II];class HJ{constructor(){this._listeners=new Map}on(II,JI,iI){this._listeners.has(II)||this._listeners.set(II,new Set);const pI={Hx:JI,once:iI?.once??!1};return this._listeners.get(II).add(pI),()=>{this._listeners.get(II)?.delete(pI)}}_emit(){for(var II=arguments.length,JI=new Array(II),iI=0;iI<II;iI++)JI[iI]=arguments[iI];const[pI,rI]=JI,mI=this._listeners.get(pI);if(mI)for(const gI of mI){try{gI.Hx(rI)}catch(EI){console.error(EI)}gI.once&&mI.delete(gI)}}}const qJ=II=>null!==II&&"object"===typeof II&&Object.getPrototypeOf(II)===Object.prototype&&Object.values(II).every((II=>"string"===typeof II));class hJ{constructor(II,JI){if(this.data=II,this.mimeType=JI,!(II instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof JI)throw new TypeError("mimeType must be a string.")}}class ZJ{constructor(II,JI,iI,pI){if(this.data=II,this.mimeType=JI,this.name=iI,this.description=pI,!(II instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==JI&&"string"!==typeof JI)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==iI&&"string"!==typeof iI)throw new TypeError("name, when provided, must be a string.");if(void 0!==pI&&"string"!==typeof pI)throw new TypeError("description, when provided, must be a string.")}}class KJ{constructor(II){this.bytes=II,this.pos=0}seekToByte(II){this.pos=8*II}readBit(){const II=Math.floor(this.pos/8),JI=this.bytes[II]??0,iI=7-(7&this.pos),pI=(JI&1<<iI)>>iI;return this.pos++,pI}readBits(II){if(1===II)return this.readBit();let JI=0;for(let iI=0;iI<II;iI++)JI<<=1,JI|=this.readBit();return JI}writeBits(II,JI){const iI=this.pos+II;for(let pI=this.pos;pI<iI;pI++){const II=Math.floor(pI/8);let rI=this.bytes[II];const mI=7-(7&pI);rI&=~(1<<mI),rI|=(JI&1<<iI-pI-1)>>iI-pI-1<<mI,this.bytes[II]=rI}this.pos=iI}copyBits(II,JI){let iI=0;for(;iI<II-7;iI+=8)this.writeBits(8,JI.readBits(8));const pI=II-iI;pI>0&&this.writeBits(pI,JI.readBits(pI))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const II=this.pos/8,JI=this.bytes[II]??0;return this.pos+=8,JI}skipBits(II){this.pos+=II}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const II=new KJ(this.bytes);return II.pos=this.pos,II}}const yJ=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],cJ=[-1,1,2,3,4,5,6,8],nJ=II=>{const JI=5===II.objectType||29===II.objectType,iI=29===II.objectType,pI=JI?II.outputSampleRate/2:II.outputSampleRate,rI=iI?1:II.outputNumberOfChannels,mI=cJ.indexOf(rI);if(-1===mI)throw new TypeError(`Unsupported number of channels: ${II.outputNumberOfChannels}`);let EI=16;II.objectType>=32&&(EI+=6),15===NJ(pI)&&(EI+=24),JI&&(EI+=9,15===NJ(II.outputSampleRate)&&(EI+=24));const gI=Math.ceil(EI/8),wI=new Uint8Array(gI),MI=new KJ(wI);return CJ(MI,II.objectType),FJ(MI,pI),MI.writeBits(4,mI),JI&&(FJ(MI,II.outputSampleRate),CJ(MI,2)),MI.writeBits(3,0),wI},CJ=(II,JI)=>{JI<32?II.writeBits(5,JI):(II.writeBits(5,31),II.writeBits(6,JI-32))},FJ=(II,JI)=>{const iI=NJ(JI);II.writeBits(4,iI),15===iI&&II.writeBits(24,JI)},NJ=II=>{const JI=yJ.indexOf(II);return-1===JI?15:JI};var AJ;!function(II){II[II.Silent=0]="Silent",II[II.Errors=1]="Errors",II[II.Warnings=2]="Warnings",II[II.Info=3]="Info"}(AJ||(AJ={}));class VJ{constructor(){}static get level(){return VJ._level}static set level(II){if(II!==AJ.Silent&&II!==AJ.Errors&&II!==AJ.Warnings&&II!==AJ.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");VJ._level=II}static get _emitter(){return VJ._emitterInstance??=new HJ}static on(II,JI,iI){return VJ._emitter.on(II,JI,iI)}static _error(){for(var II=arguments.length,JI=new Array(II),iI=0;iI<II;iI++)JI[iI]=arguments[iI];VJ._emitter._emit("error",JI),VJ._level>=AJ.Errors&&console.error(...JI)}static _warn(){for(var II=arguments.length,JI=new Array(II),iI=0;iI<II;iI++)JI[iI]=arguments[iI];VJ._emitter._emit("warn",JI),VJ._level>=AJ.Warnings&&console.warn(...JI)}static _info(){for(var II=arguments.length,JI=new Array(II),iI=0;iI<II;iI++)JI[iI]=arguments[iI];VJ._emitter._emit("info",JI),VJ._level>=AJ.Info&&console.info(...JI)}}VJ._level=AJ.Info,VJ._emitterInstance=null;const bJ=[48e3,44100,32e3],WJ=[24e3,22050,16e3],GJ="Mediabunny v1.61.3";var jJ,oJ;!function(II){II[II.NON_IDR_SLICE=1]="NON_IDR_SLICE",II[II.SLICE_DPA=2]="SLICE_DPA",II[II.SLICE_DPB=3]="SLICE_DPB",II[II.SLICE_DPC=4]="SLICE_DPC",II[II.IDR=5]="IDR",II[II.SEI=6]="SEI",II[II.SPS=7]="SPS",II[II.PPS=8]="PPS",II[II.AUD=9]="AUD",II[II.SPS_EXT=13]="SPS_EXT"}(jJ||(jJ={})),function(II){II[II.RASL_N=8]="RASL_N",II[II.RASL_R=9]="RASL_R",II[II.BLA_W_LP=16]="BLA_W_LP",II[II.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",II[II.VPS_NUT=32]="VPS_NUT",II[II.SPS_NUT=33]="SPS_NUT",II[II.PPS_NUT=34]="PPS_NUT",II[II.AUD_NUT=35]="AUD_NUT",II[II.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",II[II.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(oJ||(oJ={}));const fJ=function*(II){let JI=0,iI=-1;for(;JI<II.length-2;){const pI=II.indexOf(0,JI);if(-1===pI||pI>=II.length-2)break;JI=pI;let rI=0;JI+3<II.length&&0===II[JI+1]&&0===II[JI+2]&&1===II[JI+3]?rI=4:0===II[JI+1]&&1===II[JI+2]&&(rI=3),0!==rI?(-1!==iI&&JI>iI&&(yield{offset:iI,length:JI-iI}),iI=JI+rI,JI=iI):JI++}-1!==iI&&iI<II.length&&(yield{offset:iI,length:II.length-iI})},sJ=II=>31&II,tJ=II=>{const JI=[],iI=II.length;for(let pI=0;pI<iI;pI++)pI+2<iI&&0===II[pI]&&0===II[pI+1]&&3===II[pI+2]?(JI.push(0,0),pI+=2):JI.push(II[pI]);return new Uint8Array(JI)},SJ=(new Uint8Array([0,0,0,1]),(II,JI)=>{const iI=II.reduce(((II,iI)=>II+JI+iI.byteLength),0),pI=new Uint8Array(iI);let rI=0;for(const mI of II){const II=new DataView(pI.buffer,pI.byteOffset,pI.byteLength);switch(JI){case 1:II.setUint8(rI,mI.byteLength);break;case 2:II.setUint16(rI,mI.byteLength,!1);break;case 3:gJ(II,rI,mI.byteLength,!1);break;case 4:II.setUint32(rI,mI.byteLength,!1)}rI+=JI,pI.set(mI,rI),rI+=mI.byteLength}return pI}),TJ=II=>{try{const JI=[],iI=[],pI=[];for(const gI of fJ(II)){const rI=II.subarray(gI.offset,gI.offset+gI.length),mI=sJ(rI[0]);mI===jJ.SPS?JI.push(rI):mI===jJ.PPS?iI.push(rI):mI===jJ.SPS_EXT&&pI.push(rI)}if(0===JI.length)return null;if(0===iI.length)return null;const rI=JI[0],mI=aJ(rI);sI(null!==mI);const EI=100===mI.profileIdc||110===mI.profileIdc||122===mI.profileIdc||144===mI.profileIdc;return{configurationVersion:1,avcProfileIndication:mI.profileIdc,profileCompatibility:mI.constraintFlags,avcLevelIndication:mI.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:JI,pictureParameterSets:iI,chromaFormat:EI?mI.chromaFormatIdc:null,bitDepthLumaMinus8:EI?mI.bitDepthLumaMinus8:null,bitDepthChromaMinus8:EI?mI.bitDepthChromaMinus8:null,sequenceParameterSetExt:EI?pI:null}}catch(JI){return VJ._error("Error building AVC Decoder Configuration Record:",JI),null}},dJ={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},aJ=II=>{try{const JI=tJ(II),iI=new KJ(JI);iI.skipBits(1),iI.skipBits(2);if(7!==iI.readBits(5))return null;const pI=iI.readAlignedByte(),rI=iI.readAlignedByte(),mI=iI.readAlignedByte();RI(iI);let EI=1,gI=0,wI=0,MI=0;if(100===pI||110===pI||122===pI||244===pI||44===pI||83===pI||86===pI||118===pI||128===pI){EI=RI(iI),3===EI&&(MI=iI.readBits(1)),gI=RI(iI),wI=RI(iI),iI.skipBits(1);if(iI.readBits(1))for(let II=0;II<(3!==EI?8:12);II++){if(iI.readBits(1)){const JI=II<6?16:64;let pI=8,rI=8;for(let II=0;II<JI;II++){if(0!==rI){rI=(pI+QI(iI)+256)%256}pI=0===rI?pI:rI}}}}RI(iI);const uI=RI(iI);if(0===uI)RI(iI);else if(1===uI){iI.skipBits(1),QI(iI),QI(iI);const II=RI(iI);for(let JI=0;JI<II;JI++)QI(iI)}RI(iI),iI.skipBits(1);const xI=RI(iI),kI=RI(iI),eI=16*(xI+1),PI=16*(kI+1);let DI=eI,LI=PI;const XI=iI.readBits(1);XI||iI.skipBits(1),iI.skipBits(1);if(iI.readBits(1)){const II=RI(iI),JI=RI(iI),pI=RI(iI),rI=RI(iI);let mI,gI;if(0===(0===MI?EI:0))mI=1,gI=2-XI;else{mI=3===EI?1:2,gI=(1===EI?2:1)*(2-XI)}DI-=mI*(II+JI),LI-=gI*(pI+rI)}let HI=2,qI=2,hI=2,ZI=0,KI={num:1,den:1},yI=null,cI=null,nI=null,CI=null;const FI=iI.pos;if(iI.readBits(1)){if(iI.readBits(1)){const II=iI.readBits(8);if(255===II)KI={num:iI.readBits(16),den:iI.readBits(16)};else{const JI=dJ[II];JI&&(KI=JI)}}iI.readBits(1)&&iI.skipBits(1);if(iI.readBits(1)){iI.skipBits(3),ZI=iI.readBits(1);iI.readBits(1)&&(HI=iI.readBits(8),qI=iI.readBits(8),hI=iI.readBits(8))}iI.readBits(1)&&(RI(iI),RI(iI));iI.readBits(1)&&(iI.skipBits(32),iI.skipBits(32),iI.skipBits(1));const II=iI.readBits(1);II&&OJ(iI);const JI=iI.readBits(1);JI&&OJ(iI),(II||JI)&&iI.skipBits(1),iI.skipBits(1),nI=iI.pos,CI=iI.readBits(1),CI&&(iI.skipBits(1),RI(iI),RI(iI),RI(iI),RI(iI),yI=RI(iI),cI=RI(iI))}if(null===yI){sI(null===cI);if(44!==pI&&86!==pI&&100!==pI&&110!==pI&&122!==pI&&244!==pI||!(16&rI)){const II=xI+1,JI=(2-XI)*(kI+1),iI=ci.find((II=>II.level>=mI))??OI(ci),pI=Math.min(Math.floor(iI.maxDpbMbs/(II*JI)),16);yI=pI,cI=pI}else yI=0,cI=0}return sI(null!==cI),{emulationUnpreventedBytes:JI,profileIdc:pI,constraintFlags:rI,levelIdc:mI,frameMbsOnlyFlag:XI,chromaFormatIdc:EI,bitDepthLumaMinus8:gI,bitDepthChromaMinus8:wI,codedWidth:eI,codedHeight:PI,displayWidth:DI,displayHeight:LI,pixelAspectRatio:KI,colourPrimaries:HI,matrixCoefficients:hI,transferCharacteristics:qI,fullRangeFlag:ZI,numReorderFrames:yI,maxDecFrameBuffering:cI,vuiParametersFlagBitOffset:FI,bitstreamRestrictionFlagBitOffset:nI,bitstreamRestrictionFlag:CI}}catch(JI){return VJ._error("Error parsing AVC SPS:",JI),null}},OJ=II=>{const JI=RI(II);II.skipBits(4),II.skipBits(4);for(let iI=0;iI<=JI;iI++)RI(II),RI(II),II.skipBits(1);II.skipBits(5),II.skipBits(5),II.skipBits(5),II.skipBits(5)},YJ=II=>II>>1&63,RJ=II=>{try{const JI=[],iI=[],pI=[],rI=[];for(const wI of fJ(II)){const mI=II.subarray(wI.offset,wI.offset+wI.length),EI=YJ(mI[0]);EI===oJ.VPS_NUT?JI.push(mI):EI===oJ.SPS_NUT?iI.push(mI):EI===oJ.PPS_NUT?pI.push(mI):EI!==oJ.PREFIX_SEI_NUT&&EI!==oJ.SUFFIX_SEI_NUT||rI.push(mI)}if(0===iI.length||0===pI.length)return null;const mI=(II=>{try{const JI=new KJ(tJ(II));JI.skipBits(16),JI.readBits(4);const iI=JI.readBits(3),pI=JI.readBits(1),{general_profile_space:rI,general_tier_flag:mI,general_profile_idc:EI,general_profile_compatibility_flags:gI,general_constraint_indicator_flags:wI,general_level_idc:MI}=QJ(JI,iI);RI(JI);const uI=RI(JI);let xI=0;3===uI&&(xI=JI.readBits(1));const kI=RI(JI),eI=RI(JI);let PI=kI,DI=eI;if(JI.readBits(1)){const II=RI(JI),iI=RI(JI),pI=RI(JI),rI=RI(JI);let mI=1,EI=1;const gI=0===xI?uI:0;1===gI?(mI=2,EI=2):2===gI&&(mI=2,EI=1),PI-=(II+iI)*mI,DI-=(pI+rI)*EI}const LI=RI(JI),XI=RI(JI);RI(JI);const HI=JI.readBits(1);let qI=0;for(let II=HI?0:iI;II<=iI;II++)RI(JI),qI=RI(JI),RI(JI);RI(JI),RI(JI),RI(JI),RI(JI),RI(JI),RI(JI),JI.readBits(1)&&JI.readBits(1)&&UJ(JI),JI.skipBits(1),JI.skipBits(1),JI.readBits(1)&&(JI.skipBits(4),JI.skipBits(4),RI(JI),RI(JI),JI.skipBits(1));const hI=RI(JI);if(lJ(JI,hI),JI.readBits(1)){const II=RI(JI);for(let iI=0;iI<II;iI++)RI(JI),JI.skipBits(1)}JI.skipBits(1),JI.skipBits(1);let ZI=2,KI=2,yI=2,cI=0,nI=0,CI={num:1,den:1};if(JI.readBits(1)){const II=zJ(JI,iI);CI=II.pixelAspectRatio,ZI=II.colourPrimaries,KI=II.transferCharacteristics,yI=II.matrixCoefficients,cI=II.fullRangeFlag,nI=II.minSpatialSegmentationIdc}return{displayWidth:PI,displayHeight:DI,pixelAspectRatio:CI,colourPrimaries:ZI,transferCharacteristics:KI,matrixCoefficients:yI,fullRangeFlag:cI,maxDecFrameBuffering:qI+1,spsMaxSubLayersMinus1:iI,spsTemporalIdNestingFlag:pI,generalProfileSpace:rI,generalTierFlag:mI,generalProfileIdc:EI,generalProfileCompatibilityFlags:gI,generalConstraintIndicatorFlags:wI,generalLevelIdc:MI,chromaFormatIdc:uI,bitDepthLumaMinus8:LI,bitDepthChromaMinus8:XI,minSpatialSegmentationIdc:nI}}catch(JI){return VJ._error("Error parsing HEVC SPS:",JI),null}})(iI[0]);if(!mI)return null;let EI=0;if(pI.length>0){const II=pI[0],JI=new KJ(tJ(II));JI.skipBits(16),RI(JI),RI(JI),JI.skipBits(1),JI.skipBits(1),JI.skipBits(3),JI.skipBits(1),JI.skipBits(1),RI(JI),RI(JI),QI(JI),JI.skipBits(1),JI.skipBits(1),JI.readBits(1)&&RI(JI),QI(JI),QI(JI),JI.skipBits(1),JI.skipBits(1),JI.skipBits(1),JI.skipBits(1);const iI=JI.readBits(1),rI=JI.readBits(1);EI=iI||rI?iI&&!rI?2:!iI&&rI?3:0:0}const gI=[...JI.length?[{arrayCompleteness:1,nalUnitType:oJ.VPS_NUT,nalUnits:JI}]:[],...iI.length?[{arrayCompleteness:1,nalUnitType:oJ.SPS_NUT,nalUnits:iI}]:[],...pI.length?[{arrayCompleteness:1,nalUnitType:oJ.PPS_NUT,nalUnits:pI}]:[],...rI.length?[{arrayCompleteness:1,nalUnitType:YJ(rI[0][0]),nalUnits:rI}]:[]];return{configurationVersion:1,generalProfileSpace:mI.generalProfileSpace,generalTierFlag:mI.generalTierFlag,generalProfileIdc:mI.generalProfileIdc,generalProfileCompatibilityFlags:mI.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:mI.generalConstraintIndicatorFlags,generalLevelIdc:mI.generalLevelIdc,minSpatialSegmentationIdc:mI.minSpatialSegmentationIdc,parallelismType:EI,chromaFormatIdc:mI.chromaFormatIdc,bitDepthLumaMinus8:mI.bitDepthLumaMinus8,bitDepthChromaMinus8:mI.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:mI.spsMaxSubLayersMinus1+1,temporalIdNested:mI.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:gI}}catch(JI){return VJ._error("Error building HEVC Decoder Configuration Record:",JI),null}},QJ=(II,JI)=>{const iI=II.readBits(2),pI=II.readBits(1),rI=II.readBits(5);let mI=0;for(let uI=0;uI<32;uI++)mI=mI<<1|II.readBits(1);const EI=new Uint8Array(6);for(let uI=0;uI<6;uI++)EI[uI]=II.readBits(8);const gI=II.readBits(8),wI=[],MI=[];for(let uI=0;uI<JI;uI++)wI.push(II.readBits(1)),MI.push(II.readBits(1));if(JI>0)for(let uI=JI;uI<8;uI++)II.skipBits(2);for(let uI=0;uI<JI;uI++)wI[uI]&&II.skipBits(88),MI[uI]&&II.skipBits(8);return{general_profile_space:iI,general_tier_flag:pI,general_profile_idc:rI,general_profile_compatibility_flags:mI,general_constraint_indicator_flags:EI,general_level_idc:gI}},UJ=II=>{for(let JI=0;JI<4;JI++)for(let iI=0;iI<(3===JI?2:6);iI++){if(II.readBits(1)){const iI=Math.min(64,1<<4+(JI<<1));JI>1&&QI(II);for(let JI=0;JI<iI;JI++)QI(II)}else RI(II)}},lJ=(II,JI)=>{const iI=[];for(let pI=0;pI<JI;pI++)iI[pI]=vJ(II,pI,JI,iI)},vJ=(II,JI,iI,pI)=>{let rI=0,mI=0,EI=0;if(0!==JI&&(mI=II.readBits(1)),mI){if(JI===iI){EI=JI-(RI(II)+1)}else EI=JI-1;II.readBits(1),RI(II);const mI=pI[EI]??0;for(let JI=0;JI<=mI;JI++){II.readBits(1)||II.readBits(1)}rI=pI[EI]}else{const JI=RI(II),iI=RI(II);for(let pI=0;pI<JI;pI++)RI(II),II.readBits(1);for(let pI=0;pI<iI;pI++)RI(II),II.readBits(1);rI=JI+iI}return rI},zJ=(II,JI)=>{let iI=2,pI=2,rI=2,mI=0,EI=0,gI={num:1,den:1};if(II.readBits(1)){const JI=II.readBits(8);if(255===JI)gI={num:II.readBits(16),den:II.readBits(16)};else{const II=dJ[JI];II&&(gI=II)}}return II.readBits(1)&&II.readBits(1),II.readBits(1)&&(II.readBits(3),mI=II.readBits(1),II.readBits(1)&&(iI=II.readBits(8),pI=II.readBits(8),rI=II.readBits(8))),II.readBits(1)&&(RI(II),RI(II)),II.readBits(1),II.readBits(1),II.readBits(1),II.readBits(1)&&(RI(II),RI(II),RI(II),RI(II)),II.readBits(1)&&(II.readBits(32),II.readBits(32),II.readBits(1)&&RI(II),II.readBits(1)&&BJ(II,!0,JI)),II.readBits(1)&&(II.readBits(1),II.readBits(1),II.readBits(1),EI=RI(II),RI(II),RI(II),RI(II),RI(II)),{pixelAspectRatio:gI,colourPrimaries:iI,transferCharacteristics:pI,matrixCoefficients:rI,fullRangeFlag:mI,minSpatialSegmentationIdc:EI}},BJ=(II,JI,iI)=>{let pI=!1,rI=!1,mI=!1;JI&&(pI=1===II.readBits(1),rI=1===II.readBits(1),(pI||rI)&&(mI=1===II.readBits(1),mI&&(II.readBits(8),II.readBits(5),II.readBits(1),II.readBits(5)),II.readBits(4),II.readBits(4),mI&&II.readBits(4),II.readBits(5),II.readBits(5),II.readBits(5)));for(let EI=0;EI<=iI;EI++){let JI=!0;1===II.readBits(1)||(JI=1===II.readBits(1));let iI=!1;JI?RI(II):iI=1===II.readBits(1);let EI=1;if(!iI){EI=RI(II)+1}pI&&Ii(II,EI,mI),rI&&Ii(II,EI,mI)}},Ii=(II,JI,iI)=>{for(let pI=0;pI<JI;pI++)RI(II),RI(II),iI&&(RI(II),RI(II)),II.readBits(1)};var Ji;!function(II){II[II.audAllowed=0]="audAllowed",II[II.beforeFirstVcl=1]="beforeFirstVcl",II[II.afterFirstVcl=2]="afterFirstVcl",II[II.eoBitstreamAllowed=3]="eoBitstreamAllowed",II[II.noMoreDataAllowed=4]="noMoreDataAllowed"}(Ji||(Ji={}));const ii=II=>{const JI=lI(II),iI=JI.getUint8(9),pI=JI.getUint16(10,!0),rI=JI.getUint32(12,!0),mI=JI.getInt16(16,!0),EI=JI.getUint8(18);let gI=null;return EI&&(gI=II.subarray(19,21+iI)),{outputChannelCount:iI,preSkip:pI,inputSampleRate:rI,outputGain:mI,channelMappingFamily:EI,channelMappingTable:gI}};var ri;!function(II){II[II.STREAMINFO=0]="STREAMINFO",II[II.VORBIS_COMMENT=4]="VORBIS_COMMENT",II[II.PICTURE=6]="PICTURE"}(ri||(ri={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const mi=[1,2,3,6],Ei=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],gi=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],wi=[16,16,20,20,0,24,24,0],Mi=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],ui=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],xi=[32e3,44100,48e3,0],ki=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],ei=[512,1024,2048,4096],Pi=II=>{const JI=Di(II),iI=lI(II);let pI=JI?4*Math.ceil(JI.frameSize/4):0,rI=null;for(;pI+4<=II.length&&1683496997===iI.getUint32(pI);){const JI=Li(II.subarray(pI));if(!JI)break;rI??=JI,pI+=JI.frameSize}if(JI)return{frameSize:rI?pI:JI.frameSize,sampleRate:JI.sampleRate,numberOfChannels:JI.numberOfChannels,sampleCount:JI.sampleCount,channelLayout:JI.channelLayout,pcmResolution:JI.pcmResolution,bitRate:JI.bitRate,core:JI,hasExtensions:null!==rI};if(!rI?.asset)return null;const{asset:mI}=rI;return{frameSize:pI,sampleRate:mI.sampleRate,numberOfChannels:mI.numberOfChannels,sampleCount:mI.sampleCount,channelLayout:mI.channelLayout,pcmResolution:mI.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Di=II=>{if(II.length<18)return null;if(127!==II[0]||254!==II[1]||128!==II[2]||1!==II[3])return null;const JI=new KJ(II);if(JI.skipBits(32),JI.skipBits(1),31!==JI.readBits(5))return null;const iI=JI.readBits(1),pI=JI.readBits(7)+1;if(pI%8!==0)return null;const rI=JI.readBits(14)+1;if(rI<96)return null;const mI=JI.readBits(6);if(mI>=Mi.length)return null;const EI=Ei[JI.readBits(4)];if(0===EI)return null;const gI=gi[JI.readBits(5)];if(0!==JI.readBits(1))return null;JI.skipBits(4),JI.skipBits(5);const wI=JI.readBits(2);if(3===wI)return null;JI.skipBits(1),iI&&JI.skipBits(16),JI.skipBits(7);const MI=wi[JI.readBits(3)];if(0===MI)return null;const uI=0!==wI;return{frameSize:rI,sampleRate:EI,numberOfChannels:Mi[mI]+(uI?1:0),sampleCount:32*pI,channelLayout:ui[mI]|(uI?8:0),amode:mI,lfePresent:uI,bitRate:gI,pcmResolution:MI}},Li=II=>{if(II.length<10)return null;if(100!==II[0]||88!==II[1]||32!==II[2]||37!==II[3])return null;const JI=new KJ(II);JI.skipBits(32),JI.skipBits(8);const iI=JI.readBits(2),pI=JI.readBits(1),rI=8+4*pI,mI=16+4*pI;JI.skipBits(rI);const EI=JI.readBits(mI)+1,gI={frameSize:EI,asset:null};if(!JI.readBits(1))return gI;const wI=xi[JI.readBits(2)],MI=512*(JI.readBits(3)+1);JI.readBits(1)&&JI.skipBits(36);const uI=JI.readBits(3)+1,xI=JI.readBits(3)+1,kI=[];for(let XI=0;XI<uI;XI++)kI.push(JI.readBits(iI+1));for(const XI of kI)JI.skipBits(8*MJ(XI));if(JI.readBits(1)){JI.skipBits(2);const II=JI.readBits(2)+1<<2,iI=JI.readBits(2)+1;JI.skipBits(iI*II)}for(let XI=0;XI<xI;XI++)JI.skipBits(mI);JI.skipBits(9),JI.skipBits(3),JI.readBits(1)&&JI.skipBits(4),JI.readBits(1)&&JI.skipBits(24),JI.readBits(1)&&JI.skipBits(8*(JI.readBits(10)+1));const eI=JI.readBits(5)+1,PI=ki[JI.readBits(4)],DI=JI.readBits(8)+1;let LI=0;if(JI.readBits(1)&&(DI>2&&JI.skipBits(1),DI>6&&JI.skipBits(1),JI.readBits(1))){const II=JI.readBits(2)+1<<2;LI=JI.readBits(II)}return 0===wI||JI.getBitsLeft()<0?gI:{frameSize:EI,asset:{sampleRate:PI,numberOfChannels:DI,sampleCount:Math.round(MI*PI/wI),channelLayout:LI,pcmResolution:eI}}},Xi=II=>{const JI=new Uint8Array(20),iI=lI(JI);iI.setUint32(0,II.sampleRate),iI.setUint32(4,II.bitRate),iI.setUint32(8,II.bitRate),JI[12]=II.pcmResolution;const pI=II.core&&!II.hasExtensions?1:0,rI=new KJ(JI);return rI.seekToByte(13),rI.writeBits(2,Math.max(ei.indexOf(II.sampleCount),0)),rI.writeBits(5,pI),rI.writeBits(1,II.core?.lfePresent?1:0),rI.writeBits(6,II.core?.amode??0),rI.writeBits(14,II.core?II.core.frameSize-1:0),rI.writeBits(1,0),rI.writeBits(3,0),rI.writeBits(16,II.channelLayout),rI.writeBits(1,0),rI.writeBits(1,0),rI.writeBits(1,0),rI.writeBits(5,0),JI},Hi=["avc","hevc","vp9","av1","vp8","prores"],qi=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Zi=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],Ki=[...Zi,...qi],yi=["webvtt"],ci=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],ni=["ap4x","ap4h","apch","apcn","apcs","apco"],Ci=["dtsc","dtsh","dtsl","dtse"],Fi=II=>{const JI=II.split("."),iI=Number(JI[1]),pI=JI[2],rI=(iI<<5)+Number(pI.slice(0,-1)),mI="H"===pI.slice(-1)?1:0,EI=Number(JI[3]);return[129,rI,(mI<<7)+((8===EI?0:1)<<6)+((12===EI?1:0)<<5)+((JI[4]?Number(JI[4]):0)<<4)+((JI[5]?Number(JI[5][0]):1)<<3)+((JI[5]?Number(JI[5][1]):1)<<2)+(JI[5]?Number(JI[5][2]):0),0]},Ni=/^pcm-([usf])(\\d+)(be)?$/,Ai=II=>{if(sI(qi.includes(II)),"ulaw"===II)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===II)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const JI=Ni.exec(II);let iI;sI(JI),iI="u"===JI[1]?"unsigned":"s"===JI[1]?"signed":"float";return{dataType:iI,sampleSize:Number(JI[2])/8,littleEndian:"be"!==JI[3],silentValue:"pcm-u8"===II?128:0}},Vi=II=>II.startsWith("avc1")||II.startsWith("avc3")?"avc":II.startsWith("hev1")||II.startsWith("hvc1")?"hevc":"vp8"===II?"vp8":II.startsWith("vp09")?"vp9":II.startsWith("av01")?"av1":ni.includes(II)?"prores":"mp3"===II||"mp4a.69"===II||"mp4a.6B"===II||"mp4a.6b"===II||"mp4a.40.34"===II?"mp3":II.startsWith("mp4a.40.")||"mp4a.67"===II?"aac":"opus"===II||"Opus"===II?"opus":"vorbis"===II?"vorbis":"flac"===II?"flac":"ac-3"===II||"ac3"===II?"ac3":"ec-3"===II||"eac3"===II?"eac3":Ci.includes(II)?"dts":"ulaw"===II?"ulaw":"alaw"===II?"alaw":Ni.test(II)?II:"webvtt"===II?"webvtt":null,bi=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...ni],Wi=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,Gi=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,ji=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,oi=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,fi=(II,JI)=>{if(!II)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof II)throw new TypeError("Video chunk metadata must be an object.");if(!II.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof II.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof II.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!bi.some((JI=>II.decoderConfig.codec.startsWith(JI))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(II.decoderConfig.codedWidth)||II.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(II.decoderConfig.codedHeight)||II.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==II.decoderConfig.displayAspectWidth&&(!Number.isInteger(II.decoderConfig.displayAspectWidth)||II.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==II.decoderConfig.displayAspectHeight&&(!Number.isInteger(II.decoderConfig.displayAspectHeight)||II.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==II.decoderConfig.displayAspectWidth!==(void 0!==II.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==II.decoderConfig.description&&!pJ(II.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==II.decoderConfig.colorSpace){const{colorSpace:JI}=II.decoderConfig;if("object"!==typeof JI)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const iI=Object.keys(BI);if(null!=JI.primaries&&!iI.includes(JI.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${iI.join(", ")}.`);const pI=Object.keys(IJ);if(null!=JI.transfer&&!pI.includes(JI.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${pI.join(", ")}.`);const rI=Object.keys(JJ);if(null!=JI.matrix&&!rI.includes(JI.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${rI.join(", ")}.`);if(null!=JI.fullRange&&"boolean"!==typeof JI.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(II.decoderConfig.codec.startsWith("avc1")||II.decoderConfig.codec.startsWith("avc3")){if(!Wi.test(II.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(II.decoderConfig.codec.startsWith("hev1")||II.decoderConfig.codec.startsWith("hvc1")){if(!Gi.test(II.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(II.decoderConfig.codec.startsWith("vp8")){if("vp8"!==II.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(II.decoderConfig.codec.startsWith("vp09")){if(!ji.test(II.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(II.decoderConfig.codec.startsWith("av01")){if(!oi.test(II.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(ni.some((JI=>II.decoderConfig.codec.startsWith(JI)))&&!ni.some((JI=>II.decoderConfig.codec===JI)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${ni.join(", ")}.`);if(null!==JI&&Vi(II.decoderConfig.codec)!==JI)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${II.decoderConfig.codec}\' does not fit to the track codec \'${JI}\'.`)},si=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],ti=(II,JI)=>{if(!II)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof II)throw new TypeError("Audio chunk metadata must be an object.");if(!II.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof II.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof II.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!si.some((JI=>II.decoderConfig.codec.startsWith(JI))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(II.decoderConfig.sampleRate)||II.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(II.decoderConfig.numberOfChannels)||II.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==II.decoderConfig.description&&!pJ(II.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(II.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==II.decoderConfig.codec&&"mp4a.6B"!==II.decoderConfig.codec&&"mp4a.6b"!==II.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(II.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(II.decoderConfig.codec.startsWith("mp3")||II.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==II.decoderConfig.codec&&"mp4a.69"!==II.decoderConfig.codec&&"mp4a.6B"!==II.decoderConfig.codec&&"mp4a.6b"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(II.decoderConfig.codec.startsWith("opus")){if("opus"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(II.decoderConfig.description&&II.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(II.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!II.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(II.decoderConfig.codec.startsWith("flac")){if("flac"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const JI=42;if(!II.decoderConfig.description||II.decoderConfig.description.byteLength<JI)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(II.decoderConfig.codec.startsWith("ac-3")||II.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(II.decoderConfig.codec.startsWith("ec-3")||II.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(II.decoderConfig.codec.startsWith("dts")){if(!Ci.includes(II.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Ci.join(", ")}.`)}else if((II.decoderConfig.codec.startsWith("pcm")||II.decoderConfig.codec.startsWith("ulaw")||II.decoderConfig.codec.startsWith("alaw"))&&!qi.includes(II.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${qi.join(", ")}).`);if(null!==JI&&Vi(II.decoderConfig.codec)!==JI)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${II.decoderConfig.codec}\' does not fit to the track codec \'${JI}\'.`)},Si=II=>{if(!II)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof II)throw new TypeError("Subtitle metadata must be an object.");if(!II.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof II.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof II.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var Ti;!function(II){II[II.FrameCount=1]="FrameCount",II[II.FileSize=2]="FileSize",II[II.Toc=4]="Toc"}(Ti||(Ti={}));class di{constructor(II,JI,iI,pI,rI){this.bytes=II,this.view=JI,this.offset=iI,this.start=pI,this.end=rI,this.bufferPos=pI-iI}static tempFromBytes(II){return new di(II,lI(II),0,0,II.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(II){this.bufferPos=II-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(II){this.bufferPos+=II}slice(II){let JI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-II;if(II<this.start||II+JI>this.end)throw new RangeError("Slicing outside of original slice.");return new di(this.bytes,this.view,this.offset,II,II+JI)}}const ai=(II,JI)=>{if(II.filePos<II.start||II.filePos+JI>II.end)throw new RangeError(`Tried reading [${II.filePos}, ${II.filePos+JI}), but slice is [${II.start}, ${II.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Oi=(II,JI)=>{ai(II,JI);const iI=II.bytes.subarray(II.bufferPos,II.bufferPos+JI);return II.bufferPos+=JI,iI};var Yi,Ri;!function(II){II[II.Unsynchronisation=128]="Unsynchronisation",II[II.ExtendedHeader=64]="ExtendedHeader",II[II.ExperimentalIndicator=32]="ExperimentalIndicator",II[II.Footer=16]="Footer"}(Yi||(Yi={})),function(II){II[II.ISO_8859_1=0]="ISO_8859_1",II[II.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",II[II.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",II[II.UTF_8=3]="UTF_8"}(Ri||(Ri={}));class Qi{constructor(II){this.mutex=new rJ,this.trackTimestampInfo=new WeakMap,this.output=II}onTrackClose(II){}validateTimestamp(II,JI,iI){let pI=this.trackTimestampInfo.get(II);if(pI){if(iI&&(pI.maxTimestampBeforeLastKeyPacket=pI.maxTimestamp),null!==pI.maxTimestampBeforeLastKeyPacket&&JI<pI.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${JI}s, but largest timestamp is ${pI.maxTimestampBeforeLastKeyPacket}s.`);pI.maxTimestamp=Math.max(pI.maxTimestamp,JI)}else{if(!iI)throw new Error("First packet must be a key packet.");pI={maxTimestamp:JI,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(II,pI)}}}const Ui=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const li=II=>{const JI=Math.floor(II/36e5),iI=Math.floor(II%36e5/6e4),pI=Math.floor(II%6e4/1e3),rI=II%1e3;return JI.toString().padStart(2,"0")+":"+iI.toString().padStart(2,"0")+":"+pI.toString().padStart(2,"0")+"."+rI.toString().padStart(3,"0")};class vi{constructor(II){this.writer=II,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(II){this.helperView.setUint32(0,II,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(II){this.helperView.setUint32(0,Math.floor(II/2**32),!1),this.helperView.setUint32(4,II,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(II){for(let JI=0;JI<II.length;JI++)this.helperView.setUint8(JI%8,II.charCodeAt(JI)),JI%8===7&&this.writer.write(this.helper);II.length%8!==0&&this.writer.write(this.helper.subarray(0,II.length%8))}writeBox(II){if(this.offsets.set(II,this.writer.getPos()),II.contents&&!II.children)this.writeBoxHeader(II,II.size??II.contents.byteLength+8),this.writer.write(II.contents);else{const JI=this.writer.getPos();if(this.writeBoxHeader(II,0),II.contents&&this.writer.write(II.contents),II.children)for(const rI of II.children)rI&&this.writeBox(rI);const iI=this.writer.getPos(),pI=II.size??iI-JI;this.writer.seek(JI),this.writeBoxHeader(II,pI),this.writer.seek(iI)}}writeBoxHeader(II,JI){this.writeU32(II.largeSize?1:JI),this.writeAscii(II.type),II.largeSize&&this.writeU64(JI)}measureBoxHeader(II){return 8+(II.largeSize?8:0)}patchBox(II){const JI=this.offsets.get(II);sI(void 0!==JI);const iI=this.writer.getPos();this.writer.seek(JI),this.writeBox(II),this.writer.seek(iI)}measureBox(II){if(II.contents&&!II.children){return this.measureBoxHeader(II)+II.contents.byteLength}{let JI=this.measureBoxHeader(II);if(II.contents&&(JI+=II.contents.byteLength),II.children)for(const iI of II.children)iI&&(JI+=this.measureBox(iI));return JI}}}const zi=new Uint8Array(8),Bi=new DataView(zi.buffer),Ip=II=>[(II%256+256)%256],Jp=II=>(Bi.setUint16(0,II,!1),[zi[0],zi[1]]),ip=II=>(Bi.setInt16(0,II,!1),[zi[0],zi[1]]),pp=II=>(Bi.setUint32(0,II,!1),[zi[1],zi[2],zi[3]]),rp=II=>(Bi.setUint32(0,II,!1),[zi[0],zi[1],zi[2],zi[3]]),mp=II=>(Bi.setInt32(0,II,!1),[zi[0],zi[1],zi[2],zi[3]]),Ep=II=>(Bi.setUint32(0,Math.floor(II/2**32),!1),Bi.setUint32(4,II,!1),[zi[0],zi[1],zi[2],zi[3],zi[4],zi[5],zi[6],zi[7]]),gp=II=>(Bi.setInt32(0,Math.floor(II/2**32),!1),Bi.setUint32(4,II,!1),[zi[0],zi[1],zi[2],zi[3],zi[4],zi[5],zi[6],zi[7]]),wp=II=>(Bi.setInt16(0,256*II,!1),[zi[0],zi[1]]),Mp=II=>(Bi.setInt32(0,65536*II,!1),[zi[0],zi[1],zi[2],zi[3]]),xp=II=>(Bi.setInt32(0,2**30*II,!1),[zi[0],zi[1],zi[2],zi[3]]),kp=(II,JI)=>{const iI=[];let pI=II;do{let II=127&pI;pI>>=7,iI.length>0&&(II|=128),iI.push(II),void 0!==JI&&JI--}while(pI>0||JI);return iI.reverse()},ep=function(II){let JI=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const iI=Array(II.length).fill(null).map(((JI,iI)=>II.charCodeAt(iI)));return JI&&iI.push(0),iI},Pp=II=>[Mp(II[0]),Mp(II[1]),xp(II[2]),Mp(II[3]),Mp(II[4]),xp(II[5]),Mp(II[6]),Mp(II[7]),xp(II[8])],Dp=(II,JI,iI)=>({type:II,contents:JI&&new Uint8Array(JI.flat(10)),children:iI}),Lp=(II,JI,iI,pI,rI)=>Dp(II,[Ip(JI),pp(iI),pI??[]],rI),Xp=()=>Dp("styp",[ep("iso5"),rp(0),ep("iso5"),ep("iso6"),ep("mp41"),ep("cmfc"),ep("dash")]),Hp=(II,JI)=>{const iI=Math.max(0,II.minWrittenTimestamp);let pI=Math.max(0,II.maxWrittenEndTimestamp-iI);return Number.isFinite(pI)||(pI=0),Lp("sidx",1,0,[rp(1),rp(Ur),Ep(vr(iI,Ur)),Ep(0),Jp(0),Jp(1),rp(2147483647&JI),rp(vr(pI,Ur)),rp(0)])},qp=II=>({type:"mdat",largeSize:II}),hp=II=>Dp("moov",void 0,[Zp(II.creationTime,II.trackDatas),...II.trackDatas.map((JI=>Kp(JI,II.creationTime))),II.isFragmented?Mr(II.trackDatas):null,yr(II)]),Zp=(II,JI)=>{const iI=Math.max(0,...JI.map((II=>Math.max(0,vr(zr(II),Ur)+vr(II.startTimestampOffset??0,Ur))))),pI=Math.max(0,...JI.map((II=>II.track.id)))+1,rI=!YI(II)||!YI(iI),mI=rI?Ep:rp;return Lp("mvhd",+rI,0,[mI(II),mI(II),rp(Ur),mI(iI),Mp(1),wp(1),Array(10).fill(0),Pp(SI),Array(24).fill(0),rp(pI)])},Kp=(II,JI)=>{const iI=lr(II),pI=null!==II.startTimestampOffset&&0!==II.startTimestampOffset;return Dp("trak",void 0,[yp(II,JI),pI?cp(II):null,np(II,JI),void 0!==iI.name?Dp("udta",void 0,[Dp("name",[...zI.encode(iI.name)])]):null])},yp=(II,JI)=>{const iI=Math.max(0,vr(zr(II),Ur)+vr(II.startTimestampOffset??0,Ur)),pI=!YI(JI)||!YI(iI),rI=pI?Ep:rp;let mI;if("video"===II.type&&II.track.metadata.transformationMatrix)mI=II.track.metadata.transformationMatrix;else if("video"===II.type){const{rotation:JI,flip:iI}=II.track.metadata;mI=((II,JI,iI)=>{const[pI,rI,,mI,EI]=II,gI=Math.abs(pI)*JI+Math.abs(mI)*iI,wI=Math.abs(rI)*JI+Math.abs(EI)*iI;return aI(aI(dI(-JI/2,-iI/2),II),dI(gI/2,wI/2))})(aI(TI(JI??0),[iI?-1:1,0,0,0,1,0,0,0,1]),II.info.width,II.info.height)}else mI=SI;let EI=2;!1!==II.track.metadata.disposition?.default&&(EI|=1);const gI="video"===II.type?0:"audio"===II.type?1:"subtitle"===II.type?2:EJ(II);return Lp("tkhd",+pI,EI,[rI(JI),rI(JI),rp(II.track.id),rp(0),rI(iI),Array(8).fill(0),Jp(0),Jp(gI),wp("audio"===II.type?1:0),Jp(0),Pp(mI),Mp("video"===II.type?II.info.width:0),Mp("video"===II.type?II.info.height:0)])},cp=II=>{const JI=II.startTimestampOffset;if(sI(null!==JI),JI>0){const iI=vr(JI,Ur),pI=vr(zr(II),Ur),rI=!YI(iI)||!YI(pI),mI=rI?Ep:rp,EI=rI?gp:mp;return Dp("edts",void 0,[Lp("elst",rI?1:0,0,[rp(2),mI(iI),EI(-1),Mp(1),mI(pI),EI(0),Mp(1)])])}{const pI=vr(-JI,II.timescale),rI=Math.max(0,vr(zr(II),Ur)+vr(JI,Ur)),mI=!((iI=pI)>=-(2**31)&&iI<2**31)||!YI(rI),EI=mI?Ep:rp,gI=mI?gp:mp;return Dp("edts",void 0,[Lp("elst",mI?1:0,0,[rp(1),EI(rI),gI(pI),Mp(1)])])}var iI},np=(II,JI)=>Dp("mdia",void 0,[Cp(II,JI),Ap(!0,Fp[II.type],Np[II.type]),Vp(II)]),Cp=(II,JI)=>{const iI=vr(zr(II),II.timescale),pI=!YI(JI)||!YI(iI),rI=pI?Ep:rp;return Lp("mdhd",+pI,0,[rI(JI),rI(JI),rp(II.timescale),rI(iI),Jp(sr(II.track.metadata.languageCode??wJ)),Jp(0)])},Fp={video:"vide",audio:"soun",subtitle:"text"},Np={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Ap=function(II,JI,iI){let pI=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Lp("hdlr",0,0,[II?ep("mhlr"):rp(0),ep(JI),ep(pI),rp(0),rp(0),ep(iI,!0)])},Vp=II=>Dp("minf",void 0,[bp[II.type](),Wp(),op(II)]),bp={video:()=>Lp("vmhd",0,1,[Jp(0),Jp(0),Jp(0),Jp(0)]),audio:()=>Lp("smhd",0,0,[Jp(0),Jp(0)]),subtitle:()=>Lp("nmhd",0,0)},Wp=()=>Dp("dinf",void 0,[Gp()]),Gp=()=>Lp("dref",0,0,[rp(1)],[jp()]),jp=()=>Lp("url ",0,1),op=II=>{const JI=II.compositionTimeOffsetTable.length>1||II.compositionTimeOffsetTable.some((II=>0!==II.sampleCompositionTimeOffset));return Dp("stbl",void 0,[fp(II),ir(II),JI?gr(II):null,JI?wr(II):null,rr(II),mr(II),Er(II),pr(II)])},fp=II=>{let JI;if("video"===II.type)JI=sp(br(II.track.source._codec,II.info.decoderConfig.codec),II);else if("audio"===II.type){const iI=Gr(II.track.source._codec,II.info.decoderConfig.codec,II.muxer.isQuickTime);sI(iI),JI=ap(iI,II)}else"subtitle"===II.type&&(JI=Jr(or[II.track.source._codec],II));return sI(JI),Lp("stsd",0,0,[rp(1)],[JI])},sp=(II,JI)=>Dp(II,[Array(6).fill(0),Jp(1),Jp(0),Jp(0),Array(12).fill(0),Jp(JI.info.width),Jp(JI.info.height),rp(4718592),rp(4718592),rp(0),Jp(1),Ip(18),ep(GJ),Array(13).fill(0),Jp(JI.info.hasAlphaChannel?32:24),ip(65535)],[Wr[JI.track.source._codec]?.(JI)??null,Sp(JI),iJ(JI.info.decoderConfig.colorSpace)?null:Tp(JI),tp(JI)]),tp=II=>0===II.avgBitrate&&0===II.maxBitrate?null:Dp("btrt",[rp(0),rp(II.maxBitrate),rp(II.avgBitrate)]),Sp=II=>II.info.pixelAspectRatio.num===II.info.pixelAspectRatio.den?null:Dp("pasp",[rp(II.info.pixelAspectRatio.num),rp(II.info.pixelAspectRatio.den)]),Tp=II=>{const JI=II.info.decoderConfig.colorSpace;return Dp("colr",[ep(II.muxer.isQuickTime?"nclc":"nclx"),Jp(null!=JI?.primaries?BI[JI.primaries]:2),Jp(null!=JI?.transfer?IJ[JI.transfer]:2),Jp(null!=JI?.matrix?JJ[JI.matrix]:2),II.muxer.isQuickTime?[]:Ip((JI?.fullRange?1:0)<<7)])},dp=II=>{if(!II.info.decoderConfig)return null;const JI=II.info.decoderConfig,iI=JI.codec.split("."),pI=Number(iI[1]),rI=Number(iI[2]),mI=(Number(iI[3])<<4)+((iI[4]?Number(iI[4]):1)<<1)+(iI[8]?Number(iI[8]):Number(JI.colorSpace?.fullRange??0)),EI=iI[5]?Number(iI[5]):JI.colorSpace?.primaries?BI[JI.colorSpace.primaries]:1,gI=iI[6]?Number(iI[6]):JI.colorSpace?.transfer?IJ[JI.colorSpace.transfer]:1,wI=iI[7]?Number(iI[7]):JI.colorSpace?.matrix?JJ[JI.colorSpace.matrix]:1;return Lp("vpcC",1,0,[Ip(pI),Ip(rI),Ip(mI),Ip(EI),Ip(gI),Ip(wI),Jp(0)])},ap=(II,JI)=>{let iI,pI=0,rI=16;const mI=qi.includes(JI.track.source._codec);if(mI){const II=JI.track.source._codec,{sampleSize:iI}=Ai(II);rI=8*iI,rI>16&&(pI=1)}if(JI.muxer.isQuickTime&&(pI=1),0===pI)iI=[Array(6).fill(0),Jp(1),Jp(pI),Jp(0),rp(0),Jp(JI.info.numberOfChannels),Jp(rI),Jp(0),Jp(0),Jp(JI.info.sampleRate<65536?JI.info.sampleRate:0),Jp(0)];else{const II=mI?0:-2;iI=[Array(6).fill(0),Jp(1),Jp(pI),Jp(0),rp(0),Jp(JI.info.numberOfChannels),Jp(Math.min(rI,16)),ip(II),Jp(0),Jp(JI.info.sampleRate<65536?JI.info.sampleRate:0),Jp(0),mI?[rp(1),rp(rI/8),rp(JI.info.numberOfChannels*rI/8)]:[rp(0),rp(0),rp(0)],rp(2)]}return Dp(II,iI,[jr(JI.track.source._codec,JI.muxer.isQuickTime)?.(JI)??null,tp(JI)])},Op=II=>{let JI;switch(II.track.source._codec){case"aac":JI=64;break;case"mp3":JI=107;break;case"vorbis":JI=221;break;default:throw new Error(`Unhandled audio codec: ${II.track.source._codec}`)}let iI=[...Ip(JI),...Ip(21),...pp(0),...rp(II.maxBitrate),...rp(II.avgBitrate)];if(II.info.decoderConfig.description){const JI=UI(II.info.decoderConfig.description);iI=[...iI,...Ip(5),...kp(JI.byteLength),...JI]}return iI=[...Jp(1),...Ip(0),...Ip(4),...kp(iI.length),...iI,...Ip(6),...Ip(1),...Ip(2)],iI=[...Ip(3),...kp(iI.length),...iI],Lp("esds",0,0,iI)},Yp=II=>Dp("wave",void 0,[Rp(II),Qp(II),Dp("\\0\\0\\0\\0")]),Rp=II=>Dp("frma",[ep(Gr(II.track.source._codec,II.info.decoderConfig.codec,II.muxer.isQuickTime))]),Qp=II=>{const{littleEndian:JI}=Ai(II.track.source._codec);return Dp("enda",[Jp(+JI)])},Up=II=>{let JI=II.info.numberOfChannels,iI=3840,pI=II.info.sampleRate,rI=0,mI=0,EI=new Uint8Array(0);const gI=II.info.decoderConfig?.description;if(gI){sI(gI.byteLength>=18);const II=UI(gI),wI=ii(II);JI=wI.outputChannelCount,iI=wI.preSkip,pI=wI.inputSampleRate,rI=wI.outputGain,mI=wI.channelMappingFamily,wI.channelMappingTable&&(EI=wI.channelMappingTable)}return Dp("dOps",[Ip(0),Ip(JI),Jp(iI),rp(pI),ip(rI),Ip(mI),...EI])},lp=II=>{const JI=II.info.decoderConfig?.description;sI(JI);const iI=UI(JI);return Lp("dfLa",0,0,[...iI.subarray(4)])},vp=II=>{const{littleEndian:JI,sampleSize:iI}=Ai(II.track.source._codec);return Lp("pcmC",0,0,[Ip(+JI),Ip(8*iI)])},zp=II=>{sI(II.info.primingPacket);const JI=(II=>{if(II.length<7)return null;if(11!==II[0]||119!==II[1])return null;const JI=new KJ(II);JI.skipBits(16),JI.skipBits(16);const iI=JI.readBits(2);if(3===iI)return null;const pI=JI.readBits(6),rI=JI.readBits(5);if(rI>8)return null;const mI=JI.readBits(3),EI=JI.readBits(3);return 0!==(1&EI)&&1!==EI&&JI.skipBits(2),0!==(4&EI)&&JI.skipBits(2),2===EI&&JI.skipBits(2),{fscod:iI,bsid:rI,bsmod:mI,acmod:EI,lfeon:JI.readBits(1),bitRateCode:Math.floor(pI/2)}})(II.info.primingPacket.data);if(!JI)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const iI=new Uint8Array(3),pI=new KJ(iI);return pI.writeBits(2,JI.fscod),pI.writeBits(5,JI.bsid),pI.writeBits(3,JI.bsmod),pI.writeBits(3,JI.acmod),pI.writeBits(1,JI.lfeon),pI.writeBits(5,JI.bitRateCode),pI.writeBits(5,0),Dp("dac3",[...iI])},Bp=II=>{sI(II.info.primingPacket);const JI=(II=>{if(II.length<6)return null;if(11!==II[0]||119!==II[1])return null;const JI=new KJ(II);JI.skipBits(16);const iI=JI.readBits(2);if(JI.skipBits(3),0!==iI&&2!==iI)return null;const pI=JI.readBits(11),rI=JI.readBits(2);let mI,EI=0;3===rI?(EI=JI.readBits(2),mI=3):mI=JI.readBits(2);const gI=JI.readBits(3),wI=JI.readBits(1),MI=JI.readBits(5);if(MI<11||MI>16)return null;const uI=mi[mI];let xI;return xI=rI<3?bJ[rI]/1e3:WJ[EI]/1e3,{dataRate:Math.round((pI+1)*xI/(16*uI)),substreams:[{fscod:rI,fscod2:EI,bsid:MI,bsmod:0,acmod:gI,lfeon:wI,numDepSub:0,chanLoc:0}]}})(II.info.primingPacket.data);if(!JI)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let iI=16;for(const EI of JI.substreams)iI+=23,EI.numDepSub>0?iI+=9:iI+=1;const pI=Math.ceil(iI/8),rI=new Uint8Array(pI),mI=new KJ(rI);mI.writeBits(13,JI.dataRate),mI.writeBits(3,JI.substreams.length-1);for(const EI of JI.substreams)mI.writeBits(2,EI.fscod),mI.writeBits(5,EI.bsid),mI.writeBits(1,0),mI.writeBits(1,0),mI.writeBits(3,EI.bsmod),mI.writeBits(3,EI.acmod),mI.writeBits(1,EI.lfeon),mI.writeBits(3,0),mI.writeBits(4,EI.numDepSub),EI.numDepSub>0?mI.writeBits(9,EI.chanLoc):mI.writeBits(1,0);return Dp("dec3",[...rI])},Ir=II=>{sI(II.info.primingPacket);const JI=Pi(II.info.primingPacket.data);if(!JI)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Dp("ddts",[...Xi(JI)])},Jr=(II,JI)=>Dp(II,[Array(6).fill(0),Jp(1)],[fr[JI.track.source._codec](JI),tp(JI)]),ir=II=>Lp("stts",0,0,[rp(II.timeToSampleTable.length),II.timeToSampleTable.map((II=>[rp(II.sampleCount),rp(II.sampleDelta)]))]),pr=II=>{if(II.samples.every((II=>"key"===II.type)))return null;const JI=[...II.samples.entries()].filter((II=>{let[,JI]=II;return"key"===JI.type}));return Lp("stss",0,0,[rp(JI.length),JI.map((II=>{let[JI]=II;return rp(JI+1)}))])},rr=II=>Lp("stsc",0,0,[rp(II.compactlyCodedChunkTable.length),II.compactlyCodedChunkTable.map((II=>[rp(II.firstChunk),rp(II.samplesPerChunk),rp(1)]))]),mr=II=>{if("audio"===II.type&&II.info.requiresPcmTransformation){const{sampleSize:JI}=Ai(II.track.source._codec);return Lp("stsz",0,0,[rp(JI*II.info.numberOfChannels),rp(II.samples.reduce(((JI,iI)=>JI+vr(iI.duration,II.timescale)),0))])}return Lp("stsz",0,0,[rp(0),rp(II.samples.length),II.samples.map((II=>rp(II.size)))])},Er=II=>II.finalizedChunks.length>0&&OI(II.finalizedChunks).offset>=2**32?Lp("co64",0,0,[rp(II.finalizedChunks.length),II.finalizedChunks.map((II=>Ep(II.offset)))]):Lp("stco",0,0,[rp(II.finalizedChunks.length),II.finalizedChunks.map((II=>rp(II.offset)))]),gr=II=>Lp("ctts",1,0,[rp(II.compositionTimeOffsetTable.length),II.compositionTimeOffsetTable.map((II=>[rp(II.sampleCount),mp(II.sampleCompositionTimeOffset)]))]),wr=II=>{let JI=1/0,iI=-1/0,pI=1/0,rI=-1/0;sI(II.compositionTimeOffsetTable.length>0),sI(II.samples.length>0);for(let EI=0;EI<II.compositionTimeOffsetTable.length;EI++){const pI=II.compositionTimeOffsetTable[EI];JI=Math.min(JI,pI.sampleCompositionTimeOffset),iI=Math.max(iI,pI.sampleCompositionTimeOffset)}for(let EI=0;EI<II.samples.length;EI++){const JI=II.samples[EI];pI=Math.min(pI,vr(JI.timestamp,II.timescale)),rI=Math.max(rI,vr(JI.timestamp+JI.duration,II.timescale))}const mI=Math.max(-JI,0);return rI>=2**31?null:Lp("cslg",0,0,[mp(mI),mp(JI),mp(iI),mp(pI),mp(rI)])},Mr=II=>Dp("mvex",void 0,II.map(ur)),ur=II=>Lp("trex",0,0,[rp(II.track.id),rp(1),rp(0),rp(0),rp(0)]),xr=(II,JI)=>Dp("moof",void 0,[kr(II),...JI.map(Pr)]),kr=II=>Lp("mfhd",0,0,[rp(II)]),er=II=>{let JI=0,iI=0;const pI="delta"===II.type;return iI|=+pI,JI|=pI?1:2,JI<<24|iI<<16},Pr=II=>Dp("traf",void 0,[Dr(II),Lr(II),Xr(II)]),Dr=II=>{sI(II.currentChunk);let JI=0;JI|=8,JI|=16,JI|=32,JI|=131072;const iI=II.currentChunk.samples[1]??II.currentChunk.samples[0],pI={duration:iI.timescaleUnitsToNextSample,size:iI.size,flags:er(iI)};return Lp("tfhd",0,131128,[rp(II.track.id),rp(pI.duration),rp(pI.size),rp(pI.flags)])},Lr=II=>(sI(II.currentChunk),Lp("tfdt",1,0,[Ep(vr(II.currentChunk.startTimestamp,II.timescale))])),Xr=II=>{sI(II.currentChunk);const JI=II.currentChunk.samples.map((II=>II.timescaleUnitsToNextSample)),iI=II.currentChunk.samples.map((II=>II.size)),pI=II.currentChunk.samples.map(er),rI=II.currentChunk.samples.map((JI=>vr(JI.timestamp-JI.decodeTimestamp,II.timescale))),mI=new Set(JI),EI=new Set(iI),gI=new Set(pI),wI=new Set(rI),MI=2===gI.size&&pI[0]!==pI[1],uI=mI.size>1,xI=EI.size>1,kI=!MI&&gI.size>1,eI=wI.size>1||[...wI].some((II=>0!==II));let PI=0;return PI|=1,PI|=4*+MI,PI|=256*+uI,PI|=512*+xI,PI|=1024*+kI,PI|=2048*+eI,Lp("trun",1,PI,[rp(II.currentChunk.samples.length),rp(II.currentChunk.offset-II.currentChunk.moofOffset||0),MI?rp(pI[0]):[],II.currentChunk.samples.map(((II,mI)=>[uI?rp(JI[mI]):[],xI?rp(iI[mI]):[],kI?rp(pI[mI]):[],eI?mp(rI[mI]):[]]))])},Hr=II=>Lp("tfra",1,0,[rp(II.track.id),rp(63),rp(II.finalizedChunks.length),II.finalizedChunks.map((JI=>[Ep(vr(JI.samples[0].timestamp,II.timescale)),Ep(JI.moofOffset),rp(JI.trafIndex+1),rp(1),rp(1)]))]),qr=()=>Lp("mfro",0,0,[rp(0)]),hr=()=>Dp("vtte"),Zr=(II,JI,iI,pI,rI)=>Dp("vttc",void 0,[null!==rI?Dp("vsid",[mp(rI)]):null,null!==iI?Dp("iden",[...zI.encode(iI)]):null,null!==JI?Dp("ctim",[...zI.encode(li(JI))]):null,null!==pI?Dp("sttg",[...zI.encode(pI)]):null,Dp("payl",[...zI.encode(II)])]),Kr=II=>Dp("vtta",[...zI.encode(II)]),yr=II=>{const JI=[],iI=II.format._options.metadataFormat??"auto",pI=II.output._metadataTags;if("mdir"===iI||"auto"===iI&&!II.isQuickTime){const II=Nr(pI);II&&JI.push(II)}else if("mdta"===iI){const II=Ar(pI);II&&JI.push(II)}else("udta"===iI||"auto"===iI&&II.isQuickTime)&&cr(JI,II.output._metadataTags);return 0===JI.length?null:Dp("udta",void 0,JI)},cr=(II,JI)=>{for(const{key:iI,value:pI}of PJ(JI))switch(iI){case"title":II.push(nr("\\xa9nam",pI));break;case"description":II.push(nr("\\xa9des",pI));break;case"artist":II.push(nr("\\xa9ART",pI));break;case"album":II.push(nr("\\xa9alb",pI));break;case"albumArtist":II.push(nr("albr",pI));break;case"genre":II.push(nr("\\xa9gen",pI));break;case"date":II.push(nr("\\xa9day",pI.toISOString().slice(0,10)));break;case"comment":II.push(nr("\\xa9cmt",pI));break;case"lyrics":II.push(nr("\\xa9lyr",pI));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:EJ(iI)}if(JI.raw)for(const iI in JI.raw){const pI=JI.raw[iI];null==pI||4!==iI.length||II.some((II=>II.type===iI))||("string"===typeof pI?II.push(nr(iI,pI)):pI instanceof Uint8Array&&II.push(Dp(iI,Array.from(pI))))}},nr=(II,JI)=>{const iI=zI.encode(JI);return Dp(II,[Jp(iI.length),Jp(sr("und")),Array.from(iI)])},Cr={"image/jpeg":13,"image/png":14,"image/bmp":27},Fr=(II,JI)=>{const iI=[];for(const{key:pI,value:rI}of PJ(II))switch(pI){case"title":iI.push({key:JI?"title":"\\xa9nam",value:Vr(rI)});break;case"description":iI.push({key:JI?"description":"\\xa9des",value:Vr(rI)});break;case"artist":iI.push({key:JI?"artist":"\\xa9ART",value:Vr(rI)});break;case"album":iI.push({key:JI?"album":"\\xa9alb",value:Vr(rI)});break;case"albumArtist":iI.push({key:JI?"album_artist":"aART",value:Vr(rI)});break;case"comment":iI.push({key:JI?"comment":"\\xa9cmt",value:Vr(rI)});break;case"genre":iI.push({key:JI?"genre":"\\xa9gen",value:Vr(rI)});break;case"beatsPerMinute":JI||iI.push({key:"tmpo",value:Dp("data",[rp(21),rp(0),Jp(rI)])});break;case"lyrics":iI.push({key:JI?"lyrics":"\\xa9lyr",value:Vr(rI)});break;case"date":iI.push({key:JI?"date":"\\xa9day",value:Vr(rI.toISOString().slice(0,10))});break;case"images":for(const II of rI)"coverFront"===II.kind&&iI.push({key:"covr",value:Dp("data",[rp(Cr[II.mimeType]??0),rp(0),Array.from(II.data)])});break;case"trackNumber":if(JI){const JI=void 0!==II.tracksTotal?`${rI}/${II.tracksTotal}`:rI.toString();iI.push({key:"track",value:Vr(JI)})}else iI.push({key:"trkn",value:Dp("data",[rp(0),rp(0),Jp(0),Jp(rI),Jp(II.tracksTotal??0),Jp(0)])});break;case"discNumber":JI||iI.push({key:"disc",value:Dp("data",[rp(0),rp(0),Jp(0),Jp(rI),Jp(II.discsTotal??0),Jp(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:EJ(pI)}if(II.raw)for(const pI in II.raw){const rI=II.raw[pI];null==rI||!JI&&4!==pI.length||iI.some((II=>II.key===pI))||("string"===typeof rI?iI.push({key:pI,value:Vr(rI)}):rI instanceof Uint8Array?iI.push({key:pI,value:Dp("data",[rp(0),rp(0),Array.from(rI)])}):rI instanceof hJ&&iI.push({key:pI,value:Dp("data",[rp(Cr[rI.mimeType]??0),rp(0),Array.from(rI.data)])}))}return iI},Nr=II=>{const JI=Fr(II,!1);return 0===JI.length?null:Lp("meta",0,0,void 0,[Ap(!1,"mdir","","appl"),Dp("ilst",void 0,JI.map((II=>Dp(II.key,void 0,[II.value]))))])},Ar=II=>{const JI=Fr(II,!0);return 0===JI.length?null:Dp("meta",void 0,[Ap(!1,"mdta",""),Lp("keys",0,0,[rp(JI.length)],JI.map((II=>Dp("mdta",[...zI.encode(II.key)])))),Dp("ilst",void 0,JI.map(((II,JI)=>{const iI=String.fromCharCode(...rp(JI+1));return Dp(iI,void 0,[II.value])})))])},Vr=II=>Dp("data",[rp(1),rp(0),...zI.encode(II)]),br=(II,JI)=>{switch(II){case"avc":return JI.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return JI}},Wr={avc:II=>II.info.decoderConfig&&Dp("avcC",[...UI(II.info.decoderConfig.description)]),hevc:II=>II.info.decoderConfig&&Dp("hvcC",[...UI(II.info.decoderConfig.description)]),vp8:dp,vp9:dp,av1:II=>Dp("av1C",Fi(II.info.decoderConfig.codec)),prores:null},Gr=(II,JI,iI)=>{switch(II){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return JI}if(iI)switch(II){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(II){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},jr=(II,JI)=>{switch(II){case"aac":case"mp3":case"vorbis":return Op;case"opus":return Up;case"flac":return lp;case"ac3":return zp;case"eac3":return Bp;case"dts":return Ir}if(JI)switch(II){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Yp}else switch(II){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return vp}return null},or={webvtt:"wvtt"},fr={webvtt:II=>Dp("vttC",[...zI.encode(II.info.config.description)])},sr=II=>{sI(3===II.length);let JI=0;for(let iI=0;iI<3;iI++)JI<<=5,JI+=II.charCodeAt(iI)-96;return JI};class tr{constructor(II,JI){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,II._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=II,II._setMonotonicity(JI),II._writerAcquired=!0}start(){sI(!this.started),this.target._start(),this.started=!0}write(II){sI(this.started&&!this.finalized),this.maybeTrackWrites(II),this.target._write(II,this.pos),this.pos+=II.byteLength}seek(II){this.pos=II}getPos(){return this.pos}async flush(){return sI(this.started&&!this.finalized),this.target._flush()}async finalize(){sI(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(II){if(!this.trackedWrites)return;let JI=this.getPos();if(JI<this.trackedStart){if(JI+II.byteLength<=this.trackedStart)return;II=II.subarray(this.trackedStart-JI),JI=0}const iI=JI+II.byteLength-this.trackedStart;let pI=this.trackedWrites.byteLength;for(;pI<iI;)pI*=2;if(pI!==this.trackedWrites.byteLength){const II=new Uint8Array(pI);II.set(this.trackedWrites,0),this.trackedWrites=II}this.trackedWrites.set(II,JI-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,JI+II.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const II={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,II}}iI(11);class Sr extends HJ{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(II){!1!==this._monotonicity&&(this._monotonicity=II)}_dispatchWrite(II,JI){this.onwrite?.(II,JI),this._emit("write",{start:II,end:JI})}slice(II){if(!Number.isInteger(II)||II<0)throw new TypeError("offset must be a non-negative integer.");return new Yr(this,II)}}const Tr=65536,dr=2**32;class ar extends Sr{constructor(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!II||"object"!==typeof II)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==II.onFinalize&&"function"!==typeof II.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=II,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Tr,{maxByteLength:dr})}catch{this._buffer=new ArrayBuffer(Tr),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Tr);this._bytes=new Uint8Array(this._buffer)}_ensureSize(II){let JI=this._buffer.byteLength;for(;JI<II;)JI*=2;if(JI!==this._buffer.byteLength){if(JI>dr)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(JI);else{const II=new ArrayBuffer(JI),iI=new Uint8Array(II);iI.set(this._bytes,0),this._buffer=II,this._bytes=iI}}}_start(){}_write(II,JI){this._ensureSize(JI+II.byteLength),this._bytes.set(II,JI),this._maxPos=Math.max(this._maxPos,JI+II.byteLength),this._dispatchWrite(JI,JI+II.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(II,JI){return this._bytes.slice(II,JI)}}class Or extends Sr{_start(){}_write(II,JI){this._dispatchWrite(JI,JI+II.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Yr extends Sr{constructor(II,JI){super(),this._baseTarget=II,this._offset=JI}_start(){}_write(II,JI){this._baseTarget._write(II,this._offset+JI),this._dispatchWrite(JI,JI+II.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(II){super._setMonotonicity(II),this._baseTarget._setMonotonicity(II)}}class Rr{constructor(II,JI){if(this.rootPath=II,this.getTarget=JI,"string"!==typeof II)throw new TypeError("rootPath must be a string.");if("function"!==typeof JI)throw new TypeError("getTarget must be a function.")}}const Qr=II=>{const JI=II.filePos,iI=Oi(II,9),pI=new KJ(iI);if(4095!==pI.readBits(12))return null;pI.skipBits(1);if(0!==pI.readBits(2))return null;const rI=pI.readBits(1),mI=pI.readBits(2)+1,EI=pI.readBits(4);if(15===EI)return null;pI.skipBits(1);const gI=pI.readBits(3);if(0===gI)throw new Error("ADTS frames with channel configuration 0 are not supported.");pI.skipBits(1),pI.skipBits(1),pI.skipBits(1),pI.skipBits(1);const wI=pI.readBits(13);pI.skipBits(11);const MI=pI.readBits(2)+1;if(1!==MI)throw new Error("ADTS frames with more than one AAC frame are not supported.");let uI=null;return 1===rI?II.filePos-=2:uI=pI.readBits(16),{objectType:mI,samplingFrequencyIndex:EI,channelConfiguration:gI,frameLength:wI,numberOfAacFrames:MI,crcCheck:uI,startPos:JI}},Ur=57600,lr=II=>{const JI={},iI=II.track;return void 0!==iI.metadata.name&&(JI.name=iI.metadata.name),JI},vr=function(II,JI){const iI=II*JI;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(iI):iI},zr=II=>{if(0===II.samples.length)return 0;let JI=1/0,iI=-1/0;for(let pI=0;pI<II.samples.length;pI++){const rI=II.samples[pI];rI.timestamp<JI&&(JI=rI.timestamp),rI.timestamp+rI.duration>iI&&(iI=rI.timestamp+rI.duration)}return JI===1/0?0:iI-JI};class Br extends Qi{constructor(II,JI){super(II),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new ar,this.auxWriter=new tr(this.auxTarget,!1),this.auxBoxWriter=new vi(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=mJ(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=JI,this.formatOptions={...JI._options},this.isQuickTime=JI instanceof Km,this.isCmaf=JI instanceof Zm,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(JI instanceof Zm?1/0:1),this.auxWriter.start()}async start(){const II=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((II=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:II instanceof ar)),this.boxWriter=new vi(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof ar&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const II=await this.output._getInitTarget(),JI=new tr(II,!0);JI.start(),this.initWriter=JI,this.initBoxWriter=new vi(JI)}const JI=this.output.tracks.some((II=>II.isVideoTrack()&&"avc"===II.source._codec));{const II=this.initBoxWriter??this.boxWriter;if(sI(II),this.formatOptions.onFtyp&&II.writer.startTrackingWrites(),II.writeBox((II=>{const JI=512;return II.isQuickTime?Dp("ftyp",[ep("qt  "),rp(JI),ep("qt  ")]):II.fragmented?II.cmaf?Dp("ftyp",[ep("iso5"),rp(JI),ep("iso5"),ep("iso6"),ep("mp41"),ep("cmfc"),ep("dash")]):Dp("ftyp",[ep("iso5"),rp(JI),ep("iso5"),ep("iso6"),ep("mp41")]):Dp("ftyp",[ep("isom"),rp(JI),ep("isom"),II.holdsAvc?ep("avc1"):[],ep("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:JI,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:JI,start:iI}=II.writer.stopTrackingWrites();this.formatOptions.onFtyp(JI,iI)}this.ftypSize=II.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const iI of this.output.tracks)if(void 0===iI.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(sI(this.writer),sI(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=qp(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const iI of this.output.tracks)iI.isVideoTrack()&&iI.metadata.decoderConfig?this.getVideoTrackData(iI,iI.metadata.primingPacket??null,{decoderConfig:iI.metadata.decoderConfig}):iI.isAudioTrack()&&iI.metadata.decoderConfig&&this.getAudioTrackData(iI,iI.metadata.primingPacket??null,{decoderConfig:iI.metadata.decoderConfig});II()}allTracksAreKnown(){for(const II of this.output.tracks)if(!II.source._closed&&!this.trackDatas.some((JI=>JI.track===II)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const II=this.trackDatas.map((II=>{if("video"===II.type)return II.info.decoderConfig.codec;if("audio"===II.type)return II.info.decoderConfig.codec;return{webvtt:"wvtt"}[II.track.source._codec]}));return(II=>{let JI=(II.hasVideo?"video/":II.hasAudio?"audio/":"application/")+(II.isQuickTime?"quicktime":"mp4");II.codecStrings.length>0&&(JI+=`; codecs="${[...new Set(II.codecStrings)].join(", ")}"`);return JI})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((II=>"video"===II.type)),hasAudio:this.trackDatas.some((II=>"audio"===II.type)),codecStrings:II})}getVideoTrackData(II,JI,iI){const pI=this.trackDatas.find((JI=>JI.track===II));if(pI)return pI;fi(iI,II.source._codec),sI(iI),sI(iI.decoderConfig);const rI={...iI.decoderConfig};sI(void 0!==rI.codedWidth),sI(void 0!==rI.codedHeight);let mI=!1;if("avc"!==II.source._codec||rI.description){if("hevc"===II.source._codec&&!rI.description){if(!JI)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const II=RJ(JI.data);if(!II)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");rI.description=(II=>{const JI=[];JI.push(II.configurationVersion),JI.push((3&II.generalProfileSpace)<<6|(1&II.generalTierFlag)<<5|31&II.generalProfileIdc),JI.push(II.generalProfileCompatibilityFlags>>>24&255),JI.push(II.generalProfileCompatibilityFlags>>>16&255),JI.push(II.generalProfileCompatibilityFlags>>>8&255),JI.push(255&II.generalProfileCompatibilityFlags),JI.push(...II.generalConstraintIndicatorFlags),JI.push(255&II.generalLevelIdc),JI.push(240|II.minSpatialSegmentationIdc>>8&15),JI.push(255&II.minSpatialSegmentationIdc),JI.push(252|3&II.parallelismType),JI.push(252|3&II.chromaFormatIdc),JI.push(248|7&II.bitDepthLumaMinus8),JI.push(248|7&II.bitDepthChromaMinus8),JI.push(II.avgFrameRate>>8&255),JI.push(255&II.avgFrameRate),JI.push((3&II.constantFrameRate)<<6|(7&II.numTemporalLayers)<<3|(1&II.temporalIdNested)<<2|3&II.lengthSizeMinusOne),JI.push(255&II.arrays.length);for(const iI of II.arrays){JI.push((1&iI.arrayCompleteness)<<7|63&iI.nalUnitType),JI.push(iI.nalUnits.length>>8&255),JI.push(255&iI.nalUnits.length);for(const II of iI.nalUnits){JI.push(II.length>>8&255),JI.push(255&II.length);for(let iI=0;iI<II.length;iI++)JI.push(II[iI])}}return new Uint8Array(JI)})(II),mI=!0}}else{if(!JI)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const II=TJ(JI.data);if(!II)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");rI.description=(II=>{const JI=[];JI.push(II.configurationVersion),JI.push(II.avcProfileIndication),JI.push(II.profileCompatibility),JI.push(II.avcLevelIndication),JI.push(252|3&II.lengthSizeMinusOne),JI.push(224|31&II.sequenceParameterSets.length);for(const iI of II.sequenceParameterSets){const II=iI.byteLength;JI.push(II>>8),JI.push(255&II);for(let pI=0;pI<II;pI++)JI.push(iI[pI])}JI.push(II.pictureParameterSets.length);for(const iI of II.pictureParameterSets){const II=iI.byteLength;JI.push(II>>8),JI.push(255&II);for(let pI=0;pI<II;pI++)JI.push(iI[pI])}if((100===II.avcProfileIndication||110===II.avcProfileIndication||122===II.avcProfileIndication||144===II.avcProfileIndication)&&null!==II.chromaFormat){sI(null!==II.bitDepthLumaMinus8),sI(null!==II.bitDepthChromaMinus8),sI(null!==II.sequenceParameterSetExt),JI.push(252|3&II.chromaFormat),JI.push(248|7&II.bitDepthLumaMinus8),JI.push(248|7&II.bitDepthChromaMinus8),JI.push(II.sequenceParameterSetExt.length);for(const iI of II.sequenceParameterSetExt){const II=iI.byteLength;JI.push(II>>8),JI.push(255&II);for(let pI=0;pI<II;pI++)JI.push(iI[pI])}}return new Uint8Array(JI)})(II),mI=!0}const EI=((II,JI)=>{const iI=II<0?-1:1;let pI=0,rI=1,mI=1,EI=0,gI=II=Math.abs(II);for(;;){const II=Math.floor(gI),wI=II*mI+pI,MI=II*EI+rI;if(MI>JI)return{num:iI*mI,den:EI};if(pI=mI,rI=EI,mI=wI,EI=MI,gI=1/(gI-II),!isFinite(gI))break}return{num:iI*mI,den:EI}})(1/(II.metadata.frameRate??Ur),1e6).den,gI=rI.displayAspectWidth,wI=rI.displayAspectHeight,MI=void 0===gI||void 0===wI?{num:1,den:1}:LJ({num:gI*rI.codedHeight,den:wI*rI.codedWidth}),uI="ap4h"===rI.codec||"ap4x"===rI.codec,xI={muxer:this,track:II,type:"video",info:{width:rI.codedWidth,height:rI.codedHeight,pixelAspectRatio:MI,decoderConfig:rI,requiresAnnexBTransformation:mI,hasAlphaChannel:uI},timescale:EI,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:II.source._nominalBitrate??II.metadata.averageBitrate??0,maxBitrate:II.source._nominalBitrate??II.metadata.bitrate??0};return this.trackDatas.push(xI),this.trackDatas.sort(((II,JI)=>II.track.id-JI.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),xI}getAudioTrackData(II,JI,iI){const pI=this.trackDatas.find((JI=>JI.track===II));if(pI)return pI;ti(iI,II.source._codec),sI(iI),sI(iI.decoderConfig);const rI={...iI.decoderConfig};let mI=!1;if("aac"===II.source._codec&&!rI.description){if(!JI)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const II=Qr(di.tempFromBytes(JI.data));if(!II)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const iI=yJ[II.samplingFrequencyIndex],pI=cJ[II.channelConfiguration];if(void 0===iI||void 0===pI)throw new Error("Invalid ADTS frame header.");rI.description=nJ({objectType:II.objectType,outputSampleRate:iI,outputNumberOfChannels:pI}),mI=!0}if(!JI){if("ac3"===II.source._codec||"eac3"===II.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===II.source._codec)throw new Error("DTS requires a priming packet.")}const EI={muxer:this,track:II,type:"audio",info:{numberOfChannels:iI.decoderConfig.numberOfChannels,sampleRate:iI.decoderConfig.sampleRate,decoderConfig:rI,requiresPcmTransformation:!this.isFragmented&&qi.includes(II.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:mI,primingPacket:JI},timescale:rI.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:II.source._nominalBitrate??II.metadata.averageBitrate??0,maxBitrate:II.source._nominalBitrate??II.metadata.bitrate??0};return this.trackDatas.push(EI),this.trackDatas.sort(((II,JI)=>II.track.id-JI.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),EI}getSubtitleTrackData(II,JI){const iI=this.trackDatas.find((JI=>JI.track===II));if(iI)return iI;Si(JI),sI(JI),sI(JI.config);const pI={muxer:this,track:II,type:"subtitle",info:{config:JI.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:II.source._nominalBitrate??II.metadata.averageBitrate??0,maxBitrate:II.source._nominalBitrate??II.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(pI),this.trackDatas.sort(((II,JI)=>II.track.id-JI.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),pI}async addEncodedVideoPacket(II,JI,iI){const pI=await this.mutex.acquire();try{const pI=this.getVideoTrackData(II,JI,iI);let rI=JI.data;if(pI.info.requiresAnnexBTransformation){const II=[...fJ(rI)].map((II=>rI.subarray(II.offset,II.offset+II.length)));if(0===II.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");rI=SJ(II,4)}this.validateTimestamp(pI.track,JI.timestamp,"key"===JI.type);const mI=this.createSampleForTrack(pI,rI,JI.timestamp,JI.duration,JI.type);await this.registerSample(pI,mI)}finally{pI()}}async addEncodedAudioPacket(II,JI,iI){const pI=await this.mutex.acquire();try{const pI=this.getAudioTrackData(II,JI,iI);let rI=JI.data;if(pI.info.requiresAdtsStripping){const II=Qr(di.tempFromBytes(rI));if(!II)throw new Error("Expected ADTS frame, didn\'t get one.");const JI=null===II.crcCheck?7:9;rI=rI.subarray(JI)}this.validateTimestamp(pI.track,JI.timestamp,"key"===JI.type);let mI=JI.timestamp,EI=JI.duration;if(pI.info.requiresPcmTransformation){const II=Ai(pI.info.decoderConfig.codec).sampleSize*pI.info.numberOfChannels;if(EI=rI.byteLength/II/pI.info.sampleRate,null!==pI.info.expectedNextPcmPacketTimestamp){const II=mI-pI.info.expectedNextPcmPacketTimestamp;if(II<.01)mI=pI.info.expectedNextPcmPacketTimestamp;else{const JI=await this.padWithSilence(pI,pI.info.expectedNextPcmPacketTimestamp,II);mI=pI.info.expectedNextPcmPacketTimestamp+JI}}pI.info.expectedNextPcmPacketTimestamp=mI+EI}const gI=this.createSampleForTrack(pI,rI,mI,EI,JI.type);await this.registerSample(pI,gI)}finally{pI()}}async padWithSilence(II,JI,iI){const pI=vr(iI,II.timescale);if(iI=pI/II.timescale,pI>0){const{sampleSize:rI,silentValue:mI}=Ai(II.info.decoderConfig.codec),EI=pI*II.info.numberOfChannels,gI=new Uint8Array(rI*EI).fill(mI),wI=this.createSampleForTrack(II,new Uint8Array(gI.buffer),JI,iI,"key");await this.registerSample(II,wI)}return iI}async addSubtitleCue(II,JI,iI){const pI=await this.mutex.acquire();try{const pI=this.getSubtitleTrackData(II,iI);this.validateTimestamp(pI.track,JI.timestamp,!0),"webvtt"===II.source._codec&&(pI.cueQueue.push(JI),await this.processWebVTTCues(pI,JI.timestamp))}finally{pI()}}async processWebVTTCues(II,JI){for(;II.cueQueue.length>0;){II.lastCueEndTimestamp??=Math.min(0,II.cueQueue[0].timestamp);const iI=new Set([]);for(const wI of II.cueQueue)sI(wI.timestamp<=JI),sI(II.lastCueEndTimestamp<=wI.timestamp+wI.duration),iI.add(Math.max(wI.timestamp,II.lastCueEndTimestamp)),iI.add(wI.timestamp+wI.duration);const pI=[...iI].sort(((II,JI)=>II-JI)),rI=pI[0],mI=pI[1]??rI;if(JI<mI)break;if(II.lastCueEndTimestamp<rI){this.auxWriter.seek(0);const JI=hr();this.auxBoxWriter.writeBox(JI);const iI=this.auxTarget._getSlice(0,this.auxWriter.getPos()),pI=this.createSampleForTrack(II,iI,II.lastCueEndTimestamp,rI-II.lastCueEndTimestamp,"key");await this.registerSample(II,pI),II.lastCueEndTimestamp=rI}this.auxWriter.seek(0);for(let JI=0;JI<II.cueQueue.length;JI++){const iI=II.cueQueue[JI];if(iI.timestamp>=mI)break;Ui.lastIndex=0;const pI=Ui.test(iI.text),EI=iI.timestamp+iI.duration;let gI=II.cueToSourceId.get(iI);if(void 0===gI&&mI<EI&&(gI=II.nextSourceId++,II.cueToSourceId.set(iI,gI)),iI.notes){const II=Kr(iI.notes);this.auxBoxWriter.writeBox(II)}const wI=Zr(iI.text,pI?rI:null,iI.identifier??null,iI.settings??null,gI??null);this.auxBoxWriter.writeBox(wI),EI===mI&&II.cueQueue.splice(JI--,1)}const EI=this.auxTarget._getSlice(0,this.auxWriter.getPos()),gI=this.createSampleForTrack(II,EI,rI,mI-rI,"key");await this.registerSample(II,gI),II.lastCueEndTimestamp=mI}}createSampleForTrack(II,JI,iI,pI,rI){return{timestamp:iI,decodeTimestamp:iI,duration:pI,data:JI,size:JI.byteLength,type:rI,timescaleUnitsToNextSample:vr(pI,II.timescale)}}processTimestamps(II,JI){if(0===II.timestampProcessingQueue.length)return;if("audio"===II.type&&II.info.requiresPcmTransformation){sI(!this.isFragmented),II.startTimestampOffset??=II.timestampProcessingQueue[0].timestamp;let JI=0;for(let iI=0;iI<II.timestampProcessingQueue.length;iI++){const pI=II.timestampProcessingQueue[iI];JI+=vr(pI.duration,II.timescale)}if(0===II.timeToSampleTable.length)II.timeToSampleTable.push({sampleCount:JI,sampleDelta:1});else{OI(II.timeToSampleTable).sampleCount+=JI}return void(II.timestampProcessingQueue.length=0)}const iI=II.timestampProcessingQueue.map((II=>II.timestamp)).sort(((II,JI)=>II-JI));this.isFragmented?II.startTimestampOffset??=Math.min(iI[0],0):II.startTimestampOffset??=iI[0];for(let pI=0;pI<II.timestampProcessingQueue.length;pI++){const JI=II.timestampProcessingQueue[pI];JI.decodeTimestamp=iI[pI];const rI=vr(JI.timestamp-JI.decodeTimestamp,II.timescale),mI=vr(JI.duration,II.timescale);if(null!==II.lastTimescaleUnits){sI(II.lastSample);const iI=vr(JI.decodeTimestamp,II.timescale,!1),pI=Math.round(iI-II.lastTimescaleUnits);if(sI(pI>=0),II.lastTimescaleUnits+=pI,II.lastSample.timescaleUnitsToNextSample=pI,!this.isFragmented){let JI=OI(II.timeToSampleTable);if(sI(JI),1===JI.sampleCount){JI.sampleDelta=pI;const iI=II.timeToSampleTable[II.timeToSampleTable.length-2];iI&&iI.sampleDelta===pI&&(iI.sampleCount++,II.timeToSampleTable.pop(),JI=iI)}else JI.sampleDelta!==pI&&(JI.sampleCount--,II.timeToSampleTable.push(JI={sampleCount:1,sampleDelta:pI}));JI.sampleDelta===mI?JI.sampleCount++:II.timeToSampleTable.push({sampleCount:1,sampleDelta:mI});const iI=OI(II.compositionTimeOffsetTable);sI(iI),iI.sampleCompositionTimeOffset===rI?iI.sampleCount++:II.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:rI})}}else II.lastTimescaleUnits=vr(JI.decodeTimestamp,II.timescale,!1),this.isFragmented||(II.timeToSampleTable.push({sampleCount:1,sampleDelta:mI}),II.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:rI}));II.lastSample=JI}if(II.timestampProcessingQueue.length=0,sI(II.lastSample),sI(null!==II.lastTimescaleUnits),void 0!==JI&&0===II.lastSample.timescaleUnitsToNextSample){sI("key"===JI.type);const iI=vr(JI.timestamp,II.timescale,!1),pI=Math.round(iI-II.lastTimescaleUnits);II.lastSample.timescaleUnitsToNextSample=pI}}async registerSample(II,JI){"key"===JI.type&&this.processTimestamps(II,JI),II.timestampProcessingQueue.push(JI),this.isFragmented?(II.sampleQueue.push(JI),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(II,JI):await this.addSampleToTrack(II,JI)}async addSampleToTrack(II,JI){if(!this.isFragmented&&(II.samples.push(JI),"reserve"===this.fastStart)){const JI=II.track.metadata.maximumPacketCount;if(sI(void 0!==JI),II.samples.length>JI)throw new Error(`Track #${II.track.id} has already reached the maximum packet count (${JI}). Either add less packets or increase the maximum packet count.`)}let iI=!1;if(II.currentChunk){II.currentChunk.startTimestamp=Math.min(II.currentChunk.startTimestamp,JI.timestamp);const pI=JI.timestamp-II.currentChunk.startTimestamp;if(this.isFragmented){const rI=this.trackDatas.every((iI=>{if(II===iI)return"key"===JI.type;const pI=iI.sampleQueue[0];return pI?"key"===pI.type:iI.closed}));pI>=this.minimumFragmentDuration&&rI&&JI.timestamp>this.maxWrittenTimestamp&&(iI=!0,await this.finalizeFragment())}else iI=pI>=.5}else iI=!0;iI&&(II.currentChunk&&await this.finalizeCurrentChunk(II),II.currentChunk={startTimestamp:JI.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),sI(II.currentChunk),II.currentChunk.samples.push(JI),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,JI.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,JI.timestamp+JI.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,JI.timestamp))}async finalizeCurrentChunk(II){if(sI(!this.isFragmented),sI(this.writer),!II.currentChunk)return;II.finalizedChunks.push(II.currentChunk),this.finalizedChunks.push(II.currentChunk);let JI=II.currentChunk.samples.length;if("audio"===II.type&&II.info.requiresPcmTransformation&&(JI=II.currentChunk.samples.reduce(((JI,iI)=>JI+vr(iI.duration,II.timescale)),0)),0!==II.compactlyCodedChunkTable.length&&OI(II.compactlyCodedChunkTable).samplesPerChunk===JI||II.compactlyCodedChunkTable.push({firstChunk:II.finalizedChunks.length,samplesPerChunk:JI}),"in-memory"!==this.fastStart){II.currentChunk.offset=this.writer.getPos();for(const JI of II.currentChunk.samples)sI(JI.data),this.writer.write(JI.data),JI.data=null;await this.writer.flush()}else II.currentChunk.offset=0}async interleaveSamples(){let II=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(sI(this.isFragmented),II||this.allTracksAreKnown())II:for(;;){let JI=null,iI=1/0;for(const rI of this.trackDatas){if(!II&&0===rI.sampleQueue.length&&!rI.closed)break II;rI.sampleQueue.length>0&&rI.sampleQueue[0].timestamp<iI&&(JI=rI,iI=rI.sampleQueue[0].timestamp)}if(!JI)break;const pI=JI.sampleQueue.shift();await this.addSampleToTrack(JI,pI)}}async finalizeFragment(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(sI(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const II=this.initBoxWriter??this.boxWriter;sI(II),this.formatOptions.onMoov&&II.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const JI=hp(this);if(II.writeBox(JI),this.formatOptions.onMoov){const{data:JI,start:iI}=II.writer.stopTrackingWrites();this.formatOptions.onMoov(JI,iI)}if(this.isCmaf){sI(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new vi(this.writer);const II=this.boxWriter.measureBox(Xp()),JI=this.boxWriter.measureBox(Hp(this,0));this.segmentHeaderSize=II+JI,this.writer.seek(this.segmentHeaderSize)}}sI(this.writer),sI(this.boxWriter);const JI=this.trackDatas.filter((II=>II.currentChunk));if(0===JI.length)return void(II&&await this.writer.flush());const iI=this.nextFragmentNumber++,pI=xr(iI,JI),rI=this.writer.getPos(),mI=rI+this.boxWriter.measureBox(pI);let EI=mI+8,gI=1/0;for(let kI=0;kI<JI.length;kI++){const II=JI[kI];sI(II.currentChunk),sI(null!==II.startTimestampOffset),II.currentChunk.offset=EI,II.currentChunk.moofOffset=rI,II.currentChunk.trafIndex=kI,II.currentChunk.startTimestamp-=II.startTimestampOffset;for(const JI of II.currentChunk.samples)EI+=JI.size,JI.timestamp-=II.startTimestampOffset,JI.decodeTimestamp-=II.startTimestampOffset;gI=Math.min(gI,II.currentChunk.startTimestamp)}const wI=EI-mI,MI=wI>=2**32;if(MI)for(const kI of JI)kI.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const uI=xr(iI,JI);if(this.boxWriter.writeBox(uI),this.formatOptions.onMoof){const{data:II,start:JI}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(II,JI,gI)}sI(this.writer.getPos()===mI),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const xI=qp(MI);xI.size=wI,this.boxWriter.writeBox(xI),this.writer.seek(mI+(MI?16:8));for(const kI of JI)for(const II of kI.currentChunk.samples)this.writer.write(II.data),II.data=null;if(this.formatOptions.onMdat){const{data:II,start:JI}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(II,JI)}for(const kI of JI)kI.finalizedChunks.push(kI.currentChunk),this.finalizedChunks.push(kI.currentChunk),kI.currentChunk=null;II&&await this.writer.flush()}async registerSampleFastStartReserve(II,JI){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(II,JI)):II.sampleQueue.push(JI)}async createFastStartReserveMdat(){sI(this.writer),sI(this.boxWriter),this.ensureOneEnabledTrack();const II=hp(this),JI=this.boxWriter.measureBox(II)+this.computeSampleTableSizeUpperBound()+4096;sI(null!==this.ftypSize),this.writer.seek(this.ftypSize+JI),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=qp(!0),this.boxWriter.writeBox(this.mdat);for(const iI of this.trackDatas){for(const II of iI.sampleQueue)await this.addSampleToTrack(iI,II);iI.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){sI("reserve"===this.fastStart);let II=0;for(const JI of this.trackDatas){const iI=JI.track.metadata.maximumPacketCount;sI(void 0!==iI),II+=8*Math.ceil(2/3*iI),II+=4*iI,II+=8*Math.ceil(2/3*iI),II+=12*Math.ceil(2/3*iI),II+=4*iI,II+=8*iI}return II}async onTrackClose(II){const JI=await this.mutex.acquire(),iI=this.trackDatas.find((JI=>JI.track===II));iI&&(iI.closed=!0,"subtitle"===iI.type&&"webvtt"===II.source._codec&&await this.processWebVTTCues(iI,1/0),this.processTimestamps(iI)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),JI()}ensureOneEnabledTrack(){for(const II of["video","audio","subtitle"]){const JI=this.trackDatas.filter((JI=>JI.type===II));if(0===JI.length)continue;if(!JI.some((II=>!1!==II.track.metadata.disposition?.default))){const II=JI[0];II.track.metadata.disposition={...II.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){sI(this.isFragmented);const II=await this.mutex.acquire();try{for(const II of this.trackDatas)"subtitle"===II.type&&"webvtt"===II.track.source._codec&&await this.processWebVTTCues(II,1/0),this.processTimestamps(II);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{II()}}async finalize(){const II=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const iI of this.trackDatas)iI.closed=!0,"subtitle"===iI.type&&"webvtt"===iI.track.source._codec&&await this.processWebVTTCues(iI,1/0),this.processTimestamps(iI);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const iI of this.trackDatas){await this.finalizeCurrentChunk(iI);const II=zr(iI);if(II>0){let JI=0;for(const II of iI.samples)JI+=II.size;iI.avgBitrate=Math.round(8*JI/II)}else iI.avgBitrate=0;let JI=0,pI=0,rI=0;for(let mI=0;mI<iI.samples.length;mI++){const II=iI.samples[mI];for(pI+=II.size;II.decodeTimestamp-iI.samples[JI].decodeTimestamp>=1;)pI-=iI.samples[JI].size,JI++;rI=Math.max(rI,pI)}if(iI.maxBitrate=8*rI,null!==iI.startTimestampOffset)for(let mI=0;mI<iI.samples.length;mI++){const II=iI.samples[mI];II.timestamp-=iI.startTimestampOffset,II.decodeTimestamp-=iI.startTimestampOffset}}if(sI(this.writer),sI(this.boxWriter),"in-memory"===this.fastStart){let II;this.mdat=qp(!1);for(let iI=0;iI<2;iI++){const JI=hp(this),iI=this.boxWriter.measureBox(JI);II=this.boxWriter.measureBox(this.mdat);let pI=this.writer.getPos()+iI+II;for(const rI of this.finalizedChunks){rI.offset=pI;for(const{data:JI}of rI.samples)sI(JI),pI+=JI.byteLength,II+=JI.byteLength}if(pI<2**32)break;II>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const JI=hp(this);if(this.boxWriter.writeBox(JI),this.formatOptions.onMoov){const{data:II,start:JI}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(II,JI)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=II,this.boxWriter.writeBox(this.mdat);for(const iI of this.finalizedChunks)for(const II of iI.samples)sI(II.data),this.writer.write(II.data),II.data=null;if(this.formatOptions.onMdat){const{data:II,start:JI}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(II,JI)}}else if(this.isFragmented)if(this.isCmaf){const II=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Xp()),this.boxWriter.writeBox(Hp(this,II))}else{const II=this.writer.getPos(),iI=(JI=this.trackDatas,Dp("mfra",void 0,[...JI.map(Hr),qr()]));this.boxWriter.writeBox(iI);const pI=this.writer.getPos()-II;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(pI)}else{sI(this.mdat);const II=this.boxWriter.offsets.get(this.mdat);sI(void 0!==II);const JI=this.writer.getPos()-II;if(this.mdat.size=JI,this.mdat.largeSize=JI>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:II,start:JI}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(II,JI)}const iI=hp(this);if("reserve"===this.fastStart){sI(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(iI);const II=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:II})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(iI);if(this.formatOptions.onMoov){const{data:II,start:JI}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(II,JI)}}var JI;II()}}var Im;!function(II){II[II.EBML=440786851]="EBML",II[II.EBMLVersion=17030]="EBMLVersion",II[II.EBMLReadVersion=17143]="EBMLReadVersion",II[II.EBMLMaxIDLength=17138]="EBMLMaxIDLength",II[II.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",II[II.DocType=17026]="DocType",II[II.DocTypeVersion=17031]="DocTypeVersion",II[II.DocTypeReadVersion=17029]="DocTypeReadVersion",II[II.Void=236]="Void",II[II.Segment=408125543]="Segment",II[II.SeekHead=290298740]="SeekHead",II[II.Seek=19899]="Seek",II[II.SeekID=21419]="SeekID",II[II.SeekPosition=21420]="SeekPosition",II[II.Duration=17545]="Duration",II[II.Info=357149030]="Info",II[II.TimestampScale=2807729]="TimestampScale",II[II.MuxingApp=19840]="MuxingApp",II[II.WritingApp=22337]="WritingApp",II[II.Tracks=374648427]="Tracks",II[II.TrackEntry=174]="TrackEntry",II[II.TrackNumber=215]="TrackNumber",II[II.TrackUID=29637]="TrackUID",II[II.TrackType=131]="TrackType",II[II.FlagEnabled=185]="FlagEnabled",II[II.FlagDefault=136]="FlagDefault",II[II.FlagForced=21930]="FlagForced",II[II.FlagOriginal=21934]="FlagOriginal",II[II.FlagHearingImpaired=21931]="FlagHearingImpaired",II[II.FlagVisualImpaired=21932]="FlagVisualImpaired",II[II.FlagCommentary=21935]="FlagCommentary",II[II.FlagLacing=156]="FlagLacing",II[II.Name=21358]="Name",II[II.Language=2274716]="Language",II[II.LanguageBCP47=2274717]="LanguageBCP47",II[II.CodecID=134]="CodecID",II[II.CodecPrivate=25506]="CodecPrivate",II[II.CodecDelay=22186]="CodecDelay",II[II.SeekPreRoll=22203]="SeekPreRoll",II[II.DefaultDuration=2352003]="DefaultDuration",II[II.Video=224]="Video",II[II.PixelWidth=176]="PixelWidth",II[II.PixelHeight=186]="PixelHeight",II[II.DisplayWidth=21680]="DisplayWidth",II[II.DisplayHeight=21690]="DisplayHeight",II[II.DisplayUnit=21682]="DisplayUnit",II[II.AlphaMode=21440]="AlphaMode",II[II.Audio=225]="Audio",II[II.SamplingFrequency=181]="SamplingFrequency",II[II.Channels=159]="Channels",II[II.BitDepth=25188]="BitDepth",II[II.SimpleBlock=163]="SimpleBlock",II[II.BlockGroup=160]="BlockGroup",II[II.Block=161]="Block",II[II.BlockAdditions=30113]="BlockAdditions",II[II.BlockMore=166]="BlockMore",II[II.BlockAdditional=165]="BlockAdditional",II[II.BlockAddID=238]="BlockAddID",II[II.BlockDuration=155]="BlockDuration",II[II.ReferenceBlock=251]="ReferenceBlock",II[II.Cluster=524531317]="Cluster",II[II.Timestamp=231]="Timestamp",II[II.Cues=475249515]="Cues",II[II.CuePoint=187]="CuePoint",II[II.CueTime=179]="CueTime",II[II.CueTrackPositions=183]="CueTrackPositions",II[II.CueTrack=247]="CueTrack",II[II.CueClusterPosition=241]="CueClusterPosition",II[II.Colour=21936]="Colour",II[II.MatrixCoefficients=21937]="MatrixCoefficients",II[II.TransferCharacteristics=21946]="TransferCharacteristics",II[II.Primaries=21947]="Primaries",II[II.Range=21945]="Range",II[II.Projection=30320]="Projection",II[II.ProjectionType=30321]="ProjectionType",II[II.ProjectionPoseYaw=30323]="ProjectionPoseYaw",II[II.ProjectionPosePitch=30324]="ProjectionPosePitch",II[II.ProjectionPoseRoll=30325]="ProjectionPoseRoll",II[II.Attachments=423732329]="Attachments",II[II.AttachedFile=24999]="AttachedFile",II[II.FileDescription=18046]="FileDescription",II[II.FileName=18030]="FileName",II[II.FileMediaType=18016]="FileMediaType",II[II.FileData=18012]="FileData",II[II.FileUID=18094]="FileUID",II[II.Chapters=272869232]="Chapters",II[II.Tags=307544935]="Tags",II[II.Tag=29555]="Tag",II[II.Targets=25536]="Targets",II[II.TargetTypeValue=26826]="TargetTypeValue",II[II.TargetType=25546]="TargetType",II[II.TagTrackUID=25541]="TagTrackUID",II[II.TagEditionUID=25545]="TagEditionUID",II[II.TagChapterUID=25540]="TagChapterUID",II[II.TagAttachmentUID=25542]="TagAttachmentUID",II[II.SimpleTag=26568]="SimpleTag",II[II.TagName=17827]="TagName",II[II.TagLanguage=17530]="TagLanguage",II[II.TagString=17543]="TagString",II[II.TagBinary=17541]="TagBinary",II[II.ContentEncodings=28032]="ContentEncodings",II[II.ContentEncoding=25152]="ContentEncoding",II[II.ContentEncodingOrder=20529]="ContentEncodingOrder",II[II.ContentEncodingScope=20530]="ContentEncodingScope",II[II.ContentCompression=20532]="ContentCompression",II[II.ContentCompAlgo=16980]="ContentCompAlgo",II[II.ContentCompSettings=16981]="ContentCompSettings",II[II.ContentEncryption=20533]="ContentEncryption"}(Im||(Im={}));Im.EBML,Im.Segment,Im.SeekHead,Im.Info,Im.Cluster,Im.Tracks,Im.Cues,Im.Attachments,Im.Chapters,Im.Tags;const Jm=new Uint32Array(256);for(let dm=0;dm<256;dm++){let II=dm<<24;for(let JI=0;JI<8;JI++)II=2147483648&II?II<<1^79764919:II<<1;Jm[dm]=II>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const im=new Uint32Array(256);for(let dm=0;dm<256;dm++){let II=dm<<24;for(let JI=0;JI<8;JI++)II=2147483648&II?II<<1^79764919:II<<1;im[dm]=II>>>0&4294967295}const pm=II=>{let JI=4294967295;for(let iI=0;iI<II.length;iI++){const pI=II[iI];JI=(JI<<8^im[JI>>>24^pI])>>>0}return JI},rm=new Uint8Array(16);{const II=lI(rm);rm[0]=0,II.setUint16(1,45069,!1),II.setUint16(3,1,!1),rm[5]=193,rm[6]=0,rm[7]=0,II.setUint16(8,1,!1),II.setUint16(10,61440,!1),II.setUint32(12,pm(rm.subarray(0,12)),!1)}const mm=new Uint8Array(0);class Em{constructor(II,JI,iI,pI){let rI=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,mI=arguments.length>5?arguments[5]:void 0,EI=arguments.length>6?arguments[6]:void 0;if(this.data=II,this.type=JI,this.timestamp=iI,this.duration=pI,this.sequenceNumber=rI,II===mm&&void 0===mI)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===mI&&(mI=II.byteLength),!(II instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==JI&&"delta"!==JI)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(iI))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(pI)||pI<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(rI))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(mI)||mI<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==EI&&("object"!==typeof EI||!EI))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==EI?.alpha&&!(EI.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==EI?.alphaByteLength&&(!Number.isInteger(EI.alphaByteLength)||EI.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=mI,this.sideData=EI??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===mm}get microsecondTimestamp(){return Math.trunc(xJ*this.timestamp)}get microsecondDuration(){return Math.trunc(xJ*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:II,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(II,JI){if(!(II instanceof EncodedVideoChunk||II instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const iI=new Uint8Array(II.byteLength);return II.copyTo(iI),new Em(iI,II.type,II.timestamp/1e6,(II.duration??0)/1e6,void 0,void 0,JI)}clone(II){if(void 0!==II&&("object"!==typeof II||null===II))throw new TypeError("options, when provided, must be an object.");if(void 0!==II?.data&&!(II.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==II?.type&&"key"!==II.type&&"delta"!==II.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==II?.timestamp&&!Number.isFinite(II.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==II?.duration&&!Number.isFinite(II.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==II?.sequenceNumber&&!Number.isFinite(II.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==II?.sideData&&("object"!==typeof II.sideData||null===II.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new Em(II?.data??this.data,II?.type??this.type,II?.timestamp??this.timestamp,II?.duration??this.duration,II?.sequenceNumber??this.sequenceNumber,this.byteLength,II?.sideData??this.sideData)}}var gm;!function(II){II[II.PCM=1]="PCM",II[II.IEEE_FLOAT=3]="IEEE_FLOAT",II[II.ALAW=6]="ALAW",II[II.MULAW=7]="MULAW",II[II.EXTENSIBLE=65534]="EXTENSIBLE"}(gm||(gm={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let wm=-1/0,Mm=-1/0,um=null;"undefined"!==typeof FinalizationRegistry&&(um=new FinalizationRegistry((II=>{const JI=performance.now();"video"===II.type?(JI-wm>=1e3&&(VJ._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),wm=JI),"undefined"!==typeof VideoFrame&&II.data instanceof VideoFrame&&II.data.close()):(JI-Mm>=1e3&&(VJ._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Mm=JI),"undefined"!==typeof AudioData&&II.data instanceof AudioData&&II.data.close())})));const xm=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(xm);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class km{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(II){}close(){if(this._closingPromise)return;const II=this._connectedTrack;if(!II)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===II.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==II.output.state&&"finalized"!==II.output.state&&II.output._muxer.onTrackClose(II)})()}async _flushOrWaitForOngoingClose(II){return this._closingPromise??=(async()=>{await this._flushAndClose(II),this._closed=!0})()}}class em extends km{constructor(II){if(super(),!Hi.includes(II))throw new TypeError(`Invalid video codec \'${II}\'. Must be one of: ${Hi.join(", ")}.`);this._codec=II}}const Pm=(II,JI)=>{if(II.metadata.hasOnlyKeyPackets&&"key"!==JI.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Dm extends em{constructor(II){super(II)}add(II,JI){if(!(II instanceof Em))throw new TypeError("packet must be an EncodedPacket.");if(II.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==JI&&(!JI||"object"!==typeof JI))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),Pm(this._connectedTrack,II),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,II,JI)}}class Lm extends km{constructor(II){if(super(),!Ki.includes(II))throw new TypeError(`Invalid audio codec \'${II}\'. Must be one of: ${Ki.join(", ")}.`);this._codec=II}}class Xm extends km{constructor(II){if(super(),!yi.includes(II))throw new TypeError(`Invalid subtitle codec \'${II}\'. Must be one of: ${yi.join(", ")}.`);this._codec=II}}class Hm{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((II=>Hi.includes(II)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((II=>Ki.includes(II)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((II=>yi.includes(II)))}_codecUnsupportedHint(II){return""}_isFragmentedIsobmff(){return!1}}class qm extends Hm{constructor(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!II||"object"!==typeof II)throw new TypeError("options must be an object.");if(void 0!==II.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(II.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==II.minimumFragmentDuration&&(!DJ(II.minimumFragmentDuration)||II.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==II.onFtyp&&"function"!==typeof II.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==II.onMoov&&"function"!==typeof II.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==II.onMdat&&"function"!==typeof II.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==II.onMoof&&"function"!==typeof II.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==II.metadataFormat&&!["mdir","mdta","udta","auto"].includes(II.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=II}getSupportedTrackCounts(){const II=2**32-1;return{video:{min:0,max:II},audio:{min:0,max:II},subtitle:{min:0,max:II},total:{min:0,max:II}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(II){return new Br(II,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class hm extends qm{constructor(II){super(II)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Hi,...Zi,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...yi]}_codecUnsupportedHint(II){return(new Km).getSupportedCodecs().includes(II)?" Switching to MOV will grant support for this codec.":""}}class Zm extends qm{constructor(II){super(II)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Hi,...Zi,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...yi]}}class Km extends qm{constructor(II){super(II)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Hi,...Ki]}_codecUnsupportedHint(II){return(new hm).getSupportedCodecs().includes(II)?" Switching to MP4 will grant support for this codec.":""}}const ym=["video","audio","subtitle"];class cm{constructor(II,JI,iI,pI,rI){this.id=II,this.output=JI,this.type=iI,this.source=pI,this.metadata=rI}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(II){if(!(II instanceof cm))throw new TypeError("other must be an OutputTrack.");if(this===II)return!1;const JI=XJ(this.metadata.group),iI=XJ(II.metadata.group);for(const pI of JI){if(this.type!==II.type&&iI.some((II=>pI===II)))return!0;if(iI.some((II=>pI._pairedGroups.has(II))))return!0}return!1}}class nm extends cm{constructor(II,JI,iI,pI){super(II,JI,"video",iI,pI)}}class Cm extends cm{constructor(II,JI,iI,pI){super(II,JI,"audio",iI,pI)}}class Fm extends cm{constructor(II,JI,iI,pI){super(II,JI,"subtitle",iI,pI)}}class Nm{constructor(){this._pairedGroups=new Set}pairWith(II){if(!(II instanceof Nm))throw new TypeError("other must be an OutputTrackGroup.");if(this===II)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(II),II._pairedGroups.add(this)}}const Am=II=>{if(!II||"object"!==typeof II)throw new TypeError("metadata must be an object.");if(void 0!==II.languageCode&&(JI=II.languageCode,!uJ.test(JI)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var JI;if(void 0!==II.name&&"string"!==typeof II.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==II.disposition&&(II=>{if(!II||"object"!==typeof II)throw new TypeError("disposition must be an object.");if(void 0!==II.default&&"boolean"!==typeof II.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==II.primary&&"boolean"!==typeof II.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==II.forced&&"boolean"!==typeof II.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==II.original&&"boolean"!==typeof II.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==II.commentary&&"boolean"!==typeof II.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==II.hearingImpaired&&"boolean"!==typeof II.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==II.visuallyImpaired&&"boolean"!==typeof II.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(II.disposition),void 0!==II.maximumPacketCount&&(!Number.isInteger(II.maximumPacketCount)||II.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==II.bitrate&&(!Number.isFinite(II.bitrate)||II.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==II.averageBitrate&&(!Number.isFinite(II.averageBitrate)||II.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==II.group&&!(II.group instanceof Nm)&&(!Array.isArray(II.group)||II.group.some((II=>!(II instanceof Nm)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class Vm extends HJ{get target(){const II="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(II);const JI=this._getRootTarget();if(eJ(JI))throw new TypeError(II);return JI}constructor(II){if(super(),this.state="pending",this.defaultTrackGroup=new Nm,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new rJ,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!II||"object"!==typeof II)throw new TypeError("options must be an object.");if(!(II.format instanceof Hm))throw new TypeError("options.format must be an OutputFormat.");if(!(II.target instanceof Sr||II.target instanceof Rr))throw new TypeError("options.target must be a Target or a PathedTarget.");if(II.target instanceof Sr&&this._rememberTarget(II.target),void 0!==II.initTarget&&!(II.initTarget instanceof Sr)&&"function"!==typeof II.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==II.onFinalize&&"function"!==typeof II.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=II.format,this.Ox=II.target,this._onFinalize=II.onFinalize??null,this._initTarget=II.initTarget??null,this._initTarget instanceof Sr&&this._rememberTarget(this._initTarget),this._muxer=II.format._createMuxer(this)}_getTargetValidated(II){sI(this.Ox instanceof Rr);const JI=this.Ox.getTarget(II),iI=II=>{if(!(II instanceof Sr))throw new TypeError("getTarget must return a Target.");return II};return eJ(JI)?JI.then(iI):iI(JI)}async _getTarget(II){sI(this.Ox instanceof Rr);const JI=await this._getTargetValidated(II);return this._emit("target",{target:JI,request:II,isRoot:II.isRoot}),"canceled"===this.state?await JI._close():this._rememberTarget(JI),JI}_rememberTarget(II){this._unfinalizedTargets.add(II),II.on("finalized",(()=>this._unfinalizedTargets.delete(II)),{once:!0})}async _getInitTarget(){if(sI(null!==this._initTarget),this._initTarget instanceof Sr)return this._initTarget;const II=await this._initTarget();return"canceled"===this.state?await II._close():this._rememberTarget(II),II}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Ox instanceof Sr)return this._emit("target",{target:this.Ox,request:null,isRoot:!0}),this._rootTarget=this.Ox,this.Ox;const II={path:this.Ox.rootPath,isRoot:!0,mimeType:this.format.mimeType},JI=this._getTargetValidated(II),iI=JI=>("canceled"===this.state?JI._close():this._rememberTarget(JI),this._emit("target",{target:JI,request:II,isRoot:!0}),this._rootTarget=JI,JI);return eJ(JI)?this._rootTargetPromise=JI.then(iI):iI(JI)}_getRootWriter(II){return this._rootWriterPromise??=(async()=>{const JI=await this._getRootTarget(),iI=new tr(JI,"boolean"===typeof II?II:II(JI));return iI.start(),iI})()}addVideoTrack(II){let JI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(II instanceof em))throw new TypeError("source must be a VideoSource.");if(Am(JI),void 0!==JI.rotation&&![0,90,180,270].includes(JI.rotation))throw new TypeError(`Invalid video rotation: ${JI.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==JI.flip&&"boolean"!==typeof JI.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==JI.transformationMatrix&&(!Array.isArray(JI.transformationMatrix)||9!==JI.transformationMatrix.length||!JI.transformationMatrix.every((II=>Number.isFinite(II)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==JI.frameRate&&(!Number.isFinite(JI.frameRate)||JI.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${JI.frameRate}. Must be a positive number.`);if(void 0!==JI.hasOnlyKeyPackets&&"boolean"!==typeof JI.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==JI.canBeTransparent&&"boolean"!==typeof JI.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==JI.decoderConfig&&fi({decoderConfig:JI.decoderConfig},II._codec),void 0!==JI.primingPacket){if(!(JI.primingPacket instanceof Em))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===JI.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const iI={...JI};return iI.group??=this.defaultTrackGroup,this._addTrack(new nm(this.tracks.length+1,this,II,iI))}addAudioTrack(II){let JI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(II instanceof Lm))throw new TypeError("source must be an AudioSource.");if(Am(JI),void 0!==JI.decoderConfig&&ti({decoderConfig:JI.decoderConfig},II._codec),void 0!==JI.primingPacket){if(!(JI.primingPacket instanceof Em))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===JI.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const iI={...JI};return iI.group??=this.defaultTrackGroup,this._addTrack(new Cm(this.tracks.length+1,this,II,iI))}addSubtitleTrack(II){let JI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(II instanceof Xm))throw new TypeError("source must be a SubtitleSource.");Am(JI);const iI={...JI};return iI.group??=this.defaultTrackGroup,this._addTrack(new Fm(this.tracks.length+1,this,II,iI))}setMetadataTags(II){if((II=>{if(!II||"object"!==typeof II)throw new TypeError("tags must be an object.");if(void 0!==II.title&&"string"!==typeof II.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==II.description&&"string"!==typeof II.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==II.artist&&"string"!==typeof II.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==II.album&&"string"!==typeof II.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==II.albumArtist&&"string"!==typeof II.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==II.trackNumber&&(!Number.isInteger(II.trackNumber)||II.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==II.tracksTotal&&(!Number.isInteger(II.tracksTotal)||II.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==II.discNumber&&(!Number.isInteger(II.discNumber)||II.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==II.discsTotal&&(!Number.isInteger(II.discsTotal)||II.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==II.genre&&"string"!==typeof II.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==II.date&&(!(II.date instanceof Date)||Number.isNaN(II.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==II.beatsPerMinute&&(!Number.isInteger(II.beatsPerMinute)||II.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==II.lyrics&&"string"!==typeof II.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==II.images){if(!Array.isArray(II.images))throw new TypeError("tags.images, when provided, must be an array.");for(const JI of II.images){if(!JI||"object"!==typeof JI)throw new TypeError("Each image in tags.images must be an object.");if(!(JI.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof JI.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(JI.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==II.comment&&"string"!==typeof II.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==II.raw){if(!II.raw||"object"!==typeof II.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const JI of Object.values(II.raw))if(null!==JI&&"string"!==typeof JI&&(!Array.isArray(JI)||!JI.every((II=>"string"===typeof II)))&&!(JI instanceof Uint8Array)&&!(JI instanceof hJ)&&!(JI instanceof ZJ)&&!qJ(JI))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(II),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=II}_addTrack(II){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(II.source._connectedTrack)throw new Error("Source is already used for a track.");const JI=this.format.getSupportedTrackCounts(),iI=this.tracks.reduce(((JI,iI)=>JI+(iI.type===II.type?1:0)),0),pI=JI[II.type].max;if(iI===pI)throw new Error(0===pI?`${this.format._name} does not support ${II.type} tracks.`:`${this.format._name} does not support more than ${pI} ${II.type} track`+(1===pI?"":"s")+".");const rI=JI.total.max;if(this.tracks.length===rI)throw new Error(`${this.format._name} does not support more than ${rI} tracks`+(1===rI?"":"s")+" in total.");if(II.isVideoTrack()){const JI=this.format.getSupportedVideoCodecs();if(0===JI.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(II.source._codec));if(!JI.includes(II.source._codec))throw new Error(`Codec \'${II.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${JI.map((II=>`\'${II}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(II.source._codec))}else if(II.isAudioTrack()){const JI=this.format.getSupportedAudioCodecs();if(0===JI.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(II.source._codec));if(!JI.includes(II.source._codec))throw new Error(`Codec \'${II.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${JI.map((II=>`\'${II}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(II.source._codec))}else if(II.isSubtitleTrack()){const JI=this.format.getSupportedSubtitleCodecs();if(0===JI.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(II.source._codec));if(!JI.includes(II.source._codec))throw new Error(`Codec \'${II.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${JI.map((II=>`\'${II}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(II.source._codec))}return this.tracks.push(II),II.source._connectedTrack=II,II}hasEnoughTracks(){const II=this.format.getSupportedTrackCounts();for(const iI of ym){if(this.tracks.reduce(((II,JI)=>II+(JI.type===iI?1:0)),0)<II[iI].min)return!1}const JI=II.total.min;return!(this.tracks.length<JI)}async start(){const II=this.format.getSupportedTrackCounts();for(const iI of ym){const JI=this.tracks.reduce(((II,JI)=>II+(JI.type===iI?1:0)),0),pI=II[iI].min;if(JI<pI)throw new Error(pI===II[iI].max?`${this.format._name} requires exactly ${pI} ${iI} track${1===pI?"":"s"}.`:`${this.format._name} requires at least ${pI} ${iI} track${1===pI?"":"s"}.`)}const JI=II.total.min;if(this.tracks.length<JI)throw new Error(JI===II.total.max?`${this.format._name} requires exactly ${JI} track`+(1===JI?"":"s")+".":`${this.format._name} requires at least ${JI} track`+(1===JI?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(VJ._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const II=this._mutex.acquire();try{await this._muxer.start();const II=this.tracks.map((II=>II.source._start()));await Promise.all(II)}finally{(await II)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const II=await this._mutex.acquire();try{const II=this.tracks.map((II=>II.source._flushOrWaitForOngoingClose(!0)));await Promise.all(II),await Promise.all([...this._unfinalizedTargets].map((II=>II._close()))),this._unfinalizedTargets.clear()}finally{II()}})():void("finalized"===this.state&&VJ._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(VJ._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const II=await this._mutex.acquire();try{const II=this.tracks.map((II=>II.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(II),await this._muxer.finalize(),this._rootWriterPromise){const II=await this._rootWriterPromise;II.finalized||(await II.flush(),await II.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(JI){throw this.state="canceled",JI}finally{await Promise.all([...this._unfinalizedTargets].map((II=>II._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),II()}})()}}class bm{constructor(II,JI,iI,pI,rI){this.frameDurationS=iI,this.onFragment=rI,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=JI,this.lastTimestampUs=JI;const mI=II=>{this.boxes.push(II)};this.output=new Vm({format:new hm({fastStart:"fragmented",minimumFragmentDuration:pI,onFtyp:mI,onMoov:mI,onMoof:mI,onMdat:II=>{mI(II),this.fragmentDone()}}),target:new Or}),this.source=new Dm(II),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(II,JI){const iI=new Uint8Array(II.byteLength);II.copyTo(iI),this.addData(iI,II.type,II.timestamp,JI)}addData(II,JI,iI,pI){const rI=new Em(II,JI,(iI-this.firstTimestampUs)/1e6,this.frameDurationS),mI=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,iI),this.pending=this.pending.then((()=>(this.addingTimestampUs=iI,this.source.add(rI,mI?{decoderConfig:pI}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var II;const JI=Wm(this.boxes);this.boxes=[],this.onFragment({bytes:JI,endUs:null!==(II=this.addingTimestampUs)&&void 0!==II?II:this.lastTimestampUs+1e6*this.frameDurationS})}}function Wm(II){const JI=new Uint8Array(II.reduce(((II,JI)=>II+JI.byteLength),0));let iI=0;for(const pI of II)JI.set(pI,iI),iI+=pI.byteLength;return JI}class Gm{constructor(II,JI,iI,pI){this.plan=II,this.emit=iI,this.onSlotsLow=pI,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=JI}get partCount(){return this.nextIndex}addFragment(II){let{bytes:JI,endUs:iI}=II;this.pendingBytes>0&&this.pendingBytes+JI.byteLength>this.plan.maxBytes&&this.emitPending();let pI=0;for(;JI.byteLength-pI>this.plan.maxBytes-this.pendingBytes;){const II=this.plan.maxBytes-this.pendingBytes;this.hold(JI.subarray(pI,pI+II)),pI+=II,this.emitPending()}this.hold(JI.subarray(pI)),this.completeUntilUs=iI,iI-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(II){this.pending.push(II),this.pendingBytes+=II.byteLength}emitPending(){var II;const JI=Wm(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(II=this.completeUntilUs)&&void 0!==II?II:this.partStartUs,this.emit({index:this.nextIndex++,bytes:JI,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class jm{constructor(II,JI,iI,pI){let rI=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,EI=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=II,this.partPlan=JI,this.post=iI,this.onSegmentEncoded=pI,this.journal=rI,this.onMuxFailed=EI,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new mI,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(II){this.clock.noteArrival(II)}recordingMs(II){return this.clock.recordingMs(II)}requestCut(){this.cutRequested=!0}needsKeyFrame(II){const JI=null===this.segment?0:(II-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||JI>=this.segmentDurationMs))&&(this.pendingCutUs=II);const iI=this.keyFrameMissed||this.pendingCutUs===II;return this.cutRequested=!1,this.keyFrameMissed=!1,iI}onChunk(II,JI,iI){if(null!==JI&&void 0!==JI&&JI.decoderConfig&&(this.decoderConfig=JI.decoderConfig),null!==this.pendingCutUs&&II.timestamp>=this.pendingCutUs){if("key"!==II.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(II.timestamp,iI),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const pI=this.segment;if(null===pI.journalHeader)return pI.mp4.add(II,this.decoderConfig),II.byteLength;const rI=new Uint8Array(II.byteLength);return II.copyTo(rI),pI.mp4.addData(rI,II.type,II.timestamp,this.decoderConfig),pI.chunkTimestampsUs.push(II.timestamp),pI.unjournaled.push({recordingId:pI.journalHeader.recordingId,segmentId:pI.journalId,index:pI.chunkCount++,timestampUs:II.timestamp,key:"key"===II.type,data:rI}),performance.now()-pI.lastJournalMs>=250&&this.journalChunks(pI),II.byteLength}openSegment(II,JI){const iI=this.nextJournalId++,pI=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:iI,containerCodec:JI.containerCodec,codec:JI.codec,width:JI.width,height:JI.height,fps:JI.fps,decoderConfig:this.decoderConfig,firstTimestampUs:II,epochOffsetMs:this.clock.epochOffsetMs}:null,rI=[],mI=new Gm(this.partPlan,II,(mI=>{this.postPart(iI,JI,II,mI,null===pI?null:rI)}),(()=>{var II;(null===(II=this.segment)||void 0===II?void 0:II.journalId)===iI&&this.requestCut()})),EI=this.partPlan.keyframeIntervalMs/1e3*.9,gI=new bm(JI.containerCodec,II,1/JI.fps,EI,(II=>{mI.addFragment(II)}));return this.post({type:"videoSegmentOpened",journalId:iI}),{mp4:gI,parts:mI,format:JI,journalId:iI,journalHeader:pI,unjournaled:[],chunkTimestampsUs:rI,chunkCount:0,lastJournalMs:performance.now()}}postPart(II,JI,iI,pI,rI){const{width:mI,height:EI,codec:gI,fps:wI}=JI,{startMs:MI}=function(II,JI,iI,pI){const rI=II/1e3+iI;return{startMs:rI,endMs:rI+JI/1e3+1e3/pI}}(iI,0,this.clock.epochOffsetMs,wI),{completeUntilUs:uI}=pI,xI=null===uI?MI:this.recordingMs(uI),kI=pI.bytes.buffer,eI=null===rI||null===uI?null:function(II,JI){let iI=0,pI=II.length;for(;iI<pI;){const rI=iI+pI>>1;II[rI]<JI?iI=rI+1:pI=rI}return iI}(rI,uI);this.post({type:"videoPart",journalId:II,index:pI.index,bytes:kI,meta:{startMs:MI,endMs:xI,width:mI,height:EI,codec:gI},completeUntilUs:uI,completeUntilIndex:eI},[kI])}journalChunks(II){const JI=II.journalHeader;null!==this.journal&&null!==JI&&0!==II.unjournaled.length&&(JI.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...JI},II.unjournaled),II.unjournaled=[],II.lastJournalMs=performance.now())}closeSegment(II){const JI=this.segment;this.segment=null,this.pendingCutUs=null,null!==JI&&(II&&this.onSegmentEncoded(),this.journalChunks(JI),this.finishing=this.finishing.then((async()=>{let II=null;try{await JI.mp4.finish()}catch(iI){II=iI}JI.parts.finish(),this.post({type:"videoSegmentClosed",journalId:JI.journalId,parts:JI.parts.partCount}),null!==II&&(console.error("Failed to finish a session replay video segment.",II),this.onMuxFailed(II instanceof Error?II.message:String(II)))})).catch((II=>{console.error("Failed to close a session replay video segment.",II)})))}whenFinished(){return this.finishing}}function om(II,JI){return null!==II&&JI>=II}class fm{constructor(II,JI,iI,pI,rI){let mI=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=II,this.cssSize=iI,this.post=pI,this.encoderPreference=rI,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new fI,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new CI(function(II){const JI=cI.map((JI=>nI(II,JI)));let iI=JI.length-1;for(;iI>0&&JI[iI].maxFps===JI[iI-1].maxFps&&JI[iI].maxMacroblocks===JI[iI-1].maxMacroblocks;)iI--;return iI}(II)),this.limiter=new bI(II.maxFps),this.captureFps=II.maxFps,this.segmenter=new jm(II.segmentDurationMs,JI,pI,(()=>{this.encoderFailures=0}),mI,(II=>{this.stopVideo(`Muxer failed: ${II}`)})),this.still=new eI(pI),this.stats=this.emptyStats()}handleFrame(II,JI,iI){const pI=performance.now();try{this.stats.deliveredFrames++;const rI=II.timestamp/1e3;if(this.segmenter.noteFrameArrival(rI),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(rI))return void this.stats.droppedForFpsCap++;if(this.still.offer(II,this.segmenter.recordingMs(II.timestamp)),null===iI)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(JI),this.noteCaptureFps(iI,pI),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(om(this.rebuildDueMs,pI)||om(this.fpsRebuildDueMs,pI)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=om(this.rebuildDueMs,pI)?null:this.rebuildDueMs,this.fpsRebuildDueMs=om(this.fpsRebuildDueMs,pI)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,II)}finally{II.close();const JI=performance.now()-pI;this.stats.workerBusyMs+=JI,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,JI),this.maybePostStats(pI)}}resize(II){0!==II.width&&0!==II.height&&(this.cssSize=II,this.scheduleRebuildIfSizeChanged())}updateHealth(II,JI){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const iI=this.quality.getLevelIndex(),pI=this.levelLimits().maxMacroblocks,rI=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:II,pingMs:JI});if(this.backpressureDropsSinceHealth=0,rI){const{maxFps:II,maxMacroblocks:JI}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:II,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(II),this.quality.getLevelIndex()<iI?this.rebuildDueMs=performance.now()+2e3:(null===this.active||JI!==pI||II<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(II){return this.hidden=II,II?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(II){this.suspended=!0;const JI=this.operations.then(II).catch((II=>{console.error("Session replay encoder operation failed.",II)})).finally((()=>{this.operations===JI&&(this.suspended=!1)}));return this.operations=JI,JI}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var II;null===(II=this.active)||void 0===II||II.encoder.close(),this.active=null}async drainAndCloseSegment(){const II=this.active;null===II||await async function(II,JI){let iI;const pI=new Promise((II=>{iI=setTimeout((()=>{II(!1)}),JI)}));try{return await Promise.race([II.then((()=>!0)),pI])}finally{clearTimeout(iI)}}(II.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(II,"flush timed out")}encode(II,JI){const iI=this.segmenter.needsKeyFrame(JI.timestamp)||JI.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;iI&&(this.lastKeyframeUs=JI.timestamp);const pI=this.scaleToEncoder(II,JI);try{II.encoder.encode(pI,{keyFrame:iI})}catch(rI){return void(rI instanceof DOMException&&("InvalidStateError"===rI.name||"EncodingError"===rI.name)?this.failEncoder(II,rI.message):++this.refusedFrames>=30?this.failEncoder(II,`refused 30 frames in a row: ${String(rI)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",rI))}finally{pI!==JI&&pI.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(II,JI){let iI=JI;if(!this.scalerFailed)try{iI=this.scaler.scale(JI,II.size)}catch(pI){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",pI)}return iI.displayWidth===II.size.width&&iI.displayHeight===II.size.height||(II.sentMismatchedFrame=!0),iI}onEncoderOutput(II,JI,iI){const pI=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(II,JI,{containerCodec:iI.candidate.containerCodec,codec:iI.candidate.config.codec,width:iI.size.width,height:iI.size.height,fps:iI.fps}),this.stats.workerBusyMs+=performance.now()-pI}noteBackingSize(II){null!==this.backingSize&&FI(this.backingSize,II)||(this.backingSize=II,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(II,JI){this.captureFps=II,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=JI+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(II){return!FI(II.size,this.targetSize())||II.maxMacroblocks!==this.levelLimits().maxMacroblocks||II.fps!==this.encodeFps()}targetSize(){var II;return function(II,JI,iI){const pI=JI.width*JI.height<II.width*II.height?JI:II;let rI=NI(Math.max(pI.width,64)),mI=NI(Math.max(pI.height,64));if(AI({width:rI,height:mI})>iI){const II=rI,JI=mI;for(rI=NI(rI*Math.sqrt(16*iI*16/(rI*mI))),mI=NI(rI*JI/II);AI({width:rI,height:mI})>iI;)rI-=2,mI=NI(rI*JI/II)}return{width:rI,height:mI}}(this.cssSize,null!==(II=this.backingSize)&&void 0!==II?II:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||FI(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const II=performance.now(),JI=this.encodeFps(),iI=this.targetSize(),{maxMacroblocks:pI}=this.levelLimits(),rI=pI/this.config.maxMacroblocks,mI=function(II){const JI={width:II.width,height:II.height,bitrate:II.bitrate,framerate:II.maxFps},iI=[],pI=[II.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],rI=II.preferQualityLatency?oI:jI;for(const mI of pI)for(const II of WI)for(const pI of GI)for(const EI of rI)iI.push({config:{...JI,codec:II,hardwareAcceleration:mI,bitrateMode:pI,latencyMode:EI,avc:{format:"avc"}},containerCodec:"avc"});return iI.push({config:{...JI,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),iI}({...iI,bitrate:Math.round(VI(this.config,iI,rI)*JI/this.config.maxFps),maxFps:JI,...this.encoderPreference});let EI=null,gI=0;for(let xI=this.firstViableCandidate;xI<mI.length&&null===EI;xI++){const II=await VideoEncoder.isConfigSupported(mI[xI].config).catch((II=>(console.warn("VideoEncoder.isConfigSupported threw.",mI[xI].config,II),null)));null!==II&&void 0!==II&&II.supported&&(EI=mI[xI],gI=xI,this.firstViableCandidate=xI)}if(null===EI)return void this.markUnavailable(`No supported encoder config at ${iI.width}x${iI.height}`);const wI=new VideoEncoder({output:(II,JI)=>{this.onEncoderOutput(II,JI,MI)},error:II=>{this.failEncoder(MI,II.message)}}),MI={encoder:wI,candidates:mI,candidateIndex:gI,candidate:EI,size:iI,fps:JI,maxMacroblocks:pI,sentMismatchedFrame:!1};this.active=MI,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=om(this.rebuildDueMs,II)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{wI.configure(EI.config)}catch(uI){return void this.failEncoder(MI,uI instanceof Error?uI.message:String(uI))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return nI(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(II,JI){console.error("Session replay encoder failed.",II.candidate.config,JI),this.active===II&&(this.active=null,"closed"!==II.encoder.state&&II.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(II,JI,iI){var pI;let rI=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const mI=null===(pI=II[JI])||void 0===pI?void 0:pI.config.hardwareAcceleration;if(!("prefer-hardware"===mI&&iI||"no-preference"!==mI&&rI))return JI+1;for(let EI=JI+1;EI<II.length;EI++)if(II[EI].config.hardwareAcceleration!==mI)return EI;return II.length}(II.candidates,II.candidateIndex,II.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${JI}`))}stopVideo(II){if(this.unavailable)return;const JI=this.active;this.active=null,null!==JI&&"closed"!==JI.encoder.state&&JI.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(II)}markUnavailable(II){console.warn(`Session replay video stopped: ${II}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:II})}))}maybePostStats(II){var JI,iI,pI,rI;const mI=II-this.statsWindowStartMs;if(mI<5e3)return;const EI=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:mI,qualityLevel:this.quality.getLevelIndex(),codec:null!==(JI=null===EI||void 0===EI?void 0:EI.candidate.config.codec)&&void 0!==JI?JI:null,hardwareAcceleration:null!==(iI=null===EI||void 0===EI?void 0:EI.candidate.config.hardwareAcceleration)&&void 0!==iI?iI:null,encodeWidth:null!==(pI=null===EI||void 0===EI?void 0:EI.size.width)&&void 0!==pI?pI:0,encodeHeight:null!==(rI=null===EI||void 0===EI?void 0:EI.size.height)&&void 0!==rI?rI:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=II}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let sm=null,tm=null,Sm=0;function Tm(II){let JI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(II,{transfer:JI})}self.onmessage=II=>{const JI=II.data;if("stillsInit"!==JI.type)if(null===tm)switch(JI.type){case"init":sm=new fm(JI.videoConfig,JI.partPlan,JI.cssSize,Tm,JI.encoderPreference,JI.journalRecordingId&&KI.supported?{recordingId:JI.journalRecordingId,journal:new KI}:null);break;case"frame":if(null===sm){console.warn("Session replay video worker got a frame before its pipeline started"),JI.image.close();break}!function(II,JI,iI,pI,rI){if(JI instanceof VideoFrame)return void II.handleFrame(JI,pI,rI);let mI;try{mI=new VideoFrame(JI,{timestamp:iI})}catch(EI){return 0===Sm++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",EI),void(30===Sm&&II.stopVideo(`Bitmap frames keep failing: ${EI instanceof Error?EI.message:String(EI)}`))}finally{JI.close()}Sm=0,II.handleFrame(mI,pI,rI)}(sm,JI.image,JI.timestampUs,JI.xx,JI.captureFps);break;case"resize":sm.resize(JI.cssSize);break;case"health":sm.updateHealth(JI.gameFps,JI.pingMs);break;case"hidden":sm.setHidden(JI.hidden);break;case"flush":sm.flushSegment();break;case"cut":sm.cutAtNextFrame();break;case"gameJoined":sm.gameJoined()}else!function(II,JI){switch(JI.type){case"frame":JI.image instanceof ImageBitmap?II.handleFrame(JI.image,JI.timestampUs,JI.captureFps):JI.image.close();break;case"hidden":II.setHidden(JI.hidden);break;case"flush":case"cut":case"gameJoined":II.flush()}}(tm,JI);else tm=new DI(JI.plan,Tm)}})();', "Worker", void 0, iI.p + "sessionReplayVideo.worker.8faed0f5.worker.js")
    }

    function uJ(II) {
      return Math.max(2, 2 * Math.floor(II / 2))
    }

    function xJ(II) {
      return Math.ceil(II.width / 16) * Math.ceil(II.height / 16)
    }
    class kJ {
      constructor(II) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / II
      }
      setMaxFps(II) {
        const JI = 1e3 / II;
        this.nextDueMs += JI - this.intervalMs, this.intervalMs = JI
      }
      shouldKeep(II) {
        return !(II < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = II - this.nextDueMs > this.intervalMs ? II + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class eJ {
      constructor(II, JI, iI) {
        this.budgetMsPerSecond = II, this.minFps = JI, this.smoothedCostMs = iI
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(II) {
        const JI = this.paused ? .5 : .05;
        this.smoothedCostMs += (II - this.smoothedCostMs) * JI
      }
      maxFps(II) {
        return this.paused ? .1 : Math.min(II, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class PJ {
      static isSupported() {
        const II = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== II && "requestFrame" in II.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(II, JI, iI) {
        this.onFrame = JI, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = II.captureStream(0);
        const pI = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in pI ? pI : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(iI), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const II of this.stream.getTracks()) II.stop();
        this.video.srcObject = null
      }
    }
    class DJ {
      constructor(II, JI, iI, pI, rI) {
        this.worker = II, this.grab = pI, this.events = rI, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = iI.msPerSecond, this.frameCostFloorMs = iI.frameCostFloorMs, this.budget = new eJ(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = JI, this.captureFps = this.budgetedFps(), this.frameLimiter = new kJ(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(II) {
        if (this.stop(), this.render = II, "stream" === this.grab.path) {
          const JI = new PJ(II.canvas, (II => {
            this.onStreamFrame(II)
          }), (II => {
            this.stream === JI && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${II instanceof Error?II.message:String(II)}`))
          }));
          this.stream = JI
        }
      }
      stop() {
        var II;
        this.render = null, this.pendingGrab = null, null === (II = this.stream) || void 0 === II || II.close(), this.stream = null
      }
      setMaxFps(II) {
        this.wantedFps = II, this.applyFps()
      }
      onAfterRender() {
        const II = performance.timeOrigin + performance.now(),
          JI = this.render;
        if (null === JI) return;
        const iI = performance.now();
        if (null !== this.pendingGrab) {
          if (iI - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(II)) return;
        const pI = {
          startMs: iI,
          timestampUs: Math.round(1e3 * II),
          xx: {
            width: JI.canvas.width,
            height: JI.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, pI) : "bitmap" === this.grab.path ? this.grabBitmap(JI.canvas, pI) : this.grabVideoFrame(JI.canvas, pI)
      }
      requestStreamFrame(II, JI) {
        this.pendingGrab = JI;
        try {
          II.request()
        } catch (iI) {
          return this.pendingGrab = null, void this.grabFailed(iI)
        }
        JI.syncMs = performance.now() - JI.startMs
      }
      grabVideoFrame(II, JI) {
        let iI;
        try {
          iI = new VideoFrame(II, {
            timestamp: JI.timestampUs
          })
        } catch (pI) {
          return void this.grabFailed(pI)
        }
        this.deliver(iI, JI), this.recordCost(Math.max(2 * (performance.now() - JI.startMs), this.frameCostFloorMs))
      }
      grabBitmap(II, JI) {
        const iI = this.grab.cssSize(),
          pI = function(II, JI, iI) {
            const pI = JI.width * JI.height < II.width * II.height ? JI : II;
            let rI = uJ(Math.max(pI.width, 64)),
              mI = uJ(Math.max(pI.height, 64));
            if (xJ({
                width: rI,
                height: mI
              }) > iI) {
              const II = rI,
                JI = mI;
              for (rI = uJ(rI * Math.sqrt(16 * iI * 16 / (rI * mI))), mI = uJ(rI * JI / II); xJ({
                  width: rI,
                  height: mI
                }) > iI;) rI -= 2, mI = uJ(rI * JI / II)
            }
            return {
              width: rI,
              height: mI
            }
          }(0 === iI.width ? JI.xx : iI, JI.xx, this.grab.maxMacroblocks);
        this.pendingGrab = JI, createImageBitmap(II, {
          resizeWidth: pI.width,
          resizeHeight: pI.height,
          resizeQuality: "low"
        }).then((II => {
          this.pendingGrab === JI ? (this.pendingGrab = null, this.deliverMeasured(II, JI)) : II.close()
        }), (II => {
          this.pendingGrab === JI && (this.pendingGrab = null, this.grabFailed(II))
        })), JI.syncMs = performance.now() - JI.startMs
      }
      onStreamFrame(II) {
        const JI = this.pendingGrab;
        if (null === JI) return;
        this.pendingGrab = null;
        const iI = performance.now();
        let pI;
        try {
          pI = new VideoFrame(II, {
            timestamp: JI.timestampUs
          })
        } catch (rI) {
          return void this.grabFailed(rI)
        }
        JI.syncMs += performance.now() - iI, this.deliverMeasured(pI, JI)
      }
      deliverMeasured(II, JI) {
        const iI = performance.now();
        this.deliver(II, JI), this.recordCost(Math.max(JI.syncMs + performance.now() - iI, this.frameCostFloorMs))
      }
      deliver(II, JI) {
        const iI = {
          type: "frame",
          image: II,
          timestampUs: JI.timestampUs,
          xx: JI.xx,
          captureFps: JI.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(iI, [II])
        } catch (pI) {
          return II.close(), void this.grabFailed(pI)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(II) {
        this.budget.record(II), this.applyFps()
      }
      grabFailed(II) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", II);
        !(II instanceof DOMException && "InvalidStateError" === II.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${II instanceof Error?II.message:String(II)}`))
      }
      applyFps() {
        const II = this.budgetedFps();
        if (II === this.captureFps) return;
        this.captureFps = II, this.frameLimiter.setMaxFps(II);
        const JI = this.budgetMsPerSecond > 0 && this.budget.paused;
        JI !== this.paused && (this.paused = JI, this.events.pausedChanged(JI, this.budget.averageCostMs), JI && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var LJ = iI(1689);
    class XJ {
      constructor(II) {
        this.events = II, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var II;
        const JI = (0, LJ.$)().gameRender();
        if (null === JI || JI.canvas === this.canvas) return JI;
        const iI = null !== this.canvas;
        return this.canvas = JI.canvas, this.observe(JI.canvas, null !== (II = JI.contextEvents) && void 0 !== II ? II : JI.canvas), iI ? this.events.onCanvasSwapped(JI) : this.events.onFirstCanvas(JI), JI
      }
      stop() {
        var II, JI;
        null === (II = this.resizeObserver) || void 0 === II || II.disconnect(), null === (JI = this.listeners) || void 0 === JI || JI.abort()
      }
      observe(II, JI) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: iI
        } = this.listeners;
        JI.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: iI
        }), JI.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: iI
        });
        const pI = II.getBoundingClientRect();
        this.size = {
          width: Math.round(pI.width),
          height: Math.round(pI.height)
        }, this.resizeObserver = new ResizeObserver((II => {
          const JI = II[II.length - 1].contentRect,
            iI = {
              width: Math.round(JI.width),
              height: Math.round(JI.height)
            };
          0 !== iI.width && 0 !== iI.height && (this.size = iI, this.events.onResized(iI))
        })), this.resizeObserver.observe(II)
      }
    }
    const HJ = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      qJ = 12e4;
    class hJ extends Error {
      constructor(II, JI) {
        super(JI), this.reason = II
      }
    }
    class ZJ {
      constructor(II, JI, iI, pI, rI) {
        this.access = II, this.uploadToken = JI, this.transport = iI, this.callbacks = pI, this.options = rI, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(II) {
        return this.segments.has(II)
      }
      open(II, JI) {
        this.segments.set(II, {
          journalId: II,
          sequence: JI,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(II, JI) {
        const iI = this.segments.get(II);
        if (void 0 !== iI) {
          iI.parts.push(JI), iI.bytes += JI.bytes.byteLength, !iI.cut && null === iI.totalParts && iI.bytes > this.options.maxHeldBytes / 2 && (iI.cut = !0, this.callbacks.cut());
          for (const II of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(II, "byteCap"), this.downUntilMs = this.options.nowMs() + qJ
          }
          this.pump()
        }
      }
      close(II, JI) {
        const iI = this.segments.get(II);
        void 0 !== iI && (iI.totalParts = JI, this.pump())
      }
      forget(II) {
        this.segments.delete(II)
      }
      releaseAll() {
        for (const II of this.segments.values()) II.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: II.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let II = 0;
        for (const JI of this.segments.values()) II += JI.bytes;
        return II
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let JI = this.nextWork(); null !== JI; JI = this.nextWork()) try {
            await this.advance(JI)
          } catch (II) {
            const iI = II instanceof hJ ? II.reason : "unreachable",
              pI = "unreachable" === iI || "refused" === iI;
            console.warn(`Session replay part joiner failed on video segment ${JI.sequence}; uploading ${pI?"every held segment":"it"} straight to storage.`, II), "unreachable" === iI && (this.downUntilMs = this.options.nowMs() + qJ);
            for (const rI of pI ? [...this.segments.values()] : [JI]) this.handBack(rI, iI)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const II of this.segments.values())
          if (II.sentParts < II.parts.length || II.totalParts === II.parts.length) return II;
        return null
      }
      async advance(II) {
        if (II.sentParts < II.parts.length) return this.expectHeld(await this.sendPart(II, II.parts[II.sentParts])), void II.sentParts++;
        for (let JI = 0; this.owns(II.journalId); JI++) {
          const iI = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: II.sequence,
            parts: II.parts.length
          })));
          if (!this.owns(II.journalId)) return;
          if ("stored" === iI.outcome && iI.stored.parts === II.parts.length) return this.segments.delete(II.journalId), void this.callbacks.stored(II.journalId, II.sequence, iI.stored);
          if ("missing" !== iI.outcome || JI >= 2) throw this.failure(iI);
          for (const JI of iI.parts) {
            if (!this.owns(II.journalId)) return;
            const iI = II.parts[JI];
            if (void 0 === iI) throw new hJ("missing", `the joiner asked for part ${JI} of ${II.parts.length}`);
            this.expectHeld(await this.sendPart(II, iI))
          }
        }
      }
      sendPart(II, JI) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: II.sequence,
          index: JI.index,
          meta: {
            ...JI.meta,
            startMs: Math.round(JI.meta.startMs),
            endMs: Math.round(JI.meta.endMs)
          },
          completeUntilUs: JI.completeUntilUs
        }, JI.bytes)))
      }
      expectHeld(II) {
        if ("buffered" !== II.outcome) throw this.failure(II)
      }
      failure(II) {
        if ("refused" === II.outcome) return this.refused = !0, new hJ("refused", `refused: ${II.reason}`);
        const JI = "stored" === II.outcome ? "shortStored" : "missing" === II.outcome ? "missing" : "closed";
        return new hJ(JI, `answered ${II.outcome}`)
      }
      async request(II) {
        for (let iI = 1;; iI++) {
          try {
            return await II()
          } catch (JI) {
            if (iI >= 3) throw JI
          }
          await this.options.wait(1e3 * 2 ** (iI - 1))
        }
      }
      handBack(II, JI) {
        this.segments.delete(II.journalId) && (this.stats.handBacks[JI]++, this.callbacks.handBack(II.journalId, II.sequence, II.parts, II.totalParts))
      }
    }
    const KJ = bI.e;
    class yJ {
      constructor(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = II, this.uploadToken = JI, this.nextTelemetrySequence = iI, this.queuedDomAfter = pI, this.nowMs = rI, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(II, JI, iI, pI, rI) {
        const mI = this.segment(II, JI, iI, pI);
        if (void 0 === rI) return void this.request(mI, 0);
        const EI = rI.then((() => {
          this.stopped || this.segments.get(nJ(II, JI)) !== mI || mI.requested || this.request(mI, 0), this.videoDue === EI && (this.videoDue = null)
        }));
        this.videoDue = EI
      }
      async takeDom(II) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, II);
        const JI = this.dom;
        if ((null === JI || void 0 === JI ? void 0 : JI.sequence) !== II) return;
        this.dom = null;
        const iI = await JI.upload;
        return void 0 !== iI && cJ(iI, this.nowMs()) ? iI.upload : void 0
      }
      async get(II, JI, iI, pI, rI) {
        const mI = this.segment(II, JI, iI, rI),
          EI = mI.requests.find((II => pI >= II.first && pI < II.end));
        if (void 0 === this.valid(mI, pI) && void 0 !== EI) {
          const II = await EI.answer.catch((() => null));
          if (null !== II && "rejected" in II) return II
        }
        let gI = this.valid(mI, pI);
        if (void 0 === gI) {
          const II = await this.request(mI, pI).answer;
          if ("rejected" in II) return II;
          gI = II[0]
        }
        return gI
      }
      takeTelemetry(II) {
        const JI = this.telemetry;
        if ((null === JI || void 0 === JI ? void 0 : JI.sequence) === II) return this.telemetry = null, cJ(JI.held, this.nowMs()) ? JI.held.target : void 0
      }
      peek(II, JI, iI) {
        const pI = this.segments.get(nJ(II, JI));
        return void 0 === pI ? void 0 : this.valid(pI, iI)
      }
      expire(II, JI, iI) {
        const pI = this.segments.get(nJ(II, JI)),
          rI = null === pI || void 0 === pI ? void 0 : pI.held.get(iI);
        if (void 0 !== pI && void 0 !== rI)
          for (const [mI, EI] of pI.held) EI.expiresAtMs <= rI.expiresAtMs && pI.held.delete(mI)
      }
      stop() {
        this.stopped = !0
      }
      forget(II, JI) {
        this.segments.delete(nJ(II, JI))
      }
      segment(II, JI, iI, pI) {
        const rI = nJ(II, JI);
        let mI = this.segments.get(rI);
        return void 0 === mI && (mI = {
          kind: II,
          sequence: JI,
          contentType: iI,
          slots: pI,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(rI, mI)), mI
      }
      valid(II, JI) {
        const iI = II.held.get(JI);
        return void 0 !== iI && cJ(iI, this.nowMs()) ? iI.target : void 0
      }
      telemetryToAskFor() {
        const II = this.nextTelemetrySequence(),
          JI = this.telemetry;
        return this.telemetryAsked === II || null !== JI && JI.sequence === II && cJ(JI.held, this.nowMs()) ? null : II
      }
      domToAskFor() {
        var II;
        const JI = this.queuedDomAfter(this.domTaken);
        return null === JI || JI.sequence === (null === (II = this.dom) || void 0 === II ? void 0 : II.sequence) ? null : JI
      }
      request(II, JI) {
        const iI = JI < II.slots.count ? II.slots.count : JI + 1,
          pI = this.nowMs();
        II.requested = !0;
        const rI = "video" === II.kind ? this.telemetryToAskFor() : null;
        null !== rI && (this.telemetryAsked = rI);
        const mI = "video" === II.kind ? this.domToAskFor() : null,
          EI = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: II.kind,
            sequence: II.sequence,
            contentType: II.contentType,
            parts: {
              first: JI,
              count: iI - JI,
              maxBytes: II.slots.maxBytes
            },
            ...null === rI ? {} : {
              nextTelemetry: {
                sequence: rI,
                maxBytes: KJ
              }
            },
            ...null === mI ? {} : {
              dom: mI
            }
          });
        if (null !== mI) {
          const II = EI.then((II => {
            if ("rejected" in II || void 0 === II.domUpload) return;
            const {
              expiresInSecs: JI,
              ...iI
            } = II.domUpload;
            return {
              upload: iI,
              expiresAtMs: pI + 1e3 * JI
            }
          }), (() => {
            var II;
            (null === (II = this.dom) || void 0 === II ? void 0 : II.sequence) === mI.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: mI.sequence,
            upload: II
          }
        }
        const gI = EI.then((iI => {
            var mI, EI;
            if ("rejected" in iI) return iI;
            const gI = pI + 1e3 * iI.expiresInSecs;
            iI.targets.forEach(((iI, pI) => {
              II.held.set(JI + pI, {
                target: iI,
                expiresAtMs: gI
              })
            }));
            return null !== rI && rI >= this.nextTelemetrySequence() && (null !== (mI = null === (EI = this.telemetry) || void 0 === EI ? void 0 : EI.sequence) && void 0 !== mI ? mI : -1) <= rI && void 0 !== iI.telemetryTarget && (this.telemetry = {
              sequence: rI,
              held: {
                target: iI.telemetryTarget,
                expiresAtMs: gI
              }
            }), iI.targets
          })),
          wI = {
            first: JI,
            end: iI,
            answer: gI
          };
        II.requests.push(wI);
        const MI = () => {
          II.requests.splice(II.requests.indexOf(wI), 1), null !== rI && this.telemetryAsked === rI && (this.telemetryAsked = null)
        };
        return gI.then(MI, MI), wI
      }
    }

    function cJ(II, JI) {
      return II.expiresAtMs - 6e4 > JI
    }

    function nJ(II, JI) {
      return `${II}:${JI}`
    }
    const CJ = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function FJ(II) {
      return new Promise((JI => {
        const iI = () => {
            clearTimeout(pI), window.removeEventListener("online", iI), JI()
          },
          pI = setTimeout(iI, II);
        window.addEventListener("online", iI)
      }))
    }
    const NJ = ["video", "dom"],
      AJ = "video",
      VJ = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      bJ = "an earlier part of its segment was dropped",
      WJ = new Set([403, 408, 409, 429]),
      GJ = new Set(["RequestTimeout", "IncompleteBody"]);
    class jJ {
      constructor(II, JI, iI, pI) {
        this.transport = II, this.uploadToken = JI, this.options = iI, this.callbacks = pI, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new yJ(II, JI, (() => {
          var II;
          return null !== (II = this.nextSequence.get("telemetry")) && void 0 !== II ? II : 0
        }), (II => {
          const JI = this.queue.find((JI => "dom" === JI.kind && JI.sequence > II));
          return void 0 === JI ? null : {
            sequence: JI.sequence,
            byteLength: JI.bytes.byteLength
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
        return this.queue.map((II => {
          let {
            kind: JI,
            sequence: iI,
            meta: pI
          } = II;
          return {
            kind: JI,
            sequence: iI,
            meta: pI
          }
        }))
      }
      openSegment(II, JI, iI, pI) {
        const rI = this.takeSequence(II);
        return this.prefetchTargets(II, rI, JI, iI, pI), rI
      }
      prefetchTargets(II, JI, iI, pI, rI) {
        this.stopped || this.targets.prefetch(II, JI, iI, pI, rI)
      }
      peekTarget(II, JI, iI) {
        return this.targets.peek(II, JI, iI)
      }
      closeSegment(II, JI) {
        this.targets.forget(II, JI), II === AJ && this.brokenSegments.delete(JI)
      }
      enqueue(II) {
        var JI, iI, pI;
        const rI = null !== (JI = null !== (iI = null === (pI = II.part) || void 0 === pI ? void 0 : pI.sequence) && void 0 !== iI ? iI : II.sequence) && void 0 !== JI ? JI : null;
        if (this.stopped) return this.callbacks.onDropped(II, "uploader stopped", rI), null;
        if (null !== rI && II.kind === AJ && this.brokenSegments.has(rI)) return this.callbacks.onDropped(II, bJ, rI), null;
        "still" === II.kind && this.removeQueued(II.kind);
        const mI = {
            ...II,
            sequence: null !== rI && void 0 !== rI ? rI : this.takeSequence(II.kind)
          },
          EI = this.queue.findIndex(((JI, iI) => (iI > 0 || !this.uploadInFlight) && VJ[JI.kind] > VJ[II.kind]));
        return this.queue.splice(-1 === EI ? this.queue.length : EI, 0, mI), this.queuedBytes += II.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(mI) ? mI.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const II of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= II.bytes.byteLength, this.callbacks.onDropped(II, "uploader stopped", II.sequence)
      }
      takeSequence(II) {
        var JI;
        const iI = null !== (JI = this.nextSequence.get(II)) && void 0 !== JI ? JI : 0;
        return this.nextSequence.set(II, iI + 1), iI
      }
      removeQueued(II) {
        for (let JI = this.queue.length - 1; JI >= (this.uploadInFlight ? 1 : 0); JI--)
          if (this.queue[JI].kind === II) {
            const [II] = this.queue.splice(JI, 1);
            this.queuedBytes -= II.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const II of NJ)
          for (const JI of [!1, !0])
            for (let iI = this.uploadInFlight ? 1 : 0; iI < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const pI = this.queue[iI];
              if (pI.kind !== II || !0 === pI.dropLast && !JI) {
                iI++;
                continue
              }
              const [rI] = this.queue.splice(iI, 1);
              this.queuedBytes -= rI.bytes.byteLength, this.callbacks.onDropped(rI, "backlog over cap", rI.sequence), this.segmentBroken(rI)
            }
      }
      segmentBroken(II) {
        if (void 0 !== II.part && II.kind === AJ) {
          this.brokenSegments.add(II.sequence);
          for (let JI = this.queue.length - 1; JI >= (this.uploadInFlight ? 1 : 0); JI--) {
            const iI = this.queue[JI];
            iI.kind === AJ && void 0 !== iI.part && iI.sequence === II.sequence && (this.queue.splice(JI, 1), this.queuedBytes -= iI.bytes.byteLength, this.callbacks.onDropped(iI, bJ, iI.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const II = this.queue[0];
            this.uploadInFlight = !0;
            const JI = await this.upload(II);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= II.bytes.byteLength, "uploaded" !== JI.type ? (this.callbacks.onDropped(II, JI.reason, II.sequence), this.segmentBroken(II), "refused" !== JI.type || this.stopped || "telemetry" !== II.kind || (console.warn(`Session replay uploads refused (${JI.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(JI.reason))) : this.callbacks.onUploaded(II, II.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(II) {
        let JI = null,
          iI = 0;
        for (let rI = 1;; rI++) {
          try {
            if (null === JI) {
              const iI = await this.requestTarget(II);
              if ("rejected" in iI) {
                if (!iI.retryable) return {
                  type: "refused",
                  reason: iI.reason
                };
                throw new Error(`rejected for now: ${iI.reason}`)
              }
              JI = iI
            }
            try {
              "put" === JI.type ? await this.transport.put(JI.url, II.bytes, II.contentType, JI.ifNoneMatch) : await this.transport.post(JI.target, II.bytes, II.contentType)
            } catch (pI) {
              if (pI instanceof BI.c && null !== pI.status && pI.status < 500 && !WJ.has(pI.status) && (null === pI.storageCode || !GJ.has(pI.storageCode))) return console.warn(`Session replay ${II.kind} segment ${II.sequence} refused by storage:`, pI), {
                type: "dropped",
                reason: pI.message
              };
              throw pI
            }
            return {
              type: "uploaded"
            }
          } catch (pI) {
            const rI = pI instanceof Error ? pI.message : String(pI),
              mI = void 0 === II.part ? "" : ` part ${II.part.index}`;
            if (console.warn(`Session replay ${II.kind} segment ${II.sequence}${mI} upload failed:`, pI), pI instanceof BI.c && (403 === pI.status && (JI = null, void 0 !== II.part && this.targets.expire(II.kind, II.sequence, II.part.index)), ++iI >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: rI
            }
          }
          const mI = Math.min(3e4, this.options.baseBackoffMs * 2 ** (rI - 1));
          if (await this.options.wait(mI * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(II) {
        const {
          part: JI
        } = II;
        if (void 0 !== JI) {
          const iI = await this.targets.get(II.kind, II.sequence, II.contentType, JI.index, JI.slots);
          return "rejected" in iI ? iI : {
            type: "post",
            target: iI
          }
        }
        const iI = "dom" === II.kind ? await this.targets.takeDom(II.sequence) : void 0;
        if (void 0 !== iI) return {
          type: "put",
          url: iI.uploadUrl,
          ifNoneMatch: iI.ifNoneMatch
        };
        const pI = "telemetry" === II.kind && II.bytes.byteLength <= KJ ? this.targets.takeTelemetry(II.sequence) : void 0;
        if (void 0 !== pI) return {
          type: "post",
          target: pI
        };
        const rI = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: II.kind,
          sequence: II.sequence,
          contentType: II.contentType,
          byteLength: II.bytes.byteLength
        });
        return "rejected" in rI ? rI : {
          type: "put",
          url: rI.uploadUrl,
          ifNoneMatch: rI.ifNoneMatch
        }
      }
    }

    function oJ(II) {
      return 8 + II
    }
    class fJ {
      constructor(II, JI, iI, pI, rI) {
        let mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = II, this.slots = JI, this.manifest = iI, this.journal = pI, this.cut = rI, this.joiner = mI, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(II, JI) {
        switch (II.type) {
          case "videoSegmentOpened": {
            var iI, pI;
            if (null !== (iI = this.joiner) && void 0 !== iI && iI.accepting) {
              var rI;
              const JI = this.uploader.takeSequence("video");
              this.joiner.open(II.journalId, JI), this.openJournalId = II.journalId, null === (rI = this.journal) || void 0 === rI || rI.videoQueued(II.journalId, JI);
              break
            }
            const mI = this.uploader.openSegment("video", "video/mp4", this.slots, JI);
            this.segments.set(II.journalId, {
              sequence: mI,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = II.journalId, null === (pI = this.journal) || void 0 === pI || pI.videoQueued(II.journalId, mI);
            break
          }
          case "videoPart": {
            var mI;
            if (null !== (mI = this.joiner) && void 0 !== mI && mI.owns(II.journalId)) {
              const {
                index: JI,
                bytes: iI,
                meta: pI,
                completeUntilUs: rI,
                completeUntilIndex: mI
              } = II;
              this.joiner.addPart(II.journalId, {
                index: JI,
                bytes: iI,
                meta: pI,
                completeUntilUs: rI,
                completeUntilIndex: mI
              });
              break
            }
            const JI = this.segments.get(II.journalId);
            void 0 !== JI && this.enqueuePart(II.journalId, JI.sequence, II);
            break
          }
          case "videoSegmentClosed": {
            var EI;
            if (null !== (EI = this.joiner) && void 0 !== EI && EI.owns(II.journalId)) {
              var gI;
              if (this.openJournalId === II.journalId && (this.openJournalId = null), II.parts > 0) this.joiner.close(II.journalId, II.parts);
              else this.joiner.forget(II.journalId), null === (gI = this.journal) || void 0 === gI || gI.videoSettled(II.journalId);
              break
            }
            const JI = this.segments.get(II.journalId);
            if (void 0 === JI) break;
            JI.totalParts = II.parts, this.openJournalId === II.journalId && (this.openJournalId = null), this.maybeDone(II.journalId, JI);
            break
          }
        }
      }
      joinedStored(II, JI, iI) {
        this.manifest.setVideoSegment(JI, iI.meta, null), this.storedWhole.set(JI, II)
      }
      joinedHandedBack(II, JI, iI, pI) {
        const rI = {
          sequence: JI,
          settledParts: 0,
          totalParts: pI,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(II, rI), this.uploader.prefetchTargets("video", JI, "video/mp4", this.slots);
        for (const mI of iI) this.enqueuePart(II, JI, mI)
      }
      enqueuePart(II, JI, iI) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: iI.bytes,
          meta: {
            type: "video",
            meta: iI.meta,
            journalId: II,
            index: iI.index,
            completeUntilUs: iI.completeUntilUs,
            completeUntilIndex: iI.completeUntilIndex
          },
          part: {
            sequence: JI,
            index: iI.index,
            slots: this.slots
          }
        })
      }
      landed(II, JI) {
        if (null !== II.completeUntilUs && II.meta.endMs > II.meta.startMs) {
          var iI, pI;
          const rI = this.segments.get(II.journalId);
          void 0 !== rI && (rI.landedParts = II.index + 1), this.manifest.setVideoSegment(JI, II.meta, II.index + 1), null === (iI = this.journal) || void 0 === iI || iI.videoPartLanded(II.journalId, {
            partsLanded: II.index + 1,
            completeUntilUs: II.completeUntilUs,
            meta: II.meta
          }, null !== (pI = II.completeUntilIndex) && void 0 !== pI ? pI : 0)
        }
        this.settled(II)
      }
      dropped(II) {
        this.settled(II), II.journalId === this.openJournalId && II.journalId !== this.cutJournalId && (this.cutJournalId = II.journalId, this.cut())
      }
      listed(II, JI) {
        if (null !== JI)
          for (const [pI, rI] of this.segments) rI.sequence === II && (rI.listedParts = Math.max(rI.listedParts, JI), this.maybeDone(pI, rI));
        else {
          const JI = this.storedWhole.get(II);
          var iI;
          void 0 !== JI && (this.storedWhole.delete(II), null === (iI = this.journal) || void 0 === iI || iI.videoSettled(JI))
        }
      }
      settled(II) {
        const JI = this.segments.get(II.journalId);
        void 0 !== JI && (JI.settledParts++, this.maybeDone(II.journalId, JI))
      }
      maybeDone(II, JI) {
        if (null === JI.totalParts || JI.settledParts < JI.totalParts) return;
        const iI = JI.listedParts >= JI.landedParts;
        var pI, rI;
        JI.uploaded || (JI.uploaded = !0, this.uploader.closeSegment("video", JI.sequence), iI || null === (pI = this.journal) || void 0 === pI || pI.videoUploaded(II));
        iI && (this.segments.delete(II), null === (rI = this.journal) || void 0 === rI || rI.videoSettled(II))
      }
    }
    var sJ = iI(6094),
      tJ = iI(7365),
      SJ = iI(7338);
    const TJ = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (dJ = 64, aJ = CI.o, 9 + dJ * oJ(aJ))
    };
    var dJ, aJ;
    const OJ = {
        msPerSecond: mI.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: mI.desktop.captureFrameCostFloorMs
      },
      YJ = {
        count: 1,
        maxBytes: TJ.maxBytes
      };
    class RJ {
      constructor(II, JI) {
        this.deps = II, this.videoStatus = JI, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new XJ({
          onFirstCanvas: II => {
            void 0 === II.noVideo ? this.attachToCanvas(II) : (0, tJ.q)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = II.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: II => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== II.noVideo ? this.videoUnavailable(II.noVideo) : null !== this.capture && (this.capture.start(II), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: II => {
            this.postToWorker({
              type: "resize",
              cssSize: II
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
      attachToCanvas(II) {
        const JI = this.deps.videoConfig;
        let iI = null,
          pI = "video";
        if ("recorded_stills" === this.videoStatus ? (iI = () => {
            this.startStills(II)
          }, pI = "stills") : "no_game" === this.videoStatus && null !== JI && (iI = () => {
            this.startVideo(II, JI), this.setVideoStatus("not_filmed", null)
          }), null !== iI) try {
          iI()
        } catch (rI) {
          console.warn(`Session replay couldn't start its ${pI}; recording DOM and events without it.`, rI), this.videoUnavailable(`${pI} couldn't start: ${rI instanceof Error?rI.message:String(rI)}`)
        }
      }
      startVideo(II, JI) {
        var iI, pI, rI;
        const mI = new MJ,
          EI = (0, CI.s)(JI),
          gI = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          wI = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => MI), gI),
          MI = new fJ(this.deps.uploader, EI, this.deps.manifest, this.deps.journal, gI, wI);
        this.beginCapture(mI, MI), this.joiner = wI, this.deps.debug.joiner = null !== (iI = null === wI || void 0 === wI ? void 0 : wI.stats) && void 0 !== iI ? iI : null;
        const uI = (0, TI.getOperatingSystem)(),
          xI = (0, SI.c)();
        this.postToWorker({
          type: "init",
          videoConfig: JI,
          partPlan: {
            ...EI,
            partDurationMs: JI.partDurationMs,
            keyframeIntervalMs: JI.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: JI.softwareEncoderPlatforms.includes(uI),
            preferQualityLatency: "ios" === uI
          },
          journalRecordingId: null !== (pI = null === (rI = this.deps.journal) || void 0 === rI ? void 0 : rI.recordingId) && void 0 !== pI ? pI : null
        });
        const kI = function(II, JI, iI, pI) {
          const rI = pI && II.streamGrabEngines.includes(iI) ? "stream" : II.videoFrameGrabPlatforms.includes(JI) ? "videoFrame" : "bitmap";
          return {
            path: rI,
            frameCostFloorMs: Math.max(II.captureFrameCostFloorMs, "stream" === rI ? 2.5 : 0, "ios" === JI ? 3.5 : 0)
          }
        }(JI, uI, xI, PJ.isSupported() && !II.renderer.endsWith("webgpu"));
        this.capture = new DJ(mI, JI.maxFps, {
          msPerSecond: JI.captureBudgetMsPerSecond,
          frameCostFloorMs: kI.frameCostFloorMs
        }, {
          path: kI.path,
          maxMacroblocks: JI.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: II => {
            this.endVideo(), this.videoStopped("stopped_error", II)
          },
          pausedChanged: SJ.k
        }), this.capture.start(II)
      }
      startStills(II) {
        const JI = new MJ,
          iI = new fJ(this.deps.uploader, YJ, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(JI, iI), this.postToWorker({
          type: "stillsInit",
          plan: TJ
        }), this.capture = new DJ(JI, 2, OJ, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: II => {
            this.endVideo(), this.videoStopped("stopped_error", II)
          },
          pausedChanged: SJ.k
        }), this.capture.start(II)
      }
      beginCapture(II, JI) {
        II.onmessage = II => {
          this.onWorkerMessage(II.data, JI)
        }, II.onerror = JI => {
          console.error("Session replay video worker error.", JI.message), this.worker === II && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${JI.message||"it didn't load"}`))
        }, this.worker = II, this.uploads = JI, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(II, JI, iI) {
        return new ZJ(II, this.deps.recording.uploadToken, new JJ(II.url), {
          stored: (II, iI, pI) => {
            JI().joinedStored(II, iI, pI), this.deps.pageExit.segmentLanded()
          },
          handBack: (II, iI, pI, rI) => {
            JI().joinedHandedBack(II, iI, pI, rI)
          },
          cut: iI
        }, {
          wait: FJ,
          nowMs: Date.now,
          maxHeldBytes: HJ[this.deps.platformType]
        })
      }
      onWorkerMessage(II, JI) {
        var iI, pI, rI, mI;
        switch (II.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), JI.onWorkerMessage(II, "videoSegmentOpened" === II.type ? null === (iI = this.deps.dom()) || void 0 === iI ? void 0 : iI.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(II, document.hidden);
            break;
          case "stats":
            rI = this.deps.debug, mI = II.stats, rI.workerStats.push(mI), rI.workerStats.length > 120 && rI.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(II.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = II.level, null === (pI = this.capture) || void 0 === pI || pI.setMaxFps(II.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, NI.b)(),
              level: II.level,
              maxFps: II.maxFps,
              reason: II.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${II.level} (${II.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(II.reason)
        }
      }
      videoUnavailable(II) {
        var JI, iI;
        null === (JI = this.capture) || void 0 === JI || JI.stop(), this.capture = null, null === (iI = this.worker) || void 0 === iI || iI.terminate(), this.worker = null, this.videoStopped("stopped_error", II)
      }
      videoStopped(II, JI) {
        (0, tJ.q)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = JI, "stopped_error" === II && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(II, JI))
      }
      setVideoStatus(II, JI) {
        this.videoStatus = II, (0, tJ.q)(II) || (0, sJ.e)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, SJ.o)(II, JI)
      }
      maybeLogStats(II) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const JI = Math.round(1e3 * II.encodedFrames / II.windowMs);
        console.warn(`Session replay stats: ${JI} fps encoded, ${II.encodeWidth}x${II.encodeHeight} ${II.hardwareAcceleration}`)
      }
      onCellular() {
        (0, tJ.q)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var II;
        null === (II = this.capture) || void 0 === II || II.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const JI = this.worker;
        this.worker = null, setTimeout((() => {
          null === JI || void 0 === JI || JI.terminate()
        }), 15e3)
      }
      postToWorker(II) {
        var JI;
        null === (JI = this.worker) || void 0 === JI || JI.postMessage(II)
      }
    }
    const QJ = 3 * bI.e / 4,
      UJ = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var lJ = iI(42907);
    const vJ = {
        count: 1,
        maxBytes: CI.o
      },
      zJ = "image/jpeg";
    class BJ {
      constructor(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bI.h;
        this.uploader = II, this.manifest = JI, this.relay = iI, this.keepalive = pI, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(II, JI) {
        let {
          bytes: iI,
          small: pI,
          atMs: rI
        } = II;
        const mI = iI.byteLength <= vJ.maxBytes ? iI : pI;
        null !== mI && (this.latest = {
          bytes: mI,
          small: pI,
          atMs: rI
        }, JI && this.upload())
      }
      upload() {
        var II, JI;
        const iI = this.latest;
        if (this.stopped || null === iI || iI.atMs <= (null !== (II = null === (JI = this.queued) || void 0 === JI ? void 0 : JI.atMs) && void 0 !== II ? II : -1 / 0)) return;
        const pI = this.takeSequence();
        this.queued = {
          atMs: iI.atMs,
          sequence: pI
        }, this.uploader.enqueue({
          kind: "still",
          contentType: zJ,
          bytes: iI.bytes,
          meta: {
            type: "still",
            atMs: iI.atMs,
            sequence: pI
          },
          part: {
            sequence: pI,
            index: 0,
            slots: vJ
          }
        })
      }
      landed(II) {
        this.manifest.setStill(II.atMs, II.sequence), this.uploader.closeSegment("still", II.sequence)
      }
      dropped(II) {
        this.uploader.closeSegment("still", II.sequence)
      }
      beacon() {
        var II, JI, iI, pI;
        const rI = this.latest;
        if (this.stopped || null === rI || rI.atMs <= (null !== (II = null === (JI = this.manifest.contents.still) || void 0 === JI ? void 0 : JI.atMs) && void 0 !== II ? II : -1 / 0)) return;
        const mI = (null === (iI = this.queued) || void 0 === iI ? void 0 : iI.atMs) === rI.atMs ? this.queued : null;
        if (null !== mI && this.keepalive.isInFlight(zJ)) return void this.manifest.setStill(rI.atMs, mI.sequence);
        const EI = null !== (pI = null === mI || void 0 === mI ? void 0 : mI.sequence) && void 0 !== pI ? pI : this.nextSequence,
          gI = this.uploader.peekTarget("still", EI, 0);
        if (void 0 !== gI)
          for (const wI of [rI.bytes, rI.small])
            if (null !== wI && this.sendBeacon(gI, wI)) return null === mI && this.takeSequence(), void this.manifest.setStill(rI.atMs, EI)
      }
      sendBeacon(II, JI) {
        var iI, pI;
        const rI = null !== (iI = null === (pI = this.relay) || void 0 === pI ? void 0 : pI.beacon({
          method: "POST",
          url: II.url,
          fields: II.fields
        }, JI, zJ, this.keepalive)) && void 0 !== iI ? iI : null;
        if (null !== rI) return rI;
        const {
          form: mI,
          byteLength: EI
        } = (0, lJ.i)(II, JI, zJ);
        return this.keepalive.sendUploadBeacon(II.url, mI, EI)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const II = this.nextSequence++;
        return this.prefetchNext(), II
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, zJ, vJ)
      }
    }
    var Ii = iI(7355),
      Ji = iI(42910),
      ii = iI(42918),
      ri = iI(42941),
      mi = iI(9702),
      Ei = iI(9704);

    function gi(II) {
      return 50 * Math.floor(II / 50)
    }
    class wi {
      constructor() {
        this.writer = new mi.d((0, NI.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(II, JI, iI) {
        null !== II && (this.setActionBits(II.getActionBits(), (0, NI.b)()), this.setPointerLocked(II.isPointerLocked(), (0, NI.b)()), this.unsubscribers.push(II.onKey(((II, JI, pI, rI, mI, EI) => {
          const gI = (0, Ei.d)(II);
          mI || !iI ? this.writer.writeKey(gi(EI), gI, JI, pI, rI) : 0 !== gI && null === (0, Ei.f)(II) && this.writer.writeKey(gi(EI), 0, JI, pI, rI)
        })), II.onActions(((II, JI) => {
          this.setActionBits(II, JI)
        })), II.onPointerLock(((II, JI) => {
          this.setPointerLocked(II, JI)
        })))), this.unsubscribers.push((0, LJ.P)((() => {
          const II = (0, LJ.h)();
          this.writer.writeFrame((0, NI.b)() - II, II), this.framesSinceFpsSample++, JI()
        })))
      }
      writeState(II, JI) {
        this.writer.writeState((0, NI.b)(), {
          backingWidth: II.canvas.width,
          backingHeight: II.canvas.height,
          cssWidth: II.cssWidth,
          cssHeight: II.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: II.renderer,
          pingMs: II.pingMs,
          hidden: JI,
          qualityLevel: II.qualityLevel
        })
      }
      writeEvent(II) {
        this.writer.writeEvent((0, NI.b)(), II)
      }
      sampleFps() {
        const II = performance.now(),
          JI = II - this.lastFpsSampleMs,
          iI = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = II, this.framesSinceFpsSample = 0, 0 === iI || JI <= 0 ? null : 1e3 * iI / JI
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const II = this.writer.chunkStartMs,
          JI = (0, NI.b)(),
          iI = this.writer.takeChunk(JI);
        return 0 !== this.actionBits && this.writer.writeActions(JI, this.actionBits), this.pointerLocked && this.writer.writeEvent(JI, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: iI,
          startMs: II,
          endMs: JI
        }
      }
      stop() {
        for (const II of this.unsubscribers) II();
        this.unsubscribers = []
      }
      setPointerLocked(II, JI) {
        II !== this.pointerLocked && (this.pointerLocked = II, this.writer.writeEvent(JI, II ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(II, JI) {
        II !== this.actionBits && (this.actionBits = II, this.writer.writeActions(gi(JI), II))
      }
    }
    var Mi = iI(42950);
    class ui {
      constructor(II, JI) {
        var iI;
        this.recording = II, this.telemetry = new wi, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const pI = JI.dryRun ? null : null !== (iI = II.partJoiner) && void 0 !== iI ? iI : null,
          rI = null === pI ? null : (0, zI.h)(iJ(pI)),
          EI = JI.dryRun ? new lJ.e : new lJ.g((0, VI.e)().segmentUploadUrl, {
            relay: rI
          }),
          gI = JI.dryRun ? function(II) {
            var JI, iI, pI, rI;
            const EI = mI[II],
              gI = RI("replayLowMemoryFps");
            return {
              ...EI,
              maxFps: null !== (JI = RI("replayMaxFps")) && void 0 !== JI ? JI : EI.maxFps,
              maxMacroblocks: null !== (iI = RI("replayMaxMacroblocks")) && void 0 !== iI ? iI : EI.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (pI = RI("replayCaptureBudgetMs")) && void 0 !== pI ? pI : EI.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (rI = RI("replayCaptureCostFloorMs")) && void 0 !== rI ? rI : EI.captureFrameCostFloorMs,
              softwareEncoderPlatforms: QI("replayEncoder", "software", "hardware", EI.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: QI("replayGrab", "videoFrame", "bitmap", EI.videoFrameGrabPlatforms),
              streamGrabEngines: UI(EI.streamGrabEngines),
              lowMemoryVideo: null === gI ? EI.lowMemoryVideo : {
                ...EI.lowMemoryVideo,
                maxFps: gI
              }
            }
          }(JI.platformType) : II.videoConfig && (MI = II.videoConfig, uI = JI.platformType, {
            ...mI[uI],
            ...MI
          });
        var MI, uI;
        const xI = (0, tJ.d)(gI);
        this.videoConfig = gI && (0, tJ.i)(gI), (0, sJ.e)((0, tJ.q)(xI) ? "video" : "dom_only", II), this.manifest = new fI(II.recordingId, II.uploadToken, !JI.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: II.expiresAtMs - 6e4,
          onSend: II => {
            var JI;
            null === (JI = this.journal) || void 0 === JI || JI.manifestSent(II)
          },
          onListed: II => {
            let {
              list: JI,
              value: iI
            } = II;
            var pI, rI;
            if ("videoSegments" === JI) null === (pI = this.video.uploads) || void 0 === pI || pI.listed(iI.sequence, null !== (rI = iI.parts) && void 0 !== rI ? rI : null);
            else if ("telemetrySegments" === JI) {
              var mI;
              null === (mI = this.journal) || void 0 === mI || mI.telemetrySettled(iI.sequence)
            } else {
              var EI;
              null === (EI = this.journal) || void 0 === EI || EI.domSettled(iI.sequence)
            }
          }
        }), !JI.dryRun && ri.d.supported && (this.journal = new mJ(new ri.d, II, this.manifest.contents, (0, VI.e)())), this.debug = function() {
          const II = {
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
          return window.sessionReplayDebug = II, II
        }(), this.uploader = new jJ(EI, II.uploadToken, {
          ...CJ,
          maxBacklogBytes: UJ[JI.platformType],
          wait: FJ
        }, {
          onUploaded: (II, JI) => {
            var iI;
            this.debug.uploadedBytesByKind[II.kind] = (null !== (iI = this.debug.uploadedBytesByKind[II.kind]) && void 0 !== iI ? iI : 0) + II.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(II.meta, JI, II.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (II, JI, iI) => {
            var pI;
            if (console.warn(`Session replay dropped a ${II.kind} segment: ${JI}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === II.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (pI = this.video.uploads) || void 0 === pI || pI.dropped(II.meta);
            else if ("still" === II.meta.type) this.stills.dropped(II.meta);
            else if ("telemetry" === II.meta.type && null !== iI) {
              var rI;
              null === (rI = this.journal) || void 0 === rI || rI.telemetrySettled(iI)
            } else if ("dom" === II.meta.type && null !== iI) {
              var mI;
              null === (mI = this.journal) || void 0 === mI || mI.domSettled(iI)
            }
          },
          onStopped: II => {
            this.stop(`uploads refused: ${II}`)
          }
        }), this.stills = new BJ(this.uploader, this.manifest, rI), this.pageExit = new EJ({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var II, JI;
            null === (II = this.dom) || void 0 === II || II.cut(), null === (JI = this.dom) || void 0 === JI || JI.cutAfterNextBatch()
          },
          postToWorker: II => {
            this.video.postToWorker(II)
          },
          writeEvent: II => {
            this.telemetry.writeEvent(II)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var II;
            null === (II = this.video.joiner) || void 0 === II || II.releaseAll()
          }
        }), this.video = new RJ({
          recording: II,
          videoConfig: this.videoConfig,
          joinerAccess: pI,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: JI.dryRun ? {
            logStats: !0 === aI.g.getItem("replayLogStats")
          } : YI,
          platformType: JI.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, xI);
        const kI = JI.dryRun ? function() {
          var II;
          const JI = null !== (II = (0, OI.f)() ? dI.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== II ? II : aI.g.getItem("replayPostHogHost");
          return "string" === typeof JI && JI.length > 0 ? {
            apiHost: JI,
            projectApiKey: "dry-run"
          } : null
        }() : II.posthog;
        if (this.ownFpsMonitor = null === kI ? new Mi.e({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, wI.p.subscribe("sessionReplayLowFps", (II => {
            let {
              low: JI
            } = II;
            this.isStopped || this.onLowFps(JI)
          })), wI.p.subscribe("sessionReplayStayProgress", (II => {
            !this.isStopped && this.manifest.updateCurrentStay(II) && this.manifest.sendSoon()
          })), wI.p.subscribe("sessionReplayGameQuit", (II => {
            let {
              reasons: JI,
              gameName: iI
            } = II;
            JI.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(iI) && this.pageExit.sendManifest()
          })), null !== JI.currentGame && (this.listStay(JI.currentGame), wI.p.Mx("sessionReplayStayOpened", JI.currentGame.gameNameWithVariation)), this.start(II.expiresAtMs), this.dom = null, null !== kI) {
          const iI = new cI(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: II => this.isStopped || this.pageExit.isHiding || document.hidden && !II
          }, this.journal, new nI.c, JI.dryRun ? null : new tI(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = iI, (0, SJ.c)({
            recording: II,
            posthog: kI,
            videoStatus: this.video.videoStatus,
            dryRun: JI.dryRun,
            timelineJournal: this.journal,
            onDomBatch: II => {
              iI.add(II)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var II, JI;
        return null !== (II = null === (JI = this.videoConfig) || void 0 === JI ? void 0 : JI.manifestIntervalMs) && void 0 !== II ? II : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(II) {
        const {
          lobbyName: JI,
          ...iI
        } = II;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === JI ? iI : {
          ...iI,
          lobbyName: JI
        })
      }
      gameJoined(II) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(II), wI.p.Mx("sessionReplayStayOpened", II.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(II, JI) {
        this.isStopped || (this.manifest.addCreatorGrant(II, JI), this.manifest.send())
      }
      onLowFps(II) {
        this.lowFpsOpen = II, II && this.manifest.flagCurrentGame("lowFps")
      }
      start(II) {
        const JI = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var II;
          this.flushTelemetry(), null === (II = this.dom) || void 0 === II || II.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, II - Date.now() - 6e4))), this.pageExit.listen(JI), this.telemetry.attach((0, ii.d)(), (() => {
          var II;
          null === (II = this.video.capture) || void 0 === II || II.onAfterRender()
        }), (0, EI.u)(this.recording));
        for (const iI of ["error", "unhandledrejection"]) window.addEventListener(iI, (II => {
          (0, Ji.b)(II) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: JI
        });
        (0, tJ.f)((() => {
          this.video.onCellular()
        }), JI), null !== this.journal && (0, Ii.d)(JI)
      }
      stop(II) {
        var JI, iI;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${II}`), this.debug.stoppedReason = II, this.lifetime.abort();
          for (const II of this.timers) clearTimeout(II);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, SJ.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (JI = this.dom) || void 0 === JI || JI.cut(), null === (iI = this.dom) || void 0 === iI || iI.close(), this.video.endVideo(), this.manifest.send(), (0, sJ.e)("events_only", this.recording)
        }
      }
      onStateTick() {
        var II, JI;
        const iI = this.video.canvasWatch.check();
        if (null === iI) return;
        const {
          cssSize: pI
        } = this.video.canvasWatch, rI = (0, gI.c)();
        this.telemetry.writeState({
          canvas: null !== (II = iI.backing) && void 0 !== II ? II : iI.canvas,
          cssWidth: pI.width,
          cssHeight: pI.height,
          renderer: iI.renderer,
          pingMs: rI,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= QJ && this.flushTelemetry();
        const mI = this.telemetry.sampleFps(),
          EI = document.hidden ? null : mI;
        if (null === (JI = this.ownFpsMonitor) || void 0 === JI || JI.addSample(EI, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: EI,
            pingMs: rI
          }), null !== this.video.capture) {
          const {
            averageMs: II,
            fps: JI,
            grabPath: iI
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: II,
            budgetFps: JI,
            grabPath: iI
          }
        }
      }
      onSegmentUploaded(II, JI, iI) {
        var pI;
        if ("video" === II.type) null === (pI = this.video.uploads) || void 0 === pI || pI.landed(II, JI);
        else if ("still" === II.type) this.stills.landed(II);
        else if ("dom" === II.type) {
          var rI;
          null === (rI = this.journal) || void 0 === rI || rI.domLanded(JI, II.chunk), this.manifest.addDomSegment({
            sequence: JI,
            ...II.chunk
          })
        } else {
          var mI;
          null === (mI = this.journal) || void 0 === mI || mI.telemetryLanded(JI, iI, II.startMs, II.endMs), this.manifest.addTelemetrySegment(JI, II.startMs, II.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: II,
          startMs: JI,
          endMs: iI
        } = this.telemetry.takeChunk(), pI = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: II,
          meta: {
            type: "telemetry",
            startMs: JI,
            endMs: iI
          }
        });
        var rI;
        null !== pI && (null === (rI = this.journal) || void 0 === rI || rI.telemetryQueued(pI, II, JI, iI));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  38615: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI,
      f: () => rI,
      j: () => gI,
      n: () => mI,
      q: () => EI
    });
    const pI = 4194304,
      rI = 16777216,
      mI = 25,
      EI = 4096,
      gI = 8192
  },
  38613: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      f: () => wI,
      i: () => rI,
      k: () => gI,
      m: () => EI,
      q: () => uI,
      u: () => MI,
      x: () => xI
    });
    var pI = iI(38615);
    const rI = "/v1/part",
      mI = "/v1/finish",
      EI = "/v1/release",
      gI = "/v1/relay",
      wI = pI.c,
      MI = 6e4,
      uI = 15e3;

    function xI(II) {
      return Math.ceil(II / 16384 * 1e3)
    }
  },
  9702: (II, JI, iI) => {
    iI.d(JI, {
      d: () => CI,
      h: () => FI
    });
    var pI = iI(9704);
    const rI = 827609666,
      mI = 2,
      EI = 1,
      gI = 13,
      wI = 1,
      MI = 2,
      uI = 3,
      xI = 4,
      kI = 5,
      eI = 7,
      PI = 19,
      DI = 6,
      LI = 7,
      XI = 7,
      HI = 1,
      qI = 2,
      hI = 4,
      ZI = 65535,
      KI = 10,
      yI = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      cI = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function nI(II) {
      return Math.max(0, Math.min(ZI, Math.round(II)))
    }
    class CI {
      constructor(II) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(II)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - gI
      }
      writeFrame(II, JI) {
        this.reserve(eI);
        const iI = this.view,
          pI = this.length;
        iI.setUint8(pI, wI), iI.setUint32(pI + 1, this.timeUnits(II), !0), iI.setUint16(pI + 5, nI(100 * JI), !0), this.length += eI
      }
      writeState(II, JI) {
        this.reserve(PI);
        const iI = this.view,
          pI = this.length;
        iI.setUint8(pI, MI), iI.setUint32(pI + 1, this.timeUnits(II), !0), iI.setUint16(pI + 5, nI(JI.backingWidth), !0), iI.setUint16(pI + 7, nI(JI.backingHeight), !0), iI.setUint16(pI + 9, nI(JI.cssWidth), !0), iI.setUint16(pI + 11, nI(JI.cssHeight), !0), iI.setUint16(pI + 13, nI(100 * JI.devicePixelRatio), !0), iI.setUint8(pI + 15, yI.indexOf(JI.renderer)), iI.setUint16(pI + 16, null === JI.pingMs ? ZI : nI(Math.min(JI.pingMs, ZI - 1)), !0), iI.setUint8(pI + 18, (JI.hidden ? 1 : 0) | (7 & JI.qualityLevel) << 1), this.length += PI
      }
      writeEvent(II, JI) {
        this.reserve(DI);
        const iI = this.length;
        this.view.setUint8(iI, uI), this.view.setUint32(iI + 1, this.timeUnits(II), !0), this.view.setUint8(iI + 5, cI.indexOf(JI)), this.length += DI
      }
      writeActions(II, JI) {
        this.reserve(LI);
        const iI = this.length;
        this.view.setUint8(iI, xI), this.view.setUint32(iI + 1, this.timeUnits(II), !0), this.view.setUint16(iI + 5, JI, !0), this.length += LI
      }
      writeKey(II, JI, iI, pI, rI) {
        this.reserve(XI);
        const mI = this.length;
        this.view.setUint8(mI, kI), this.view.setUint32(mI + 1, this.timeUnits(II), !0), this.view.setUint8(mI + 5, JI), this.view.setUint8(mI + 6, (iI ? HI : 0) | (pI ? qI : 0) | (rI ? hI : 0)), this.length += XI
      }
      takeChunk(II) {
        const JI = this.buffer.slice(0, this.length);
        return this.startChunk(II), JI
      }
      startChunk(II) {
        this.baseEpochMs = II, this.view.setUint32(0, rI, !0), this.view.setUint8(4, mI), this.view.setFloat64(5, II, !0), this.length = gI
      }
      timeUnits(II) {
        return Math.max(0, Math.round((II - this.baseEpochMs) * KI))
      }
      reserve(II) {
        if (this.length + II <= this.buffer.byteLength) return;
        const JI = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(JI).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = JI, this.view = new DataView(JI)
      }
    }

    function FI(II) {
      const JI = new DataView(II),
        iI = II.byteLength < gI ? 0 : JI.getUint8(4);
      if (iI < EI || iI > mI || JI.getUint32(0, !0) !== rI) throw new Error(`Not a version ${EI}-${mI} replay telemetry chunk`);
      const nI = JI.getFloat64(5, !0),
        CI = {
          baseEpochMs: nI,
          inputRecorded: iI >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        FI = II => nI + JI.getUint32(II, !0) / KI;
      let NI = gI;
      for (; NI < II.byteLength;) {
        const II = JI.getUint8(NI);
        if (II === wI) CI.frames.push({
          atMs: FI(NI + 1),
          cpuFrameMs: JI.getUint16(NI + 5, !0) / 100
        }), NI += eI;
        else if (II === MI) {
          var AI;
          const II = JI.getUint16(NI + 16, !0),
            iI = JI.getUint8(NI + 18);
          CI.states.push({
            atMs: FI(NI + 1),
            backingWidth: JI.getUint16(NI + 5, !0),
            backingHeight: JI.getUint16(NI + 7, !0),
            cssWidth: JI.getUint16(NI + 9, !0),
            cssHeight: JI.getUint16(NI + 11, !0),
            devicePixelRatio: JI.getUint16(NI + 13, !0) / 100,
            renderer: null !== (AI = yI[JI.getUint8(NI + 15)]) && void 0 !== AI ? AI : "unknown",
            pingMs: II === ZI ? null : II,
            hidden: 1 === (1 & iI),
            qualityLevel: iI >> 1 & 7
          }), NI += PI
        } else if (II === uI) {
          var VI;
          CI.events.push({
            atMs: FI(NI + 1),
            event: null !== (VI = cI[JI.getUint8(NI + 5)]) && void 0 !== VI ? VI : "none"
          }), NI += DI
        } else if (II === xI && CI.inputRecorded) CI.actions.push({
          atMs: FI(NI + 1),
          bits: JI.getUint16(NI + 5, !0)
        }), NI += LI;
        else {
          if (II !== kI || !CI.inputRecorded) throw new Error(`Unknown replay telemetry record type ${II} at byte ${NI}`);
          {
            var bI;
            const II = JI.getUint8(NI + 6);
            CI.keys.push({
              atMs: FI(NI + 1),
              code: null !== (bI = pI.c[JI.getUint8(NI + 5)]) && void 0 !== bI ? bI : pI.c[0],
              down: 0 !== (II & HI),
              bound: 0 !== (II & qI),
              inPlay: 0 !== (II & hI)
            }), NI += XI
          }
        }
      }
      return CI
    }
  },
  41562: II => {
    II.exports = function(II, JI, iI, pI) {
      var rI = self || window;
      try {
        try {
          var mI;
          try {
            mI = new rI.Blob([II])
          } catch (MI) {
            (mI = new(rI.BlobBuilder || rI.WebKitBlobBuilder || rI.MozBlobBuilder || rI.MSBlobBuilder)).append(II), mI = mI.getBlob()
          }
          var EI = rI.URL || rI.webkitURL,
            gI = EI.createObjectURL(mI),
            wI = new rI[JI](gI, iI);
          return EI.revokeObjectURL(gI), wI
        } catch (MI) {
          return new rI[JI]("data:application/javascript,".concat(encodeURIComponent(II)), iI)
        }
      } catch (MI) {
        if (!pI) throw Error("Inline worker is not supported");
        return new rI[JI](pI, iI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);