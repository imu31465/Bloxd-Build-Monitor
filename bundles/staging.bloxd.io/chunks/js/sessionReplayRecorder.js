export const id = 71;
export const ids = [71];
export const modules = {
  42065: (YY, QY, bY) => {
    function lY() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function HY(YY) {
      return YY instanceof Uint8Array && (!lY() || !Buffer.isBuffer(YY))
    }

    function vY(YY) {
      return YY instanceof ArrayBuffer
    }

    function qY(YY) {
      return !!lY() && Buffer.isBuffer(YY)
    }
    var BY = bY(42070).c,
      VY = bY(42074).c,
      yY = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    QY.d = function(YY) {
      if (!HY(YY) && !vY(YY) && !qY(YY)) throw new TypeError(yY);
      var QY = !1,
        bY = !1;
      HY(YY) ? QY = !0 : vY(YY) && (bY = !0, YY = new Uint8Array(YY));
      var lY, BY, pY, ZY = new VY(YY),
        fY = ZY.maxCompressedLength();
      if (QY ? (lY = new Uint8Array(fY), pY = ZY.compressToBuffer(lY)) : bY ? (lY = new ArrayBuffer(fY), BY = new Uint8Array(lY), pY = ZY.compressToBuffer(BY)) : (lY = Buffer.alloc(fY), pY = ZY.compressToBuffer(lY)), !lY.slice) {
        var CY = new Uint8Array(Array.prototype.slice.call(lY, 0, pY));
        if (QY) return CY;
        if (bY) return CY.buffer;
        throw new Error("Not implemented")
      }
      return lY.slice(0, pY)
    }
  },
  42074: (YY, QY) => {
    var bY = new Array(15);

    function lY(YY, QY) {
      return 506832829 * YY >>> QY
    }

    function HY(YY, QY) {
      return YY[QY] + (YY[QY + 1] << 8) + (YY[QY + 2] << 16) + (YY[QY + 3] << 24)
    }

    function vY(YY, QY, bY) {
      return YY[QY] === YY[bY] && YY[QY + 1] === YY[bY + 1] && YY[QY + 2] === YY[bY + 2] && YY[QY + 3] === YY[bY + 3]
    }

    function qY(YY, QY, bY, lY, HY) {
      return bY <= 60 ? (lY[HY] = bY - 1 << 2, HY += 1) : bY < 256 ? (lY[HY] = 240, lY[HY + 1] = bY - 1, HY += 2) : (lY[HY] = 244, lY[HY + 1] = bY - 1 & 255, lY[HY + 2] = bY - 1 >>> 8, HY += 3),
        function(YY, QY, bY, lY, HY) {
          var vY;
          for (vY = 0; vY < HY; vY++) bY[lY + vY] = YY[QY + vY]
        }(YY, QY, lY, HY, bY), HY + bY
    }

    function BY(YY, QY, bY, lY) {
      return lY < 12 && bY < 2048 ? (YY[QY] = 1 + (lY - 4 << 2) + (bY >>> 8 << 5), YY[QY + 1] = 255 & bY, QY + 2) : (YY[QY] = 2 + (lY - 1 << 2), YY[QY + 1] = 255 & bY, YY[QY + 2] = bY >>> 8, QY + 3)
    }

    function VY(YY, QY, bY, lY) {
      for (; lY >= 68;) QY = BY(YY, QY, bY, 64), lY -= 64;
      return lY > 64 && (QY = BY(YY, QY, bY, 60), lY -= 60), BY(YY, QY, bY, lY)
    }

    function yY(YY, QY, BY, yY, pY) {
      for (var ZY = 1; 1 << ZY <= BY && ZY <= 14;) ZY += 1;
      var fY = 32 - (ZY -= 1);
      "undefined" === typeof bY[ZY] && (bY[ZY] = new Uint16Array(1 << ZY));
      var CY, oY = bY[ZY];
      for (CY = 0; CY < oY.length; CY++) oY[CY] = 0;
      var FY, xY, KY, eY, DY, GY, AY, LY, mY, PY, rY = QY + BY,
        jY = QY,
        cY = QY,
        hY = !0;
      if (BY >= 15)
        for (FY = rY - 15, KY = lY(HY(YY, QY += 1), fY); hY;) {
          GY = 32, eY = QY;
          do {
            if (xY = KY, AY = GY >>> 5, GY += 1, eY = (QY = eY) + AY, QY > FY) {
              hY = !1;
              break
            }
            KY = lY(HY(YY, eY), fY), DY = jY + oY[xY], oY[xY] = QY - jY
          } while (!vY(YY, QY, DY));
          if (!hY) break;
          pY = qY(YY, cY, QY - cY, yY, pY);
          do {
            for (LY = QY, mY = 4; QY + mY < rY && YY[QY + mY] === YY[DY + mY];) mY += 1;
            if (QY += mY, pY = VY(yY, pY, LY - DY, mY), cY = QY, QY >= FY) {
              hY = !1;
              break
            }
            oY[lY(HY(YY, QY - 1), fY)] = QY - 1 - jY, DY = jY + oY[PY = lY(HY(YY, QY), fY)], oY[PY] = QY - jY
          } while (vY(YY, QY, DY));
          if (!hY) break;
          KY = lY(HY(YY, QY += 1), fY)
        }
      return cY < rY && (pY = qY(YY, cY, rY - cY, yY, pY)), pY
    }

    function pY(YY) {
      this.array = YY
    }
    pY.prototype.maxCompressedLength = function() {
      var YY = this.array.length;
      return 32 + YY + Math.floor(YY / 6)
    }, pY.prototype.compressToBuffer = function(YY) {
      var QY, bY = this.array,
        lY = bY.length,
        HY = 0,
        vY = 0;
      for (vY = function(YY, QY, bY) {
          do {
            QY[bY] = 127 & YY, (YY >>>= 7) > 0 && (QY[bY] += 128), bY += 1
          } while (YY > 0);
          return bY
        }(lY, YY, vY); HY < lY;) vY = yY(bY, HY, QY = Math.min(lY - HY, 65536), YY, vY), HY += QY;
      return vY
    }, QY.c = pY
  },
  42070: (YY, QY) => {
    var bY = [0, 255, 65535, 16777215, 4294967295];

    function lY(YY, QY, bY, lY, HY) {
      var vY;
      for (vY = 0; vY < HY; vY++) bY[lY + vY] = YY[QY + vY]
    }

    function HY(YY, QY, bY, lY) {
      var HY;
      for (HY = 0; HY < lY; HY++) YY[QY + HY] = YY[QY - bY + HY]
    }

    function vY(YY) {
      this.array = YY, this.pos = 0
    }
    vY.prototype.readUncompressedLength = function() {
      for (var YY, QY, bY = 0, lY = 0; lY < 32 && this.pos < this.array.length;) {
        if (YY = this.array[this.pos], this.pos += 1, (QY = 127 & YY) << lY >>> lY !== QY) return -1;
        if (bY |= QY << lY, YY < 128) return bY;
        lY += 7
      }
      return -1
    }, vY.prototype.uncompressToBuffer = function(YY) {
      for (var QY, vY, qY, BY, VY = this.array, yY = VY.length, pY = this.pos, ZY = 0; pY < VY.length;)
        if (QY = VY[pY], pY += 1, 0 === (3 & QY)) {
          if ((vY = 1 + (QY >>> 2)) > 60) {
            if (pY + 3 >= yY) return !1;
            qY = vY - 60, vY = 1 + ((vY = VY[pY] + (VY[pY + 1] << 8) + (VY[pY + 2] << 16) + (VY[pY + 3] << 24)) & bY[qY]), pY += qY
          }
          if (pY + vY > yY) return !1;
          lY(VY, pY, YY, ZY, vY), pY += vY, ZY += vY
        } else {
          switch (3 & QY) {
            case 1:
              vY = 4 + (QY >>> 2 & 7), BY = VY[pY] + (QY >>> 5 << 8), pY += 1;
              break;
            case 2:
              if (pY + 1 >= yY) return !1;
              vY = 1 + (QY >>> 2), BY = VY[pY] + (VY[pY + 1] << 8), pY += 2;
              break;
            case 3:
              if (pY + 3 >= yY) return !1;
              vY = 1 + (QY >>> 2), BY = VY[pY] + (VY[pY + 1] << 8) + (VY[pY + 2] << 16) + (VY[pY + 3] << 24), pY += 4
          }
          if (0 === BY || BY > ZY) return !1;
          HY(YY, ZY, BY, vY), ZY += vY
        } return !0
    }, QY.c = vY
  },
  42051: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      SessionReplayRecorder: () => yb
    });
    const lY = {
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
      HY = {
        ...lY,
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
      vY = {
        desktop: lY,
        mobile: {
          ...HY,
          maxFps: 5
        },
        tablet: HY
      };
    var qY = bY(5418),
      BY = bY(1767),
      VY = bY(18),
      yY = bY(38032);
    const pY = [2, 4, 9, 3],
      ZY = qY.f,
      fY = [ZY.MouseInteraction, ZY.MouseMove, ZY.TouchMove],
      CY = [ZY.MouseMove, ZY.MouseInteraction, ZY.Scroll, ZY.ViewportResize, ZY.Input, ZY.TouchMove, ZY.MediaInteraction, ZY.Drag],
      oY = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function FY(YY) {
      if ("object" !== typeof YY || null === YY || Array.isArray(YY)) return !1;
      const QY = YY.timestamp;
      return "number" === typeof QY && QY > 0 && QY <= 864e13
    }

    function xY(YY) {
      var QY;
      return YY.type === qY.c.IncrementalSnapshot ? null === (QY = YY.data) || void 0 === QY ? void 0 : QY.source : void 0
    }
    class KY {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(YY) {
        this.eventCount++;
        const QY = xY(YY);
        this.timestamps.push(YY.timestamp), this.active.push(function(YY) {
          var QY;
          return CY.includes(xY(YY)) || YY.type === qY.c.Custom && (null === (QY = YY.data) || void 0 === QY ? void 0 : QY.tag) === qY.o.active
        }(YY));
        const bY = function(YY) {
          var QY;
          const bY = YY.data;
          if (YY.type === qY.c.Custom && "$json_ld" === (null === bY || void 0 === bY ? void 0 : bY.tag)) return;
          const lY = "string" === typeof(null === bY || void 0 === bY ? void 0 : bY.href) ? bY.href.trim() : void 0,
            HY = "string" === typeof(null === bY || void 0 === bY || null === (QY = bY.payload) || void 0 === QY ? void 0 : QY.href) ? bY.payload.href.trim() : void 0;
          return lY || HY || void 0
        }(YY);
        bY && this.addUrl(bY), QY === ZY.MouseInteraction && pY.includes(YY.data.type) && this.clickCount++, QY === ZY.Input && this.keypressCount++, fY.includes(QY) && this.mouseActivityCount++;
        const lY = YY.data;
        if (YY.type === qY.c.Plugin && "rrweb/console@1" === (null === lY || void 0 === lY ? void 0 : lY.plugin)) {
          var HY;
          const YY = oY.get(null === (HY = lY.payload) || void 0 === HY ? void 0 : HY.level);
          "warn" === YY ? this.consoleWarnCount++ : "error" === YY ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(YY) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: YY,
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
      addUrl(YY) {
        const QY = YY.slice(0, yY.n);
        this.firstUrl ??= QY, this.urls.size < yY.k && !this.urls.has(QY) && this.urlsLength + QY.length <= yY.j && (this.urls.add(QY), this.urlsLength += QY.length)
      }
      activeMs() {
        var YY;
        const QY = this.timestamps.map(((YY, QY) => QY)).sort(((YY, QY) => this.timestamps[YY] - this.timestamps[QY]));
        let bY = 0,
          lY = null,
          HY = 0;
        for (const qY of QY) {
          const YY = this.timestamps[qY],
            QY = this.active[qY],
            BY = !lY || QY && !lY.isActive || lY.isActive && HY + 5e3 < YY;
          var vY;
          if (HY = QY ? YY : HY, BY) null !== (vY = lY) && void 0 !== vY && vY.isActive && (bY += Math.max(1, lY.end - lY.start)), lY = {
            start: YY,
            end: YY,
            isActive: QY
          };
          else lY.end = YY
        }
        return null !== (YY = lY) && void 0 !== YY && YY.isActive && (bY += Math.max(1, lY.end - lY.start)), Math.floor(bY)
      }
    }
    const eY = yY.h / 3;
    class DY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = YY, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new KY, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(YY) {
        const QY = YY.events.filter(FY),
          bY = QY.map((QY => JSON.stringify([YY.windowId, QY]) + "\n"));
        if (0 === bY.length) return [];
        const lY = [],
          HY = bY.reduce(((YY, QY) => YY + QY.length), 0);
        !this.isEmpty && this.chars + HY > this.chunkChars && lY.push(this.finish());
        let vY = !1;
        return QY.forEach(((YY, QY) => {
          const HY = bY[QY];
          !this.isEmpty && this.chars + HY.length > this.chunkChars && (lY.push(this.finish()), vY = !1), vY || (this.counter.addMessage(), vY = !0), this.counter.addEvent(YY), this.lines.push(HY), this.chars += HY.length, this.startMs = Math.min(this.startMs, YY.timestamp), this.endMs = Math.max(this.endMs, YY.timestamp), this.holdsSnapshot ||= YY.type === qY.c.FullSnapshot || YY.type === qY.c.Meta
        })), lY.filter((YY => null !== YY))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: YY,
          endMs: QY,
          counter: bY,
          holdsSnapshot: lY,
          chunkIndex: HY,
          tailedChars: vY
        } = this, qY = {
          text: this.lines.join(""),
          startMs: YY,
          endMs: QY,
          counter: bY,
          holdsSnapshot: lY,
          chunkIndex: HY,
          tailedChars: vY
        };
        return this.reset(), qY
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > eY) return null;
        const YY = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, YY
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new KY, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function GY(YY) {
      let {
        text: QY
      } = YY;
      return QY.length <= eY
    }

    function AY(YY) {
      const {
        text: QY,
        startMs: bY,
        endMs: lY,
        counter: HY,
        chunkIndex: vY,
        tailedChars: qY
      } = YY;
      return qY !== QY.length && GY(YY) ? {
        chunkIndex: vY,
        fromChar: qY,
        text: QY.slice(qY),
        startMs: bY,
        endMs: lY,
        summary: HY.finish(0)
      } : null
    }

    function LY(YY, QY) {
      let {
        startMs: bY,
        endMs: lY,
        counter: HY,
        holdsSnapshot: vY
      } = YY, {
        bytes: qY,
        inflatedBytes: BY
      } = QY;
      return qY.byteLength > yY.d || BY > yY.h ? (console.warn(`Session replay: dropped a ${BY}-byte page recording chunk, over the size limits`), null) : {
        bytes: qY,
        startMs: bY,
        endMs: lY,
        summary: HY.finish(BY),
        holdsSnapshot: vY
      }
    }
    var mY = bY(42059);
    class PY {
      constructor(YY, QY, bY, lY, HY) {
        this.uploader = YY, this.timing = QY, this.journal = bY, this.packer = lY, this.exit = HY, this.writer = new DY, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(YY) {
        this.pack(this.writer.add(YY)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const QY = this.journal;
        null === QY || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const YY = this.writer.takeTail();
          null !== YY && QY.domTail(YY)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const YY = this.writer.finish();
        this.pack(null === YY ? [] : [YY])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const YY = this.packing[this.packing.length - 1];
        return void 0 !== YY ? new Promise((QY => {
          const bY = YY.onQueued;
          YY.onQueued = () => {
            null === bY || void 0 === bY || bY(), QY()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(YY) {
        const QY = YY.filter((YY => {
            const QY = function(YY) {
              let {
                text: QY
              } = YY;
              return QY.length <= yY.h || (console.warn(`Session replay: dropped a page recording chunk of ${QY.length} characters, over the size limits`), !1)
            }(YY);
            var bY;
            QY || (null === (bY = this.journal) || void 0 === bY || bY.domTailDropped(YY.chunkIndex));
            return QY
          })),
          bY = this.journalWorks() && QY.every((YY => GY(YY))) && this.packing.every((YY => YY.journalled));
        if (this.timing.packsNow(bY)) {
          for (const YY of QY) this.packing.push({
            text: YY,
            packed: null,
            journalled: this.tailHolds(YY)
          });
          for (const YY of [...this.packing]) this.packHere(YY);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const lY of QY) {
          const YY = null === this.journal ? null : AY(lY);
          null !== YY && this.journal.domTail(YY);
          const QY = {
            text: lY,
            packed: null,
            journalled: this.tailHolds(lY)
          };
          this.packing.push(QY), this.packer.pack(lY.text).then((YY => {
            QY.packed = YY, this.queuePacked()
          }), (() => {
            this.packHere(QY), this.queuePacked()
          }))
        }
      }
      packHere(YY) {
        const QY = this.packing.indexOf(YY);
        if (!(QY < 0)) try {
          YY.packed ??= (0, mY.e)(YY.text.text)
        } catch (HY) {
          var bY, lY;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", HY), this.packing.splice(QY, 1), null === (bY = this.journal) || void 0 === bY || bY.domTailDropped(YY.text.chunkIndex), null === (lY = YY.onQueued) || void 0 === lY || lY.call(YY)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(YY) {
        return this.journalWorks() && GY(YY)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: YY,
            packed: QY,
            onQueued: bY
          } = this.packing.shift();
          this.enqueue(YY.chunkIndex, LY(YY, QY)), null === bY || void 0 === bY || bY()
        }
      }
      enqueue(YY, QY) {
        var bY, lY;
        if (null === QY) return void(null === (lY = this.journal) || void 0 === lY || lY.domTailDropped(YY));
        const {
          startMs: HY,
          endMs: vY,
          summary: qY,
          holdsSnapshot: BY
        } = QY, VY = QY.bytes.buffer, yY = {
          startMs: HY,
          endMs: vY,
          byteLength: VY.byteLength,
          summary: qY
        }, pY = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: VY,
          meta: {
            type: "dom",
            chunk: yY
          },
          dropLast: BY
        };
        if (null !== (bY = this.exit) && void 0 !== bY && bY.takes(VY.byteLength)) return void this.exit.send(pY, YY);
        const ZY = this.uploader.enqueue(pY);
        var fY, CY;
        null === ZY ? null === (fY = this.journal) || void 0 === fY || fY.domTailDropped(YY) : null === (CY = this.journal) || void 0 === CY || CY.domQueued(ZY, VY, yY, YY)
      }
    }
    var rY = bY(42080),
      jY = bY(42102),
      cY = bY(5849),
      hY = bY(42085),
      wY = bY(9300),
      dY = bY(42094),
      gY = bY(42116),
      zY = bY(42120),
      iY = bY(42125);

    function uY() {
      return (0, dY.b)().manifestUrl
    }
    const OY = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class WY {
      constructor(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = QY, this.sendEnabled = bY, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...OY,
          ...lY
        };
        const HY = Math.round((0, hY.c)());
        this.manifest = {
          recordingId: YY,
          startedAtMs: HY,
          endedAtMs: HY,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(YY, QY, bY) {
        const lY = {
            sequence: YY,
            ...QY,
            startMs: Math.round(QY.startMs),
            endMs: Math.round(QY.endMs),
            ...null === bY ? {} : {
              parts: bY
            }
          },
          HY = this.manifest.videoSegments.findIndex((QY => QY.sequence === YY)); - 1 === HY ? this.manifest.videoSegments.push(lY) : this.manifest.videoSegments[HY] = lY, this.sendSoon()
      }
      setStill(YY, QY) {
        var bY, lY;
        YY > (null !== (bY = null === (lY = this.manifest.still) || void 0 === lY ? void 0 : lY.atMs) && void 0 !== bY ? bY : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(YY),
          sequence: QY
        }, this.sendSoon())
      }
      addTelemetrySegment(YY, QY, bY) {
        this.manifest.telemetrySegments.push({
          sequence: YY,
          startMs: Math.round(QY),
          endMs: Math.round(bY)
        }), this.sendSoon()
      }
      addDomSegment(YY) {
        this.pendingDom.add(YY), this.sendSoon(2e3)
      }
      addCreatorGrant(YY, QY) {
        this.creatorGrants.set(YY, QY)
      }
      gameJoined(YY) {
        this.gameLeft(), this.manifest.games.push({
          ...YY,
          joinedAtMs: Math.round((0, hY.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(YY) {
        const QY = this.manifest.games.at(-1);
        return !(!QY || (null === YY ? null !== QY.leftAtMs : QY.gameNameWithVariation !== YY)) && (QY.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(YY) {
        const QY = this.manifest.games.at(-1);
        QY && null === QY.leftAtMs && (QY[YY] = !0)
      }
      updateCurrentStay(YY) {
        var QY, bY, lY;
        const HY = this.manifest.games.at(-1);
        if (!HY || null !== HY.leftAtMs) return !1;
        const vY = (0, wY.j)(HY.furthestStep, YY.furthestStep),
          qY = Math.max(null !== (QY = HY.unboundKeyPresses) && void 0 !== QY ? QY : 0, null !== (bY = YY.unboundKeyPresses) && void 0 !== bY ? bY : 0);
        return (vY !== HY.furthestStep || qY !== (null !== (lY = HY.unboundKeyPresses) && void 0 !== lY ? lY : 0)) && (void 0 !== vY && (HY.furthestStep = vY), qY > 0 && (HY.unboundKeyPresses = qY), !0)
      }
      gameLeft() {
        const YY = this.manifest.games.at(-1);
        YY && null === YY.leftAtMs && (YY.leftAtMs = Math.round((0, hY.c)()))
      }
      sendSoon() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(YY, (() => []))
      }
      sendShortly(YY) {
        this.schedule(1e3, YY)
      }
      send() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var QY;
        if (this.sending) return void(this.queuedSend = tY(null !== (QY = this.queuedSend) && void 0 !== QY ? QY : [], YY));
        const bY = this.prepareSend(YY);
        null !== bY && (this.sending = !0, this.postInTurn(bY).then((YY => {
          this.sending = !1, this.retries = "retryLater" === YY ? this.retries + 1 : 0;
          const QY = this.queuedSend;
          null !== QY ? (this.queuedSend = null, this.send(QY)) : "retryLater" === YY && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: bY
          }
          of null !== (QY = this.prepareSend(YY)) && void 0 !== QY ? QY : []) {
          var QY;
          gY.f.sendBeacon(uY(), JSON.stringify(bY)) || (0, zY.e)(uY(), bY)
        }
      }
      async postInTurn(YY) {
        for (const {
            request: QY,
            items: bY
          }
          of YY) {
          const YY = await (0, zY.e)(uY(), QY);
          if ("retryLater" === YY) return YY;
          for (const QY of bY) QY.ack("uploaded" === YY);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(YY, QY) {
        const bY = Date.now() + YY;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= bY) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const lY = setTimeout((() => {
          this.send(QY())
        }), YY);
        this.sendTimer = {
          timer: lY,
          dueMs: bY
        }
      }
      prepareSend(YY) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, hY.c)());
        const QY = this.pendingItems(YY);
        return this.options.onSend({
          ...this.manifest,
          games: QY.flatMap((YY => "games" === YY.list ? [YY.value] : []))
        }), (0, iY.c)(this.requestBase(this.manifest.endedAtMs), QY)
      }
      requestBase(YY) {
        const {
          recordingId: QY,
          startedAtMs: bY,
          still: lY
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: QY,
            startedAtMs: bY,
            endedAtMs: YY,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === lY ? {} : {
              still: lY
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(YY) {
        const QY = [];
        for (const lY of this.creatorGrants.values()) this.ackedGrants.has(lY) || QY.push({
          list: "creatorGrants",
          value: lY,
          ack: () => {
            this.ackedGrants.add(lY)
          }
        });
        for (const lY of this.manifest.games) {
          const YY = JSON.stringify(lY);
          this.ackedGames.get(lY) !== YY && QY.push({
            list: "games",
            value: {
              ...lY
            },
            ack: () => {
              this.ackedGames.set(lY, YY)
            }
          })
        }
        for (const lY of this.manifest.videoSegments) this.ackedVideo.get(lY.sequence) !== lY && QY.push({
          list: "videoSegments",
          value: lY,
          ack: YY => {
            this.ackedVideo.set(lY.sequence, lY), YY && this.options.onListed({
              list: "videoSegments",
              value: lY
            })
          }
        });
        const bY = new Set;
        for (const lY of this.manifest.telemetrySegments) bY.add(lY.sequence), this.ackedTelemetry.has(lY) || QY.push({
          list: "telemetrySegments",
          value: lY,
          ack: YY => {
            this.ackedTelemetry.add(lY), YY && this.options.onListed({
              list: "telemetrySegments",
              value: lY
            })
          }
        });
        for (const lY of this.pendingDom) QY.push({
          list: "domSegments",
          value: lY,
          ack: YY => {
            this.pendingDom.delete(lY), YY && this.options.onListed({
              list: "domSegments",
              value: lY
            })
          }
        });
        for (const lY of tY([], YY)) bY.has(lY.sequence) || QY.push({
          list: "telemetrySegments",
          value: lY,
          ack: () => {}
        });
        return QY
      }
    }

    function tY(YY, QY) {
      const bY = [...YY];
      for (const lY of QY) bY.some((YY => YY.sequence === lY.sequence)) || bY.push({
        sequence: lY.sequence,
        startMs: Math.round(lY.startMs),
        endMs: Math.round(lY.endMs)
      });
      return bY
    }
    class EY {
      constructor(YY, QY, bY, lY) {
        this.manifest = YY, this.uploader = QY, this.journal = bY, this.leaving = lY
      }
      takes(YY) {
        return this.leaving() && YY <= jY.b
      }
      send(YY, QY) {
        var bY;
        const lY = this.uploader.takeSequence("dom"),
          {
            chunk: HY
          } = YY.meta;
        null === (bY = this.journal) || void 0 === bY || bY.domQueued(lY, YY.bytes, HY, QY);
        const vY = this.manifest.requestBase(Math.max(Math.round((0, hY.c)()), HY.endMs)),
          qY = {
            ...vY,
            manifest: {
              ...vY.manifest,
              domSegments: [{
                sequence: lY,
                ...HY
              }]
            },
            domChunks: [(0, cY.j)(new Uint8Array(YY.bytes))]
          };
        (0, zY.e)(uY(), qY).then((QY => {
          var bY;
          "uploaded" === QY ? null === (bY = this.journal) || void 0 === bY || bY.domSettled(lY) : this.uploader.enqueue({
            ...YY,
            sequence: lY
          })
        }))
      }
    }
    var UY = bY(5488),
      NY = bY(105),
      IY = bY(118),
      sY = bY(29),
      nY = bY(6971);
    const MY = {
      logStats: !1
    };

    function aY(YY) {
      const QY = sY.k.getItem(YY);
      return "number" === typeof QY && Number.isFinite(QY) ? QY : null
    }

    function XY(YY, QY, bY, lY) {
      const HY = sY.k.getItem(YY);
      return HY === QY ? [(0, NY.getOperatingSystem)()] : HY === bY ? [] : lY
    }

    function TY(YY) {
      const QY = sY.k.getItem("replayGrab");
      return "stream" === QY ? [(0, UY.d)()] : "videoFrame" === QY || "bitmap" === QY ? [] : YY
    }
    var RY = bY(38028),
      SY = bY(1538),
      JY = bY(42130),
      kY = bY(42137);

    function YQ(YY) {
      return `replayJoiner/${YY}`
    }
    class QQ {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gY.f;
        this.baseUrl = YY, this.keepalive = QY
      }
      postPart(YY, QY) {
        const bY = (0, JY.g)(YY, QY),
          lY = RY.o + (0, RY.t)(bY.size);
        return this.post(RY.g, bY, bY.size, lY, YY.sequence)
      }
      finish(YY) {
        const QY = JSON.stringify(YY);
        return this.post(RY.b, QY, (0, gY.g)(QY), 2 * RY.o, YY.sequence)
      }
      release(YY) {
        return !this.keepalive.isInFlight(YQ(YY.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${RY.l}`, JSON.stringify(YY))
      }
      async post(YY, QY, bY, lY, HY) {
        const vY = `${this.baseUrl}${YY}`,
          qY = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: QY,
            signal: (0, SY.q)(lY)
          },
          BY = bY <= gY.d ? await this.keepalive.fetch(vY, qY, bY, YQ(HY)) : await fetch(vY, qY);
        if (!BY.ok) throw new kY.e(`Part joiner ${YY} failed with ${BY.status}`, BY.status);
        return await BY.json()
      }
    }

    function bQ(YY) {
      return {
        releaseUrl: `${YY.url}${RY.l}`,
        token: YY.token,
        relay: {
          url: `${YY.url}${RY.i}`,
          maxBytes: RY.f
        }
      }
    }
    var lQ = bY(6987);

    function HQ(YY) {
      return {
        ...YY,
        videoSegments: [],
        telemetrySegments: [],
        games: YY.games.map((YY => ({
          ...YY
        })))
      }
    }
    class vQ {
      constructor(YY, QY, bY, lY) {
        var HY;
        this.journal = YY, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: QY.recordingId,
          uploadToken: QY.uploadToken,
          expiresAtMs: QY.expiresAtMs,
          nextVideoSequence: 0,
          manifest: HQ(bY),
          endpoints: lY,
          lateUploadUntilMs: QY.expiresAtMs + jY.c,
          ...void 0 === QY.partJoiner ? {} : {
            partJoiner: bQ(QY.partJoiner)
          }
        }, null === (HY = navigator.locks) || void 0 === HY || HY.request((0, lQ.p)(QY.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(YY) {
        this.record.manifest = HQ(YY), this.putRecording()
      }
      videoQueued(YY, QY) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, QY + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), YY, QY)
      }
      videoPartLanded(YY, QY, bY) {
        this.landedVideo.set(YY, {
          segmentId: YY,
          ...QY
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: YY,
          ...QY
        }, bY)
      }
      telemetryQueued(YY, QY, bY, lY) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: YY,
          startMs: bY,
          endMs: lY,
          bytes: QY
        })
      }
      videoUploaded(YY) {
        this.journal.removeVideoChunks(this.record.recordingId, YY)
      }
      videoSettled(YY) {
        this.landedVideo.delete(YY), this.journal.removeVideo(this.record.recordingId, YY)
      }
      telemetryLanded(YY, QY, bY, lY) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: YY,
          startMs: bY,
          endMs: lY,
          bytes: QY,
          landed: !0
        })
      }
      telemetrySettled(YY) {
        this.journal.removeTelemetry(this.record.recordingId, YY)
      }
      domQueued(YY, QY, bY, lY) {
        var HY;
        this.record.nextDomSequence = Math.max(null !== (HY = this.record.nextDomSequence) && void 0 !== HY ? HY : 0, YY + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: YY,
          chunk: bY,
          bytes: QY
        }, lY)
      }
      domTail(YY) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...YY
        })
      }
      domTailDropped(YY) {
        this.journal.removeDomTail(this.record.recordingId, YY)
      }
      domLanded(YY, QY) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: YY,
          chunk: QY,
          bytes: null
        })
      }
      domSettled(YY) {
        this.journal.removeDom(this.record.recordingId, YY)
      }
      timelineQueued(YY) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: YY.uuid,
          event: YY
        })
      }
      timelineSettled(YY) {
        this.journal.removeTimeline(this.record.recordingId, YY)
      }
      setMarker() {
        sY.k.setItem(lQ.j, !0)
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
    class qQ {
      constructor(YY) {
        this.deps = YY, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(YY) {
        document.addEventListener("visibilitychange", (() => {
          const YY = document.hidden;
          this.deps.writeEvent(YY ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: YY
          }), YY ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: YY
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: YY
        }), window.addEventListener("pagehide", (YY => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), YY.persisted || this.deps.releaseJoined()
        }), {
          signal: YY
        })
      }
      flushTelemetryOnExit() {
        const YY = performance.now();
        YY - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = YY)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((YY => {
          let {
            sequence: QY,
            meta: bY
          } = YY;
          return "telemetry" === bY.type ? [{
            sequence: QY,
            startMs: bY.startMs,
            endMs: bY.endMs
          }] : []
        }))
      }
    }
    var BQ = bY(40798),
      VQ = bY.n(BQ);

    function yQ() {
      return VQ()('/*! For license information please see sessionReplayVideo.worker.dddb1820.worker.js.LICENSE.txt */\n(()=>{var YY={11:()=>{}},QY={};function bY(lY){var HY=QY[lY];if(void 0!==HY)return HY.exports;var vY=QY[lY]={exports:{}};return YY[lY](vY,vY.exports,bY),vY.exports}(()=>{var YY,QY=Object.getPrototypeOf?YY=>Object.getPrototypeOf(YY):YY=>YY.__proto__;bY.t=function(lY,HY){if(1&HY&&(lY=this(lY)),8&HY)return lY;if("object"===typeof lY&&lY){if(4&HY&&lY.__esModule)return lY;if(16&HY&&"function"===typeof lY.then)return lY}var vY=Object.create(null);bY.r(vY);var qY={};YY=YY||[null,QY({}),QY([]),QY(QY)];for(var BY=2&HY&&lY;"object"==typeof BY&&!~YY.indexOf(BY);BY=QY(BY))Object.getOwnPropertyNames(BY).forEach((YY=>qY[YY]=()=>lY[YY]));return qY.default=()=>lY,bY.d(vY,qY),vY}})(),bY.d=(YY,QY)=>{for(var lY in QY)bY.o(QY,lY)&&!bY.o(YY,lY)&&Object.defineProperty(YY,lY,{enumerable:!0,get:QY[lY]})},bY.o=(YY,QY)=>Object.prototype.hasOwnProperty.call(YY,QY),bY.r=YY=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(YY,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(YY,"__esModule",{value:!0})};let lY=Date.now()-performance.now();function HY(){const YY=performance.now(),QY=Date.now();return Math.abs(QY-(YY+lY))>20&&(lY=QY-YY),YY+lY}class vY{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(YY){const QY=HY()-YY;(QY<this.offsetMs||QY-this.offsetMs>1e3)&&(this.offsetMs=QY)}recordingMs(YY){return YY/1e3+this.offsetMs}}const qY=[66,88,70,80];function BY(YY){return 8+YY}function VY(YY){const QY=new Uint8Array(function(YY){return YY.reduce(((YY,QY)=>YY+BY(QY.bytes.byteLength)),9)}(YY)),bY=new DataView(QY.buffer);QY.set(qY,0),bY.setUint8(4,1),bY.setUint32(5,YY.length,!0);let lY=9,HY=9+8*YY.length;for(const vY of YY)bY.setUint32(lY,Math.max(0,Math.round(vY.offsetMs)),!0),bY.setUint32(lY+4,vY.bytes.byteLength,!0),QY.set(new Uint8Array(vY.bytes),HY),lY+=8,HY+=vY.bytes.byteLength;return QY.buffer}const yY=[...[.7,.6,.5,.42,.35].map((YY=>({width:640,quality:YY}))),{width:480,quality:.35},{width:360,quality:.35}],pY=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function ZY(){return new fY(yY,28e3)}class fY{constructor(YY,QY){this.steps=YY,this.targetBytes=QY,this.index=0}get step(){return this.steps[this.index]}record(YY){YY>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):YY<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class CY{constructor(YY){this.post=YY,this.full=ZY(),this.small=new fY(pY,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(YY,QY){if(this.due(YY.timestamp))try{this.start(oY(YY,YY.displayWidth,YY.displayHeight,this.full.step.width),null,QY)}catch(bY){this.fail(bY)}}offerEncoded(YY,QY,bY,lY){if(this.due(bY))try{this.start(YY,QY.slice(0),lY)}catch(HY){this.fail(HY)}}due(YY){return!(this.failed||this.encoding||YY-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=YY,!0)}start(YY,QY,bY){const lY=oY(YY,YY.width,YY.height,this.small.step.width);this.encoding=!0,this.encode(YY,QY,lY,bY).finally((()=>{this.encoding=!1}))}async encode(YY,QY,bY,lY){try{const[HY,vY]=await Promise.all([null!==QY&&void 0!==QY?QY:this.encodeFull(YY),bY.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(vY.size);const qY=vY.size<=8192?await vY.arrayBuffer():null;this.post({type:"still",bytes:HY,small:qY,atMs:lY},null===qY?[HY]:[HY,qY])}catch(HY){this.fail(HY)}}async encodeFull(YY){const QY=await YY.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(QY.size),QY.arrayBuffer()}fail(YY){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",YY)}}function oY(YY,QY,bY,lY){const HY=Math.min(lY,QY),vY=Math.max(1,Math.round(bY*HY/QY)),qY=new OffscreenCanvas(HY,vY),BY=qY.getContext("2d");if(null===BY)throw new Error("no 2D context");return BY.drawImage(YY,0,0,HY,vY),qY}class FY{constructor(YY,QY){this.plan=YY,this.post=QY,this.ladder=ZY(),this.clock=new vY,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new CY(QY)}handleFrame(YY,QY,bY){if(this.clock.noteArrival(QY/1e3),this.stopped||this.encoding||this.hidden)return void YY.close();const lY=this.clock.recordingMs(QY),HY=this.pack,vY=null===HY||this.endsPack(HY,lY)?this.ladder.step.width:HY.maxWidth;let qY;try{if(qY=oY(YY,YY.width,YY.height,vY),function(YY){const QY=oY(YY,YY.width,YY.height,16),bY=QY.getContext("2d");if(null===bY)return!1;const{data:lY}=bY.getImageData(0,0,QY.width,QY.height);for(let HY=0;HY<lY.length;HY+=4)if(0!==lY[HY]||0!==lY[HY+1]||0!==lY[HY+2])return!1;return!0}(qY))return void(null!==HY&&this.endsPack(HY,lY)&&this.flush())}catch(BY){return void this.fail(BY)}finally{YY.close()}this.encoding=!0,this.encode(qY,{atMs:lY,timestampUs:QY,maxWidth:vY,generation:this.generation},bY).finally((()=>{this.encoding=!1}))}setHidden(YY){this.hidden=YY,YY&&this.flush()}flush(){this.generation++;const YY=this.pack;if(this.pack=null,null===YY||0===YY.frames.length)return;const QY=this.nextJournalId++,bY=VY(YY.frames);this.post({type:"videoSegmentOpened",journalId:QY}),this.post({type:"videoPart",journalId:QY,index:0,bytes:bY,meta:{startMs:YY.startMs,endMs:YY.lastMs+YY.frameMs,width:YY.width,height:YY.height,codec:"jpeg"},completeUntilUs:YY.lastUs,completeUntilIndex:null},[bY]),this.post({type:"videoSegmentClosed",journalId:QY,parts:1})}endsPack(YY,QY){return QY-YY.startMs>=this.plan.segmentDurationMs||YY.frames.length>=this.plan.maxFrames}async encode(YY,QY,bY){try{const lY=await YY.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});QY.maxWidth===this.ladder.step.width&&this.ladder.record(lY.size);const HY=await lY.arrayBuffer();if(this.stopped)return;null===bY||this.hidden||QY.generation!==this.generation?null===bY&&null!==this.pack&&this.endsPack(this.pack,QY.atMs)&&this.flush():this.add(HY,QY,bY,YY),this.still.offerEncoded(YY,HY,QY.timestampUs,QY.atMs)}catch(lY){this.fail(lY)}}add(YY,QY,bY,lY){var HY;let{atMs:vY,timestampUs:qY,maxWidth:VY}=QY;const yY=BY(YY.byteLength),pY=this.pack;if(null!==pY&&(pY.width!==lY.width||pY.height!==lY.height||this.endsPack(pY,vY)||pY.bytes+yY>this.plan.maxBytes)&&this.flush(),9+yY>this.plan.maxBytes)return;const ZY=null!==(HY=this.pack)&&void 0!==HY?HY:{startMs:vY,lastMs:vY,lastUs:qY,frameMs:0,maxWidth:VY,width:lY.width,height:lY.height,bytes:9,frames:[]};ZY.frames.push({offsetMs:vY-ZY.startMs,bytes:YY}),ZY.bytes+=yY,ZY.lastMs=vY,ZY.lastUs=qY,ZY.frameMs=1e3/bY,this.pack=ZY}fail(YY){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${YY instanceof Error?YY.message:String(YY)}`}))}}const xY="bloxdSessionReplayTails";const KY=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function eY(YY){return new Promise(((QY,bY)=>{YY.onsuccess=()=>{QY(YY.result)},YY.onerror=()=>{bY(YY.error)}}))}function DY(YY){return new Promise(((QY,bY)=>{YY.oncomplete=()=>{QY()},YY.onerror=()=>{bY(YY.error)},YY.onabort=()=>{var QY;bY(null!==(QY=YY.error)&&void 0!==QY?QY:new Error("IndexedDB transaction aborted"))}}))}function GY(YY){return IDBKeyRange.bound([YY],[YY,[]])}function AY(YY,QY){return IDBKeyRange.bound([YY,QY],[YY,QY,[]])}class LY{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(YY){this.write(["recordings"],(QY=>{QY.objectStore("recordings").put(YY)}))}putVideoSequence(YY,QY,bY){this.write(["recordings","videoSequences"],(lY=>{lY.objectStore("recordings").put(YY),lY.objectStore("videoSequences").put({recordingId:YY.recordingId,segmentId:QY,sequence:bY})}))}appendVideo(YY,QY){this.write(["videoHeaders","videoChunks"],(bY=>{bY.objectStore("videoHeaders").put(YY);const lY=bY.objectStore("videoChunks");for(const YY of QY)lY.put(YY)}))}putVideoProgress(YY,QY){this.write(["videoProgress","videoChunks"],(bY=>{if(bY.objectStore("videoProgress").put(YY),QY>0){const{recordingId:lY,segmentId:HY}=YY;bY.objectStore("videoChunks").delete(IDBKeyRange.bound([lY,HY,0],[lY,HY,QY],!1,!0))}}))}removeVideoChunks(YY,QY){this.write(["videoChunks"],(bY=>{bY.objectStore("videoChunks").delete(AY(YY,QY))}))}removeVideo(YY,QY){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(bY=>{bY.objectStore("videoHeaders").delete([YY,QY]),bY.objectStore("videoChunks").delete(AY(YY,QY)),bY.objectStore("videoSequences").delete([YY,QY]),bY.objectStore("videoProgress").delete([YY,QY])}))}putTelemetry(YY){this.write(["telemetry"],(QY=>{QY.objectStore("telemetry").put(YY)}))}removeTelemetry(YY,QY){this.write(["telemetry"],(bY=>{bY.objectStore("telemetry").delete([YY,QY])}))}putDom(YY){this.write(["dom"],(QY=>{QY.objectStore("dom").put(YY)}))}queueDom(YY,QY,bY){this.write(["recordings","dom","domTail"],(lY=>{lY.objectStore("recordings").put(YY),lY.objectStore("dom").put(QY),lY.objectStore("domTail").delete(AY(QY.recordingId,bY))}),(lY=>{console.warn(`Session replay couldn\'t journal page recording chunk ${QY.sequence}; a closing tab may lose it.`,lY),this.write(["recordings","domTail"],(lY=>{lY.objectStore("recordings").put(YY),lY.objectStore("domTail").delete(AY(QY.recordingId,bY))}))}))}putDomTail(YY){this.tailRecordings.add(YY.recordingId),this.write(["domTail"],(QY=>{QY.objectStore("domTail").put(YY)}))}removeDomTail(YY,QY){this.write(["domTail"],(bY=>{bY.objectStore("domTail").delete(AY(YY,QY))}))}removeDom(YY,QY){this.write(["dom"],(bY=>{bY.objectStore("dom").delete([YY,QY])}))}putTimeline(YY){this.write(["timeline"],(QY=>{QY.objectStore("timeline").put(YY)}))}removeTimeline(YY,QY){0!==QY.length&&this.write(["timeline"],(bY=>{const lY=bY.objectStore("timeline");for(const HY of QY)lY.delete([YY,HY])}))}async listRecordings(){const YY=await this.open();return await eY(YY.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(YY){const QY=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),bY=GY(YY.recordingId),lY=YY=>eY(QY.objectStore(YY).getAll(bY)),[HY,vY,qY,BY,VY,yY,pY,ZY]=await Promise.all([lY("videoHeaders"),lY("videoChunks"),lY("videoSequences"),lY("videoProgress"),lY("telemetry"),lY("dom"),lY("domTail"),lY("timeline")]);return{recording:YY,telemetry:VY,dom:yY,domTails:pY,timeline:ZY,video:HY.map((YY=>{var QY,bY,lY;return{header:YY,sequence:null!==(QY=null===(bY=qY.find((QY=>QY.segmentId===YY.segmentId)))||void 0===bY?void 0:bY.sequence)&&void 0!==QY?QY:null,progress:null!==(lY=BY.find((QY=>QY.segmentId===YY.segmentId)))&&void 0!==lY?lY:null,chunks:vY.filter((QY=>QY.segmentId===YY.segmentId))}}))}}async deleteRecording(YY){const QY=(await this.open()).transaction([...KY],"readwrite");QY.objectStore("recordings").delete(YY);for(const bY of KY.slice(1))QY.objectStore(bY).delete(GY(YY));await DY(QY)}async forgetSent(YY,QY){const bY=(await this.open()).transaction([...KY],"readwrite"),{recordingId:lY}=YY;bY.objectStore("recordings").put(YY);for(const HY of QY.videoSegmentIds)bY.objectStore("videoHeaders").delete([lY,HY]),bY.objectStore("videoChunks").delete(AY(lY,HY)),bY.objectStore("videoSequences").delete([lY,HY]),bY.objectStore("videoProgress").delete([lY,HY]);for(const HY of QY.telemetrySequences)bY.objectStore("telemetry").delete([lY,HY]);for(const HY of QY.domSequences)bY.objectStore("dom").delete([lY,HY]);for(const HY of QY.domTailChunks)bY.objectStore("domTail").delete(AY(lY,HY));for(const HY of QY.timelineUuids)bY.objectStore("timeline").delete([lY,HY]);await DY(bY)}write(YY,QY){let bY=arguments.length>2&&void 0!==arguments[2]?arguments[2]:YY=>{this.fail(YY)};if(this.failed)return;const lY=lY=>{try{var HY;const vY=lY.transaction(YY,"readwrite");QY(vY),null===(HY=vY.commit)||void 0===HY||HY.call(vY),DY(vY).catch(bY)}catch(vY){bY(vY)}};null===this.db?this.open().then(lY,(YY=>{this.fail(YY)})):lY(this.db)}fail(YY){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",YY),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const YY=YY=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",YY)};try{const QY=this.db.transaction(["domTail"],"readwrite");for(const YY of this.tailRecordings)QY.objectStore("domTail").delete(GY(YY));DY(QY).catch(YY)}catch(QY){YY(QY)}}open(){return this.opening??=new Promise(((YY,QY)=>{const bY=indexedDB.open(xY,5);bY.onupgradeneeded=YY=>{const QY=bY.result;YY.oldVersion<1&&(QY.createObjectStore("recordings",{keyPath:"recordingId"}),QY.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),QY.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),QY.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),QY.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),YY.oldVersion<2&&QY.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),YY.oldVersion<3&&QY.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),YY.oldVersion<4&&QY.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),QY.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let lY=!1;bY.onblocked=()=>{lY=!0,QY(new Error("An older tab holds the upload journal at an earlier version"))},bY.onsuccess=()=>{lY?bY.result.close():(this.db=bY.result,this.db.onversionchange=()=>{var YY;this.dropTails(),null===(YY=this.db)||void 0===YY||YY.close(),this.db=null,this.opening=null},YY(bY.result))},bY.onerror=()=>{QY(bY.error)}})),this.opening}}const mY=.56,PY=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:mY},{fpsScale:.5,areaScale:mY},{fpsScale:1/3,areaScale:mY},{fpsScale:1/6,areaScale:mY},{fpsScale:0,areaScale:mY}];function rY(YY,QY){const{maxFps:bY,maxMacroblocks:lY}=YY;return{maxFps:Math.max(Math.min(2,bY),Math.round(bY*QY.fpsScale)),maxMacroblocks:Math.max(Math.min(510,lY),Math.floor(lY*QY.areaScale))}}class jY{constructor(){let YY=arguments.length>0&&void 0!==arguments[0]?arguments[0]:PY.length-1;this.lowestLevel=YY,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return PY[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(YY){this.firstSampleMs??=YY.nowMs;const QY=null!==YY.pingMs&&YY.pingMs>300,bY=YY.nowMs-this.firstSampleMs>=3e4;bY&&(null!==YY.gameFps&&YY.gameFps<24||QY)?this.gameStrugglingSinceMs??=YY.nowMs:this.gameStrugglingSinceMs=null,bY&&YY.encoderBackpressureDrops>0?this.backpressureSinceMs??=YY.nowMs:this.backpressureSinceMs=null;const lY=null!==this.backpressureSinceMs&&YY.nowMs-this.backpressureSinceMs>=3e3,HY=lY||null!==this.gameStrugglingSinceMs&&YY.nowMs-this.gameStrugglingSinceMs>=1e4,vY=this.steppedDownForGameFps?45:24,qY=0===YY.encoderBackpressureDrops&&!QY&&(null===YY.gameFps||YY.gameFps>=vY);return HY?(this.healthySinceMs=null,this.level<this.lowestLevel&&YY.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=YY.nowMs,this.lastChangeReason=lY?"encoderBackpressure":QY?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):qY&&0!==this.level?(this.healthySinceMs??=YY.nowMs,YY.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=YY.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function cY(YY,QY){return YY.width===QY.width&&YY.height===QY.height}function hY(YY){return Math.max(2,2*Math.floor(YY/2))}function wY(YY){return Math.ceil(YY.width/16)*Math.ceil(YY.height/16)}function dY(YY,QY,bY){const lY=YY.bitrate*wY(QY)/YY.maxMacroblocks;return bY*Math.min(YY.bitrate,Math.max(YY.minBitrate,lY/bY))}class gY{constructor(YY){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/YY}setMaxFps(YY){const QY=1e3/YY;this.nextDueMs+=QY-this.intervalMs,this.intervalMs=QY}shouldKeep(YY){return!(YY<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=YY-this.nextDueMs>this.intervalMs?YY+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const zY=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],iY=["variable","constant"],uY=["realtime","quality"],OY=["quality","realtime"];class WY{constructor(){this.canvas=null,this.context=null}scale(YY,QY){if(YY.displayWidth===QY.width&&YY.displayHeight===QY.height)return YY;return this.contextFor(QY).drawImage(YY,0,0,QY.width,QY.height),new VideoFrame(this.canvas,{timestamp:YY.timestamp,alpha:"discard"})}contextFor(YY){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(YY.width,YY.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===YY.width&&this.canvas.height===YY.height||(this.canvas.width=YY.width,this.canvas.height=YY.height),this.context}}function tY(YY){if(!YY)throw new Error("Assertion failed.")}const EY=Math.PI/180,UY=(Math.PI,[1,0,0,0,1,0,0,0,1]),NY=YY=>{const QY=YY*EY,bY=Math.round(Math.cos(QY)),lY=Math.round(Math.sin(QY));return[bY,lY,0,-lY,bY,0,0,0,1]},IY=(YY,QY)=>[1,0,0,0,1,0,YY,QY,1],sY=(YY,QY)=>{const bY=new Array(9);for(let lY=0;lY<3;lY++)for(let HY=0;HY<3;HY++)bY[3*lY+HY]=YY[3*lY]*QY[HY]+YY[3*lY+1]*QY[3+HY]+YY[3*lY+2]*QY[6+HY];return bY},nY=YY=>YY&&YY[YY.length-1],MY=YY=>YY>=0&&YY<2**32,aY=YY=>{let QY=0;for(;0===YY.readBits(1)&&QY<32;)QY++;if(QY>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<QY)-1+YY.readBits(QY)},XY=YY=>{const QY=aY(YY);return 0===(1&QY)?-(QY>>1):QY+1>>1},TY=YY=>YY.constructor===Uint8Array?YY:ArrayBuffer.isView(YY)?new Uint8Array(YY.buffer,YY.byteOffset,YY.byteLength):new Uint8Array(YY),RY=YY=>YY.constructor===DataView?YY:ArrayBuffer.isView(YY)?new DataView(YY.buffer,YY.byteOffset,YY.byteLength):new DataView(YY),SY="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let YY=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const QY=new Uint8Array(3*YY.length);let bY=0;for(let lY=0;lY<YY.length;lY++){let HY=YY.charCodeAt(lY);if(HY<128)QY[bY++]=HY;else if(HY<2048)QY[bY++]=192|HY>>6,QY[bY++]=128|63&HY;else if(HY<55296||HY>57343)QY[bY++]=224|HY>>12,QY[bY++]=128|HY>>6&63,QY[bY++]=128|63&HY;else{const vY=lY+1<YY.length?YY.charCodeAt(lY+1):0;HY<56320&&vY>=56320&&vY<=57343?(HY=65536+(HY-55296<<10)+(vY-56320),lY++,QY[bY++]=240|HY>>18,QY[bY++]=128|HY>>12&63,QY[bY++]=128|HY>>6&63,QY[bY++]=128|63&HY):(QY[bY++]=239,QY[bY++]=191,QY[bY++]=189)}}return QY.slice(0,bY)}},JY=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new SY),kY={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},YQ={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},QQ={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},bQ=YY=>!YY||null==YY.primaries&&null==YY.transfer&&null==YY.matrix&&null==YY.fullRange,lQ=YY=>YY instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&YY instanceof SharedArrayBuffer||ArrayBuffer.isView(YY);class HQ{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let YY;const QY=new Promise((QY=>{let bY=!1;YY=()=>{bY||(QY(),this.pending--,bY=!0)}})),bY=this.currentPromise;return this.currentPromise=QY,this.pending++,await bY,YY}}const vQ=()=>{let YY,QY;return{promise:new Promise(((bY,lY)=>{YY=bY,QY=lY})),resolve:YY,reject:QY}},qQ=YY=>{throw new Error(`Unexpected value: ${YY}`)},BQ=(YY,QY,bY,lY)=>{bY>>>=0,bY&=16777215,lY?(YY.setUint8(QY,255&bY),YY.setUint8(QY+1,bY>>>8&255),YY.setUint8(QY+2,bY>>>16&255)):(YY.setUint8(QY,bY>>>16&255),YY.setUint8(QY+1,bY>>>8&255),YY.setUint8(QY+2,255&bY))},VQ="und",yQ=YY=>{let QY=0;for(;0!==YY;)YY&=YY-1,QY++;return QY},pQ=/^[a-z]{3}$/,ZQ=1e6*(1+Number.EPSILON);const fQ=(async()=>{})().constructor,CQ=YY=>YY instanceof fQ||YY instanceof Promise||"function"===typeof YY?.then,oQ=function*(YY){for(const QY in YY){const bY=YY[QY];void 0!==bY&&(yield{key:QY,value:bY})}},FQ=YY=>"number"===typeof YY&&!Number.isNaN(YY),xQ=YY=>{tY(Number.isInteger(YY.num)),tY(Number.isInteger(YY.den)),tY(0!==YY.den);let QY=Math.abs(YY.num),bY=Math.abs(YY.den);for(;0!==bY;){const YY=QY%bY;QY=bY,bY=YY}const lY=QY||1;return{num:YY.num/lY,den:YY.den/lY}};new Map,new Map;const KQ=YY=>Array.isArray(YY)?YY:[YY];class eQ{constructor(){this._listeners=new Map}on(YY,QY,bY){this._listeners.has(YY)||this._listeners.set(YY,new Set);const lY={lZ:QY,once:bY?.once??!1};return this._listeners.get(YY).add(lY),()=>{this._listeners.get(YY)?.delete(lY)}}_emit(){for(var YY=arguments.length,QY=new Array(YY),bY=0;bY<YY;bY++)QY[bY]=arguments[bY];const[lY,HY]=QY,vY=this._listeners.get(lY);if(vY)for(const BY of vY){try{BY.lZ(HY)}catch(qY){console.error(qY)}BY.once&&vY.delete(BY)}}}const DQ=YY=>null!==YY&&"object"===typeof YY&&Object.getPrototypeOf(YY)===Object.prototype&&Object.values(YY).every((YY=>"string"===typeof YY));class GQ{constructor(YY,QY){if(this.data=YY,this.mimeType=QY,!(YY instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof QY)throw new TypeError("mimeType must be a string.")}}class AQ{constructor(YY,QY,bY,lY){if(this.data=YY,this.mimeType=QY,this.name=bY,this.description=lY,!(YY instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==QY&&"string"!==typeof QY)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==bY&&"string"!==typeof bY)throw new TypeError("name, when provided, must be a string.");if(void 0!==lY&&"string"!==typeof lY)throw new TypeError("description, when provided, must be a string.")}}class LQ{constructor(YY){this.bytes=YY,this.pos=0}seekToByte(YY){this.pos=8*YY}readBit(){const YY=Math.floor(this.pos/8),QY=this.bytes[YY]??0,bY=7-(7&this.pos),lY=(QY&1<<bY)>>bY;return this.pos++,lY}readBits(YY){if(1===YY)return this.readBit();let QY=0;for(let bY=0;bY<YY;bY++)QY<<=1,QY|=this.readBit();return QY}writeBits(YY,QY){const bY=this.pos+YY;for(let lY=this.pos;lY<bY;lY++){const YY=Math.floor(lY/8);let HY=this.bytes[YY];const vY=7-(7&lY);HY&=~(1<<vY),HY|=(QY&1<<bY-lY-1)>>bY-lY-1<<vY,this.bytes[YY]=HY}this.pos=bY}copyBits(YY,QY){let bY=0;for(;bY<YY-7;bY+=8)this.writeBits(8,QY.readBits(8));const lY=YY-bY;lY>0&&this.writeBits(lY,QY.readBits(lY))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const YY=this.pos/8,QY=this.bytes[YY]??0;return this.pos+=8,QY}skipBits(YY){this.pos+=YY}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const YY=new LQ(this.bytes);return YY.pos=this.pos,YY}}const mQ=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],PQ=[-1,1,2,3,4,5,6,8],rQ=YY=>{const QY=5===YY.objectType||29===YY.objectType,bY=29===YY.objectType,lY=QY?YY.outputSampleRate/2:YY.outputSampleRate,HY=bY?1:YY.outputNumberOfChannels,vY=PQ.indexOf(HY);if(-1===vY)throw new TypeError(`Unsupported number of channels: ${YY.outputNumberOfChannels}`);let qY=16;YY.objectType>=32&&(qY+=6),15===hQ(lY)&&(qY+=24),QY&&(qY+=9,15===hQ(YY.outputSampleRate)&&(qY+=24));const BY=Math.ceil(qY/8),VY=new Uint8Array(BY),yY=new LQ(VY);return jQ(yY,YY.objectType),cQ(yY,lY),yY.writeBits(4,vY),QY&&(cQ(yY,YY.outputSampleRate),jQ(yY,2)),yY.writeBits(3,0),VY},jQ=(YY,QY)=>{QY<32?YY.writeBits(5,QY):(YY.writeBits(5,31),YY.writeBits(6,QY-32))},cQ=(YY,QY)=>{const bY=hQ(QY);YY.writeBits(4,bY),15===bY&&YY.writeBits(24,QY)},hQ=YY=>{const QY=mQ.indexOf(YY);return-1===QY?15:QY};var wQ;!function(YY){YY[YY.Silent=0]="Silent",YY[YY.Errors=1]="Errors",YY[YY.Warnings=2]="Warnings",YY[YY.Info=3]="Info"}(wQ||(wQ={}));class dQ{constructor(){}static get level(){return dQ._level}static set level(YY){if(YY!==wQ.Silent&&YY!==wQ.Errors&&YY!==wQ.Warnings&&YY!==wQ.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");dQ._level=YY}static get _emitter(){return dQ._emitterInstance??=new eQ}static on(YY,QY,bY){return dQ._emitter.on(YY,QY,bY)}static _error(){for(var YY=arguments.length,QY=new Array(YY),bY=0;bY<YY;bY++)QY[bY]=arguments[bY];dQ._emitter._emit("error",QY),dQ._level>=wQ.Errors&&console.error(...QY)}static _warn(){for(var YY=arguments.length,QY=new Array(YY),bY=0;bY<YY;bY++)QY[bY]=arguments[bY];dQ._emitter._emit("warn",QY),dQ._level>=wQ.Warnings&&console.warn(...QY)}static _info(){for(var YY=arguments.length,QY=new Array(YY),bY=0;bY<YY;bY++)QY[bY]=arguments[bY];dQ._emitter._emit("info",QY),dQ._level>=wQ.Info&&console.info(...QY)}}dQ._level=wQ.Info,dQ._emitterInstance=null;const gQ=[48e3,44100,32e3],zQ=[24e3,22050,16e3],iQ="Mediabunny v1.61.3";var uQ,OQ;!function(YY){YY[YY.NON_IDR_SLICE=1]="NON_IDR_SLICE",YY[YY.SLICE_DPA=2]="SLICE_DPA",YY[YY.SLICE_DPB=3]="SLICE_DPB",YY[YY.SLICE_DPC=4]="SLICE_DPC",YY[YY.IDR=5]="IDR",YY[YY.SEI=6]="SEI",YY[YY.SPS=7]="SPS",YY[YY.PPS=8]="PPS",YY[YY.AUD=9]="AUD",YY[YY.SPS_EXT=13]="SPS_EXT"}(uQ||(uQ={})),function(YY){YY[YY.RASL_N=8]="RASL_N",YY[YY.RASL_R=9]="RASL_R",YY[YY.BLA_W_LP=16]="BLA_W_LP",YY[YY.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",YY[YY.VPS_NUT=32]="VPS_NUT",YY[YY.SPS_NUT=33]="SPS_NUT",YY[YY.PPS_NUT=34]="PPS_NUT",YY[YY.AUD_NUT=35]="AUD_NUT",YY[YY.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",YY[YY.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(OQ||(OQ={}));const WQ=function*(YY){let QY=0,bY=-1;for(;QY<YY.length-2;){const lY=YY.indexOf(0,QY);if(-1===lY||lY>=YY.length-2)break;QY=lY;let HY=0;QY+3<YY.length&&0===YY[QY+1]&&0===YY[QY+2]&&1===YY[QY+3]?HY=4:0===YY[QY+1]&&1===YY[QY+2]&&(HY=3),0!==HY?(-1!==bY&&QY>bY&&(yield{offset:bY,length:QY-bY}),bY=QY+HY,QY=bY):QY++}-1!==bY&&bY<YY.length&&(yield{offset:bY,length:YY.length-bY})},tQ=YY=>31&YY,EQ=YY=>{const QY=[],bY=YY.length;for(let lY=0;lY<bY;lY++)lY+2<bY&&0===YY[lY]&&0===YY[lY+1]&&3===YY[lY+2]?(QY.push(0,0),lY+=2):QY.push(YY[lY]);return new Uint8Array(QY)},UQ=(new Uint8Array([0,0,0,1]),(YY,QY)=>{const bY=YY.reduce(((YY,bY)=>YY+QY+bY.byteLength),0),lY=new Uint8Array(bY);let HY=0;for(const vY of YY){const YY=new DataView(lY.buffer,lY.byteOffset,lY.byteLength);switch(QY){case 1:YY.setUint8(HY,vY.byteLength);break;case 2:YY.setUint16(HY,vY.byteLength,!1);break;case 3:BQ(YY,HY,vY.byteLength,!1);break;case 4:YY.setUint32(HY,vY.byteLength,!1)}HY+=QY,lY.set(vY,HY),HY+=vY.byteLength}return lY}),NQ=YY=>{try{const QY=[],bY=[],lY=[];for(const BY of WQ(YY)){const HY=YY.subarray(BY.offset,BY.offset+BY.length),vY=tQ(HY[0]);vY===uQ.SPS?QY.push(HY):vY===uQ.PPS?bY.push(HY):vY===uQ.SPS_EXT&&lY.push(HY)}if(0===QY.length)return null;if(0===bY.length)return null;const HY=QY[0],vY=sQ(HY);tY(null!==vY);const qY=100===vY.profileIdc||110===vY.profileIdc||122===vY.profileIdc||144===vY.profileIdc;return{configurationVersion:1,avcProfileIndication:vY.profileIdc,profileCompatibility:vY.constraintFlags,avcLevelIndication:vY.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:QY,pictureParameterSets:bY,chromaFormat:qY?vY.chromaFormatIdc:null,bitDepthLumaMinus8:qY?vY.bitDepthLumaMinus8:null,bitDepthChromaMinus8:qY?vY.bitDepthChromaMinus8:null,sequenceParameterSetExt:qY?lY:null}}catch(QY){return dQ._error("Error building AVC Decoder Configuration Record:",QY),null}},IQ={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},sQ=YY=>{try{const QY=EQ(YY),bY=new LQ(QY);bY.skipBits(1),bY.skipBits(2);if(7!==bY.readBits(5))return null;const lY=bY.readAlignedByte(),HY=bY.readAlignedByte(),vY=bY.readAlignedByte();aY(bY);let qY=1,BY=0,VY=0,yY=0;if(100===lY||110===lY||122===lY||244===lY||44===lY||83===lY||86===lY||118===lY||128===lY){qY=aY(bY),3===qY&&(yY=bY.readBits(1)),BY=aY(bY),VY=aY(bY),bY.skipBits(1);if(bY.readBits(1))for(let YY=0;YY<(3!==qY?8:12);YY++){if(bY.readBits(1)){const QY=YY<6?16:64;let lY=8,HY=8;for(let YY=0;YY<QY;YY++){if(0!==HY){HY=(lY+XY(bY)+256)%256}lY=0===HY?lY:HY}}}}aY(bY);const pY=aY(bY);if(0===pY)aY(bY);else if(1===pY){bY.skipBits(1),XY(bY),XY(bY);const YY=aY(bY);for(let QY=0;QY<YY;QY++)XY(bY)}aY(bY),bY.skipBits(1);const ZY=aY(bY),fY=aY(bY),CY=16*(ZY+1),oY=16*(fY+1);let FY=CY,xY=oY;const KY=bY.readBits(1);KY||bY.skipBits(1),bY.skipBits(1);if(bY.readBits(1)){const YY=aY(bY),QY=aY(bY),lY=aY(bY),HY=aY(bY);let vY,BY;if(0===(0===yY?qY:0))vY=1,BY=2-KY;else{vY=3===qY?1:2,BY=(1===qY?2:1)*(2-KY)}FY-=vY*(YY+QY),xY-=BY*(lY+HY)}let eY=2,DY=2,GY=2,AY=0,LY={num:1,den:1},mY=null,PY=null,rY=null,jY=null;const cY=bY.pos;if(bY.readBits(1)){if(bY.readBits(1)){const YY=bY.readBits(8);if(255===YY)LY={num:bY.readBits(16),den:bY.readBits(16)};else{const QY=IQ[YY];QY&&(LY=QY)}}bY.readBits(1)&&bY.skipBits(1);if(bY.readBits(1)){bY.skipBits(3),AY=bY.readBits(1);bY.readBits(1)&&(eY=bY.readBits(8),DY=bY.readBits(8),GY=bY.readBits(8))}bY.readBits(1)&&(aY(bY),aY(bY));bY.readBits(1)&&(bY.skipBits(32),bY.skipBits(32),bY.skipBits(1));const YY=bY.readBits(1);YY&&nQ(bY);const QY=bY.readBits(1);QY&&nQ(bY),(YY||QY)&&bY.skipBits(1),bY.skipBits(1),rY=bY.pos,jY=bY.readBits(1),jY&&(bY.skipBits(1),aY(bY),aY(bY),aY(bY),aY(bY),mY=aY(bY),PY=aY(bY))}if(null===mY){tY(null===PY);if(44!==lY&&86!==lY&&100!==lY&&110!==lY&&122!==lY&&244!==lY||!(16&HY)){const YY=ZY+1,QY=(2-KY)*(fY+1),bY=Lb.find((YY=>YY.level>=vY))??nY(Lb),lY=Math.min(Math.floor(bY.maxDpbMbs/(YY*QY)),16);mY=lY,PY=lY}else mY=0,PY=0}return tY(null!==PY),{emulationUnpreventedBytes:QY,profileIdc:lY,constraintFlags:HY,levelIdc:vY,frameMbsOnlyFlag:KY,chromaFormatIdc:qY,bitDepthLumaMinus8:BY,bitDepthChromaMinus8:VY,codedWidth:CY,codedHeight:oY,displayWidth:FY,displayHeight:xY,pixelAspectRatio:LY,colourPrimaries:eY,matrixCoefficients:GY,transferCharacteristics:DY,fullRangeFlag:AY,numReorderFrames:mY,maxDecFrameBuffering:PY,vuiParametersFlagBitOffset:cY,bitstreamRestrictionFlagBitOffset:rY,bitstreamRestrictionFlag:jY}}catch(QY){return dQ._error("Error parsing AVC SPS:",QY),null}},nQ=YY=>{const QY=aY(YY);YY.skipBits(4),YY.skipBits(4);for(let bY=0;bY<=QY;bY++)aY(YY),aY(YY),YY.skipBits(1);YY.skipBits(5),YY.skipBits(5),YY.skipBits(5),YY.skipBits(5)},MQ=YY=>YY>>1&63,aQ=YY=>{try{const QY=[],bY=[],lY=[],HY=[];for(const VY of WQ(YY)){const vY=YY.subarray(VY.offset,VY.offset+VY.length),qY=MQ(vY[0]);qY===OQ.VPS_NUT?QY.push(vY):qY===OQ.SPS_NUT?bY.push(vY):qY===OQ.PPS_NUT?lY.push(vY):qY!==OQ.PREFIX_SEI_NUT&&qY!==OQ.SUFFIX_SEI_NUT||HY.push(vY)}if(0===bY.length||0===lY.length)return null;const vY=(YY=>{try{const QY=new LQ(EQ(YY));QY.skipBits(16),QY.readBits(4);const bY=QY.readBits(3),lY=QY.readBits(1),{general_profile_space:HY,general_tier_flag:vY,general_profile_idc:qY,general_profile_compatibility_flags:BY,general_constraint_indicator_flags:VY,general_level_idc:yY}=XQ(QY,bY);aY(QY);const pY=aY(QY);let ZY=0;3===pY&&(ZY=QY.readBits(1));const fY=aY(QY),CY=aY(QY);let oY=fY,FY=CY;if(QY.readBits(1)){const YY=aY(QY),bY=aY(QY),lY=aY(QY),HY=aY(QY);let vY=1,qY=1;const BY=0===ZY?pY:0;1===BY?(vY=2,qY=2):2===BY&&(vY=2,qY=1),oY-=(YY+bY)*vY,FY-=(lY+HY)*qY}const xY=aY(QY),KY=aY(QY);aY(QY);const eY=QY.readBits(1);let DY=0;for(let YY=eY?0:bY;YY<=bY;YY++)aY(QY),DY=aY(QY),aY(QY);aY(QY),aY(QY),aY(QY),aY(QY),aY(QY),aY(QY),QY.readBits(1)&&QY.readBits(1)&&TQ(QY),QY.skipBits(1),QY.skipBits(1),QY.readBits(1)&&(QY.skipBits(4),QY.skipBits(4),aY(QY),aY(QY),QY.skipBits(1));const GY=aY(QY);if(RQ(QY,GY),QY.readBits(1)){const YY=aY(QY);for(let bY=0;bY<YY;bY++)aY(QY),QY.skipBits(1)}QY.skipBits(1),QY.skipBits(1);let AY=2,LY=2,mY=2,PY=0,rY=0,jY={num:1,den:1};if(QY.readBits(1)){const YY=JQ(QY,bY);jY=YY.pixelAspectRatio,AY=YY.colourPrimaries,LY=YY.transferCharacteristics,mY=YY.matrixCoefficients,PY=YY.fullRangeFlag,rY=YY.minSpatialSegmentationIdc}return{displayWidth:oY,displayHeight:FY,pixelAspectRatio:jY,colourPrimaries:AY,transferCharacteristics:LY,matrixCoefficients:mY,fullRangeFlag:PY,maxDecFrameBuffering:DY+1,spsMaxSubLayersMinus1:bY,spsTemporalIdNestingFlag:lY,generalProfileSpace:HY,generalTierFlag:vY,generalProfileIdc:qY,generalProfileCompatibilityFlags:BY,generalConstraintIndicatorFlags:VY,generalLevelIdc:yY,chromaFormatIdc:pY,bitDepthLumaMinus8:xY,bitDepthChromaMinus8:KY,minSpatialSegmentationIdc:rY}}catch(QY){return dQ._error("Error parsing HEVC SPS:",QY),null}})(bY[0]);if(!vY)return null;let qY=0;if(lY.length>0){const YY=lY[0],QY=new LQ(EQ(YY));QY.skipBits(16),aY(QY),aY(QY),QY.skipBits(1),QY.skipBits(1),QY.skipBits(3),QY.skipBits(1),QY.skipBits(1),aY(QY),aY(QY),XY(QY),QY.skipBits(1),QY.skipBits(1),QY.readBits(1)&&aY(QY),XY(QY),XY(QY),QY.skipBits(1),QY.skipBits(1),QY.skipBits(1),QY.skipBits(1);const bY=QY.readBits(1),HY=QY.readBits(1);qY=bY||HY?bY&&!HY?2:!bY&&HY?3:0:0}const BY=[...QY.length?[{arrayCompleteness:1,nalUnitType:OQ.VPS_NUT,nalUnits:QY}]:[],...bY.length?[{arrayCompleteness:1,nalUnitType:OQ.SPS_NUT,nalUnits:bY}]:[],...lY.length?[{arrayCompleteness:1,nalUnitType:OQ.PPS_NUT,nalUnits:lY}]:[],...HY.length?[{arrayCompleteness:1,nalUnitType:MQ(HY[0][0]),nalUnits:HY}]:[]];return{configurationVersion:1,generalProfileSpace:vY.generalProfileSpace,generalTierFlag:vY.generalTierFlag,generalProfileIdc:vY.generalProfileIdc,generalProfileCompatibilityFlags:vY.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:vY.generalConstraintIndicatorFlags,generalLevelIdc:vY.generalLevelIdc,minSpatialSegmentationIdc:vY.minSpatialSegmentationIdc,parallelismType:qY,chromaFormatIdc:vY.chromaFormatIdc,bitDepthLumaMinus8:vY.bitDepthLumaMinus8,bitDepthChromaMinus8:vY.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:vY.spsMaxSubLayersMinus1+1,temporalIdNested:vY.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:BY}}catch(QY){return dQ._error("Error building HEVC Decoder Configuration Record:",QY),null}},XQ=(YY,QY)=>{const bY=YY.readBits(2),lY=YY.readBits(1),HY=YY.readBits(5);let vY=0;for(let pY=0;pY<32;pY++)vY=vY<<1|YY.readBits(1);const qY=new Uint8Array(6);for(let pY=0;pY<6;pY++)qY[pY]=YY.readBits(8);const BY=YY.readBits(8),VY=[],yY=[];for(let pY=0;pY<QY;pY++)VY.push(YY.readBits(1)),yY.push(YY.readBits(1));if(QY>0)for(let pY=QY;pY<8;pY++)YY.skipBits(2);for(let pY=0;pY<QY;pY++)VY[pY]&&YY.skipBits(88),yY[pY]&&YY.skipBits(8);return{general_profile_space:bY,general_tier_flag:lY,general_profile_idc:HY,general_profile_compatibility_flags:vY,general_constraint_indicator_flags:qY,general_level_idc:BY}},TQ=YY=>{for(let QY=0;QY<4;QY++)for(let bY=0;bY<(3===QY?2:6);bY++){if(YY.readBits(1)){const bY=Math.min(64,1<<4+(QY<<1));QY>1&&XY(YY);for(let QY=0;QY<bY;QY++)XY(YY)}else aY(YY)}},RQ=(YY,QY)=>{const bY=[];for(let lY=0;lY<QY;lY++)bY[lY]=SQ(YY,lY,QY,bY)},SQ=(YY,QY,bY,lY)=>{let HY=0,vY=0,qY=0;if(0!==QY&&(vY=YY.readBits(1)),vY){if(QY===bY){qY=QY-(aY(YY)+1)}else qY=QY-1;YY.readBits(1),aY(YY);const vY=lY[qY]??0;for(let QY=0;QY<=vY;QY++){YY.readBits(1)||YY.readBits(1)}HY=lY[qY]}else{const QY=aY(YY),bY=aY(YY);for(let lY=0;lY<QY;lY++)aY(YY),YY.readBits(1);for(let lY=0;lY<bY;lY++)aY(YY),YY.readBits(1);HY=QY+bY}return HY},JQ=(YY,QY)=>{let bY=2,lY=2,HY=2,vY=0,qY=0,BY={num:1,den:1};if(YY.readBits(1)){const QY=YY.readBits(8);if(255===QY)BY={num:YY.readBits(16),den:YY.readBits(16)};else{const YY=IQ[QY];YY&&(BY=YY)}}return YY.readBits(1)&&YY.readBits(1),YY.readBits(1)&&(YY.readBits(3),vY=YY.readBits(1),YY.readBits(1)&&(bY=YY.readBits(8),lY=YY.readBits(8),HY=YY.readBits(8))),YY.readBits(1)&&(aY(YY),aY(YY)),YY.readBits(1),YY.readBits(1),YY.readBits(1),YY.readBits(1)&&(aY(YY),aY(YY),aY(YY),aY(YY)),YY.readBits(1)&&(YY.readBits(32),YY.readBits(32),YY.readBits(1)&&aY(YY),YY.readBits(1)&&kQ(YY,!0,QY)),YY.readBits(1)&&(YY.readBits(1),YY.readBits(1),YY.readBits(1),qY=aY(YY),aY(YY),aY(YY),aY(YY),aY(YY)),{pixelAspectRatio:BY,colourPrimaries:bY,transferCharacteristics:lY,matrixCoefficients:HY,fullRangeFlag:vY,minSpatialSegmentationIdc:qY}},kQ=(YY,QY,bY)=>{let lY=!1,HY=!1,vY=!1;QY&&(lY=1===YY.readBits(1),HY=1===YY.readBits(1),(lY||HY)&&(vY=1===YY.readBits(1),vY&&(YY.readBits(8),YY.readBits(5),YY.readBits(1),YY.readBits(5)),YY.readBits(4),YY.readBits(4),vY&&YY.readBits(4),YY.readBits(5),YY.readBits(5),YY.readBits(5)));for(let qY=0;qY<=bY;qY++){let QY=!0;1===YY.readBits(1)||(QY=1===YY.readBits(1));let bY=!1;QY?aY(YY):bY=1===YY.readBits(1);let qY=1;if(!bY){qY=aY(YY)+1}lY&&Yb(YY,qY,vY),HY&&Yb(YY,qY,vY)}},Yb=(YY,QY,bY)=>{for(let lY=0;lY<QY;lY++)aY(YY),aY(YY),bY&&(aY(YY),aY(YY)),YY.readBits(1)};var Qb;!function(YY){YY[YY.audAllowed=0]="audAllowed",YY[YY.beforeFirstVcl=1]="beforeFirstVcl",YY[YY.afterFirstVcl=2]="afterFirstVcl",YY[YY.eoBitstreamAllowed=3]="eoBitstreamAllowed",YY[YY.noMoreDataAllowed=4]="noMoreDataAllowed"}(Qb||(Qb={}));const bb=YY=>{const QY=RY(YY),bY=QY.getUint8(9),lY=QY.getUint16(10,!0),HY=QY.getUint32(12,!0),vY=QY.getInt16(16,!0),qY=QY.getUint8(18);let BY=null;return qY&&(BY=YY.subarray(19,21+bY)),{outputChannelCount:bY,preSkip:lY,inputSampleRate:HY,outputGain:vY,channelMappingFamily:qY,channelMappingTable:BY}};var lb;!function(YY){YY[YY.STREAMINFO=0]="STREAMINFO",YY[YY.VORBIS_COMMENT=4]="VORBIS_COMMENT",YY[YY.PICTURE=6]="PICTURE"}(lb||(lb={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const Hb=[1,2,3,6],vb=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],qb=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Bb=[16,16,20,20,0,24,24,0],Vb=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],yb=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],pb=[32e3,44100,48e3,0],Zb=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],fb=[512,1024,2048,4096],Cb=YY=>{const QY=ob(YY),bY=RY(YY);let lY=QY?4*Math.ceil(QY.frameSize/4):0,HY=null;for(;lY+4<=YY.length&&1683496997===bY.getUint32(lY);){const QY=Fb(YY.subarray(lY));if(!QY)break;HY??=QY,lY+=QY.frameSize}if(QY)return{frameSize:HY?lY:QY.frameSize,sampleRate:QY.sampleRate,numberOfChannels:QY.numberOfChannels,sampleCount:QY.sampleCount,channelLayout:QY.channelLayout,pcmResolution:QY.pcmResolution,bitRate:QY.bitRate,core:QY,hasExtensions:null!==HY};if(!HY?.asset)return null;const{asset:vY}=HY;return{frameSize:lY,sampleRate:vY.sampleRate,numberOfChannels:vY.numberOfChannels,sampleCount:vY.sampleCount,channelLayout:vY.channelLayout,pcmResolution:vY.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},ob=YY=>{if(YY.length<18)return null;if(127!==YY[0]||254!==YY[1]||128!==YY[2]||1!==YY[3])return null;const QY=new LQ(YY);if(QY.skipBits(32),QY.skipBits(1),31!==QY.readBits(5))return null;const bY=QY.readBits(1),lY=QY.readBits(7)+1;if(lY%8!==0)return null;const HY=QY.readBits(14)+1;if(HY<96)return null;const vY=QY.readBits(6);if(vY>=Vb.length)return null;const qY=vb[QY.readBits(4)];if(0===qY)return null;const BY=qb[QY.readBits(5)];if(0!==QY.readBits(1))return null;QY.skipBits(4),QY.skipBits(5);const VY=QY.readBits(2);if(3===VY)return null;QY.skipBits(1),bY&&QY.skipBits(16),QY.skipBits(7);const yY=Bb[QY.readBits(3)];if(0===yY)return null;const pY=0!==VY;return{frameSize:HY,sampleRate:qY,numberOfChannels:Vb[vY]+(pY?1:0),sampleCount:32*lY,channelLayout:yb[vY]|(pY?8:0),amode:vY,lfePresent:pY,bitRate:BY,pcmResolution:yY}},Fb=YY=>{if(YY.length<10)return null;if(100!==YY[0]||88!==YY[1]||32!==YY[2]||37!==YY[3])return null;const QY=new LQ(YY);QY.skipBits(32),QY.skipBits(8);const bY=QY.readBits(2),lY=QY.readBits(1),HY=8+4*lY,vY=16+4*lY;QY.skipBits(HY);const qY=QY.readBits(vY)+1,BY={frameSize:qY,asset:null};if(!QY.readBits(1))return BY;const VY=pb[QY.readBits(2)],yY=512*(QY.readBits(3)+1);QY.readBits(1)&&QY.skipBits(36);const pY=QY.readBits(3)+1,ZY=QY.readBits(3)+1,fY=[];for(let KY=0;KY<pY;KY++)fY.push(QY.readBits(bY+1));for(const KY of fY)QY.skipBits(8*yQ(KY));if(QY.readBits(1)){QY.skipBits(2);const YY=QY.readBits(2)+1<<2,bY=QY.readBits(2)+1;QY.skipBits(bY*YY)}for(let KY=0;KY<ZY;KY++)QY.skipBits(vY);QY.skipBits(9),QY.skipBits(3),QY.readBits(1)&&QY.skipBits(4),QY.readBits(1)&&QY.skipBits(24),QY.readBits(1)&&QY.skipBits(8*(QY.readBits(10)+1));const CY=QY.readBits(5)+1,oY=Zb[QY.readBits(4)],FY=QY.readBits(8)+1;let xY=0;if(QY.readBits(1)&&(FY>2&&QY.skipBits(1),FY>6&&QY.skipBits(1),QY.readBits(1))){const YY=QY.readBits(2)+1<<2;xY=QY.readBits(YY)}return 0===VY||QY.getBitsLeft()<0?BY:{frameSize:qY,asset:{sampleRate:oY,numberOfChannels:FY,sampleCount:Math.round(yY*oY/VY),channelLayout:xY,pcmResolution:CY}}},xb=YY=>{const QY=new Uint8Array(20),bY=RY(QY);bY.setUint32(0,YY.sampleRate),bY.setUint32(4,YY.bitRate),bY.setUint32(8,YY.bitRate),QY[12]=YY.pcmResolution;const lY=YY.core&&!YY.hasExtensions?1:0,HY=new LQ(QY);return HY.seekToByte(13),HY.writeBits(2,Math.max(fb.indexOf(YY.sampleCount),0)),HY.writeBits(5,lY),HY.writeBits(1,YY.core?.lfePresent?1:0),HY.writeBits(6,YY.core?.amode??0),HY.writeBits(14,YY.core?YY.core.frameSize-1:0),HY.writeBits(1,0),HY.writeBits(3,0),HY.writeBits(16,YY.channelLayout),HY.writeBits(1,0),HY.writeBits(1,0),HY.writeBits(1,0),HY.writeBits(5,0),QY},Kb=["avc","hevc","vp9","av1","vp8","prores"],eb=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Db=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],Gb=[...Db,...eb],Ab=["webvtt"],Lb=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],mb=["ap4x","ap4h","apch","apcn","apcs","apco"],Pb=["dtsc","dtsh","dtsl","dtse"],rb=YY=>{const QY=YY.split("."),bY=Number(QY[1]),lY=QY[2],HY=(bY<<5)+Number(lY.slice(0,-1)),vY="H"===lY.slice(-1)?1:0,qY=Number(QY[3]);return[129,HY,(vY<<7)+((8===qY?0:1)<<6)+((12===qY?1:0)<<5)+((QY[4]?Number(QY[4]):0)<<4)+((QY[5]?Number(QY[5][0]):1)<<3)+((QY[5]?Number(QY[5][1]):1)<<2)+(QY[5]?Number(QY[5][2]):0),0]},jb=/^pcm-([usf])(\\d+)(be)?$/,cb=YY=>{if(tY(eb.includes(YY)),"ulaw"===YY)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===YY)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const QY=jb.exec(YY);let bY;tY(QY),bY="u"===QY[1]?"unsigned":"s"===QY[1]?"signed":"float";return{dataType:bY,sampleSize:Number(QY[2])/8,littleEndian:"be"!==QY[3],silentValue:"pcm-u8"===YY?128:0}},hb=YY=>YY.startsWith("avc1")||YY.startsWith("avc3")?"avc":YY.startsWith("hev1")||YY.startsWith("hvc1")?"hevc":"vp8"===YY?"vp8":YY.startsWith("vp09")?"vp9":YY.startsWith("av01")?"av1":mb.includes(YY)?"prores":"mp3"===YY||"mp4a.69"===YY||"mp4a.6B"===YY||"mp4a.6b"===YY||"mp4a.40.34"===YY?"mp3":YY.startsWith("mp4a.40.")||"mp4a.67"===YY?"aac":"opus"===YY||"Opus"===YY?"opus":"vorbis"===YY?"vorbis":"flac"===YY?"flac":"ac-3"===YY||"ac3"===YY?"ac3":"ec-3"===YY||"eac3"===YY?"eac3":Pb.includes(YY)?"dts":"ulaw"===YY?"ulaw":"alaw"===YY?"alaw":jb.test(YY)?YY:"webvtt"===YY?"webvtt":null,wb=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...mb],db=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,gb=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,zb=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,ib=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,ub=(YY,QY)=>{if(!YY)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof YY)throw new TypeError("Video chunk metadata must be an object.");if(!YY.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof YY.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof YY.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!wb.some((QY=>YY.decoderConfig.codec.startsWith(QY))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(YY.decoderConfig.codedWidth)||YY.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(YY.decoderConfig.codedHeight)||YY.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==YY.decoderConfig.displayAspectWidth&&(!Number.isInteger(YY.decoderConfig.displayAspectWidth)||YY.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==YY.decoderConfig.displayAspectHeight&&(!Number.isInteger(YY.decoderConfig.displayAspectHeight)||YY.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==YY.decoderConfig.displayAspectWidth!==(void 0!==YY.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==YY.decoderConfig.description&&!lQ(YY.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==YY.decoderConfig.colorSpace){const{colorSpace:QY}=YY.decoderConfig;if("object"!==typeof QY)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const bY=Object.keys(kY);if(null!=QY.primaries&&!bY.includes(QY.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${bY.join(", ")}.`);const lY=Object.keys(YQ);if(null!=QY.transfer&&!lY.includes(QY.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${lY.join(", ")}.`);const HY=Object.keys(QQ);if(null!=QY.matrix&&!HY.includes(QY.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${HY.join(", ")}.`);if(null!=QY.fullRange&&"boolean"!==typeof QY.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(YY.decoderConfig.codec.startsWith("avc1")||YY.decoderConfig.codec.startsWith("avc3")){if(!db.test(YY.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(YY.decoderConfig.codec.startsWith("hev1")||YY.decoderConfig.codec.startsWith("hvc1")){if(!gb.test(YY.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(YY.decoderConfig.codec.startsWith("vp8")){if("vp8"!==YY.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(YY.decoderConfig.codec.startsWith("vp09")){if(!zb.test(YY.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(YY.decoderConfig.codec.startsWith("av01")){if(!ib.test(YY.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(mb.some((QY=>YY.decoderConfig.codec.startsWith(QY)))&&!mb.some((QY=>YY.decoderConfig.codec===QY)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${mb.join(", ")}.`);if(null!==QY&&hb(YY.decoderConfig.codec)!==QY)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${YY.decoderConfig.codec}\' does not fit to the track codec \'${QY}\'.`)},Ob=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Wb=(YY,QY)=>{if(!YY)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof YY)throw new TypeError("Audio chunk metadata must be an object.");if(!YY.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof YY.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof YY.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!Ob.some((QY=>YY.decoderConfig.codec.startsWith(QY))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(YY.decoderConfig.sampleRate)||YY.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(YY.decoderConfig.numberOfChannels)||YY.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==YY.decoderConfig.description&&!lQ(YY.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(YY.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==YY.decoderConfig.codec&&"mp4a.6B"!==YY.decoderConfig.codec&&"mp4a.6b"!==YY.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(YY.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(YY.decoderConfig.codec.startsWith("mp3")||YY.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==YY.decoderConfig.codec&&"mp4a.69"!==YY.decoderConfig.codec&&"mp4a.6B"!==YY.decoderConfig.codec&&"mp4a.6b"!==YY.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(YY.decoderConfig.codec.startsWith("opus")){if("opus"!==YY.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(YY.decoderConfig.description&&YY.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(YY.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==YY.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!YY.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(YY.decoderConfig.codec.startsWith("flac")){if("flac"!==YY.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const QY=42;if(!YY.decoderConfig.description||YY.decoderConfig.description.byteLength<QY)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(YY.decoderConfig.codec.startsWith("ac-3")||YY.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==YY.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(YY.decoderConfig.codec.startsWith("ec-3")||YY.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==YY.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(YY.decoderConfig.codec.startsWith("dts")){if(!Pb.includes(YY.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Pb.join(", ")}.`)}else if((YY.decoderConfig.codec.startsWith("pcm")||YY.decoderConfig.codec.startsWith("ulaw")||YY.decoderConfig.codec.startsWith("alaw"))&&!eb.includes(YY.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${eb.join(", ")}).`);if(null!==QY&&hb(YY.decoderConfig.codec)!==QY)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${YY.decoderConfig.codec}\' does not fit to the track codec \'${QY}\'.`)},tb=YY=>{if(!YY)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof YY)throw new TypeError("Subtitle metadata must be an object.");if(!YY.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof YY.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof YY.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var Eb;!function(YY){YY[YY.FrameCount=1]="FrameCount",YY[YY.FileSize=2]="FileSize",YY[YY.Toc=4]="Toc"}(Eb||(Eb={}));class Ub{constructor(YY,QY,bY,lY,HY){this.bytes=YY,this.view=QY,this.offset=bY,this.start=lY,this.end=HY,this.bufferPos=lY-bY}static tempFromBytes(YY){return new Ub(YY,RY(YY),0,0,YY.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(YY){this.bufferPos=YY-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(YY){this.bufferPos+=YY}slice(YY){let QY=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-YY;if(YY<this.start||YY+QY>this.end)throw new RangeError("Slicing outside of original slice.");return new Ub(this.bytes,this.view,this.offset,YY,YY+QY)}}const Nb=(YY,QY)=>{if(YY.filePos<YY.start||YY.filePos+QY>YY.end)throw new RangeError(`Tried reading [${YY.filePos}, ${YY.filePos+QY}), but slice is [${YY.start}, ${YY.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Ib=(YY,QY)=>{Nb(YY,QY);const bY=YY.bytes.subarray(YY.bufferPos,YY.bufferPos+QY);return YY.bufferPos+=QY,bY};var sb,nb;!function(YY){YY[YY.Unsynchronisation=128]="Unsynchronisation",YY[YY.ExtendedHeader=64]="ExtendedHeader",YY[YY.ExperimentalIndicator=32]="ExperimentalIndicator",YY[YY.Footer=16]="Footer"}(sb||(sb={})),function(YY){YY[YY.ISO_8859_1=0]="ISO_8859_1",YY[YY.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",YY[YY.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",YY[YY.UTF_8=3]="UTF_8"}(nb||(nb={}));class Mb{constructor(YY){this.mutex=new HQ,this.trackTimestampInfo=new WeakMap,this.output=YY}onTrackClose(YY){}validateTimestamp(YY,QY,bY){let lY=this.trackTimestampInfo.get(YY);if(lY){if(bY&&(lY.maxTimestampBeforeLastKeyPacket=lY.maxTimestamp),null!==lY.maxTimestampBeforeLastKeyPacket&&QY<lY.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${QY}s, but largest timestamp is ${lY.maxTimestampBeforeLastKeyPacket}s.`);lY.maxTimestamp=Math.max(lY.maxTimestamp,QY)}else{if(!bY)throw new Error("First packet must be a key packet.");lY={maxTimestamp:QY,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(YY,lY)}}}const ab=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const Xb=YY=>{const QY=Math.floor(YY/36e5),bY=Math.floor(YY%36e5/6e4),lY=Math.floor(YY%6e4/1e3),HY=YY%1e3;return QY.toString().padStart(2,"0")+":"+bY.toString().padStart(2,"0")+":"+lY.toString().padStart(2,"0")+"."+HY.toString().padStart(3,"0")};class Tb{constructor(YY){this.writer=YY,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(YY){this.helperView.setUint32(0,YY,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(YY){this.helperView.setUint32(0,Math.floor(YY/2**32),!1),this.helperView.setUint32(4,YY,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(YY){for(let QY=0;QY<YY.length;QY++)this.helperView.setUint8(QY%8,YY.charCodeAt(QY)),QY%8===7&&this.writer.write(this.helper);YY.length%8!==0&&this.writer.write(this.helper.subarray(0,YY.length%8))}writeBox(YY){if(this.offsets.set(YY,this.writer.getPos()),YY.contents&&!YY.children)this.writeBoxHeader(YY,YY.size??YY.contents.byteLength+8),this.writer.write(YY.contents);else{const QY=this.writer.getPos();if(this.writeBoxHeader(YY,0),YY.contents&&this.writer.write(YY.contents),YY.children)for(const HY of YY.children)HY&&this.writeBox(HY);const bY=this.writer.getPos(),lY=YY.size??bY-QY;this.writer.seek(QY),this.writeBoxHeader(YY,lY),this.writer.seek(bY)}}writeBoxHeader(YY,QY){this.writeU32(YY.largeSize?1:QY),this.writeAscii(YY.type),YY.largeSize&&this.writeU64(QY)}measureBoxHeader(YY){return 8+(YY.largeSize?8:0)}patchBox(YY){const QY=this.offsets.get(YY);tY(void 0!==QY);const bY=this.writer.getPos();this.writer.seek(QY),this.writeBox(YY),this.writer.seek(bY)}measureBox(YY){if(YY.contents&&!YY.children){return this.measureBoxHeader(YY)+YY.contents.byteLength}{let QY=this.measureBoxHeader(YY);if(YY.contents&&(QY+=YY.contents.byteLength),YY.children)for(const bY of YY.children)bY&&(QY+=this.measureBox(bY));return QY}}}const Rb=new Uint8Array(8),Sb=new DataView(Rb.buffer),Jb=YY=>[(YY%256+256)%256],kb=YY=>(Sb.setUint16(0,YY,!1),[Rb[0],Rb[1]]),Yl=YY=>(Sb.setInt16(0,YY,!1),[Rb[0],Rb[1]]),Ql=YY=>(Sb.setUint32(0,YY,!1),[Rb[1],Rb[2],Rb[3]]),bl=YY=>(Sb.setUint32(0,YY,!1),[Rb[0],Rb[1],Rb[2],Rb[3]]),ll=YY=>(Sb.setInt32(0,YY,!1),[Rb[0],Rb[1],Rb[2],Rb[3]]),Hl=YY=>(Sb.setUint32(0,Math.floor(YY/2**32),!1),Sb.setUint32(4,YY,!1),[Rb[0],Rb[1],Rb[2],Rb[3],Rb[4],Rb[5],Rb[6],Rb[7]]),vl=YY=>(Sb.setInt32(0,Math.floor(YY/2**32),!1),Sb.setUint32(4,YY,!1),[Rb[0],Rb[1],Rb[2],Rb[3],Rb[4],Rb[5],Rb[6],Rb[7]]),ql=YY=>(Sb.setInt16(0,256*YY,!1),[Rb[0],Rb[1]]),Bl=YY=>(Sb.setInt32(0,65536*YY,!1),[Rb[0],Rb[1],Rb[2],Rb[3]]),Vl=YY=>(Sb.setInt32(0,2**30*YY,!1),[Rb[0],Rb[1],Rb[2],Rb[3]]),yl=(YY,QY)=>{const bY=[];let lY=YY;do{let YY=127&lY;lY>>=7,bY.length>0&&(YY|=128),bY.push(YY),void 0!==QY&&QY--}while(lY>0||QY);return bY.reverse()},pl=function(YY){let QY=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const bY=Array(YY.length).fill(null).map(((QY,bY)=>YY.charCodeAt(bY)));return QY&&bY.push(0),bY},Zl=YY=>[Bl(YY[0]),Bl(YY[1]),Vl(YY[2]),Bl(YY[3]),Bl(YY[4]),Vl(YY[5]),Bl(YY[6]),Bl(YY[7]),Vl(YY[8])],fl=(YY,QY,bY)=>({type:YY,contents:QY&&new Uint8Array(QY.flat(10)),children:bY}),Cl=(YY,QY,bY,lY,HY)=>fl(YY,[Jb(QY),Ql(bY),lY??[]],HY),ol=()=>fl("styp",[pl("iso5"),bl(0),pl("iso5"),pl("iso6"),pl("mp41"),pl("cmfc"),pl("dash")]),Fl=(YY,QY)=>{const bY=Math.max(0,YY.minWrittenTimestamp);let lY=Math.max(0,YY.maxWrittenEndTimestamp-bY);return Number.isFinite(lY)||(lY=0),Cl("sidx",1,0,[bl(1),bl(MH),Hl(XH(bY,MH)),Hl(0),kb(0),kb(1),bl(2147483647&QY),bl(XH(lY,MH)),bl(0)])},xl=YY=>({type:"mdat",largeSize:YY}),Kl=YY=>fl("moov",void 0,[el(YY.creationTime,YY.trackDatas),...YY.trackDatas.map((QY=>Dl(QY,YY.creationTime))),YY.isFragmented?qH(YY.trackDatas):null,GH(YY)]),el=(YY,QY)=>{const bY=Math.max(0,...QY.map((YY=>Math.max(0,XH(TH(YY),MH)+XH(YY.startTimestampOffset??0,MH))))),lY=Math.max(0,...QY.map((YY=>YY.track.id)))+1,HY=!MY(YY)||!MY(bY),vY=HY?Hl:bl;return Cl("mvhd",+HY,0,[vY(YY),vY(YY),bl(MH),vY(bY),Bl(1),ql(1),Array(10).fill(0),Zl(UY),Array(24).fill(0),bl(lY)])},Dl=(YY,QY)=>{const bY=aH(YY),lY=null!==YY.startTimestampOffset&&0!==YY.startTimestampOffset;return fl("trak",void 0,[Gl(YY,QY),lY?Al(YY):null,Ll(YY,QY),void 0!==bY.name?fl("udta",void 0,[fl("name",[...JY.encode(bY.name)])]):null])},Gl=(YY,QY)=>{const bY=Math.max(0,XH(TH(YY),MH)+XH(YY.startTimestampOffset??0,MH)),lY=!MY(QY)||!MY(bY),HY=lY?Hl:bl;let vY;if("video"===YY.type&&YY.track.metadata.transformationMatrix)vY=YY.track.metadata.transformationMatrix;else if("video"===YY.type){const{rotation:QY,flip:bY}=YY.track.metadata;vY=((YY,QY,bY)=>{const[lY,HY,,vY,qY]=YY,BY=Math.abs(lY)*QY+Math.abs(vY)*bY,VY=Math.abs(HY)*QY+Math.abs(qY)*bY;return sY(sY(IY(-QY/2,-bY/2),YY),IY(BY/2,VY/2))})(sY(NY(QY??0),[bY?-1:1,0,0,0,1,0,0,0,1]),YY.info.width,YY.info.height)}else vY=UY;let qY=2;!1!==YY.track.metadata.disposition?.default&&(qY|=1);const BY="video"===YY.type?0:"audio"===YY.type?1:"subtitle"===YY.type?2:qQ(YY);return Cl("tkhd",+lY,qY,[HY(QY),HY(QY),bl(YY.track.id),bl(0),HY(bY),Array(8).fill(0),kb(0),kb(BY),ql("audio"===YY.type?1:0),kb(0),Zl(vY),Bl("video"===YY.type?YY.info.width:0),Bl("video"===YY.type?YY.info.height:0)])},Al=YY=>{const QY=YY.startTimestampOffset;if(tY(null!==QY),QY>0){const bY=XH(QY,MH),lY=XH(TH(YY),MH),HY=!MY(bY)||!MY(lY),vY=HY?Hl:bl,qY=HY?vl:ll;return fl("edts",void 0,[Cl("elst",HY?1:0,0,[bl(2),vY(bY),qY(-1),Bl(1),vY(lY),qY(0),Bl(1)])])}{const lY=XH(-QY,YY.timescale),HY=Math.max(0,XH(TH(YY),MH)+XH(QY,MH)),vY=!((bY=lY)>=-(2**31)&&bY<2**31)||!MY(HY),qY=vY?Hl:bl,BY=vY?vl:ll;return fl("edts",void 0,[Cl("elst",vY?1:0,0,[bl(1),qY(HY),BY(lY),Bl(1)])])}var bY},Ll=(YY,QY)=>fl("mdia",void 0,[ml(YY,QY),jl(!0,Pl[YY.type],rl[YY.type]),cl(YY)]),ml=(YY,QY)=>{const bY=XH(TH(YY),YY.timescale),lY=!MY(QY)||!MY(bY),HY=lY?Hl:bl;return Cl("mdhd",+lY,0,[HY(QY),HY(QY),bl(YY.timescale),HY(bY),kb(uH(YY.track.metadata.languageCode??VQ)),kb(0)])},Pl={video:"vide",audio:"soun",subtitle:"text"},rl={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},jl=function(YY,QY,bY){let lY=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Cl("hdlr",0,0,[YY?pl("mhlr"):bl(0),pl(QY),pl(lY),bl(0),bl(0),pl(bY,!0)])},cl=YY=>fl("minf",void 0,[hl[YY.type](),wl(),zl(YY)]),hl={video:()=>Cl("vmhd",0,1,[kb(0),kb(0),kb(0),kb(0)]),audio:()=>Cl("smhd",0,0,[kb(0),kb(0)]),subtitle:()=>Cl("nmhd",0,0)},wl=()=>fl("dinf",void 0,[dl()]),dl=()=>Cl("dref",0,0,[bl(1)],[gl()]),gl=()=>Cl("url ",0,1),zl=YY=>{const QY=YY.compositionTimeOffsetTable.length>1||YY.compositionTimeOffsetTable.some((YY=>0!==YY.sampleCompositionTimeOffset));return fl("stbl",void 0,[il(YY),kl(YY),QY?HH(YY):null,QY?vH(YY):null,QH(YY),bH(YY),lH(YY),YH(YY)])},il=YY=>{let QY;if("video"===YY.type)QY=ul(hH(YY.track.source._codec,YY.info.decoderConfig.codec),YY);else if("audio"===YY.type){const bY=dH(YY.track.source._codec,YY.info.decoderConfig.codec,YY.muxer.isQuickTime);tY(bY),QY=Ul(bY,YY)}else"subtitle"===YY.type&&(QY=Jl(zH[YY.track.source._codec],YY));return tY(QY),Cl("stsd",0,0,[bl(1)],[QY])},ul=(YY,QY)=>fl(YY,[Array(6).fill(0),kb(1),kb(0),kb(0),Array(12).fill(0),kb(QY.info.width),kb(QY.info.height),bl(4718592),bl(4718592),bl(0),kb(1),Jb(18),pl(iQ),Array(13).fill(0),kb(QY.info.hasAlphaChannel?32:24),Yl(65535)],[wH[QY.track.source._codec]?.(QY)??null,Wl(QY),bQ(QY.info.decoderConfig.colorSpace)?null:tl(QY),Ol(QY)]),Ol=YY=>0===YY.avgBitrate&&0===YY.maxBitrate?null:fl("btrt",[bl(0),bl(YY.maxBitrate),bl(YY.avgBitrate)]),Wl=YY=>YY.info.pixelAspectRatio.num===YY.info.pixelAspectRatio.den?null:fl("pasp",[bl(YY.info.pixelAspectRatio.num),bl(YY.info.pixelAspectRatio.den)]),tl=YY=>{const QY=YY.info.decoderConfig.colorSpace;return fl("colr",[pl(YY.muxer.isQuickTime?"nclc":"nclx"),kb(null!=QY?.primaries?kY[QY.primaries]:2),kb(null!=QY?.transfer?YQ[QY.transfer]:2),kb(null!=QY?.matrix?QQ[QY.matrix]:2),YY.muxer.isQuickTime?[]:Jb((QY?.fullRange?1:0)<<7)])},El=YY=>{if(!YY.info.decoderConfig)return null;const QY=YY.info.decoderConfig,bY=QY.codec.split("."),lY=Number(bY[1]),HY=Number(bY[2]),vY=(Number(bY[3])<<4)+((bY[4]?Number(bY[4]):1)<<1)+(bY[8]?Number(bY[8]):Number(QY.colorSpace?.fullRange??0)),qY=bY[5]?Number(bY[5]):QY.colorSpace?.primaries?kY[QY.colorSpace.primaries]:1,BY=bY[6]?Number(bY[6]):QY.colorSpace?.transfer?YQ[QY.colorSpace.transfer]:1,VY=bY[7]?Number(bY[7]):QY.colorSpace?.matrix?QQ[QY.colorSpace.matrix]:1;return Cl("vpcC",1,0,[Jb(lY),Jb(HY),Jb(vY),Jb(qY),Jb(BY),Jb(VY),kb(0)])},Ul=(YY,QY)=>{let bY,lY=0,HY=16;const vY=eb.includes(QY.track.source._codec);if(vY){const YY=QY.track.source._codec,{sampleSize:bY}=cb(YY);HY=8*bY,HY>16&&(lY=1)}if(QY.muxer.isQuickTime&&(lY=1),0===lY)bY=[Array(6).fill(0),kb(1),kb(lY),kb(0),bl(0),kb(QY.info.numberOfChannels),kb(HY),kb(0),kb(0),kb(QY.info.sampleRate<65536?QY.info.sampleRate:0),kb(0)];else{const YY=vY?0:-2;bY=[Array(6).fill(0),kb(1),kb(lY),kb(0),bl(0),kb(QY.info.numberOfChannels),kb(Math.min(HY,16)),Yl(YY),kb(0),kb(QY.info.sampleRate<65536?QY.info.sampleRate:0),kb(0),vY?[bl(1),bl(HY/8),bl(QY.info.numberOfChannels*HY/8)]:[bl(0),bl(0),bl(0)],bl(2)]}return fl(YY,bY,[gH(QY.track.source._codec,QY.muxer.isQuickTime)?.(QY)??null,Ol(QY)])},Nl=YY=>{let QY;switch(YY.track.source._codec){case"aac":QY=64;break;case"mp3":QY=107;break;case"vorbis":QY=221;break;default:throw new Error(`Unhandled audio codec: ${YY.track.source._codec}`)}let bY=[...Jb(QY),...Jb(21),...Ql(0),...bl(YY.maxBitrate),...bl(YY.avgBitrate)];if(YY.info.decoderConfig.description){const QY=TY(YY.info.decoderConfig.description);bY=[...bY,...Jb(5),...yl(QY.byteLength),...QY]}return bY=[...kb(1),...Jb(0),...Jb(4),...yl(bY.length),...bY,...Jb(6),...Jb(1),...Jb(2)],bY=[...Jb(3),...yl(bY.length),...bY],Cl("esds",0,0,bY)},Il=YY=>fl("wave",void 0,[sl(YY),nl(YY),fl("\\0\\0\\0\\0")]),sl=YY=>fl("frma",[pl(dH(YY.track.source._codec,YY.info.decoderConfig.codec,YY.muxer.isQuickTime))]),nl=YY=>{const{littleEndian:QY}=cb(YY.track.source._codec);return fl("enda",[kb(+QY)])},Ml=YY=>{let QY=YY.info.numberOfChannels,bY=3840,lY=YY.info.sampleRate,HY=0,vY=0,qY=new Uint8Array(0);const BY=YY.info.decoderConfig?.description;if(BY){tY(BY.byteLength>=18);const YY=TY(BY),VY=bb(YY);QY=VY.outputChannelCount,bY=VY.preSkip,lY=VY.inputSampleRate,HY=VY.outputGain,vY=VY.channelMappingFamily,VY.channelMappingTable&&(qY=VY.channelMappingTable)}return fl("dOps",[Jb(0),Jb(QY),kb(bY),bl(lY),Yl(HY),Jb(vY),...qY])},al=YY=>{const QY=YY.info.decoderConfig?.description;tY(QY);const bY=TY(QY);return Cl("dfLa",0,0,[...bY.subarray(4)])},Xl=YY=>{const{littleEndian:QY,sampleSize:bY}=cb(YY.track.source._codec);return Cl("pcmC",0,0,[Jb(+QY),Jb(8*bY)])},Tl=YY=>{tY(YY.info.primingPacket);const QY=(YY=>{if(YY.length<7)return null;if(11!==YY[0]||119!==YY[1])return null;const QY=new LQ(YY);QY.skipBits(16),QY.skipBits(16);const bY=QY.readBits(2);if(3===bY)return null;const lY=QY.readBits(6),HY=QY.readBits(5);if(HY>8)return null;const vY=QY.readBits(3),qY=QY.readBits(3);return 0!==(1&qY)&&1!==qY&&QY.skipBits(2),0!==(4&qY)&&QY.skipBits(2),2===qY&&QY.skipBits(2),{fscod:bY,bsid:HY,bsmod:vY,acmod:qY,lfeon:QY.readBits(1),bitRateCode:Math.floor(lY/2)}})(YY.info.primingPacket.data);if(!QY)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const bY=new Uint8Array(3),lY=new LQ(bY);return lY.writeBits(2,QY.fscod),lY.writeBits(5,QY.bsid),lY.writeBits(3,QY.bsmod),lY.writeBits(3,QY.acmod),lY.writeBits(1,QY.lfeon),lY.writeBits(5,QY.bitRateCode),lY.writeBits(5,0),fl("dac3",[...bY])},Rl=YY=>{tY(YY.info.primingPacket);const QY=(YY=>{if(YY.length<6)return null;if(11!==YY[0]||119!==YY[1])return null;const QY=new LQ(YY);QY.skipBits(16);const bY=QY.readBits(2);if(QY.skipBits(3),0!==bY&&2!==bY)return null;const lY=QY.readBits(11),HY=QY.readBits(2);let vY,qY=0;3===HY?(qY=QY.readBits(2),vY=3):vY=QY.readBits(2);const BY=QY.readBits(3),VY=QY.readBits(1),yY=QY.readBits(5);if(yY<11||yY>16)return null;const pY=Hb[vY];let ZY;return ZY=HY<3?gQ[HY]/1e3:zQ[qY]/1e3,{dataRate:Math.round((lY+1)*ZY/(16*pY)),substreams:[{fscod:HY,fscod2:qY,bsid:yY,bsmod:0,acmod:BY,lfeon:VY,numDepSub:0,chanLoc:0}]}})(YY.info.primingPacket.data);if(!QY)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let bY=16;for(const qY of QY.substreams)bY+=23,qY.numDepSub>0?bY+=9:bY+=1;const lY=Math.ceil(bY/8),HY=new Uint8Array(lY),vY=new LQ(HY);vY.writeBits(13,QY.dataRate),vY.writeBits(3,QY.substreams.length-1);for(const qY of QY.substreams)vY.writeBits(2,qY.fscod),vY.writeBits(5,qY.bsid),vY.writeBits(1,0),vY.writeBits(1,0),vY.writeBits(3,qY.bsmod),vY.writeBits(3,qY.acmod),vY.writeBits(1,qY.lfeon),vY.writeBits(3,0),vY.writeBits(4,qY.numDepSub),qY.numDepSub>0?vY.writeBits(9,qY.chanLoc):vY.writeBits(1,0);return fl("dec3",[...HY])},Sl=YY=>{tY(YY.info.primingPacket);const QY=Cb(YY.info.primingPacket.data);if(!QY)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return fl("ddts",[...xb(QY)])},Jl=(YY,QY)=>fl(YY,[Array(6).fill(0),kb(1)],[iH[QY.track.source._codec](QY),Ol(QY)]),kl=YY=>Cl("stts",0,0,[bl(YY.timeToSampleTable.length),YY.timeToSampleTable.map((YY=>[bl(YY.sampleCount),bl(YY.sampleDelta)]))]),YH=YY=>{if(YY.samples.every((YY=>"key"===YY.type)))return null;const QY=[...YY.samples.entries()].filter((YY=>{let[,QY]=YY;return"key"===QY.type}));return Cl("stss",0,0,[bl(QY.length),QY.map((YY=>{let[QY]=YY;return bl(QY+1)}))])},QH=YY=>Cl("stsc",0,0,[bl(YY.compactlyCodedChunkTable.length),YY.compactlyCodedChunkTable.map((YY=>[bl(YY.firstChunk),bl(YY.samplesPerChunk),bl(1)]))]),bH=YY=>{if("audio"===YY.type&&YY.info.requiresPcmTransformation){const{sampleSize:QY}=cb(YY.track.source._codec);return Cl("stsz",0,0,[bl(QY*YY.info.numberOfChannels),bl(YY.samples.reduce(((QY,bY)=>QY+XH(bY.duration,YY.timescale)),0))])}return Cl("stsz",0,0,[bl(0),bl(YY.samples.length),YY.samples.map((YY=>bl(YY.size)))])},lH=YY=>YY.finalizedChunks.length>0&&nY(YY.finalizedChunks).offset>=2**32?Cl("co64",0,0,[bl(YY.finalizedChunks.length),YY.finalizedChunks.map((YY=>Hl(YY.offset)))]):Cl("stco",0,0,[bl(YY.finalizedChunks.length),YY.finalizedChunks.map((YY=>bl(YY.offset)))]),HH=YY=>Cl("ctts",1,0,[bl(YY.compositionTimeOffsetTable.length),YY.compositionTimeOffsetTable.map((YY=>[bl(YY.sampleCount),ll(YY.sampleCompositionTimeOffset)]))]),vH=YY=>{let QY=1/0,bY=-1/0,lY=1/0,HY=-1/0;tY(YY.compositionTimeOffsetTable.length>0),tY(YY.samples.length>0);for(let qY=0;qY<YY.compositionTimeOffsetTable.length;qY++){const lY=YY.compositionTimeOffsetTable[qY];QY=Math.min(QY,lY.sampleCompositionTimeOffset),bY=Math.max(bY,lY.sampleCompositionTimeOffset)}for(let qY=0;qY<YY.samples.length;qY++){const QY=YY.samples[qY];lY=Math.min(lY,XH(QY.timestamp,YY.timescale)),HY=Math.max(HY,XH(QY.timestamp+QY.duration,YY.timescale))}const vY=Math.max(-QY,0);return HY>=2**31?null:Cl("cslg",0,0,[ll(vY),ll(QY),ll(bY),ll(lY),ll(HY)])},qH=YY=>fl("mvex",void 0,YY.map(BH)),BH=YY=>Cl("trex",0,0,[bl(YY.track.id),bl(1),bl(0),bl(0),bl(0)]),VH=(YY,QY)=>fl("moof",void 0,[yH(YY),...QY.map(ZH)]),yH=YY=>Cl("mfhd",0,0,[bl(YY)]),pH=YY=>{let QY=0,bY=0;const lY="delta"===YY.type;return bY|=+lY,QY|=lY?1:2,QY<<24|bY<<16},ZH=YY=>fl("traf",void 0,[fH(YY),CH(YY),oH(YY)]),fH=YY=>{tY(YY.currentChunk);let QY=0;QY|=8,QY|=16,QY|=32,QY|=131072;const bY=YY.currentChunk.samples[1]??YY.currentChunk.samples[0],lY={duration:bY.timescaleUnitsToNextSample,size:bY.size,flags:pH(bY)};return Cl("tfhd",0,131128,[bl(YY.track.id),bl(lY.duration),bl(lY.size),bl(lY.flags)])},CH=YY=>(tY(YY.currentChunk),Cl("tfdt",1,0,[Hl(XH(YY.currentChunk.startTimestamp,YY.timescale))])),oH=YY=>{tY(YY.currentChunk);const QY=YY.currentChunk.samples.map((YY=>YY.timescaleUnitsToNextSample)),bY=YY.currentChunk.samples.map((YY=>YY.size)),lY=YY.currentChunk.samples.map(pH),HY=YY.currentChunk.samples.map((QY=>XH(QY.timestamp-QY.decodeTimestamp,YY.timescale))),vY=new Set(QY),qY=new Set(bY),BY=new Set(lY),VY=new Set(HY),yY=2===BY.size&&lY[0]!==lY[1],pY=vY.size>1,ZY=qY.size>1,fY=!yY&&BY.size>1,CY=VY.size>1||[...VY].some((YY=>0!==YY));let oY=0;return oY|=1,oY|=4*+yY,oY|=256*+pY,oY|=512*+ZY,oY|=1024*+fY,oY|=2048*+CY,Cl("trun",1,oY,[bl(YY.currentChunk.samples.length),bl(YY.currentChunk.offset-YY.currentChunk.moofOffset||0),yY?bl(lY[0]):[],YY.currentChunk.samples.map(((YY,vY)=>[pY?bl(QY[vY]):[],ZY?bl(bY[vY]):[],fY?bl(lY[vY]):[],CY?ll(HY[vY]):[]]))])},FH=YY=>Cl("tfra",1,0,[bl(YY.track.id),bl(63),bl(YY.finalizedChunks.length),YY.finalizedChunks.map((QY=>[Hl(XH(QY.samples[0].timestamp,YY.timescale)),Hl(QY.moofOffset),bl(QY.trafIndex+1),bl(1),bl(1)]))]),xH=()=>Cl("mfro",0,0,[bl(0)]),KH=()=>fl("vtte"),eH=(YY,QY,bY,lY,HY)=>fl("vttc",void 0,[null!==HY?fl("vsid",[ll(HY)]):null,null!==bY?fl("iden",[...JY.encode(bY)]):null,null!==QY?fl("ctim",[...JY.encode(Xb(QY))]):null,null!==lY?fl("sttg",[...JY.encode(lY)]):null,fl("payl",[...JY.encode(YY)])]),DH=YY=>fl("vtta",[...JY.encode(YY)]),GH=YY=>{const QY=[],bY=YY.format._options.metadataFormat??"auto",lY=YY.output._metadataTags;if("mdir"===bY||"auto"===bY&&!YY.isQuickTime){const YY=rH(lY);YY&&QY.push(YY)}else if("mdta"===bY){const YY=jH(lY);YY&&QY.push(YY)}else("udta"===bY||"auto"===bY&&YY.isQuickTime)&&AH(QY,YY.output._metadataTags);return 0===QY.length?null:fl("udta",void 0,QY)},AH=(YY,QY)=>{for(const{key:bY,value:lY}of oQ(QY))switch(bY){case"title":YY.push(LH("\\xa9nam",lY));break;case"description":YY.push(LH("\\xa9des",lY));break;case"artist":YY.push(LH("\\xa9ART",lY));break;case"album":YY.push(LH("\\xa9alb",lY));break;case"albumArtist":YY.push(LH("albr",lY));break;case"genre":YY.push(LH("\\xa9gen",lY));break;case"date":YY.push(LH("\\xa9day",lY.toISOString().slice(0,10)));break;case"comment":YY.push(LH("\\xa9cmt",lY));break;case"lyrics":YY.push(LH("\\xa9lyr",lY));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:qQ(bY)}if(QY.raw)for(const bY in QY.raw){const lY=QY.raw[bY];null==lY||4!==bY.length||YY.some((YY=>YY.type===bY))||("string"===typeof lY?YY.push(LH(bY,lY)):lY instanceof Uint8Array&&YY.push(fl(bY,Array.from(lY))))}},LH=(YY,QY)=>{const bY=JY.encode(QY);return fl(YY,[kb(bY.length),kb(uH("und")),Array.from(bY)])},mH={"image/jpeg":13,"image/png":14,"image/bmp":27},PH=(YY,QY)=>{const bY=[];for(const{key:lY,value:HY}of oQ(YY))switch(lY){case"title":bY.push({key:QY?"title":"\\xa9nam",value:cH(HY)});break;case"description":bY.push({key:QY?"description":"\\xa9des",value:cH(HY)});break;case"artist":bY.push({key:QY?"artist":"\\xa9ART",value:cH(HY)});break;case"album":bY.push({key:QY?"album":"\\xa9alb",value:cH(HY)});break;case"albumArtist":bY.push({key:QY?"album_artist":"aART",value:cH(HY)});break;case"comment":bY.push({key:QY?"comment":"\\xa9cmt",value:cH(HY)});break;case"genre":bY.push({key:QY?"genre":"\\xa9gen",value:cH(HY)});break;case"beatsPerMinute":QY||bY.push({key:"tmpo",value:fl("data",[bl(21),bl(0),kb(HY)])});break;case"lyrics":bY.push({key:QY?"lyrics":"\\xa9lyr",value:cH(HY)});break;case"date":bY.push({key:QY?"date":"\\xa9day",value:cH(HY.toISOString().slice(0,10))});break;case"images":for(const YY of HY)"coverFront"===YY.kind&&bY.push({key:"covr",value:fl("data",[bl(mH[YY.mimeType]??0),bl(0),Array.from(YY.data)])});break;case"trackNumber":if(QY){const QY=void 0!==YY.tracksTotal?`${HY}/${YY.tracksTotal}`:HY.toString();bY.push({key:"track",value:cH(QY)})}else bY.push({key:"trkn",value:fl("data",[bl(0),bl(0),kb(0),kb(HY),kb(YY.tracksTotal??0),kb(0)])});break;case"discNumber":QY||bY.push({key:"disc",value:fl("data",[bl(0),bl(0),kb(0),kb(HY),kb(YY.discsTotal??0),kb(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:qQ(lY)}if(YY.raw)for(const lY in YY.raw){const HY=YY.raw[lY];null==HY||!QY&&4!==lY.length||bY.some((YY=>YY.key===lY))||("string"===typeof HY?bY.push({key:lY,value:cH(HY)}):HY instanceof Uint8Array?bY.push({key:lY,value:fl("data",[bl(0),bl(0),Array.from(HY)])}):HY instanceof GQ&&bY.push({key:lY,value:fl("data",[bl(mH[HY.mimeType]??0),bl(0),Array.from(HY.data)])}))}return bY},rH=YY=>{const QY=PH(YY,!1);return 0===QY.length?null:Cl("meta",0,0,void 0,[jl(!1,"mdir","","appl"),fl("ilst",void 0,QY.map((YY=>fl(YY.key,void 0,[YY.value]))))])},jH=YY=>{const QY=PH(YY,!0);return 0===QY.length?null:fl("meta",void 0,[jl(!1,"mdta",""),Cl("keys",0,0,[bl(QY.length)],QY.map((YY=>fl("mdta",[...JY.encode(YY.key)])))),fl("ilst",void 0,QY.map(((YY,QY)=>{const bY=String.fromCharCode(...bl(QY+1));return fl(bY,void 0,[YY.value])})))])},cH=YY=>fl("data",[bl(1),bl(0),...JY.encode(YY)]),hH=(YY,QY)=>{switch(YY){case"avc":return QY.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return QY}},wH={avc:YY=>YY.info.decoderConfig&&fl("avcC",[...TY(YY.info.decoderConfig.description)]),hevc:YY=>YY.info.decoderConfig&&fl("hvcC",[...TY(YY.info.decoderConfig.description)]),vp8:El,vp9:El,av1:YY=>fl("av1C",rb(YY.info.decoderConfig.codec)),prores:null},dH=(YY,QY,bY)=>{switch(YY){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return QY}if(bY)switch(YY){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(YY){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},gH=(YY,QY)=>{switch(YY){case"aac":case"mp3":case"vorbis":return Nl;case"opus":return Ml;case"flac":return al;case"ac3":return Tl;case"eac3":return Rl;case"dts":return Sl}if(QY)switch(YY){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Il}else switch(YY){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Xl}return null},zH={webvtt:"wvtt"},iH={webvtt:YY=>fl("vttC",[...JY.encode(YY.info.config.description)])},uH=YY=>{tY(3===YY.length);let QY=0;for(let bY=0;bY<3;bY++)QY<<=5,QY+=YY.charCodeAt(bY)-96;return QY};class OH{constructor(YY,QY){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,YY._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=YY,YY._setMonotonicity(QY),YY._writerAcquired=!0}start(){tY(!this.started),this.target._start(),this.started=!0}write(YY){tY(this.started&&!this.finalized),this.maybeTrackWrites(YY),this.target._write(YY,this.pos),this.pos+=YY.byteLength}seek(YY){this.pos=YY}getPos(){return this.pos}async flush(){return tY(this.started&&!this.finalized),this.target._flush()}async finalize(){tY(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(YY){if(!this.trackedWrites)return;let QY=this.getPos();if(QY<this.trackedStart){if(QY+YY.byteLength<=this.trackedStart)return;YY=YY.subarray(this.trackedStart-QY),QY=0}const bY=QY+YY.byteLength-this.trackedStart;let lY=this.trackedWrites.byteLength;for(;lY<bY;)lY*=2;if(lY!==this.trackedWrites.byteLength){const YY=new Uint8Array(lY);YY.set(this.trackedWrites,0),this.trackedWrites=YY}this.trackedWrites.set(YY,QY-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,QY+YY.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const YY={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,YY}}bY(11);class WH extends eQ{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(YY){!1!==this._monotonicity&&(this._monotonicity=YY)}_dispatchWrite(YY,QY){this.onwrite?.(YY,QY),this._emit("write",{start:YY,end:QY})}slice(YY){if(!Number.isInteger(YY)||YY<0)throw new TypeError("offset must be a non-negative integer.");return new IH(this,YY)}}const tH=65536,EH=2**32;class UH extends WH{constructor(){let YY=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!YY||"object"!==typeof YY)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==YY.onFinalize&&"function"!==typeof YY.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=YY,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(tH,{maxByteLength:EH})}catch{this._buffer=new ArrayBuffer(tH),this._supportsResize=!1}else this._buffer=new ArrayBuffer(tH);this._bytes=new Uint8Array(this._buffer)}_ensureSize(YY){let QY=this._buffer.byteLength;for(;QY<YY;)QY*=2;if(QY!==this._buffer.byteLength){if(QY>EH)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(QY);else{const YY=new ArrayBuffer(QY),bY=new Uint8Array(YY);bY.set(this._bytes,0),this._buffer=YY,this._bytes=bY}}}_start(){}_write(YY,QY){this._ensureSize(QY+YY.byteLength),this._bytes.set(YY,QY),this._maxPos=Math.max(this._maxPos,QY+YY.byteLength),this._dispatchWrite(QY,QY+YY.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(YY,QY){return this._bytes.slice(YY,QY)}}class NH extends WH{_start(){}_write(YY,QY){this._dispatchWrite(QY,QY+YY.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class IH extends WH{constructor(YY,QY){super(),this._baseTarget=YY,this._offset=QY}_start(){}_write(YY,QY){this._baseTarget._write(YY,this._offset+QY),this._dispatchWrite(QY,QY+YY.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(YY){super._setMonotonicity(YY),this._baseTarget._setMonotonicity(YY)}}class sH{constructor(YY,QY){if(this.rootPath=YY,this.getTarget=QY,"string"!==typeof YY)throw new TypeError("rootPath must be a string.");if("function"!==typeof QY)throw new TypeError("getTarget must be a function.")}}const nH=YY=>{const QY=YY.filePos,bY=Ib(YY,9),lY=new LQ(bY);if(4095!==lY.readBits(12))return null;lY.skipBits(1);if(0!==lY.readBits(2))return null;const HY=lY.readBits(1),vY=lY.readBits(2)+1,qY=lY.readBits(4);if(15===qY)return null;lY.skipBits(1);const BY=lY.readBits(3);if(0===BY)throw new Error("ADTS frames with channel configuration 0 are not supported.");lY.skipBits(1),lY.skipBits(1),lY.skipBits(1),lY.skipBits(1);const VY=lY.readBits(13);lY.skipBits(11);const yY=lY.readBits(2)+1;if(1!==yY)throw new Error("ADTS frames with more than one AAC frame are not supported.");let pY=null;return 1===HY?YY.filePos-=2:pY=lY.readBits(16),{objectType:vY,samplingFrequencyIndex:qY,channelConfiguration:BY,frameLength:VY,numberOfAacFrames:yY,crcCheck:pY,startPos:QY}},MH=57600,aH=YY=>{const QY={},bY=YY.track;return void 0!==bY.metadata.name&&(QY.name=bY.metadata.name),QY},XH=function(YY,QY){const bY=YY*QY;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(bY):bY},TH=YY=>{if(0===YY.samples.length)return 0;let QY=1/0,bY=-1/0;for(let lY=0;lY<YY.samples.length;lY++){const HY=YY.samples[lY];HY.timestamp<QY&&(QY=HY.timestamp),HY.timestamp+HY.duration>bY&&(bY=HY.timestamp+HY.duration)}return QY===1/0?0:bY-QY};class RH extends Mb{constructor(YY,QY){super(YY),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new UH,this.auxWriter=new OH(this.auxTarget,!1),this.auxBoxWriter=new Tb(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=vQ(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=QY,this.formatOptions={...QY._options},this.isQuickTime=QY instanceof Dv,this.isCmaf=QY instanceof ev,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(QY instanceof ev?1/0:1),this.auxWriter.start()}async start(){const YY=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((YY=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:YY instanceof UH)),this.boxWriter=new Tb(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof UH&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const YY=await this.output._getInitTarget(),QY=new OH(YY,!0);QY.start(),this.initWriter=QY,this.initBoxWriter=new Tb(QY)}const QY=this.output.tracks.some((YY=>YY.isVideoTrack()&&"avc"===YY.source._codec));{const YY=this.initBoxWriter??this.boxWriter;if(tY(YY),this.formatOptions.onFtyp&&YY.writer.startTrackingWrites(),YY.writeBox((YY=>{const QY=512;return YY.isQuickTime?fl("ftyp",[pl("qt  "),bl(QY),pl("qt  ")]):YY.fragmented?YY.cmaf?fl("ftyp",[pl("iso5"),bl(QY),pl("iso5"),pl("iso6"),pl("mp41"),pl("cmfc"),pl("dash")]):fl("ftyp",[pl("iso5"),bl(QY),pl("iso5"),pl("iso6"),pl("mp41")]):fl("ftyp",[pl("isom"),bl(QY),pl("isom"),YY.holdsAvc?pl("avc1"):[],pl("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:QY,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:QY,start:bY}=YY.writer.stopTrackingWrites();this.formatOptions.onFtyp(QY,bY)}this.ftypSize=YY.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const bY of this.output.tracks)if(void 0===bY.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(tY(this.writer),tY(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=xl(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const bY of this.output.tracks)bY.isVideoTrack()&&bY.metadata.decoderConfig?this.getVideoTrackData(bY,bY.metadata.primingPacket??null,{decoderConfig:bY.metadata.decoderConfig}):bY.isAudioTrack()&&bY.metadata.decoderConfig&&this.getAudioTrackData(bY,bY.metadata.primingPacket??null,{decoderConfig:bY.metadata.decoderConfig});YY()}allTracksAreKnown(){for(const YY of this.output.tracks)if(!YY.source._closed&&!this.trackDatas.some((QY=>QY.track===YY)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const YY=this.trackDatas.map((YY=>{if("video"===YY.type)return YY.info.decoderConfig.codec;if("audio"===YY.type)return YY.info.decoderConfig.codec;return{webvtt:"wvtt"}[YY.track.source._codec]}));return(YY=>{let QY=(YY.hasVideo?"video/":YY.hasAudio?"audio/":"application/")+(YY.isQuickTime?"quicktime":"mp4");YY.codecStrings.length>0&&(QY+=`; codecs="${[...new Set(YY.codecStrings)].join(", ")}"`);return QY})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((YY=>"video"===YY.type)),hasAudio:this.trackDatas.some((YY=>"audio"===YY.type)),codecStrings:YY})}getVideoTrackData(YY,QY,bY){const lY=this.trackDatas.find((QY=>QY.track===YY));if(lY)return lY;ub(bY,YY.source._codec),tY(bY),tY(bY.decoderConfig);const HY={...bY.decoderConfig};tY(void 0!==HY.codedWidth),tY(void 0!==HY.codedHeight);let vY=!1;if("avc"!==YY.source._codec||HY.description){if("hevc"===YY.source._codec&&!HY.description){if(!QY)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const YY=aQ(QY.data);if(!YY)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");HY.description=(YY=>{const QY=[];QY.push(YY.configurationVersion),QY.push((3&YY.generalProfileSpace)<<6|(1&YY.generalTierFlag)<<5|31&YY.generalProfileIdc),QY.push(YY.generalProfileCompatibilityFlags>>>24&255),QY.push(YY.generalProfileCompatibilityFlags>>>16&255),QY.push(YY.generalProfileCompatibilityFlags>>>8&255),QY.push(255&YY.generalProfileCompatibilityFlags),QY.push(...YY.generalConstraintIndicatorFlags),QY.push(255&YY.generalLevelIdc),QY.push(240|YY.minSpatialSegmentationIdc>>8&15),QY.push(255&YY.minSpatialSegmentationIdc),QY.push(252|3&YY.parallelismType),QY.push(252|3&YY.chromaFormatIdc),QY.push(248|7&YY.bitDepthLumaMinus8),QY.push(248|7&YY.bitDepthChromaMinus8),QY.push(YY.avgFrameRate>>8&255),QY.push(255&YY.avgFrameRate),QY.push((3&YY.constantFrameRate)<<6|(7&YY.numTemporalLayers)<<3|(1&YY.temporalIdNested)<<2|3&YY.lengthSizeMinusOne),QY.push(255&YY.arrays.length);for(const bY of YY.arrays){QY.push((1&bY.arrayCompleteness)<<7|63&bY.nalUnitType),QY.push(bY.nalUnits.length>>8&255),QY.push(255&bY.nalUnits.length);for(const YY of bY.nalUnits){QY.push(YY.length>>8&255),QY.push(255&YY.length);for(let bY=0;bY<YY.length;bY++)QY.push(YY[bY])}}return new Uint8Array(QY)})(YY),vY=!0}}else{if(!QY)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const YY=NQ(QY.data);if(!YY)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");HY.description=(YY=>{const QY=[];QY.push(YY.configurationVersion),QY.push(YY.avcProfileIndication),QY.push(YY.profileCompatibility),QY.push(YY.avcLevelIndication),QY.push(252|3&YY.lengthSizeMinusOne),QY.push(224|31&YY.sequenceParameterSets.length);for(const bY of YY.sequenceParameterSets){const YY=bY.byteLength;QY.push(YY>>8),QY.push(255&YY);for(let lY=0;lY<YY;lY++)QY.push(bY[lY])}QY.push(YY.pictureParameterSets.length);for(const bY of YY.pictureParameterSets){const YY=bY.byteLength;QY.push(YY>>8),QY.push(255&YY);for(let lY=0;lY<YY;lY++)QY.push(bY[lY])}if((100===YY.avcProfileIndication||110===YY.avcProfileIndication||122===YY.avcProfileIndication||144===YY.avcProfileIndication)&&null!==YY.chromaFormat){tY(null!==YY.bitDepthLumaMinus8),tY(null!==YY.bitDepthChromaMinus8),tY(null!==YY.sequenceParameterSetExt),QY.push(252|3&YY.chromaFormat),QY.push(248|7&YY.bitDepthLumaMinus8),QY.push(248|7&YY.bitDepthChromaMinus8),QY.push(YY.sequenceParameterSetExt.length);for(const bY of YY.sequenceParameterSetExt){const YY=bY.byteLength;QY.push(YY>>8),QY.push(255&YY);for(let lY=0;lY<YY;lY++)QY.push(bY[lY])}}return new Uint8Array(QY)})(YY),vY=!0}const qY=((YY,QY)=>{const bY=YY<0?-1:1;let lY=0,HY=1,vY=1,qY=0,BY=YY=Math.abs(YY);for(;;){const YY=Math.floor(BY),VY=YY*vY+lY,yY=YY*qY+HY;if(yY>QY)return{num:bY*vY,den:qY};if(lY=vY,HY=qY,vY=VY,qY=yY,BY=1/(BY-YY),!isFinite(BY))break}return{num:bY*vY,den:qY}})(1/(YY.metadata.frameRate??MH),1e6).den,BY=HY.displayAspectWidth,VY=HY.displayAspectHeight,yY=void 0===BY||void 0===VY?{num:1,den:1}:xQ({num:BY*HY.codedHeight,den:VY*HY.codedWidth}),pY="ap4h"===HY.codec||"ap4x"===HY.codec,ZY={muxer:this,track:YY,type:"video",info:{width:HY.codedWidth,height:HY.codedHeight,pixelAspectRatio:yY,decoderConfig:HY,requiresAnnexBTransformation:vY,hasAlphaChannel:pY},timescale:qY,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:YY.source._nominalBitrate??YY.metadata.averageBitrate??0,maxBitrate:YY.source._nominalBitrate??YY.metadata.bitrate??0};return this.trackDatas.push(ZY),this.trackDatas.sort(((YY,QY)=>YY.track.id-QY.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),ZY}getAudioTrackData(YY,QY,bY){const lY=this.trackDatas.find((QY=>QY.track===YY));if(lY)return lY;Wb(bY,YY.source._codec),tY(bY),tY(bY.decoderConfig);const HY={...bY.decoderConfig};let vY=!1;if("aac"===YY.source._codec&&!HY.description){if(!QY)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const YY=nH(Ub.tempFromBytes(QY.data));if(!YY)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const bY=mQ[YY.samplingFrequencyIndex],lY=PQ[YY.channelConfiguration];if(void 0===bY||void 0===lY)throw new Error("Invalid ADTS frame header.");HY.description=rQ({objectType:YY.objectType,outputSampleRate:bY,outputNumberOfChannels:lY}),vY=!0}if(!QY){if("ac3"===YY.source._codec||"eac3"===YY.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===YY.source._codec)throw new Error("DTS requires a priming packet.")}const qY={muxer:this,track:YY,type:"audio",info:{numberOfChannels:bY.decoderConfig.numberOfChannels,sampleRate:bY.decoderConfig.sampleRate,decoderConfig:HY,requiresPcmTransformation:!this.isFragmented&&eb.includes(YY.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:vY,primingPacket:QY},timescale:HY.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:YY.source._nominalBitrate??YY.metadata.averageBitrate??0,maxBitrate:YY.source._nominalBitrate??YY.metadata.bitrate??0};return this.trackDatas.push(qY),this.trackDatas.sort(((YY,QY)=>YY.track.id-QY.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),qY}getSubtitleTrackData(YY,QY){const bY=this.trackDatas.find((QY=>QY.track===YY));if(bY)return bY;tb(QY),tY(QY),tY(QY.config);const lY={muxer:this,track:YY,type:"subtitle",info:{config:QY.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:YY.source._nominalBitrate??YY.metadata.averageBitrate??0,maxBitrate:YY.source._nominalBitrate??YY.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(lY),this.trackDatas.sort(((YY,QY)=>YY.track.id-QY.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),lY}async addEncodedVideoPacket(YY,QY,bY){const lY=await this.mutex.acquire();try{const lY=this.getVideoTrackData(YY,QY,bY);let HY=QY.data;if(lY.info.requiresAnnexBTransformation){const YY=[...WQ(HY)].map((YY=>HY.subarray(YY.offset,YY.offset+YY.length)));if(0===YY.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");HY=UQ(YY,4)}this.validateTimestamp(lY.track,QY.timestamp,"key"===QY.type);const vY=this.createSampleForTrack(lY,HY,QY.timestamp,QY.duration,QY.type);await this.registerSample(lY,vY)}finally{lY()}}async addEncodedAudioPacket(YY,QY,bY){const lY=await this.mutex.acquire();try{const lY=this.getAudioTrackData(YY,QY,bY);let HY=QY.data;if(lY.info.requiresAdtsStripping){const YY=nH(Ub.tempFromBytes(HY));if(!YY)throw new Error("Expected ADTS frame, didn\'t get one.");const QY=null===YY.crcCheck?7:9;HY=HY.subarray(QY)}this.validateTimestamp(lY.track,QY.timestamp,"key"===QY.type);let vY=QY.timestamp,qY=QY.duration;if(lY.info.requiresPcmTransformation){const YY=cb(lY.info.decoderConfig.codec).sampleSize*lY.info.numberOfChannels;if(qY=HY.byteLength/YY/lY.info.sampleRate,null!==lY.info.expectedNextPcmPacketTimestamp){const YY=vY-lY.info.expectedNextPcmPacketTimestamp;if(YY<.01)vY=lY.info.expectedNextPcmPacketTimestamp;else{const QY=await this.padWithSilence(lY,lY.info.expectedNextPcmPacketTimestamp,YY);vY=lY.info.expectedNextPcmPacketTimestamp+QY}}lY.info.expectedNextPcmPacketTimestamp=vY+qY}const BY=this.createSampleForTrack(lY,HY,vY,qY,QY.type);await this.registerSample(lY,BY)}finally{lY()}}async padWithSilence(YY,QY,bY){const lY=XH(bY,YY.timescale);if(bY=lY/YY.timescale,lY>0){const{sampleSize:HY,silentValue:vY}=cb(YY.info.decoderConfig.codec),qY=lY*YY.info.numberOfChannels,BY=new Uint8Array(HY*qY).fill(vY),VY=this.createSampleForTrack(YY,new Uint8Array(BY.buffer),QY,bY,"key");await this.registerSample(YY,VY)}return bY}async addSubtitleCue(YY,QY,bY){const lY=await this.mutex.acquire();try{const lY=this.getSubtitleTrackData(YY,bY);this.validateTimestamp(lY.track,QY.timestamp,!0),"webvtt"===YY.source._codec&&(lY.cueQueue.push(QY),await this.processWebVTTCues(lY,QY.timestamp))}finally{lY()}}async processWebVTTCues(YY,QY){for(;YY.cueQueue.length>0;){YY.lastCueEndTimestamp??=Math.min(0,YY.cueQueue[0].timestamp);const bY=new Set([]);for(const VY of YY.cueQueue)tY(VY.timestamp<=QY),tY(YY.lastCueEndTimestamp<=VY.timestamp+VY.duration),bY.add(Math.max(VY.timestamp,YY.lastCueEndTimestamp)),bY.add(VY.timestamp+VY.duration);const lY=[...bY].sort(((YY,QY)=>YY-QY)),HY=lY[0],vY=lY[1]??HY;if(QY<vY)break;if(YY.lastCueEndTimestamp<HY){this.auxWriter.seek(0);const QY=KH();this.auxBoxWriter.writeBox(QY);const bY=this.auxTarget._getSlice(0,this.auxWriter.getPos()),lY=this.createSampleForTrack(YY,bY,YY.lastCueEndTimestamp,HY-YY.lastCueEndTimestamp,"key");await this.registerSample(YY,lY),YY.lastCueEndTimestamp=HY}this.auxWriter.seek(0);for(let QY=0;QY<YY.cueQueue.length;QY++){const bY=YY.cueQueue[QY];if(bY.timestamp>=vY)break;ab.lastIndex=0;const lY=ab.test(bY.text),qY=bY.timestamp+bY.duration;let BY=YY.cueToSourceId.get(bY);if(void 0===BY&&vY<qY&&(BY=YY.nextSourceId++,YY.cueToSourceId.set(bY,BY)),bY.notes){const YY=DH(bY.notes);this.auxBoxWriter.writeBox(YY)}const VY=eH(bY.text,lY?HY:null,bY.identifier??null,bY.settings??null,BY??null);this.auxBoxWriter.writeBox(VY),qY===vY&&YY.cueQueue.splice(QY--,1)}const qY=this.auxTarget._getSlice(0,this.auxWriter.getPos()),BY=this.createSampleForTrack(YY,qY,HY,vY-HY,"key");await this.registerSample(YY,BY),YY.lastCueEndTimestamp=vY}}createSampleForTrack(YY,QY,bY,lY,HY){return{timestamp:bY,decodeTimestamp:bY,duration:lY,data:QY,size:QY.byteLength,type:HY,timescaleUnitsToNextSample:XH(lY,YY.timescale)}}processTimestamps(YY,QY){if(0===YY.timestampProcessingQueue.length)return;if("audio"===YY.type&&YY.info.requiresPcmTransformation){tY(!this.isFragmented),YY.startTimestampOffset??=YY.timestampProcessingQueue[0].timestamp;let QY=0;for(let bY=0;bY<YY.timestampProcessingQueue.length;bY++){const lY=YY.timestampProcessingQueue[bY];QY+=XH(lY.duration,YY.timescale)}if(0===YY.timeToSampleTable.length)YY.timeToSampleTable.push({sampleCount:QY,sampleDelta:1});else{nY(YY.timeToSampleTable).sampleCount+=QY}return void(YY.timestampProcessingQueue.length=0)}const bY=YY.timestampProcessingQueue.map((YY=>YY.timestamp)).sort(((YY,QY)=>YY-QY));this.isFragmented?YY.startTimestampOffset??=Math.min(bY[0],0):YY.startTimestampOffset??=bY[0];for(let lY=0;lY<YY.timestampProcessingQueue.length;lY++){const QY=YY.timestampProcessingQueue[lY];QY.decodeTimestamp=bY[lY];const HY=XH(QY.timestamp-QY.decodeTimestamp,YY.timescale),vY=XH(QY.duration,YY.timescale);if(null!==YY.lastTimescaleUnits){tY(YY.lastSample);const bY=XH(QY.decodeTimestamp,YY.timescale,!1),lY=Math.round(bY-YY.lastTimescaleUnits);if(tY(lY>=0),YY.lastTimescaleUnits+=lY,YY.lastSample.timescaleUnitsToNextSample=lY,!this.isFragmented){let QY=nY(YY.timeToSampleTable);if(tY(QY),1===QY.sampleCount){QY.sampleDelta=lY;const bY=YY.timeToSampleTable[YY.timeToSampleTable.length-2];bY&&bY.sampleDelta===lY&&(bY.sampleCount++,YY.timeToSampleTable.pop(),QY=bY)}else QY.sampleDelta!==lY&&(QY.sampleCount--,YY.timeToSampleTable.push(QY={sampleCount:1,sampleDelta:lY}));QY.sampleDelta===vY?QY.sampleCount++:YY.timeToSampleTable.push({sampleCount:1,sampleDelta:vY});const bY=nY(YY.compositionTimeOffsetTable);tY(bY),bY.sampleCompositionTimeOffset===HY?bY.sampleCount++:YY.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:HY})}}else YY.lastTimescaleUnits=XH(QY.decodeTimestamp,YY.timescale,!1),this.isFragmented||(YY.timeToSampleTable.push({sampleCount:1,sampleDelta:vY}),YY.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:HY}));YY.lastSample=QY}if(YY.timestampProcessingQueue.length=0,tY(YY.lastSample),tY(null!==YY.lastTimescaleUnits),void 0!==QY&&0===YY.lastSample.timescaleUnitsToNextSample){tY("key"===QY.type);const bY=XH(QY.timestamp,YY.timescale,!1),lY=Math.round(bY-YY.lastTimescaleUnits);YY.lastSample.timescaleUnitsToNextSample=lY}}async registerSample(YY,QY){"key"===QY.type&&this.processTimestamps(YY,QY),YY.timestampProcessingQueue.push(QY),this.isFragmented?(YY.sampleQueue.push(QY),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(YY,QY):await this.addSampleToTrack(YY,QY)}async addSampleToTrack(YY,QY){if(!this.isFragmented&&(YY.samples.push(QY),"reserve"===this.fastStart)){const QY=YY.track.metadata.maximumPacketCount;if(tY(void 0!==QY),YY.samples.length>QY)throw new Error(`Track #${YY.track.id} has already reached the maximum packet count (${QY}). Either add less packets or increase the maximum packet count.`)}let bY=!1;if(YY.currentChunk){YY.currentChunk.startTimestamp=Math.min(YY.currentChunk.startTimestamp,QY.timestamp);const lY=QY.timestamp-YY.currentChunk.startTimestamp;if(this.isFragmented){const HY=this.trackDatas.every((bY=>{if(YY===bY)return"key"===QY.type;const lY=bY.sampleQueue[0];return lY?"key"===lY.type:bY.closed}));lY>=this.minimumFragmentDuration&&HY&&QY.timestamp>this.maxWrittenTimestamp&&(bY=!0,await this.finalizeFragment())}else bY=lY>=.5}else bY=!0;bY&&(YY.currentChunk&&await this.finalizeCurrentChunk(YY),YY.currentChunk={startTimestamp:QY.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),tY(YY.currentChunk),YY.currentChunk.samples.push(QY),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,QY.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,QY.timestamp+QY.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,QY.timestamp))}async finalizeCurrentChunk(YY){if(tY(!this.isFragmented),tY(this.writer),!YY.currentChunk)return;YY.finalizedChunks.push(YY.currentChunk),this.finalizedChunks.push(YY.currentChunk);let QY=YY.currentChunk.samples.length;if("audio"===YY.type&&YY.info.requiresPcmTransformation&&(QY=YY.currentChunk.samples.reduce(((QY,bY)=>QY+XH(bY.duration,YY.timescale)),0)),0!==YY.compactlyCodedChunkTable.length&&nY(YY.compactlyCodedChunkTable).samplesPerChunk===QY||YY.compactlyCodedChunkTable.push({firstChunk:YY.finalizedChunks.length,samplesPerChunk:QY}),"in-memory"!==this.fastStart){YY.currentChunk.offset=this.writer.getPos();for(const QY of YY.currentChunk.samples)tY(QY.data),this.writer.write(QY.data),QY.data=null;await this.writer.flush()}else YY.currentChunk.offset=0}async interleaveSamples(){let YY=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(tY(this.isFragmented),YY||this.allTracksAreKnown())YY:for(;;){let QY=null,bY=1/0;for(const HY of this.trackDatas){if(!YY&&0===HY.sampleQueue.length&&!HY.closed)break YY;HY.sampleQueue.length>0&&HY.sampleQueue[0].timestamp<bY&&(QY=HY,bY=HY.sampleQueue[0].timestamp)}if(!QY)break;const lY=QY.sampleQueue.shift();await this.addSampleToTrack(QY,lY)}}async finalizeFragment(){let YY=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(tY(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const YY=this.initBoxWriter??this.boxWriter;tY(YY),this.formatOptions.onMoov&&YY.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const QY=Kl(this);if(YY.writeBox(QY),this.formatOptions.onMoov){const{data:QY,start:bY}=YY.writer.stopTrackingWrites();this.formatOptions.onMoov(QY,bY)}if(this.isCmaf){tY(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Tb(this.writer);const YY=this.boxWriter.measureBox(ol()),QY=this.boxWriter.measureBox(Fl(this,0));this.segmentHeaderSize=YY+QY,this.writer.seek(this.segmentHeaderSize)}}tY(this.writer),tY(this.boxWriter);const QY=this.trackDatas.filter((YY=>YY.currentChunk));if(0===QY.length)return void(YY&&await this.writer.flush());const bY=this.nextFragmentNumber++,lY=VH(bY,QY),HY=this.writer.getPos(),vY=HY+this.boxWriter.measureBox(lY);let qY=vY+8,BY=1/0;for(let fY=0;fY<QY.length;fY++){const YY=QY[fY];tY(YY.currentChunk),tY(null!==YY.startTimestampOffset),YY.currentChunk.offset=qY,YY.currentChunk.moofOffset=HY,YY.currentChunk.trafIndex=fY,YY.currentChunk.startTimestamp-=YY.startTimestampOffset;for(const QY of YY.currentChunk.samples)qY+=QY.size,QY.timestamp-=YY.startTimestampOffset,QY.decodeTimestamp-=YY.startTimestampOffset;BY=Math.min(BY,YY.currentChunk.startTimestamp)}const VY=qY-vY,yY=VY>=2**32;if(yY)for(const fY of QY)fY.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const pY=VH(bY,QY);if(this.boxWriter.writeBox(pY),this.formatOptions.onMoof){const{data:YY,start:QY}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(YY,QY,BY)}tY(this.writer.getPos()===vY),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const ZY=xl(yY);ZY.size=VY,this.boxWriter.writeBox(ZY),this.writer.seek(vY+(yY?16:8));for(const fY of QY)for(const YY of fY.currentChunk.samples)this.writer.write(YY.data),YY.data=null;if(this.formatOptions.onMdat){const{data:YY,start:QY}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(YY,QY)}for(const fY of QY)fY.finalizedChunks.push(fY.currentChunk),this.finalizedChunks.push(fY.currentChunk),fY.currentChunk=null;YY&&await this.writer.flush()}async registerSampleFastStartReserve(YY,QY){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(YY,QY)):YY.sampleQueue.push(QY)}async createFastStartReserveMdat(){tY(this.writer),tY(this.boxWriter),this.ensureOneEnabledTrack();const YY=Kl(this),QY=this.boxWriter.measureBox(YY)+this.computeSampleTableSizeUpperBound()+4096;tY(null!==this.ftypSize),this.writer.seek(this.ftypSize+QY),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=xl(!0),this.boxWriter.writeBox(this.mdat);for(const bY of this.trackDatas){for(const YY of bY.sampleQueue)await this.addSampleToTrack(bY,YY);bY.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){tY("reserve"===this.fastStart);let YY=0;for(const QY of this.trackDatas){const bY=QY.track.metadata.maximumPacketCount;tY(void 0!==bY),YY+=8*Math.ceil(2/3*bY),YY+=4*bY,YY+=8*Math.ceil(2/3*bY),YY+=12*Math.ceil(2/3*bY),YY+=4*bY,YY+=8*bY}return YY}async onTrackClose(YY){const QY=await this.mutex.acquire(),bY=this.trackDatas.find((QY=>QY.track===YY));bY&&(bY.closed=!0,"subtitle"===bY.type&&"webvtt"===YY.source._codec&&await this.processWebVTTCues(bY,1/0),this.processTimestamps(bY)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),QY()}ensureOneEnabledTrack(){for(const YY of["video","audio","subtitle"]){const QY=this.trackDatas.filter((QY=>QY.type===YY));if(0===QY.length)continue;if(!QY.some((YY=>!1!==YY.track.metadata.disposition?.default))){const YY=QY[0];YY.track.metadata.disposition={...YY.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){tY(this.isFragmented);const YY=await this.mutex.acquire();try{for(const YY of this.trackDatas)"subtitle"===YY.type&&"webvtt"===YY.track.source._codec&&await this.processWebVTTCues(YY,1/0),this.processTimestamps(YY);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{YY()}}async finalize(){const YY=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const bY of this.trackDatas)bY.closed=!0,"subtitle"===bY.type&&"webvtt"===bY.track.source._codec&&await this.processWebVTTCues(bY,1/0),this.processTimestamps(bY);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const bY of this.trackDatas){await this.finalizeCurrentChunk(bY);const YY=TH(bY);if(YY>0){let QY=0;for(const YY of bY.samples)QY+=YY.size;bY.avgBitrate=Math.round(8*QY/YY)}else bY.avgBitrate=0;let QY=0,lY=0,HY=0;for(let vY=0;vY<bY.samples.length;vY++){const YY=bY.samples[vY];for(lY+=YY.size;YY.decodeTimestamp-bY.samples[QY].decodeTimestamp>=1;)lY-=bY.samples[QY].size,QY++;HY=Math.max(HY,lY)}if(bY.maxBitrate=8*HY,null!==bY.startTimestampOffset)for(let vY=0;vY<bY.samples.length;vY++){const YY=bY.samples[vY];YY.timestamp-=bY.startTimestampOffset,YY.decodeTimestamp-=bY.startTimestampOffset}}if(tY(this.writer),tY(this.boxWriter),"in-memory"===this.fastStart){let YY;this.mdat=xl(!1);for(let bY=0;bY<2;bY++){const QY=Kl(this),bY=this.boxWriter.measureBox(QY);YY=this.boxWriter.measureBox(this.mdat);let lY=this.writer.getPos()+bY+YY;for(const HY of this.finalizedChunks){HY.offset=lY;for(const{data:QY}of HY.samples)tY(QY),lY+=QY.byteLength,YY+=QY.byteLength}if(lY<2**32)break;YY>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const QY=Kl(this);if(this.boxWriter.writeBox(QY),this.formatOptions.onMoov){const{data:YY,start:QY}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(YY,QY)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=YY,this.boxWriter.writeBox(this.mdat);for(const bY of this.finalizedChunks)for(const YY of bY.samples)tY(YY.data),this.writer.write(YY.data),YY.data=null;if(this.formatOptions.onMdat){const{data:YY,start:QY}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(YY,QY)}}else if(this.isFragmented)if(this.isCmaf){const YY=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(ol()),this.boxWriter.writeBox(Fl(this,YY))}else{const YY=this.writer.getPos(),bY=(QY=this.trackDatas,fl("mfra",void 0,[...QY.map(FH),xH()]));this.boxWriter.writeBox(bY);const lY=this.writer.getPos()-YY;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(lY)}else{tY(this.mdat);const YY=this.boxWriter.offsets.get(this.mdat);tY(void 0!==YY);const QY=this.writer.getPos()-YY;if(this.mdat.size=QY,this.mdat.largeSize=QY>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:YY,start:QY}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(YY,QY)}const bY=Kl(this);if("reserve"===this.fastStart){tY(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(bY);const YY=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:YY})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(bY);if(this.formatOptions.onMoov){const{data:YY,start:QY}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(YY,QY)}}var QY;YY()}}var SH;!function(YY){YY[YY.EBML=440786851]="EBML",YY[YY.EBMLVersion=17030]="EBMLVersion",YY[YY.EBMLReadVersion=17143]="EBMLReadVersion",YY[YY.EBMLMaxIDLength=17138]="EBMLMaxIDLength",YY[YY.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",YY[YY.DocType=17026]="DocType",YY[YY.DocTypeVersion=17031]="DocTypeVersion",YY[YY.DocTypeReadVersion=17029]="DocTypeReadVersion",YY[YY.Void=236]="Void",YY[YY.Segment=408125543]="Segment",YY[YY.SeekHead=290298740]="SeekHead",YY[YY.Seek=19899]="Seek",YY[YY.SeekID=21419]="SeekID",YY[YY.SeekPosition=21420]="SeekPosition",YY[YY.Duration=17545]="Duration",YY[YY.Info=357149030]="Info",YY[YY.TimestampScale=2807729]="TimestampScale",YY[YY.MuxingApp=19840]="MuxingApp",YY[YY.WritingApp=22337]="WritingApp",YY[YY.Tracks=374648427]="Tracks",YY[YY.TrackEntry=174]="TrackEntry",YY[YY.TrackNumber=215]="TrackNumber",YY[YY.TrackUID=29637]="TrackUID",YY[YY.TrackType=131]="TrackType",YY[YY.FlagEnabled=185]="FlagEnabled",YY[YY.FlagDefault=136]="FlagDefault",YY[YY.FlagForced=21930]="FlagForced",YY[YY.FlagOriginal=21934]="FlagOriginal",YY[YY.FlagHearingImpaired=21931]="FlagHearingImpaired",YY[YY.FlagVisualImpaired=21932]="FlagVisualImpaired",YY[YY.FlagCommentary=21935]="FlagCommentary",YY[YY.FlagLacing=156]="FlagLacing",YY[YY.Name=21358]="Name",YY[YY.Language=2274716]="Language",YY[YY.LanguageBCP47=2274717]="LanguageBCP47",YY[YY.CodecID=134]="CodecID",YY[YY.CodecPrivate=25506]="CodecPrivate",YY[YY.CodecDelay=22186]="CodecDelay",YY[YY.SeekPreRoll=22203]="SeekPreRoll",YY[YY.DefaultDuration=2352003]="DefaultDuration",YY[YY.Video=224]="Video",YY[YY.PixelWidth=176]="PixelWidth",YY[YY.PixelHeight=186]="PixelHeight",YY[YY.DisplayWidth=21680]="DisplayWidth",YY[YY.DisplayHeight=21690]="DisplayHeight",YY[YY.DisplayUnit=21682]="DisplayUnit",YY[YY.AlphaMode=21440]="AlphaMode",YY[YY.Audio=225]="Audio",YY[YY.SamplingFrequency=181]="SamplingFrequency",YY[YY.Channels=159]="Channels",YY[YY.BitDepth=25188]="BitDepth",YY[YY.SimpleBlock=163]="SimpleBlock",YY[YY.BlockGroup=160]="BlockGroup",YY[YY.Block=161]="Block",YY[YY.BlockAdditions=30113]="BlockAdditions",YY[YY.BlockMore=166]="BlockMore",YY[YY.BlockAdditional=165]="BlockAdditional",YY[YY.BlockAddID=238]="BlockAddID",YY[YY.BlockDuration=155]="BlockDuration",YY[YY.ReferenceBlock=251]="ReferenceBlock",YY[YY.Cluster=524531317]="Cluster",YY[YY.Timestamp=231]="Timestamp",YY[YY.Cues=475249515]="Cues",YY[YY.CuePoint=187]="CuePoint",YY[YY.CueTime=179]="CueTime",YY[YY.CueTrackPositions=183]="CueTrackPositions",YY[YY.CueTrack=247]="CueTrack",YY[YY.CueClusterPosition=241]="CueClusterPosition",YY[YY.Colour=21936]="Colour",YY[YY.MatrixCoefficients=21937]="MatrixCoefficients",YY[YY.TransferCharacteristics=21946]="TransferCharacteristics",YY[YY.Primaries=21947]="Primaries",YY[YY.Range=21945]="Range",YY[YY.Projection=30320]="Projection",YY[YY.ProjectionType=30321]="ProjectionType",YY[YY.ProjectionPoseYaw=30323]="ProjectionPoseYaw",YY[YY.ProjectionPosePitch=30324]="ProjectionPosePitch",YY[YY.ProjectionPoseRoll=30325]="ProjectionPoseRoll",YY[YY.Attachments=423732329]="Attachments",YY[YY.AttachedFile=24999]="AttachedFile",YY[YY.FileDescription=18046]="FileDescription",YY[YY.FileName=18030]="FileName",YY[YY.FileMediaType=18016]="FileMediaType",YY[YY.FileData=18012]="FileData",YY[YY.FileUID=18094]="FileUID",YY[YY.Chapters=272869232]="Chapters",YY[YY.Tags=307544935]="Tags",YY[YY.Tag=29555]="Tag",YY[YY.Targets=25536]="Targets",YY[YY.TargetTypeValue=26826]="TargetTypeValue",YY[YY.TargetType=25546]="TargetType",YY[YY.TagTrackUID=25541]="TagTrackUID",YY[YY.TagEditionUID=25545]="TagEditionUID",YY[YY.TagChapterUID=25540]="TagChapterUID",YY[YY.TagAttachmentUID=25542]="TagAttachmentUID",YY[YY.SimpleTag=26568]="SimpleTag",YY[YY.TagName=17827]="TagName",YY[YY.TagLanguage=17530]="TagLanguage",YY[YY.TagString=17543]="TagString",YY[YY.TagBinary=17541]="TagBinary",YY[YY.ContentEncodings=28032]="ContentEncodings",YY[YY.ContentEncoding=25152]="ContentEncoding",YY[YY.ContentEncodingOrder=20529]="ContentEncodingOrder",YY[YY.ContentEncodingScope=20530]="ContentEncodingScope",YY[YY.ContentCompression=20532]="ContentCompression",YY[YY.ContentCompAlgo=16980]="ContentCompAlgo",YY[YY.ContentCompSettings=16981]="ContentCompSettings",YY[YY.ContentEncryption=20533]="ContentEncryption"}(SH||(SH={}));SH.EBML,SH.Segment,SH.SeekHead,SH.Info,SH.Cluster,SH.Tracks,SH.Cues,SH.Attachments,SH.Chapters,SH.Tags;const JH=new Uint32Array(256);for(let Ev=0;Ev<256;Ev++){let YY=Ev<<24;for(let QY=0;QY<8;QY++)YY=2147483648&YY?YY<<1^79764919:YY<<1;JH[Ev]=YY>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const kH=new Uint32Array(256);for(let Ev=0;Ev<256;Ev++){let YY=Ev<<24;for(let QY=0;QY<8;QY++)YY=2147483648&YY?YY<<1^79764919:YY<<1;kH[Ev]=YY>>>0&4294967295}const Yv=YY=>{let QY=4294967295;for(let bY=0;bY<YY.length;bY++){const lY=YY[bY];QY=(QY<<8^kH[QY>>>24^lY])>>>0}return QY},Qv=new Uint8Array(16);{const YY=RY(Qv);Qv[0]=0,YY.setUint16(1,45069,!1),YY.setUint16(3,1,!1),Qv[5]=193,Qv[6]=0,Qv[7]=0,YY.setUint16(8,1,!1),YY.setUint16(10,61440,!1),YY.setUint32(12,Yv(Qv.subarray(0,12)),!1)}const bv=new Uint8Array(0);class lv{constructor(YY,QY,bY,lY){let HY=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,vY=arguments.length>5?arguments[5]:void 0,qY=arguments.length>6?arguments[6]:void 0;if(this.data=YY,this.type=QY,this.timestamp=bY,this.duration=lY,this.sequenceNumber=HY,YY===bv&&void 0===vY)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===vY&&(vY=YY.byteLength),!(YY instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==QY&&"delta"!==QY)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(bY))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(lY)||lY<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(HY))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(vY)||vY<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==qY&&("object"!==typeof qY||!qY))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==qY?.alpha&&!(qY.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==qY?.alphaByteLength&&(!Number.isInteger(qY.alphaByteLength)||qY.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=vY,this.sideData=qY??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===bv}get microsecondTimestamp(){return Math.trunc(ZQ*this.timestamp)}get microsecondDuration(){return Math.trunc(ZQ*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let YY=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:YY,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(YY,QY){if(!(YY instanceof EncodedVideoChunk||YY instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const bY=new Uint8Array(YY.byteLength);return YY.copyTo(bY),new lv(bY,YY.type,YY.timestamp/1e6,(YY.duration??0)/1e6,void 0,void 0,QY)}clone(YY){if(void 0!==YY&&("object"!==typeof YY||null===YY))throw new TypeError("options, when provided, must be an object.");if(void 0!==YY?.data&&!(YY.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==YY?.type&&"key"!==YY.type&&"delta"!==YY.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==YY?.timestamp&&!Number.isFinite(YY.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==YY?.duration&&!Number.isFinite(YY.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==YY?.sequenceNumber&&!Number.isFinite(YY.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==YY?.sideData&&("object"!==typeof YY.sideData||null===YY.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new lv(YY?.data??this.data,YY?.type??this.type,YY?.timestamp??this.timestamp,YY?.duration??this.duration,YY?.sequenceNumber??this.sequenceNumber,this.byteLength,YY?.sideData??this.sideData)}}var Hv;!function(YY){YY[YY.PCM=1]="PCM",YY[YY.IEEE_FLOAT=3]="IEEE_FLOAT",YY[YY.ALAW=6]="ALAW",YY[YY.MULAW=7]="MULAW",YY[YY.EXTENSIBLE=65534]="EXTENSIBLE"}(Hv||(Hv={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let vv=-1/0,qv=-1/0,Bv=null;"undefined"!==typeof FinalizationRegistry&&(Bv=new FinalizationRegistry((YY=>{const QY=performance.now();"video"===YY.type?(QY-vv>=1e3&&(dQ._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),vv=QY),"undefined"!==typeof VideoFrame&&YY.data instanceof VideoFrame&&YY.data.close()):(QY-qv>=1e3&&(dQ._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),qv=QY),"undefined"!==typeof AudioData&&YY.data instanceof AudioData&&YY.data.close())})));const Vv=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(Vv);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class yv{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(YY){}close(){if(this._closingPromise)return;const YY=this._connectedTrack;if(!YY)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===YY.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==YY.output.state&&"finalized"!==YY.output.state&&YY.output._muxer.onTrackClose(YY)})()}async _flushOrWaitForOngoingClose(YY){return this._closingPromise??=(async()=>{await this._flushAndClose(YY),this._closed=!0})()}}class pv extends yv{constructor(YY){if(super(),!Kb.includes(YY))throw new TypeError(`Invalid video codec \'${YY}\'. Must be one of: ${Kb.join(", ")}.`);this._codec=YY}}const Zv=(YY,QY)=>{if(YY.metadata.hasOnlyKeyPackets&&"key"!==QY.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class fv extends pv{constructor(YY){super(YY)}add(YY,QY){if(!(YY instanceof lv))throw new TypeError("packet must be an EncodedPacket.");if(YY.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==QY&&(!QY||"object"!==typeof QY))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),Zv(this._connectedTrack,YY),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,YY,QY)}}class Cv extends yv{constructor(YY){if(super(),!Gb.includes(YY))throw new TypeError(`Invalid audio codec \'${YY}\'. Must be one of: ${Gb.join(", ")}.`);this._codec=YY}}class ov extends yv{constructor(YY){if(super(),!Ab.includes(YY))throw new TypeError(`Invalid subtitle codec \'${YY}\'. Must be one of: ${Ab.join(", ")}.`);this._codec=YY}}class Fv{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((YY=>Kb.includes(YY)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((YY=>Gb.includes(YY)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((YY=>Ab.includes(YY)))}_codecUnsupportedHint(YY){return""}_isFragmentedIsobmff(){return!1}}class xv extends Fv{constructor(){let YY=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!YY||"object"!==typeof YY)throw new TypeError("options must be an object.");if(void 0!==YY.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(YY.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==YY.minimumFragmentDuration&&(!FQ(YY.minimumFragmentDuration)||YY.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==YY.onFtyp&&"function"!==typeof YY.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==YY.onMoov&&"function"!==typeof YY.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==YY.onMdat&&"function"!==typeof YY.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==YY.onMoof&&"function"!==typeof YY.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==YY.metadataFormat&&!["mdir","mdta","udta","auto"].includes(YY.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=YY}getSupportedTrackCounts(){const YY=2**32-1;return{video:{min:0,max:YY},audio:{min:0,max:YY},subtitle:{min:0,max:YY},total:{min:0,max:YY}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(YY){return new RH(YY,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Kv extends xv{constructor(YY){super(YY)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Kb,...Db,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Ab]}_codecUnsupportedHint(YY){return(new Dv).getSupportedCodecs().includes(YY)?" Switching to MOV will grant support for this codec.":""}}class ev extends xv{constructor(YY){super(YY)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Kb,...Db,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Ab]}}class Dv extends xv{constructor(YY){super(YY)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Kb,...Gb]}_codecUnsupportedHint(YY){return(new Kv).getSupportedCodecs().includes(YY)?" Switching to MP4 will grant support for this codec.":""}}const Gv=["video","audio","subtitle"];class Av{constructor(YY,QY,bY,lY,HY){this.id=YY,this.output=QY,this.type=bY,this.source=lY,this.metadata=HY}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(YY){if(!(YY instanceof Av))throw new TypeError("other must be an OutputTrack.");if(this===YY)return!1;const QY=KQ(this.metadata.group),bY=KQ(YY.metadata.group);for(const lY of QY){if(this.type!==YY.type&&bY.some((YY=>lY===YY)))return!0;if(bY.some((YY=>lY._pairedGroups.has(YY))))return!0}return!1}}class Lv extends Av{constructor(YY,QY,bY,lY){super(YY,QY,"video",bY,lY)}}class mv extends Av{constructor(YY,QY,bY,lY){super(YY,QY,"audio",bY,lY)}}class Pv extends Av{constructor(YY,QY,bY,lY){super(YY,QY,"subtitle",bY,lY)}}class rv{constructor(){this._pairedGroups=new Set}pairWith(YY){if(!(YY instanceof rv))throw new TypeError("other must be an OutputTrackGroup.");if(this===YY)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(YY),YY._pairedGroups.add(this)}}const jv=YY=>{if(!YY||"object"!==typeof YY)throw new TypeError("metadata must be an object.");if(void 0!==YY.languageCode&&(QY=YY.languageCode,!pQ.test(QY)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var QY;if(void 0!==YY.name&&"string"!==typeof YY.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==YY.disposition&&(YY=>{if(!YY||"object"!==typeof YY)throw new TypeError("disposition must be an object.");if(void 0!==YY.default&&"boolean"!==typeof YY.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==YY.primary&&"boolean"!==typeof YY.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==YY.forced&&"boolean"!==typeof YY.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==YY.original&&"boolean"!==typeof YY.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==YY.commentary&&"boolean"!==typeof YY.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==YY.hearingImpaired&&"boolean"!==typeof YY.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==YY.visuallyImpaired&&"boolean"!==typeof YY.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(YY.disposition),void 0!==YY.maximumPacketCount&&(!Number.isInteger(YY.maximumPacketCount)||YY.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==YY.bitrate&&(!Number.isFinite(YY.bitrate)||YY.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==YY.averageBitrate&&(!Number.isFinite(YY.averageBitrate)||YY.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==YY.group&&!(YY.group instanceof rv)&&(!Array.isArray(YY.group)||YY.group.some((YY=>!(YY instanceof rv)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class cv extends eQ{get target(){const YY="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(YY);const QY=this._getRootTarget();if(CQ(QY))throw new TypeError(YY);return QY}constructor(YY){if(super(),this.state="pending",this.defaultTrackGroup=new rv,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new HQ,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!YY||"object"!==typeof YY)throw new TypeError("options must be an object.");if(!(YY.format instanceof Fv))throw new TypeError("options.format must be an OutputFormat.");if(!(YY.target instanceof WH||YY.target instanceof sH))throw new TypeError("options.target must be a Target or a PathedTarget.");if(YY.target instanceof WH&&this._rememberTarget(YY.target),void 0!==YY.initTarget&&!(YY.initTarget instanceof WH)&&"function"!==typeof YY.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==YY.onFinalize&&"function"!==typeof YY.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=YY.format,this.LZ=YY.target,this._onFinalize=YY.onFinalize??null,this._initTarget=YY.initTarget??null,this._initTarget instanceof WH&&this._rememberTarget(this._initTarget),this._muxer=YY.format._createMuxer(this)}_getTargetValidated(YY){tY(this.LZ instanceof sH);const QY=this.LZ.getTarget(YY),bY=YY=>{if(!(YY instanceof WH))throw new TypeError("getTarget must return a Target.");return YY};return CQ(QY)?QY.then(bY):bY(QY)}async _getTarget(YY){tY(this.LZ instanceof sH);const QY=await this._getTargetValidated(YY);return this._emit("target",{target:QY,request:YY,isRoot:YY.isRoot}),"canceled"===this.state?await QY._close():this._rememberTarget(QY),QY}_rememberTarget(YY){this._unfinalizedTargets.add(YY),YY.on("finalized",(()=>this._unfinalizedTargets.delete(YY)),{once:!0})}async _getInitTarget(){if(tY(null!==this._initTarget),this._initTarget instanceof WH)return this._initTarget;const YY=await this._initTarget();return"canceled"===this.state?await YY._close():this._rememberTarget(YY),YY}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.LZ instanceof WH)return this._emit("target",{target:this.LZ,request:null,isRoot:!0}),this._rootTarget=this.LZ,this.LZ;const YY={path:this.LZ.rootPath,isRoot:!0,mimeType:this.format.mimeType},QY=this._getTargetValidated(YY),bY=QY=>("canceled"===this.state?QY._close():this._rememberTarget(QY),this._emit("target",{target:QY,request:YY,isRoot:!0}),this._rootTarget=QY,QY);return CQ(QY)?this._rootTargetPromise=QY.then(bY):bY(QY)}_getRootWriter(YY){return this._rootWriterPromise??=(async()=>{const QY=await this._getRootTarget(),bY=new OH(QY,"boolean"===typeof YY?YY:YY(QY));return bY.start(),bY})()}addVideoTrack(YY){let QY=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(YY instanceof pv))throw new TypeError("source must be a VideoSource.");if(jv(QY),void 0!==QY.rotation&&![0,90,180,270].includes(QY.rotation))throw new TypeError(`Invalid video rotation: ${QY.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==QY.flip&&"boolean"!==typeof QY.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==QY.transformationMatrix&&(!Array.isArray(QY.transformationMatrix)||9!==QY.transformationMatrix.length||!QY.transformationMatrix.every((YY=>Number.isFinite(YY)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==QY.frameRate&&(!Number.isFinite(QY.frameRate)||QY.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${QY.frameRate}. Must be a positive number.`);if(void 0!==QY.hasOnlyKeyPackets&&"boolean"!==typeof QY.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==QY.canBeTransparent&&"boolean"!==typeof QY.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==QY.decoderConfig&&ub({decoderConfig:QY.decoderConfig},YY._codec),void 0!==QY.primingPacket){if(!(QY.primingPacket instanceof lv))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===QY.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const bY={...QY};return bY.group??=this.defaultTrackGroup,this._addTrack(new Lv(this.tracks.length+1,this,YY,bY))}addAudioTrack(YY){let QY=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(YY instanceof Cv))throw new TypeError("source must be an AudioSource.");if(jv(QY),void 0!==QY.decoderConfig&&Wb({decoderConfig:QY.decoderConfig},YY._codec),void 0!==QY.primingPacket){if(!(QY.primingPacket instanceof lv))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===QY.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const bY={...QY};return bY.group??=this.defaultTrackGroup,this._addTrack(new mv(this.tracks.length+1,this,YY,bY))}addSubtitleTrack(YY){let QY=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(YY instanceof ov))throw new TypeError("source must be a SubtitleSource.");jv(QY);const bY={...QY};return bY.group??=this.defaultTrackGroup,this._addTrack(new Pv(this.tracks.length+1,this,YY,bY))}setMetadataTags(YY){if((YY=>{if(!YY||"object"!==typeof YY)throw new TypeError("tags must be an object.");if(void 0!==YY.title&&"string"!==typeof YY.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==YY.description&&"string"!==typeof YY.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==YY.artist&&"string"!==typeof YY.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==YY.album&&"string"!==typeof YY.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==YY.albumArtist&&"string"!==typeof YY.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==YY.trackNumber&&(!Number.isInteger(YY.trackNumber)||YY.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==YY.tracksTotal&&(!Number.isInteger(YY.tracksTotal)||YY.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==YY.discNumber&&(!Number.isInteger(YY.discNumber)||YY.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==YY.discsTotal&&(!Number.isInteger(YY.discsTotal)||YY.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==YY.genre&&"string"!==typeof YY.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==YY.date&&(!(YY.date instanceof Date)||Number.isNaN(YY.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==YY.beatsPerMinute&&(!Number.isInteger(YY.beatsPerMinute)||YY.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==YY.lyrics&&"string"!==typeof YY.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==YY.images){if(!Array.isArray(YY.images))throw new TypeError("tags.images, when provided, must be an array.");for(const QY of YY.images){if(!QY||"object"!==typeof QY)throw new TypeError("Each image in tags.images must be an object.");if(!(QY.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof QY.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(QY.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==YY.comment&&"string"!==typeof YY.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==YY.raw){if(!YY.raw||"object"!==typeof YY.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const QY of Object.values(YY.raw))if(null!==QY&&"string"!==typeof QY&&(!Array.isArray(QY)||!QY.every((YY=>"string"===typeof YY)))&&!(QY instanceof Uint8Array)&&!(QY instanceof GQ)&&!(QY instanceof AQ)&&!DQ(QY))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(YY),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=YY}_addTrack(YY){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(YY.source._connectedTrack)throw new Error("Source is already used for a track.");const QY=this.format.getSupportedTrackCounts(),bY=this.tracks.reduce(((QY,bY)=>QY+(bY.type===YY.type?1:0)),0),lY=QY[YY.type].max;if(bY===lY)throw new Error(0===lY?`${this.format._name} does not support ${YY.type} tracks.`:`${this.format._name} does not support more than ${lY} ${YY.type} track`+(1===lY?"":"s")+".");const HY=QY.total.max;if(this.tracks.length===HY)throw new Error(`${this.format._name} does not support more than ${HY} tracks`+(1===HY?"":"s")+" in total.");if(YY.isVideoTrack()){const QY=this.format.getSupportedVideoCodecs();if(0===QY.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(YY.source._codec));if(!QY.includes(YY.source._codec))throw new Error(`Codec \'${YY.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${QY.map((YY=>`\'${YY}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(YY.source._codec))}else if(YY.isAudioTrack()){const QY=this.format.getSupportedAudioCodecs();if(0===QY.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(YY.source._codec));if(!QY.includes(YY.source._codec))throw new Error(`Codec \'${YY.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${QY.map((YY=>`\'${YY}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(YY.source._codec))}else if(YY.isSubtitleTrack()){const QY=this.format.getSupportedSubtitleCodecs();if(0===QY.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(YY.source._codec));if(!QY.includes(YY.source._codec))throw new Error(`Codec \'${YY.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${QY.map((YY=>`\'${YY}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(YY.source._codec))}return this.tracks.push(YY),YY.source._connectedTrack=YY,YY}hasEnoughTracks(){const YY=this.format.getSupportedTrackCounts();for(const bY of Gv){if(this.tracks.reduce(((YY,QY)=>YY+(QY.type===bY?1:0)),0)<YY[bY].min)return!1}const QY=YY.total.min;return!(this.tracks.length<QY)}async start(){const YY=this.format.getSupportedTrackCounts();for(const bY of Gv){const QY=this.tracks.reduce(((YY,QY)=>YY+(QY.type===bY?1:0)),0),lY=YY[bY].min;if(QY<lY)throw new Error(lY===YY[bY].max?`${this.format._name} requires exactly ${lY} ${bY} track${1===lY?"":"s"}.`:`${this.format._name} requires at least ${lY} ${bY} track${1===lY?"":"s"}.`)}const QY=YY.total.min;if(this.tracks.length<QY)throw new Error(QY===YY.total.max?`${this.format._name} requires exactly ${QY} track`+(1===QY?"":"s")+".":`${this.format._name} requires at least ${QY} track`+(1===QY?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(dQ._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const YY=this._mutex.acquire();try{await this._muxer.start();const YY=this.tracks.map((YY=>YY.source._start()));await Promise.all(YY)}finally{(await YY)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const YY=await this._mutex.acquire();try{const YY=this.tracks.map((YY=>YY.source._flushOrWaitForOngoingClose(!0)));await Promise.all(YY),await Promise.all([...this._unfinalizedTargets].map((YY=>YY._close()))),this._unfinalizedTargets.clear()}finally{YY()}})():void("finalized"===this.state&&dQ._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(dQ._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const YY=await this._mutex.acquire();try{const YY=this.tracks.map((YY=>YY.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(YY),await this._muxer.finalize(),this._rootWriterPromise){const YY=await this._rootWriterPromise;YY.finalized||(await YY.flush(),await YY.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(QY){throw this.state="canceled",QY}finally{await Promise.all([...this._unfinalizedTargets].map((YY=>YY._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),YY()}})()}}class hv{constructor(YY,QY,bY,lY,HY){this.frameDurationS=bY,this.onFragment=HY,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=QY,this.lastTimestampUs=QY;const vY=YY=>{this.boxes.push(YY)};this.output=new cv({format:new Kv({fastStart:"fragmented",minimumFragmentDuration:lY,onFtyp:vY,onMoov:vY,onMoof:vY,onMdat:YY=>{vY(YY),this.fragmentDone()}}),target:new NH}),this.source=new fv(YY),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(YY,QY){const bY=new Uint8Array(YY.byteLength);YY.copyTo(bY),this.addData(bY,YY.type,YY.timestamp,QY)}addData(YY,QY,bY,lY){const HY=new lv(YY,QY,(bY-this.firstTimestampUs)/1e6,this.frameDurationS),vY=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,bY),this.pending=this.pending.then((()=>(this.addingTimestampUs=bY,this.source.add(HY,vY?{decoderConfig:lY}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var YY;const QY=wv(this.boxes);this.boxes=[],this.onFragment({bytes:QY,endUs:null!==(YY=this.addingTimestampUs)&&void 0!==YY?YY:this.lastTimestampUs+1e6*this.frameDurationS})}}function wv(YY){const QY=new Uint8Array(YY.reduce(((YY,QY)=>YY+QY.byteLength),0));let bY=0;for(const lY of YY)QY.set(lY,bY),bY+=lY.byteLength;return QY}class dv{constructor(YY,QY,bY,lY){this.plan=YY,this.emit=bY,this.onSlotsLow=lY,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=QY}get partCount(){return this.nextIndex}addFragment(YY){let{bytes:QY,endUs:bY}=YY;this.pendingBytes>0&&this.pendingBytes+QY.byteLength>this.plan.maxBytes&&this.emitPending();let lY=0;for(;QY.byteLength-lY>this.plan.maxBytes-this.pendingBytes;){const YY=this.plan.maxBytes-this.pendingBytes;this.hold(QY.subarray(lY,lY+YY)),lY+=YY,this.emitPending()}this.hold(QY.subarray(lY)),this.completeUntilUs=bY,bY-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(YY){this.pending.push(YY),this.pendingBytes+=YY.byteLength}emitPending(){var YY;const QY=wv(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(YY=this.completeUntilUs)&&void 0!==YY?YY:this.partStartUs,this.emit({index:this.nextIndex++,bytes:QY,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class gv{constructor(YY,QY,bY,lY){let HY=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,qY=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=YY,this.partPlan=QY,this.post=bY,this.onSegmentEncoded=lY,this.journal=HY,this.onMuxFailed=qY,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new vY,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(YY){this.clock.noteArrival(YY)}recordingMs(YY){return this.clock.recordingMs(YY)}requestCut(){this.cutRequested=!0}needsKeyFrame(YY){const QY=null===this.segment?0:(YY-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||QY>=this.segmentDurationMs))&&(this.pendingCutUs=YY);const bY=this.keyFrameMissed||this.pendingCutUs===YY;return this.cutRequested=!1,this.keyFrameMissed=!1,bY}onChunk(YY,QY,bY){if(null!==QY&&void 0!==QY&&QY.decoderConfig&&(this.decoderConfig=QY.decoderConfig),null!==this.pendingCutUs&&YY.timestamp>=this.pendingCutUs){if("key"!==YY.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(YY.timestamp,bY),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const lY=this.segment;if(null===lY.journalHeader)return lY.mp4.add(YY,this.decoderConfig),YY.byteLength;const HY=new Uint8Array(YY.byteLength);return YY.copyTo(HY),lY.mp4.addData(HY,YY.type,YY.timestamp,this.decoderConfig),lY.chunkTimestampsUs.push(YY.timestamp),lY.unjournaled.push({recordingId:lY.journalHeader.recordingId,segmentId:lY.journalId,index:lY.chunkCount++,timestampUs:YY.timestamp,key:"key"===YY.type,data:HY}),performance.now()-lY.lastJournalMs>=250&&this.journalChunks(lY),YY.byteLength}openSegment(YY,QY){const bY=this.nextJournalId++,lY=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:bY,containerCodec:QY.containerCodec,codec:QY.codec,width:QY.width,height:QY.height,fps:QY.fps,decoderConfig:this.decoderConfig,firstTimestampUs:YY,epochOffsetMs:this.clock.epochOffsetMs}:null,HY=[],vY=new dv(this.partPlan,YY,(vY=>{this.postPart(bY,QY,YY,vY,null===lY?null:HY)}),(()=>{var YY;(null===(YY=this.segment)||void 0===YY?void 0:YY.journalId)===bY&&this.requestCut()})),qY=this.partPlan.keyframeIntervalMs/1e3*.9,BY=new hv(QY.containerCodec,YY,1/QY.fps,qY,(YY=>{vY.addFragment(YY)}));return this.post({type:"videoSegmentOpened",journalId:bY}),{mp4:BY,parts:vY,format:QY,journalId:bY,journalHeader:lY,unjournaled:[],chunkTimestampsUs:HY,chunkCount:0,lastJournalMs:performance.now()}}postPart(YY,QY,bY,lY,HY){const{width:vY,height:qY,codec:BY,fps:VY}=QY,{startMs:yY}=function(YY,QY,bY,lY){const HY=YY/1e3+bY;return{startMs:HY,endMs:HY+QY/1e3+1e3/lY}}(bY,0,this.clock.epochOffsetMs,VY),{completeUntilUs:pY}=lY,ZY=null===pY?yY:this.recordingMs(pY),fY=lY.bytes.buffer,CY=null===HY||null===pY?null:function(YY,QY){let bY=0,lY=YY.length;for(;bY<lY;){const HY=bY+lY>>1;YY[HY]<QY?bY=HY+1:lY=HY}return bY}(HY,pY);this.post({type:"videoPart",journalId:YY,index:lY.index,bytes:fY,meta:{startMs:yY,endMs:ZY,width:vY,height:qY,codec:BY},completeUntilUs:pY,completeUntilIndex:CY},[fY])}journalChunks(YY){const QY=YY.journalHeader;null!==this.journal&&null!==QY&&0!==YY.unjournaled.length&&(QY.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...QY},YY.unjournaled),YY.unjournaled=[],YY.lastJournalMs=performance.now())}closeSegment(YY){const QY=this.segment;this.segment=null,this.pendingCutUs=null,null!==QY&&(YY&&this.onSegmentEncoded(),this.journalChunks(QY),this.finishing=this.finishing.then((async()=>{let YY=null;try{await QY.mp4.finish()}catch(bY){YY=bY}QY.parts.finish(),this.post({type:"videoSegmentClosed",journalId:QY.journalId,parts:QY.parts.partCount}),null!==YY&&(console.error("Failed to finish a session replay video segment.",YY),this.onMuxFailed(YY instanceof Error?YY.message:String(YY)))})).catch((YY=>{console.error("Failed to close a session replay video segment.",YY)})))}whenFinished(){return this.finishing}}function zv(YY,QY){return null!==YY&&QY>=YY}class iv{constructor(YY,QY,bY,lY,HY){let vY=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=YY,this.cssSize=bY,this.post=lY,this.encoderPreference=HY,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new WY,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new jY(function(YY){const QY=PY.map((QY=>rY(YY,QY)));let bY=QY.length-1;for(;bY>0&&QY[bY].maxFps===QY[bY-1].maxFps&&QY[bY].maxMacroblocks===QY[bY-1].maxMacroblocks;)bY--;return bY}(YY)),this.limiter=new gY(YY.maxFps),this.captureFps=YY.maxFps,this.segmenter=new gv(YY.segmentDurationMs,QY,lY,(()=>{this.encoderFailures=0}),vY,(YY=>{this.stopVideo(`Muxer failed: ${YY}`)})),this.still=new CY(lY),this.stats=this.emptyStats()}handleFrame(YY,QY,bY){const lY=performance.now();try{this.stats.deliveredFrames++;const HY=YY.timestamp/1e3;if(this.segmenter.noteFrameArrival(HY),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(HY))return void this.stats.droppedForFpsCap++;if(this.still.offer(YY,this.segmenter.recordingMs(YY.timestamp)),null===bY)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(QY),this.noteCaptureFps(bY,lY),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(zv(this.rebuildDueMs,lY)||zv(this.fpsRebuildDueMs,lY)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=zv(this.rebuildDueMs,lY)?null:this.rebuildDueMs,this.fpsRebuildDueMs=zv(this.fpsRebuildDueMs,lY)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,YY)}finally{YY.close();const QY=performance.now()-lY;this.stats.workerBusyMs+=QY,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,QY),this.maybePostStats(lY)}}resize(YY){0!==YY.width&&0!==YY.height&&(this.cssSize=YY,this.scheduleRebuildIfSizeChanged())}updateHealth(YY,QY){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const bY=this.quality.getLevelIndex(),lY=this.levelLimits().maxMacroblocks,HY=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:YY,pingMs:QY});if(this.backpressureDropsSinceHealth=0,HY){const{maxFps:YY,maxMacroblocks:QY}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:YY,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(YY),this.quality.getLevelIndex()<bY?this.rebuildDueMs=performance.now()+2e3:(null===this.active||QY!==lY||YY<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(YY){return this.hidden=YY,YY?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(YY){this.suspended=!0;const QY=this.operations.then(YY).catch((YY=>{console.error("Session replay encoder operation failed.",YY)})).finally((()=>{this.operations===QY&&(this.suspended=!1)}));return this.operations=QY,QY}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var YY;null===(YY=this.active)||void 0===YY||YY.encoder.close(),this.active=null}async drainAndCloseSegment(){const YY=this.active;null===YY||await async function(YY,QY){let bY;const lY=new Promise((YY=>{bY=setTimeout((()=>{YY(!1)}),QY)}));try{return await Promise.race([YY.then((()=>!0)),lY])}finally{clearTimeout(bY)}}(YY.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(YY,"flush timed out")}encode(YY,QY){const bY=this.segmenter.needsKeyFrame(QY.timestamp)||QY.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;bY&&(this.lastKeyframeUs=QY.timestamp);const lY=this.scaleToEncoder(YY,QY);try{YY.encoder.encode(lY,{keyFrame:bY})}catch(HY){return void(HY instanceof DOMException&&("InvalidStateError"===HY.name||"EncodingError"===HY.name)?this.failEncoder(YY,HY.message):++this.refusedFrames>=30?this.failEncoder(YY,`refused 30 frames in a row: ${String(HY)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",HY))}finally{lY!==QY&&lY.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(YY,QY){let bY=QY;if(!this.scalerFailed)try{bY=this.scaler.scale(QY,YY.size)}catch(lY){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",lY)}return bY.displayWidth===YY.size.width&&bY.displayHeight===YY.size.height||(YY.sentMismatchedFrame=!0),bY}onEncoderOutput(YY,QY,bY){const lY=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(YY,QY,{containerCodec:bY.candidate.containerCodec,codec:bY.candidate.config.codec,width:bY.size.width,height:bY.size.height,fps:bY.fps}),this.stats.workerBusyMs+=performance.now()-lY}noteBackingSize(YY){null!==this.backingSize&&cY(this.backingSize,YY)||(this.backingSize=YY,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(YY,QY){this.captureFps=YY,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=QY+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(YY){return!cY(YY.size,this.targetSize())||YY.maxMacroblocks!==this.levelLimits().maxMacroblocks||YY.fps!==this.encodeFps()}targetSize(){var YY;return function(YY,QY,bY){const lY=QY.width*QY.height<YY.width*YY.height?QY:YY;let HY=hY(Math.max(lY.width,64)),vY=hY(Math.max(lY.height,64));if(wY({width:HY,height:vY})>bY){const YY=HY,QY=vY;for(HY=hY(HY*Math.sqrt(16*bY*16/(HY*vY))),vY=hY(HY*QY/YY);wY({width:HY,height:vY})>bY;)HY-=2,vY=hY(HY*QY/YY)}return{width:HY,height:vY}}(this.cssSize,null!==(YY=this.backingSize)&&void 0!==YY?YY:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||cY(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const YY=performance.now(),QY=this.encodeFps(),bY=this.targetSize(),{maxMacroblocks:lY}=this.levelLimits(),HY=lY/this.config.maxMacroblocks,vY=function(YY){const QY={width:YY.width,height:YY.height,bitrate:YY.bitrate,framerate:YY.maxFps},bY=[],lY=[YY.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],HY=YY.preferQualityLatency?OY:uY;for(const vY of lY)for(const YY of zY)for(const lY of iY)for(const qY of HY)bY.push({config:{...QY,codec:YY,hardwareAcceleration:vY,bitrateMode:lY,latencyMode:qY,avc:{format:"avc"}},containerCodec:"avc"});return bY.push({config:{...QY,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),bY}({...bY,bitrate:Math.round(dY(this.config,bY,HY)*QY/this.config.maxFps),maxFps:QY,...this.encoderPreference});let qY=null,BY=0;for(let ZY=this.firstViableCandidate;ZY<vY.length&&null===qY;ZY++){const YY=await VideoEncoder.isConfigSupported(vY[ZY].config).catch((YY=>(console.warn("VideoEncoder.isConfigSupported threw.",vY[ZY].config,YY),null)));null!==YY&&void 0!==YY&&YY.supported&&(qY=vY[ZY],BY=ZY,this.firstViableCandidate=ZY)}if(null===qY)return void this.markUnavailable(`No supported encoder config at ${bY.width}x${bY.height}`);const VY=new VideoEncoder({output:(YY,QY)=>{this.onEncoderOutput(YY,QY,yY)},error:YY=>{this.failEncoder(yY,YY.message)}}),yY={encoder:VY,candidates:vY,candidateIndex:BY,candidate:qY,size:bY,fps:QY,maxMacroblocks:lY,sentMismatchedFrame:!1};this.active=yY,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=zv(this.rebuildDueMs,YY)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{VY.configure(qY.config)}catch(pY){return void this.failEncoder(yY,pY instanceof Error?pY.message:String(pY))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return rY(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(YY,QY){console.error("Session replay encoder failed.",YY.candidate.config,QY),this.active===YY&&(this.active=null,"closed"!==YY.encoder.state&&YY.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(YY,QY,bY){var lY;let HY=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const vY=null===(lY=YY[QY])||void 0===lY?void 0:lY.config.hardwareAcceleration;if(!("prefer-hardware"===vY&&bY||"no-preference"!==vY&&HY))return QY+1;for(let qY=QY+1;qY<YY.length;qY++)if(YY[qY].config.hardwareAcceleration!==vY)return qY;return YY.length}(YY.candidates,YY.candidateIndex,YY.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${QY}`))}stopVideo(YY){if(this.unavailable)return;const QY=this.active;this.active=null,null!==QY&&"closed"!==QY.encoder.state&&QY.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(YY)}markUnavailable(YY){console.warn(`Session replay video stopped: ${YY}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:YY})}))}maybePostStats(YY){var QY,bY,lY,HY;const vY=YY-this.statsWindowStartMs;if(vY<5e3)return;const qY=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:vY,qualityLevel:this.quality.getLevelIndex(),codec:null!==(QY=null===qY||void 0===qY?void 0:qY.candidate.config.codec)&&void 0!==QY?QY:null,hardwareAcceleration:null!==(bY=null===qY||void 0===qY?void 0:qY.candidate.config.hardwareAcceleration)&&void 0!==bY?bY:null,encodeWidth:null!==(lY=null===qY||void 0===qY?void 0:qY.size.width)&&void 0!==lY?lY:0,encodeHeight:null!==(HY=null===qY||void 0===qY?void 0:qY.size.height)&&void 0!==HY?HY:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=YY}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let uv=null,Ov=null,Wv=0;function tv(YY){let QY=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(YY,{transfer:QY})}self.onmessage=YY=>{const QY=YY.data;if("stillsInit"!==QY.type)if(null===Ov)switch(QY.type){case"init":uv=new iv(QY.videoConfig,QY.partPlan,QY.cssSize,tv,QY.encoderPreference,QY.journalRecordingId&&LY.supported?{recordingId:QY.journalRecordingId,journal:new LY}:null);break;case"frame":if(null===uv){console.warn("Session replay video worker got a frame before its pipeline started"),QY.image.close();break}!function(YY,QY,bY,lY,HY){if(QY instanceof VideoFrame)return void YY.handleFrame(QY,lY,HY);let vY;try{vY=new VideoFrame(QY,{timestamp:bY})}catch(qY){return 0===Wv++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",qY),void(30===Wv&&YY.stopVideo(`Bitmap frames keep failing: ${qY instanceof Error?qY.message:String(qY)}`))}finally{QY.close()}Wv=0,YY.handleFrame(vY,lY,HY)}(uv,QY.image,QY.timestampUs,QY.ip,QY.captureFps);break;case"resize":uv.resize(QY.cssSize);break;case"health":uv.updateHealth(QY.gameFps,QY.pingMs);break;case"hidden":uv.setHidden(QY.hidden);break;case"flush":uv.flushSegment();break;case"cut":uv.cutAtNextFrame();break;case"gameJoined":uv.gameJoined()}else!function(YY,QY){switch(QY.type){case"frame":QY.image instanceof ImageBitmap?YY.handleFrame(QY.image,QY.timestampUs,QY.captureFps):QY.image.close();break;case"hidden":YY.setHidden(QY.hidden);break;case"flush":case"cut":case"gameJoined":YY.flush()}}(Ov,QY);else Ov=new FY(QY.plan,tv)}})();', "Worker", void 0, bY.p + "sessionReplayVideo.worker.dddb1820.worker.js")
    }

    function pQ(YY) {
      return Math.max(2, 2 * Math.floor(YY / 2))
    }

    function ZQ(YY) {
      return Math.ceil(YY.width / 16) * Math.ceil(YY.height / 16)
    }
    class fQ {
      constructor(YY) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / YY
      }
      setMaxFps(YY) {
        const QY = 1e3 / YY;
        this.nextDueMs += QY - this.intervalMs, this.intervalMs = QY
      }
      shouldKeep(YY) {
        return !(YY < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = YY - this.nextDueMs > this.intervalMs ? YY + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class CQ {
      constructor(YY, QY, bY) {
        this.budgetMsPerSecond = YY, this.minFps = QY, this.smoothedCostMs = bY
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(YY) {
        const QY = this.paused ? .5 : .05;
        this.smoothedCostMs += (YY - this.smoothedCostMs) * QY
      }
      maxFps(YY) {
        return this.paused ? .1 : Math.min(YY, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class oQ {
      static isSupported() {
        const YY = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== YY && "requestFrame" in YY.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(YY, QY, bY) {
        this.onFrame = QY, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = YY.captureStream(0);
        const lY = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in lY ? lY : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(bY), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const YY of this.stream.getTracks()) YY.stop();
        this.video.srcObject = null
      }
    }
    class FQ {
      constructor(YY, QY, bY, lY, HY) {
        this.worker = YY, this.grab = lY, this.events = HY, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = bY.msPerSecond, this.frameCostFloorMs = bY.frameCostFloorMs, this.budget = new CQ(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = QY, this.captureFps = this.budgetedFps(), this.frameLimiter = new fQ(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(YY) {
        if (this.stop(), this.render = YY, "stream" === this.grab.path) {
          const QY = new oQ(YY.canvas, (YY => {
            this.onStreamFrame(YY)
          }), (YY => {
            this.stream === QY && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${YY instanceof Error?YY.message:String(YY)}`))
          }));
          this.stream = QY
        }
      }
      stop() {
        var YY;
        this.render = null, this.pendingGrab = null, null === (YY = this.stream) || void 0 === YY || YY.close(), this.stream = null
      }
      setMaxFps(YY) {
        this.wantedFps = YY, this.applyFps()
      }
      onAfterRender() {
        const YY = performance.timeOrigin + performance.now(),
          QY = this.render;
        if (null === QY) return;
        const bY = performance.now();
        if (null !== this.pendingGrab) {
          if (bY - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(YY)) return;
        const lY = {
          startMs: bY,
          timestampUs: Math.round(1e3 * YY),
          ip: {
            width: QY.canvas.width,
            height: QY.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, lY) : "bitmap" === this.grab.path ? this.grabBitmap(QY.canvas, lY) : this.grabVideoFrame(QY.canvas, lY)
      }
      requestStreamFrame(YY, QY) {
        this.pendingGrab = QY;
        try {
          YY.request()
        } catch (bY) {
          return this.pendingGrab = null, void this.grabFailed(bY)
        }
        QY.syncMs = performance.now() - QY.startMs
      }
      grabVideoFrame(YY, QY) {
        let bY;
        try {
          bY = new VideoFrame(YY, {
            timestamp: QY.timestampUs
          })
        } catch (lY) {
          return void this.grabFailed(lY)
        }
        this.deliver(bY, QY), this.recordCost(Math.max(2 * (performance.now() - QY.startMs), this.frameCostFloorMs))
      }
      grabBitmap(YY, QY) {
        const bY = this.grab.cssSize(),
          lY = function(YY, QY, bY) {
            const lY = QY.width * QY.height < YY.width * YY.height ? QY : YY;
            let HY = pQ(Math.max(lY.width, 64)),
              vY = pQ(Math.max(lY.height, 64));
            if (ZQ({
                width: HY,
                height: vY
              }) > bY) {
              const YY = HY,
                QY = vY;
              for (HY = pQ(HY * Math.sqrt(16 * bY * 16 / (HY * vY))), vY = pQ(HY * QY / YY); ZQ({
                  width: HY,
                  height: vY
                }) > bY;) HY -= 2, vY = pQ(HY * QY / YY)
            }
            return {
              width: HY,
              height: vY
            }
          }(0 === bY.width ? QY.ip : bY, QY.ip, this.grab.maxMacroblocks);
        this.pendingGrab = QY, createImageBitmap(YY, {
          resizeWidth: lY.width,
          resizeHeight: lY.height,
          resizeQuality: "low"
        }).then((YY => {
          this.pendingGrab === QY ? (this.pendingGrab = null, this.deliverMeasured(YY, QY)) : YY.close()
        }), (YY => {
          this.pendingGrab === QY && (this.pendingGrab = null, this.grabFailed(YY))
        })), QY.syncMs = performance.now() - QY.startMs
      }
      onStreamFrame(YY) {
        const QY = this.pendingGrab;
        if (null === QY) return;
        this.pendingGrab = null;
        const bY = performance.now();
        let lY;
        try {
          lY = new VideoFrame(YY, {
            timestamp: QY.timestampUs
          })
        } catch (HY) {
          return void this.grabFailed(HY)
        }
        QY.syncMs += performance.now() - bY, this.deliverMeasured(lY, QY)
      }
      deliverMeasured(YY, QY) {
        const bY = performance.now();
        this.deliver(YY, QY), this.recordCost(Math.max(QY.syncMs + performance.now() - bY, this.frameCostFloorMs))
      }
      deliver(YY, QY) {
        const bY = {
          type: "frame",
          image: YY,
          timestampUs: QY.timestampUs,
          ip: QY.ip,
          captureFps: QY.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(bY, [YY])
        } catch (lY) {
          return YY.close(), void this.grabFailed(lY)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(YY) {
        this.budget.record(YY), this.applyFps()
      }
      grabFailed(YY) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", YY);
        !(YY instanceof DOMException && "InvalidStateError" === YY.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${YY instanceof Error?YY.message:String(YY)}`))
      }
      applyFps() {
        const YY = this.budgetedFps();
        if (YY === this.captureFps) return;
        this.captureFps = YY, this.frameLimiter.setMaxFps(YY);
        const QY = this.budgetMsPerSecond > 0 && this.budget.paused;
        QY !== this.paused && (this.paused = QY, this.events.pausedChanged(QY, this.budget.averageCostMs), QY && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var xQ = bY(1636);
    class KQ {
      constructor(YY) {
        this.events = YY, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var YY;
        const QY = (0, xQ.Y)().gameRender();
        if (null === QY || QY.canvas === this.canvas) return QY;
        const bY = null !== this.canvas;
        return this.canvas = QY.canvas, this.observe(QY.canvas, null !== (YY = QY.contextEvents) && void 0 !== YY ? YY : QY.canvas), bY ? this.events.onCanvasSwapped(QY) : this.events.onFirstCanvas(QY), QY
      }
      stop() {
        var YY, QY;
        null === (YY = this.resizeObserver) || void 0 === YY || YY.disconnect(), null === (QY = this.listeners) || void 0 === QY || QY.abort()
      }
      observe(YY, QY) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: bY
        } = this.listeners;
        QY.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: bY
        }), QY.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: bY
        });
        const lY = YY.getBoundingClientRect();
        this.size = {
          width: Math.round(lY.width),
          height: Math.round(lY.height)
        }, this.resizeObserver = new ResizeObserver((YY => {
          const QY = YY[YY.length - 1].contentRect,
            bY = {
              width: Math.round(QY.width),
              height: Math.round(QY.height)
            };
          0 !== bY.width && 0 !== bY.height && (this.size = bY, this.events.onResized(bY))
        })), this.resizeObserver.observe(YY)
      }
    }
    const eQ = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      DQ = 12e4;
    class GQ extends Error {
      constructor(YY, QY) {
        super(QY), this.reason = YY
      }
    }
    class AQ {
      constructor(YY, QY, bY, lY, HY) {
        this.access = YY, this.uploadToken = QY, this.transport = bY, this.callbacks = lY, this.options = HY, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(YY) {
        return this.segments.has(YY)
      }
      open(YY, QY) {
        this.segments.set(YY, {
          journalId: YY,
          sequence: QY,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(YY, QY) {
        const bY = this.segments.get(YY);
        if (void 0 !== bY) {
          bY.parts.push(QY), bY.bytes += QY.bytes.byteLength, !bY.cut && null === bY.totalParts && bY.bytes > this.options.maxHeldBytes / 2 && (bY.cut = !0, this.callbacks.cut());
          for (const YY of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(YY, "byteCap"), this.downUntilMs = this.options.nowMs() + DQ
          }
          this.pump()
        }
      }
      close(YY, QY) {
        const bY = this.segments.get(YY);
        void 0 !== bY && (bY.totalParts = QY, this.pump())
      }
      forget(YY) {
        this.segments.delete(YY)
      }
      releaseAll() {
        for (const YY of this.segments.values()) YY.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: YY.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let YY = 0;
        for (const QY of this.segments.values()) YY += QY.bytes;
        return YY
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let QY = this.nextWork(); null !== QY; QY = this.nextWork()) try {
            await this.advance(QY)
          } catch (YY) {
            const bY = YY instanceof GQ ? YY.reason : "unreachable",
              lY = "unreachable" === bY || "refused" === bY;
            console.warn(`Session replay part joiner failed on video segment ${QY.sequence}; uploading ${lY?"every held segment":"it"} straight to storage.`, YY), "unreachable" === bY && (this.downUntilMs = this.options.nowMs() + DQ);
            for (const HY of lY ? [...this.segments.values()] : [QY]) this.handBack(HY, bY)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const YY of this.segments.values())
          if (YY.sentParts < YY.parts.length || YY.totalParts === YY.parts.length) return YY;
        return null
      }
      async advance(YY) {
        if (YY.sentParts < YY.parts.length) return this.expectHeld(await this.sendPart(YY, YY.parts[YY.sentParts])), void YY.sentParts++;
        for (let QY = 0; this.owns(YY.journalId); QY++) {
          const bY = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: YY.sequence,
            parts: YY.parts.length
          })));
          if (!this.owns(YY.journalId)) return;
          if ("stored" === bY.outcome && bY.stored.parts === YY.parts.length) return this.segments.delete(YY.journalId), void this.callbacks.stored(YY.journalId, YY.sequence, bY.stored);
          if ("missing" !== bY.outcome || QY >= 2) throw this.failure(bY);
          for (const QY of bY.parts) {
            if (!this.owns(YY.journalId)) return;
            const bY = YY.parts[QY];
            if (void 0 === bY) throw new GQ("missing", `the joiner asked for part ${QY} of ${YY.parts.length}`);
            this.expectHeld(await this.sendPart(YY, bY))
          }
        }
      }
      sendPart(YY, QY) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: YY.sequence,
          index: QY.index,
          meta: {
            ...QY.meta,
            startMs: Math.round(QY.meta.startMs),
            endMs: Math.round(QY.meta.endMs)
          },
          completeUntilUs: QY.completeUntilUs
        }, QY.bytes)))
      }
      expectHeld(YY) {
        if ("buffered" !== YY.outcome) throw this.failure(YY)
      }
      failure(YY) {
        if ("refused" === YY.outcome) return this.refused = !0, new GQ("refused", `refused: ${YY.reason}`);
        const QY = "stored" === YY.outcome ? "shortStored" : "missing" === YY.outcome ? "missing" : "closed";
        return new GQ(QY, `answered ${YY.outcome}`)
      }
      async request(YY) {
        for (let bY = 1;; bY++) {
          try {
            return await YY()
          } catch (QY) {
            if (bY >= 3) throw QY
          }
          await this.options.wait(1e3 * 2 ** (bY - 1))
        }
      }
      handBack(YY, QY) {
        this.segments.delete(YY.journalId) && (this.stats.handBacks[QY]++, this.callbacks.handBack(YY.journalId, YY.sequence, YY.parts, YY.totalParts))
      }
    }
    const LQ = gY.d;
    class mQ {
      constructor(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = YY, this.uploadToken = QY, this.nextTelemetrySequence = bY, this.queuedDomAfter = lY, this.nowMs = HY, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(YY, QY, bY, lY, HY) {
        const vY = this.segment(YY, QY, bY, lY);
        if (void 0 === HY) return void this.request(vY, 0);
        const qY = HY.then((() => {
          this.stopped || this.segments.get(rQ(YY, QY)) !== vY || vY.requested || this.request(vY, 0), this.videoDue === qY && (this.videoDue = null)
        }));
        this.videoDue = qY
      }
      async takeDom(YY) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, YY);
        const QY = this.dom;
        if ((null === QY || void 0 === QY ? void 0 : QY.sequence) !== YY) return;
        this.dom = null;
        const bY = await QY.upload;
        return void 0 !== bY && PQ(bY, this.nowMs()) ? bY.upload : void 0
      }
      async get(YY, QY, bY, lY, HY) {
        const vY = this.segment(YY, QY, bY, HY),
          qY = vY.requests.find((YY => lY >= YY.first && lY < YY.end));
        if (void 0 === this.valid(vY, lY) && void 0 !== qY) {
          const YY = await qY.answer.catch((() => null));
          if (null !== YY && "rejected" in YY) return YY
        }
        let BY = this.valid(vY, lY);
        if (void 0 === BY) {
          const YY = await this.request(vY, lY).answer;
          if ("rejected" in YY) return YY;
          BY = YY[0]
        }
        return BY
      }
      takeTelemetry(YY) {
        const QY = this.telemetry;
        if ((null === QY || void 0 === QY ? void 0 : QY.sequence) === YY) return this.telemetry = null, PQ(QY.held, this.nowMs()) ? QY.held.target : void 0
      }
      peek(YY, QY, bY) {
        const lY = this.segments.get(rQ(YY, QY));
        return void 0 === lY ? void 0 : this.valid(lY, bY)
      }
      expire(YY, QY, bY) {
        const lY = this.segments.get(rQ(YY, QY)),
          HY = null === lY || void 0 === lY ? void 0 : lY.held.get(bY);
        if (void 0 !== lY && void 0 !== HY)
          for (const [vY, qY] of lY.held) qY.expiresAtMs <= HY.expiresAtMs && lY.held.delete(vY)
      }
      stop() {
        this.stopped = !0
      }
      forget(YY, QY) {
        this.segments.delete(rQ(YY, QY))
      }
      segment(YY, QY, bY, lY) {
        const HY = rQ(YY, QY);
        let vY = this.segments.get(HY);
        return void 0 === vY && (vY = {
          kind: YY,
          sequence: QY,
          contentType: bY,
          slots: lY,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(HY, vY)), vY
      }
      valid(YY, QY) {
        const bY = YY.held.get(QY);
        return void 0 !== bY && PQ(bY, this.nowMs()) ? bY.target : void 0
      }
      telemetryToAskFor() {
        const YY = this.nextTelemetrySequence(),
          QY = this.telemetry;
        return this.telemetryAsked === YY || null !== QY && QY.sequence === YY && PQ(QY.held, this.nowMs()) ? null : YY
      }
      domToAskFor() {
        var YY;
        const QY = this.queuedDomAfter(this.domTaken);
        return null === QY || QY.sequence === (null === (YY = this.dom) || void 0 === YY ? void 0 : YY.sequence) ? null : QY
      }
      request(YY, QY) {
        const bY = QY < YY.slots.count ? YY.slots.count : QY + 1,
          lY = this.nowMs();
        YY.requested = !0;
        const HY = "video" === YY.kind ? this.telemetryToAskFor() : null;
        null !== HY && (this.telemetryAsked = HY);
        const vY = "video" === YY.kind ? this.domToAskFor() : null,
          qY = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: YY.kind,
            sequence: YY.sequence,
            contentType: YY.contentType,
            parts: {
              first: QY,
              count: bY - QY,
              maxBytes: YY.slots.maxBytes
            },
            ...null === HY ? {} : {
              nextTelemetry: {
                sequence: HY,
                maxBytes: LQ
              }
            },
            ...null === vY ? {} : {
              dom: vY
            }
          });
        if (null !== vY) {
          const YY = qY.then((YY => {
            if ("rejected" in YY || void 0 === YY.domUpload) return;
            const {
              expiresInSecs: QY,
              ...bY
            } = YY.domUpload;
            return {
              upload: bY,
              expiresAtMs: lY + 1e3 * QY
            }
          }), (() => {
            var YY;
            (null === (YY = this.dom) || void 0 === YY ? void 0 : YY.sequence) === vY.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: vY.sequence,
            upload: YY
          }
        }
        const BY = qY.then((bY => {
            var vY, qY;
            if ("rejected" in bY) return bY;
            const BY = lY + 1e3 * bY.expiresInSecs;
            bY.targets.forEach(((bY, lY) => {
              YY.held.set(QY + lY, {
                target: bY,
                expiresAtMs: BY
              })
            }));
            return null !== HY && HY >= this.nextTelemetrySequence() && (null !== (vY = null === (qY = this.telemetry) || void 0 === qY ? void 0 : qY.sequence) && void 0 !== vY ? vY : -1) <= HY && void 0 !== bY.telemetryTarget && (this.telemetry = {
              sequence: HY,
              held: {
                target: bY.telemetryTarget,
                expiresAtMs: BY
              }
            }), bY.targets
          })),
          VY = {
            first: QY,
            end: bY,
            answer: BY
          };
        YY.requests.push(VY);
        const yY = () => {
          YY.requests.splice(YY.requests.indexOf(VY), 1), null !== HY && this.telemetryAsked === HY && (this.telemetryAsked = null)
        };
        return BY.then(yY, yY), VY
      }
    }

    function PQ(YY, QY) {
      return YY.expiresAtMs - 6e4 > QY
    }

    function rQ(YY, QY) {
      return `${YY}:${QY}`
    }
    const jQ = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function cQ(YY) {
      return new Promise((QY => {
        const bY = () => {
            clearTimeout(lY), window.removeEventListener("online", bY), QY()
          },
          lY = setTimeout(bY, YY);
        window.addEventListener("online", bY)
      }))
    }
    const hQ = ["video", "dom"],
      wQ = "video",
      dQ = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      gQ = "an earlier part of its segment was dropped",
      zQ = new Set([403, 408, 409, 429]),
      iQ = new Set(["RequestTimeout", "IncompleteBody"]);
    class uQ {
      constructor(YY, QY, bY, lY) {
        this.transport = YY, this.uploadToken = QY, this.options = bY, this.callbacks = lY, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new mQ(YY, QY, (() => {
          var YY;
          return null !== (YY = this.nextSequence.get("telemetry")) && void 0 !== YY ? YY : 0
        }), (YY => {
          const QY = this.queue.find((QY => "dom" === QY.kind && QY.sequence > YY));
          return void 0 === QY ? null : {
            sequence: QY.sequence,
            byteLength: QY.bytes.byteLength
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
        return this.queue.map((YY => {
          let {
            kind: QY,
            sequence: bY,
            meta: lY
          } = YY;
          return {
            kind: QY,
            sequence: bY,
            meta: lY
          }
        }))
      }
      openSegment(YY, QY, bY, lY) {
        const HY = this.takeSequence(YY);
        return this.prefetchTargets(YY, HY, QY, bY, lY), HY
      }
      prefetchTargets(YY, QY, bY, lY, HY) {
        this.stopped || this.targets.prefetch(YY, QY, bY, lY, HY)
      }
      peekTarget(YY, QY, bY) {
        return this.targets.peek(YY, QY, bY)
      }
      closeSegment(YY, QY) {
        this.targets.forget(YY, QY), YY === wQ && this.brokenSegments.delete(QY)
      }
      enqueue(YY) {
        var QY, bY, lY;
        const HY = null !== (QY = null !== (bY = null === (lY = YY.part) || void 0 === lY ? void 0 : lY.sequence) && void 0 !== bY ? bY : YY.sequence) && void 0 !== QY ? QY : null;
        if (this.stopped) return this.callbacks.onDropped(YY, "uploader stopped", HY), null;
        if (null !== HY && YY.kind === wQ && this.brokenSegments.has(HY)) return this.callbacks.onDropped(YY, gQ, HY), null;
        "still" === YY.kind && this.removeQueued(YY.kind);
        const vY = {
            ...YY,
            sequence: null !== HY && void 0 !== HY ? HY : this.takeSequence(YY.kind)
          },
          qY = this.queue.findIndex(((QY, bY) => (bY > 0 || !this.uploadInFlight) && dQ[QY.kind] > dQ[YY.kind]));
        return this.queue.splice(-1 === qY ? this.queue.length : qY, 0, vY), this.queuedBytes += YY.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(vY) ? vY.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const YY of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= YY.bytes.byteLength, this.callbacks.onDropped(YY, "uploader stopped", YY.sequence)
      }
      takeSequence(YY) {
        var QY;
        const bY = null !== (QY = this.nextSequence.get(YY)) && void 0 !== QY ? QY : 0;
        return this.nextSequence.set(YY, bY + 1), bY
      }
      removeQueued(YY) {
        for (let QY = this.queue.length - 1; QY >= (this.uploadInFlight ? 1 : 0); QY--)
          if (this.queue[QY].kind === YY) {
            const [YY] = this.queue.splice(QY, 1);
            this.queuedBytes -= YY.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const YY of hQ)
          for (const QY of [!1, !0])
            for (let bY = this.uploadInFlight ? 1 : 0; bY < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const lY = this.queue[bY];
              if (lY.kind !== YY || !0 === lY.dropLast && !QY) {
                bY++;
                continue
              }
              const [HY] = this.queue.splice(bY, 1);
              this.queuedBytes -= HY.bytes.byteLength, this.callbacks.onDropped(HY, "backlog over cap", HY.sequence), this.segmentBroken(HY)
            }
      }
      segmentBroken(YY) {
        if (void 0 !== YY.part && YY.kind === wQ) {
          this.brokenSegments.add(YY.sequence);
          for (let QY = this.queue.length - 1; QY >= (this.uploadInFlight ? 1 : 0); QY--) {
            const bY = this.queue[QY];
            bY.kind === wQ && void 0 !== bY.part && bY.sequence === YY.sequence && (this.queue.splice(QY, 1), this.queuedBytes -= bY.bytes.byteLength, this.callbacks.onDropped(bY, gQ, bY.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const YY = this.queue[0];
            this.uploadInFlight = !0;
            const QY = await this.upload(YY);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= YY.bytes.byteLength, "uploaded" !== QY.type ? (this.callbacks.onDropped(YY, QY.reason, YY.sequence), this.segmentBroken(YY), "refused" !== QY.type || this.stopped || "telemetry" !== YY.kind || (console.warn(`Session replay uploads refused (${QY.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(QY.reason))) : this.callbacks.onUploaded(YY, YY.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(YY) {
        let QY = null,
          bY = 0;
        for (let HY = 1;; HY++) {
          try {
            if (null === QY) {
              const bY = await this.requestTarget(YY);
              if ("rejected" in bY) {
                if (!bY.retryable) return {
                  type: "refused",
                  reason: bY.reason
                };
                throw new Error(`rejected for now: ${bY.reason}`)
              }
              QY = bY
            }
            try {
              "put" === QY.type ? await this.transport.put(QY.url, YY.bytes, YY.contentType, QY.ifNoneMatch) : await this.transport.post(QY.target, YY.bytes, YY.contentType)
            } catch (lY) {
              if (lY instanceof kY.e && null !== lY.status && lY.status < 500 && !zQ.has(lY.status) && (null === lY.storageCode || !iQ.has(lY.storageCode))) return console.warn(`Session replay ${YY.kind} segment ${YY.sequence} refused by storage:`, lY), {
                type: "dropped",
                reason: lY.message
              };
              throw lY
            }
            return {
              type: "uploaded"
            }
          } catch (lY) {
            const HY = lY instanceof Error ? lY.message : String(lY),
              vY = void 0 === YY.part ? "" : ` part ${YY.part.index}`;
            if (console.warn(`Session replay ${YY.kind} segment ${YY.sequence}${vY} upload failed:`, lY), lY instanceof kY.e && (403 === lY.status && (QY = null, void 0 !== YY.part && this.targets.expire(YY.kind, YY.sequence, YY.part.index)), ++bY >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: HY
            }
          }
          const vY = Math.min(3e4, this.options.baseBackoffMs * 2 ** (HY - 1));
          if (await this.options.wait(vY * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(YY) {
        const {
          part: QY
        } = YY;
        if (void 0 !== QY) {
          const bY = await this.targets.get(YY.kind, YY.sequence, YY.contentType, QY.index, QY.slots);
          return "rejected" in bY ? bY : {
            type: "post",
            target: bY
          }
        }
        const bY = "dom" === YY.kind ? await this.targets.takeDom(YY.sequence) : void 0;
        if (void 0 !== bY) return {
          type: "put",
          url: bY.uploadUrl,
          ifNoneMatch: bY.ifNoneMatch
        };
        const lY = "telemetry" === YY.kind && YY.bytes.byteLength <= LQ ? this.targets.takeTelemetry(YY.sequence) : void 0;
        if (void 0 !== lY) return {
          type: "post",
          target: lY
        };
        const HY = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: YY.kind,
          sequence: YY.sequence,
          contentType: YY.contentType,
          byteLength: YY.bytes.byteLength
        });
        return "rejected" in HY ? HY : {
          type: "put",
          url: HY.uploadUrl,
          ifNoneMatch: HY.ifNoneMatch
        }
      }
    }

    function OQ(YY) {
      return 8 + YY
    }
    class WQ {
      constructor(YY, QY, bY, lY, HY) {
        let vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = YY, this.slots = QY, this.manifest = bY, this.journal = lY, this.cut = HY, this.joiner = vY, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(YY, QY) {
        switch (YY.type) {
          case "videoSegmentOpened": {
            var bY, lY;
            if (null !== (bY = this.joiner) && void 0 !== bY && bY.accepting) {
              var HY;
              const QY = this.uploader.takeSequence("video");
              this.joiner.open(YY.journalId, QY), this.openJournalId = YY.journalId, null === (HY = this.journal) || void 0 === HY || HY.videoQueued(YY.journalId, QY);
              break
            }
            const vY = this.uploader.openSegment("video", "video/mp4", this.slots, QY);
            this.segments.set(YY.journalId, {
              sequence: vY,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = YY.journalId, null === (lY = this.journal) || void 0 === lY || lY.videoQueued(YY.journalId, vY);
            break
          }
          case "videoPart": {
            var vY;
            if (null !== (vY = this.joiner) && void 0 !== vY && vY.owns(YY.journalId)) {
              const {
                index: QY,
                bytes: bY,
                meta: lY,
                completeUntilUs: HY,
                completeUntilIndex: vY
              } = YY;
              this.joiner.addPart(YY.journalId, {
                index: QY,
                bytes: bY,
                meta: lY,
                completeUntilUs: HY,
                completeUntilIndex: vY
              });
              break
            }
            const QY = this.segments.get(YY.journalId);
            void 0 !== QY && this.enqueuePart(YY.journalId, QY.sequence, YY);
            break
          }
          case "videoSegmentClosed": {
            var qY;
            if (null !== (qY = this.joiner) && void 0 !== qY && qY.owns(YY.journalId)) {
              var BY;
              if (this.openJournalId === YY.journalId && (this.openJournalId = null), YY.parts > 0) this.joiner.close(YY.journalId, YY.parts);
              else this.joiner.forget(YY.journalId), null === (BY = this.journal) || void 0 === BY || BY.videoSettled(YY.journalId);
              break
            }
            const QY = this.segments.get(YY.journalId);
            if (void 0 === QY) break;
            QY.totalParts = YY.parts, this.openJournalId === YY.journalId && (this.openJournalId = null), this.maybeDone(YY.journalId, QY);
            break
          }
        }
      }
      joinedStored(YY, QY, bY) {
        this.manifest.setVideoSegment(QY, bY.meta, null), this.storedWhole.set(QY, YY)
      }
      joinedHandedBack(YY, QY, bY, lY) {
        const HY = {
          sequence: QY,
          settledParts: 0,
          totalParts: lY,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(YY, HY), this.uploader.prefetchTargets("video", QY, "video/mp4", this.slots);
        for (const vY of bY) this.enqueuePart(YY, QY, vY)
      }
      enqueuePart(YY, QY, bY) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: bY.bytes,
          meta: {
            type: "video",
            meta: bY.meta,
            journalId: YY,
            index: bY.index,
            completeUntilUs: bY.completeUntilUs,
            completeUntilIndex: bY.completeUntilIndex
          },
          part: {
            sequence: QY,
            index: bY.index,
            slots: this.slots
          }
        })
      }
      landed(YY, QY) {
        if (null !== YY.completeUntilUs && YY.meta.endMs > YY.meta.startMs) {
          var bY, lY;
          const HY = this.segments.get(YY.journalId);
          void 0 !== HY && (HY.landedParts = YY.index + 1), this.manifest.setVideoSegment(QY, YY.meta, YY.index + 1), null === (bY = this.journal) || void 0 === bY || bY.videoPartLanded(YY.journalId, {
            partsLanded: YY.index + 1,
            completeUntilUs: YY.completeUntilUs,
            meta: YY.meta
          }, null !== (lY = YY.completeUntilIndex) && void 0 !== lY ? lY : 0)
        }
        this.settled(YY)
      }
      dropped(YY) {
        this.settled(YY), YY.journalId === this.openJournalId && YY.journalId !== this.cutJournalId && (this.cutJournalId = YY.journalId, this.cut())
      }
      listed(YY, QY) {
        if (null !== QY)
          for (const [lY, HY] of this.segments) HY.sequence === YY && (HY.listedParts = Math.max(HY.listedParts, QY), this.maybeDone(lY, HY));
        else {
          const QY = this.storedWhole.get(YY);
          var bY;
          void 0 !== QY && (this.storedWhole.delete(YY), null === (bY = this.journal) || void 0 === bY || bY.videoSettled(QY))
        }
      }
      settled(YY) {
        const QY = this.segments.get(YY.journalId);
        void 0 !== QY && (QY.settledParts++, this.maybeDone(YY.journalId, QY))
      }
      maybeDone(YY, QY) {
        if (null === QY.totalParts || QY.settledParts < QY.totalParts) return;
        const bY = QY.listedParts >= QY.landedParts;
        var lY, HY;
        QY.uploaded || (QY.uploaded = !0, this.uploader.closeSegment("video", QY.sequence), bY || null === (lY = this.journal) || void 0 === lY || lY.videoUploaded(YY));
        bY && (this.segments.delete(YY), null === (HY = this.journal) || void 0 === HY || HY.videoSettled(YY))
      }
    }
    var tQ = bY(5742),
      EQ = bY(6996),
      UQ = bY(6969);
    const NQ = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (IQ = 64, sQ = jY.h, 9 + IQ * OQ(sQ))
    };
    var IQ, sQ;
    const nQ = {
        msPerSecond: vY.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: vY.desktop.captureFrameCostFloorMs
      },
      MQ = {
        count: 1,
        maxBytes: NQ.maxBytes
      };
    class aQ {
      constructor(YY, QY) {
        this.deps = YY, this.videoStatus = QY, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new KQ({
          onFirstCanvas: YY => {
            void 0 === YY.noVideo ? this.attachToCanvas(YY) : (0, EQ.m)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = YY.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: YY => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== YY.noVideo ? this.videoUnavailable(YY.noVideo) : null !== this.capture && (this.capture.start(YY), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: YY => {
            this.postToWorker({
              type: "resize",
              cssSize: YY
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
      attachToCanvas(YY) {
        const QY = this.deps.videoConfig;
        let bY = null,
          lY = "video";
        if ("recorded_stills" === this.videoStatus ? (bY = () => {
            this.startStills(YY)
          }, lY = "stills") : "no_game" === this.videoStatus && null !== QY && (bY = () => {
            this.startVideo(YY, QY), this.setVideoStatus("not_filmed", null)
          }), null !== bY) try {
          bY()
        } catch (HY) {
          console.warn(`Session replay couldn't start its ${lY}; recording DOM and events without it.`, HY), this.videoUnavailable(`${lY} couldn't start: ${HY instanceof Error?HY.message:String(HY)}`)
        }
      }
      startVideo(YY, QY) {
        var bY, lY, HY;
        const vY = new yQ,
          qY = (0, jY.l)(QY),
          BY = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          VY = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => yY), BY),
          yY = new WQ(this.deps.uploader, qY, this.deps.manifest, this.deps.journal, BY, VY);
        this.beginCapture(vY, yY), this.joiner = VY, this.deps.debug.joiner = null !== (bY = null === VY || void 0 === VY ? void 0 : VY.stats) && void 0 !== bY ? bY : null;
        const pY = (0, NY.getOperatingSystem)(),
          ZY = (0, UY.d)();
        this.postToWorker({
          type: "init",
          videoConfig: QY,
          partPlan: {
            ...qY,
            partDurationMs: QY.partDurationMs,
            keyframeIntervalMs: QY.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: QY.softwareEncoderPlatforms.includes(pY),
            preferQualityLatency: "ios" === pY
          },
          journalRecordingId: null !== (lY = null === (HY = this.deps.journal) || void 0 === HY ? void 0 : HY.recordingId) && void 0 !== lY ? lY : null
        });
        const fY = function(YY, QY, bY, lY) {
          const HY = lY && YY.streamGrabEngines.includes(bY) ? "stream" : YY.videoFrameGrabPlatforms.includes(QY) ? "videoFrame" : "bitmap";
          return {
            path: HY,
            frameCostFloorMs: Math.max(YY.captureFrameCostFloorMs, "stream" === HY ? 2.5 : 0, "ios" === QY ? 3.5 : 0)
          }
        }(QY, pY, ZY, oQ.isSupported() && !YY.renderer.endsWith("webgpu"));
        this.capture = new FQ(vY, QY.maxFps, {
          msPerSecond: QY.captureBudgetMsPerSecond,
          frameCostFloorMs: fY.frameCostFloorMs
        }, {
          path: fY.path,
          maxMacroblocks: QY.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: YY => {
            this.endVideo(), this.videoStopped("stopped_error", YY)
          },
          pausedChanged: UQ.k
        }), this.capture.start(YY)
      }
      startStills(YY) {
        const QY = new yQ,
          bY = new WQ(this.deps.uploader, MQ, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(QY, bY), this.postToWorker({
          type: "stillsInit",
          plan: NQ
        }), this.capture = new FQ(QY, 2, nQ, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: YY => {
            this.endVideo(), this.videoStopped("stopped_error", YY)
          },
          pausedChanged: UQ.k
        }), this.capture.start(YY)
      }
      beginCapture(YY, QY) {
        YY.onmessage = YY => {
          this.onWorkerMessage(YY.data, QY)
        }, YY.onerror = QY => {
          console.error("Session replay video worker error.", QY.message), this.worker === YY && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${QY.message||"it didn't load"}`))
        }, this.worker = YY, this.uploads = QY, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(YY, QY, bY) {
        return new AQ(YY, this.deps.recording.uploadToken, new QQ(YY.url), {
          stored: (YY, bY, lY) => {
            QY().joinedStored(YY, bY, lY), this.deps.pageExit.segmentLanded()
          },
          handBack: (YY, bY, lY, HY) => {
            QY().joinedHandedBack(YY, bY, lY, HY)
          },
          cut: bY
        }, {
          wait: cQ,
          nowMs: Date.now,
          maxHeldBytes: eQ[this.deps.platformType]
        })
      }
      onWorkerMessage(YY, QY) {
        var bY, lY, HY, vY;
        switch (YY.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), QY.onWorkerMessage(YY, "videoSegmentOpened" === YY.type ? null === (bY = this.deps.dom()) || void 0 === bY ? void 0 : bY.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(YY, document.hidden);
            break;
          case "stats":
            HY = this.deps.debug, vY = YY.stats, HY.workerStats.push(vY), HY.workerStats.length > 120 && HY.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(YY.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = YY.level, null === (lY = this.capture) || void 0 === lY || lY.setMaxFps(YY.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, hY.c)(),
              level: YY.level,
              maxFps: YY.maxFps,
              reason: YY.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${YY.level} (${YY.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(YY.reason)
        }
      }
      videoUnavailable(YY) {
        var QY, bY;
        null === (QY = this.capture) || void 0 === QY || QY.stop(), this.capture = null, null === (bY = this.worker) || void 0 === bY || bY.terminate(), this.worker = null, this.videoStopped("stopped_error", YY)
      }
      videoStopped(YY, QY) {
        (0, EQ.m)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = QY, "stopped_error" === YY && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(YY, QY))
      }
      setVideoStatus(YY, QY) {
        this.videoStatus = YY, (0, EQ.m)(YY) || (0, tQ.l)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, UQ.o)(YY, QY)
      }
      maybeLogStats(YY) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const QY = Math.round(1e3 * YY.encodedFrames / YY.windowMs);
        console.warn(`Session replay stats: ${QY} fps encoded, ${YY.encodeWidth}x${YY.encodeHeight} ${YY.hardwareAcceleration}`)
      }
      onCellular() {
        (0, EQ.m)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var YY;
        null === (YY = this.capture) || void 0 === YY || YY.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const QY = this.worker;
        this.worker = null, setTimeout((() => {
          null === QY || void 0 === QY || QY.terminate()
        }), 15e3)
      }
      postToWorker(YY) {
        var QY;
        null === (QY = this.worker) || void 0 === QY || QY.postMessage(YY)
      }
    }
    const XQ = 3 * gY.d / 4,
      TQ = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var RQ = bY(42146);
    const SQ = {
        count: 1,
        maxBytes: jY.h
      },
      JQ = "image/jpeg";
    class kQ {
      constructor(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gY.f;
        this.uploader = YY, this.manifest = QY, this.relay = bY, this.keepalive = lY, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(YY, QY) {
        let {
          bytes: bY,
          small: lY,
          atMs: HY
        } = YY;
        const vY = bY.byteLength <= SQ.maxBytes ? bY : lY;
        null !== vY && (this.latest = {
          bytes: vY,
          small: lY,
          atMs: HY
        }, QY && this.upload())
      }
      upload() {
        var YY, QY;
        const bY = this.latest;
        if (this.stopped || null === bY || bY.atMs <= (null !== (YY = null === (QY = this.queued) || void 0 === QY ? void 0 : QY.atMs) && void 0 !== YY ? YY : -1 / 0)) return;
        const lY = this.takeSequence();
        this.queued = {
          atMs: bY.atMs,
          sequence: lY
        }, this.uploader.enqueue({
          kind: "still",
          contentType: JQ,
          bytes: bY.bytes,
          meta: {
            type: "still",
            atMs: bY.atMs,
            sequence: lY
          },
          part: {
            sequence: lY,
            index: 0,
            slots: SQ
          }
        })
      }
      landed(YY) {
        this.manifest.setStill(YY.atMs, YY.sequence), this.uploader.closeSegment("still", YY.sequence)
      }
      dropped(YY) {
        this.uploader.closeSegment("still", YY.sequence)
      }
      beacon() {
        var YY, QY, bY, lY;
        const HY = this.latest;
        if (this.stopped || null === HY || HY.atMs <= (null !== (YY = null === (QY = this.manifest.contents.still) || void 0 === QY ? void 0 : QY.atMs) && void 0 !== YY ? YY : -1 / 0)) return;
        const vY = (null === (bY = this.queued) || void 0 === bY ? void 0 : bY.atMs) === HY.atMs ? this.queued : null;
        if (null !== vY && this.keepalive.isInFlight(JQ)) return void this.manifest.setStill(HY.atMs, vY.sequence);
        const qY = null !== (lY = null === vY || void 0 === vY ? void 0 : vY.sequence) && void 0 !== lY ? lY : this.nextSequence,
          BY = this.uploader.peekTarget("still", qY, 0);
        if (void 0 !== BY)
          for (const VY of [HY.bytes, HY.small])
            if (null !== VY && this.sendBeacon(BY, VY)) return null === vY && this.takeSequence(), void this.manifest.setStill(HY.atMs, qY)
      }
      sendBeacon(YY, QY) {
        var bY, lY;
        const HY = null !== (bY = null === (lY = this.relay) || void 0 === lY ? void 0 : lY.beacon({
          method: "POST",
          url: YY.url,
          fields: YY.fields
        }, QY, JQ, this.keepalive)) && void 0 !== bY ? bY : null;
        if (null !== HY) return HY;
        const {
          form: vY,
          byteLength: qY
        } = (0, RQ.j)(YY, QY, JQ);
        return this.keepalive.sendUploadBeacon(YY.url, vY, qY)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const YY = this.nextSequence++;
        return this.prefetchNext(), YY
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, JQ, SQ)
      }
    }
    var Yb = bY(6979),
      Qb = bY(42149),
      bb = bY(42152),
      lb = bY(42165),
      Hb = bY(9302),
      vb = bY(9307);

    function qb(YY) {
      return 50 * Math.floor(YY / 50)
    }
    class Bb {
      constructor() {
        this.writer = new Hb.e((0, hY.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(YY, QY, bY) {
        null !== YY && (this.setActionBits(YY.getActionBits(), (0, hY.c)()), this.setPointerLocked(YY.isPointerLocked(), (0, hY.c)()), this.unsubscribers.push(YY.onKey(((YY, QY, lY, HY, vY, qY) => {
          const BY = (0, vb.g)(YY);
          vY || !bY ? this.writer.writeKey(qb(qY), BY, QY, lY, HY) : 0 !== BY && null === (0, vb.i)(YY) && this.writer.writeKey(qb(qY), 0, QY, lY, HY)
        })), YY.onActions(((YY, QY) => {
          this.setActionBits(YY, QY)
        })), YY.onPointerLock(((YY, QY) => {
          this.setPointerLocked(YY, QY)
        })))), this.unsubscribers.push((0, xQ.Q)((() => {
          const YY = (0, xQ.l)();
          this.writer.writeFrame((0, hY.c)() - YY, YY), this.framesSinceFpsSample++, QY()
        })))
      }
      writeState(YY, QY) {
        this.writer.writeState((0, hY.c)(), {
          backingWidth: YY.canvas.width,
          backingHeight: YY.canvas.height,
          cssWidth: YY.cssWidth,
          cssHeight: YY.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: YY.renderer,
          pingMs: YY.pingMs,
          hidden: QY,
          qualityLevel: YY.qualityLevel
        })
      }
      writeEvent(YY) {
        this.writer.writeEvent((0, hY.c)(), YY)
      }
      sampleFps() {
        const YY = performance.now(),
          QY = YY - this.lastFpsSampleMs,
          bY = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = YY, this.framesSinceFpsSample = 0, 0 === bY || QY <= 0 ? null : 1e3 * bY / QY
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const YY = this.writer.chunkStartMs,
          QY = (0, hY.c)(),
          bY = this.writer.takeChunk(QY);
        return 0 !== this.actionBits && this.writer.writeActions(QY, this.actionBits), this.pointerLocked && this.writer.writeEvent(QY, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: bY,
          startMs: YY,
          endMs: QY
        }
      }
      stop() {
        for (const YY of this.unsubscribers) YY();
        this.unsubscribers = []
      }
      setPointerLocked(YY, QY) {
        YY !== this.pointerLocked && (this.pointerLocked = YY, this.writer.writeEvent(QY, YY ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(YY, QY) {
        YY !== this.actionBits && (this.actionBits = YY, this.writer.writeActions(qb(QY), YY))
      }
    }
    var Vb = bY(42171);
    class yb {
      constructor(YY, QY) {
        var bY;
        this.recording = YY, this.telemetry = new Bb, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const lY = QY.dryRun ? null : null !== (bY = YY.partJoiner) && void 0 !== bY ? bY : null,
          HY = null === lY ? null : (0, JY.j)(bQ(lY)),
          qY = QY.dryRun ? new RQ.e : new RQ.i((0, dY.b)().segmentUploadUrl, {
            relay: HY
          }),
          BY = QY.dryRun ? function(YY) {
            var QY, bY, lY, HY;
            const qY = vY[YY],
              BY = aY("replayLowMemoryFps");
            return {
              ...qY,
              maxFps: null !== (QY = aY("replayMaxFps")) && void 0 !== QY ? QY : qY.maxFps,
              maxMacroblocks: null !== (bY = aY("replayMaxMacroblocks")) && void 0 !== bY ? bY : qY.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (lY = aY("replayCaptureBudgetMs")) && void 0 !== lY ? lY : qY.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (HY = aY("replayCaptureCostFloorMs")) && void 0 !== HY ? HY : qY.captureFrameCostFloorMs,
              softwareEncoderPlatforms: XY("replayEncoder", "software", "hardware", qY.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: XY("replayGrab", "videoFrame", "bitmap", qY.videoFrameGrabPlatforms),
              streamGrabEngines: TY(qY.streamGrabEngines),
              lowMemoryVideo: null === BY ? qY.lowMemoryVideo : {
                ...qY.lowMemoryVideo,
                maxFps: BY
              }
            }
          }(QY.platformType) : YY.videoConfig && (yY = YY.videoConfig, pY = QY.platformType, {
            ...vY[pY],
            ...yY
          });
        var yY, pY;
        const ZY = (0, EQ.d)(BY);
        this.videoConfig = BY && (0, EQ.g)(BY), (0, tQ.l)((0, EQ.m)(ZY) ? "video" : "dom_only", YY), this.manifest = new WY(YY.recordingId, YY.uploadToken, !QY.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: YY.expiresAtMs - 6e4,
          onSend: YY => {
            var QY;
            null === (QY = this.journal) || void 0 === QY || QY.manifestSent(YY)
          },
          onListed: YY => {
            let {
              list: QY,
              value: bY
            } = YY;
            var lY, HY;
            if ("videoSegments" === QY) null === (lY = this.video.uploads) || void 0 === lY || lY.listed(bY.sequence, null !== (HY = bY.parts) && void 0 !== HY ? HY : null);
            else if ("telemetrySegments" === QY) {
              var vY;
              null === (vY = this.journal) || void 0 === vY || vY.telemetrySettled(bY.sequence)
            } else {
              var qY;
              null === (qY = this.journal) || void 0 === qY || qY.domSettled(bY.sequence)
            }
          }
        }), !QY.dryRun && lb.d.supported && (this.journal = new vQ(new lb.d, YY, this.manifest.contents, (0, dY.b)())), this.debug = function() {
          const YY = {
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
          return window.sessionReplayDebug = YY, YY
        }(), this.uploader = new uQ(qY, YY.uploadToken, {
          ...jQ,
          maxBacklogBytes: TQ[QY.platformType],
          wait: cQ
        }, {
          onUploaded: (YY, QY) => {
            var bY;
            this.debug.uploadedBytesByKind[YY.kind] = (null !== (bY = this.debug.uploadedBytesByKind[YY.kind]) && void 0 !== bY ? bY : 0) + YY.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(YY.meta, QY, YY.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (YY, QY, bY) => {
            var lY;
            if (console.warn(`Session replay dropped a ${YY.kind} segment: ${QY}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === YY.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (lY = this.video.uploads) || void 0 === lY || lY.dropped(YY.meta);
            else if ("still" === YY.meta.type) this.stills.dropped(YY.meta);
            else if ("telemetry" === YY.meta.type && null !== bY) {
              var HY;
              null === (HY = this.journal) || void 0 === HY || HY.telemetrySettled(bY)
            } else if ("dom" === YY.meta.type && null !== bY) {
              var vY;
              null === (vY = this.journal) || void 0 === vY || vY.domSettled(bY)
            }
          },
          onStopped: YY => {
            this.stop(`uploads refused: ${YY}`)
          }
        }), this.stills = new kQ(this.uploader, this.manifest, HY), this.pageExit = new qQ({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var YY, QY;
            null === (YY = this.dom) || void 0 === YY || YY.cut(), null === (QY = this.dom) || void 0 === QY || QY.cutAfterNextBatch()
          },
          postToWorker: YY => {
            this.video.postToWorker(YY)
          },
          writeEvent: YY => {
            this.telemetry.writeEvent(YY)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var YY;
            null === (YY = this.video.joiner) || void 0 === YY || YY.releaseAll()
          }
        }), this.video = new aQ({
          recording: YY,
          videoConfig: this.videoConfig,
          joinerAccess: lY,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: QY.dryRun ? {
            logStats: !0 === sY.k.getItem("replayLogStats")
          } : MY,
          platformType: QY.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, ZY);
        const fY = QY.dryRun ? function() {
          var YY;
          const QY = null !== (YY = (0, nY.d)() ? IY.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== YY ? YY : sY.k.getItem("replayPostHogHost");
          return "string" === typeof QY && QY.length > 0 ? {
            apiHost: QY,
            projectApiKey: "dry-run"
          } : null
        }() : YY.posthog;
        if (this.ownFpsMonitor = null === fY ? new Vb.b({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, VY.n.subscribe("sessionReplayLowFps", (YY => {
            let {
              low: QY
            } = YY;
            this.isStopped || this.onLowFps(QY)
          })), VY.n.subscribe("sessionReplayStayProgress", (YY => {
            !this.isStopped && this.manifest.updateCurrentStay(YY) && this.manifest.sendSoon()
          })), VY.n.subscribe("sessionReplayGameQuit", (YY => {
            let {
              reasons: QY,
              gameName: bY
            } = YY;
            QY.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(bY) && this.pageExit.sendManifest()
          })), null !== QY.currentGame && (this.listStay(QY.currentGame), VY.n.Rp("sessionReplayStayOpened", QY.currentGame.gameNameWithVariation)), this.start(YY.expiresAtMs), this.dom = null, null !== fY) {
          const bY = new PY(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: YY => this.isStopped || this.pageExit.isHiding || document.hidden && !YY
          }, this.journal, new rY.e, QY.dryRun ? null : new EY(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = bY, (0, UQ.d)({
            recording: YY,
            posthog: fY,
            videoStatus: this.video.videoStatus,
            dryRun: QY.dryRun,
            timelineJournal: this.journal,
            onDomBatch: YY => {
              bY.add(YY)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var YY, QY;
        return null !== (YY = null === (QY = this.videoConfig) || void 0 === QY ? void 0 : QY.manifestIntervalMs) && void 0 !== YY ? YY : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(YY) {
        const {
          lobbyName: QY,
          ...bY
        } = YY;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === QY ? bY : {
          ...bY,
          lobbyName: QY
        })
      }
      gameJoined(YY) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(YY), VY.n.Rp("sessionReplayStayOpened", YY.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(YY, QY) {
        this.isStopped || (this.manifest.addCreatorGrant(YY, QY), this.manifest.send())
      }
      onLowFps(YY) {
        this.lowFpsOpen = YY, YY && this.manifest.flagCurrentGame("lowFps")
      }
      start(YY) {
        const QY = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var YY;
          this.flushTelemetry(), null === (YY = this.dom) || void 0 === YY || YY.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, YY - Date.now() - 6e4))), this.pageExit.listen(QY), this.telemetry.attach((0, bb.b)(), (() => {
          var YY;
          null === (YY = this.video.capture) || void 0 === YY || YY.onAfterRender()
        }), (0, qY.w)(this.recording));
        for (const bY of ["error", "unhandledrejection"]) window.addEventListener(bY, (YY => {
          (0, Qb.c)(YY) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: QY
        });
        (0, EQ.e)((() => {
          this.video.onCellular()
        }), QY), null !== this.journal && (0, Yb.b)(QY)
      }
      stop(YY) {
        var QY, bY;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${YY}`), this.debug.stoppedReason = YY, this.lifetime.abort();
          for (const YY of this.timers) clearTimeout(YY);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, UQ.r)(), this.telemetry.stop(), this.flushTelemetry(), null === (QY = this.dom) || void 0 === QY || QY.cut(), null === (bY = this.dom) || void 0 === bY || bY.close(), this.video.endVideo(), this.manifest.send(), (0, tQ.l)("events_only", this.recording)
        }
      }
      onStateTick() {
        var YY, QY;
        const bY = this.video.canvasWatch.check();
        if (null === bY) return;
        const {
          cssSize: lY
        } = this.video.canvasWatch, HY = (0, BY.f)();
        this.telemetry.writeState({
          canvas: null !== (YY = bY.backing) && void 0 !== YY ? YY : bY.canvas,
          cssWidth: lY.width,
          cssHeight: lY.height,
          renderer: bY.renderer,
          pingMs: HY,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= XQ && this.flushTelemetry();
        const vY = this.telemetry.sampleFps(),
          qY = document.hidden ? null : vY;
        if (null === (QY = this.ownFpsMonitor) || void 0 === QY || QY.addSample(qY, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: qY,
            pingMs: HY
          }), null !== this.video.capture) {
          const {
            averageMs: YY,
            fps: QY,
            grabPath: bY
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: YY,
            budgetFps: QY,
            grabPath: bY
          }
        }
      }
      onSegmentUploaded(YY, QY, bY) {
        var lY;
        if ("video" === YY.type) null === (lY = this.video.uploads) || void 0 === lY || lY.landed(YY, QY);
        else if ("still" === YY.type) this.stills.landed(YY);
        else if ("dom" === YY.type) {
          var HY;
          null === (HY = this.journal) || void 0 === HY || HY.domLanded(QY, YY.chunk), this.manifest.addDomSegment({
            sequence: QY,
            ...YY.chunk
          })
        } else {
          var vY;
          null === (vY = this.journal) || void 0 === vY || vY.telemetryLanded(QY, bY, YY.startMs, YY.endMs), this.manifest.addTelemetrySegment(QY, YY.startMs, YY.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: YY,
          startMs: QY,
          endMs: bY
        } = this.telemetry.takeChunk(), lY = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: YY,
          meta: {
            type: "telemetry",
            startMs: QY,
            endMs: bY
          }
        });
        var HY;
        null !== lY && (null === (HY = this.journal) || void 0 === HY || HY.telemetryQueued(lY, YY, QY, bY));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  38032: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY,
      h: () => HY,
      j: () => BY,
      k: () => vY,
      n: () => qY
    });
    const lY = 4194304,
      HY = 16777216,
      vY = 25,
      qY = 4096,
      BY = 8192
  },
  38028: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      f: () => VY,
      g: () => HY,
      i: () => BY,
      l: () => qY,
      o: () => pY,
      q: () => yY,
      t: () => ZY
    });
    var lY = bY(38032);
    const HY = "/v1/part",
      vY = "/v1/finish",
      qY = "/v1/release",
      BY = "/v1/relay",
      VY = lY.d,
      yY = 6e4,
      pY = 15e3;

    function ZY(YY) {
      return Math.ceil(YY / 16384 * 1e3)
    }
  },
  9302: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => jY,
      i: () => cY
    });
    var lY = bY(9307);
    const HY = 827609666,
      vY = 2,
      qY = 1,
      BY = 13,
      VY = 1,
      yY = 2,
      pY = 3,
      ZY = 4,
      fY = 5,
      CY = 7,
      oY = 19,
      FY = 6,
      xY = 7,
      KY = 7,
      eY = 1,
      DY = 2,
      GY = 4,
      AY = 65535,
      LY = 10,
      mY = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      PY = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function rY(YY) {
      return Math.max(0, Math.min(AY, Math.round(YY)))
    }
    class jY {
      constructor(YY) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(YY)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - BY
      }
      writeFrame(YY, QY) {
        this.reserve(CY);
        const bY = this.view,
          lY = this.length;
        bY.setUint8(lY, VY), bY.setUint32(lY + 1, this.timeUnits(YY), !0), bY.setUint16(lY + 5, rY(100 * QY), !0), this.length += CY
      }
      writeState(YY, QY) {
        this.reserve(oY);
        const bY = this.view,
          lY = this.length;
        bY.setUint8(lY, yY), bY.setUint32(lY + 1, this.timeUnits(YY), !0), bY.setUint16(lY + 5, rY(QY.backingWidth), !0), bY.setUint16(lY + 7, rY(QY.backingHeight), !0), bY.setUint16(lY + 9, rY(QY.cssWidth), !0), bY.setUint16(lY + 11, rY(QY.cssHeight), !0), bY.setUint16(lY + 13, rY(100 * QY.devicePixelRatio), !0), bY.setUint8(lY + 15, mY.indexOf(QY.renderer)), bY.setUint16(lY + 16, null === QY.pingMs ? AY : rY(Math.min(QY.pingMs, AY - 1)), !0), bY.setUint8(lY + 18, (QY.hidden ? 1 : 0) | (7 & QY.qualityLevel) << 1), this.length += oY
      }
      writeEvent(YY, QY) {
        this.reserve(FY);
        const bY = this.length;
        this.view.setUint8(bY, pY), this.view.setUint32(bY + 1, this.timeUnits(YY), !0), this.view.setUint8(bY + 5, PY.indexOf(QY)), this.length += FY
      }
      writeActions(YY, QY) {
        this.reserve(xY);
        const bY = this.length;
        this.view.setUint8(bY, ZY), this.view.setUint32(bY + 1, this.timeUnits(YY), !0), this.view.setUint16(bY + 5, QY, !0), this.length += xY
      }
      writeKey(YY, QY, bY, lY, HY) {
        this.reserve(KY);
        const vY = this.length;
        this.view.setUint8(vY, fY), this.view.setUint32(vY + 1, this.timeUnits(YY), !0), this.view.setUint8(vY + 5, QY), this.view.setUint8(vY + 6, (bY ? eY : 0) | (lY ? DY : 0) | (HY ? GY : 0)), this.length += KY
      }
      takeChunk(YY) {
        const QY = this.buffer.slice(0, this.length);
        return this.startChunk(YY), QY
      }
      startChunk(YY) {
        this.baseEpochMs = YY, this.view.setUint32(0, HY, !0), this.view.setUint8(4, vY), this.view.setFloat64(5, YY, !0), this.length = BY
      }
      timeUnits(YY) {
        return Math.max(0, Math.round((YY - this.baseEpochMs) * LY))
      }
      reserve(YY) {
        if (this.length + YY <= this.buffer.byteLength) return;
        const QY = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(QY).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = QY, this.view = new DataView(QY)
      }
    }

    function cY(YY) {
      const QY = new DataView(YY),
        bY = YY.byteLength < BY ? 0 : QY.getUint8(4);
      if (bY < qY || bY > vY || QY.getUint32(0, !0) !== HY) throw new Error(`Not a version ${qY}-${vY} replay telemetry chunk`);
      const rY = QY.getFloat64(5, !0),
        jY = {
          baseEpochMs: rY,
          inputRecorded: bY >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        cY = YY => rY + QY.getUint32(YY, !0) / LY;
      let hY = BY;
      for (; hY < YY.byteLength;) {
        const YY = QY.getUint8(hY);
        if (YY === VY) jY.frames.push({
          atMs: cY(hY + 1),
          cpuFrameMs: QY.getUint16(hY + 5, !0) / 100
        }), hY += CY;
        else if (YY === yY) {
          var wY;
          const YY = QY.getUint16(hY + 16, !0),
            bY = QY.getUint8(hY + 18);
          jY.states.push({
            atMs: cY(hY + 1),
            backingWidth: QY.getUint16(hY + 5, !0),
            backingHeight: QY.getUint16(hY + 7, !0),
            cssWidth: QY.getUint16(hY + 9, !0),
            cssHeight: QY.getUint16(hY + 11, !0),
            devicePixelRatio: QY.getUint16(hY + 13, !0) / 100,
            renderer: null !== (wY = mY[QY.getUint8(hY + 15)]) && void 0 !== wY ? wY : "unknown",
            pingMs: YY === AY ? null : YY,
            hidden: 1 === (1 & bY),
            qualityLevel: bY >> 1 & 7
          }), hY += oY
        } else if (YY === pY) {
          var dY;
          jY.events.push({
            atMs: cY(hY + 1),
            event: null !== (dY = PY[QY.getUint8(hY + 5)]) && void 0 !== dY ? dY : "none"
          }), hY += FY
        } else if (YY === ZY && jY.inputRecorded) jY.actions.push({
          atMs: cY(hY + 1),
          bits: QY.getUint16(hY + 5, !0)
        }), hY += xY;
        else {
          if (YY !== fY || !jY.inputRecorded) throw new Error(`Unknown replay telemetry record type ${YY} at byte ${hY}`);
          {
            var gY;
            const YY = QY.getUint8(hY + 6);
            jY.keys.push({
              atMs: cY(hY + 1),
              code: null !== (gY = lY.c[QY.getUint8(hY + 5)]) && void 0 !== gY ? gY : lY.c[0],
              down: 0 !== (YY & eY),
              bound: 0 !== (YY & DY),
              inPlay: 0 !== (YY & GY)
            }), hY += KY
          }
        }
      }
      return jY
    }
  },
  40798: YY => {
    YY.exports = function(YY, QY, bY, lY) {
      var HY = self || window;
      try {
        try {
          var vY;
          try {
            vY = new HY.Blob([YY])
          } catch (yY) {
            (vY = new(HY.BlobBuilder || HY.WebKitBlobBuilder || HY.MozBlobBuilder || HY.MSBlobBuilder)).append(YY), vY = vY.getBlob()
          }
          var qY = HY.URL || HY.webkitURL,
            BY = qY.createObjectURL(vY),
            VY = new HY[QY](BY, bY);
          return qY.revokeObjectURL(BY), VY
        } catch (yY) {
          return new HY[QY]("data:application/javascript,".concat(encodeURIComponent(YY)), bY)
        }
      } catch (yY) {
        if (!lY) throw Error("Inline worker is not supported");
        return new HY[QY](lY, bY)
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);