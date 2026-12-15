export const id = 74;
export const ids = [74];
export const modules = {
  42493: (DD, JD, FD) => {
    function kD() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function sD(DD) {
      return DD instanceof Uint8Array && (!kD() || !Buffer.isBuffer(DD))
    }

    function UD(DD) {
      return DD instanceof ArrayBuffer
    }

    function xD(DD) {
      return !!kD() && Buffer.isBuffer(DD)
    }
    var dD = FD(42501).c,
      uD = FD(42503).e,
      pD = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    JD.c = function(DD) {
      if (!sD(DD) && !UD(DD) && !xD(DD)) throw new TypeError(pD);
      var JD = !1,
        FD = !1;
      sD(DD) ? JD = !0 : UD(DD) && (FD = !0, DD = new Uint8Array(DD));
      var kD, dD, zD, jD = new uD(DD),
        tD = jD.maxCompressedLength();
      if (JD ? (kD = new Uint8Array(tD), zD = jD.compressToBuffer(kD)) : FD ? (kD = new ArrayBuffer(tD), dD = new Uint8Array(kD), zD = jD.compressToBuffer(dD)) : (kD = Buffer.alloc(tD), zD = jD.compressToBuffer(kD)), !kD.slice) {
        var eD = new Uint8Array(Array.prototype.slice.call(kD, 0, zD));
        if (JD) return eD;
        if (FD) return eD.buffer;
        throw new Error("Not implemented")
      }
      return kD.slice(0, zD)
    }
  },
  42503: (DD, JD) => {
    var FD = new Array(15);

    function kD(DD, JD) {
      return 506832829 * DD >>> JD
    }

    function sD(DD, JD) {
      return DD[JD] + (DD[JD + 1] << 8) + (DD[JD + 2] << 16) + (DD[JD + 3] << 24)
    }

    function UD(DD, JD, FD) {
      return DD[JD] === DD[FD] && DD[JD + 1] === DD[FD + 1] && DD[JD + 2] === DD[FD + 2] && DD[JD + 3] === DD[FD + 3]
    }

    function xD(DD, JD, FD, kD, sD) {
      return FD <= 60 ? (kD[sD] = FD - 1 << 2, sD += 1) : FD < 256 ? (kD[sD] = 240, kD[sD + 1] = FD - 1, sD += 2) : (kD[sD] = 244, kD[sD + 1] = FD - 1 & 255, kD[sD + 2] = FD - 1 >>> 8, sD += 3),
        function(DD, JD, FD, kD, sD) {
          var UD;
          for (UD = 0; UD < sD; UD++) FD[kD + UD] = DD[JD + UD]
        }(DD, JD, kD, sD, FD), sD + FD
    }

    function dD(DD, JD, FD, kD) {
      return kD < 12 && FD < 2048 ? (DD[JD] = 1 + (kD - 4 << 2) + (FD >>> 8 << 5), DD[JD + 1] = 255 & FD, JD + 2) : (DD[JD] = 2 + (kD - 1 << 2), DD[JD + 1] = 255 & FD, DD[JD + 2] = FD >>> 8, JD + 3)
    }

    function uD(DD, JD, FD, kD) {
      for (; kD >= 68;) JD = dD(DD, JD, FD, 64), kD -= 64;
      return kD > 64 && (JD = dD(DD, JD, FD, 60), kD -= 60), dD(DD, JD, FD, kD)
    }

    function pD(DD, JD, dD, pD, zD) {
      for (var jD = 1; 1 << jD <= dD && jD <= 14;) jD += 1;
      var tD = 32 - (jD -= 1);
      "undefined" === typeof FD[jD] && (FD[jD] = new Uint16Array(1 << jD));
      var eD, yD = FD[jD];
      for (eD = 0; eD < yD.length; eD++) yD[eD] = 0;
      var hD, rD, GD, BD, LD, SD, fD, nD, qD, ID, cD = JD + dD,
        CD = JD,
        ZD = JD,
        VD = !0;
      if (dD >= 15)
        for (hD = cD - 15, GD = kD(sD(DD, JD += 1), tD); VD;) {
          SD = 32, BD = JD;
          do {
            if (rD = GD, fD = SD >>> 5, SD += 1, BD = (JD = BD) + fD, JD > hD) {
              VD = !1;
              break
            }
            GD = kD(sD(DD, BD), tD), LD = CD + yD[rD], yD[rD] = JD - CD
          } while (!UD(DD, JD, LD));
          if (!VD) break;
          zD = xD(DD, ZD, JD - ZD, pD, zD);
          do {
            for (nD = JD, qD = 4; JD + qD < cD && DD[JD + qD] === DD[LD + qD];) qD += 1;
            if (JD += qD, zD = uD(pD, zD, nD - LD, qD), ZD = JD, JD >= hD) {
              VD = !1;
              break
            }
            yD[kD(sD(DD, JD - 1), tD)] = JD - 1 - CD, LD = CD + yD[ID = kD(sD(DD, JD), tD)], yD[ID] = JD - CD
          } while (UD(DD, JD, LD));
          if (!VD) break;
          GD = kD(sD(DD, JD += 1), tD)
        }
      return ZD < cD && (zD = xD(DD, ZD, cD - ZD, pD, zD)), zD
    }

    function zD(DD) {
      this.array = DD
    }
    zD.prototype.maxCompressedLength = function() {
      var DD = this.array.length;
      return 32 + DD + Math.floor(DD / 6)
    }, zD.prototype.compressToBuffer = function(DD) {
      var JD, FD = this.array,
        kD = FD.length,
        sD = 0,
        UD = 0;
      for (UD = function(DD, JD, FD) {
          do {
            JD[FD] = 127 & DD, (DD >>>= 7) > 0 && (JD[FD] += 128), FD += 1
          } while (DD > 0);
          return FD
        }(kD, DD, UD); sD < kD;) UD = pD(FD, sD, JD = Math.min(kD - sD, 65536), DD, UD), sD += JD;
      return UD
    }, JD.e = zD
  },
  42501: (DD, JD) => {
    var FD = [0, 255, 65535, 16777215, 4294967295];

    function kD(DD, JD, FD, kD, sD) {
      var UD;
      for (UD = 0; UD < sD; UD++) FD[kD + UD] = DD[JD + UD]
    }

    function sD(DD, JD, FD, kD) {
      var sD;
      for (sD = 0; sD < kD; sD++) DD[JD + sD] = DD[JD - FD + sD]
    }

    function UD(DD) {
      this.array = DD, this.pos = 0
    }
    UD.prototype.readUncompressedLength = function() {
      for (var DD, JD, FD = 0, kD = 0; kD < 32 && this.pos < this.array.length;) {
        if (DD = this.array[this.pos], this.pos += 1, (JD = 127 & DD) << kD >>> kD !== JD) return -1;
        if (FD |= JD << kD, DD < 128) return FD;
        kD += 7
      }
      return -1
    }, UD.prototype.uncompressToBuffer = function(DD) {
      for (var JD, UD, xD, dD, uD = this.array, pD = uD.length, zD = this.pos, jD = 0; zD < uD.length;)
        if (JD = uD[zD], zD += 1, 0 === (3 & JD)) {
          if ((UD = 1 + (JD >>> 2)) > 60) {
            if (zD + 3 >= pD) return !1;
            xD = UD - 60, UD = 1 + ((UD = uD[zD] + (uD[zD + 1] << 8) + (uD[zD + 2] << 16) + (uD[zD + 3] << 24)) & FD[xD]), zD += xD
          }
          if (zD + UD > pD) return !1;
          kD(uD, zD, DD, jD, UD), zD += UD, jD += UD
        } else {
          switch (3 & JD) {
            case 1:
              UD = 4 + (JD >>> 2 & 7), dD = uD[zD] + (JD >>> 5 << 8), zD += 1;
              break;
            case 2:
              if (zD + 1 >= pD) return !1;
              UD = 1 + (JD >>> 2), dD = uD[zD] + (uD[zD + 1] << 8), zD += 2;
              break;
            case 3:
              if (zD + 3 >= pD) return !1;
              UD = 1 + (JD >>> 2), dD = uD[zD] + (uD[zD + 1] << 8) + (uD[zD + 2] << 16) + (uD[zD + 3] << 24), zD += 4
          }
          if (0 === dD || dD > jD) return !1;
          sD(DD, jD, dD, UD), jD += UD
        } return !0
    }, JD.c = UD
  },
  42482: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      SessionReplayRecorder: () => pF
    });
    const kD = {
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
      sD = {
        ...kD,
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
      UD = {
        desktop: kD,
        mobile: {
          ...sD,
          maxFps: 5
        },
        tablet: sD
      };
    var xD = FD(5495),
      dD = FD(1730),
      uD = FD(22),
      pD = FD(38263);
    const zD = [2, 4, 9, 3],
      jD = xD.c,
      tD = [jD.MouseInteraction, jD.MouseMove, jD.TouchMove],
      eD = [jD.MouseMove, jD.MouseInteraction, jD.Scroll, jD.ViewportResize, jD.Input, jD.TouchMove, jD.MediaInteraction, jD.Drag],
      yD = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function hD(DD) {
      if ("object" !== typeof DD || null === DD || Array.isArray(DD)) return !1;
      const JD = DD.timestamp;
      return "number" === typeof JD && JD > 0 && JD <= 864e13
    }

    function rD(DD) {
      var JD;
      return DD.type === xD.b.IncrementalSnapshot ? null === (JD = DD.data) || void 0 === JD ? void 0 : JD.source : void 0
    }
    class GD {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(DD) {
        this.eventCount++;
        const JD = rD(DD);
        this.timestamps.push(DD.timestamp), this.active.push(function(DD) {
          var JD;
          return eD.includes(rD(DD)) || DD.type === xD.b.Custom && (null === (JD = DD.data) || void 0 === JD ? void 0 : JD.tag) === xD.j.active
        }(DD));
        const FD = function(DD) {
          var JD;
          const FD = DD.data;
          if (DD.type === xD.b.Custom && "$json_ld" === (null === FD || void 0 === FD ? void 0 : FD.tag)) return;
          const kD = "string" === typeof(null === FD || void 0 === FD ? void 0 : FD.href) ? FD.href.trim() : void 0,
            sD = "string" === typeof(null === FD || void 0 === FD || null === (JD = FD.payload) || void 0 === JD ? void 0 : JD.href) ? FD.payload.href.trim() : void 0;
          return kD || sD || void 0
        }(DD);
        FD && this.addUrl(FD), JD === jD.MouseInteraction && zD.includes(DD.data.type) && this.clickCount++, JD === jD.Input && this.keypressCount++, tD.includes(JD) && this.mouseActivityCount++;
        const kD = DD.data;
        if (DD.type === xD.b.Plugin && "rrweb/console@1" === (null === kD || void 0 === kD ? void 0 : kD.plugin)) {
          var sD;
          const DD = yD.get(null === (sD = kD.payload) || void 0 === sD ? void 0 : sD.level);
          "warn" === DD ? this.consoleWarnCount++ : "error" === DD ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(DD) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: DD,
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
      addUrl(DD) {
        const JD = DD.slice(0, pD.m);
        this.firstUrl ??= JD, this.urls.size < pD.j && !this.urls.has(JD) && this.urlsLength + JD.length <= pD.h && (this.urls.add(JD), this.urlsLength += JD.length)
      }
      activeMs() {
        var DD;
        const JD = this.timestamps.map(((DD, JD) => JD)).sort(((DD, JD) => this.timestamps[DD] - this.timestamps[JD]));
        let FD = 0,
          kD = null,
          sD = 0;
        for (const xD of JD) {
          const DD = this.timestamps[xD],
            JD = this.active[xD],
            dD = !kD || JD && !kD.isActive || kD.isActive && sD + 5e3 < DD;
          var UD;
          if (sD = JD ? DD : sD, dD) null !== (UD = kD) && void 0 !== UD && UD.isActive && (FD += Math.max(1, kD.end - kD.start)), kD = {
            start: DD,
            end: DD,
            isActive: JD
          };
          else kD.end = DD
        }
        return null !== (DD = kD) && void 0 !== DD && DD.isActive && (FD += Math.max(1, kD.end - kD.start)), Math.floor(FD)
      }
    }
    const BD = pD.e / 3;
    class LD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = DD, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new GD, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(DD) {
        const JD = DD.events.filter(hD),
          FD = JD.map((JD => JSON.stringify([DD.windowId, JD]) + "\n"));
        if (0 === FD.length) return [];
        const kD = [],
          sD = FD.reduce(((DD, JD) => DD + JD.length), 0);
        !this.isEmpty && this.chars + sD > this.chunkChars && kD.push(this.finish());
        let UD = !1;
        return JD.forEach(((DD, JD) => {
          const sD = FD[JD];
          !this.isEmpty && this.chars + sD.length > this.chunkChars && (kD.push(this.finish()), UD = !1), UD || (this.counter.addMessage(), UD = !0), this.counter.addEvent(DD), this.lines.push(sD), this.chars += sD.length, this.startMs = Math.min(this.startMs, DD.timestamp), this.endMs = Math.max(this.endMs, DD.timestamp), this.holdsSnapshot ||= DD.type === xD.b.FullSnapshot || DD.type === xD.b.Meta
        })), kD.filter((DD => null !== DD))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: DD,
          endMs: JD,
          counter: FD,
          holdsSnapshot: kD,
          chunkIndex: sD,
          tailedChars: UD
        } = this, xD = {
          text: this.lines.join(""),
          startMs: DD,
          endMs: JD,
          counter: FD,
          holdsSnapshot: kD,
          chunkIndex: sD,
          tailedChars: UD
        };
        return this.reset(), xD
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > BD) return null;
        const DD = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, DD
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new GD, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function SD(DD) {
      let {
        text: JD
      } = DD;
      return JD.length <= BD
    }

    function fD(DD) {
      const {
        text: JD,
        startMs: FD,
        endMs: kD,
        counter: sD,
        chunkIndex: UD,
        tailedChars: xD
      } = DD;
      return xD !== JD.length && SD(DD) ? {
        chunkIndex: UD,
        fromChar: xD,
        text: JD.slice(xD),
        startMs: FD,
        endMs: kD,
        summary: sD.finish(0)
      } : null
    }

    function nD(DD, JD) {
      let {
        startMs: FD,
        endMs: kD,
        counter: sD,
        holdsSnapshot: UD
      } = DD, {
        bytes: xD,
        inflatedBytes: dD
      } = JD;
      return xD.byteLength > pD.b || dD > pD.e ? (console.warn(`Session replay: dropped a ${dD}-byte page recording chunk, over the size limits`), null) : {
        bytes: xD,
        startMs: FD,
        endMs: kD,
        summary: sD.finish(dD),
        holdsSnapshot: UD
      }
    }
    var qD = FD(42486);
    class ID {
      constructor(DD, JD, FD, kD, sD) {
        this.uploader = DD, this.timing = JD, this.journal = FD, this.packer = kD, this.exit = sD, this.writer = new LD, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(DD) {
        this.pack(this.writer.add(DD)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const JD = this.journal;
        null === JD || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const DD = this.writer.takeTail();
          null !== DD && JD.domTail(DD)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const DD = this.writer.finish();
        this.pack(null === DD ? [] : [DD])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const DD = this.packing[this.packing.length - 1];
        return void 0 !== DD ? new Promise((JD => {
          const FD = DD.onQueued;
          DD.onQueued = () => {
            null === FD || void 0 === FD || FD(), JD()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(DD) {
        const JD = DD.filter((DD => {
            const JD = function(DD) {
              let {
                text: JD
              } = DD;
              return JD.length <= pD.e || (console.warn(`Session replay: dropped a page recording chunk of ${JD.length} characters, over the size limits`), !1)
            }(DD);
            var FD;
            JD || (null === (FD = this.journal) || void 0 === FD || FD.domTailDropped(DD.chunkIndex));
            return JD
          })),
          FD = this.journalWorks() && JD.every((DD => SD(DD))) && this.packing.every((DD => DD.journalled));
        if (this.timing.packsNow(FD)) {
          for (const DD of JD) this.packing.push({
            text: DD,
            packed: null,
            journalled: this.tailHolds(DD)
          });
          for (const DD of [...this.packing]) this.packHere(DD);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const kD of JD) {
          const DD = null === this.journal ? null : fD(kD);
          null !== DD && this.journal.domTail(DD);
          const JD = {
            text: kD,
            packed: null,
            journalled: this.tailHolds(kD)
          };
          this.packing.push(JD), this.packer.pack(kD.text).then((DD => {
            JD.packed = DD, this.queuePacked()
          }), (() => {
            this.packHere(JD), this.queuePacked()
          }))
        }
      }
      packHere(DD) {
        const JD = this.packing.indexOf(DD);
        if (!(JD < 0)) try {
          DD.packed ??= (0, qD.e)(DD.text.text)
        } catch (sD) {
          var FD, kD;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", sD), this.packing.splice(JD, 1), null === (FD = this.journal) || void 0 === FD || FD.domTailDropped(DD.text.chunkIndex), null === (kD = DD.onQueued) || void 0 === kD || kD.call(DD)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(DD) {
        return this.journalWorks() && SD(DD)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: DD,
            packed: JD,
            onQueued: FD
          } = this.packing.shift();
          this.enqueue(DD.chunkIndex, nD(DD, JD)), null === FD || void 0 === FD || FD()
        }
      }
      enqueue(DD, JD) {
        var FD, kD;
        if (null === JD) return void(null === (kD = this.journal) || void 0 === kD || kD.domTailDropped(DD));
        const {
          startMs: sD,
          endMs: UD,
          summary: xD,
          holdsSnapshot: dD
        } = JD, uD = JD.bytes.buffer, pD = {
          startMs: sD,
          endMs: UD,
          byteLength: uD.byteLength,
          summary: xD
        }, zD = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: uD,
          meta: {
            type: "dom",
            chunk: pD
          },
          dropLast: dD
        };
        if (null !== (FD = this.exit) && void 0 !== FD && FD.takes(uD.byteLength)) return void this.exit.send(zD, DD);
        const jD = this.uploader.enqueue(zD);
        var tD, eD;
        null === jD ? null === (tD = this.journal) || void 0 === tD || tD.domTailDropped(DD) : null === (eD = this.journal) || void 0 === eD || eD.domQueued(jD, uD, pD, DD)
      }
    }
    var cD = FD(42511),
      CD = FD(42525),
      ZD = FD(5965),
      VD = FD(42517),
      bD = FD(9339),
      TD = FD(42521),
      iD = FD(42542),
      mD = FD(42544),
      KD = FD(42553);

    function ED() {
      return (0, TD.d)().manifestUrl
    }
    const YD = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class MD {
      constructor(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = JD, this.sendEnabled = FD, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...YD,
          ...kD
        };
        const sD = Math.round((0, VD.e)());
        this.manifest = {
          recordingId: DD,
          startedAtMs: sD,
          endedAtMs: sD,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(DD, JD, FD) {
        const kD = {
            sequence: DD,
            ...JD,
            startMs: Math.round(JD.startMs),
            endMs: Math.round(JD.endMs),
            ...null === FD ? {} : {
              parts: FD
            }
          },
          sD = this.manifest.videoSegments.findIndex((JD => JD.sequence === DD)); - 1 === sD ? this.manifest.videoSegments.push(kD) : this.manifest.videoSegments[sD] = kD, this.sendSoon()
      }
      setStill(DD, JD) {
        var FD, kD;
        DD > (null !== (FD = null === (kD = this.manifest.still) || void 0 === kD ? void 0 : kD.atMs) && void 0 !== FD ? FD : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(DD),
          sequence: JD
        }, this.sendSoon())
      }
      addTelemetrySegment(DD, JD, FD) {
        this.manifest.telemetrySegments.push({
          sequence: DD,
          startMs: Math.round(JD),
          endMs: Math.round(FD)
        }), this.sendSoon()
      }
      addDomSegment(DD) {
        this.pendingDom.add(DD), this.sendSoon(2e3)
      }
      addCreatorGrant(DD, JD) {
        this.creatorGrants.set(DD, JD)
      }
      gameJoined(DD) {
        this.gameLeft(), this.manifest.games.push({
          ...DD,
          joinedAtMs: Math.round((0, VD.e)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(DD) {
        const JD = this.manifest.games.at(-1);
        return !(!JD || (null === DD ? null !== JD.leftAtMs : JD.gameNameWithVariation !== DD)) && (JD.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(DD) {
        const JD = this.manifest.games.at(-1);
        JD && null === JD.leftAtMs && (JD[DD] = !0)
      }
      updateCurrentStay(DD) {
        var JD, FD, kD;
        const sD = this.manifest.games.at(-1);
        if (!sD || null !== sD.leftAtMs) return !1;
        const UD = (0, bD.l)(sD.furthestStep, DD.furthestStep),
          xD = Math.max(null !== (JD = sD.unboundKeyPresses) && void 0 !== JD ? JD : 0, null !== (FD = DD.unboundKeyPresses) && void 0 !== FD ? FD : 0);
        return (UD !== sD.furthestStep || xD !== (null !== (kD = sD.unboundKeyPresses) && void 0 !== kD ? kD : 0)) && (void 0 !== UD && (sD.furthestStep = UD), xD > 0 && (sD.unboundKeyPresses = xD), !0)
      }
      gameLeft() {
        const DD = this.manifest.games.at(-1);
        DD && null === DD.leftAtMs && (DD.leftAtMs = Math.round((0, VD.e)()))
      }
      sendSoon() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(DD, (() => []))
      }
      sendShortly(DD) {
        this.schedule(1e3, DD)
      }
      send() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var JD;
        if (this.sending) return void(this.queuedSend = ND(null !== (JD = this.queuedSend) && void 0 !== JD ? JD : [], DD));
        const FD = this.prepareSend(DD);
        null !== FD && (this.sending = !0, this.postInTurn(FD).then((DD => {
          this.sending = !1, this.retries = "retryLater" === DD ? this.retries + 1 : 0;
          const JD = this.queuedSend;
          null !== JD ? (this.queuedSend = null, this.send(JD)) : "retryLater" === DD && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: FD
          }
          of null !== (JD = this.prepareSend(DD)) && void 0 !== JD ? JD : []) {
          var JD;
          iD.d.sendBeacon(ED(), JSON.stringify(FD)) || (0, mD.c)(ED(), FD)
        }
      }
      async postInTurn(DD) {
        for (const {
            request: JD,
            items: FD
          }
          of DD) {
          const DD = await (0, mD.c)(ED(), JD);
          if ("retryLater" === DD) return DD;
          for (const JD of FD) JD.ack("uploaded" === DD);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(DD, JD) {
        const FD = Date.now() + DD;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= FD) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const kD = setTimeout((() => {
          this.send(JD())
        }), DD);
        this.sendTimer = {
          timer: kD,
          dueMs: FD
        }
      }
      prepareSend(DD) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, VD.e)());
        const JD = this.pendingItems(DD);
        return this.options.onSend({
          ...this.manifest,
          games: JD.flatMap((DD => "games" === DD.list ? [DD.value] : []))
        }), (0, KD.b)(this.requestBase(this.manifest.endedAtMs), JD)
      }
      requestBase(DD) {
        const {
          recordingId: JD,
          startedAtMs: FD,
          still: kD
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: JD,
            startedAtMs: FD,
            endedAtMs: DD,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === kD ? {} : {
              still: kD
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(DD) {
        const JD = [];
        for (const kD of this.creatorGrants.values()) this.ackedGrants.has(kD) || JD.push({
          list: "creatorGrants",
          value: kD,
          ack: () => {
            this.ackedGrants.add(kD)
          }
        });
        for (const kD of this.manifest.games) {
          const DD = JSON.stringify(kD);
          this.ackedGames.get(kD) !== DD && JD.push({
            list: "games",
            value: {
              ...kD
            },
            ack: () => {
              this.ackedGames.set(kD, DD)
            }
          })
        }
        for (const kD of this.manifest.videoSegments) this.ackedVideo.get(kD.sequence) !== kD && JD.push({
          list: "videoSegments",
          value: kD,
          ack: DD => {
            this.ackedVideo.set(kD.sequence, kD), DD && this.options.onListed({
              list: "videoSegments",
              value: kD
            })
          }
        });
        const FD = new Set;
        for (const kD of this.manifest.telemetrySegments) FD.add(kD.sequence), this.ackedTelemetry.has(kD) || JD.push({
          list: "telemetrySegments",
          value: kD,
          ack: DD => {
            this.ackedTelemetry.add(kD), DD && this.options.onListed({
              list: "telemetrySegments",
              value: kD
            })
          }
        });
        for (const kD of this.pendingDom) JD.push({
          list: "domSegments",
          value: kD,
          ack: DD => {
            this.pendingDom.delete(kD), DD && this.options.onListed({
              list: "domSegments",
              value: kD
            })
          }
        });
        for (const kD of ND([], DD)) FD.has(kD.sequence) || JD.push({
          list: "telemetrySegments",
          value: kD,
          ack: () => {}
        });
        return JD
      }
    }

    function ND(DD, JD) {
      const FD = [...DD];
      for (const kD of JD) FD.some((DD => DD.sequence === kD.sequence)) || FD.push({
        sequence: kD.sequence,
        startMs: Math.round(kD.startMs),
        endMs: Math.round(kD.endMs)
      });
      return FD
    }
    class aD {
      constructor(DD, JD, FD, kD) {
        this.manifest = DD, this.uploader = JD, this.journal = FD, this.leaving = kD
      }
      takes(DD) {
        return this.leaving() && DD <= CD.d
      }
      send(DD, JD) {
        var FD;
        const kD = this.uploader.takeSequence("dom"),
          {
            chunk: sD
          } = DD.meta;
        null === (FD = this.journal) || void 0 === FD || FD.domQueued(kD, DD.bytes, sD, JD);
        const UD = this.manifest.requestBase(Math.max(Math.round((0, VD.e)()), sD.endMs)),
          xD = {
            ...UD,
            manifest: {
              ...UD.manifest,
              domSegments: [{
                sequence: kD,
                ...sD
              }]
            },
            domChunks: [(0, ZD.g)(new Uint8Array(DD.bytes))]
          };
        (0, mD.c)(ED(), xD).then((JD => {
          var FD;
          "uploaded" === JD ? null === (FD = this.journal) || void 0 === FD || FD.domSettled(kD) : this.uploader.enqueue({
            ...DD,
            sequence: kD
          })
        }))
      }
    }
    var RD = FD(5566),
      HD = FD(105),
      oD = FD(121),
      gD = FD(27),
      vD = FD(7001);
    const PD = {
      logStats: !1
    };

    function lD(DD) {
      const JD = gD.h.getItem(DD);
      return "number" === typeof JD && Number.isFinite(JD) ? JD : null
    }

    function OD(DD, JD, FD, kD) {
      const sD = gD.h.getItem(DD);
      return sD === JD ? [(0, HD.getOperatingSystem)()] : sD === FD ? [] : kD
    }

    function QD(DD) {
      const JD = gD.h.getItem("replayGrab");
      return "stream" === JD ? [(0, RD.d)()] : "videoFrame" === JD || "bitmap" === JD ? [] : DD
    }
    var XD = FD(38259),
      wD = FD(1473),
      WD = FD(42561),
      AD = FD(42568);

    function DJ(DD) {
      return `replayJoiner/${DD}`
    }
    class JJ {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iD.d;
        this.baseUrl = DD, this.keepalive = JD
      }
      postPart(DD, JD) {
        const FD = (0, WD.g)(DD, JD),
          kD = XD.q + (0, XD.t)(FD.size);
        return this.post(XD.j, FD, FD.size, kD, DD.sequence)
      }
      finish(DD) {
        const JD = JSON.stringify(DD);
        return this.post(XD.b, JD, (0, iD.f)(JD), 2 * XD.q, DD.sequence)
      }
      release(DD) {
        return !this.keepalive.isInFlight(DJ(DD.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${XD.o}`, JSON.stringify(DD))
      }
      async post(DD, JD, FD, kD, sD) {
        const UD = `${this.baseUrl}${DD}`,
          xD = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JD,
            signal: (0, wD.t)(kD)
          },
          dD = FD <= iD.b ? await this.keepalive.fetch(UD, xD, FD, DJ(sD)) : await fetch(UD, xD);
        if (!dD.ok) throw new AD.b(`Part joiner ${DD} failed with ${dD.status}`, dD.status);
        return await dD.json()
      }
    }

    function FJ(DD) {
      return {
        releaseUrl: `${DD.url}${XD.o}`,
        token: DD.token,
        relay: {
          url: `${DD.url}${XD.m}`,
          maxBytes: XD.f
        }
      }
    }
    var kJ = FD(7014);

    function sJ(DD) {
      return {
        ...DD,
        videoSegments: [],
        telemetrySegments: [],
        games: DD.games.map((DD => ({
          ...DD
        })))
      }
    }
    class UJ {
      constructor(DD, JD, FD, kD) {
        var sD;
        this.journal = DD, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: JD.recordingId,
          uploadToken: JD.uploadToken,
          expiresAtMs: JD.expiresAtMs,
          nextVideoSequence: 0,
          manifest: sJ(FD),
          endpoints: kD,
          lateUploadUntilMs: JD.expiresAtMs + CD.f,
          ...void 0 === JD.partJoiner ? {} : {
            partJoiner: FJ(JD.partJoiner)
          }
        }, null === (sD = navigator.locks) || void 0 === sD || sD.request((0, kJ.q)(JD.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(DD) {
        this.record.manifest = sJ(DD), this.putRecording()
      }
      videoQueued(DD, JD) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, JD + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), DD, JD)
      }
      videoPartLanded(DD, JD, FD) {
        this.landedVideo.set(DD, {
          segmentId: DD,
          ...JD
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: DD,
          ...JD
        }, FD)
      }
      telemetryQueued(DD, JD, FD, kD) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: DD,
          startMs: FD,
          endMs: kD,
          bytes: JD
        })
      }
      videoUploaded(DD) {
        this.journal.removeVideoChunks(this.record.recordingId, DD)
      }
      videoSettled(DD) {
        this.landedVideo.delete(DD), this.journal.removeVideo(this.record.recordingId, DD)
      }
      telemetryLanded(DD, JD, FD, kD) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: DD,
          startMs: FD,
          endMs: kD,
          bytes: JD,
          landed: !0
        })
      }
      telemetrySettled(DD) {
        this.journal.removeTelemetry(this.record.recordingId, DD)
      }
      domQueued(DD, JD, FD, kD) {
        var sD;
        this.record.nextDomSequence = Math.max(null !== (sD = this.record.nextDomSequence) && void 0 !== sD ? sD : 0, DD + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: DD,
          chunk: FD,
          bytes: JD
        }, kD)
      }
      domTail(DD) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...DD
        })
      }
      domTailDropped(DD) {
        this.journal.removeDomTail(this.record.recordingId, DD)
      }
      domLanded(DD, JD) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: DD,
          chunk: JD,
          bytes: null
        })
      }
      domSettled(DD) {
        this.journal.removeDom(this.record.recordingId, DD)
      }
      timelineQueued(DD) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: DD.uuid,
          event: DD
        })
      }
      timelineSettled(DD) {
        this.journal.removeTimeline(this.record.recordingId, DD)
      }
      setMarker() {
        gD.h.setItem(kJ.n, !0)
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
    class xJ {
      constructor(DD) {
        this.deps = DD, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(DD) {
        document.addEventListener("visibilitychange", (() => {
          const DD = document.hidden;
          this.deps.writeEvent(DD ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: DD
          }), DD ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: DD
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: DD
        }), window.addEventListener("pagehide", (DD => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), DD.persisted || this.deps.releaseJoined()
        }), {
          signal: DD
        })
      }
      flushTelemetryOnExit() {
        const DD = performance.now();
        DD - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = DD)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((DD => {
          let {
            sequence: JD,
            meta: FD
          } = DD;
          return "telemetry" === FD.type ? [{
            sequence: JD,
            startMs: FD.startMs,
            endMs: FD.endMs
          }] : []
        }))
      }
    }
    var dJ = FD(41146),
      uJ = FD.n(dJ);

    function pJ() {
      return uJ()('/*! For license information please see sessionReplayVideo.worker.a26a55c7.worker.js.LICENSE.txt */\n(()=>{var DD={6:()=>{}},JD={};function FD(kD){var sD=JD[kD];if(void 0!==sD)return sD.exports;var UD=JD[kD]={exports:{}};return DD[kD](UD,UD.exports,FD),UD.exports}(()=>{var DD,JD=Object.getPrototypeOf?DD=>Object.getPrototypeOf(DD):DD=>DD.__proto__;FD.t=function(kD,sD){if(1&sD&&(kD=this(kD)),8&sD)return kD;if("object"===typeof kD&&kD){if(4&sD&&kD.__esModule)return kD;if(16&sD&&"function"===typeof kD.then)return kD}var UD=Object.create(null);FD.r(UD);var xD={};DD=DD||[null,JD({}),JD([]),JD(JD)];for(var dD=2&sD&&kD;"object"==typeof dD&&!~DD.indexOf(dD);dD=JD(dD))Object.getOwnPropertyNames(dD).forEach((DD=>xD[DD]=()=>kD[DD]));return xD.default=()=>kD,FD.d(UD,xD),UD}})(),FD.d=(DD,JD)=>{for(var kD in JD)FD.o(JD,kD)&&!FD.o(DD,kD)&&Object.defineProperty(DD,kD,{enumerable:!0,get:JD[kD]})},FD.o=(DD,JD)=>Object.prototype.hasOwnProperty.call(DD,JD),FD.r=DD=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(DD,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(DD,"__esModule",{value:!0})};let kD=Date.now()-performance.now();function sD(){const DD=performance.now(),JD=Date.now();return Math.abs(JD-(DD+kD))>20&&(kD=JD-DD),DD+kD}class UD{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(DD){const JD=sD()-DD;(JD<this.offsetMs||JD-this.offsetMs>1e3)&&(this.offsetMs=JD)}recordingMs(DD){return DD/1e3+this.offsetMs}}const xD=[66,88,70,80];function dD(DD){return 8+DD}function uD(DD){const JD=new Uint8Array(function(DD){return DD.reduce(((DD,JD)=>DD+dD(JD.bytes.byteLength)),9)}(DD)),FD=new DataView(JD.buffer);JD.set(xD,0),FD.setUint8(4,1),FD.setUint32(5,DD.length,!0);let kD=9,sD=9+8*DD.length;for(const UD of DD)FD.setUint32(kD,Math.max(0,Math.round(UD.offsetMs)),!0),FD.setUint32(kD+4,UD.bytes.byteLength,!0),JD.set(new Uint8Array(UD.bytes),sD),kD+=8,sD+=UD.bytes.byteLength;return JD.buffer}const pD=[...[.7,.6,.5,.42,.35].map((DD=>({width:640,quality:DD}))),{width:480,quality:.35},{width:360,quality:.35}],zD=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function jD(){return new tD(pD,28e3)}class tD{constructor(DD,JD){this.steps=DD,this.targetBytes=JD,this.index=0}get step(){return this.steps[this.index]}record(DD){DD>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):DD<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class eD{constructor(DD){this.post=DD,this.full=jD(),this.small=new tD(zD,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(DD,JD){if(this.due(DD.timestamp))try{this.start(yD(DD,DD.displayWidth,DD.displayHeight,this.full.step.width),null,JD)}catch(FD){this.fail(FD)}}offerEncoded(DD,JD,FD,kD){if(this.due(FD))try{this.start(DD,JD.slice(0),kD)}catch(sD){this.fail(sD)}}due(DD){return!(this.failed||this.encoding||DD-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=DD,!0)}start(DD,JD,FD){const kD=yD(DD,DD.width,DD.height,this.small.step.width);this.encoding=!0,this.encode(DD,JD,kD,FD).finally((()=>{this.encoding=!1}))}async encode(DD,JD,FD,kD){try{const[sD,UD]=await Promise.all([null!==JD&&void 0!==JD?JD:this.encodeFull(DD),FD.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(UD.size);const xD=UD.size<=8192?await UD.arrayBuffer():null;this.post({type:"still",bytes:sD,small:xD,atMs:kD},null===xD?[sD]:[sD,xD])}catch(sD){this.fail(sD)}}async encodeFull(DD){const JD=await DD.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(JD.size),JD.arrayBuffer()}fail(DD){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",DD)}}function yD(DD,JD,FD,kD){const sD=Math.min(kD,JD),UD=Math.max(1,Math.round(FD*sD/JD)),xD=new OffscreenCanvas(sD,UD),dD=xD.getContext("2d");if(null===dD)throw new Error("no 2D context");return dD.drawImage(DD,0,0,sD,UD),xD}class hD{constructor(DD,JD){this.plan=DD,this.post=JD,this.ladder=jD(),this.clock=new UD,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new eD(JD)}handleFrame(DD,JD,FD){if(this.clock.noteArrival(JD/1e3),this.stopped||this.encoding||this.hidden)return void DD.close();const kD=this.clock.recordingMs(JD),sD=this.pack,UD=null===sD||this.endsPack(sD,kD)?this.ladder.step.width:sD.maxWidth;let xD;try{if(xD=yD(DD,DD.width,DD.height,UD),function(DD){const JD=yD(DD,DD.width,DD.height,16),FD=JD.getContext("2d");if(null===FD)return!1;const{data:kD}=FD.getImageData(0,0,JD.width,JD.height);for(let sD=0;sD<kD.length;sD+=4)if(0!==kD[sD]||0!==kD[sD+1]||0!==kD[sD+2])return!1;return!0}(xD))return void(null!==sD&&this.endsPack(sD,kD)&&this.flush())}catch(dD){return void this.fail(dD)}finally{DD.close()}this.encoding=!0,this.encode(xD,{atMs:kD,timestampUs:JD,maxWidth:UD,generation:this.generation},FD).finally((()=>{this.encoding=!1}))}setHidden(DD){this.hidden=DD,DD&&this.flush()}flush(){this.generation++;const DD=this.pack;if(this.pack=null,null===DD||0===DD.frames.length)return;const JD=this.nextJournalId++,FD=uD(DD.frames);this.post({type:"videoSegmentOpened",journalId:JD}),this.post({type:"videoPart",journalId:JD,index:0,bytes:FD,meta:{startMs:DD.startMs,endMs:DD.lastMs+DD.frameMs,width:DD.width,height:DD.height,codec:"jpeg"},completeUntilUs:DD.lastUs,completeUntilIndex:null},[FD]),this.post({type:"videoSegmentClosed",journalId:JD,parts:1})}endsPack(DD,JD){return JD-DD.startMs>=this.plan.segmentDurationMs||DD.frames.length>=this.plan.maxFrames}async encode(DD,JD,FD){try{const kD=await DD.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});JD.maxWidth===this.ladder.step.width&&this.ladder.record(kD.size);const sD=await kD.arrayBuffer();if(this.stopped)return;null===FD||this.hidden||JD.generation!==this.generation?null===FD&&null!==this.pack&&this.endsPack(this.pack,JD.atMs)&&this.flush():this.add(sD,JD,FD,DD),this.still.offerEncoded(DD,sD,JD.timestampUs,JD.atMs)}catch(kD){this.fail(kD)}}add(DD,JD,FD,kD){var sD;let{atMs:UD,timestampUs:xD,maxWidth:uD}=JD;const pD=dD(DD.byteLength),zD=this.pack;if(null!==zD&&(zD.width!==kD.width||zD.height!==kD.height||this.endsPack(zD,UD)||zD.bytes+pD>this.plan.maxBytes)&&this.flush(),9+pD>this.plan.maxBytes)return;const jD=null!==(sD=this.pack)&&void 0!==sD?sD:{startMs:UD,lastMs:UD,lastUs:xD,frameMs:0,maxWidth:uD,width:kD.width,height:kD.height,bytes:9,frames:[]};jD.frames.push({offsetMs:UD-jD.startMs,bytes:DD}),jD.bytes+=pD,jD.lastMs=UD,jD.lastUs=xD,jD.frameMs=1e3/FD,this.pack=jD}fail(DD){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${DD instanceof Error?DD.message:String(DD)}`}))}}const rD="bloxdSessionReplayTails";const GD=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function BD(DD){return new Promise(((JD,FD)=>{DD.onsuccess=()=>{JD(DD.result)},DD.onerror=()=>{FD(DD.error)}}))}function LD(DD){return new Promise(((JD,FD)=>{DD.oncomplete=()=>{JD()},DD.onerror=()=>{FD(DD.error)},DD.onabort=()=>{var JD;FD(null!==(JD=DD.error)&&void 0!==JD?JD:new Error("IndexedDB transaction aborted"))}}))}function SD(DD){return IDBKeyRange.bound([DD],[DD,[]])}function fD(DD,JD){return IDBKeyRange.bound([DD,JD],[DD,JD,[]])}class nD{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(DD){this.write(["recordings"],(JD=>{JD.objectStore("recordings").put(DD)}))}putVideoSequence(DD,JD,FD){this.write(["recordings","videoSequences"],(kD=>{kD.objectStore("recordings").put(DD),kD.objectStore("videoSequences").put({recordingId:DD.recordingId,segmentId:JD,sequence:FD})}))}appendVideo(DD,JD){this.write(["videoHeaders","videoChunks"],(FD=>{FD.objectStore("videoHeaders").put(DD);const kD=FD.objectStore("videoChunks");for(const DD of JD)kD.put(DD)}))}putVideoProgress(DD,JD){this.write(["videoProgress","videoChunks"],(FD=>{if(FD.objectStore("videoProgress").put(DD),JD>0){const{recordingId:kD,segmentId:sD}=DD;FD.objectStore("videoChunks").delete(IDBKeyRange.bound([kD,sD,0],[kD,sD,JD],!1,!0))}}))}removeVideoChunks(DD,JD){this.write(["videoChunks"],(FD=>{FD.objectStore("videoChunks").delete(fD(DD,JD))}))}removeVideo(DD,JD){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(FD=>{FD.objectStore("videoHeaders").delete([DD,JD]),FD.objectStore("videoChunks").delete(fD(DD,JD)),FD.objectStore("videoSequences").delete([DD,JD]),FD.objectStore("videoProgress").delete([DD,JD])}))}putTelemetry(DD){this.write(["telemetry"],(JD=>{JD.objectStore("telemetry").put(DD)}))}removeTelemetry(DD,JD){this.write(["telemetry"],(FD=>{FD.objectStore("telemetry").delete([DD,JD])}))}putDom(DD){this.write(["dom"],(JD=>{JD.objectStore("dom").put(DD)}))}queueDom(DD,JD,FD){this.write(["recordings","dom","domTail"],(kD=>{kD.objectStore("recordings").put(DD),kD.objectStore("dom").put(JD),kD.objectStore("domTail").delete(fD(JD.recordingId,FD))}),(kD=>{console.warn(`Session replay couldn\'t journal page recording chunk ${JD.sequence}; a closing tab may lose it.`,kD),this.write(["recordings","domTail"],(kD=>{kD.objectStore("recordings").put(DD),kD.objectStore("domTail").delete(fD(JD.recordingId,FD))}))}))}putDomTail(DD){this.tailRecordings.add(DD.recordingId),this.write(["domTail"],(JD=>{JD.objectStore("domTail").put(DD)}))}removeDomTail(DD,JD){this.write(["domTail"],(FD=>{FD.objectStore("domTail").delete(fD(DD,JD))}))}removeDom(DD,JD){this.write(["dom"],(FD=>{FD.objectStore("dom").delete([DD,JD])}))}putTimeline(DD){this.write(["timeline"],(JD=>{JD.objectStore("timeline").put(DD)}))}removeTimeline(DD,JD){0!==JD.length&&this.write(["timeline"],(FD=>{const kD=FD.objectStore("timeline");for(const sD of JD)kD.delete([DD,sD])}))}async listRecordings(){const DD=await this.open();return await BD(DD.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(DD){const JD=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),FD=SD(DD.recordingId),kD=DD=>BD(JD.objectStore(DD).getAll(FD)),[sD,UD,xD,dD,uD,pD,zD,jD]=await Promise.all([kD("videoHeaders"),kD("videoChunks"),kD("videoSequences"),kD("videoProgress"),kD("telemetry"),kD("dom"),kD("domTail"),kD("timeline")]);return{recording:DD,telemetry:uD,dom:pD,domTails:zD,timeline:jD,video:sD.map((DD=>{var JD,FD,kD;return{header:DD,sequence:null!==(JD=null===(FD=xD.find((JD=>JD.segmentId===DD.segmentId)))||void 0===FD?void 0:FD.sequence)&&void 0!==JD?JD:null,progress:null!==(kD=dD.find((JD=>JD.segmentId===DD.segmentId)))&&void 0!==kD?kD:null,chunks:UD.filter((JD=>JD.segmentId===DD.segmentId))}}))}}async deleteRecording(DD){const JD=(await this.open()).transaction([...GD],"readwrite");JD.objectStore("recordings").delete(DD);for(const FD of GD.slice(1))JD.objectStore(FD).delete(SD(DD));await LD(JD)}async forgetSent(DD,JD){const FD=(await this.open()).transaction([...GD],"readwrite"),{recordingId:kD}=DD;FD.objectStore("recordings").put(DD);for(const sD of JD.videoSegmentIds)FD.objectStore("videoHeaders").delete([kD,sD]),FD.objectStore("videoChunks").delete(fD(kD,sD)),FD.objectStore("videoSequences").delete([kD,sD]),FD.objectStore("videoProgress").delete([kD,sD]);for(const sD of JD.telemetrySequences)FD.objectStore("telemetry").delete([kD,sD]);for(const sD of JD.domSequences)FD.objectStore("dom").delete([kD,sD]);for(const sD of JD.domTailChunks)FD.objectStore("domTail").delete(fD(kD,sD));for(const sD of JD.timelineUuids)FD.objectStore("timeline").delete([kD,sD]);await LD(FD)}write(DD,JD){let FD=arguments.length>2&&void 0!==arguments[2]?arguments[2]:DD=>{this.fail(DD)};if(this.failed)return;const kD=kD=>{try{var sD;const UD=kD.transaction(DD,"readwrite");JD(UD),null===(sD=UD.commit)||void 0===sD||sD.call(UD),LD(UD).catch(FD)}catch(UD){FD(UD)}};null===this.db?this.open().then(kD,(DD=>{this.fail(DD)})):kD(this.db)}fail(DD){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",DD),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const DD=DD=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",DD)};try{const JD=this.db.transaction(["domTail"],"readwrite");for(const DD of this.tailRecordings)JD.objectStore("domTail").delete(SD(DD));LD(JD).catch(DD)}catch(JD){DD(JD)}}open(){return this.opening??=new Promise(((DD,JD)=>{const FD=indexedDB.open(rD,5);FD.onupgradeneeded=DD=>{const JD=FD.result;DD.oldVersion<1&&(JD.createObjectStore("recordings",{keyPath:"recordingId"}),JD.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),JD.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),JD.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),JD.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),DD.oldVersion<2&&JD.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),DD.oldVersion<3&&JD.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),DD.oldVersion<4&&JD.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),JD.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let kD=!1;FD.onblocked=()=>{kD=!0,JD(new Error("An older tab holds the upload journal at an earlier version"))},FD.onsuccess=()=>{kD?FD.result.close():(this.db=FD.result,this.db.onversionchange=()=>{var DD;this.dropTails(),null===(DD=this.db)||void 0===DD||DD.close(),this.db=null,this.opening=null},DD(FD.result))},FD.onerror=()=>{JD(FD.error)}})),this.opening}}const qD=.56,ID=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:qD},{fpsScale:.5,areaScale:qD},{fpsScale:1/3,areaScale:qD},{fpsScale:1/6,areaScale:qD},{fpsScale:0,areaScale:qD}];function cD(DD,JD){const{maxFps:FD,maxMacroblocks:kD}=DD;return{maxFps:Math.max(Math.min(2,FD),Math.round(FD*JD.fpsScale)),maxMacroblocks:Math.max(Math.min(510,kD),Math.floor(kD*JD.areaScale))}}class CD{constructor(){let DD=arguments.length>0&&void 0!==arguments[0]?arguments[0]:ID.length-1;this.lowestLevel=DD,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return ID[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(DD){this.firstSampleMs??=DD.nowMs;const JD=null!==DD.pingMs&&DD.pingMs>300,FD=DD.nowMs-this.firstSampleMs>=3e4;FD&&(null!==DD.gameFps&&DD.gameFps<24||JD)?this.gameStrugglingSinceMs??=DD.nowMs:this.gameStrugglingSinceMs=null,FD&&DD.encoderBackpressureDrops>0?this.backpressureSinceMs??=DD.nowMs:this.backpressureSinceMs=null;const kD=null!==this.backpressureSinceMs&&DD.nowMs-this.backpressureSinceMs>=3e3,sD=kD||null!==this.gameStrugglingSinceMs&&DD.nowMs-this.gameStrugglingSinceMs>=1e4,UD=this.steppedDownForGameFps?45:24,xD=0===DD.encoderBackpressureDrops&&!JD&&(null===DD.gameFps||DD.gameFps>=UD);return sD?(this.healthySinceMs=null,this.level<this.lowestLevel&&DD.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=DD.nowMs,this.lastChangeReason=kD?"encoderBackpressure":JD?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):xD&&0!==this.level?(this.healthySinceMs??=DD.nowMs,DD.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=DD.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function ZD(DD,JD){return DD.width===JD.width&&DD.height===JD.height}function VD(DD){return Math.max(2,2*Math.floor(DD/2))}function bD(DD){return Math.ceil(DD.width/16)*Math.ceil(DD.height/16)}function TD(DD,JD,FD){const kD=DD.bitrate*bD(JD)/DD.maxMacroblocks;return FD*Math.min(DD.bitrate,Math.max(DD.minBitrate,kD/FD))}class iD{constructor(DD){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/DD}setMaxFps(DD){const JD=1e3/DD;this.nextDueMs+=JD-this.intervalMs,this.intervalMs=JD}shouldKeep(DD){return!(DD<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=DD-this.nextDueMs>this.intervalMs?DD+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const mD=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],KD=["variable","constant"],ED=["realtime","quality"],YD=["quality","realtime"];class MD{constructor(){this.canvas=null,this.context=null}scale(DD,JD){if(DD.displayWidth===JD.width&&DD.displayHeight===JD.height)return DD;return this.contextFor(JD).drawImage(DD,0,0,JD.width,JD.height),new VideoFrame(this.canvas,{timestamp:DD.timestamp,alpha:"discard"})}contextFor(DD){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(DD.width,DD.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===DD.width&&this.canvas.height===DD.height||(this.canvas.width=DD.width,this.canvas.height=DD.height),this.context}}function ND(DD){if(!DD)throw new Error("Assertion failed.")}const aD=Math.PI/180,RD=(Math.PI,[1,0,0,0,1,0,0,0,1]),HD=DD=>{const JD=DD*aD,FD=Math.round(Math.cos(JD)),kD=Math.round(Math.sin(JD));return[FD,kD,0,-kD,FD,0,0,0,1]},oD=(DD,JD)=>[1,0,0,0,1,0,DD,JD,1],gD=(DD,JD)=>{const FD=new Array(9);for(let kD=0;kD<3;kD++)for(let sD=0;sD<3;sD++)FD[3*kD+sD]=DD[3*kD]*JD[sD]+DD[3*kD+1]*JD[3+sD]+DD[3*kD+2]*JD[6+sD];return FD},vD=DD=>DD&&DD[DD.length-1],PD=DD=>DD>=0&&DD<2**32,lD=DD=>{let JD=0;for(;0===DD.readBits(1)&&JD<32;)JD++;if(JD>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<JD)-1+DD.readBits(JD)},OD=DD=>{const JD=lD(DD);return 0===(1&JD)?-(JD>>1):JD+1>>1},QD=DD=>DD.constructor===Uint8Array?DD:ArrayBuffer.isView(DD)?new Uint8Array(DD.buffer,DD.byteOffset,DD.byteLength):new Uint8Array(DD),XD=DD=>DD.constructor===DataView?DD:ArrayBuffer.isView(DD)?new DataView(DD.buffer,DD.byteOffset,DD.byteLength):new DataView(DD),wD="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let DD=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const JD=new Uint8Array(3*DD.length);let FD=0;for(let kD=0;kD<DD.length;kD++){let sD=DD.charCodeAt(kD);if(sD<128)JD[FD++]=sD;else if(sD<2048)JD[FD++]=192|sD>>6,JD[FD++]=128|63&sD;else if(sD<55296||sD>57343)JD[FD++]=224|sD>>12,JD[FD++]=128|sD>>6&63,JD[FD++]=128|63&sD;else{const UD=kD+1<DD.length?DD.charCodeAt(kD+1):0;sD<56320&&UD>=56320&&UD<=57343?(sD=65536+(sD-55296<<10)+(UD-56320),kD++,JD[FD++]=240|sD>>18,JD[FD++]=128|sD>>12&63,JD[FD++]=128|sD>>6&63,JD[FD++]=128|63&sD):(JD[FD++]=239,JD[FD++]=191,JD[FD++]=189)}}return JD.slice(0,FD)}},WD=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new wD),AD={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},DJ={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},JJ={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},FJ=DD=>!DD||null==DD.primaries&&null==DD.transfer&&null==DD.matrix&&null==DD.fullRange,kJ=DD=>DD instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&DD instanceof SharedArrayBuffer||ArrayBuffer.isView(DD);class sJ{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let DD;const JD=new Promise((JD=>{let FD=!1;DD=()=>{FD||(JD(),this.pending--,FD=!0)}})),FD=this.currentPromise;return this.currentPromise=JD,this.pending++,await FD,DD}}const UJ=()=>{let DD,JD;return{promise:new Promise(((FD,kD)=>{DD=FD,JD=kD})),resolve:DD,reject:JD}},xJ=DD=>{throw new Error(`Unexpected value: ${DD}`)},dJ=(DD,JD,FD,kD)=>{FD>>>=0,FD&=16777215,kD?(DD.setUint8(JD,255&FD),DD.setUint8(JD+1,FD>>>8&255),DD.setUint8(JD+2,FD>>>16&255)):(DD.setUint8(JD,FD>>>16&255),DD.setUint8(JD+1,FD>>>8&255),DD.setUint8(JD+2,255&FD))},uJ="und",pJ=DD=>{let JD=0;for(;0!==DD;)DD&=DD-1,JD++;return JD},zJ=/^[a-z]{3}$/,jJ=1e6*(1+Number.EPSILON);const tJ=(async()=>{})().constructor,eJ=DD=>DD instanceof tJ||DD instanceof Promise||"function"===typeof DD?.then,yJ=function*(DD){for(const JD in DD){const FD=DD[JD];void 0!==FD&&(yield{key:JD,value:FD})}},hJ=DD=>"number"===typeof DD&&!Number.isNaN(DD),rJ=DD=>{ND(Number.isInteger(DD.num)),ND(Number.isInteger(DD.den)),ND(0!==DD.den);let JD=Math.abs(DD.num),FD=Math.abs(DD.den);for(;0!==FD;){const DD=JD%FD;JD=FD,FD=DD}const kD=JD||1;return{num:DD.num/kD,den:DD.den/kD}};new Map,new Map;const GJ=DD=>Array.isArray(DD)?DD:[DD];class BJ{constructor(){this._listeners=new Map}on(DD,JD,FD){this._listeners.has(DD)||this._listeners.set(DD,new Set);const kD={Gj:JD,once:FD?.once??!1};return this._listeners.get(DD).add(kD),()=>{this._listeners.get(DD)?.delete(kD)}}_emit(){for(var DD=arguments.length,JD=new Array(DD),FD=0;FD<DD;FD++)JD[FD]=arguments[FD];const[kD,sD]=JD,UD=this._listeners.get(kD);if(UD)for(const dD of UD){try{dD.Gj(sD)}catch(xD){console.error(xD)}dD.once&&UD.delete(dD)}}}const LJ=DD=>null!==DD&&"object"===typeof DD&&Object.getPrototypeOf(DD)===Object.prototype&&Object.values(DD).every((DD=>"string"===typeof DD));class SJ{constructor(DD,JD){if(this.data=DD,this.mimeType=JD,!(DD instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof JD)throw new TypeError("mimeType must be a string.")}}class fJ{constructor(DD,JD,FD,kD){if(this.data=DD,this.mimeType=JD,this.name=FD,this.description=kD,!(DD instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==JD&&"string"!==typeof JD)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==FD&&"string"!==typeof FD)throw new TypeError("name, when provided, must be a string.");if(void 0!==kD&&"string"!==typeof kD)throw new TypeError("description, when provided, must be a string.")}}class nJ{constructor(DD){this.bytes=DD,this.pos=0}seekToByte(DD){this.pos=8*DD}readBit(){const DD=Math.floor(this.pos/8),JD=this.bytes[DD]??0,FD=7-(7&this.pos),kD=(JD&1<<FD)>>FD;return this.pos++,kD}readBits(DD){if(1===DD)return this.readBit();let JD=0;for(let FD=0;FD<DD;FD++)JD<<=1,JD|=this.readBit();return JD}writeBits(DD,JD){const FD=this.pos+DD;for(let kD=this.pos;kD<FD;kD++){const DD=Math.floor(kD/8);let sD=this.bytes[DD];const UD=7-(7&kD);sD&=~(1<<UD),sD|=(JD&1<<FD-kD-1)>>FD-kD-1<<UD,this.bytes[DD]=sD}this.pos=FD}copyBits(DD,JD){let FD=0;for(;FD<DD-7;FD+=8)this.writeBits(8,JD.readBits(8));const kD=DD-FD;kD>0&&this.writeBits(kD,JD.readBits(kD))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const DD=this.pos/8,JD=this.bytes[DD]??0;return this.pos+=8,JD}skipBits(DD){this.pos+=DD}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const DD=new nJ(this.bytes);return DD.pos=this.pos,DD}}const qJ=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],IJ=[-1,1,2,3,4,5,6,8],cJ=DD=>{const JD=5===DD.objectType||29===DD.objectType,FD=29===DD.objectType,kD=JD?DD.outputSampleRate/2:DD.outputSampleRate,sD=FD?1:DD.outputNumberOfChannels,UD=IJ.indexOf(sD);if(-1===UD)throw new TypeError(`Unsupported number of channels: ${DD.outputNumberOfChannels}`);let xD=16;DD.objectType>=32&&(xD+=6),15===VJ(kD)&&(xD+=24),JD&&(xD+=9,15===VJ(DD.outputSampleRate)&&(xD+=24));const dD=Math.ceil(xD/8),uD=new Uint8Array(dD),pD=new nJ(uD);return CJ(pD,DD.objectType),ZJ(pD,kD),pD.writeBits(4,UD),JD&&(ZJ(pD,DD.outputSampleRate),CJ(pD,2)),pD.writeBits(3,0),uD},CJ=(DD,JD)=>{JD<32?DD.writeBits(5,JD):(DD.writeBits(5,31),DD.writeBits(6,JD-32))},ZJ=(DD,JD)=>{const FD=VJ(JD);DD.writeBits(4,FD),15===FD&&DD.writeBits(24,JD)},VJ=DD=>{const JD=qJ.indexOf(DD);return-1===JD?15:JD};var bJ;!function(DD){DD[DD.Silent=0]="Silent",DD[DD.Errors=1]="Errors",DD[DD.Warnings=2]="Warnings",DD[DD.Info=3]="Info"}(bJ||(bJ={}));class TJ{constructor(){}static get level(){return TJ._level}static set level(DD){if(DD!==bJ.Silent&&DD!==bJ.Errors&&DD!==bJ.Warnings&&DD!==bJ.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");TJ._level=DD}static get _emitter(){return TJ._emitterInstance??=new BJ}static on(DD,JD,FD){return TJ._emitter.on(DD,JD,FD)}static _error(){for(var DD=arguments.length,JD=new Array(DD),FD=0;FD<DD;FD++)JD[FD]=arguments[FD];TJ._emitter._emit("error",JD),TJ._level>=bJ.Errors&&console.error(...JD)}static _warn(){for(var DD=arguments.length,JD=new Array(DD),FD=0;FD<DD;FD++)JD[FD]=arguments[FD];TJ._emitter._emit("warn",JD),TJ._level>=bJ.Warnings&&console.warn(...JD)}static _info(){for(var DD=arguments.length,JD=new Array(DD),FD=0;FD<DD;FD++)JD[FD]=arguments[FD];TJ._emitter._emit("info",JD),TJ._level>=bJ.Info&&console.info(...JD)}}TJ._level=bJ.Info,TJ._emitterInstance=null;const iJ=[48e3,44100,32e3],mJ=[24e3,22050,16e3],KJ="Mediabunny v1.61.3";var EJ,YJ;!function(DD){DD[DD.NON_IDR_SLICE=1]="NON_IDR_SLICE",DD[DD.SLICE_DPA=2]="SLICE_DPA",DD[DD.SLICE_DPB=3]="SLICE_DPB",DD[DD.SLICE_DPC=4]="SLICE_DPC",DD[DD.IDR=5]="IDR",DD[DD.SEI=6]="SEI",DD[DD.SPS=7]="SPS",DD[DD.PPS=8]="PPS",DD[DD.AUD=9]="AUD",DD[DD.SPS_EXT=13]="SPS_EXT"}(EJ||(EJ={})),function(DD){DD[DD.RASL_N=8]="RASL_N",DD[DD.RASL_R=9]="RASL_R",DD[DD.BLA_W_LP=16]="BLA_W_LP",DD[DD.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",DD[DD.VPS_NUT=32]="VPS_NUT",DD[DD.SPS_NUT=33]="SPS_NUT",DD[DD.PPS_NUT=34]="PPS_NUT",DD[DD.AUD_NUT=35]="AUD_NUT",DD[DD.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",DD[DD.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(YJ||(YJ={}));const MJ=function*(DD){let JD=0,FD=-1;for(;JD<DD.length-2;){const kD=DD.indexOf(0,JD);if(-1===kD||kD>=DD.length-2)break;JD=kD;let sD=0;JD+3<DD.length&&0===DD[JD+1]&&0===DD[JD+2]&&1===DD[JD+3]?sD=4:0===DD[JD+1]&&1===DD[JD+2]&&(sD=3),0!==sD?(-1!==FD&&JD>FD&&(yield{offset:FD,length:JD-FD}),FD=JD+sD,JD=FD):JD++}-1!==FD&&FD<DD.length&&(yield{offset:FD,length:DD.length-FD})},NJ=DD=>31&DD,aJ=DD=>{const JD=[],FD=DD.length;for(let kD=0;kD<FD;kD++)kD+2<FD&&0===DD[kD]&&0===DD[kD+1]&&3===DD[kD+2]?(JD.push(0,0),kD+=2):JD.push(DD[kD]);return new Uint8Array(JD)},RJ=(new Uint8Array([0,0,0,1]),(DD,JD)=>{const FD=DD.reduce(((DD,FD)=>DD+JD+FD.byteLength),0),kD=new Uint8Array(FD);let sD=0;for(const UD of DD){const DD=new DataView(kD.buffer,kD.byteOffset,kD.byteLength);switch(JD){case 1:DD.setUint8(sD,UD.byteLength);break;case 2:DD.setUint16(sD,UD.byteLength,!1);break;case 3:dJ(DD,sD,UD.byteLength,!1);break;case 4:DD.setUint32(sD,UD.byteLength,!1)}sD+=JD,kD.set(UD,sD),sD+=UD.byteLength}return kD}),HJ=DD=>{try{const JD=[],FD=[],kD=[];for(const dD of MJ(DD)){const sD=DD.subarray(dD.offset,dD.offset+dD.length),UD=NJ(sD[0]);UD===EJ.SPS?JD.push(sD):UD===EJ.PPS?FD.push(sD):UD===EJ.SPS_EXT&&kD.push(sD)}if(0===JD.length)return null;if(0===FD.length)return null;const sD=JD[0],UD=gJ(sD);ND(null!==UD);const xD=100===UD.profileIdc||110===UD.profileIdc||122===UD.profileIdc||144===UD.profileIdc;return{configurationVersion:1,avcProfileIndication:UD.profileIdc,profileCompatibility:UD.constraintFlags,avcLevelIndication:UD.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:JD,pictureParameterSets:FD,chromaFormat:xD?UD.chromaFormatIdc:null,bitDepthLumaMinus8:xD?UD.bitDepthLumaMinus8:null,bitDepthChromaMinus8:xD?UD.bitDepthChromaMinus8:null,sequenceParameterSetExt:xD?kD:null}}catch(JD){return TJ._error("Error building AVC Decoder Configuration Record:",JD),null}},oJ={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},gJ=DD=>{try{const JD=aJ(DD),FD=new nJ(JD);FD.skipBits(1),FD.skipBits(2);if(7!==FD.readBits(5))return null;const kD=FD.readAlignedByte(),sD=FD.readAlignedByte(),UD=FD.readAlignedByte();lD(FD);let xD=1,dD=0,uD=0,pD=0;if(100===kD||110===kD||122===kD||244===kD||44===kD||83===kD||86===kD||118===kD||128===kD){xD=lD(FD),3===xD&&(pD=FD.readBits(1)),dD=lD(FD),uD=lD(FD),FD.skipBits(1);if(FD.readBits(1))for(let DD=0;DD<(3!==xD?8:12);DD++){if(FD.readBits(1)){const JD=DD<6?16:64;let kD=8,sD=8;for(let DD=0;DD<JD;DD++){if(0!==sD){sD=(kD+OD(FD)+256)%256}kD=0===sD?kD:sD}}}}lD(FD);const zD=lD(FD);if(0===zD)lD(FD);else if(1===zD){FD.skipBits(1),OD(FD),OD(FD);const DD=lD(FD);for(let JD=0;JD<DD;JD++)OD(FD)}lD(FD),FD.skipBits(1);const jD=lD(FD),tD=lD(FD),eD=16*(jD+1),yD=16*(tD+1);let hD=eD,rD=yD;const GD=FD.readBits(1);GD||FD.skipBits(1),FD.skipBits(1);if(FD.readBits(1)){const DD=lD(FD),JD=lD(FD),kD=lD(FD),sD=lD(FD);let UD,dD;if(0===(0===pD?xD:0))UD=1,dD=2-GD;else{UD=3===xD?1:2,dD=(1===xD?2:1)*(2-GD)}hD-=UD*(DD+JD),rD-=dD*(kD+sD)}let BD=2,LD=2,SD=2,fD=0,nD={num:1,den:1},qD=null,ID=null,cD=null,CD=null;const ZD=FD.pos;if(FD.readBits(1)){if(FD.readBits(1)){const DD=FD.readBits(8);if(255===DD)nD={num:FD.readBits(16),den:FD.readBits(16)};else{const JD=oJ[DD];JD&&(nD=JD)}}FD.readBits(1)&&FD.skipBits(1);if(FD.readBits(1)){FD.skipBits(3),fD=FD.readBits(1);FD.readBits(1)&&(BD=FD.readBits(8),LD=FD.readBits(8),SD=FD.readBits(8))}FD.readBits(1)&&(lD(FD),lD(FD));FD.readBits(1)&&(FD.skipBits(32),FD.skipBits(32),FD.skipBits(1));const DD=FD.readBits(1);DD&&vJ(FD);const JD=FD.readBits(1);JD&&vJ(FD),(DD||JD)&&FD.skipBits(1),FD.skipBits(1),cD=FD.pos,CD=FD.readBits(1),CD&&(FD.skipBits(1),lD(FD),lD(FD),lD(FD),lD(FD),qD=lD(FD),ID=lD(FD))}if(null===qD){ND(null===ID);if(44!==kD&&86!==kD&&100!==kD&&110!==kD&&122!==kD&&244!==kD||!(16&sD)){const DD=jD+1,JD=(2-GD)*(tD+1),FD=nF.find((DD=>DD.level>=UD))??vD(nF),kD=Math.min(Math.floor(FD.maxDpbMbs/(DD*JD)),16);qD=kD,ID=kD}else qD=0,ID=0}return ND(null!==ID),{emulationUnpreventedBytes:JD,profileIdc:kD,constraintFlags:sD,levelIdc:UD,frameMbsOnlyFlag:GD,chromaFormatIdc:xD,bitDepthLumaMinus8:dD,bitDepthChromaMinus8:uD,codedWidth:eD,codedHeight:yD,displayWidth:hD,displayHeight:rD,pixelAspectRatio:nD,colourPrimaries:BD,matrixCoefficients:SD,transferCharacteristics:LD,fullRangeFlag:fD,numReorderFrames:qD,maxDecFrameBuffering:ID,vuiParametersFlagBitOffset:ZD,bitstreamRestrictionFlagBitOffset:cD,bitstreamRestrictionFlag:CD}}catch(JD){return TJ._error("Error parsing AVC SPS:",JD),null}},vJ=DD=>{const JD=lD(DD);DD.skipBits(4),DD.skipBits(4);for(let FD=0;FD<=JD;FD++)lD(DD),lD(DD),DD.skipBits(1);DD.skipBits(5),DD.skipBits(5),DD.skipBits(5),DD.skipBits(5)},PJ=DD=>DD>>1&63,lJ=DD=>{try{const JD=[],FD=[],kD=[],sD=[];for(const uD of MJ(DD)){const UD=DD.subarray(uD.offset,uD.offset+uD.length),xD=PJ(UD[0]);xD===YJ.VPS_NUT?JD.push(UD):xD===YJ.SPS_NUT?FD.push(UD):xD===YJ.PPS_NUT?kD.push(UD):xD!==YJ.PREFIX_SEI_NUT&&xD!==YJ.SUFFIX_SEI_NUT||sD.push(UD)}if(0===FD.length||0===kD.length)return null;const UD=(DD=>{try{const JD=new nJ(aJ(DD));JD.skipBits(16),JD.readBits(4);const FD=JD.readBits(3),kD=JD.readBits(1),{general_profile_space:sD,general_tier_flag:UD,general_profile_idc:xD,general_profile_compatibility_flags:dD,general_constraint_indicator_flags:uD,general_level_idc:pD}=OJ(JD,FD);lD(JD);const zD=lD(JD);let jD=0;3===zD&&(jD=JD.readBits(1));const tD=lD(JD),eD=lD(JD);let yD=tD,hD=eD;if(JD.readBits(1)){const DD=lD(JD),FD=lD(JD),kD=lD(JD),sD=lD(JD);let UD=1,xD=1;const dD=0===jD?zD:0;1===dD?(UD=2,xD=2):2===dD&&(UD=2,xD=1),yD-=(DD+FD)*UD,hD-=(kD+sD)*xD}const rD=lD(JD),GD=lD(JD);lD(JD);const BD=JD.readBits(1);let LD=0;for(let DD=BD?0:FD;DD<=FD;DD++)lD(JD),LD=lD(JD),lD(JD);lD(JD),lD(JD),lD(JD),lD(JD),lD(JD),lD(JD),JD.readBits(1)&&JD.readBits(1)&&QJ(JD),JD.skipBits(1),JD.skipBits(1),JD.readBits(1)&&(JD.skipBits(4),JD.skipBits(4),lD(JD),lD(JD),JD.skipBits(1));const SD=lD(JD);if(XJ(JD,SD),JD.readBits(1)){const DD=lD(JD);for(let FD=0;FD<DD;FD++)lD(JD),JD.skipBits(1)}JD.skipBits(1),JD.skipBits(1);let fD=2,nD=2,qD=2,ID=0,cD=0,CD={num:1,den:1};if(JD.readBits(1)){const DD=WJ(JD,FD);CD=DD.pixelAspectRatio,fD=DD.colourPrimaries,nD=DD.transferCharacteristics,qD=DD.matrixCoefficients,ID=DD.fullRangeFlag,cD=DD.minSpatialSegmentationIdc}return{displayWidth:yD,displayHeight:hD,pixelAspectRatio:CD,colourPrimaries:fD,transferCharacteristics:nD,matrixCoefficients:qD,fullRangeFlag:ID,maxDecFrameBuffering:LD+1,spsMaxSubLayersMinus1:FD,spsTemporalIdNestingFlag:kD,generalProfileSpace:sD,generalTierFlag:UD,generalProfileIdc:xD,generalProfileCompatibilityFlags:dD,generalConstraintIndicatorFlags:uD,generalLevelIdc:pD,chromaFormatIdc:zD,bitDepthLumaMinus8:rD,bitDepthChromaMinus8:GD,minSpatialSegmentationIdc:cD}}catch(JD){return TJ._error("Error parsing HEVC SPS:",JD),null}})(FD[0]);if(!UD)return null;let xD=0;if(kD.length>0){const DD=kD[0],JD=new nJ(aJ(DD));JD.skipBits(16),lD(JD),lD(JD),JD.skipBits(1),JD.skipBits(1),JD.skipBits(3),JD.skipBits(1),JD.skipBits(1),lD(JD),lD(JD),OD(JD),JD.skipBits(1),JD.skipBits(1),JD.readBits(1)&&lD(JD),OD(JD),OD(JD),JD.skipBits(1),JD.skipBits(1),JD.skipBits(1),JD.skipBits(1);const FD=JD.readBits(1),sD=JD.readBits(1);xD=FD||sD?FD&&!sD?2:!FD&&sD?3:0:0}const dD=[...JD.length?[{arrayCompleteness:1,nalUnitType:YJ.VPS_NUT,nalUnits:JD}]:[],...FD.length?[{arrayCompleteness:1,nalUnitType:YJ.SPS_NUT,nalUnits:FD}]:[],...kD.length?[{arrayCompleteness:1,nalUnitType:YJ.PPS_NUT,nalUnits:kD}]:[],...sD.length?[{arrayCompleteness:1,nalUnitType:PJ(sD[0][0]),nalUnits:sD}]:[]];return{configurationVersion:1,generalProfileSpace:UD.generalProfileSpace,generalTierFlag:UD.generalTierFlag,generalProfileIdc:UD.generalProfileIdc,generalProfileCompatibilityFlags:UD.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:UD.generalConstraintIndicatorFlags,generalLevelIdc:UD.generalLevelIdc,minSpatialSegmentationIdc:UD.minSpatialSegmentationIdc,parallelismType:xD,chromaFormatIdc:UD.chromaFormatIdc,bitDepthLumaMinus8:UD.bitDepthLumaMinus8,bitDepthChromaMinus8:UD.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:UD.spsMaxSubLayersMinus1+1,temporalIdNested:UD.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:dD}}catch(JD){return TJ._error("Error building HEVC Decoder Configuration Record:",JD),null}},OJ=(DD,JD)=>{const FD=DD.readBits(2),kD=DD.readBits(1),sD=DD.readBits(5);let UD=0;for(let zD=0;zD<32;zD++)UD=UD<<1|DD.readBits(1);const xD=new Uint8Array(6);for(let zD=0;zD<6;zD++)xD[zD]=DD.readBits(8);const dD=DD.readBits(8),uD=[],pD=[];for(let zD=0;zD<JD;zD++)uD.push(DD.readBits(1)),pD.push(DD.readBits(1));if(JD>0)for(let zD=JD;zD<8;zD++)DD.skipBits(2);for(let zD=0;zD<JD;zD++)uD[zD]&&DD.skipBits(88),pD[zD]&&DD.skipBits(8);return{general_profile_space:FD,general_tier_flag:kD,general_profile_idc:sD,general_profile_compatibility_flags:UD,general_constraint_indicator_flags:xD,general_level_idc:dD}},QJ=DD=>{for(let JD=0;JD<4;JD++)for(let FD=0;FD<(3===JD?2:6);FD++){if(DD.readBits(1)){const FD=Math.min(64,1<<4+(JD<<1));JD>1&&OD(DD);for(let JD=0;JD<FD;JD++)OD(DD)}else lD(DD)}},XJ=(DD,JD)=>{const FD=[];for(let kD=0;kD<JD;kD++)FD[kD]=wJ(DD,kD,JD,FD)},wJ=(DD,JD,FD,kD)=>{let sD=0,UD=0,xD=0;if(0!==JD&&(UD=DD.readBits(1)),UD){if(JD===FD){xD=JD-(lD(DD)+1)}else xD=JD-1;DD.readBits(1),lD(DD);const UD=kD[xD]??0;for(let JD=0;JD<=UD;JD++){DD.readBits(1)||DD.readBits(1)}sD=kD[xD]}else{const JD=lD(DD),FD=lD(DD);for(let kD=0;kD<JD;kD++)lD(DD),DD.readBits(1);for(let kD=0;kD<FD;kD++)lD(DD),DD.readBits(1);sD=JD+FD}return sD},WJ=(DD,JD)=>{let FD=2,kD=2,sD=2,UD=0,xD=0,dD={num:1,den:1};if(DD.readBits(1)){const JD=DD.readBits(8);if(255===JD)dD={num:DD.readBits(16),den:DD.readBits(16)};else{const DD=oJ[JD];DD&&(dD=DD)}}return DD.readBits(1)&&DD.readBits(1),DD.readBits(1)&&(DD.readBits(3),UD=DD.readBits(1),DD.readBits(1)&&(FD=DD.readBits(8),kD=DD.readBits(8),sD=DD.readBits(8))),DD.readBits(1)&&(lD(DD),lD(DD)),DD.readBits(1),DD.readBits(1),DD.readBits(1),DD.readBits(1)&&(lD(DD),lD(DD),lD(DD),lD(DD)),DD.readBits(1)&&(DD.readBits(32),DD.readBits(32),DD.readBits(1)&&lD(DD),DD.readBits(1)&&AJ(DD,!0,JD)),DD.readBits(1)&&(DD.readBits(1),DD.readBits(1),DD.readBits(1),xD=lD(DD),lD(DD),lD(DD),lD(DD),lD(DD)),{pixelAspectRatio:dD,colourPrimaries:FD,transferCharacteristics:kD,matrixCoefficients:sD,fullRangeFlag:UD,minSpatialSegmentationIdc:xD}},AJ=(DD,JD,FD)=>{let kD=!1,sD=!1,UD=!1;JD&&(kD=1===DD.readBits(1),sD=1===DD.readBits(1),(kD||sD)&&(UD=1===DD.readBits(1),UD&&(DD.readBits(8),DD.readBits(5),DD.readBits(1),DD.readBits(5)),DD.readBits(4),DD.readBits(4),UD&&DD.readBits(4),DD.readBits(5),DD.readBits(5),DD.readBits(5)));for(let xD=0;xD<=FD;xD++){let JD=!0;1===DD.readBits(1)||(JD=1===DD.readBits(1));let FD=!1;JD?lD(DD):FD=1===DD.readBits(1);let xD=1;if(!FD){xD=lD(DD)+1}kD&&DF(DD,xD,UD),sD&&DF(DD,xD,UD)}},DF=(DD,JD,FD)=>{for(let kD=0;kD<JD;kD++)lD(DD),lD(DD),FD&&(lD(DD),lD(DD)),DD.readBits(1)};var JF;!function(DD){DD[DD.audAllowed=0]="audAllowed",DD[DD.beforeFirstVcl=1]="beforeFirstVcl",DD[DD.afterFirstVcl=2]="afterFirstVcl",DD[DD.eoBitstreamAllowed=3]="eoBitstreamAllowed",DD[DD.noMoreDataAllowed=4]="noMoreDataAllowed"}(JF||(JF={}));const FF=DD=>{const JD=XD(DD),FD=JD.getUint8(9),kD=JD.getUint16(10,!0),sD=JD.getUint32(12,!0),UD=JD.getInt16(16,!0),xD=JD.getUint8(18);let dD=null;return xD&&(dD=DD.subarray(19,21+FD)),{outputChannelCount:FD,preSkip:kD,inputSampleRate:sD,outputGain:UD,channelMappingFamily:xD,channelMappingTable:dD}};var kF;!function(DD){DD[DD.STREAMINFO=0]="STREAMINFO",DD[DD.VORBIS_COMMENT=4]="VORBIS_COMMENT",DD[DD.PICTURE=6]="PICTURE"}(kF||(kF={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const sF=[1,2,3,6],UF=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],xF=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],dF=[16,16,20,20,0,24,24,0],uF=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],pF=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],zF=[32e3,44100,48e3,0],jF=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],tF=[512,1024,2048,4096],eF=DD=>{const JD=yF(DD),FD=XD(DD);let kD=JD?4*Math.ceil(JD.frameSize/4):0,sD=null;for(;kD+4<=DD.length&&1683496997===FD.getUint32(kD);){const JD=hF(DD.subarray(kD));if(!JD)break;sD??=JD,kD+=JD.frameSize}if(JD)return{frameSize:sD?kD:JD.frameSize,sampleRate:JD.sampleRate,numberOfChannels:JD.numberOfChannels,sampleCount:JD.sampleCount,channelLayout:JD.channelLayout,pcmResolution:JD.pcmResolution,bitRate:JD.bitRate,core:JD,hasExtensions:null!==sD};if(!sD?.asset)return null;const{asset:UD}=sD;return{frameSize:kD,sampleRate:UD.sampleRate,numberOfChannels:UD.numberOfChannels,sampleCount:UD.sampleCount,channelLayout:UD.channelLayout,pcmResolution:UD.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},yF=DD=>{if(DD.length<18)return null;if(127!==DD[0]||254!==DD[1]||128!==DD[2]||1!==DD[3])return null;const JD=new nJ(DD);if(JD.skipBits(32),JD.skipBits(1),31!==JD.readBits(5))return null;const FD=JD.readBits(1),kD=JD.readBits(7)+1;if(kD%8!==0)return null;const sD=JD.readBits(14)+1;if(sD<96)return null;const UD=JD.readBits(6);if(UD>=uF.length)return null;const xD=UF[JD.readBits(4)];if(0===xD)return null;const dD=xF[JD.readBits(5)];if(0!==JD.readBits(1))return null;JD.skipBits(4),JD.skipBits(5);const uD=JD.readBits(2);if(3===uD)return null;JD.skipBits(1),FD&&JD.skipBits(16),JD.skipBits(7);const pD=dF[JD.readBits(3)];if(0===pD)return null;const zD=0!==uD;return{frameSize:sD,sampleRate:xD,numberOfChannels:uF[UD]+(zD?1:0),sampleCount:32*kD,channelLayout:pF[UD]|(zD?8:0),amode:UD,lfePresent:zD,bitRate:dD,pcmResolution:pD}},hF=DD=>{if(DD.length<10)return null;if(100!==DD[0]||88!==DD[1]||32!==DD[2]||37!==DD[3])return null;const JD=new nJ(DD);JD.skipBits(32),JD.skipBits(8);const FD=JD.readBits(2),kD=JD.readBits(1),sD=8+4*kD,UD=16+4*kD;JD.skipBits(sD);const xD=JD.readBits(UD)+1,dD={frameSize:xD,asset:null};if(!JD.readBits(1))return dD;const uD=zF[JD.readBits(2)],pD=512*(JD.readBits(3)+1);JD.readBits(1)&&JD.skipBits(36);const zD=JD.readBits(3)+1,jD=JD.readBits(3)+1,tD=[];for(let GD=0;GD<zD;GD++)tD.push(JD.readBits(FD+1));for(const GD of tD)JD.skipBits(8*pJ(GD));if(JD.readBits(1)){JD.skipBits(2);const DD=JD.readBits(2)+1<<2,FD=JD.readBits(2)+1;JD.skipBits(FD*DD)}for(let GD=0;GD<jD;GD++)JD.skipBits(UD);JD.skipBits(9),JD.skipBits(3),JD.readBits(1)&&JD.skipBits(4),JD.readBits(1)&&JD.skipBits(24),JD.readBits(1)&&JD.skipBits(8*(JD.readBits(10)+1));const eD=JD.readBits(5)+1,yD=jF[JD.readBits(4)],hD=JD.readBits(8)+1;let rD=0;if(JD.readBits(1)&&(hD>2&&JD.skipBits(1),hD>6&&JD.skipBits(1),JD.readBits(1))){const DD=JD.readBits(2)+1<<2;rD=JD.readBits(DD)}return 0===uD||JD.getBitsLeft()<0?dD:{frameSize:xD,asset:{sampleRate:yD,numberOfChannels:hD,sampleCount:Math.round(pD*yD/uD),channelLayout:rD,pcmResolution:eD}}},rF=DD=>{const JD=new Uint8Array(20),FD=XD(JD);FD.setUint32(0,DD.sampleRate),FD.setUint32(4,DD.bitRate),FD.setUint32(8,DD.bitRate),JD[12]=DD.pcmResolution;const kD=DD.core&&!DD.hasExtensions?1:0,sD=new nJ(JD);return sD.seekToByte(13),sD.writeBits(2,Math.max(tF.indexOf(DD.sampleCount),0)),sD.writeBits(5,kD),sD.writeBits(1,DD.core?.lfePresent?1:0),sD.writeBits(6,DD.core?.amode??0),sD.writeBits(14,DD.core?DD.core.frameSize-1:0),sD.writeBits(1,0),sD.writeBits(3,0),sD.writeBits(16,DD.channelLayout),sD.writeBits(1,0),sD.writeBits(1,0),sD.writeBits(1,0),sD.writeBits(5,0),JD},GF=["avc","hevc","vp9","av1","vp8","prores"],BF=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],LF=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],SF=[...LF,...BF],fF=["webvtt"],nF=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],qF=["ap4x","ap4h","apch","apcn","apcs","apco"],IF=["dtsc","dtsh","dtsl","dtse"],cF=DD=>{const JD=DD.split("."),FD=Number(JD[1]),kD=JD[2],sD=(FD<<5)+Number(kD.slice(0,-1)),UD="H"===kD.slice(-1)?1:0,xD=Number(JD[3]);return[129,sD,(UD<<7)+((8===xD?0:1)<<6)+((12===xD?1:0)<<5)+((JD[4]?Number(JD[4]):0)<<4)+((JD[5]?Number(JD[5][0]):1)<<3)+((JD[5]?Number(JD[5][1]):1)<<2)+(JD[5]?Number(JD[5][2]):0),0]},CF=/^pcm-([usf])(\\d+)(be)?$/,ZF=DD=>{if(ND(BF.includes(DD)),"ulaw"===DD)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===DD)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const JD=CF.exec(DD);let FD;ND(JD),FD="u"===JD[1]?"unsigned":"s"===JD[1]?"signed":"float";return{dataType:FD,sampleSize:Number(JD[2])/8,littleEndian:"be"!==JD[3],silentValue:"pcm-u8"===DD?128:0}},VF=DD=>DD.startsWith("avc1")||DD.startsWith("avc3")?"avc":DD.startsWith("hev1")||DD.startsWith("hvc1")?"hevc":"vp8"===DD?"vp8":DD.startsWith("vp09")?"vp9":DD.startsWith("av01")?"av1":qF.includes(DD)?"prores":"mp3"===DD||"mp4a.69"===DD||"mp4a.6B"===DD||"mp4a.6b"===DD||"mp4a.40.34"===DD?"mp3":DD.startsWith("mp4a.40.")||"mp4a.67"===DD?"aac":"opus"===DD||"Opus"===DD?"opus":"vorbis"===DD?"vorbis":"flac"===DD?"flac":"ac-3"===DD||"ac3"===DD?"ac3":"ec-3"===DD||"eac3"===DD?"eac3":IF.includes(DD)?"dts":"ulaw"===DD?"ulaw":"alaw"===DD?"alaw":CF.test(DD)?DD:"webvtt"===DD?"webvtt":null,bF=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...qF],TF=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,iF=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,mF=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,KF=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,EF=(DD,JD)=>{if(!DD)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof DD)throw new TypeError("Video chunk metadata must be an object.");if(!DD.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof DD.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof DD.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!bF.some((JD=>DD.decoderConfig.codec.startsWith(JD))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(DD.decoderConfig.codedWidth)||DD.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(DD.decoderConfig.codedHeight)||DD.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==DD.decoderConfig.displayAspectWidth&&(!Number.isInteger(DD.decoderConfig.displayAspectWidth)||DD.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==DD.decoderConfig.displayAspectHeight&&(!Number.isInteger(DD.decoderConfig.displayAspectHeight)||DD.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==DD.decoderConfig.displayAspectWidth!==(void 0!==DD.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==DD.decoderConfig.description&&!kJ(DD.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==DD.decoderConfig.colorSpace){const{colorSpace:JD}=DD.decoderConfig;if("object"!==typeof JD)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const FD=Object.keys(AD);if(null!=JD.primaries&&!FD.includes(JD.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${FD.join(", ")}.`);const kD=Object.keys(DJ);if(null!=JD.transfer&&!kD.includes(JD.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${kD.join(", ")}.`);const sD=Object.keys(JJ);if(null!=JD.matrix&&!sD.includes(JD.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${sD.join(", ")}.`);if(null!=JD.fullRange&&"boolean"!==typeof JD.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(DD.decoderConfig.codec.startsWith("avc1")||DD.decoderConfig.codec.startsWith("avc3")){if(!TF.test(DD.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(DD.decoderConfig.codec.startsWith("hev1")||DD.decoderConfig.codec.startsWith("hvc1")){if(!iF.test(DD.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(DD.decoderConfig.codec.startsWith("vp8")){if("vp8"!==DD.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(DD.decoderConfig.codec.startsWith("vp09")){if(!mF.test(DD.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(DD.decoderConfig.codec.startsWith("av01")){if(!KF.test(DD.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(qF.some((JD=>DD.decoderConfig.codec.startsWith(JD)))&&!qF.some((JD=>DD.decoderConfig.codec===JD)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${qF.join(", ")}.`);if(null!==JD&&VF(DD.decoderConfig.codec)!==JD)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${DD.decoderConfig.codec}\' does not fit to the track codec \'${JD}\'.`)},YF=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],MF=(DD,JD)=>{if(!DD)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof DD)throw new TypeError("Audio chunk metadata must be an object.");if(!DD.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof DD.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof DD.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!YF.some((JD=>DD.decoderConfig.codec.startsWith(JD))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(DD.decoderConfig.sampleRate)||DD.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(DD.decoderConfig.numberOfChannels)||DD.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==DD.decoderConfig.description&&!kJ(DD.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(DD.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==DD.decoderConfig.codec&&"mp4a.6B"!==DD.decoderConfig.codec&&"mp4a.6b"!==DD.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(DD.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(DD.decoderConfig.codec.startsWith("mp3")||DD.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==DD.decoderConfig.codec&&"mp4a.69"!==DD.decoderConfig.codec&&"mp4a.6B"!==DD.decoderConfig.codec&&"mp4a.6b"!==DD.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(DD.decoderConfig.codec.startsWith("opus")){if("opus"!==DD.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(DD.decoderConfig.description&&DD.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(DD.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==DD.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!DD.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(DD.decoderConfig.codec.startsWith("flac")){if("flac"!==DD.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const JD=42;if(!DD.decoderConfig.description||DD.decoderConfig.description.byteLength<JD)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(DD.decoderConfig.codec.startsWith("ac-3")||DD.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==DD.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(DD.decoderConfig.codec.startsWith("ec-3")||DD.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==DD.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(DD.decoderConfig.codec.startsWith("dts")){if(!IF.includes(DD.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${IF.join(", ")}.`)}else if((DD.decoderConfig.codec.startsWith("pcm")||DD.decoderConfig.codec.startsWith("ulaw")||DD.decoderConfig.codec.startsWith("alaw"))&&!BF.includes(DD.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${BF.join(", ")}).`);if(null!==JD&&VF(DD.decoderConfig.codec)!==JD)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${DD.decoderConfig.codec}\' does not fit to the track codec \'${JD}\'.`)},NF=DD=>{if(!DD)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof DD)throw new TypeError("Subtitle metadata must be an object.");if(!DD.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof DD.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof DD.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var aF;!function(DD){DD[DD.FrameCount=1]="FrameCount",DD[DD.FileSize=2]="FileSize",DD[DD.Toc=4]="Toc"}(aF||(aF={}));class RF{constructor(DD,JD,FD,kD,sD){this.bytes=DD,this.view=JD,this.offset=FD,this.start=kD,this.end=sD,this.bufferPos=kD-FD}static tempFromBytes(DD){return new RF(DD,XD(DD),0,0,DD.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(DD){this.bufferPos=DD-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(DD){this.bufferPos+=DD}slice(DD){let JD=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-DD;if(DD<this.start||DD+JD>this.end)throw new RangeError("Slicing outside of original slice.");return new RF(this.bytes,this.view,this.offset,DD,DD+JD)}}const HF=(DD,JD)=>{if(DD.filePos<DD.start||DD.filePos+JD>DD.end)throw new RangeError(`Tried reading [${DD.filePos}, ${DD.filePos+JD}), but slice is [${DD.start}, ${DD.end}). This is likely an internal error, please report it alongside the file that caused it.`)},oF=(DD,JD)=>{HF(DD,JD);const FD=DD.bytes.subarray(DD.bufferPos,DD.bufferPos+JD);return DD.bufferPos+=JD,FD};var gF,vF;!function(DD){DD[DD.Unsynchronisation=128]="Unsynchronisation",DD[DD.ExtendedHeader=64]="ExtendedHeader",DD[DD.ExperimentalIndicator=32]="ExperimentalIndicator",DD[DD.Footer=16]="Footer"}(gF||(gF={})),function(DD){DD[DD.ISO_8859_1=0]="ISO_8859_1",DD[DD.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",DD[DD.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",DD[DD.UTF_8=3]="UTF_8"}(vF||(vF={}));class PF{constructor(DD){this.mutex=new sJ,this.trackTimestampInfo=new WeakMap,this.output=DD}onTrackClose(DD){}validateTimestamp(DD,JD,FD){let kD=this.trackTimestampInfo.get(DD);if(kD){if(FD&&(kD.maxTimestampBeforeLastKeyPacket=kD.maxTimestamp),null!==kD.maxTimestampBeforeLastKeyPacket&&JD<kD.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${JD}s, but largest timestamp is ${kD.maxTimestampBeforeLastKeyPacket}s.`);kD.maxTimestamp=Math.max(kD.maxTimestamp,JD)}else{if(!FD)throw new Error("First packet must be a key packet.");kD={maxTimestamp:JD,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(DD,kD)}}}const lF=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const OF=DD=>{const JD=Math.floor(DD/36e5),FD=Math.floor(DD%36e5/6e4),kD=Math.floor(DD%6e4/1e3),sD=DD%1e3;return JD.toString().padStart(2,"0")+":"+FD.toString().padStart(2,"0")+":"+kD.toString().padStart(2,"0")+"."+sD.toString().padStart(3,"0")};class QF{constructor(DD){this.writer=DD,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(DD){this.helperView.setUint32(0,DD,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(DD){this.helperView.setUint32(0,Math.floor(DD/2**32),!1),this.helperView.setUint32(4,DD,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(DD){for(let JD=0;JD<DD.length;JD++)this.helperView.setUint8(JD%8,DD.charCodeAt(JD)),JD%8===7&&this.writer.write(this.helper);DD.length%8!==0&&this.writer.write(this.helper.subarray(0,DD.length%8))}writeBox(DD){if(this.offsets.set(DD,this.writer.getPos()),DD.contents&&!DD.children)this.writeBoxHeader(DD,DD.size??DD.contents.byteLength+8),this.writer.write(DD.contents);else{const JD=this.writer.getPos();if(this.writeBoxHeader(DD,0),DD.contents&&this.writer.write(DD.contents),DD.children)for(const sD of DD.children)sD&&this.writeBox(sD);const FD=this.writer.getPos(),kD=DD.size??FD-JD;this.writer.seek(JD),this.writeBoxHeader(DD,kD),this.writer.seek(FD)}}writeBoxHeader(DD,JD){this.writeU32(DD.largeSize?1:JD),this.writeAscii(DD.type),DD.largeSize&&this.writeU64(JD)}measureBoxHeader(DD){return 8+(DD.largeSize?8:0)}patchBox(DD){const JD=this.offsets.get(DD);ND(void 0!==JD);const FD=this.writer.getPos();this.writer.seek(JD),this.writeBox(DD),this.writer.seek(FD)}measureBox(DD){if(DD.contents&&!DD.children){return this.measureBoxHeader(DD)+DD.contents.byteLength}{let JD=this.measureBoxHeader(DD);if(DD.contents&&(JD+=DD.contents.byteLength),DD.children)for(const FD of DD.children)FD&&(JD+=this.measureBox(FD));return JD}}}const XF=new Uint8Array(8),wF=new DataView(XF.buffer),WF=DD=>[(DD%256+256)%256],AF=DD=>(wF.setUint16(0,DD,!1),[XF[0],XF[1]]),Dk=DD=>(wF.setInt16(0,DD,!1),[XF[0],XF[1]]),Jk=DD=>(wF.setUint32(0,DD,!1),[XF[1],XF[2],XF[3]]),Fk=DD=>(wF.setUint32(0,DD,!1),[XF[0],XF[1],XF[2],XF[3]]),kk=DD=>(wF.setInt32(0,DD,!1),[XF[0],XF[1],XF[2],XF[3]]),sk=DD=>(wF.setUint32(0,Math.floor(DD/2**32),!1),wF.setUint32(4,DD,!1),[XF[0],XF[1],XF[2],XF[3],XF[4],XF[5],XF[6],XF[7]]),Uk=DD=>(wF.setInt32(0,Math.floor(DD/2**32),!1),wF.setUint32(4,DD,!1),[XF[0],XF[1],XF[2],XF[3],XF[4],XF[5],XF[6],XF[7]]),xk=DD=>(wF.setInt16(0,256*DD,!1),[XF[0],XF[1]]),dk=DD=>(wF.setInt32(0,65536*DD,!1),[XF[0],XF[1],XF[2],XF[3]]),uk=DD=>(wF.setInt32(0,2**30*DD,!1),[XF[0],XF[1],XF[2],XF[3]]),pk=(DD,JD)=>{const FD=[];let kD=DD;do{let DD=127&kD;kD>>=7,FD.length>0&&(DD|=128),FD.push(DD),void 0!==JD&&JD--}while(kD>0||JD);return FD.reverse()},zk=function(DD){let JD=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const FD=Array(DD.length).fill(null).map(((JD,FD)=>DD.charCodeAt(FD)));return JD&&FD.push(0),FD},jk=DD=>[dk(DD[0]),dk(DD[1]),uk(DD[2]),dk(DD[3]),dk(DD[4]),uk(DD[5]),dk(DD[6]),dk(DD[7]),uk(DD[8])],tk=(DD,JD,FD)=>({type:DD,contents:JD&&new Uint8Array(JD.flat(10)),children:FD}),ek=(DD,JD,FD,kD,sD)=>tk(DD,[WF(JD),Jk(FD),kD??[]],sD),yk=()=>tk("styp",[zk("iso5"),Fk(0),zk("iso5"),zk("iso6"),zk("mp41"),zk("cmfc"),zk("dash")]),hk=(DD,JD)=>{const FD=Math.max(0,DD.minWrittenTimestamp);let kD=Math.max(0,DD.maxWrittenEndTimestamp-FD);return Number.isFinite(kD)||(kD=0),ek("sidx",1,0,[Fk(1),Fk(Qs),sk(ws(FD,Qs)),sk(0),AF(0),AF(1),Fk(2147483647&JD),Fk(ws(kD,Qs)),Fk(0)])},rk=DD=>({type:"mdat",largeSize:DD}),Gk=DD=>tk("moov",void 0,[Bk(DD.creationTime,DD.trackDatas),...DD.trackDatas.map((JD=>Lk(JD,DD.creationTime))),DD.isFragmented?us(DD.trackDatas):null,qs(DD)]),Bk=(DD,JD)=>{const FD=Math.max(0,...JD.map((DD=>Math.max(0,ws(Ws(DD),Qs)+ws(DD.startTimestampOffset??0,Qs))))),kD=Math.max(0,...JD.map((DD=>DD.track.id)))+1,sD=!PD(DD)||!PD(FD),UD=sD?sk:Fk;return ek("mvhd",+sD,0,[UD(DD),UD(DD),Fk(Qs),UD(FD),dk(1),xk(1),Array(10).fill(0),jk(RD),Array(24).fill(0),Fk(kD)])},Lk=(DD,JD)=>{const FD=Xs(DD),kD=null!==DD.startTimestampOffset&&0!==DD.startTimestampOffset;return tk("trak",void 0,[Sk(DD,JD),kD?fk(DD):null,nk(DD,JD),void 0!==FD.name?tk("udta",void 0,[tk("name",[...WD.encode(FD.name)])]):null])},Sk=(DD,JD)=>{const FD=Math.max(0,ws(Ws(DD),Qs)+ws(DD.startTimestampOffset??0,Qs)),kD=!PD(JD)||!PD(FD),sD=kD?sk:Fk;let UD;if("video"===DD.type&&DD.track.metadata.transformationMatrix)UD=DD.track.metadata.transformationMatrix;else if("video"===DD.type){const{rotation:JD,flip:FD}=DD.track.metadata;UD=((DD,JD,FD)=>{const[kD,sD,,UD,xD]=DD,dD=Math.abs(kD)*JD+Math.abs(UD)*FD,uD=Math.abs(sD)*JD+Math.abs(xD)*FD;return gD(gD(oD(-JD/2,-FD/2),DD),oD(dD/2,uD/2))})(gD(HD(JD??0),[FD?-1:1,0,0,0,1,0,0,0,1]),DD.info.width,DD.info.height)}else UD=RD;let xD=2;!1!==DD.track.metadata.disposition?.default&&(xD|=1);const dD="video"===DD.type?0:"audio"===DD.type?1:"subtitle"===DD.type?2:xJ(DD);return ek("tkhd",+kD,xD,[sD(JD),sD(JD),Fk(DD.track.id),Fk(0),sD(FD),Array(8).fill(0),AF(0),AF(dD),xk("audio"===DD.type?1:0),AF(0),jk(UD),dk("video"===DD.type?DD.info.width:0),dk("video"===DD.type?DD.info.height:0)])},fk=DD=>{const JD=DD.startTimestampOffset;if(ND(null!==JD),JD>0){const FD=ws(JD,Qs),kD=ws(Ws(DD),Qs),sD=!PD(FD)||!PD(kD),UD=sD?sk:Fk,xD=sD?Uk:kk;return tk("edts",void 0,[ek("elst",sD?1:0,0,[Fk(2),UD(FD),xD(-1),dk(1),UD(kD),xD(0),dk(1)])])}{const kD=ws(-JD,DD.timescale),sD=Math.max(0,ws(Ws(DD),Qs)+ws(JD,Qs)),UD=!((FD=kD)>=-(2**31)&&FD<2**31)||!PD(sD),xD=UD?sk:Fk,dD=UD?Uk:kk;return tk("edts",void 0,[ek("elst",UD?1:0,0,[Fk(1),xD(sD),dD(kD),dk(1)])])}var FD},nk=(DD,JD)=>tk("mdia",void 0,[qk(DD,JD),Ck(!0,Ik[DD.type],ck[DD.type]),Zk(DD)]),qk=(DD,JD)=>{const FD=ws(Ws(DD),DD.timescale),kD=!PD(JD)||!PD(FD),sD=kD?sk:Fk;return ek("mdhd",+kD,0,[sD(JD),sD(JD),Fk(DD.timescale),sD(FD),AF(Ns(DD.track.metadata.languageCode??uJ)),AF(0)])},Ik={video:"vide",audio:"soun",subtitle:"text"},ck={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Ck=function(DD,JD,FD){let kD=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return ek("hdlr",0,0,[DD?zk("mhlr"):Fk(0),zk(JD),zk(kD),Fk(0),Fk(0),zk(FD,!0)])},Zk=DD=>tk("minf",void 0,[Vk[DD.type](),bk(),mk(DD)]),Vk={video:()=>ek("vmhd",0,1,[AF(0),AF(0),AF(0),AF(0)]),audio:()=>ek("smhd",0,0,[AF(0),AF(0)]),subtitle:()=>ek("nmhd",0,0)},bk=()=>tk("dinf",void 0,[Tk()]),Tk=()=>ek("dref",0,0,[Fk(1)],[ik()]),ik=()=>ek("url ",0,1),mk=DD=>{const JD=DD.compositionTimeOffsetTable.length>1||DD.compositionTimeOffsetTable.some((DD=>0!==DD.sampleCompositionTimeOffset));return tk("stbl",void 0,[Kk(DD),Ds(DD),JD?xs(DD):null,JD?ds(DD):null,ks(DD),ss(DD),Us(DD),Fs(DD)])},Kk=DD=>{let JD;if("video"===DD.type)JD=Ek(is(DD.track.source._codec,DD.info.decoderConfig.codec),DD);else if("audio"===DD.type){const FD=Ks(DD.track.source._codec,DD.info.decoderConfig.codec,DD.muxer.isQuickTime);ND(FD),JD=Rk(FD,DD)}else"subtitle"===DD.type&&(JD=Ak(Ys[DD.track.source._codec],DD));return ND(JD),ek("stsd",0,0,[Fk(1)],[JD])},Ek=(DD,JD)=>tk(DD,[Array(6).fill(0),AF(1),AF(0),AF(0),Array(12).fill(0),AF(JD.info.width),AF(JD.info.height),Fk(4718592),Fk(4718592),Fk(0),AF(1),WF(18),zk(KJ),Array(13).fill(0),AF(JD.info.hasAlphaChannel?32:24),Dk(65535)],[ms[JD.track.source._codec]?.(JD)??null,Mk(JD),FJ(JD.info.decoderConfig.colorSpace)?null:Nk(JD),Yk(JD)]),Yk=DD=>0===DD.avgBitrate&&0===DD.maxBitrate?null:tk("btrt",[Fk(0),Fk(DD.maxBitrate),Fk(DD.avgBitrate)]),Mk=DD=>DD.info.pixelAspectRatio.num===DD.info.pixelAspectRatio.den?null:tk("pasp",[Fk(DD.info.pixelAspectRatio.num),Fk(DD.info.pixelAspectRatio.den)]),Nk=DD=>{const JD=DD.info.decoderConfig.colorSpace;return tk("colr",[zk(DD.muxer.isQuickTime?"nclc":"nclx"),AF(null!=JD?.primaries?AD[JD.primaries]:2),AF(null!=JD?.transfer?DJ[JD.transfer]:2),AF(null!=JD?.matrix?JJ[JD.matrix]:2),DD.muxer.isQuickTime?[]:WF((JD?.fullRange?1:0)<<7)])},ak=DD=>{if(!DD.info.decoderConfig)return null;const JD=DD.info.decoderConfig,FD=JD.codec.split("."),kD=Number(FD[1]),sD=Number(FD[2]),UD=(Number(FD[3])<<4)+((FD[4]?Number(FD[4]):1)<<1)+(FD[8]?Number(FD[8]):Number(JD.colorSpace?.fullRange??0)),xD=FD[5]?Number(FD[5]):JD.colorSpace?.primaries?AD[JD.colorSpace.primaries]:1,dD=FD[6]?Number(FD[6]):JD.colorSpace?.transfer?DJ[JD.colorSpace.transfer]:1,uD=FD[7]?Number(FD[7]):JD.colorSpace?.matrix?JJ[JD.colorSpace.matrix]:1;return ek("vpcC",1,0,[WF(kD),WF(sD),WF(UD),WF(xD),WF(dD),WF(uD),AF(0)])},Rk=(DD,JD)=>{let FD,kD=0,sD=16;const UD=BF.includes(JD.track.source._codec);if(UD){const DD=JD.track.source._codec,{sampleSize:FD}=ZF(DD);sD=8*FD,sD>16&&(kD=1)}if(JD.muxer.isQuickTime&&(kD=1),0===kD)FD=[Array(6).fill(0),AF(1),AF(kD),AF(0),Fk(0),AF(JD.info.numberOfChannels),AF(sD),AF(0),AF(0),AF(JD.info.sampleRate<65536?JD.info.sampleRate:0),AF(0)];else{const DD=UD?0:-2;FD=[Array(6).fill(0),AF(1),AF(kD),AF(0),Fk(0),AF(JD.info.numberOfChannels),AF(Math.min(sD,16)),Dk(DD),AF(0),AF(JD.info.sampleRate<65536?JD.info.sampleRate:0),AF(0),UD?[Fk(1),Fk(sD/8),Fk(JD.info.numberOfChannels*sD/8)]:[Fk(0),Fk(0),Fk(0)],Fk(2)]}return tk(DD,FD,[Es(JD.track.source._codec,JD.muxer.isQuickTime)?.(JD)??null,Yk(JD)])},Hk=DD=>{let JD;switch(DD.track.source._codec){case"aac":JD=64;break;case"mp3":JD=107;break;case"vorbis":JD=221;break;default:throw new Error(`Unhandled audio codec: ${DD.track.source._codec}`)}let FD=[...WF(JD),...WF(21),...Jk(0),...Fk(DD.maxBitrate),...Fk(DD.avgBitrate)];if(DD.info.decoderConfig.description){const JD=QD(DD.info.decoderConfig.description);FD=[...FD,...WF(5),...pk(JD.byteLength),...JD]}return FD=[...AF(1),...WF(0),...WF(4),...pk(FD.length),...FD,...WF(6),...WF(1),...WF(2)],FD=[...WF(3),...pk(FD.length),...FD],ek("esds",0,0,FD)},gk=DD=>tk("wave",void 0,[vk(DD),Pk(DD),tk("\\0\\0\\0\\0")]),vk=DD=>tk("frma",[zk(Ks(DD.track.source._codec,DD.info.decoderConfig.codec,DD.muxer.isQuickTime))]),Pk=DD=>{const{littleEndian:JD}=ZF(DD.track.source._codec);return tk("enda",[AF(+JD)])},lk=DD=>{let JD=DD.info.numberOfChannels,FD=3840,kD=DD.info.sampleRate,sD=0,UD=0,xD=new Uint8Array(0);const dD=DD.info.decoderConfig?.description;if(dD){ND(dD.byteLength>=18);const DD=QD(dD),uD=FF(DD);JD=uD.outputChannelCount,FD=uD.preSkip,kD=uD.inputSampleRate,sD=uD.outputGain,UD=uD.channelMappingFamily,uD.channelMappingTable&&(xD=uD.channelMappingTable)}return tk("dOps",[WF(0),WF(JD),AF(FD),Fk(kD),Dk(sD),WF(UD),...xD])},Ok=DD=>{const JD=DD.info.decoderConfig?.description;ND(JD);const FD=QD(JD);return ek("dfLa",0,0,[...FD.subarray(4)])},Qk=DD=>{const{littleEndian:JD,sampleSize:FD}=ZF(DD.track.source._codec);return ek("pcmC",0,0,[WF(+JD),WF(8*FD)])},Xk=DD=>{ND(DD.info.primingPacket);const JD=(DD=>{if(DD.length<7)return null;if(11!==DD[0]||119!==DD[1])return null;const JD=new nJ(DD);JD.skipBits(16),JD.skipBits(16);const FD=JD.readBits(2);if(3===FD)return null;const kD=JD.readBits(6),sD=JD.readBits(5);if(sD>8)return null;const UD=JD.readBits(3),xD=JD.readBits(3);return 0!==(1&xD)&&1!==xD&&JD.skipBits(2),0!==(4&xD)&&JD.skipBits(2),2===xD&&JD.skipBits(2),{fscod:FD,bsid:sD,bsmod:UD,acmod:xD,lfeon:JD.readBits(1),bitRateCode:Math.floor(kD/2)}})(DD.info.primingPacket.data);if(!JD)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const FD=new Uint8Array(3),kD=new nJ(FD);return kD.writeBits(2,JD.fscod),kD.writeBits(5,JD.bsid),kD.writeBits(3,JD.bsmod),kD.writeBits(3,JD.acmod),kD.writeBits(1,JD.lfeon),kD.writeBits(5,JD.bitRateCode),kD.writeBits(5,0),tk("dac3",[...FD])},wk=DD=>{ND(DD.info.primingPacket);const JD=(DD=>{if(DD.length<6)return null;if(11!==DD[0]||119!==DD[1])return null;const JD=new nJ(DD);JD.skipBits(16);const FD=JD.readBits(2);if(JD.skipBits(3),0!==FD&&2!==FD)return null;const kD=JD.readBits(11),sD=JD.readBits(2);let UD,xD=0;3===sD?(xD=JD.readBits(2),UD=3):UD=JD.readBits(2);const dD=JD.readBits(3),uD=JD.readBits(1),pD=JD.readBits(5);if(pD<11||pD>16)return null;const zD=sF[UD];let jD;return jD=sD<3?iJ[sD]/1e3:mJ[xD]/1e3,{dataRate:Math.round((kD+1)*jD/(16*zD)),substreams:[{fscod:sD,fscod2:xD,bsid:pD,bsmod:0,acmod:dD,lfeon:uD,numDepSub:0,chanLoc:0}]}})(DD.info.primingPacket.data);if(!JD)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let FD=16;for(const xD of JD.substreams)FD+=23,xD.numDepSub>0?FD+=9:FD+=1;const kD=Math.ceil(FD/8),sD=new Uint8Array(kD),UD=new nJ(sD);UD.writeBits(13,JD.dataRate),UD.writeBits(3,JD.substreams.length-1);for(const xD of JD.substreams)UD.writeBits(2,xD.fscod),UD.writeBits(5,xD.bsid),UD.writeBits(1,0),UD.writeBits(1,0),UD.writeBits(3,xD.bsmod),UD.writeBits(3,xD.acmod),UD.writeBits(1,xD.lfeon),UD.writeBits(3,0),UD.writeBits(4,xD.numDepSub),xD.numDepSub>0?UD.writeBits(9,xD.chanLoc):UD.writeBits(1,0);return tk("dec3",[...sD])},Wk=DD=>{ND(DD.info.primingPacket);const JD=eF(DD.info.primingPacket.data);if(!JD)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return tk("ddts",[...rF(JD)])},Ak=(DD,JD)=>tk(DD,[Array(6).fill(0),AF(1)],[Ms[JD.track.source._codec](JD),Yk(JD)]),Ds=DD=>ek("stts",0,0,[Fk(DD.timeToSampleTable.length),DD.timeToSampleTable.map((DD=>[Fk(DD.sampleCount),Fk(DD.sampleDelta)]))]),Fs=DD=>{if(DD.samples.every((DD=>"key"===DD.type)))return null;const JD=[...DD.samples.entries()].filter((DD=>{let[,JD]=DD;return"key"===JD.type}));return ek("stss",0,0,[Fk(JD.length),JD.map((DD=>{let[JD]=DD;return Fk(JD+1)}))])},ks=DD=>ek("stsc",0,0,[Fk(DD.compactlyCodedChunkTable.length),DD.compactlyCodedChunkTable.map((DD=>[Fk(DD.firstChunk),Fk(DD.samplesPerChunk),Fk(1)]))]),ss=DD=>{if("audio"===DD.type&&DD.info.requiresPcmTransformation){const{sampleSize:JD}=ZF(DD.track.source._codec);return ek("stsz",0,0,[Fk(JD*DD.info.numberOfChannels),Fk(DD.samples.reduce(((JD,FD)=>JD+ws(FD.duration,DD.timescale)),0))])}return ek("stsz",0,0,[Fk(0),Fk(DD.samples.length),DD.samples.map((DD=>Fk(DD.size)))])},Us=DD=>DD.finalizedChunks.length>0&&vD(DD.finalizedChunks).offset>=2**32?ek("co64",0,0,[Fk(DD.finalizedChunks.length),DD.finalizedChunks.map((DD=>sk(DD.offset)))]):ek("stco",0,0,[Fk(DD.finalizedChunks.length),DD.finalizedChunks.map((DD=>Fk(DD.offset)))]),xs=DD=>ek("ctts",1,0,[Fk(DD.compositionTimeOffsetTable.length),DD.compositionTimeOffsetTable.map((DD=>[Fk(DD.sampleCount),kk(DD.sampleCompositionTimeOffset)]))]),ds=DD=>{let JD=1/0,FD=-1/0,kD=1/0,sD=-1/0;ND(DD.compositionTimeOffsetTable.length>0),ND(DD.samples.length>0);for(let xD=0;xD<DD.compositionTimeOffsetTable.length;xD++){const kD=DD.compositionTimeOffsetTable[xD];JD=Math.min(JD,kD.sampleCompositionTimeOffset),FD=Math.max(FD,kD.sampleCompositionTimeOffset)}for(let xD=0;xD<DD.samples.length;xD++){const JD=DD.samples[xD];kD=Math.min(kD,ws(JD.timestamp,DD.timescale)),sD=Math.max(sD,ws(JD.timestamp+JD.duration,DD.timescale))}const UD=Math.max(-JD,0);return sD>=2**31?null:ek("cslg",0,0,[kk(UD),kk(JD),kk(FD),kk(kD),kk(sD)])},us=DD=>tk("mvex",void 0,DD.map(ps)),ps=DD=>ek("trex",0,0,[Fk(DD.track.id),Fk(1),Fk(0),Fk(0),Fk(0)]),zs=(DD,JD)=>tk("moof",void 0,[ts(DD),...JD.map(ys)]),ts=DD=>ek("mfhd",0,0,[Fk(DD)]),es=DD=>{let JD=0,FD=0;const kD="delta"===DD.type;return FD|=+kD,JD|=kD?1:2,JD<<24|FD<<16},ys=DD=>tk("traf",void 0,[hs(DD),rs(DD),Gs(DD)]),hs=DD=>{ND(DD.currentChunk);let JD=0;JD|=8,JD|=16,JD|=32,JD|=131072;const FD=DD.currentChunk.samples[1]??DD.currentChunk.samples[0],kD={duration:FD.timescaleUnitsToNextSample,size:FD.size,flags:es(FD)};return ek("tfhd",0,131128,[Fk(DD.track.id),Fk(kD.duration),Fk(kD.size),Fk(kD.flags)])},rs=DD=>(ND(DD.currentChunk),ek("tfdt",1,0,[sk(ws(DD.currentChunk.startTimestamp,DD.timescale))])),Gs=DD=>{ND(DD.currentChunk);const JD=DD.currentChunk.samples.map((DD=>DD.timescaleUnitsToNextSample)),FD=DD.currentChunk.samples.map((DD=>DD.size)),kD=DD.currentChunk.samples.map(es),sD=DD.currentChunk.samples.map((JD=>ws(JD.timestamp-JD.decodeTimestamp,DD.timescale))),UD=new Set(JD),xD=new Set(FD),dD=new Set(kD),uD=new Set(sD),pD=2===dD.size&&kD[0]!==kD[1],zD=UD.size>1,jD=xD.size>1,tD=!pD&&dD.size>1,eD=uD.size>1||[...uD].some((DD=>0!==DD));let yD=0;return yD|=1,yD|=4*+pD,yD|=256*+zD,yD|=512*+jD,yD|=1024*+tD,yD|=2048*+eD,ek("trun",1,yD,[Fk(DD.currentChunk.samples.length),Fk(DD.currentChunk.offset-DD.currentChunk.moofOffset||0),pD?Fk(kD[0]):[],DD.currentChunk.samples.map(((DD,UD)=>[zD?Fk(JD[UD]):[],jD?Fk(FD[UD]):[],tD?Fk(kD[UD]):[],eD?kk(sD[UD]):[]]))])},Bs=DD=>ek("tfra",1,0,[Fk(DD.track.id),Fk(63),Fk(DD.finalizedChunks.length),DD.finalizedChunks.map((JD=>[sk(ws(JD.samples[0].timestamp,DD.timescale)),sk(JD.moofOffset),Fk(JD.trafIndex+1),Fk(1),Fk(1)]))]),Ls=()=>ek("mfro",0,0,[Fk(0)]),Ss=()=>tk("vtte"),fs=(DD,JD,FD,kD,sD)=>tk("vttc",void 0,[null!==sD?tk("vsid",[kk(sD)]):null,null!==FD?tk("iden",[...WD.encode(FD)]):null,null!==JD?tk("ctim",[...WD.encode(OF(JD))]):null,null!==kD?tk("sttg",[...WD.encode(kD)]):null,tk("payl",[...WD.encode(DD)])]),ns=DD=>tk("vtta",[...WD.encode(DD)]),qs=DD=>{const JD=[],FD=DD.format._options.metadataFormat??"auto",kD=DD.output._metadataTags;if("mdir"===FD||"auto"===FD&&!DD.isQuickTime){const DD=Vs(kD);DD&&JD.push(DD)}else if("mdta"===FD){const DD=bs(kD);DD&&JD.push(DD)}else("udta"===FD||"auto"===FD&&DD.isQuickTime)&&Is(JD,DD.output._metadataTags);return 0===JD.length?null:tk("udta",void 0,JD)},Is=(DD,JD)=>{for(const{key:FD,value:kD}of yJ(JD))switch(FD){case"title":DD.push(cs("\\xa9nam",kD));break;case"description":DD.push(cs("\\xa9des",kD));break;case"artist":DD.push(cs("\\xa9ART",kD));break;case"album":DD.push(cs("\\xa9alb",kD));break;case"albumArtist":DD.push(cs("albr",kD));break;case"genre":DD.push(cs("\\xa9gen",kD));break;case"date":DD.push(cs("\\xa9day",kD.toISOString().slice(0,10)));break;case"comment":DD.push(cs("\\xa9cmt",kD));break;case"lyrics":DD.push(cs("\\xa9lyr",kD));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:xJ(FD)}if(JD.raw)for(const FD in JD.raw){const kD=JD.raw[FD];null==kD||4!==FD.length||DD.some((DD=>DD.type===FD))||("string"===typeof kD?DD.push(cs(FD,kD)):kD instanceof Uint8Array&&DD.push(tk(FD,Array.from(kD))))}},cs=(DD,JD)=>{const FD=WD.encode(JD);return tk(DD,[AF(FD.length),AF(Ns("und")),Array.from(FD)])},Cs={"image/jpeg":13,"image/png":14,"image/bmp":27},Zs=(DD,JD)=>{const FD=[];for(const{key:kD,value:sD}of yJ(DD))switch(kD){case"title":FD.push({key:JD?"title":"\\xa9nam",value:Ts(sD)});break;case"description":FD.push({key:JD?"description":"\\xa9des",value:Ts(sD)});break;case"artist":FD.push({key:JD?"artist":"\\xa9ART",value:Ts(sD)});break;case"album":FD.push({key:JD?"album":"\\xa9alb",value:Ts(sD)});break;case"albumArtist":FD.push({key:JD?"album_artist":"aART",value:Ts(sD)});break;case"comment":FD.push({key:JD?"comment":"\\xa9cmt",value:Ts(sD)});break;case"genre":FD.push({key:JD?"genre":"\\xa9gen",value:Ts(sD)});break;case"beatsPerMinute":JD||FD.push({key:"tmpo",value:tk("data",[Fk(21),Fk(0),AF(sD)])});break;case"lyrics":FD.push({key:JD?"lyrics":"\\xa9lyr",value:Ts(sD)});break;case"date":FD.push({key:JD?"date":"\\xa9day",value:Ts(sD.toISOString().slice(0,10))});break;case"images":for(const DD of sD)"coverFront"===DD.kind&&FD.push({key:"covr",value:tk("data",[Fk(Cs[DD.mimeType]??0),Fk(0),Array.from(DD.data)])});break;case"trackNumber":if(JD){const JD=void 0!==DD.tracksTotal?`${sD}/${DD.tracksTotal}`:sD.toString();FD.push({key:"track",value:Ts(JD)})}else FD.push({key:"trkn",value:tk("data",[Fk(0),Fk(0),AF(0),AF(sD),AF(DD.tracksTotal??0),AF(0)])});break;case"discNumber":JD||FD.push({key:"disc",value:tk("data",[Fk(0),Fk(0),AF(0),AF(sD),AF(DD.discsTotal??0),AF(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:xJ(kD)}if(DD.raw)for(const kD in DD.raw){const sD=DD.raw[kD];null==sD||!JD&&4!==kD.length||FD.some((DD=>DD.key===kD))||("string"===typeof sD?FD.push({key:kD,value:Ts(sD)}):sD instanceof Uint8Array?FD.push({key:kD,value:tk("data",[Fk(0),Fk(0),Array.from(sD)])}):sD instanceof SJ&&FD.push({key:kD,value:tk("data",[Fk(Cs[sD.mimeType]??0),Fk(0),Array.from(sD.data)])}))}return FD},Vs=DD=>{const JD=Zs(DD,!1);return 0===JD.length?null:ek("meta",0,0,void 0,[Ck(!1,"mdir","","appl"),tk("ilst",void 0,JD.map((DD=>tk(DD.key,void 0,[DD.value]))))])},bs=DD=>{const JD=Zs(DD,!0);return 0===JD.length?null:tk("meta",void 0,[Ck(!1,"mdta",""),ek("keys",0,0,[Fk(JD.length)],JD.map((DD=>tk("mdta",[...WD.encode(DD.key)])))),tk("ilst",void 0,JD.map(((DD,JD)=>{const FD=String.fromCharCode(...Fk(JD+1));return tk(FD,void 0,[DD.value])})))])},Ts=DD=>tk("data",[Fk(1),Fk(0),...WD.encode(DD)]),is=(DD,JD)=>{switch(DD){case"avc":return JD.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return JD}},ms={avc:DD=>DD.info.decoderConfig&&tk("avcC",[...QD(DD.info.decoderConfig.description)]),hevc:DD=>DD.info.decoderConfig&&tk("hvcC",[...QD(DD.info.decoderConfig.description)]),vp8:ak,vp9:ak,av1:DD=>tk("av1C",cF(DD.info.decoderConfig.codec)),prores:null},Ks=(DD,JD,FD)=>{switch(DD){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return JD}if(FD)switch(DD){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(DD){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Es=(DD,JD)=>{switch(DD){case"aac":case"mp3":case"vorbis":return Hk;case"opus":return lk;case"flac":return Ok;case"ac3":return Xk;case"eac3":return wk;case"dts":return Wk}if(JD)switch(DD){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return gk}else switch(DD){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Qk}return null},Ys={webvtt:"wvtt"},Ms={webvtt:DD=>tk("vttC",[...WD.encode(DD.info.config.description)])},Ns=DD=>{ND(3===DD.length);let JD=0;for(let FD=0;FD<3;FD++)JD<<=5,JD+=DD.charCodeAt(FD)-96;return JD};class as{constructor(DD,JD){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,DD._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=DD,DD._setMonotonicity(JD),DD._writerAcquired=!0}start(){ND(!this.started),this.target._start(),this.started=!0}write(DD){ND(this.started&&!this.finalized),this.maybeTrackWrites(DD),this.target._write(DD,this.pos),this.pos+=DD.byteLength}seek(DD){this.pos=DD}getPos(){return this.pos}async flush(){return ND(this.started&&!this.finalized),this.target._flush()}async finalize(){ND(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(DD){if(!this.trackedWrites)return;let JD=this.getPos();if(JD<this.trackedStart){if(JD+DD.byteLength<=this.trackedStart)return;DD=DD.subarray(this.trackedStart-JD),JD=0}const FD=JD+DD.byteLength-this.trackedStart;let kD=this.trackedWrites.byteLength;for(;kD<FD;)kD*=2;if(kD!==this.trackedWrites.byteLength){const DD=new Uint8Array(kD);DD.set(this.trackedWrites,0),this.trackedWrites=DD}this.trackedWrites.set(DD,JD-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,JD+DD.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const DD={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,DD}}FD(6);class Rs extends BJ{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(DD){!1!==this._monotonicity&&(this._monotonicity=DD)}_dispatchWrite(DD,JD){this.onwrite?.(DD,JD),this._emit("write",{start:DD,end:JD})}slice(DD){if(!Number.isInteger(DD)||DD<0)throw new TypeError("offset must be a non-negative integer.");return new Ps(this,DD)}}const Hs=65536,os=2**32;class gs extends Rs{constructor(){let DD=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!DD||"object"!==typeof DD)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==DD.onFinalize&&"function"!==typeof DD.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=DD,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Hs,{maxByteLength:os})}catch{this._buffer=new ArrayBuffer(Hs),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Hs);this._bytes=new Uint8Array(this._buffer)}_ensureSize(DD){let JD=this._buffer.byteLength;for(;JD<DD;)JD*=2;if(JD!==this._buffer.byteLength){if(JD>os)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(JD);else{const DD=new ArrayBuffer(JD),FD=new Uint8Array(DD);FD.set(this._bytes,0),this._buffer=DD,this._bytes=FD}}}_start(){}_write(DD,JD){this._ensureSize(JD+DD.byteLength),this._bytes.set(DD,JD),this._maxPos=Math.max(this._maxPos,JD+DD.byteLength),this._dispatchWrite(JD,JD+DD.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(DD,JD){return this._bytes.slice(DD,JD)}}class vs extends Rs{_start(){}_write(DD,JD){this._dispatchWrite(JD,JD+DD.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Ps extends Rs{constructor(DD,JD){super(),this._baseTarget=DD,this._offset=JD}_start(){}_write(DD,JD){this._baseTarget._write(DD,this._offset+JD),this._dispatchWrite(JD,JD+DD.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(DD){super._setMonotonicity(DD),this._baseTarget._setMonotonicity(DD)}}class ls{constructor(DD,JD){if(this.rootPath=DD,this.getTarget=JD,"string"!==typeof DD)throw new TypeError("rootPath must be a string.");if("function"!==typeof JD)throw new TypeError("getTarget must be a function.")}}const Os=DD=>{const JD=DD.filePos,FD=oF(DD,9),kD=new nJ(FD);if(4095!==kD.readBits(12))return null;kD.skipBits(1);if(0!==kD.readBits(2))return null;const sD=kD.readBits(1),UD=kD.readBits(2)+1,xD=kD.readBits(4);if(15===xD)return null;kD.skipBits(1);const dD=kD.readBits(3);if(0===dD)throw new Error("ADTS frames with channel configuration 0 are not supported.");kD.skipBits(1),kD.skipBits(1),kD.skipBits(1),kD.skipBits(1);const uD=kD.readBits(13);kD.skipBits(11);const pD=kD.readBits(2)+1;if(1!==pD)throw new Error("ADTS frames with more than one AAC frame are not supported.");let zD=null;return 1===sD?DD.filePos-=2:zD=kD.readBits(16),{objectType:UD,samplingFrequencyIndex:xD,channelConfiguration:dD,frameLength:uD,numberOfAacFrames:pD,crcCheck:zD,startPos:JD}},Qs=57600,Xs=DD=>{const JD={},FD=DD.track;return void 0!==FD.metadata.name&&(JD.name=FD.metadata.name),JD},ws=function(DD,JD){const FD=DD*JD;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(FD):FD},Ws=DD=>{if(0===DD.samples.length)return 0;let JD=1/0,FD=-1/0;for(let kD=0;kD<DD.samples.length;kD++){const sD=DD.samples[kD];sD.timestamp<JD&&(JD=sD.timestamp),sD.timestamp+sD.duration>FD&&(FD=sD.timestamp+sD.duration)}return JD===1/0?0:FD-JD};class As extends PF{constructor(DD,JD){super(DD),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new gs,this.auxWriter=new as(this.auxTarget,!1),this.auxBoxWriter=new QF(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=UJ(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=JD,this.formatOptions={...JD._options},this.isQuickTime=JD instanceof nU,this.isCmaf=JD instanceof fU,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(JD instanceof fU?1/0:1),this.auxWriter.start()}async start(){const DD=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((DD=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:DD instanceof gs)),this.boxWriter=new QF(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof gs&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const DD=await this.output._getInitTarget(),JD=new as(DD,!0);JD.start(),this.initWriter=JD,this.initBoxWriter=new QF(JD)}const JD=this.output.tracks.some((DD=>DD.isVideoTrack()&&"avc"===DD.source._codec));{const DD=this.initBoxWriter??this.boxWriter;if(ND(DD),this.formatOptions.onFtyp&&DD.writer.startTrackingWrites(),DD.writeBox((DD=>{const JD=512;return DD.isQuickTime?tk("ftyp",[zk("qt  "),Fk(JD),zk("qt  ")]):DD.fragmented?DD.cmaf?tk("ftyp",[zk("iso5"),Fk(JD),zk("iso5"),zk("iso6"),zk("mp41"),zk("cmfc"),zk("dash")]):tk("ftyp",[zk("iso5"),Fk(JD),zk("iso5"),zk("iso6"),zk("mp41")]):tk("ftyp",[zk("isom"),Fk(JD),zk("isom"),DD.holdsAvc?zk("avc1"):[],zk("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:JD,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:JD,start:FD}=DD.writer.stopTrackingWrites();this.formatOptions.onFtyp(JD,FD)}this.ftypSize=DD.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const FD of this.output.tracks)if(void 0===FD.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(ND(this.writer),ND(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=rk(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const FD of this.output.tracks)FD.isVideoTrack()&&FD.metadata.decoderConfig?this.getVideoTrackData(FD,FD.metadata.primingPacket??null,{decoderConfig:FD.metadata.decoderConfig}):FD.isAudioTrack()&&FD.metadata.decoderConfig&&this.getAudioTrackData(FD,FD.metadata.primingPacket??null,{decoderConfig:FD.metadata.decoderConfig});DD()}allTracksAreKnown(){for(const DD of this.output.tracks)if(!DD.source._closed&&!this.trackDatas.some((JD=>JD.track===DD)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const DD=this.trackDatas.map((DD=>{if("video"===DD.type)return DD.info.decoderConfig.codec;if("audio"===DD.type)return DD.info.decoderConfig.codec;return{webvtt:"wvtt"}[DD.track.source._codec]}));return(DD=>{let JD=(DD.hasVideo?"video/":DD.hasAudio?"audio/":"application/")+(DD.isQuickTime?"quicktime":"mp4");DD.codecStrings.length>0&&(JD+=`; codecs="${[...new Set(DD.codecStrings)].join(", ")}"`);return JD})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((DD=>"video"===DD.type)),hasAudio:this.trackDatas.some((DD=>"audio"===DD.type)),codecStrings:DD})}getVideoTrackData(DD,JD,FD){const kD=this.trackDatas.find((JD=>JD.track===DD));if(kD)return kD;EF(FD,DD.source._codec),ND(FD),ND(FD.decoderConfig);const sD={...FD.decoderConfig};ND(void 0!==sD.codedWidth),ND(void 0!==sD.codedHeight);let UD=!1;if("avc"!==DD.source._codec||sD.description){if("hevc"===DD.source._codec&&!sD.description){if(!JD)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const DD=lJ(JD.data);if(!DD)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");sD.description=(DD=>{const JD=[];JD.push(DD.configurationVersion),JD.push((3&DD.generalProfileSpace)<<6|(1&DD.generalTierFlag)<<5|31&DD.generalProfileIdc),JD.push(DD.generalProfileCompatibilityFlags>>>24&255),JD.push(DD.generalProfileCompatibilityFlags>>>16&255),JD.push(DD.generalProfileCompatibilityFlags>>>8&255),JD.push(255&DD.generalProfileCompatibilityFlags),JD.push(...DD.generalConstraintIndicatorFlags),JD.push(255&DD.generalLevelIdc),JD.push(240|DD.minSpatialSegmentationIdc>>8&15),JD.push(255&DD.minSpatialSegmentationIdc),JD.push(252|3&DD.parallelismType),JD.push(252|3&DD.chromaFormatIdc),JD.push(248|7&DD.bitDepthLumaMinus8),JD.push(248|7&DD.bitDepthChromaMinus8),JD.push(DD.avgFrameRate>>8&255),JD.push(255&DD.avgFrameRate),JD.push((3&DD.constantFrameRate)<<6|(7&DD.numTemporalLayers)<<3|(1&DD.temporalIdNested)<<2|3&DD.lengthSizeMinusOne),JD.push(255&DD.arrays.length);for(const FD of DD.arrays){JD.push((1&FD.arrayCompleteness)<<7|63&FD.nalUnitType),JD.push(FD.nalUnits.length>>8&255),JD.push(255&FD.nalUnits.length);for(const DD of FD.nalUnits){JD.push(DD.length>>8&255),JD.push(255&DD.length);for(let FD=0;FD<DD.length;FD++)JD.push(DD[FD])}}return new Uint8Array(JD)})(DD),UD=!0}}else{if(!JD)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const DD=HJ(JD.data);if(!DD)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");sD.description=(DD=>{const JD=[];JD.push(DD.configurationVersion),JD.push(DD.avcProfileIndication),JD.push(DD.profileCompatibility),JD.push(DD.avcLevelIndication),JD.push(252|3&DD.lengthSizeMinusOne),JD.push(224|31&DD.sequenceParameterSets.length);for(const FD of DD.sequenceParameterSets){const DD=FD.byteLength;JD.push(DD>>8),JD.push(255&DD);for(let kD=0;kD<DD;kD++)JD.push(FD[kD])}JD.push(DD.pictureParameterSets.length);for(const FD of DD.pictureParameterSets){const DD=FD.byteLength;JD.push(DD>>8),JD.push(255&DD);for(let kD=0;kD<DD;kD++)JD.push(FD[kD])}if((100===DD.avcProfileIndication||110===DD.avcProfileIndication||122===DD.avcProfileIndication||144===DD.avcProfileIndication)&&null!==DD.chromaFormat){ND(null!==DD.bitDepthLumaMinus8),ND(null!==DD.bitDepthChromaMinus8),ND(null!==DD.sequenceParameterSetExt),JD.push(252|3&DD.chromaFormat),JD.push(248|7&DD.bitDepthLumaMinus8),JD.push(248|7&DD.bitDepthChromaMinus8),JD.push(DD.sequenceParameterSetExt.length);for(const FD of DD.sequenceParameterSetExt){const DD=FD.byteLength;JD.push(DD>>8),JD.push(255&DD);for(let kD=0;kD<DD;kD++)JD.push(FD[kD])}}return new Uint8Array(JD)})(DD),UD=!0}const xD=((DD,JD)=>{const FD=DD<0?-1:1;let kD=0,sD=1,UD=1,xD=0,dD=DD=Math.abs(DD);for(;;){const DD=Math.floor(dD),uD=DD*UD+kD,pD=DD*xD+sD;if(pD>JD)return{num:FD*UD,den:xD};if(kD=UD,sD=xD,UD=uD,xD=pD,dD=1/(dD-DD),!isFinite(dD))break}return{num:FD*UD,den:xD}})(1/(DD.metadata.frameRate??Qs),1e6).den,dD=sD.displayAspectWidth,uD=sD.displayAspectHeight,pD=void 0===dD||void 0===uD?{num:1,den:1}:rJ({num:dD*sD.codedHeight,den:uD*sD.codedWidth}),zD="ap4h"===sD.codec||"ap4x"===sD.codec,jD={muxer:this,track:DD,type:"video",info:{width:sD.codedWidth,height:sD.codedHeight,pixelAspectRatio:pD,decoderConfig:sD,requiresAnnexBTransformation:UD,hasAlphaChannel:zD},timescale:xD,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:DD.source._nominalBitrate??DD.metadata.averageBitrate??0,maxBitrate:DD.source._nominalBitrate??DD.metadata.bitrate??0};return this.trackDatas.push(jD),this.trackDatas.sort(((DD,JD)=>DD.track.id-JD.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),jD}getAudioTrackData(DD,JD,FD){const kD=this.trackDatas.find((JD=>JD.track===DD));if(kD)return kD;MF(FD,DD.source._codec),ND(FD),ND(FD.decoderConfig);const sD={...FD.decoderConfig};let UD=!1;if("aac"===DD.source._codec&&!sD.description){if(!JD)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const DD=Os(RF.tempFromBytes(JD.data));if(!DD)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const FD=qJ[DD.samplingFrequencyIndex],kD=IJ[DD.channelConfiguration];if(void 0===FD||void 0===kD)throw new Error("Invalid ADTS frame header.");sD.description=cJ({objectType:DD.objectType,outputSampleRate:FD,outputNumberOfChannels:kD}),UD=!0}if(!JD){if("ac3"===DD.source._codec||"eac3"===DD.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===DD.source._codec)throw new Error("DTS requires a priming packet.")}const xD={muxer:this,track:DD,type:"audio",info:{numberOfChannels:FD.decoderConfig.numberOfChannels,sampleRate:FD.decoderConfig.sampleRate,decoderConfig:sD,requiresPcmTransformation:!this.isFragmented&&BF.includes(DD.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:UD,primingPacket:JD},timescale:sD.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:DD.source._nominalBitrate??DD.metadata.averageBitrate??0,maxBitrate:DD.source._nominalBitrate??DD.metadata.bitrate??0};return this.trackDatas.push(xD),this.trackDatas.sort(((DD,JD)=>DD.track.id-JD.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),xD}getSubtitleTrackData(DD,JD){const FD=this.trackDatas.find((JD=>JD.track===DD));if(FD)return FD;NF(JD),ND(JD),ND(JD.config);const kD={muxer:this,track:DD,type:"subtitle",info:{config:JD.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:DD.source._nominalBitrate??DD.metadata.averageBitrate??0,maxBitrate:DD.source._nominalBitrate??DD.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(kD),this.trackDatas.sort(((DD,JD)=>DD.track.id-JD.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),kD}async addEncodedVideoPacket(DD,JD,FD){const kD=await this.mutex.acquire();try{const kD=this.getVideoTrackData(DD,JD,FD);let sD=JD.data;if(kD.info.requiresAnnexBTransformation){const DD=[...MJ(sD)].map((DD=>sD.subarray(DD.offset,DD.offset+DD.length)));if(0===DD.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");sD=RJ(DD,4)}this.validateTimestamp(kD.track,JD.timestamp,"key"===JD.type);const UD=this.createSampleForTrack(kD,sD,JD.timestamp,JD.duration,JD.type);await this.registerSample(kD,UD)}finally{kD()}}async addEncodedAudioPacket(DD,JD,FD){const kD=await this.mutex.acquire();try{const kD=this.getAudioTrackData(DD,JD,FD);let sD=JD.data;if(kD.info.requiresAdtsStripping){const DD=Os(RF.tempFromBytes(sD));if(!DD)throw new Error("Expected ADTS frame, didn\'t get one.");const JD=null===DD.crcCheck?7:9;sD=sD.subarray(JD)}this.validateTimestamp(kD.track,JD.timestamp,"key"===JD.type);let UD=JD.timestamp,xD=JD.duration;if(kD.info.requiresPcmTransformation){const DD=ZF(kD.info.decoderConfig.codec).sampleSize*kD.info.numberOfChannels;if(xD=sD.byteLength/DD/kD.info.sampleRate,null!==kD.info.expectedNextPcmPacketTimestamp){const DD=UD-kD.info.expectedNextPcmPacketTimestamp;if(DD<.01)UD=kD.info.expectedNextPcmPacketTimestamp;else{const JD=await this.padWithSilence(kD,kD.info.expectedNextPcmPacketTimestamp,DD);UD=kD.info.expectedNextPcmPacketTimestamp+JD}}kD.info.expectedNextPcmPacketTimestamp=UD+xD}const dD=this.createSampleForTrack(kD,sD,UD,xD,JD.type);await this.registerSample(kD,dD)}finally{kD()}}async padWithSilence(DD,JD,FD){const kD=ws(FD,DD.timescale);if(FD=kD/DD.timescale,kD>0){const{sampleSize:sD,silentValue:UD}=ZF(DD.info.decoderConfig.codec),xD=kD*DD.info.numberOfChannels,dD=new Uint8Array(sD*xD).fill(UD),uD=this.createSampleForTrack(DD,new Uint8Array(dD.buffer),JD,FD,"key");await this.registerSample(DD,uD)}return FD}async addSubtitleCue(DD,JD,FD){const kD=await this.mutex.acquire();try{const kD=this.getSubtitleTrackData(DD,FD);this.validateTimestamp(kD.track,JD.timestamp,!0),"webvtt"===DD.source._codec&&(kD.cueQueue.push(JD),await this.processWebVTTCues(kD,JD.timestamp))}finally{kD()}}async processWebVTTCues(DD,JD){for(;DD.cueQueue.length>0;){DD.lastCueEndTimestamp??=Math.min(0,DD.cueQueue[0].timestamp);const FD=new Set([]);for(const uD of DD.cueQueue)ND(uD.timestamp<=JD),ND(DD.lastCueEndTimestamp<=uD.timestamp+uD.duration),FD.add(Math.max(uD.timestamp,DD.lastCueEndTimestamp)),FD.add(uD.timestamp+uD.duration);const kD=[...FD].sort(((DD,JD)=>DD-JD)),sD=kD[0],UD=kD[1]??sD;if(JD<UD)break;if(DD.lastCueEndTimestamp<sD){this.auxWriter.seek(0);const JD=Ss();this.auxBoxWriter.writeBox(JD);const FD=this.auxTarget._getSlice(0,this.auxWriter.getPos()),kD=this.createSampleForTrack(DD,FD,DD.lastCueEndTimestamp,sD-DD.lastCueEndTimestamp,"key");await this.registerSample(DD,kD),DD.lastCueEndTimestamp=sD}this.auxWriter.seek(0);for(let JD=0;JD<DD.cueQueue.length;JD++){const FD=DD.cueQueue[JD];if(FD.timestamp>=UD)break;lF.lastIndex=0;const kD=lF.test(FD.text),xD=FD.timestamp+FD.duration;let dD=DD.cueToSourceId.get(FD);if(void 0===dD&&UD<xD&&(dD=DD.nextSourceId++,DD.cueToSourceId.set(FD,dD)),FD.notes){const DD=ns(FD.notes);this.auxBoxWriter.writeBox(DD)}const uD=fs(FD.text,kD?sD:null,FD.identifier??null,FD.settings??null,dD??null);this.auxBoxWriter.writeBox(uD),xD===UD&&DD.cueQueue.splice(JD--,1)}const xD=this.auxTarget._getSlice(0,this.auxWriter.getPos()),dD=this.createSampleForTrack(DD,xD,sD,UD-sD,"key");await this.registerSample(DD,dD),DD.lastCueEndTimestamp=UD}}createSampleForTrack(DD,JD,FD,kD,sD){return{timestamp:FD,decodeTimestamp:FD,duration:kD,data:JD,size:JD.byteLength,type:sD,timescaleUnitsToNextSample:ws(kD,DD.timescale)}}processTimestamps(DD,JD){if(0===DD.timestampProcessingQueue.length)return;if("audio"===DD.type&&DD.info.requiresPcmTransformation){ND(!this.isFragmented),DD.startTimestampOffset??=DD.timestampProcessingQueue[0].timestamp;let JD=0;for(let FD=0;FD<DD.timestampProcessingQueue.length;FD++){const kD=DD.timestampProcessingQueue[FD];JD+=ws(kD.duration,DD.timescale)}if(0===DD.timeToSampleTable.length)DD.timeToSampleTable.push({sampleCount:JD,sampleDelta:1});else{vD(DD.timeToSampleTable).sampleCount+=JD}return void(DD.timestampProcessingQueue.length=0)}const FD=DD.timestampProcessingQueue.map((DD=>DD.timestamp)).sort(((DD,JD)=>DD-JD));this.isFragmented?DD.startTimestampOffset??=Math.min(FD[0],0):DD.startTimestampOffset??=FD[0];for(let kD=0;kD<DD.timestampProcessingQueue.length;kD++){const JD=DD.timestampProcessingQueue[kD];JD.decodeTimestamp=FD[kD];const sD=ws(JD.timestamp-JD.decodeTimestamp,DD.timescale),UD=ws(JD.duration,DD.timescale);if(null!==DD.lastTimescaleUnits){ND(DD.lastSample);const FD=ws(JD.decodeTimestamp,DD.timescale,!1),kD=Math.round(FD-DD.lastTimescaleUnits);if(ND(kD>=0),DD.lastTimescaleUnits+=kD,DD.lastSample.timescaleUnitsToNextSample=kD,!this.isFragmented){let JD=vD(DD.timeToSampleTable);if(ND(JD),1===JD.sampleCount){JD.sampleDelta=kD;const FD=DD.timeToSampleTable[DD.timeToSampleTable.length-2];FD&&FD.sampleDelta===kD&&(FD.sampleCount++,DD.timeToSampleTable.pop(),JD=FD)}else JD.sampleDelta!==kD&&(JD.sampleCount--,DD.timeToSampleTable.push(JD={sampleCount:1,sampleDelta:kD}));JD.sampleDelta===UD?JD.sampleCount++:DD.timeToSampleTable.push({sampleCount:1,sampleDelta:UD});const FD=vD(DD.compositionTimeOffsetTable);ND(FD),FD.sampleCompositionTimeOffset===sD?FD.sampleCount++:DD.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:sD})}}else DD.lastTimescaleUnits=ws(JD.decodeTimestamp,DD.timescale,!1),this.isFragmented||(DD.timeToSampleTable.push({sampleCount:1,sampleDelta:UD}),DD.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:sD}));DD.lastSample=JD}if(DD.timestampProcessingQueue.length=0,ND(DD.lastSample),ND(null!==DD.lastTimescaleUnits),void 0!==JD&&0===DD.lastSample.timescaleUnitsToNextSample){ND("key"===JD.type);const FD=ws(JD.timestamp,DD.timescale,!1),kD=Math.round(FD-DD.lastTimescaleUnits);DD.lastSample.timescaleUnitsToNextSample=kD}}async registerSample(DD,JD){"key"===JD.type&&this.processTimestamps(DD,JD),DD.timestampProcessingQueue.push(JD),this.isFragmented?(DD.sampleQueue.push(JD),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(DD,JD):await this.addSampleToTrack(DD,JD)}async addSampleToTrack(DD,JD){if(!this.isFragmented&&(DD.samples.push(JD),"reserve"===this.fastStart)){const JD=DD.track.metadata.maximumPacketCount;if(ND(void 0!==JD),DD.samples.length>JD)throw new Error(`Track #${DD.track.id} has already reached the maximum packet count (${JD}). Either add less packets or increase the maximum packet count.`)}let FD=!1;if(DD.currentChunk){DD.currentChunk.startTimestamp=Math.min(DD.currentChunk.startTimestamp,JD.timestamp);const kD=JD.timestamp-DD.currentChunk.startTimestamp;if(this.isFragmented){const sD=this.trackDatas.every((FD=>{if(DD===FD)return"key"===JD.type;const kD=FD.sampleQueue[0];return kD?"key"===kD.type:FD.closed}));kD>=this.minimumFragmentDuration&&sD&&JD.timestamp>this.maxWrittenTimestamp&&(FD=!0,await this.finalizeFragment())}else FD=kD>=.5}else FD=!0;FD&&(DD.currentChunk&&await this.finalizeCurrentChunk(DD),DD.currentChunk={startTimestamp:JD.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),ND(DD.currentChunk),DD.currentChunk.samples.push(JD),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,JD.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,JD.timestamp+JD.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,JD.timestamp))}async finalizeCurrentChunk(DD){if(ND(!this.isFragmented),ND(this.writer),!DD.currentChunk)return;DD.finalizedChunks.push(DD.currentChunk),this.finalizedChunks.push(DD.currentChunk);let JD=DD.currentChunk.samples.length;if("audio"===DD.type&&DD.info.requiresPcmTransformation&&(JD=DD.currentChunk.samples.reduce(((JD,FD)=>JD+ws(FD.duration,DD.timescale)),0)),0!==DD.compactlyCodedChunkTable.length&&vD(DD.compactlyCodedChunkTable).samplesPerChunk===JD||DD.compactlyCodedChunkTable.push({firstChunk:DD.finalizedChunks.length,samplesPerChunk:JD}),"in-memory"!==this.fastStart){DD.currentChunk.offset=this.writer.getPos();for(const JD of DD.currentChunk.samples)ND(JD.data),this.writer.write(JD.data),JD.data=null;await this.writer.flush()}else DD.currentChunk.offset=0}async interleaveSamples(){let DD=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(ND(this.isFragmented),DD||this.allTracksAreKnown())DD:for(;;){let JD=null,FD=1/0;for(const sD of this.trackDatas){if(!DD&&0===sD.sampleQueue.length&&!sD.closed)break DD;sD.sampleQueue.length>0&&sD.sampleQueue[0].timestamp<FD&&(JD=sD,FD=sD.sampleQueue[0].timestamp)}if(!JD)break;const kD=JD.sampleQueue.shift();await this.addSampleToTrack(JD,kD)}}async finalizeFragment(){let DD=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(ND(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const DD=this.initBoxWriter??this.boxWriter;ND(DD),this.formatOptions.onMoov&&DD.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const JD=Gk(this);if(DD.writeBox(JD),this.formatOptions.onMoov){const{data:JD,start:FD}=DD.writer.stopTrackingWrites();this.formatOptions.onMoov(JD,FD)}if(this.isCmaf){ND(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new QF(this.writer);const DD=this.boxWriter.measureBox(yk()),JD=this.boxWriter.measureBox(hk(this,0));this.segmentHeaderSize=DD+JD,this.writer.seek(this.segmentHeaderSize)}}ND(this.writer),ND(this.boxWriter);const JD=this.trackDatas.filter((DD=>DD.currentChunk));if(0===JD.length)return void(DD&&await this.writer.flush());const FD=this.nextFragmentNumber++,kD=zs(FD,JD),sD=this.writer.getPos(),UD=sD+this.boxWriter.measureBox(kD);let xD=UD+8,dD=1/0;for(let tD=0;tD<JD.length;tD++){const DD=JD[tD];ND(DD.currentChunk),ND(null!==DD.startTimestampOffset),DD.currentChunk.offset=xD,DD.currentChunk.moofOffset=sD,DD.currentChunk.trafIndex=tD,DD.currentChunk.startTimestamp-=DD.startTimestampOffset;for(const JD of DD.currentChunk.samples)xD+=JD.size,JD.timestamp-=DD.startTimestampOffset,JD.decodeTimestamp-=DD.startTimestampOffset;dD=Math.min(dD,DD.currentChunk.startTimestamp)}const uD=xD-UD,pD=uD>=2**32;if(pD)for(const tD of JD)tD.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const zD=zs(FD,JD);if(this.boxWriter.writeBox(zD),this.formatOptions.onMoof){const{data:DD,start:JD}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(DD,JD,dD)}ND(this.writer.getPos()===UD),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const jD=rk(pD);jD.size=uD,this.boxWriter.writeBox(jD),this.writer.seek(UD+(pD?16:8));for(const tD of JD)for(const DD of tD.currentChunk.samples)this.writer.write(DD.data),DD.data=null;if(this.formatOptions.onMdat){const{data:DD,start:JD}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(DD,JD)}for(const tD of JD)tD.finalizedChunks.push(tD.currentChunk),this.finalizedChunks.push(tD.currentChunk),tD.currentChunk=null;DD&&await this.writer.flush()}async registerSampleFastStartReserve(DD,JD){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(DD,JD)):DD.sampleQueue.push(JD)}async createFastStartReserveMdat(){ND(this.writer),ND(this.boxWriter),this.ensureOneEnabledTrack();const DD=Gk(this),JD=this.boxWriter.measureBox(DD)+this.computeSampleTableSizeUpperBound()+4096;ND(null!==this.ftypSize),this.writer.seek(this.ftypSize+JD),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=rk(!0),this.boxWriter.writeBox(this.mdat);for(const FD of this.trackDatas){for(const DD of FD.sampleQueue)await this.addSampleToTrack(FD,DD);FD.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){ND("reserve"===this.fastStart);let DD=0;for(const JD of this.trackDatas){const FD=JD.track.metadata.maximumPacketCount;ND(void 0!==FD),DD+=8*Math.ceil(2/3*FD),DD+=4*FD,DD+=8*Math.ceil(2/3*FD),DD+=12*Math.ceil(2/3*FD),DD+=4*FD,DD+=8*FD}return DD}async onTrackClose(DD){const JD=await this.mutex.acquire(),FD=this.trackDatas.find((JD=>JD.track===DD));FD&&(FD.closed=!0,"subtitle"===FD.type&&"webvtt"===DD.source._codec&&await this.processWebVTTCues(FD,1/0),this.processTimestamps(FD)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),JD()}ensureOneEnabledTrack(){for(const DD of["video","audio","subtitle"]){const JD=this.trackDatas.filter((JD=>JD.type===DD));if(0===JD.length)continue;if(!JD.some((DD=>!1!==DD.track.metadata.disposition?.default))){const DD=JD[0];DD.track.metadata.disposition={...DD.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){ND(this.isFragmented);const DD=await this.mutex.acquire();try{for(const DD of this.trackDatas)"subtitle"===DD.type&&"webvtt"===DD.track.source._codec&&await this.processWebVTTCues(DD,1/0),this.processTimestamps(DD);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{DD()}}async finalize(){const DD=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const FD of this.trackDatas)FD.closed=!0,"subtitle"===FD.type&&"webvtt"===FD.track.source._codec&&await this.processWebVTTCues(FD,1/0),this.processTimestamps(FD);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const FD of this.trackDatas){await this.finalizeCurrentChunk(FD);const DD=Ws(FD);if(DD>0){let JD=0;for(const DD of FD.samples)JD+=DD.size;FD.avgBitrate=Math.round(8*JD/DD)}else FD.avgBitrate=0;let JD=0,kD=0,sD=0;for(let UD=0;UD<FD.samples.length;UD++){const DD=FD.samples[UD];for(kD+=DD.size;DD.decodeTimestamp-FD.samples[JD].decodeTimestamp>=1;)kD-=FD.samples[JD].size,JD++;sD=Math.max(sD,kD)}if(FD.maxBitrate=8*sD,null!==FD.startTimestampOffset)for(let UD=0;UD<FD.samples.length;UD++){const DD=FD.samples[UD];DD.timestamp-=FD.startTimestampOffset,DD.decodeTimestamp-=FD.startTimestampOffset}}if(ND(this.writer),ND(this.boxWriter),"in-memory"===this.fastStart){let DD;this.mdat=rk(!1);for(let FD=0;FD<2;FD++){const JD=Gk(this),FD=this.boxWriter.measureBox(JD);DD=this.boxWriter.measureBox(this.mdat);let kD=this.writer.getPos()+FD+DD;for(const sD of this.finalizedChunks){sD.offset=kD;for(const{data:JD}of sD.samples)ND(JD),kD+=JD.byteLength,DD+=JD.byteLength}if(kD<2**32)break;DD>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const JD=Gk(this);if(this.boxWriter.writeBox(JD),this.formatOptions.onMoov){const{data:DD,start:JD}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(DD,JD)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=DD,this.boxWriter.writeBox(this.mdat);for(const FD of this.finalizedChunks)for(const DD of FD.samples)ND(DD.data),this.writer.write(DD.data),DD.data=null;if(this.formatOptions.onMdat){const{data:DD,start:JD}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(DD,JD)}}else if(this.isFragmented)if(this.isCmaf){const DD=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(yk()),this.boxWriter.writeBox(hk(this,DD))}else{const DD=this.writer.getPos(),FD=(JD=this.trackDatas,tk("mfra",void 0,[...JD.map(Bs),Ls()]));this.boxWriter.writeBox(FD);const kD=this.writer.getPos()-DD;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(kD)}else{ND(this.mdat);const DD=this.boxWriter.offsets.get(this.mdat);ND(void 0!==DD);const JD=this.writer.getPos()-DD;if(this.mdat.size=JD,this.mdat.largeSize=JD>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:DD,start:JD}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(DD,JD)}const FD=Gk(this);if("reserve"===this.fastStart){ND(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(FD);const DD=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:DD})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(FD);if(this.formatOptions.onMoov){const{data:DD,start:JD}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(DD,JD)}}var JD;DD()}}var DU;!function(DD){DD[DD.EBML=440786851]="EBML",DD[DD.EBMLVersion=17030]="EBMLVersion",DD[DD.EBMLReadVersion=17143]="EBMLReadVersion",DD[DD.EBMLMaxIDLength=17138]="EBMLMaxIDLength",DD[DD.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",DD[DD.DocType=17026]="DocType",DD[DD.DocTypeVersion=17031]="DocTypeVersion",DD[DD.DocTypeReadVersion=17029]="DocTypeReadVersion",DD[DD.Void=236]="Void",DD[DD.Segment=408125543]="Segment",DD[DD.SeekHead=290298740]="SeekHead",DD[DD.Seek=19899]="Seek",DD[DD.SeekID=21419]="SeekID",DD[DD.SeekPosition=21420]="SeekPosition",DD[DD.Duration=17545]="Duration",DD[DD.Info=357149030]="Info",DD[DD.TimestampScale=2807729]="TimestampScale",DD[DD.MuxingApp=19840]="MuxingApp",DD[DD.WritingApp=22337]="WritingApp",DD[DD.Tracks=374648427]="Tracks",DD[DD.TrackEntry=174]="TrackEntry",DD[DD.TrackNumber=215]="TrackNumber",DD[DD.TrackUID=29637]="TrackUID",DD[DD.TrackType=131]="TrackType",DD[DD.FlagEnabled=185]="FlagEnabled",DD[DD.FlagDefault=136]="FlagDefault",DD[DD.FlagForced=21930]="FlagForced",DD[DD.FlagOriginal=21934]="FlagOriginal",DD[DD.FlagHearingImpaired=21931]="FlagHearingImpaired",DD[DD.FlagVisualImpaired=21932]="FlagVisualImpaired",DD[DD.FlagCommentary=21935]="FlagCommentary",DD[DD.FlagLacing=156]="FlagLacing",DD[DD.Name=21358]="Name",DD[DD.Language=2274716]="Language",DD[DD.LanguageBCP47=2274717]="LanguageBCP47",DD[DD.CodecID=134]="CodecID",DD[DD.CodecPrivate=25506]="CodecPrivate",DD[DD.CodecDelay=22186]="CodecDelay",DD[DD.SeekPreRoll=22203]="SeekPreRoll",DD[DD.DefaultDuration=2352003]="DefaultDuration",DD[DD.Video=224]="Video",DD[DD.PixelWidth=176]="PixelWidth",DD[DD.PixelHeight=186]="PixelHeight",DD[DD.DisplayWidth=21680]="DisplayWidth",DD[DD.DisplayHeight=21690]="DisplayHeight",DD[DD.DisplayUnit=21682]="DisplayUnit",DD[DD.AlphaMode=21440]="AlphaMode",DD[DD.Audio=225]="Audio",DD[DD.SamplingFrequency=181]="SamplingFrequency",DD[DD.Channels=159]="Channels",DD[DD.BitDepth=25188]="BitDepth",DD[DD.SimpleBlock=163]="SimpleBlock",DD[DD.BlockGroup=160]="BlockGroup",DD[DD.Block=161]="Block",DD[DD.BlockAdditions=30113]="BlockAdditions",DD[DD.BlockMore=166]="BlockMore",DD[DD.BlockAdditional=165]="BlockAdditional",DD[DD.BlockAddID=238]="BlockAddID",DD[DD.BlockDuration=155]="BlockDuration",DD[DD.ReferenceBlock=251]="ReferenceBlock",DD[DD.Cluster=524531317]="Cluster",DD[DD.Timestamp=231]="Timestamp",DD[DD.Cues=475249515]="Cues",DD[DD.CuePoint=187]="CuePoint",DD[DD.CueTime=179]="CueTime",DD[DD.CueTrackPositions=183]="CueTrackPositions",DD[DD.CueTrack=247]="CueTrack",DD[DD.CueClusterPosition=241]="CueClusterPosition",DD[DD.Colour=21936]="Colour",DD[DD.MatrixCoefficients=21937]="MatrixCoefficients",DD[DD.TransferCharacteristics=21946]="TransferCharacteristics",DD[DD.Primaries=21947]="Primaries",DD[DD.Range=21945]="Range",DD[DD.Projection=30320]="Projection",DD[DD.ProjectionType=30321]="ProjectionType",DD[DD.ProjectionPoseYaw=30323]="ProjectionPoseYaw",DD[DD.ProjectionPosePitch=30324]="ProjectionPosePitch",DD[DD.ProjectionPoseRoll=30325]="ProjectionPoseRoll",DD[DD.Attachments=423732329]="Attachments",DD[DD.AttachedFile=24999]="AttachedFile",DD[DD.FileDescription=18046]="FileDescription",DD[DD.FileName=18030]="FileName",DD[DD.FileMediaType=18016]="FileMediaType",DD[DD.FileData=18012]="FileData",DD[DD.FileUID=18094]="FileUID",DD[DD.Chapters=272869232]="Chapters",DD[DD.Tags=307544935]="Tags",DD[DD.Tag=29555]="Tag",DD[DD.Targets=25536]="Targets",DD[DD.TargetTypeValue=26826]="TargetTypeValue",DD[DD.TargetType=25546]="TargetType",DD[DD.TagTrackUID=25541]="TagTrackUID",DD[DD.TagEditionUID=25545]="TagEditionUID",DD[DD.TagChapterUID=25540]="TagChapterUID",DD[DD.TagAttachmentUID=25542]="TagAttachmentUID",DD[DD.SimpleTag=26568]="SimpleTag",DD[DD.TagName=17827]="TagName",DD[DD.TagLanguage=17530]="TagLanguage",DD[DD.TagString=17543]="TagString",DD[DD.TagBinary=17541]="TagBinary",DD[DD.ContentEncodings=28032]="ContentEncodings",DD[DD.ContentEncoding=25152]="ContentEncoding",DD[DD.ContentEncodingOrder=20529]="ContentEncodingOrder",DD[DD.ContentEncodingScope=20530]="ContentEncodingScope",DD[DD.ContentCompression=20532]="ContentCompression",DD[DD.ContentCompAlgo=16980]="ContentCompAlgo",DD[DD.ContentCompSettings=16981]="ContentCompSettings",DD[DD.ContentEncryption=20533]="ContentEncryption"}(DU||(DU={}));DU.EBML,DU.Segment,DU.SeekHead,DU.Info,DU.Cluster,DU.Tracks,DU.Cues,DU.Attachments,DU.Chapters,DU.Tags;const JU=new Uint32Array(256);for(let oU=0;oU<256;oU++){let DD=oU<<24;for(let JD=0;JD<8;JD++)DD=2147483648&DD?DD<<1^79764919:DD<<1;JU[oU]=DD>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const FU=new Uint32Array(256);for(let oU=0;oU<256;oU++){let DD=oU<<24;for(let JD=0;JD<8;JD++)DD=2147483648&DD?DD<<1^79764919:DD<<1;FU[oU]=DD>>>0&4294967295}const kU=DD=>{let JD=4294967295;for(let FD=0;FD<DD.length;FD++){const kD=DD[FD];JD=(JD<<8^FU[JD>>>24^kD])>>>0}return JD},sU=new Uint8Array(16);{const DD=XD(sU);sU[0]=0,DD.setUint16(1,45069,!1),DD.setUint16(3,1,!1),sU[5]=193,sU[6]=0,sU[7]=0,DD.setUint16(8,1,!1),DD.setUint16(10,61440,!1),DD.setUint32(12,kU(sU.subarray(0,12)),!1)}const UU=new Uint8Array(0);class xU{constructor(DD,JD,FD,kD){let sD=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,UD=arguments.length>5?arguments[5]:void 0,xD=arguments.length>6?arguments[6]:void 0;if(this.data=DD,this.type=JD,this.timestamp=FD,this.duration=kD,this.sequenceNumber=sD,DD===UU&&void 0===UD)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===UD&&(UD=DD.byteLength),!(DD instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==JD&&"delta"!==JD)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(FD))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(kD)||kD<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(sD))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(UD)||UD<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==xD&&("object"!==typeof xD||!xD))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==xD?.alpha&&!(xD.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==xD?.alphaByteLength&&(!Number.isInteger(xD.alphaByteLength)||xD.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=UD,this.sideData=xD??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===UU}get microsecondTimestamp(){return Math.trunc(jJ*this.timestamp)}get microsecondDuration(){return Math.trunc(jJ*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let DD=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:DD,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(DD,JD){if(!(DD instanceof EncodedVideoChunk||DD instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const FD=new Uint8Array(DD.byteLength);return DD.copyTo(FD),new xU(FD,DD.type,DD.timestamp/1e6,(DD.duration??0)/1e6,void 0,void 0,JD)}clone(DD){if(void 0!==DD&&("object"!==typeof DD||null===DD))throw new TypeError("options, when provided, must be an object.");if(void 0!==DD?.data&&!(DD.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==DD?.type&&"key"!==DD.type&&"delta"!==DD.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==DD?.timestamp&&!Number.isFinite(DD.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==DD?.duration&&!Number.isFinite(DD.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==DD?.sequenceNumber&&!Number.isFinite(DD.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==DD?.sideData&&("object"!==typeof DD.sideData||null===DD.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new xU(DD?.data??this.data,DD?.type??this.type,DD?.timestamp??this.timestamp,DD?.duration??this.duration,DD?.sequenceNumber??this.sequenceNumber,this.byteLength,DD?.sideData??this.sideData)}}var dU;!function(DD){DD[DD.PCM=1]="PCM",DD[DD.IEEE_FLOAT=3]="IEEE_FLOAT",DD[DD.ALAW=6]="ALAW",DD[DD.MULAW=7]="MULAW",DD[DD.EXTENSIBLE=65534]="EXTENSIBLE"}(dU||(dU={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let uU=-1/0,pU=-1/0,zU=null;"undefined"!==typeof FinalizationRegistry&&(zU=new FinalizationRegistry((DD=>{const JD=performance.now();"video"===DD.type?(JD-uU>=1e3&&(TJ._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),uU=JD),"undefined"!==typeof VideoFrame&&DD.data instanceof VideoFrame&&DD.data.close()):(JD-pU>=1e3&&(TJ._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),pU=JD),"undefined"!==typeof AudioData&&DD.data instanceof AudioData&&DD.data.close())})));const jU=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(jU);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class tU{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(DD){}close(){if(this._closingPromise)return;const DD=this._connectedTrack;if(!DD)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===DD.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==DD.output.state&&"finalized"!==DD.output.state&&DD.output._muxer.onTrackClose(DD)})()}async _flushOrWaitForOngoingClose(DD){return this._closingPromise??=(async()=>{await this._flushAndClose(DD),this._closed=!0})()}}class eU extends tU{constructor(DD){if(super(),!GF.includes(DD))throw new TypeError(`Invalid video codec \'${DD}\'. Must be one of: ${GF.join(", ")}.`);this._codec=DD}}const yU=(DD,JD)=>{if(DD.metadata.hasOnlyKeyPackets&&"key"!==JD.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class hU extends eU{constructor(DD){super(DD)}add(DD,JD){if(!(DD instanceof xU))throw new TypeError("packet must be an EncodedPacket.");if(DD.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==JD&&(!JD||"object"!==typeof JD))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),yU(this._connectedTrack,DD),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,DD,JD)}}class rU extends tU{constructor(DD){if(super(),!SF.includes(DD))throw new TypeError(`Invalid audio codec \'${DD}\'. Must be one of: ${SF.join(", ")}.`);this._codec=DD}}class GU extends tU{constructor(DD){if(super(),!fF.includes(DD))throw new TypeError(`Invalid subtitle codec \'${DD}\'. Must be one of: ${fF.join(", ")}.`);this._codec=DD}}class BU{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((DD=>GF.includes(DD)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((DD=>SF.includes(DD)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((DD=>fF.includes(DD)))}_codecUnsupportedHint(DD){return""}_isFragmentedIsobmff(){return!1}}class LU extends BU{constructor(){let DD=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!DD||"object"!==typeof DD)throw new TypeError("options must be an object.");if(void 0!==DD.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(DD.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==DD.minimumFragmentDuration&&(!hJ(DD.minimumFragmentDuration)||DD.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==DD.onFtyp&&"function"!==typeof DD.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==DD.onMoov&&"function"!==typeof DD.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==DD.onMdat&&"function"!==typeof DD.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==DD.onMoof&&"function"!==typeof DD.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==DD.metadataFormat&&!["mdir","mdta","udta","auto"].includes(DD.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=DD}getSupportedTrackCounts(){const DD=2**32-1;return{video:{min:0,max:DD},audio:{min:0,max:DD},subtitle:{min:0,max:DD},total:{min:0,max:DD}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(DD){return new As(DD,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class SU extends LU{constructor(DD){super(DD)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...GF,...LF,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...fF]}_codecUnsupportedHint(DD){return(new nU).getSupportedCodecs().includes(DD)?" Switching to MOV will grant support for this codec.":""}}class fU extends LU{constructor(DD){super(DD)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...GF,...LF,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...fF]}}class nU extends LU{constructor(DD){super(DD)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...GF,...SF]}_codecUnsupportedHint(DD){return(new SU).getSupportedCodecs().includes(DD)?" Switching to MP4 will grant support for this codec.":""}}const qU=["video","audio","subtitle"];class IU{constructor(DD,JD,FD,kD,sD){this.id=DD,this.output=JD,this.type=FD,this.source=kD,this.metadata=sD}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(DD){if(!(DD instanceof IU))throw new TypeError("other must be an OutputTrack.");if(this===DD)return!1;const JD=GJ(this.metadata.group),FD=GJ(DD.metadata.group);for(const kD of JD){if(this.type!==DD.type&&FD.some((DD=>kD===DD)))return!0;if(FD.some((DD=>kD._pairedGroups.has(DD))))return!0}return!1}}class cU extends IU{constructor(DD,JD,FD,kD){super(DD,JD,"video",FD,kD)}}class CU extends IU{constructor(DD,JD,FD,kD){super(DD,JD,"audio",FD,kD)}}class ZU extends IU{constructor(DD,JD,FD,kD){super(DD,JD,"subtitle",FD,kD)}}class VU{constructor(){this._pairedGroups=new Set}pairWith(DD){if(!(DD instanceof VU))throw new TypeError("other must be an OutputTrackGroup.");if(this===DD)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(DD),DD._pairedGroups.add(this)}}const bU=DD=>{if(!DD||"object"!==typeof DD)throw new TypeError("metadata must be an object.");if(void 0!==DD.languageCode&&(JD=DD.languageCode,!zJ.test(JD)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var JD;if(void 0!==DD.name&&"string"!==typeof DD.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==DD.disposition&&(DD=>{if(!DD||"object"!==typeof DD)throw new TypeError("disposition must be an object.");if(void 0!==DD.default&&"boolean"!==typeof DD.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==DD.primary&&"boolean"!==typeof DD.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==DD.forced&&"boolean"!==typeof DD.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==DD.original&&"boolean"!==typeof DD.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==DD.commentary&&"boolean"!==typeof DD.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==DD.hearingImpaired&&"boolean"!==typeof DD.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==DD.visuallyImpaired&&"boolean"!==typeof DD.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(DD.disposition),void 0!==DD.maximumPacketCount&&(!Number.isInteger(DD.maximumPacketCount)||DD.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==DD.bitrate&&(!Number.isFinite(DD.bitrate)||DD.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==DD.averageBitrate&&(!Number.isFinite(DD.averageBitrate)||DD.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==DD.group&&!(DD.group instanceof VU)&&(!Array.isArray(DD.group)||DD.group.some((DD=>!(DD instanceof VU)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class TU extends BJ{get target(){const DD="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(DD);const JD=this._getRootTarget();if(eJ(JD))throw new TypeError(DD);return JD}constructor(DD){if(super(),this.state="pending",this.defaultTrackGroup=new VU,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new sJ,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!DD||"object"!==typeof DD)throw new TypeError("options must be an object.");if(!(DD.format instanceof BU))throw new TypeError("options.format must be an OutputFormat.");if(!(DD.target instanceof Rs||DD.target instanceof ls))throw new TypeError("options.target must be a Target or a PathedTarget.");if(DD.target instanceof Rs&&this._rememberTarget(DD.target),void 0!==DD.initTarget&&!(DD.initTarget instanceof Rs)&&"function"!==typeof DD.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==DD.onFinalize&&"function"!==typeof DD.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=DD.format,this.Mj=DD.target,this._onFinalize=DD.onFinalize??null,this._initTarget=DD.initTarget??null,this._initTarget instanceof Rs&&this._rememberTarget(this._initTarget),this._muxer=DD.format._createMuxer(this)}_getTargetValidated(DD){ND(this.Mj instanceof ls);const JD=this.Mj.getTarget(DD),FD=DD=>{if(!(DD instanceof Rs))throw new TypeError("getTarget must return a Target.");return DD};return eJ(JD)?JD.then(FD):FD(JD)}async _getTarget(DD){ND(this.Mj instanceof ls);const JD=await this._getTargetValidated(DD);return this._emit("target",{target:JD,request:DD,isRoot:DD.isRoot}),"canceled"===this.state?await JD._close():this._rememberTarget(JD),JD}_rememberTarget(DD){this._unfinalizedTargets.add(DD),DD.on("finalized",(()=>this._unfinalizedTargets.delete(DD)),{once:!0})}async _getInitTarget(){if(ND(null!==this._initTarget),this._initTarget instanceof Rs)return this._initTarget;const DD=await this._initTarget();return"canceled"===this.state?await DD._close():this._rememberTarget(DD),DD}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Mj instanceof Rs)return this._emit("target",{target:this.Mj,request:null,isRoot:!0}),this._rootTarget=this.Mj,this.Mj;const DD={path:this.Mj.rootPath,isRoot:!0,mimeType:this.format.mimeType},JD=this._getTargetValidated(DD),FD=JD=>("canceled"===this.state?JD._close():this._rememberTarget(JD),this._emit("target",{target:JD,request:DD,isRoot:!0}),this._rootTarget=JD,JD);return eJ(JD)?this._rootTargetPromise=JD.then(FD):FD(JD)}_getRootWriter(DD){return this._rootWriterPromise??=(async()=>{const JD=await this._getRootTarget(),FD=new as(JD,"boolean"===typeof DD?DD:DD(JD));return FD.start(),FD})()}addVideoTrack(DD){let JD=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(DD instanceof eU))throw new TypeError("source must be a VideoSource.");if(bU(JD),void 0!==JD.rotation&&![0,90,180,270].includes(JD.rotation))throw new TypeError(`Invalid video rotation: ${JD.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==JD.flip&&"boolean"!==typeof JD.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==JD.transformationMatrix&&(!Array.isArray(JD.transformationMatrix)||9!==JD.transformationMatrix.length||!JD.transformationMatrix.every((DD=>Number.isFinite(DD)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==JD.frameRate&&(!Number.isFinite(JD.frameRate)||JD.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${JD.frameRate}. Must be a positive number.`);if(void 0!==JD.hasOnlyKeyPackets&&"boolean"!==typeof JD.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==JD.canBeTransparent&&"boolean"!==typeof JD.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==JD.decoderConfig&&EF({decoderConfig:JD.decoderConfig},DD._codec),void 0!==JD.primingPacket){if(!(JD.primingPacket instanceof xU))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===JD.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const FD={...JD};return FD.group??=this.defaultTrackGroup,this._addTrack(new cU(this.tracks.length+1,this,DD,FD))}addAudioTrack(DD){let JD=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(DD instanceof rU))throw new TypeError("source must be an AudioSource.");if(bU(JD),void 0!==JD.decoderConfig&&MF({decoderConfig:JD.decoderConfig},DD._codec),void 0!==JD.primingPacket){if(!(JD.primingPacket instanceof xU))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===JD.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const FD={...JD};return FD.group??=this.defaultTrackGroup,this._addTrack(new CU(this.tracks.length+1,this,DD,FD))}addSubtitleTrack(DD){let JD=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(DD instanceof GU))throw new TypeError("source must be a SubtitleSource.");bU(JD);const FD={...JD};return FD.group??=this.defaultTrackGroup,this._addTrack(new ZU(this.tracks.length+1,this,DD,FD))}setMetadataTags(DD){if((DD=>{if(!DD||"object"!==typeof DD)throw new TypeError("tags must be an object.");if(void 0!==DD.title&&"string"!==typeof DD.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==DD.description&&"string"!==typeof DD.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==DD.artist&&"string"!==typeof DD.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==DD.album&&"string"!==typeof DD.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==DD.albumArtist&&"string"!==typeof DD.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==DD.trackNumber&&(!Number.isInteger(DD.trackNumber)||DD.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==DD.tracksTotal&&(!Number.isInteger(DD.tracksTotal)||DD.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==DD.discNumber&&(!Number.isInteger(DD.discNumber)||DD.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==DD.discsTotal&&(!Number.isInteger(DD.discsTotal)||DD.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==DD.genre&&"string"!==typeof DD.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==DD.date&&(!(DD.date instanceof Date)||Number.isNaN(DD.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==DD.beatsPerMinute&&(!Number.isInteger(DD.beatsPerMinute)||DD.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==DD.lyrics&&"string"!==typeof DD.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==DD.images){if(!Array.isArray(DD.images))throw new TypeError("tags.images, when provided, must be an array.");for(const JD of DD.images){if(!JD||"object"!==typeof JD)throw new TypeError("Each image in tags.images must be an object.");if(!(JD.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof JD.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(JD.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==DD.comment&&"string"!==typeof DD.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==DD.raw){if(!DD.raw||"object"!==typeof DD.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const JD of Object.values(DD.raw))if(null!==JD&&"string"!==typeof JD&&(!Array.isArray(JD)||!JD.every((DD=>"string"===typeof DD)))&&!(JD instanceof Uint8Array)&&!(JD instanceof SJ)&&!(JD instanceof fJ)&&!LJ(JD))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(DD),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=DD}_addTrack(DD){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(DD.source._connectedTrack)throw new Error("Source is already used for a track.");const JD=this.format.getSupportedTrackCounts(),FD=this.tracks.reduce(((JD,FD)=>JD+(FD.type===DD.type?1:0)),0),kD=JD[DD.type].max;if(FD===kD)throw new Error(0===kD?`${this.format._name} does not support ${DD.type} tracks.`:`${this.format._name} does not support more than ${kD} ${DD.type} track`+(1===kD?"":"s")+".");const sD=JD.total.max;if(this.tracks.length===sD)throw new Error(`${this.format._name} does not support more than ${sD} tracks`+(1===sD?"":"s")+" in total.");if(DD.isVideoTrack()){const JD=this.format.getSupportedVideoCodecs();if(0===JD.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(DD.source._codec));if(!JD.includes(DD.source._codec))throw new Error(`Codec \'${DD.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${JD.map((DD=>`\'${DD}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(DD.source._codec))}else if(DD.isAudioTrack()){const JD=this.format.getSupportedAudioCodecs();if(0===JD.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(DD.source._codec));if(!JD.includes(DD.source._codec))throw new Error(`Codec \'${DD.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${JD.map((DD=>`\'${DD}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(DD.source._codec))}else if(DD.isSubtitleTrack()){const JD=this.format.getSupportedSubtitleCodecs();if(0===JD.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(DD.source._codec));if(!JD.includes(DD.source._codec))throw new Error(`Codec \'${DD.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${JD.map((DD=>`\'${DD}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(DD.source._codec))}return this.tracks.push(DD),DD.source._connectedTrack=DD,DD}hasEnoughTracks(){const DD=this.format.getSupportedTrackCounts();for(const FD of qU){if(this.tracks.reduce(((DD,JD)=>DD+(JD.type===FD?1:0)),0)<DD[FD].min)return!1}const JD=DD.total.min;return!(this.tracks.length<JD)}async start(){const DD=this.format.getSupportedTrackCounts();for(const FD of qU){const JD=this.tracks.reduce(((DD,JD)=>DD+(JD.type===FD?1:0)),0),kD=DD[FD].min;if(JD<kD)throw new Error(kD===DD[FD].max?`${this.format._name} requires exactly ${kD} ${FD} track${1===kD?"":"s"}.`:`${this.format._name} requires at least ${kD} ${FD} track${1===kD?"":"s"}.`)}const JD=DD.total.min;if(this.tracks.length<JD)throw new Error(JD===DD.total.max?`${this.format._name} requires exactly ${JD} track`+(1===JD?"":"s")+".":`${this.format._name} requires at least ${JD} track`+(1===JD?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(TJ._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const DD=this._mutex.acquire();try{await this._muxer.start();const DD=this.tracks.map((DD=>DD.source._start()));await Promise.all(DD)}finally{(await DD)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const DD=await this._mutex.acquire();try{const DD=this.tracks.map((DD=>DD.source._flushOrWaitForOngoingClose(!0)));await Promise.all(DD),await Promise.all([...this._unfinalizedTargets].map((DD=>DD._close()))),this._unfinalizedTargets.clear()}finally{DD()}})():void("finalized"===this.state&&TJ._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(TJ._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const DD=await this._mutex.acquire();try{const DD=this.tracks.map((DD=>DD.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(DD),await this._muxer.finalize(),this._rootWriterPromise){const DD=await this._rootWriterPromise;DD.finalized||(await DD.flush(),await DD.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(JD){throw this.state="canceled",JD}finally{await Promise.all([...this._unfinalizedTargets].map((DD=>DD._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),DD()}})()}}class iU{constructor(DD,JD,FD,kD,sD){this.frameDurationS=FD,this.onFragment=sD,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=JD,this.lastTimestampUs=JD;const UD=DD=>{this.boxes.push(DD)};this.output=new TU({format:new SU({fastStart:"fragmented",minimumFragmentDuration:kD,onFtyp:UD,onMoov:UD,onMoof:UD,onMdat:DD=>{UD(DD),this.fragmentDone()}}),target:new vs}),this.source=new hU(DD),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(DD,JD){const FD=new Uint8Array(DD.byteLength);DD.copyTo(FD),this.addData(FD,DD.type,DD.timestamp,JD)}addData(DD,JD,FD,kD){const sD=new xU(DD,JD,(FD-this.firstTimestampUs)/1e6,this.frameDurationS),UD=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,FD),this.pending=this.pending.then((()=>(this.addingTimestampUs=FD,this.source.add(sD,UD?{decoderConfig:kD}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var DD;const JD=mU(this.boxes);this.boxes=[],this.onFragment({bytes:JD,endUs:null!==(DD=this.addingTimestampUs)&&void 0!==DD?DD:this.lastTimestampUs+1e6*this.frameDurationS})}}function mU(DD){const JD=new Uint8Array(DD.reduce(((DD,JD)=>DD+JD.byteLength),0));let FD=0;for(const kD of DD)JD.set(kD,FD),FD+=kD.byteLength;return JD}class KU{constructor(DD,JD,FD,kD){this.plan=DD,this.emit=FD,this.onSlotsLow=kD,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=JD}get partCount(){return this.nextIndex}addFragment(DD){let{bytes:JD,endUs:FD}=DD;this.pendingBytes>0&&this.pendingBytes+JD.byteLength>this.plan.maxBytes&&this.emitPending();let kD=0;for(;JD.byteLength-kD>this.plan.maxBytes-this.pendingBytes;){const DD=this.plan.maxBytes-this.pendingBytes;this.hold(JD.subarray(kD,kD+DD)),kD+=DD,this.emitPending()}this.hold(JD.subarray(kD)),this.completeUntilUs=FD,FD-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(DD){this.pending.push(DD),this.pendingBytes+=DD.byteLength}emitPending(){var DD;const JD=mU(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(DD=this.completeUntilUs)&&void 0!==DD?DD:this.partStartUs,this.emit({index:this.nextIndex++,bytes:JD,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class EU{constructor(DD,JD,FD,kD){let sD=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,xD=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=DD,this.partPlan=JD,this.post=FD,this.onSegmentEncoded=kD,this.journal=sD,this.onMuxFailed=xD,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new UD,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(DD){this.clock.noteArrival(DD)}recordingMs(DD){return this.clock.recordingMs(DD)}requestCut(){this.cutRequested=!0}needsKeyFrame(DD){const JD=null===this.segment?0:(DD-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||JD>=this.segmentDurationMs))&&(this.pendingCutUs=DD);const FD=this.keyFrameMissed||this.pendingCutUs===DD;return this.cutRequested=!1,this.keyFrameMissed=!1,FD}onChunk(DD,JD,FD){if(null!==JD&&void 0!==JD&&JD.decoderConfig&&(this.decoderConfig=JD.decoderConfig),null!==this.pendingCutUs&&DD.timestamp>=this.pendingCutUs){if("key"!==DD.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(DD.timestamp,FD),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const kD=this.segment;if(null===kD.journalHeader)return kD.mp4.add(DD,this.decoderConfig),DD.byteLength;const sD=new Uint8Array(DD.byteLength);return DD.copyTo(sD),kD.mp4.addData(sD,DD.type,DD.timestamp,this.decoderConfig),kD.chunkTimestampsUs.push(DD.timestamp),kD.unjournaled.push({recordingId:kD.journalHeader.recordingId,segmentId:kD.journalId,index:kD.chunkCount++,timestampUs:DD.timestamp,key:"key"===DD.type,data:sD}),performance.now()-kD.lastJournalMs>=250&&this.journalChunks(kD),DD.byteLength}openSegment(DD,JD){const FD=this.nextJournalId++,kD=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:FD,containerCodec:JD.containerCodec,codec:JD.codec,width:JD.width,height:JD.height,fps:JD.fps,decoderConfig:this.decoderConfig,firstTimestampUs:DD,epochOffsetMs:this.clock.epochOffsetMs}:null,sD=[],UD=new KU(this.partPlan,DD,(UD=>{this.postPart(FD,JD,DD,UD,null===kD?null:sD)}),(()=>{var DD;(null===(DD=this.segment)||void 0===DD?void 0:DD.journalId)===FD&&this.requestCut()})),xD=this.partPlan.keyframeIntervalMs/1e3*.9,dD=new iU(JD.containerCodec,DD,1/JD.fps,xD,(DD=>{UD.addFragment(DD)}));return this.post({type:"videoSegmentOpened",journalId:FD}),{mp4:dD,parts:UD,format:JD,journalId:FD,journalHeader:kD,unjournaled:[],chunkTimestampsUs:sD,chunkCount:0,lastJournalMs:performance.now()}}postPart(DD,JD,FD,kD,sD){const{width:UD,height:xD,codec:dD,fps:uD}=JD,{startMs:pD}=function(DD,JD,FD,kD){const sD=DD/1e3+FD;return{startMs:sD,endMs:sD+JD/1e3+1e3/kD}}(FD,0,this.clock.epochOffsetMs,uD),{completeUntilUs:zD}=kD,jD=null===zD?pD:this.recordingMs(zD),tD=kD.bytes.buffer,eD=null===sD||null===zD?null:function(DD,JD){let FD=0,kD=DD.length;for(;FD<kD;){const sD=FD+kD>>1;DD[sD]<JD?FD=sD+1:kD=sD}return FD}(sD,zD);this.post({type:"videoPart",journalId:DD,index:kD.index,bytes:tD,meta:{startMs:pD,endMs:jD,width:UD,height:xD,codec:dD},completeUntilUs:zD,completeUntilIndex:eD},[tD])}journalChunks(DD){const JD=DD.journalHeader;null!==this.journal&&null!==JD&&0!==DD.unjournaled.length&&(JD.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...JD},DD.unjournaled),DD.unjournaled=[],DD.lastJournalMs=performance.now())}closeSegment(DD){const JD=this.segment;this.segment=null,this.pendingCutUs=null,null!==JD&&(DD&&this.onSegmentEncoded(),this.journalChunks(JD),this.finishing=this.finishing.then((async()=>{let DD=null;try{await JD.mp4.finish()}catch(FD){DD=FD}JD.parts.finish(),this.post({type:"videoSegmentClosed",journalId:JD.journalId,parts:JD.parts.partCount}),null!==DD&&(console.error("Failed to finish a session replay video segment.",DD),this.onMuxFailed(DD instanceof Error?DD.message:String(DD)))})).catch((DD=>{console.error("Failed to close a session replay video segment.",DD)})))}whenFinished(){return this.finishing}}function YU(DD,JD){return null!==DD&&JD>=DD}class MU{constructor(DD,JD,FD,kD,sD){let UD=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=DD,this.cssSize=FD,this.post=kD,this.encoderPreference=sD,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new MD,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new CD(function(DD){const JD=ID.map((JD=>cD(DD,JD)));let FD=JD.length-1;for(;FD>0&&JD[FD].maxFps===JD[FD-1].maxFps&&JD[FD].maxMacroblocks===JD[FD-1].maxMacroblocks;)FD--;return FD}(DD)),this.limiter=new iD(DD.maxFps),this.captureFps=DD.maxFps,this.segmenter=new EU(DD.segmentDurationMs,JD,kD,(()=>{this.encoderFailures=0}),UD,(DD=>{this.stopVideo(`Muxer failed: ${DD}`)})),this.still=new eD(kD),this.stats=this.emptyStats()}handleFrame(DD,JD,FD){const kD=performance.now();try{this.stats.deliveredFrames++;const sD=DD.timestamp/1e3;if(this.segmenter.noteFrameArrival(sD),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(sD))return void this.stats.droppedForFpsCap++;if(this.still.offer(DD,this.segmenter.recordingMs(DD.timestamp)),null===FD)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(JD),this.noteCaptureFps(FD,kD),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(YU(this.rebuildDueMs,kD)||YU(this.fpsRebuildDueMs,kD)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=YU(this.rebuildDueMs,kD)?null:this.rebuildDueMs,this.fpsRebuildDueMs=YU(this.fpsRebuildDueMs,kD)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,DD)}finally{DD.close();const JD=performance.now()-kD;this.stats.workerBusyMs+=JD,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,JD),this.maybePostStats(kD)}}resize(DD){0!==DD.width&&0!==DD.height&&(this.cssSize=DD,this.scheduleRebuildIfSizeChanged())}updateHealth(DD,JD){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const FD=this.quality.getLevelIndex(),kD=this.levelLimits().maxMacroblocks,sD=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:DD,pingMs:JD});if(this.backpressureDropsSinceHealth=0,sD){const{maxFps:DD,maxMacroblocks:JD}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:DD,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(DD),this.quality.getLevelIndex()<FD?this.rebuildDueMs=performance.now()+2e3:(null===this.active||JD!==kD||DD<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(DD){return this.hidden=DD,DD?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(DD){this.suspended=!0;const JD=this.operations.then(DD).catch((DD=>{console.error("Session replay encoder operation failed.",DD)})).finally((()=>{this.operations===JD&&(this.suspended=!1)}));return this.operations=JD,JD}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var DD;null===(DD=this.active)||void 0===DD||DD.encoder.close(),this.active=null}async drainAndCloseSegment(){const DD=this.active;null===DD||await async function(DD,JD){let FD;const kD=new Promise((DD=>{FD=setTimeout((()=>{DD(!1)}),JD)}));try{return await Promise.race([DD.then((()=>!0)),kD])}finally{clearTimeout(FD)}}(DD.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(DD,"flush timed out")}encode(DD,JD){const FD=this.segmenter.needsKeyFrame(JD.timestamp)||JD.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;FD&&(this.lastKeyframeUs=JD.timestamp);const kD=this.scaleToEncoder(DD,JD);try{DD.encoder.encode(kD,{keyFrame:FD})}catch(sD){return void(sD instanceof DOMException&&("InvalidStateError"===sD.name||"EncodingError"===sD.name)?this.failEncoder(DD,sD.message):++this.refusedFrames>=30?this.failEncoder(DD,`refused 30 frames in a row: ${String(sD)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",sD))}finally{kD!==JD&&kD.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(DD,JD){let FD=JD;if(!this.scalerFailed)try{FD=this.scaler.scale(JD,DD.size)}catch(kD){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",kD)}return FD.displayWidth===DD.size.width&&FD.displayHeight===DD.size.height||(DD.sentMismatchedFrame=!0),FD}onEncoderOutput(DD,JD,FD){const kD=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(DD,JD,{containerCodec:FD.candidate.containerCodec,codec:FD.candidate.config.codec,width:FD.size.width,height:FD.size.height,fps:FD.fps}),this.stats.workerBusyMs+=performance.now()-kD}noteBackingSize(DD){null!==this.backingSize&&ZD(this.backingSize,DD)||(this.backingSize=DD,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(DD,JD){this.captureFps=DD,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=JD+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(DD){return!ZD(DD.size,this.targetSize())||DD.maxMacroblocks!==this.levelLimits().maxMacroblocks||DD.fps!==this.encodeFps()}targetSize(){var DD;return function(DD,JD,FD){const kD=JD.width*JD.height<DD.width*DD.height?JD:DD;let sD=VD(Math.max(kD.width,64)),UD=VD(Math.max(kD.height,64));if(bD({width:sD,height:UD})>FD){const DD=sD,JD=UD;for(sD=VD(sD*Math.sqrt(16*FD*16/(sD*UD))),UD=VD(sD*JD/DD);bD({width:sD,height:UD})>FD;)sD-=2,UD=VD(sD*JD/DD)}return{width:sD,height:UD}}(this.cssSize,null!==(DD=this.backingSize)&&void 0!==DD?DD:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||ZD(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const DD=performance.now(),JD=this.encodeFps(),FD=this.targetSize(),{maxMacroblocks:kD}=this.levelLimits(),sD=kD/this.config.maxMacroblocks,UD=function(DD){const JD={width:DD.width,height:DD.height,bitrate:DD.bitrate,framerate:DD.maxFps},FD=[],kD=[DD.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],sD=DD.preferQualityLatency?YD:ED;for(const UD of kD)for(const DD of mD)for(const kD of KD)for(const xD of sD)FD.push({config:{...JD,codec:DD,hardwareAcceleration:UD,bitrateMode:kD,latencyMode:xD,avc:{format:"avc"}},containerCodec:"avc"});return FD.push({config:{...JD,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),FD}({...FD,bitrate:Math.round(TD(this.config,FD,sD)*JD/this.config.maxFps),maxFps:JD,...this.encoderPreference});let xD=null,dD=0;for(let jD=this.firstViableCandidate;jD<UD.length&&null===xD;jD++){const DD=await VideoEncoder.isConfigSupported(UD[jD].config).catch((DD=>(console.warn("VideoEncoder.isConfigSupported threw.",UD[jD].config,DD),null)));null!==DD&&void 0!==DD&&DD.supported&&(xD=UD[jD],dD=jD,this.firstViableCandidate=jD)}if(null===xD)return void this.markUnavailable(`No supported encoder config at ${FD.width}x${FD.height}`);const uD=new VideoEncoder({output:(DD,JD)=>{this.onEncoderOutput(DD,JD,pD)},error:DD=>{this.failEncoder(pD,DD.message)}}),pD={encoder:uD,candidates:UD,candidateIndex:dD,candidate:xD,size:FD,fps:JD,maxMacroblocks:kD,sentMismatchedFrame:!1};this.active=pD,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=YU(this.rebuildDueMs,DD)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{uD.configure(xD.config)}catch(zD){return void this.failEncoder(pD,zD instanceof Error?zD.message:String(zD))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return cD(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(DD,JD){console.error("Session replay encoder failed.",DD.candidate.config,JD),this.active===DD&&(this.active=null,"closed"!==DD.encoder.state&&DD.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(DD,JD,FD){var kD;let sD=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const UD=null===(kD=DD[JD])||void 0===kD?void 0:kD.config.hardwareAcceleration;if(!("prefer-hardware"===UD&&FD||"no-preference"!==UD&&sD))return JD+1;for(let xD=JD+1;xD<DD.length;xD++)if(DD[xD].config.hardwareAcceleration!==UD)return xD;return DD.length}(DD.candidates,DD.candidateIndex,DD.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${JD}`))}stopVideo(DD){if(this.unavailable)return;const JD=this.active;this.active=null,null!==JD&&"closed"!==JD.encoder.state&&JD.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(DD)}markUnavailable(DD){console.warn(`Session replay video stopped: ${DD}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:DD})}))}maybePostStats(DD){var JD,FD,kD,sD;const UD=DD-this.statsWindowStartMs;if(UD<5e3)return;const xD=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:UD,qualityLevel:this.quality.getLevelIndex(),codec:null!==(JD=null===xD||void 0===xD?void 0:xD.candidate.config.codec)&&void 0!==JD?JD:null,hardwareAcceleration:null!==(FD=null===xD||void 0===xD?void 0:xD.candidate.config.hardwareAcceleration)&&void 0!==FD?FD:null,encodeWidth:null!==(kD=null===xD||void 0===xD?void 0:xD.size.width)&&void 0!==kD?kD:0,encodeHeight:null!==(sD=null===xD||void 0===xD?void 0:xD.size.height)&&void 0!==sD?sD:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=DD}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let NU=null,aU=null,RU=0;function HU(DD){let JD=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(DD,{transfer:JD})}self.onmessage=DD=>{const JD=DD.data;if("stillsInit"!==JD.type)if(null===aU)switch(JD.type){case"init":NU=new MU(JD.videoConfig,JD.partPlan,JD.cssSize,HU,JD.encoderPreference,JD.journalRecordingId&&nD.supported?{recordingId:JD.journalRecordingId,journal:new nD}:null);break;case"frame":if(null===NU){console.warn("Session replay video worker got a frame before its pipeline started"),JD.image.close();break}!function(DD,JD,FD,kD,sD){if(JD instanceof VideoFrame)return void DD.handleFrame(JD,kD,sD);let UD;try{UD=new VideoFrame(JD,{timestamp:FD})}catch(xD){return 0===RU++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",xD),void(30===RU&&DD.stopVideo(`Bitmap frames keep failing: ${xD instanceof Error?xD.message:String(xD)}`))}finally{JD.close()}RU=0,DD.handleFrame(UD,kD,sD)}(NU,JD.image,JD.timestampUs,JD.xx,JD.captureFps);break;case"resize":NU.resize(JD.cssSize);break;case"health":NU.updateHealth(JD.gameFps,JD.pingMs);break;case"hidden":NU.setHidden(JD.hidden);break;case"flush":NU.flushSegment();break;case"cut":NU.cutAtNextFrame();break;case"gameJoined":NU.gameJoined()}else!function(DD,JD){switch(JD.type){case"frame":JD.image instanceof ImageBitmap?DD.handleFrame(JD.image,JD.timestampUs,JD.captureFps):JD.image.close();break;case"hidden":DD.setHidden(JD.hidden);break;case"flush":case"cut":case"gameJoined":DD.flush()}}(aU,JD);else aU=new hD(JD.plan,HU)}})();', "Worker", void 0, FD.p + "sessionReplayVideo.worker.a26a55c7.worker.js")
    }

    function zJ(DD) {
      return Math.max(2, 2 * Math.floor(DD / 2))
    }

    function jJ(DD) {
      return Math.ceil(DD.width / 16) * Math.ceil(DD.height / 16)
    }
    class tJ {
      constructor(DD) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / DD
      }
      setMaxFps(DD) {
        const JD = 1e3 / DD;
        this.nextDueMs += JD - this.intervalMs, this.intervalMs = JD
      }
      shouldKeep(DD) {
        return !(DD < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = DD - this.nextDueMs > this.intervalMs ? DD + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class eJ {
      constructor(DD, JD, FD) {
        this.budgetMsPerSecond = DD, this.minFps = JD, this.smoothedCostMs = FD
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(DD) {
        const JD = this.paused ? .5 : .05;
        this.smoothedCostMs += (DD - this.smoothedCostMs) * JD
      }
      maxFps(DD) {
        return this.paused ? .1 : Math.min(DD, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class yJ {
      static isSupported() {
        const DD = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== DD && "requestFrame" in DD.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(DD, JD, FD) {
        this.onFrame = JD, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = DD.captureStream(0);
        const kD = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in kD ? kD : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(FD), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const DD of this.stream.getTracks()) DD.stop();
        this.video.srcObject = null
      }
    }
    class hJ {
      constructor(DD, JD, FD, kD, sD) {
        this.worker = DD, this.grab = kD, this.events = sD, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = FD.msPerSecond, this.frameCostFloorMs = FD.frameCostFloorMs, this.budget = new eJ(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = JD, this.captureFps = this.budgetedFps(), this.frameLimiter = new tJ(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(DD) {
        if (this.stop(), this.render = DD, "stream" === this.grab.path) {
          const JD = new yJ(DD.canvas, (DD => {
            this.onStreamFrame(DD)
          }), (DD => {
            this.stream === JD && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${DD instanceof Error?DD.message:String(DD)}`))
          }));
          this.stream = JD
        }
      }
      stop() {
        var DD;
        this.render = null, this.pendingGrab = null, null === (DD = this.stream) || void 0 === DD || DD.close(), this.stream = null
      }
      setMaxFps(DD) {
        this.wantedFps = DD, this.applyFps()
      }
      onAfterRender() {
        const DD = performance.timeOrigin + performance.now(),
          JD = this.render;
        if (null === JD) return;
        const FD = performance.now();
        if (null !== this.pendingGrab) {
          if (FD - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(DD)) return;
        const kD = {
          startMs: FD,
          timestampUs: Math.round(1e3 * DD),
          xx: {
            width: JD.canvas.width,
            height: JD.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, kD) : "bitmap" === this.grab.path ? this.grabBitmap(JD.canvas, kD) : this.grabVideoFrame(JD.canvas, kD)
      }
      requestStreamFrame(DD, JD) {
        this.pendingGrab = JD;
        try {
          DD.request()
        } catch (FD) {
          return this.pendingGrab = null, void this.grabFailed(FD)
        }
        JD.syncMs = performance.now() - JD.startMs
      }
      grabVideoFrame(DD, JD) {
        let FD;
        try {
          FD = new VideoFrame(DD, {
            timestamp: JD.timestampUs
          })
        } catch (kD) {
          return void this.grabFailed(kD)
        }
        this.deliver(FD, JD), this.recordCost(Math.max(2 * (performance.now() - JD.startMs), this.frameCostFloorMs))
      }
      grabBitmap(DD, JD) {
        const FD = this.grab.cssSize(),
          kD = function(DD, JD, FD) {
            const kD = JD.width * JD.height < DD.width * DD.height ? JD : DD;
            let sD = zJ(Math.max(kD.width, 64)),
              UD = zJ(Math.max(kD.height, 64));
            if (jJ({
                width: sD,
                height: UD
              }) > FD) {
              const DD = sD,
                JD = UD;
              for (sD = zJ(sD * Math.sqrt(16 * FD * 16 / (sD * UD))), UD = zJ(sD * JD / DD); jJ({
                  width: sD,
                  height: UD
                }) > FD;) sD -= 2, UD = zJ(sD * JD / DD)
            }
            return {
              width: sD,
              height: UD
            }
          }(0 === FD.width ? JD.xx : FD, JD.xx, this.grab.maxMacroblocks);
        this.pendingGrab = JD, createImageBitmap(DD, {
          resizeWidth: kD.width,
          resizeHeight: kD.height,
          resizeQuality: "low"
        }).then((DD => {
          this.pendingGrab === JD ? (this.pendingGrab = null, this.deliverMeasured(DD, JD)) : DD.close()
        }), (DD => {
          this.pendingGrab === JD && (this.pendingGrab = null, this.grabFailed(DD))
        })), JD.syncMs = performance.now() - JD.startMs
      }
      onStreamFrame(DD) {
        const JD = this.pendingGrab;
        if (null === JD) return;
        this.pendingGrab = null;
        const FD = performance.now();
        let kD;
        try {
          kD = new VideoFrame(DD, {
            timestamp: JD.timestampUs
          })
        } catch (sD) {
          return void this.grabFailed(sD)
        }
        JD.syncMs += performance.now() - FD, this.deliverMeasured(kD, JD)
      }
      deliverMeasured(DD, JD) {
        const FD = performance.now();
        this.deliver(DD, JD), this.recordCost(Math.max(JD.syncMs + performance.now() - FD, this.frameCostFloorMs))
      }
      deliver(DD, JD) {
        const FD = {
          type: "frame",
          image: DD,
          timestampUs: JD.timestampUs,
          xx: JD.xx,
          captureFps: JD.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(FD, [DD])
        } catch (kD) {
          return DD.close(), void this.grabFailed(kD)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(DD) {
        this.budget.record(DD), this.applyFps()
      }
      grabFailed(DD) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", DD);
        !(DD instanceof DOMException && "InvalidStateError" === DD.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${DD instanceof Error?DD.message:String(DD)}`))
      }
      applyFps() {
        const DD = this.budgetedFps();
        if (DD === this.captureFps) return;
        this.captureFps = DD, this.frameLimiter.setMaxFps(DD);
        const JD = this.budgetMsPerSecond > 0 && this.budget.paused;
        JD !== this.paused && (this.paused = JD, this.events.pausedChanged(JD, this.budget.averageCostMs), JD && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var rJ = FD(1578);
    class GJ {
      constructor(DD) {
        this.events = DD, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var DD;
        const JD = (0, rJ.ab)().gameRender();
        if (null === JD || JD.canvas === this.canvas) return JD;
        const FD = null !== this.canvas;
        return this.canvas = JD.canvas, this.observe(JD.canvas, null !== (DD = JD.contextEvents) && void 0 !== DD ? DD : JD.canvas), FD ? this.events.onCanvasSwapped(JD) : this.events.onFirstCanvas(JD), JD
      }
      stop() {
        var DD, JD;
        null === (DD = this.resizeObserver) || void 0 === DD || DD.disconnect(), null === (JD = this.listeners) || void 0 === JD || JD.abort()
      }
      observe(DD, JD) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: FD
        } = this.listeners;
        JD.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: FD
        }), JD.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: FD
        });
        const kD = DD.getBoundingClientRect();
        this.size = {
          width: Math.round(kD.width),
          height: Math.round(kD.height)
        }, this.resizeObserver = new ResizeObserver((DD => {
          const JD = DD[DD.length - 1].contentRect,
            FD = {
              width: Math.round(JD.width),
              height: Math.round(JD.height)
            };
          0 !== FD.width && 0 !== FD.height && (this.size = FD, this.events.onResized(FD))
        })), this.resizeObserver.observe(DD)
      }
    }
    const BJ = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      LJ = 12e4;
    class SJ extends Error {
      constructor(DD, JD) {
        super(JD), this.reason = DD
      }
    }
    class fJ {
      constructor(DD, JD, FD, kD, sD) {
        this.access = DD, this.uploadToken = JD, this.transport = FD, this.callbacks = kD, this.options = sD, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(DD) {
        return this.segments.has(DD)
      }
      open(DD, JD) {
        this.segments.set(DD, {
          journalId: DD,
          sequence: JD,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(DD, JD) {
        const FD = this.segments.get(DD);
        if (void 0 !== FD) {
          FD.parts.push(JD), FD.bytes += JD.bytes.byteLength, !FD.cut && null === FD.totalParts && FD.bytes > this.options.maxHeldBytes / 2 && (FD.cut = !0, this.callbacks.cut());
          for (const DD of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(DD, "byteCap"), this.downUntilMs = this.options.nowMs() + LJ
          }
          this.pump()
        }
      }
      close(DD, JD) {
        const FD = this.segments.get(DD);
        void 0 !== FD && (FD.totalParts = JD, this.pump())
      }
      forget(DD) {
        this.segments.delete(DD)
      }
      releaseAll() {
        for (const DD of this.segments.values()) DD.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: DD.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let DD = 0;
        for (const JD of this.segments.values()) DD += JD.bytes;
        return DD
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let JD = this.nextWork(); null !== JD; JD = this.nextWork()) try {
            await this.advance(JD)
          } catch (DD) {
            const FD = DD instanceof SJ ? DD.reason : "unreachable",
              kD = "unreachable" === FD || "refused" === FD;
            console.warn(`Session replay part joiner failed on video segment ${JD.sequence}; uploading ${kD?"every held segment":"it"} straight to storage.`, DD), "unreachable" === FD && (this.downUntilMs = this.options.nowMs() + LJ);
            for (const sD of kD ? [...this.segments.values()] : [JD]) this.handBack(sD, FD)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const DD of this.segments.values())
          if (DD.sentParts < DD.parts.length || DD.totalParts === DD.parts.length) return DD;
        return null
      }
      async advance(DD) {
        if (DD.sentParts < DD.parts.length) return this.expectHeld(await this.sendPart(DD, DD.parts[DD.sentParts])), void DD.sentParts++;
        for (let JD = 0; this.owns(DD.journalId); JD++) {
          const FD = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: DD.sequence,
            parts: DD.parts.length
          })));
          if (!this.owns(DD.journalId)) return;
          if ("stored" === FD.outcome && FD.stored.parts === DD.parts.length) return this.segments.delete(DD.journalId), void this.callbacks.stored(DD.journalId, DD.sequence, FD.stored);
          if ("missing" !== FD.outcome || JD >= 2) throw this.failure(FD);
          for (const JD of FD.parts) {
            if (!this.owns(DD.journalId)) return;
            const FD = DD.parts[JD];
            if (void 0 === FD) throw new SJ("missing", `the joiner asked for part ${JD} of ${DD.parts.length}`);
            this.expectHeld(await this.sendPart(DD, FD))
          }
        }
      }
      sendPart(DD, JD) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: DD.sequence,
          index: JD.index,
          meta: {
            ...JD.meta,
            startMs: Math.round(JD.meta.startMs),
            endMs: Math.round(JD.meta.endMs)
          },
          completeUntilUs: JD.completeUntilUs
        }, JD.bytes)))
      }
      expectHeld(DD) {
        if ("buffered" !== DD.outcome) throw this.failure(DD)
      }
      failure(DD) {
        if ("refused" === DD.outcome) return this.refused = !0, new SJ("refused", `refused: ${DD.reason}`);
        const JD = "stored" === DD.outcome ? "shortStored" : "missing" === DD.outcome ? "missing" : "closed";
        return new SJ(JD, `answered ${DD.outcome}`)
      }
      async request(DD) {
        for (let FD = 1;; FD++) {
          try {
            return await DD()
          } catch (JD) {
            if (FD >= 3) throw JD
          }
          await this.options.wait(1e3 * 2 ** (FD - 1))
        }
      }
      handBack(DD, JD) {
        this.segments.delete(DD.journalId) && (this.stats.handBacks[JD]++, this.callbacks.handBack(DD.journalId, DD.sequence, DD.parts, DD.totalParts))
      }
    }
    const nJ = iD.b;
    class qJ {
      constructor(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = DD, this.uploadToken = JD, this.nextTelemetrySequence = FD, this.queuedDomAfter = kD, this.nowMs = sD, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(DD, JD, FD, kD, sD) {
        const UD = this.segment(DD, JD, FD, kD);
        if (void 0 === sD) return void this.request(UD, 0);
        const xD = sD.then((() => {
          this.stopped || this.segments.get(cJ(DD, JD)) !== UD || UD.requested || this.request(UD, 0), this.videoDue === xD && (this.videoDue = null)
        }));
        this.videoDue = xD
      }
      async takeDom(DD) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, DD);
        const JD = this.dom;
        if ((null === JD || void 0 === JD ? void 0 : JD.sequence) !== DD) return;
        this.dom = null;
        const FD = await JD.upload;
        return void 0 !== FD && IJ(FD, this.nowMs()) ? FD.upload : void 0
      }
      async get(DD, JD, FD, kD, sD) {
        const UD = this.segment(DD, JD, FD, sD),
          xD = UD.requests.find((DD => kD >= DD.first && kD < DD.end));
        if (void 0 === this.valid(UD, kD) && void 0 !== xD) {
          const DD = await xD.answer.catch((() => null));
          if (null !== DD && "rejected" in DD) return DD
        }
        let dD = this.valid(UD, kD);
        if (void 0 === dD) {
          const DD = await this.request(UD, kD).answer;
          if ("rejected" in DD) return DD;
          dD = DD[0]
        }
        return dD
      }
      takeTelemetry(DD) {
        const JD = this.telemetry;
        if ((null === JD || void 0 === JD ? void 0 : JD.sequence) === DD) return this.telemetry = null, IJ(JD.held, this.nowMs()) ? JD.held.target : void 0
      }
      peek(DD, JD, FD) {
        const kD = this.segments.get(cJ(DD, JD));
        return void 0 === kD ? void 0 : this.valid(kD, FD)
      }
      expire(DD, JD, FD) {
        const kD = this.segments.get(cJ(DD, JD)),
          sD = null === kD || void 0 === kD ? void 0 : kD.held.get(FD);
        if (void 0 !== kD && void 0 !== sD)
          for (const [UD, xD] of kD.held) xD.expiresAtMs <= sD.expiresAtMs && kD.held.delete(UD)
      }
      stop() {
        this.stopped = !0
      }
      forget(DD, JD) {
        this.segments.delete(cJ(DD, JD))
      }
      segment(DD, JD, FD, kD) {
        const sD = cJ(DD, JD);
        let UD = this.segments.get(sD);
        return void 0 === UD && (UD = {
          kind: DD,
          sequence: JD,
          contentType: FD,
          slots: kD,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(sD, UD)), UD
      }
      valid(DD, JD) {
        const FD = DD.held.get(JD);
        return void 0 !== FD && IJ(FD, this.nowMs()) ? FD.target : void 0
      }
      telemetryToAskFor() {
        const DD = this.nextTelemetrySequence(),
          JD = this.telemetry;
        return this.telemetryAsked === DD || null !== JD && JD.sequence === DD && IJ(JD.held, this.nowMs()) ? null : DD
      }
      domToAskFor() {
        var DD;
        const JD = this.queuedDomAfter(this.domTaken);
        return null === JD || JD.sequence === (null === (DD = this.dom) || void 0 === DD ? void 0 : DD.sequence) ? null : JD
      }
      request(DD, JD) {
        const FD = JD < DD.slots.count ? DD.slots.count : JD + 1,
          kD = this.nowMs();
        DD.requested = !0;
        const sD = "video" === DD.kind ? this.telemetryToAskFor() : null;
        null !== sD && (this.telemetryAsked = sD);
        const UD = "video" === DD.kind ? this.domToAskFor() : null,
          xD = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: DD.kind,
            sequence: DD.sequence,
            contentType: DD.contentType,
            parts: {
              first: JD,
              count: FD - JD,
              maxBytes: DD.slots.maxBytes
            },
            ...null === sD ? {} : {
              nextTelemetry: {
                sequence: sD,
                maxBytes: nJ
              }
            },
            ...null === UD ? {} : {
              dom: UD
            }
          });
        if (null !== UD) {
          const DD = xD.then((DD => {
            if ("rejected" in DD || void 0 === DD.domUpload) return;
            const {
              expiresInSecs: JD,
              ...FD
            } = DD.domUpload;
            return {
              upload: FD,
              expiresAtMs: kD + 1e3 * JD
            }
          }), (() => {
            var DD;
            (null === (DD = this.dom) || void 0 === DD ? void 0 : DD.sequence) === UD.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: UD.sequence,
            upload: DD
          }
        }
        const dD = xD.then((FD => {
            var UD, xD;
            if ("rejected" in FD) return FD;
            const dD = kD + 1e3 * FD.expiresInSecs;
            FD.targets.forEach(((FD, kD) => {
              DD.held.set(JD + kD, {
                target: FD,
                expiresAtMs: dD
              })
            }));
            return null !== sD && sD >= this.nextTelemetrySequence() && (null !== (UD = null === (xD = this.telemetry) || void 0 === xD ? void 0 : xD.sequence) && void 0 !== UD ? UD : -1) <= sD && void 0 !== FD.telemetryTarget && (this.telemetry = {
              sequence: sD,
              held: {
                target: FD.telemetryTarget,
                expiresAtMs: dD
              }
            }), FD.targets
          })),
          uD = {
            first: JD,
            end: FD,
            answer: dD
          };
        DD.requests.push(uD);
        const pD = () => {
          DD.requests.splice(DD.requests.indexOf(uD), 1), null !== sD && this.telemetryAsked === sD && (this.telemetryAsked = null)
        };
        return dD.then(pD, pD), uD
      }
    }

    function IJ(DD, JD) {
      return DD.expiresAtMs - 6e4 > JD
    }

    function cJ(DD, JD) {
      return `${DD}:${JD}`
    }
    const CJ = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function ZJ(DD) {
      return new Promise((JD => {
        const FD = () => {
            clearTimeout(kD), window.removeEventListener("online", FD), JD()
          },
          kD = setTimeout(FD, DD);
        window.addEventListener("online", FD)
      }))
    }
    const VJ = ["video", "dom"],
      bJ = "video",
      TJ = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      iJ = "an earlier part of its segment was dropped",
      mJ = new Set([403, 408, 409, 429]),
      KJ = new Set(["RequestTimeout", "IncompleteBody"]);
    class EJ {
      constructor(DD, JD, FD, kD) {
        this.transport = DD, this.uploadToken = JD, this.options = FD, this.callbacks = kD, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new qJ(DD, JD, (() => {
          var DD;
          return null !== (DD = this.nextSequence.get("telemetry")) && void 0 !== DD ? DD : 0
        }), (DD => {
          const JD = this.queue.find((JD => "dom" === JD.kind && JD.sequence > DD));
          return void 0 === JD ? null : {
            sequence: JD.sequence,
            byteLength: JD.bytes.byteLength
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
        return this.queue.map((DD => {
          let {
            kind: JD,
            sequence: FD,
            meta: kD
          } = DD;
          return {
            kind: JD,
            sequence: FD,
            meta: kD
          }
        }))
      }
      openSegment(DD, JD, FD, kD) {
        const sD = this.takeSequence(DD);
        return this.prefetchTargets(DD, sD, JD, FD, kD), sD
      }
      prefetchTargets(DD, JD, FD, kD, sD) {
        this.stopped || this.targets.prefetch(DD, JD, FD, kD, sD)
      }
      peekTarget(DD, JD, FD) {
        return this.targets.peek(DD, JD, FD)
      }
      closeSegment(DD, JD) {
        this.targets.forget(DD, JD), DD === bJ && this.brokenSegments.delete(JD)
      }
      enqueue(DD) {
        var JD, FD, kD;
        const sD = null !== (JD = null !== (FD = null === (kD = DD.part) || void 0 === kD ? void 0 : kD.sequence) && void 0 !== FD ? FD : DD.sequence) && void 0 !== JD ? JD : null;
        if (this.stopped) return this.callbacks.onDropped(DD, "uploader stopped", sD), null;
        if (null !== sD && DD.kind === bJ && this.brokenSegments.has(sD)) return this.callbacks.onDropped(DD, iJ, sD), null;
        "still" === DD.kind && this.removeQueued(DD.kind);
        const UD = {
            ...DD,
            sequence: null !== sD && void 0 !== sD ? sD : this.takeSequence(DD.kind)
          },
          xD = this.queue.findIndex(((JD, FD) => (FD > 0 || !this.uploadInFlight) && TJ[JD.kind] > TJ[DD.kind]));
        return this.queue.splice(-1 === xD ? this.queue.length : xD, 0, UD), this.queuedBytes += DD.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(UD) ? UD.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const DD of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= DD.bytes.byteLength, this.callbacks.onDropped(DD, "uploader stopped", DD.sequence)
      }
      takeSequence(DD) {
        var JD;
        const FD = null !== (JD = this.nextSequence.get(DD)) && void 0 !== JD ? JD : 0;
        return this.nextSequence.set(DD, FD + 1), FD
      }
      removeQueued(DD) {
        for (let JD = this.queue.length - 1; JD >= (this.uploadInFlight ? 1 : 0); JD--)
          if (this.queue[JD].kind === DD) {
            const [DD] = this.queue.splice(JD, 1);
            this.queuedBytes -= DD.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const DD of VJ)
          for (const JD of [!1, !0])
            for (let FD = this.uploadInFlight ? 1 : 0; FD < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const kD = this.queue[FD];
              if (kD.kind !== DD || !0 === kD.dropLast && !JD) {
                FD++;
                continue
              }
              const [sD] = this.queue.splice(FD, 1);
              this.queuedBytes -= sD.bytes.byteLength, this.callbacks.onDropped(sD, "backlog over cap", sD.sequence), this.segmentBroken(sD)
            }
      }
      segmentBroken(DD) {
        if (void 0 !== DD.part && DD.kind === bJ) {
          this.brokenSegments.add(DD.sequence);
          for (let JD = this.queue.length - 1; JD >= (this.uploadInFlight ? 1 : 0); JD--) {
            const FD = this.queue[JD];
            FD.kind === bJ && void 0 !== FD.part && FD.sequence === DD.sequence && (this.queue.splice(JD, 1), this.queuedBytes -= FD.bytes.byteLength, this.callbacks.onDropped(FD, iJ, FD.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const DD = this.queue[0];
            this.uploadInFlight = !0;
            const JD = await this.upload(DD);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= DD.bytes.byteLength, "uploaded" !== JD.type ? (this.callbacks.onDropped(DD, JD.reason, DD.sequence), this.segmentBroken(DD), "refused" !== JD.type || this.stopped || "telemetry" !== DD.kind || (console.warn(`Session replay uploads refused (${JD.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(JD.reason))) : this.callbacks.onUploaded(DD, DD.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(DD) {
        let JD = null,
          FD = 0;
        for (let sD = 1;; sD++) {
          try {
            if (null === JD) {
              const FD = await this.requestTarget(DD);
              if ("rejected" in FD) {
                if (!FD.retryable) return {
                  type: "refused",
                  reason: FD.reason
                };
                throw new Error(`rejected for now: ${FD.reason}`)
              }
              JD = FD
            }
            try {
              "put" === JD.type ? await this.transport.put(JD.url, DD.bytes, DD.contentType, JD.ifNoneMatch) : await this.transport.post(JD.target, DD.bytes, DD.contentType)
            } catch (kD) {
              if (kD instanceof AD.b && null !== kD.status && kD.status < 500 && !mJ.has(kD.status) && (null === kD.storageCode || !KJ.has(kD.storageCode))) return console.warn(`Session replay ${DD.kind} segment ${DD.sequence} refused by storage:`, kD), {
                type: "dropped",
                reason: kD.message
              };
              throw kD
            }
            return {
              type: "uploaded"
            }
          } catch (kD) {
            const sD = kD instanceof Error ? kD.message : String(kD),
              UD = void 0 === DD.part ? "" : ` part ${DD.part.index}`;
            if (console.warn(`Session replay ${DD.kind} segment ${DD.sequence}${UD} upload failed:`, kD), kD instanceof AD.b && (403 === kD.status && (JD = null, void 0 !== DD.part && this.targets.expire(DD.kind, DD.sequence, DD.part.index)), ++FD >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: sD
            }
          }
          const UD = Math.min(3e4, this.options.baseBackoffMs * 2 ** (sD - 1));
          if (await this.options.wait(UD * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(DD) {
        const {
          part: JD
        } = DD;
        if (void 0 !== JD) {
          const FD = await this.targets.get(DD.kind, DD.sequence, DD.contentType, JD.index, JD.slots);
          return "rejected" in FD ? FD : {
            type: "post",
            target: FD
          }
        }
        const FD = "dom" === DD.kind ? await this.targets.takeDom(DD.sequence) : void 0;
        if (void 0 !== FD) return {
          type: "put",
          url: FD.uploadUrl,
          ifNoneMatch: FD.ifNoneMatch
        };
        const kD = "telemetry" === DD.kind && DD.bytes.byteLength <= nJ ? this.targets.takeTelemetry(DD.sequence) : void 0;
        if (void 0 !== kD) return {
          type: "post",
          target: kD
        };
        const sD = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: DD.kind,
          sequence: DD.sequence,
          contentType: DD.contentType,
          byteLength: DD.bytes.byteLength
        });
        return "rejected" in sD ? sD : {
          type: "put",
          url: sD.uploadUrl,
          ifNoneMatch: sD.ifNoneMatch
        }
      }
    }

    function YJ(DD) {
      return 8 + DD
    }
    class MJ {
      constructor(DD, JD, FD, kD, sD) {
        let UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = DD, this.slots = JD, this.manifest = FD, this.journal = kD, this.cut = sD, this.joiner = UD, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(DD, JD) {
        switch (DD.type) {
          case "videoSegmentOpened": {
            var FD, kD;
            if (null !== (FD = this.joiner) && void 0 !== FD && FD.accepting) {
              var sD;
              const JD = this.uploader.takeSequence("video");
              this.joiner.open(DD.journalId, JD), this.openJournalId = DD.journalId, null === (sD = this.journal) || void 0 === sD || sD.videoQueued(DD.journalId, JD);
              break
            }
            const UD = this.uploader.openSegment("video", "video/mp4", this.slots, JD);
            this.segments.set(DD.journalId, {
              sequence: UD,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = DD.journalId, null === (kD = this.journal) || void 0 === kD || kD.videoQueued(DD.journalId, UD);
            break
          }
          case "videoPart": {
            var UD;
            if (null !== (UD = this.joiner) && void 0 !== UD && UD.owns(DD.journalId)) {
              const {
                index: JD,
                bytes: FD,
                meta: kD,
                completeUntilUs: sD,
                completeUntilIndex: UD
              } = DD;
              this.joiner.addPart(DD.journalId, {
                index: JD,
                bytes: FD,
                meta: kD,
                completeUntilUs: sD,
                completeUntilIndex: UD
              });
              break
            }
            const JD = this.segments.get(DD.journalId);
            void 0 !== JD && this.enqueuePart(DD.journalId, JD.sequence, DD);
            break
          }
          case "videoSegmentClosed": {
            var xD;
            if (null !== (xD = this.joiner) && void 0 !== xD && xD.owns(DD.journalId)) {
              var dD;
              if (this.openJournalId === DD.journalId && (this.openJournalId = null), DD.parts > 0) this.joiner.close(DD.journalId, DD.parts);
              else this.joiner.forget(DD.journalId), null === (dD = this.journal) || void 0 === dD || dD.videoSettled(DD.journalId);
              break
            }
            const JD = this.segments.get(DD.journalId);
            if (void 0 === JD) break;
            JD.totalParts = DD.parts, this.openJournalId === DD.journalId && (this.openJournalId = null), this.maybeDone(DD.journalId, JD);
            break
          }
        }
      }
      joinedStored(DD, JD, FD) {
        this.manifest.setVideoSegment(JD, FD.meta, null), this.storedWhole.set(JD, DD)
      }
      joinedHandedBack(DD, JD, FD, kD) {
        const sD = {
          sequence: JD,
          settledParts: 0,
          totalParts: kD,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(DD, sD), this.uploader.prefetchTargets("video", JD, "video/mp4", this.slots);
        for (const UD of FD) this.enqueuePart(DD, JD, UD)
      }
      enqueuePart(DD, JD, FD) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: FD.bytes,
          meta: {
            type: "video",
            meta: FD.meta,
            journalId: DD,
            index: FD.index,
            completeUntilUs: FD.completeUntilUs,
            completeUntilIndex: FD.completeUntilIndex
          },
          part: {
            sequence: JD,
            index: FD.index,
            slots: this.slots
          }
        })
      }
      landed(DD, JD) {
        if (null !== DD.completeUntilUs && DD.meta.endMs > DD.meta.startMs) {
          var FD, kD;
          const sD = this.segments.get(DD.journalId);
          void 0 !== sD && (sD.landedParts = DD.index + 1), this.manifest.setVideoSegment(JD, DD.meta, DD.index + 1), null === (FD = this.journal) || void 0 === FD || FD.videoPartLanded(DD.journalId, {
            partsLanded: DD.index + 1,
            completeUntilUs: DD.completeUntilUs,
            meta: DD.meta
          }, null !== (kD = DD.completeUntilIndex) && void 0 !== kD ? kD : 0)
        }
        this.settled(DD)
      }
      dropped(DD) {
        this.settled(DD), DD.journalId === this.openJournalId && DD.journalId !== this.cutJournalId && (this.cutJournalId = DD.journalId, this.cut())
      }
      listed(DD, JD) {
        if (null !== JD)
          for (const [kD, sD] of this.segments) sD.sequence === DD && (sD.listedParts = Math.max(sD.listedParts, JD), this.maybeDone(kD, sD));
        else {
          const JD = this.storedWhole.get(DD);
          var FD;
          void 0 !== JD && (this.storedWhole.delete(DD), null === (FD = this.journal) || void 0 === FD || FD.videoSettled(JD))
        }
      }
      settled(DD) {
        const JD = this.segments.get(DD.journalId);
        void 0 !== JD && (JD.settledParts++, this.maybeDone(DD.journalId, JD))
      }
      maybeDone(DD, JD) {
        if (null === JD.totalParts || JD.settledParts < JD.totalParts) return;
        const FD = JD.listedParts >= JD.landedParts;
        var kD, sD;
        JD.uploaded || (JD.uploaded = !0, this.uploader.closeSegment("video", JD.sequence), FD || null === (kD = this.journal) || void 0 === kD || kD.videoUploaded(DD));
        FD && (this.segments.delete(DD), null === (sD = this.journal) || void 0 === sD || sD.videoSettled(DD))
      }
    }
    var NJ = FD(5830),
      aJ = FD(7022),
      RJ = FD(6992);
    const HJ = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (oJ = 64, gJ = CD.j, 9 + oJ * YJ(gJ))
    };
    var oJ, gJ;
    const vJ = {
        msPerSecond: UD.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: UD.desktop.captureFrameCostFloorMs
      },
      PJ = {
        count: 1,
        maxBytes: HJ.maxBytes
      };
    class lJ {
      constructor(DD, JD) {
        this.deps = DD, this.videoStatus = JD, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new GJ({
          onFirstCanvas: DD => {
            void 0 === DD.noVideo ? this.attachToCanvas(DD) : (0, aJ.l)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = DD.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: DD => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== DD.noVideo ? this.videoUnavailable(DD.noVideo) : null !== this.capture && (this.capture.start(DD), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: DD => {
            this.postToWorker({
              type: "resize",
              cssSize: DD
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
      attachToCanvas(DD) {
        const JD = this.deps.videoConfig;
        let FD = null,
          kD = "video";
        if ("recorded_stills" === this.videoStatus ? (FD = () => {
            this.startStills(DD)
          }, kD = "stills") : "no_game" === this.videoStatus && null !== JD && (FD = () => {
            this.startVideo(DD, JD), this.setVideoStatus("not_filmed", null)
          }), null !== FD) try {
          FD()
        } catch (sD) {
          console.warn(`Session replay couldn't start its ${kD}; recording DOM and events without it.`, sD), this.videoUnavailable(`${kD} couldn't start: ${sD instanceof Error?sD.message:String(sD)}`)
        }
      }
      startVideo(DD, JD) {
        var FD, kD, sD;
        const UD = new pJ,
          xD = (0, CD.o)(JD),
          dD = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          uD = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => pD), dD),
          pD = new MJ(this.deps.uploader, xD, this.deps.manifest, this.deps.journal, dD, uD);
        this.beginCapture(UD, pD), this.joiner = uD, this.deps.debug.joiner = null !== (FD = null === uD || void 0 === uD ? void 0 : uD.stats) && void 0 !== FD ? FD : null;
        const zD = (0, HD.getOperatingSystem)(),
          jD = (0, RD.d)();
        this.postToWorker({
          type: "init",
          videoConfig: JD,
          partPlan: {
            ...xD,
            partDurationMs: JD.partDurationMs,
            keyframeIntervalMs: JD.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: JD.softwareEncoderPlatforms.includes(zD),
            preferQualityLatency: "ios" === zD
          },
          journalRecordingId: null !== (kD = null === (sD = this.deps.journal) || void 0 === sD ? void 0 : sD.recordingId) && void 0 !== kD ? kD : null
        });
        const tD = function(DD, JD, FD, kD) {
          const sD = kD && DD.streamGrabEngines.includes(FD) ? "stream" : DD.videoFrameGrabPlatforms.includes(JD) ? "videoFrame" : "bitmap";
          return {
            path: sD,
            frameCostFloorMs: Math.max(DD.captureFrameCostFloorMs, "stream" === sD ? 2.5 : 0, "ios" === JD ? 3.5 : 0)
          }
        }(JD, zD, jD, yJ.isSupported() && !DD.renderer.endsWith("webgpu"));
        this.capture = new hJ(UD, JD.maxFps, {
          msPerSecond: JD.captureBudgetMsPerSecond,
          frameCostFloorMs: tD.frameCostFloorMs
        }, {
          path: tD.path,
          maxMacroblocks: JD.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: DD => {
            this.endVideo(), this.videoStopped("stopped_error", DD)
          },
          pausedChanged: RJ.h
        }), this.capture.start(DD)
      }
      startStills(DD) {
        const JD = new pJ,
          FD = new MJ(this.deps.uploader, PJ, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(JD, FD), this.postToWorker({
          type: "stillsInit",
          plan: HJ
        }), this.capture = new hJ(JD, 2, vJ, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: DD => {
            this.endVideo(), this.videoStopped("stopped_error", DD)
          },
          pausedChanged: RJ.h
        }), this.capture.start(DD)
      }
      beginCapture(DD, JD) {
        DD.onmessage = DD => {
          this.onWorkerMessage(DD.data, JD)
        }, DD.onerror = JD => {
          console.error("Session replay video worker error.", JD.message), this.worker === DD && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${JD.message||"it didn't load"}`))
        }, this.worker = DD, this.uploads = JD, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(DD, JD, FD) {
        return new fJ(DD, this.deps.recording.uploadToken, new JJ(DD.url), {
          stored: (DD, FD, kD) => {
            JD().joinedStored(DD, FD, kD), this.deps.pageExit.segmentLanded()
          },
          handBack: (DD, FD, kD, sD) => {
            JD().joinedHandedBack(DD, FD, kD, sD)
          },
          cut: FD
        }, {
          wait: ZJ,
          nowMs: Date.now,
          maxHeldBytes: BJ[this.deps.platformType]
        })
      }
      onWorkerMessage(DD, JD) {
        var FD, kD, sD, UD;
        switch (DD.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), JD.onWorkerMessage(DD, "videoSegmentOpened" === DD.type ? null === (FD = this.deps.dom()) || void 0 === FD ? void 0 : FD.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(DD, document.hidden);
            break;
          case "stats":
            sD = this.deps.debug, UD = DD.stats, sD.workerStats.push(UD), sD.workerStats.length > 120 && sD.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(DD.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = DD.level, null === (kD = this.capture) || void 0 === kD || kD.setMaxFps(DD.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, VD.e)(),
              level: DD.level,
              maxFps: DD.maxFps,
              reason: DD.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${DD.level} (${DD.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(DD.reason)
        }
      }
      videoUnavailable(DD) {
        var JD, FD;
        null === (JD = this.capture) || void 0 === JD || JD.stop(), this.capture = null, null === (FD = this.worker) || void 0 === FD || FD.terminate(), this.worker = null, this.videoStopped("stopped_error", DD)
      }
      videoStopped(DD, JD) {
        (0, aJ.l)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = JD, "stopped_error" === DD && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(DD, JD))
      }
      setVideoStatus(DD, JD) {
        this.videoStatus = DD, (0, aJ.l)(DD) || (0, NJ.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, RJ.l)(DD, JD)
      }
      maybeLogStats(DD) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const JD = Math.round(1e3 * DD.encodedFrames / DD.windowMs);
        console.warn(`Session replay stats: ${JD} fps encoded, ${DD.encodeWidth}x${DD.encodeHeight} ${DD.hardwareAcceleration}`)
      }
      onCellular() {
        (0, aJ.l)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var DD;
        null === (DD = this.capture) || void 0 === DD || DD.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const JD = this.worker;
        this.worker = null, setTimeout((() => {
          null === JD || void 0 === JD || JD.terminate()
        }), 15e3)
      }
      postToWorker(DD) {
        var JD;
        null === (JD = this.worker) || void 0 === JD || JD.postMessage(DD)
      }
    }
    const OJ = 3 * iD.b / 4,
      QJ = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var XJ = FD(42576);
    const wJ = {
        count: 1,
        maxBytes: CD.j
      },
      WJ = "image/jpeg";
    class AJ {
      constructor(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iD.d;
        this.uploader = DD, this.manifest = JD, this.relay = FD, this.keepalive = kD, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(DD, JD) {
        let {
          bytes: FD,
          small: kD,
          atMs: sD
        } = DD;
        const UD = FD.byteLength <= wJ.maxBytes ? FD : kD;
        null !== UD && (this.latest = {
          bytes: UD,
          small: kD,
          atMs: sD
        }, JD && this.upload())
      }
      upload() {
        var DD, JD;
        const FD = this.latest;
        if (this.stopped || null === FD || FD.atMs <= (null !== (DD = null === (JD = this.queued) || void 0 === JD ? void 0 : JD.atMs) && void 0 !== DD ? DD : -1 / 0)) return;
        const kD = this.takeSequence();
        this.queued = {
          atMs: FD.atMs,
          sequence: kD
        }, this.uploader.enqueue({
          kind: "still",
          contentType: WJ,
          bytes: FD.bytes,
          meta: {
            type: "still",
            atMs: FD.atMs,
            sequence: kD
          },
          part: {
            sequence: kD,
            index: 0,
            slots: wJ
          }
        })
      }
      landed(DD) {
        this.manifest.setStill(DD.atMs, DD.sequence), this.uploader.closeSegment("still", DD.sequence)
      }
      dropped(DD) {
        this.uploader.closeSegment("still", DD.sequence)
      }
      beacon() {
        var DD, JD, FD, kD;
        const sD = this.latest;
        if (this.stopped || null === sD || sD.atMs <= (null !== (DD = null === (JD = this.manifest.contents.still) || void 0 === JD ? void 0 : JD.atMs) && void 0 !== DD ? DD : -1 / 0)) return;
        const UD = (null === (FD = this.queued) || void 0 === FD ? void 0 : FD.atMs) === sD.atMs ? this.queued : null;
        if (null !== UD && this.keepalive.isInFlight(WJ)) return void this.manifest.setStill(sD.atMs, UD.sequence);
        const xD = null !== (kD = null === UD || void 0 === UD ? void 0 : UD.sequence) && void 0 !== kD ? kD : this.nextSequence,
          dD = this.uploader.peekTarget("still", xD, 0);
        if (void 0 !== dD)
          for (const uD of [sD.bytes, sD.small])
            if (null !== uD && this.sendBeacon(dD, uD)) return null === UD && this.takeSequence(), void this.manifest.setStill(sD.atMs, xD)
      }
      sendBeacon(DD, JD) {
        var FD, kD;
        const sD = null !== (FD = null === (kD = this.relay) || void 0 === kD ? void 0 : kD.beacon({
          method: "POST",
          url: DD.url,
          fields: DD.fields
        }, JD, WJ, this.keepalive)) && void 0 !== FD ? FD : null;
        if (null !== sD) return sD;
        const {
          form: UD,
          byteLength: xD
        } = (0, XJ.d)(DD, JD, WJ);
        return this.keepalive.sendUploadBeacon(DD.url, UD, xD)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const DD = this.nextSequence++;
        return this.prefetchNext(), DD
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, WJ, wJ)
      }
    }
    var DF = FD(7008),
      JF = FD(42578),
      FF = FD(42581),
      kF = FD(42601),
      sF = FD(9341),
      UF = FD(9349);

    function xF(DD) {
      return 50 * Math.floor(DD / 50)
    }
    class dF {
      constructor() {
        this.writer = new sF.e((0, VD.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(DD, JD, FD) {
        null !== DD && (this.setActionBits(DD.getActionBits(), (0, VD.e)()), this.setPointerLocked(DD.isPointerLocked(), (0, VD.e)()), this.unsubscribers.push(DD.onKey(((DD, JD, kD, sD, UD, xD) => {
          const dD = (0, UF.i)(DD);
          UD || !FD ? this.writer.writeKey(xF(xD), dD, JD, kD, sD) : 0 !== dD && null === (0, UF.j)(DD) && this.writer.writeKey(xF(xD), 0, JD, kD, sD)
        })), DD.onActions(((DD, JD) => {
          this.setActionBits(DD, JD)
        })), DD.onPointerLock(((DD, JD) => {
          this.setPointerLocked(DD, JD)
        })))), this.unsubscribers.push((0, rJ.R)((() => {
          const DD = (0, rJ.i)();
          this.writer.writeFrame((0, VD.e)() - DD, DD), this.framesSinceFpsSample++, JD()
        })))
      }
      writeState(DD, JD) {
        this.writer.writeState((0, VD.e)(), {
          backingWidth: DD.canvas.width,
          backingHeight: DD.canvas.height,
          cssWidth: DD.cssWidth,
          cssHeight: DD.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: DD.renderer,
          pingMs: DD.pingMs,
          hidden: JD,
          qualityLevel: DD.qualityLevel
        })
      }
      writeEvent(DD) {
        this.writer.writeEvent((0, VD.e)(), DD)
      }
      sampleFps() {
        const DD = performance.now(),
          JD = DD - this.lastFpsSampleMs,
          FD = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = DD, this.framesSinceFpsSample = 0, 0 === FD || JD <= 0 ? null : 1e3 * FD / JD
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const DD = this.writer.chunkStartMs,
          JD = (0, VD.e)(),
          FD = this.writer.takeChunk(JD);
        return 0 !== this.actionBits && this.writer.writeActions(JD, this.actionBits), this.pointerLocked && this.writer.writeEvent(JD, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: FD,
          startMs: DD,
          endMs: JD
        }
      }
      stop() {
        for (const DD of this.unsubscribers) DD();
        this.unsubscribers = []
      }
      setPointerLocked(DD, JD) {
        DD !== this.pointerLocked && (this.pointerLocked = DD, this.writer.writeEvent(JD, DD ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(DD, JD) {
        DD !== this.actionBits && (this.actionBits = DD, this.writer.writeActions(xF(JD), DD))
      }
    }
    var uF = FD(42604);
    class pF {
      constructor(DD, JD) {
        var FD;
        this.recording = DD, this.telemetry = new dF, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const kD = JD.dryRun ? null : null !== (FD = DD.partJoiner) && void 0 !== FD ? FD : null,
          sD = null === kD ? null : (0, WD.h)(FJ(kD)),
          xD = JD.dryRun ? new XJ.b : new XJ.c((0, TD.d)().segmentUploadUrl, {
            relay: sD
          }),
          dD = JD.dryRun ? function(DD) {
            var JD, FD, kD, sD;
            const xD = UD[DD],
              dD = lD("replayLowMemoryFps");
            return {
              ...xD,
              maxFps: null !== (JD = lD("replayMaxFps")) && void 0 !== JD ? JD : xD.maxFps,
              maxMacroblocks: null !== (FD = lD("replayMaxMacroblocks")) && void 0 !== FD ? FD : xD.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (kD = lD("replayCaptureBudgetMs")) && void 0 !== kD ? kD : xD.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (sD = lD("replayCaptureCostFloorMs")) && void 0 !== sD ? sD : xD.captureFrameCostFloorMs,
              softwareEncoderPlatforms: OD("replayEncoder", "software", "hardware", xD.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: OD("replayGrab", "videoFrame", "bitmap", xD.videoFrameGrabPlatforms),
              streamGrabEngines: QD(xD.streamGrabEngines),
              lowMemoryVideo: null === dD ? xD.lowMemoryVideo : {
                ...xD.lowMemoryVideo,
                maxFps: dD
              }
            }
          }(JD.platformType) : DD.videoConfig && (pD = DD.videoConfig, zD = JD.platformType, {
            ...UD[zD],
            ...pD
          });
        var pD, zD;
        const jD = (0, aJ.c)(dD);
        this.videoConfig = dD && (0, aJ.f)(dD), (0, NJ.k)((0, aJ.l)(jD) ? "video" : "dom_only", DD), this.manifest = new MD(DD.recordingId, DD.uploadToken, !JD.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: DD.expiresAtMs - 6e4,
          onSend: DD => {
            var JD;
            null === (JD = this.journal) || void 0 === JD || JD.manifestSent(DD)
          },
          onListed: DD => {
            let {
              list: JD,
              value: FD
            } = DD;
            var kD, sD;
            if ("videoSegments" === JD) null === (kD = this.video.uploads) || void 0 === kD || kD.listed(FD.sequence, null !== (sD = FD.parts) && void 0 !== sD ? sD : null);
            else if ("telemetrySegments" === JD) {
              var UD;
              null === (UD = this.journal) || void 0 === UD || UD.telemetrySettled(FD.sequence)
            } else {
              var xD;
              null === (xD = this.journal) || void 0 === xD || xD.domSettled(FD.sequence)
            }
          }
        }), !JD.dryRun && kF.d.supported && (this.journal = new UJ(new kF.d, DD, this.manifest.contents, (0, TD.d)())), this.debug = function() {
          const DD = {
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
          return window.sessionReplayDebug = DD, DD
        }(), this.uploader = new EJ(xD, DD.uploadToken, {
          ...CJ,
          maxBacklogBytes: QJ[JD.platformType],
          wait: ZJ
        }, {
          onUploaded: (DD, JD) => {
            var FD;
            this.debug.uploadedBytesByKind[DD.kind] = (null !== (FD = this.debug.uploadedBytesByKind[DD.kind]) && void 0 !== FD ? FD : 0) + DD.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(DD.meta, JD, DD.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (DD, JD, FD) => {
            var kD;
            if (console.warn(`Session replay dropped a ${DD.kind} segment: ${JD}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === DD.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (kD = this.video.uploads) || void 0 === kD || kD.dropped(DD.meta);
            else if ("still" === DD.meta.type) this.stills.dropped(DD.meta);
            else if ("telemetry" === DD.meta.type && null !== FD) {
              var sD;
              null === (sD = this.journal) || void 0 === sD || sD.telemetrySettled(FD)
            } else if ("dom" === DD.meta.type && null !== FD) {
              var UD;
              null === (UD = this.journal) || void 0 === UD || UD.domSettled(FD)
            }
          },
          onStopped: DD => {
            this.stop(`uploads refused: ${DD}`)
          }
        }), this.stills = new AJ(this.uploader, this.manifest, sD), this.pageExit = new xJ({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var DD, JD;
            null === (DD = this.dom) || void 0 === DD || DD.cut(), null === (JD = this.dom) || void 0 === JD || JD.cutAfterNextBatch()
          },
          postToWorker: DD => {
            this.video.postToWorker(DD)
          },
          writeEvent: DD => {
            this.telemetry.writeEvent(DD)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var DD;
            null === (DD = this.video.joiner) || void 0 === DD || DD.releaseAll()
          }
        }), this.video = new lJ({
          recording: DD,
          videoConfig: this.videoConfig,
          joinerAccess: kD,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: JD.dryRun ? {
            logStats: !0 === gD.h.getItem("replayLogStats")
          } : PD,
          platformType: JD.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, jD);
        const tD = JD.dryRun ? function() {
          var DD;
          const JD = null !== (DD = (0, vD.d)() ? oD.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== DD ? DD : gD.h.getItem("replayPostHogHost");
          return "string" === typeof JD && JD.length > 0 ? {
            apiHost: JD,
            projectApiKey: "dry-run"
          } : null
        }() : DD.posthog;
        if (this.ownFpsMonitor = null === tD ? new uF.e({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, uD.h.subscribe("sessionReplayLowFps", (DD => {
            let {
              low: JD
            } = DD;
            this.isStopped || this.onLowFps(JD)
          })), uD.h.subscribe("sessionReplayStayProgress", (DD => {
            !this.isStopped && this.manifest.updateCurrentStay(DD) && this.manifest.sendSoon()
          })), uD.h.subscribe("sessionReplayGameQuit", (DD => {
            let {
              reasons: JD,
              gameName: FD
            } = DD;
            JD.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(FD) && this.pageExit.sendManifest()
          })), null !== JD.currentGame && (this.listStay(JD.currentGame), uD.h.zj("sessionReplayStayOpened", JD.currentGame.gameNameWithVariation)), this.start(DD.expiresAtMs), this.dom = null, null !== tD) {
          const FD = new ID(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: DD => this.isStopped || this.pageExit.isHiding || document.hidden && !DD
          }, this.journal, new cD.b, JD.dryRun ? null : new aD(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = FD, (0, RJ.c)({
            recording: DD,
            posthog: tD,
            videoStatus: this.video.videoStatus,
            dryRun: JD.dryRun,
            timelineJournal: this.journal,
            onDomBatch: DD => {
              FD.add(DD)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var DD, JD;
        return null !== (DD = null === (JD = this.videoConfig) || void 0 === JD ? void 0 : JD.manifestIntervalMs) && void 0 !== DD ? DD : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(DD) {
        const {
          lobbyName: JD,
          ...FD
        } = DD;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === JD ? FD : {
          ...FD,
          lobbyName: JD
        })
      }
      gameJoined(DD) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(DD), uD.h.zj("sessionReplayStayOpened", DD.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(DD, JD) {
        this.isStopped || (this.manifest.addCreatorGrant(DD, JD), this.manifest.send())
      }
      onLowFps(DD) {
        this.lowFpsOpen = DD, DD && this.manifest.flagCurrentGame("lowFps")
      }
      start(DD) {
        const JD = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var DD;
          this.flushTelemetry(), null === (DD = this.dom) || void 0 === DD || DD.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, DD - Date.now() - 6e4))), this.pageExit.listen(JD), this.telemetry.attach((0, FF.d)(), (() => {
          var DD;
          null === (DD = this.video.capture) || void 0 === DD || DD.onAfterRender()
        }), (0, xD.q)(this.recording));
        for (const FD of ["error", "unhandledrejection"]) window.addEventListener(FD, (DD => {
          (0, JF.b)(DD) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: JD
        });
        (0, aJ.e)((() => {
          this.video.onCellular()
        }), JD), null !== this.journal && (0, DF.e)(JD)
      }
      stop(DD) {
        var JD, FD;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${DD}`), this.debug.stoppedReason = DD, this.lifetime.abort();
          for (const DD of this.timers) clearTimeout(DD);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, RJ.m)(), this.telemetry.stop(), this.flushTelemetry(), null === (JD = this.dom) || void 0 === JD || JD.cut(), null === (FD = this.dom) || void 0 === FD || FD.close(), this.video.endVideo(), this.manifest.send(), (0, NJ.k)("events_only", this.recording)
        }
      }
      onStateTick() {
        var DD, JD;
        const FD = this.video.canvasWatch.check();
        if (null === FD) return;
        const {
          cssSize: kD
        } = this.video.canvasWatch, sD = (0, dD.f)();
        this.telemetry.writeState({
          canvas: null !== (DD = FD.backing) && void 0 !== DD ? DD : FD.canvas,
          cssWidth: kD.width,
          cssHeight: kD.height,
          renderer: FD.renderer,
          pingMs: sD,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= OJ && this.flushTelemetry();
        const UD = this.telemetry.sampleFps(),
          xD = document.hidden ? null : UD;
        if (null === (JD = this.ownFpsMonitor) || void 0 === JD || JD.addSample(xD, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: xD,
            pingMs: sD
          }), null !== this.video.capture) {
          const {
            averageMs: DD,
            fps: JD,
            grabPath: FD
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: DD,
            budgetFps: JD,
            grabPath: FD
          }
        }
      }
      onSegmentUploaded(DD, JD, FD) {
        var kD;
        if ("video" === DD.type) null === (kD = this.video.uploads) || void 0 === kD || kD.landed(DD, JD);
        else if ("still" === DD.type) this.stills.landed(DD);
        else if ("dom" === DD.type) {
          var sD;
          null === (sD = this.journal) || void 0 === sD || sD.domLanded(JD, DD.chunk), this.manifest.addDomSegment({
            sequence: JD,
            ...DD.chunk
          })
        } else {
          var UD;
          null === (UD = this.journal) || void 0 === UD || UD.telemetryLanded(JD, FD, DD.startMs, DD.endMs), this.manifest.addTelemetrySegment(JD, DD.startMs, DD.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: DD,
          startMs: JD,
          endMs: FD
        } = this.telemetry.takeChunk(), kD = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: DD,
          meta: {
            type: "telemetry",
            startMs: JD,
            endMs: FD
          }
        });
        var sD;
        null !== kD && (null === (sD = this.journal) || void 0 === sD || sD.telemetryQueued(kD, DD, JD, FD));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  38263: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD,
      e: () => sD,
      h: () => dD,
      j: () => UD,
      m: () => xD
    });
    const kD = 4194304,
      sD = 16777216,
      UD = 25,
      xD = 4096,
      dD = 8192
  },
  38259: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      f: () => uD,
      j: () => sD,
      m: () => dD,
      o: () => xD,
      q: () => zD,
      r: () => pD,
      t: () => jD
    });
    var kD = FD(38263);
    const sD = "/v1/part",
      UD = "/v1/finish",
      xD = "/v1/release",
      dD = "/v1/relay",
      uD = kD.b,
      pD = 6e4,
      zD = 15e3;

    function jD(DD) {
      return Math.ceil(DD / 16384 * 1e3)
    }
  },
  9341: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => CD,
      h: () => ZD
    });
    var kD = FD(9349);
    const sD = 827609666,
      UD = 2,
      xD = 1,
      dD = 13,
      uD = 1,
      pD = 2,
      zD = 3,
      jD = 4,
      tD = 5,
      eD = 7,
      yD = 19,
      hD = 6,
      rD = 7,
      GD = 7,
      BD = 1,
      LD = 2,
      SD = 4,
      fD = 65535,
      nD = 10,
      qD = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      ID = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function cD(DD) {
      return Math.max(0, Math.min(fD, Math.round(DD)))
    }
    class CD {
      constructor(DD) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(DD)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - dD
      }
      writeFrame(DD, JD) {
        this.reserve(eD);
        const FD = this.view,
          kD = this.length;
        FD.setUint8(kD, uD), FD.setUint32(kD + 1, this.timeUnits(DD), !0), FD.setUint16(kD + 5, cD(100 * JD), !0), this.length += eD
      }
      writeState(DD, JD) {
        this.reserve(yD);
        const FD = this.view,
          kD = this.length;
        FD.setUint8(kD, pD), FD.setUint32(kD + 1, this.timeUnits(DD), !0), FD.setUint16(kD + 5, cD(JD.backingWidth), !0), FD.setUint16(kD + 7, cD(JD.backingHeight), !0), FD.setUint16(kD + 9, cD(JD.cssWidth), !0), FD.setUint16(kD + 11, cD(JD.cssHeight), !0), FD.setUint16(kD + 13, cD(100 * JD.devicePixelRatio), !0), FD.setUint8(kD + 15, qD.indexOf(JD.renderer)), FD.setUint16(kD + 16, null === JD.pingMs ? fD : cD(Math.min(JD.pingMs, fD - 1)), !0), FD.setUint8(kD + 18, (JD.hidden ? 1 : 0) | (7 & JD.qualityLevel) << 1), this.length += yD
      }
      writeEvent(DD, JD) {
        this.reserve(hD);
        const FD = this.length;
        this.view.setUint8(FD, zD), this.view.setUint32(FD + 1, this.timeUnits(DD), !0), this.view.setUint8(FD + 5, ID.indexOf(JD)), this.length += hD
      }
      writeActions(DD, JD) {
        this.reserve(rD);
        const FD = this.length;
        this.view.setUint8(FD, jD), this.view.setUint32(FD + 1, this.timeUnits(DD), !0), this.view.setUint16(FD + 5, JD, !0), this.length += rD
      }
      writeKey(DD, JD, FD, kD, sD) {
        this.reserve(GD);
        const UD = this.length;
        this.view.setUint8(UD, tD), this.view.setUint32(UD + 1, this.timeUnits(DD), !0), this.view.setUint8(UD + 5, JD), this.view.setUint8(UD + 6, (FD ? BD : 0) | (kD ? LD : 0) | (sD ? SD : 0)), this.length += GD
      }
      takeChunk(DD) {
        const JD = this.buffer.slice(0, this.length);
        return this.startChunk(DD), JD
      }
      startChunk(DD) {
        this.baseEpochMs = DD, this.view.setUint32(0, sD, !0), this.view.setUint8(4, UD), this.view.setFloat64(5, DD, !0), this.length = dD
      }
      timeUnits(DD) {
        return Math.max(0, Math.round((DD - this.baseEpochMs) * nD))
      }
      reserve(DD) {
        if (this.length + DD <= this.buffer.byteLength) return;
        const JD = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(JD).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = JD, this.view = new DataView(JD)
      }
    }

    function ZD(DD) {
      const JD = new DataView(DD),
        FD = DD.byteLength < dD ? 0 : JD.getUint8(4);
      if (FD < xD || FD > UD || JD.getUint32(0, !0) !== sD) throw new Error(`Not a version ${xD}-${UD} replay telemetry chunk`);
      const cD = JD.getFloat64(5, !0),
        CD = {
          baseEpochMs: cD,
          inputRecorded: FD >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        ZD = DD => cD + JD.getUint32(DD, !0) / nD;
      let VD = dD;
      for (; VD < DD.byteLength;) {
        const DD = JD.getUint8(VD);
        if (DD === uD) CD.frames.push({
          atMs: ZD(VD + 1),
          cpuFrameMs: JD.getUint16(VD + 5, !0) / 100
        }), VD += eD;
        else if (DD === pD) {
          var bD;
          const DD = JD.getUint16(VD + 16, !0),
            FD = JD.getUint8(VD + 18);
          CD.states.push({
            atMs: ZD(VD + 1),
            backingWidth: JD.getUint16(VD + 5, !0),
            backingHeight: JD.getUint16(VD + 7, !0),
            cssWidth: JD.getUint16(VD + 9, !0),
            cssHeight: JD.getUint16(VD + 11, !0),
            devicePixelRatio: JD.getUint16(VD + 13, !0) / 100,
            renderer: null !== (bD = qD[JD.getUint8(VD + 15)]) && void 0 !== bD ? bD : "unknown",
            pingMs: DD === fD ? null : DD,
            hidden: 1 === (1 & FD),
            qualityLevel: FD >> 1 & 7
          }), VD += yD
        } else if (DD === zD) {
          var TD;
          CD.events.push({
            atMs: ZD(VD + 1),
            event: null !== (TD = ID[JD.getUint8(VD + 5)]) && void 0 !== TD ? TD : "none"
          }), VD += hD
        } else if (DD === jD && CD.inputRecorded) CD.actions.push({
          atMs: ZD(VD + 1),
          bits: JD.getUint16(VD + 5, !0)
        }), VD += rD;
        else {
          if (DD !== tD || !CD.inputRecorded) throw new Error(`Unknown replay telemetry record type ${DD} at byte ${VD}`);
          {
            var iD;
            const DD = JD.getUint8(VD + 6);
            CD.keys.push({
              atMs: ZD(VD + 1),
              code: null !== (iD = kD.e[JD.getUint8(VD + 5)]) && void 0 !== iD ? iD : kD.e[0],
              down: 0 !== (DD & BD),
              bound: 0 !== (DD & LD),
              inPlay: 0 !== (DD & SD)
            }), VD += GD
          }
        }
      }
      return CD
    }
  },
  41146: DD => {
    DD.exports = function(DD, JD, FD, kD) {
      var sD = self || window;
      try {
        try {
          var UD;
          try {
            UD = new sD.Blob([DD])
          } catch (pD) {
            (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
          }
          var xD = sD.URL || sD.webkitURL,
            dD = xD.createObjectURL(UD),
            uD = new sD[JD](dD, FD);
          return xD.revokeObjectURL(dD), uD
        } catch (pD) {
          return new sD[JD]("data:application/javascript,".concat(encodeURIComponent(DD)), FD)
        }
      } catch (pD) {
        if (!kD) throw Error("Inline worker is not supported");
        return new sD[JD](kD, FD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);