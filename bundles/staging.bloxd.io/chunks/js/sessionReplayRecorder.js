export const id = 64;
export const ids = [64];
export const modules = {
  41419: (XX, RX, CX) => {
    function fX() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function aX(XX) {
      return XX instanceof Uint8Array && (!fX() || !Buffer.isBuffer(XX))
    }

    function nX(XX) {
      return XX instanceof ArrayBuffer
    }

    function AX(XX) {
      return !!fX() && Buffer.isBuffer(XX)
    }
    var oX = CX(41421).e,
      iX = CX(41426).b,
      LX = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    RX.c = function(XX) {
      if (!aX(XX) && !nX(XX) && !AX(XX)) throw new TypeError(LX);
      var RX = !1,
        CX = !1;
      aX(XX) ? RX = !0 : nX(XX) && (CX = !0, XX = new Uint8Array(XX));
      var fX, oX, cX, dX = new iX(XX),
        hX = dX.maxCompressedLength();
      if (RX ? (fX = new Uint8Array(hX), cX = dX.compressToBuffer(fX)) : CX ? (fX = new ArrayBuffer(hX), oX = new Uint8Array(fX), cX = dX.compressToBuffer(oX)) : (fX = Buffer.alloc(hX), cX = dX.compressToBuffer(fX)), !fX.slice) {
        var PX = new Uint8Array(Array.prototype.slice.call(fX, 0, cX));
        if (RX) return PX;
        if (CX) return PX.buffer;
        throw new Error("Not implemented")
      }
      return fX.slice(0, cX)
    }
  },
  41426: (XX, RX) => {
    var CX = new Array(15);

    function fX(XX, RX) {
      return 506832829 * XX >>> RX
    }

    function aX(XX, RX) {
      return XX[RX] + (XX[RX + 1] << 8) + (XX[RX + 2] << 16) + (XX[RX + 3] << 24)
    }

    function nX(XX, RX, CX) {
      return XX[RX] === XX[CX] && XX[RX + 1] === XX[CX + 1] && XX[RX + 2] === XX[CX + 2] && XX[RX + 3] === XX[CX + 3]
    }

    function AX(XX, RX, CX, fX, aX) {
      return CX <= 60 ? (fX[aX] = CX - 1 << 2, aX += 1) : CX < 256 ? (fX[aX] = 240, fX[aX + 1] = CX - 1, aX += 2) : (fX[aX] = 244, fX[aX + 1] = CX - 1 & 255, fX[aX + 2] = CX - 1 >>> 8, aX += 3),
        function(XX, RX, CX, fX, aX) {
          var nX;
          for (nX = 0; nX < aX; nX++) CX[fX + nX] = XX[RX + nX]
        }(XX, RX, fX, aX, CX), aX + CX
    }

    function oX(XX, RX, CX, fX) {
      return fX < 12 && CX < 2048 ? (XX[RX] = 1 + (fX - 4 << 2) + (CX >>> 8 << 5), XX[RX + 1] = 255 & CX, RX + 2) : (XX[RX] = 2 + (fX - 1 << 2), XX[RX + 1] = 255 & CX, XX[RX + 2] = CX >>> 8, RX + 3)
    }

    function iX(XX, RX, CX, fX) {
      for (; fX >= 68;) RX = oX(XX, RX, CX, 64), fX -= 64;
      return fX > 64 && (RX = oX(XX, RX, CX, 60), fX -= 60), oX(XX, RX, CX, fX)
    }

    function LX(XX, RX, oX, LX, cX) {
      for (var dX = 1; 1 << dX <= oX && dX <= 14;) dX += 1;
      var hX = 32 - (dX -= 1);
      "undefined" === typeof CX[dX] && (CX[dX] = new Uint16Array(1 << dX));
      var PX, GX = CX[dX];
      for (PX = 0; PX < GX.length; PX++) GX[PX] = 0;
      var NX, eX, bX, QX, TX, uX, jX, SX, zX, WX, ZX = RX + oX,
        JX = RX,
        pX = RX,
        BX = !0;
      if (oX >= 15)
        for (NX = ZX - 15, bX = fX(aX(XX, RX += 1), hX); BX;) {
          uX = 32, QX = RX;
          do {
            if (eX = bX, jX = uX >>> 5, uX += 1, QX = (RX = QX) + jX, RX > NX) {
              BX = !1;
              break
            }
            bX = fX(aX(XX, QX), hX), TX = JX + GX[eX], GX[eX] = RX - JX
          } while (!nX(XX, RX, TX));
          if (!BX) break;
          cX = AX(XX, pX, RX - pX, LX, cX);
          do {
            for (SX = RX, zX = 4; RX + zX < ZX && XX[RX + zX] === XX[TX + zX];) zX += 1;
            if (RX += zX, cX = iX(LX, cX, SX - TX, zX), pX = RX, RX >= NX) {
              BX = !1;
              break
            }
            GX[fX(aX(XX, RX - 1), hX)] = RX - 1 - JX, TX = JX + GX[WX = fX(aX(XX, RX), hX)], GX[WX] = RX - JX
          } while (nX(XX, RX, TX));
          if (!BX) break;
          bX = fX(aX(XX, RX += 1), hX)
        }
      return pX < ZX && (cX = AX(XX, pX, ZX - pX, LX, cX)), cX
    }

    function cX(XX) {
      this.array = XX
    }
    cX.prototype.maxCompressedLength = function() {
      var XX = this.array.length;
      return 32 + XX + Math.floor(XX / 6)
    }, cX.prototype.compressToBuffer = function(XX) {
      var RX, CX = this.array,
        fX = CX.length,
        aX = 0,
        nX = 0;
      for (nX = function(XX, RX, CX) {
          do {
            RX[CX] = 127 & XX, (XX >>>= 7) > 0 && (RX[CX] += 128), CX += 1
          } while (XX > 0);
          return CX
        }(fX, XX, nX); aX < fX;) nX = LX(CX, aX, RX = Math.min(fX - aX, 65536), XX, nX), aX += RX;
      return nX
    }, RX.b = cX
  },
  41421: (XX, RX) => {
    var CX = [0, 255, 65535, 16777215, 4294967295];

    function fX(XX, RX, CX, fX, aX) {
      var nX;
      for (nX = 0; nX < aX; nX++) CX[fX + nX] = XX[RX + nX]
    }

    function aX(XX, RX, CX, fX) {
      var aX;
      for (aX = 0; aX < fX; aX++) XX[RX + aX] = XX[RX - CX + aX]
    }

    function nX(XX) {
      this.array = XX, this.pos = 0
    }
    nX.prototype.readUncompressedLength = function() {
      for (var XX, RX, CX = 0, fX = 0; fX < 32 && this.pos < this.array.length;) {
        if (XX = this.array[this.pos], this.pos += 1, (RX = 127 & XX) << fX >>> fX !== RX) return -1;
        if (CX |= RX << fX, XX < 128) return CX;
        fX += 7
      }
      return -1
    }, nX.prototype.uncompressToBuffer = function(XX) {
      for (var RX, nX, AX, oX, iX = this.array, LX = iX.length, cX = this.pos, dX = 0; cX < iX.length;)
        if (RX = iX[cX], cX += 1, 0 === (3 & RX)) {
          if ((nX = 1 + (RX >>> 2)) > 60) {
            if (cX + 3 >= LX) return !1;
            AX = nX - 60, nX = 1 + ((nX = iX[cX] + (iX[cX + 1] << 8) + (iX[cX + 2] << 16) + (iX[cX + 3] << 24)) & CX[AX]), cX += AX
          }
          if (cX + nX > LX) return !1;
          fX(iX, cX, XX, dX, nX), cX += nX, dX += nX
        } else {
          switch (3 & RX) {
            case 1:
              nX = 4 + (RX >>> 2 & 7), oX = iX[cX] + (RX >>> 5 << 8), cX += 1;
              break;
            case 2:
              if (cX + 1 >= LX) return !1;
              nX = 1 + (RX >>> 2), oX = iX[cX] + (iX[cX + 1] << 8), cX += 2;
              break;
            case 3:
              if (cX + 3 >= LX) return !1;
              nX = 1 + (RX >>> 2), oX = iX[cX] + (iX[cX + 1] << 8) + (iX[cX + 2] << 16) + (iX[cX + 3] << 24), cX += 4
          }
          if (0 === oX || oX > dX) return !1;
          aX(XX, dX, oX, nX), dX += nX
        } return !0
    }, RX.e = nX
  },
  41410: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      SessionReplayRecorder: () => fC
    });
    const fX = {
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
      aX = {
        ...fX,
        maxFps: 15,
        bitrate: 5e5,
        maxMacroblocks: 2040,
        captureBudgetMsPerSecond: 60,
        skipLowMemoryDevices: !0
      },
      nX = {
        desktop: fX,
        mobile: aX,
        tablet: aX
      };
    var AX = CX(3897),
      oX = CX(27);
    const iX = 4194304,
      LX = 16777216;
    var cX = CX(4632);
    const dX = [2, 4, 9, 3],
      hX = cX.i,
      PX = [hX.MouseInteraction, hX.MouseMove, hX.TouchMove],
      GX = [hX.MouseMove, hX.MouseInteraction, hX.Scroll, hX.ViewportResize, hX.Input, hX.TouchMove, hX.MediaInteraction, hX.Drag],
      NX = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function eX(XX) {
      if ("object" !== typeof XX || null === XX || Array.isArray(XX)) return !1;
      const RX = XX.timestamp;
      return "number" === typeof RX && RX > 0 && RX <= 864e13
    }

    function bX(XX) {
      var RX;
      return XX.type === cX.e.IncrementalSnapshot ? null === (RX = XX.data) || void 0 === RX ? void 0 : RX.source : void 0
    }
    class QX {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(XX) {
        this.eventCount++;
        const RX = bX(XX);
        this.timestamps.push(XX.timestamp), this.active.push(function(XX) {
          var RX;
          return GX.includes(bX(XX)) || XX.type === cX.e.Custom && (null === (RX = XX.data) || void 0 === RX ? void 0 : RX.tag) === cX.m.active
        }(XX));
        const CX = function(XX) {
          var RX;
          const CX = XX.data;
          if (XX.type === cX.e.Custom && "$json_ld" === (null === CX || void 0 === CX ? void 0 : CX.tag)) return;
          const fX = "string" === typeof(null === CX || void 0 === CX ? void 0 : CX.href) ? CX.href.trim() : void 0,
            aX = "string" === typeof(null === CX || void 0 === CX || null === (RX = CX.payload) || void 0 === RX ? void 0 : RX.href) ? CX.payload.href.trim() : void 0;
          return fX || aX || void 0
        }(XX);
        CX && this.addUrl(CX), RX === hX.MouseInteraction && dX.includes(XX.data.type) && this.clickCount++, RX === hX.Input && this.keypressCount++, PX.includes(RX) && this.mouseActivityCount++;
        const fX = XX.data;
        if (XX.type === cX.e.Plugin && "rrweb/console@1" === (null === fX || void 0 === fX ? void 0 : fX.plugin)) {
          var aX;
          const XX = NX.get(null === (aX = fX.payload) || void 0 === aX ? void 0 : aX.level);
          "warn" === XX ? this.consoleWarnCount++ : "error" === XX ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(XX) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: XX,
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
      addUrl(XX) {
        const RX = XX.slice(0, 4096);
        this.firstUrl ??= RX, this.urls.size < 25 && !this.urls.has(RX) && this.urlsLength + RX.length <= 8192 && (this.urls.add(RX), this.urlsLength += RX.length)
      }
      activeMs() {
        var XX;
        const RX = this.timestamps.map(((XX, RX) => RX)).sort(((XX, RX) => this.timestamps[XX] - this.timestamps[RX]));
        let CX = 0,
          fX = null,
          aX = 0;
        for (const AX of RX) {
          const XX = this.timestamps[AX],
            RX = this.active[AX],
            oX = !fX || RX && !fX.isActive || fX.isActive && aX + 5e3 < XX;
          var nX;
          if (aX = RX ? XX : aX, oX) null !== (nX = fX) && void 0 !== nX && nX.isActive && (CX += Math.max(1, fX.end - fX.start)), fX = {
            start: XX,
            end: XX,
            isActive: RX
          };
          else fX.end = XX
        }
        return null !== (XX = fX) && void 0 !== XX && XX.isActive && (CX += Math.max(1, fX.end - fX.start)), Math.floor(CX)
      }
    }
    const TX = 5592405.333333333;
    class uX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = XX, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new QX, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get yd() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(XX) {
        const RX = XX.events.filter(eX),
          CX = RX.map((RX => JSON.stringify([XX.windowId, RX]) + "\n"));
        if (0 === CX.length) return [];
        const fX = [],
          aX = CX.reduce(((XX, RX) => XX + RX.length), 0);
        !this.yd && this.chars + aX > this.chunkChars && fX.push(this.finish());
        let nX = !1;
        return RX.forEach(((XX, RX) => {
          const aX = CX[RX];
          !this.yd && this.chars + aX.length > this.chunkChars && (fX.push(this.finish()), nX = !1), nX || (this.counter.addMessage(), nX = !0), this.counter.addEvent(XX), this.lines.push(aX), this.chars += aX.length, this.startMs = Math.min(this.startMs, XX.timestamp), this.endMs = Math.max(this.endMs, XX.timestamp), this.holdsSnapshot ||= XX.type === cX.e.FullSnapshot || XX.type === cX.e.Meta
        })), fX.filter((XX => null !== XX))
      }
      finish() {
        if (this.yd) return null;
        const {
          startMs: XX,
          endMs: RX,
          counter: CX,
          holdsSnapshot: fX,
          chunkIndex: aX,
          tailedChars: nX
        } = this, AX = {
          text: this.lines.join(""),
          startMs: XX,
          endMs: RX,
          counter: CX,
          holdsSnapshot: fX,
          chunkIndex: aX,
          tailedChars: nX
        };
        return this.reset(), AX
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > TX) return null;
        const XX = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, XX
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new QX, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function jX(XX) {
      let {
        text: RX
      } = XX;
      return RX.length <= TX
    }

    function SX(XX) {
      const {
        text: RX,
        startMs: CX,
        endMs: fX,
        counter: aX,
        chunkIndex: nX,
        tailedChars: AX
      } = XX;
      return AX !== RX.length && jX(XX) ? {
        chunkIndex: nX,
        fromChar: AX,
        text: RX.slice(AX),
        startMs: CX,
        endMs: fX,
        summary: aX.finish(0)
      } : null
    }

    function zX(XX, RX) {
      let {
        startMs: CX,
        endMs: fX,
        counter: aX,
        holdsSnapshot: nX
      } = XX, {
        bytes: AX,
        inflatedBytes: oX
      } = RX;
      return AX.byteLength > iX || oX > LX ? (console.warn(`Session replay: dropped a ${oX}-byte page recording chunk, over the size limits`), null) : {
        bytes: AX,
        startMs: CX,
        endMs: fX,
        summary: aX.finish(oX),
        holdsSnapshot: nX
      }
    }
    var WX = CX(41417);
    class ZX {
      constructor(XX, RX, CX, fX) {
        this.uploader = XX, this.timing = RX, this.journal = CX, this.packer = fX, this.writer = new uX, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(XX) {
        this.pack(this.writer.add(XX)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const RX = this.journal;
        null === RX || null !== this.tailTimer || this.writer.yd || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const XX = this.writer.takeTail();
          null !== XX && RX.domTail(XX)
        }), 3e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const XX = this.writer.finish();
        this.pack(null === XX ? [] : [XX])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.yd) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const XX = this.packing[this.packing.length - 1];
        return void 0 !== XX ? new Promise((RX => {
          const CX = XX.onQueued;
          XX.onQueued = () => {
            null === CX || void 0 === CX || CX(), RX()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(XX) {
        const RX = XX.filter((XX => {
            const RX = function(XX) {
              let {
                text: RX
              } = XX;
              return RX.length <= LX || (console.warn(`Session replay: dropped a page recording chunk of ${RX.length} characters, over the size limits`), !1)
            }(XX);
            var CX;
            RX || (null === (CX = this.journal) || void 0 === CX || CX.domTailDropped(XX.chunkIndex));
            return RX
          })),
          CX = this.journalWorks() && RX.every((XX => jX(XX))) && this.packing.every((XX => XX.journalled));
        if (this.timing.packsNow(CX)) {
          for (const XX of RX) this.packing.push({
            text: XX,
            packed: null,
            journalled: this.tailHolds(XX)
          });
          for (const XX of [...this.packing]) this.packHere(XX);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const fX of RX) {
          const XX = null === this.journal ? null : SX(fX);
          null !== XX && this.journal.domTail(XX);
          const RX = {
            text: fX,
            packed: null,
            journalled: this.tailHolds(fX)
          };
          this.packing.push(RX), this.packer.pack(fX.text).then((XX => {
            RX.packed = XX, this.queuePacked()
          }), (() => {
            this.packHere(RX), this.queuePacked()
          }))
        }
      }
      packHere(XX) {
        const RX = this.packing.indexOf(XX);
        if (!(RX < 0)) try {
          XX.packed ??= (0, WX.e)(XX.text.text)
        } catch (aX) {
          var CX, fX;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", aX), this.packing.splice(RX, 1), null === (CX = this.journal) || void 0 === CX || CX.domTailDropped(XX.text.chunkIndex), null === (fX = XX.onQueued) || void 0 === fX || fX.call(XX)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(XX) {
        return this.journalWorks() && jX(XX)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: XX,
            packed: RX,
            onQueued: CX
          } = this.packing.shift();
          this.enqueue(XX.chunkIndex, zX(XX, RX)), null === CX || void 0 === CX || CX()
        }
      }
      enqueue(XX, RX) {
        var CX;
        if (null === RX) return void(null === (CX = this.journal) || void 0 === CX || CX.domTailDropped(XX));
        const {
          startMs: fX,
          endMs: aX,
          summary: nX,
          holdsSnapshot: AX
        } = RX, oX = RX.bytes.buffer, iX = {
          startMs: fX,
          endMs: aX,
          byteLength: oX.byteLength,
          summary: nX
        }, LX = this.uploader.enqueue({
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: oX,
          meta: {
            type: "dom",
            chunk: iX
          },
          dropLast: AX
        });
        var cX, dX;
        null === LX ? null === (cX = this.journal) || void 0 === cX || cX.domTailDropped(XX) : null === (dX = this.journal) || void 0 === dX || dX.domQueued(LX, oX, iX, XX)
      }
    }
    var JX = CX(41431);
    var pX = CX(41438),
      BX = CX(4122),
      VX = CX(104),
      MX = CX(115),
      UX = CX(34),
      FX = CX(5386);
    const xX = {
      logStats: !1
    };

    function yX(XX) {
      const RX = UX.k.getItem(XX);
      return "number" === typeof RX && Number.isFinite(RX) ? RX : null
    }

    function kX(XX, RX, CX, fX) {
      const aX = UX.k.getItem(XX);
      return aX === RX ? [(0, VX.getOperatingSystem)()] : aX === CX ? [] : fX
    }

    function mX(XX) {
      const RX = UX.k.getItem("replayGrab");
      return "stream" === RX ? [(0, BX.c)()] : "videoFrame" === RX || "bitmap" === RX ? [] : XX
    }
    const vX = "/v1/release",
      KX = iX;
    var qX = CX(1298),
      lX = CX(41448),
      YX = CX(41454),
      DX = CX(41456);

    function IX(XX) {
      return `replayJoiner/${XX}`
    }
    class wX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lX.d;
        this.baseUrl = XX, this.keepalive = RX
      }
      postPart(XX, RX) {
        const CX = (0, YX.g)(XX, RX),
          fX = 15e3 + (aX = CX.size, Math.ceil(aX / 16384 * 1e3));
        var aX;
        return this.post("/v1/part", CX, CX.size, fX, XX.sequence)
      }
      finish(XX) {
        const RX = JSON.stringify(XX);
        return this.post("/v1/finish", RX, (0, lX.g)(RX), 3e4, XX.sequence)
      }
      release(XX) {
        return !this.keepalive.isInFlight(IX(XX.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${vX}`, JSON.stringify(XX))
      }
      async post(XX, RX, CX, fX, aX) {
        const nX = `${this.baseUrl}${XX}`,
          AX = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: RX,
            signal: (0, qX.u)(fX)
          },
          oX = CX <= lX.b ? await this.keepalive.fetch(nX, AX, CX, IX(aX)) : await fetch(nX, AX);
        if (!oX.ok) throw new DX.e(`Part joiner ${XX} failed with ${oX.status}`, oX.status);
        return await oX.json()
      }
    }

    function HX(XX) {
      return {
        releaseUrl: `${XX.url}${vX}`,
        token: XX.token,
        relay: {
          url: `${XX.url}/v1/relay`,
          maxBytes: KX
        }
      }
    }
    var sX = CX(7448),
      OX = CX(41463),
      gX = CX(41467),
      EX = CX(41469);

    function tX() {
      return (0, pX.e)().manifestUrl
    }
    const rX = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class XR {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = RX, this.sendEnabled = CX, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...rX,
          ...fX
        };
        const aX = Math.round((0, OX.c)());
        this.manifest = {
          recordingId: XX,
          startedAtMs: aX,
          endedAtMs: aX,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(XX, RX, CX) {
        const fX = {
            sequence: XX,
            ...RX,
            startMs: Math.round(RX.startMs),
            endMs: Math.round(RX.endMs),
            ...null === CX ? {} : {
              parts: CX
            }
          },
          aX = this.manifest.videoSegments.findIndex((RX => RX.sequence === XX)); - 1 === aX ? this.manifest.videoSegments.push(fX) : this.manifest.videoSegments[aX] = fX, this.sendSoon()
      }
      setStill(XX, RX) {
        var CX, fX;
        XX > (null !== (CX = null === (fX = this.manifest.still) || void 0 === fX ? void 0 : fX.atMs) && void 0 !== CX ? CX : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(XX),
          sequence: RX
        }, this.sendSoon())
      }
      addTelemetrySegment(XX, RX, CX) {
        this.manifest.telemetrySegments.push({
          sequence: XX,
          startMs: Math.round(RX),
          endMs: Math.round(CX)
        }), this.sendSoon()
      }
      addDomSegment(XX) {
        this.pendingDom.add(XX), this.sendSoon()
      }
      addCreatorGrant(XX, RX) {
        this.creatorGrants.set(XX, RX)
      }
      gameJoined(XX) {
        this.gameLeft(), this.manifest.games.push({
          ...XX,
          joinedAtMs: Math.round((0, OX.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(XX) {
        const RX = this.manifest.games.at(-1);
        return !(!RX || (null === XX ? null !== RX.leftAtMs : RX.gameNameWithVariation !== XX)) && (RX.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(XX) {
        const RX = this.manifest.games.at(-1);
        RX && null === RX.leftAtMs && (RX[XX] = !0)
      }
      updateCurrentStay(XX) {
        var RX, CX, fX;
        const aX = this.manifest.games.at(-1);
        if (!aX || null !== aX.leftAtMs) return !1;
        const nX = (0, sX.m)(aX.furthestStep, XX.furthestStep),
          AX = Math.max(null !== (RX = aX.unboundKeyPresses) && void 0 !== RX ? RX : 0, null !== (CX = XX.unboundKeyPresses) && void 0 !== CX ? CX : 0);
        return (nX !== aX.furthestStep || AX !== (null !== (fX = aX.unboundKeyPresses) && void 0 !== fX ? fX : 0)) && (void 0 !== nX && (aX.furthestStep = nX), AX > 0 && (aX.unboundKeyPresses = AX), !0)
      }
      gameLeft() {
        const XX = this.manifest.games.at(-1);
        XX && null === XX.leftAtMs && (XX.leftAtMs = Math.round((0, OX.c)()))
      }
      sendSoon() {
        this.schedule(this.options.sendIntervalMs, (() => []))
      }
      sendShortly(XX) {
        this.schedule(1e3, XX)
      }
      send() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var RX;
        if (this.sending) return void(this.queuedSend = RR(null !== (RX = this.queuedSend) && void 0 !== RX ? RX : [], XX));
        const CX = this.prepareSend(XX);
        null !== CX && (this.sending = !0, this.postInTurn(CX).then((XX => {
          this.sending = !1, this.retries = "retryLater" === XX ? this.retries + 1 : 0;
          const RX = this.queuedSend;
          null !== RX ? (this.queuedSend = null, this.send(RX)) : "retryLater" === XX && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: CX
          }
          of null !== (RX = this.prepareSend(XX)) && void 0 !== RX ? RX : []) {
          var RX;
          lX.d.sendBeacon(tX(), JSON.stringify(CX)) || (0, gX.e)(tX(), CX)
        }
      }
      async postInTurn(XX) {
        for (const {
            request: RX,
            items: CX
          }
          of XX) {
          const XX = await (0, gX.e)(tX(), RX);
          if ("retryLater" === XX) return XX;
          for (const RX of CX) RX.ack("uploaded" === XX);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(XX, RX) {
        const CX = Date.now() + XX;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= CX) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const fX = setTimeout((() => {
          this.send(RX())
        }), XX);
        this.sendTimer = {
          timer: fX,
          dueMs: CX
        }
      }
      prepareSend(XX) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, OX.c)());
        const RX = this.pendingItems(XX);
        this.options.onSend({
          ...this.manifest,
          games: RX.flatMap((XX => "games" === XX.list ? [XX.value] : []))
        });
        const {
          recordingId: CX,
          startedAtMs: fX,
          endedAtMs: aX,
          still: nX
        } = this.manifest, AX = {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: CX,
            startedAtMs: fX,
            endedAtMs: aX,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === nX ? {} : {
              still: nX
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        };
        return (0, EX.e)(AX, RX)
      }
      pendingItems(XX) {
        const RX = [];
        for (const fX of this.creatorGrants.values()) this.ackedGrants.has(fX) || RX.push({
          list: "creatorGrants",
          value: fX,
          ack: () => {
            this.ackedGrants.add(fX)
          }
        });
        for (const fX of this.manifest.games) {
          const XX = JSON.stringify(fX);
          this.ackedGames.get(fX) !== XX && RX.push({
            list: "games",
            value: {
              ...fX
            },
            ack: () => {
              this.ackedGames.set(fX, XX)
            }
          })
        }
        for (const fX of this.manifest.videoSegments) this.ackedVideo.get(fX.sequence) !== fX && RX.push({
          list: "videoSegments",
          value: fX,
          ack: XX => {
            this.ackedVideo.set(fX.sequence, fX), XX && this.options.onListed({
              list: "videoSegments",
              value: fX
            })
          }
        });
        const CX = new Set;
        for (const fX of this.manifest.telemetrySegments) CX.add(fX.sequence), this.ackedTelemetry.has(fX) || RX.push({
          list: "telemetrySegments",
          value: fX,
          ack: XX => {
            this.ackedTelemetry.add(fX), XX && this.options.onListed({
              list: "telemetrySegments",
              value: fX
            })
          }
        });
        for (const fX of this.pendingDom) RX.push({
          list: "domSegments",
          value: fX,
          ack: XX => {
            this.pendingDom.delete(fX), XX && this.options.onListed({
              list: "domSegments",
              value: fX
            })
          }
        });
        for (const fX of RR([], XX)) CX.has(fX.sequence) || RX.push({
          list: "telemetrySegments",
          value: fX,
          ack: () => {}
        });
        return RX
      }
    }

    function RR(XX, RX) {
      const CX = [...XX];
      for (const fX of RX) CX.some((XX => XX.sequence === fX.sequence)) || CX.push({
        sequence: fX.sequence,
        startMs: Math.round(fX.startMs),
        endMs: Math.round(fX.endMs)
      });
      return CX
    }
    var CR = CX(41445),
      fR = CX(5393);

    function aR(XX) {
      return {
        ...XX,
        videoSegments: [],
        telemetrySegments: [],
        games: XX.games.map((XX => ({
          ...XX
        })))
      }
    }
    class nR {
      constructor(XX, RX, CX, fX) {
        var aX;
        this.journal = XX, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: RX.recordingId,
          uploadToken: RX.uploadToken,
          expiresAtMs: RX.expiresAtMs,
          nextVideoSequence: 0,
          manifest: aR(CX),
          endpoints: fX,
          lateUploadUntilMs: RX.expiresAtMs + CR.e,
          ...void 0 === RX.partJoiner ? {} : {
            partJoiner: HX(RX.partJoiner)
          }
        }, null === (aX = navigator.locks) || void 0 === aX || aX.request((0, fR.q)(RX.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(XX) {
        this.record.manifest = aR(XX), this.putRecording()
      }
      videoQueued(XX, RX) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, RX + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), XX, RX)
      }
      videoPartLanded(XX, RX, CX) {
        this.landedVideo.set(XX, {
          segmentId: XX,
          ...RX
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: XX,
          ...RX
        }, CX)
      }
      telemetryQueued(XX, RX, CX, fX) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: XX,
          startMs: CX,
          endMs: fX,
          bytes: RX
        })
      }
      videoUploaded(XX) {
        this.journal.removeVideoChunks(this.record.recordingId, XX)
      }
      videoSettled(XX) {
        this.landedVideo.delete(XX), this.journal.removeVideo(this.record.recordingId, XX)
      }
      telemetryLanded(XX, RX, CX, fX) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: XX,
          startMs: CX,
          endMs: fX,
          bytes: RX,
          landed: !0
        })
      }
      telemetrySettled(XX) {
        this.journal.removeTelemetry(this.record.recordingId, XX)
      }
      domQueued(XX, RX, CX, fX) {
        var aX;
        this.record.nextDomSequence = Math.max(null !== (aX = this.record.nextDomSequence) && void 0 !== aX ? aX : 0, XX + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: XX,
          chunk: CX,
          bytes: RX
        }, fX)
      }
      domTail(XX) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...XX
        })
      }
      domTailDropped(XX) {
        this.journal.removeDomTail(this.record.recordingId, XX)
      }
      domLanded(XX, RX) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: XX,
          chunk: RX,
          bytes: null
        })
      }
      domSettled(XX) {
        this.journal.removeDom(this.record.recordingId, XX)
      }
      setMarker() {
        UX.k.setItem(fR.i, !0)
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
    class AR {
      constructor(XX) {
        this.deps = XX, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(XX) {
        document.addEventListener("visibilitychange", (() => {
          const XX = document.hidden;
          this.deps.writeEvent(XX ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: XX
          }), XX ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: XX
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: XX
        }), window.addEventListener("pagehide", (XX => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.stills.beacon(), this.sendManifest(), XX.persisted || this.deps.releaseJoined(), this.deps.cutPageRecording()
        }), {
          signal: XX
        })
      }
      flushTelemetryOnExit() {
        const XX = performance.now();
        XX - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = XX)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((XX => {
          let {
            sequence: RX,
            meta: CX
          } = XX;
          return "telemetry" === CX.type ? [{
            sequence: RX,
            startMs: CX.startMs,
            endMs: CX.endMs
          }] : []
        }))
      }
    }
    var oR = CX(37540),
      iR = CX.n(oR);

    function LR() {
      return iR()('/*! For license information please see sessionReplayVideo.worker.9d4ed713.worker.js.LICENSE.txt */\n(()=>{var XX={7:()=>{}},RX={};function CX(fX){var aX=RX[fX];if(void 0!==aX)return aX.exports;var nX=RX[fX]={exports:{}};return XX[fX](nX,nX.exports,CX),nX.exports}(()=>{var XX,RX=Object.getPrototypeOf?XX=>Object.getPrototypeOf(XX):XX=>XX.__proto__;CX.t=function(fX,aX){if(1&aX&&(fX=this(fX)),8&aX)return fX;if("object"===typeof fX&&fX){if(4&aX&&fX.__esModule)return fX;if(16&aX&&"function"===typeof fX.then)return fX}var nX=Object.create(null);CX.r(nX);var AX={};XX=XX||[null,RX({}),RX([]),RX(RX)];for(var oX=2&aX&&fX;"object"==typeof oX&&!~XX.indexOf(oX);oX=RX(oX))Object.getOwnPropertyNames(oX).forEach((XX=>AX[XX]=()=>fX[XX]));return AX.default=()=>fX,CX.d(nX,AX),nX}})(),CX.d=(XX,RX)=>{for(var fX in RX)CX.o(RX,fX)&&!CX.o(XX,fX)&&Object.defineProperty(XX,fX,{enumerable:!0,get:RX[fX]})},CX.o=(XX,RX)=>Object.prototype.hasOwnProperty.call(XX,RX),CX.r=XX=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(XX,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(XX,"__esModule",{value:!0})};const fX="bloxdSessionReplayTails";const aX=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function nX(XX){return new Promise(((RX,CX)=>{XX.onsuccess=()=>{RX(XX.result)},XX.onerror=()=>{CX(XX.error)}}))}function AX(XX){return new Promise(((RX,CX)=>{XX.oncomplete=()=>{RX()},XX.onerror=()=>{CX(XX.error)},XX.onabort=()=>{var RX;CX(null!==(RX=XX.error)&&void 0!==RX?RX:new Error("IndexedDB transaction aborted"))}}))}function oX(XX){return IDBKeyRange.bound([XX],[XX,[]])}function iX(XX,RX){return IDBKeyRange.bound([XX,RX],[XX,RX,[]])}class LX{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(XX){this.write(["recordings"],(RX=>{RX.objectStore("recordings").put(XX)}))}putVideoSequence(XX,RX,CX){this.write(["recordings","videoSequences"],(fX=>{fX.objectStore("recordings").put(XX),fX.objectStore("videoSequences").put({recordingId:XX.recordingId,segmentId:RX,sequence:CX})}))}appendVideo(XX,RX){this.write(["videoHeaders","videoChunks"],(CX=>{CX.objectStore("videoHeaders").put(XX);const fX=CX.objectStore("videoChunks");for(const XX of RX)fX.put(XX)}))}putVideoProgress(XX,RX){this.write(["videoProgress","videoChunks"],(CX=>{if(CX.objectStore("videoProgress").put(XX),RX>0){const{recordingId:fX,segmentId:aX}=XX;CX.objectStore("videoChunks").delete(IDBKeyRange.bound([fX,aX,0],[fX,aX,RX],!1,!0))}}))}removeVideoChunks(XX,RX){this.write(["videoChunks"],(CX=>{CX.objectStore("videoChunks").delete(iX(XX,RX))}))}removeVideo(XX,RX){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(CX=>{CX.objectStore("videoHeaders").delete([XX,RX]),CX.objectStore("videoChunks").delete(iX(XX,RX)),CX.objectStore("videoSequences").delete([XX,RX]),CX.objectStore("videoProgress").delete([XX,RX])}))}putTelemetry(XX){this.write(["telemetry"],(RX=>{RX.objectStore("telemetry").put(XX)}))}removeTelemetry(XX,RX){this.write(["telemetry"],(CX=>{CX.objectStore("telemetry").delete([XX,RX])}))}putDom(XX){this.write(["dom"],(RX=>{RX.objectStore("dom").put(XX)}))}queueDom(XX,RX,CX){this.write(["recordings","dom","domTail"],(fX=>{fX.objectStore("recordings").put(XX),fX.objectStore("dom").put(RX),fX.objectStore("domTail").delete(iX(RX.recordingId,CX))}),(fX=>{console.warn(`Session replay couldn\'t journal page recording chunk ${RX.sequence}; a closing tab may lose it.`,fX),this.write(["recordings","domTail"],(fX=>{fX.objectStore("recordings").put(XX),fX.objectStore("domTail").delete(iX(RX.recordingId,CX))}))}))}putDomTail(XX){this.tailRecordings.add(XX.recordingId),this.write(["domTail"],(RX=>{RX.objectStore("domTail").put(XX)}))}removeDomTail(XX,RX){this.write(["domTail"],(CX=>{CX.objectStore("domTail").delete(iX(XX,RX))}))}removeDom(XX,RX){this.write(["dom"],(CX=>{CX.objectStore("dom").delete([XX,RX])}))}async listRecordings(){const XX=await this.open();return await nX(XX.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(XX){const RX=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),CX=oX(XX.recordingId),fX=XX=>nX(RX.objectStore(XX).getAll(CX)),[aX,AX,iX,LX,cX,dX,hX]=await Promise.all([fX("videoHeaders"),fX("videoChunks"),fX("videoSequences"),fX("videoProgress"),fX("telemetry"),fX("dom"),fX("domTail")]);return{recording:XX,telemetry:cX,dom:dX,domTails:hX,video:aX.map((XX=>{var RX,CX,fX;return{header:XX,sequence:null!==(RX=null===(CX=iX.find((RX=>RX.segmentId===XX.segmentId)))||void 0===CX?void 0:CX.sequence)&&void 0!==RX?RX:null,progress:null!==(fX=LX.find((RX=>RX.segmentId===XX.segmentId)))&&void 0!==fX?fX:null,chunks:AX.filter((RX=>RX.segmentId===XX.segmentId))}}))}}async deleteRecording(XX){const RX=(await this.open()).transaction([...aX],"readwrite");RX.objectStore("recordings").delete(XX);for(const CX of aX.slice(1))RX.objectStore(CX).delete(oX(XX));await AX(RX)}async forgetSent(XX,RX){const CX=(await this.open()).transaction([...aX],"readwrite"),{recordingId:fX}=XX;CX.objectStore("recordings").put(XX);for(const aX of RX.videoSegmentIds)CX.objectStore("videoHeaders").delete([fX,aX]),CX.objectStore("videoChunks").delete(iX(fX,aX)),CX.objectStore("videoSequences").delete([fX,aX]),CX.objectStore("videoProgress").delete([fX,aX]);for(const aX of RX.telemetrySequences)CX.objectStore("telemetry").delete([fX,aX]);for(const aX of RX.domSequences)CX.objectStore("dom").delete([fX,aX]);for(const aX of RX.domTailChunks)CX.objectStore("domTail").delete(iX(fX,aX));await AX(CX)}write(XX,RX){let CX=arguments.length>2&&void 0!==arguments[2]?arguments[2]:XX=>{this.fail(XX)};if(this.failed)return;const fX=fX=>{try{var aX;const nX=fX.transaction(XX,"readwrite");RX(nX),null===(aX=nX.commit)||void 0===aX||aX.call(nX),AX(nX).catch(CX)}catch(nX){CX(nX)}};null===this.db?this.open().then(fX,(XX=>{this.fail(XX)})):fX(this.db)}fail(XX){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",XX),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const XX=XX=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",XX)};try{const RX=this.db.transaction(["domTail"],"readwrite");for(const XX of this.tailRecordings)RX.objectStore("domTail").delete(oX(XX));AX(RX).catch(XX)}catch(RX){XX(RX)}}open(){return this.opening??=new Promise(((XX,RX)=>{const CX=indexedDB.open(fX,4);CX.onupgradeneeded=XX=>{const RX=CX.result;XX.oldVersion<1&&(RX.createObjectStore("recordings",{keyPath:"recordingId"}),RX.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),RX.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),RX.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),RX.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),XX.oldVersion<2&&RX.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),XX.oldVersion<3&&RX.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),RX.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let aX=!1;CX.onblocked=()=>{aX=!0,RX(new Error("An older tab holds the upload journal at an earlier version"))},CX.onsuccess=()=>{aX?CX.result.close():(this.db=CX.result,this.db.onversionchange=()=>{var XX;this.dropTails(),null===(XX=this.db)||void 0===XX||XX.close(),this.db=null,this.opening=null},XX(CX.result))},CX.onerror=()=>{RX(CX.error)}})),this.opening}}const cX=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:.56},{fpsScale:.5,areaScale:.36},{fpsScale:1/3,areaScale:.25}];class dX{constructor(){this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return cX[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(XX){this.firstSampleMs??=XX.nowMs;const RX=null!==XX.pingMs&&XX.pingMs>300,CX=XX.nowMs-this.firstSampleMs>=3e4;CX&&(null!==XX.gameFps&&XX.gameFps<24||RX)?this.gameStrugglingSinceMs??=XX.nowMs:this.gameStrugglingSinceMs=null,CX&&XX.encoderBackpressureDrops>0?this.backpressureSinceMs??=XX.nowMs:this.backpressureSinceMs=null;const fX=null!==this.backpressureSinceMs&&XX.nowMs-this.backpressureSinceMs>=3e3,aX=fX||null!==this.gameStrugglingSinceMs&&XX.nowMs-this.gameStrugglingSinceMs>=1e4,nX=this.steppedDownForGameFps?45:24,AX=0===XX.encoderBackpressureDrops&&!RX&&(null===XX.gameFps||XX.gameFps>=nX);return aX?(this.healthySinceMs=null,this.level<cX.length-1&&XX.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=XX.nowMs,this.lastChangeReason=fX?"encoderBackpressure":RX?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):AX&&0!==this.level?(this.healthySinceMs??=XX.nowMs,XX.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=XX.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function hX(XX,RX){return XX.width===RX.width&&XX.height===RX.height}function PX(XX){return Math.max(2,2*Math.floor(XX/2))}function GX(XX){return Math.ceil(XX.width/16)*Math.ceil(XX.height/16)}function NX(XX,RX,CX){const fX=XX.bitrate*GX(RX)/XX.maxMacroblocks;return CX*Math.min(XX.bitrate,Math.max(XX.minBitrate,fX/CX))}class eX{constructor(XX){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/XX}setMaxFps(XX){this.intervalMs=1e3/XX}shouldKeep(XX){return!(XX<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=XX-this.nextDueMs>this.intervalMs?XX+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const bX=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],QX=["variable","constant"],TX=["realtime","quality"],uX=["quality","realtime"];class jX{constructor(){this.canvas=null,this.context=null}scale(XX,RX){if(XX.displayWidth===RX.width&&XX.displayHeight===RX.height)return XX;return this.contextFor(RX).drawImage(XX,0,0,RX.width,RX.height),new VideoFrame(this.canvas,{timestamp:XX.timestamp,alpha:"discard"})}contextFor(XX){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(XX.width,XX.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===XX.width&&this.canvas.height===XX.height||(this.canvas.width=XX.width,this.canvas.height=XX.height),this.context}}const SX=[...[.7,.6,.5,.42,.35].map((XX=>({width:640,quality:XX}))),{width:480,quality:.35},{width:360,quality:.35}],zX=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class WX{constructor(XX,RX){this.steps=XX,this.targetBytes=RX,this.index=0}get step(){return this.steps[this.index]}record(XX){XX>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):XX<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class ZX{constructor(XX){this.post=XX,this.full=new WX(SX,28e3),this.small=new WX(zX,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(XX,RX){if(!(this.failed||this.encoding||XX.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=XX.timestamp;try{const CX=JX(XX,XX.displayWidth,XX.displayHeight,this.full.step.width),fX=JX(CX,CX.width,CX.height,this.small.step.width);this.encoding=!0,this.encode(CX,fX,RX).finally((()=>{this.encoding=!1}))}catch(CX){this.fail(CX)}}}async encode(XX,RX,CX){try{const[fX,aX]=await Promise.all([XX.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),RX.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(fX.size),this.small.record(aX.size);const nX=await fX.arrayBuffer(),AX=aX.size<=8192?await aX.arrayBuffer():null;this.post({type:"still",bytes:nX,small:AX,atMs:CX},null===AX?[nX]:[nX,AX])}catch(fX){this.fail(fX)}}fail(XX){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",XX)}}function JX(XX,RX,CX,fX){const aX=Math.min(fX,RX),nX=Math.max(1,Math.round(CX*aX/RX)),AX=new OffscreenCanvas(aX,nX),oX=AX.getContext("2d");if(null===oX)throw new Error("no 2D context");return oX.drawImage(XX,0,0,aX,nX),AX}let pX=Date.now()-performance.now();function BX(){const XX=performance.now(),RX=Date.now();return Math.abs(RX-(XX+pX))>20&&(pX=RX-XX),XX+pX}function VX(XX){if(!XX)throw new Error("Assertion failed.")}const MX=Math.PI/180,UX=(Math.PI,[1,0,0,0,1,0,0,0,1]),FX=XX=>{const RX=XX*MX,CX=Math.round(Math.cos(RX)),fX=Math.round(Math.sin(RX));return[CX,fX,0,-fX,CX,0,0,0,1]},xX=(XX,RX)=>[1,0,0,0,1,0,XX,RX,1],yX=(XX,RX)=>{const CX=new Array(9);for(let fX=0;fX<3;fX++)for(let aX=0;aX<3;aX++)CX[3*fX+aX]=XX[3*fX]*RX[aX]+XX[3*fX+1]*RX[3+aX]+XX[3*fX+2]*RX[6+aX];return CX},kX=XX=>XX&&XX[XX.length-1],mX=XX=>XX>=0&&XX<2**32,vX=XX=>{let RX=0;for(;0===XX.readBits(1)&&RX<32;)RX++;if(RX>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<RX)-1+XX.readBits(RX)},KX=XX=>{const RX=vX(XX);return 0===(1&RX)?-(RX>>1):RX+1>>1},qX=XX=>XX.constructor===Uint8Array?XX:ArrayBuffer.isView(XX)?new Uint8Array(XX.buffer,XX.byteOffset,XX.byteLength):new Uint8Array(XX),lX=XX=>XX.constructor===DataView?XX:ArrayBuffer.isView(XX)?new DataView(XX.buffer,XX.byteOffset,XX.byteLength):new DataView(XX),YX="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let XX=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const RX=new Uint8Array(3*XX.length);let CX=0;for(let fX=0;fX<XX.length;fX++){let aX=XX.charCodeAt(fX);if(aX<128)RX[CX++]=aX;else if(aX<2048)RX[CX++]=192|aX>>6,RX[CX++]=128|63&aX;else if(aX<55296||aX>57343)RX[CX++]=224|aX>>12,RX[CX++]=128|aX>>6&63,RX[CX++]=128|63&aX;else{const nX=fX+1<XX.length?XX.charCodeAt(fX+1):0;aX<56320&&nX>=56320&&nX<=57343?(aX=65536+(aX-55296<<10)+(nX-56320),fX++,RX[CX++]=240|aX>>18,RX[CX++]=128|aX>>12&63,RX[CX++]=128|aX>>6&63,RX[CX++]=128|63&aX):(RX[CX++]=239,RX[CX++]=191,RX[CX++]=189)}}return RX.slice(0,CX)}},DX=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new YX),IX={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},wX={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},HX={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},sX=XX=>!XX||null==XX.primaries&&null==XX.transfer&&null==XX.matrix&&null==XX.fullRange,OX=XX=>XX instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&XX instanceof SharedArrayBuffer||ArrayBuffer.isView(XX);class gX{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let XX;const RX=new Promise((RX=>{let CX=!1;XX=()=>{CX||(RX(),this.pending--,CX=!0)}})),CX=this.currentPromise;return this.currentPromise=RX,this.pending++,await CX,XX}}const EX=()=>{let XX,RX;return{promise:new Promise(((CX,fX)=>{XX=CX,RX=fX})),resolve:XX,reject:RX}},tX=XX=>{throw new Error(`Unexpected value: ${XX}`)},rX=(XX,RX,CX,fX)=>{CX>>>=0,CX&=16777215,fX?(XX.setUint8(RX,255&CX),XX.setUint8(RX+1,CX>>>8&255),XX.setUint8(RX+2,CX>>>16&255)):(XX.setUint8(RX,CX>>>16&255),XX.setUint8(RX+1,CX>>>8&255),XX.setUint8(RX+2,255&CX))},XR="und",RR=XX=>{let RX=0;for(;0!==XX;)XX&=XX-1,RX++;return RX},CR=/^[a-z]{3}$/,fR=1e6*(1+Number.EPSILON);const aR=(async()=>{})().constructor,nR=XX=>XX instanceof aR||XX instanceof Promise||"function"===typeof XX?.then,AR=function*(XX){for(const RX in XX){const CX=XX[RX];void 0!==CX&&(yield{key:RX,value:CX})}},oR=XX=>"number"===typeof XX&&!Number.isNaN(XX),iR=XX=>{VX(Number.isInteger(XX.num)),VX(Number.isInteger(XX.den)),VX(0!==XX.den);let RX=Math.abs(XX.num),CX=Math.abs(XX.den);for(;0!==CX;){const XX=RX%CX;RX=CX,CX=XX}const fX=RX||1;return{num:XX.num/fX,den:XX.den/fX}};new Map,new Map;const LR=XX=>Array.isArray(XX)?XX:[XX];class cR{constructor(){this._listeners=new Map}on(XX,RX,CX){this._listeners.has(XX)||this._listeners.set(XX,new Set);const fX={zd:RX,once:CX?.once??!1};return this._listeners.get(XX).add(fX),()=>{this._listeners.get(XX)?.delete(fX)}}_emit(){for(var XX=arguments.length,RX=new Array(XX),CX=0;CX<XX;CX++)RX[CX]=arguments[CX];const[fX,aX]=RX,nX=this._listeners.get(fX);if(nX)for(const oX of nX){try{oX.zd(aX)}catch(AX){console.error(AX)}oX.once&&nX.delete(oX)}}}const dR=XX=>null!==XX&&"object"===typeof XX&&Object.getPrototypeOf(XX)===Object.prototype&&Object.values(XX).every((XX=>"string"===typeof XX));class hR{constructor(XX,RX){if(this.data=XX,this.mimeType=RX,!(XX instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof RX)throw new TypeError("mimeType must be a string.")}}class PR{constructor(XX,RX,CX,fX){if(this.data=XX,this.mimeType=RX,this.name=CX,this.description=fX,!(XX instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==RX&&"string"!==typeof RX)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==CX&&"string"!==typeof CX)throw new TypeError("name, when provided, must be a string.");if(void 0!==fX&&"string"!==typeof fX)throw new TypeError("description, when provided, must be a string.")}}class GR{constructor(XX){this.bytes=XX,this.pos=0}seekToByte(XX){this.pos=8*XX}readBit(){const XX=Math.floor(this.pos/8),RX=this.bytes[XX]??0,CX=7-(7&this.pos),fX=(RX&1<<CX)>>CX;return this.pos++,fX}readBits(XX){if(1===XX)return this.readBit();let RX=0;for(let CX=0;CX<XX;CX++)RX<<=1,RX|=this.readBit();return RX}writeBits(XX,RX){const CX=this.pos+XX;for(let fX=this.pos;fX<CX;fX++){const XX=Math.floor(fX/8);let aX=this.bytes[XX];const nX=7-(7&fX);aX&=~(1<<nX),aX|=(RX&1<<CX-fX-1)>>CX-fX-1<<nX,this.bytes[XX]=aX}this.pos=CX}copyBits(XX,RX){let CX=0;for(;CX<XX-7;CX+=8)this.writeBits(8,RX.readBits(8));const fX=XX-CX;fX>0&&this.writeBits(fX,RX.readBits(fX))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const XX=this.pos/8,RX=this.bytes[XX]??0;return this.pos+=8,RX}skipBits(XX){this.pos+=XX}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const XX=new GR(this.bytes);return XX.pos=this.pos,XX}}const NR=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],eR=[-1,1,2,3,4,5,6,8],bR=XX=>{const RX=5===XX.objectType||29===XX.objectType,CX=29===XX.objectType,fX=RX?XX.outputSampleRate/2:XX.outputSampleRate,aX=CX?1:XX.outputNumberOfChannels,nX=eR.indexOf(aX);if(-1===nX)throw new TypeError(`Unsupported number of channels: ${XX.outputNumberOfChannels}`);let AX=16;XX.objectType>=32&&(AX+=6),15===uR(fX)&&(AX+=24),RX&&(AX+=9,15===uR(XX.outputSampleRate)&&(AX+=24));const oX=Math.ceil(AX/8),iX=new Uint8Array(oX),LX=new GR(iX);return QR(LX,XX.objectType),TR(LX,fX),LX.writeBits(4,nX),RX&&(TR(LX,XX.outputSampleRate),QR(LX,2)),LX.writeBits(3,0),iX},QR=(XX,RX)=>{RX<32?XX.writeBits(5,RX):(XX.writeBits(5,31),XX.writeBits(6,RX-32))},TR=(XX,RX)=>{const CX=uR(RX);XX.writeBits(4,CX),15===CX&&XX.writeBits(24,RX)},uR=XX=>{const RX=NR.indexOf(XX);return-1===RX?15:RX};var jR;!function(XX){XX[XX.Silent=0]="Silent",XX[XX.Errors=1]="Errors",XX[XX.Warnings=2]="Warnings",XX[XX.Info=3]="Info"}(jR||(jR={}));class SR{constructor(){}static get level(){return SR._level}static set level(XX){if(XX!==jR.Silent&&XX!==jR.Errors&&XX!==jR.Warnings&&XX!==jR.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");SR._level=XX}static get _emitter(){return SR._emitterInstance??=new cR}static on(XX,RX,CX){return SR._emitter.on(XX,RX,CX)}static _error(){for(var XX=arguments.length,RX=new Array(XX),CX=0;CX<XX;CX++)RX[CX]=arguments[CX];SR._emitter._emit("error",RX),SR._level>=jR.Errors&&console.error(...RX)}static _warn(){for(var XX=arguments.length,RX=new Array(XX),CX=0;CX<XX;CX++)RX[CX]=arguments[CX];SR._emitter._emit("warn",RX),SR._level>=jR.Warnings&&console.warn(...RX)}static _info(){for(var XX=arguments.length,RX=new Array(XX),CX=0;CX<XX;CX++)RX[CX]=arguments[CX];SR._emitter._emit("info",RX),SR._level>=jR.Info&&console.info(...RX)}}SR._level=jR.Info,SR._emitterInstance=null;const zR=[48e3,44100,32e3],WR=[24e3,22050,16e3],ZR="Mediabunny v1.61.3";var JR,pR;!function(XX){XX[XX.NON_IDR_SLICE=1]="NON_IDR_SLICE",XX[XX.SLICE_DPA=2]="SLICE_DPA",XX[XX.SLICE_DPB=3]="SLICE_DPB",XX[XX.SLICE_DPC=4]="SLICE_DPC",XX[XX.IDR=5]="IDR",XX[XX.SEI=6]="SEI",XX[XX.SPS=7]="SPS",XX[XX.PPS=8]="PPS",XX[XX.AUD=9]="AUD",XX[XX.SPS_EXT=13]="SPS_EXT"}(JR||(JR={})),function(XX){XX[XX.RASL_N=8]="RASL_N",XX[XX.RASL_R=9]="RASL_R",XX[XX.BLA_W_LP=16]="BLA_W_LP",XX[XX.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",XX[XX.VPS_NUT=32]="VPS_NUT",XX[XX.SPS_NUT=33]="SPS_NUT",XX[XX.PPS_NUT=34]="PPS_NUT",XX[XX.AUD_NUT=35]="AUD_NUT",XX[XX.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",XX[XX.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(pR||(pR={}));const BR=function*(XX){let RX=0,CX=-1;for(;RX<XX.length-2;){const fX=XX.indexOf(0,RX);if(-1===fX||fX>=XX.length-2)break;RX=fX;let aX=0;RX+3<XX.length&&0===XX[RX+1]&&0===XX[RX+2]&&1===XX[RX+3]?aX=4:0===XX[RX+1]&&1===XX[RX+2]&&(aX=3),0!==aX?(-1!==CX&&RX>CX&&(yield{offset:CX,length:RX-CX}),CX=RX+aX,RX=CX):RX++}-1!==CX&&CX<XX.length&&(yield{offset:CX,length:XX.length-CX})},VR=XX=>31&XX,MR=XX=>{const RX=[],CX=XX.length;for(let fX=0;fX<CX;fX++)fX+2<CX&&0===XX[fX]&&0===XX[fX+1]&&3===XX[fX+2]?(RX.push(0,0),fX+=2):RX.push(XX[fX]);return new Uint8Array(RX)},UR=(new Uint8Array([0,0,0,1]),(XX,RX)=>{const CX=XX.reduce(((XX,CX)=>XX+RX+CX.byteLength),0),fX=new Uint8Array(CX);let aX=0;for(const nX of XX){const XX=new DataView(fX.buffer,fX.byteOffset,fX.byteLength);switch(RX){case 1:XX.setUint8(aX,nX.byteLength);break;case 2:XX.setUint16(aX,nX.byteLength,!1);break;case 3:rX(XX,aX,nX.byteLength,!1);break;case 4:XX.setUint32(aX,nX.byteLength,!1)}aX+=RX,fX.set(nX,aX),aX+=nX.byteLength}return fX}),FR=XX=>{try{const RX=[],CX=[],fX=[];for(const oX of BR(XX)){const aX=XX.subarray(oX.offset,oX.offset+oX.length),nX=VR(aX[0]);nX===JR.SPS?RX.push(aX):nX===JR.PPS?CX.push(aX):nX===JR.SPS_EXT&&fX.push(aX)}if(0===RX.length)return null;if(0===CX.length)return null;const aX=RX[0],nX=yR(aX);VX(null!==nX);const AX=100===nX.profileIdc||110===nX.profileIdc||122===nX.profileIdc||144===nX.profileIdc;return{configurationVersion:1,avcProfileIndication:nX.profileIdc,profileCompatibility:nX.constraintFlags,avcLevelIndication:nX.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:RX,pictureParameterSets:CX,chromaFormat:AX?nX.chromaFormatIdc:null,bitDepthLumaMinus8:AX?nX.bitDepthLumaMinus8:null,bitDepthChromaMinus8:AX?nX.bitDepthChromaMinus8:null,sequenceParameterSetExt:AX?fX:null}}catch(RX){return SR._error("Error building AVC Decoder Configuration Record:",RX),null}},xR={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},yR=XX=>{try{const RX=MR(XX),CX=new GR(RX);CX.skipBits(1),CX.skipBits(2);if(7!==CX.readBits(5))return null;const fX=CX.readAlignedByte(),aX=CX.readAlignedByte(),nX=CX.readAlignedByte();vX(CX);let AX=1,oX=0,iX=0,LX=0;if(100===fX||110===fX||122===fX||244===fX||44===fX||83===fX||86===fX||118===fX||128===fX){AX=vX(CX),3===AX&&(LX=CX.readBits(1)),oX=vX(CX),iX=vX(CX),CX.skipBits(1);if(CX.readBits(1))for(let XX=0;XX<(3!==AX?8:12);XX++){if(CX.readBits(1)){const RX=XX<6?16:64;let fX=8,aX=8;for(let XX=0;XX<RX;XX++){if(0!==aX){aX=(fX+KX(CX)+256)%256}fX=0===aX?fX:aX}}}}vX(CX);const cX=vX(CX);if(0===cX)vX(CX);else if(1===cX){CX.skipBits(1),KX(CX),KX(CX);const XX=vX(CX);for(let RX=0;RX<XX;RX++)KX(CX)}vX(CX),CX.skipBits(1);const dX=vX(CX),hX=vX(CX),PX=16*(dX+1),GX=16*(hX+1);let NX=PX,eX=GX;const bX=CX.readBits(1);bX||CX.skipBits(1),CX.skipBits(1);if(CX.readBits(1)){const XX=vX(CX),RX=vX(CX),fX=vX(CX),aX=vX(CX);let nX,oX;if(0===(0===LX?AX:0))nX=1,oX=2-bX;else{nX=3===AX?1:2,oX=(1===AX?2:1)*(2-bX)}NX-=nX*(XX+RX),eX-=oX*(fX+aX)}let QX=2,TX=2,uX=2,jX=0,SX={num:1,den:1},zX=null,WX=null,ZX=null,JX=null;const pX=CX.pos;if(CX.readBits(1)){if(CX.readBits(1)){const XX=CX.readBits(8);if(255===XX)SX={num:CX.readBits(16),den:CX.readBits(16)};else{const RX=xR[XX];RX&&(SX=RX)}}CX.readBits(1)&&CX.skipBits(1);if(CX.readBits(1)){CX.skipBits(3),jX=CX.readBits(1);CX.readBits(1)&&(QX=CX.readBits(8),TX=CX.readBits(8),uX=CX.readBits(8))}CX.readBits(1)&&(vX(CX),vX(CX));CX.readBits(1)&&(CX.skipBits(32),CX.skipBits(32),CX.skipBits(1));const XX=CX.readBits(1);XX&&kR(CX);const RX=CX.readBits(1);RX&&kR(CX),(XX||RX)&&CX.skipBits(1),CX.skipBits(1),ZX=CX.pos,JX=CX.readBits(1),JX&&(CX.skipBits(1),vX(CX),vX(CX),vX(CX),vX(CX),zX=vX(CX),WX=vX(CX))}if(null===zX){VX(null===WX);if(44!==fX&&86!==fX&&100!==fX&&110!==fX&&122!==fX&&244!==fX||!(16&aX)){const XX=dX+1,RX=(2-bX)*(hX+1),CX=GC.find((XX=>XX.level>=nX))??kX(GC),fX=Math.min(Math.floor(CX.maxDpbMbs/(XX*RX)),16);zX=fX,WX=fX}else zX=0,WX=0}return VX(null!==WX),{emulationUnpreventedBytes:RX,profileIdc:fX,constraintFlags:aX,levelIdc:nX,frameMbsOnlyFlag:bX,chromaFormatIdc:AX,bitDepthLumaMinus8:oX,bitDepthChromaMinus8:iX,codedWidth:PX,codedHeight:GX,displayWidth:NX,displayHeight:eX,pixelAspectRatio:SX,colourPrimaries:QX,matrixCoefficients:uX,transferCharacteristics:TX,fullRangeFlag:jX,numReorderFrames:zX,maxDecFrameBuffering:WX,vuiParametersFlagBitOffset:pX,bitstreamRestrictionFlagBitOffset:ZX,bitstreamRestrictionFlag:JX}}catch(RX){return SR._error("Error parsing AVC SPS:",RX),null}},kR=XX=>{const RX=vX(XX);XX.skipBits(4),XX.skipBits(4);for(let CX=0;CX<=RX;CX++)vX(XX),vX(XX),XX.skipBits(1);XX.skipBits(5),XX.skipBits(5),XX.skipBits(5),XX.skipBits(5)},mR=XX=>XX>>1&63,vR=XX=>{try{const RX=[],CX=[],fX=[],aX=[];for(const iX of BR(XX)){const nX=XX.subarray(iX.offset,iX.offset+iX.length),AX=mR(nX[0]);AX===pR.VPS_NUT?RX.push(nX):AX===pR.SPS_NUT?CX.push(nX):AX===pR.PPS_NUT?fX.push(nX):AX!==pR.PREFIX_SEI_NUT&&AX!==pR.SUFFIX_SEI_NUT||aX.push(nX)}if(0===CX.length||0===fX.length)return null;const nX=(XX=>{try{const RX=new GR(MR(XX));RX.skipBits(16),RX.readBits(4);const CX=RX.readBits(3),fX=RX.readBits(1),{general_profile_space:aX,general_tier_flag:nX,general_profile_idc:AX,general_profile_compatibility_flags:oX,general_constraint_indicator_flags:iX,general_level_idc:LX}=KR(RX,CX);vX(RX);const cX=vX(RX);let dX=0;3===cX&&(dX=RX.readBits(1));const hX=vX(RX),PX=vX(RX);let GX=hX,NX=PX;if(RX.readBits(1)){const XX=vX(RX),CX=vX(RX),fX=vX(RX),aX=vX(RX);let nX=1,AX=1;const oX=0===dX?cX:0;1===oX?(nX=2,AX=2):2===oX&&(nX=2,AX=1),GX-=(XX+CX)*nX,NX-=(fX+aX)*AX}const eX=vX(RX),bX=vX(RX);vX(RX);const QX=RX.readBits(1);let TX=0;for(let XX=QX?0:CX;XX<=CX;XX++)vX(RX),TX=vX(RX),vX(RX);vX(RX),vX(RX),vX(RX),vX(RX),vX(RX),vX(RX),RX.readBits(1)&&RX.readBits(1)&&qR(RX),RX.skipBits(1),RX.skipBits(1),RX.readBits(1)&&(RX.skipBits(4),RX.skipBits(4),vX(RX),vX(RX),RX.skipBits(1));const uX=vX(RX);if(lR(RX,uX),RX.readBits(1)){const XX=vX(RX);for(let CX=0;CX<XX;CX++)vX(RX),RX.skipBits(1)}RX.skipBits(1),RX.skipBits(1);let jX=2,SX=2,zX=2,WX=0,ZX=0,JX={num:1,den:1};if(RX.readBits(1)){const XX=DR(RX,CX);JX=XX.pixelAspectRatio,jX=XX.colourPrimaries,SX=XX.transferCharacteristics,zX=XX.matrixCoefficients,WX=XX.fullRangeFlag,ZX=XX.minSpatialSegmentationIdc}return{displayWidth:GX,displayHeight:NX,pixelAspectRatio:JX,colourPrimaries:jX,transferCharacteristics:SX,matrixCoefficients:zX,fullRangeFlag:WX,maxDecFrameBuffering:TX+1,spsMaxSubLayersMinus1:CX,spsTemporalIdNestingFlag:fX,generalProfileSpace:aX,generalTierFlag:nX,generalProfileIdc:AX,generalProfileCompatibilityFlags:oX,generalConstraintIndicatorFlags:iX,generalLevelIdc:LX,chromaFormatIdc:cX,bitDepthLumaMinus8:eX,bitDepthChromaMinus8:bX,minSpatialSegmentationIdc:ZX}}catch(RX){return SR._error("Error parsing HEVC SPS:",RX),null}})(CX[0]);if(!nX)return null;let AX=0;if(fX.length>0){const XX=fX[0],RX=new GR(MR(XX));RX.skipBits(16),vX(RX),vX(RX),RX.skipBits(1),RX.skipBits(1),RX.skipBits(3),RX.skipBits(1),RX.skipBits(1),vX(RX),vX(RX),KX(RX),RX.skipBits(1),RX.skipBits(1),RX.readBits(1)&&vX(RX),KX(RX),KX(RX),RX.skipBits(1),RX.skipBits(1),RX.skipBits(1),RX.skipBits(1);const CX=RX.readBits(1),aX=RX.readBits(1);AX=CX||aX?CX&&!aX?2:!CX&&aX?3:0:0}const oX=[...RX.length?[{arrayCompleteness:1,nalUnitType:pR.VPS_NUT,nalUnits:RX}]:[],...CX.length?[{arrayCompleteness:1,nalUnitType:pR.SPS_NUT,nalUnits:CX}]:[],...fX.length?[{arrayCompleteness:1,nalUnitType:pR.PPS_NUT,nalUnits:fX}]:[],...aX.length?[{arrayCompleteness:1,nalUnitType:mR(aX[0][0]),nalUnits:aX}]:[]];return{configurationVersion:1,generalProfileSpace:nX.generalProfileSpace,generalTierFlag:nX.generalTierFlag,generalProfileIdc:nX.generalProfileIdc,generalProfileCompatibilityFlags:nX.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:nX.generalConstraintIndicatorFlags,generalLevelIdc:nX.generalLevelIdc,minSpatialSegmentationIdc:nX.minSpatialSegmentationIdc,parallelismType:AX,chromaFormatIdc:nX.chromaFormatIdc,bitDepthLumaMinus8:nX.bitDepthLumaMinus8,bitDepthChromaMinus8:nX.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:nX.spsMaxSubLayersMinus1+1,temporalIdNested:nX.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:oX}}catch(RX){return SR._error("Error building HEVC Decoder Configuration Record:",RX),null}},KR=(XX,RX)=>{const CX=XX.readBits(2),fX=XX.readBits(1),aX=XX.readBits(5);let nX=0;for(let cX=0;cX<32;cX++)nX=nX<<1|XX.readBits(1);const AX=new Uint8Array(6);for(let cX=0;cX<6;cX++)AX[cX]=XX.readBits(8);const oX=XX.readBits(8),iX=[],LX=[];for(let cX=0;cX<RX;cX++)iX.push(XX.readBits(1)),LX.push(XX.readBits(1));if(RX>0)for(let cX=RX;cX<8;cX++)XX.skipBits(2);for(let cX=0;cX<RX;cX++)iX[cX]&&XX.skipBits(88),LX[cX]&&XX.skipBits(8);return{general_profile_space:CX,general_tier_flag:fX,general_profile_idc:aX,general_profile_compatibility_flags:nX,general_constraint_indicator_flags:AX,general_level_idc:oX}},qR=XX=>{for(let RX=0;RX<4;RX++)for(let CX=0;CX<(3===RX?2:6);CX++){if(XX.readBits(1)){const CX=Math.min(64,1<<4+(RX<<1));RX>1&&KX(XX);for(let RX=0;RX<CX;RX++)KX(XX)}else vX(XX)}},lR=(XX,RX)=>{const CX=[];for(let fX=0;fX<RX;fX++)CX[fX]=YR(XX,fX,RX,CX)},YR=(XX,RX,CX,fX)=>{let aX=0,nX=0,AX=0;if(0!==RX&&(nX=XX.readBits(1)),nX){if(RX===CX){AX=RX-(vX(XX)+1)}else AX=RX-1;XX.readBits(1),vX(XX);const nX=fX[AX]??0;for(let RX=0;RX<=nX;RX++){XX.readBits(1)||XX.readBits(1)}aX=fX[AX]}else{const RX=vX(XX),CX=vX(XX);for(let fX=0;fX<RX;fX++)vX(XX),XX.readBits(1);for(let fX=0;fX<CX;fX++)vX(XX),XX.readBits(1);aX=RX+CX}return aX},DR=(XX,RX)=>{let CX=2,fX=2,aX=2,nX=0,AX=0,oX={num:1,den:1};if(XX.readBits(1)){const RX=XX.readBits(8);if(255===RX)oX={num:XX.readBits(16),den:XX.readBits(16)};else{const XX=xR[RX];XX&&(oX=XX)}}return XX.readBits(1)&&XX.readBits(1),XX.readBits(1)&&(XX.readBits(3),nX=XX.readBits(1),XX.readBits(1)&&(CX=XX.readBits(8),fX=XX.readBits(8),aX=XX.readBits(8))),XX.readBits(1)&&(vX(XX),vX(XX)),XX.readBits(1),XX.readBits(1),XX.readBits(1),XX.readBits(1)&&(vX(XX),vX(XX),vX(XX),vX(XX)),XX.readBits(1)&&(XX.readBits(32),XX.readBits(32),XX.readBits(1)&&vX(XX),XX.readBits(1)&&IR(XX,!0,RX)),XX.readBits(1)&&(XX.readBits(1),XX.readBits(1),XX.readBits(1),AX=vX(XX),vX(XX),vX(XX),vX(XX),vX(XX)),{pixelAspectRatio:oX,colourPrimaries:CX,transferCharacteristics:fX,matrixCoefficients:aX,fullRangeFlag:nX,minSpatialSegmentationIdc:AX}},IR=(XX,RX,CX)=>{let fX=!1,aX=!1,nX=!1;RX&&(fX=1===XX.readBits(1),aX=1===XX.readBits(1),(fX||aX)&&(nX=1===XX.readBits(1),nX&&(XX.readBits(8),XX.readBits(5),XX.readBits(1),XX.readBits(5)),XX.readBits(4),XX.readBits(4),nX&&XX.readBits(4),XX.readBits(5),XX.readBits(5),XX.readBits(5)));for(let AX=0;AX<=CX;AX++){let RX=!0;1===XX.readBits(1)||(RX=1===XX.readBits(1));let CX=!1;RX?vX(XX):CX=1===XX.readBits(1);let AX=1;if(!CX){AX=vX(XX)+1}fX&&wR(XX,AX,nX),aX&&wR(XX,AX,nX)}},wR=(XX,RX,CX)=>{for(let fX=0;fX<RX;fX++)vX(XX),vX(XX),CX&&(vX(XX),vX(XX)),XX.readBits(1)};var HR;!function(XX){XX[XX.audAllowed=0]="audAllowed",XX[XX.beforeFirstVcl=1]="beforeFirstVcl",XX[XX.afterFirstVcl=2]="afterFirstVcl",XX[XX.eoBitstreamAllowed=3]="eoBitstreamAllowed",XX[XX.noMoreDataAllowed=4]="noMoreDataAllowed"}(HR||(HR={}));const sR=XX=>{const RX=lX(XX),CX=RX.getUint8(9),fX=RX.getUint16(10,!0),aX=RX.getUint32(12,!0),nX=RX.getInt16(16,!0),AX=RX.getUint8(18);let oX=null;return AX&&(oX=XX.subarray(19,21+CX)),{outputChannelCount:CX,preSkip:fX,inputSampleRate:aX,outputGain:nX,channelMappingFamily:AX,channelMappingTable:oX}};var OR;!function(XX){XX[XX.STREAMINFO=0]="STREAMINFO",XX[XX.VORBIS_COMMENT=4]="VORBIS_COMMENT",XX[XX.PICTURE=6]="PICTURE"}(OR||(OR={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const gR=[1,2,3,6],ER=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],tR=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],rR=[16,16,20,20,0,24,24,0],XC=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],RC=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],CC=[32e3,44100,48e3,0],fC=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],aC=[512,1024,2048,4096],nC=XX=>{const RX=AC(XX),CX=lX(XX);let fX=RX?4*Math.ceil(RX.frameSize/4):0,aX=null;for(;fX+4<=XX.length&&1683496997===CX.getUint32(fX);){const RX=oC(XX.subarray(fX));if(!RX)break;aX??=RX,fX+=RX.frameSize}if(RX)return{frameSize:aX?fX:RX.frameSize,sampleRate:RX.sampleRate,numberOfChannels:RX.numberOfChannels,sampleCount:RX.sampleCount,channelLayout:RX.channelLayout,pcmResolution:RX.pcmResolution,bitRate:RX.bitRate,core:RX,hasExtensions:null!==aX};if(!aX?.asset)return null;const{asset:nX}=aX;return{frameSize:fX,sampleRate:nX.sampleRate,numberOfChannels:nX.numberOfChannels,sampleCount:nX.sampleCount,channelLayout:nX.channelLayout,pcmResolution:nX.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},AC=XX=>{if(XX.length<18)return null;if(127!==XX[0]||254!==XX[1]||128!==XX[2]||1!==XX[3])return null;const RX=new GR(XX);if(RX.skipBits(32),RX.skipBits(1),31!==RX.readBits(5))return null;const CX=RX.readBits(1),fX=RX.readBits(7)+1;if(fX%8!==0)return null;const aX=RX.readBits(14)+1;if(aX<96)return null;const nX=RX.readBits(6);if(nX>=XC.length)return null;const AX=ER[RX.readBits(4)];if(0===AX)return null;const oX=tR[RX.readBits(5)];if(0!==RX.readBits(1))return null;RX.skipBits(4),RX.skipBits(5);const iX=RX.readBits(2);if(3===iX)return null;RX.skipBits(1),CX&&RX.skipBits(16),RX.skipBits(7);const LX=rR[RX.readBits(3)];if(0===LX)return null;const cX=0!==iX;return{frameSize:aX,sampleRate:AX,numberOfChannels:XC[nX]+(cX?1:0),sampleCount:32*fX,channelLayout:RC[nX]|(cX?8:0),amode:nX,lfePresent:cX,bitRate:oX,pcmResolution:LX}},oC=XX=>{if(XX.length<10)return null;if(100!==XX[0]||88!==XX[1]||32!==XX[2]||37!==XX[3])return null;const RX=new GR(XX);RX.skipBits(32),RX.skipBits(8);const CX=RX.readBits(2),fX=RX.readBits(1),aX=8+4*fX,nX=16+4*fX;RX.skipBits(aX);const AX=RX.readBits(nX)+1,oX={frameSize:AX,asset:null};if(!RX.readBits(1))return oX;const iX=CC[RX.readBits(2)],LX=512*(RX.readBits(3)+1);RX.readBits(1)&&RX.skipBits(36);const cX=RX.readBits(3)+1,dX=RX.readBits(3)+1,hX=[];for(let bX=0;bX<cX;bX++)hX.push(RX.readBits(CX+1));for(const bX of hX)RX.skipBits(8*RR(bX));if(RX.readBits(1)){RX.skipBits(2);const XX=RX.readBits(2)+1<<2,CX=RX.readBits(2)+1;RX.skipBits(CX*XX)}for(let bX=0;bX<dX;bX++)RX.skipBits(nX);RX.skipBits(9),RX.skipBits(3),RX.readBits(1)&&RX.skipBits(4),RX.readBits(1)&&RX.skipBits(24),RX.readBits(1)&&RX.skipBits(8*(RX.readBits(10)+1));const PX=RX.readBits(5)+1,GX=fC[RX.readBits(4)],NX=RX.readBits(8)+1;let eX=0;if(RX.readBits(1)&&(NX>2&&RX.skipBits(1),NX>6&&RX.skipBits(1),RX.readBits(1))){const XX=RX.readBits(2)+1<<2;eX=RX.readBits(XX)}return 0===iX||RX.getBitsLeft()<0?oX:{frameSize:AX,asset:{sampleRate:GX,numberOfChannels:NX,sampleCount:Math.round(LX*GX/iX),channelLayout:eX,pcmResolution:PX}}},iC=XX=>{const RX=new Uint8Array(20),CX=lX(RX);CX.setUint32(0,XX.sampleRate),CX.setUint32(4,XX.bitRate),CX.setUint32(8,XX.bitRate),RX[12]=XX.pcmResolution;const fX=XX.core&&!XX.hasExtensions?1:0,aX=new GR(RX);return aX.seekToByte(13),aX.writeBits(2,Math.max(aC.indexOf(XX.sampleCount),0)),aX.writeBits(5,fX),aX.writeBits(1,XX.core?.lfePresent?1:0),aX.writeBits(6,XX.core?.amode??0),aX.writeBits(14,XX.core?XX.core.frameSize-1:0),aX.writeBits(1,0),aX.writeBits(3,0),aX.writeBits(16,XX.channelLayout),aX.writeBits(1,0),aX.writeBits(1,0),aX.writeBits(1,0),aX.writeBits(5,0),RX},LC=["avc","hevc","vp9","av1","vp8","prores"],cC=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],dC=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],hC=[...dC,...cC],PC=["webvtt"],GC=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],NC=["ap4x","ap4h","apch","apcn","apcs","apco"],eC=["dtsc","dtsh","dtsl","dtse"],bC=XX=>{const RX=XX.split("."),CX=Number(RX[1]),fX=RX[2],aX=(CX<<5)+Number(fX.slice(0,-1)),nX="H"===fX.slice(-1)?1:0,AX=Number(RX[3]);return[129,aX,(nX<<7)+((8===AX?0:1)<<6)+((12===AX?1:0)<<5)+((RX[4]?Number(RX[4]):0)<<4)+((RX[5]?Number(RX[5][0]):1)<<3)+((RX[5]?Number(RX[5][1]):1)<<2)+(RX[5]?Number(RX[5][2]):0),0]},QC=/^pcm-([usf])(\\d+)(be)?$/,TC=XX=>{if(VX(cC.includes(XX)),"ulaw"===XX)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===XX)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const RX=QC.exec(XX);let CX;VX(RX),CX="u"===RX[1]?"unsigned":"s"===RX[1]?"signed":"float";return{dataType:CX,sampleSize:Number(RX[2])/8,littleEndian:"be"!==RX[3],silentValue:"pcm-u8"===XX?128:0}},uC=XX=>XX.startsWith("avc1")||XX.startsWith("avc3")?"avc":XX.startsWith("hev1")||XX.startsWith("hvc1")?"hevc":"vp8"===XX?"vp8":XX.startsWith("vp09")?"vp9":XX.startsWith("av01")?"av1":NC.includes(XX)?"prores":"mp3"===XX||"mp4a.69"===XX||"mp4a.6B"===XX||"mp4a.6b"===XX||"mp4a.40.34"===XX?"mp3":XX.startsWith("mp4a.40.")||"mp4a.67"===XX?"aac":"opus"===XX||"Opus"===XX?"opus":"vorbis"===XX?"vorbis":"flac"===XX?"flac":"ac-3"===XX||"ac3"===XX?"ac3":"ec-3"===XX||"eac3"===XX?"eac3":eC.includes(XX)?"dts":"ulaw"===XX?"ulaw":"alaw"===XX?"alaw":QC.test(XX)?XX:"webvtt"===XX?"webvtt":null,jC=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...NC],SC=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,zC=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,WC=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,ZC=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,JC=(XX,RX)=>{if(!XX)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof XX)throw new TypeError("Video chunk metadata must be an object.");if(!XX.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof XX.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof XX.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!jC.some((RX=>XX.decoderConfig.codec.startsWith(RX))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(XX.decoderConfig.codedWidth)||XX.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(XX.decoderConfig.codedHeight)||XX.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==XX.decoderConfig.displayAspectWidth&&(!Number.isInteger(XX.decoderConfig.displayAspectWidth)||XX.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==XX.decoderConfig.displayAspectHeight&&(!Number.isInteger(XX.decoderConfig.displayAspectHeight)||XX.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==XX.decoderConfig.displayAspectWidth!==(void 0!==XX.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==XX.decoderConfig.description&&!OX(XX.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==XX.decoderConfig.colorSpace){const{colorSpace:RX}=XX.decoderConfig;if("object"!==typeof RX)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const CX=Object.keys(IX);if(null!=RX.primaries&&!CX.includes(RX.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${CX.join(", ")}.`);const fX=Object.keys(wX);if(null!=RX.transfer&&!fX.includes(RX.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${fX.join(", ")}.`);const aX=Object.keys(HX);if(null!=RX.matrix&&!aX.includes(RX.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${aX.join(", ")}.`);if(null!=RX.fullRange&&"boolean"!==typeof RX.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(XX.decoderConfig.codec.startsWith("avc1")||XX.decoderConfig.codec.startsWith("avc3")){if(!SC.test(XX.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(XX.decoderConfig.codec.startsWith("hev1")||XX.decoderConfig.codec.startsWith("hvc1")){if(!zC.test(XX.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(XX.decoderConfig.codec.startsWith("vp8")){if("vp8"!==XX.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(XX.decoderConfig.codec.startsWith("vp09")){if(!WC.test(XX.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(XX.decoderConfig.codec.startsWith("av01")){if(!ZC.test(XX.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(NC.some((RX=>XX.decoderConfig.codec.startsWith(RX)))&&!NC.some((RX=>XX.decoderConfig.codec===RX)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${NC.join(", ")}.`);if(null!==RX&&uC(XX.decoderConfig.codec)!==RX)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${XX.decoderConfig.codec}\' does not fit to the track codec \'${RX}\'.`)},pC=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],BC=(XX,RX)=>{if(!XX)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof XX)throw new TypeError("Audio chunk metadata must be an object.");if(!XX.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof XX.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof XX.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!pC.some((RX=>XX.decoderConfig.codec.startsWith(RX))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(XX.decoderConfig.sampleRate)||XX.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(XX.decoderConfig.numberOfChannels)||XX.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==XX.decoderConfig.description&&!OX(XX.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(XX.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==XX.decoderConfig.codec&&"mp4a.6B"!==XX.decoderConfig.codec&&"mp4a.6b"!==XX.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(XX.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(XX.decoderConfig.codec.startsWith("mp3")||XX.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==XX.decoderConfig.codec&&"mp4a.69"!==XX.decoderConfig.codec&&"mp4a.6B"!==XX.decoderConfig.codec&&"mp4a.6b"!==XX.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(XX.decoderConfig.codec.startsWith("opus")){if("opus"!==XX.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(XX.decoderConfig.description&&XX.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(XX.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==XX.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!XX.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(XX.decoderConfig.codec.startsWith("flac")){if("flac"!==XX.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const RX=42;if(!XX.decoderConfig.description||XX.decoderConfig.description.byteLength<RX)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(XX.decoderConfig.codec.startsWith("ac-3")||XX.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==XX.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(XX.decoderConfig.codec.startsWith("ec-3")||XX.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==XX.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(XX.decoderConfig.codec.startsWith("dts")){if(!eC.includes(XX.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${eC.join(", ")}.`)}else if((XX.decoderConfig.codec.startsWith("pcm")||XX.decoderConfig.codec.startsWith("ulaw")||XX.decoderConfig.codec.startsWith("alaw"))&&!cC.includes(XX.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${cC.join(", ")}).`);if(null!==RX&&uC(XX.decoderConfig.codec)!==RX)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${XX.decoderConfig.codec}\' does not fit to the track codec \'${RX}\'.`)},VC=XX=>{if(!XX)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof XX)throw new TypeError("Subtitle metadata must be an object.");if(!XX.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof XX.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof XX.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var MC;!function(XX){XX[XX.FrameCount=1]="FrameCount",XX[XX.FileSize=2]="FileSize",XX[XX.Toc=4]="Toc"}(MC||(MC={}));class UC{constructor(XX,RX,CX,fX,aX){this.bytes=XX,this.view=RX,this.offset=CX,this.start=fX,this.end=aX,this.bufferPos=fX-CX}static tempFromBytes(XX){return new UC(XX,lX(XX),0,0,XX.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(XX){this.bufferPos=XX-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(XX){this.bufferPos+=XX}slice(XX){let RX=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-XX;if(XX<this.start||XX+RX>this.end)throw new RangeError("Slicing outside of original slice.");return new UC(this.bytes,this.view,this.offset,XX,XX+RX)}}const FC=(XX,RX)=>{if(XX.filePos<XX.start||XX.filePos+RX>XX.end)throw new RangeError(`Tried reading [${XX.filePos}, ${XX.filePos+RX}), but slice is [${XX.start}, ${XX.end}). This is likely an internal error, please report it alongside the file that caused it.`)},xC=(XX,RX)=>{FC(XX,RX);const CX=XX.bytes.subarray(XX.bufferPos,XX.bufferPos+RX);return XX.bufferPos+=RX,CX};var yC,kC;!function(XX){XX[XX.Unsynchronisation=128]="Unsynchronisation",XX[XX.ExtendedHeader=64]="ExtendedHeader",XX[XX.ExperimentalIndicator=32]="ExperimentalIndicator",XX[XX.Footer=16]="Footer"}(yC||(yC={})),function(XX){XX[XX.ISO_8859_1=0]="ISO_8859_1",XX[XX.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",XX[XX.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",XX[XX.UTF_8=3]="UTF_8"}(kC||(kC={}));class mC{constructor(XX){this.mutex=new gX,this.trackTimestampInfo=new WeakMap,this.output=XX}onTrackClose(XX){}validateTimestamp(XX,RX,CX){let fX=this.trackTimestampInfo.get(XX);if(fX){if(CX&&(fX.maxTimestampBeforeLastKeyPacket=fX.maxTimestamp),null!==fX.maxTimestampBeforeLastKeyPacket&&RX<fX.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${RX}s, but largest timestamp is ${fX.maxTimestampBeforeLastKeyPacket}s.`);fX.maxTimestamp=Math.max(fX.maxTimestamp,RX)}else{if(!CX)throw new Error("First packet must be a key packet.");fX={maxTimestamp:RX,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(XX,fX)}}}const vC=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const KC=XX=>{const RX=Math.floor(XX/36e5),CX=Math.floor(XX%36e5/6e4),fX=Math.floor(XX%6e4/1e3),aX=XX%1e3;return RX.toString().padStart(2,"0")+":"+CX.toString().padStart(2,"0")+":"+fX.toString().padStart(2,"0")+"."+aX.toString().padStart(3,"0")};class qC{constructor(XX){this.writer=XX,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(XX){this.helperView.setUint32(0,XX,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(XX){this.helperView.setUint32(0,Math.floor(XX/2**32),!1),this.helperView.setUint32(4,XX,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(XX){for(let RX=0;RX<XX.length;RX++)this.helperView.setUint8(RX%8,XX.charCodeAt(RX)),RX%8===7&&this.writer.write(this.helper);XX.length%8!==0&&this.writer.write(this.helper.subarray(0,XX.length%8))}writeBox(XX){if(this.offsets.set(XX,this.writer.getPos()),XX.contents&&!XX.children)this.writeBoxHeader(XX,XX.size??XX.contents.byteLength+8),this.writer.write(XX.contents);else{const RX=this.writer.getPos();if(this.writeBoxHeader(XX,0),XX.contents&&this.writer.write(XX.contents),XX.children)for(const aX of XX.children)aX&&this.writeBox(aX);const CX=this.writer.getPos(),fX=XX.size??CX-RX;this.writer.seek(RX),this.writeBoxHeader(XX,fX),this.writer.seek(CX)}}writeBoxHeader(XX,RX){this.writeU32(XX.largeSize?1:RX),this.writeAscii(XX.type),XX.largeSize&&this.writeU64(RX)}measureBoxHeader(XX){return 8+(XX.largeSize?8:0)}patchBox(XX){const RX=this.offsets.get(XX);VX(void 0!==RX);const CX=this.writer.getPos();this.writer.seek(RX),this.writeBox(XX),this.writer.seek(CX)}measureBox(XX){if(XX.contents&&!XX.children){return this.measureBoxHeader(XX)+XX.contents.byteLength}{let RX=this.measureBoxHeader(XX);if(XX.contents&&(RX+=XX.contents.byteLength),XX.children)for(const CX of XX.children)CX&&(RX+=this.measureBox(CX));return RX}}}const lC=new Uint8Array(8),YC=new DataView(lC.buffer),DC=XX=>[(XX%256+256)%256],IC=XX=>(YC.setUint16(0,XX,!1),[lC[0],lC[1]]),wC=XX=>(YC.setInt16(0,XX,!1),[lC[0],lC[1]]),HC=XX=>(YC.setUint32(0,XX,!1),[lC[1],lC[2],lC[3]]),sC=XX=>(YC.setUint32(0,XX,!1),[lC[0],lC[1],lC[2],lC[3]]),OC=XX=>(YC.setInt32(0,XX,!1),[lC[0],lC[1],lC[2],lC[3]]),gC=XX=>(YC.setUint32(0,Math.floor(XX/2**32),!1),YC.setUint32(4,XX,!1),[lC[0],lC[1],lC[2],lC[3],lC[4],lC[5],lC[6],lC[7]]),EC=XX=>(YC.setInt32(0,Math.floor(XX/2**32),!1),YC.setUint32(4,XX,!1),[lC[0],lC[1],lC[2],lC[3],lC[4],lC[5],lC[6],lC[7]]),tC=XX=>(YC.setInt16(0,256*XX,!1),[lC[0],lC[1]]),rC=XX=>(YC.setInt32(0,65536*XX,!1),[lC[0],lC[1],lC[2],lC[3]]),Xf=XX=>(YC.setInt32(0,2**30*XX,!1),[lC[0],lC[1],lC[2],lC[3]]),Rf=(XX,RX)=>{const CX=[];let fX=XX;do{let XX=127&fX;fX>>=7,CX.length>0&&(XX|=128),CX.push(XX),void 0!==RX&&RX--}while(fX>0||RX);return CX.reverse()},Cf=function(XX){let RX=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const CX=Array(XX.length).fill(null).map(((RX,CX)=>XX.charCodeAt(CX)));return RX&&CX.push(0),CX},ff=XX=>[rC(XX[0]),rC(XX[1]),Xf(XX[2]),rC(XX[3]),rC(XX[4]),Xf(XX[5]),rC(XX[6]),rC(XX[7]),Xf(XX[8])],af=(XX,RX,CX)=>({type:XX,contents:RX&&new Uint8Array(RX.flat(10)),children:CX}),nf=(XX,RX,CX,fX,aX)=>af(XX,[DC(RX),HC(CX),fX??[]],aX),Af=()=>af("styp",[Cf("iso5"),sC(0),Cf("iso5"),Cf("iso6"),Cf("mp41"),Cf("cmfc"),Cf("dash")]),of=(XX,RX)=>{const CX=Math.max(0,XX.minWrittenTimestamp);let fX=Math.max(0,XX.maxWrittenEndTimestamp-CX);return Number.isFinite(fX)||(fX=0),nf("sidx",1,0,[sC(1),sC(Ka),gC(la(CX,Ka)),gC(0),IC(0),IC(1),sC(2147483647&RX),sC(la(fX,Ka)),sC(0)])},Lf=XX=>({type:"mdat",largeSize:XX}),df=XX=>af("moov",void 0,[hf(XX.creationTime,XX.trackDatas),...XX.trackDatas.map((RX=>Pf(RX,XX.creationTime))),XX.isFragmented?Xa(XX.trackDatas):null,Ga(XX)]),hf=(XX,RX)=>{const CX=Math.max(0,...RX.map((XX=>Math.max(0,la(Ya(XX),Ka)+la(XX.startTimestampOffset??0,Ka))))),fX=Math.max(0,...RX.map((XX=>XX.track.id)))+1,aX=!mX(XX)||!mX(CX),nX=aX?gC:sC;return nf("mvhd",+aX,0,[nX(XX),nX(XX),sC(Ka),nX(CX),rC(1),tC(1),Array(10).fill(0),ff(UX),Array(24).fill(0),sC(fX)])},Pf=(XX,RX)=>{const CX=qa(XX),fX=null!==XX.startTimestampOffset&&0!==XX.startTimestampOffset;return af("trak",void 0,[Gf(XX,RX),fX?Nf(XX):null,ef(XX,RX),void 0!==CX.name?af("udta",void 0,[af("name",[...DX.encode(CX.name)])]):null])},Gf=(XX,RX)=>{const CX=Math.max(0,la(Ya(XX),Ka)+la(XX.startTimestampOffset??0,Ka)),fX=!mX(RX)||!mX(CX),aX=fX?gC:sC;let nX;if("video"===XX.type&&XX.track.metadata.transformationMatrix)nX=XX.track.metadata.transformationMatrix;else if("video"===XX.type){const{rotation:RX,flip:CX}=XX.track.metadata;nX=((XX,RX,CX)=>{const[fX,aX,,nX,AX]=XX,oX=Math.abs(fX)*RX+Math.abs(nX)*CX,iX=Math.abs(aX)*RX+Math.abs(AX)*CX;return yX(yX(xX(-RX/2,-CX/2),XX),xX(oX/2,iX/2))})(yX(FX(RX??0),[CX?-1:1,0,0,0,1,0,0,0,1]),XX.info.width,XX.info.height)}else nX=UX;let AX=2;!1!==XX.track.metadata.disposition?.default&&(AX|=1);const oX="video"===XX.type?0:"audio"===XX.type?1:"subtitle"===XX.type?2:tX(XX);return nf("tkhd",+fX,AX,[aX(RX),aX(RX),sC(XX.track.id),sC(0),aX(CX),Array(8).fill(0),IC(0),IC(oX),tC("audio"===XX.type?1:0),IC(0),ff(nX),rC("video"===XX.type?XX.info.width:0),rC("video"===XX.type?XX.info.height:0)])},Nf=XX=>{const RX=XX.startTimestampOffset;if(VX(null!==RX),RX>0){const CX=la(RX,Ka),fX=la(Ya(XX),Ka),aX=!mX(CX)||!mX(fX),nX=aX?gC:sC,AX=aX?EC:OC;return af("edts",void 0,[nf("elst",aX?1:0,0,[sC(2),nX(CX),AX(-1),rC(1),nX(fX),AX(0),rC(1)])])}{const fX=la(-RX,XX.timescale),aX=Math.max(0,la(Ya(XX),Ka)+la(RX,Ka)),nX=!((CX=fX)>=-(2**31)&&CX<2**31)||!mX(aX),AX=nX?gC:sC,oX=nX?EC:OC;return af("edts",void 0,[nf("elst",nX?1:0,0,[sC(1),AX(aX),oX(fX),rC(1)])])}var CX},ef=(XX,RX)=>af("mdia",void 0,[bf(XX,RX),uf(!0,Qf[XX.type],Tf[XX.type]),jf(XX)]),bf=(XX,RX)=>{const CX=la(Ya(XX),XX.timescale),fX=!mX(RX)||!mX(CX),aX=fX?gC:sC;return nf("mdhd",+fX,0,[aX(RX),aX(RX),sC(XX.timescale),aX(CX),IC(Ba(XX.track.metadata.languageCode??XR)),IC(0)])},Qf={video:"vide",audio:"soun",subtitle:"text"},Tf={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},uf=function(XX,RX,CX){let fX=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return nf("hdlr",0,0,[XX?Cf("mhlr"):sC(0),Cf(RX),Cf(fX),sC(0),sC(0),Cf(CX,!0)])},jf=XX=>af("minf",void 0,[Sf[XX.type](),zf(),Jf(XX)]),Sf={video:()=>nf("vmhd",0,1,[IC(0),IC(0),IC(0),IC(0)]),audio:()=>nf("smhd",0,0,[IC(0),IC(0)]),subtitle:()=>nf("nmhd",0,0)},zf=()=>af("dinf",void 0,[Wf()]),Wf=()=>nf("dref",0,0,[sC(1)],[Zf()]),Zf=()=>nf("url ",0,1),Jf=XX=>{const RX=XX.compositionTimeOffsetTable.length>1||XX.compositionTimeOffsetTable.some((XX=>0!==XX.sampleCompositionTimeOffset));return af("stbl",void 0,[pf(XX),Hf(XX),RX?tf(XX):null,RX?rf(XX):null,Of(XX),gf(XX),Ef(XX),sf(XX)])},pf=XX=>{let RX;if("video"===XX.type)RX=Bf(Sa(XX.track.source._codec,XX.info.decoderConfig.codec),XX);else if("audio"===XX.type){const CX=Wa(XX.track.source._codec,XX.info.decoderConfig.codec,XX.muxer.isQuickTime);VX(CX),RX=xf(CX,XX)}else"subtitle"===XX.type&&(RX=wf(Ja[XX.track.source._codec],XX));return VX(RX),nf("stsd",0,0,[sC(1)],[RX])},Bf=(XX,RX)=>af(XX,[Array(6).fill(0),IC(1),IC(0),IC(0),Array(12).fill(0),IC(RX.info.width),IC(RX.info.height),sC(4718592),sC(4718592),sC(0),IC(1),DC(18),Cf(ZR),Array(13).fill(0),IC(RX.info.hasAlphaChannel?32:24),wC(65535)],[za[RX.track.source._codec]?.(RX)??null,Mf(RX),sX(RX.info.decoderConfig.colorSpace)?null:Uf(RX),Vf(RX)]),Vf=XX=>0===XX.avgBitrate&&0===XX.maxBitrate?null:af("btrt",[sC(0),sC(XX.maxBitrate),sC(XX.avgBitrate)]),Mf=XX=>XX.info.pixelAspectRatio.num===XX.info.pixelAspectRatio.den?null:af("pasp",[sC(XX.info.pixelAspectRatio.num),sC(XX.info.pixelAspectRatio.den)]),Uf=XX=>{const RX=XX.info.decoderConfig.colorSpace;return af("colr",[Cf(XX.muxer.isQuickTime?"nclc":"nclx"),IC(null!=RX?.primaries?IX[RX.primaries]:2),IC(null!=RX?.transfer?wX[RX.transfer]:2),IC(null!=RX?.matrix?HX[RX.matrix]:2),XX.muxer.isQuickTime?[]:DC((RX?.fullRange?1:0)<<7)])},Ff=XX=>{if(!XX.info.decoderConfig)return null;const RX=XX.info.decoderConfig,CX=RX.codec.split("."),fX=Number(CX[1]),aX=Number(CX[2]),nX=(Number(CX[3])<<4)+((CX[4]?Number(CX[4]):1)<<1)+(CX[8]?Number(CX[8]):Number(RX.colorSpace?.fullRange??0)),AX=CX[5]?Number(CX[5]):RX.colorSpace?.primaries?IX[RX.colorSpace.primaries]:1,oX=CX[6]?Number(CX[6]):RX.colorSpace?.transfer?wX[RX.colorSpace.transfer]:1,iX=CX[7]?Number(CX[7]):RX.colorSpace?.matrix?HX[RX.colorSpace.matrix]:1;return nf("vpcC",1,0,[DC(fX),DC(aX),DC(nX),DC(AX),DC(oX),DC(iX),IC(0)])},xf=(XX,RX)=>{let CX,fX=0,aX=16;const nX=cC.includes(RX.track.source._codec);if(nX){const XX=RX.track.source._codec,{sampleSize:CX}=TC(XX);aX=8*CX,aX>16&&(fX=1)}if(RX.muxer.isQuickTime&&(fX=1),0===fX)CX=[Array(6).fill(0),IC(1),IC(fX),IC(0),sC(0),IC(RX.info.numberOfChannels),IC(aX),IC(0),IC(0),IC(RX.info.sampleRate<65536?RX.info.sampleRate:0),IC(0)];else{const XX=nX?0:-2;CX=[Array(6).fill(0),IC(1),IC(fX),IC(0),sC(0),IC(RX.info.numberOfChannels),IC(Math.min(aX,16)),wC(XX),IC(0),IC(RX.info.sampleRate<65536?RX.info.sampleRate:0),IC(0),nX?[sC(1),sC(aX/8),sC(RX.info.numberOfChannels*aX/8)]:[sC(0),sC(0),sC(0)],sC(2)]}return af(XX,CX,[Za(RX.track.source._codec,RX.muxer.isQuickTime)?.(RX)??null,Vf(RX)])},yf=XX=>{let RX;switch(XX.track.source._codec){case"aac":RX=64;break;case"mp3":RX=107;break;case"vorbis":RX=221;break;default:throw new Error(`Unhandled audio codec: ${XX.track.source._codec}`)}let CX=[...DC(RX),...DC(21),...HC(0),...sC(XX.maxBitrate),...sC(XX.avgBitrate)];if(XX.info.decoderConfig.description){const RX=qX(XX.info.decoderConfig.description);CX=[...CX,...DC(5),...Rf(RX.byteLength),...RX]}return CX=[...IC(1),...DC(0),...DC(4),...Rf(CX.length),...CX,...DC(6),...DC(1),...DC(2)],CX=[...DC(3),...Rf(CX.length),...CX],nf("esds",0,0,CX)},kf=XX=>af("wave",void 0,[mf(XX),vf(XX),af("\\0\\0\\0\\0")]),mf=XX=>af("frma",[Cf(Wa(XX.track.source._codec,XX.info.decoderConfig.codec,XX.muxer.isQuickTime))]),vf=XX=>{const{littleEndian:RX}=TC(XX.track.source._codec);return af("enda",[IC(+RX)])},Kf=XX=>{let RX=XX.info.numberOfChannels,CX=3840,fX=XX.info.sampleRate,aX=0,nX=0,AX=new Uint8Array(0);const oX=XX.info.decoderConfig?.description;if(oX){VX(oX.byteLength>=18);const XX=qX(oX),iX=sR(XX);RX=iX.outputChannelCount,CX=iX.preSkip,fX=iX.inputSampleRate,aX=iX.outputGain,nX=iX.channelMappingFamily,iX.channelMappingTable&&(AX=iX.channelMappingTable)}return af("dOps",[DC(0),DC(RX),IC(CX),sC(fX),wC(aX),DC(nX),...AX])},qf=XX=>{const RX=XX.info.decoderConfig?.description;VX(RX);const CX=qX(RX);return nf("dfLa",0,0,[...CX.subarray(4)])},lf=XX=>{const{littleEndian:RX,sampleSize:CX}=TC(XX.track.source._codec);return nf("pcmC",0,0,[DC(+RX),DC(8*CX)])},Yf=XX=>{VX(XX.info.primingPacket);const RX=(XX=>{if(XX.length<7)return null;if(11!==XX[0]||119!==XX[1])return null;const RX=new GR(XX);RX.skipBits(16),RX.skipBits(16);const CX=RX.readBits(2);if(3===CX)return null;const fX=RX.readBits(6),aX=RX.readBits(5);if(aX>8)return null;const nX=RX.readBits(3),AX=RX.readBits(3);return 0!==(1&AX)&&1!==AX&&RX.skipBits(2),0!==(4&AX)&&RX.skipBits(2),2===AX&&RX.skipBits(2),{fscod:CX,bsid:aX,bsmod:nX,acmod:AX,lfeon:RX.readBits(1),bitRateCode:Math.floor(fX/2)}})(XX.info.primingPacket.data);if(!RX)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const CX=new Uint8Array(3),fX=new GR(CX);return fX.writeBits(2,RX.fscod),fX.writeBits(5,RX.bsid),fX.writeBits(3,RX.bsmod),fX.writeBits(3,RX.acmod),fX.writeBits(1,RX.lfeon),fX.writeBits(5,RX.bitRateCode),fX.writeBits(5,0),af("dac3",[...CX])},Df=XX=>{VX(XX.info.primingPacket);const RX=(XX=>{if(XX.length<6)return null;if(11!==XX[0]||119!==XX[1])return null;const RX=new GR(XX);RX.skipBits(16);const CX=RX.readBits(2);if(RX.skipBits(3),0!==CX&&2!==CX)return null;const fX=RX.readBits(11),aX=RX.readBits(2);let nX,AX=0;3===aX?(AX=RX.readBits(2),nX=3):nX=RX.readBits(2);const oX=RX.readBits(3),iX=RX.readBits(1),LX=RX.readBits(5);if(LX<11||LX>16)return null;const cX=gR[nX];let dX;return dX=aX<3?zR[aX]/1e3:WR[AX]/1e3,{dataRate:Math.round((fX+1)*dX/(16*cX)),substreams:[{fscod:aX,fscod2:AX,bsid:LX,bsmod:0,acmod:oX,lfeon:iX,numDepSub:0,chanLoc:0}]}})(XX.info.primingPacket.data);if(!RX)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let CX=16;for(const AX of RX.substreams)CX+=23,AX.numDepSub>0?CX+=9:CX+=1;const fX=Math.ceil(CX/8),aX=new Uint8Array(fX),nX=new GR(aX);nX.writeBits(13,RX.dataRate),nX.writeBits(3,RX.substreams.length-1);for(const AX of RX.substreams)nX.writeBits(2,AX.fscod),nX.writeBits(5,AX.bsid),nX.writeBits(1,0),nX.writeBits(1,0),nX.writeBits(3,AX.bsmod),nX.writeBits(3,AX.acmod),nX.writeBits(1,AX.lfeon),nX.writeBits(3,0),nX.writeBits(4,AX.numDepSub),AX.numDepSub>0?nX.writeBits(9,AX.chanLoc):nX.writeBits(1,0);return af("dec3",[...aX])},If=XX=>{VX(XX.info.primingPacket);const RX=nC(XX.info.primingPacket.data);if(!RX)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return af("ddts",[...iC(RX)])},wf=(XX,RX)=>af(XX,[Array(6).fill(0),IC(1)],[pa[RX.track.source._codec](RX),Vf(RX)]),Hf=XX=>nf("stts",0,0,[sC(XX.timeToSampleTable.length),XX.timeToSampleTable.map((XX=>[sC(XX.sampleCount),sC(XX.sampleDelta)]))]),sf=XX=>{if(XX.samples.every((XX=>"key"===XX.type)))return null;const RX=[...XX.samples.entries()].filter((XX=>{let[,RX]=XX;return"key"===RX.type}));return nf("stss",0,0,[sC(RX.length),RX.map((XX=>{let[RX]=XX;return sC(RX+1)}))])},Of=XX=>nf("stsc",0,0,[sC(XX.compactlyCodedChunkTable.length),XX.compactlyCodedChunkTable.map((XX=>[sC(XX.firstChunk),sC(XX.samplesPerChunk),sC(1)]))]),gf=XX=>{if("audio"===XX.type&&XX.info.requiresPcmTransformation){const{sampleSize:RX}=TC(XX.track.source._codec);return nf("stsz",0,0,[sC(RX*XX.info.numberOfChannels),sC(XX.samples.reduce(((RX,CX)=>RX+la(CX.duration,XX.timescale)),0))])}return nf("stsz",0,0,[sC(0),sC(XX.samples.length),XX.samples.map((XX=>sC(XX.size)))])},Ef=XX=>XX.finalizedChunks.length>0&&kX(XX.finalizedChunks).offset>=2**32?nf("co64",0,0,[sC(XX.finalizedChunks.length),XX.finalizedChunks.map((XX=>gC(XX.offset)))]):nf("stco",0,0,[sC(XX.finalizedChunks.length),XX.finalizedChunks.map((XX=>sC(XX.offset)))]),tf=XX=>nf("ctts",1,0,[sC(XX.compositionTimeOffsetTable.length),XX.compositionTimeOffsetTable.map((XX=>[sC(XX.sampleCount),OC(XX.sampleCompositionTimeOffset)]))]),rf=XX=>{let RX=1/0,CX=-1/0,fX=1/0,aX=-1/0;VX(XX.compositionTimeOffsetTable.length>0),VX(XX.samples.length>0);for(let AX=0;AX<XX.compositionTimeOffsetTable.length;AX++){const fX=XX.compositionTimeOffsetTable[AX];RX=Math.min(RX,fX.sampleCompositionTimeOffset),CX=Math.max(CX,fX.sampleCompositionTimeOffset)}for(let AX=0;AX<XX.samples.length;AX++){const RX=XX.samples[AX];fX=Math.min(fX,la(RX.timestamp,XX.timescale)),aX=Math.max(aX,la(RX.timestamp+RX.duration,XX.timescale))}const nX=Math.max(-RX,0);return aX>=2**31?null:nf("cslg",0,0,[OC(nX),OC(RX),OC(CX),OC(fX),OC(aX)])},Xa=XX=>af("mvex",void 0,XX.map(Ra)),Ra=XX=>nf("trex",0,0,[sC(XX.track.id),sC(1),sC(0),sC(0),sC(0)]),Ca=(XX,RX)=>af("moof",void 0,[fa(XX),...RX.map(na)]),fa=XX=>nf("mfhd",0,0,[sC(XX)]),aa=XX=>{let RX=0,CX=0;const fX="delta"===XX.type;return CX|=+fX,RX|=fX?1:2,RX<<24|CX<<16},na=XX=>af("traf",void 0,[Aa(XX),oa(XX),ia(XX)]),Aa=XX=>{VX(XX.currentChunk);let RX=0;RX|=8,RX|=16,RX|=32,RX|=131072;const CX=XX.currentChunk.samples[1]??XX.currentChunk.samples[0],fX={duration:CX.timescaleUnitsToNextSample,size:CX.size,flags:aa(CX)};return nf("tfhd",0,131128,[sC(XX.track.id),sC(fX.duration),sC(fX.size),sC(fX.flags)])},oa=XX=>(VX(XX.currentChunk),nf("tfdt",1,0,[gC(la(XX.currentChunk.startTimestamp,XX.timescale))])),ia=XX=>{VX(XX.currentChunk);const RX=XX.currentChunk.samples.map((XX=>XX.timescaleUnitsToNextSample)),CX=XX.currentChunk.samples.map((XX=>XX.size)),fX=XX.currentChunk.samples.map(aa),aX=XX.currentChunk.samples.map((RX=>la(RX.timestamp-RX.decodeTimestamp,XX.timescale))),nX=new Set(RX),AX=new Set(CX),oX=new Set(fX),iX=new Set(aX),LX=2===oX.size&&fX[0]!==fX[1],cX=nX.size>1,dX=AX.size>1,hX=!LX&&oX.size>1,PX=iX.size>1||[...iX].some((XX=>0!==XX));let GX=0;return GX|=1,GX|=4*+LX,GX|=256*+cX,GX|=512*+dX,GX|=1024*+hX,GX|=2048*+PX,nf("trun",1,GX,[sC(XX.currentChunk.samples.length),sC(XX.currentChunk.offset-XX.currentChunk.moofOffset||0),LX?sC(fX[0]):[],XX.currentChunk.samples.map(((XX,nX)=>[cX?sC(RX[nX]):[],dX?sC(CX[nX]):[],hX?sC(fX[nX]):[],PX?OC(aX[nX]):[]]))])},La=XX=>nf("tfra",1,0,[sC(XX.track.id),sC(63),sC(XX.finalizedChunks.length),XX.finalizedChunks.map((RX=>[gC(la(RX.samples[0].timestamp,XX.timescale)),gC(RX.moofOffset),sC(RX.trafIndex+1),sC(1),sC(1)]))]),ca=()=>nf("mfro",0,0,[sC(0)]),da=()=>af("vtte"),ha=(XX,RX,CX,fX,aX)=>af("vttc",void 0,[null!==aX?af("vsid",[OC(aX)]):null,null!==CX?af("iden",[...DX.encode(CX)]):null,null!==RX?af("ctim",[...DX.encode(KC(RX))]):null,null!==fX?af("sttg",[...DX.encode(fX)]):null,af("payl",[...DX.encode(XX)])]),Pa=XX=>af("vtta",[...DX.encode(XX)]),Ga=XX=>{const RX=[],CX=XX.format._options.metadataFormat??"auto",fX=XX.output._metadataTags;if("mdir"===CX||"auto"===CX&&!XX.isQuickTime){const XX=Ta(fX);XX&&RX.push(XX)}else if("mdta"===CX){const XX=ua(fX);XX&&RX.push(XX)}else("udta"===CX||"auto"===CX&&XX.isQuickTime)&&Na(RX,XX.output._metadataTags);return 0===RX.length?null:af("udta",void 0,RX)},Na=(XX,RX)=>{for(const{key:CX,value:fX}of AR(RX))switch(CX){case"title":XX.push(ea("\\xa9nam",fX));break;case"description":XX.push(ea("\\xa9des",fX));break;case"artist":XX.push(ea("\\xa9ART",fX));break;case"album":XX.push(ea("\\xa9alb",fX));break;case"albumArtist":XX.push(ea("albr",fX));break;case"genre":XX.push(ea("\\xa9gen",fX));break;case"date":XX.push(ea("\\xa9day",fX.toISOString().slice(0,10)));break;case"comment":XX.push(ea("\\xa9cmt",fX));break;case"lyrics":XX.push(ea("\\xa9lyr",fX));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:tX(CX)}if(RX.raw)for(const CX in RX.raw){const fX=RX.raw[CX];null==fX||4!==CX.length||XX.some((XX=>XX.type===CX))||("string"===typeof fX?XX.push(ea(CX,fX)):fX instanceof Uint8Array&&XX.push(af(CX,Array.from(fX))))}},ea=(XX,RX)=>{const CX=DX.encode(RX);return af(XX,[IC(CX.length),IC(Ba("und")),Array.from(CX)])},ba={"image/jpeg":13,"image/png":14,"image/bmp":27},Qa=(XX,RX)=>{const CX=[];for(const{key:fX,value:aX}of AR(XX))switch(fX){case"title":CX.push({key:RX?"title":"\\xa9nam",value:ja(aX)});break;case"description":CX.push({key:RX?"description":"\\xa9des",value:ja(aX)});break;case"artist":CX.push({key:RX?"artist":"\\xa9ART",value:ja(aX)});break;case"album":CX.push({key:RX?"album":"\\xa9alb",value:ja(aX)});break;case"albumArtist":CX.push({key:RX?"album_artist":"aART",value:ja(aX)});break;case"comment":CX.push({key:RX?"comment":"\\xa9cmt",value:ja(aX)});break;case"genre":CX.push({key:RX?"genre":"\\xa9gen",value:ja(aX)});break;case"beatsPerMinute":RX||CX.push({key:"tmpo",value:af("data",[sC(21),sC(0),IC(aX)])});break;case"lyrics":CX.push({key:RX?"lyrics":"\\xa9lyr",value:ja(aX)});break;case"date":CX.push({key:RX?"date":"\\xa9day",value:ja(aX.toISOString().slice(0,10))});break;case"images":for(const XX of aX)"coverFront"===XX.kind&&CX.push({key:"covr",value:af("data",[sC(ba[XX.mimeType]??0),sC(0),Array.from(XX.data)])});break;case"trackNumber":if(RX){const RX=void 0!==XX.tracksTotal?`${aX}/${XX.tracksTotal}`:aX.toString();CX.push({key:"track",value:ja(RX)})}else CX.push({key:"trkn",value:af("data",[sC(0),sC(0),IC(0),IC(aX),IC(XX.tracksTotal??0),IC(0)])});break;case"discNumber":RX||CX.push({key:"disc",value:af("data",[sC(0),sC(0),IC(0),IC(aX),IC(XX.discsTotal??0),IC(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:tX(fX)}if(XX.raw)for(const fX in XX.raw){const aX=XX.raw[fX];null==aX||!RX&&4!==fX.length||CX.some((XX=>XX.key===fX))||("string"===typeof aX?CX.push({key:fX,value:ja(aX)}):aX instanceof Uint8Array?CX.push({key:fX,value:af("data",[sC(0),sC(0),Array.from(aX)])}):aX instanceof hR&&CX.push({key:fX,value:af("data",[sC(ba[aX.mimeType]??0),sC(0),Array.from(aX.data)])}))}return CX},Ta=XX=>{const RX=Qa(XX,!1);return 0===RX.length?null:nf("meta",0,0,void 0,[uf(!1,"mdir","","appl"),af("ilst",void 0,RX.map((XX=>af(XX.key,void 0,[XX.value]))))])},ua=XX=>{const RX=Qa(XX,!0);return 0===RX.length?null:af("meta",void 0,[uf(!1,"mdta",""),nf("keys",0,0,[sC(RX.length)],RX.map((XX=>af("mdta",[...DX.encode(XX.key)])))),af("ilst",void 0,RX.map(((XX,RX)=>{const CX=String.fromCharCode(...sC(RX+1));return af(CX,void 0,[XX.value])})))])},ja=XX=>af("data",[sC(1),sC(0),...DX.encode(XX)]),Sa=(XX,RX)=>{switch(XX){case"avc":return RX.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return RX}},za={avc:XX=>XX.info.decoderConfig&&af("avcC",[...qX(XX.info.decoderConfig.description)]),hevc:XX=>XX.info.decoderConfig&&af("hvcC",[...qX(XX.info.decoderConfig.description)]),vp8:Ff,vp9:Ff,av1:XX=>af("av1C",bC(XX.info.decoderConfig.codec)),prores:null},Wa=(XX,RX,CX)=>{switch(XX){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return RX}if(CX)switch(XX){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(XX){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Za=(XX,RX)=>{switch(XX){case"aac":case"mp3":case"vorbis":return yf;case"opus":return Kf;case"flac":return qf;case"ac3":return Yf;case"eac3":return Df;case"dts":return If}if(RX)switch(XX){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return kf}else switch(XX){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return lf}return null},Ja={webvtt:"wvtt"},pa={webvtt:XX=>af("vttC",[...DX.encode(XX.info.config.description)])},Ba=XX=>{VX(3===XX.length);let RX=0;for(let CX=0;CX<3;CX++)RX<<=5,RX+=XX.charCodeAt(CX)-96;return RX};class Va{constructor(XX,RX){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,XX._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=XX,XX._setMonotonicity(RX),XX._writerAcquired=!0}start(){VX(!this.started),this.target._start(),this.started=!0}write(XX){VX(this.started&&!this.finalized),this.maybeTrackWrites(XX),this.target._write(XX,this.pos),this.pos+=XX.byteLength}seek(XX){this.pos=XX}getPos(){return this.pos}async flush(){return VX(this.started&&!this.finalized),this.target._flush()}async finalize(){VX(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(XX){if(!this.trackedWrites)return;let RX=this.getPos();if(RX<this.trackedStart){if(RX+XX.byteLength<=this.trackedStart)return;XX=XX.subarray(this.trackedStart-RX),RX=0}const CX=RX+XX.byteLength-this.trackedStart;let fX=this.trackedWrites.byteLength;for(;fX<CX;)fX*=2;if(fX!==this.trackedWrites.byteLength){const XX=new Uint8Array(fX);XX.set(this.trackedWrites,0),this.trackedWrites=XX}this.trackedWrites.set(XX,RX-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,RX+XX.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const XX={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,XX}}CX(7);class Ma extends cR{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(XX){!1!==this._monotonicity&&(this._monotonicity=XX)}_dispatchWrite(XX,RX){this.onwrite?.(XX,RX),this._emit("write",{start:XX,end:RX})}slice(XX){if(!Number.isInteger(XX)||XX<0)throw new TypeError("offset must be a non-negative integer.");return new ka(this,XX)}}const Ua=65536,Fa=2**32;class xa extends Ma{constructor(){let XX=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!XX||"object"!==typeof XX)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==XX.onFinalize&&"function"!==typeof XX.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=XX,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Ua,{maxByteLength:Fa})}catch{this._buffer=new ArrayBuffer(Ua),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Ua);this._bytes=new Uint8Array(this._buffer)}_ensureSize(XX){let RX=this._buffer.byteLength;for(;RX<XX;)RX*=2;if(RX!==this._buffer.byteLength){if(RX>Fa)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(RX);else{const XX=new ArrayBuffer(RX),CX=new Uint8Array(XX);CX.set(this._bytes,0),this._buffer=XX,this._bytes=CX}}}_start(){}_write(XX,RX){this._ensureSize(RX+XX.byteLength),this._bytes.set(XX,RX),this._maxPos=Math.max(this._maxPos,RX+XX.byteLength),this._dispatchWrite(RX,RX+XX.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(XX,RX){return this._bytes.slice(XX,RX)}}class ya extends Ma{_start(){}_write(XX,RX){this._dispatchWrite(RX,RX+XX.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class ka extends Ma{constructor(XX,RX){super(),this._baseTarget=XX,this._offset=RX}_start(){}_write(XX,RX){this._baseTarget._write(XX,this._offset+RX),this._dispatchWrite(RX,RX+XX.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(XX){super._setMonotonicity(XX),this._baseTarget._setMonotonicity(XX)}}class ma{constructor(XX,RX){if(this.rootPath=XX,this.getTarget=RX,"string"!==typeof XX)throw new TypeError("rootPath must be a string.");if("function"!==typeof RX)throw new TypeError("getTarget must be a function.")}}const va=XX=>{const RX=XX.filePos,CX=xC(XX,9),fX=new GR(CX);if(4095!==fX.readBits(12))return null;fX.skipBits(1);if(0!==fX.readBits(2))return null;const aX=fX.readBits(1),nX=fX.readBits(2)+1,AX=fX.readBits(4);if(15===AX)return null;fX.skipBits(1);const oX=fX.readBits(3);if(0===oX)throw new Error("ADTS frames with channel configuration 0 are not supported.");fX.skipBits(1),fX.skipBits(1),fX.skipBits(1),fX.skipBits(1);const iX=fX.readBits(13);fX.skipBits(11);const LX=fX.readBits(2)+1;if(1!==LX)throw new Error("ADTS frames with more than one AAC frame are not supported.");let cX=null;return 1===aX?XX.filePos-=2:cX=fX.readBits(16),{objectType:nX,samplingFrequencyIndex:AX,channelConfiguration:oX,frameLength:iX,numberOfAacFrames:LX,crcCheck:cX,startPos:RX}},Ka=57600,qa=XX=>{const RX={},CX=XX.track;return void 0!==CX.metadata.name&&(RX.name=CX.metadata.name),RX},la=function(XX,RX){const CX=XX*RX;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(CX):CX},Ya=XX=>{if(0===XX.samples.length)return 0;let RX=1/0,CX=-1/0;for(let fX=0;fX<XX.samples.length;fX++){const aX=XX.samples[fX];aX.timestamp<RX&&(RX=aX.timestamp),aX.timestamp+aX.duration>CX&&(CX=aX.timestamp+aX.duration)}return RX===1/0?0:CX-RX};class Da extends mC{constructor(XX,RX){super(XX),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new xa,this.auxWriter=new Va(this.auxTarget,!1),this.auxBoxWriter=new qC(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=EX(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=RX,this.formatOptions={...RX._options},this.isQuickTime=RX instanceof Nn,this.isCmaf=RX instanceof Gn,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(RX instanceof Gn?1/0:1),this.auxWriter.start()}async start(){const XX=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((XX=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:XX instanceof xa)),this.boxWriter=new qC(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof xa&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const XX=await this.output._getInitTarget(),RX=new Va(XX,!0);RX.start(),this.initWriter=RX,this.initBoxWriter=new qC(RX)}const RX=this.output.tracks.some((XX=>XX.isVideoTrack()&&"avc"===XX.source._codec));{const XX=this.initBoxWriter??this.boxWriter;if(VX(XX),this.formatOptions.onFtyp&&XX.writer.startTrackingWrites(),XX.writeBox((XX=>{const RX=512;return XX.isQuickTime?af("ftyp",[Cf("qt  "),sC(RX),Cf("qt  ")]):XX.fragmented?XX.cmaf?af("ftyp",[Cf("iso5"),sC(RX),Cf("iso5"),Cf("iso6"),Cf("mp41"),Cf("cmfc"),Cf("dash")]):af("ftyp",[Cf("iso5"),sC(RX),Cf("iso5"),Cf("iso6"),Cf("mp41")]):af("ftyp",[Cf("isom"),sC(RX),Cf("isom"),XX.holdsAvc?Cf("avc1"):[],Cf("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:RX,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:RX,start:CX}=XX.writer.stopTrackingWrites();this.formatOptions.onFtyp(RX,CX)}this.ftypSize=XX.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const CX of this.output.tracks)if(void 0===CX.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(VX(this.writer),VX(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Lf(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const CX of this.output.tracks)CX.isVideoTrack()&&CX.metadata.decoderConfig?this.getVideoTrackData(CX,CX.metadata.primingPacket??null,{decoderConfig:CX.metadata.decoderConfig}):CX.isAudioTrack()&&CX.metadata.decoderConfig&&this.getAudioTrackData(CX,CX.metadata.primingPacket??null,{decoderConfig:CX.metadata.decoderConfig});XX()}allTracksAreKnown(){for(const XX of this.output.tracks)if(!XX.source._closed&&!this.trackDatas.some((RX=>RX.track===XX)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const XX=this.trackDatas.map((XX=>{if("video"===XX.type)return XX.info.decoderConfig.codec;if("audio"===XX.type)return XX.info.decoderConfig.codec;return{webvtt:"wvtt"}[XX.track.source._codec]}));return(XX=>{let RX=(XX.hasVideo?"video/":XX.hasAudio?"audio/":"application/")+(XX.isQuickTime?"quicktime":"mp4");XX.codecStrings.length>0&&(RX+=`; codecs="${[...new Set(XX.codecStrings)].join(", ")}"`);return RX})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((XX=>"video"===XX.type)),hasAudio:this.trackDatas.some((XX=>"audio"===XX.type)),codecStrings:XX})}getVideoTrackData(XX,RX,CX){const fX=this.trackDatas.find((RX=>RX.track===XX));if(fX)return fX;JC(CX,XX.source._codec),VX(CX),VX(CX.decoderConfig);const aX={...CX.decoderConfig};VX(void 0!==aX.codedWidth),VX(void 0!==aX.codedHeight);let nX=!1;if("avc"!==XX.source._codec||aX.description){if("hevc"===XX.source._codec&&!aX.description){if(!RX)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const XX=vR(RX.data);if(!XX)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");aX.description=(XX=>{const RX=[];RX.push(XX.configurationVersion),RX.push((3&XX.generalProfileSpace)<<6|(1&XX.generalTierFlag)<<5|31&XX.generalProfileIdc),RX.push(XX.generalProfileCompatibilityFlags>>>24&255),RX.push(XX.generalProfileCompatibilityFlags>>>16&255),RX.push(XX.generalProfileCompatibilityFlags>>>8&255),RX.push(255&XX.generalProfileCompatibilityFlags),RX.push(...XX.generalConstraintIndicatorFlags),RX.push(255&XX.generalLevelIdc),RX.push(240|XX.minSpatialSegmentationIdc>>8&15),RX.push(255&XX.minSpatialSegmentationIdc),RX.push(252|3&XX.parallelismType),RX.push(252|3&XX.chromaFormatIdc),RX.push(248|7&XX.bitDepthLumaMinus8),RX.push(248|7&XX.bitDepthChromaMinus8),RX.push(XX.avgFrameRate>>8&255),RX.push(255&XX.avgFrameRate),RX.push((3&XX.constantFrameRate)<<6|(7&XX.numTemporalLayers)<<3|(1&XX.temporalIdNested)<<2|3&XX.lengthSizeMinusOne),RX.push(255&XX.arrays.length);for(const CX of XX.arrays){RX.push((1&CX.arrayCompleteness)<<7|63&CX.nalUnitType),RX.push(CX.nalUnits.length>>8&255),RX.push(255&CX.nalUnits.length);for(const XX of CX.nalUnits){RX.push(XX.length>>8&255),RX.push(255&XX.length);for(let CX=0;CX<XX.length;CX++)RX.push(XX[CX])}}return new Uint8Array(RX)})(XX),nX=!0}}else{if(!RX)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const XX=FR(RX.data);if(!XX)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");aX.description=(XX=>{const RX=[];RX.push(XX.configurationVersion),RX.push(XX.avcProfileIndication),RX.push(XX.profileCompatibility),RX.push(XX.avcLevelIndication),RX.push(252|3&XX.lengthSizeMinusOne),RX.push(224|31&XX.sequenceParameterSets.length);for(const CX of XX.sequenceParameterSets){const XX=CX.byteLength;RX.push(XX>>8),RX.push(255&XX);for(let fX=0;fX<XX;fX++)RX.push(CX[fX])}RX.push(XX.pictureParameterSets.length);for(const CX of XX.pictureParameterSets){const XX=CX.byteLength;RX.push(XX>>8),RX.push(255&XX);for(let fX=0;fX<XX;fX++)RX.push(CX[fX])}if((100===XX.avcProfileIndication||110===XX.avcProfileIndication||122===XX.avcProfileIndication||144===XX.avcProfileIndication)&&null!==XX.chromaFormat){VX(null!==XX.bitDepthLumaMinus8),VX(null!==XX.bitDepthChromaMinus8),VX(null!==XX.sequenceParameterSetExt),RX.push(252|3&XX.chromaFormat),RX.push(248|7&XX.bitDepthLumaMinus8),RX.push(248|7&XX.bitDepthChromaMinus8),RX.push(XX.sequenceParameterSetExt.length);for(const CX of XX.sequenceParameterSetExt){const XX=CX.byteLength;RX.push(XX>>8),RX.push(255&XX);for(let fX=0;fX<XX;fX++)RX.push(CX[fX])}}return new Uint8Array(RX)})(XX),nX=!0}const AX=((XX,RX)=>{const CX=XX<0?-1:1;let fX=0,aX=1,nX=1,AX=0,oX=XX=Math.abs(XX);for(;;){const XX=Math.floor(oX),iX=XX*nX+fX,LX=XX*AX+aX;if(LX>RX)return{num:CX*nX,den:AX};if(fX=nX,aX=AX,nX=iX,AX=LX,oX=1/(oX-XX),!isFinite(oX))break}return{num:CX*nX,den:AX}})(1/(XX.metadata.frameRate??Ka),1e6).den,oX=aX.displayAspectWidth,iX=aX.displayAspectHeight,LX=void 0===oX||void 0===iX?{num:1,den:1}:iR({num:oX*aX.codedHeight,den:iX*aX.codedWidth}),cX="ap4h"===aX.codec||"ap4x"===aX.codec,dX={muxer:this,track:XX,type:"video",info:{width:aX.codedWidth,height:aX.codedHeight,pixelAspectRatio:LX,decoderConfig:aX,requiresAnnexBTransformation:nX,hasAlphaChannel:cX},timescale:AX,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:XX.source._nominalBitrate??XX.metadata.averageBitrate??0,maxBitrate:XX.source._nominalBitrate??XX.metadata.bitrate??0};return this.trackDatas.push(dX),this.trackDatas.sort(((XX,RX)=>XX.track.id-RX.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),dX}getAudioTrackData(XX,RX,CX){const fX=this.trackDatas.find((RX=>RX.track===XX));if(fX)return fX;BC(CX,XX.source._codec),VX(CX),VX(CX.decoderConfig);const aX={...CX.decoderConfig};let nX=!1;if("aac"===XX.source._codec&&!aX.description){if(!RX)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const XX=va(UC.tempFromBytes(RX.data));if(!XX)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const CX=NR[XX.samplingFrequencyIndex],fX=eR[XX.channelConfiguration];if(void 0===CX||void 0===fX)throw new Error("Invalid ADTS frame header.");aX.description=bR({objectType:XX.objectType,outputSampleRate:CX,outputNumberOfChannels:fX}),nX=!0}if(!RX){if("ac3"===XX.source._codec||"eac3"===XX.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===XX.source._codec)throw new Error("DTS requires a priming packet.")}const AX={muxer:this,track:XX,type:"audio",info:{numberOfChannels:CX.decoderConfig.numberOfChannels,sampleRate:CX.decoderConfig.sampleRate,decoderConfig:aX,requiresPcmTransformation:!this.isFragmented&&cC.includes(XX.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:nX,primingPacket:RX},timescale:aX.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:XX.source._nominalBitrate??XX.metadata.averageBitrate??0,maxBitrate:XX.source._nominalBitrate??XX.metadata.bitrate??0};return this.trackDatas.push(AX),this.trackDatas.sort(((XX,RX)=>XX.track.id-RX.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),AX}getSubtitleTrackData(XX,RX){const CX=this.trackDatas.find((RX=>RX.track===XX));if(CX)return CX;VC(RX),VX(RX),VX(RX.config);const fX={muxer:this,track:XX,type:"subtitle",info:{config:RX.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:XX.source._nominalBitrate??XX.metadata.averageBitrate??0,maxBitrate:XX.source._nominalBitrate??XX.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(fX),this.trackDatas.sort(((XX,RX)=>XX.track.id-RX.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),fX}async addEncodedVideoPacket(XX,RX,CX){const fX=await this.mutex.acquire();try{const fX=this.getVideoTrackData(XX,RX,CX);let aX=RX.data;if(fX.info.requiresAnnexBTransformation){const XX=[...BR(aX)].map((XX=>aX.subarray(XX.offset,XX.offset+XX.length)));if(0===XX.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");aX=UR(XX,4)}this.validateTimestamp(fX.track,RX.timestamp,"key"===RX.type);const nX=this.createSampleForTrack(fX,aX,RX.timestamp,RX.duration,RX.type);await this.registerSample(fX,nX)}finally{fX()}}async addEncodedAudioPacket(XX,RX,CX){const fX=await this.mutex.acquire();try{const fX=this.getAudioTrackData(XX,RX,CX);let aX=RX.data;if(fX.info.requiresAdtsStripping){const XX=va(UC.tempFromBytes(aX));if(!XX)throw new Error("Expected ADTS frame, didn\'t get one.");const RX=null===XX.crcCheck?7:9;aX=aX.subarray(RX)}this.validateTimestamp(fX.track,RX.timestamp,"key"===RX.type);let nX=RX.timestamp,AX=RX.duration;if(fX.info.requiresPcmTransformation){const XX=TC(fX.info.decoderConfig.codec).sampleSize*fX.info.numberOfChannels;if(AX=aX.byteLength/XX/fX.info.sampleRate,null!==fX.info.expectedNextPcmPacketTimestamp){const XX=nX-fX.info.expectedNextPcmPacketTimestamp;if(XX<.01)nX=fX.info.expectedNextPcmPacketTimestamp;else{const RX=await this.padWithSilence(fX,fX.info.expectedNextPcmPacketTimestamp,XX);nX=fX.info.expectedNextPcmPacketTimestamp+RX}}fX.info.expectedNextPcmPacketTimestamp=nX+AX}const oX=this.createSampleForTrack(fX,aX,nX,AX,RX.type);await this.registerSample(fX,oX)}finally{fX()}}async padWithSilence(XX,RX,CX){const fX=la(CX,XX.timescale);if(CX=fX/XX.timescale,fX>0){const{sampleSize:aX,silentValue:nX}=TC(XX.info.decoderConfig.codec),AX=fX*XX.info.numberOfChannels,oX=new Uint8Array(aX*AX).fill(nX),iX=this.createSampleForTrack(XX,new Uint8Array(oX.buffer),RX,CX,"key");await this.registerSample(XX,iX)}return CX}async addSubtitleCue(XX,RX,CX){const fX=await this.mutex.acquire();try{const fX=this.getSubtitleTrackData(XX,CX);this.validateTimestamp(fX.track,RX.timestamp,!0),"webvtt"===XX.source._codec&&(fX.cueQueue.push(RX),await this.processWebVTTCues(fX,RX.timestamp))}finally{fX()}}async processWebVTTCues(XX,RX){for(;XX.cueQueue.length>0;){XX.lastCueEndTimestamp??=Math.min(0,XX.cueQueue[0].timestamp);const CX=new Set([]);for(const iX of XX.cueQueue)VX(iX.timestamp<=RX),VX(XX.lastCueEndTimestamp<=iX.timestamp+iX.duration),CX.add(Math.max(iX.timestamp,XX.lastCueEndTimestamp)),CX.add(iX.timestamp+iX.duration);const fX=[...CX].sort(((XX,RX)=>XX-RX)),aX=fX[0],nX=fX[1]??aX;if(RX<nX)break;if(XX.lastCueEndTimestamp<aX){this.auxWriter.seek(0);const RX=da();this.auxBoxWriter.writeBox(RX);const CX=this.auxTarget._getSlice(0,this.auxWriter.getPos()),fX=this.createSampleForTrack(XX,CX,XX.lastCueEndTimestamp,aX-XX.lastCueEndTimestamp,"key");await this.registerSample(XX,fX),XX.lastCueEndTimestamp=aX}this.auxWriter.seek(0);for(let RX=0;RX<XX.cueQueue.length;RX++){const CX=XX.cueQueue[RX];if(CX.timestamp>=nX)break;vC.lastIndex=0;const fX=vC.test(CX.text),AX=CX.timestamp+CX.duration;let oX=XX.cueToSourceId.get(CX);if(void 0===oX&&nX<AX&&(oX=XX.nextSourceId++,XX.cueToSourceId.set(CX,oX)),CX.notes){const XX=Pa(CX.notes);this.auxBoxWriter.writeBox(XX)}const iX=ha(CX.text,fX?aX:null,CX.identifier??null,CX.settings??null,oX??null);this.auxBoxWriter.writeBox(iX),AX===nX&&XX.cueQueue.splice(RX--,1)}const AX=this.auxTarget._getSlice(0,this.auxWriter.getPos()),oX=this.createSampleForTrack(XX,AX,aX,nX-aX,"key");await this.registerSample(XX,oX),XX.lastCueEndTimestamp=nX}}createSampleForTrack(XX,RX,CX,fX,aX){return{timestamp:CX,decodeTimestamp:CX,duration:fX,data:RX,size:RX.byteLength,type:aX,timescaleUnitsToNextSample:la(fX,XX.timescale)}}processTimestamps(XX,RX){if(0===XX.timestampProcessingQueue.length)return;if("audio"===XX.type&&XX.info.requiresPcmTransformation){VX(!this.isFragmented),XX.startTimestampOffset??=XX.timestampProcessingQueue[0].timestamp;let RX=0;for(let CX=0;CX<XX.timestampProcessingQueue.length;CX++){const fX=XX.timestampProcessingQueue[CX];RX+=la(fX.duration,XX.timescale)}if(0===XX.timeToSampleTable.length)XX.timeToSampleTable.push({sampleCount:RX,sampleDelta:1});else{kX(XX.timeToSampleTable).sampleCount+=RX}return void(XX.timestampProcessingQueue.length=0)}const CX=XX.timestampProcessingQueue.map((XX=>XX.timestamp)).sort(((XX,RX)=>XX-RX));this.isFragmented?XX.startTimestampOffset??=Math.min(CX[0],0):XX.startTimestampOffset??=CX[0];for(let fX=0;fX<XX.timestampProcessingQueue.length;fX++){const RX=XX.timestampProcessingQueue[fX];RX.decodeTimestamp=CX[fX];const aX=la(RX.timestamp-RX.decodeTimestamp,XX.timescale),nX=la(RX.duration,XX.timescale);if(null!==XX.lastTimescaleUnits){VX(XX.lastSample);const CX=la(RX.decodeTimestamp,XX.timescale,!1),fX=Math.round(CX-XX.lastTimescaleUnits);if(VX(fX>=0),XX.lastTimescaleUnits+=fX,XX.lastSample.timescaleUnitsToNextSample=fX,!this.isFragmented){let RX=kX(XX.timeToSampleTable);if(VX(RX),1===RX.sampleCount){RX.sampleDelta=fX;const CX=XX.timeToSampleTable[XX.timeToSampleTable.length-2];CX&&CX.sampleDelta===fX&&(CX.sampleCount++,XX.timeToSampleTable.pop(),RX=CX)}else RX.sampleDelta!==fX&&(RX.sampleCount--,XX.timeToSampleTable.push(RX={sampleCount:1,sampleDelta:fX}));RX.sampleDelta===nX?RX.sampleCount++:XX.timeToSampleTable.push({sampleCount:1,sampleDelta:nX});const CX=kX(XX.compositionTimeOffsetTable);VX(CX),CX.sampleCompositionTimeOffset===aX?CX.sampleCount++:XX.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:aX})}}else XX.lastTimescaleUnits=la(RX.decodeTimestamp,XX.timescale,!1),this.isFragmented||(XX.timeToSampleTable.push({sampleCount:1,sampleDelta:nX}),XX.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:aX}));XX.lastSample=RX}if(XX.timestampProcessingQueue.length=0,VX(XX.lastSample),VX(null!==XX.lastTimescaleUnits),void 0!==RX&&0===XX.lastSample.timescaleUnitsToNextSample){VX("key"===RX.type);const CX=la(RX.timestamp,XX.timescale,!1),fX=Math.round(CX-XX.lastTimescaleUnits);XX.lastSample.timescaleUnitsToNextSample=fX}}async registerSample(XX,RX){"key"===RX.type&&this.processTimestamps(XX,RX),XX.timestampProcessingQueue.push(RX),this.isFragmented?(XX.sampleQueue.push(RX),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(XX,RX):await this.addSampleToTrack(XX,RX)}async addSampleToTrack(XX,RX){if(!this.isFragmented&&(XX.samples.push(RX),"reserve"===this.fastStart)){const RX=XX.track.metadata.maximumPacketCount;if(VX(void 0!==RX),XX.samples.length>RX)throw new Error(`Track #${XX.track.id} has already reached the maximum packet count (${RX}). Either add less packets or increase the maximum packet count.`)}let CX=!1;if(XX.currentChunk){XX.currentChunk.startTimestamp=Math.min(XX.currentChunk.startTimestamp,RX.timestamp);const fX=RX.timestamp-XX.currentChunk.startTimestamp;if(this.isFragmented){const aX=this.trackDatas.every((CX=>{if(XX===CX)return"key"===RX.type;const fX=CX.sampleQueue[0];return fX?"key"===fX.type:CX.closed}));fX>=this.minimumFragmentDuration&&aX&&RX.timestamp>this.maxWrittenTimestamp&&(CX=!0,await this.finalizeFragment())}else CX=fX>=.5}else CX=!0;CX&&(XX.currentChunk&&await this.finalizeCurrentChunk(XX),XX.currentChunk={startTimestamp:RX.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),VX(XX.currentChunk),XX.currentChunk.samples.push(RX),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,RX.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,RX.timestamp+RX.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,RX.timestamp))}async finalizeCurrentChunk(XX){if(VX(!this.isFragmented),VX(this.writer),!XX.currentChunk)return;XX.finalizedChunks.push(XX.currentChunk),this.finalizedChunks.push(XX.currentChunk);let RX=XX.currentChunk.samples.length;if("audio"===XX.type&&XX.info.requiresPcmTransformation&&(RX=XX.currentChunk.samples.reduce(((RX,CX)=>RX+la(CX.duration,XX.timescale)),0)),0!==XX.compactlyCodedChunkTable.length&&kX(XX.compactlyCodedChunkTable).samplesPerChunk===RX||XX.compactlyCodedChunkTable.push({firstChunk:XX.finalizedChunks.length,samplesPerChunk:RX}),"in-memory"!==this.fastStart){XX.currentChunk.offset=this.writer.getPos();for(const RX of XX.currentChunk.samples)VX(RX.data),this.writer.write(RX.data),RX.data=null;await this.writer.flush()}else XX.currentChunk.offset=0}async interleaveSamples(){let XX=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(VX(this.isFragmented),XX||this.allTracksAreKnown())XX:for(;;){let RX=null,CX=1/0;for(const aX of this.trackDatas){if(!XX&&0===aX.sampleQueue.length&&!aX.closed)break XX;aX.sampleQueue.length>0&&aX.sampleQueue[0].timestamp<CX&&(RX=aX,CX=aX.sampleQueue[0].timestamp)}if(!RX)break;const fX=RX.sampleQueue.shift();await this.addSampleToTrack(RX,fX)}}async finalizeFragment(){let XX=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(VX(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const XX=this.initBoxWriter??this.boxWriter;VX(XX),this.formatOptions.onMoov&&XX.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const RX=df(this);if(XX.writeBox(RX),this.formatOptions.onMoov){const{data:RX,start:CX}=XX.writer.stopTrackingWrites();this.formatOptions.onMoov(RX,CX)}if(this.isCmaf){VX(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new qC(this.writer);const XX=this.boxWriter.measureBox(Af()),RX=this.boxWriter.measureBox(of(this,0));this.segmentHeaderSize=XX+RX,this.writer.seek(this.segmentHeaderSize)}}VX(this.writer),VX(this.boxWriter);const RX=this.trackDatas.filter((XX=>XX.currentChunk));if(0===RX.length)return void(XX&&await this.writer.flush());const CX=this.nextFragmentNumber++,fX=Ca(CX,RX),aX=this.writer.getPos(),nX=aX+this.boxWriter.measureBox(fX);let AX=nX+8,oX=1/0;for(let hX=0;hX<RX.length;hX++){const XX=RX[hX];VX(XX.currentChunk),VX(null!==XX.startTimestampOffset),XX.currentChunk.offset=AX,XX.currentChunk.moofOffset=aX,XX.currentChunk.trafIndex=hX,XX.currentChunk.startTimestamp-=XX.startTimestampOffset;for(const RX of XX.currentChunk.samples)AX+=RX.size,RX.timestamp-=XX.startTimestampOffset,RX.decodeTimestamp-=XX.startTimestampOffset;oX=Math.min(oX,XX.currentChunk.startTimestamp)}const iX=AX-nX,LX=iX>=2**32;if(LX)for(const hX of RX)hX.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const cX=Ca(CX,RX);if(this.boxWriter.writeBox(cX),this.formatOptions.onMoof){const{data:XX,start:RX}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(XX,RX,oX)}VX(this.writer.getPos()===nX),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const dX=Lf(LX);dX.size=iX,this.boxWriter.writeBox(dX),this.writer.seek(nX+(LX?16:8));for(const hX of RX)for(const XX of hX.currentChunk.samples)this.writer.write(XX.data),XX.data=null;if(this.formatOptions.onMdat){const{data:XX,start:RX}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(XX,RX)}for(const hX of RX)hX.finalizedChunks.push(hX.currentChunk),this.finalizedChunks.push(hX.currentChunk),hX.currentChunk=null;XX&&await this.writer.flush()}async registerSampleFastStartReserve(XX,RX){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(XX,RX)):XX.sampleQueue.push(RX)}async createFastStartReserveMdat(){VX(this.writer),VX(this.boxWriter),this.ensureOneEnabledTrack();const XX=df(this),RX=this.boxWriter.measureBox(XX)+this.computeSampleTableSizeUpperBound()+4096;VX(null!==this.ftypSize),this.writer.seek(this.ftypSize+RX),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Lf(!0),this.boxWriter.writeBox(this.mdat);for(const CX of this.trackDatas){for(const XX of CX.sampleQueue)await this.addSampleToTrack(CX,XX);CX.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){VX("reserve"===this.fastStart);let XX=0;for(const RX of this.trackDatas){const CX=RX.track.metadata.maximumPacketCount;VX(void 0!==CX),XX+=8*Math.ceil(2/3*CX),XX+=4*CX,XX+=8*Math.ceil(2/3*CX),XX+=12*Math.ceil(2/3*CX),XX+=4*CX,XX+=8*CX}return XX}async onTrackClose(XX){const RX=await this.mutex.acquire(),CX=this.trackDatas.find((RX=>RX.track===XX));CX&&(CX.closed=!0,"subtitle"===CX.type&&"webvtt"===XX.source._codec&&await this.processWebVTTCues(CX,1/0),this.processTimestamps(CX)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),RX()}ensureOneEnabledTrack(){for(const XX of["video","audio","subtitle"]){const RX=this.trackDatas.filter((RX=>RX.type===XX));if(0===RX.length)continue;if(!RX.some((XX=>!1!==XX.track.metadata.disposition?.default))){const XX=RX[0];XX.track.metadata.disposition={...XX.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){VX(this.isFragmented);const XX=await this.mutex.acquire();try{for(const XX of this.trackDatas)"subtitle"===XX.type&&"webvtt"===XX.track.source._codec&&await this.processWebVTTCues(XX,1/0),this.processTimestamps(XX);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{XX()}}async finalize(){const XX=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const CX of this.trackDatas)CX.closed=!0,"subtitle"===CX.type&&"webvtt"===CX.track.source._codec&&await this.processWebVTTCues(CX,1/0),this.processTimestamps(CX);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const CX of this.trackDatas){await this.finalizeCurrentChunk(CX);const XX=Ya(CX);if(XX>0){let RX=0;for(const XX of CX.samples)RX+=XX.size;CX.avgBitrate=Math.round(8*RX/XX)}else CX.avgBitrate=0;let RX=0,fX=0,aX=0;for(let nX=0;nX<CX.samples.length;nX++){const XX=CX.samples[nX];for(fX+=XX.size;XX.decodeTimestamp-CX.samples[RX].decodeTimestamp>=1;)fX-=CX.samples[RX].size,RX++;aX=Math.max(aX,fX)}if(CX.maxBitrate=8*aX,null!==CX.startTimestampOffset)for(let nX=0;nX<CX.samples.length;nX++){const XX=CX.samples[nX];XX.timestamp-=CX.startTimestampOffset,XX.decodeTimestamp-=CX.startTimestampOffset}}if(VX(this.writer),VX(this.boxWriter),"in-memory"===this.fastStart){let XX;this.mdat=Lf(!1);for(let CX=0;CX<2;CX++){const RX=df(this),CX=this.boxWriter.measureBox(RX);XX=this.boxWriter.measureBox(this.mdat);let fX=this.writer.getPos()+CX+XX;for(const aX of this.finalizedChunks){aX.offset=fX;for(const{data:RX}of aX.samples)VX(RX),fX+=RX.byteLength,XX+=RX.byteLength}if(fX<2**32)break;XX>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const RX=df(this);if(this.boxWriter.writeBox(RX),this.formatOptions.onMoov){const{data:XX,start:RX}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(XX,RX)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=XX,this.boxWriter.writeBox(this.mdat);for(const CX of this.finalizedChunks)for(const XX of CX.samples)VX(XX.data),this.writer.write(XX.data),XX.data=null;if(this.formatOptions.onMdat){const{data:XX,start:RX}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(XX,RX)}}else if(this.isFragmented)if(this.isCmaf){const XX=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Af()),this.boxWriter.writeBox(of(this,XX))}else{const XX=this.writer.getPos(),CX=(RX=this.trackDatas,af("mfra",void 0,[...RX.map(La),ca()]));this.boxWriter.writeBox(CX);const fX=this.writer.getPos()-XX;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(fX)}else{VX(this.mdat);const XX=this.boxWriter.offsets.get(this.mdat);VX(void 0!==XX);const RX=this.writer.getPos()-XX;if(this.mdat.size=RX,this.mdat.largeSize=RX>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:XX,start:RX}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(XX,RX)}const CX=df(this);if("reserve"===this.fastStart){VX(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(CX);const XX=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:XX})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(CX);if(this.formatOptions.onMoov){const{data:XX,start:RX}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(XX,RX)}}var RX;XX()}}var Ia;!function(XX){XX[XX.EBML=440786851]="EBML",XX[XX.EBMLVersion=17030]="EBMLVersion",XX[XX.EBMLReadVersion=17143]="EBMLReadVersion",XX[XX.EBMLMaxIDLength=17138]="EBMLMaxIDLength",XX[XX.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",XX[XX.DocType=17026]="DocType",XX[XX.DocTypeVersion=17031]="DocTypeVersion",XX[XX.DocTypeReadVersion=17029]="DocTypeReadVersion",XX[XX.Void=236]="Void",XX[XX.Segment=408125543]="Segment",XX[XX.SeekHead=290298740]="SeekHead",XX[XX.Seek=19899]="Seek",XX[XX.SeekID=21419]="SeekID",XX[XX.SeekPosition=21420]="SeekPosition",XX[XX.Duration=17545]="Duration",XX[XX.Info=357149030]="Info",XX[XX.TimestampScale=2807729]="TimestampScale",XX[XX.MuxingApp=19840]="MuxingApp",XX[XX.WritingApp=22337]="WritingApp",XX[XX.Tracks=374648427]="Tracks",XX[XX.TrackEntry=174]="TrackEntry",XX[XX.TrackNumber=215]="TrackNumber",XX[XX.TrackUID=29637]="TrackUID",XX[XX.TrackType=131]="TrackType",XX[XX.FlagEnabled=185]="FlagEnabled",XX[XX.FlagDefault=136]="FlagDefault",XX[XX.FlagForced=21930]="FlagForced",XX[XX.FlagOriginal=21934]="FlagOriginal",XX[XX.FlagHearingImpaired=21931]="FlagHearingImpaired",XX[XX.FlagVisualImpaired=21932]="FlagVisualImpaired",XX[XX.FlagCommentary=21935]="FlagCommentary",XX[XX.FlagLacing=156]="FlagLacing",XX[XX.Name=21358]="Name",XX[XX.Language=2274716]="Language",XX[XX.LanguageBCP47=2274717]="LanguageBCP47",XX[XX.CodecID=134]="CodecID",XX[XX.CodecPrivate=25506]="CodecPrivate",XX[XX.CodecDelay=22186]="CodecDelay",XX[XX.SeekPreRoll=22203]="SeekPreRoll",XX[XX.DefaultDuration=2352003]="DefaultDuration",XX[XX.Video=224]="Video",XX[XX.PixelWidth=176]="PixelWidth",XX[XX.PixelHeight=186]="PixelHeight",XX[XX.DisplayWidth=21680]="DisplayWidth",XX[XX.DisplayHeight=21690]="DisplayHeight",XX[XX.DisplayUnit=21682]="DisplayUnit",XX[XX.AlphaMode=21440]="AlphaMode",XX[XX.Audio=225]="Audio",XX[XX.SamplingFrequency=181]="SamplingFrequency",XX[XX.Channels=159]="Channels",XX[XX.BitDepth=25188]="BitDepth",XX[XX.SimpleBlock=163]="SimpleBlock",XX[XX.BlockGroup=160]="BlockGroup",XX[XX.Block=161]="Block",XX[XX.BlockAdditions=30113]="BlockAdditions",XX[XX.BlockMore=166]="BlockMore",XX[XX.BlockAdditional=165]="BlockAdditional",XX[XX.BlockAddID=238]="BlockAddID",XX[XX.BlockDuration=155]="BlockDuration",XX[XX.ReferenceBlock=251]="ReferenceBlock",XX[XX.Cluster=524531317]="Cluster",XX[XX.Timestamp=231]="Timestamp",XX[XX.Cues=475249515]="Cues",XX[XX.CuePoint=187]="CuePoint",XX[XX.CueTime=179]="CueTime",XX[XX.CueTrackPositions=183]="CueTrackPositions",XX[XX.CueTrack=247]="CueTrack",XX[XX.CueClusterPosition=241]="CueClusterPosition",XX[XX.Colour=21936]="Colour",XX[XX.MatrixCoefficients=21937]="MatrixCoefficients",XX[XX.TransferCharacteristics=21946]="TransferCharacteristics",XX[XX.Primaries=21947]="Primaries",XX[XX.Range=21945]="Range",XX[XX.Projection=30320]="Projection",XX[XX.ProjectionType=30321]="ProjectionType",XX[XX.ProjectionPoseYaw=30323]="ProjectionPoseYaw",XX[XX.ProjectionPosePitch=30324]="ProjectionPosePitch",XX[XX.ProjectionPoseRoll=30325]="ProjectionPoseRoll",XX[XX.Attachments=423732329]="Attachments",XX[XX.AttachedFile=24999]="AttachedFile",XX[XX.FileDescription=18046]="FileDescription",XX[XX.FileName=18030]="FileName",XX[XX.FileMediaType=18016]="FileMediaType",XX[XX.FileData=18012]="FileData",XX[XX.FileUID=18094]="FileUID",XX[XX.Chapters=272869232]="Chapters",XX[XX.Tags=307544935]="Tags",XX[XX.Tag=29555]="Tag",XX[XX.Targets=25536]="Targets",XX[XX.TargetTypeValue=26826]="TargetTypeValue",XX[XX.TargetType=25546]="TargetType",XX[XX.TagTrackUID=25541]="TagTrackUID",XX[XX.TagEditionUID=25545]="TagEditionUID",XX[XX.TagChapterUID=25540]="TagChapterUID",XX[XX.TagAttachmentUID=25542]="TagAttachmentUID",XX[XX.SimpleTag=26568]="SimpleTag",XX[XX.TagName=17827]="TagName",XX[XX.TagLanguage=17530]="TagLanguage",XX[XX.TagString=17543]="TagString",XX[XX.TagBinary=17541]="TagBinary",XX[XX.ContentEncodings=28032]="ContentEncodings",XX[XX.ContentEncoding=25152]="ContentEncoding",XX[XX.ContentEncodingOrder=20529]="ContentEncodingOrder",XX[XX.ContentEncodingScope=20530]="ContentEncodingScope",XX[XX.ContentCompression=20532]="ContentCompression",XX[XX.ContentCompAlgo=16980]="ContentCompAlgo",XX[XX.ContentCompSettings=16981]="ContentCompSettings",XX[XX.ContentEncryption=20533]="ContentEncryption"}(Ia||(Ia={}));Ia.EBML,Ia.Segment,Ia.SeekHead,Ia.Info,Ia.Cluster,Ia.Tracks,Ia.Cues,Ia.Attachments,Ia.Chapters,Ia.Tags;const wa=new Uint32Array(256);for(let xn=0;xn<256;xn++){let XX=xn<<24;for(let RX=0;RX<8;RX++)XX=2147483648&XX?XX<<1^79764919:XX<<1;wa[xn]=XX>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const Ha=new Uint32Array(256);for(let xn=0;xn<256;xn++){let XX=xn<<24;for(let RX=0;RX<8;RX++)XX=2147483648&XX?XX<<1^79764919:XX<<1;Ha[xn]=XX>>>0&4294967295}const sa=XX=>{let RX=4294967295;for(let CX=0;CX<XX.length;CX++){const fX=XX[CX];RX=(RX<<8^Ha[RX>>>24^fX])>>>0}return RX},Oa=new Uint8Array(16);{const XX=lX(Oa);Oa[0]=0,XX.setUint16(1,45069,!1),XX.setUint16(3,1,!1),Oa[5]=193,Oa[6]=0,Oa[7]=0,XX.setUint16(8,1,!1),XX.setUint16(10,61440,!1),XX.setUint32(12,sa(Oa.subarray(0,12)),!1)}const ga=new Uint8Array(0);class Ea{constructor(XX,RX,CX,fX){let aX=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,nX=arguments.length>5?arguments[5]:void 0,AX=arguments.length>6?arguments[6]:void 0;if(this.data=XX,this.type=RX,this.timestamp=CX,this.duration=fX,this.sequenceNumber=aX,XX===ga&&void 0===nX)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===nX&&(nX=XX.byteLength),!(XX instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==RX&&"delta"!==RX)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(CX))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(fX)||fX<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(aX))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(nX)||nX<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==AX&&("object"!==typeof AX||!AX))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==AX?.alpha&&!(AX.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==AX?.alphaByteLength&&(!Number.isInteger(AX.alphaByteLength)||AX.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=nX,this.sideData=AX??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===ga}get microsecondTimestamp(){return Math.trunc(fR*this.timestamp)}get microsecondDuration(){return Math.trunc(fR*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let XX=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:XX,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(XX,RX){if(!(XX instanceof EncodedVideoChunk||XX instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const CX=new Uint8Array(XX.byteLength);return XX.copyTo(CX),new Ea(CX,XX.type,XX.timestamp/1e6,(XX.duration??0)/1e6,void 0,void 0,RX)}clone(XX){if(void 0!==XX&&("object"!==typeof XX||null===XX))throw new TypeError("options, when provided, must be an object.");if(void 0!==XX?.data&&!(XX.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==XX?.type&&"key"!==XX.type&&"delta"!==XX.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==XX?.timestamp&&!Number.isFinite(XX.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==XX?.duration&&!Number.isFinite(XX.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==XX?.sequenceNumber&&!Number.isFinite(XX.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==XX?.sideData&&("object"!==typeof XX.sideData||null===XX.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new Ea(XX?.data??this.data,XX?.type??this.type,XX?.timestamp??this.timestamp,XX?.duration??this.duration,XX?.sequenceNumber??this.sequenceNumber,this.byteLength,XX?.sideData??this.sideData)}}var ta;!function(XX){XX[XX.PCM=1]="PCM",XX[XX.IEEE_FLOAT=3]="IEEE_FLOAT",XX[XX.ALAW=6]="ALAW",XX[XX.MULAW=7]="MULAW",XX[XX.EXTENSIBLE=65534]="EXTENSIBLE"}(ta||(ta={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let ra=-1/0,Xn=-1/0,Rn=null;"undefined"!==typeof FinalizationRegistry&&(Rn=new FinalizationRegistry((XX=>{const RX=performance.now();"video"===XX.type?(RX-ra>=1e3&&(SR._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),ra=RX),"undefined"!==typeof VideoFrame&&XX.data instanceof VideoFrame&&XX.data.close()):(RX-Xn>=1e3&&(SR._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Xn=RX),"undefined"!==typeof AudioData&&XX.data instanceof AudioData&&XX.data.close())})));const Cn=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(Cn);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class fn{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(XX){}close(){if(this._closingPromise)return;const XX=this._connectedTrack;if(!XX)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===XX.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==XX.output.state&&"finalized"!==XX.output.state&&XX.output._muxer.onTrackClose(XX)})()}async _flushOrWaitForOngoingClose(XX){return this._closingPromise??=(async()=>{await this._flushAndClose(XX),this._closed=!0})()}}class an extends fn{constructor(XX){if(super(),!LC.includes(XX))throw new TypeError(`Invalid video codec \'${XX}\'. Must be one of: ${LC.join(", ")}.`);this._codec=XX}}const nn=(XX,RX)=>{if(XX.metadata.hasOnlyKeyPackets&&"key"!==RX.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class An extends an{constructor(XX){super(XX)}add(XX,RX){if(!(XX instanceof Ea))throw new TypeError("packet must be an EncodedPacket.");if(XX.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==RX&&(!RX||"object"!==typeof RX))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),nn(this._connectedTrack,XX),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,XX,RX)}}class Ln extends fn{constructor(XX){if(super(),!hC.includes(XX))throw new TypeError(`Invalid audio codec \'${XX}\'. Must be one of: ${hC.join(", ")}.`);this._codec=XX}}class cn extends fn{constructor(XX){if(super(),!PC.includes(XX))throw new TypeError(`Invalid subtitle codec \'${XX}\'. Must be one of: ${PC.join(", ")}.`);this._codec=XX}}class dn{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((XX=>LC.includes(XX)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((XX=>hC.includes(XX)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((XX=>PC.includes(XX)))}_codecUnsupportedHint(XX){return""}_isFragmentedIsobmff(){return!1}}class hn extends dn{constructor(){let XX=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!XX||"object"!==typeof XX)throw new TypeError("options must be an object.");if(void 0!==XX.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(XX.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==XX.minimumFragmentDuration&&(!oR(XX.minimumFragmentDuration)||XX.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==XX.onFtyp&&"function"!==typeof XX.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==XX.onMoov&&"function"!==typeof XX.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==XX.onMdat&&"function"!==typeof XX.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==XX.onMoof&&"function"!==typeof XX.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==XX.metadataFormat&&!["mdir","mdta","udta","auto"].includes(XX.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=XX}getSupportedTrackCounts(){const XX=2**32-1;return{video:{min:0,max:XX},audio:{min:0,max:XX},subtitle:{min:0,max:XX},total:{min:0,max:XX}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(XX){return new Da(XX,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Pn extends hn{constructor(XX){super(XX)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...LC,...dC,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...PC]}_codecUnsupportedHint(XX){return(new Nn).getSupportedCodecs().includes(XX)?" Switching to MOV will grant support for this codec.":""}}class Gn extends hn{constructor(XX){super(XX)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...LC,...dC,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...PC]}}class Nn extends hn{constructor(XX){super(XX)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...LC,...hC]}_codecUnsupportedHint(XX){return(new Pn).getSupportedCodecs().includes(XX)?" Switching to MP4 will grant support for this codec.":""}}const en=["video","audio","subtitle"];class bn{constructor(XX,RX,CX,fX,aX){this.id=XX,this.output=RX,this.type=CX,this.source=fX,this.metadata=aX}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(XX){if(!(XX instanceof bn))throw new TypeError("other must be an OutputTrack.");if(this===XX)return!1;const RX=LR(this.metadata.group),CX=LR(XX.metadata.group);for(const fX of RX){if(this.type!==XX.type&&CX.some((XX=>fX===XX)))return!0;if(CX.some((XX=>fX._pairedGroups.has(XX))))return!0}return!1}}class Qn extends bn{constructor(XX,RX,CX,fX){super(XX,RX,"video",CX,fX)}}class Tn extends bn{constructor(XX,RX,CX,fX){super(XX,RX,"audio",CX,fX)}}class un extends bn{constructor(XX,RX,CX,fX){super(XX,RX,"subtitle",CX,fX)}}class jn{constructor(){this._pairedGroups=new Set}pairWith(XX){if(!(XX instanceof jn))throw new TypeError("other must be an OutputTrackGroup.");if(this===XX)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(XX),XX._pairedGroups.add(this)}}const Sn=XX=>{if(!XX||"object"!==typeof XX)throw new TypeError("metadata must be an object.");if(void 0!==XX.languageCode&&(RX=XX.languageCode,!CR.test(RX)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var RX;if(void 0!==XX.name&&"string"!==typeof XX.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==XX.disposition&&(XX=>{if(!XX||"object"!==typeof XX)throw new TypeError("disposition must be an object.");if(void 0!==XX.default&&"boolean"!==typeof XX.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==XX.primary&&"boolean"!==typeof XX.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==XX.forced&&"boolean"!==typeof XX.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==XX.original&&"boolean"!==typeof XX.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==XX.commentary&&"boolean"!==typeof XX.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==XX.hearingImpaired&&"boolean"!==typeof XX.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==XX.visuallyImpaired&&"boolean"!==typeof XX.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(XX.disposition),void 0!==XX.maximumPacketCount&&(!Number.isInteger(XX.maximumPacketCount)||XX.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==XX.bitrate&&(!Number.isFinite(XX.bitrate)||XX.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==XX.averageBitrate&&(!Number.isFinite(XX.averageBitrate)||XX.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==XX.group&&!(XX.group instanceof jn)&&(!Array.isArray(XX.group)||XX.group.some((XX=>!(XX instanceof jn)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class zn extends cR{get target(){const XX="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(XX);const RX=this._getRootTarget();if(nR(RX))throw new TypeError(XX);return RX}constructor(XX){if(super(),this.state="pending",this.defaultTrackGroup=new jn,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new gX,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!XX||"object"!==typeof XX)throw new TypeError("options must be an object.");if(!(XX.format instanceof dn))throw new TypeError("options.format must be an OutputFormat.");if(!(XX.target instanceof Ma||XX.target instanceof ma))throw new TypeError("options.target must be a Target or a PathedTarget.");if(XX.target instanceof Ma&&this._rememberTarget(XX.target),void 0!==XX.initTarget&&!(XX.initTarget instanceof Ma)&&"function"!==typeof XX.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==XX.onFinalize&&"function"!==typeof XX.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=XX.format,this.wd=XX.target,this._onFinalize=XX.onFinalize??null,this._initTarget=XX.initTarget??null,this._initTarget instanceof Ma&&this._rememberTarget(this._initTarget),this._muxer=XX.format._createMuxer(this)}_getTargetValidated(XX){VX(this.wd instanceof ma);const RX=this.wd.getTarget(XX),CX=XX=>{if(!(XX instanceof Ma))throw new TypeError("getTarget must return a Target.");return XX};return nR(RX)?RX.then(CX):CX(RX)}async _getTarget(XX){VX(this.wd instanceof ma);const RX=await this._getTargetValidated(XX);return this._emit("target",{target:RX,request:XX,isRoot:XX.isRoot}),"canceled"===this.state?await RX._close():this._rememberTarget(RX),RX}_rememberTarget(XX){this._unfinalizedTargets.add(XX),XX.on("finalized",(()=>this._unfinalizedTargets.delete(XX)),{once:!0})}async _getInitTarget(){if(VX(null!==this._initTarget),this._initTarget instanceof Ma)return this._initTarget;const XX=await this._initTarget();return"canceled"===this.state?await XX._close():this._rememberTarget(XX),XX}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.wd instanceof Ma)return this._emit("target",{target:this.wd,request:null,isRoot:!0}),this._rootTarget=this.wd,this.wd;const XX={path:this.wd.rootPath,isRoot:!0,mimeType:this.format.mimeType},RX=this._getTargetValidated(XX),CX=RX=>("canceled"===this.state?RX._close():this._rememberTarget(RX),this._emit("target",{target:RX,request:XX,isRoot:!0}),this._rootTarget=RX,RX);return nR(RX)?this._rootTargetPromise=RX.then(CX):CX(RX)}_getRootWriter(XX){return this._rootWriterPromise??=(async()=>{const RX=await this._getRootTarget(),CX=new Va(RX,"boolean"===typeof XX?XX:XX(RX));return CX.start(),CX})()}addVideoTrack(XX){let RX=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(XX instanceof an))throw new TypeError("source must be a VideoSource.");if(Sn(RX),void 0!==RX.rotation&&![0,90,180,270].includes(RX.rotation))throw new TypeError(`Invalid video rotation: ${RX.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==RX.flip&&"boolean"!==typeof RX.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==RX.transformationMatrix&&(!Array.isArray(RX.transformationMatrix)||9!==RX.transformationMatrix.length||!RX.transformationMatrix.every((XX=>Number.isFinite(XX)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==RX.frameRate&&(!Number.isFinite(RX.frameRate)||RX.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${RX.frameRate}. Must be a positive number.`);if(void 0!==RX.hasOnlyKeyPackets&&"boolean"!==typeof RX.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==RX.canBeTransparent&&"boolean"!==typeof RX.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==RX.decoderConfig&&JC({decoderConfig:RX.decoderConfig},XX._codec),void 0!==RX.primingPacket){if(!(RX.primingPacket instanceof Ea))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===RX.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const CX={...RX};return CX.group??=this.defaultTrackGroup,this._addTrack(new Qn(this.tracks.length+1,this,XX,CX))}addAudioTrack(XX){let RX=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(XX instanceof Ln))throw new TypeError("source must be an AudioSource.");if(Sn(RX),void 0!==RX.decoderConfig&&BC({decoderConfig:RX.decoderConfig},XX._codec),void 0!==RX.primingPacket){if(!(RX.primingPacket instanceof Ea))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===RX.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const CX={...RX};return CX.group??=this.defaultTrackGroup,this._addTrack(new Tn(this.tracks.length+1,this,XX,CX))}addSubtitleTrack(XX){let RX=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(XX instanceof cn))throw new TypeError("source must be a SubtitleSource.");Sn(RX);const CX={...RX};return CX.group??=this.defaultTrackGroup,this._addTrack(new un(this.tracks.length+1,this,XX,CX))}setMetadataTags(XX){if((XX=>{if(!XX||"object"!==typeof XX)throw new TypeError("tags must be an object.");if(void 0!==XX.title&&"string"!==typeof XX.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==XX.description&&"string"!==typeof XX.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==XX.artist&&"string"!==typeof XX.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==XX.album&&"string"!==typeof XX.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==XX.albumArtist&&"string"!==typeof XX.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==XX.trackNumber&&(!Number.isInteger(XX.trackNumber)||XX.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==XX.tracksTotal&&(!Number.isInteger(XX.tracksTotal)||XX.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==XX.discNumber&&(!Number.isInteger(XX.discNumber)||XX.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==XX.discsTotal&&(!Number.isInteger(XX.discsTotal)||XX.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==XX.genre&&"string"!==typeof XX.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==XX.date&&(!(XX.date instanceof Date)||Number.isNaN(XX.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==XX.beatsPerMinute&&(!Number.isInteger(XX.beatsPerMinute)||XX.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==XX.lyrics&&"string"!==typeof XX.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==XX.images){if(!Array.isArray(XX.images))throw new TypeError("tags.images, when provided, must be an array.");for(const RX of XX.images){if(!RX||"object"!==typeof RX)throw new TypeError("Each image in tags.images must be an object.");if(!(RX.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof RX.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(RX.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==XX.comment&&"string"!==typeof XX.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==XX.raw){if(!XX.raw||"object"!==typeof XX.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const RX of Object.values(XX.raw))if(null!==RX&&"string"!==typeof RX&&(!Array.isArray(RX)||!RX.every((XX=>"string"===typeof XX)))&&!(RX instanceof Uint8Array)&&!(RX instanceof hR)&&!(RX instanceof PR)&&!dR(RX))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(XX),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=XX}_addTrack(XX){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(XX.source._connectedTrack)throw new Error("Source is already used for a track.");const RX=this.format.getSupportedTrackCounts(),CX=this.tracks.reduce(((RX,CX)=>RX+(CX.type===XX.type?1:0)),0),fX=RX[XX.type].max;if(CX===fX)throw new Error(0===fX?`${this.format._name} does not support ${XX.type} tracks.`:`${this.format._name} does not support more than ${fX} ${XX.type} track`+(1===fX?"":"s")+".");const aX=RX.total.max;if(this.tracks.length===aX)throw new Error(`${this.format._name} does not support more than ${aX} tracks`+(1===aX?"":"s")+" in total.");if(XX.isVideoTrack()){const RX=this.format.getSupportedVideoCodecs();if(0===RX.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(XX.source._codec));if(!RX.includes(XX.source._codec))throw new Error(`Codec \'${XX.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${RX.map((XX=>`\'${XX}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(XX.source._codec))}else if(XX.isAudioTrack()){const RX=this.format.getSupportedAudioCodecs();if(0===RX.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(XX.source._codec));if(!RX.includes(XX.source._codec))throw new Error(`Codec \'${XX.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${RX.map((XX=>`\'${XX}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(XX.source._codec))}else if(XX.isSubtitleTrack()){const RX=this.format.getSupportedSubtitleCodecs();if(0===RX.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(XX.source._codec));if(!RX.includes(XX.source._codec))throw new Error(`Codec \'${XX.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${RX.map((XX=>`\'${XX}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(XX.source._codec))}return this.tracks.push(XX),XX.source._connectedTrack=XX,XX}hasEnoughTracks(){const XX=this.format.getSupportedTrackCounts();for(const CX of en){if(this.tracks.reduce(((XX,RX)=>XX+(RX.type===CX?1:0)),0)<XX[CX].min)return!1}const RX=XX.total.min;return!(this.tracks.length<RX)}async start(){const XX=this.format.getSupportedTrackCounts();for(const CX of en){const RX=this.tracks.reduce(((XX,RX)=>XX+(RX.type===CX?1:0)),0),fX=XX[CX].min;if(RX<fX)throw new Error(fX===XX[CX].max?`${this.format._name} requires exactly ${fX} ${CX} track${1===fX?"":"s"}.`:`${this.format._name} requires at least ${fX} ${CX} track${1===fX?"":"s"}.`)}const RX=XX.total.min;if(this.tracks.length<RX)throw new Error(RX===XX.total.max?`${this.format._name} requires exactly ${RX} track`+(1===RX?"":"s")+".":`${this.format._name} requires at least ${RX} track`+(1===RX?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(SR._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const XX=this._mutex.acquire();try{await this._muxer.start();const XX=this.tracks.map((XX=>XX.source._start()));await Promise.all(XX)}finally{(await XX)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const XX=await this._mutex.acquire();try{const XX=this.tracks.map((XX=>XX.source._flushOrWaitForOngoingClose(!0)));await Promise.all(XX),await Promise.all([...this._unfinalizedTargets].map((XX=>XX._close()))),this._unfinalizedTargets.clear()}finally{XX()}})():void("finalized"===this.state&&SR._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(SR._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const XX=await this._mutex.acquire();try{const XX=this.tracks.map((XX=>XX.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(XX),await this._muxer.finalize(),this._rootWriterPromise){const XX=await this._rootWriterPromise;XX.finalized||(await XX.flush(),await XX.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(RX){throw this.state="canceled",RX}finally{await Promise.all([...this._unfinalizedTargets].map((XX=>XX._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),XX()}})()}}class Wn{constructor(XX,RX,CX,fX,aX){this.frameDurationS=CX,this.onFragment=aX,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=RX,this.lastTimestampUs=RX;const nX=XX=>{this.boxes.push(XX)};this.output=new zn({format:new Pn({fastStart:"fragmented",minimumFragmentDuration:fX,onFtyp:nX,onMoov:nX,onMoof:nX,onMdat:XX=>{nX(XX),this.fragmentDone()}}),target:new ya}),this.source=new An(XX),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(XX,RX){const CX=new Uint8Array(XX.byteLength);XX.copyTo(CX),this.addData(CX,XX.type,XX.timestamp,RX)}addData(XX,RX,CX,fX){const aX=new Ea(XX,RX,(CX-this.firstTimestampUs)/1e6,this.frameDurationS),nX=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,CX),this.pending=this.pending.then((()=>(this.addingTimestampUs=CX,this.source.add(aX,nX?{decoderConfig:fX}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var XX;const RX=Zn(this.boxes);this.boxes=[],this.onFragment({bytes:RX,endUs:null!==(XX=this.addingTimestampUs)&&void 0!==XX?XX:this.lastTimestampUs+1e6*this.frameDurationS})}}function Zn(XX){const RX=new Uint8Array(XX.reduce(((XX,RX)=>XX+RX.byteLength),0));let CX=0;for(const fX of XX)RX.set(fX,CX),CX+=fX.byteLength;return RX}class Jn{constructor(XX,RX,CX,fX){this.plan=XX,this.emit=CX,this.onSlotsLow=fX,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=RX}get partCount(){return this.nextIndex}addFragment(XX){let{bytes:RX,endUs:CX}=XX;this.pendingBytes>0&&this.pendingBytes+RX.byteLength>this.plan.maxBytes&&this.emitPending();let fX=0;for(;RX.byteLength-fX>this.plan.maxBytes-this.pendingBytes;){const XX=this.plan.maxBytes-this.pendingBytes;this.hold(RX.subarray(fX,fX+XX)),fX+=XX,this.emitPending()}this.hold(RX.subarray(fX)),this.completeUntilUs=CX,CX-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(XX){this.pending.push(XX),this.pendingBytes+=XX.byteLength}emitPending(){var XX;const RX=Zn(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(XX=this.completeUntilUs)&&void 0!==XX?XX:this.partStartUs,this.emit({index:this.nextIndex++,bytes:RX,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class pn{constructor(XX,RX,CX,fX){let aX=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,nX=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=XX,this.partPlan=RX,this.post=CX,this.onSegmentEncoded=fX,this.journal=aX,this.onMuxFailed=nX,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(XX){const RX=BX()-XX;(RX<this.epochOffsetMs||RX-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=RX)}recordingMs(XX){return XX/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(XX){const RX=null===this.segment?0:(XX-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||RX>=this.segmentDurationMs))&&(this.pendingCutUs=XX);const CX=this.keyFrameMissed||this.pendingCutUs===XX;return this.cutRequested=!1,this.keyFrameMissed=!1,CX}onChunk(XX,RX,CX){if(null!==RX&&void 0!==RX&&RX.decoderConfig&&(this.decoderConfig=RX.decoderConfig),null!==this.pendingCutUs&&XX.timestamp>=this.pendingCutUs){if("key"!==XX.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(XX.timestamp,CX),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const fX=this.segment;if(null===fX.journalHeader)return fX.mp4.add(XX,this.decoderConfig),XX.byteLength;const aX=new Uint8Array(XX.byteLength);return XX.copyTo(aX),fX.mp4.addData(aX,XX.type,XX.timestamp,this.decoderConfig),fX.chunkTimestampsUs.push(XX.timestamp),fX.unjournaled.push({recordingId:fX.journalHeader.recordingId,segmentId:fX.journalId,index:fX.chunkCount++,timestampUs:XX.timestamp,key:"key"===XX.type,data:aX}),performance.now()-fX.lastJournalMs>=250&&this.journalChunks(fX),XX.byteLength}openSegment(XX,RX){const CX=this.nextJournalId++,fX=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:CX,containerCodec:RX.containerCodec,codec:RX.codec,width:RX.width,height:RX.height,fps:RX.fps,decoderConfig:this.decoderConfig,firstTimestampUs:XX,epochOffsetMs:this.epochOffsetMs}:null,aX=[],nX=new Jn(this.partPlan,XX,(nX=>{this.postPart(CX,RX,XX,nX,null===fX?null:aX)}),(()=>{var XX;(null===(XX=this.segment)||void 0===XX?void 0:XX.journalId)===CX&&this.requestCut()})),AX=this.partPlan.keyframeIntervalMs/1e3*.9,oX=new Wn(RX.containerCodec,XX,1/RX.fps,AX,(XX=>{nX.addFragment(XX)}));return this.post({type:"videoSegmentOpened",journalId:CX}),{mp4:oX,parts:nX,format:RX,journalId:CX,journalHeader:fX,unjournaled:[],chunkTimestampsUs:aX,chunkCount:0,lastJournalMs:performance.now()}}postPart(XX,RX,CX,fX,aX){const{width:nX,height:AX,codec:oX,fps:iX}=RX,{startMs:LX}=function(XX,RX,CX,fX){const aX=XX/1e3+CX;return{startMs:aX,endMs:aX+RX/1e3+1e3/fX}}(CX,0,this.epochOffsetMs,iX),{completeUntilUs:cX}=fX,dX=null===cX?LX:this.recordingMs(cX),hX=fX.bytes.buffer,PX=null===aX||null===cX?null:function(XX,RX){let CX=0,fX=XX.length;for(;CX<fX;){const aX=CX+fX>>1;XX[aX]<RX?CX=aX+1:fX=aX}return CX}(aX,cX);this.post({type:"videoPart",journalId:XX,index:fX.index,bytes:hX,meta:{startMs:LX,endMs:dX,width:nX,height:AX,codec:oX},completeUntilUs:cX,completeUntilIndex:PX},[hX])}journalChunks(XX){const RX=XX.journalHeader;null!==this.journal&&null!==RX&&0!==XX.unjournaled.length&&(RX.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...RX},XX.unjournaled),XX.unjournaled=[],XX.lastJournalMs=performance.now())}closeSegment(XX){const RX=this.segment;this.segment=null,this.pendingCutUs=null,null!==RX&&(XX&&this.onSegmentEncoded(),this.journalChunks(RX),this.finishing=this.finishing.then((async()=>{let XX=null;try{await RX.mp4.finish()}catch(CX){XX=CX}RX.parts.finish(),this.post({type:"videoSegmentClosed",journalId:RX.journalId,parts:RX.parts.partCount}),null!==XX&&(console.error("Failed to finish a session replay video segment.",XX),this.onMuxFailed(XX instanceof Error?XX.message:String(XX)))})).catch((XX=>{console.error("Failed to close a session replay video segment.",XX)})))}whenFinished(){return this.finishing}}function Bn(XX,RX){return null!==XX&&RX>=XX}class Vn{constructor(XX,RX,CX,fX,aX){let nX=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=XX,this.cssSize=CX,this.post=fX,this.encoderPreference=aX,this.quality=new dX,this.limiter=void 0,this.segmenter=void 0,this.scaler=new jX,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.limiter=new eX(XX.maxFps),this.captureFps=XX.maxFps,this.segmenter=new pn(XX.segmentDurationMs,RX,fX,(()=>{this.encoderFailures=0}),nX,(XX=>{this.stopVideo(`Muxer failed: ${XX}`)})),this.still=new ZX(fX),this.stats=this.emptyStats()}handleFrame(XX,RX,CX){const fX=performance.now();try{this.stats.deliveredFrames++;const aX=XX.timestamp/1e3;if(this.segmenter.noteFrameArrival(aX),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(aX))return void this.stats.droppedForFpsCap++;if(this.still.offer(XX,this.segmenter.recordingMs(XX.timestamp)),null===CX)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(RX),this.noteCaptureFps(CX,fX),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Bn(this.rebuildDueMs,fX)||Bn(this.fpsRebuildDueMs,fX))return void this.rebuild();if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,XX)}finally{XX.close();const RX=performance.now()-fX;this.stats.workerBusyMs+=RX,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,RX),this.maybePostStats(fX)}}resize(XX){0!==XX.width&&0!==XX.height&&(this.cssSize=XX,this.scheduleRebuildIfSizeChanged())}updateHealth(XX,RX){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const CX=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:XX,pingMs:RX});this.backpressureDropsSinceHealth=0,CX&&(this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:this.levelMaxFps(),reason:this.quality.getLastChangeReason()}),this.rebuildDueMs=performance.now())}setHidden(XX){return this.hidden=XX,XX?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(XX){this.suspended=!0;const RX=this.operations.then(XX).catch((XX=>{console.error("Session replay encoder operation failed.",XX)})).finally((()=>{this.operations===RX&&(this.suspended=!1)}));return this.operations=RX,RX}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var XX;null===(XX=this.active)||void 0===XX||XX.encoder.close(),this.active=null}async drainAndCloseSegment(){const XX=this.active;null===XX||await async function(XX,RX){let CX;const fX=new Promise((XX=>{CX=setTimeout((()=>{XX(!1)}),RX)}));try{return await Promise.race([XX.then((()=>!0)),fX])}finally{clearTimeout(CX)}}(XX.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(XX,"flush timed out")}encode(XX,RX){const CX=this.segmenter.needsKeyFrame(RX.timestamp)||RX.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;CX&&(this.lastKeyframeUs=RX.timestamp);const fX=this.scaleToEncoder(XX,RX);try{XX.encoder.encode(fX,{keyFrame:CX})}catch(aX){return void(aX instanceof DOMException&&("InvalidStateError"===aX.name||"EncodingError"===aX.name)?this.failEncoder(XX,aX.message):++this.refusedFrames>=30?this.failEncoder(XX,`refused 30 frames in a row: ${String(aX)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",aX))}finally{fX!==RX&&fX.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(XX,RX){let CX=RX;if(!this.scalerFailed)try{CX=this.scaler.scale(RX,XX.size)}catch(fX){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",fX)}return CX.displayWidth===XX.size.width&&CX.displayHeight===XX.size.height||(XX.sentMismatchedFrame=!0),CX}onEncoderOutput(XX,RX,CX){const fX=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(XX,RX,{containerCodec:CX.candidate.containerCodec,codec:CX.candidate.config.codec,width:CX.size.width,height:CX.size.height,fps:CX.fps}),this.stats.workerBusyMs+=performance.now()-fX}noteBackingSize(XX){null!==this.backingSize&&hX(this.backingSize,XX)||(this.backingSize=XX,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(XX,RX){this.captureFps=XX,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>.3*this.active.fps?this.fpsRebuildDueMs??=RX+2e3:this.fpsRebuildDueMs=null}targetSize(){var XX;const RX=Math.floor(this.config.maxMacroblocks*this.quality.getLevel().areaScale);return function(XX,RX,CX){const fX=RX.width*RX.height<XX.width*XX.height?RX:XX;let aX=PX(Math.max(fX.width,64)),nX=PX(Math.max(fX.height,64));if(GX({width:aX,height:nX})>CX){const XX=aX,RX=nX;for(aX=PX(aX*Math.sqrt(16*CX*16/(aX*nX))),nX=PX(aX*RX/XX);GX({width:aX,height:nX})>CX;)aX-=2,nX=PX(aX*RX/XX)}return{width:aX,height:nX}}(this.cssSize,null!==(XX=this.backingSize)&&void 0!==XX?XX:this.cssSize,RX)}scheduleRebuildIfSizeChanged(){null===this.active||hX(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const XX=this.quality.getLevel(),RX=this.encodeFps(),CX=this.targetSize(),fX=function(XX){const RX={width:XX.width,height:XX.height,bitrate:XX.bitrate,framerate:XX.maxFps},CX=[],fX=[XX.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],aX=XX.preferQualityLatency?uX:TX;for(const nX of fX)for(const XX of bX)for(const fX of QX)for(const AX of aX)CX.push({config:{...RX,codec:XX,hardwareAcceleration:nX,bitrateMode:fX,latencyMode:AX,avc:{format:"avc"}},containerCodec:"avc"});return CX.push({config:{...RX,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),CX}({...CX,bitrate:Math.round(NX(this.config,CX,XX.areaScale)*RX/this.config.maxFps),maxFps:RX,...this.encoderPreference});let aX=null,nX=0;for(let LX=this.firstViableCandidate;LX<fX.length&&null===aX;LX++){const XX=await VideoEncoder.isConfigSupported(fX[LX].config).catch((XX=>(console.warn("VideoEncoder.isConfigSupported threw.",fX[LX].config,XX),null)));null!==XX&&void 0!==XX&&XX.supported&&(aX=fX[LX],nX=LX,this.firstViableCandidate=LX)}if(null===aX)return void this.markUnavailable(`No supported encoder config at ${CX.width}x${CX.height}`);const AX=new VideoEncoder({output:(XX,RX)=>{this.onEncoderOutput(XX,RX,oX)},error:XX=>{this.failEncoder(oX,XX.message)}}),oX={encoder:AX,candidates:fX,candidateIndex:nX,candidate:aX,size:CX,fps:RX,sentMismatchedFrame:!1};this.active=oX,this.refusedFrames=0,this.limiter.setMaxFps(this.levelMaxFps()),this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{AX.configure(aX.config)}catch(iX){return void this.failEncoder(oX,iX instanceof Error?iX.message:String(iX))}this.scheduleRebuildIfSizeChanged()}levelMaxFps(){return Math.max(8,Math.round(this.config.maxFps*this.quality.getLevel().fpsScale))}encodeFps(){return Math.max(1,Math.min(this.levelMaxFps(),Math.round(this.captureFps)))}failEncoder(XX,RX){console.error("Session replay encoder failed.",XX.candidate.config,RX),this.active===XX&&(this.active=null,"closed"!==XX.encoder.state&&XX.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(XX,RX,CX){var fX;let aX=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const nX=null===(fX=XX[RX])||void 0===fX?void 0:fX.config.hardwareAcceleration;if(!("prefer-hardware"===nX&&CX||"no-preference"!==nX&&aX))return RX+1;for(let AX=RX+1;AX<XX.length;AX++)if(XX[AX].config.hardwareAcceleration!==nX)return AX;return XX.length}(XX.candidates,XX.candidateIndex,XX.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${RX}`))}stopVideo(XX){if(this.unavailable)return;const RX=this.active;this.active=null,null!==RX&&"closed"!==RX.encoder.state&&RX.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(XX)}markUnavailable(XX){console.warn(`Session replay video stopped: ${XX}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:XX})}))}maybePostStats(XX){var RX,CX,fX,aX;const nX=XX-this.statsWindowStartMs;if(nX<5e3)return;const AX=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:nX,qualityLevel:this.quality.getLevelIndex(),codec:null!==(RX=null===AX||void 0===AX?void 0:AX.candidate.config.codec)&&void 0!==RX?RX:null,hardwareAcceleration:null!==(CX=null===AX||void 0===AX?void 0:AX.candidate.config.hardwareAcceleration)&&void 0!==CX?CX:null,encodeWidth:null!==(fX=null===AX||void 0===AX?void 0:AX.size.width)&&void 0!==fX?fX:0,encodeHeight:null!==(aX=null===AX||void 0===AX?void 0:AX.size.height)&&void 0!==aX?aX:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=XX}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Mn=null,Un=0;function Fn(XX){let RX=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(XX,{transfer:RX})}self.onmessage=XX=>{const RX=XX.data;switch(RX.type){case"init":Mn=new Vn(RX.videoConfig,RX.partPlan,RX.cssSize,Fn,RX.encoderPreference,RX.journalRecordingId&&LX.supported?{recordingId:RX.journalRecordingId,journal:new LX}:null);break;case"frame":if(null===Mn){console.warn("Session replay video worker got a frame before its pipeline started"),RX.image.close();break}!function(XX,RX,CX,fX,aX){if(RX instanceof VideoFrame)return void XX.handleFrame(RX,fX,aX);let nX;try{nX=new VideoFrame(RX,{timestamp:CX})}catch(AX){return 0===Un++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",AX),void(30===Un&&XX.stopVideo(`Bitmap frames keep failing: ${AX instanceof Error?AX.message:String(AX)}`))}finally{RX.close()}Un=0,XX.handleFrame(nX,fX,aX)}(Mn,RX.image,RX.timestampUs,RX.OR,RX.captureFps);break;case"resize":Mn.resize(RX.cssSize);break;case"health":Mn.updateHealth(RX.gameFps,RX.pingMs);break;case"hidden":Mn.setHidden(RX.hidden);break;case"flush":Mn.flushSegment();break;case"cut":Mn.cutAtNextFrame();break;case"gameJoined":Mn.gameJoined()}}})();', "Worker", void 0, CX.p + "sessionReplayVideo.worker.9d4ed713.worker.js")
    }

    function cR(XX) {
      return Math.max(2, 2 * Math.floor(XX / 2))
    }

    function dR(XX) {
      return Math.ceil(XX.width / 16) * Math.ceil(XX.height / 16)
    }
    class hR {
      constructor(XX) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / XX
      }
      setMaxFps(XX) {
        this.intervalMs = 1e3 / XX
      }
      shouldKeep(XX) {
        return !(XX < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = XX - this.nextDueMs > this.intervalMs ? XX + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class PR {
      constructor(XX, RX, CX) {
        this.budgetMsPerSecond = XX, this.minFps = RX, this.smoothedCostMs = CX
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.affordableFps() < this.minFps
      }
      record(XX) {
        const RX = this.paused ? .5 : .05;
        this.smoothedCostMs += (XX - this.smoothedCostMs) * RX
      }
      maxFps(XX) {
        return this.paused ? .1 : Math.min(XX, this.affordableFps())
      }
      affordableFps() {
        return this.budgetMsPerSecond / this.smoothedCostMs
      }
    }
    class GR {
      static isSupported() {
        const XX = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== XX && "requestFrame" in XX.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(XX, RX, CX) {
        this.onFrame = RX, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = XX.captureStream(0);
        const fX = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in fX ? fX : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(CX), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const XX of this.stream.getTracks()) XX.stop();
        this.video.srcObject = null
      }
    }
    class NR {
      constructor(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.worker = XX, this.grab = fX, this.onUnavailable = aX, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = CX.msPerSecond, this.frameCostFloorMs = CX.frameCostFloorMs, this.budget = new PR(this.budgetMsPerSecond, 5, this.frameCostFloorMs), this.wantedFps = RX, this.captureFps = this.budgetedFps(), this.frameLimiter = new hR(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(XX) {
        if (this.stop(), this.render = XX, "stream" === this.grab.path) {
          const RX = new GR(XX.canvas, (XX => {
            this.onStreamFrame(XX)
          }), (XX => {
            this.stream === RX && (this.stop(), this.onUnavailable(`the canvas capture stream didn't play: ${XX instanceof Error?XX.message:String(XX)}`))
          }));
          this.stream = RX
        }
      }
      stop() {
        var XX;
        this.render = null, this.pendingGrab = null, null === (XX = this.stream) || void 0 === XX || XX.close(), this.stream = null
      }
      setMaxFps(XX) {
        this.wantedFps = XX, this.applyFps()
      }
      onAfterRender() {
        const XX = performance.timeOrigin + performance.now(),
          RX = this.render;
        if (null === RX) return;
        const CX = performance.now();
        if (null !== this.pendingGrab) {
          if (CX - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(XX)) return;
        const fX = {
          startMs: CX,
          timestampUs: Math.round(1e3 * XX),
          OR: {
            width: RX.canvas.width,
            height: RX.canvas.height
          },
          syncMs: 0,
          paused: this.isPaused()
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, fX) : "bitmap" === this.grab.path ? this.grabBitmap(RX.canvas, fX) : this.grabVideoFrame(RX.canvas, fX)
      }
      requestStreamFrame(XX, RX) {
        this.pendingGrab = RX;
        try {
          XX.request()
        } catch (CX) {
          return this.pendingGrab = null, void this.grabFailed(CX)
        }
        RX.syncMs = performance.now() - RX.startMs
      }
      grabVideoFrame(XX, RX) {
        let CX;
        try {
          CX = new VideoFrame(XX, {
            timestamp: RX.timestampUs
          })
        } catch (fX) {
          return void this.grabFailed(fX)
        }
        this.deliver(CX, RX), this.recordCost(Math.max(2 * (performance.now() - RX.startMs), this.frameCostFloorMs))
      }
      grabBitmap(XX, RX) {
        const CX = this.grab.cssSize(),
          fX = function(XX, RX, CX) {
            const fX = RX.width * RX.height < XX.width * XX.height ? RX : XX;
            let aX = cR(Math.max(fX.width, 64)),
              nX = cR(Math.max(fX.height, 64));
            if (dR({
                width: aX,
                height: nX
              }) > CX) {
              const XX = aX,
                RX = nX;
              for (aX = cR(aX * Math.sqrt(16 * CX * 16 / (aX * nX))), nX = cR(aX * RX / XX); dR({
                  width: aX,
                  height: nX
                }) > CX;) aX -= 2, nX = cR(aX * RX / XX)
            }
            return {
              width: aX,
              height: nX
            }
          }(0 === CX.width ? RX.OR : CX, RX.OR, this.grab.maxMacroblocks);
        this.pendingGrab = RX, createImageBitmap(XX, {
          resizeWidth: fX.width,
          resizeHeight: fX.height,
          resizeQuality: "low"
        }).then((XX => {
          this.pendingGrab === RX ? (this.pendingGrab = null, this.deliverMeasured(XX, RX)) : XX.close()
        }), (XX => {
          this.pendingGrab === RX && (this.pendingGrab = null, this.grabFailed(XX))
        })), RX.syncMs = performance.now() - RX.startMs
      }
      onStreamFrame(XX) {
        const RX = this.pendingGrab;
        if (null === RX) return;
        this.pendingGrab = null;
        const CX = performance.now();
        let fX;
        try {
          fX = new VideoFrame(XX, {
            timestamp: RX.timestampUs
          })
        } catch (aX) {
          return void this.grabFailed(aX)
        }
        RX.syncMs += performance.now() - CX, this.deliverMeasured(fX, RX)
      }
      deliverMeasured(XX, RX) {
        const CX = performance.now();
        this.deliver(XX, RX), this.recordCost(Math.max(RX.syncMs + performance.now() - CX, this.frameCostFloorMs))
      }
      deliver(XX, RX) {
        const CX = {
          type: "frame",
          image: XX,
          timestampUs: RX.timestampUs,
          OR: RX.OR,
          captureFps: RX.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(CX, [XX])
        } catch (fX) {
          return XX.close(), void this.grabFailed(fX)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(XX) {
        this.budget.record(XX), this.applyFps()
      }
      grabFailed(XX) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", XX);
        !(XX instanceof DOMException && "InvalidStateError" === XX.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.onUnavailable(`canvas grabs keep failing: ${XX instanceof Error?XX.message:String(XX)}`))
      }
      applyFps() {
        const XX = this.budgetedFps();
        XX !== this.captureFps && (this.captureFps = XX, this.frameLimiter.setMaxFps(XX), this.isPaused() && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over a budget of ${this.budgetMsPerSecond} ms/s at 5 fps.`)))
      }
      isPaused() {
        return this.budgetMsPerSecond > 0 && this.budget.paused
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var eR = CX(1400);
    class bR {
      constructor(XX) {
        this.events = XX, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        const XX = (0, eR.M)().gameRender();
        if (null === XX || XX.canvas === this.canvas) return XX;
        const RX = null !== this.canvas;
        return this.canvas = XX.canvas, this.observe(XX.canvas), RX ? this.events.onCanvasSwapped(XX) : this.events.onFirstCanvas(XX), XX
      }
      stop() {
        var XX, RX;
        null === (XX = this.resizeObserver) || void 0 === XX || XX.disconnect(), null === (RX = this.listeners) || void 0 === RX || RX.abort()
      }
      observe(XX) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: RX
        } = this.listeners;
        XX.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: RX
        }), XX.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: RX
        });
        const CX = XX.getBoundingClientRect();
        this.size = {
          width: Math.round(CX.width),
          height: Math.round(CX.height)
        }, this.resizeObserver = new ResizeObserver((XX => {
          const RX = XX[XX.length - 1].contentRect,
            CX = {
              width: Math.round(RX.width),
              height: Math.round(RX.height)
            };
          0 !== CX.width && 0 !== CX.height && (this.size = CX, this.events.onResized(CX))
        })), this.resizeObserver.observe(XX)
      }
    }
    const QR = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      TR = 12e4;
    class uR extends Error {
      constructor(XX, RX) {
        super(RX), this.reason = XX
      }
    }
    class jR {
      constructor(XX, RX, CX, fX, aX) {
        this.access = XX, this.uploadToken = RX, this.transport = CX, this.callbacks = fX, this.options = aX, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(XX) {
        return this.segments.has(XX)
      }
      open(XX, RX) {
        this.segments.set(XX, {
          journalId: XX,
          sequence: RX,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(XX, RX) {
        const CX = this.segments.get(XX);
        if (void 0 !== CX) {
          CX.parts.push(RX), CX.bytes += RX.bytes.byteLength, !CX.cut && null === CX.totalParts && CX.bytes > this.options.maxHeldBytes / 2 && (CX.cut = !0, this.callbacks.cut());
          for (const XX of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(XX, "byteCap"), this.downUntilMs = this.options.nowMs() + TR
          }
          this.pump()
        }
      }
      close(XX, RX) {
        const CX = this.segments.get(XX);
        void 0 !== CX && (CX.totalParts = RX, this.pump())
      }
      forget(XX) {
        this.segments.delete(XX)
      }
      releaseAll() {
        for (const XX of this.segments.values()) XX.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: XX.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let XX = 0;
        for (const RX of this.segments.values()) XX += RX.bytes;
        return XX
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let RX = this.nextWork(); null !== RX; RX = this.nextWork()) try {
            await this.advance(RX)
          } catch (XX) {
            console.warn(`Session replay part joiner failed on video segment ${RX.sequence}; uploading it straight to storage.`, XX), XX instanceof uR || (this.downUntilMs = this.options.nowMs() + TR), this.handBack(RX, XX instanceof uR ? XX.reason : "unreachable")
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const XX of this.segments.values())
          if (XX.sentParts < XX.parts.length || XX.totalParts === XX.parts.length) return XX;
        return null
      }
      async advance(XX) {
        if (XX.sentParts < XX.parts.length) return this.expectHeld(await this.sendPart(XX, XX.parts[XX.sentParts])), void XX.sentParts++;
        for (let RX = 0; this.owns(XX.journalId); RX++) {
          const CX = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: XX.sequence,
            parts: XX.parts.length
          })));
          if (!this.owns(XX.journalId)) return;
          if ("stored" === CX.outcome && CX.stored.parts === XX.parts.length) return this.segments.delete(XX.journalId), void this.callbacks.stored(XX.journalId, XX.sequence, CX.stored);
          if ("missing" !== CX.outcome || RX >= 2) throw this.failure(CX);
          for (const RX of CX.parts) {
            if (!this.owns(XX.journalId)) return;
            const CX = XX.parts[RX];
            if (void 0 === CX) throw new uR("missing", `the joiner asked for part ${RX} of ${XX.parts.length}`);
            this.expectHeld(await this.sendPart(XX, CX))
          }
        }
      }
      sendPart(XX, RX) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: XX.sequence,
          index: RX.index,
          meta: {
            ...RX.meta,
            startMs: Math.round(RX.meta.startMs),
            endMs: Math.round(RX.meta.endMs)
          },
          completeUntilUs: RX.completeUntilUs
        }, RX.bytes)))
      }
      expectHeld(XX) {
        if ("buffered" !== XX.outcome) throw this.failure(XX)
      }
      failure(XX) {
        if ("refused" === XX.outcome) {
          this.refused = !0;
          for (const XX of [...this.segments.values()]) this.handBack(XX, "refused");
          return new uR("refused", `refused: ${XX.reason}`)
        }
        const RX = "stored" === XX.outcome ? "shortStored" : "missing" === XX.outcome ? "missing" : "closed";
        return new uR(RX, `answered ${XX.outcome}`)
      }
      async request(XX) {
        for (let CX = 1;; CX++) {
          try {
            return await XX()
          } catch (RX) {
            if (CX >= 3) throw RX
          }
          await this.options.wait(1e3 * 2 ** (CX - 1))
        }
      }
      handBack(XX, RX) {
        this.segments.delete(XX.journalId) && (this.stats.handBacks[RX]++, this.callbacks.handBack(XX.journalId, XX.sequence, XX.parts, XX.totalParts))
      }
    }
    const SR = lX.b;
    class zR {
      constructor(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = XX, this.uploadToken = RX, this.nextTelemetrySequence = CX, this.queuedDomAfter = fX, this.nowMs = aX, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(XX, RX, CX, fX, aX) {
        const nX = this.segment(XX, RX, CX, fX);
        if (void 0 === aX) return void this.request(nX, 0);
        const AX = aX.then((() => {
          this.stopped || this.segments.get(ZR(XX, RX)) !== nX || nX.requested || this.request(nX, 0), this.videoDue === AX && (this.videoDue = null)
        }));
        this.videoDue = AX
      }
      async takeDom(XX) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, XX);
        const RX = this.dom;
        if ((null === RX || void 0 === RX ? void 0 : RX.sequence) !== XX) return;
        this.dom = null;
        const CX = await RX.upload;
        return void 0 !== CX && WR(CX, this.nowMs()) ? CX.upload : void 0
      }
      async get(XX, RX, CX, fX, aX) {
        const nX = this.segment(XX, RX, CX, aX),
          AX = nX.requests.find((XX => fX >= XX.first && fX < XX.end));
        if (void 0 === this.valid(nX, fX) && void 0 !== AX) {
          const XX = await AX.answer.catch((() => null));
          if (null !== XX && "rejected" in XX) return XX
        }
        let oX = this.valid(nX, fX);
        if (void 0 === oX) {
          const XX = await this.request(nX, fX).answer;
          if ("rejected" in XX) return XX;
          oX = XX[0]
        }
        return oX
      }
      takeTelemetry(XX) {
        const RX = this.telemetry;
        if ((null === RX || void 0 === RX ? void 0 : RX.sequence) === XX) return this.telemetry = null, WR(RX.ii, this.nowMs()) ? RX.ii.target : void 0
      }
      peek(XX, RX, CX) {
        const fX = this.segments.get(ZR(XX, RX));
        return void 0 === fX ? void 0 : this.valid(fX, CX)
      }
      expire(XX, RX, CX) {
        const fX = this.segments.get(ZR(XX, RX)),
          aX = null === fX || void 0 === fX ? void 0 : fX.ii.get(CX);
        if (void 0 !== fX && void 0 !== aX)
          for (const [nX, AX] of fX.ii) AX.expiresAtMs <= aX.expiresAtMs && fX.ii.delete(nX)
      }
      stop() {
        this.stopped = !0
      }
      forget(XX, RX) {
        this.segments.delete(ZR(XX, RX))
      }
      segment(XX, RX, CX, fX) {
        const aX = ZR(XX, RX);
        let nX = this.segments.get(aX);
        return void 0 === nX && (nX = {
          kind: XX,
          sequence: RX,
          contentType: CX,
          slots: fX,
          ii: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(aX, nX)), nX
      }
      valid(XX, RX) {
        const CX = XX.ii.get(RX);
        return void 0 !== CX && WR(CX, this.nowMs()) ? CX.target : void 0
      }
      telemetryToAskFor() {
        const XX = this.nextTelemetrySequence(),
          RX = this.telemetry;
        return this.telemetryAsked === XX || null !== RX && RX.sequence === XX && WR(RX.ii, this.nowMs()) ? null : XX
      }
      domToAskFor() {
        var XX;
        const RX = this.queuedDomAfter(this.domTaken);
        return null === RX || RX.sequence === (null === (XX = this.dom) || void 0 === XX ? void 0 : XX.sequence) ? null : RX
      }
      request(XX, RX) {
        const CX = RX < XX.slots.count ? XX.slots.count : RX + 1,
          fX = this.nowMs();
        XX.requested = !0;
        const aX = "video" === XX.kind ? this.telemetryToAskFor() : null;
        null !== aX && (this.telemetryAsked = aX);
        const nX = "video" === XX.kind ? this.domToAskFor() : null,
          AX = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: XX.kind,
            sequence: XX.sequence,
            contentType: XX.contentType,
            parts: {
              first: RX,
              count: CX - RX,
              maxBytes: XX.slots.maxBytes
            },
            ...null === aX ? {} : {
              nextTelemetry: {
                sequence: aX,
                maxBytes: SR
              }
            },
            ...null === nX ? {} : {
              dom: nX
            }
          });
        if (null !== nX) {
          const XX = AX.then((XX => {
            if ("rejected" in XX || void 0 === XX.domUpload) return;
            const {
              expiresInSecs: RX,
              ...CX
            } = XX.domUpload;
            return {
              upload: CX,
              expiresAtMs: fX + 1e3 * RX
            }
          }), (() => {
            var XX;
            (null === (XX = this.dom) || void 0 === XX ? void 0 : XX.sequence) === nX.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: nX.sequence,
            upload: XX
          }
        }
        const oX = AX.then((CX => {
            var nX, AX;
            if ("rejected" in CX) return CX;
            const oX = fX + 1e3 * CX.expiresInSecs;
            CX.targets.forEach(((CX, fX) => {
              XX.ii.set(RX + fX, {
                target: CX,
                expiresAtMs: oX
              })
            }));
            return null !== aX && aX >= this.nextTelemetrySequence() && (null !== (nX = null === (AX = this.telemetry) || void 0 === AX ? void 0 : AX.sequence) && void 0 !== nX ? nX : -1) <= aX && void 0 !== CX.telemetryTarget && (this.telemetry = {
              sequence: aX,
              ii: {
                target: CX.telemetryTarget,
                expiresAtMs: oX
              }
            }), CX.targets
          })),
          iX = {
            first: RX,
            end: CX,
            answer: oX
          };
        XX.requests.push(iX);
        const LX = () => {
          XX.requests.splice(XX.requests.indexOf(iX), 1), null !== aX && this.telemetryAsked === aX && (this.telemetryAsked = null)
        };
        return oX.then(LX, LX), iX
      }
    }

    function WR(XX, RX) {
      return XX.expiresAtMs - 6e4 > RX
    }

    function ZR(XX, RX) {
      return `${XX}:${RX}`
    }
    const JR = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function pR(XX) {
      return new Promise((RX => {
        const CX = () => {
            clearTimeout(fX), window.removeEventListener("online", CX), RX()
          },
          fX = setTimeout(CX, XX);
        window.addEventListener("online", CX)
      }))
    }
    const BR = ["video", "dom"],
      VR = "video",
      MR = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      UR = "an earlier part of its segment was dropped",
      FR = new Set([403, 408, 409, 429]),
      xR = new Set(["RequestTimeout", "IncompleteBody"]);
    class yR {
      constructor(XX, RX, CX, fX) {
        this.transport = XX, this.uploadToken = RX, this.options = CX, this.callbacks = fX, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new zR(XX, RX, (() => {
          var XX;
          return null !== (XX = this.nextSequence.get("telemetry")) && void 0 !== XX ? XX : 0
        }), (XX => {
          const RX = this.queue.find((RX => "dom" === RX.kind && RX.sequence > XX));
          return void 0 === RX ? null : {
            sequence: RX.sequence,
            byteLength: RX.bytes.byteLength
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
        return this.queue.map((XX => {
          let {
            kind: RX,
            sequence: CX,
            meta: fX
          } = XX;
          return {
            kind: RX,
            sequence: CX,
            meta: fX
          }
        }))
      }
      openSegment(XX, RX, CX, fX) {
        const aX = this.takeSequence(XX);
        return this.prefetchTargets(XX, aX, RX, CX, fX), aX
      }
      prefetchTargets(XX, RX, CX, fX, aX) {
        this.stopped || this.targets.prefetch(XX, RX, CX, fX, aX)
      }
      peekTarget(XX, RX, CX) {
        return this.targets.peek(XX, RX, CX)
      }
      closeSegment(XX, RX) {
        this.targets.forget(XX, RX), XX === VR && this.brokenSegments.delete(RX)
      }
      enqueue(XX) {
        var RX, CX;
        const fX = null !== (RX = null === (CX = XX.part) || void 0 === CX ? void 0 : CX.sequence) && void 0 !== RX ? RX : null;
        if (this.stopped) return this.callbacks.onDropped(XX, "uploader stopped", fX), null;
        if (null !== fX && XX.kind === VR && this.brokenSegments.has(fX)) return this.callbacks.onDropped(XX, UR, fX), null;
        "still" === XX.kind && this.removeQueued(XX.kind);
        const aX = {
            ...XX,
            sequence: null !== fX && void 0 !== fX ? fX : this.takeSequence(XX.kind)
          },
          nX = this.queue.findIndex(((RX, CX) => (CX > 0 || !this.uploadInFlight) && MR[RX.kind] > MR[XX.kind]));
        return this.queue.splice(-1 === nX ? this.queue.length : nX, 0, aX), this.queuedBytes += XX.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(aX) ? aX.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const XX of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= XX.bytes.byteLength, this.callbacks.onDropped(XX, "uploader stopped", XX.sequence)
      }
      takeSequence(XX) {
        var RX;
        const CX = null !== (RX = this.nextSequence.get(XX)) && void 0 !== RX ? RX : 0;
        return this.nextSequence.set(XX, CX + 1), CX
      }
      removeQueued(XX) {
        for (let RX = this.queue.length - 1; RX >= (this.uploadInFlight ? 1 : 0); RX--)
          if (this.queue[RX].kind === XX) {
            const [XX] = this.queue.splice(RX, 1);
            this.queuedBytes -= XX.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const XX of BR)
          for (const RX of [!1, !0])
            for (let CX = this.uploadInFlight ? 1 : 0; CX < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const fX = this.queue[CX];
              if (fX.kind !== XX || !0 === fX.dropLast && !RX) {
                CX++;
                continue
              }
              const [aX] = this.queue.splice(CX, 1);
              this.queuedBytes -= aX.bytes.byteLength, this.callbacks.onDropped(aX, "backlog over cap", aX.sequence), this.segmentBroken(aX)
            }
      }
      segmentBroken(XX) {
        if (void 0 !== XX.part && XX.kind === VR) {
          this.brokenSegments.add(XX.sequence);
          for (let RX = this.queue.length - 1; RX >= (this.uploadInFlight ? 1 : 0); RX--) {
            const CX = this.queue[RX];
            CX.kind === VR && void 0 !== CX.part && CX.sequence === XX.sequence && (this.queue.splice(RX, 1), this.queuedBytes -= CX.bytes.byteLength, this.callbacks.onDropped(CX, UR, CX.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const XX = this.queue[0];
            this.uploadInFlight = !0;
            const RX = await this.upload(XX);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= XX.bytes.byteLength, "uploaded" !== RX.type ? (this.callbacks.onDropped(XX, RX.reason, XX.sequence), this.segmentBroken(XX), "refused" !== RX.type || this.stopped || "telemetry" !== XX.kind || (console.warn(`Session replay uploads refused (${RX.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(RX.reason))) : this.callbacks.onUploaded(XX, XX.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(XX) {
        let RX = null,
          CX = 0;
        for (let aX = 1;; aX++) {
          try {
            if (null === RX) {
              const CX = await this.requestTarget(XX);
              if ("rejected" in CX) {
                if (!CX.retryable) return {
                  type: "refused",
                  reason: CX.reason
                };
                throw new Error(`rejected for now: ${CX.reason}`)
              }
              RX = CX
            }
            try {
              "put" === RX.type ? await this.transport.put(RX.url, XX.bytes, XX.contentType, RX.ifNoneMatch) : await this.transport.post(RX.target, XX.bytes, XX.contentType)
            } catch (fX) {
              if (fX instanceof DX.e && null !== fX.status && fX.status < 500 && !FR.has(fX.status) && (null === fX.storageCode || !xR.has(fX.storageCode))) return console.warn(`Session replay ${XX.kind} segment ${XX.sequence} refused by storage:`, fX), {
                type: "dropped",
                reason: fX.message
              };
              throw fX
            }
            return {
              type: "uploaded"
            }
          } catch (fX) {
            const aX = fX instanceof Error ? fX.message : String(fX),
              nX = void 0 === XX.part ? "" : ` part ${XX.part.index}`;
            if (console.warn(`Session replay ${XX.kind} segment ${XX.sequence}${nX} upload failed:`, fX), fX instanceof DX.e && (403 === fX.status && (RX = null, void 0 !== XX.part && this.targets.expire(XX.kind, XX.sequence, XX.part.index)), ++CX >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: aX
            }
          }
          const nX = Math.min(3e4, this.options.baseBackoffMs * 2 ** (aX - 1));
          if (await this.options.wait(nX * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(XX) {
        const {
          part: RX
        } = XX;
        if (void 0 !== RX) {
          const CX = await this.targets.get(XX.kind, XX.sequence, XX.contentType, RX.index, RX.slots);
          return "rejected" in CX ? CX : {
            type: "post",
            target: CX
          }
        }
        const CX = "dom" === XX.kind ? await this.targets.takeDom(XX.sequence) : void 0;
        if (void 0 !== CX) return {
          type: "put",
          url: CX.uploadUrl,
          ifNoneMatch: CX.ifNoneMatch
        };
        const fX = "telemetry" === XX.kind && XX.bytes.byteLength <= SR ? this.targets.takeTelemetry(XX.sequence) : void 0;
        if (void 0 !== fX) return {
          type: "post",
          target: fX
        };
        const aX = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: XX.kind,
          sequence: XX.sequence,
          contentType: XX.contentType,
          byteLength: XX.bytes.byteLength
        });
        return "rejected" in aX ? aX : {
          type: "put",
          url: aX.uploadUrl,
          ifNoneMatch: aX.ifNoneMatch
        }
      }
    }
    class kR {
      constructor(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = XX, this.slots = RX, this.manifest = CX, this.journal = fX, this.cut = aX, this.joiner = nX, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(XX, RX) {
        switch (XX.type) {
          case "videoSegmentOpened": {
            var CX, fX;
            if (null !== (CX = this.joiner) && void 0 !== CX && CX.accepting) {
              var aX;
              const RX = this.uploader.takeSequence("video");
              this.joiner.open(XX.journalId, RX), this.openJournalId = XX.journalId, null === (aX = this.journal) || void 0 === aX || aX.videoQueued(XX.journalId, RX);
              break
            }
            const nX = this.uploader.openSegment("video", "video/mp4", this.slots, RX);
            this.segments.set(XX.journalId, {
              sequence: nX,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = XX.journalId, null === (fX = this.journal) || void 0 === fX || fX.videoQueued(XX.journalId, nX);
            break
          }
          case "videoPart": {
            var nX;
            if (null !== (nX = this.joiner) && void 0 !== nX && nX.owns(XX.journalId)) {
              const {
                index: RX,
                bytes: CX,
                meta: fX,
                completeUntilUs: aX,
                completeUntilIndex: nX
              } = XX;
              this.joiner.addPart(XX.journalId, {
                index: RX,
                bytes: CX,
                meta: fX,
                completeUntilUs: aX,
                completeUntilIndex: nX
              });
              break
            }
            const RX = this.segments.get(XX.journalId);
            void 0 !== RX && this.enqueuePart(XX.journalId, RX.sequence, XX);
            break
          }
          case "videoSegmentClosed": {
            var AX;
            if (null !== (AX = this.joiner) && void 0 !== AX && AX.owns(XX.journalId)) {
              var oX;
              if (this.openJournalId === XX.journalId && (this.openJournalId = null), XX.parts > 0) this.joiner.close(XX.journalId, XX.parts);
              else this.joiner.forget(XX.journalId), null === (oX = this.journal) || void 0 === oX || oX.videoSettled(XX.journalId);
              break
            }
            const RX = this.segments.get(XX.journalId);
            if (void 0 === RX) break;
            RX.totalParts = XX.parts, this.openJournalId === XX.journalId && (this.openJournalId = null), this.maybeDone(XX.journalId, RX);
            break
          }
        }
      }
      joinedStored(XX, RX, CX) {
        this.manifest.setVideoSegment(RX, CX.meta, null), this.storedWhole.set(RX, XX)
      }
      joinedHandedBack(XX, RX, CX, fX) {
        const aX = {
          sequence: RX,
          settledParts: 0,
          totalParts: fX,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(XX, aX), this.uploader.prefetchTargets("video", RX, "video/mp4", this.slots);
        for (const nX of CX) this.enqueuePart(XX, RX, nX)
      }
      enqueuePart(XX, RX, CX) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: CX.bytes,
          meta: {
            type: "video",
            meta: CX.meta,
            journalId: XX,
            index: CX.index,
            completeUntilUs: CX.completeUntilUs,
            completeUntilIndex: CX.completeUntilIndex
          },
          part: {
            sequence: RX,
            index: CX.index,
            slots: this.slots
          }
        })
      }
      landed(XX, RX) {
        if (null !== XX.completeUntilUs && XX.meta.endMs > XX.meta.startMs) {
          var CX, fX;
          const aX = this.segments.get(XX.journalId);
          void 0 !== aX && (aX.landedParts = XX.index + 1), this.manifest.setVideoSegment(RX, XX.meta, XX.index + 1), null === (CX = this.journal) || void 0 === CX || CX.videoPartLanded(XX.journalId, {
            partsLanded: XX.index + 1,
            completeUntilUs: XX.completeUntilUs,
            meta: XX.meta
          }, null !== (fX = XX.completeUntilIndex) && void 0 !== fX ? fX : 0)
        }
        this.settled(XX)
      }
      dropped(XX) {
        this.settled(XX), XX.journalId === this.openJournalId && XX.journalId !== this.cutJournalId && (this.cutJournalId = XX.journalId, this.cut())
      }
      listed(XX, RX) {
        if (null !== RX)
          for (const [fX, aX] of this.segments) aX.sequence === XX && (aX.listedParts = Math.max(aX.listedParts, RX), this.maybeDone(fX, aX));
        else {
          const RX = this.storedWhole.get(XX);
          var CX;
          void 0 !== RX && (this.storedWhole.delete(XX), null === (CX = this.journal) || void 0 === CX || CX.videoSettled(RX))
        }
      }
      settled(XX) {
        const RX = this.segments.get(XX.journalId);
        void 0 !== RX && (RX.settledParts++, this.maybeDone(XX.journalId, RX))
      }
      maybeDone(XX, RX) {
        if (null === RX.totalParts || RX.settledParts < RX.totalParts) return;
        const CX = RX.listedParts >= RX.landedParts;
        var fX, aX;
        RX.uploaded || (RX.uploaded = !0, this.uploader.closeSegment("video", RX.sequence), CX || null === (fX = this.journal) || void 0 === fX || fX.videoUploaded(XX));
        CX && (this.segments.delete(XX), null === (aX = this.journal) || void 0 === aX || aX.videoSettled(XX))
      }
    }
    var mR = CX(4114),
      vR = CX(5384);
    class KR {
      constructor(XX, RX) {
        this.deps = XX, this.videoStatus = RX, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new bR({
          onFirstCanvas: XX => {
            this.attachToCanvas(XX)
          },
          onCanvasSwapped: XX => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && (this.capture.start(XX), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: XX => {
            this.postToWorker({
              type: "resize",
              cssSize: XX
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
      attachToCanvas(XX) {
        if (null !== this.deps.videoConfig && "recorded" === this.videoStatus) try {
          this.startVideo(XX, this.deps.videoConfig)
        } catch (RX) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", RX), this.videoUnavailable(`video couldn't start: ${RX instanceof Error?RX.message:String(RX)}`)
        }
      }
      startVideo(XX, RX) {
        var CX, fX, aX;
        const nX = new LR,
          AX = (0, CR.p)(RX),
          oX = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          iX = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => LX), oX),
          LX = new kR(this.deps.uploader, AX, this.deps.manifest, this.deps.journal, oX, iX);
        nX.onmessage = XX => {
          this.onWorkerMessage(XX.data, LX)
        }, nX.onerror = XX => {
          console.error("Session replay video worker error.", XX.message), this.worker === nX && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${XX.message||"it didn't load"}`))
        }, this.worker = nX, this.uploads = LX, this.joiner = iX, this.deps.debug.joiner = null !== (CX = null === iX || void 0 === iX ? void 0 : iX.stats) && void 0 !== CX ? CX : null, this.videoStarted = !0, this.deps.stills.start();
        const cX = (0, VX.getOperatingSystem)(),
          dX = (0, BX.c)();
        this.postToWorker({
          type: "init",
          videoConfig: RX,
          partPlan: {
            ...AX,
            partDurationMs: RX.partDurationMs,
            keyframeIntervalMs: RX.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: RX.softwareEncoderPlatforms.includes(cX),
            preferQualityLatency: "ios" === cX
          },
          journalRecordingId: null !== (fX = null === (aX = this.deps.journal) || void 0 === aX ? void 0 : aX.recordingId) && void 0 !== fX ? fX : null
        });
        const hX = function(XX, RX, CX, fX) {
          const aX = fX && XX.streamGrabEngines.includes(CX) ? "stream" : XX.videoFrameGrabPlatforms.includes(RX) ? "videoFrame" : "bitmap";
          return {
            path: aX,
            frameCostFloorMs: Math.max(XX.captureFrameCostFloorMs, "stream" === aX ? 2.5 : 0, "ios" === RX ? 3.5 : 0)
          }
        }(RX, cX, dX, GR.isSupported() && !XX.renderer.endsWith("webgpu"));
        this.capture = new NR(nX, RX.maxFps, {
          msPerSecond: RX.captureBudgetMsPerSecond,
          frameCostFloorMs: hX.frameCostFloorMs
        }, {
          path: hX.path,
          maxMacroblocks: RX.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, (XX => {
          this.endVideo(), this.videoStopped("stopped_error", XX)
        })), this.capture.start(XX)
      }
      createJoiner(XX, RX, CX) {
        return new jR(XX, this.deps.recording.uploadToken, new wX(XX.url), {
          stored: (XX, CX, fX) => {
            RX().joinedStored(XX, CX, fX), this.deps.pageExit.segmentLanded()
          },
          handBack: (XX, CX, fX, aX) => {
            RX().joinedHandedBack(XX, CX, fX, aX)
          },
          cut: CX
        }, {
          wait: pR,
          nowMs: Date.now,
          maxHeldBytes: QR[this.deps.platformType]
        })
      }
      onWorkerMessage(XX, RX) {
        var CX, fX, aX, nX;
        switch (XX.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            RX.onWorkerMessage(XX, "videoSegmentOpened" === XX.type ? null === (CX = this.deps.dom()) || void 0 === CX ? void 0 : CX.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(XX, document.hidden);
            break;
          case "stats":
            aX = this.deps.debug, nX = XX.stats, aX.workerStats.push(nX), aX.workerStats.length > 120 && aX.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(XX.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = XX.level, null === (fX = this.capture) || void 0 === fX || fX.setMaxFps(XX.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, OX.c)(),
              level: XX.level,
              maxFps: XX.maxFps,
              reason: XX.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${XX.level} (${XX.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(XX.reason)
        }
      }
      videoUnavailable(XX) {
        var RX, CX;
        null === (RX = this.capture) || void 0 === RX || RX.stop(), this.capture = null, null === (CX = this.worker) || void 0 === CX || CX.terminate(), this.worker = null, this.videoStopped("stopped_error", XX)
      }
      videoStopped(XX, RX) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = RX, "stopped_error" === XX && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(XX, RX))
      }
      setVideoStatus(XX, RX) {
        this.videoStatus = XX, (0, mR.g)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, vR.f)(XX, RX)
      }
      maybeLogStats(XX) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const RX = Math.round(1e3 * XX.encodedFrames / XX.windowMs);
        console.warn(`Session replay stats: ${RX} fps encoded, ${XX.encodeWidth}x${XX.encodeHeight} ${XX.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var XX;
        null === (XX = this.capture) || void 0 === XX || XX.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const RX = this.worker;
        this.worker = null, setTimeout((() => {
          null === RX || void 0 === RX || RX.terminate()
        }), 15e3)
      }
      postToWorker(XX) {
        var RX;
        null === (RX = this.worker) || void 0 === RX || RX.postMessage(XX)
      }
    }
    const qR = 3 * lX.b / 4,
      lR = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var YR = CX(41472);
    const DR = {
        count: 1,
        maxBytes: CR.j
      },
      IR = "image/jpeg";
    class wR {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lX.d;
        this.uploader = XX, this.manifest = RX, this.relay = CX, this.keepalive = fX, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(XX, RX) {
        let {
          bytes: CX,
          small: fX,
          atMs: aX
        } = XX;
        const nX = CX.byteLength <= DR.maxBytes ? CX : fX;
        null !== nX && (this.latest = {
          bytes: nX,
          small: fX,
          atMs: aX
        }, RX && this.upload())
      }
      upload() {
        var XX, RX;
        const CX = this.latest;
        if (this.stopped || null === CX || CX.atMs <= (null !== (XX = null === (RX = this.queued) || void 0 === RX ? void 0 : RX.atMs) && void 0 !== XX ? XX : -1 / 0)) return;
        const fX = this.takeSequence();
        this.queued = {
          atMs: CX.atMs,
          sequence: fX
        }, this.uploader.enqueue({
          kind: "still",
          contentType: IR,
          bytes: CX.bytes,
          meta: {
            type: "still",
            atMs: CX.atMs,
            sequence: fX
          },
          part: {
            sequence: fX,
            index: 0,
            slots: DR
          }
        })
      }
      landed(XX) {
        this.manifest.setStill(XX.atMs, XX.sequence), this.uploader.closeSegment("still", XX.sequence)
      }
      dropped(XX) {
        this.uploader.closeSegment("still", XX.sequence)
      }
      beacon() {
        var XX, RX, CX, fX;
        const aX = this.latest;
        if (this.stopped || null === aX || aX.atMs <= (null !== (XX = null === (RX = this.manifest.contents.still) || void 0 === RX ? void 0 : RX.atMs) && void 0 !== XX ? XX : -1 / 0)) return;
        const nX = (null === (CX = this.queued) || void 0 === CX ? void 0 : CX.atMs) === aX.atMs ? this.queued : null;
        if (null !== nX && this.keepalive.isInFlight(IR)) return void this.manifest.setStill(aX.atMs, nX.sequence);
        const AX = null !== (fX = null === nX || void 0 === nX ? void 0 : nX.sequence) && void 0 !== fX ? fX : this.nextSequence,
          oX = this.uploader.peekTarget("still", AX, 0);
        if (void 0 !== oX)
          for (const iX of [aX.bytes, aX.small])
            if (null !== iX && this.sendBeacon(oX, iX)) return null === nX && this.takeSequence(), void this.manifest.setStill(aX.atMs, AX)
      }
      sendBeacon(XX, RX) {
        var CX, fX;
        const aX = null !== (CX = null === (fX = this.relay) || void 0 === fX ? void 0 : fX.beacon({
          method: "POST",
          url: XX.url,
          fields: XX.fields
        }, RX, IR, this.keepalive)) && void 0 !== CX ? CX : null;
        if (null !== aX) return aX;
        const {
          form: nX,
          byteLength: AX
        } = (0, YR.e)(XX, RX, IR);
        return this.keepalive.sendUploadBeacon(XX.url, nX, AX)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const XX = this.nextSequence++;
        return this.prefetchNext(), XX
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, IR, DR)
      }
    }
    var HR = CX(5391),
      sR = CX(41475),
      OR = CX(41482),
      gR = CX(41485),
      ER = CX(7454),
      tR = CX(7463);

    function rR(XX) {
      return 50 * Math.floor(XX / 50)
    }
    class XC {
      constructor() {
        this.writer = new ER.c((0, OX.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.carriedBytes = 0
      }
      attach(XX, RX) {
        null !== XX && (this.setActionBits(XX.getActionBits(), (0, OX.c)()), this.unsubscribers.push(XX.onKey(((XX, RX, CX, fX, aX, nX) => {
          const AX = (0, tR.g)(XX);
          aX ? this.writer.writeKey(rR(nX), AX, RX, CX, fX) : 0 !== AX && null === (0, tR.k)(XX) && this.writer.writeKey(rR(nX), 0, RX, CX, fX)
        })), XX.onActions(((XX, RX) => {
          this.setActionBits(XX, RX)
        })), XX.onPointerLock(((XX, RX) => {
          this.writer.writeEvent(RX, XX ? "pointerLocked" : "pointerUnlocked")
        })))), this.unsubscribers.push((0, eR.B)((() => {
          const XX = (0, eR.g)();
          this.writer.writeFrame((0, OX.c)() - XX, XX), this.framesSinceFpsSample++, RX()
        })))
      }
      writeState(XX, RX) {
        this.writer.writeState((0, OX.c)(), {
          backingWidth: XX.canvas.width,
          backingHeight: XX.canvas.height,
          cssWidth: XX.cssWidth,
          cssHeight: XX.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: XX.renderer,
          pingMs: XX.pingMs,
          hidden: RX,
          qualityLevel: XX.qualityLevel
        })
      }
      writeEvent(XX) {
        this.writer.writeEvent((0, OX.c)(), XX)
      }
      sampleFps() {
        const XX = performance.now(),
          RX = XX - this.lastFpsSampleMs,
          CX = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = XX, this.framesSinceFpsSample = 0, 0 === CX || RX <= 0 ? null : 1e3 * CX / RX
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const XX = this.writer.chunkStartMs,
          RX = (0, OX.c)(),
          CX = this.writer.takeChunk(RX);
        return this.carriedBytes = 0, 0 !== this.actionBits && (this.writer.writeActions(RX, this.actionBits), this.carriedBytes = this.writer.recordBytes), {
          bytes: CX,
          startMs: XX,
          endMs: RX
        }
      }
      stop() {
        for (const XX of this.unsubscribers) XX();
        this.unsubscribers = []
      }
      setActionBits(XX, RX) {
        XX !== this.actionBits && (this.actionBits = XX, this.writer.writeActions(rR(RX), XX))
      }
    }
    var RC = CX(5400),
      CC = CX(41488);
    class fC {
      constructor(XX, RX) {
        var CX;
        this.recording = XX, this.telemetry = new XC, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const fX = RX.dryRun ? null : null !== (CX = XX.partJoiner) && void 0 !== CX ? CX : null,
          aX = null === fX ? null : (0, YX.k)(HX(fX)),
          AX = RX.dryRun ? new YR.b : new YR.d((0, pX.e)().segmentUploadUrl, {
            relay: aX
          });
        var iX, LX;
        this.videoConfig = RX.dryRun ? function(XX) {
          var RX, CX, fX, aX;
          const AX = nX[XX],
            oX = UX.k.getItem("replaySkipLowMemory"),
            iX = "boolean" === typeof oX ? oX : null;
          return {
            ...AX,
            maxFps: null !== (RX = yX("replayMaxFps")) && void 0 !== RX ? RX : AX.maxFps,
            maxMacroblocks: null !== (CX = yX("replayMaxMacroblocks")) && void 0 !== CX ? CX : AX.maxMacroblocks,
            captureBudgetMsPerSecond: null !== (fX = yX("replayCaptureBudgetMs")) && void 0 !== fX ? fX : AX.captureBudgetMsPerSecond,
            captureFrameCostFloorMs: null !== (aX = yX("replayCaptureCostFloorMs")) && void 0 !== aX ? aX : AX.captureFrameCostFloorMs,
            softwareEncoderPlatforms: kX("replayEncoder", "software", "hardware", AX.softwareEncoderPlatforms),
            videoFrameGrabPlatforms: kX("replayGrab", "videoFrame", "bitmap", AX.videoFrameGrabPlatforms),
            streamGrabEngines: mX(AX.streamGrabEngines),
            skipLowMemoryDevices: null !== iX && void 0 !== iX ? iX : AX.skipLowMemoryDevices
          }
        }(RX.platformType) : XX.videoConfig && (iX = XX.videoConfig, LX = RX.platformType, {
          ...nX[LX],
          ...iX
        });
        const cX = (0, RC.d)(this.videoConfig);
        (0, mR.g)("recorded" === cX ? "video" : "dom_only", XX), this.manifest = new XR(XX.recordingId, XX.uploadToken, !RX.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: XX.expiresAtMs - 6e4,
          onSend: XX => {
            var RX;
            null === (RX = this.journal) || void 0 === RX || RX.manifestSent(XX)
          },
          onListed: XX => {
            let {
              list: RX,
              value: CX
            } = XX;
            var fX, aX;
            if ("videoSegments" === RX) null === (fX = this.video.uploads) || void 0 === fX || fX.listed(CX.sequence, null !== (aX = CX.parts) && void 0 !== aX ? aX : null);
            else if ("telemetrySegments" === RX) {
              var nX;
              null === (nX = this.journal) || void 0 === nX || nX.telemetrySettled(CX.sequence)
            } else {
              var AX;
              null === (AX = this.journal) || void 0 === AX || AX.domSettled(CX.sequence)
            }
          }
        }), !RX.dryRun && gR.d.supported && (this.journal = new nR(new gR.d, XX, this.manifest.contents, (0, pX.e)())), this.debug = function() {
          const XX = {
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
          return window.sessionReplayDebug = XX, XX
        }(), this.uploader = new yR(AX, XX.uploadToken, {
          ...JR,
          maxBacklogBytes: lR[RX.platformType],
          wait: pR
        }, {
          onUploaded: (XX, RX) => {
            var CX;
            this.debug.uploadedBytesByKind[XX.kind] = (null !== (CX = this.debug.uploadedBytesByKind[XX.kind]) && void 0 !== CX ? CX : 0) + XX.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(XX.meta, RX, XX.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (XX, RX, CX) => {
            var fX;
            if (console.warn(`Session replay dropped a ${XX.kind} segment: ${RX}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === XX.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (fX = this.video.uploads) || void 0 === fX || fX.dropped(XX.meta);
            else if ("still" === XX.meta.type) this.stills.dropped(XX.meta);
            else if ("telemetry" === XX.meta.type && null !== CX) {
              var aX;
              null === (aX = this.journal) || void 0 === aX || aX.telemetrySettled(CX)
            } else if ("dom" === XX.meta.type && null !== CX) {
              var nX;
              null === (nX = this.journal) || void 0 === nX || nX.domSettled(CX)
            }
          },
          onStopped: XX => {
            this.stop(`uploads refused: ${XX}`)
          }
        }), this.stills = new wR(this.uploader, this.manifest, aX), this.pageExit = new AR({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var XX, RX;
            null === (XX = this.dom) || void 0 === XX || XX.cut(), null === (RX = this.dom) || void 0 === RX || RX.cutAfterNextBatch()
          },
          postToWorker: XX => {
            this.video.postToWorker(XX)
          },
          writeEvent: XX => {
            this.telemetry.writeEvent(XX)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var XX;
            null === (XX = this.video.joiner) || void 0 === XX || XX.releaseAll()
          }
        }), this.video = new KR({
          recording: XX,
          videoConfig: this.videoConfig,
          joinerAccess: fX,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: RX.dryRun ? {
            logStats: !0 === UX.k.getItem("replayLogStats")
          } : xX,
          platformType: RX.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, cX);
        const dX = RX.dryRun ? function() {
          var XX;
          const RX = null !== (XX = (0, FX.g)() ? MX.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== XX ? XX : UX.k.getItem("replayPostHogHost");
          return "string" === typeof RX && RX.length > 0 ? {
            apiHost: RX,
            projectApiKey: "dry-run"
          } : null
        }() : XX.posthog;
        if (this.ownFpsMonitor = null === dX ? new CC.e({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, oX.j.subscribe("sessionReplayLowFps", (XX => {
            let {
              low: RX
            } = XX;
            this.isStopped || this.onLowFps(RX)
          })), oX.j.subscribe("sessionReplayStayProgress", (XX => {
            !this.isStopped && this.manifest.updateCurrentStay(XX) && this.manifest.sendSoon()
          })), oX.j.subscribe("sessionReplayGameQuit", (XX => {
            let {
              reasons: RX,
              gameName: CX
            } = XX;
            RX.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(CX) && this.pageExit.sendManifest()
          })), null !== RX.currentGame && (this.listStay(RX.currentGame), oX.j.ed("sessionReplayStayOpened", RX.currentGame.gameNameWithVariation)), this.start(XX.expiresAtMs), this.dom = null, null !== dX) {
          const CX = new ZX(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: XX => this.isStopped || this.pageExit.isHiding || document.hidden && !XX
          }, this.journal, new JX.b);
          this.dom = CX, (0, vR.e)({
            recording: XX,
            posthog: dX,
            videoStatus: this.video.videoStatus,
            dryRun: RX.dryRun,
            onDomBatch: XX => {
              CX.add(XX)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var XX, RX;
        return null !== (XX = null === (RX = this.videoConfig) || void 0 === RX ? void 0 : RX.manifestIntervalMs) && void 0 !== XX ? XX : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(XX) {
        const {
          lobbyName: RX,
          ...CX
        } = XX;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === RX ? CX : {
          ...CX,
          lobbyName: RX
        })
      }
      gameJoined(XX) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(XX), oX.j.ed("sessionReplayStayOpened", XX.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(XX, RX) {
        this.isStopped || (this.manifest.addCreatorGrant(XX, RX), this.manifest.send())
      }
      onLowFps(XX) {
        this.lowFpsOpen = XX, XX && this.manifest.flagCurrentGame("lowFps")
      }
      start(XX) {
        const RX = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var XX;
          this.flushTelemetry(), null === (XX = this.dom) || void 0 === XX || XX.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, XX - Date.now() - 6e4))), this.pageExit.listen(RX), this.telemetry.attach((0, OR.c)(), (() => {
          var XX;
          null === (XX = this.video.capture) || void 0 === XX || XX.onAfterRender()
        }));
        for (const CX of ["error", "unhandledrejection"]) window.addEventListener(CX, (XX => {
          (0, sR.e)(XX) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: RX
        });
        (0, RC.g)((() => {
          this.video.onCellular()
        }), RX), null !== this.journal && (0, HR.c)(RX)
      }
      stop(XX) {
        var RX, CX;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${XX}`), this.debug.stoppedReason = XX, this.lifetime.abort();
          for (const XX of this.timers) clearTimeout(XX);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, vR.j)(), this.telemetry.stop(), this.flushTelemetry(), null === (RX = this.dom) || void 0 === RX || RX.cut(), null === (CX = this.dom) || void 0 === CX || CX.close(), this.video.endVideo(), this.manifest.send(), (0, mR.g)("events_only", this.recording)
        }
      }
      onStateTick() {
        var XX;
        const RX = this.video.canvasWatch.check();
        if (null === RX) return;
        const {
          cssSize: CX
        } = this.video.canvasWatch, fX = AX.d.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: RX.canvas,
          cssWidth: CX.width,
          cssHeight: CX.height,
          renderer: RX.renderer,
          pingMs: fX,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= qR && this.flushTelemetry();
        const aX = this.telemetry.sampleFps(),
          nX = document.hidden ? null : aX;
        if (null === (XX = this.ownFpsMonitor) || void 0 === XX || XX.addSample(nX, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: nX,
            pingMs: fX
          }), null !== this.video.capture) {
          const {
            averageMs: XX,
            fps: RX,
            grabPath: CX
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: XX,
            budgetFps: RX,
            grabPath: CX
          }
        }
      }
      onSegmentUploaded(XX, RX, CX) {
        var fX;
        if ("video" === XX.type) null === (fX = this.video.uploads) || void 0 === fX || fX.landed(XX, RX);
        else if ("still" === XX.type) this.stills.landed(XX);
        else if ("dom" === XX.type) {
          var aX;
          null === (aX = this.journal) || void 0 === aX || aX.domLanded(RX, XX.chunk), this.manifest.addDomSegment({
            sequence: RX,
            ...XX.chunk
          })
        } else {
          var nX;
          null === (nX = this.journal) || void 0 === nX || nX.telemetryLanded(RX, CX, XX.startMs, XX.endMs), this.manifest.addTelemetrySegment(RX, XX.startMs, XX.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: XX,
          startMs: RX,
          endMs: CX
        } = this.telemetry.takeChunk(), fX = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: XX,
          meta: {
            type: "telemetry",
            startMs: RX,
            endMs: CX
          }
        });
        var aX;
        null !== fX && (null === (aX = this.journal) || void 0 === aX || aX.telemetryQueued(fX, XX, RX, CX));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  7454: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => JX,
      d: () => pX
    });
    var fX = CX(7463);
    const aX = 827609666,
      nX = 2,
      AX = 1,
      oX = 13,
      iX = 1,
      LX = 2,
      cX = 3,
      dX = 4,
      hX = 5,
      PX = 7,
      GX = 19,
      NX = 6,
      eX = 7,
      bX = 7,
      QX = 1,
      TX = 2,
      uX = 4,
      jX = 65535,
      SX = 10,
      zX = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      WX = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function ZX(XX) {
      return Math.max(0, Math.min(jX, Math.round(XX)))
    }
    class JX {
      constructor(XX) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(XX)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - oX
      }
      writeFrame(XX, RX) {
        this.reserve(PX);
        const CX = this.view,
          fX = this.length;
        CX.setUint8(fX, iX), CX.setUint32(fX + 1, this.timeUnits(XX), !0), CX.setUint16(fX + 5, ZX(100 * RX), !0), this.length += PX
      }
      writeState(XX, RX) {
        this.reserve(GX);
        const CX = this.view,
          fX = this.length;
        CX.setUint8(fX, LX), CX.setUint32(fX + 1, this.timeUnits(XX), !0), CX.setUint16(fX + 5, ZX(RX.backingWidth), !0), CX.setUint16(fX + 7, ZX(RX.backingHeight), !0), CX.setUint16(fX + 9, ZX(RX.cssWidth), !0), CX.setUint16(fX + 11, ZX(RX.cssHeight), !0), CX.setUint16(fX + 13, ZX(100 * RX.devicePixelRatio), !0), CX.setUint8(fX + 15, zX.indexOf(RX.renderer)), CX.setUint16(fX + 16, null === RX.pingMs ? jX : ZX(Math.min(RX.pingMs, jX - 1)), !0), CX.setUint8(fX + 18, (RX.hidden ? 1 : 0) | (7 & RX.qualityLevel) << 1), this.length += GX
      }
      writeEvent(XX, RX) {
        this.reserve(NX);
        const CX = this.length;
        this.view.setUint8(CX, cX), this.view.setUint32(CX + 1, this.timeUnits(XX), !0), this.view.setUint8(CX + 5, WX.indexOf(RX)), this.length += NX
      }
      writeActions(XX, RX) {
        this.reserve(eX);
        const CX = this.length;
        this.view.setUint8(CX, dX), this.view.setUint32(CX + 1, this.timeUnits(XX), !0), this.view.setUint16(CX + 5, RX, !0), this.length += eX
      }
      writeKey(XX, RX, CX, fX, aX) {
        this.reserve(bX);
        const nX = this.length;
        this.view.setUint8(nX, hX), this.view.setUint32(nX + 1, this.timeUnits(XX), !0), this.view.setUint8(nX + 5, RX), this.view.setUint8(nX + 6, (CX ? QX : 0) | (fX ? TX : 0) | (aX ? uX : 0)), this.length += bX
      }
      takeChunk(XX) {
        const RX = this.buffer.slice(0, this.length);
        return this.startChunk(XX), RX
      }
      startChunk(XX) {
        this.baseEpochMs = XX, this.view.setUint32(0, aX, !0), this.view.setUint8(4, nX), this.view.setFloat64(5, XX, !0), this.length = oX
      }
      timeUnits(XX) {
        return Math.max(0, Math.round((XX - this.baseEpochMs) * SX))
      }
      reserve(XX) {
        if (this.length + XX <= this.buffer.byteLength) return;
        const RX = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(RX).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = RX, this.view = new DataView(RX)
      }
    }

    function pX(XX) {
      const RX = new DataView(XX),
        CX = XX.byteLength < oX ? 0 : RX.getUint8(4);
      if (CX < AX || CX > nX || RX.getUint32(0, !0) !== aX) throw new Error(`Not a version ${AX}-${nX} replay telemetry chunk`);
      const ZX = RX.getFloat64(5, !0),
        JX = {
          baseEpochMs: ZX,
          inputRecorded: CX >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        pX = XX => ZX + RX.getUint32(XX, !0) / SX;
      let BX = oX;
      for (; BX < XX.byteLength;) {
        const XX = RX.getUint8(BX);
        if (XX === iX) JX.frames.push({
          atMs: pX(BX + 1),
          cpuFrameMs: RX.getUint16(BX + 5, !0) / 100
        }), BX += PX;
        else if (XX === LX) {
          var VX;
          const XX = RX.getUint16(BX + 16, !0),
            CX = RX.getUint8(BX + 18);
          JX.states.push({
            atMs: pX(BX + 1),
            backingWidth: RX.getUint16(BX + 5, !0),
            backingHeight: RX.getUint16(BX + 7, !0),
            cssWidth: RX.getUint16(BX + 9, !0),
            cssHeight: RX.getUint16(BX + 11, !0),
            devicePixelRatio: RX.getUint16(BX + 13, !0) / 100,
            renderer: null !== (VX = zX[RX.getUint8(BX + 15)]) && void 0 !== VX ? VX : "unknown",
            pingMs: XX === jX ? null : XX,
            hidden: 1 === (1 & CX),
            qualityLevel: CX >> 1 & 7
          }), BX += GX
        } else if (XX === cX) {
          var MX;
          JX.events.push({
            atMs: pX(BX + 1),
            event: null !== (MX = WX[RX.getUint8(BX + 5)]) && void 0 !== MX ? MX : "none"
          }), BX += NX
        } else if (XX === dX && JX.inputRecorded) JX.actions.push({
          atMs: pX(BX + 1),
          bits: RX.getUint16(BX + 5, !0)
        }), BX += eX;
        else {
          if (XX !== hX || !JX.inputRecorded) throw new Error(`Unknown replay telemetry record type ${XX} at byte ${BX}`);
          {
            var UX;
            const XX = RX.getUint8(BX + 6);
            JX.keys.push({
              atMs: pX(BX + 1),
              code: null !== (UX = fX.e[RX.getUint8(BX + 5)]) && void 0 !== UX ? UX : fX.e[0],
              down: 0 !== (XX & QX),
              bound: 0 !== (XX & TX),
              inPlay: 0 !== (XX & uX)
            }), BX += bX
          }
        }
      }
      return JX
    }
  },
  37540: XX => {
    XX.exports = function(XX, RX, CX, fX) {
      var aX = self || window;
      try {
        try {
          var nX;
          try {
            nX = new aX.Blob([XX])
          } catch (LX) {
            (nX = new(aX.BlobBuilder || aX.WebKitBlobBuilder || aX.MozBlobBuilder || aX.MSBlobBuilder)).append(XX), nX = nX.getBlob()
          }
          var AX = aX.URL || aX.webkitURL,
            oX = AX.createObjectURL(nX),
            iX = new aX[RX](oX, CX);
          return AX.revokeObjectURL(oX), iX
        } catch (LX) {
          return new aX[RX]("data:application/javascript,".concat(encodeURIComponent(XX)), CX)
        }
      } catch (LX) {
        if (!fX) throw Error("Inline worker is not supported");
        return new aX[RX](fX, CX)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);