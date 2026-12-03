export const id = 70;
export const ids = [70];
export const modules = {
  43077: (II, RI, sI) => {
    function WI() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function QI(II) {
      return II instanceof Uint8Array && (!WI() || !Buffer.isBuffer(II))
    }

    function TI(II) {
      return II instanceof ArrayBuffer
    }

    function eI(II) {
      return !!WI() && Buffer.isBuffer(II)
    }
    var gI = sI(43085).c,
      MI = sI(43093).c,
      OI = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    RI.d = function(II) {
      if (!QI(II) && !TI(II) && !eI(II)) throw new TypeError(OI);
      var RI = !1,
        sI = !1;
      QI(II) ? RI = !0 : TI(II) && (sI = !0, II = new Uint8Array(II));
      var WI, gI, lI, AI = new MI(II),
        cI = AI.maxCompressedLength();
      if (RI ? (WI = new Uint8Array(cI), lI = AI.compressToBuffer(WI)) : sI ? (WI = new ArrayBuffer(cI), gI = new Uint8Array(WI), lI = AI.compressToBuffer(gI)) : (WI = Buffer.alloc(cI), lI = AI.compressToBuffer(WI)), !WI.slice) {
        var zI = new Uint8Array(Array.prototype.slice.call(WI, 0, lI));
        if (RI) return zI;
        if (sI) return zI.buffer;
        throw new Error("Not implemented")
      }
      return WI.slice(0, lI)
    }
  },
  43093: (II, RI) => {
    var sI = new Array(15);

    function WI(II, RI) {
      return 506832829 * II >>> RI
    }

    function QI(II, RI) {
      return II[RI] + (II[RI + 1] << 8) + (II[RI + 2] << 16) + (II[RI + 3] << 24)
    }

    function TI(II, RI, sI) {
      return II[RI] === II[sI] && II[RI + 1] === II[sI + 1] && II[RI + 2] === II[sI + 2] && II[RI + 3] === II[sI + 3]
    }

    function eI(II, RI, sI, WI, QI) {
      return sI <= 60 ? (WI[QI] = sI - 1 << 2, QI += 1) : sI < 256 ? (WI[QI] = 240, WI[QI + 1] = sI - 1, QI += 2) : (WI[QI] = 244, WI[QI + 1] = sI - 1 & 255, WI[QI + 2] = sI - 1 >>> 8, QI += 3),
        function(II, RI, sI, WI, QI) {
          var TI;
          for (TI = 0; TI < QI; TI++) sI[WI + TI] = II[RI + TI]
        }(II, RI, WI, QI, sI), QI + sI
    }

    function gI(II, RI, sI, WI) {
      return WI < 12 && sI < 2048 ? (II[RI] = 1 + (WI - 4 << 2) + (sI >>> 8 << 5), II[RI + 1] = 255 & sI, RI + 2) : (II[RI] = 2 + (WI - 1 << 2), II[RI + 1] = 255 & sI, II[RI + 2] = sI >>> 8, RI + 3)
    }

    function MI(II, RI, sI, WI) {
      for (; WI >= 68;) RI = gI(II, RI, sI, 64), WI -= 64;
      return WI > 64 && (RI = gI(II, RI, sI, 60), WI -= 60), gI(II, RI, sI, WI)
    }

    function OI(II, RI, gI, OI, lI) {
      for (var AI = 1; 1 << AI <= gI && AI <= 14;) AI += 1;
      var cI = 32 - (AI -= 1);
      "undefined" === typeof sI[AI] && (sI[AI] = new Uint16Array(1 << AI));
      var zI, JI = sI[AI];
      for (zI = 0; zI < JI.length; zI++) JI[zI] = 0;
      var qI, XI, wI, EI, kI, bI, xI, SI, HI, pI, vI = RI + gI,
        KI = RI,
        rI = RI,
        dI = !0;
      if (gI >= 15)
        for (qI = vI - 15, wI = WI(QI(II, RI += 1), cI); dI;) {
          bI = 32, EI = RI;
          do {
            if (XI = wI, xI = bI >>> 5, bI += 1, EI = (RI = EI) + xI, RI > qI) {
              dI = !1;
              break
            }
            wI = WI(QI(II, EI), cI), kI = KI + JI[XI], JI[XI] = RI - KI
          } while (!TI(II, RI, kI));
          if (!dI) break;
          lI = eI(II, rI, RI - rI, OI, lI);
          do {
            for (SI = RI, HI = 4; RI + HI < vI && II[RI + HI] === II[kI + HI];) HI += 1;
            if (RI += HI, lI = MI(OI, lI, SI - kI, HI), rI = RI, RI >= qI) {
              dI = !1;
              break
            }
            JI[WI(QI(II, RI - 1), cI)] = RI - 1 - KI, kI = KI + JI[pI = WI(QI(II, RI), cI)], JI[pI] = RI - KI
          } while (TI(II, RI, kI));
          if (!dI) break;
          wI = WI(QI(II, RI += 1), cI)
        }
      return rI < vI && (lI = eI(II, rI, vI - rI, OI, lI)), lI
    }

    function lI(II) {
      this.array = II
    }
    lI.prototype.maxCompressedLength = function() {
      var II = this.array.length;
      return 32 + II + Math.floor(II / 6)
    }, lI.prototype.compressToBuffer = function(II) {
      var RI, sI = this.array,
        WI = sI.length,
        QI = 0,
        TI = 0;
      for (TI = function(II, RI, sI) {
          do {
            RI[sI] = 127 & II, (II >>>= 7) > 0 && (RI[sI] += 128), sI += 1
          } while (II > 0);
          return sI
        }(WI, II, TI); QI < WI;) TI = OI(sI, QI, RI = Math.min(WI - QI, 65536), II, TI), QI += RI;
      return TI
    }, RI.c = lI
  },
  43085: (II, RI) => {
    var sI = [0, 255, 65535, 16777215, 4294967295];

    function WI(II, RI, sI, WI, QI) {
      var TI;
      for (TI = 0; TI < QI; TI++) sI[WI + TI] = II[RI + TI]
    }

    function QI(II, RI, sI, WI) {
      var QI;
      for (QI = 0; QI < WI; QI++) II[RI + QI] = II[RI - sI + QI]
    }

    function TI(II) {
      this.array = II, this.pos = 0
    }
    TI.prototype.readUncompressedLength = function() {
      for (var II, RI, sI = 0, WI = 0; WI < 32 && this.pos < this.array.length;) {
        if (II = this.array[this.pos], this.pos += 1, (RI = 127 & II) << WI >>> WI !== RI) return -1;
        if (sI |= RI << WI, II < 128) return sI;
        WI += 7
      }
      return -1
    }, TI.prototype.uncompressToBuffer = function(II) {
      for (var RI, TI, eI, gI, MI = this.array, OI = MI.length, lI = this.pos, AI = 0; lI < MI.length;)
        if (RI = MI[lI], lI += 1, 0 === (3 & RI)) {
          if ((TI = 1 + (RI >>> 2)) > 60) {
            if (lI + 3 >= OI) return !1;
            eI = TI - 60, TI = 1 + ((TI = MI[lI] + (MI[lI + 1] << 8) + (MI[lI + 2] << 16) + (MI[lI + 3] << 24)) & sI[eI]), lI += eI
          }
          if (lI + TI > OI) return !1;
          WI(MI, lI, II, AI, TI), lI += TI, AI += TI
        } else {
          switch (3 & RI) {
            case 1:
              TI = 4 + (RI >>> 2 & 7), gI = MI[lI] + (RI >>> 5 << 8), lI += 1;
              break;
            case 2:
              if (lI + 1 >= OI) return !1;
              TI = 1 + (RI >>> 2), gI = MI[lI] + (MI[lI + 1] << 8), lI += 2;
              break;
            case 3:
              if (lI + 3 >= OI) return !1;
              TI = 1 + (RI >>> 2), gI = MI[lI] + (MI[lI + 1] << 8) + (MI[lI + 2] << 16) + (MI[lI + 3] << 24), lI += 4
          }
          if (0 === gI || gI > AI) return !1;
          QI(II, AI, gI, TI), AI += TI
        } return !0
    }, RI.c = TI
  },
  43064: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      SessionReplayRecorder: () => Ws
    });
    const WI = {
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
      QI = {
        ...WI,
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
      TI = {
        desktop: WI,
        mobile: QI,
        tablet: QI
      };
    var eI = sI(4480),
      gI = sI(35),
      MI = sI(36592),
      OI = sI(4459);
    const lI = [2, 4, 9, 3],
      AI = OI.i,
      cI = [AI.MouseInteraction, AI.MouseMove, AI.TouchMove],
      zI = [AI.MouseMove, AI.MouseInteraction, AI.Scroll, AI.ViewportResize, AI.Input, AI.TouchMove, AI.MediaInteraction, AI.Drag],
      JI = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function qI(II) {
      if ("object" !== typeof II || null === II || Array.isArray(II)) return !1;
      const RI = II.timestamp;
      return "number" === typeof RI && RI > 0 && RI <= 864e13
    }

    function XI(II) {
      var RI;
      return II.type === OI.e.IncrementalSnapshot ? null === (RI = II.data) || void 0 === RI ? void 0 : RI.source : void 0
    }
    class wI {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(II) {
        this.eventCount++;
        const RI = XI(II);
        this.timestamps.push(II.timestamp), this.active.push(function(II) {
          var RI;
          return zI.includes(XI(II)) || II.type === OI.e.Custom && (null === (RI = II.data) || void 0 === RI ? void 0 : RI.tag) === OI.q.active
        }(II));
        const sI = function(II) {
          var RI;
          const sI = II.data;
          if (II.type === OI.e.Custom && "$json_ld" === (null === sI || void 0 === sI ? void 0 : sI.tag)) return;
          const WI = "string" === typeof(null === sI || void 0 === sI ? void 0 : sI.href) ? sI.href.trim() : void 0,
            QI = "string" === typeof(null === sI || void 0 === sI || null === (RI = sI.payload) || void 0 === RI ? void 0 : RI.href) ? sI.payload.href.trim() : void 0;
          return WI || QI || void 0
        }(II);
        sI && this.addUrl(sI), RI === AI.MouseInteraction && lI.includes(II.data.type) && this.clickCount++, RI === AI.Input && this.keypressCount++, cI.includes(RI) && this.mouseActivityCount++;
        const WI = II.data;
        if (II.type === OI.e.Plugin && "rrweb/console@1" === (null === WI || void 0 === WI ? void 0 : WI.plugin)) {
          var QI;
          const II = JI.get(null === (QI = WI.payload) || void 0 === QI ? void 0 : QI.level);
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
        const RI = II.slice(0, MI.q);
        this.firstUrl ??= RI, this.urls.size < MI.m && !this.urls.has(RI) && this.urlsLength + RI.length <= MI.j && (this.urls.add(RI), this.urlsLength += RI.length)
      }
      activeMs() {
        var II;
        const RI = this.timestamps.map(((II, RI) => RI)).sort(((II, RI) => this.timestamps[II] - this.timestamps[RI]));
        let sI = 0,
          WI = null,
          QI = 0;
        for (const eI of RI) {
          const II = this.timestamps[eI],
            RI = this.active[eI],
            gI = !WI || RI && !WI.isActive || WI.isActive && QI + 5e3 < II;
          var TI;
          if (QI = RI ? II : QI, gI) null !== (TI = WI) && void 0 !== TI && TI.isActive && (sI += Math.max(1, WI.end - WI.start)), WI = {
            start: II,
            end: II,
            isActive: RI
          };
          else WI.end = II
        }
        return null !== (II = WI) && void 0 !== II && II.isActive && (sI += Math.max(1, WI.end - WI.start)), Math.floor(sI)
      }
    }
    const EI = MI.i / 3;
    class kI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = II, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new wI, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get SA() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(II) {
        const RI = II.events.filter(qI),
          sI = RI.map((RI => JSON.stringify([II.windowId, RI]) + "\n"));
        if (0 === sI.length) return [];
        const WI = [],
          QI = sI.reduce(((II, RI) => II + RI.length), 0);
        !this.SA && this.chars + QI > this.chunkChars && WI.push(this.finish());
        let TI = !1;
        return RI.forEach(((II, RI) => {
          const QI = sI[RI];
          !this.SA && this.chars + QI.length > this.chunkChars && (WI.push(this.finish()), TI = !1), TI || (this.counter.addMessage(), TI = !0), this.counter.addEvent(II), this.lines.push(QI), this.chars += QI.length, this.startMs = Math.min(this.startMs, II.timestamp), this.endMs = Math.max(this.endMs, II.timestamp), this.holdsSnapshot ||= II.type === OI.e.FullSnapshot || II.type === OI.e.Meta
        })), WI.filter((II => null !== II))
      }
      finish() {
        if (this.SA) return null;
        const {
          startMs: II,
          endMs: RI,
          counter: sI,
          holdsSnapshot: WI,
          chunkIndex: QI,
          tailedChars: TI
        } = this, eI = {
          text: this.lines.join(""),
          startMs: II,
          endMs: RI,
          counter: sI,
          holdsSnapshot: WI,
          chunkIndex: QI,
          tailedChars: TI
        };
        return this.reset(), eI
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > EI) return null;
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
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new wI, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function bI(II) {
      let {
        text: RI
      } = II;
      return RI.length <= EI
    }

    function xI(II) {
      const {
        text: RI,
        startMs: sI,
        endMs: WI,
        counter: QI,
        chunkIndex: TI,
        tailedChars: eI
      } = II;
      return eI !== RI.length && bI(II) ? {
        chunkIndex: TI,
        fromChar: eI,
        text: RI.slice(eI),
        startMs: sI,
        endMs: WI,
        summary: QI.finish(0)
      } : null
    }

    function SI(II, RI) {
      let {
        startMs: sI,
        endMs: WI,
        counter: QI,
        holdsSnapshot: TI
      } = II, {
        bytes: eI,
        inflatedBytes: gI
      } = RI;
      return eI.byteLength > MI.e || gI > MI.i ? (console.warn(`Session replay: dropped a ${gI}-byte page recording chunk, over the size limits`), null) : {
        bytes: eI,
        startMs: sI,
        endMs: WI,
        summary: QI.finish(gI),
        holdsSnapshot: TI
      }
    }
    var HI = sI(43072);
    class pI {
      constructor(II, RI, sI, WI, QI) {
        this.uploader = II, this.timing = RI, this.journal = sI, this.packer = WI, this.exit = QI, this.writer = new kI, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(II) {
        this.pack(this.writer.add(II)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const RI = this.journal;
        null === RI || null !== this.tailTimer || this.writer.SA || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const II = this.writer.takeTail();
          null !== II && RI.domTail(II)
        }), 3e3))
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
        if (!this.tickedSinceVideoCut || this.writer.SA) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const II = this.packing[this.packing.length - 1];
        return void 0 !== II ? new Promise((RI => {
          const sI = II.onQueued;
          II.onQueued = () => {
            null === sI || void 0 === sI || sI(), RI()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(II) {
        const RI = II.filter((II => {
            const RI = function(II) {
              let {
                text: RI
              } = II;
              return RI.length <= MI.i || (console.warn(`Session replay: dropped a page recording chunk of ${RI.length} characters, over the size limits`), !1)
            }(II);
            var sI;
            RI || (null === (sI = this.journal) || void 0 === sI || sI.domTailDropped(II.chunkIndex));
            return RI
          })),
          sI = this.journalWorks() && RI.every((II => bI(II))) && this.packing.every((II => II.journalled));
        if (this.timing.packsNow(sI)) {
          for (const II of RI) this.packing.push({
            text: II,
            packed: null,
            journalled: this.tailHolds(II)
          });
          for (const II of [...this.packing]) this.packHere(II);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const WI of RI) {
          const II = null === this.journal ? null : xI(WI);
          null !== II && this.journal.domTail(II);
          const RI = {
            text: WI,
            packed: null,
            journalled: this.tailHolds(WI)
          };
          this.packing.push(RI), this.packer.pack(WI.text).then((II => {
            RI.packed = II, this.queuePacked()
          }), (() => {
            this.packHere(RI), this.queuePacked()
          }))
        }
      }
      packHere(II) {
        const RI = this.packing.indexOf(II);
        if (!(RI < 0)) try {
          II.packed ??= (0, HI.c)(II.text.text)
        } catch (QI) {
          var sI, WI;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", QI), this.packing.splice(RI, 1), null === (sI = this.journal) || void 0 === sI || sI.domTailDropped(II.text.chunkIndex), null === (WI = II.onQueued) || void 0 === WI || WI.call(II)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(II) {
        return this.journalWorks() && bI(II)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: II,
            packed: RI,
            onQueued: sI
          } = this.packing.shift();
          this.enqueue(II.chunkIndex, SI(II, RI)), null === sI || void 0 === sI || sI()
        }
      }
      enqueue(II, RI) {
        var sI, WI;
        if (null === RI) return void(null === (WI = this.journal) || void 0 === WI || WI.domTailDropped(II));
        const {
          startMs: QI,
          endMs: TI,
          summary: eI,
          holdsSnapshot: gI
        } = RI, MI = RI.bytes.buffer, OI = {
          startMs: QI,
          endMs: TI,
          byteLength: MI.byteLength,
          summary: eI
        }, lI = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: MI,
          meta: {
            type: "dom",
            chunk: OI
          },
          dropLast: gI
        };
        if (null !== (sI = this.exit) && void 0 !== sI && sI.takes(MI.byteLength)) return void this.exit.send(lI, II);
        const AI = this.uploader.enqueue(lI);
        var cI, zI;
        null === AI ? null === (cI = this.journal) || void 0 === cI || cI.domTailDropped(II) : null === (zI = this.journal) || void 0 === zI || zI.domQueued(AI, MI, OI, II)
      }
    }
    var vI = sI(43099),
      KI = sI(43116),
      rI = sI(5149),
      dI = sI(43102),
      jI = sI(8260),
      nI = sI(43110),
      ZI = sI(43121),
      LI = sI(43129),
      CI = sI(43133);

    function FI() {
      return (0, nI.d)().manifestUrl
    }
    const iI = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class mI {
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = RI, this.sendEnabled = sI, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...iI,
          ...WI
        };
        const QI = Math.round((0, dI.d)());
        this.manifest = {
          recordingId: II,
          startedAtMs: QI,
          endedAtMs: QI,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(II, RI, sI) {
        const WI = {
            sequence: II,
            ...RI,
            startMs: Math.round(RI.startMs),
            endMs: Math.round(RI.endMs),
            ...null === sI ? {} : {
              parts: sI
            }
          },
          QI = this.manifest.videoSegments.findIndex((RI => RI.sequence === II)); - 1 === QI ? this.manifest.videoSegments.push(WI) : this.manifest.videoSegments[QI] = WI, this.sendSoon()
      }
      setStill(II, RI) {
        var sI, WI;
        II > (null !== (sI = null === (WI = this.manifest.still) || void 0 === WI ? void 0 : WI.atMs) && void 0 !== sI ? sI : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(II),
          sequence: RI
        }, this.sendSoon())
      }
      addTelemetrySegment(II, RI, sI) {
        this.manifest.telemetrySegments.push({
          sequence: II,
          startMs: Math.round(RI),
          endMs: Math.round(sI)
        }), this.sendSoon()
      }
      addDomSegment(II) {
        this.pendingDom.add(II), this.sendSoon(2e3)
      }
      addCreatorGrant(II, RI) {
        this.creatorGrants.set(II, RI)
      }
      gameJoined(II) {
        this.gameLeft(), this.manifest.games.push({
          ...II,
          joinedAtMs: Math.round((0, dI.d)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(II) {
        const RI = this.manifest.games.at(-1);
        return !(!RI || (null === II ? null !== RI.leftAtMs : RI.gameNameWithVariation !== II)) && (RI.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(II) {
        const RI = this.manifest.games.at(-1);
        RI && null === RI.leftAtMs && (RI[II] = !0)
      }
      updateCurrentStay(II) {
        var RI, sI, WI;
        const QI = this.manifest.games.at(-1);
        if (!QI || null !== QI.leftAtMs) return !1;
        const TI = (0, jI.m)(QI.furthestStep, II.furthestStep),
          eI = Math.max(null !== (RI = QI.unboundKeyPresses) && void 0 !== RI ? RI : 0, null !== (sI = II.unboundKeyPresses) && void 0 !== sI ? sI : 0);
        return (TI !== QI.furthestStep || eI !== (null !== (WI = QI.unboundKeyPresses) && void 0 !== WI ? WI : 0)) && (void 0 !== TI && (QI.furthestStep = TI), eI > 0 && (QI.unboundKeyPresses = eI), !0)
      }
      gameLeft() {
        const II = this.manifest.games.at(-1);
        II && null === II.leftAtMs && (II.leftAtMs = Math.round((0, dI.d)()))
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
        var RI;
        if (this.sending) return void(this.queuedSend = VI(null !== (RI = this.queuedSend) && void 0 !== RI ? RI : [], II));
        const sI = this.prepareSend(II);
        null !== sI && (this.sending = !0, this.postInTurn(sI).then((II => {
          this.sending = !1, this.retries = "retryLater" === II ? this.retries + 1 : 0;
          const RI = this.queuedSend;
          null !== RI ? (this.queuedSend = null, this.send(RI)) : "retryLater" === II && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: sI
          }
          of null !== (RI = this.prepareSend(II)) && void 0 !== RI ? RI : []) {
          var RI;
          ZI.d.sendBeacon(FI(), JSON.stringify(sI)) || (0, LI.c)(FI(), sI)
        }
      }
      async postInTurn(II) {
        for (const {
            request: RI,
            items: sI
          }
          of II) {
          const II = await (0, LI.c)(FI(), RI);
          if ("retryLater" === II) return II;
          for (const RI of sI) RI.ack("uploaded" === II);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(II, RI) {
        const sI = Date.now() + II;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= sI) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const WI = setTimeout((() => {
          this.send(RI())
        }), II);
        this.sendTimer = {
          timer: WI,
          dueMs: sI
        }
      }
      prepareSend(II) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, dI.d)());
        const RI = this.pendingItems(II);
        return this.options.onSend({
          ...this.manifest,
          games: RI.flatMap((II => "games" === II.list ? [II.value] : []))
        }), (0, CI.b)(this.requestBase(this.manifest.endedAtMs), RI)
      }
      requestBase(II) {
        const {
          recordingId: RI,
          startedAtMs: sI,
          still: WI
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: RI,
            startedAtMs: sI,
            endedAtMs: II,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === WI ? {} : {
              still: WI
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(II) {
        const RI = [];
        for (const WI of this.creatorGrants.values()) this.ackedGrants.has(WI) || RI.push({
          list: "creatorGrants",
          value: WI,
          ack: () => {
            this.ackedGrants.add(WI)
          }
        });
        for (const WI of this.manifest.games) {
          const II = JSON.stringify(WI);
          this.ackedGames.get(WI) !== II && RI.push({
            list: "games",
            value: {
              ...WI
            },
            ack: () => {
              this.ackedGames.set(WI, II)
            }
          })
        }
        for (const WI of this.manifest.videoSegments) this.ackedVideo.get(WI.sequence) !== WI && RI.push({
          list: "videoSegments",
          value: WI,
          ack: II => {
            this.ackedVideo.set(WI.sequence, WI), II && this.options.onListed({
              list: "videoSegments",
              value: WI
            })
          }
        });
        const sI = new Set;
        for (const WI of this.manifest.telemetrySegments) sI.add(WI.sequence), this.ackedTelemetry.has(WI) || RI.push({
          list: "telemetrySegments",
          value: WI,
          ack: II => {
            this.ackedTelemetry.add(WI), II && this.options.onListed({
              list: "telemetrySegments",
              value: WI
            })
          }
        });
        for (const WI of this.pendingDom) RI.push({
          list: "domSegments",
          value: WI,
          ack: II => {
            this.pendingDom.delete(WI), II && this.options.onListed({
              list: "domSegments",
              value: WI
            })
          }
        });
        for (const WI of VI([], II)) sI.has(WI.sequence) || RI.push({
          list: "telemetrySegments",
          value: WI,
          ack: () => {}
        });
        return RI
      }
    }

    function VI(II, RI) {
      const sI = [...II];
      for (const WI of RI) sI.some((II => II.sequence === WI.sequence)) || sI.push({
        sequence: WI.sequence,
        startMs: Math.round(WI.startMs),
        endMs: Math.round(WI.endMs)
      });
      return sI
    }
    class DI {
      constructor(II, RI, sI, WI) {
        this.manifest = II, this.uploader = RI, this.journal = sI, this.leaving = WI
      }
      takes(II) {
        return this.leaving() && II <= KI.c
      }
      send(II, RI) {
        var sI;
        const WI = this.uploader.takeSequence("dom"),
          {
            chunk: QI
          } = II.meta;
        null === (sI = this.journal) || void 0 === sI || sI.domQueued(WI, II.bytes, QI, RI);
        const TI = this.manifest.requestBase(Math.max(Math.round((0, dI.d)()), QI.endMs)),
          eI = {
            ...TI,
            manifest: {
              ...TI.manifest,
              domSegments: [{
                sequence: WI,
                ...QI
              }]
            },
            domChunks: [(0, rI.h)(new Uint8Array(II.bytes))]
          };
        (0, LI.c)(FI(), eI).then((RI => {
          var sI;
          "uploaded" === RI ? null === (sI = this.journal) || void 0 === sI || sI.domSettled(WI) : this.uploader.enqueue({
            ...II,
            sequence: WI
          })
        }))
      }
    }
    var BI = sI(4770),
      tI = sI(117),
      fI = sI(133),
      YI = sI(43),
      UI = sI(6215);
    const GI = {
      logStats: !1
    };

    function uI(II) {
      const RI = YI.j.getItem(II);
      return "number" === typeof RI && Number.isFinite(RI) ? RI : null
    }

    function NI(II, RI, sI, WI) {
      const QI = YI.j.getItem(II);
      return QI === RI ? [(0, tI.getOperatingSystem)()] : QI === sI ? [] : WI
    }

    function aI(II) {
      const RI = YI.j.getItem("replayGrab");
      return "stream" === RI ? [(0, BI.b)()] : "videoFrame" === RI || "bitmap" === RI ? [] : II
    }
    var oI = sI(36586),
      PI = sI(1485),
      yI = sI(43136),
      hI = sI(43141);

    function IR(II) {
      return `replayJoiner/${II}`
    }
    class RR {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZI.d;
        this.baseUrl = II, this.keepalive = RI
      }
      postPart(II, RI) {
        const sI = (0, yI.e)(II, RI),
          WI = oI.m + (0, oI.r)(sI.size);
        return this.post(oI.f, sI, sI.size, WI, II.sequence)
      }
      finish(II) {
        const RI = JSON.stringify(II);
        return this.post(oI.b, RI, (0, ZI.h)(RI), 2 * oI.m, II.sequence)
      }
      release(II) {
        return !this.keepalive.isInFlight(IR(II.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${oI.j}`, JSON.stringify(II))
      }
      async post(II, RI, sI, WI, QI) {
        const TI = `${this.baseUrl}${II}`,
          eI = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: RI,
            signal: (0, PI.C)(WI)
          },
          gI = sI <= ZI.c ? await this.keepalive.fetch(TI, eI, sI, IR(QI)) : await fetch(TI, eI);
        if (!gI.ok) throw new hI.c(`Part joiner ${II} failed with ${gI.status}`, gI.status);
        return await gI.json()
      }
    }

    function sR(II) {
      return {
        releaseUrl: `${II.url}${oI.j}`,
        token: II.token,
        relay: {
          url: `${II.url}${oI.i}`,
          maxBytes: oI.c
        }
      }
    }
    var WR = sI(6226);

    function QR(II) {
      return {
        ...II,
        videoSegments: [],
        telemetrySegments: [],
        games: II.games.map((II => ({
          ...II
        })))
      }
    }
    class TR {
      constructor(II, RI, sI, WI) {
        var QI;
        this.journal = II, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: RI.recordingId,
          uploadToken: RI.uploadToken,
          expiresAtMs: RI.expiresAtMs,
          nextVideoSequence: 0,
          manifest: QR(sI),
          endpoints: WI,
          lateUploadUntilMs: RI.expiresAtMs + KI.d,
          ...void 0 === RI.partJoiner ? {} : {
            partJoiner: sR(RI.partJoiner)
          }
        }, null === (QI = navigator.locks) || void 0 === QI || QI.request((0, WR.q)(RI.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(II) {
        this.record.manifest = QR(II), this.putRecording()
      }
      videoQueued(II, RI) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, RI + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), II, RI)
      }
      videoPartLanded(II, RI, sI) {
        this.landedVideo.set(II, {
          segmentId: II,
          ...RI
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: II,
          ...RI
        }, sI)
      }
      telemetryQueued(II, RI, sI, WI) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: II,
          startMs: sI,
          endMs: WI,
          bytes: RI
        })
      }
      videoUploaded(II) {
        this.journal.removeVideoChunks(this.record.recordingId, II)
      }
      videoSettled(II) {
        this.landedVideo.delete(II), this.journal.removeVideo(this.record.recordingId, II)
      }
      telemetryLanded(II, RI, sI, WI) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: II,
          startMs: sI,
          endMs: WI,
          bytes: RI,
          landed: !0
        })
      }
      telemetrySettled(II) {
        this.journal.removeTelemetry(this.record.recordingId, II)
      }
      domQueued(II, RI, sI, WI) {
        var QI;
        this.record.nextDomSequence = Math.max(null !== (QI = this.record.nextDomSequence) && void 0 !== QI ? QI : 0, II + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: II,
          chunk: sI,
          bytes: RI
        }, WI)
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
      domLanded(II, RI) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: II,
          chunk: RI,
          bytes: null
        })
      }
      domSettled(II) {
        this.journal.removeDom(this.record.recordingId, II)
      }
      setMarker() {
        YI.j.setItem(WR.k, !0)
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
    class eR {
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
            sequence: RI,
            meta: sI
          } = II;
          return "telemetry" === sI.type ? [{
            sequence: RI,
            startMs: sI.startMs,
            endMs: sI.endMs
          }] : []
        }))
      }
    }
    var gR = sI(38866),
      MR = sI.n(gR);

    function OR() {
      return MR()('/*! For license information please see sessionReplayVideo.worker.68c760c1.worker.js.LICENSE.txt */\n(()=>{var II={12:()=>{}},RI={};function sI(WI){var QI=RI[WI];if(void 0!==QI)return QI.exports;var TI=RI[WI]={exports:{}};return II[WI](TI,TI.exports,sI),TI.exports}(()=>{var II,RI=Object.getPrototypeOf?II=>Object.getPrototypeOf(II):II=>II.__proto__;sI.t=function(WI,QI){if(1&QI&&(WI=this(WI)),8&QI)return WI;if("object"===typeof WI&&WI){if(4&QI&&WI.__esModule)return WI;if(16&QI&&"function"===typeof WI.then)return WI}var TI=Object.create(null);sI.r(TI);var eI={};II=II||[null,RI({}),RI([]),RI(RI)];for(var gI=2&QI&&WI;"object"==typeof gI&&!~II.indexOf(gI);gI=RI(gI))Object.getOwnPropertyNames(gI).forEach((II=>eI[II]=()=>WI[II]));return eI.default=()=>WI,sI.d(TI,eI),TI}})(),sI.d=(II,RI)=>{for(var WI in RI)sI.o(RI,WI)&&!sI.o(II,WI)&&Object.defineProperty(II,WI,{enumerable:!0,get:RI[WI]})},sI.o=(II,RI)=>Object.prototype.hasOwnProperty.call(II,RI),sI.r=II=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(II,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(II,"__esModule",{value:!0})};const WI="bloxdSessionReplayTails";const QI=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function TI(II){return new Promise(((RI,sI)=>{II.onsuccess=()=>{RI(II.result)},II.onerror=()=>{sI(II.error)}}))}function eI(II){return new Promise(((RI,sI)=>{II.oncomplete=()=>{RI()},II.onerror=()=>{sI(II.error)},II.onabort=()=>{var RI;sI(null!==(RI=II.error)&&void 0!==RI?RI:new Error("IndexedDB transaction aborted"))}}))}function gI(II){return IDBKeyRange.bound([II],[II,[]])}function MI(II,RI){return IDBKeyRange.bound([II,RI],[II,RI,[]])}class OI{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(II){this.write(["recordings"],(RI=>{RI.objectStore("recordings").put(II)}))}putVideoSequence(II,RI,sI){this.write(["recordings","videoSequences"],(WI=>{WI.objectStore("recordings").put(II),WI.objectStore("videoSequences").put({recordingId:II.recordingId,segmentId:RI,sequence:sI})}))}appendVideo(II,RI){this.write(["videoHeaders","videoChunks"],(sI=>{sI.objectStore("videoHeaders").put(II);const WI=sI.objectStore("videoChunks");for(const II of RI)WI.put(II)}))}putVideoProgress(II,RI){this.write(["videoProgress","videoChunks"],(sI=>{if(sI.objectStore("videoProgress").put(II),RI>0){const{recordingId:WI,segmentId:QI}=II;sI.objectStore("videoChunks").delete(IDBKeyRange.bound([WI,QI,0],[WI,QI,RI],!1,!0))}}))}removeVideoChunks(II,RI){this.write(["videoChunks"],(sI=>{sI.objectStore("videoChunks").delete(MI(II,RI))}))}removeVideo(II,RI){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(sI=>{sI.objectStore("videoHeaders").delete([II,RI]),sI.objectStore("videoChunks").delete(MI(II,RI)),sI.objectStore("videoSequences").delete([II,RI]),sI.objectStore("videoProgress").delete([II,RI])}))}putTelemetry(II){this.write(["telemetry"],(RI=>{RI.objectStore("telemetry").put(II)}))}removeTelemetry(II,RI){this.write(["telemetry"],(sI=>{sI.objectStore("telemetry").delete([II,RI])}))}putDom(II){this.write(["dom"],(RI=>{RI.objectStore("dom").put(II)}))}queueDom(II,RI,sI){this.write(["recordings","dom","domTail"],(WI=>{WI.objectStore("recordings").put(II),WI.objectStore("dom").put(RI),WI.objectStore("domTail").delete(MI(RI.recordingId,sI))}),(WI=>{console.warn(`Session replay couldn\'t journal page recording chunk ${RI.sequence}; a closing tab may lose it.`,WI),this.write(["recordings","domTail"],(WI=>{WI.objectStore("recordings").put(II),WI.objectStore("domTail").delete(MI(RI.recordingId,sI))}))}))}putDomTail(II){this.tailRecordings.add(II.recordingId),this.write(["domTail"],(RI=>{RI.objectStore("domTail").put(II)}))}removeDomTail(II,RI){this.write(["domTail"],(sI=>{sI.objectStore("domTail").delete(MI(II,RI))}))}removeDom(II,RI){this.write(["dom"],(sI=>{sI.objectStore("dom").delete([II,RI])}))}async listRecordings(){const II=await this.open();return await TI(II.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(II){const RI=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),sI=gI(II.recordingId),WI=II=>TI(RI.objectStore(II).getAll(sI)),[QI,eI,MI,OI,lI,AI,cI]=await Promise.all([WI("videoHeaders"),WI("videoChunks"),WI("videoSequences"),WI("videoProgress"),WI("telemetry"),WI("dom"),WI("domTail")]);return{recording:II,telemetry:lI,dom:AI,domTails:cI,video:QI.map((II=>{var RI,sI,WI;return{header:II,sequence:null!==(RI=null===(sI=MI.find((RI=>RI.segmentId===II.segmentId)))||void 0===sI?void 0:sI.sequence)&&void 0!==RI?RI:null,progress:null!==(WI=OI.find((RI=>RI.segmentId===II.segmentId)))&&void 0!==WI?WI:null,chunks:eI.filter((RI=>RI.segmentId===II.segmentId))}}))}}async deleteRecording(II){const RI=(await this.open()).transaction([...QI],"readwrite");RI.objectStore("recordings").delete(II);for(const sI of QI.slice(1))RI.objectStore(sI).delete(gI(II));await eI(RI)}async forgetSent(II,RI){const sI=(await this.open()).transaction([...QI],"readwrite"),{recordingId:WI}=II;sI.objectStore("recordings").put(II);for(const QI of RI.videoSegmentIds)sI.objectStore("videoHeaders").delete([WI,QI]),sI.objectStore("videoChunks").delete(MI(WI,QI)),sI.objectStore("videoSequences").delete([WI,QI]),sI.objectStore("videoProgress").delete([WI,QI]);for(const QI of RI.telemetrySequences)sI.objectStore("telemetry").delete([WI,QI]);for(const QI of RI.domSequences)sI.objectStore("dom").delete([WI,QI]);for(const QI of RI.domTailChunks)sI.objectStore("domTail").delete(MI(WI,QI));await eI(sI)}write(II,RI){let sI=arguments.length>2&&void 0!==arguments[2]?arguments[2]:II=>{this.fail(II)};if(this.failed)return;const WI=WI=>{try{var QI;const TI=WI.transaction(II,"readwrite");RI(TI),null===(QI=TI.commit)||void 0===QI||QI.call(TI),eI(TI).catch(sI)}catch(TI){sI(TI)}};null===this.db?this.open().then(WI,(II=>{this.fail(II)})):WI(this.db)}fail(II){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",II),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const II=II=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",II)};try{const RI=this.db.transaction(["domTail"],"readwrite");for(const II of this.tailRecordings)RI.objectStore("domTail").delete(gI(II));eI(RI).catch(II)}catch(RI){II(RI)}}open(){return this.opening??=new Promise(((II,RI)=>{const sI=indexedDB.open(WI,4);sI.onupgradeneeded=II=>{const RI=sI.result;II.oldVersion<1&&(RI.createObjectStore("recordings",{keyPath:"recordingId"}),RI.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),RI.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),RI.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),RI.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),II.oldVersion<2&&RI.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),II.oldVersion<3&&RI.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),RI.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let QI=!1;sI.onblocked=()=>{QI=!0,RI(new Error("An older tab holds the upload journal at an earlier version"))},sI.onsuccess=()=>{QI?sI.result.close():(this.db=sI.result,this.db.onversionchange=()=>{var II;this.dropTails(),null===(II=this.db)||void 0===II||II.close(),this.db=null,this.opening=null},II(sI.result))},sI.onerror=()=>{RI(sI.error)}})),this.opening}}const lI=.56,AI=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:lI},{fpsScale:.5,areaScale:lI},{fpsScale:1/3,areaScale:lI},{fpsScale:1/6,areaScale:lI},{fpsScale:0,areaScale:lI}];function cI(II,RI){const{maxFps:sI,maxMacroblocks:WI}=II;return{maxFps:Math.max(Math.min(2,sI),Math.round(sI*RI.fpsScale)),maxMacroblocks:Math.max(Math.min(510,WI),Math.floor(WI*RI.areaScale))}}class zI{constructor(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:AI.length-1;this.lowestLevel=II,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return AI[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(II){this.firstSampleMs??=II.nowMs;const RI=null!==II.pingMs&&II.pingMs>300,sI=II.nowMs-this.firstSampleMs>=3e4;sI&&(null!==II.gameFps&&II.gameFps<24||RI)?this.gameStrugglingSinceMs??=II.nowMs:this.gameStrugglingSinceMs=null,sI&&II.encoderBackpressureDrops>0?this.backpressureSinceMs??=II.nowMs:this.backpressureSinceMs=null;const WI=null!==this.backpressureSinceMs&&II.nowMs-this.backpressureSinceMs>=3e3,QI=WI||null!==this.gameStrugglingSinceMs&&II.nowMs-this.gameStrugglingSinceMs>=1e4,TI=this.steppedDownForGameFps?45:24,eI=0===II.encoderBackpressureDrops&&!RI&&(null===II.gameFps||II.gameFps>=TI);return QI?(this.healthySinceMs=null,this.level<this.lowestLevel&&II.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=II.nowMs,this.lastChangeReason=WI?"encoderBackpressure":RI?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):eI&&0!==this.level?(this.healthySinceMs??=II.nowMs,II.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=II.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function JI(II,RI){return II.width===RI.width&&II.height===RI.height}function qI(II){return Math.max(2,2*Math.floor(II/2))}function XI(II){return Math.ceil(II.width/16)*Math.ceil(II.height/16)}function wI(II,RI,sI){const WI=II.bitrate*XI(RI)/II.maxMacroblocks;return sI*Math.min(II.bitrate,Math.max(II.minBitrate,WI/sI))}class EI{constructor(II){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/II}setMaxFps(II){const RI=1e3/II;this.nextDueMs+=RI-this.intervalMs,this.intervalMs=RI}shouldKeep(II){return!(II<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=II-this.nextDueMs>this.intervalMs?II+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const kI=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],bI=["variable","constant"],xI=["realtime","quality"],SI=["quality","realtime"];class HI{constructor(){this.canvas=null,this.context=null}scale(II,RI){if(II.displayWidth===RI.width&&II.displayHeight===RI.height)return II;return this.contextFor(RI).drawImage(II,0,0,RI.width,RI.height),new VideoFrame(this.canvas,{timestamp:II.timestamp,alpha:"discard"})}contextFor(II){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(II.width,II.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===II.width&&this.canvas.height===II.height||(this.canvas.width=II.width,this.canvas.height=II.height),this.context}}const pI=[...[.7,.6,.5,.42,.35].map((II=>({width:640,quality:II}))),{width:480,quality:.35},{width:360,quality:.35}],vI=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class KI{constructor(II,RI){this.steps=II,this.targetBytes=RI,this.index=0}get step(){return this.steps[this.index]}record(II){II>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):II<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class rI{constructor(II){this.post=II,this.full=new KI(pI,28e3),this.small=new KI(vI,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(II,RI){if(!(this.failed||this.encoding||II.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=II.timestamp;try{const sI=dI(II,II.displayWidth,II.displayHeight,this.full.step.width),WI=dI(sI,sI.width,sI.height,this.small.step.width);this.encoding=!0,this.encode(sI,WI,RI).finally((()=>{this.encoding=!1}))}catch(sI){this.fail(sI)}}}async encode(II,RI,sI){try{const[WI,QI]=await Promise.all([II.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),RI.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(WI.size),this.small.record(QI.size);const TI=await WI.arrayBuffer(),eI=QI.size<=8192?await QI.arrayBuffer():null;this.post({type:"still",bytes:TI,small:eI,atMs:sI},null===eI?[TI]:[TI,eI])}catch(WI){this.fail(WI)}}fail(II){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",II)}}function dI(II,RI,sI,WI){const QI=Math.min(WI,RI),TI=Math.max(1,Math.round(sI*QI/RI)),eI=new OffscreenCanvas(QI,TI),gI=eI.getContext("2d");if(null===gI)throw new Error("no 2D context");return gI.drawImage(II,0,0,QI,TI),eI}let jI=Date.now()-performance.now();function nI(){const II=performance.now(),RI=Date.now();return Math.abs(RI-(II+jI))>20&&(jI=RI-II),II+jI}function ZI(II){if(!II)throw new Error("Assertion failed.")}const LI=Math.PI/180,CI=(Math.PI,[1,0,0,0,1,0,0,0,1]),FI=II=>{const RI=II*LI,sI=Math.round(Math.cos(RI)),WI=Math.round(Math.sin(RI));return[sI,WI,0,-WI,sI,0,0,0,1]},iI=(II,RI)=>[1,0,0,0,1,0,II,RI,1],mI=(II,RI)=>{const sI=new Array(9);for(let WI=0;WI<3;WI++)for(let QI=0;QI<3;QI++)sI[3*WI+QI]=II[3*WI]*RI[QI]+II[3*WI+1]*RI[3+QI]+II[3*WI+2]*RI[6+QI];return sI},VI=II=>II&&II[II.length-1],DI=II=>II>=0&&II<2**32,BI=II=>{let RI=0;for(;0===II.readBits(1)&&RI<32;)RI++;if(RI>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<RI)-1+II.readBits(RI)},tI=II=>{const RI=BI(II);return 0===(1&RI)?-(RI>>1):RI+1>>1},fI=II=>II.constructor===Uint8Array?II:ArrayBuffer.isView(II)?new Uint8Array(II.buffer,II.byteOffset,II.byteLength):new Uint8Array(II),YI=II=>II.constructor===DataView?II:ArrayBuffer.isView(II)?new DataView(II.buffer,II.byteOffset,II.byteLength):new DataView(II),UI="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const RI=new Uint8Array(3*II.length);let sI=0;for(let WI=0;WI<II.length;WI++){let QI=II.charCodeAt(WI);if(QI<128)RI[sI++]=QI;else if(QI<2048)RI[sI++]=192|QI>>6,RI[sI++]=128|63&QI;else if(QI<55296||QI>57343)RI[sI++]=224|QI>>12,RI[sI++]=128|QI>>6&63,RI[sI++]=128|63&QI;else{const TI=WI+1<II.length?II.charCodeAt(WI+1):0;QI<56320&&TI>=56320&&TI<=57343?(QI=65536+(QI-55296<<10)+(TI-56320),WI++,RI[sI++]=240|QI>>18,RI[sI++]=128|QI>>12&63,RI[sI++]=128|QI>>6&63,RI[sI++]=128|63&QI):(RI[sI++]=239,RI[sI++]=191,RI[sI++]=189)}}return RI.slice(0,sI)}},GI=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new UI),uI={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},NI={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},aI={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},oI=II=>!II||null==II.primaries&&null==II.transfer&&null==II.matrix&&null==II.fullRange,PI=II=>II instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&II instanceof SharedArrayBuffer||ArrayBuffer.isView(II);class yI{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let II;const RI=new Promise((RI=>{let sI=!1;II=()=>{sI||(RI(),this.pending--,sI=!0)}})),sI=this.currentPromise;return this.currentPromise=RI,this.pending++,await sI,II}}const hI=()=>{let II,RI;return{promise:new Promise(((sI,WI)=>{II=sI,RI=WI})),resolve:II,reject:RI}},IR=II=>{throw new Error(`Unexpected value: ${II}`)},RR=(II,RI,sI,WI)=>{sI>>>=0,sI&=16777215,WI?(II.setUint8(RI,255&sI),II.setUint8(RI+1,sI>>>8&255),II.setUint8(RI+2,sI>>>16&255)):(II.setUint8(RI,sI>>>16&255),II.setUint8(RI+1,sI>>>8&255),II.setUint8(RI+2,255&sI))},sR="und",WR=II=>{let RI=0;for(;0!==II;)II&=II-1,RI++;return RI},QR=/^[a-z]{3}$/,TR=1e6*(1+Number.EPSILON);const eR=(async()=>{})().constructor,gR=II=>II instanceof eR||II instanceof Promise||"function"===typeof II?.then,MR=function*(II){for(const RI in II){const sI=II[RI];void 0!==sI&&(yield{key:RI,value:sI})}},OR=II=>"number"===typeof II&&!Number.isNaN(II),lR=II=>{ZI(Number.isInteger(II.num)),ZI(Number.isInteger(II.den)),ZI(0!==II.den);let RI=Math.abs(II.num),sI=Math.abs(II.den);for(;0!==sI;){const II=RI%sI;RI=sI,sI=II}const WI=RI||1;return{num:II.num/WI,den:II.den/WI}};new Map,new Map;const AR=II=>Array.isArray(II)?II:[II];class cR{constructor(){this._listeners=new Map}on(II,RI,sI){this._listeners.has(II)||this._listeners.set(II,new Set);const WI={AA:RI,once:sI?.once??!1};return this._listeners.get(II).add(WI),()=>{this._listeners.get(II)?.delete(WI)}}_emit(){for(var II=arguments.length,RI=new Array(II),sI=0;sI<II;sI++)RI[sI]=arguments[sI];const[WI,QI]=RI,TI=this._listeners.get(WI);if(TI)for(const gI of TI){try{gI.AA(QI)}catch(eI){console.error(eI)}gI.once&&TI.delete(gI)}}}const zR=II=>null!==II&&"object"===typeof II&&Object.getPrototypeOf(II)===Object.prototype&&Object.values(II).every((II=>"string"===typeof II));class JR{constructor(II,RI){if(this.data=II,this.mimeType=RI,!(II instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof RI)throw new TypeError("mimeType must be a string.")}}class qR{constructor(II,RI,sI,WI){if(this.data=II,this.mimeType=RI,this.name=sI,this.description=WI,!(II instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==RI&&"string"!==typeof RI)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==sI&&"string"!==typeof sI)throw new TypeError("name, when provided, must be a string.");if(void 0!==WI&&"string"!==typeof WI)throw new TypeError("description, when provided, must be a string.")}}class XR{constructor(II){this.bytes=II,this.pos=0}seekToByte(II){this.pos=8*II}readBit(){const II=Math.floor(this.pos/8),RI=this.bytes[II]??0,sI=7-(7&this.pos),WI=(RI&1<<sI)>>sI;return this.pos++,WI}readBits(II){if(1===II)return this.readBit();let RI=0;for(let sI=0;sI<II;sI++)RI<<=1,RI|=this.readBit();return RI}writeBits(II,RI){const sI=this.pos+II;for(let WI=this.pos;WI<sI;WI++){const II=Math.floor(WI/8);let QI=this.bytes[II];const TI=7-(7&WI);QI&=~(1<<TI),QI|=(RI&1<<sI-WI-1)>>sI-WI-1<<TI,this.bytes[II]=QI}this.pos=sI}copyBits(II,RI){let sI=0;for(;sI<II-7;sI+=8)this.writeBits(8,RI.readBits(8));const WI=II-sI;WI>0&&this.writeBits(WI,RI.readBits(WI))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const II=this.pos/8,RI=this.bytes[II]??0;return this.pos+=8,RI}skipBits(II){this.pos+=II}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const II=new XR(this.bytes);return II.pos=this.pos,II}}const wR=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],ER=[-1,1,2,3,4,5,6,8],kR=II=>{const RI=5===II.objectType||29===II.objectType,sI=29===II.objectType,WI=RI?II.outputSampleRate/2:II.outputSampleRate,QI=sI?1:II.outputNumberOfChannels,TI=ER.indexOf(QI);if(-1===TI)throw new TypeError(`Unsupported number of channels: ${II.outputNumberOfChannels}`);let eI=16;II.objectType>=32&&(eI+=6),15===SR(WI)&&(eI+=24),RI&&(eI+=9,15===SR(II.outputSampleRate)&&(eI+=24));const gI=Math.ceil(eI/8),MI=new Uint8Array(gI),OI=new XR(MI);return bR(OI,II.objectType),xR(OI,WI),OI.writeBits(4,TI),RI&&(xR(OI,II.outputSampleRate),bR(OI,2)),OI.writeBits(3,0),MI},bR=(II,RI)=>{RI<32?II.writeBits(5,RI):(II.writeBits(5,31),II.writeBits(6,RI-32))},xR=(II,RI)=>{const sI=SR(RI);II.writeBits(4,sI),15===sI&&II.writeBits(24,RI)},SR=II=>{const RI=wR.indexOf(II);return-1===RI?15:RI};var HR;!function(II){II[II.Silent=0]="Silent",II[II.Errors=1]="Errors",II[II.Warnings=2]="Warnings",II[II.Info=3]="Info"}(HR||(HR={}));class pR{constructor(){}static get level(){return pR._level}static set level(II){if(II!==HR.Silent&&II!==HR.Errors&&II!==HR.Warnings&&II!==HR.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");pR._level=II}static get _emitter(){return pR._emitterInstance??=new cR}static on(II,RI,sI){return pR._emitter.on(II,RI,sI)}static _error(){for(var II=arguments.length,RI=new Array(II),sI=0;sI<II;sI++)RI[sI]=arguments[sI];pR._emitter._emit("error",RI),pR._level>=HR.Errors&&console.error(...RI)}static _warn(){for(var II=arguments.length,RI=new Array(II),sI=0;sI<II;sI++)RI[sI]=arguments[sI];pR._emitter._emit("warn",RI),pR._level>=HR.Warnings&&console.warn(...RI)}static _info(){for(var II=arguments.length,RI=new Array(II),sI=0;sI<II;sI++)RI[sI]=arguments[sI];pR._emitter._emit("info",RI),pR._level>=HR.Info&&console.info(...RI)}}pR._level=HR.Info,pR._emitterInstance=null;const vR=[48e3,44100,32e3],KR=[24e3,22050,16e3],rR="Mediabunny v1.61.3";var dR,jR;!function(II){II[II.NON_IDR_SLICE=1]="NON_IDR_SLICE",II[II.SLICE_DPA=2]="SLICE_DPA",II[II.SLICE_DPB=3]="SLICE_DPB",II[II.SLICE_DPC=4]="SLICE_DPC",II[II.IDR=5]="IDR",II[II.SEI=6]="SEI",II[II.SPS=7]="SPS",II[II.PPS=8]="PPS",II[II.AUD=9]="AUD",II[II.SPS_EXT=13]="SPS_EXT"}(dR||(dR={})),function(II){II[II.RASL_N=8]="RASL_N",II[II.RASL_R=9]="RASL_R",II[II.BLA_W_LP=16]="BLA_W_LP",II[II.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",II[II.VPS_NUT=32]="VPS_NUT",II[II.SPS_NUT=33]="SPS_NUT",II[II.PPS_NUT=34]="PPS_NUT",II[II.AUD_NUT=35]="AUD_NUT",II[II.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",II[II.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(jR||(jR={}));const nR=function*(II){let RI=0,sI=-1;for(;RI<II.length-2;){const WI=II.indexOf(0,RI);if(-1===WI||WI>=II.length-2)break;RI=WI;let QI=0;RI+3<II.length&&0===II[RI+1]&&0===II[RI+2]&&1===II[RI+3]?QI=4:0===II[RI+1]&&1===II[RI+2]&&(QI=3),0!==QI?(-1!==sI&&RI>sI&&(yield{offset:sI,length:RI-sI}),sI=RI+QI,RI=sI):RI++}-1!==sI&&sI<II.length&&(yield{offset:sI,length:II.length-sI})},ZR=II=>31&II,LR=II=>{const RI=[],sI=II.length;for(let WI=0;WI<sI;WI++)WI+2<sI&&0===II[WI]&&0===II[WI+1]&&3===II[WI+2]?(RI.push(0,0),WI+=2):RI.push(II[WI]);return new Uint8Array(RI)},CR=(new Uint8Array([0,0,0,1]),(II,RI)=>{const sI=II.reduce(((II,sI)=>II+RI+sI.byteLength),0),WI=new Uint8Array(sI);let QI=0;for(const TI of II){const II=new DataView(WI.buffer,WI.byteOffset,WI.byteLength);switch(RI){case 1:II.setUint8(QI,TI.byteLength);break;case 2:II.setUint16(QI,TI.byteLength,!1);break;case 3:RR(II,QI,TI.byteLength,!1);break;case 4:II.setUint32(QI,TI.byteLength,!1)}QI+=RI,WI.set(TI,QI),QI+=TI.byteLength}return WI}),FR=II=>{try{const RI=[],sI=[],WI=[];for(const gI of nR(II)){const QI=II.subarray(gI.offset,gI.offset+gI.length),TI=ZR(QI[0]);TI===dR.SPS?RI.push(QI):TI===dR.PPS?sI.push(QI):TI===dR.SPS_EXT&&WI.push(QI)}if(0===RI.length)return null;if(0===sI.length)return null;const QI=RI[0],TI=mR(QI);ZI(null!==TI);const eI=100===TI.profileIdc||110===TI.profileIdc||122===TI.profileIdc||144===TI.profileIdc;return{configurationVersion:1,avcProfileIndication:TI.profileIdc,profileCompatibility:TI.constraintFlags,avcLevelIndication:TI.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:RI,pictureParameterSets:sI,chromaFormat:eI?TI.chromaFormatIdc:null,bitDepthLumaMinus8:eI?TI.bitDepthLumaMinus8:null,bitDepthChromaMinus8:eI?TI.bitDepthChromaMinus8:null,sequenceParameterSetExt:eI?WI:null}}catch(RI){return pR._error("Error building AVC Decoder Configuration Record:",RI),null}},iR={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},mR=II=>{try{const RI=LR(II),sI=new XR(RI);sI.skipBits(1),sI.skipBits(2);if(7!==sI.readBits(5))return null;const WI=sI.readAlignedByte(),QI=sI.readAlignedByte(),TI=sI.readAlignedByte();BI(sI);let eI=1,gI=0,MI=0,OI=0;if(100===WI||110===WI||122===WI||244===WI||44===WI||83===WI||86===WI||118===WI||128===WI){eI=BI(sI),3===eI&&(OI=sI.readBits(1)),gI=BI(sI),MI=BI(sI),sI.skipBits(1);if(sI.readBits(1))for(let II=0;II<(3!==eI?8:12);II++){if(sI.readBits(1)){const RI=II<6?16:64;let WI=8,QI=8;for(let II=0;II<RI;II++){if(0!==QI){QI=(WI+tI(sI)+256)%256}WI=0===QI?WI:QI}}}}BI(sI);const lI=BI(sI);if(0===lI)BI(sI);else if(1===lI){sI.skipBits(1),tI(sI),tI(sI);const II=BI(sI);for(let RI=0;RI<II;RI++)tI(sI)}BI(sI),sI.skipBits(1);const AI=BI(sI),cI=BI(sI),zI=16*(AI+1),JI=16*(cI+1);let qI=zI,XI=JI;const wI=sI.readBits(1);wI||sI.skipBits(1),sI.skipBits(1);if(sI.readBits(1)){const II=BI(sI),RI=BI(sI),WI=BI(sI),QI=BI(sI);let TI,gI;if(0===(0===OI?eI:0))TI=1,gI=2-wI;else{TI=3===eI?1:2,gI=(1===eI?2:1)*(2-wI)}qI-=TI*(II+RI),XI-=gI*(WI+QI)}let EI=2,kI=2,bI=2,xI=0,SI={num:1,den:1},HI=null,pI=null,vI=null,KI=null;const rI=sI.pos;if(sI.readBits(1)){if(sI.readBits(1)){const II=sI.readBits(8);if(255===II)SI={num:sI.readBits(16),den:sI.readBits(16)};else{const RI=iR[II];RI&&(SI=RI)}}sI.readBits(1)&&sI.skipBits(1);if(sI.readBits(1)){sI.skipBits(3),xI=sI.readBits(1);sI.readBits(1)&&(EI=sI.readBits(8),kI=sI.readBits(8),bI=sI.readBits(8))}sI.readBits(1)&&(BI(sI),BI(sI));sI.readBits(1)&&(sI.skipBits(32),sI.skipBits(32),sI.skipBits(1));const II=sI.readBits(1);II&&VR(sI);const RI=sI.readBits(1);RI&&VR(sI),(II||RI)&&sI.skipBits(1),sI.skipBits(1),vI=sI.pos,KI=sI.readBits(1),KI&&(sI.skipBits(1),BI(sI),BI(sI),BI(sI),BI(sI),HI=BI(sI),pI=BI(sI))}if(null===HI){ZI(null===pI);if(44!==WI&&86!==WI&&100!==WI&&110!==WI&&122!==WI&&244!==WI||!(16&QI)){const II=AI+1,RI=(2-wI)*(cI+1),sI=ws.find((II=>II.level>=TI))??VI(ws),WI=Math.min(Math.floor(sI.maxDpbMbs/(II*RI)),16);HI=WI,pI=WI}else HI=0,pI=0}return ZI(null!==pI),{emulationUnpreventedBytes:RI,profileIdc:WI,constraintFlags:QI,levelIdc:TI,frameMbsOnlyFlag:wI,chromaFormatIdc:eI,bitDepthLumaMinus8:gI,bitDepthChromaMinus8:MI,codedWidth:zI,codedHeight:JI,displayWidth:qI,displayHeight:XI,pixelAspectRatio:SI,colourPrimaries:EI,matrixCoefficients:bI,transferCharacteristics:kI,fullRangeFlag:xI,numReorderFrames:HI,maxDecFrameBuffering:pI,vuiParametersFlagBitOffset:rI,bitstreamRestrictionFlagBitOffset:vI,bitstreamRestrictionFlag:KI}}catch(RI){return pR._error("Error parsing AVC SPS:",RI),null}},VR=II=>{const RI=BI(II);II.skipBits(4),II.skipBits(4);for(let sI=0;sI<=RI;sI++)BI(II),BI(II),II.skipBits(1);II.skipBits(5),II.skipBits(5),II.skipBits(5),II.skipBits(5)},DR=II=>II>>1&63,BR=II=>{try{const RI=[],sI=[],WI=[],QI=[];for(const MI of nR(II)){const TI=II.subarray(MI.offset,MI.offset+MI.length),eI=DR(TI[0]);eI===jR.VPS_NUT?RI.push(TI):eI===jR.SPS_NUT?sI.push(TI):eI===jR.PPS_NUT?WI.push(TI):eI!==jR.PREFIX_SEI_NUT&&eI!==jR.SUFFIX_SEI_NUT||QI.push(TI)}if(0===sI.length||0===WI.length)return null;const TI=(II=>{try{const RI=new XR(LR(II));RI.skipBits(16),RI.readBits(4);const sI=RI.readBits(3),WI=RI.readBits(1),{general_profile_space:QI,general_tier_flag:TI,general_profile_idc:eI,general_profile_compatibility_flags:gI,general_constraint_indicator_flags:MI,general_level_idc:OI}=tR(RI,sI);BI(RI);const lI=BI(RI);let AI=0;3===lI&&(AI=RI.readBits(1));const cI=BI(RI),zI=BI(RI);let JI=cI,qI=zI;if(RI.readBits(1)){const II=BI(RI),sI=BI(RI),WI=BI(RI),QI=BI(RI);let TI=1,eI=1;const gI=0===AI?lI:0;1===gI?(TI=2,eI=2):2===gI&&(TI=2,eI=1),JI-=(II+sI)*TI,qI-=(WI+QI)*eI}const XI=BI(RI),wI=BI(RI);BI(RI);const EI=RI.readBits(1);let kI=0;for(let II=EI?0:sI;II<=sI;II++)BI(RI),kI=BI(RI),BI(RI);BI(RI),BI(RI),BI(RI),BI(RI),BI(RI),BI(RI),RI.readBits(1)&&RI.readBits(1)&&fR(RI),RI.skipBits(1),RI.skipBits(1),RI.readBits(1)&&(RI.skipBits(4),RI.skipBits(4),BI(RI),BI(RI),RI.skipBits(1));const bI=BI(RI);if(YR(RI,bI),RI.readBits(1)){const II=BI(RI);for(let sI=0;sI<II;sI++)BI(RI),RI.skipBits(1)}RI.skipBits(1),RI.skipBits(1);let xI=2,SI=2,HI=2,pI=0,vI=0,KI={num:1,den:1};if(RI.readBits(1)){const II=GR(RI,sI);KI=II.pixelAspectRatio,xI=II.colourPrimaries,SI=II.transferCharacteristics,HI=II.matrixCoefficients,pI=II.fullRangeFlag,vI=II.minSpatialSegmentationIdc}return{displayWidth:JI,displayHeight:qI,pixelAspectRatio:KI,colourPrimaries:xI,transferCharacteristics:SI,matrixCoefficients:HI,fullRangeFlag:pI,maxDecFrameBuffering:kI+1,spsMaxSubLayersMinus1:sI,spsTemporalIdNestingFlag:WI,generalProfileSpace:QI,generalTierFlag:TI,generalProfileIdc:eI,generalProfileCompatibilityFlags:gI,generalConstraintIndicatorFlags:MI,generalLevelIdc:OI,chromaFormatIdc:lI,bitDepthLumaMinus8:XI,bitDepthChromaMinus8:wI,minSpatialSegmentationIdc:vI}}catch(RI){return pR._error("Error parsing HEVC SPS:",RI),null}})(sI[0]);if(!TI)return null;let eI=0;if(WI.length>0){const II=WI[0],RI=new XR(LR(II));RI.skipBits(16),BI(RI),BI(RI),RI.skipBits(1),RI.skipBits(1),RI.skipBits(3),RI.skipBits(1),RI.skipBits(1),BI(RI),BI(RI),tI(RI),RI.skipBits(1),RI.skipBits(1),RI.readBits(1)&&BI(RI),tI(RI),tI(RI),RI.skipBits(1),RI.skipBits(1),RI.skipBits(1),RI.skipBits(1);const sI=RI.readBits(1),QI=RI.readBits(1);eI=sI||QI?sI&&!QI?2:!sI&&QI?3:0:0}const gI=[...RI.length?[{arrayCompleteness:1,nalUnitType:jR.VPS_NUT,nalUnits:RI}]:[],...sI.length?[{arrayCompleteness:1,nalUnitType:jR.SPS_NUT,nalUnits:sI}]:[],...WI.length?[{arrayCompleteness:1,nalUnitType:jR.PPS_NUT,nalUnits:WI}]:[],...QI.length?[{arrayCompleteness:1,nalUnitType:DR(QI[0][0]),nalUnits:QI}]:[]];return{configurationVersion:1,generalProfileSpace:TI.generalProfileSpace,generalTierFlag:TI.generalTierFlag,generalProfileIdc:TI.generalProfileIdc,generalProfileCompatibilityFlags:TI.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:TI.generalConstraintIndicatorFlags,generalLevelIdc:TI.generalLevelIdc,minSpatialSegmentationIdc:TI.minSpatialSegmentationIdc,parallelismType:eI,chromaFormatIdc:TI.chromaFormatIdc,bitDepthLumaMinus8:TI.bitDepthLumaMinus8,bitDepthChromaMinus8:TI.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:TI.spsMaxSubLayersMinus1+1,temporalIdNested:TI.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:gI}}catch(RI){return pR._error("Error building HEVC Decoder Configuration Record:",RI),null}},tR=(II,RI)=>{const sI=II.readBits(2),WI=II.readBits(1),QI=II.readBits(5);let TI=0;for(let lI=0;lI<32;lI++)TI=TI<<1|II.readBits(1);const eI=new Uint8Array(6);for(let lI=0;lI<6;lI++)eI[lI]=II.readBits(8);const gI=II.readBits(8),MI=[],OI=[];for(let lI=0;lI<RI;lI++)MI.push(II.readBits(1)),OI.push(II.readBits(1));if(RI>0)for(let lI=RI;lI<8;lI++)II.skipBits(2);for(let lI=0;lI<RI;lI++)MI[lI]&&II.skipBits(88),OI[lI]&&II.skipBits(8);return{general_profile_space:sI,general_tier_flag:WI,general_profile_idc:QI,general_profile_compatibility_flags:TI,general_constraint_indicator_flags:eI,general_level_idc:gI}},fR=II=>{for(let RI=0;RI<4;RI++)for(let sI=0;sI<(3===RI?2:6);sI++){if(II.readBits(1)){const sI=Math.min(64,1<<4+(RI<<1));RI>1&&tI(II);for(let RI=0;RI<sI;RI++)tI(II)}else BI(II)}},YR=(II,RI)=>{const sI=[];for(let WI=0;WI<RI;WI++)sI[WI]=UR(II,WI,RI,sI)},UR=(II,RI,sI,WI)=>{let QI=0,TI=0,eI=0;if(0!==RI&&(TI=II.readBits(1)),TI){if(RI===sI){eI=RI-(BI(II)+1)}else eI=RI-1;II.readBits(1),BI(II);const TI=WI[eI]??0;for(let RI=0;RI<=TI;RI++){II.readBits(1)||II.readBits(1)}QI=WI[eI]}else{const RI=BI(II),sI=BI(II);for(let WI=0;WI<RI;WI++)BI(II),II.readBits(1);for(let WI=0;WI<sI;WI++)BI(II),II.readBits(1);QI=RI+sI}return QI},GR=(II,RI)=>{let sI=2,WI=2,QI=2,TI=0,eI=0,gI={num:1,den:1};if(II.readBits(1)){const RI=II.readBits(8);if(255===RI)gI={num:II.readBits(16),den:II.readBits(16)};else{const II=iR[RI];II&&(gI=II)}}return II.readBits(1)&&II.readBits(1),II.readBits(1)&&(II.readBits(3),TI=II.readBits(1),II.readBits(1)&&(sI=II.readBits(8),WI=II.readBits(8),QI=II.readBits(8))),II.readBits(1)&&(BI(II),BI(II)),II.readBits(1),II.readBits(1),II.readBits(1),II.readBits(1)&&(BI(II),BI(II),BI(II),BI(II)),II.readBits(1)&&(II.readBits(32),II.readBits(32),II.readBits(1)&&BI(II),II.readBits(1)&&uR(II,!0,RI)),II.readBits(1)&&(II.readBits(1),II.readBits(1),II.readBits(1),eI=BI(II),BI(II),BI(II),BI(II),BI(II)),{pixelAspectRatio:gI,colourPrimaries:sI,transferCharacteristics:WI,matrixCoefficients:QI,fullRangeFlag:TI,minSpatialSegmentationIdc:eI}},uR=(II,RI,sI)=>{let WI=!1,QI=!1,TI=!1;RI&&(WI=1===II.readBits(1),QI=1===II.readBits(1),(WI||QI)&&(TI=1===II.readBits(1),TI&&(II.readBits(8),II.readBits(5),II.readBits(1),II.readBits(5)),II.readBits(4),II.readBits(4),TI&&II.readBits(4),II.readBits(5),II.readBits(5),II.readBits(5)));for(let eI=0;eI<=sI;eI++){let RI=!0;1===II.readBits(1)||(RI=1===II.readBits(1));let sI=!1;RI?BI(II):sI=1===II.readBits(1);let eI=1;if(!sI){eI=BI(II)+1}WI&&NR(II,eI,TI),QI&&NR(II,eI,TI)}},NR=(II,RI,sI)=>{for(let WI=0;WI<RI;WI++)BI(II),BI(II),sI&&(BI(II),BI(II)),II.readBits(1)};var aR;!function(II){II[II.audAllowed=0]="audAllowed",II[II.beforeFirstVcl=1]="beforeFirstVcl",II[II.afterFirstVcl=2]="afterFirstVcl",II[II.eoBitstreamAllowed=3]="eoBitstreamAllowed",II[II.noMoreDataAllowed=4]="noMoreDataAllowed"}(aR||(aR={}));const oR=II=>{const RI=YI(II),sI=RI.getUint8(9),WI=RI.getUint16(10,!0),QI=RI.getUint32(12,!0),TI=RI.getInt16(16,!0),eI=RI.getUint8(18);let gI=null;return eI&&(gI=II.subarray(19,21+sI)),{outputChannelCount:sI,preSkip:WI,inputSampleRate:QI,outputGain:TI,channelMappingFamily:eI,channelMappingTable:gI}};var PR;!function(II){II[II.STREAMINFO=0]="STREAMINFO",II[II.VORBIS_COMMENT=4]="VORBIS_COMMENT",II[II.PICTURE=6]="PICTURE"}(PR||(PR={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const yR=[1,2,3,6],hR=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],Is=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Rs=[16,16,20,20,0,24,24,0],ss=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Ws=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],Qs=[32e3,44100,48e3,0],Ts=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],es=[512,1024,2048,4096],gs=II=>{const RI=Ms(II),sI=YI(II);let WI=RI?4*Math.ceil(RI.frameSize/4):0,QI=null;for(;WI+4<=II.length&&1683496997===sI.getUint32(WI);){const RI=Os(II.subarray(WI));if(!RI)break;QI??=RI,WI+=RI.frameSize}if(RI)return{frameSize:QI?WI:RI.frameSize,sampleRate:RI.sampleRate,numberOfChannels:RI.numberOfChannels,sampleCount:RI.sampleCount,channelLayout:RI.channelLayout,pcmResolution:RI.pcmResolution,bitRate:RI.bitRate,core:RI,hasExtensions:null!==QI};if(!QI?.asset)return null;const{asset:TI}=QI;return{frameSize:WI,sampleRate:TI.sampleRate,numberOfChannels:TI.numberOfChannels,sampleCount:TI.sampleCount,channelLayout:TI.channelLayout,pcmResolution:TI.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Ms=II=>{if(II.length<18)return null;if(127!==II[0]||254!==II[1]||128!==II[2]||1!==II[3])return null;const RI=new XR(II);if(RI.skipBits(32),RI.skipBits(1),31!==RI.readBits(5))return null;const sI=RI.readBits(1),WI=RI.readBits(7)+1;if(WI%8!==0)return null;const QI=RI.readBits(14)+1;if(QI<96)return null;const TI=RI.readBits(6);if(TI>=ss.length)return null;const eI=hR[RI.readBits(4)];if(0===eI)return null;const gI=Is[RI.readBits(5)];if(0!==RI.readBits(1))return null;RI.skipBits(4),RI.skipBits(5);const MI=RI.readBits(2);if(3===MI)return null;RI.skipBits(1),sI&&RI.skipBits(16),RI.skipBits(7);const OI=Rs[RI.readBits(3)];if(0===OI)return null;const lI=0!==MI;return{frameSize:QI,sampleRate:eI,numberOfChannels:ss[TI]+(lI?1:0),sampleCount:32*WI,channelLayout:Ws[TI]|(lI?8:0),amode:TI,lfePresent:lI,bitRate:gI,pcmResolution:OI}},Os=II=>{if(II.length<10)return null;if(100!==II[0]||88!==II[1]||32!==II[2]||37!==II[3])return null;const RI=new XR(II);RI.skipBits(32),RI.skipBits(8);const sI=RI.readBits(2),WI=RI.readBits(1),QI=8+4*WI,TI=16+4*WI;RI.skipBits(QI);const eI=RI.readBits(TI)+1,gI={frameSize:eI,asset:null};if(!RI.readBits(1))return gI;const MI=Qs[RI.readBits(2)],OI=512*(RI.readBits(3)+1);RI.readBits(1)&&RI.skipBits(36);const lI=RI.readBits(3)+1,AI=RI.readBits(3)+1,cI=[];for(let wI=0;wI<lI;wI++)cI.push(RI.readBits(sI+1));for(const wI of cI)RI.skipBits(8*WR(wI));if(RI.readBits(1)){RI.skipBits(2);const II=RI.readBits(2)+1<<2,sI=RI.readBits(2)+1;RI.skipBits(sI*II)}for(let wI=0;wI<AI;wI++)RI.skipBits(TI);RI.skipBits(9),RI.skipBits(3),RI.readBits(1)&&RI.skipBits(4),RI.readBits(1)&&RI.skipBits(24),RI.readBits(1)&&RI.skipBits(8*(RI.readBits(10)+1));const zI=RI.readBits(5)+1,JI=Ts[RI.readBits(4)],qI=RI.readBits(8)+1;let XI=0;if(RI.readBits(1)&&(qI>2&&RI.skipBits(1),qI>6&&RI.skipBits(1),RI.readBits(1))){const II=RI.readBits(2)+1<<2;XI=RI.readBits(II)}return 0===MI||RI.getBitsLeft()<0?gI:{frameSize:eI,asset:{sampleRate:JI,numberOfChannels:qI,sampleCount:Math.round(OI*JI/MI),channelLayout:XI,pcmResolution:zI}}},ls=II=>{const RI=new Uint8Array(20),sI=YI(RI);sI.setUint32(0,II.sampleRate),sI.setUint32(4,II.bitRate),sI.setUint32(8,II.bitRate),RI[12]=II.pcmResolution;const WI=II.core&&!II.hasExtensions?1:0,QI=new XR(RI);return QI.seekToByte(13),QI.writeBits(2,Math.max(es.indexOf(II.sampleCount),0)),QI.writeBits(5,WI),QI.writeBits(1,II.core?.lfePresent?1:0),QI.writeBits(6,II.core?.amode??0),QI.writeBits(14,II.core?II.core.frameSize-1:0),QI.writeBits(1,0),QI.writeBits(3,0),QI.writeBits(16,II.channelLayout),QI.writeBits(1,0),QI.writeBits(1,0),QI.writeBits(1,0),QI.writeBits(5,0),RI},As=["avc","hevc","vp9","av1","vp8","prores"],cs=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],zs=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],qs=[...zs,...cs],Xs=["webvtt"],ws=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],Es=["ap4x","ap4h","apch","apcn","apcs","apco"],ks=["dtsc","dtsh","dtsl","dtse"],bs=II=>{const RI=II.split("."),sI=Number(RI[1]),WI=RI[2],QI=(sI<<5)+Number(WI.slice(0,-1)),TI="H"===WI.slice(-1)?1:0,eI=Number(RI[3]);return[129,QI,(TI<<7)+((8===eI?0:1)<<6)+((12===eI?1:0)<<5)+((RI[4]?Number(RI[4]):0)<<4)+((RI[5]?Number(RI[5][0]):1)<<3)+((RI[5]?Number(RI[5][1]):1)<<2)+(RI[5]?Number(RI[5][2]):0),0]},xs=/^pcm-([usf])(\\d+)(be)?$/,Ss=II=>{if(ZI(cs.includes(II)),"ulaw"===II)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===II)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const RI=xs.exec(II);let sI;ZI(RI),sI="u"===RI[1]?"unsigned":"s"===RI[1]?"signed":"float";return{dataType:sI,sampleSize:Number(RI[2])/8,littleEndian:"be"!==RI[3],silentValue:"pcm-u8"===II?128:0}},Hs=II=>II.startsWith("avc1")||II.startsWith("avc3")?"avc":II.startsWith("hev1")||II.startsWith("hvc1")?"hevc":"vp8"===II?"vp8":II.startsWith("vp09")?"vp9":II.startsWith("av01")?"av1":Es.includes(II)?"prores":"mp3"===II||"mp4a.69"===II||"mp4a.6B"===II||"mp4a.6b"===II||"mp4a.40.34"===II?"mp3":II.startsWith("mp4a.40.")||"mp4a.67"===II?"aac":"opus"===II||"Opus"===II?"opus":"vorbis"===II?"vorbis":"flac"===II?"flac":"ac-3"===II||"ac3"===II?"ac3":"ec-3"===II||"eac3"===II?"eac3":ks.includes(II)?"dts":"ulaw"===II?"ulaw":"alaw"===II?"alaw":xs.test(II)?II:"webvtt"===II?"webvtt":null,ps=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Es],vs=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,Ks=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,rs=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,ds=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,ns=(II,RI)=>{if(!II)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof II)throw new TypeError("Video chunk metadata must be an object.");if(!II.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof II.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof II.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!ps.some((RI=>II.decoderConfig.codec.startsWith(RI))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(II.decoderConfig.codedWidth)||II.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(II.decoderConfig.codedHeight)||II.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==II.decoderConfig.displayAspectWidth&&(!Number.isInteger(II.decoderConfig.displayAspectWidth)||II.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==II.decoderConfig.displayAspectHeight&&(!Number.isInteger(II.decoderConfig.displayAspectHeight)||II.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==II.decoderConfig.displayAspectWidth!==(void 0!==II.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==II.decoderConfig.description&&!PI(II.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==II.decoderConfig.colorSpace){const{colorSpace:RI}=II.decoderConfig;if("object"!==typeof RI)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const sI=Object.keys(uI);if(null!=RI.primaries&&!sI.includes(RI.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${sI.join(", ")}.`);const WI=Object.keys(NI);if(null!=RI.transfer&&!WI.includes(RI.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${WI.join(", ")}.`);const QI=Object.keys(aI);if(null!=RI.matrix&&!QI.includes(RI.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${QI.join(", ")}.`);if(null!=RI.fullRange&&"boolean"!==typeof RI.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(II.decoderConfig.codec.startsWith("avc1")||II.decoderConfig.codec.startsWith("avc3")){if(!vs.test(II.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(II.decoderConfig.codec.startsWith("hev1")||II.decoderConfig.codec.startsWith("hvc1")){if(!Ks.test(II.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(II.decoderConfig.codec.startsWith("vp8")){if("vp8"!==II.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(II.decoderConfig.codec.startsWith("vp09")){if(!rs.test(II.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(II.decoderConfig.codec.startsWith("av01")){if(!ds.test(II.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(Es.some((RI=>II.decoderConfig.codec.startsWith(RI)))&&!Es.some((RI=>II.decoderConfig.codec===RI)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Es.join(", ")}.`);if(null!==RI&&Hs(II.decoderConfig.codec)!==RI)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${II.decoderConfig.codec}\' does not fit to the track codec \'${RI}\'.`)},Zs=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Ls=(II,RI)=>{if(!II)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof II)throw new TypeError("Audio chunk metadata must be an object.");if(!II.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof II.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof II.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!Zs.some((RI=>II.decoderConfig.codec.startsWith(RI))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(II.decoderConfig.sampleRate)||II.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(II.decoderConfig.numberOfChannels)||II.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==II.decoderConfig.description&&!PI(II.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(II.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==II.decoderConfig.codec&&"mp4a.6B"!==II.decoderConfig.codec&&"mp4a.6b"!==II.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(II.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(II.decoderConfig.codec.startsWith("mp3")||II.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==II.decoderConfig.codec&&"mp4a.69"!==II.decoderConfig.codec&&"mp4a.6B"!==II.decoderConfig.codec&&"mp4a.6b"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(II.decoderConfig.codec.startsWith("opus")){if("opus"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(II.decoderConfig.description&&II.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(II.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!II.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(II.decoderConfig.codec.startsWith("flac")){if("flac"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const RI=42;if(!II.decoderConfig.description||II.decoderConfig.description.byteLength<RI)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(II.decoderConfig.codec.startsWith("ac-3")||II.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(II.decoderConfig.codec.startsWith("ec-3")||II.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(II.decoderConfig.codec.startsWith("dts")){if(!ks.includes(II.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${ks.join(", ")}.`)}else if((II.decoderConfig.codec.startsWith("pcm")||II.decoderConfig.codec.startsWith("ulaw")||II.decoderConfig.codec.startsWith("alaw"))&&!cs.includes(II.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${cs.join(", ")}).`);if(null!==RI&&Hs(II.decoderConfig.codec)!==RI)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${II.decoderConfig.codec}\' does not fit to the track codec \'${RI}\'.`)},Cs=II=>{if(!II)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof II)throw new TypeError("Subtitle metadata must be an object.");if(!II.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof II.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof II.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var Fs;!function(II){II[II.FrameCount=1]="FrameCount",II[II.FileSize=2]="FileSize",II[II.Toc=4]="Toc"}(Fs||(Fs={}));class is{constructor(II,RI,sI,WI,QI){this.bytes=II,this.view=RI,this.offset=sI,this.start=WI,this.end=QI,this.bufferPos=WI-sI}static tempFromBytes(II){return new is(II,YI(II),0,0,II.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(II){this.bufferPos=II-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(II){this.bufferPos+=II}slice(II){let RI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-II;if(II<this.start||II+RI>this.end)throw new RangeError("Slicing outside of original slice.");return new is(this.bytes,this.view,this.offset,II,II+RI)}}const ms=(II,RI)=>{if(II.filePos<II.start||II.filePos+RI>II.end)throw new RangeError(`Tried reading [${II.filePos}, ${II.filePos+RI}), but slice is [${II.start}, ${II.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Vs=(II,RI)=>{ms(II,RI);const sI=II.bytes.subarray(II.bufferPos,II.bufferPos+RI);return II.bufferPos+=RI,sI};var Ds,Bs;!function(II){II[II.Unsynchronisation=128]="Unsynchronisation",II[II.ExtendedHeader=64]="ExtendedHeader",II[II.ExperimentalIndicator=32]="ExperimentalIndicator",II[II.Footer=16]="Footer"}(Ds||(Ds={})),function(II){II[II.ISO_8859_1=0]="ISO_8859_1",II[II.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",II[II.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",II[II.UTF_8=3]="UTF_8"}(Bs||(Bs={}));class ts{constructor(II){this.mutex=new yI,this.trackTimestampInfo=new WeakMap,this.output=II}onTrackClose(II){}validateTimestamp(II,RI,sI){let WI=this.trackTimestampInfo.get(II);if(WI){if(sI&&(WI.maxTimestampBeforeLastKeyPacket=WI.maxTimestamp),null!==WI.maxTimestampBeforeLastKeyPacket&&RI<WI.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${RI}s, but largest timestamp is ${WI.maxTimestampBeforeLastKeyPacket}s.`);WI.maxTimestamp=Math.max(WI.maxTimestamp,RI)}else{if(!sI)throw new Error("First packet must be a key packet.");WI={maxTimestamp:RI,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(II,WI)}}}const fs=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const Ys=II=>{const RI=Math.floor(II/36e5),sI=Math.floor(II%36e5/6e4),WI=Math.floor(II%6e4/1e3),QI=II%1e3;return RI.toString().padStart(2,"0")+":"+sI.toString().padStart(2,"0")+":"+WI.toString().padStart(2,"0")+"."+QI.toString().padStart(3,"0")};class Us{constructor(II){this.writer=II,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(II){this.helperView.setUint32(0,II,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(II){this.helperView.setUint32(0,Math.floor(II/2**32),!1),this.helperView.setUint32(4,II,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(II){for(let RI=0;RI<II.length;RI++)this.helperView.setUint8(RI%8,II.charCodeAt(RI)),RI%8===7&&this.writer.write(this.helper);II.length%8!==0&&this.writer.write(this.helper.subarray(0,II.length%8))}writeBox(II){if(this.offsets.set(II,this.writer.getPos()),II.contents&&!II.children)this.writeBoxHeader(II,II.size??II.contents.byteLength+8),this.writer.write(II.contents);else{const RI=this.writer.getPos();if(this.writeBoxHeader(II,0),II.contents&&this.writer.write(II.contents),II.children)for(const QI of II.children)QI&&this.writeBox(QI);const sI=this.writer.getPos(),WI=II.size??sI-RI;this.writer.seek(RI),this.writeBoxHeader(II,WI),this.writer.seek(sI)}}writeBoxHeader(II,RI){this.writeU32(II.largeSize?1:RI),this.writeAscii(II.type),II.largeSize&&this.writeU64(RI)}measureBoxHeader(II){return 8+(II.largeSize?8:0)}patchBox(II){const RI=this.offsets.get(II);ZI(void 0!==RI);const sI=this.writer.getPos();this.writer.seek(RI),this.writeBox(II),this.writer.seek(sI)}measureBox(II){if(II.contents&&!II.children){return this.measureBoxHeader(II)+II.contents.byteLength}{let RI=this.measureBoxHeader(II);if(II.contents&&(RI+=II.contents.byteLength),II.children)for(const sI of II.children)sI&&(RI+=this.measureBox(sI));return RI}}}const Gs=new Uint8Array(8),us=new DataView(Gs.buffer),Ns=II=>[(II%256+256)%256],as=II=>(us.setUint16(0,II,!1),[Gs[0],Gs[1]]),os=II=>(us.setInt16(0,II,!1),[Gs[0],Gs[1]]),Ps=II=>(us.setUint32(0,II,!1),[Gs[1],Gs[2],Gs[3]]),ys=II=>(us.setUint32(0,II,!1),[Gs[0],Gs[1],Gs[2],Gs[3]]),hs=II=>(us.setInt32(0,II,!1),[Gs[0],Gs[1],Gs[2],Gs[3]]),IW=II=>(us.setUint32(0,Math.floor(II/2**32),!1),us.setUint32(4,II,!1),[Gs[0],Gs[1],Gs[2],Gs[3],Gs[4],Gs[5],Gs[6],Gs[7]]),RW=II=>(us.setInt32(0,Math.floor(II/2**32),!1),us.setUint32(4,II,!1),[Gs[0],Gs[1],Gs[2],Gs[3],Gs[4],Gs[5],Gs[6],Gs[7]]),sW=II=>(us.setInt16(0,256*II,!1),[Gs[0],Gs[1]]),WW=II=>(us.setInt32(0,65536*II,!1),[Gs[0],Gs[1],Gs[2],Gs[3]]),QW=II=>(us.setInt32(0,2**30*II,!1),[Gs[0],Gs[1],Gs[2],Gs[3]]),TW=(II,RI)=>{const sI=[];let WI=II;do{let II=127&WI;WI>>=7,sI.length>0&&(II|=128),sI.push(II),void 0!==RI&&RI--}while(WI>0||RI);return sI.reverse()},eW=function(II){let RI=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const sI=Array(II.length).fill(null).map(((RI,sI)=>II.charCodeAt(sI)));return RI&&sI.push(0),sI},gW=II=>[WW(II[0]),WW(II[1]),QW(II[2]),WW(II[3]),WW(II[4]),QW(II[5]),WW(II[6]),WW(II[7]),QW(II[8])],MW=(II,RI,sI)=>({type:II,contents:RI&&new Uint8Array(RI.flat(10)),children:sI}),OW=(II,RI,sI,WI,QI)=>MW(II,[Ns(RI),Ps(sI),WI??[]],QI),lW=()=>MW("styp",[eW("iso5"),ys(0),eW("iso5"),eW("iso6"),eW("mp41"),eW("cmfc"),eW("dash")]),AW=(II,RI)=>{const sI=Math.max(0,II.minWrittenTimestamp);let WI=Math.max(0,II.maxWrittenEndTimestamp-sI);return Number.isFinite(WI)||(WI=0),OW("sidx",1,0,[ys(1),ys(tQ),IW(YQ(sI,tQ)),IW(0),as(0),as(1),ys(2147483647&RI),ys(YQ(WI,tQ)),ys(0)])},cW=II=>({type:"mdat",largeSize:II}),zW=II=>MW("moov",void 0,[JW(II.creationTime,II.trackDatas),...II.trackDatas.map((RI=>qW(RI,II.creationTime))),II.isFragmented?sQ(II.trackDatas):null,XQ(II)]),JW=(II,RI)=>{const sI=Math.max(0,...RI.map((II=>Math.max(0,YQ(UQ(II),tQ)+YQ(II.startTimestampOffset??0,tQ))))),WI=Math.max(0,...RI.map((II=>II.track.id)))+1,QI=!DI(II)||!DI(sI),TI=QI?IW:ys;return OW("mvhd",+QI,0,[TI(II),TI(II),ys(tQ),TI(sI),WW(1),sW(1),Array(10).fill(0),gW(CI),Array(24).fill(0),ys(WI)])},qW=(II,RI)=>{const sI=fQ(II),WI=null!==II.startTimestampOffset&&0!==II.startTimestampOffset;return MW("trak",void 0,[XW(II,RI),WI?wW(II):null,EW(II,RI),void 0!==sI.name?MW("udta",void 0,[MW("name",[...GI.encode(sI.name)])]):null])},XW=(II,RI)=>{const sI=Math.max(0,YQ(UQ(II),tQ)+YQ(II.startTimestampOffset??0,tQ)),WI=!DI(RI)||!DI(sI),QI=WI?IW:ys;let TI;if("video"===II.type&&II.track.metadata.transformationMatrix)TI=II.track.metadata.transformationMatrix;else if("video"===II.type){const{rotation:RI,flip:sI}=II.track.metadata;TI=((II,RI,sI)=>{const[WI,QI,,TI,eI]=II,gI=Math.abs(WI)*RI+Math.abs(TI)*sI,MI=Math.abs(QI)*RI+Math.abs(eI)*sI;return mI(mI(iI(-RI/2,-sI/2),II),iI(gI/2,MI/2))})(mI(FI(RI??0),[sI?-1:1,0,0,0,1,0,0,0,1]),II.info.width,II.info.height)}else TI=CI;let eI=2;!1!==II.track.metadata.disposition?.default&&(eI|=1);const gI="video"===II.type?0:"audio"===II.type?1:"subtitle"===II.type?2:IR(II);return OW("tkhd",+WI,eI,[QI(RI),QI(RI),ys(II.track.id),ys(0),QI(sI),Array(8).fill(0),as(0),as(gI),sW("audio"===II.type?1:0),as(0),gW(TI),WW("video"===II.type?II.info.width:0),WW("video"===II.type?II.info.height:0)])},wW=II=>{const RI=II.startTimestampOffset;if(ZI(null!==RI),RI>0){const sI=YQ(RI,tQ),WI=YQ(UQ(II),tQ),QI=!DI(sI)||!DI(WI),TI=QI?IW:ys,eI=QI?RW:hs;return MW("edts",void 0,[OW("elst",QI?1:0,0,[ys(2),TI(sI),eI(-1),WW(1),TI(WI),eI(0),WW(1)])])}{const WI=YQ(-RI,II.timescale),QI=Math.max(0,YQ(UQ(II),tQ)+YQ(RI,tQ)),TI=!((sI=WI)>=-(2**31)&&sI<2**31)||!DI(QI),eI=TI?IW:ys,gI=TI?RW:hs;return MW("edts",void 0,[OW("elst",TI?1:0,0,[ys(1),eI(QI),gI(WI),WW(1)])])}var sI},EW=(II,RI)=>MW("mdia",void 0,[kW(II,RI),SW(!0,bW[II.type],xW[II.type]),HW(II)]),kW=(II,RI)=>{const sI=YQ(UQ(II),II.timescale),WI=!DI(RI)||!DI(sI),QI=WI?IW:ys;return OW("mdhd",+WI,0,[QI(RI),QI(RI),ys(II.timescale),QI(sI),as(nQ(II.track.metadata.languageCode??sR)),as(0)])},bW={video:"vide",audio:"soun",subtitle:"text"},xW={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},SW=function(II,RI,sI){let WI=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return OW("hdlr",0,0,[II?eW("mhlr"):ys(0),eW(RI),eW(WI),ys(0),ys(0),eW(sI,!0)])},HW=II=>MW("minf",void 0,[pW[II.type](),vW(),dW(II)]),pW={video:()=>OW("vmhd",0,1,[as(0),as(0),as(0),as(0)]),audio:()=>OW("smhd",0,0,[as(0),as(0)]),subtitle:()=>OW("nmhd",0,0)},vW=()=>MW("dinf",void 0,[KW()]),KW=()=>OW("dref",0,0,[ys(1)],[rW()]),rW=()=>OW("url ",0,1),dW=II=>{const RI=II.compositionTimeOffsetTable.length>1||II.compositionTimeOffsetTable.some((II=>0!==II.sampleCompositionTimeOffset));return MW("stbl",void 0,[jW(II),aW(II),RI?IQ(II):null,RI?RQ(II):null,PW(II),yW(II),hW(II),oW(II)])},jW=II=>{let RI;if("video"===II.type)RI=nW(pQ(II.track.source._codec,II.info.decoderConfig.codec),II);else if("audio"===II.type){const sI=KQ(II.track.source._codec,II.info.decoderConfig.codec,II.muxer.isQuickTime);ZI(sI),RI=iW(sI,II)}else"subtitle"===II.type&&(RI=NW(dQ[II.track.source._codec],II));return ZI(RI),OW("stsd",0,0,[ys(1)],[RI])},nW=(II,RI)=>MW(II,[Array(6).fill(0),as(1),as(0),as(0),Array(12).fill(0),as(RI.info.width),as(RI.info.height),ys(4718592),ys(4718592),ys(0),as(1),Ns(18),eW(rR),Array(13).fill(0),as(RI.info.hasAlphaChannel?32:24),os(65535)],[vQ[RI.track.source._codec]?.(RI)??null,LW(RI),oI(RI.info.decoderConfig.colorSpace)?null:CW(RI),ZW(RI)]),ZW=II=>0===II.avgBitrate&&0===II.maxBitrate?null:MW("btrt",[ys(0),ys(II.maxBitrate),ys(II.avgBitrate)]),LW=II=>II.info.pixelAspectRatio.num===II.info.pixelAspectRatio.den?null:MW("pasp",[ys(II.info.pixelAspectRatio.num),ys(II.info.pixelAspectRatio.den)]),CW=II=>{const RI=II.info.decoderConfig.colorSpace;return MW("colr",[eW(II.muxer.isQuickTime?"nclc":"nclx"),as(null!=RI?.primaries?uI[RI.primaries]:2),as(null!=RI?.transfer?NI[RI.transfer]:2),as(null!=RI?.matrix?aI[RI.matrix]:2),II.muxer.isQuickTime?[]:Ns((RI?.fullRange?1:0)<<7)])},FW=II=>{if(!II.info.decoderConfig)return null;const RI=II.info.decoderConfig,sI=RI.codec.split("."),WI=Number(sI[1]),QI=Number(sI[2]),TI=(Number(sI[3])<<4)+((sI[4]?Number(sI[4]):1)<<1)+(sI[8]?Number(sI[8]):Number(RI.colorSpace?.fullRange??0)),eI=sI[5]?Number(sI[5]):RI.colorSpace?.primaries?uI[RI.colorSpace.primaries]:1,gI=sI[6]?Number(sI[6]):RI.colorSpace?.transfer?NI[RI.colorSpace.transfer]:1,MI=sI[7]?Number(sI[7]):RI.colorSpace?.matrix?aI[RI.colorSpace.matrix]:1;return OW("vpcC",1,0,[Ns(WI),Ns(QI),Ns(TI),Ns(eI),Ns(gI),Ns(MI),as(0)])},iW=(II,RI)=>{let sI,WI=0,QI=16;const TI=cs.includes(RI.track.source._codec);if(TI){const II=RI.track.source._codec,{sampleSize:sI}=Ss(II);QI=8*sI,QI>16&&(WI=1)}if(RI.muxer.isQuickTime&&(WI=1),0===WI)sI=[Array(6).fill(0),as(1),as(WI),as(0),ys(0),as(RI.info.numberOfChannels),as(QI),as(0),as(0),as(RI.info.sampleRate<65536?RI.info.sampleRate:0),as(0)];else{const II=TI?0:-2;sI=[Array(6).fill(0),as(1),as(WI),as(0),ys(0),as(RI.info.numberOfChannels),as(Math.min(QI,16)),os(II),as(0),as(RI.info.sampleRate<65536?RI.info.sampleRate:0),as(0),TI?[ys(1),ys(QI/8),ys(RI.info.numberOfChannels*QI/8)]:[ys(0),ys(0),ys(0)],ys(2)]}return MW(II,sI,[rQ(RI.track.source._codec,RI.muxer.isQuickTime)?.(RI)??null,ZW(RI)])},mW=II=>{let RI;switch(II.track.source._codec){case"aac":RI=64;break;case"mp3":RI=107;break;case"vorbis":RI=221;break;default:throw new Error(`Unhandled audio codec: ${II.track.source._codec}`)}let sI=[...Ns(RI),...Ns(21),...Ps(0),...ys(II.maxBitrate),...ys(II.avgBitrate)];if(II.info.decoderConfig.description){const RI=fI(II.info.decoderConfig.description);sI=[...sI,...Ns(5),...TW(RI.byteLength),...RI]}return sI=[...as(1),...Ns(0),...Ns(4),...TW(sI.length),...sI,...Ns(6),...Ns(1),...Ns(2)],sI=[...Ns(3),...TW(sI.length),...sI],OW("esds",0,0,sI)},VW=II=>MW("wave",void 0,[DW(II),BW(II),MW("\\0\\0\\0\\0")]),DW=II=>MW("frma",[eW(KQ(II.track.source._codec,II.info.decoderConfig.codec,II.muxer.isQuickTime))]),BW=II=>{const{littleEndian:RI}=Ss(II.track.source._codec);return MW("enda",[as(+RI)])},tW=II=>{let RI=II.info.numberOfChannels,sI=3840,WI=II.info.sampleRate,QI=0,TI=0,eI=new Uint8Array(0);const gI=II.info.decoderConfig?.description;if(gI){ZI(gI.byteLength>=18);const II=fI(gI),MI=oR(II);RI=MI.outputChannelCount,sI=MI.preSkip,WI=MI.inputSampleRate,QI=MI.outputGain,TI=MI.channelMappingFamily,MI.channelMappingTable&&(eI=MI.channelMappingTable)}return MW("dOps",[Ns(0),Ns(RI),as(sI),ys(WI),os(QI),Ns(TI),...eI])},fW=II=>{const RI=II.info.decoderConfig?.description;ZI(RI);const sI=fI(RI);return OW("dfLa",0,0,[...sI.subarray(4)])},YW=II=>{const{littleEndian:RI,sampleSize:sI}=Ss(II.track.source._codec);return OW("pcmC",0,0,[Ns(+RI),Ns(8*sI)])},UW=II=>{ZI(II.info.primingPacket);const RI=(II=>{if(II.length<7)return null;if(11!==II[0]||119!==II[1])return null;const RI=new XR(II);RI.skipBits(16),RI.skipBits(16);const sI=RI.readBits(2);if(3===sI)return null;const WI=RI.readBits(6),QI=RI.readBits(5);if(QI>8)return null;const TI=RI.readBits(3),eI=RI.readBits(3);return 0!==(1&eI)&&1!==eI&&RI.skipBits(2),0!==(4&eI)&&RI.skipBits(2),2===eI&&RI.skipBits(2),{fscod:sI,bsid:QI,bsmod:TI,acmod:eI,lfeon:RI.readBits(1),bitRateCode:Math.floor(WI/2)}})(II.info.primingPacket.data);if(!RI)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const sI=new Uint8Array(3),WI=new XR(sI);return WI.writeBits(2,RI.fscod),WI.writeBits(5,RI.bsid),WI.writeBits(3,RI.bsmod),WI.writeBits(3,RI.acmod),WI.writeBits(1,RI.lfeon),WI.writeBits(5,RI.bitRateCode),WI.writeBits(5,0),MW("dac3",[...sI])},GW=II=>{ZI(II.info.primingPacket);const RI=(II=>{if(II.length<6)return null;if(11!==II[0]||119!==II[1])return null;const RI=new XR(II);RI.skipBits(16);const sI=RI.readBits(2);if(RI.skipBits(3),0!==sI&&2!==sI)return null;const WI=RI.readBits(11),QI=RI.readBits(2);let TI,eI=0;3===QI?(eI=RI.readBits(2),TI=3):TI=RI.readBits(2);const gI=RI.readBits(3),MI=RI.readBits(1),OI=RI.readBits(5);if(OI<11||OI>16)return null;const lI=yR[TI];let AI;return AI=QI<3?vR[QI]/1e3:KR[eI]/1e3,{dataRate:Math.round((WI+1)*AI/(16*lI)),substreams:[{fscod:QI,fscod2:eI,bsid:OI,bsmod:0,acmod:gI,lfeon:MI,numDepSub:0,chanLoc:0}]}})(II.info.primingPacket.data);if(!RI)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let sI=16;for(const eI of RI.substreams)sI+=23,eI.numDepSub>0?sI+=9:sI+=1;const WI=Math.ceil(sI/8),QI=new Uint8Array(WI),TI=new XR(QI);TI.writeBits(13,RI.dataRate),TI.writeBits(3,RI.substreams.length-1);for(const eI of RI.substreams)TI.writeBits(2,eI.fscod),TI.writeBits(5,eI.bsid),TI.writeBits(1,0),TI.writeBits(1,0),TI.writeBits(3,eI.bsmod),TI.writeBits(3,eI.acmod),TI.writeBits(1,eI.lfeon),TI.writeBits(3,0),TI.writeBits(4,eI.numDepSub),eI.numDepSub>0?TI.writeBits(9,eI.chanLoc):TI.writeBits(1,0);return MW("dec3",[...QI])},uW=II=>{ZI(II.info.primingPacket);const RI=gs(II.info.primingPacket.data);if(!RI)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return MW("ddts",[...ls(RI)])},NW=(II,RI)=>MW(II,[Array(6).fill(0),as(1)],[jQ[RI.track.source._codec](RI),ZW(RI)]),aW=II=>OW("stts",0,0,[ys(II.timeToSampleTable.length),II.timeToSampleTable.map((II=>[ys(II.sampleCount),ys(II.sampleDelta)]))]),oW=II=>{if(II.samples.every((II=>"key"===II.type)))return null;const RI=[...II.samples.entries()].filter((II=>{let[,RI]=II;return"key"===RI.type}));return OW("stss",0,0,[ys(RI.length),RI.map((II=>{let[RI]=II;return ys(RI+1)}))])},PW=II=>OW("stsc",0,0,[ys(II.compactlyCodedChunkTable.length),II.compactlyCodedChunkTable.map((II=>[ys(II.firstChunk),ys(II.samplesPerChunk),ys(1)]))]),yW=II=>{if("audio"===II.type&&II.info.requiresPcmTransformation){const{sampleSize:RI}=Ss(II.track.source._codec);return OW("stsz",0,0,[ys(RI*II.info.numberOfChannels),ys(II.samples.reduce(((RI,sI)=>RI+YQ(sI.duration,II.timescale)),0))])}return OW("stsz",0,0,[ys(0),ys(II.samples.length),II.samples.map((II=>ys(II.size)))])},hW=II=>II.finalizedChunks.length>0&&VI(II.finalizedChunks).offset>=2**32?OW("co64",0,0,[ys(II.finalizedChunks.length),II.finalizedChunks.map((II=>IW(II.offset)))]):OW("stco",0,0,[ys(II.finalizedChunks.length),II.finalizedChunks.map((II=>ys(II.offset)))]),IQ=II=>OW("ctts",1,0,[ys(II.compositionTimeOffsetTable.length),II.compositionTimeOffsetTable.map((II=>[ys(II.sampleCount),hs(II.sampleCompositionTimeOffset)]))]),RQ=II=>{let RI=1/0,sI=-1/0,WI=1/0,QI=-1/0;ZI(II.compositionTimeOffsetTable.length>0),ZI(II.samples.length>0);for(let eI=0;eI<II.compositionTimeOffsetTable.length;eI++){const WI=II.compositionTimeOffsetTable[eI];RI=Math.min(RI,WI.sampleCompositionTimeOffset),sI=Math.max(sI,WI.sampleCompositionTimeOffset)}for(let eI=0;eI<II.samples.length;eI++){const RI=II.samples[eI];WI=Math.min(WI,YQ(RI.timestamp,II.timescale)),QI=Math.max(QI,YQ(RI.timestamp+RI.duration,II.timescale))}const TI=Math.max(-RI,0);return QI>=2**31?null:OW("cslg",0,0,[hs(TI),hs(RI),hs(sI),hs(WI),hs(QI)])},sQ=II=>MW("mvex",void 0,II.map(WQ)),WQ=II=>OW("trex",0,0,[ys(II.track.id),ys(1),ys(0),ys(0),ys(0)]),QQ=(II,RI)=>MW("moof",void 0,[TQ(II),...RI.map(gQ)]),TQ=II=>OW("mfhd",0,0,[ys(II)]),eQ=II=>{let RI=0,sI=0;const WI="delta"===II.type;return sI|=+WI,RI|=WI?1:2,RI<<24|sI<<16},gQ=II=>MW("traf",void 0,[MQ(II),OQ(II),lQ(II)]),MQ=II=>{ZI(II.currentChunk);let RI=0;RI|=8,RI|=16,RI|=32,RI|=131072;const sI=II.currentChunk.samples[1]??II.currentChunk.samples[0],WI={duration:sI.timescaleUnitsToNextSample,size:sI.size,flags:eQ(sI)};return OW("tfhd",0,131128,[ys(II.track.id),ys(WI.duration),ys(WI.size),ys(WI.flags)])},OQ=II=>(ZI(II.currentChunk),OW("tfdt",1,0,[IW(YQ(II.currentChunk.startTimestamp,II.timescale))])),lQ=II=>{ZI(II.currentChunk);const RI=II.currentChunk.samples.map((II=>II.timescaleUnitsToNextSample)),sI=II.currentChunk.samples.map((II=>II.size)),WI=II.currentChunk.samples.map(eQ),QI=II.currentChunk.samples.map((RI=>YQ(RI.timestamp-RI.decodeTimestamp,II.timescale))),TI=new Set(RI),eI=new Set(sI),gI=new Set(WI),MI=new Set(QI),OI=2===gI.size&&WI[0]!==WI[1],lI=TI.size>1,AI=eI.size>1,cI=!OI&&gI.size>1,zI=MI.size>1||[...MI].some((II=>0!==II));let JI=0;return JI|=1,JI|=4*+OI,JI|=256*+lI,JI|=512*+AI,JI|=1024*+cI,JI|=2048*+zI,OW("trun",1,JI,[ys(II.currentChunk.samples.length),ys(II.currentChunk.offset-II.currentChunk.moofOffset||0),OI?ys(WI[0]):[],II.currentChunk.samples.map(((II,TI)=>[lI?ys(RI[TI]):[],AI?ys(sI[TI]):[],cI?ys(WI[TI]):[],zI?hs(QI[TI]):[]]))])},AQ=II=>OW("tfra",1,0,[ys(II.track.id),ys(63),ys(II.finalizedChunks.length),II.finalizedChunks.map((RI=>[IW(YQ(RI.samples[0].timestamp,II.timescale)),IW(RI.moofOffset),ys(RI.trafIndex+1),ys(1),ys(1)]))]),cQ=()=>OW("mfro",0,0,[ys(0)]),zQ=()=>MW("vtte"),JQ=(II,RI,sI,WI,QI)=>MW("vttc",void 0,[null!==QI?MW("vsid",[hs(QI)]):null,null!==sI?MW("iden",[...GI.encode(sI)]):null,null!==RI?MW("ctim",[...GI.encode(Ys(RI))]):null,null!==WI?MW("sttg",[...GI.encode(WI)]):null,MW("payl",[...GI.encode(II)])]),qQ=II=>MW("vtta",[...GI.encode(II)]),XQ=II=>{const RI=[],sI=II.format._options.metadataFormat??"auto",WI=II.output._metadataTags;if("mdir"===sI||"auto"===sI&&!II.isQuickTime){const II=xQ(WI);II&&RI.push(II)}else if("mdta"===sI){const II=SQ(WI);II&&RI.push(II)}else("udta"===sI||"auto"===sI&&II.isQuickTime)&&wQ(RI,II.output._metadataTags);return 0===RI.length?null:MW("udta",void 0,RI)},wQ=(II,RI)=>{for(const{key:sI,value:WI}of MR(RI))switch(sI){case"title":II.push(EQ("\\xa9nam",WI));break;case"description":II.push(EQ("\\xa9des",WI));break;case"artist":II.push(EQ("\\xa9ART",WI));break;case"album":II.push(EQ("\\xa9alb",WI));break;case"albumArtist":II.push(EQ("albr",WI));break;case"genre":II.push(EQ("\\xa9gen",WI));break;case"date":II.push(EQ("\\xa9day",WI.toISOString().slice(0,10)));break;case"comment":II.push(EQ("\\xa9cmt",WI));break;case"lyrics":II.push(EQ("\\xa9lyr",WI));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:IR(sI)}if(RI.raw)for(const sI in RI.raw){const WI=RI.raw[sI];null==WI||4!==sI.length||II.some((II=>II.type===sI))||("string"===typeof WI?II.push(EQ(sI,WI)):WI instanceof Uint8Array&&II.push(MW(sI,Array.from(WI))))}},EQ=(II,RI)=>{const sI=GI.encode(RI);return MW(II,[as(sI.length),as(nQ("und")),Array.from(sI)])},kQ={"image/jpeg":13,"image/png":14,"image/bmp":27},bQ=(II,RI)=>{const sI=[];for(const{key:WI,value:QI}of MR(II))switch(WI){case"title":sI.push({key:RI?"title":"\\xa9nam",value:HQ(QI)});break;case"description":sI.push({key:RI?"description":"\\xa9des",value:HQ(QI)});break;case"artist":sI.push({key:RI?"artist":"\\xa9ART",value:HQ(QI)});break;case"album":sI.push({key:RI?"album":"\\xa9alb",value:HQ(QI)});break;case"albumArtist":sI.push({key:RI?"album_artist":"aART",value:HQ(QI)});break;case"comment":sI.push({key:RI?"comment":"\\xa9cmt",value:HQ(QI)});break;case"genre":sI.push({key:RI?"genre":"\\xa9gen",value:HQ(QI)});break;case"beatsPerMinute":RI||sI.push({key:"tmpo",value:MW("data",[ys(21),ys(0),as(QI)])});break;case"lyrics":sI.push({key:RI?"lyrics":"\\xa9lyr",value:HQ(QI)});break;case"date":sI.push({key:RI?"date":"\\xa9day",value:HQ(QI.toISOString().slice(0,10))});break;case"images":for(const II of QI)"coverFront"===II.kind&&sI.push({key:"covr",value:MW("data",[ys(kQ[II.mimeType]??0),ys(0),Array.from(II.data)])});break;case"trackNumber":if(RI){const RI=void 0!==II.tracksTotal?`${QI}/${II.tracksTotal}`:QI.toString();sI.push({key:"track",value:HQ(RI)})}else sI.push({key:"trkn",value:MW("data",[ys(0),ys(0),as(0),as(QI),as(II.tracksTotal??0),as(0)])});break;case"discNumber":RI||sI.push({key:"disc",value:MW("data",[ys(0),ys(0),as(0),as(QI),as(II.discsTotal??0),as(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:IR(WI)}if(II.raw)for(const WI in II.raw){const QI=II.raw[WI];null==QI||!RI&&4!==WI.length||sI.some((II=>II.key===WI))||("string"===typeof QI?sI.push({key:WI,value:HQ(QI)}):QI instanceof Uint8Array?sI.push({key:WI,value:MW("data",[ys(0),ys(0),Array.from(QI)])}):QI instanceof JR&&sI.push({key:WI,value:MW("data",[ys(kQ[QI.mimeType]??0),ys(0),Array.from(QI.data)])}))}return sI},xQ=II=>{const RI=bQ(II,!1);return 0===RI.length?null:OW("meta",0,0,void 0,[SW(!1,"mdir","","appl"),MW("ilst",void 0,RI.map((II=>MW(II.key,void 0,[II.value]))))])},SQ=II=>{const RI=bQ(II,!0);return 0===RI.length?null:MW("meta",void 0,[SW(!1,"mdta",""),OW("keys",0,0,[ys(RI.length)],RI.map((II=>MW("mdta",[...GI.encode(II.key)])))),MW("ilst",void 0,RI.map(((II,RI)=>{const sI=String.fromCharCode(...ys(RI+1));return MW(sI,void 0,[II.value])})))])},HQ=II=>MW("data",[ys(1),ys(0),...GI.encode(II)]),pQ=(II,RI)=>{switch(II){case"avc":return RI.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return RI}},vQ={avc:II=>II.info.decoderConfig&&MW("avcC",[...fI(II.info.decoderConfig.description)]),hevc:II=>II.info.decoderConfig&&MW("hvcC",[...fI(II.info.decoderConfig.description)]),vp8:FW,vp9:FW,av1:II=>MW("av1C",bs(II.info.decoderConfig.codec)),prores:null},KQ=(II,RI,sI)=>{switch(II){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return RI}if(sI)switch(II){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(II){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},rQ=(II,RI)=>{switch(II){case"aac":case"mp3":case"vorbis":return mW;case"opus":return tW;case"flac":return fW;case"ac3":return UW;case"eac3":return GW;case"dts":return uW}if(RI)switch(II){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return VW}else switch(II){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return YW}return null},dQ={webvtt:"wvtt"},jQ={webvtt:II=>MW("vttC",[...GI.encode(II.info.config.description)])},nQ=II=>{ZI(3===II.length);let RI=0;for(let sI=0;sI<3;sI++)RI<<=5,RI+=II.charCodeAt(sI)-96;return RI};class ZQ{constructor(II,RI){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,II._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=II,II._setMonotonicity(RI),II._writerAcquired=!0}start(){ZI(!this.started),this.target._start(),this.started=!0}write(II){ZI(this.started&&!this.finalized),this.maybeTrackWrites(II),this.target._write(II,this.pos),this.pos+=II.byteLength}seek(II){this.pos=II}getPos(){return this.pos}async flush(){return ZI(this.started&&!this.finalized),this.target._flush()}async finalize(){ZI(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(II){if(!this.trackedWrites)return;let RI=this.getPos();if(RI<this.trackedStart){if(RI+II.byteLength<=this.trackedStart)return;II=II.subarray(this.trackedStart-RI),RI=0}const sI=RI+II.byteLength-this.trackedStart;let WI=this.trackedWrites.byteLength;for(;WI<sI;)WI*=2;if(WI!==this.trackedWrites.byteLength){const II=new Uint8Array(WI);II.set(this.trackedWrites,0),this.trackedWrites=II}this.trackedWrites.set(II,RI-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,RI+II.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const II={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,II}}sI(12);class LQ extends cR{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(II){!1!==this._monotonicity&&(this._monotonicity=II)}_dispatchWrite(II,RI){this.onwrite?.(II,RI),this._emit("write",{start:II,end:RI})}slice(II){if(!Number.isInteger(II)||II<0)throw new TypeError("offset must be a non-negative integer.");return new VQ(this,II)}}const CQ=65536,FQ=2**32;class iQ extends LQ{constructor(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!II||"object"!==typeof II)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==II.onFinalize&&"function"!==typeof II.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=II,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(CQ,{maxByteLength:FQ})}catch{this._buffer=new ArrayBuffer(CQ),this._supportsResize=!1}else this._buffer=new ArrayBuffer(CQ);this._bytes=new Uint8Array(this._buffer)}_ensureSize(II){let RI=this._buffer.byteLength;for(;RI<II;)RI*=2;if(RI!==this._buffer.byteLength){if(RI>FQ)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(RI);else{const II=new ArrayBuffer(RI),sI=new Uint8Array(II);sI.set(this._bytes,0),this._buffer=II,this._bytes=sI}}}_start(){}_write(II,RI){this._ensureSize(RI+II.byteLength),this._bytes.set(II,RI),this._maxPos=Math.max(this._maxPos,RI+II.byteLength),this._dispatchWrite(RI,RI+II.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(II,RI){return this._bytes.slice(II,RI)}}class mQ extends LQ{_start(){}_write(II,RI){this._dispatchWrite(RI,RI+II.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class VQ extends LQ{constructor(II,RI){super(),this._baseTarget=II,this._offset=RI}_start(){}_write(II,RI){this._baseTarget._write(II,this._offset+RI),this._dispatchWrite(RI,RI+II.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(II){super._setMonotonicity(II),this._baseTarget._setMonotonicity(II)}}class DQ{constructor(II,RI){if(this.rootPath=II,this.getTarget=RI,"string"!==typeof II)throw new TypeError("rootPath must be a string.");if("function"!==typeof RI)throw new TypeError("getTarget must be a function.")}}const BQ=II=>{const RI=II.filePos,sI=Vs(II,9),WI=new XR(sI);if(4095!==WI.readBits(12))return null;WI.skipBits(1);if(0!==WI.readBits(2))return null;const QI=WI.readBits(1),TI=WI.readBits(2)+1,eI=WI.readBits(4);if(15===eI)return null;WI.skipBits(1);const gI=WI.readBits(3);if(0===gI)throw new Error("ADTS frames with channel configuration 0 are not supported.");WI.skipBits(1),WI.skipBits(1),WI.skipBits(1),WI.skipBits(1);const MI=WI.readBits(13);WI.skipBits(11);const OI=WI.readBits(2)+1;if(1!==OI)throw new Error("ADTS frames with more than one AAC frame are not supported.");let lI=null;return 1===QI?II.filePos-=2:lI=WI.readBits(16),{objectType:TI,samplingFrequencyIndex:eI,channelConfiguration:gI,frameLength:MI,numberOfAacFrames:OI,crcCheck:lI,startPos:RI}},tQ=57600,fQ=II=>{const RI={},sI=II.track;return void 0!==sI.metadata.name&&(RI.name=sI.metadata.name),RI},YQ=function(II,RI){const sI=II*RI;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(sI):sI},UQ=II=>{if(0===II.samples.length)return 0;let RI=1/0,sI=-1/0;for(let WI=0;WI<II.samples.length;WI++){const QI=II.samples[WI];QI.timestamp<RI&&(RI=QI.timestamp),QI.timestamp+QI.duration>sI&&(sI=QI.timestamp+QI.duration)}return RI===1/0?0:sI-RI};class GQ extends ts{constructor(II,RI){super(II),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new iQ,this.auxWriter=new ZQ(this.auxTarget,!1),this.auxBoxWriter=new Us(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=hI(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=RI,this.formatOptions={...RI._options},this.isQuickTime=RI instanceof qT,this.isCmaf=RI instanceof JT,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(RI instanceof JT?1/0:1),this.auxWriter.start()}async start(){const II=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((II=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:II instanceof iQ)),this.boxWriter=new Us(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof iQ&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const II=await this.output._getInitTarget(),RI=new ZQ(II,!0);RI.start(),this.initWriter=RI,this.initBoxWriter=new Us(RI)}const RI=this.output.tracks.some((II=>II.isVideoTrack()&&"avc"===II.source._codec));{const II=this.initBoxWriter??this.boxWriter;if(ZI(II),this.formatOptions.onFtyp&&II.writer.startTrackingWrites(),II.writeBox((II=>{const RI=512;return II.isQuickTime?MW("ftyp",[eW("qt  "),ys(RI),eW("qt  ")]):II.fragmented?II.cmaf?MW("ftyp",[eW("iso5"),ys(RI),eW("iso5"),eW("iso6"),eW("mp41"),eW("cmfc"),eW("dash")]):MW("ftyp",[eW("iso5"),ys(RI),eW("iso5"),eW("iso6"),eW("mp41")]):MW("ftyp",[eW("isom"),ys(RI),eW("isom"),II.holdsAvc?eW("avc1"):[],eW("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:RI,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:RI,start:sI}=II.writer.stopTrackingWrites();this.formatOptions.onFtyp(RI,sI)}this.ftypSize=II.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const sI of this.output.tracks)if(void 0===sI.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(ZI(this.writer),ZI(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=cW(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const sI of this.output.tracks)sI.isVideoTrack()&&sI.metadata.decoderConfig?this.getVideoTrackData(sI,sI.metadata.primingPacket??null,{decoderConfig:sI.metadata.decoderConfig}):sI.isAudioTrack()&&sI.metadata.decoderConfig&&this.getAudioTrackData(sI,sI.metadata.primingPacket??null,{decoderConfig:sI.metadata.decoderConfig});II()}allTracksAreKnown(){for(const II of this.output.tracks)if(!II.source._closed&&!this.trackDatas.some((RI=>RI.track===II)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const II=this.trackDatas.map((II=>{if("video"===II.type)return II.info.decoderConfig.codec;if("audio"===II.type)return II.info.decoderConfig.codec;return{webvtt:"wvtt"}[II.track.source._codec]}));return(II=>{let RI=(II.hasVideo?"video/":II.hasAudio?"audio/":"application/")+(II.isQuickTime?"quicktime":"mp4");II.codecStrings.length>0&&(RI+=`; codecs="${[...new Set(II.codecStrings)].join(", ")}"`);return RI})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((II=>"video"===II.type)),hasAudio:this.trackDatas.some((II=>"audio"===II.type)),codecStrings:II})}getVideoTrackData(II,RI,sI){const WI=this.trackDatas.find((RI=>RI.track===II));if(WI)return WI;ns(sI,II.source._codec),ZI(sI),ZI(sI.decoderConfig);const QI={...sI.decoderConfig};ZI(void 0!==QI.codedWidth),ZI(void 0!==QI.codedHeight);let TI=!1;if("avc"!==II.source._codec||QI.description){if("hevc"===II.source._codec&&!QI.description){if(!RI)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const II=BR(RI.data);if(!II)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");QI.description=(II=>{const RI=[];RI.push(II.configurationVersion),RI.push((3&II.generalProfileSpace)<<6|(1&II.generalTierFlag)<<5|31&II.generalProfileIdc),RI.push(II.generalProfileCompatibilityFlags>>>24&255),RI.push(II.generalProfileCompatibilityFlags>>>16&255),RI.push(II.generalProfileCompatibilityFlags>>>8&255),RI.push(255&II.generalProfileCompatibilityFlags),RI.push(...II.generalConstraintIndicatorFlags),RI.push(255&II.generalLevelIdc),RI.push(240|II.minSpatialSegmentationIdc>>8&15),RI.push(255&II.minSpatialSegmentationIdc),RI.push(252|3&II.parallelismType),RI.push(252|3&II.chromaFormatIdc),RI.push(248|7&II.bitDepthLumaMinus8),RI.push(248|7&II.bitDepthChromaMinus8),RI.push(II.avgFrameRate>>8&255),RI.push(255&II.avgFrameRate),RI.push((3&II.constantFrameRate)<<6|(7&II.numTemporalLayers)<<3|(1&II.temporalIdNested)<<2|3&II.lengthSizeMinusOne),RI.push(255&II.arrays.length);for(const sI of II.arrays){RI.push((1&sI.arrayCompleteness)<<7|63&sI.nalUnitType),RI.push(sI.nalUnits.length>>8&255),RI.push(255&sI.nalUnits.length);for(const II of sI.nalUnits){RI.push(II.length>>8&255),RI.push(255&II.length);for(let sI=0;sI<II.length;sI++)RI.push(II[sI])}}return new Uint8Array(RI)})(II),TI=!0}}else{if(!RI)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const II=FR(RI.data);if(!II)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");QI.description=(II=>{const RI=[];RI.push(II.configurationVersion),RI.push(II.avcProfileIndication),RI.push(II.profileCompatibility),RI.push(II.avcLevelIndication),RI.push(252|3&II.lengthSizeMinusOne),RI.push(224|31&II.sequenceParameterSets.length);for(const sI of II.sequenceParameterSets){const II=sI.byteLength;RI.push(II>>8),RI.push(255&II);for(let WI=0;WI<II;WI++)RI.push(sI[WI])}RI.push(II.pictureParameterSets.length);for(const sI of II.pictureParameterSets){const II=sI.byteLength;RI.push(II>>8),RI.push(255&II);for(let WI=0;WI<II;WI++)RI.push(sI[WI])}if((100===II.avcProfileIndication||110===II.avcProfileIndication||122===II.avcProfileIndication||144===II.avcProfileIndication)&&null!==II.chromaFormat){ZI(null!==II.bitDepthLumaMinus8),ZI(null!==II.bitDepthChromaMinus8),ZI(null!==II.sequenceParameterSetExt),RI.push(252|3&II.chromaFormat),RI.push(248|7&II.bitDepthLumaMinus8),RI.push(248|7&II.bitDepthChromaMinus8),RI.push(II.sequenceParameterSetExt.length);for(const sI of II.sequenceParameterSetExt){const II=sI.byteLength;RI.push(II>>8),RI.push(255&II);for(let WI=0;WI<II;WI++)RI.push(sI[WI])}}return new Uint8Array(RI)})(II),TI=!0}const eI=((II,RI)=>{const sI=II<0?-1:1;let WI=0,QI=1,TI=1,eI=0,gI=II=Math.abs(II);for(;;){const II=Math.floor(gI),MI=II*TI+WI,OI=II*eI+QI;if(OI>RI)return{num:sI*TI,den:eI};if(WI=TI,QI=eI,TI=MI,eI=OI,gI=1/(gI-II),!isFinite(gI))break}return{num:sI*TI,den:eI}})(1/(II.metadata.frameRate??tQ),1e6).den,gI=QI.displayAspectWidth,MI=QI.displayAspectHeight,OI=void 0===gI||void 0===MI?{num:1,den:1}:lR({num:gI*QI.codedHeight,den:MI*QI.codedWidth}),lI="ap4h"===QI.codec||"ap4x"===QI.codec,AI={muxer:this,track:II,type:"video",info:{width:QI.codedWidth,height:QI.codedHeight,pixelAspectRatio:OI,decoderConfig:QI,requiresAnnexBTransformation:TI,hasAlphaChannel:lI},timescale:eI,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:II.source._nominalBitrate??II.metadata.averageBitrate??0,maxBitrate:II.source._nominalBitrate??II.metadata.bitrate??0};return this.trackDatas.push(AI),this.trackDatas.sort(((II,RI)=>II.track.id-RI.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),AI}getAudioTrackData(II,RI,sI){const WI=this.trackDatas.find((RI=>RI.track===II));if(WI)return WI;Ls(sI,II.source._codec),ZI(sI),ZI(sI.decoderConfig);const QI={...sI.decoderConfig};let TI=!1;if("aac"===II.source._codec&&!QI.description){if(!RI)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const II=BQ(is.tempFromBytes(RI.data));if(!II)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const sI=wR[II.samplingFrequencyIndex],WI=ER[II.channelConfiguration];if(void 0===sI||void 0===WI)throw new Error("Invalid ADTS frame header.");QI.description=kR({objectType:II.objectType,outputSampleRate:sI,outputNumberOfChannels:WI}),TI=!0}if(!RI){if("ac3"===II.source._codec||"eac3"===II.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===II.source._codec)throw new Error("DTS requires a priming packet.")}const eI={muxer:this,track:II,type:"audio",info:{numberOfChannels:sI.decoderConfig.numberOfChannels,sampleRate:sI.decoderConfig.sampleRate,decoderConfig:QI,requiresPcmTransformation:!this.isFragmented&&cs.includes(II.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:TI,primingPacket:RI},timescale:QI.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:II.source._nominalBitrate??II.metadata.averageBitrate??0,maxBitrate:II.source._nominalBitrate??II.metadata.bitrate??0};return this.trackDatas.push(eI),this.trackDatas.sort(((II,RI)=>II.track.id-RI.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),eI}getSubtitleTrackData(II,RI){const sI=this.trackDatas.find((RI=>RI.track===II));if(sI)return sI;Cs(RI),ZI(RI),ZI(RI.config);const WI={muxer:this,track:II,type:"subtitle",info:{config:RI.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:II.source._nominalBitrate??II.metadata.averageBitrate??0,maxBitrate:II.source._nominalBitrate??II.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(WI),this.trackDatas.sort(((II,RI)=>II.track.id-RI.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),WI}async addEncodedVideoPacket(II,RI,sI){const WI=await this.mutex.acquire();try{const WI=this.getVideoTrackData(II,RI,sI);let QI=RI.data;if(WI.info.requiresAnnexBTransformation){const II=[...nR(QI)].map((II=>QI.subarray(II.offset,II.offset+II.length)));if(0===II.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");QI=CR(II,4)}this.validateTimestamp(WI.track,RI.timestamp,"key"===RI.type);const TI=this.createSampleForTrack(WI,QI,RI.timestamp,RI.duration,RI.type);await this.registerSample(WI,TI)}finally{WI()}}async addEncodedAudioPacket(II,RI,sI){const WI=await this.mutex.acquire();try{const WI=this.getAudioTrackData(II,RI,sI);let QI=RI.data;if(WI.info.requiresAdtsStripping){const II=BQ(is.tempFromBytes(QI));if(!II)throw new Error("Expected ADTS frame, didn\'t get one.");const RI=null===II.crcCheck?7:9;QI=QI.subarray(RI)}this.validateTimestamp(WI.track,RI.timestamp,"key"===RI.type);let TI=RI.timestamp,eI=RI.duration;if(WI.info.requiresPcmTransformation){const II=Ss(WI.info.decoderConfig.codec).sampleSize*WI.info.numberOfChannels;if(eI=QI.byteLength/II/WI.info.sampleRate,null!==WI.info.expectedNextPcmPacketTimestamp){const II=TI-WI.info.expectedNextPcmPacketTimestamp;if(II<.01)TI=WI.info.expectedNextPcmPacketTimestamp;else{const RI=await this.padWithSilence(WI,WI.info.expectedNextPcmPacketTimestamp,II);TI=WI.info.expectedNextPcmPacketTimestamp+RI}}WI.info.expectedNextPcmPacketTimestamp=TI+eI}const gI=this.createSampleForTrack(WI,QI,TI,eI,RI.type);await this.registerSample(WI,gI)}finally{WI()}}async padWithSilence(II,RI,sI){const WI=YQ(sI,II.timescale);if(sI=WI/II.timescale,WI>0){const{sampleSize:QI,silentValue:TI}=Ss(II.info.decoderConfig.codec),eI=WI*II.info.numberOfChannels,gI=new Uint8Array(QI*eI).fill(TI),MI=this.createSampleForTrack(II,new Uint8Array(gI.buffer),RI,sI,"key");await this.registerSample(II,MI)}return sI}async addSubtitleCue(II,RI,sI){const WI=await this.mutex.acquire();try{const WI=this.getSubtitleTrackData(II,sI);this.validateTimestamp(WI.track,RI.timestamp,!0),"webvtt"===II.source._codec&&(WI.cueQueue.push(RI),await this.processWebVTTCues(WI,RI.timestamp))}finally{WI()}}async processWebVTTCues(II,RI){for(;II.cueQueue.length>0;){II.lastCueEndTimestamp??=Math.min(0,II.cueQueue[0].timestamp);const sI=new Set([]);for(const MI of II.cueQueue)ZI(MI.timestamp<=RI),ZI(II.lastCueEndTimestamp<=MI.timestamp+MI.duration),sI.add(Math.max(MI.timestamp,II.lastCueEndTimestamp)),sI.add(MI.timestamp+MI.duration);const WI=[...sI].sort(((II,RI)=>II-RI)),QI=WI[0],TI=WI[1]??QI;if(RI<TI)break;if(II.lastCueEndTimestamp<QI){this.auxWriter.seek(0);const RI=zQ();this.auxBoxWriter.writeBox(RI);const sI=this.auxTarget._getSlice(0,this.auxWriter.getPos()),WI=this.createSampleForTrack(II,sI,II.lastCueEndTimestamp,QI-II.lastCueEndTimestamp,"key");await this.registerSample(II,WI),II.lastCueEndTimestamp=QI}this.auxWriter.seek(0);for(let RI=0;RI<II.cueQueue.length;RI++){const sI=II.cueQueue[RI];if(sI.timestamp>=TI)break;fs.lastIndex=0;const WI=fs.test(sI.text),eI=sI.timestamp+sI.duration;let gI=II.cueToSourceId.get(sI);if(void 0===gI&&TI<eI&&(gI=II.nextSourceId++,II.cueToSourceId.set(sI,gI)),sI.notes){const II=qQ(sI.notes);this.auxBoxWriter.writeBox(II)}const MI=JQ(sI.text,WI?QI:null,sI.identifier??null,sI.settings??null,gI??null);this.auxBoxWriter.writeBox(MI),eI===TI&&II.cueQueue.splice(RI--,1)}const eI=this.auxTarget._getSlice(0,this.auxWriter.getPos()),gI=this.createSampleForTrack(II,eI,QI,TI-QI,"key");await this.registerSample(II,gI),II.lastCueEndTimestamp=TI}}createSampleForTrack(II,RI,sI,WI,QI){return{timestamp:sI,decodeTimestamp:sI,duration:WI,data:RI,size:RI.byteLength,type:QI,timescaleUnitsToNextSample:YQ(WI,II.timescale)}}processTimestamps(II,RI){if(0===II.timestampProcessingQueue.length)return;if("audio"===II.type&&II.info.requiresPcmTransformation){ZI(!this.isFragmented),II.startTimestampOffset??=II.timestampProcessingQueue[0].timestamp;let RI=0;for(let sI=0;sI<II.timestampProcessingQueue.length;sI++){const WI=II.timestampProcessingQueue[sI];RI+=YQ(WI.duration,II.timescale)}if(0===II.timeToSampleTable.length)II.timeToSampleTable.push({sampleCount:RI,sampleDelta:1});else{VI(II.timeToSampleTable).sampleCount+=RI}return void(II.timestampProcessingQueue.length=0)}const sI=II.timestampProcessingQueue.map((II=>II.timestamp)).sort(((II,RI)=>II-RI));this.isFragmented?II.startTimestampOffset??=Math.min(sI[0],0):II.startTimestampOffset??=sI[0];for(let WI=0;WI<II.timestampProcessingQueue.length;WI++){const RI=II.timestampProcessingQueue[WI];RI.decodeTimestamp=sI[WI];const QI=YQ(RI.timestamp-RI.decodeTimestamp,II.timescale),TI=YQ(RI.duration,II.timescale);if(null!==II.lastTimescaleUnits){ZI(II.lastSample);const sI=YQ(RI.decodeTimestamp,II.timescale,!1),WI=Math.round(sI-II.lastTimescaleUnits);if(ZI(WI>=0),II.lastTimescaleUnits+=WI,II.lastSample.timescaleUnitsToNextSample=WI,!this.isFragmented){let RI=VI(II.timeToSampleTable);if(ZI(RI),1===RI.sampleCount){RI.sampleDelta=WI;const sI=II.timeToSampleTable[II.timeToSampleTable.length-2];sI&&sI.sampleDelta===WI&&(sI.sampleCount++,II.timeToSampleTable.pop(),RI=sI)}else RI.sampleDelta!==WI&&(RI.sampleCount--,II.timeToSampleTable.push(RI={sampleCount:1,sampleDelta:WI}));RI.sampleDelta===TI?RI.sampleCount++:II.timeToSampleTable.push({sampleCount:1,sampleDelta:TI});const sI=VI(II.compositionTimeOffsetTable);ZI(sI),sI.sampleCompositionTimeOffset===QI?sI.sampleCount++:II.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:QI})}}else II.lastTimescaleUnits=YQ(RI.decodeTimestamp,II.timescale,!1),this.isFragmented||(II.timeToSampleTable.push({sampleCount:1,sampleDelta:TI}),II.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:QI}));II.lastSample=RI}if(II.timestampProcessingQueue.length=0,ZI(II.lastSample),ZI(null!==II.lastTimescaleUnits),void 0!==RI&&0===II.lastSample.timescaleUnitsToNextSample){ZI("key"===RI.type);const sI=YQ(RI.timestamp,II.timescale,!1),WI=Math.round(sI-II.lastTimescaleUnits);II.lastSample.timescaleUnitsToNextSample=WI}}async registerSample(II,RI){"key"===RI.type&&this.processTimestamps(II,RI),II.timestampProcessingQueue.push(RI),this.isFragmented?(II.sampleQueue.push(RI),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(II,RI):await this.addSampleToTrack(II,RI)}async addSampleToTrack(II,RI){if(!this.isFragmented&&(II.samples.push(RI),"reserve"===this.fastStart)){const RI=II.track.metadata.maximumPacketCount;if(ZI(void 0!==RI),II.samples.length>RI)throw new Error(`Track #${II.track.id} has already reached the maximum packet count (${RI}). Either add less packets or increase the maximum packet count.`)}let sI=!1;if(II.currentChunk){II.currentChunk.startTimestamp=Math.min(II.currentChunk.startTimestamp,RI.timestamp);const WI=RI.timestamp-II.currentChunk.startTimestamp;if(this.isFragmented){const QI=this.trackDatas.every((sI=>{if(II===sI)return"key"===RI.type;const WI=sI.sampleQueue[0];return WI?"key"===WI.type:sI.closed}));WI>=this.minimumFragmentDuration&&QI&&RI.timestamp>this.maxWrittenTimestamp&&(sI=!0,await this.finalizeFragment())}else sI=WI>=.5}else sI=!0;sI&&(II.currentChunk&&await this.finalizeCurrentChunk(II),II.currentChunk={startTimestamp:RI.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),ZI(II.currentChunk),II.currentChunk.samples.push(RI),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,RI.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,RI.timestamp+RI.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,RI.timestamp))}async finalizeCurrentChunk(II){if(ZI(!this.isFragmented),ZI(this.writer),!II.currentChunk)return;II.finalizedChunks.push(II.currentChunk),this.finalizedChunks.push(II.currentChunk);let RI=II.currentChunk.samples.length;if("audio"===II.type&&II.info.requiresPcmTransformation&&(RI=II.currentChunk.samples.reduce(((RI,sI)=>RI+YQ(sI.duration,II.timescale)),0)),0!==II.compactlyCodedChunkTable.length&&VI(II.compactlyCodedChunkTable).samplesPerChunk===RI||II.compactlyCodedChunkTable.push({firstChunk:II.finalizedChunks.length,samplesPerChunk:RI}),"in-memory"!==this.fastStart){II.currentChunk.offset=this.writer.getPos();for(const RI of II.currentChunk.samples)ZI(RI.data),this.writer.write(RI.data),RI.data=null;await this.writer.flush()}else II.currentChunk.offset=0}async interleaveSamples(){let II=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(ZI(this.isFragmented),II||this.allTracksAreKnown())II:for(;;){let RI=null,sI=1/0;for(const QI of this.trackDatas){if(!II&&0===QI.sampleQueue.length&&!QI.closed)break II;QI.sampleQueue.length>0&&QI.sampleQueue[0].timestamp<sI&&(RI=QI,sI=QI.sampleQueue[0].timestamp)}if(!RI)break;const WI=RI.sampleQueue.shift();await this.addSampleToTrack(RI,WI)}}async finalizeFragment(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(ZI(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const II=this.initBoxWriter??this.boxWriter;ZI(II),this.formatOptions.onMoov&&II.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const RI=zW(this);if(II.writeBox(RI),this.formatOptions.onMoov){const{data:RI,start:sI}=II.writer.stopTrackingWrites();this.formatOptions.onMoov(RI,sI)}if(this.isCmaf){ZI(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Us(this.writer);const II=this.boxWriter.measureBox(lW()),RI=this.boxWriter.measureBox(AW(this,0));this.segmentHeaderSize=II+RI,this.writer.seek(this.segmentHeaderSize)}}ZI(this.writer),ZI(this.boxWriter);const RI=this.trackDatas.filter((II=>II.currentChunk));if(0===RI.length)return void(II&&await this.writer.flush());const sI=this.nextFragmentNumber++,WI=QQ(sI,RI),QI=this.writer.getPos(),TI=QI+this.boxWriter.measureBox(WI);let eI=TI+8,gI=1/0;for(let cI=0;cI<RI.length;cI++){const II=RI[cI];ZI(II.currentChunk),ZI(null!==II.startTimestampOffset),II.currentChunk.offset=eI,II.currentChunk.moofOffset=QI,II.currentChunk.trafIndex=cI,II.currentChunk.startTimestamp-=II.startTimestampOffset;for(const RI of II.currentChunk.samples)eI+=RI.size,RI.timestamp-=II.startTimestampOffset,RI.decodeTimestamp-=II.startTimestampOffset;gI=Math.min(gI,II.currentChunk.startTimestamp)}const MI=eI-TI,OI=MI>=2**32;if(OI)for(const cI of RI)cI.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const lI=QQ(sI,RI);if(this.boxWriter.writeBox(lI),this.formatOptions.onMoof){const{data:II,start:RI}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(II,RI,gI)}ZI(this.writer.getPos()===TI),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const AI=cW(OI);AI.size=MI,this.boxWriter.writeBox(AI),this.writer.seek(TI+(OI?16:8));for(const cI of RI)for(const II of cI.currentChunk.samples)this.writer.write(II.data),II.data=null;if(this.formatOptions.onMdat){const{data:II,start:RI}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(II,RI)}for(const cI of RI)cI.finalizedChunks.push(cI.currentChunk),this.finalizedChunks.push(cI.currentChunk),cI.currentChunk=null;II&&await this.writer.flush()}async registerSampleFastStartReserve(II,RI){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(II,RI)):II.sampleQueue.push(RI)}async createFastStartReserveMdat(){ZI(this.writer),ZI(this.boxWriter),this.ensureOneEnabledTrack();const II=zW(this),RI=this.boxWriter.measureBox(II)+this.computeSampleTableSizeUpperBound()+4096;ZI(null!==this.ftypSize),this.writer.seek(this.ftypSize+RI),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=cW(!0),this.boxWriter.writeBox(this.mdat);for(const sI of this.trackDatas){for(const II of sI.sampleQueue)await this.addSampleToTrack(sI,II);sI.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){ZI("reserve"===this.fastStart);let II=0;for(const RI of this.trackDatas){const sI=RI.track.metadata.maximumPacketCount;ZI(void 0!==sI),II+=8*Math.ceil(2/3*sI),II+=4*sI,II+=8*Math.ceil(2/3*sI),II+=12*Math.ceil(2/3*sI),II+=4*sI,II+=8*sI}return II}async onTrackClose(II){const RI=await this.mutex.acquire(),sI=this.trackDatas.find((RI=>RI.track===II));sI&&(sI.closed=!0,"subtitle"===sI.type&&"webvtt"===II.source._codec&&await this.processWebVTTCues(sI,1/0),this.processTimestamps(sI)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),RI()}ensureOneEnabledTrack(){for(const II of["video","audio","subtitle"]){const RI=this.trackDatas.filter((RI=>RI.type===II));if(0===RI.length)continue;if(!RI.some((II=>!1!==II.track.metadata.disposition?.default))){const II=RI[0];II.track.metadata.disposition={...II.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){ZI(this.isFragmented);const II=await this.mutex.acquire();try{for(const II of this.trackDatas)"subtitle"===II.type&&"webvtt"===II.track.source._codec&&await this.processWebVTTCues(II,1/0),this.processTimestamps(II);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{II()}}async finalize(){const II=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const sI of this.trackDatas)sI.closed=!0,"subtitle"===sI.type&&"webvtt"===sI.track.source._codec&&await this.processWebVTTCues(sI,1/0),this.processTimestamps(sI);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const sI of this.trackDatas){await this.finalizeCurrentChunk(sI);const II=UQ(sI);if(II>0){let RI=0;for(const II of sI.samples)RI+=II.size;sI.avgBitrate=Math.round(8*RI/II)}else sI.avgBitrate=0;let RI=0,WI=0,QI=0;for(let TI=0;TI<sI.samples.length;TI++){const II=sI.samples[TI];for(WI+=II.size;II.decodeTimestamp-sI.samples[RI].decodeTimestamp>=1;)WI-=sI.samples[RI].size,RI++;QI=Math.max(QI,WI)}if(sI.maxBitrate=8*QI,null!==sI.startTimestampOffset)for(let TI=0;TI<sI.samples.length;TI++){const II=sI.samples[TI];II.timestamp-=sI.startTimestampOffset,II.decodeTimestamp-=sI.startTimestampOffset}}if(ZI(this.writer),ZI(this.boxWriter),"in-memory"===this.fastStart){let II;this.mdat=cW(!1);for(let sI=0;sI<2;sI++){const RI=zW(this),sI=this.boxWriter.measureBox(RI);II=this.boxWriter.measureBox(this.mdat);let WI=this.writer.getPos()+sI+II;for(const QI of this.finalizedChunks){QI.offset=WI;for(const{data:RI}of QI.samples)ZI(RI),WI+=RI.byteLength,II+=RI.byteLength}if(WI<2**32)break;II>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const RI=zW(this);if(this.boxWriter.writeBox(RI),this.formatOptions.onMoov){const{data:II,start:RI}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(II,RI)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=II,this.boxWriter.writeBox(this.mdat);for(const sI of this.finalizedChunks)for(const II of sI.samples)ZI(II.data),this.writer.write(II.data),II.data=null;if(this.formatOptions.onMdat){const{data:II,start:RI}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(II,RI)}}else if(this.isFragmented)if(this.isCmaf){const II=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(lW()),this.boxWriter.writeBox(AW(this,II))}else{const II=this.writer.getPos(),sI=(RI=this.trackDatas,MW("mfra",void 0,[...RI.map(AQ),cQ()]));this.boxWriter.writeBox(sI);const WI=this.writer.getPos()-II;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(WI)}else{ZI(this.mdat);const II=this.boxWriter.offsets.get(this.mdat);ZI(void 0!==II);const RI=this.writer.getPos()-II;if(this.mdat.size=RI,this.mdat.largeSize=RI>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:II,start:RI}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(II,RI)}const sI=zW(this);if("reserve"===this.fastStart){ZI(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(sI);const II=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:II})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(sI);if(this.formatOptions.onMoov){const{data:II,start:RI}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(II,RI)}}var RI;II()}}var uQ;!function(II){II[II.EBML=440786851]="EBML",II[II.EBMLVersion=17030]="EBMLVersion",II[II.EBMLReadVersion=17143]="EBMLReadVersion",II[II.EBMLMaxIDLength=17138]="EBMLMaxIDLength",II[II.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",II[II.DocType=17026]="DocType",II[II.DocTypeVersion=17031]="DocTypeVersion",II[II.DocTypeReadVersion=17029]="DocTypeReadVersion",II[II.Void=236]="Void",II[II.Segment=408125543]="Segment",II[II.SeekHead=290298740]="SeekHead",II[II.Seek=19899]="Seek",II[II.SeekID=21419]="SeekID",II[II.SeekPosition=21420]="SeekPosition",II[II.Duration=17545]="Duration",II[II.Info=357149030]="Info",II[II.TimestampScale=2807729]="TimestampScale",II[II.MuxingApp=19840]="MuxingApp",II[II.WritingApp=22337]="WritingApp",II[II.Tracks=374648427]="Tracks",II[II.TrackEntry=174]="TrackEntry",II[II.TrackNumber=215]="TrackNumber",II[II.TrackUID=29637]="TrackUID",II[II.TrackType=131]="TrackType",II[II.FlagEnabled=185]="FlagEnabled",II[II.FlagDefault=136]="FlagDefault",II[II.FlagForced=21930]="FlagForced",II[II.FlagOriginal=21934]="FlagOriginal",II[II.FlagHearingImpaired=21931]="FlagHearingImpaired",II[II.FlagVisualImpaired=21932]="FlagVisualImpaired",II[II.FlagCommentary=21935]="FlagCommentary",II[II.FlagLacing=156]="FlagLacing",II[II.Name=21358]="Name",II[II.Language=2274716]="Language",II[II.LanguageBCP47=2274717]="LanguageBCP47",II[II.CodecID=134]="CodecID",II[II.CodecPrivate=25506]="CodecPrivate",II[II.CodecDelay=22186]="CodecDelay",II[II.SeekPreRoll=22203]="SeekPreRoll",II[II.DefaultDuration=2352003]="DefaultDuration",II[II.Video=224]="Video",II[II.PixelWidth=176]="PixelWidth",II[II.PixelHeight=186]="PixelHeight",II[II.DisplayWidth=21680]="DisplayWidth",II[II.DisplayHeight=21690]="DisplayHeight",II[II.DisplayUnit=21682]="DisplayUnit",II[II.AlphaMode=21440]="AlphaMode",II[II.Audio=225]="Audio",II[II.SamplingFrequency=181]="SamplingFrequency",II[II.Channels=159]="Channels",II[II.BitDepth=25188]="BitDepth",II[II.SimpleBlock=163]="SimpleBlock",II[II.BlockGroup=160]="BlockGroup",II[II.Block=161]="Block",II[II.BlockAdditions=30113]="BlockAdditions",II[II.BlockMore=166]="BlockMore",II[II.BlockAdditional=165]="BlockAdditional",II[II.BlockAddID=238]="BlockAddID",II[II.BlockDuration=155]="BlockDuration",II[II.ReferenceBlock=251]="ReferenceBlock",II[II.Cluster=524531317]="Cluster",II[II.Timestamp=231]="Timestamp",II[II.Cues=475249515]="Cues",II[II.CuePoint=187]="CuePoint",II[II.CueTime=179]="CueTime",II[II.CueTrackPositions=183]="CueTrackPositions",II[II.CueTrack=247]="CueTrack",II[II.CueClusterPosition=241]="CueClusterPosition",II[II.Colour=21936]="Colour",II[II.MatrixCoefficients=21937]="MatrixCoefficients",II[II.TransferCharacteristics=21946]="TransferCharacteristics",II[II.Primaries=21947]="Primaries",II[II.Range=21945]="Range",II[II.Projection=30320]="Projection",II[II.ProjectionType=30321]="ProjectionType",II[II.ProjectionPoseYaw=30323]="ProjectionPoseYaw",II[II.ProjectionPosePitch=30324]="ProjectionPosePitch",II[II.ProjectionPoseRoll=30325]="ProjectionPoseRoll",II[II.Attachments=423732329]="Attachments",II[II.AttachedFile=24999]="AttachedFile",II[II.FileDescription=18046]="FileDescription",II[II.FileName=18030]="FileName",II[II.FileMediaType=18016]="FileMediaType",II[II.FileData=18012]="FileData",II[II.FileUID=18094]="FileUID",II[II.Chapters=272869232]="Chapters",II[II.Tags=307544935]="Tags",II[II.Tag=29555]="Tag",II[II.Targets=25536]="Targets",II[II.TargetTypeValue=26826]="TargetTypeValue",II[II.TargetType=25546]="TargetType",II[II.TagTrackUID=25541]="TagTrackUID",II[II.TagEditionUID=25545]="TagEditionUID",II[II.TagChapterUID=25540]="TagChapterUID",II[II.TagAttachmentUID=25542]="TagAttachmentUID",II[II.SimpleTag=26568]="SimpleTag",II[II.TagName=17827]="TagName",II[II.TagLanguage=17530]="TagLanguage",II[II.TagString=17543]="TagString",II[II.TagBinary=17541]="TagBinary",II[II.ContentEncodings=28032]="ContentEncodings",II[II.ContentEncoding=25152]="ContentEncoding",II[II.ContentEncodingOrder=20529]="ContentEncodingOrder",II[II.ContentEncodingScope=20530]="ContentEncodingScope",II[II.ContentCompression=20532]="ContentCompression",II[II.ContentCompAlgo=16980]="ContentCompAlgo",II[II.ContentCompSettings=16981]="ContentCompSettings",II[II.ContentEncryption=20533]="ContentEncryption"}(uQ||(uQ={}));uQ.EBML,uQ.Segment,uQ.SeekHead,uQ.Info,uQ.Cluster,uQ.Tracks,uQ.Cues,uQ.Attachments,uQ.Chapters,uQ.Tags;const NQ=new Uint32Array(256);for(let CT=0;CT<256;CT++){let II=CT<<24;for(let RI=0;RI<8;RI++)II=2147483648&II?II<<1^79764919:II<<1;NQ[CT]=II>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const aQ=new Uint32Array(256);for(let CT=0;CT<256;CT++){let II=CT<<24;for(let RI=0;RI<8;RI++)II=2147483648&II?II<<1^79764919:II<<1;aQ[CT]=II>>>0&4294967295}const oQ=II=>{let RI=4294967295;for(let sI=0;sI<II.length;sI++){const WI=II[sI];RI=(RI<<8^aQ[RI>>>24^WI])>>>0}return RI},PQ=new Uint8Array(16);{const II=YI(PQ);PQ[0]=0,II.setUint16(1,45069,!1),II.setUint16(3,1,!1),PQ[5]=193,PQ[6]=0,PQ[7]=0,II.setUint16(8,1,!1),II.setUint16(10,61440,!1),II.setUint32(12,oQ(PQ.subarray(0,12)),!1)}const yQ=new Uint8Array(0);class hQ{constructor(II,RI,sI,WI){let QI=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,TI=arguments.length>5?arguments[5]:void 0,eI=arguments.length>6?arguments[6]:void 0;if(this.data=II,this.type=RI,this.timestamp=sI,this.duration=WI,this.sequenceNumber=QI,II===yQ&&void 0===TI)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===TI&&(TI=II.byteLength),!(II instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==RI&&"delta"!==RI)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(sI))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(WI)||WI<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(QI))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(TI)||TI<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==eI&&("object"!==typeof eI||!eI))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==eI?.alpha&&!(eI.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==eI?.alphaByteLength&&(!Number.isInteger(eI.alphaByteLength)||eI.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=TI,this.sideData=eI??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===yQ}get microsecondTimestamp(){return Math.trunc(TR*this.timestamp)}get microsecondDuration(){return Math.trunc(TR*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:II,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(II,RI){if(!(II instanceof EncodedVideoChunk||II instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const sI=new Uint8Array(II.byteLength);return II.copyTo(sI),new hQ(sI,II.type,II.timestamp/1e6,(II.duration??0)/1e6,void 0,void 0,RI)}clone(II){if(void 0!==II&&("object"!==typeof II||null===II))throw new TypeError("options, when provided, must be an object.");if(void 0!==II?.data&&!(II.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==II?.type&&"key"!==II.type&&"delta"!==II.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==II?.timestamp&&!Number.isFinite(II.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==II?.duration&&!Number.isFinite(II.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==II?.sequenceNumber&&!Number.isFinite(II.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==II?.sideData&&("object"!==typeof II.sideData||null===II.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new hQ(II?.data??this.data,II?.type??this.type,II?.timestamp??this.timestamp,II?.duration??this.duration,II?.sequenceNumber??this.sequenceNumber,this.byteLength,II?.sideData??this.sideData)}}var IT;!function(II){II[II.PCM=1]="PCM",II[II.IEEE_FLOAT=3]="IEEE_FLOAT",II[II.ALAW=6]="ALAW",II[II.MULAW=7]="MULAW",II[II.EXTENSIBLE=65534]="EXTENSIBLE"}(IT||(IT={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let RT=-1/0,sT=-1/0,WT=null;"undefined"!==typeof FinalizationRegistry&&(WT=new FinalizationRegistry((II=>{const RI=performance.now();"video"===II.type?(RI-RT>=1e3&&(pR._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),RT=RI),"undefined"!==typeof VideoFrame&&II.data instanceof VideoFrame&&II.data.close()):(RI-sT>=1e3&&(pR._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),sT=RI),"undefined"!==typeof AudioData&&II.data instanceof AudioData&&II.data.close())})));const QT=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(QT);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class TT{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(II){}close(){if(this._closingPromise)return;const II=this._connectedTrack;if(!II)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===II.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==II.output.state&&"finalized"!==II.output.state&&II.output._muxer.onTrackClose(II)})()}async _flushOrWaitForOngoingClose(II){return this._closingPromise??=(async()=>{await this._flushAndClose(II),this._closed=!0})()}}class eT extends TT{constructor(II){if(super(),!As.includes(II))throw new TypeError(`Invalid video codec \'${II}\'. Must be one of: ${As.join(", ")}.`);this._codec=II}}const gT=(II,RI)=>{if(II.metadata.hasOnlyKeyPackets&&"key"!==RI.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class MT extends eT{constructor(II){super(II)}add(II,RI){if(!(II instanceof hQ))throw new TypeError("packet must be an EncodedPacket.");if(II.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==RI&&(!RI||"object"!==typeof RI))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),gT(this._connectedTrack,II),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,II,RI)}}class OT extends TT{constructor(II){if(super(),!qs.includes(II))throw new TypeError(`Invalid audio codec \'${II}\'. Must be one of: ${qs.join(", ")}.`);this._codec=II}}class lT extends TT{constructor(II){if(super(),!Xs.includes(II))throw new TypeError(`Invalid subtitle codec \'${II}\'. Must be one of: ${Xs.join(", ")}.`);this._codec=II}}class AT{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((II=>As.includes(II)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((II=>qs.includes(II)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((II=>Xs.includes(II)))}_codecUnsupportedHint(II){return""}_isFragmentedIsobmff(){return!1}}class cT extends AT{constructor(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!II||"object"!==typeof II)throw new TypeError("options must be an object.");if(void 0!==II.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(II.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==II.minimumFragmentDuration&&(!OR(II.minimumFragmentDuration)||II.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==II.onFtyp&&"function"!==typeof II.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==II.onMoov&&"function"!==typeof II.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==II.onMdat&&"function"!==typeof II.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==II.onMoof&&"function"!==typeof II.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==II.metadataFormat&&!["mdir","mdta","udta","auto"].includes(II.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=II}getSupportedTrackCounts(){const II=2**32-1;return{video:{min:0,max:II},audio:{min:0,max:II},subtitle:{min:0,max:II},total:{min:0,max:II}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(II){return new GQ(II,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class zT extends cT{constructor(II){super(II)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...As,...zs,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Xs]}_codecUnsupportedHint(II){return(new qT).getSupportedCodecs().includes(II)?" Switching to MOV will grant support for this codec.":""}}class JT extends cT{constructor(II){super(II)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...As,...zs,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Xs]}}class qT extends cT{constructor(II){super(II)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...As,...qs]}_codecUnsupportedHint(II){return(new zT).getSupportedCodecs().includes(II)?" Switching to MP4 will grant support for this codec.":""}}const XT=["video","audio","subtitle"];class wT{constructor(II,RI,sI,WI,QI){this.id=II,this.output=RI,this.type=sI,this.source=WI,this.metadata=QI}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(II){if(!(II instanceof wT))throw new TypeError("other must be an OutputTrack.");if(this===II)return!1;const RI=AR(this.metadata.group),sI=AR(II.metadata.group);for(const WI of RI){if(this.type!==II.type&&sI.some((II=>WI===II)))return!0;if(sI.some((II=>WI._pairedGroups.has(II))))return!0}return!1}}class ET extends wT{constructor(II,RI,sI,WI){super(II,RI,"video",sI,WI)}}class kT extends wT{constructor(II,RI,sI,WI){super(II,RI,"audio",sI,WI)}}class bT extends wT{constructor(II,RI,sI,WI){super(II,RI,"subtitle",sI,WI)}}class xT{constructor(){this._pairedGroups=new Set}pairWith(II){if(!(II instanceof xT))throw new TypeError("other must be an OutputTrackGroup.");if(this===II)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(II),II._pairedGroups.add(this)}}const ST=II=>{if(!II||"object"!==typeof II)throw new TypeError("metadata must be an object.");if(void 0!==II.languageCode&&(RI=II.languageCode,!QR.test(RI)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var RI;if(void 0!==II.name&&"string"!==typeof II.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==II.disposition&&(II=>{if(!II||"object"!==typeof II)throw new TypeError("disposition must be an object.");if(void 0!==II.default&&"boolean"!==typeof II.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==II.primary&&"boolean"!==typeof II.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==II.forced&&"boolean"!==typeof II.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==II.original&&"boolean"!==typeof II.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==II.commentary&&"boolean"!==typeof II.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==II.hearingImpaired&&"boolean"!==typeof II.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==II.visuallyImpaired&&"boolean"!==typeof II.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(II.disposition),void 0!==II.maximumPacketCount&&(!Number.isInteger(II.maximumPacketCount)||II.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==II.bitrate&&(!Number.isFinite(II.bitrate)||II.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==II.averageBitrate&&(!Number.isFinite(II.averageBitrate)||II.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==II.group&&!(II.group instanceof xT)&&(!Array.isArray(II.group)||II.group.some((II=>!(II instanceof xT)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class HT extends cR{get target(){const II="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(II);const RI=this._getRootTarget();if(gR(RI))throw new TypeError(II);return RI}constructor(II){if(super(),this.state="pending",this.defaultTrackGroup=new xT,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new yI,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!II||"object"!==typeof II)throw new TypeError("options must be an object.");if(!(II.format instanceof AT))throw new TypeError("options.format must be an OutputFormat.");if(!(II.target instanceof LQ||II.target instanceof DQ))throw new TypeError("options.target must be a Target or a PathedTarget.");if(II.target instanceof LQ&&this._rememberTarget(II.target),void 0!==II.initTarget&&!(II.initTarget instanceof LQ)&&"function"!==typeof II.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==II.onFinalize&&"function"!==typeof II.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=II.format,this.ZA=II.target,this._onFinalize=II.onFinalize??null,this._initTarget=II.initTarget??null,this._initTarget instanceof LQ&&this._rememberTarget(this._initTarget),this._muxer=II.format._createMuxer(this)}_getTargetValidated(II){ZI(this.ZA instanceof DQ);const RI=this.ZA.getTarget(II),sI=II=>{if(!(II instanceof LQ))throw new TypeError("getTarget must return a Target.");return II};return gR(RI)?RI.then(sI):sI(RI)}async _getTarget(II){ZI(this.ZA instanceof DQ);const RI=await this._getTargetValidated(II);return this._emit("target",{target:RI,request:II,isRoot:II.isRoot}),"canceled"===this.state?await RI._close():this._rememberTarget(RI),RI}_rememberTarget(II){this._unfinalizedTargets.add(II),II.on("finalized",(()=>this._unfinalizedTargets.delete(II)),{once:!0})}async _getInitTarget(){if(ZI(null!==this._initTarget),this._initTarget instanceof LQ)return this._initTarget;const II=await this._initTarget();return"canceled"===this.state?await II._close():this._rememberTarget(II),II}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.ZA instanceof LQ)return this._emit("target",{target:this.ZA,request:null,isRoot:!0}),this._rootTarget=this.ZA,this.ZA;const II={path:this.ZA.rootPath,isRoot:!0,mimeType:this.format.mimeType},RI=this._getTargetValidated(II),sI=RI=>("canceled"===this.state?RI._close():this._rememberTarget(RI),this._emit("target",{target:RI,request:II,isRoot:!0}),this._rootTarget=RI,RI);return gR(RI)?this._rootTargetPromise=RI.then(sI):sI(RI)}_getRootWriter(II){return this._rootWriterPromise??=(async()=>{const RI=await this._getRootTarget(),sI=new ZQ(RI,"boolean"===typeof II?II:II(RI));return sI.start(),sI})()}addVideoTrack(II){let RI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(II instanceof eT))throw new TypeError("source must be a VideoSource.");if(ST(RI),void 0!==RI.rotation&&![0,90,180,270].includes(RI.rotation))throw new TypeError(`Invalid video rotation: ${RI.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==RI.flip&&"boolean"!==typeof RI.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==RI.transformationMatrix&&(!Array.isArray(RI.transformationMatrix)||9!==RI.transformationMatrix.length||!RI.transformationMatrix.every((II=>Number.isFinite(II)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==RI.frameRate&&(!Number.isFinite(RI.frameRate)||RI.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${RI.frameRate}. Must be a positive number.`);if(void 0!==RI.hasOnlyKeyPackets&&"boolean"!==typeof RI.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==RI.canBeTransparent&&"boolean"!==typeof RI.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==RI.decoderConfig&&ns({decoderConfig:RI.decoderConfig},II._codec),void 0!==RI.primingPacket){if(!(RI.primingPacket instanceof hQ))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===RI.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const sI={...RI};return sI.group??=this.defaultTrackGroup,this._addTrack(new ET(this.tracks.length+1,this,II,sI))}addAudioTrack(II){let RI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(II instanceof OT))throw new TypeError("source must be an AudioSource.");if(ST(RI),void 0!==RI.decoderConfig&&Ls({decoderConfig:RI.decoderConfig},II._codec),void 0!==RI.primingPacket){if(!(RI.primingPacket instanceof hQ))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===RI.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const sI={...RI};return sI.group??=this.defaultTrackGroup,this._addTrack(new kT(this.tracks.length+1,this,II,sI))}addSubtitleTrack(II){let RI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(II instanceof lT))throw new TypeError("source must be a SubtitleSource.");ST(RI);const sI={...RI};return sI.group??=this.defaultTrackGroup,this._addTrack(new bT(this.tracks.length+1,this,II,sI))}setMetadataTags(II){if((II=>{if(!II||"object"!==typeof II)throw new TypeError("tags must be an object.");if(void 0!==II.title&&"string"!==typeof II.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==II.description&&"string"!==typeof II.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==II.artist&&"string"!==typeof II.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==II.album&&"string"!==typeof II.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==II.albumArtist&&"string"!==typeof II.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==II.trackNumber&&(!Number.isInteger(II.trackNumber)||II.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==II.tracksTotal&&(!Number.isInteger(II.tracksTotal)||II.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==II.discNumber&&(!Number.isInteger(II.discNumber)||II.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==II.discsTotal&&(!Number.isInteger(II.discsTotal)||II.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==II.genre&&"string"!==typeof II.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==II.date&&(!(II.date instanceof Date)||Number.isNaN(II.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==II.beatsPerMinute&&(!Number.isInteger(II.beatsPerMinute)||II.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==II.lyrics&&"string"!==typeof II.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==II.images){if(!Array.isArray(II.images))throw new TypeError("tags.images, when provided, must be an array.");for(const RI of II.images){if(!RI||"object"!==typeof RI)throw new TypeError("Each image in tags.images must be an object.");if(!(RI.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof RI.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(RI.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==II.comment&&"string"!==typeof II.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==II.raw){if(!II.raw||"object"!==typeof II.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const RI of Object.values(II.raw))if(null!==RI&&"string"!==typeof RI&&(!Array.isArray(RI)||!RI.every((II=>"string"===typeof II)))&&!(RI instanceof Uint8Array)&&!(RI instanceof JR)&&!(RI instanceof qR)&&!zR(RI))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(II),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=II}_addTrack(II){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(II.source._connectedTrack)throw new Error("Source is already used for a track.");const RI=this.format.getSupportedTrackCounts(),sI=this.tracks.reduce(((RI,sI)=>RI+(sI.type===II.type?1:0)),0),WI=RI[II.type].max;if(sI===WI)throw new Error(0===WI?`${this.format._name} does not support ${II.type} tracks.`:`${this.format._name} does not support more than ${WI} ${II.type} track`+(1===WI?"":"s")+".");const QI=RI.total.max;if(this.tracks.length===QI)throw new Error(`${this.format._name} does not support more than ${QI} tracks`+(1===QI?"":"s")+" in total.");if(II.isVideoTrack()){const RI=this.format.getSupportedVideoCodecs();if(0===RI.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(II.source._codec));if(!RI.includes(II.source._codec))throw new Error(`Codec \'${II.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${RI.map((II=>`\'${II}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(II.source._codec))}else if(II.isAudioTrack()){const RI=this.format.getSupportedAudioCodecs();if(0===RI.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(II.source._codec));if(!RI.includes(II.source._codec))throw new Error(`Codec \'${II.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${RI.map((II=>`\'${II}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(II.source._codec))}else if(II.isSubtitleTrack()){const RI=this.format.getSupportedSubtitleCodecs();if(0===RI.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(II.source._codec));if(!RI.includes(II.source._codec))throw new Error(`Codec \'${II.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${RI.map((II=>`\'${II}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(II.source._codec))}return this.tracks.push(II),II.source._connectedTrack=II,II}hasEnoughTracks(){const II=this.format.getSupportedTrackCounts();for(const sI of XT){if(this.tracks.reduce(((II,RI)=>II+(RI.type===sI?1:0)),0)<II[sI].min)return!1}const RI=II.total.min;return!(this.tracks.length<RI)}async start(){const II=this.format.getSupportedTrackCounts();for(const sI of XT){const RI=this.tracks.reduce(((II,RI)=>II+(RI.type===sI?1:0)),0),WI=II[sI].min;if(RI<WI)throw new Error(WI===II[sI].max?`${this.format._name} requires exactly ${WI} ${sI} track${1===WI?"":"s"}.`:`${this.format._name} requires at least ${WI} ${sI} track${1===WI?"":"s"}.`)}const RI=II.total.min;if(this.tracks.length<RI)throw new Error(RI===II.total.max?`${this.format._name} requires exactly ${RI} track`+(1===RI?"":"s")+".":`${this.format._name} requires at least ${RI} track`+(1===RI?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(pR._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const II=this._mutex.acquire();try{await this._muxer.start();const II=this.tracks.map((II=>II.source._start()));await Promise.all(II)}finally{(await II)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const II=await this._mutex.acquire();try{const II=this.tracks.map((II=>II.source._flushOrWaitForOngoingClose(!0)));await Promise.all(II),await Promise.all([...this._unfinalizedTargets].map((II=>II._close()))),this._unfinalizedTargets.clear()}finally{II()}})():void("finalized"===this.state&&pR._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(pR._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const II=await this._mutex.acquire();try{const II=this.tracks.map((II=>II.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(II),await this._muxer.finalize(),this._rootWriterPromise){const II=await this._rootWriterPromise;II.finalized||(await II.flush(),await II.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(RI){throw this.state="canceled",RI}finally{await Promise.all([...this._unfinalizedTargets].map((II=>II._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),II()}})()}}class pT{constructor(II,RI,sI,WI,QI){this.frameDurationS=sI,this.onFragment=QI,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=RI,this.lastTimestampUs=RI;const TI=II=>{this.boxes.push(II)};this.output=new HT({format:new zT({fastStart:"fragmented",minimumFragmentDuration:WI,onFtyp:TI,onMoov:TI,onMoof:TI,onMdat:II=>{TI(II),this.fragmentDone()}}),target:new mQ}),this.source=new MT(II),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(II,RI){const sI=new Uint8Array(II.byteLength);II.copyTo(sI),this.addData(sI,II.type,II.timestamp,RI)}addData(II,RI,sI,WI){const QI=new hQ(II,RI,(sI-this.firstTimestampUs)/1e6,this.frameDurationS),TI=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,sI),this.pending=this.pending.then((()=>(this.addingTimestampUs=sI,this.source.add(QI,TI?{decoderConfig:WI}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var II;const RI=vT(this.boxes);this.boxes=[],this.onFragment({bytes:RI,endUs:null!==(II=this.addingTimestampUs)&&void 0!==II?II:this.lastTimestampUs+1e6*this.frameDurationS})}}function vT(II){const RI=new Uint8Array(II.reduce(((II,RI)=>II+RI.byteLength),0));let sI=0;for(const WI of II)RI.set(WI,sI),sI+=WI.byteLength;return RI}class KT{constructor(II,RI,sI,WI){this.plan=II,this.emit=sI,this.onSlotsLow=WI,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=RI}get partCount(){return this.nextIndex}addFragment(II){let{bytes:RI,endUs:sI}=II;this.pendingBytes>0&&this.pendingBytes+RI.byteLength>this.plan.maxBytes&&this.emitPending();let WI=0;for(;RI.byteLength-WI>this.plan.maxBytes-this.pendingBytes;){const II=this.plan.maxBytes-this.pendingBytes;this.hold(RI.subarray(WI,WI+II)),WI+=II,this.emitPending()}this.hold(RI.subarray(WI)),this.completeUntilUs=sI,sI-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(II){this.pending.push(II),this.pendingBytes+=II.byteLength}emitPending(){var II;const RI=vT(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(II=this.completeUntilUs)&&void 0!==II?II:this.partStartUs,this.emit({index:this.nextIndex++,bytes:RI,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class rT{constructor(II,RI,sI,WI){let QI=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,TI=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=II,this.partPlan=RI,this.post=sI,this.onSegmentEncoded=WI,this.journal=QI,this.onMuxFailed=TI,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(II){const RI=nI()-II;(RI<this.epochOffsetMs||RI-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=RI)}recordingMs(II){return II/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(II){const RI=null===this.segment?0:(II-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||RI>=this.segmentDurationMs))&&(this.pendingCutUs=II);const sI=this.keyFrameMissed||this.pendingCutUs===II;return this.cutRequested=!1,this.keyFrameMissed=!1,sI}onChunk(II,RI,sI){if(null!==RI&&void 0!==RI&&RI.decoderConfig&&(this.decoderConfig=RI.decoderConfig),null!==this.pendingCutUs&&II.timestamp>=this.pendingCutUs){if("key"!==II.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(II.timestamp,sI),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const WI=this.segment;if(null===WI.journalHeader)return WI.mp4.add(II,this.decoderConfig),II.byteLength;const QI=new Uint8Array(II.byteLength);return II.copyTo(QI),WI.mp4.addData(QI,II.type,II.timestamp,this.decoderConfig),WI.chunkTimestampsUs.push(II.timestamp),WI.unjournaled.push({recordingId:WI.journalHeader.recordingId,segmentId:WI.journalId,index:WI.chunkCount++,timestampUs:II.timestamp,key:"key"===II.type,data:QI}),performance.now()-WI.lastJournalMs>=250&&this.journalChunks(WI),II.byteLength}openSegment(II,RI){const sI=this.nextJournalId++,WI=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:sI,containerCodec:RI.containerCodec,codec:RI.codec,width:RI.width,height:RI.height,fps:RI.fps,decoderConfig:this.decoderConfig,firstTimestampUs:II,epochOffsetMs:this.epochOffsetMs}:null,QI=[],TI=new KT(this.partPlan,II,(TI=>{this.postPart(sI,RI,II,TI,null===WI?null:QI)}),(()=>{var II;(null===(II=this.segment)||void 0===II?void 0:II.journalId)===sI&&this.requestCut()})),eI=this.partPlan.keyframeIntervalMs/1e3*.9,gI=new pT(RI.containerCodec,II,1/RI.fps,eI,(II=>{TI.addFragment(II)}));return this.post({type:"videoSegmentOpened",journalId:sI}),{mp4:gI,parts:TI,format:RI,journalId:sI,journalHeader:WI,unjournaled:[],chunkTimestampsUs:QI,chunkCount:0,lastJournalMs:performance.now()}}postPart(II,RI,sI,WI,QI){const{width:TI,height:eI,codec:gI,fps:MI}=RI,{startMs:OI}=function(II,RI,sI,WI){const QI=II/1e3+sI;return{startMs:QI,endMs:QI+RI/1e3+1e3/WI}}(sI,0,this.epochOffsetMs,MI),{completeUntilUs:lI}=WI,AI=null===lI?OI:this.recordingMs(lI),cI=WI.bytes.buffer,zI=null===QI||null===lI?null:function(II,RI){let sI=0,WI=II.length;for(;sI<WI;){const QI=sI+WI>>1;II[QI]<RI?sI=QI+1:WI=QI}return sI}(QI,lI);this.post({type:"videoPart",journalId:II,index:WI.index,bytes:cI,meta:{startMs:OI,endMs:AI,width:TI,height:eI,codec:gI},completeUntilUs:lI,completeUntilIndex:zI},[cI])}journalChunks(II){const RI=II.journalHeader;null!==this.journal&&null!==RI&&0!==II.unjournaled.length&&(RI.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...RI},II.unjournaled),II.unjournaled=[],II.lastJournalMs=performance.now())}closeSegment(II){const RI=this.segment;this.segment=null,this.pendingCutUs=null,null!==RI&&(II&&this.onSegmentEncoded(),this.journalChunks(RI),this.finishing=this.finishing.then((async()=>{let II=null;try{await RI.mp4.finish()}catch(sI){II=sI}RI.parts.finish(),this.post({type:"videoSegmentClosed",journalId:RI.journalId,parts:RI.parts.partCount}),null!==II&&(console.error("Failed to finish a session replay video segment.",II),this.onMuxFailed(II instanceof Error?II.message:String(II)))})).catch((II=>{console.error("Failed to close a session replay video segment.",II)})))}whenFinished(){return this.finishing}}function dT(II,RI){return null!==II&&RI>=II}class jT{constructor(II,RI,sI,WI,QI){let TI=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=II,this.cssSize=sI,this.post=WI,this.encoderPreference=QI,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new HI,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new zI(function(II){const RI=AI.map((RI=>cI(II,RI)));let sI=RI.length-1;for(;sI>0&&RI[sI].maxFps===RI[sI-1].maxFps&&RI[sI].maxMacroblocks===RI[sI-1].maxMacroblocks;)sI--;return sI}(II)),this.limiter=new EI(II.maxFps),this.captureFps=II.maxFps,this.segmenter=new rT(II.segmentDurationMs,RI,WI,(()=>{this.encoderFailures=0}),TI,(II=>{this.stopVideo(`Muxer failed: ${II}`)})),this.still=new rI(WI),this.stats=this.emptyStats()}handleFrame(II,RI,sI){const WI=performance.now();try{this.stats.deliveredFrames++;const QI=II.timestamp/1e3;if(this.segmenter.noteFrameArrival(QI),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(QI))return void this.stats.droppedForFpsCap++;if(this.still.offer(II,this.segmenter.recordingMs(II.timestamp)),null===sI)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(RI),this.noteCaptureFps(sI,WI),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(dT(this.rebuildDueMs,WI)||dT(this.fpsRebuildDueMs,WI)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=dT(this.rebuildDueMs,WI)?null:this.rebuildDueMs,this.fpsRebuildDueMs=dT(this.fpsRebuildDueMs,WI)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,II)}finally{II.close();const RI=performance.now()-WI;this.stats.workerBusyMs+=RI,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,RI),this.maybePostStats(WI)}}resize(II){0!==II.width&&0!==II.height&&(this.cssSize=II,this.scheduleRebuildIfSizeChanged())}updateHealth(II,RI){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const sI=this.quality.getLevelIndex(),WI=this.levelLimits().maxMacroblocks,QI=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:II,pingMs:RI});if(this.backpressureDropsSinceHealth=0,QI){const{maxFps:II,maxMacroblocks:RI}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:II,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(II),this.quality.getLevelIndex()<sI?this.rebuildDueMs=performance.now()+2e3:(null===this.active||RI!==WI||II<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(II){return this.hidden=II,II?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(II){this.suspended=!0;const RI=this.operations.then(II).catch((II=>{console.error("Session replay encoder operation failed.",II)})).finally((()=>{this.operations===RI&&(this.suspended=!1)}));return this.operations=RI,RI}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var II;null===(II=this.active)||void 0===II||II.encoder.close(),this.active=null}async drainAndCloseSegment(){const II=this.active;null===II||await async function(II,RI){let sI;const WI=new Promise((II=>{sI=setTimeout((()=>{II(!1)}),RI)}));try{return await Promise.race([II.then((()=>!0)),WI])}finally{clearTimeout(sI)}}(II.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(II,"flush timed out")}encode(II,RI){const sI=this.segmenter.needsKeyFrame(RI.timestamp)||RI.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;sI&&(this.lastKeyframeUs=RI.timestamp);const WI=this.scaleToEncoder(II,RI);try{II.encoder.encode(WI,{keyFrame:sI})}catch(QI){return void(QI instanceof DOMException&&("InvalidStateError"===QI.name||"EncodingError"===QI.name)?this.failEncoder(II,QI.message):++this.refusedFrames>=30?this.failEncoder(II,`refused 30 frames in a row: ${String(QI)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",QI))}finally{WI!==RI&&WI.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(II,RI){let sI=RI;if(!this.scalerFailed)try{sI=this.scaler.scale(RI,II.size)}catch(WI){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",WI)}return sI.displayWidth===II.size.width&&sI.displayHeight===II.size.height||(II.sentMismatchedFrame=!0),sI}onEncoderOutput(II,RI,sI){const WI=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(II,RI,{containerCodec:sI.candidate.containerCodec,codec:sI.candidate.config.codec,width:sI.size.width,height:sI.size.height,fps:sI.fps}),this.stats.workerBusyMs+=performance.now()-WI}noteBackingSize(II){null!==this.backingSize&&JI(this.backingSize,II)||(this.backingSize=II,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(II,RI){this.captureFps=II,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=RI+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(II){return!JI(II.size,this.targetSize())||II.maxMacroblocks!==this.levelLimits().maxMacroblocks||II.fps!==this.encodeFps()}targetSize(){var II;return function(II,RI,sI){const WI=RI.width*RI.height<II.width*II.height?RI:II;let QI=qI(Math.max(WI.width,64)),TI=qI(Math.max(WI.height,64));if(XI({width:QI,height:TI})>sI){const II=QI,RI=TI;for(QI=qI(QI*Math.sqrt(16*sI*16/(QI*TI))),TI=qI(QI*RI/II);XI({width:QI,height:TI})>sI;)QI-=2,TI=qI(QI*RI/II)}return{width:QI,height:TI}}(this.cssSize,null!==(II=this.backingSize)&&void 0!==II?II:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||JI(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const II=performance.now(),RI=this.encodeFps(),sI=this.targetSize(),{maxMacroblocks:WI}=this.levelLimits(),QI=WI/this.config.maxMacroblocks,TI=function(II){const RI={width:II.width,height:II.height,bitrate:II.bitrate,framerate:II.maxFps},sI=[],WI=[II.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],QI=II.preferQualityLatency?SI:xI;for(const TI of WI)for(const II of kI)for(const WI of bI)for(const eI of QI)sI.push({config:{...RI,codec:II,hardwareAcceleration:TI,bitrateMode:WI,latencyMode:eI,avc:{format:"avc"}},containerCodec:"avc"});return sI.push({config:{...RI,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),sI}({...sI,bitrate:Math.round(wI(this.config,sI,QI)*RI/this.config.maxFps),maxFps:RI,...this.encoderPreference});let eI=null,gI=0;for(let AI=this.firstViableCandidate;AI<TI.length&&null===eI;AI++){const II=await VideoEncoder.isConfigSupported(TI[AI].config).catch((II=>(console.warn("VideoEncoder.isConfigSupported threw.",TI[AI].config,II),null)));null!==II&&void 0!==II&&II.supported&&(eI=TI[AI],gI=AI,this.firstViableCandidate=AI)}if(null===eI)return void this.markUnavailable(`No supported encoder config at ${sI.width}x${sI.height}`);const MI=new VideoEncoder({output:(II,RI)=>{this.onEncoderOutput(II,RI,OI)},error:II=>{this.failEncoder(OI,II.message)}}),OI={encoder:MI,candidates:TI,candidateIndex:gI,candidate:eI,size:sI,fps:RI,maxMacroblocks:WI,sentMismatchedFrame:!1};this.active=OI,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=dT(this.rebuildDueMs,II)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{MI.configure(eI.config)}catch(lI){return void this.failEncoder(OI,lI instanceof Error?lI.message:String(lI))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return cI(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(II,RI){console.error("Session replay encoder failed.",II.candidate.config,RI),this.active===II&&(this.active=null,"closed"!==II.encoder.state&&II.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(II,RI,sI){var WI;let QI=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const TI=null===(WI=II[RI])||void 0===WI?void 0:WI.config.hardwareAcceleration;if(!("prefer-hardware"===TI&&sI||"no-preference"!==TI&&QI))return RI+1;for(let eI=RI+1;eI<II.length;eI++)if(II[eI].config.hardwareAcceleration!==TI)return eI;return II.length}(II.candidates,II.candidateIndex,II.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${RI}`))}stopVideo(II){if(this.unavailable)return;const RI=this.active;this.active=null,null!==RI&&"closed"!==RI.encoder.state&&RI.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(II)}markUnavailable(II){console.warn(`Session replay video stopped: ${II}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:II})}))}maybePostStats(II){var RI,sI,WI,QI;const TI=II-this.statsWindowStartMs;if(TI<5e3)return;const eI=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:TI,qualityLevel:this.quality.getLevelIndex(),codec:null!==(RI=null===eI||void 0===eI?void 0:eI.candidate.config.codec)&&void 0!==RI?RI:null,hardwareAcceleration:null!==(sI=null===eI||void 0===eI?void 0:eI.candidate.config.hardwareAcceleration)&&void 0!==sI?sI:null,encodeWidth:null!==(WI=null===eI||void 0===eI?void 0:eI.size.width)&&void 0!==WI?WI:0,encodeHeight:null!==(QI=null===eI||void 0===eI?void 0:eI.size.height)&&void 0!==QI?QI:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=II}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let nT=null,ZT=0;function LT(II){let RI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(II,{transfer:RI})}self.onmessage=II=>{const RI=II.data;switch(RI.type){case"init":nT=new jT(RI.videoConfig,RI.partPlan,RI.cssSize,LT,RI.encoderPreference,RI.journalRecordingId&&OI.supported?{recordingId:RI.journalRecordingId,journal:new OI}:null);break;case"frame":if(null===nT){console.warn("Session replay video worker got a frame before its pipeline started"),RI.image.close();break}!function(II,RI,sI,WI,QI){if(RI instanceof VideoFrame)return void II.handleFrame(RI,WI,QI);let TI;try{TI=new VideoFrame(RI,{timestamp:sI})}catch(eI){return 0===ZT++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",eI),void(30===ZT&&II.stopVideo(`Bitmap frames keep failing: ${eI instanceof Error?eI.message:String(eI)}`))}finally{RI.close()}ZT=0,II.handleFrame(TI,WI,QI)}(nT,RI.image,RI.timestampUs,RI.OR,RI.captureFps);break;case"resize":nT.resize(RI.cssSize);break;case"health":nT.updateHealth(RI.gameFps,RI.pingMs);break;case"hidden":nT.setHidden(RI.hidden);break;case"flush":nT.flushSegment();break;case"cut":nT.cutAtNextFrame();break;case"gameJoined":nT.gameJoined()}}})();', "Worker", void 0, sI.p + "sessionReplayVideo.worker.68c760c1.worker.js")
    }

    function lR(II) {
      return Math.max(2, 2 * Math.floor(II / 2))
    }

    function AR(II) {
      return Math.ceil(II.width / 16) * Math.ceil(II.height / 16)
    }
    class cR {
      constructor(II) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / II
      }
      setMaxFps(II) {
        const RI = 1e3 / II;
        this.nextDueMs += RI - this.intervalMs, this.intervalMs = RI
      }
      shouldKeep(II) {
        return !(II < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = II - this.nextDueMs > this.intervalMs ? II + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class zR {
      constructor(II, RI, sI) {
        this.budgetMsPerSecond = II, this.minFps = RI, this.smoothedCostMs = sI
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(II) {
        const RI = this.paused ? .5 : .05;
        this.smoothedCostMs += (II - this.smoothedCostMs) * RI
      }
      maxFps(II) {
        return this.paused ? .1 : Math.min(II, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class JR {
      static isSupported() {
        const II = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== II && "requestFrame" in II.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(II, RI, sI) {
        this.onFrame = RI, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = II.captureStream(0);
        const WI = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in WI ? WI : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(sI), this.video.requestVideoFrameCallback(this.onVideoFrame)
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
    class qR {
      constructor(II, RI, sI, WI, QI) {
        this.worker = II, this.grab = WI, this.events = QI, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = sI.msPerSecond, this.frameCostFloorMs = sI.frameCostFloorMs, this.budget = new zR(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = RI, this.captureFps = this.budgetedFps(), this.frameLimiter = new cR(this.captureFps)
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
          const RI = new JR(II.canvas, (II => {
            this.onStreamFrame(II)
          }), (II => {
            this.stream === RI && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${II instanceof Error?II.message:String(II)}`))
          }));
          this.stream = RI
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
          RI = this.render;
        if (null === RI) return;
        const sI = performance.now();
        if (null !== this.pendingGrab) {
          if (sI - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(II)) return;
        const WI = {
          startMs: sI,
          timestampUs: Math.round(1e3 * II),
          OR: {
            width: RI.canvas.width,
            height: RI.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, WI) : "bitmap" === this.grab.path ? this.grabBitmap(RI.canvas, WI) : this.grabVideoFrame(RI.canvas, WI)
      }
      requestStreamFrame(II, RI) {
        this.pendingGrab = RI;
        try {
          II.request()
        } catch (sI) {
          return this.pendingGrab = null, void this.grabFailed(sI)
        }
        RI.syncMs = performance.now() - RI.startMs
      }
      grabVideoFrame(II, RI) {
        let sI;
        try {
          sI = new VideoFrame(II, {
            timestamp: RI.timestampUs
          })
        } catch (WI) {
          return void this.grabFailed(WI)
        }
        this.deliver(sI, RI), this.recordCost(Math.max(2 * (performance.now() - RI.startMs), this.frameCostFloorMs))
      }
      grabBitmap(II, RI) {
        const sI = this.grab.cssSize(),
          WI = function(II, RI, sI) {
            const WI = RI.width * RI.height < II.width * II.height ? RI : II;
            let QI = lR(Math.max(WI.width, 64)),
              TI = lR(Math.max(WI.height, 64));
            if (AR({
                width: QI,
                height: TI
              }) > sI) {
              const II = QI,
                RI = TI;
              for (QI = lR(QI * Math.sqrt(16 * sI * 16 / (QI * TI))), TI = lR(QI * RI / II); AR({
                  width: QI,
                  height: TI
                }) > sI;) QI -= 2, TI = lR(QI * RI / II)
            }
            return {
              width: QI,
              height: TI
            }
          }(0 === sI.width ? RI.OR : sI, RI.OR, this.grab.maxMacroblocks);
        this.pendingGrab = RI, createImageBitmap(II, {
          resizeWidth: WI.width,
          resizeHeight: WI.height,
          resizeQuality: "low"
        }).then((II => {
          this.pendingGrab === RI ? (this.pendingGrab = null, this.deliverMeasured(II, RI)) : II.close()
        }), (II => {
          this.pendingGrab === RI && (this.pendingGrab = null, this.grabFailed(II))
        })), RI.syncMs = performance.now() - RI.startMs
      }
      onStreamFrame(II) {
        const RI = this.pendingGrab;
        if (null === RI) return;
        this.pendingGrab = null;
        const sI = performance.now();
        let WI;
        try {
          WI = new VideoFrame(II, {
            timestamp: RI.timestampUs
          })
        } catch (QI) {
          return void this.grabFailed(QI)
        }
        RI.syncMs += performance.now() - sI, this.deliverMeasured(WI, RI)
      }
      deliverMeasured(II, RI) {
        const sI = performance.now();
        this.deliver(II, RI), this.recordCost(Math.max(RI.syncMs + performance.now() - sI, this.frameCostFloorMs))
      }
      deliver(II, RI) {
        const sI = {
          type: "frame",
          image: II,
          timestampUs: RI.timestampUs,
          OR: RI.OR,
          captureFps: RI.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(sI, [II])
        } catch (WI) {
          return II.close(), void this.grabFailed(WI)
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
        const RI = this.budgetMsPerSecond > 0 && this.budget.paused;
        RI !== this.paused && (this.paused = RI, this.events.pausedChanged(RI, this.budget.averageCostMs), RI && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var XR = sI(1605);
    class wR {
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
        const RI = (0, XR.ab)().gameRender();
        if (null === RI || RI.canvas === this.canvas) return RI;
        const sI = null !== this.canvas;
        return this.canvas = RI.canvas, this.observe(RI.canvas, null !== (II = RI.contextEvents) && void 0 !== II ? II : RI.canvas), sI ? this.events.onCanvasSwapped(RI) : this.events.onFirstCanvas(RI), RI
      }
      stop() {
        var II, RI;
        null === (II = this.resizeObserver) || void 0 === II || II.disconnect(), null === (RI = this.listeners) || void 0 === RI || RI.abort()
      }
      observe(II, RI) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: sI
        } = this.listeners;
        RI.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: sI
        }), RI.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: sI
        });
        const WI = II.getBoundingClientRect();
        this.size = {
          width: Math.round(WI.width),
          height: Math.round(WI.height)
        }, this.resizeObserver = new ResizeObserver((II => {
          const RI = II[II.length - 1].contentRect,
            sI = {
              width: Math.round(RI.width),
              height: Math.round(RI.height)
            };
          0 !== sI.width && 0 !== sI.height && (this.size = sI, this.events.onResized(sI))
        })), this.resizeObserver.observe(II)
      }
    }
    const ER = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      kR = 12e4;
    class bR extends Error {
      constructor(II, RI) {
        super(RI), this.reason = II
      }
    }
    class xR {
      constructor(II, RI, sI, WI, QI) {
        this.access = II, this.uploadToken = RI, this.transport = sI, this.callbacks = WI, this.options = QI, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      open(II, RI) {
        this.segments.set(II, {
          journalId: II,
          sequence: RI,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(II, RI) {
        const sI = this.segments.get(II);
        if (void 0 !== sI) {
          sI.parts.push(RI), sI.bytes += RI.bytes.byteLength, !sI.cut && null === sI.totalParts && sI.bytes > this.options.maxHeldBytes / 2 && (sI.cut = !0, this.callbacks.cut());
          for (const II of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(II, "byteCap"), this.downUntilMs = this.options.nowMs() + kR
          }
          this.pump()
        }
      }
      close(II, RI) {
        const sI = this.segments.get(II);
        void 0 !== sI && (sI.totalParts = RI, this.pump())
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
        for (const RI of this.segments.values()) II += RI.bytes;
        return II
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let RI = this.nextWork(); null !== RI; RI = this.nextWork()) try {
            await this.advance(RI)
          } catch (II) {
            const sI = II instanceof bR ? II.reason : "unreachable",
              WI = "unreachable" === sI || "refused" === sI;
            console.warn(`Session replay part joiner failed on video segment ${RI.sequence}; uploading ${WI?"every held segment":"it"} straight to storage.`, II), "unreachable" === sI && (this.downUntilMs = this.options.nowMs() + kR);
            for (const QI of WI ? [...this.segments.values()] : [RI]) this.handBack(QI, sI)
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
        for (let RI = 0; this.owns(II.journalId); RI++) {
          const sI = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: II.sequence,
            parts: II.parts.length
          })));
          if (!this.owns(II.journalId)) return;
          if ("stored" === sI.outcome && sI.stored.parts === II.parts.length) return this.segments.delete(II.journalId), void this.callbacks.stored(II.journalId, II.sequence, sI.stored);
          if ("missing" !== sI.outcome || RI >= 2) throw this.failure(sI);
          for (const RI of sI.parts) {
            if (!this.owns(II.journalId)) return;
            const sI = II.parts[RI];
            if (void 0 === sI) throw new bR("missing", `the joiner asked for part ${RI} of ${II.parts.length}`);
            this.expectHeld(await this.sendPart(II, sI))
          }
        }
      }
      sendPart(II, RI) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: II.sequence,
          index: RI.index,
          meta: {
            ...RI.meta,
            startMs: Math.round(RI.meta.startMs),
            endMs: Math.round(RI.meta.endMs)
          },
          completeUntilUs: RI.completeUntilUs
        }, RI.bytes)))
      }
      expectHeld(II) {
        if ("buffered" !== II.outcome) throw this.failure(II)
      }
      failure(II) {
        if ("refused" === II.outcome) return this.refused = !0, new bR("refused", `refused: ${II.reason}`);
        const RI = "stored" === II.outcome ? "shortStored" : "missing" === II.outcome ? "missing" : "closed";
        return new bR(RI, `answered ${II.outcome}`)
      }
      async request(II) {
        for (let sI = 1;; sI++) {
          try {
            return await II()
          } catch (RI) {
            if (sI >= 3) throw RI
          }
          await this.options.wait(1e3 * 2 ** (sI - 1))
        }
      }
      handBack(II, RI) {
        this.segments.delete(II.journalId) && (this.stats.handBacks[RI]++, this.callbacks.handBack(II.journalId, II.sequence, II.parts, II.totalParts))
      }
    }
    const SR = ZI.c;
    class HR {
      constructor(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = II, this.uploadToken = RI, this.nextTelemetrySequence = sI, this.queuedDomAfter = WI, this.nowMs = QI, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(II, RI, sI, WI, QI) {
        const TI = this.segment(II, RI, sI, WI);
        if (void 0 === QI) return void this.request(TI, 0);
        const eI = QI.then((() => {
          this.stopped || this.segments.get(vR(II, RI)) !== TI || TI.requested || this.request(TI, 0), this.videoDue === eI && (this.videoDue = null)
        }));
        this.videoDue = eI
      }
      async takeDom(II) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, II);
        const RI = this.dom;
        if ((null === RI || void 0 === RI ? void 0 : RI.sequence) !== II) return;
        this.dom = null;
        const sI = await RI.upload;
        return void 0 !== sI && pR(sI, this.nowMs()) ? sI.upload : void 0
      }
      async get(II, RI, sI, WI, QI) {
        const TI = this.segment(II, RI, sI, QI),
          eI = TI.requests.find((II => WI >= II.first && WI < II.end));
        if (void 0 === this.valid(TI, WI) && void 0 !== eI) {
          const II = await eI.answer.catch((() => null));
          if (null !== II && "rejected" in II) return II
        }
        let gI = this.valid(TI, WI);
        if (void 0 === gI) {
          const II = await this.request(TI, WI).answer;
          if ("rejected" in II) return II;
          gI = II[0]
        }
        return gI
      }
      takeTelemetry(II) {
        const RI = this.telemetry;
        if ((null === RI || void 0 === RI ? void 0 : RI.sequence) === II) return this.telemetry = null, pR(RI.GO, this.nowMs()) ? RI.GO.target : void 0
      }
      peek(II, RI, sI) {
        const WI = this.segments.get(vR(II, RI));
        return void 0 === WI ? void 0 : this.valid(WI, sI)
      }
      expire(II, RI, sI) {
        const WI = this.segments.get(vR(II, RI)),
          QI = null === WI || void 0 === WI ? void 0 : WI.GO.get(sI);
        if (void 0 !== WI && void 0 !== QI)
          for (const [TI, eI] of WI.GO) eI.expiresAtMs <= QI.expiresAtMs && WI.GO.delete(TI)
      }
      stop() {
        this.stopped = !0
      }
      forget(II, RI) {
        this.segments.delete(vR(II, RI))
      }
      segment(II, RI, sI, WI) {
        const QI = vR(II, RI);
        let TI = this.segments.get(QI);
        return void 0 === TI && (TI = {
          kind: II,
          sequence: RI,
          contentType: sI,
          slots: WI,
          GO: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(QI, TI)), TI
      }
      valid(II, RI) {
        const sI = II.GO.get(RI);
        return void 0 !== sI && pR(sI, this.nowMs()) ? sI.target : void 0
      }
      telemetryToAskFor() {
        const II = this.nextTelemetrySequence(),
          RI = this.telemetry;
        return this.telemetryAsked === II || null !== RI && RI.sequence === II && pR(RI.GO, this.nowMs()) ? null : II
      }
      domToAskFor() {
        var II;
        const RI = this.queuedDomAfter(this.domTaken);
        return null === RI || RI.sequence === (null === (II = this.dom) || void 0 === II ? void 0 : II.sequence) ? null : RI
      }
      request(II, RI) {
        const sI = RI < II.slots.count ? II.slots.count : RI + 1,
          WI = this.nowMs();
        II.requested = !0;
        const QI = "video" === II.kind ? this.telemetryToAskFor() : null;
        null !== QI && (this.telemetryAsked = QI);
        const TI = "video" === II.kind ? this.domToAskFor() : null,
          eI = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: II.kind,
            sequence: II.sequence,
            contentType: II.contentType,
            parts: {
              first: RI,
              count: sI - RI,
              maxBytes: II.slots.maxBytes
            },
            ...null === QI ? {} : {
              nextTelemetry: {
                sequence: QI,
                maxBytes: SR
              }
            },
            ...null === TI ? {} : {
              dom: TI
            }
          });
        if (null !== TI) {
          const II = eI.then((II => {
            if ("rejected" in II || void 0 === II.domUpload) return;
            const {
              expiresInSecs: RI,
              ...sI
            } = II.domUpload;
            return {
              upload: sI,
              expiresAtMs: WI + 1e3 * RI
            }
          }), (() => {
            var II;
            (null === (II = this.dom) || void 0 === II ? void 0 : II.sequence) === TI.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: TI.sequence,
            upload: II
          }
        }
        const gI = eI.then((sI => {
            var TI, eI;
            if ("rejected" in sI) return sI;
            const gI = WI + 1e3 * sI.expiresInSecs;
            sI.targets.forEach(((sI, WI) => {
              II.GO.set(RI + WI, {
                target: sI,
                expiresAtMs: gI
              })
            }));
            return null !== QI && QI >= this.nextTelemetrySequence() && (null !== (TI = null === (eI = this.telemetry) || void 0 === eI ? void 0 : eI.sequence) && void 0 !== TI ? TI : -1) <= QI && void 0 !== sI.telemetryTarget && (this.telemetry = {
              sequence: QI,
              GO: {
                target: sI.telemetryTarget,
                expiresAtMs: gI
              }
            }), sI.targets
          })),
          MI = {
            first: RI,
            end: sI,
            answer: gI
          };
        II.requests.push(MI);
        const OI = () => {
          II.requests.splice(II.requests.indexOf(MI), 1), null !== QI && this.telemetryAsked === QI && (this.telemetryAsked = null)
        };
        return gI.then(OI, OI), MI
      }
    }

    function pR(II, RI) {
      return II.expiresAtMs - 6e4 > RI
    }

    function vR(II, RI) {
      return `${II}:${RI}`
    }
    const KR = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function rR(II) {
      return new Promise((RI => {
        const sI = () => {
            clearTimeout(WI), window.removeEventListener("online", sI), RI()
          },
          WI = setTimeout(sI, II);
        window.addEventListener("online", sI)
      }))
    }
    const dR = ["video", "dom"],
      jR = "video",
      nR = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      ZR = "an earlier part of its segment was dropped",
      LR = new Set([403, 408, 409, 429]),
      CR = new Set(["RequestTimeout", "IncompleteBody"]);
    class FR {
      constructor(II, RI, sI, WI) {
        this.transport = II, this.uploadToken = RI, this.options = sI, this.callbacks = WI, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new HR(II, RI, (() => {
          var II;
          return null !== (II = this.nextSequence.get("telemetry")) && void 0 !== II ? II : 0
        }), (II => {
          const RI = this.queue.find((RI => "dom" === RI.kind && RI.sequence > II));
          return void 0 === RI ? null : {
            sequence: RI.sequence,
            byteLength: RI.bytes.byteLength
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
            kind: RI,
            sequence: sI,
            meta: WI
          } = II;
          return {
            kind: RI,
            sequence: sI,
            meta: WI
          }
        }))
      }
      openSegment(II, RI, sI, WI) {
        const QI = this.takeSequence(II);
        return this.prefetchTargets(II, QI, RI, sI, WI), QI
      }
      prefetchTargets(II, RI, sI, WI, QI) {
        this.stopped || this.targets.prefetch(II, RI, sI, WI, QI)
      }
      peekTarget(II, RI, sI) {
        return this.targets.peek(II, RI, sI)
      }
      closeSegment(II, RI) {
        this.targets.forget(II, RI), II === jR && this.brokenSegments.delete(RI)
      }
      enqueue(II) {
        var RI, sI, WI;
        const QI = null !== (RI = null !== (sI = null === (WI = II.part) || void 0 === WI ? void 0 : WI.sequence) && void 0 !== sI ? sI : II.sequence) && void 0 !== RI ? RI : null;
        if (this.stopped) return this.callbacks.onDropped(II, "uploader stopped", QI), null;
        if (null !== QI && II.kind === jR && this.brokenSegments.has(QI)) return this.callbacks.onDropped(II, ZR, QI), null;
        "still" === II.kind && this.removeQueued(II.kind);
        const TI = {
            ...II,
            sequence: null !== QI && void 0 !== QI ? QI : this.takeSequence(II.kind)
          },
          eI = this.queue.findIndex(((RI, sI) => (sI > 0 || !this.uploadInFlight) && nR[RI.kind] > nR[II.kind]));
        return this.queue.splice(-1 === eI ? this.queue.length : eI, 0, TI), this.queuedBytes += II.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(TI) ? TI.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const II of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= II.bytes.byteLength, this.callbacks.onDropped(II, "uploader stopped", II.sequence)
      }
      takeSequence(II) {
        var RI;
        const sI = null !== (RI = this.nextSequence.get(II)) && void 0 !== RI ? RI : 0;
        return this.nextSequence.set(II, sI + 1), sI
      }
      removeQueued(II) {
        for (let RI = this.queue.length - 1; RI >= (this.uploadInFlight ? 1 : 0); RI--)
          if (this.queue[RI].kind === II) {
            const [II] = this.queue.splice(RI, 1);
            this.queuedBytes -= II.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const II of dR)
          for (const RI of [!1, !0])
            for (let sI = this.uploadInFlight ? 1 : 0; sI < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const WI = this.queue[sI];
              if (WI.kind !== II || !0 === WI.dropLast && !RI) {
                sI++;
                continue
              }
              const [QI] = this.queue.splice(sI, 1);
              this.queuedBytes -= QI.bytes.byteLength, this.callbacks.onDropped(QI, "backlog over cap", QI.sequence), this.segmentBroken(QI)
            }
      }
      segmentBroken(II) {
        if (void 0 !== II.part && II.kind === jR) {
          this.brokenSegments.add(II.sequence);
          for (let RI = this.queue.length - 1; RI >= (this.uploadInFlight ? 1 : 0); RI--) {
            const sI = this.queue[RI];
            sI.kind === jR && void 0 !== sI.part && sI.sequence === II.sequence && (this.queue.splice(RI, 1), this.queuedBytes -= sI.bytes.byteLength, this.callbacks.onDropped(sI, ZR, sI.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const II = this.queue[0];
            this.uploadInFlight = !0;
            const RI = await this.upload(II);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= II.bytes.byteLength, "uploaded" !== RI.type ? (this.callbacks.onDropped(II, RI.reason, II.sequence), this.segmentBroken(II), "refused" !== RI.type || this.stopped || "telemetry" !== II.kind || (console.warn(`Session replay uploads refused (${RI.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(RI.reason))) : this.callbacks.onUploaded(II, II.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(II) {
        let RI = null,
          sI = 0;
        for (let QI = 1;; QI++) {
          try {
            if (null === RI) {
              const sI = await this.requestTarget(II);
              if ("rejected" in sI) {
                if (!sI.retryable) return {
                  type: "refused",
                  reason: sI.reason
                };
                throw new Error(`rejected for now: ${sI.reason}`)
              }
              RI = sI
            }
            try {
              "put" === RI.type ? await this.transport.put(RI.url, II.bytes, II.contentType, RI.ifNoneMatch) : await this.transport.post(RI.target, II.bytes, II.contentType)
            } catch (WI) {
              if (WI instanceof hI.c && null !== WI.status && WI.status < 500 && !LR.has(WI.status) && (null === WI.storageCode || !CR.has(WI.storageCode))) return console.warn(`Session replay ${II.kind} segment ${II.sequence} refused by storage:`, WI), {
                type: "dropped",
                reason: WI.message
              };
              throw WI
            }
            return {
              type: "uploaded"
            }
          } catch (WI) {
            const QI = WI instanceof Error ? WI.message : String(WI),
              TI = void 0 === II.part ? "" : ` part ${II.part.index}`;
            if (console.warn(`Session replay ${II.kind} segment ${II.sequence}${TI} upload failed:`, WI), WI instanceof hI.c && (403 === WI.status && (RI = null, void 0 !== II.part && this.targets.expire(II.kind, II.sequence, II.part.index)), ++sI >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: QI
            }
          }
          const TI = Math.min(3e4, this.options.baseBackoffMs * 2 ** (QI - 1));
          if (await this.options.wait(TI * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(II) {
        const {
          part: RI
        } = II;
        if (void 0 !== RI) {
          const sI = await this.targets.get(II.kind, II.sequence, II.contentType, RI.index, RI.slots);
          return "rejected" in sI ? sI : {
            type: "post",
            target: sI
          }
        }
        const sI = "dom" === II.kind ? await this.targets.takeDom(II.sequence) : void 0;
        if (void 0 !== sI) return {
          type: "put",
          url: sI.uploadUrl,
          ifNoneMatch: sI.ifNoneMatch
        };
        const WI = "telemetry" === II.kind && II.bytes.byteLength <= SR ? this.targets.takeTelemetry(II.sequence) : void 0;
        if (void 0 !== WI) return {
          type: "post",
          target: WI
        };
        const QI = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: II.kind,
          sequence: II.sequence,
          contentType: II.contentType,
          byteLength: II.bytes.byteLength
        });
        return "rejected" in QI ? QI : {
          type: "put",
          url: QI.uploadUrl,
          ifNoneMatch: QI.ifNoneMatch
        }
      }
    }
    class iR {
      constructor(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = II, this.slots = RI, this.manifest = sI, this.journal = WI, this.cut = QI, this.joiner = TI, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(II, RI) {
        switch (II.type) {
          case "videoSegmentOpened": {
            var sI, WI;
            if (null !== (sI = this.joiner) && void 0 !== sI && sI.accepting) {
              var QI;
              const RI = this.uploader.takeSequence("video");
              this.joiner.open(II.journalId, RI), this.openJournalId = II.journalId, null === (QI = this.journal) || void 0 === QI || QI.videoQueued(II.journalId, RI);
              break
            }
            const TI = this.uploader.openSegment("video", "video/mp4", this.slots, RI);
            this.segments.set(II.journalId, {
              sequence: TI,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = II.journalId, null === (WI = this.journal) || void 0 === WI || WI.videoQueued(II.journalId, TI);
            break
          }
          case "videoPart": {
            var TI;
            if (null !== (TI = this.joiner) && void 0 !== TI && TI.owns(II.journalId)) {
              const {
                index: RI,
                bytes: sI,
                meta: WI,
                completeUntilUs: QI,
                completeUntilIndex: TI
              } = II;
              this.joiner.addPart(II.journalId, {
                index: RI,
                bytes: sI,
                meta: WI,
                completeUntilUs: QI,
                completeUntilIndex: TI
              });
              break
            }
            const RI = this.segments.get(II.journalId);
            void 0 !== RI && this.enqueuePart(II.journalId, RI.sequence, II);
            break
          }
          case "videoSegmentClosed": {
            var eI;
            if (null !== (eI = this.joiner) && void 0 !== eI && eI.owns(II.journalId)) {
              var gI;
              if (this.openJournalId === II.journalId && (this.openJournalId = null), II.parts > 0) this.joiner.close(II.journalId, II.parts);
              else this.joiner.forget(II.journalId), null === (gI = this.journal) || void 0 === gI || gI.videoSettled(II.journalId);
              break
            }
            const RI = this.segments.get(II.journalId);
            if (void 0 === RI) break;
            RI.totalParts = II.parts, this.openJournalId === II.journalId && (this.openJournalId = null), this.maybeDone(II.journalId, RI);
            break
          }
        }
      }
      joinedStored(II, RI, sI) {
        this.manifest.setVideoSegment(RI, sI.meta, null), this.storedWhole.set(RI, II)
      }
      joinedHandedBack(II, RI, sI, WI) {
        const QI = {
          sequence: RI,
          settledParts: 0,
          totalParts: WI,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(II, QI), this.uploader.prefetchTargets("video", RI, "video/mp4", this.slots);
        for (const TI of sI) this.enqueuePart(II, RI, TI)
      }
      enqueuePart(II, RI, sI) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: sI.bytes,
          meta: {
            type: "video",
            meta: sI.meta,
            journalId: II,
            index: sI.index,
            completeUntilUs: sI.completeUntilUs,
            completeUntilIndex: sI.completeUntilIndex
          },
          part: {
            sequence: RI,
            index: sI.index,
            slots: this.slots
          }
        })
      }
      landed(II, RI) {
        if (null !== II.completeUntilUs && II.meta.endMs > II.meta.startMs) {
          var sI, WI;
          const QI = this.segments.get(II.journalId);
          void 0 !== QI && (QI.landedParts = II.index + 1), this.manifest.setVideoSegment(RI, II.meta, II.index + 1), null === (sI = this.journal) || void 0 === sI || sI.videoPartLanded(II.journalId, {
            partsLanded: II.index + 1,
            completeUntilUs: II.completeUntilUs,
            meta: II.meta
          }, null !== (WI = II.completeUntilIndex) && void 0 !== WI ? WI : 0)
        }
        this.settled(II)
      }
      dropped(II) {
        this.settled(II), II.journalId === this.openJournalId && II.journalId !== this.cutJournalId && (this.cutJournalId = II.journalId, this.cut())
      }
      listed(II, RI) {
        if (null !== RI)
          for (const [WI, QI] of this.segments) QI.sequence === II && (QI.listedParts = Math.max(QI.listedParts, RI), this.maybeDone(WI, QI));
        else {
          const RI = this.storedWhole.get(II);
          var sI;
          void 0 !== RI && (this.storedWhole.delete(II), null === (sI = this.journal) || void 0 === sI || sI.videoSettled(RI))
        }
      }
      settled(II) {
        const RI = this.segments.get(II.journalId);
        void 0 !== RI && (RI.settledParts++, this.maybeDone(II.journalId, RI))
      }
      maybeDone(II, RI) {
        if (null === RI.totalParts || RI.settledParts < RI.totalParts) return;
        const sI = RI.listedParts >= RI.landedParts;
        var WI, QI;
        RI.uploaded || (RI.uploaded = !0, this.uploader.closeSegment("video", RI.sequence), sI || null === (WI = this.journal) || void 0 === WI || WI.videoUploaded(II));
        sI && (this.segments.delete(II), null === (QI = this.journal) || void 0 === QI || QI.videoSettled(II))
      }
    }
    var mR = sI(4768),
      VR = sI(6211);
    class DR {
      constructor(II, RI) {
        this.deps = II, this.videoStatus = RI, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new wR({
          onFirstCanvas: II => {
            void 0 === II.noVideo ? this.attachToCanvas(II) : "recorded" === this.videoStatus && (this.deps.debug.videoUnavailableReason = II.noVideo, this.setVideoStatus("unsupported", null))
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
        if (null !== this.deps.videoConfig && "recorded" === this.videoStatus) try {
          this.startVideo(II, this.deps.videoConfig)
        } catch (RI) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", RI), this.videoUnavailable(`video couldn't start: ${RI instanceof Error?RI.message:String(RI)}`)
        }
      }
      startVideo(II, RI) {
        var sI, WI, QI;
        const TI = new OR,
          eI = (0, KI.p)(RI),
          gI = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          MI = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => OI), gI),
          OI = new iR(this.deps.uploader, eI, this.deps.manifest, this.deps.journal, gI, MI);
        TI.onmessage = II => {
          this.onWorkerMessage(II.data, OI)
        }, TI.onerror = II => {
          console.error("Session replay video worker error.", II.message), this.worker === TI && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${II.message||"it didn't load"}`))
        }, this.worker = TI, this.uploads = OI, this.joiner = MI, this.deps.debug.joiner = null !== (sI = null === MI || void 0 === MI ? void 0 : MI.stats) && void 0 !== sI ? sI : null, this.videoStarted = !0, this.deps.stills.start();
        const lI = (0, tI.getOperatingSystem)(),
          AI = (0, BI.b)();
        this.postToWorker({
          type: "init",
          videoConfig: RI,
          partPlan: {
            ...eI,
            partDurationMs: RI.partDurationMs,
            keyframeIntervalMs: RI.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: RI.softwareEncoderPlatforms.includes(lI),
            preferQualityLatency: "ios" === lI
          },
          journalRecordingId: null !== (WI = null === (QI = this.deps.journal) || void 0 === QI ? void 0 : QI.recordingId) && void 0 !== WI ? WI : null
        });
        const cI = function(II, RI, sI, WI) {
          const QI = WI && II.streamGrabEngines.includes(sI) ? "stream" : II.videoFrameGrabPlatforms.includes(RI) ? "videoFrame" : "bitmap";
          return {
            path: QI,
            frameCostFloorMs: Math.max(II.captureFrameCostFloorMs, "stream" === QI ? 2.5 : 0, "ios" === RI ? 3.5 : 0)
          }
        }(RI, lI, AI, JR.isSupported() && !II.renderer.endsWith("webgpu"));
        this.capture = new qR(TI, RI.maxFps, {
          msPerSecond: RI.captureBudgetMsPerSecond,
          frameCostFloorMs: cI.frameCostFloorMs
        }, {
          path: cI.path,
          maxMacroblocks: RI.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: II => {
            this.endVideo(), this.videoStopped("stopped_error", II)
          },
          pausedChanged: VR.j
        }), this.capture.start(II)
      }
      createJoiner(II, RI, sI) {
        return new xR(II, this.deps.recording.uploadToken, new RR(II.url), {
          stored: (II, sI, WI) => {
            RI().joinedStored(II, sI, WI), this.deps.pageExit.segmentLanded()
          },
          handBack: (II, sI, WI, QI) => {
            RI().joinedHandedBack(II, sI, WI, QI)
          },
          cut: sI
        }, {
          wait: rR,
          nowMs: Date.now,
          maxHeldBytes: ER[this.deps.platformType]
        })
      }
      onWorkerMessage(II, RI) {
        var sI, WI, QI, TI;
        switch (II.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            RI.onWorkerMessage(II, "videoSegmentOpened" === II.type ? null === (sI = this.deps.dom()) || void 0 === sI ? void 0 : sI.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(II, document.hidden);
            break;
          case "stats":
            QI = this.deps.debug, TI = II.stats, QI.workerStats.push(TI), QI.workerStats.length > 120 && QI.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(II.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = II.level, null === (WI = this.capture) || void 0 === WI || WI.setMaxFps(II.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, dI.d)(),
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
        var RI, sI;
        null === (RI = this.capture) || void 0 === RI || RI.stop(), this.capture = null, null === (sI = this.worker) || void 0 === sI || sI.terminate(), this.worker = null, this.videoStopped("stopped_error", II)
      }
      videoStopped(II, RI) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = RI, "stopped_error" === II && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(II, RI))
      }
      setVideoStatus(II, RI) {
        this.videoStatus = II, (0, mR.n)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, VR.m)(II, RI)
      }
      maybeLogStats(II) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const RI = Math.round(1e3 * II.encodedFrames / II.windowMs);
        console.warn(`Session replay stats: ${RI} fps encoded, ${II.encodeWidth}x${II.encodeHeight} ${II.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var II;
        null === (II = this.capture) || void 0 === II || II.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const RI = this.worker;
        this.worker = null, setTimeout((() => {
          null === RI || void 0 === RI || RI.terminate()
        }), 15e3)
      }
      postToWorker(II) {
        var RI;
        null === (RI = this.worker) || void 0 === RI || RI.postMessage(II)
      }
    }
    const BR = 3 * ZI.c / 4,
      tR = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var fR = sI(43143);
    const YR = {
        count: 1,
        maxBytes: KI.i
      },
      UR = "image/jpeg";
    class GR {
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZI.d;
        this.uploader = II, this.manifest = RI, this.relay = sI, this.keepalive = WI, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(II, RI) {
        let {
          bytes: sI,
          small: WI,
          atMs: QI
        } = II;
        const TI = sI.byteLength <= YR.maxBytes ? sI : WI;
        null !== TI && (this.latest = {
          bytes: TI,
          small: WI,
          atMs: QI
        }, RI && this.upload())
      }
      upload() {
        var II, RI;
        const sI = this.latest;
        if (this.stopped || null === sI || sI.atMs <= (null !== (II = null === (RI = this.queued) || void 0 === RI ? void 0 : RI.atMs) && void 0 !== II ? II : -1 / 0)) return;
        const WI = this.takeSequence();
        this.queued = {
          atMs: sI.atMs,
          sequence: WI
        }, this.uploader.enqueue({
          kind: "still",
          contentType: UR,
          bytes: sI.bytes,
          meta: {
            type: "still",
            atMs: sI.atMs,
            sequence: WI
          },
          part: {
            sequence: WI,
            index: 0,
            slots: YR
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
        var II, RI, sI, WI;
        const QI = this.latest;
        if (this.stopped || null === QI || QI.atMs <= (null !== (II = null === (RI = this.manifest.contents.still) || void 0 === RI ? void 0 : RI.atMs) && void 0 !== II ? II : -1 / 0)) return;
        const TI = (null === (sI = this.queued) || void 0 === sI ? void 0 : sI.atMs) === QI.atMs ? this.queued : null;
        if (null !== TI && this.keepalive.isInFlight(UR)) return void this.manifest.setStill(QI.atMs, TI.sequence);
        const eI = null !== (WI = null === TI || void 0 === TI ? void 0 : TI.sequence) && void 0 !== WI ? WI : this.nextSequence,
          gI = this.uploader.peekTarget("still", eI, 0);
        if (void 0 !== gI)
          for (const MI of [QI.bytes, QI.small])
            if (null !== MI && this.sendBeacon(gI, MI)) return null === TI && this.takeSequence(), void this.manifest.setStill(QI.atMs, eI)
      }
      sendBeacon(II, RI) {
        var sI, WI;
        const QI = null !== (sI = null === (WI = this.relay) || void 0 === WI ? void 0 : WI.beacon({
          method: "POST",
          url: II.url,
          fields: II.fields
        }, RI, UR, this.keepalive)) && void 0 !== sI ? sI : null;
        if (null !== QI) return QI;
        const {
          form: TI,
          byteLength: eI
        } = (0, fR.i)(II, RI, UR);
        return this.keepalive.sendUploadBeacon(II.url, TI, eI)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const II = this.nextSequence++;
        return this.prefetchNext(), II
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, UR, YR)
      }
    }
    var uR = sI(6220),
      NR = sI(43146),
      aR = sI(43153),
      oR = sI(43155),
      PR = sI(8269),
      yR = sI(8278);

    function hR(II) {
      return 50 * Math.floor(II / 50)
    }
    class Is {
      constructor() {
        this.writer = new PR.c((0, dI.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(II, RI) {
        null !== II && (this.setActionBits(II.getActionBits(), (0, dI.d)()), this.setPointerLocked(II.isPointerLocked(), (0, dI.d)()), this.unsubscribers.push(II.onKey(((II, RI, sI, WI, QI, TI) => {
          const eI = (0, yR.g)(II);
          QI ? this.writer.writeKey(hR(TI), eI, RI, sI, WI) : 0 !== eI && null === (0, yR.j)(II) && this.writer.writeKey(hR(TI), 0, RI, sI, WI)
        })), II.onActions(((II, RI) => {
          this.setActionBits(II, RI)
        })), II.onPointerLock(((II, RI) => {
          this.setPointerLocked(II, RI)
        })))), this.unsubscribers.push((0, XR.S)((() => {
          const II = (0, XR.i)();
          this.writer.writeFrame((0, dI.d)() - II, II), this.framesSinceFpsSample++, RI()
        })))
      }
      writeState(II, RI) {
        this.writer.writeState((0, dI.d)(), {
          backingWidth: II.canvas.width,
          backingHeight: II.canvas.height,
          cssWidth: II.cssWidth,
          cssHeight: II.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: II.renderer,
          pingMs: II.pingMs,
          hidden: RI,
          qualityLevel: II.qualityLevel
        })
      }
      writeEvent(II) {
        this.writer.writeEvent((0, dI.d)(), II)
      }
      sampleFps() {
        const II = performance.now(),
          RI = II - this.lastFpsSampleMs,
          sI = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = II, this.framesSinceFpsSample = 0, 0 === sI || RI <= 0 ? null : 1e3 * sI / RI
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const II = this.writer.chunkStartMs,
          RI = (0, dI.d)(),
          sI = this.writer.takeChunk(RI);
        return 0 !== this.actionBits && this.writer.writeActions(RI, this.actionBits), this.pointerLocked && this.writer.writeEvent(RI, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: sI,
          startMs: II,
          endMs: RI
        }
      }
      stop() {
        for (const II of this.unsubscribers) II();
        this.unsubscribers = []
      }
      setPointerLocked(II, RI) {
        II !== this.pointerLocked && (this.pointerLocked = II, this.writer.writeEvent(RI, II ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(II, RI) {
        II !== this.actionBits && (this.actionBits = II, this.writer.writeActions(hR(RI), II))
      }
    }
    var Rs = sI(6229),
      ss = sI(43161);
    class Ws {
      constructor(II, RI) {
        var sI;
        this.recording = II, this.telemetry = new Is, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const WI = RI.dryRun ? null : null !== (sI = II.partJoiner) && void 0 !== sI ? sI : null,
          QI = null === WI ? null : (0, yI.g)(sR(WI)),
          eI = RI.dryRun ? new fR.b : new fR.e((0, nI.d)().segmentUploadUrl, {
            relay: QI
          }),
          MI = RI.dryRun ? function(II) {
            var RI, sI, WI, QI;
            const eI = TI[II],
              gI = uI("replayLowMemoryFps");
            return {
              ...eI,
              maxFps: null !== (RI = uI("replayMaxFps")) && void 0 !== RI ? RI : eI.maxFps,
              maxMacroblocks: null !== (sI = uI("replayMaxMacroblocks")) && void 0 !== sI ? sI : eI.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (WI = uI("replayCaptureBudgetMs")) && void 0 !== WI ? WI : eI.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (QI = uI("replayCaptureCostFloorMs")) && void 0 !== QI ? QI : eI.captureFrameCostFloorMs,
              softwareEncoderPlatforms: NI("replayEncoder", "software", "hardware", eI.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: NI("replayGrab", "videoFrame", "bitmap", eI.videoFrameGrabPlatforms),
              streamGrabEngines: aI(eI.streamGrabEngines),
              lowMemoryVideo: null === gI ? eI.lowMemoryVideo : {
                ...eI.lowMemoryVideo,
                maxFps: gI
              }
            }
          }(RI.platformType) : II.videoConfig && (OI = II.videoConfig, lI = RI.platformType, {
            ...TI[lI],
            ...OI
          });
        var OI, lI;
        const AI = (0, Rs.d)(MI);
        this.videoConfig = MI && (0, Rs.k)(MI), (0, mR.n)("recorded" === AI ? "video" : "dom_only", II), this.manifest = new mI(II.recordingId, II.uploadToken, !RI.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: II.expiresAtMs - 6e4,
          onSend: II => {
            var RI;
            null === (RI = this.journal) || void 0 === RI || RI.manifestSent(II)
          },
          onListed: II => {
            let {
              list: RI,
              value: sI
            } = II;
            var WI, QI;
            if ("videoSegments" === RI) null === (WI = this.video.uploads) || void 0 === WI || WI.listed(sI.sequence, null !== (QI = sI.parts) && void 0 !== QI ? QI : null);
            else if ("telemetrySegments" === RI) {
              var TI;
              null === (TI = this.journal) || void 0 === TI || TI.telemetrySettled(sI.sequence)
            } else {
              var eI;
              null === (eI = this.journal) || void 0 === eI || eI.domSettled(sI.sequence)
            }
          }
        }), !RI.dryRun && oR.c.supported && (this.journal = new TR(new oR.c, II, this.manifest.contents, (0, nI.d)())), this.debug = function() {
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
        }(), this.uploader = new FR(eI, II.uploadToken, {
          ...KR,
          maxBacklogBytes: tR[RI.platformType],
          wait: rR
        }, {
          onUploaded: (II, RI) => {
            var sI;
            this.debug.uploadedBytesByKind[II.kind] = (null !== (sI = this.debug.uploadedBytesByKind[II.kind]) && void 0 !== sI ? sI : 0) + II.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(II.meta, RI, II.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (II, RI, sI) => {
            var WI;
            if (console.warn(`Session replay dropped a ${II.kind} segment: ${RI}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === II.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (WI = this.video.uploads) || void 0 === WI || WI.dropped(II.meta);
            else if ("still" === II.meta.type) this.stills.dropped(II.meta);
            else if ("telemetry" === II.meta.type && null !== sI) {
              var QI;
              null === (QI = this.journal) || void 0 === QI || QI.telemetrySettled(sI)
            } else if ("dom" === II.meta.type && null !== sI) {
              var TI;
              null === (TI = this.journal) || void 0 === TI || TI.domSettled(sI)
            }
          },
          onStopped: II => {
            this.stop(`uploads refused: ${II}`)
          }
        }), this.stills = new GR(this.uploader, this.manifest, QI), this.pageExit = new eR({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var II, RI;
            null === (II = this.dom) || void 0 === II || II.cut(), null === (RI = this.dom) || void 0 === RI || RI.cutAfterNextBatch()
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
        }), this.video = new DR({
          recording: II,
          videoConfig: this.videoConfig,
          joinerAccess: WI,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: RI.dryRun ? {
            logStats: !0 === YI.j.getItem("replayLogStats")
          } : GI,
          platformType: RI.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, AI);
        const cI = RI.dryRun ? function() {
          var II;
          const RI = null !== (II = (0, UI.d)() ? fI.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== II ? II : YI.j.getItem("replayPostHogHost");
          return "string" === typeof RI && RI.length > 0 ? {
            apiHost: RI,
            projectApiKey: "dry-run"
          } : null
        }() : II.posthog;
        if (this.ownFpsMonitor = null === cI ? new ss.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, gI.m.subscribe("sessionReplayLowFps", (II => {
            let {
              low: RI
            } = II;
            this.isStopped || this.onLowFps(RI)
          })), gI.m.subscribe("sessionReplayStayProgress", (II => {
            !this.isStopped && this.manifest.updateCurrentStay(II) && this.manifest.sendSoon()
          })), gI.m.subscribe("sessionReplayGameQuit", (II => {
            let {
              reasons: RI,
              gameName: sI
            } = II;
            RI.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(sI) && this.pageExit.sendManifest()
          })), null !== RI.currentGame && (this.listStay(RI.currentGame), gI.m.QA("sessionReplayStayOpened", RI.currentGame.gameNameWithVariation)), this.start(II.expiresAtMs), this.dom = null, null !== cI) {
          const sI = new pI(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: II => this.isStopped || this.pageExit.isHiding || document.hidden && !II
          }, this.journal, new vI.b, RI.dryRun ? null : new DI(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = sI, (0, VR.d)({
            recording: II,
            posthog: cI,
            videoStatus: this.video.videoStatus,
            dryRun: RI.dryRun,
            onDomBatch: II => {
              sI.add(II)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var II, RI;
        return null !== (II = null === (RI = this.videoConfig) || void 0 === RI ? void 0 : RI.manifestIntervalMs) && void 0 !== II ? II : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(II) {
        const {
          lobbyName: RI,
          ...sI
        } = II;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === RI ? sI : {
          ...sI,
          lobbyName: RI
        })
      }
      gameJoined(II) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(II), gI.m.QA("sessionReplayStayOpened", II.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(II, RI) {
        this.isStopped || (this.manifest.addCreatorGrant(II, RI), this.manifest.send())
      }
      onLowFps(II) {
        this.lowFpsOpen = II, II && this.manifest.flagCurrentGame("lowFps")
      }
      start(II) {
        const RI = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var II;
          this.flushTelemetry(), null === (II = this.dom) || void 0 === II || II.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, II - Date.now() - 6e4))), this.pageExit.listen(RI), this.telemetry.attach((0, aR.d)(), (() => {
          var II;
          null === (II = this.video.capture) || void 0 === II || II.onAfterRender()
        }));
        for (const sI of ["error", "unhandledrejection"]) window.addEventListener(sI, (II => {
          (0, NR.c)(II) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: RI
        });
        (0, Rs.h)((() => {
          this.video.onCellular()
        }), RI), null !== this.journal && (0, uR.b)(RI)
      }
      stop(II) {
        var RI, sI;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${II}`), this.debug.stoppedReason = II, this.lifetime.abort();
          for (const II of this.timers) clearTimeout(II);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, VR.q)(), this.telemetry.stop(), this.flushTelemetry(), null === (RI = this.dom) || void 0 === RI || RI.cut(), null === (sI = this.dom) || void 0 === sI || sI.close(), this.video.endVideo(), this.manifest.send(), (0, mR.n)("events_only", this.recording)
        }
      }
      onStateTick() {
        var II, RI;
        const sI = this.video.canvasWatch.check();
        if (null === sI) return;
        const {
          cssSize: WI
        } = this.video.canvasWatch, QI = eI.c.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (II = sI.backing) && void 0 !== II ? II : sI.canvas,
          cssWidth: WI.width,
          cssHeight: WI.height,
          renderer: sI.renderer,
          pingMs: QI,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= BR && this.flushTelemetry();
        const TI = this.telemetry.sampleFps(),
          gI = document.hidden ? null : TI;
        if (null === (RI = this.ownFpsMonitor) || void 0 === RI || RI.addSample(gI, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: gI,
            pingMs: QI
          }), null !== this.video.capture) {
          const {
            averageMs: II,
            fps: RI,
            grabPath: sI
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: II,
            budgetFps: RI,
            grabPath: sI
          }
        }
      }
      onSegmentUploaded(II, RI, sI) {
        var WI;
        if ("video" === II.type) null === (WI = this.video.uploads) || void 0 === WI || WI.landed(II, RI);
        else if ("still" === II.type) this.stills.landed(II);
        else if ("dom" === II.type) {
          var QI;
          null === (QI = this.journal) || void 0 === QI || QI.domLanded(RI, II.chunk), this.manifest.addDomSegment({
            sequence: RI,
            ...II.chunk
          })
        } else {
          var TI;
          null === (TI = this.journal) || void 0 === TI || TI.telemetryLanded(RI, sI, II.startMs, II.endMs), this.manifest.addTelemetrySegment(RI, II.startMs, II.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: II,
          startMs: RI,
          endMs: sI
        } = this.telemetry.takeChunk(), WI = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: II,
          meta: {
            type: "telemetry",
            startMs: RI,
            endMs: sI
          }
        });
        var QI;
        null !== WI && (null === (QI = this.journal) || void 0 === QI || QI.telemetryQueued(WI, II, RI, sI));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  36592: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI,
      i: () => QI,
      j: () => gI,
      m: () => TI,
      q: () => eI
    });
    const WI = 4194304,
      QI = 16777216,
      TI = 25,
      eI = 4096,
      gI = 8192
  },
  36586: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      c: () => MI,
      f: () => QI,
      i: () => gI,
      j: () => eI,
      m: () => lI,
      n: () => OI,
      r: () => AI
    });
    var WI = sI(36592);
    const QI = "/v1/part",
      TI = "/v1/finish",
      eI = "/v1/release",
      gI = "/v1/relay",
      MI = WI.e,
      OI = 6e4,
      lI = 15e3;

    function AI(II) {
      return Math.ceil(II / 16384 * 1e3)
    }
  },
  8269: (II, RI, sI) => {
    sI.d(RI, {
      c: () => KI,
      g: () => rI
    });
    var WI = sI(8278);
    const QI = 827609666,
      TI = 2,
      eI = 1,
      gI = 13,
      MI = 1,
      OI = 2,
      lI = 3,
      AI = 4,
      cI = 5,
      zI = 7,
      JI = 19,
      qI = 6,
      XI = 7,
      wI = 7,
      EI = 1,
      kI = 2,
      bI = 4,
      xI = 65535,
      SI = 10,
      HI = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      pI = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function vI(II) {
      return Math.max(0, Math.min(xI, Math.round(II)))
    }
    class KI {
      constructor(II) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(II)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - gI
      }
      writeFrame(II, RI) {
        this.reserve(zI);
        const sI = this.view,
          WI = this.length;
        sI.setUint8(WI, MI), sI.setUint32(WI + 1, this.timeUnits(II), !0), sI.setUint16(WI + 5, vI(100 * RI), !0), this.length += zI
      }
      writeState(II, RI) {
        this.reserve(JI);
        const sI = this.view,
          WI = this.length;
        sI.setUint8(WI, OI), sI.setUint32(WI + 1, this.timeUnits(II), !0), sI.setUint16(WI + 5, vI(RI.backingWidth), !0), sI.setUint16(WI + 7, vI(RI.backingHeight), !0), sI.setUint16(WI + 9, vI(RI.cssWidth), !0), sI.setUint16(WI + 11, vI(RI.cssHeight), !0), sI.setUint16(WI + 13, vI(100 * RI.devicePixelRatio), !0), sI.setUint8(WI + 15, HI.indexOf(RI.renderer)), sI.setUint16(WI + 16, null === RI.pingMs ? xI : vI(Math.min(RI.pingMs, xI - 1)), !0), sI.setUint8(WI + 18, (RI.hidden ? 1 : 0) | (7 & RI.qualityLevel) << 1), this.length += JI
      }
      writeEvent(II, RI) {
        this.reserve(qI);
        const sI = this.length;
        this.view.setUint8(sI, lI), this.view.setUint32(sI + 1, this.timeUnits(II), !0), this.view.setUint8(sI + 5, pI.indexOf(RI)), this.length += qI
      }
      writeActions(II, RI) {
        this.reserve(XI);
        const sI = this.length;
        this.view.setUint8(sI, AI), this.view.setUint32(sI + 1, this.timeUnits(II), !0), this.view.setUint16(sI + 5, RI, !0), this.length += XI
      }
      writeKey(II, RI, sI, WI, QI) {
        this.reserve(wI);
        const TI = this.length;
        this.view.setUint8(TI, cI), this.view.setUint32(TI + 1, this.timeUnits(II), !0), this.view.setUint8(TI + 5, RI), this.view.setUint8(TI + 6, (sI ? EI : 0) | (WI ? kI : 0) | (QI ? bI : 0)), this.length += wI
      }
      takeChunk(II) {
        const RI = this.buffer.slice(0, this.length);
        return this.startChunk(II), RI
      }
      startChunk(II) {
        this.baseEpochMs = II, this.view.setUint32(0, QI, !0), this.view.setUint8(4, TI), this.view.setFloat64(5, II, !0), this.length = gI
      }
      timeUnits(II) {
        return Math.max(0, Math.round((II - this.baseEpochMs) * SI))
      }
      reserve(II) {
        if (this.length + II <= this.buffer.byteLength) return;
        const RI = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(RI).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = RI, this.view = new DataView(RI)
      }
    }

    function rI(II) {
      const RI = new DataView(II),
        sI = II.byteLength < gI ? 0 : RI.getUint8(4);
      if (sI < eI || sI > TI || RI.getUint32(0, !0) !== QI) throw new Error(`Not a version ${eI}-${TI} replay telemetry chunk`);
      const vI = RI.getFloat64(5, !0),
        KI = {
          baseEpochMs: vI,
          inputRecorded: sI >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        rI = II => vI + RI.getUint32(II, !0) / SI;
      let dI = gI;
      for (; dI < II.byteLength;) {
        const II = RI.getUint8(dI);
        if (II === MI) KI.frames.push({
          atMs: rI(dI + 1),
          cpuFrameMs: RI.getUint16(dI + 5, !0) / 100
        }), dI += zI;
        else if (II === OI) {
          var jI;
          const II = RI.getUint16(dI + 16, !0),
            sI = RI.getUint8(dI + 18);
          KI.states.push({
            atMs: rI(dI + 1),
            backingWidth: RI.getUint16(dI + 5, !0),
            backingHeight: RI.getUint16(dI + 7, !0),
            cssWidth: RI.getUint16(dI + 9, !0),
            cssHeight: RI.getUint16(dI + 11, !0),
            devicePixelRatio: RI.getUint16(dI + 13, !0) / 100,
            renderer: null !== (jI = HI[RI.getUint8(dI + 15)]) && void 0 !== jI ? jI : "unknown",
            pingMs: II === xI ? null : II,
            hidden: 1 === (1 & sI),
            qualityLevel: sI >> 1 & 7
          }), dI += JI
        } else if (II === lI) {
          var nI;
          KI.events.push({
            atMs: rI(dI + 1),
            event: null !== (nI = pI[RI.getUint8(dI + 5)]) && void 0 !== nI ? nI : "none"
          }), dI += qI
        } else if (II === AI && KI.inputRecorded) KI.actions.push({
          atMs: rI(dI + 1),
          bits: RI.getUint16(dI + 5, !0)
        }), dI += XI;
        else {
          if (II !== cI || !KI.inputRecorded) throw new Error(`Unknown replay telemetry record type ${II} at byte ${dI}`);
          {
            var ZI;
            const II = RI.getUint8(dI + 6);
            KI.keys.push({
              atMs: rI(dI + 1),
              code: null !== (ZI = WI.c[RI.getUint8(dI + 5)]) && void 0 !== ZI ? ZI : WI.c[0],
              down: 0 !== (II & EI),
              bound: 0 !== (II & kI),
              inPlay: 0 !== (II & bI)
            }), dI += wI
          }
        }
      }
      return KI
    }
  },
  38866: II => {
    II.exports = function(II, RI, sI, WI) {
      var QI = self || window;
      try {
        try {
          var TI;
          try {
            TI = new QI.Blob([II])
          } catch (OI) {
            (TI = new(QI.BlobBuilder || QI.WebKitBlobBuilder || QI.MozBlobBuilder || QI.MSBlobBuilder)).append(II), TI = TI.getBlob()
          }
          var eI = QI.URL || QI.webkitURL,
            gI = eI.createObjectURL(TI),
            MI = new QI[RI](gI, sI);
          return eI.revokeObjectURL(gI), MI
        } catch (OI) {
          return new QI[RI]("data:application/javascript,".concat(encodeURIComponent(II)), sI)
        }
      } catch (OI) {
        if (!WI) throw Error("Inline worker is not supported");
        return new QI[RI](WI, sI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);