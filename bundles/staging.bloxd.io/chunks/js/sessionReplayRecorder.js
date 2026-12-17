export const id = 76;
export const ids = [76];
export const modules = {
  42818: (UU, jU, eU) => {
    function nU() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function FU(UU) {
      return UU instanceof Uint8Array && (!nU() || !Buffer.isBuffer(UU))
    }

    function OU(UU) {
      return UU instanceof ArrayBuffer
    }

    function pU(UU) {
      return !!nU() && Buffer.isBuffer(UU)
    }
    var KU = eU(42823).b,
      TU = eU(42825).e,
      wU = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    jU.c = function(UU) {
      if (!FU(UU) && !OU(UU) && !pU(UU)) throw new TypeError(wU);
      var jU = !1,
        eU = !1;
      FU(UU) ? jU = !0 : OU(UU) && (eU = !0, UU = new Uint8Array(UU));
      var nU, KU, qU, uU = new TU(UU),
        AU = uU.maxCompressedLength();
      if (jU ? (nU = new Uint8Array(AU), qU = uU.compressToBuffer(nU)) : eU ? (nU = new ArrayBuffer(AU), KU = new Uint8Array(nU), qU = uU.compressToBuffer(KU)) : (nU = Buffer.alloc(AU), qU = uU.compressToBuffer(nU)), !nU.slice) {
        var lU = new Uint8Array(Array.prototype.slice.call(nU, 0, qU));
        if (jU) return lU;
        if (eU) return lU.buffer;
        throw new Error("Not implemented")
      }
      return nU.slice(0, qU)
    }
  },
  42825: (UU, jU) => {
    var eU = new Array(15);

    function nU(UU, jU) {
      return 506832829 * UU >>> jU
    }

    function FU(UU, jU) {
      return UU[jU] + (UU[jU + 1] << 8) + (UU[jU + 2] << 16) + (UU[jU + 3] << 24)
    }

    function OU(UU, jU, eU) {
      return UU[jU] === UU[eU] && UU[jU + 1] === UU[eU + 1] && UU[jU + 2] === UU[eU + 2] && UU[jU + 3] === UU[eU + 3]
    }

    function pU(UU, jU, eU, nU, FU) {
      return eU <= 60 ? (nU[FU] = eU - 1 << 2, FU += 1) : eU < 256 ? (nU[FU] = 240, nU[FU + 1] = eU - 1, FU += 2) : (nU[FU] = 244, nU[FU + 1] = eU - 1 & 255, nU[FU + 2] = eU - 1 >>> 8, FU += 3),
        function(UU, jU, eU, nU, FU) {
          var OU;
          for (OU = 0; OU < FU; OU++) eU[nU + OU] = UU[jU + OU]
        }(UU, jU, nU, FU, eU), FU + eU
    }

    function KU(UU, jU, eU, nU) {
      return nU < 12 && eU < 2048 ? (UU[jU] = 1 + (nU - 4 << 2) + (eU >>> 8 << 5), UU[jU + 1] = 255 & eU, jU + 2) : (UU[jU] = 2 + (nU - 1 << 2), UU[jU + 1] = 255 & eU, UU[jU + 2] = eU >>> 8, jU + 3)
    }

    function TU(UU, jU, eU, nU) {
      for (; nU >= 68;) jU = KU(UU, jU, eU, 64), nU -= 64;
      return nU > 64 && (jU = KU(UU, jU, eU, 60), nU -= 60), KU(UU, jU, eU, nU)
    }

    function wU(UU, jU, KU, wU, qU) {
      for (var uU = 1; 1 << uU <= KU && uU <= 14;) uU += 1;
      var AU = 32 - (uU -= 1);
      "undefined" === typeof eU[uU] && (eU[uU] = new Uint16Array(1 << uU));
      var lU, JU = eU[uU];
      for (lU = 0; lU < JU.length; lU++) JU[lU] = 0;
      var WU, aU, zU, fU, tU, HU, DU, RU, LU, SU, cU = jU + KU,
        NU = jU,
        XU = jU,
        oU = !0;
      if (KU >= 15)
        for (WU = cU - 15, zU = nU(FU(UU, jU += 1), AU); oU;) {
          HU = 32, fU = jU;
          do {
            if (aU = zU, DU = HU >>> 5, HU += 1, fU = (jU = fU) + DU, jU > WU) {
              oU = !1;
              break
            }
            zU = nU(FU(UU, fU), AU), tU = NU + JU[aU], JU[aU] = jU - NU
          } while (!OU(UU, jU, tU));
          if (!oU) break;
          qU = pU(UU, XU, jU - XU, wU, qU);
          do {
            for (RU = jU, LU = 4; jU + LU < cU && UU[jU + LU] === UU[tU + LU];) LU += 1;
            if (jU += LU, qU = TU(wU, qU, RU - tU, LU), XU = jU, jU >= WU) {
              oU = !1;
              break
            }
            JU[nU(FU(UU, jU - 1), AU)] = jU - 1 - NU, tU = NU + JU[SU = nU(FU(UU, jU), AU)], JU[SU] = jU - NU
          } while (OU(UU, jU, tU));
          if (!oU) break;
          zU = nU(FU(UU, jU += 1), AU)
        }
      return XU < cU && (qU = pU(UU, XU, cU - XU, wU, qU)), qU
    }

    function qU(UU) {
      this.array = UU
    }
    qU.prototype.maxCompressedLength = function() {
      var UU = this.array.length;
      return 32 + UU + Math.floor(UU / 6)
    }, qU.prototype.compressToBuffer = function(UU) {
      var jU, eU = this.array,
        nU = eU.length,
        FU = 0,
        OU = 0;
      for (OU = function(UU, jU, eU) {
          do {
            jU[eU] = 127 & UU, (UU >>>= 7) > 0 && (jU[eU] += 128), eU += 1
          } while (UU > 0);
          return eU
        }(nU, UU, OU); FU < nU;) OU = wU(eU, FU, jU = Math.min(nU - FU, 65536), UU, OU), FU += jU;
      return OU
    }, jU.e = qU
  },
  42823: (UU, jU) => {
    var eU = [0, 255, 65535, 16777215, 4294967295];

    function nU(UU, jU, eU, nU, FU) {
      var OU;
      for (OU = 0; OU < FU; OU++) eU[nU + OU] = UU[jU + OU]
    }

    function FU(UU, jU, eU, nU) {
      var FU;
      for (FU = 0; FU < nU; FU++) UU[jU + FU] = UU[jU - eU + FU]
    }

    function OU(UU) {
      this.array = UU, this.pos = 0
    }
    OU.prototype.readUncompressedLength = function() {
      for (var UU, jU, eU = 0, nU = 0; nU < 32 && this.pos < this.array.length;) {
        if (UU = this.array[this.pos], this.pos += 1, (jU = 127 & UU) << nU >>> nU !== jU) return -1;
        if (eU |= jU << nU, UU < 128) return eU;
        nU += 7
      }
      return -1
    }, OU.prototype.uncompressToBuffer = function(UU) {
      for (var jU, OU, pU, KU, TU = this.array, wU = TU.length, qU = this.pos, uU = 0; qU < TU.length;)
        if (jU = TU[qU], qU += 1, 0 === (3 & jU)) {
          if ((OU = 1 + (jU >>> 2)) > 60) {
            if (qU + 3 >= wU) return !1;
            pU = OU - 60, OU = 1 + ((OU = TU[qU] + (TU[qU + 1] << 8) + (TU[qU + 2] << 16) + (TU[qU + 3] << 24)) & eU[pU]), qU += pU
          }
          if (qU + OU > wU) return !1;
          nU(TU, qU, UU, uU, OU), qU += OU, uU += OU
        } else {
          switch (3 & jU) {
            case 1:
              OU = 4 + (jU >>> 2 & 7), KU = TU[qU] + (jU >>> 5 << 8), qU += 1;
              break;
            case 2:
              if (qU + 1 >= wU) return !1;
              OU = 1 + (jU >>> 2), KU = TU[qU] + (TU[qU + 1] << 8), qU += 2;
              break;
            case 3:
              if (qU + 3 >= wU) return !1;
              OU = 1 + (jU >>> 2), KU = TU[qU] + (TU[qU + 1] << 8) + (TU[qU + 2] << 16) + (TU[qU + 3] << 24), qU += 4
          }
          if (0 === KU || KU > uU) return !1;
          FU(UU, uU, KU, OU), uU += OU
        } return !0
    }, jU.b = OU
  },
  42814: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      SessionReplayRecorder: () => we
    });
    const nU = {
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
      FU = {
        ...nU,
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
      OU = {
        desktop: nU,
        mobile: {
          ...FU,
          maxFps: 5
        },
        tablet: FU
      };
    var pU = eU(5778),
      KU = eU(1836),
      TU = eU(22),
      wU = eU(39148);
    const qU = [2, 4, 9, 3],
      uU = pU.e,
      AU = [uU.MouseInteraction, uU.MouseMove, uU.TouchMove],
      lU = [uU.MouseMove, uU.MouseInteraction, uU.Scroll, uU.ViewportResize, uU.Input, uU.TouchMove, uU.MediaInteraction, uU.Drag],
      JU = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function WU(UU) {
      if ("object" !== typeof UU || null === UU || Array.isArray(UU)) return !1;
      const jU = UU.timestamp;
      return "number" === typeof jU && jU > 0 && jU <= 864e13
    }

    function aU(UU) {
      var jU;
      return UU.type === pU.c.IncrementalSnapshot ? null === (jU = UU.data) || void 0 === jU ? void 0 : jU.source : void 0
    }
    class zU {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(UU) {
        this.eventCount++;
        const jU = aU(UU);
        this.timestamps.push(UU.timestamp), this.active.push(function(UU) {
          var jU;
          return lU.includes(aU(UU)) || UU.type === pU.c.Custom && (null === (jU = UU.data) || void 0 === jU ? void 0 : jU.tag) === pU.o.active
        }(UU));
        const eU = function(UU) {
          var jU;
          const eU = UU.data;
          if (UU.type === pU.c.Custom && "$json_ld" === (null === eU || void 0 === eU ? void 0 : eU.tag)) return;
          const nU = "string" === typeof(null === eU || void 0 === eU ? void 0 : eU.href) ? eU.href.trim() : void 0,
            FU = "string" === typeof(null === eU || void 0 === eU || null === (jU = eU.payload) || void 0 === jU ? void 0 : jU.href) ? eU.payload.href.trim() : void 0;
          return nU || FU || void 0
        }(UU);
        eU && this.addUrl(eU), jU === uU.MouseInteraction && qU.includes(UU.data.type) && this.clickCount++, jU === uU.Input && this.keypressCount++, AU.includes(jU) && this.mouseActivityCount++;
        const nU = UU.data;
        if (UU.type === pU.c.Plugin && "rrweb/console@1" === (null === nU || void 0 === nU ? void 0 : nU.plugin)) {
          var FU;
          const UU = JU.get(null === (FU = nU.payload) || void 0 === FU ? void 0 : FU.level);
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
        const jU = UU.slice(0, wU.o);
        this.firstUrl ??= jU, this.urls.size < wU.k && !this.urls.has(jU) && this.urlsLength + jU.length <= wU.j && (this.urls.add(jU), this.urlsLength += jU.length)
      }
      activeMs() {
        var UU;
        const jU = this.timestamps.map(((UU, jU) => jU)).sort(((UU, jU) => this.timestamps[UU] - this.timestamps[jU]));
        let eU = 0,
          nU = null,
          FU = 0;
        for (const pU of jU) {
          const UU = this.timestamps[pU],
            jU = this.active[pU],
            KU = !nU || jU && !nU.isActive || nU.isActive && FU + 5e3 < UU;
          var OU;
          if (FU = jU ? UU : FU, KU) null !== (OU = nU) && void 0 !== OU && OU.isActive && (eU += Math.max(1, nU.end - nU.start)), nU = {
            start: UU,
            end: UU,
            isActive: jU
          };
          else nU.end = UU
        }
        return null !== (UU = nU) && void 0 !== UU && UU.isActive && (eU += Math.max(1, nU.end - nU.start)), Math.floor(eU)
      }
    }
    const fU = wU.f / 3;
    class tU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = UU, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new zU, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(UU) {
        const jU = UU.events.filter(WU),
          eU = jU.map((jU => JSON.stringify([UU.windowId, jU]) + "\n"));
        if (0 === eU.length) return [];
        const nU = [],
          FU = eU.reduce(((UU, jU) => UU + jU.length), 0);
        !this.isEmpty && this.chars + FU > this.chunkChars && nU.push(this.finish());
        let OU = !1;
        return jU.forEach(((UU, jU) => {
          const FU = eU[jU];
          !this.isEmpty && this.chars + FU.length > this.chunkChars && (nU.push(this.finish()), OU = !1), OU || (this.counter.addMessage(), OU = !0), this.counter.addEvent(UU), this.lines.push(FU), this.chars += FU.length, this.startMs = Math.min(this.startMs, UU.timestamp), this.endMs = Math.max(this.endMs, UU.timestamp), this.holdsSnapshot ||= UU.type === pU.c.FullSnapshot || UU.type === pU.c.Meta
        })), nU.filter((UU => null !== UU))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: UU,
          endMs: jU,
          counter: eU,
          holdsSnapshot: nU,
          chunkIndex: FU,
          tailedChars: OU
        } = this, pU = {
          text: this.lines.join(""),
          startMs: UU,
          endMs: jU,
          counter: eU,
          holdsSnapshot: nU,
          chunkIndex: FU,
          tailedChars: OU
        };
        return this.reset(), pU
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > fU) return null;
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
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new zU, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function HU(UU) {
      let {
        text: jU
      } = UU;
      return jU.length <= fU
    }

    function DU(UU) {
      const {
        text: jU,
        startMs: eU,
        endMs: nU,
        counter: FU,
        chunkIndex: OU,
        tailedChars: pU
      } = UU;
      return pU !== jU.length && HU(UU) ? {
        chunkIndex: OU,
        fromChar: pU,
        text: jU.slice(pU),
        startMs: eU,
        endMs: nU,
        summary: FU.finish(0)
      } : null
    }

    function RU(UU, jU) {
      let {
        startMs: eU,
        endMs: nU,
        counter: FU,
        holdsSnapshot: OU
      } = UU, {
        bytes: pU,
        inflatedBytes: KU
      } = jU;
      return pU.byteLength > wU.e || KU > wU.f ? (console.warn(`Session replay: dropped a ${KU}-byte page recording chunk, over the size limits`), null) : {
        bytes: pU,
        startMs: eU,
        endMs: nU,
        summary: FU.finish(KU),
        holdsSnapshot: OU
      }
    }
    var LU = eU(42816);
    class SU {
      constructor(UU, jU, eU, nU, FU) {
        this.uploader = UU, this.timing = jU, this.journal = eU, this.packer = nU, this.exit = FU, this.writer = new tU, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(UU) {
        this.pack(this.writer.add(UU)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const jU = this.journal;
        null === jU || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const UU = this.writer.takeTail();
          null !== UU && jU.domTail(UU)
        }), 1e3))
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
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const UU = this.packing[this.packing.length - 1];
        return void 0 !== UU ? new Promise((jU => {
          const eU = UU.onQueued;
          UU.onQueued = () => {
            null === eU || void 0 === eU || eU(), jU()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(UU) {
        const jU = UU.filter((UU => {
            const jU = function(UU) {
              let {
                text: jU
              } = UU;
              return jU.length <= wU.f || (console.warn(`Session replay: dropped a page recording chunk of ${jU.length} characters, over the size limits`), !1)
            }(UU);
            var eU;
            jU || (null === (eU = this.journal) || void 0 === eU || eU.domTailDropped(UU.chunkIndex));
            return jU
          })),
          eU = this.journalWorks() && jU.every((UU => HU(UU))) && this.packing.every((UU => UU.journalled));
        if (this.timing.packsNow(eU)) {
          for (const UU of jU) this.packing.push({
            text: UU,
            packed: null,
            journalled: this.tailHolds(UU)
          });
          for (const UU of [...this.packing]) this.packHere(UU);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const nU of jU) {
          const UU = null === this.journal ? null : DU(nU);
          null !== UU && this.journal.domTail(UU);
          const jU = {
            text: nU,
            packed: null,
            journalled: this.tailHolds(nU)
          };
          this.packing.push(jU), this.packer.pack(nU.text).then((UU => {
            jU.packed = UU, this.queuePacked()
          }), (() => {
            this.packHere(jU), this.queuePacked()
          }))
        }
      }
      packHere(UU) {
        const jU = this.packing.indexOf(UU);
        if (!(jU < 0)) try {
          UU.packed ??= (0, LU.b)(UU.text.text)
        } catch (FU) {
          var eU, nU;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", FU), this.packing.splice(jU, 1), null === (eU = this.journal) || void 0 === eU || eU.domTailDropped(UU.text.chunkIndex), null === (nU = UU.onQueued) || void 0 === nU || nU.call(UU)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(UU) {
        return this.journalWorks() && HU(UU)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: UU,
            packed: jU,
            onQueued: eU
          } = this.packing.shift();
          this.enqueue(UU.chunkIndex, RU(UU, jU)), null === eU || void 0 === eU || eU()
        }
      }
      enqueue(UU, jU) {
        var eU, nU;
        if (null === jU) return void(null === (nU = this.journal) || void 0 === nU || nU.domTailDropped(UU));
        const {
          startMs: FU,
          endMs: OU,
          summary: pU,
          holdsSnapshot: KU
        } = jU, TU = jU.bytes.buffer, wU = {
          startMs: FU,
          endMs: OU,
          byteLength: TU.byteLength,
          summary: pU
        }, qU = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: TU,
          meta: {
            type: "dom",
            chunk: wU
          },
          dropLast: KU
        };
        if (null !== (eU = this.exit) && void 0 !== eU && eU.takes(TU.byteLength)) return void this.exit.send(qU, UU);
        const uU = this.uploader.enqueue(qU);
        var AU, lU;
        null === uU ? null === (AU = this.journal) || void 0 === AU || AU.domTailDropped(UU) : null === (lU = this.journal) || void 0 === lU || lU.domQueued(uU, TU, wU, UU)
      }
    }
    var cU = eU(42832),
      NU = eU(42848),
      XU = eU(6323),
      oU = eU(42839),
      EU = eU(9859),
      BU = eU(42843),
      ZU = eU(42860),
      rU = eU(42862),
      YU = eU(42865);

    function IU() {
      return (0, BU.d)().manifestUrl
    }
    const GU = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class hU {
      constructor(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = jU, this.sendEnabled = eU, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...GU,
          ...nU
        };
        const FU = Math.round((0, oU.b)());
        this.manifest = {
          recordingId: UU,
          startedAtMs: FU,
          endedAtMs: FU,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(UU, jU, eU) {
        const nU = {
            sequence: UU,
            ...jU,
            startMs: Math.round(jU.startMs),
            endMs: Math.round(jU.endMs),
            ...null === eU ? {} : {
              parts: eU
            }
          },
          FU = this.manifest.videoSegments.findIndex((jU => jU.sequence === UU)); - 1 === FU ? this.manifest.videoSegments.push(nU) : this.manifest.videoSegments[FU] = nU, this.sendSoon()
      }
      setStill(UU, jU) {
        var eU, nU;
        UU > (null !== (eU = null === (nU = this.manifest.still) || void 0 === nU ? void 0 : nU.atMs) && void 0 !== eU ? eU : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(UU),
          sequence: jU
        }, this.sendSoon())
      }
      addTelemetrySegment(UU, jU, eU) {
        this.manifest.telemetrySegments.push({
          sequence: UU,
          startMs: Math.round(jU),
          endMs: Math.round(eU)
        }), this.sendSoon()
      }
      addDomSegment(UU) {
        this.pendingDom.add(UU), this.sendSoon(2e3)
      }
      addCreatorGrant(UU, jU) {
        this.creatorGrants.set(UU, jU)
      }
      gameJoined(UU) {
        this.gameLeft(), this.manifest.games.push({
          ...UU,
          joinedAtMs: Math.round((0, oU.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(UU) {
        const jU = this.manifest.games.at(-1);
        return !(!jU || (null === UU ? null !== jU.leftAtMs : jU.gameNameWithVariation !== UU)) && (jU.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(UU) {
        const jU = this.manifest.games.at(-1);
        jU && null === jU.leftAtMs && (jU[UU] = !0)
      }
      updateCurrentStay(UU) {
        var jU, eU, nU;
        const FU = this.manifest.games.at(-1);
        if (!FU || null !== FU.leftAtMs) return !1;
        const OU = (0, EU.n)(FU.furthestStep, UU.furthestStep),
          pU = Math.max(null !== (jU = FU.unboundKeyPresses) && void 0 !== jU ? jU : 0, null !== (eU = UU.unboundKeyPresses) && void 0 !== eU ? eU : 0);
        return (OU !== FU.furthestStep || pU !== (null !== (nU = FU.unboundKeyPresses) && void 0 !== nU ? nU : 0)) && (void 0 !== OU && (FU.furthestStep = OU), pU > 0 && (FU.unboundKeyPresses = pU), !0)
      }
      gameLeft() {
        const UU = this.manifest.games.at(-1);
        UU && null === UU.leftAtMs && (UU.leftAtMs = Math.round((0, oU.b)()))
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
        var jU;
        if (this.sending) return void(this.queuedSend = VU(null !== (jU = this.queuedSend) && void 0 !== jU ? jU : [], UU));
        const eU = this.prepareSend(UU);
        null !== eU && (this.sending = !0, this.postInTurn(eU).then((UU => {
          this.sending = !1, this.retries = "retryLater" === UU ? this.retries + 1 : 0;
          const jU = this.queuedSend;
          null !== jU ? (this.queuedSend = null, this.send(jU)) : "retryLater" === UU && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: eU
          }
          of null !== (jU = this.prepareSend(UU)) && void 0 !== jU ? jU : []) {
          var jU;
          ZU.e.sendBeacon(IU(), JSON.stringify(eU)) || (0, rU.b)(IU(), eU)
        }
      }
      async postInTurn(UU) {
        for (const {
            request: jU,
            items: eU
          }
          of UU) {
          const UU = await (0, rU.b)(IU(), jU);
          if ("retryLater" === UU) return UU;
          for (const jU of eU) jU.ack("uploaded" === UU);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(UU, jU) {
        const eU = Date.now() + UU;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= eU) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const nU = setTimeout((() => {
          this.send(jU())
        }), UU);
        this.sendTimer = {
          timer: nU,
          dueMs: eU
        }
      }
      prepareSend(UU) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, oU.b)());
        const jU = this.pendingItems(UU);
        return this.options.onSend({
          ...this.manifest,
          games: jU.flatMap((UU => "games" === UU.list ? [UU.value] : []))
        }), (0, YU.d)(this.requestBase(this.manifest.endedAtMs), jU)
      }
      requestBase(UU) {
        const {
          recordingId: jU,
          startedAtMs: eU,
          still: nU
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: jU,
            startedAtMs: eU,
            endedAtMs: UU,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === nU ? {} : {
              still: nU
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(UU) {
        const jU = [];
        for (const nU of this.creatorGrants.values()) this.ackedGrants.has(nU) || jU.push({
          list: "creatorGrants",
          value: nU,
          ack: () => {
            this.ackedGrants.add(nU)
          }
        });
        for (const nU of this.manifest.games) {
          const UU = JSON.stringify(nU);
          this.ackedGames.get(nU) !== UU && jU.push({
            list: "games",
            value: {
              ...nU
            },
            ack: () => {
              this.ackedGames.set(nU, UU)
            }
          })
        }
        for (const nU of this.manifest.videoSegments) this.ackedVideo.get(nU.sequence) !== nU && jU.push({
          list: "videoSegments",
          value: nU,
          ack: UU => {
            this.ackedVideo.set(nU.sequence, nU), UU && this.options.onListed({
              list: "videoSegments",
              value: nU
            })
          }
        });
        const eU = new Set;
        for (const nU of this.manifest.telemetrySegments) eU.add(nU.sequence), this.ackedTelemetry.has(nU) || jU.push({
          list: "telemetrySegments",
          value: nU,
          ack: UU => {
            this.ackedTelemetry.add(nU), UU && this.options.onListed({
              list: "telemetrySegments",
              value: nU
            })
          }
        });
        for (const nU of this.pendingDom) jU.push({
          list: "domSegments",
          value: nU,
          ack: UU => {
            this.pendingDom.delete(nU), UU && this.options.onListed({
              list: "domSegments",
              value: nU
            })
          }
        });
        for (const nU of VU([], UU)) eU.has(nU.sequence) || jU.push({
          list: "telemetrySegments",
          value: nU,
          ack: () => {}
        });
        return jU
      }
    }

    function VU(UU, jU) {
      const eU = [...UU];
      for (const nU of jU) eU.some((UU => UU.sequence === nU.sequence)) || eU.push({
        sequence: nU.sequence,
        startMs: Math.round(nU.startMs),
        endMs: Math.round(nU.endMs)
      });
      return eU
    }
    class yU {
      constructor(UU, jU, eU, nU) {
        this.manifest = UU, this.uploader = jU, this.journal = eU, this.leaving = nU
      }
      takes(UU) {
        return this.leaving() && UU <= NU.c
      }
      send(UU, jU) {
        var eU;
        const nU = this.uploader.takeSequence("dom"),
          {
            chunk: FU
          } = UU.meta;
        null === (eU = this.journal) || void 0 === eU || eU.domQueued(nU, UU.bytes, FU, jU);
        const OU = this.manifest.requestBase(Math.max(Math.round((0, oU.b)()), FU.endMs)),
          pU = {
            ...OU,
            manifest: {
              ...OU.manifest,
              domSegments: [{
                sequence: nU,
                ...FU
              }]
            },
            domChunks: [(0, XU.g)(new Uint8Array(UU.bytes))]
          };
        (0, rU.b)(IU(), pU).then((jU => {
          var eU;
          "uploaded" === jU ? null === (eU = this.journal) || void 0 === eU || eU.domSettled(nU) : this.uploader.enqueue({
            ...UU,
            sequence: nU
          })
        }))
      }
    }
    var iU = eU(5839),
      gU = eU(113),
      QU = eU(123),
      CU = eU(32),
      mU = eU(7440);
    const kU = {
      logStats: !1
    };

    function sU(UU) {
      const jU = CU.g.getItem(UU);
      return "number" === typeof jU && Number.isFinite(jU) ? jU : null
    }

    function bU(UU, jU, eU, nU) {
      const FU = CU.g.getItem(UU);
      return FU === jU ? [(0, gU.getOperatingSystem)()] : FU === eU ? [] : nU
    }

    function MU(UU) {
      const jU = CU.g.getItem("replayGrab");
      return "stream" === jU ? [(0, iU.c)()] : "videoFrame" === jU || "bitmap" === jU ? [] : UU
    }
    var xU = eU(39143),
      vU = eU(1560),
      PU = eU(42872),
      dU = eU(42874);

    function Uj(UU) {
      return `replayJoiner/${UU}`
    }
    class jj {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZU.e;
        this.baseUrl = UU, this.keepalive = jU
      }
      postPart(UU, jU) {
        const eU = (0, PU.g)(UU, jU),
          nU = xU.p + (0, xU.s)(eU.size);
        return this.post(xU.k, eU, eU.size, nU, UU.sequence)
      }
      finish(UU) {
        const jU = JSON.stringify(UU);
        return this.post(xU.e, jU, (0, ZU.h)(jU), 2 * xU.p, UU.sequence)
      }
      release(UU) {
        return !this.keepalive.isInFlight(Uj(UU.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${xU.o}`, JSON.stringify(UU))
      }
      async post(UU, jU, eU, nU, FU) {
        const OU = `${this.baseUrl}${UU}`,
          pU = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: jU,
            signal: (0, vU.x)(nU)
          },
          KU = eU <= ZU.b ? await this.keepalive.fetch(OU, pU, eU, Uj(FU)) : await fetch(OU, pU);
        if (!KU.ok) throw new dU.e(`Part joiner ${UU} failed with ${KU.status}`, KU.status);
        return await KU.json()
      }
    }

    function ej(UU) {
      return {
        releaseUrl: `${UU.url}${xU.o}`,
        token: UU.token,
        relay: {
          url: `${UU.url}${xU.m}`,
          maxBytes: xU.h
        }
      }
    }
    var nj = eU(7448);

    function Fj(UU) {
      return {
        ...UU,
        videoSegments: [],
        telemetrySegments: [],
        games: UU.games.map((UU => ({
          ...UU
        })))
      }
    }
    class Oj {
      constructor(UU, jU, eU, nU) {
        var FU;
        this.journal = UU, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: jU.recordingId,
          uploadToken: jU.uploadToken,
          expiresAtMs: jU.expiresAtMs,
          nextVideoSequence: 0,
          manifest: Fj(eU),
          endpoints: nU,
          lateUploadUntilMs: jU.expiresAtMs + NU.e,
          ...void 0 === jU.partJoiner ? {} : {
            partJoiner: ej(jU.partJoiner)
          }
        }, null === (FU = navigator.locks) || void 0 === FU || FU.request((0, nj.u)(jU.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(UU) {
        this.record.manifest = Fj(UU), this.putRecording()
      }
      videoQueued(UU, jU) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, jU + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), UU, jU)
      }
      videoPartLanded(UU, jU, eU) {
        this.landedVideo.set(UU, {
          segmentId: UU,
          ...jU
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: UU,
          ...jU
        }, eU)
      }
      telemetryQueued(UU, jU, eU, nU) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: UU,
          startMs: eU,
          endMs: nU,
          bytes: jU
        })
      }
      videoUploaded(UU) {
        this.journal.removeVideoChunks(this.record.recordingId, UU)
      }
      videoSettled(UU) {
        this.landedVideo.delete(UU), this.journal.removeVideo(this.record.recordingId, UU)
      }
      telemetryLanded(UU, jU, eU, nU) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: UU,
          startMs: eU,
          endMs: nU,
          bytes: jU,
          landed: !0
        })
      }
      telemetrySettled(UU) {
        this.journal.removeTelemetry(this.record.recordingId, UU)
      }
      domQueued(UU, jU, eU, nU) {
        var FU;
        this.record.nextDomSequence = Math.max(null !== (FU = this.record.nextDomSequence) && void 0 !== FU ? FU : 0, UU + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: UU,
          chunk: eU,
          bytes: jU
        }, nU)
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
      domLanded(UU, jU) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: UU,
          chunk: jU,
          bytes: null
        })
      }
      domSettled(UU) {
        this.journal.removeDom(this.record.recordingId, UU)
      }
      timelineQueued(UU) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: UU.uuid,
          event: UU
        })
      }
      timelineSettled(UU) {
        this.journal.removeTimeline(this.record.recordingId, UU)
      }
      setMarker() {
        CU.g.setItem(nj.l, !0)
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
    class pj {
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
            sequence: jU,
            meta: eU
          } = UU;
          return "telemetry" === eU.type ? [{
            sequence: jU,
            startMs: eU.startMs,
            endMs: eU.endMs
          }] : []
        }))
      }
    }
    var Kj = eU(41584),
      Tj = eU.n(Kj);

    function wj() {
      return Tj()('/*! For license information please see sessionReplayVideo.worker.a7bbef9d.worker.js.LICENSE.txt */\n(()=>{var UU={10:()=>{}},jU={};function eU(nU){var FU=jU[nU];if(void 0!==FU)return FU.exports;var OU=jU[nU]={exports:{}};return UU[nU](OU,OU.exports,eU),OU.exports}(()=>{var UU,jU=Object.getPrototypeOf?UU=>Object.getPrototypeOf(UU):UU=>UU.__proto__;eU.t=function(nU,FU){if(1&FU&&(nU=this(nU)),8&FU)return nU;if("object"===typeof nU&&nU){if(4&FU&&nU.__esModule)return nU;if(16&FU&&"function"===typeof nU.then)return nU}var OU=Object.create(null);eU.r(OU);var pU={};UU=UU||[null,jU({}),jU([]),jU(jU)];for(var KU=2&FU&&nU;"object"==typeof KU&&!~UU.indexOf(KU);KU=jU(KU))Object.getOwnPropertyNames(KU).forEach((UU=>pU[UU]=()=>nU[UU]));return pU.default=()=>nU,eU.d(OU,pU),OU}})(),eU.d=(UU,jU)=>{for(var nU in jU)eU.o(jU,nU)&&!eU.o(UU,nU)&&Object.defineProperty(UU,nU,{enumerable:!0,get:jU[nU]})},eU.o=(UU,jU)=>Object.prototype.hasOwnProperty.call(UU,jU),eU.r=UU=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(UU,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(UU,"__esModule",{value:!0})};let nU=Date.now()-performance.now();function FU(){const UU=performance.now(),jU=Date.now();return Math.abs(jU-(UU+nU))>20&&(nU=jU-UU),UU+nU}class OU{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(UU){const jU=FU()-UU;(jU<this.offsetMs||jU-this.offsetMs>1e3)&&(this.offsetMs=jU)}recordingMs(UU){return UU/1e3+this.offsetMs}}const pU=[66,88,70,80];function KU(UU){return 8+UU}function TU(UU){const jU=new Uint8Array(function(UU){return UU.reduce(((UU,jU)=>UU+KU(jU.bytes.byteLength)),9)}(UU)),eU=new DataView(jU.buffer);jU.set(pU,0),eU.setUint8(4,1),eU.setUint32(5,UU.length,!0);let nU=9,FU=9+8*UU.length;for(const OU of UU)eU.setUint32(nU,Math.max(0,Math.round(OU.offsetMs)),!0),eU.setUint32(nU+4,OU.bytes.byteLength,!0),jU.set(new Uint8Array(OU.bytes),FU),nU+=8,FU+=OU.bytes.byteLength;return jU.buffer}const wU=[...[.7,.6,.5,.42,.35].map((UU=>({width:640,quality:UU}))),{width:480,quality:.35},{width:360,quality:.35}],qU=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function uU(){return new AU(wU,28e3)}class AU{constructor(UU,jU){this.steps=UU,this.targetBytes=jU,this.index=0}get step(){return this.steps[this.index]}record(UU){UU>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):UU<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class lU{constructor(UU){this.post=UU,this.full=uU(),this.small=new AU(qU,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(UU,jU){if(this.due(UU.timestamp))try{this.start(JU(UU,UU.displayWidth,UU.displayHeight,this.full.step.width),null,jU)}catch(eU){this.fail(eU)}}offerEncoded(UU,jU,eU,nU){if(this.due(eU))try{this.start(UU,jU.slice(0),nU)}catch(FU){this.fail(FU)}}due(UU){return!(this.failed||this.encoding||UU-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=UU,!0)}start(UU,jU,eU){const nU=JU(UU,UU.width,UU.height,this.small.step.width);this.encoding=!0,this.encode(UU,jU,nU,eU).finally((()=>{this.encoding=!1}))}async encode(UU,jU,eU,nU){try{const[FU,OU]=await Promise.all([null!==jU&&void 0!==jU?jU:this.encodeFull(UU),eU.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(OU.size);const pU=OU.size<=8192?await OU.arrayBuffer():null;this.post({type:"still",bytes:FU,small:pU,atMs:nU},null===pU?[FU]:[FU,pU])}catch(FU){this.fail(FU)}}async encodeFull(UU){const jU=await UU.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(jU.size),jU.arrayBuffer()}fail(UU){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",UU)}}function JU(UU,jU,eU,nU){const FU=Math.min(nU,jU),OU=Math.max(1,Math.round(eU*FU/jU)),pU=new OffscreenCanvas(FU,OU),KU=pU.getContext("2d");if(null===KU)throw new Error("no 2D context");return KU.drawImage(UU,0,0,FU,OU),pU}class WU{constructor(UU,jU){this.plan=UU,this.post=jU,this.ladder=uU(),this.clock=new OU,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new lU(jU)}handleFrame(UU,jU,eU){if(this.clock.noteArrival(jU/1e3),this.stopped||this.encoding||this.hidden)return void UU.close();const nU=this.clock.recordingMs(jU),FU=this.pack,OU=null===FU||this.endsPack(FU,nU)?this.ladder.step.width:FU.maxWidth;let pU;try{if(pU=JU(UU,UU.width,UU.height,OU),function(UU){const jU=JU(UU,UU.width,UU.height,16),eU=jU.getContext("2d");if(null===eU)return!1;const{data:nU}=eU.getImageData(0,0,jU.width,jU.height);for(let FU=0;FU<nU.length;FU+=4)if(0!==nU[FU]||0!==nU[FU+1]||0!==nU[FU+2])return!1;return!0}(pU))return void(null!==FU&&this.endsPack(FU,nU)&&this.flush())}catch(KU){return void this.fail(KU)}finally{UU.close()}this.encoding=!0,this.encode(pU,{atMs:nU,timestampUs:jU,maxWidth:OU,generation:this.generation},eU).finally((()=>{this.encoding=!1}))}setHidden(UU){this.hidden=UU,UU&&this.flush()}flush(){this.generation++;const UU=this.pack;if(this.pack=null,null===UU||0===UU.frames.length)return;const jU=this.nextJournalId++,eU=TU(UU.frames);this.post({type:"videoSegmentOpened",journalId:jU}),this.post({type:"videoPart",journalId:jU,index:0,bytes:eU,meta:{startMs:UU.startMs,endMs:UU.lastMs+UU.frameMs,width:UU.width,height:UU.height,codec:"jpeg"},completeUntilUs:UU.lastUs,completeUntilIndex:null},[eU]),this.post({type:"videoSegmentClosed",journalId:jU,parts:1})}endsPack(UU,jU){return jU-UU.startMs>=this.plan.segmentDurationMs||UU.frames.length>=this.plan.maxFrames}async encode(UU,jU,eU){try{const nU=await UU.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});jU.maxWidth===this.ladder.step.width&&this.ladder.record(nU.size);const FU=await nU.arrayBuffer();if(this.stopped)return;null===eU||this.hidden||jU.generation!==this.generation?null===eU&&null!==this.pack&&this.endsPack(this.pack,jU.atMs)&&this.flush():this.add(FU,jU,eU,UU),this.still.offerEncoded(UU,FU,jU.timestampUs,jU.atMs)}catch(nU){this.fail(nU)}}add(UU,jU,eU,nU){var FU;let{atMs:OU,timestampUs:pU,maxWidth:TU}=jU;const wU=KU(UU.byteLength),qU=this.pack;if(null!==qU&&(qU.width!==nU.width||qU.height!==nU.height||this.endsPack(qU,OU)||qU.bytes+wU>this.plan.maxBytes)&&this.flush(),9+wU>this.plan.maxBytes)return;const uU=null!==(FU=this.pack)&&void 0!==FU?FU:{startMs:OU,lastMs:OU,lastUs:pU,frameMs:0,maxWidth:TU,width:nU.width,height:nU.height,bytes:9,frames:[]};uU.frames.push({offsetMs:OU-uU.startMs,bytes:UU}),uU.bytes+=wU,uU.lastMs=OU,uU.lastUs=pU,uU.frameMs=1e3/eU,this.pack=uU}fail(UU){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${UU instanceof Error?UU.message:String(UU)}`}))}}const aU="bloxdSessionReplayTails";const zU=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function fU(UU){return new Promise(((jU,eU)=>{UU.onsuccess=()=>{jU(UU.result)},UU.onerror=()=>{eU(UU.error)}}))}function tU(UU){return new Promise(((jU,eU)=>{UU.oncomplete=()=>{jU()},UU.onerror=()=>{eU(UU.error)},UU.onabort=()=>{var jU;eU(null!==(jU=UU.error)&&void 0!==jU?jU:new Error("IndexedDB transaction aborted"))}}))}function HU(UU){return IDBKeyRange.bound([UU],[UU,[]])}function DU(UU,jU){return IDBKeyRange.bound([UU,jU],[UU,jU,[]])}class RU{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(UU){this.write(["recordings"],(jU=>{jU.objectStore("recordings").put(UU)}))}putVideoSequence(UU,jU,eU){this.write(["recordings","videoSequences"],(nU=>{nU.objectStore("recordings").put(UU),nU.objectStore("videoSequences").put({recordingId:UU.recordingId,segmentId:jU,sequence:eU})}))}appendVideo(UU,jU){this.write(["videoHeaders","videoChunks"],(eU=>{eU.objectStore("videoHeaders").put(UU);const nU=eU.objectStore("videoChunks");for(const UU of jU)nU.put(UU)}))}putVideoProgress(UU,jU){this.write(["videoProgress","videoChunks"],(eU=>{if(eU.objectStore("videoProgress").put(UU),jU>0){const{recordingId:nU,segmentId:FU}=UU;eU.objectStore("videoChunks").delete(IDBKeyRange.bound([nU,FU,0],[nU,FU,jU],!1,!0))}}))}removeVideoChunks(UU,jU){this.write(["videoChunks"],(eU=>{eU.objectStore("videoChunks").delete(DU(UU,jU))}))}removeVideo(UU,jU){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(eU=>{eU.objectStore("videoHeaders").delete([UU,jU]),eU.objectStore("videoChunks").delete(DU(UU,jU)),eU.objectStore("videoSequences").delete([UU,jU]),eU.objectStore("videoProgress").delete([UU,jU])}))}putTelemetry(UU){this.write(["telemetry"],(jU=>{jU.objectStore("telemetry").put(UU)}))}removeTelemetry(UU,jU){this.write(["telemetry"],(eU=>{eU.objectStore("telemetry").delete([UU,jU])}))}putDom(UU){this.write(["dom"],(jU=>{jU.objectStore("dom").put(UU)}))}queueDom(UU,jU,eU){this.write(["recordings","dom","domTail"],(nU=>{nU.objectStore("recordings").put(UU),nU.objectStore("dom").put(jU),nU.objectStore("domTail").delete(DU(jU.recordingId,eU))}),(nU=>{console.warn(`Session replay couldn\'t journal page recording chunk ${jU.sequence}; a closing tab may lose it.`,nU),this.write(["recordings","domTail"],(nU=>{nU.objectStore("recordings").put(UU),nU.objectStore("domTail").delete(DU(jU.recordingId,eU))}))}))}putDomTail(UU){this.tailRecordings.add(UU.recordingId),this.write(["domTail"],(jU=>{jU.objectStore("domTail").put(UU)}))}removeDomTail(UU,jU){this.write(["domTail"],(eU=>{eU.objectStore("domTail").delete(DU(UU,jU))}))}removeDom(UU,jU){this.write(["dom"],(eU=>{eU.objectStore("dom").delete([UU,jU])}))}putTimeline(UU){this.write(["timeline"],(jU=>{jU.objectStore("timeline").put(UU)}))}removeTimeline(UU,jU){0!==jU.length&&this.write(["timeline"],(eU=>{const nU=eU.objectStore("timeline");for(const FU of jU)nU.delete([UU,FU])}))}async listRecordings(){const UU=await this.open();return await fU(UU.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(UU){const jU=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),eU=HU(UU.recordingId),nU=UU=>fU(jU.objectStore(UU).getAll(eU)),[FU,OU,pU,KU,TU,wU,qU,uU]=await Promise.all([nU("videoHeaders"),nU("videoChunks"),nU("videoSequences"),nU("videoProgress"),nU("telemetry"),nU("dom"),nU("domTail"),nU("timeline")]);return{recording:UU,telemetry:TU,dom:wU,domTails:qU,timeline:uU,video:FU.map((UU=>{var jU,eU,nU;return{header:UU,sequence:null!==(jU=null===(eU=pU.find((jU=>jU.segmentId===UU.segmentId)))||void 0===eU?void 0:eU.sequence)&&void 0!==jU?jU:null,progress:null!==(nU=KU.find((jU=>jU.segmentId===UU.segmentId)))&&void 0!==nU?nU:null,chunks:OU.filter((jU=>jU.segmentId===UU.segmentId))}}))}}async deleteRecording(UU){const jU=(await this.open()).transaction([...zU],"readwrite");jU.objectStore("recordings").delete(UU);for(const eU of zU.slice(1))jU.objectStore(eU).delete(HU(UU));await tU(jU)}async forgetSent(UU,jU){const eU=(await this.open()).transaction([...zU],"readwrite"),{recordingId:nU}=UU;eU.objectStore("recordings").put(UU);for(const FU of jU.videoSegmentIds)eU.objectStore("videoHeaders").delete([nU,FU]),eU.objectStore("videoChunks").delete(DU(nU,FU)),eU.objectStore("videoSequences").delete([nU,FU]),eU.objectStore("videoProgress").delete([nU,FU]);for(const FU of jU.telemetrySequences)eU.objectStore("telemetry").delete([nU,FU]);for(const FU of jU.domSequences)eU.objectStore("dom").delete([nU,FU]);for(const FU of jU.domTailChunks)eU.objectStore("domTail").delete(DU(nU,FU));for(const FU of jU.timelineUuids)eU.objectStore("timeline").delete([nU,FU]);await tU(eU)}write(UU,jU){let eU=arguments.length>2&&void 0!==arguments[2]?arguments[2]:UU=>{this.fail(UU)};if(this.failed)return;const nU=nU=>{try{var FU;const OU=nU.transaction(UU,"readwrite");jU(OU),null===(FU=OU.commit)||void 0===FU||FU.call(OU),tU(OU).catch(eU)}catch(OU){eU(OU)}};null===this.db?this.open().then(nU,(UU=>{this.fail(UU)})):nU(this.db)}fail(UU){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",UU),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const UU=UU=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",UU)};try{const jU=this.db.transaction(["domTail"],"readwrite");for(const UU of this.tailRecordings)jU.objectStore("domTail").delete(HU(UU));tU(jU).catch(UU)}catch(jU){UU(jU)}}open(){return this.opening??=new Promise(((UU,jU)=>{const eU=indexedDB.open(aU,5);eU.onupgradeneeded=UU=>{const jU=eU.result;UU.oldVersion<1&&(jU.createObjectStore("recordings",{keyPath:"recordingId"}),jU.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),jU.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),jU.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),jU.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),UU.oldVersion<2&&jU.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),UU.oldVersion<3&&jU.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),UU.oldVersion<4&&jU.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),jU.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let nU=!1;eU.onblocked=()=>{nU=!0,jU(new Error("An older tab holds the upload journal at an earlier version"))},eU.onsuccess=()=>{nU?eU.result.close():(this.db=eU.result,this.db.onversionchange=()=>{var UU;this.dropTails(),null===(UU=this.db)||void 0===UU||UU.close(),this.db=null,this.opening=null},UU(eU.result))},eU.onerror=()=>{jU(eU.error)}})),this.opening}}const LU=.56,SU=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:LU},{fpsScale:.5,areaScale:LU},{fpsScale:1/3,areaScale:LU},{fpsScale:1/6,areaScale:LU},{fpsScale:0,areaScale:LU}];function cU(UU,jU){const{maxFps:eU,maxMacroblocks:nU}=UU;return{maxFps:Math.max(Math.min(2,eU),Math.round(eU*jU.fpsScale)),maxMacroblocks:Math.max(Math.min(510,nU),Math.floor(nU*jU.areaScale))}}class NU{constructor(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:SU.length-1;this.lowestLevel=UU,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return SU[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(UU){this.firstSampleMs??=UU.nowMs;const jU=null!==UU.pingMs&&UU.pingMs>300,eU=UU.nowMs-this.firstSampleMs>=3e4;eU&&(null!==UU.gameFps&&UU.gameFps<24||jU)?this.gameStrugglingSinceMs??=UU.nowMs:this.gameStrugglingSinceMs=null,eU&&UU.encoderBackpressureDrops>0?this.backpressureSinceMs??=UU.nowMs:this.backpressureSinceMs=null;const nU=null!==this.backpressureSinceMs&&UU.nowMs-this.backpressureSinceMs>=3e3,FU=nU||null!==this.gameStrugglingSinceMs&&UU.nowMs-this.gameStrugglingSinceMs>=1e4,OU=this.steppedDownForGameFps?45:24,pU=0===UU.encoderBackpressureDrops&&!jU&&(null===UU.gameFps||UU.gameFps>=OU);return FU?(this.healthySinceMs=null,this.level<this.lowestLevel&&UU.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=UU.nowMs,this.lastChangeReason=nU?"encoderBackpressure":jU?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):pU&&0!==this.level?(this.healthySinceMs??=UU.nowMs,UU.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=UU.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function XU(UU,jU){return UU.width===jU.width&&UU.height===jU.height}function oU(UU){return Math.max(2,2*Math.floor(UU/2))}function EU(UU){return Math.ceil(UU.width/16)*Math.ceil(UU.height/16)}function BU(UU,jU,eU){const nU=UU.bitrate*EU(jU)/UU.maxMacroblocks;return eU*Math.min(UU.bitrate,Math.max(UU.minBitrate,nU/eU))}class ZU{constructor(UU){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/UU}setMaxFps(UU){const jU=1e3/UU;this.nextDueMs+=jU-this.intervalMs,this.intervalMs=jU}shouldKeep(UU){return!(UU<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=UU-this.nextDueMs>this.intervalMs?UU+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const rU=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],YU=["variable","constant"],IU=["realtime","quality"],GU=["quality","realtime"];class hU{constructor(){this.canvas=null,this.context=null}scale(UU,jU){if(UU.displayWidth===jU.width&&UU.displayHeight===jU.height)return UU;return this.contextFor(jU).drawImage(UU,0,0,jU.width,jU.height),new VideoFrame(this.canvas,{timestamp:UU.timestamp,alpha:"discard"})}contextFor(UU){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(UU.width,UU.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===UU.width&&this.canvas.height===UU.height||(this.canvas.width=UU.width,this.canvas.height=UU.height),this.context}}function VU(UU){if(!UU)throw new Error("Assertion failed.")}const yU=Math.PI/180,iU=(Math.PI,[1,0,0,0,1,0,0,0,1]),gU=UU=>{const jU=UU*yU,eU=Math.round(Math.cos(jU)),nU=Math.round(Math.sin(jU));return[eU,nU,0,-nU,eU,0,0,0,1]},QU=(UU,jU)=>[1,0,0,0,1,0,UU,jU,1],CU=(UU,jU)=>{const eU=new Array(9);for(let nU=0;nU<3;nU++)for(let FU=0;FU<3;FU++)eU[3*nU+FU]=UU[3*nU]*jU[FU]+UU[3*nU+1]*jU[3+FU]+UU[3*nU+2]*jU[6+FU];return eU},mU=UU=>UU&&UU[UU.length-1],kU=UU=>UU>=0&&UU<2**32,sU=UU=>{let jU=0;for(;0===UU.readBits(1)&&jU<32;)jU++;if(jU>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<jU)-1+UU.readBits(jU)},bU=UU=>{const jU=sU(UU);return 0===(1&jU)?-(jU>>1):jU+1>>1},MU=UU=>UU.constructor===Uint8Array?UU:ArrayBuffer.isView(UU)?new Uint8Array(UU.buffer,UU.byteOffset,UU.byteLength):new Uint8Array(UU),xU=UU=>UU.constructor===DataView?UU:ArrayBuffer.isView(UU)?new DataView(UU.buffer,UU.byteOffset,UU.byteLength):new DataView(UU),vU="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const jU=new Uint8Array(3*UU.length);let eU=0;for(let nU=0;nU<UU.length;nU++){let FU=UU.charCodeAt(nU);if(FU<128)jU[eU++]=FU;else if(FU<2048)jU[eU++]=192|FU>>6,jU[eU++]=128|63&FU;else if(FU<55296||FU>57343)jU[eU++]=224|FU>>12,jU[eU++]=128|FU>>6&63,jU[eU++]=128|63&FU;else{const OU=nU+1<UU.length?UU.charCodeAt(nU+1):0;FU<56320&&OU>=56320&&OU<=57343?(FU=65536+(FU-55296<<10)+(OU-56320),nU++,jU[eU++]=240|FU>>18,jU[eU++]=128|FU>>12&63,jU[eU++]=128|FU>>6&63,jU[eU++]=128|63&FU):(jU[eU++]=239,jU[eU++]=191,jU[eU++]=189)}}return jU.slice(0,eU)}},PU=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new vU),dU={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},Uj={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},jj={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},ej=UU=>!UU||null==UU.primaries&&null==UU.transfer&&null==UU.matrix&&null==UU.fullRange,nj=UU=>UU instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&UU instanceof SharedArrayBuffer||ArrayBuffer.isView(UU);class Fj{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let UU;const jU=new Promise((jU=>{let eU=!1;UU=()=>{eU||(jU(),this.pending--,eU=!0)}})),eU=this.currentPromise;return this.currentPromise=jU,this.pending++,await eU,UU}}const Oj=()=>{let UU,jU;return{promise:new Promise(((eU,nU)=>{UU=eU,jU=nU})),resolve:UU,reject:jU}},pj=UU=>{throw new Error(`Unexpected value: ${UU}`)},Kj=(UU,jU,eU,nU)=>{eU>>>=0,eU&=16777215,nU?(UU.setUint8(jU,255&eU),UU.setUint8(jU+1,eU>>>8&255),UU.setUint8(jU+2,eU>>>16&255)):(UU.setUint8(jU,eU>>>16&255),UU.setUint8(jU+1,eU>>>8&255),UU.setUint8(jU+2,255&eU))},Tj="und",wj=UU=>{let jU=0;for(;0!==UU;)UU&=UU-1,jU++;return jU},qj=/^[a-z]{3}$/,uj=1e6*(1+Number.EPSILON);const Aj=(async()=>{})().constructor,lj=UU=>UU instanceof Aj||UU instanceof Promise||"function"===typeof UU?.then,Jj=function*(UU){for(const jU in UU){const eU=UU[jU];void 0!==eU&&(yield{key:jU,value:eU})}},Wj=UU=>"number"===typeof UU&&!Number.isNaN(UU),aj=UU=>{VU(Number.isInteger(UU.num)),VU(Number.isInteger(UU.den)),VU(0!==UU.den);let jU=Math.abs(UU.num),eU=Math.abs(UU.den);for(;0!==eU;){const UU=jU%eU;jU=eU,eU=UU}const nU=jU||1;return{num:UU.num/nU,den:UU.den/nU}};new Map,new Map;const zj=UU=>Array.isArray(UU)?UU:[UU];class fj{constructor(){this._listeners=new Map}on(UU,jU,eU){this._listeners.has(UU)||this._listeners.set(UU,new Set);const nU={tu:jU,once:eU?.once??!1};return this._listeners.get(UU).add(nU),()=>{this._listeners.get(UU)?.delete(nU)}}_emit(){for(var UU=arguments.length,jU=new Array(UU),eU=0;eU<UU;eU++)jU[eU]=arguments[eU];const[nU,FU]=jU,OU=this._listeners.get(nU);if(OU)for(const KU of OU){try{KU.tu(FU)}catch(pU){console.error(pU)}KU.once&&OU.delete(KU)}}}const tj=UU=>null!==UU&&"object"===typeof UU&&Object.getPrototypeOf(UU)===Object.prototype&&Object.values(UU).every((UU=>"string"===typeof UU));class Hj{constructor(UU,jU){if(this.data=UU,this.mimeType=jU,!(UU instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof jU)throw new TypeError("mimeType must be a string.")}}class Dj{constructor(UU,jU,eU,nU){if(this.data=UU,this.mimeType=jU,this.name=eU,this.description=nU,!(UU instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==jU&&"string"!==typeof jU)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==eU&&"string"!==typeof eU)throw new TypeError("name, when provided, must be a string.");if(void 0!==nU&&"string"!==typeof nU)throw new TypeError("description, when provided, must be a string.")}}class Rj{constructor(UU){this.bytes=UU,this.pos=0}seekToByte(UU){this.pos=8*UU}readBit(){const UU=Math.floor(this.pos/8),jU=this.bytes[UU]??0,eU=7-(7&this.pos),nU=(jU&1<<eU)>>eU;return this.pos++,nU}readBits(UU){if(1===UU)return this.readBit();let jU=0;for(let eU=0;eU<UU;eU++)jU<<=1,jU|=this.readBit();return jU}writeBits(UU,jU){const eU=this.pos+UU;for(let nU=this.pos;nU<eU;nU++){const UU=Math.floor(nU/8);let FU=this.bytes[UU];const OU=7-(7&nU);FU&=~(1<<OU),FU|=(jU&1<<eU-nU-1)>>eU-nU-1<<OU,this.bytes[UU]=FU}this.pos=eU}copyBits(UU,jU){let eU=0;for(;eU<UU-7;eU+=8)this.writeBits(8,jU.readBits(8));const nU=UU-eU;nU>0&&this.writeBits(nU,jU.readBits(nU))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const UU=this.pos/8,jU=this.bytes[UU]??0;return this.pos+=8,jU}skipBits(UU){this.pos+=UU}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const UU=new Rj(this.bytes);return UU.pos=this.pos,UU}}const Lj=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Sj=[-1,1,2,3,4,5,6,8],cj=UU=>{const jU=5===UU.objectType||29===UU.objectType,eU=29===UU.objectType,nU=jU?UU.outputSampleRate/2:UU.outputSampleRate,FU=eU?1:UU.outputNumberOfChannels,OU=Sj.indexOf(FU);if(-1===OU)throw new TypeError(`Unsupported number of channels: ${UU.outputNumberOfChannels}`);let pU=16;UU.objectType>=32&&(pU+=6),15===oj(nU)&&(pU+=24),jU&&(pU+=9,15===oj(UU.outputSampleRate)&&(pU+=24));const KU=Math.ceil(pU/8),TU=new Uint8Array(KU),wU=new Rj(TU);return Nj(wU,UU.objectType),Xj(wU,nU),wU.writeBits(4,OU),jU&&(Xj(wU,UU.outputSampleRate),Nj(wU,2)),wU.writeBits(3,0),TU},Nj=(UU,jU)=>{jU<32?UU.writeBits(5,jU):(UU.writeBits(5,31),UU.writeBits(6,jU-32))},Xj=(UU,jU)=>{const eU=oj(jU);UU.writeBits(4,eU),15===eU&&UU.writeBits(24,jU)},oj=UU=>{const jU=Lj.indexOf(UU);return-1===jU?15:jU};var Ej;!function(UU){UU[UU.Silent=0]="Silent",UU[UU.Errors=1]="Errors",UU[UU.Warnings=2]="Warnings",UU[UU.Info=3]="Info"}(Ej||(Ej={}));class Bj{constructor(){}static get level(){return Bj._level}static set level(UU){if(UU!==Ej.Silent&&UU!==Ej.Errors&&UU!==Ej.Warnings&&UU!==Ej.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Bj._level=UU}static get _emitter(){return Bj._emitterInstance??=new fj}static on(UU,jU,eU){return Bj._emitter.on(UU,jU,eU)}static _error(){for(var UU=arguments.length,jU=new Array(UU),eU=0;eU<UU;eU++)jU[eU]=arguments[eU];Bj._emitter._emit("error",jU),Bj._level>=Ej.Errors&&console.error(...jU)}static _warn(){for(var UU=arguments.length,jU=new Array(UU),eU=0;eU<UU;eU++)jU[eU]=arguments[eU];Bj._emitter._emit("warn",jU),Bj._level>=Ej.Warnings&&console.warn(...jU)}static _info(){for(var UU=arguments.length,jU=new Array(UU),eU=0;eU<UU;eU++)jU[eU]=arguments[eU];Bj._emitter._emit("info",jU),Bj._level>=Ej.Info&&console.info(...jU)}}Bj._level=Ej.Info,Bj._emitterInstance=null;const Zj=[48e3,44100,32e3],rj=[24e3,22050,16e3],Yj="Mediabunny v1.61.3";var Ij,Gj;!function(UU){UU[UU.NON_IDR_SLICE=1]="NON_IDR_SLICE",UU[UU.SLICE_DPA=2]="SLICE_DPA",UU[UU.SLICE_DPB=3]="SLICE_DPB",UU[UU.SLICE_DPC=4]="SLICE_DPC",UU[UU.IDR=5]="IDR",UU[UU.SEI=6]="SEI",UU[UU.SPS=7]="SPS",UU[UU.PPS=8]="PPS",UU[UU.AUD=9]="AUD",UU[UU.SPS_EXT=13]="SPS_EXT"}(Ij||(Ij={})),function(UU){UU[UU.RASL_N=8]="RASL_N",UU[UU.RASL_R=9]="RASL_R",UU[UU.BLA_W_LP=16]="BLA_W_LP",UU[UU.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",UU[UU.VPS_NUT=32]="VPS_NUT",UU[UU.SPS_NUT=33]="SPS_NUT",UU[UU.PPS_NUT=34]="PPS_NUT",UU[UU.AUD_NUT=35]="AUD_NUT",UU[UU.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",UU[UU.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(Gj||(Gj={}));const hj=function*(UU){let jU=0,eU=-1;for(;jU<UU.length-2;){const nU=UU.indexOf(0,jU);if(-1===nU||nU>=UU.length-2)break;jU=nU;let FU=0;jU+3<UU.length&&0===UU[jU+1]&&0===UU[jU+2]&&1===UU[jU+3]?FU=4:0===UU[jU+1]&&1===UU[jU+2]&&(FU=3),0!==FU?(-1!==eU&&jU>eU&&(yield{offset:eU,length:jU-eU}),eU=jU+FU,jU=eU):jU++}-1!==eU&&eU<UU.length&&(yield{offset:eU,length:UU.length-eU})},Vj=UU=>31&UU,yj=UU=>{const jU=[],eU=UU.length;for(let nU=0;nU<eU;nU++)nU+2<eU&&0===UU[nU]&&0===UU[nU+1]&&3===UU[nU+2]?(jU.push(0,0),nU+=2):jU.push(UU[nU]);return new Uint8Array(jU)},ij=(new Uint8Array([0,0,0,1]),(UU,jU)=>{const eU=UU.reduce(((UU,eU)=>UU+jU+eU.byteLength),0),nU=new Uint8Array(eU);let FU=0;for(const OU of UU){const UU=new DataView(nU.buffer,nU.byteOffset,nU.byteLength);switch(jU){case 1:UU.setUint8(FU,OU.byteLength);break;case 2:UU.setUint16(FU,OU.byteLength,!1);break;case 3:Kj(UU,FU,OU.byteLength,!1);break;case 4:UU.setUint32(FU,OU.byteLength,!1)}FU+=jU,nU.set(OU,FU),FU+=OU.byteLength}return nU}),gj=UU=>{try{const jU=[],eU=[],nU=[];for(const KU of hj(UU)){const FU=UU.subarray(KU.offset,KU.offset+KU.length),OU=Vj(FU[0]);OU===Ij.SPS?jU.push(FU):OU===Ij.PPS?eU.push(FU):OU===Ij.SPS_EXT&&nU.push(FU)}if(0===jU.length)return null;if(0===eU.length)return null;const FU=jU[0],OU=Cj(FU);VU(null!==OU);const pU=100===OU.profileIdc||110===OU.profileIdc||122===OU.profileIdc||144===OU.profileIdc;return{configurationVersion:1,avcProfileIndication:OU.profileIdc,profileCompatibility:OU.constraintFlags,avcLevelIndication:OU.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:jU,pictureParameterSets:eU,chromaFormat:pU?OU.chromaFormatIdc:null,bitDepthLumaMinus8:pU?OU.bitDepthLumaMinus8:null,bitDepthChromaMinus8:pU?OU.bitDepthChromaMinus8:null,sequenceParameterSetExt:pU?nU:null}}catch(jU){return Bj._error("Error building AVC Decoder Configuration Record:",jU),null}},Qj={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Cj=UU=>{try{const jU=yj(UU),eU=new Rj(jU);eU.skipBits(1),eU.skipBits(2);if(7!==eU.readBits(5))return null;const nU=eU.readAlignedByte(),FU=eU.readAlignedByte(),OU=eU.readAlignedByte();sU(eU);let pU=1,KU=0,TU=0,wU=0;if(100===nU||110===nU||122===nU||244===nU||44===nU||83===nU||86===nU||118===nU||128===nU){pU=sU(eU),3===pU&&(wU=eU.readBits(1)),KU=sU(eU),TU=sU(eU),eU.skipBits(1);if(eU.readBits(1))for(let UU=0;UU<(3!==pU?8:12);UU++){if(eU.readBits(1)){const jU=UU<6?16:64;let nU=8,FU=8;for(let UU=0;UU<jU;UU++){if(0!==FU){FU=(nU+bU(eU)+256)%256}nU=0===FU?nU:FU}}}}sU(eU);const qU=sU(eU);if(0===qU)sU(eU);else if(1===qU){eU.skipBits(1),bU(eU),bU(eU);const UU=sU(eU);for(let jU=0;jU<UU;jU++)bU(eU)}sU(eU),eU.skipBits(1);const uU=sU(eU),AU=sU(eU),lU=16*(uU+1),JU=16*(AU+1);let WU=lU,aU=JU;const zU=eU.readBits(1);zU||eU.skipBits(1),eU.skipBits(1);if(eU.readBits(1)){const UU=sU(eU),jU=sU(eU),nU=sU(eU),FU=sU(eU);let OU,KU;if(0===(0===wU?pU:0))OU=1,KU=2-zU;else{OU=3===pU?1:2,KU=(1===pU?2:1)*(2-zU)}WU-=OU*(UU+jU),aU-=KU*(nU+FU)}let fU=2,tU=2,HU=2,DU=0,RU={num:1,den:1},LU=null,SU=null,cU=null,NU=null;const XU=eU.pos;if(eU.readBits(1)){if(eU.readBits(1)){const UU=eU.readBits(8);if(255===UU)RU={num:eU.readBits(16),den:eU.readBits(16)};else{const jU=Qj[UU];jU&&(RU=jU)}}eU.readBits(1)&&eU.skipBits(1);if(eU.readBits(1)){eU.skipBits(3),DU=eU.readBits(1);eU.readBits(1)&&(fU=eU.readBits(8),tU=eU.readBits(8),HU=eU.readBits(8))}eU.readBits(1)&&(sU(eU),sU(eU));eU.readBits(1)&&(eU.skipBits(32),eU.skipBits(32),eU.skipBits(1));const UU=eU.readBits(1);UU&&mj(eU);const jU=eU.readBits(1);jU&&mj(eU),(UU||jU)&&eU.skipBits(1),eU.skipBits(1),cU=eU.pos,NU=eU.readBits(1),NU&&(eU.skipBits(1),sU(eU),sU(eU),sU(eU),sU(eU),LU=sU(eU),SU=sU(eU))}if(null===LU){VU(null===SU);if(44!==nU&&86!==nU&&100!==nU&&110!==nU&&122!==nU&&244!==nU||!(16&FU)){const UU=uU+1,jU=(2-zU)*(AU+1),eU=Re.find((UU=>UU.level>=OU))??mU(Re),nU=Math.min(Math.floor(eU.maxDpbMbs/(UU*jU)),16);LU=nU,SU=nU}else LU=0,SU=0}return VU(null!==SU),{emulationUnpreventedBytes:jU,profileIdc:nU,constraintFlags:FU,levelIdc:OU,frameMbsOnlyFlag:zU,chromaFormatIdc:pU,bitDepthLumaMinus8:KU,bitDepthChromaMinus8:TU,codedWidth:lU,codedHeight:JU,displayWidth:WU,displayHeight:aU,pixelAspectRatio:RU,colourPrimaries:fU,matrixCoefficients:HU,transferCharacteristics:tU,fullRangeFlag:DU,numReorderFrames:LU,maxDecFrameBuffering:SU,vuiParametersFlagBitOffset:XU,bitstreamRestrictionFlagBitOffset:cU,bitstreamRestrictionFlag:NU}}catch(jU){return Bj._error("Error parsing AVC SPS:",jU),null}},mj=UU=>{const jU=sU(UU);UU.skipBits(4),UU.skipBits(4);for(let eU=0;eU<=jU;eU++)sU(UU),sU(UU),UU.skipBits(1);UU.skipBits(5),UU.skipBits(5),UU.skipBits(5),UU.skipBits(5)},kj=UU=>UU>>1&63,sj=UU=>{try{const jU=[],eU=[],nU=[],FU=[];for(const TU of hj(UU)){const OU=UU.subarray(TU.offset,TU.offset+TU.length),pU=kj(OU[0]);pU===Gj.VPS_NUT?jU.push(OU):pU===Gj.SPS_NUT?eU.push(OU):pU===Gj.PPS_NUT?nU.push(OU):pU!==Gj.PREFIX_SEI_NUT&&pU!==Gj.SUFFIX_SEI_NUT||FU.push(OU)}if(0===eU.length||0===nU.length)return null;const OU=(UU=>{try{const jU=new Rj(yj(UU));jU.skipBits(16),jU.readBits(4);const eU=jU.readBits(3),nU=jU.readBits(1),{general_profile_space:FU,general_tier_flag:OU,general_profile_idc:pU,general_profile_compatibility_flags:KU,general_constraint_indicator_flags:TU,general_level_idc:wU}=bj(jU,eU);sU(jU);const qU=sU(jU);let uU=0;3===qU&&(uU=jU.readBits(1));const AU=sU(jU),lU=sU(jU);let JU=AU,WU=lU;if(jU.readBits(1)){const UU=sU(jU),eU=sU(jU),nU=sU(jU),FU=sU(jU);let OU=1,pU=1;const KU=0===uU?qU:0;1===KU?(OU=2,pU=2):2===KU&&(OU=2,pU=1),JU-=(UU+eU)*OU,WU-=(nU+FU)*pU}const aU=sU(jU),zU=sU(jU);sU(jU);const fU=jU.readBits(1);let tU=0;for(let UU=fU?0:eU;UU<=eU;UU++)sU(jU),tU=sU(jU),sU(jU);sU(jU),sU(jU),sU(jU),sU(jU),sU(jU),sU(jU),jU.readBits(1)&&jU.readBits(1)&&Mj(jU),jU.skipBits(1),jU.skipBits(1),jU.readBits(1)&&(jU.skipBits(4),jU.skipBits(4),sU(jU),sU(jU),jU.skipBits(1));const HU=sU(jU);if(xj(jU,HU),jU.readBits(1)){const UU=sU(jU);for(let eU=0;eU<UU;eU++)sU(jU),jU.skipBits(1)}jU.skipBits(1),jU.skipBits(1);let DU=2,RU=2,LU=2,SU=0,cU=0,NU={num:1,den:1};if(jU.readBits(1)){const UU=Pj(jU,eU);NU=UU.pixelAspectRatio,DU=UU.colourPrimaries,RU=UU.transferCharacteristics,LU=UU.matrixCoefficients,SU=UU.fullRangeFlag,cU=UU.minSpatialSegmentationIdc}return{displayWidth:JU,displayHeight:WU,pixelAspectRatio:NU,colourPrimaries:DU,transferCharacteristics:RU,matrixCoefficients:LU,fullRangeFlag:SU,maxDecFrameBuffering:tU+1,spsMaxSubLayersMinus1:eU,spsTemporalIdNestingFlag:nU,generalProfileSpace:FU,generalTierFlag:OU,generalProfileIdc:pU,generalProfileCompatibilityFlags:KU,generalConstraintIndicatorFlags:TU,generalLevelIdc:wU,chromaFormatIdc:qU,bitDepthLumaMinus8:aU,bitDepthChromaMinus8:zU,minSpatialSegmentationIdc:cU}}catch(jU){return Bj._error("Error parsing HEVC SPS:",jU),null}})(eU[0]);if(!OU)return null;let pU=0;if(nU.length>0){const UU=nU[0],jU=new Rj(yj(UU));jU.skipBits(16),sU(jU),sU(jU),jU.skipBits(1),jU.skipBits(1),jU.skipBits(3),jU.skipBits(1),jU.skipBits(1),sU(jU),sU(jU),bU(jU),jU.skipBits(1),jU.skipBits(1),jU.readBits(1)&&sU(jU),bU(jU),bU(jU),jU.skipBits(1),jU.skipBits(1),jU.skipBits(1),jU.skipBits(1);const eU=jU.readBits(1),FU=jU.readBits(1);pU=eU||FU?eU&&!FU?2:!eU&&FU?3:0:0}const KU=[...jU.length?[{arrayCompleteness:1,nalUnitType:Gj.VPS_NUT,nalUnits:jU}]:[],...eU.length?[{arrayCompleteness:1,nalUnitType:Gj.SPS_NUT,nalUnits:eU}]:[],...nU.length?[{arrayCompleteness:1,nalUnitType:Gj.PPS_NUT,nalUnits:nU}]:[],...FU.length?[{arrayCompleteness:1,nalUnitType:kj(FU[0][0]),nalUnits:FU}]:[]];return{configurationVersion:1,generalProfileSpace:OU.generalProfileSpace,generalTierFlag:OU.generalTierFlag,generalProfileIdc:OU.generalProfileIdc,generalProfileCompatibilityFlags:OU.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:OU.generalConstraintIndicatorFlags,generalLevelIdc:OU.generalLevelIdc,minSpatialSegmentationIdc:OU.minSpatialSegmentationIdc,parallelismType:pU,chromaFormatIdc:OU.chromaFormatIdc,bitDepthLumaMinus8:OU.bitDepthLumaMinus8,bitDepthChromaMinus8:OU.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:OU.spsMaxSubLayersMinus1+1,temporalIdNested:OU.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:KU}}catch(jU){return Bj._error("Error building HEVC Decoder Configuration Record:",jU),null}},bj=(UU,jU)=>{const eU=UU.readBits(2),nU=UU.readBits(1),FU=UU.readBits(5);let OU=0;for(let qU=0;qU<32;qU++)OU=OU<<1|UU.readBits(1);const pU=new Uint8Array(6);for(let qU=0;qU<6;qU++)pU[qU]=UU.readBits(8);const KU=UU.readBits(8),TU=[],wU=[];for(let qU=0;qU<jU;qU++)TU.push(UU.readBits(1)),wU.push(UU.readBits(1));if(jU>0)for(let qU=jU;qU<8;qU++)UU.skipBits(2);for(let qU=0;qU<jU;qU++)TU[qU]&&UU.skipBits(88),wU[qU]&&UU.skipBits(8);return{general_profile_space:eU,general_tier_flag:nU,general_profile_idc:FU,general_profile_compatibility_flags:OU,general_constraint_indicator_flags:pU,general_level_idc:KU}},Mj=UU=>{for(let jU=0;jU<4;jU++)for(let eU=0;eU<(3===jU?2:6);eU++){if(UU.readBits(1)){const eU=Math.min(64,1<<4+(jU<<1));jU>1&&bU(UU);for(let jU=0;jU<eU;jU++)bU(UU)}else sU(UU)}},xj=(UU,jU)=>{const eU=[];for(let nU=0;nU<jU;nU++)eU[nU]=vj(UU,nU,jU,eU)},vj=(UU,jU,eU,nU)=>{let FU=0,OU=0,pU=0;if(0!==jU&&(OU=UU.readBits(1)),OU){if(jU===eU){pU=jU-(sU(UU)+1)}else pU=jU-1;UU.readBits(1),sU(UU);const OU=nU[pU]??0;for(let jU=0;jU<=OU;jU++){UU.readBits(1)||UU.readBits(1)}FU=nU[pU]}else{const jU=sU(UU),eU=sU(UU);for(let nU=0;nU<jU;nU++)sU(UU),UU.readBits(1);for(let nU=0;nU<eU;nU++)sU(UU),UU.readBits(1);FU=jU+eU}return FU},Pj=(UU,jU)=>{let eU=2,nU=2,FU=2,OU=0,pU=0,KU={num:1,den:1};if(UU.readBits(1)){const jU=UU.readBits(8);if(255===jU)KU={num:UU.readBits(16),den:UU.readBits(16)};else{const UU=Qj[jU];UU&&(KU=UU)}}return UU.readBits(1)&&UU.readBits(1),UU.readBits(1)&&(UU.readBits(3),OU=UU.readBits(1),UU.readBits(1)&&(eU=UU.readBits(8),nU=UU.readBits(8),FU=UU.readBits(8))),UU.readBits(1)&&(sU(UU),sU(UU)),UU.readBits(1),UU.readBits(1),UU.readBits(1),UU.readBits(1)&&(sU(UU),sU(UU),sU(UU),sU(UU)),UU.readBits(1)&&(UU.readBits(32),UU.readBits(32),UU.readBits(1)&&sU(UU),UU.readBits(1)&&dj(UU,!0,jU)),UU.readBits(1)&&(UU.readBits(1),UU.readBits(1),UU.readBits(1),pU=sU(UU),sU(UU),sU(UU),sU(UU),sU(UU)),{pixelAspectRatio:KU,colourPrimaries:eU,transferCharacteristics:nU,matrixCoefficients:FU,fullRangeFlag:OU,minSpatialSegmentationIdc:pU}},dj=(UU,jU,eU)=>{let nU=!1,FU=!1,OU=!1;jU&&(nU=1===UU.readBits(1),FU=1===UU.readBits(1),(nU||FU)&&(OU=1===UU.readBits(1),OU&&(UU.readBits(8),UU.readBits(5),UU.readBits(1),UU.readBits(5)),UU.readBits(4),UU.readBits(4),OU&&UU.readBits(4),UU.readBits(5),UU.readBits(5),UU.readBits(5)));for(let pU=0;pU<=eU;pU++){let jU=!0;1===UU.readBits(1)||(jU=1===UU.readBits(1));let eU=!1;jU?sU(UU):eU=1===UU.readBits(1);let pU=1;if(!eU){pU=sU(UU)+1}nU&&Ue(UU,pU,OU),FU&&Ue(UU,pU,OU)}},Ue=(UU,jU,eU)=>{for(let nU=0;nU<jU;nU++)sU(UU),sU(UU),eU&&(sU(UU),sU(UU)),UU.readBits(1)};var je;!function(UU){UU[UU.audAllowed=0]="audAllowed",UU[UU.beforeFirstVcl=1]="beforeFirstVcl",UU[UU.afterFirstVcl=2]="afterFirstVcl",UU[UU.eoBitstreamAllowed=3]="eoBitstreamAllowed",UU[UU.noMoreDataAllowed=4]="noMoreDataAllowed"}(je||(je={}));const ee=UU=>{const jU=xU(UU),eU=jU.getUint8(9),nU=jU.getUint16(10,!0),FU=jU.getUint32(12,!0),OU=jU.getInt16(16,!0),pU=jU.getUint8(18);let KU=null;return pU&&(KU=UU.subarray(19,21+eU)),{outputChannelCount:eU,preSkip:nU,inputSampleRate:FU,outputGain:OU,channelMappingFamily:pU,channelMappingTable:KU}};var ne;!function(UU){UU[UU.STREAMINFO=0]="STREAMINFO",UU[UU.VORBIS_COMMENT=4]="VORBIS_COMMENT",UU[UU.PICTURE=6]="PICTURE"}(ne||(ne={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const Fe=[1,2,3,6],Oe=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],pe=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Ke=[16,16,20,20,0,24,24,0],Te=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],we=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],qe=[32e3,44100,48e3,0],ue=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Ae=[512,1024,2048,4096],le=UU=>{const jU=Je(UU),eU=xU(UU);let nU=jU?4*Math.ceil(jU.frameSize/4):0,FU=null;for(;nU+4<=UU.length&&1683496997===eU.getUint32(nU);){const jU=We(UU.subarray(nU));if(!jU)break;FU??=jU,nU+=jU.frameSize}if(jU)return{frameSize:FU?nU:jU.frameSize,sampleRate:jU.sampleRate,numberOfChannels:jU.numberOfChannels,sampleCount:jU.sampleCount,channelLayout:jU.channelLayout,pcmResolution:jU.pcmResolution,bitRate:jU.bitRate,core:jU,hasExtensions:null!==FU};if(!FU?.asset)return null;const{asset:OU}=FU;return{frameSize:nU,sampleRate:OU.sampleRate,numberOfChannels:OU.numberOfChannels,sampleCount:OU.sampleCount,channelLayout:OU.channelLayout,pcmResolution:OU.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Je=UU=>{if(UU.length<18)return null;if(127!==UU[0]||254!==UU[1]||128!==UU[2]||1!==UU[3])return null;const jU=new Rj(UU);if(jU.skipBits(32),jU.skipBits(1),31!==jU.readBits(5))return null;const eU=jU.readBits(1),nU=jU.readBits(7)+1;if(nU%8!==0)return null;const FU=jU.readBits(14)+1;if(FU<96)return null;const OU=jU.readBits(6);if(OU>=Te.length)return null;const pU=Oe[jU.readBits(4)];if(0===pU)return null;const KU=pe[jU.readBits(5)];if(0!==jU.readBits(1))return null;jU.skipBits(4),jU.skipBits(5);const TU=jU.readBits(2);if(3===TU)return null;jU.skipBits(1),eU&&jU.skipBits(16),jU.skipBits(7);const wU=Ke[jU.readBits(3)];if(0===wU)return null;const qU=0!==TU;return{frameSize:FU,sampleRate:pU,numberOfChannels:Te[OU]+(qU?1:0),sampleCount:32*nU,channelLayout:we[OU]|(qU?8:0),amode:OU,lfePresent:qU,bitRate:KU,pcmResolution:wU}},We=UU=>{if(UU.length<10)return null;if(100!==UU[0]||88!==UU[1]||32!==UU[2]||37!==UU[3])return null;const jU=new Rj(UU);jU.skipBits(32),jU.skipBits(8);const eU=jU.readBits(2),nU=jU.readBits(1),FU=8+4*nU,OU=16+4*nU;jU.skipBits(FU);const pU=jU.readBits(OU)+1,KU={frameSize:pU,asset:null};if(!jU.readBits(1))return KU;const TU=qe[jU.readBits(2)],wU=512*(jU.readBits(3)+1);jU.readBits(1)&&jU.skipBits(36);const qU=jU.readBits(3)+1,uU=jU.readBits(3)+1,AU=[];for(let zU=0;zU<qU;zU++)AU.push(jU.readBits(eU+1));for(const zU of AU)jU.skipBits(8*wj(zU));if(jU.readBits(1)){jU.skipBits(2);const UU=jU.readBits(2)+1<<2,eU=jU.readBits(2)+1;jU.skipBits(eU*UU)}for(let zU=0;zU<uU;zU++)jU.skipBits(OU);jU.skipBits(9),jU.skipBits(3),jU.readBits(1)&&jU.skipBits(4),jU.readBits(1)&&jU.skipBits(24),jU.readBits(1)&&jU.skipBits(8*(jU.readBits(10)+1));const lU=jU.readBits(5)+1,JU=ue[jU.readBits(4)],WU=jU.readBits(8)+1;let aU=0;if(jU.readBits(1)&&(WU>2&&jU.skipBits(1),WU>6&&jU.skipBits(1),jU.readBits(1))){const UU=jU.readBits(2)+1<<2;aU=jU.readBits(UU)}return 0===TU||jU.getBitsLeft()<0?KU:{frameSize:pU,asset:{sampleRate:JU,numberOfChannels:WU,sampleCount:Math.round(wU*JU/TU),channelLayout:aU,pcmResolution:lU}}},ae=UU=>{const jU=new Uint8Array(20),eU=xU(jU);eU.setUint32(0,UU.sampleRate),eU.setUint32(4,UU.bitRate),eU.setUint32(8,UU.bitRate),jU[12]=UU.pcmResolution;const nU=UU.core&&!UU.hasExtensions?1:0,FU=new Rj(jU);return FU.seekToByte(13),FU.writeBits(2,Math.max(Ae.indexOf(UU.sampleCount),0)),FU.writeBits(5,nU),FU.writeBits(1,UU.core?.lfePresent?1:0),FU.writeBits(6,UU.core?.amode??0),FU.writeBits(14,UU.core?UU.core.frameSize-1:0),FU.writeBits(1,0),FU.writeBits(3,0),FU.writeBits(16,UU.channelLayout),FU.writeBits(1,0),FU.writeBits(1,0),FU.writeBits(1,0),FU.writeBits(5,0),jU},ze=["avc","hevc","vp9","av1","vp8","prores"],fe=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],te=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],He=[...te,...fe],De=["webvtt"],Re=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],Le=["ap4x","ap4h","apch","apcn","apcs","apco"],Se=["dtsc","dtsh","dtsl","dtse"],ce=UU=>{const jU=UU.split("."),eU=Number(jU[1]),nU=jU[2],FU=(eU<<5)+Number(nU.slice(0,-1)),OU="H"===nU.slice(-1)?1:0,pU=Number(jU[3]);return[129,FU,(OU<<7)+((8===pU?0:1)<<6)+((12===pU?1:0)<<5)+((jU[4]?Number(jU[4]):0)<<4)+((jU[5]?Number(jU[5][0]):1)<<3)+((jU[5]?Number(jU[5][1]):1)<<2)+(jU[5]?Number(jU[5][2]):0),0]},Ne=/^pcm-([usf])(\\d+)(be)?$/,Xe=UU=>{if(VU(fe.includes(UU)),"ulaw"===UU)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===UU)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const jU=Ne.exec(UU);let eU;VU(jU),eU="u"===jU[1]?"unsigned":"s"===jU[1]?"signed":"float";return{dataType:eU,sampleSize:Number(jU[2])/8,littleEndian:"be"!==jU[3],silentValue:"pcm-u8"===UU?128:0}},oe=UU=>UU.startsWith("avc1")||UU.startsWith("avc3")?"avc":UU.startsWith("hev1")||UU.startsWith("hvc1")?"hevc":"vp8"===UU?"vp8":UU.startsWith("vp09")?"vp9":UU.startsWith("av01")?"av1":Le.includes(UU)?"prores":"mp3"===UU||"mp4a.69"===UU||"mp4a.6B"===UU||"mp4a.6b"===UU||"mp4a.40.34"===UU?"mp3":UU.startsWith("mp4a.40.")||"mp4a.67"===UU?"aac":"opus"===UU||"Opus"===UU?"opus":"vorbis"===UU?"vorbis":"flac"===UU?"flac":"ac-3"===UU||"ac3"===UU?"ac3":"ec-3"===UU||"eac3"===UU?"eac3":Se.includes(UU)?"dts":"ulaw"===UU?"ulaw":"alaw"===UU?"alaw":Ne.test(UU)?UU:"webvtt"===UU?"webvtt":null,Ee=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Le],Be=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,Ze=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,re=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,Ye=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Ie=(UU,jU)=>{if(!UU)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof UU)throw new TypeError("Video chunk metadata must be an object.");if(!UU.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof UU.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof UU.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!Ee.some((jU=>UU.decoderConfig.codec.startsWith(jU))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(UU.decoderConfig.codedWidth)||UU.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(UU.decoderConfig.codedHeight)||UU.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==UU.decoderConfig.displayAspectWidth&&(!Number.isInteger(UU.decoderConfig.displayAspectWidth)||UU.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==UU.decoderConfig.displayAspectHeight&&(!Number.isInteger(UU.decoderConfig.displayAspectHeight)||UU.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==UU.decoderConfig.displayAspectWidth!==(void 0!==UU.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==UU.decoderConfig.description&&!nj(UU.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==UU.decoderConfig.colorSpace){const{colorSpace:jU}=UU.decoderConfig;if("object"!==typeof jU)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const eU=Object.keys(dU);if(null!=jU.primaries&&!eU.includes(jU.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${eU.join(", ")}.`);const nU=Object.keys(Uj);if(null!=jU.transfer&&!nU.includes(jU.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${nU.join(", ")}.`);const FU=Object.keys(jj);if(null!=jU.matrix&&!FU.includes(jU.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${FU.join(", ")}.`);if(null!=jU.fullRange&&"boolean"!==typeof jU.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(UU.decoderConfig.codec.startsWith("avc1")||UU.decoderConfig.codec.startsWith("avc3")){if(!Be.test(UU.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(UU.decoderConfig.codec.startsWith("hev1")||UU.decoderConfig.codec.startsWith("hvc1")){if(!Ze.test(UU.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(UU.decoderConfig.codec.startsWith("vp8")){if("vp8"!==UU.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(UU.decoderConfig.codec.startsWith("vp09")){if(!re.test(UU.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(UU.decoderConfig.codec.startsWith("av01")){if(!Ye.test(UU.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(Le.some((jU=>UU.decoderConfig.codec.startsWith(jU)))&&!Le.some((jU=>UU.decoderConfig.codec===jU)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Le.join(", ")}.`);if(null!==jU&&oe(UU.decoderConfig.codec)!==jU)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${UU.decoderConfig.codec}\' does not fit to the track codec \'${jU}\'.`)},Ge=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],he=(UU,jU)=>{if(!UU)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof UU)throw new TypeError("Audio chunk metadata must be an object.");if(!UU.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof UU.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof UU.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!Ge.some((jU=>UU.decoderConfig.codec.startsWith(jU))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(UU.decoderConfig.sampleRate)||UU.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(UU.decoderConfig.numberOfChannels)||UU.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==UU.decoderConfig.description&&!nj(UU.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(UU.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==UU.decoderConfig.codec&&"mp4a.6B"!==UU.decoderConfig.codec&&"mp4a.6b"!==UU.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(UU.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(UU.decoderConfig.codec.startsWith("mp3")||UU.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==UU.decoderConfig.codec&&"mp4a.69"!==UU.decoderConfig.codec&&"mp4a.6B"!==UU.decoderConfig.codec&&"mp4a.6b"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(UU.decoderConfig.codec.startsWith("opus")){if("opus"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(UU.decoderConfig.description&&UU.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(UU.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!UU.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(UU.decoderConfig.codec.startsWith("flac")){if("flac"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const jU=42;if(!UU.decoderConfig.description||UU.decoderConfig.description.byteLength<jU)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(UU.decoderConfig.codec.startsWith("ac-3")||UU.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(UU.decoderConfig.codec.startsWith("ec-3")||UU.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(UU.decoderConfig.codec.startsWith("dts")){if(!Se.includes(UU.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Se.join(", ")}.`)}else if((UU.decoderConfig.codec.startsWith("pcm")||UU.decoderConfig.codec.startsWith("ulaw")||UU.decoderConfig.codec.startsWith("alaw"))&&!fe.includes(UU.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${fe.join(", ")}).`);if(null!==jU&&oe(UU.decoderConfig.codec)!==jU)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${UU.decoderConfig.codec}\' does not fit to the track codec \'${jU}\'.`)},Ve=UU=>{if(!UU)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof UU)throw new TypeError("Subtitle metadata must be an object.");if(!UU.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof UU.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof UU.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var ye;!function(UU){UU[UU.FrameCount=1]="FrameCount",UU[UU.FileSize=2]="FileSize",UU[UU.Toc=4]="Toc"}(ye||(ye={}));class ie{constructor(UU,jU,eU,nU,FU){this.bytes=UU,this.view=jU,this.offset=eU,this.start=nU,this.end=FU,this.bufferPos=nU-eU}static tempFromBytes(UU){return new ie(UU,xU(UU),0,0,UU.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(UU){this.bufferPos=UU-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(UU){this.bufferPos+=UU}slice(UU){let jU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-UU;if(UU<this.start||UU+jU>this.end)throw new RangeError("Slicing outside of original slice.");return new ie(this.bytes,this.view,this.offset,UU,UU+jU)}}const ge=(UU,jU)=>{if(UU.filePos<UU.start||UU.filePos+jU>UU.end)throw new RangeError(`Tried reading [${UU.filePos}, ${UU.filePos+jU}), but slice is [${UU.start}, ${UU.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Qe=(UU,jU)=>{ge(UU,jU);const eU=UU.bytes.subarray(UU.bufferPos,UU.bufferPos+jU);return UU.bufferPos+=jU,eU};var Ce,me;!function(UU){UU[UU.Unsynchronisation=128]="Unsynchronisation",UU[UU.ExtendedHeader=64]="ExtendedHeader",UU[UU.ExperimentalIndicator=32]="ExperimentalIndicator",UU[UU.Footer=16]="Footer"}(Ce||(Ce={})),function(UU){UU[UU.ISO_8859_1=0]="ISO_8859_1",UU[UU.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",UU[UU.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",UU[UU.UTF_8=3]="UTF_8"}(me||(me={}));class ke{constructor(UU){this.mutex=new Fj,this.trackTimestampInfo=new WeakMap,this.output=UU}onTrackClose(UU){}validateTimestamp(UU,jU,eU){let nU=this.trackTimestampInfo.get(UU);if(nU){if(eU&&(nU.maxTimestampBeforeLastKeyPacket=nU.maxTimestamp),null!==nU.maxTimestampBeforeLastKeyPacket&&jU<nU.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${jU}s, but largest timestamp is ${nU.maxTimestampBeforeLastKeyPacket}s.`);nU.maxTimestamp=Math.max(nU.maxTimestamp,jU)}else{if(!eU)throw new Error("First packet must be a key packet.");nU={maxTimestamp:jU,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(UU,nU)}}}const se=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const be=UU=>{const jU=Math.floor(UU/36e5),eU=Math.floor(UU%36e5/6e4),nU=Math.floor(UU%6e4/1e3),FU=UU%1e3;return jU.toString().padStart(2,"0")+":"+eU.toString().padStart(2,"0")+":"+nU.toString().padStart(2,"0")+"."+FU.toString().padStart(3,"0")};class Me{constructor(UU){this.writer=UU,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(UU){this.helperView.setUint32(0,UU,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(UU){this.helperView.setUint32(0,Math.floor(UU/2**32),!1),this.helperView.setUint32(4,UU,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(UU){for(let jU=0;jU<UU.length;jU++)this.helperView.setUint8(jU%8,UU.charCodeAt(jU)),jU%8===7&&this.writer.write(this.helper);UU.length%8!==0&&this.writer.write(this.helper.subarray(0,UU.length%8))}writeBox(UU){if(this.offsets.set(UU,this.writer.getPos()),UU.contents&&!UU.children)this.writeBoxHeader(UU,UU.size??UU.contents.byteLength+8),this.writer.write(UU.contents);else{const jU=this.writer.getPos();if(this.writeBoxHeader(UU,0),UU.contents&&this.writer.write(UU.contents),UU.children)for(const FU of UU.children)FU&&this.writeBox(FU);const eU=this.writer.getPos(),nU=UU.size??eU-jU;this.writer.seek(jU),this.writeBoxHeader(UU,nU),this.writer.seek(eU)}}writeBoxHeader(UU,jU){this.writeU32(UU.largeSize?1:jU),this.writeAscii(UU.type),UU.largeSize&&this.writeU64(jU)}measureBoxHeader(UU){return 8+(UU.largeSize?8:0)}patchBox(UU){const jU=this.offsets.get(UU);VU(void 0!==jU);const eU=this.writer.getPos();this.writer.seek(jU),this.writeBox(UU),this.writer.seek(eU)}measureBox(UU){if(UU.contents&&!UU.children){return this.measureBoxHeader(UU)+UU.contents.byteLength}{let jU=this.measureBoxHeader(UU);if(UU.contents&&(jU+=UU.contents.byteLength),UU.children)for(const eU of UU.children)eU&&(jU+=this.measureBox(eU));return jU}}}const xe=new Uint8Array(8),ve=new DataView(xe.buffer),Pe=UU=>[(UU%256+256)%256],de=UU=>(ve.setUint16(0,UU,!1),[xe[0],xe[1]]),Un=UU=>(ve.setInt16(0,UU,!1),[xe[0],xe[1]]),jn=UU=>(ve.setUint32(0,UU,!1),[xe[1],xe[2],xe[3]]),en=UU=>(ve.setUint32(0,UU,!1),[xe[0],xe[1],xe[2],xe[3]]),nn=UU=>(ve.setInt32(0,UU,!1),[xe[0],xe[1],xe[2],xe[3]]),Fn=UU=>(ve.setUint32(0,Math.floor(UU/2**32),!1),ve.setUint32(4,UU,!1),[xe[0],xe[1],xe[2],xe[3],xe[4],xe[5],xe[6],xe[7]]),On=UU=>(ve.setInt32(0,Math.floor(UU/2**32),!1),ve.setUint32(4,UU,!1),[xe[0],xe[1],xe[2],xe[3],xe[4],xe[5],xe[6],xe[7]]),pn=UU=>(ve.setInt16(0,256*UU,!1),[xe[0],xe[1]]),Kn=UU=>(ve.setInt32(0,65536*UU,!1),[xe[0],xe[1],xe[2],xe[3]]),Tn=UU=>(ve.setInt32(0,2**30*UU,!1),[xe[0],xe[1],xe[2],xe[3]]),wn=(UU,jU)=>{const eU=[];let nU=UU;do{let UU=127&nU;nU>>=7,eU.length>0&&(UU|=128),eU.push(UU),void 0!==jU&&jU--}while(nU>0||jU);return eU.reverse()},qn=function(UU){let jU=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const eU=Array(UU.length).fill(null).map(((jU,eU)=>UU.charCodeAt(eU)));return jU&&eU.push(0),eU},un=UU=>[Kn(UU[0]),Kn(UU[1]),Tn(UU[2]),Kn(UU[3]),Kn(UU[4]),Tn(UU[5]),Kn(UU[6]),Kn(UU[7]),Tn(UU[8])],An=(UU,jU,eU)=>({type:UU,contents:jU&&new Uint8Array(jU.flat(10)),children:eU}),Jn=(UU,jU,eU,nU,FU)=>An(UU,[Pe(jU),jn(eU),nU??[]],FU),Wn=()=>An("styp",[qn("iso5"),en(0),qn("iso5"),qn("iso6"),qn("mp41"),qn("cmfc"),qn("dash")]),an=(UU,jU)=>{const eU=Math.max(0,UU.minWrittenTimestamp);let nU=Math.max(0,UU.maxWrittenEndTimestamp-eU);return Number.isFinite(nU)||(nU=0),Jn("sidx",1,0,[en(1),en(MF),Fn(vF(eU,MF)),Fn(0),de(0),de(1),en(2147483647&jU),en(vF(nU,MF)),en(0)])},zn=UU=>({type:"mdat",largeSize:UU}),fn=UU=>An("moov",void 0,[tn(UU.creationTime,UU.trackDatas),...UU.trackDatas.map((jU=>Hn(jU,UU.creationTime))),UU.isFragmented?wF(UU.trackDatas):null,LF(UU)]),tn=(UU,jU)=>{const eU=Math.max(0,...jU.map((UU=>Math.max(0,vF(PF(UU),MF)+vF(UU.startTimestampOffset??0,MF))))),nU=Math.max(0,...jU.map((UU=>UU.track.id)))+1,FU=!kU(UU)||!kU(eU),OU=FU?Fn:en;return Jn("mvhd",+FU,0,[OU(UU),OU(UU),en(MF),OU(eU),Kn(1),pn(1),Array(10).fill(0),un(iU),Array(24).fill(0),en(nU)])},Hn=(UU,jU)=>{const eU=xF(UU),nU=null!==UU.startTimestampOffset&&0!==UU.startTimestampOffset;return An("trak",void 0,[Dn(UU,jU),nU?Rn(UU):null,Ln(UU,jU),void 0!==eU.name?An("udta",void 0,[An("name",[...PU.encode(eU.name)])]):null])},Dn=(UU,jU)=>{const eU=Math.max(0,vF(PF(UU),MF)+vF(UU.startTimestampOffset??0,MF)),nU=!kU(jU)||!kU(eU),FU=nU?Fn:en;let OU;if("video"===UU.type&&UU.track.metadata.transformationMatrix)OU=UU.track.metadata.transformationMatrix;else if("video"===UU.type){const{rotation:jU,flip:eU}=UU.track.metadata;OU=((UU,jU,eU)=>{const[nU,FU,,OU,pU]=UU,KU=Math.abs(nU)*jU+Math.abs(OU)*eU,TU=Math.abs(FU)*jU+Math.abs(pU)*eU;return CU(CU(QU(-jU/2,-eU/2),UU),QU(KU/2,TU/2))})(CU(gU(jU??0),[eU?-1:1,0,0,0,1,0,0,0,1]),UU.info.width,UU.info.height)}else OU=iU;let pU=2;!1!==UU.track.metadata.disposition?.default&&(pU|=1);const KU="video"===UU.type?0:"audio"===UU.type?1:"subtitle"===UU.type?2:pj(UU);return Jn("tkhd",+nU,pU,[FU(jU),FU(jU),en(UU.track.id),en(0),FU(eU),Array(8).fill(0),de(0),de(KU),pn("audio"===UU.type?1:0),de(0),un(OU),Kn("video"===UU.type?UU.info.width:0),Kn("video"===UU.type?UU.info.height:0)])},Rn=UU=>{const jU=UU.startTimestampOffset;if(VU(null!==jU),jU>0){const eU=vF(jU,MF),nU=vF(PF(UU),MF),FU=!kU(eU)||!kU(nU),OU=FU?Fn:en,pU=FU?On:nn;return An("edts",void 0,[Jn("elst",FU?1:0,0,[en(2),OU(eU),pU(-1),Kn(1),OU(nU),pU(0),Kn(1)])])}{const nU=vF(-jU,UU.timescale),FU=Math.max(0,vF(PF(UU),MF)+vF(jU,MF)),OU=!((eU=nU)>=-(2**31)&&eU<2**31)||!kU(FU),pU=OU?Fn:en,KU=OU?On:nn;return An("edts",void 0,[Jn("elst",OU?1:0,0,[en(1),pU(FU),KU(nU),Kn(1)])])}var eU},Ln=(UU,jU)=>An("mdia",void 0,[Sn(UU,jU),Xn(!0,cn[UU.type],Nn[UU.type]),En(UU)]),Sn=(UU,jU)=>{const eU=vF(PF(UU),UU.timescale),nU=!kU(jU)||!kU(eU),FU=nU?Fn:en;return Jn("mdhd",+nU,0,[FU(jU),FU(jU),en(UU.timescale),FU(eU),de(VF(UU.track.metadata.languageCode??Tj)),de(0)])},cn={video:"vide",audio:"soun",subtitle:"text"},Nn={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Xn=function(UU,jU,eU){let nU=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Jn("hdlr",0,0,[UU?qn("mhlr"):en(0),qn(jU),qn(nU),en(0),en(0),qn(eU,!0)])},En=UU=>An("minf",void 0,[Bn[UU.type](),Zn(),In(UU)]),Bn={video:()=>Jn("vmhd",0,1,[de(0),de(0),de(0),de(0)]),audio:()=>Jn("smhd",0,0,[de(0),de(0)]),subtitle:()=>Jn("nmhd",0,0)},Zn=()=>An("dinf",void 0,[rn()]),rn=()=>Jn("dref",0,0,[en(1)],[Yn()]),Yn=()=>Jn("url ",0,1),In=UU=>{const jU=UU.compositionTimeOffsetTable.length>1||UU.compositionTimeOffsetTable.some((UU=>0!==UU.sampleCompositionTimeOffset));return An("stbl",void 0,[Gn(UU),eF(UU),jU?KF(UU):null,jU?TF(UU):null,FF(UU),OF(UU),pF(UU),nF(UU)])},Gn=UU=>{let jU;if("video"===UU.type)jU=hn(ZF(UU.track.source._codec,UU.info.decoderConfig.codec),UU);else if("audio"===UU.type){const eU=YF(UU.track.source._codec,UU.info.decoderConfig.codec,UU.muxer.isQuickTime);VU(eU),jU=Cn(eU,UU)}else"subtitle"===UU.type&&(jU=jF(GF[UU.track.source._codec],UU));return VU(jU),Jn("stsd",0,0,[en(1)],[jU])},hn=(UU,jU)=>An(UU,[Array(6).fill(0),de(1),de(0),de(0),Array(12).fill(0),de(jU.info.width),de(jU.info.height),en(4718592),en(4718592),en(0),de(1),Pe(18),qn(Yj),Array(13).fill(0),de(jU.info.hasAlphaChannel?32:24),Un(65535)],[rF[jU.track.source._codec]?.(jU)??null,yn(jU),ej(jU.info.decoderConfig.colorSpace)?null:gn(jU),Vn(jU)]),Vn=UU=>0===UU.avgBitrate&&0===UU.maxBitrate?null:An("btrt",[en(0),en(UU.maxBitrate),en(UU.avgBitrate)]),yn=UU=>UU.info.pixelAspectRatio.num===UU.info.pixelAspectRatio.den?null:An("pasp",[en(UU.info.pixelAspectRatio.num),en(UU.info.pixelAspectRatio.den)]),gn=UU=>{const jU=UU.info.decoderConfig.colorSpace;return An("colr",[qn(UU.muxer.isQuickTime?"nclc":"nclx"),de(null!=jU?.primaries?dU[jU.primaries]:2),de(null!=jU?.transfer?Uj[jU.transfer]:2),de(null!=jU?.matrix?jj[jU.matrix]:2),UU.muxer.isQuickTime?[]:Pe((jU?.fullRange?1:0)<<7)])},Qn=UU=>{if(!UU.info.decoderConfig)return null;const jU=UU.info.decoderConfig,eU=jU.codec.split("."),nU=Number(eU[1]),FU=Number(eU[2]),OU=(Number(eU[3])<<4)+((eU[4]?Number(eU[4]):1)<<1)+(eU[8]?Number(eU[8]):Number(jU.colorSpace?.fullRange??0)),pU=eU[5]?Number(eU[5]):jU.colorSpace?.primaries?dU[jU.colorSpace.primaries]:1,KU=eU[6]?Number(eU[6]):jU.colorSpace?.transfer?Uj[jU.colorSpace.transfer]:1,TU=eU[7]?Number(eU[7]):jU.colorSpace?.matrix?jj[jU.colorSpace.matrix]:1;return Jn("vpcC",1,0,[Pe(nU),Pe(FU),Pe(OU),Pe(pU),Pe(KU),Pe(TU),de(0)])},Cn=(UU,jU)=>{let eU,nU=0,FU=16;const OU=fe.includes(jU.track.source._codec);if(OU){const UU=jU.track.source._codec,{sampleSize:eU}=Xe(UU);FU=8*eU,FU>16&&(nU=1)}if(jU.muxer.isQuickTime&&(nU=1),0===nU)eU=[Array(6).fill(0),de(1),de(nU),de(0),en(0),de(jU.info.numberOfChannels),de(FU),de(0),de(0),de(jU.info.sampleRate<65536?jU.info.sampleRate:0),de(0)];else{const UU=OU?0:-2;eU=[Array(6).fill(0),de(1),de(nU),de(0),en(0),de(jU.info.numberOfChannels),de(Math.min(FU,16)),Un(UU),de(0),de(jU.info.sampleRate<65536?jU.info.sampleRate:0),de(0),OU?[en(1),en(FU/8),en(jU.info.numberOfChannels*FU/8)]:[en(0),en(0),en(0)],en(2)]}return An(UU,eU,[IF(jU.track.source._codec,jU.muxer.isQuickTime)?.(jU)??null,Vn(jU)])},mn=UU=>{let jU;switch(UU.track.source._codec){case"aac":jU=64;break;case"mp3":jU=107;break;case"vorbis":jU=221;break;default:throw new Error(`Unhandled audio codec: ${UU.track.source._codec}`)}let eU=[...Pe(jU),...Pe(21),...jn(0),...en(UU.maxBitrate),...en(UU.avgBitrate)];if(UU.info.decoderConfig.description){const jU=MU(UU.info.decoderConfig.description);eU=[...eU,...Pe(5),...wn(jU.byteLength),...jU]}return eU=[...de(1),...Pe(0),...Pe(4),...wn(eU.length),...eU,...Pe(6),...Pe(1),...Pe(2)],eU=[...Pe(3),...wn(eU.length),...eU],Jn("esds",0,0,eU)},kn=UU=>An("wave",void 0,[sn(UU),bn(UU),An("\\0\\0\\0\\0")]),sn=UU=>An("frma",[qn(YF(UU.track.source._codec,UU.info.decoderConfig.codec,UU.muxer.isQuickTime))]),bn=UU=>{const{littleEndian:jU}=Xe(UU.track.source._codec);return An("enda",[de(+jU)])},Mn=UU=>{let jU=UU.info.numberOfChannels,eU=3840,nU=UU.info.sampleRate,FU=0,OU=0,pU=new Uint8Array(0);const KU=UU.info.decoderConfig?.description;if(KU){VU(KU.byteLength>=18);const UU=MU(KU),TU=ee(UU);jU=TU.outputChannelCount,eU=TU.preSkip,nU=TU.inputSampleRate,FU=TU.outputGain,OU=TU.channelMappingFamily,TU.channelMappingTable&&(pU=TU.channelMappingTable)}return An("dOps",[Pe(0),Pe(jU),de(eU),en(nU),Un(FU),Pe(OU),...pU])},xn=UU=>{const jU=UU.info.decoderConfig?.description;VU(jU);const eU=MU(jU);return Jn("dfLa",0,0,[...eU.subarray(4)])},vn=UU=>{const{littleEndian:jU,sampleSize:eU}=Xe(UU.track.source._codec);return Jn("pcmC",0,0,[Pe(+jU),Pe(8*eU)])},Pn=UU=>{VU(UU.info.primingPacket);const jU=(UU=>{if(UU.length<7)return null;if(11!==UU[0]||119!==UU[1])return null;const jU=new Rj(UU);jU.skipBits(16),jU.skipBits(16);const eU=jU.readBits(2);if(3===eU)return null;const nU=jU.readBits(6),FU=jU.readBits(5);if(FU>8)return null;const OU=jU.readBits(3),pU=jU.readBits(3);return 0!==(1&pU)&&1!==pU&&jU.skipBits(2),0!==(4&pU)&&jU.skipBits(2),2===pU&&jU.skipBits(2),{fscod:eU,bsid:FU,bsmod:OU,acmod:pU,lfeon:jU.readBits(1),bitRateCode:Math.floor(nU/2)}})(UU.info.primingPacket.data);if(!jU)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const eU=new Uint8Array(3),nU=new Rj(eU);return nU.writeBits(2,jU.fscod),nU.writeBits(5,jU.bsid),nU.writeBits(3,jU.bsmod),nU.writeBits(3,jU.acmod),nU.writeBits(1,jU.lfeon),nU.writeBits(5,jU.bitRateCode),nU.writeBits(5,0),An("dac3",[...eU])},dn=UU=>{VU(UU.info.primingPacket);const jU=(UU=>{if(UU.length<6)return null;if(11!==UU[0]||119!==UU[1])return null;const jU=new Rj(UU);jU.skipBits(16);const eU=jU.readBits(2);if(jU.skipBits(3),0!==eU&&2!==eU)return null;const nU=jU.readBits(11),FU=jU.readBits(2);let OU,pU=0;3===FU?(pU=jU.readBits(2),OU=3):OU=jU.readBits(2);const KU=jU.readBits(3),TU=jU.readBits(1),wU=jU.readBits(5);if(wU<11||wU>16)return null;const qU=Fe[OU];let uU;return uU=FU<3?Zj[FU]/1e3:rj[pU]/1e3,{dataRate:Math.round((nU+1)*uU/(16*qU)),substreams:[{fscod:FU,fscod2:pU,bsid:wU,bsmod:0,acmod:KU,lfeon:TU,numDepSub:0,chanLoc:0}]}})(UU.info.primingPacket.data);if(!jU)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let eU=16;for(const pU of jU.substreams)eU+=23,pU.numDepSub>0?eU+=9:eU+=1;const nU=Math.ceil(eU/8),FU=new Uint8Array(nU),OU=new Rj(FU);OU.writeBits(13,jU.dataRate),OU.writeBits(3,jU.substreams.length-1);for(const pU of jU.substreams)OU.writeBits(2,pU.fscod),OU.writeBits(5,pU.bsid),OU.writeBits(1,0),OU.writeBits(1,0),OU.writeBits(3,pU.bsmod),OU.writeBits(3,pU.acmod),OU.writeBits(1,pU.lfeon),OU.writeBits(3,0),OU.writeBits(4,pU.numDepSub),pU.numDepSub>0?OU.writeBits(9,pU.chanLoc):OU.writeBits(1,0);return An("dec3",[...FU])},UF=UU=>{VU(UU.info.primingPacket);const jU=le(UU.info.primingPacket.data);if(!jU)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return An("ddts",[...ae(jU)])},jF=(UU,jU)=>An(UU,[Array(6).fill(0),de(1)],[hF[jU.track.source._codec](jU),Vn(jU)]),eF=UU=>Jn("stts",0,0,[en(UU.timeToSampleTable.length),UU.timeToSampleTable.map((UU=>[en(UU.sampleCount),en(UU.sampleDelta)]))]),nF=UU=>{if(UU.samples.every((UU=>"key"===UU.type)))return null;const jU=[...UU.samples.entries()].filter((UU=>{let[,jU]=UU;return"key"===jU.type}));return Jn("stss",0,0,[en(jU.length),jU.map((UU=>{let[jU]=UU;return en(jU+1)}))])},FF=UU=>Jn("stsc",0,0,[en(UU.compactlyCodedChunkTable.length),UU.compactlyCodedChunkTable.map((UU=>[en(UU.firstChunk),en(UU.samplesPerChunk),en(1)]))]),OF=UU=>{if("audio"===UU.type&&UU.info.requiresPcmTransformation){const{sampleSize:jU}=Xe(UU.track.source._codec);return Jn("stsz",0,0,[en(jU*UU.info.numberOfChannels),en(UU.samples.reduce(((jU,eU)=>jU+vF(eU.duration,UU.timescale)),0))])}return Jn("stsz",0,0,[en(0),en(UU.samples.length),UU.samples.map((UU=>en(UU.size)))])},pF=UU=>UU.finalizedChunks.length>0&&mU(UU.finalizedChunks).offset>=2**32?Jn("co64",0,0,[en(UU.finalizedChunks.length),UU.finalizedChunks.map((UU=>Fn(UU.offset)))]):Jn("stco",0,0,[en(UU.finalizedChunks.length),UU.finalizedChunks.map((UU=>en(UU.offset)))]),KF=UU=>Jn("ctts",1,0,[en(UU.compositionTimeOffsetTable.length),UU.compositionTimeOffsetTable.map((UU=>[en(UU.sampleCount),nn(UU.sampleCompositionTimeOffset)]))]),TF=UU=>{let jU=1/0,eU=-1/0,nU=1/0,FU=-1/0;VU(UU.compositionTimeOffsetTable.length>0),VU(UU.samples.length>0);for(let pU=0;pU<UU.compositionTimeOffsetTable.length;pU++){const nU=UU.compositionTimeOffsetTable[pU];jU=Math.min(jU,nU.sampleCompositionTimeOffset),eU=Math.max(eU,nU.sampleCompositionTimeOffset)}for(let pU=0;pU<UU.samples.length;pU++){const jU=UU.samples[pU];nU=Math.min(nU,vF(jU.timestamp,UU.timescale)),FU=Math.max(FU,vF(jU.timestamp+jU.duration,UU.timescale))}const OU=Math.max(-jU,0);return FU>=2**31?null:Jn("cslg",0,0,[nn(OU),nn(jU),nn(eU),nn(nU),nn(FU)])},wF=UU=>An("mvex",void 0,UU.map(qF)),qF=UU=>Jn("trex",0,0,[en(UU.track.id),en(1),en(0),en(0),en(0)]),uF=(UU,jU)=>An("moof",void 0,[AF(UU),...jU.map(JF)]),AF=UU=>Jn("mfhd",0,0,[en(UU)]),lF=UU=>{let jU=0,eU=0;const nU="delta"===UU.type;return eU|=+nU,jU|=nU?1:2,jU<<24|eU<<16},JF=UU=>An("traf",void 0,[WF(UU),aF(UU),zF(UU)]),WF=UU=>{VU(UU.currentChunk);let jU=0;jU|=8,jU|=16,jU|=32,jU|=131072;const eU=UU.currentChunk.samples[1]??UU.currentChunk.samples[0],nU={duration:eU.timescaleUnitsToNextSample,size:eU.size,flags:lF(eU)};return Jn("tfhd",0,131128,[en(UU.track.id),en(nU.duration),en(nU.size),en(nU.flags)])},aF=UU=>(VU(UU.currentChunk),Jn("tfdt",1,0,[Fn(vF(UU.currentChunk.startTimestamp,UU.timescale))])),zF=UU=>{VU(UU.currentChunk);const jU=UU.currentChunk.samples.map((UU=>UU.timescaleUnitsToNextSample)),eU=UU.currentChunk.samples.map((UU=>UU.size)),nU=UU.currentChunk.samples.map(lF),FU=UU.currentChunk.samples.map((jU=>vF(jU.timestamp-jU.decodeTimestamp,UU.timescale))),OU=new Set(jU),pU=new Set(eU),KU=new Set(nU),TU=new Set(FU),wU=2===KU.size&&nU[0]!==nU[1],qU=OU.size>1,uU=pU.size>1,AU=!wU&&KU.size>1,lU=TU.size>1||[...TU].some((UU=>0!==UU));let JU=0;return JU|=1,JU|=4*+wU,JU|=256*+qU,JU|=512*+uU,JU|=1024*+AU,JU|=2048*+lU,Jn("trun",1,JU,[en(UU.currentChunk.samples.length),en(UU.currentChunk.offset-UU.currentChunk.moofOffset||0),wU?en(nU[0]):[],UU.currentChunk.samples.map(((UU,OU)=>[qU?en(jU[OU]):[],uU?en(eU[OU]):[],AU?en(nU[OU]):[],lU?nn(FU[OU]):[]]))])},fF=UU=>Jn("tfra",1,0,[en(UU.track.id),en(63),en(UU.finalizedChunks.length),UU.finalizedChunks.map((jU=>[Fn(vF(jU.samples[0].timestamp,UU.timescale)),Fn(jU.moofOffset),en(jU.trafIndex+1),en(1),en(1)]))]),tF=()=>Jn("mfro",0,0,[en(0)]),HF=()=>An("vtte"),DF=(UU,jU,eU,nU,FU)=>An("vttc",void 0,[null!==FU?An("vsid",[nn(FU)]):null,null!==eU?An("iden",[...PU.encode(eU)]):null,null!==jU?An("ctim",[...PU.encode(be(jU))]):null,null!==nU?An("sttg",[...PU.encode(nU)]):null,An("payl",[...PU.encode(UU)])]),RF=UU=>An("vtta",[...PU.encode(UU)]),LF=UU=>{const jU=[],eU=UU.format._options.metadataFormat??"auto",nU=UU.output._metadataTags;if("mdir"===eU||"auto"===eU&&!UU.isQuickTime){const UU=oF(nU);UU&&jU.push(UU)}else if("mdta"===eU){const UU=EF(nU);UU&&jU.push(UU)}else("udta"===eU||"auto"===eU&&UU.isQuickTime)&&SF(jU,UU.output._metadataTags);return 0===jU.length?null:An("udta",void 0,jU)},SF=(UU,jU)=>{for(const{key:eU,value:nU}of Jj(jU))switch(eU){case"title":UU.push(cF("\\xa9nam",nU));break;case"description":UU.push(cF("\\xa9des",nU));break;case"artist":UU.push(cF("\\xa9ART",nU));break;case"album":UU.push(cF("\\xa9alb",nU));break;case"albumArtist":UU.push(cF("albr",nU));break;case"genre":UU.push(cF("\\xa9gen",nU));break;case"date":UU.push(cF("\\xa9day",nU.toISOString().slice(0,10)));break;case"comment":UU.push(cF("\\xa9cmt",nU));break;case"lyrics":UU.push(cF("\\xa9lyr",nU));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:pj(eU)}if(jU.raw)for(const eU in jU.raw){const nU=jU.raw[eU];null==nU||4!==eU.length||UU.some((UU=>UU.type===eU))||("string"===typeof nU?UU.push(cF(eU,nU)):nU instanceof Uint8Array&&UU.push(An(eU,Array.from(nU))))}},cF=(UU,jU)=>{const eU=PU.encode(jU);return An(UU,[de(eU.length),de(VF("und")),Array.from(eU)])},NF={"image/jpeg":13,"image/png":14,"image/bmp":27},XF=(UU,jU)=>{const eU=[];for(const{key:nU,value:FU}of Jj(UU))switch(nU){case"title":eU.push({key:jU?"title":"\\xa9nam",value:BF(FU)});break;case"description":eU.push({key:jU?"description":"\\xa9des",value:BF(FU)});break;case"artist":eU.push({key:jU?"artist":"\\xa9ART",value:BF(FU)});break;case"album":eU.push({key:jU?"album":"\\xa9alb",value:BF(FU)});break;case"albumArtist":eU.push({key:jU?"album_artist":"aART",value:BF(FU)});break;case"comment":eU.push({key:jU?"comment":"\\xa9cmt",value:BF(FU)});break;case"genre":eU.push({key:jU?"genre":"\\xa9gen",value:BF(FU)});break;case"beatsPerMinute":jU||eU.push({key:"tmpo",value:An("data",[en(21),en(0),de(FU)])});break;case"lyrics":eU.push({key:jU?"lyrics":"\\xa9lyr",value:BF(FU)});break;case"date":eU.push({key:jU?"date":"\\xa9day",value:BF(FU.toISOString().slice(0,10))});break;case"images":for(const UU of FU)"coverFront"===UU.kind&&eU.push({key:"covr",value:An("data",[en(NF[UU.mimeType]??0),en(0),Array.from(UU.data)])});break;case"trackNumber":if(jU){const jU=void 0!==UU.tracksTotal?`${FU}/${UU.tracksTotal}`:FU.toString();eU.push({key:"track",value:BF(jU)})}else eU.push({key:"trkn",value:An("data",[en(0),en(0),de(0),de(FU),de(UU.tracksTotal??0),de(0)])});break;case"discNumber":jU||eU.push({key:"disc",value:An("data",[en(0),en(0),de(0),de(FU),de(UU.discsTotal??0),de(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:pj(nU)}if(UU.raw)for(const nU in UU.raw){const FU=UU.raw[nU];null==FU||!jU&&4!==nU.length||eU.some((UU=>UU.key===nU))||("string"===typeof FU?eU.push({key:nU,value:BF(FU)}):FU instanceof Uint8Array?eU.push({key:nU,value:An("data",[en(0),en(0),Array.from(FU)])}):FU instanceof Hj&&eU.push({key:nU,value:An("data",[en(NF[FU.mimeType]??0),en(0),Array.from(FU.data)])}))}return eU},oF=UU=>{const jU=XF(UU,!1);return 0===jU.length?null:Jn("meta",0,0,void 0,[Xn(!1,"mdir","","appl"),An("ilst",void 0,jU.map((UU=>An(UU.key,void 0,[UU.value]))))])},EF=UU=>{const jU=XF(UU,!0);return 0===jU.length?null:An("meta",void 0,[Xn(!1,"mdta",""),Jn("keys",0,0,[en(jU.length)],jU.map((UU=>An("mdta",[...PU.encode(UU.key)])))),An("ilst",void 0,jU.map(((UU,jU)=>{const eU=String.fromCharCode(...en(jU+1));return An(eU,void 0,[UU.value])})))])},BF=UU=>An("data",[en(1),en(0),...PU.encode(UU)]),ZF=(UU,jU)=>{switch(UU){case"avc":return jU.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return jU}},rF={avc:UU=>UU.info.decoderConfig&&An("avcC",[...MU(UU.info.decoderConfig.description)]),hevc:UU=>UU.info.decoderConfig&&An("hvcC",[...MU(UU.info.decoderConfig.description)]),vp8:Qn,vp9:Qn,av1:UU=>An("av1C",ce(UU.info.decoderConfig.codec)),prores:null},YF=(UU,jU,eU)=>{switch(UU){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return jU}if(eU)switch(UU){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(UU){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},IF=(UU,jU)=>{switch(UU){case"aac":case"mp3":case"vorbis":return mn;case"opus":return Mn;case"flac":return xn;case"ac3":return Pn;case"eac3":return dn;case"dts":return UF}if(jU)switch(UU){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return kn}else switch(UU){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return vn}return null},GF={webvtt:"wvtt"},hF={webvtt:UU=>An("vttC",[...PU.encode(UU.info.config.description)])},VF=UU=>{VU(3===UU.length);let jU=0;for(let eU=0;eU<3;eU++)jU<<=5,jU+=UU.charCodeAt(eU)-96;return jU};class yF{constructor(UU,jU){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,UU._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=UU,UU._setMonotonicity(jU),UU._writerAcquired=!0}start(){VU(!this.started),this.target._start(),this.started=!0}write(UU){VU(this.started&&!this.finalized),this.maybeTrackWrites(UU),this.target._write(UU,this.pos),this.pos+=UU.byteLength}seek(UU){this.pos=UU}getPos(){return this.pos}async flush(){return VU(this.started&&!this.finalized),this.target._flush()}async finalize(){VU(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(UU){if(!this.trackedWrites)return;let jU=this.getPos();if(jU<this.trackedStart){if(jU+UU.byteLength<=this.trackedStart)return;UU=UU.subarray(this.trackedStart-jU),jU=0}const eU=jU+UU.byteLength-this.trackedStart;let nU=this.trackedWrites.byteLength;for(;nU<eU;)nU*=2;if(nU!==this.trackedWrites.byteLength){const UU=new Uint8Array(nU);UU.set(this.trackedWrites,0),this.trackedWrites=UU}this.trackedWrites.set(UU,jU-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,jU+UU.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const UU={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,UU}}eU(10);class iF extends fj{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(UU){!1!==this._monotonicity&&(this._monotonicity=UU)}_dispatchWrite(UU,jU){this.onwrite?.(UU,jU),this._emit("write",{start:UU,end:jU})}slice(UU){if(!Number.isInteger(UU)||UU<0)throw new TypeError("offset must be a non-negative integer.");return new kF(this,UU)}}const gF=65536,QF=2**32;class CF extends iF{constructor(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!UU||"object"!==typeof UU)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==UU.onFinalize&&"function"!==typeof UU.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=UU,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(gF,{maxByteLength:QF})}catch{this._buffer=new ArrayBuffer(gF),this._supportsResize=!1}else this._buffer=new ArrayBuffer(gF);this._bytes=new Uint8Array(this._buffer)}_ensureSize(UU){let jU=this._buffer.byteLength;for(;jU<UU;)jU*=2;if(jU!==this._buffer.byteLength){if(jU>QF)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(jU);else{const UU=new ArrayBuffer(jU),eU=new Uint8Array(UU);eU.set(this._bytes,0),this._buffer=UU,this._bytes=eU}}}_start(){}_write(UU,jU){this._ensureSize(jU+UU.byteLength),this._bytes.set(UU,jU),this._maxPos=Math.max(this._maxPos,jU+UU.byteLength),this._dispatchWrite(jU,jU+UU.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(UU,jU){return this._bytes.slice(UU,jU)}}class mF extends iF{_start(){}_write(UU,jU){this._dispatchWrite(jU,jU+UU.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class kF extends iF{constructor(UU,jU){super(),this._baseTarget=UU,this._offset=jU}_start(){}_write(UU,jU){this._baseTarget._write(UU,this._offset+jU),this._dispatchWrite(jU,jU+UU.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(UU){super._setMonotonicity(UU),this._baseTarget._setMonotonicity(UU)}}class sF{constructor(UU,jU){if(this.rootPath=UU,this.getTarget=jU,"string"!==typeof UU)throw new TypeError("rootPath must be a string.");if("function"!==typeof jU)throw new TypeError("getTarget must be a function.")}}const bF=UU=>{const jU=UU.filePos,eU=Qe(UU,9),nU=new Rj(eU);if(4095!==nU.readBits(12))return null;nU.skipBits(1);if(0!==nU.readBits(2))return null;const FU=nU.readBits(1),OU=nU.readBits(2)+1,pU=nU.readBits(4);if(15===pU)return null;nU.skipBits(1);const KU=nU.readBits(3);if(0===KU)throw new Error("ADTS frames with channel configuration 0 are not supported.");nU.skipBits(1),nU.skipBits(1),nU.skipBits(1),nU.skipBits(1);const TU=nU.readBits(13);nU.skipBits(11);const wU=nU.readBits(2)+1;if(1!==wU)throw new Error("ADTS frames with more than one AAC frame are not supported.");let qU=null;return 1===FU?UU.filePos-=2:qU=nU.readBits(16),{objectType:OU,samplingFrequencyIndex:pU,channelConfiguration:KU,frameLength:TU,numberOfAacFrames:wU,crcCheck:qU,startPos:jU}},MF=57600,xF=UU=>{const jU={},eU=UU.track;return void 0!==eU.metadata.name&&(jU.name=eU.metadata.name),jU},vF=function(UU,jU){const eU=UU*jU;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(eU):eU},PF=UU=>{if(0===UU.samples.length)return 0;let jU=1/0,eU=-1/0;for(let nU=0;nU<UU.samples.length;nU++){const FU=UU.samples[nU];FU.timestamp<jU&&(jU=FU.timestamp),FU.timestamp+FU.duration>eU&&(eU=FU.timestamp+FU.duration)}return jU===1/0?0:eU-jU};class dF extends ke{constructor(UU,jU){super(UU),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new CF,this.auxWriter=new yF(this.auxTarget,!1),this.auxBoxWriter=new Me(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=Oj(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=jU,this.formatOptions={...jU._options},this.isQuickTime=jU instanceof RO,this.isCmaf=jU instanceof DO,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(jU instanceof DO?1/0:1),this.auxWriter.start()}async start(){const UU=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((UU=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:UU instanceof CF)),this.boxWriter=new Me(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof CF&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const UU=await this.output._getInitTarget(),jU=new yF(UU,!0);jU.start(),this.initWriter=jU,this.initBoxWriter=new Me(jU)}const jU=this.output.tracks.some((UU=>UU.isVideoTrack()&&"avc"===UU.source._codec));{const UU=this.initBoxWriter??this.boxWriter;if(VU(UU),this.formatOptions.onFtyp&&UU.writer.startTrackingWrites(),UU.writeBox((UU=>{const jU=512;return UU.isQuickTime?An("ftyp",[qn("qt  "),en(jU),qn("qt  ")]):UU.fragmented?UU.cmaf?An("ftyp",[qn("iso5"),en(jU),qn("iso5"),qn("iso6"),qn("mp41"),qn("cmfc"),qn("dash")]):An("ftyp",[qn("iso5"),en(jU),qn("iso5"),qn("iso6"),qn("mp41")]):An("ftyp",[qn("isom"),en(jU),qn("isom"),UU.holdsAvc?qn("avc1"):[],qn("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:jU,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:jU,start:eU}=UU.writer.stopTrackingWrites();this.formatOptions.onFtyp(jU,eU)}this.ftypSize=UU.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const eU of this.output.tracks)if(void 0===eU.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(VU(this.writer),VU(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=zn(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const eU of this.output.tracks)eU.isVideoTrack()&&eU.metadata.decoderConfig?this.getVideoTrackData(eU,eU.metadata.primingPacket??null,{decoderConfig:eU.metadata.decoderConfig}):eU.isAudioTrack()&&eU.metadata.decoderConfig&&this.getAudioTrackData(eU,eU.metadata.primingPacket??null,{decoderConfig:eU.metadata.decoderConfig});UU()}allTracksAreKnown(){for(const UU of this.output.tracks)if(!UU.source._closed&&!this.trackDatas.some((jU=>jU.track===UU)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const UU=this.trackDatas.map((UU=>{if("video"===UU.type)return UU.info.decoderConfig.codec;if("audio"===UU.type)return UU.info.decoderConfig.codec;return{webvtt:"wvtt"}[UU.track.source._codec]}));return(UU=>{let jU=(UU.hasVideo?"video/":UU.hasAudio?"audio/":"application/")+(UU.isQuickTime?"quicktime":"mp4");UU.codecStrings.length>0&&(jU+=`; codecs="${[...new Set(UU.codecStrings)].join(", ")}"`);return jU})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((UU=>"video"===UU.type)),hasAudio:this.trackDatas.some((UU=>"audio"===UU.type)),codecStrings:UU})}getVideoTrackData(UU,jU,eU){const nU=this.trackDatas.find((jU=>jU.track===UU));if(nU)return nU;Ie(eU,UU.source._codec),VU(eU),VU(eU.decoderConfig);const FU={...eU.decoderConfig};VU(void 0!==FU.codedWidth),VU(void 0!==FU.codedHeight);let OU=!1;if("avc"!==UU.source._codec||FU.description){if("hevc"===UU.source._codec&&!FU.description){if(!jU)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const UU=sj(jU.data);if(!UU)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");FU.description=(UU=>{const jU=[];jU.push(UU.configurationVersion),jU.push((3&UU.generalProfileSpace)<<6|(1&UU.generalTierFlag)<<5|31&UU.generalProfileIdc),jU.push(UU.generalProfileCompatibilityFlags>>>24&255),jU.push(UU.generalProfileCompatibilityFlags>>>16&255),jU.push(UU.generalProfileCompatibilityFlags>>>8&255),jU.push(255&UU.generalProfileCompatibilityFlags),jU.push(...UU.generalConstraintIndicatorFlags),jU.push(255&UU.generalLevelIdc),jU.push(240|UU.minSpatialSegmentationIdc>>8&15),jU.push(255&UU.minSpatialSegmentationIdc),jU.push(252|3&UU.parallelismType),jU.push(252|3&UU.chromaFormatIdc),jU.push(248|7&UU.bitDepthLumaMinus8),jU.push(248|7&UU.bitDepthChromaMinus8),jU.push(UU.avgFrameRate>>8&255),jU.push(255&UU.avgFrameRate),jU.push((3&UU.constantFrameRate)<<6|(7&UU.numTemporalLayers)<<3|(1&UU.temporalIdNested)<<2|3&UU.lengthSizeMinusOne),jU.push(255&UU.arrays.length);for(const eU of UU.arrays){jU.push((1&eU.arrayCompleteness)<<7|63&eU.nalUnitType),jU.push(eU.nalUnits.length>>8&255),jU.push(255&eU.nalUnits.length);for(const UU of eU.nalUnits){jU.push(UU.length>>8&255),jU.push(255&UU.length);for(let eU=0;eU<UU.length;eU++)jU.push(UU[eU])}}return new Uint8Array(jU)})(UU),OU=!0}}else{if(!jU)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const UU=gj(jU.data);if(!UU)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");FU.description=(UU=>{const jU=[];jU.push(UU.configurationVersion),jU.push(UU.avcProfileIndication),jU.push(UU.profileCompatibility),jU.push(UU.avcLevelIndication),jU.push(252|3&UU.lengthSizeMinusOne),jU.push(224|31&UU.sequenceParameterSets.length);for(const eU of UU.sequenceParameterSets){const UU=eU.byteLength;jU.push(UU>>8),jU.push(255&UU);for(let nU=0;nU<UU;nU++)jU.push(eU[nU])}jU.push(UU.pictureParameterSets.length);for(const eU of UU.pictureParameterSets){const UU=eU.byteLength;jU.push(UU>>8),jU.push(255&UU);for(let nU=0;nU<UU;nU++)jU.push(eU[nU])}if((100===UU.avcProfileIndication||110===UU.avcProfileIndication||122===UU.avcProfileIndication||144===UU.avcProfileIndication)&&null!==UU.chromaFormat){VU(null!==UU.bitDepthLumaMinus8),VU(null!==UU.bitDepthChromaMinus8),VU(null!==UU.sequenceParameterSetExt),jU.push(252|3&UU.chromaFormat),jU.push(248|7&UU.bitDepthLumaMinus8),jU.push(248|7&UU.bitDepthChromaMinus8),jU.push(UU.sequenceParameterSetExt.length);for(const eU of UU.sequenceParameterSetExt){const UU=eU.byteLength;jU.push(UU>>8),jU.push(255&UU);for(let nU=0;nU<UU;nU++)jU.push(eU[nU])}}return new Uint8Array(jU)})(UU),OU=!0}const pU=((UU,jU)=>{const eU=UU<0?-1:1;let nU=0,FU=1,OU=1,pU=0,KU=UU=Math.abs(UU);for(;;){const UU=Math.floor(KU),TU=UU*OU+nU,wU=UU*pU+FU;if(wU>jU)return{num:eU*OU,den:pU};if(nU=OU,FU=pU,OU=TU,pU=wU,KU=1/(KU-UU),!isFinite(KU))break}return{num:eU*OU,den:pU}})(1/(UU.metadata.frameRate??MF),1e6).den,KU=FU.displayAspectWidth,TU=FU.displayAspectHeight,wU=void 0===KU||void 0===TU?{num:1,den:1}:aj({num:KU*FU.codedHeight,den:TU*FU.codedWidth}),qU="ap4h"===FU.codec||"ap4x"===FU.codec,uU={muxer:this,track:UU,type:"video",info:{width:FU.codedWidth,height:FU.codedHeight,pixelAspectRatio:wU,decoderConfig:FU,requiresAnnexBTransformation:OU,hasAlphaChannel:qU},timescale:pU,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:UU.source._nominalBitrate??UU.metadata.averageBitrate??0,maxBitrate:UU.source._nominalBitrate??UU.metadata.bitrate??0};return this.trackDatas.push(uU),this.trackDatas.sort(((UU,jU)=>UU.track.id-jU.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),uU}getAudioTrackData(UU,jU,eU){const nU=this.trackDatas.find((jU=>jU.track===UU));if(nU)return nU;he(eU,UU.source._codec),VU(eU),VU(eU.decoderConfig);const FU={...eU.decoderConfig};let OU=!1;if("aac"===UU.source._codec&&!FU.description){if(!jU)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const UU=bF(ie.tempFromBytes(jU.data));if(!UU)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const eU=Lj[UU.samplingFrequencyIndex],nU=Sj[UU.channelConfiguration];if(void 0===eU||void 0===nU)throw new Error("Invalid ADTS frame header.");FU.description=cj({objectType:UU.objectType,outputSampleRate:eU,outputNumberOfChannels:nU}),OU=!0}if(!jU){if("ac3"===UU.source._codec||"eac3"===UU.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===UU.source._codec)throw new Error("DTS requires a priming packet.")}const pU={muxer:this,track:UU,type:"audio",info:{numberOfChannels:eU.decoderConfig.numberOfChannels,sampleRate:eU.decoderConfig.sampleRate,decoderConfig:FU,requiresPcmTransformation:!this.isFragmented&&fe.includes(UU.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:OU,primingPacket:jU},timescale:FU.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:UU.source._nominalBitrate??UU.metadata.averageBitrate??0,maxBitrate:UU.source._nominalBitrate??UU.metadata.bitrate??0};return this.trackDatas.push(pU),this.trackDatas.sort(((UU,jU)=>UU.track.id-jU.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),pU}getSubtitleTrackData(UU,jU){const eU=this.trackDatas.find((jU=>jU.track===UU));if(eU)return eU;Ve(jU),VU(jU),VU(jU.config);const nU={muxer:this,track:UU,type:"subtitle",info:{config:jU.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:UU.source._nominalBitrate??UU.metadata.averageBitrate??0,maxBitrate:UU.source._nominalBitrate??UU.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(nU),this.trackDatas.sort(((UU,jU)=>UU.track.id-jU.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),nU}async addEncodedVideoPacket(UU,jU,eU){const nU=await this.mutex.acquire();try{const nU=this.getVideoTrackData(UU,jU,eU);let FU=jU.data;if(nU.info.requiresAnnexBTransformation){const UU=[...hj(FU)].map((UU=>FU.subarray(UU.offset,UU.offset+UU.length)));if(0===UU.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");FU=ij(UU,4)}this.validateTimestamp(nU.track,jU.timestamp,"key"===jU.type);const OU=this.createSampleForTrack(nU,FU,jU.timestamp,jU.duration,jU.type);await this.registerSample(nU,OU)}finally{nU()}}async addEncodedAudioPacket(UU,jU,eU){const nU=await this.mutex.acquire();try{const nU=this.getAudioTrackData(UU,jU,eU);let FU=jU.data;if(nU.info.requiresAdtsStripping){const UU=bF(ie.tempFromBytes(FU));if(!UU)throw new Error("Expected ADTS frame, didn\'t get one.");const jU=null===UU.crcCheck?7:9;FU=FU.subarray(jU)}this.validateTimestamp(nU.track,jU.timestamp,"key"===jU.type);let OU=jU.timestamp,pU=jU.duration;if(nU.info.requiresPcmTransformation){const UU=Xe(nU.info.decoderConfig.codec).sampleSize*nU.info.numberOfChannels;if(pU=FU.byteLength/UU/nU.info.sampleRate,null!==nU.info.expectedNextPcmPacketTimestamp){const UU=OU-nU.info.expectedNextPcmPacketTimestamp;if(UU<.01)OU=nU.info.expectedNextPcmPacketTimestamp;else{const jU=await this.padWithSilence(nU,nU.info.expectedNextPcmPacketTimestamp,UU);OU=nU.info.expectedNextPcmPacketTimestamp+jU}}nU.info.expectedNextPcmPacketTimestamp=OU+pU}const KU=this.createSampleForTrack(nU,FU,OU,pU,jU.type);await this.registerSample(nU,KU)}finally{nU()}}async padWithSilence(UU,jU,eU){const nU=vF(eU,UU.timescale);if(eU=nU/UU.timescale,nU>0){const{sampleSize:FU,silentValue:OU}=Xe(UU.info.decoderConfig.codec),pU=nU*UU.info.numberOfChannels,KU=new Uint8Array(FU*pU).fill(OU),TU=this.createSampleForTrack(UU,new Uint8Array(KU.buffer),jU,eU,"key");await this.registerSample(UU,TU)}return eU}async addSubtitleCue(UU,jU,eU){const nU=await this.mutex.acquire();try{const nU=this.getSubtitleTrackData(UU,eU);this.validateTimestamp(nU.track,jU.timestamp,!0),"webvtt"===UU.source._codec&&(nU.cueQueue.push(jU),await this.processWebVTTCues(nU,jU.timestamp))}finally{nU()}}async processWebVTTCues(UU,jU){for(;UU.cueQueue.length>0;){UU.lastCueEndTimestamp??=Math.min(0,UU.cueQueue[0].timestamp);const eU=new Set([]);for(const TU of UU.cueQueue)VU(TU.timestamp<=jU),VU(UU.lastCueEndTimestamp<=TU.timestamp+TU.duration),eU.add(Math.max(TU.timestamp,UU.lastCueEndTimestamp)),eU.add(TU.timestamp+TU.duration);const nU=[...eU].sort(((UU,jU)=>UU-jU)),FU=nU[0],OU=nU[1]??FU;if(jU<OU)break;if(UU.lastCueEndTimestamp<FU){this.auxWriter.seek(0);const jU=HF();this.auxBoxWriter.writeBox(jU);const eU=this.auxTarget._getSlice(0,this.auxWriter.getPos()),nU=this.createSampleForTrack(UU,eU,UU.lastCueEndTimestamp,FU-UU.lastCueEndTimestamp,"key");await this.registerSample(UU,nU),UU.lastCueEndTimestamp=FU}this.auxWriter.seek(0);for(let jU=0;jU<UU.cueQueue.length;jU++){const eU=UU.cueQueue[jU];if(eU.timestamp>=OU)break;se.lastIndex=0;const nU=se.test(eU.text),pU=eU.timestamp+eU.duration;let KU=UU.cueToSourceId.get(eU);if(void 0===KU&&OU<pU&&(KU=UU.nextSourceId++,UU.cueToSourceId.set(eU,KU)),eU.notes){const UU=RF(eU.notes);this.auxBoxWriter.writeBox(UU)}const TU=DF(eU.text,nU?FU:null,eU.identifier??null,eU.settings??null,KU??null);this.auxBoxWriter.writeBox(TU),pU===OU&&UU.cueQueue.splice(jU--,1)}const pU=this.auxTarget._getSlice(0,this.auxWriter.getPos()),KU=this.createSampleForTrack(UU,pU,FU,OU-FU,"key");await this.registerSample(UU,KU),UU.lastCueEndTimestamp=OU}}createSampleForTrack(UU,jU,eU,nU,FU){return{timestamp:eU,decodeTimestamp:eU,duration:nU,data:jU,size:jU.byteLength,type:FU,timescaleUnitsToNextSample:vF(nU,UU.timescale)}}processTimestamps(UU,jU){if(0===UU.timestampProcessingQueue.length)return;if("audio"===UU.type&&UU.info.requiresPcmTransformation){VU(!this.isFragmented),UU.startTimestampOffset??=UU.timestampProcessingQueue[0].timestamp;let jU=0;for(let eU=0;eU<UU.timestampProcessingQueue.length;eU++){const nU=UU.timestampProcessingQueue[eU];jU+=vF(nU.duration,UU.timescale)}if(0===UU.timeToSampleTable.length)UU.timeToSampleTable.push({sampleCount:jU,sampleDelta:1});else{mU(UU.timeToSampleTable).sampleCount+=jU}return void(UU.timestampProcessingQueue.length=0)}const eU=UU.timestampProcessingQueue.map((UU=>UU.timestamp)).sort(((UU,jU)=>UU-jU));this.isFragmented?UU.startTimestampOffset??=Math.min(eU[0],0):UU.startTimestampOffset??=eU[0];for(let nU=0;nU<UU.timestampProcessingQueue.length;nU++){const jU=UU.timestampProcessingQueue[nU];jU.decodeTimestamp=eU[nU];const FU=vF(jU.timestamp-jU.decodeTimestamp,UU.timescale),OU=vF(jU.duration,UU.timescale);if(null!==UU.lastTimescaleUnits){VU(UU.lastSample);const eU=vF(jU.decodeTimestamp,UU.timescale,!1),nU=Math.round(eU-UU.lastTimescaleUnits);if(VU(nU>=0),UU.lastTimescaleUnits+=nU,UU.lastSample.timescaleUnitsToNextSample=nU,!this.isFragmented){let jU=mU(UU.timeToSampleTable);if(VU(jU),1===jU.sampleCount){jU.sampleDelta=nU;const eU=UU.timeToSampleTable[UU.timeToSampleTable.length-2];eU&&eU.sampleDelta===nU&&(eU.sampleCount++,UU.timeToSampleTable.pop(),jU=eU)}else jU.sampleDelta!==nU&&(jU.sampleCount--,UU.timeToSampleTable.push(jU={sampleCount:1,sampleDelta:nU}));jU.sampleDelta===OU?jU.sampleCount++:UU.timeToSampleTable.push({sampleCount:1,sampleDelta:OU});const eU=mU(UU.compositionTimeOffsetTable);VU(eU),eU.sampleCompositionTimeOffset===FU?eU.sampleCount++:UU.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:FU})}}else UU.lastTimescaleUnits=vF(jU.decodeTimestamp,UU.timescale,!1),this.isFragmented||(UU.timeToSampleTable.push({sampleCount:1,sampleDelta:OU}),UU.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:FU}));UU.lastSample=jU}if(UU.timestampProcessingQueue.length=0,VU(UU.lastSample),VU(null!==UU.lastTimescaleUnits),void 0!==jU&&0===UU.lastSample.timescaleUnitsToNextSample){VU("key"===jU.type);const eU=vF(jU.timestamp,UU.timescale,!1),nU=Math.round(eU-UU.lastTimescaleUnits);UU.lastSample.timescaleUnitsToNextSample=nU}}async registerSample(UU,jU){"key"===jU.type&&this.processTimestamps(UU,jU),UU.timestampProcessingQueue.push(jU),this.isFragmented?(UU.sampleQueue.push(jU),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(UU,jU):await this.addSampleToTrack(UU,jU)}async addSampleToTrack(UU,jU){if(!this.isFragmented&&(UU.samples.push(jU),"reserve"===this.fastStart)){const jU=UU.track.metadata.maximumPacketCount;if(VU(void 0!==jU),UU.samples.length>jU)throw new Error(`Track #${UU.track.id} has already reached the maximum packet count (${jU}). Either add less packets or increase the maximum packet count.`)}let eU=!1;if(UU.currentChunk){UU.currentChunk.startTimestamp=Math.min(UU.currentChunk.startTimestamp,jU.timestamp);const nU=jU.timestamp-UU.currentChunk.startTimestamp;if(this.isFragmented){const FU=this.trackDatas.every((eU=>{if(UU===eU)return"key"===jU.type;const nU=eU.sampleQueue[0];return nU?"key"===nU.type:eU.closed}));nU>=this.minimumFragmentDuration&&FU&&jU.timestamp>this.maxWrittenTimestamp&&(eU=!0,await this.finalizeFragment())}else eU=nU>=.5}else eU=!0;eU&&(UU.currentChunk&&await this.finalizeCurrentChunk(UU),UU.currentChunk={startTimestamp:jU.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),VU(UU.currentChunk),UU.currentChunk.samples.push(jU),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,jU.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,jU.timestamp+jU.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,jU.timestamp))}async finalizeCurrentChunk(UU){if(VU(!this.isFragmented),VU(this.writer),!UU.currentChunk)return;UU.finalizedChunks.push(UU.currentChunk),this.finalizedChunks.push(UU.currentChunk);let jU=UU.currentChunk.samples.length;if("audio"===UU.type&&UU.info.requiresPcmTransformation&&(jU=UU.currentChunk.samples.reduce(((jU,eU)=>jU+vF(eU.duration,UU.timescale)),0)),0!==UU.compactlyCodedChunkTable.length&&mU(UU.compactlyCodedChunkTable).samplesPerChunk===jU||UU.compactlyCodedChunkTable.push({firstChunk:UU.finalizedChunks.length,samplesPerChunk:jU}),"in-memory"!==this.fastStart){UU.currentChunk.offset=this.writer.getPos();for(const jU of UU.currentChunk.samples)VU(jU.data),this.writer.write(jU.data),jU.data=null;await this.writer.flush()}else UU.currentChunk.offset=0}async interleaveSamples(){let UU=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(VU(this.isFragmented),UU||this.allTracksAreKnown())UU:for(;;){let jU=null,eU=1/0;for(const FU of this.trackDatas){if(!UU&&0===FU.sampleQueue.length&&!FU.closed)break UU;FU.sampleQueue.length>0&&FU.sampleQueue[0].timestamp<eU&&(jU=FU,eU=FU.sampleQueue[0].timestamp)}if(!jU)break;const nU=jU.sampleQueue.shift();await this.addSampleToTrack(jU,nU)}}async finalizeFragment(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(VU(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const UU=this.initBoxWriter??this.boxWriter;VU(UU),this.formatOptions.onMoov&&UU.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const jU=fn(this);if(UU.writeBox(jU),this.formatOptions.onMoov){const{data:jU,start:eU}=UU.writer.stopTrackingWrites();this.formatOptions.onMoov(jU,eU)}if(this.isCmaf){VU(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Me(this.writer);const UU=this.boxWriter.measureBox(Wn()),jU=this.boxWriter.measureBox(an(this,0));this.segmentHeaderSize=UU+jU,this.writer.seek(this.segmentHeaderSize)}}VU(this.writer),VU(this.boxWriter);const jU=this.trackDatas.filter((UU=>UU.currentChunk));if(0===jU.length)return void(UU&&await this.writer.flush());const eU=this.nextFragmentNumber++,nU=uF(eU,jU),FU=this.writer.getPos(),OU=FU+this.boxWriter.measureBox(nU);let pU=OU+8,KU=1/0;for(let AU=0;AU<jU.length;AU++){const UU=jU[AU];VU(UU.currentChunk),VU(null!==UU.startTimestampOffset),UU.currentChunk.offset=pU,UU.currentChunk.moofOffset=FU,UU.currentChunk.trafIndex=AU,UU.currentChunk.startTimestamp-=UU.startTimestampOffset;for(const jU of UU.currentChunk.samples)pU+=jU.size,jU.timestamp-=UU.startTimestampOffset,jU.decodeTimestamp-=UU.startTimestampOffset;KU=Math.min(KU,UU.currentChunk.startTimestamp)}const TU=pU-OU,wU=TU>=2**32;if(wU)for(const AU of jU)AU.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const qU=uF(eU,jU);if(this.boxWriter.writeBox(qU),this.formatOptions.onMoof){const{data:UU,start:jU}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(UU,jU,KU)}VU(this.writer.getPos()===OU),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const uU=zn(wU);uU.size=TU,this.boxWriter.writeBox(uU),this.writer.seek(OU+(wU?16:8));for(const AU of jU)for(const UU of AU.currentChunk.samples)this.writer.write(UU.data),UU.data=null;if(this.formatOptions.onMdat){const{data:UU,start:jU}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(UU,jU)}for(const AU of jU)AU.finalizedChunks.push(AU.currentChunk),this.finalizedChunks.push(AU.currentChunk),AU.currentChunk=null;UU&&await this.writer.flush()}async registerSampleFastStartReserve(UU,jU){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(UU,jU)):UU.sampleQueue.push(jU)}async createFastStartReserveMdat(){VU(this.writer),VU(this.boxWriter),this.ensureOneEnabledTrack();const UU=fn(this),jU=this.boxWriter.measureBox(UU)+this.computeSampleTableSizeUpperBound()+4096;VU(null!==this.ftypSize),this.writer.seek(this.ftypSize+jU),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=zn(!0),this.boxWriter.writeBox(this.mdat);for(const eU of this.trackDatas){for(const UU of eU.sampleQueue)await this.addSampleToTrack(eU,UU);eU.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){VU("reserve"===this.fastStart);let UU=0;for(const jU of this.trackDatas){const eU=jU.track.metadata.maximumPacketCount;VU(void 0!==eU),UU+=8*Math.ceil(2/3*eU),UU+=4*eU,UU+=8*Math.ceil(2/3*eU),UU+=12*Math.ceil(2/3*eU),UU+=4*eU,UU+=8*eU}return UU}async onTrackClose(UU){const jU=await this.mutex.acquire(),eU=this.trackDatas.find((jU=>jU.track===UU));eU&&(eU.closed=!0,"subtitle"===eU.type&&"webvtt"===UU.source._codec&&await this.processWebVTTCues(eU,1/0),this.processTimestamps(eU)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),jU()}ensureOneEnabledTrack(){for(const UU of["video","audio","subtitle"]){const jU=this.trackDatas.filter((jU=>jU.type===UU));if(0===jU.length)continue;if(!jU.some((UU=>!1!==UU.track.metadata.disposition?.default))){const UU=jU[0];UU.track.metadata.disposition={...UU.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){VU(this.isFragmented);const UU=await this.mutex.acquire();try{for(const UU of this.trackDatas)"subtitle"===UU.type&&"webvtt"===UU.track.source._codec&&await this.processWebVTTCues(UU,1/0),this.processTimestamps(UU);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{UU()}}async finalize(){const UU=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const eU of this.trackDatas)eU.closed=!0,"subtitle"===eU.type&&"webvtt"===eU.track.source._codec&&await this.processWebVTTCues(eU,1/0),this.processTimestamps(eU);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const eU of this.trackDatas){await this.finalizeCurrentChunk(eU);const UU=PF(eU);if(UU>0){let jU=0;for(const UU of eU.samples)jU+=UU.size;eU.avgBitrate=Math.round(8*jU/UU)}else eU.avgBitrate=0;let jU=0,nU=0,FU=0;for(let OU=0;OU<eU.samples.length;OU++){const UU=eU.samples[OU];for(nU+=UU.size;UU.decodeTimestamp-eU.samples[jU].decodeTimestamp>=1;)nU-=eU.samples[jU].size,jU++;FU=Math.max(FU,nU)}if(eU.maxBitrate=8*FU,null!==eU.startTimestampOffset)for(let OU=0;OU<eU.samples.length;OU++){const UU=eU.samples[OU];UU.timestamp-=eU.startTimestampOffset,UU.decodeTimestamp-=eU.startTimestampOffset}}if(VU(this.writer),VU(this.boxWriter),"in-memory"===this.fastStart){let UU;this.mdat=zn(!1);for(let eU=0;eU<2;eU++){const jU=fn(this),eU=this.boxWriter.measureBox(jU);UU=this.boxWriter.measureBox(this.mdat);let nU=this.writer.getPos()+eU+UU;for(const FU of this.finalizedChunks){FU.offset=nU;for(const{data:jU}of FU.samples)VU(jU),nU+=jU.byteLength,UU+=jU.byteLength}if(nU<2**32)break;UU>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const jU=fn(this);if(this.boxWriter.writeBox(jU),this.formatOptions.onMoov){const{data:UU,start:jU}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(UU,jU)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=UU,this.boxWriter.writeBox(this.mdat);for(const eU of this.finalizedChunks)for(const UU of eU.samples)VU(UU.data),this.writer.write(UU.data),UU.data=null;if(this.formatOptions.onMdat){const{data:UU,start:jU}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(UU,jU)}}else if(this.isFragmented)if(this.isCmaf){const UU=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Wn()),this.boxWriter.writeBox(an(this,UU))}else{const UU=this.writer.getPos(),eU=(jU=this.trackDatas,An("mfra",void 0,[...jU.map(fF),tF()]));this.boxWriter.writeBox(eU);const nU=this.writer.getPos()-UU;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(nU)}else{VU(this.mdat);const UU=this.boxWriter.offsets.get(this.mdat);VU(void 0!==UU);const jU=this.writer.getPos()-UU;if(this.mdat.size=jU,this.mdat.largeSize=jU>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:UU,start:jU}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(UU,jU)}const eU=fn(this);if("reserve"===this.fastStart){VU(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(eU);const UU=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:UU})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(eU);if(this.formatOptions.onMoov){const{data:UU,start:jU}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(UU,jU)}}var jU;UU()}}var UO;!function(UU){UU[UU.EBML=440786851]="EBML",UU[UU.EBMLVersion=17030]="EBMLVersion",UU[UU.EBMLReadVersion=17143]="EBMLReadVersion",UU[UU.EBMLMaxIDLength=17138]="EBMLMaxIDLength",UU[UU.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",UU[UU.DocType=17026]="DocType",UU[UU.DocTypeVersion=17031]="DocTypeVersion",UU[UU.DocTypeReadVersion=17029]="DocTypeReadVersion",UU[UU.Void=236]="Void",UU[UU.Segment=408125543]="Segment",UU[UU.SeekHead=290298740]="SeekHead",UU[UU.Seek=19899]="Seek",UU[UU.SeekID=21419]="SeekID",UU[UU.SeekPosition=21420]="SeekPosition",UU[UU.Duration=17545]="Duration",UU[UU.Info=357149030]="Info",UU[UU.TimestampScale=2807729]="TimestampScale",UU[UU.MuxingApp=19840]="MuxingApp",UU[UU.WritingApp=22337]="WritingApp",UU[UU.Tracks=374648427]="Tracks",UU[UU.TrackEntry=174]="TrackEntry",UU[UU.TrackNumber=215]="TrackNumber",UU[UU.TrackUID=29637]="TrackUID",UU[UU.TrackType=131]="TrackType",UU[UU.FlagEnabled=185]="FlagEnabled",UU[UU.FlagDefault=136]="FlagDefault",UU[UU.FlagForced=21930]="FlagForced",UU[UU.FlagOriginal=21934]="FlagOriginal",UU[UU.FlagHearingImpaired=21931]="FlagHearingImpaired",UU[UU.FlagVisualImpaired=21932]="FlagVisualImpaired",UU[UU.FlagCommentary=21935]="FlagCommentary",UU[UU.FlagLacing=156]="FlagLacing",UU[UU.Name=21358]="Name",UU[UU.Language=2274716]="Language",UU[UU.LanguageBCP47=2274717]="LanguageBCP47",UU[UU.CodecID=134]="CodecID",UU[UU.CodecPrivate=25506]="CodecPrivate",UU[UU.CodecDelay=22186]="CodecDelay",UU[UU.SeekPreRoll=22203]="SeekPreRoll",UU[UU.DefaultDuration=2352003]="DefaultDuration",UU[UU.Video=224]="Video",UU[UU.PixelWidth=176]="PixelWidth",UU[UU.PixelHeight=186]="PixelHeight",UU[UU.DisplayWidth=21680]="DisplayWidth",UU[UU.DisplayHeight=21690]="DisplayHeight",UU[UU.DisplayUnit=21682]="DisplayUnit",UU[UU.AlphaMode=21440]="AlphaMode",UU[UU.Audio=225]="Audio",UU[UU.SamplingFrequency=181]="SamplingFrequency",UU[UU.Channels=159]="Channels",UU[UU.BitDepth=25188]="BitDepth",UU[UU.SimpleBlock=163]="SimpleBlock",UU[UU.BlockGroup=160]="BlockGroup",UU[UU.Block=161]="Block",UU[UU.BlockAdditions=30113]="BlockAdditions",UU[UU.BlockMore=166]="BlockMore",UU[UU.BlockAdditional=165]="BlockAdditional",UU[UU.BlockAddID=238]="BlockAddID",UU[UU.BlockDuration=155]="BlockDuration",UU[UU.ReferenceBlock=251]="ReferenceBlock",UU[UU.Cluster=524531317]="Cluster",UU[UU.Timestamp=231]="Timestamp",UU[UU.Cues=475249515]="Cues",UU[UU.CuePoint=187]="CuePoint",UU[UU.CueTime=179]="CueTime",UU[UU.CueTrackPositions=183]="CueTrackPositions",UU[UU.CueTrack=247]="CueTrack",UU[UU.CueClusterPosition=241]="CueClusterPosition",UU[UU.Colour=21936]="Colour",UU[UU.MatrixCoefficients=21937]="MatrixCoefficients",UU[UU.TransferCharacteristics=21946]="TransferCharacteristics",UU[UU.Primaries=21947]="Primaries",UU[UU.Range=21945]="Range",UU[UU.Projection=30320]="Projection",UU[UU.ProjectionType=30321]="ProjectionType",UU[UU.ProjectionPoseYaw=30323]="ProjectionPoseYaw",UU[UU.ProjectionPosePitch=30324]="ProjectionPosePitch",UU[UU.ProjectionPoseRoll=30325]="ProjectionPoseRoll",UU[UU.Attachments=423732329]="Attachments",UU[UU.AttachedFile=24999]="AttachedFile",UU[UU.FileDescription=18046]="FileDescription",UU[UU.FileName=18030]="FileName",UU[UU.FileMediaType=18016]="FileMediaType",UU[UU.FileData=18012]="FileData",UU[UU.FileUID=18094]="FileUID",UU[UU.Chapters=272869232]="Chapters",UU[UU.Tags=307544935]="Tags",UU[UU.Tag=29555]="Tag",UU[UU.Targets=25536]="Targets",UU[UU.TargetTypeValue=26826]="TargetTypeValue",UU[UU.TargetType=25546]="TargetType",UU[UU.TagTrackUID=25541]="TagTrackUID",UU[UU.TagEditionUID=25545]="TagEditionUID",UU[UU.TagChapterUID=25540]="TagChapterUID",UU[UU.TagAttachmentUID=25542]="TagAttachmentUID",UU[UU.SimpleTag=26568]="SimpleTag",UU[UU.TagName=17827]="TagName",UU[UU.TagLanguage=17530]="TagLanguage",UU[UU.TagString=17543]="TagString",UU[UU.TagBinary=17541]="TagBinary",UU[UU.ContentEncodings=28032]="ContentEncodings",UU[UU.ContentEncoding=25152]="ContentEncoding",UU[UU.ContentEncodingOrder=20529]="ContentEncodingOrder",UU[UU.ContentEncodingScope=20530]="ContentEncodingScope",UU[UU.ContentCompression=20532]="ContentCompression",UU[UU.ContentCompAlgo=16980]="ContentCompAlgo",UU[UU.ContentCompSettings=16981]="ContentCompSettings",UU[UU.ContentEncryption=20533]="ContentEncryption"}(UO||(UO={}));UO.EBML,UO.Segment,UO.SeekHead,UO.Info,UO.Cluster,UO.Tracks,UO.Cues,UO.Attachments,UO.Chapters,UO.Tags;const jO=new Uint32Array(256);for(let QO=0;QO<256;QO++){let UU=QO<<24;for(let jU=0;jU<8;jU++)UU=2147483648&UU?UU<<1^79764919:UU<<1;jO[QO]=UU>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const eO=new Uint32Array(256);for(let QO=0;QO<256;QO++){let UU=QO<<24;for(let jU=0;jU<8;jU++)UU=2147483648&UU?UU<<1^79764919:UU<<1;eO[QO]=UU>>>0&4294967295}const nO=UU=>{let jU=4294967295;for(let eU=0;eU<UU.length;eU++){const nU=UU[eU];jU=(jU<<8^eO[jU>>>24^nU])>>>0}return jU},FO=new Uint8Array(16);{const UU=xU(FO);FO[0]=0,UU.setUint16(1,45069,!1),UU.setUint16(3,1,!1),FO[5]=193,FO[6]=0,FO[7]=0,UU.setUint16(8,1,!1),UU.setUint16(10,61440,!1),UU.setUint32(12,nO(FO.subarray(0,12)),!1)}const OO=new Uint8Array(0);class pO{constructor(UU,jU,eU,nU){let FU=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,OU=arguments.length>5?arguments[5]:void 0,pU=arguments.length>6?arguments[6]:void 0;if(this.data=UU,this.type=jU,this.timestamp=eU,this.duration=nU,this.sequenceNumber=FU,UU===OO&&void 0===OU)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===OU&&(OU=UU.byteLength),!(UU instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==jU&&"delta"!==jU)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(eU))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(nU)||nU<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(FU))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(OU)||OU<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==pU&&("object"!==typeof pU||!pU))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==pU?.alpha&&!(pU.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==pU?.alphaByteLength&&(!Number.isInteger(pU.alphaByteLength)||pU.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=OU,this.sideData=pU??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===OO}get microsecondTimestamp(){return Math.trunc(uj*this.timestamp)}get microsecondDuration(){return Math.trunc(uj*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:UU,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(UU,jU){if(!(UU instanceof EncodedVideoChunk||UU instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const eU=new Uint8Array(UU.byteLength);return UU.copyTo(eU),new pO(eU,UU.type,UU.timestamp/1e6,(UU.duration??0)/1e6,void 0,void 0,jU)}clone(UU){if(void 0!==UU&&("object"!==typeof UU||null===UU))throw new TypeError("options, when provided, must be an object.");if(void 0!==UU?.data&&!(UU.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==UU?.type&&"key"!==UU.type&&"delta"!==UU.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==UU?.timestamp&&!Number.isFinite(UU.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==UU?.duration&&!Number.isFinite(UU.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==UU?.sequenceNumber&&!Number.isFinite(UU.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==UU?.sideData&&("object"!==typeof UU.sideData||null===UU.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new pO(UU?.data??this.data,UU?.type??this.type,UU?.timestamp??this.timestamp,UU?.duration??this.duration,UU?.sequenceNumber??this.sequenceNumber,this.byteLength,UU?.sideData??this.sideData)}}var KO;!function(UU){UU[UU.PCM=1]="PCM",UU[UU.IEEE_FLOAT=3]="IEEE_FLOAT",UU[UU.ALAW=6]="ALAW",UU[UU.MULAW=7]="MULAW",UU[UU.EXTENSIBLE=65534]="EXTENSIBLE"}(KO||(KO={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let TO=-1/0,wO=-1/0,qO=null;"undefined"!==typeof FinalizationRegistry&&(qO=new FinalizationRegistry((UU=>{const jU=performance.now();"video"===UU.type?(jU-TO>=1e3&&(Bj._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),TO=jU),"undefined"!==typeof VideoFrame&&UU.data instanceof VideoFrame&&UU.data.close()):(jU-wO>=1e3&&(Bj._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),wO=jU),"undefined"!==typeof AudioData&&UU.data instanceof AudioData&&UU.data.close())})));const uO=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(uO);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class AO{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(UU){}close(){if(this._closingPromise)return;const UU=this._connectedTrack;if(!UU)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===UU.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==UU.output.state&&"finalized"!==UU.output.state&&UU.output._muxer.onTrackClose(UU)})()}async _flushOrWaitForOngoingClose(UU){return this._closingPromise??=(async()=>{await this._flushAndClose(UU),this._closed=!0})()}}class lO extends AO{constructor(UU){if(super(),!ze.includes(UU))throw new TypeError(`Invalid video codec \'${UU}\'. Must be one of: ${ze.join(", ")}.`);this._codec=UU}}const JO=(UU,jU)=>{if(UU.metadata.hasOnlyKeyPackets&&"key"!==jU.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class WO extends lO{constructor(UU){super(UU)}add(UU,jU){if(!(UU instanceof pO))throw new TypeError("packet must be an EncodedPacket.");if(UU.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==jU&&(!jU||"object"!==typeof jU))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),JO(this._connectedTrack,UU),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,UU,jU)}}class aO extends AO{constructor(UU){if(super(),!He.includes(UU))throw new TypeError(`Invalid audio codec \'${UU}\'. Must be one of: ${He.join(", ")}.`);this._codec=UU}}class zO extends AO{constructor(UU){if(super(),!De.includes(UU))throw new TypeError(`Invalid subtitle codec \'${UU}\'. Must be one of: ${De.join(", ")}.`);this._codec=UU}}class fO{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((UU=>ze.includes(UU)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((UU=>He.includes(UU)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((UU=>De.includes(UU)))}_codecUnsupportedHint(UU){return""}_isFragmentedIsobmff(){return!1}}class tO extends fO{constructor(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!UU||"object"!==typeof UU)throw new TypeError("options must be an object.");if(void 0!==UU.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(UU.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==UU.minimumFragmentDuration&&(!Wj(UU.minimumFragmentDuration)||UU.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==UU.onFtyp&&"function"!==typeof UU.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==UU.onMoov&&"function"!==typeof UU.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==UU.onMdat&&"function"!==typeof UU.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==UU.onMoof&&"function"!==typeof UU.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==UU.metadataFormat&&!["mdir","mdta","udta","auto"].includes(UU.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=UU}getSupportedTrackCounts(){const UU=2**32-1;return{video:{min:0,max:UU},audio:{min:0,max:UU},subtitle:{min:0,max:UU},total:{min:0,max:UU}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(UU){return new dF(UU,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class HO extends tO{constructor(UU){super(UU)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...ze,...te,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...De]}_codecUnsupportedHint(UU){return(new RO).getSupportedCodecs().includes(UU)?" Switching to MOV will grant support for this codec.":""}}class DO extends tO{constructor(UU){super(UU)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...ze,...te,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...De]}}class RO extends tO{constructor(UU){super(UU)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...ze,...He]}_codecUnsupportedHint(UU){return(new HO).getSupportedCodecs().includes(UU)?" Switching to MP4 will grant support for this codec.":""}}const LO=["video","audio","subtitle"];class SO{constructor(UU,jU,eU,nU,FU){this.id=UU,this.output=jU,this.type=eU,this.source=nU,this.metadata=FU}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(UU){if(!(UU instanceof SO))throw new TypeError("other must be an OutputTrack.");if(this===UU)return!1;const jU=zj(this.metadata.group),eU=zj(UU.metadata.group);for(const nU of jU){if(this.type!==UU.type&&eU.some((UU=>nU===UU)))return!0;if(eU.some((UU=>nU._pairedGroups.has(UU))))return!0}return!1}}class cO extends SO{constructor(UU,jU,eU,nU){super(UU,jU,"video",eU,nU)}}class NO extends SO{constructor(UU,jU,eU,nU){super(UU,jU,"audio",eU,nU)}}class XO extends SO{constructor(UU,jU,eU,nU){super(UU,jU,"subtitle",eU,nU)}}class oO{constructor(){this._pairedGroups=new Set}pairWith(UU){if(!(UU instanceof oO))throw new TypeError("other must be an OutputTrackGroup.");if(this===UU)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(UU),UU._pairedGroups.add(this)}}const EO=UU=>{if(!UU||"object"!==typeof UU)throw new TypeError("metadata must be an object.");if(void 0!==UU.languageCode&&(jU=UU.languageCode,!qj.test(jU)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var jU;if(void 0!==UU.name&&"string"!==typeof UU.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==UU.disposition&&(UU=>{if(!UU||"object"!==typeof UU)throw new TypeError("disposition must be an object.");if(void 0!==UU.default&&"boolean"!==typeof UU.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==UU.primary&&"boolean"!==typeof UU.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==UU.forced&&"boolean"!==typeof UU.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==UU.original&&"boolean"!==typeof UU.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==UU.commentary&&"boolean"!==typeof UU.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==UU.hearingImpaired&&"boolean"!==typeof UU.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==UU.visuallyImpaired&&"boolean"!==typeof UU.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(UU.disposition),void 0!==UU.maximumPacketCount&&(!Number.isInteger(UU.maximumPacketCount)||UU.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==UU.bitrate&&(!Number.isFinite(UU.bitrate)||UU.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==UU.averageBitrate&&(!Number.isFinite(UU.averageBitrate)||UU.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==UU.group&&!(UU.group instanceof oO)&&(!Array.isArray(UU.group)||UU.group.some((UU=>!(UU instanceof oO)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class BO extends fj{get target(){const UU="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(UU);const jU=this._getRootTarget();if(lj(jU))throw new TypeError(UU);return jU}constructor(UU){if(super(),this.state="pending",this.defaultTrackGroup=new oO,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new Fj,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!UU||"object"!==typeof UU)throw new TypeError("options must be an object.");if(!(UU.format instanceof fO))throw new TypeError("options.format must be an OutputFormat.");if(!(UU.target instanceof iF||UU.target instanceof sF))throw new TypeError("options.target must be a Target or a PathedTarget.");if(UU.target instanceof iF&&this._rememberTarget(UU.target),void 0!==UU.initTarget&&!(UU.initTarget instanceof iF)&&"function"!==typeof UU.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==UU.onFinalize&&"function"!==typeof UU.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=UU.format,this.iu=UU.target,this._onFinalize=UU.onFinalize??null,this._initTarget=UU.initTarget??null,this._initTarget instanceof iF&&this._rememberTarget(this._initTarget),this._muxer=UU.format._createMuxer(this)}_getTargetValidated(UU){VU(this.iu instanceof sF);const jU=this.iu.getTarget(UU),eU=UU=>{if(!(UU instanceof iF))throw new TypeError("getTarget must return a Target.");return UU};return lj(jU)?jU.then(eU):eU(jU)}async _getTarget(UU){VU(this.iu instanceof sF);const jU=await this._getTargetValidated(UU);return this._emit("target",{target:jU,request:UU,isRoot:UU.isRoot}),"canceled"===this.state?await jU._close():this._rememberTarget(jU),jU}_rememberTarget(UU){this._unfinalizedTargets.add(UU),UU.on("finalized",(()=>this._unfinalizedTargets.delete(UU)),{once:!0})}async _getInitTarget(){if(VU(null!==this._initTarget),this._initTarget instanceof iF)return this._initTarget;const UU=await this._initTarget();return"canceled"===this.state?await UU._close():this._rememberTarget(UU),UU}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.iu instanceof iF)return this._emit("target",{target:this.iu,request:null,isRoot:!0}),this._rootTarget=this.iu,this.iu;const UU={path:this.iu.rootPath,isRoot:!0,mimeType:this.format.mimeType},jU=this._getTargetValidated(UU),eU=jU=>("canceled"===this.state?jU._close():this._rememberTarget(jU),this._emit("target",{target:jU,request:UU,isRoot:!0}),this._rootTarget=jU,jU);return lj(jU)?this._rootTargetPromise=jU.then(eU):eU(jU)}_getRootWriter(UU){return this._rootWriterPromise??=(async()=>{const jU=await this._getRootTarget(),eU=new yF(jU,"boolean"===typeof UU?UU:UU(jU));return eU.start(),eU})()}addVideoTrack(UU){let jU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(UU instanceof lO))throw new TypeError("source must be a VideoSource.");if(EO(jU),void 0!==jU.rotation&&![0,90,180,270].includes(jU.rotation))throw new TypeError(`Invalid video rotation: ${jU.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==jU.flip&&"boolean"!==typeof jU.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==jU.transformationMatrix&&(!Array.isArray(jU.transformationMatrix)||9!==jU.transformationMatrix.length||!jU.transformationMatrix.every((UU=>Number.isFinite(UU)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==jU.frameRate&&(!Number.isFinite(jU.frameRate)||jU.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${jU.frameRate}. Must be a positive number.`);if(void 0!==jU.hasOnlyKeyPackets&&"boolean"!==typeof jU.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==jU.canBeTransparent&&"boolean"!==typeof jU.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==jU.decoderConfig&&Ie({decoderConfig:jU.decoderConfig},UU._codec),void 0!==jU.primingPacket){if(!(jU.primingPacket instanceof pO))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===jU.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const eU={...jU};return eU.group??=this.defaultTrackGroup,this._addTrack(new cO(this.tracks.length+1,this,UU,eU))}addAudioTrack(UU){let jU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(UU instanceof aO))throw new TypeError("source must be an AudioSource.");if(EO(jU),void 0!==jU.decoderConfig&&he({decoderConfig:jU.decoderConfig},UU._codec),void 0!==jU.primingPacket){if(!(jU.primingPacket instanceof pO))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===jU.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const eU={...jU};return eU.group??=this.defaultTrackGroup,this._addTrack(new NO(this.tracks.length+1,this,UU,eU))}addSubtitleTrack(UU){let jU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(UU instanceof zO))throw new TypeError("source must be a SubtitleSource.");EO(jU);const eU={...jU};return eU.group??=this.defaultTrackGroup,this._addTrack(new XO(this.tracks.length+1,this,UU,eU))}setMetadataTags(UU){if((UU=>{if(!UU||"object"!==typeof UU)throw new TypeError("tags must be an object.");if(void 0!==UU.title&&"string"!==typeof UU.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==UU.description&&"string"!==typeof UU.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==UU.artist&&"string"!==typeof UU.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==UU.album&&"string"!==typeof UU.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==UU.albumArtist&&"string"!==typeof UU.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==UU.trackNumber&&(!Number.isInteger(UU.trackNumber)||UU.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==UU.tracksTotal&&(!Number.isInteger(UU.tracksTotal)||UU.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==UU.discNumber&&(!Number.isInteger(UU.discNumber)||UU.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==UU.discsTotal&&(!Number.isInteger(UU.discsTotal)||UU.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==UU.genre&&"string"!==typeof UU.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==UU.date&&(!(UU.date instanceof Date)||Number.isNaN(UU.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==UU.beatsPerMinute&&(!Number.isInteger(UU.beatsPerMinute)||UU.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==UU.lyrics&&"string"!==typeof UU.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==UU.images){if(!Array.isArray(UU.images))throw new TypeError("tags.images, when provided, must be an array.");for(const jU of UU.images){if(!jU||"object"!==typeof jU)throw new TypeError("Each image in tags.images must be an object.");if(!(jU.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof jU.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(jU.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==UU.comment&&"string"!==typeof UU.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==UU.raw){if(!UU.raw||"object"!==typeof UU.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const jU of Object.values(UU.raw))if(null!==jU&&"string"!==typeof jU&&(!Array.isArray(jU)||!jU.every((UU=>"string"===typeof UU)))&&!(jU instanceof Uint8Array)&&!(jU instanceof Hj)&&!(jU instanceof Dj)&&!tj(jU))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(UU),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=UU}_addTrack(UU){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(UU.source._connectedTrack)throw new Error("Source is already used for a track.");const jU=this.format.getSupportedTrackCounts(),eU=this.tracks.reduce(((jU,eU)=>jU+(eU.type===UU.type?1:0)),0),nU=jU[UU.type].max;if(eU===nU)throw new Error(0===nU?`${this.format._name} does not support ${UU.type} tracks.`:`${this.format._name} does not support more than ${nU} ${UU.type} track`+(1===nU?"":"s")+".");const FU=jU.total.max;if(this.tracks.length===FU)throw new Error(`${this.format._name} does not support more than ${FU} tracks`+(1===FU?"":"s")+" in total.");if(UU.isVideoTrack()){const jU=this.format.getSupportedVideoCodecs();if(0===jU.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(UU.source._codec));if(!jU.includes(UU.source._codec))throw new Error(`Codec \'${UU.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${jU.map((UU=>`\'${UU}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(UU.source._codec))}else if(UU.isAudioTrack()){const jU=this.format.getSupportedAudioCodecs();if(0===jU.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(UU.source._codec));if(!jU.includes(UU.source._codec))throw new Error(`Codec \'${UU.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${jU.map((UU=>`\'${UU}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(UU.source._codec))}else if(UU.isSubtitleTrack()){const jU=this.format.getSupportedSubtitleCodecs();if(0===jU.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(UU.source._codec));if(!jU.includes(UU.source._codec))throw new Error(`Codec \'${UU.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${jU.map((UU=>`\'${UU}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(UU.source._codec))}return this.tracks.push(UU),UU.source._connectedTrack=UU,UU}hasEnoughTracks(){const UU=this.format.getSupportedTrackCounts();for(const eU of LO){if(this.tracks.reduce(((UU,jU)=>UU+(jU.type===eU?1:0)),0)<UU[eU].min)return!1}const jU=UU.total.min;return!(this.tracks.length<jU)}async start(){const UU=this.format.getSupportedTrackCounts();for(const eU of LO){const jU=this.tracks.reduce(((UU,jU)=>UU+(jU.type===eU?1:0)),0),nU=UU[eU].min;if(jU<nU)throw new Error(nU===UU[eU].max?`${this.format._name} requires exactly ${nU} ${eU} track${1===nU?"":"s"}.`:`${this.format._name} requires at least ${nU} ${eU} track${1===nU?"":"s"}.`)}const jU=UU.total.min;if(this.tracks.length<jU)throw new Error(jU===UU.total.max?`${this.format._name} requires exactly ${jU} track`+(1===jU?"":"s")+".":`${this.format._name} requires at least ${jU} track`+(1===jU?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Bj._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const UU=this._mutex.acquire();try{await this._muxer.start();const UU=this.tracks.map((UU=>UU.source._start()));await Promise.all(UU)}finally{(await UU)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const UU=await this._mutex.acquire();try{const UU=this.tracks.map((UU=>UU.source._flushOrWaitForOngoingClose(!0)));await Promise.all(UU),await Promise.all([...this._unfinalizedTargets].map((UU=>UU._close()))),this._unfinalizedTargets.clear()}finally{UU()}})():void("finalized"===this.state&&Bj._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Bj._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const UU=await this._mutex.acquire();try{const UU=this.tracks.map((UU=>UU.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(UU),await this._muxer.finalize(),this._rootWriterPromise){const UU=await this._rootWriterPromise;UU.finalized||(await UU.flush(),await UU.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(jU){throw this.state="canceled",jU}finally{await Promise.all([...this._unfinalizedTargets].map((UU=>UU._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),UU()}})()}}class ZO{constructor(UU,jU,eU,nU,FU){this.frameDurationS=eU,this.onFragment=FU,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=jU,this.lastTimestampUs=jU;const OU=UU=>{this.boxes.push(UU)};this.output=new BO({format:new HO({fastStart:"fragmented",minimumFragmentDuration:nU,onFtyp:OU,onMoov:OU,onMoof:OU,onMdat:UU=>{OU(UU),this.fragmentDone()}}),target:new mF}),this.source=new WO(UU),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(UU,jU){const eU=new Uint8Array(UU.byteLength);UU.copyTo(eU),this.addData(eU,UU.type,UU.timestamp,jU)}addData(UU,jU,eU,nU){const FU=new pO(UU,jU,(eU-this.firstTimestampUs)/1e6,this.frameDurationS),OU=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,eU),this.pending=this.pending.then((()=>(this.addingTimestampUs=eU,this.source.add(FU,OU?{decoderConfig:nU}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var UU;const jU=rO(this.boxes);this.boxes=[],this.onFragment({bytes:jU,endUs:null!==(UU=this.addingTimestampUs)&&void 0!==UU?UU:this.lastTimestampUs+1e6*this.frameDurationS})}}function rO(UU){const jU=new Uint8Array(UU.reduce(((UU,jU)=>UU+jU.byteLength),0));let eU=0;for(const nU of UU)jU.set(nU,eU),eU+=nU.byteLength;return jU}class YO{constructor(UU,jU,eU,nU){this.plan=UU,this.emit=eU,this.onSlotsLow=nU,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=jU}get partCount(){return this.nextIndex}addFragment(UU){let{bytes:jU,endUs:eU}=UU;this.pendingBytes>0&&this.pendingBytes+jU.byteLength>this.plan.maxBytes&&this.emitPending();let nU=0;for(;jU.byteLength-nU>this.plan.maxBytes-this.pendingBytes;){const UU=this.plan.maxBytes-this.pendingBytes;this.hold(jU.subarray(nU,nU+UU)),nU+=UU,this.emitPending()}this.hold(jU.subarray(nU)),this.completeUntilUs=eU,eU-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(UU){this.pending.push(UU),this.pendingBytes+=UU.byteLength}emitPending(){var UU;const jU=rO(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(UU=this.completeUntilUs)&&void 0!==UU?UU:this.partStartUs,this.emit({index:this.nextIndex++,bytes:jU,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class IO{constructor(UU,jU,eU,nU){let FU=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,pU=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=UU,this.partPlan=jU,this.post=eU,this.onSegmentEncoded=nU,this.journal=FU,this.onMuxFailed=pU,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new OU,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(UU){this.clock.noteArrival(UU)}recordingMs(UU){return this.clock.recordingMs(UU)}requestCut(){this.cutRequested=!0}needsKeyFrame(UU){const jU=null===this.segment?0:(UU-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||jU>=this.segmentDurationMs))&&(this.pendingCutUs=UU);const eU=this.keyFrameMissed||this.pendingCutUs===UU;return this.cutRequested=!1,this.keyFrameMissed=!1,eU}onChunk(UU,jU,eU){if(null!==jU&&void 0!==jU&&jU.decoderConfig&&(this.decoderConfig=jU.decoderConfig),null!==this.pendingCutUs&&UU.timestamp>=this.pendingCutUs){if("key"!==UU.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(UU.timestamp,eU),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const nU=this.segment;if(null===nU.journalHeader)return nU.mp4.add(UU,this.decoderConfig),UU.byteLength;const FU=new Uint8Array(UU.byteLength);return UU.copyTo(FU),nU.mp4.addData(FU,UU.type,UU.timestamp,this.decoderConfig),nU.chunkTimestampsUs.push(UU.timestamp),nU.unjournaled.push({recordingId:nU.journalHeader.recordingId,segmentId:nU.journalId,index:nU.chunkCount++,timestampUs:UU.timestamp,key:"key"===UU.type,data:FU}),performance.now()-nU.lastJournalMs>=250&&this.journalChunks(nU),UU.byteLength}openSegment(UU,jU){const eU=this.nextJournalId++,nU=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:eU,containerCodec:jU.containerCodec,codec:jU.codec,width:jU.width,height:jU.height,fps:jU.fps,decoderConfig:this.decoderConfig,firstTimestampUs:UU,epochOffsetMs:this.clock.epochOffsetMs}:null,FU=[],OU=new YO(this.partPlan,UU,(OU=>{this.postPart(eU,jU,UU,OU,null===nU?null:FU)}),(()=>{var UU;(null===(UU=this.segment)||void 0===UU?void 0:UU.journalId)===eU&&this.requestCut()})),pU=this.partPlan.keyframeIntervalMs/1e3*.9,KU=new ZO(jU.containerCodec,UU,1/jU.fps,pU,(UU=>{OU.addFragment(UU)}));return this.post({type:"videoSegmentOpened",journalId:eU}),{mp4:KU,parts:OU,format:jU,journalId:eU,journalHeader:nU,unjournaled:[],chunkTimestampsUs:FU,chunkCount:0,lastJournalMs:performance.now()}}postPart(UU,jU,eU,nU,FU){const{width:OU,height:pU,codec:KU,fps:TU}=jU,{startMs:wU}=function(UU,jU,eU,nU){const FU=UU/1e3+eU;return{startMs:FU,endMs:FU+jU/1e3+1e3/nU}}(eU,0,this.clock.epochOffsetMs,TU),{completeUntilUs:qU}=nU,uU=null===qU?wU:this.recordingMs(qU),AU=nU.bytes.buffer,lU=null===FU||null===qU?null:function(UU,jU){let eU=0,nU=UU.length;for(;eU<nU;){const FU=eU+nU>>1;UU[FU]<jU?eU=FU+1:nU=FU}return eU}(FU,qU);this.post({type:"videoPart",journalId:UU,index:nU.index,bytes:AU,meta:{startMs:wU,endMs:uU,width:OU,height:pU,codec:KU},completeUntilUs:qU,completeUntilIndex:lU},[AU])}journalChunks(UU){const jU=UU.journalHeader;null!==this.journal&&null!==jU&&0!==UU.unjournaled.length&&(jU.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...jU},UU.unjournaled),UU.unjournaled=[],UU.lastJournalMs=performance.now())}closeSegment(UU){const jU=this.segment;this.segment=null,this.pendingCutUs=null,null!==jU&&(UU&&this.onSegmentEncoded(),this.journalChunks(jU),this.finishing=this.finishing.then((async()=>{let UU=null;try{await jU.mp4.finish()}catch(eU){UU=eU}jU.parts.finish(),this.post({type:"videoSegmentClosed",journalId:jU.journalId,parts:jU.parts.partCount}),null!==UU&&(console.error("Failed to finish a session replay video segment.",UU),this.onMuxFailed(UU instanceof Error?UU.message:String(UU)))})).catch((UU=>{console.error("Failed to close a session replay video segment.",UU)})))}whenFinished(){return this.finishing}}function GO(UU,jU){return null!==UU&&jU>=UU}class hO{constructor(UU,jU,eU,nU,FU){let OU=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=UU,this.cssSize=eU,this.post=nU,this.encoderPreference=FU,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new hU,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new NU(function(UU){const jU=SU.map((jU=>cU(UU,jU)));let eU=jU.length-1;for(;eU>0&&jU[eU].maxFps===jU[eU-1].maxFps&&jU[eU].maxMacroblocks===jU[eU-1].maxMacroblocks;)eU--;return eU}(UU)),this.limiter=new ZU(UU.maxFps),this.captureFps=UU.maxFps,this.segmenter=new IO(UU.segmentDurationMs,jU,nU,(()=>{this.encoderFailures=0}),OU,(UU=>{this.stopVideo(`Muxer failed: ${UU}`)})),this.still=new lU(nU),this.stats=this.emptyStats()}handleFrame(UU,jU,eU){const nU=performance.now();try{this.stats.deliveredFrames++;const FU=UU.timestamp/1e3;if(this.segmenter.noteFrameArrival(FU),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(FU))return void this.stats.droppedForFpsCap++;if(this.still.offer(UU,this.segmenter.recordingMs(UU.timestamp)),null===eU)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(jU),this.noteCaptureFps(eU,nU),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(GO(this.rebuildDueMs,nU)||GO(this.fpsRebuildDueMs,nU)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=GO(this.rebuildDueMs,nU)?null:this.rebuildDueMs,this.fpsRebuildDueMs=GO(this.fpsRebuildDueMs,nU)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,UU)}finally{UU.close();const jU=performance.now()-nU;this.stats.workerBusyMs+=jU,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,jU),this.maybePostStats(nU)}}resize(UU){0!==UU.width&&0!==UU.height&&(this.cssSize=UU,this.scheduleRebuildIfSizeChanged())}updateHealth(UU,jU){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const eU=this.quality.getLevelIndex(),nU=this.levelLimits().maxMacroblocks,FU=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:UU,pingMs:jU});if(this.backpressureDropsSinceHealth=0,FU){const{maxFps:UU,maxMacroblocks:jU}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:UU,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(UU),this.quality.getLevelIndex()<eU?this.rebuildDueMs=performance.now()+2e3:(null===this.active||jU!==nU||UU<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(UU){return this.hidden=UU,UU?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(UU){this.suspended=!0;const jU=this.operations.then(UU).catch((UU=>{console.error("Session replay encoder operation failed.",UU)})).finally((()=>{this.operations===jU&&(this.suspended=!1)}));return this.operations=jU,jU}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var UU;null===(UU=this.active)||void 0===UU||UU.encoder.close(),this.active=null}async drainAndCloseSegment(){const UU=this.active;null===UU||await async function(UU,jU){let eU;const nU=new Promise((UU=>{eU=setTimeout((()=>{UU(!1)}),jU)}));try{return await Promise.race([UU.then((()=>!0)),nU])}finally{clearTimeout(eU)}}(UU.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(UU,"flush timed out")}encode(UU,jU){const eU=this.segmenter.needsKeyFrame(jU.timestamp)||jU.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;eU&&(this.lastKeyframeUs=jU.timestamp);const nU=this.scaleToEncoder(UU,jU);try{UU.encoder.encode(nU,{keyFrame:eU})}catch(FU){return void(FU instanceof DOMException&&("InvalidStateError"===FU.name||"EncodingError"===FU.name)?this.failEncoder(UU,FU.message):++this.refusedFrames>=30?this.failEncoder(UU,`refused 30 frames in a row: ${String(FU)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",FU))}finally{nU!==jU&&nU.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(UU,jU){let eU=jU;if(!this.scalerFailed)try{eU=this.scaler.scale(jU,UU.size)}catch(nU){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",nU)}return eU.displayWidth===UU.size.width&&eU.displayHeight===UU.size.height||(UU.sentMismatchedFrame=!0),eU}onEncoderOutput(UU,jU,eU){const nU=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(UU,jU,{containerCodec:eU.candidate.containerCodec,codec:eU.candidate.config.codec,width:eU.size.width,height:eU.size.height,fps:eU.fps}),this.stats.workerBusyMs+=performance.now()-nU}noteBackingSize(UU){null!==this.backingSize&&XU(this.backingSize,UU)||(this.backingSize=UU,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(UU,jU){this.captureFps=UU,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=jU+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(UU){return!XU(UU.size,this.targetSize())||UU.maxMacroblocks!==this.levelLimits().maxMacroblocks||UU.fps!==this.encodeFps()}targetSize(){var UU;return function(UU,jU,eU){const nU=jU.width*jU.height<UU.width*UU.height?jU:UU;let FU=oU(Math.max(nU.width,64)),OU=oU(Math.max(nU.height,64));if(EU({width:FU,height:OU})>eU){const UU=FU,jU=OU;for(FU=oU(FU*Math.sqrt(16*eU*16/(FU*OU))),OU=oU(FU*jU/UU);EU({width:FU,height:OU})>eU;)FU-=2,OU=oU(FU*jU/UU)}return{width:FU,height:OU}}(this.cssSize,null!==(UU=this.backingSize)&&void 0!==UU?UU:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||XU(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const UU=performance.now(),jU=this.encodeFps(),eU=this.targetSize(),{maxMacroblocks:nU}=this.levelLimits(),FU=nU/this.config.maxMacroblocks,OU=function(UU){const jU={width:UU.width,height:UU.height,bitrate:UU.bitrate,framerate:UU.maxFps},eU=[],nU=[UU.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],FU=UU.preferQualityLatency?GU:IU;for(const OU of nU)for(const UU of rU)for(const nU of YU)for(const pU of FU)eU.push({config:{...jU,codec:UU,hardwareAcceleration:OU,bitrateMode:nU,latencyMode:pU,avc:{format:"avc"}},containerCodec:"avc"});return eU.push({config:{...jU,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),eU}({...eU,bitrate:Math.round(BU(this.config,eU,FU)*jU/this.config.maxFps),maxFps:jU,...this.encoderPreference});let pU=null,KU=0;for(let uU=this.firstViableCandidate;uU<OU.length&&null===pU;uU++){const UU=await VideoEncoder.isConfigSupported(OU[uU].config).catch((UU=>(console.warn("VideoEncoder.isConfigSupported threw.",OU[uU].config,UU),null)));null!==UU&&void 0!==UU&&UU.supported&&(pU=OU[uU],KU=uU,this.firstViableCandidate=uU)}if(null===pU)return void this.markUnavailable(`No supported encoder config at ${eU.width}x${eU.height}`);const TU=new VideoEncoder({output:(UU,jU)=>{this.onEncoderOutput(UU,jU,wU)},error:UU=>{this.failEncoder(wU,UU.message)}}),wU={encoder:TU,candidates:OU,candidateIndex:KU,candidate:pU,size:eU,fps:jU,maxMacroblocks:nU,sentMismatchedFrame:!1};this.active=wU,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=GO(this.rebuildDueMs,UU)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{TU.configure(pU.config)}catch(qU){return void this.failEncoder(wU,qU instanceof Error?qU.message:String(qU))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return cU(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(UU,jU){console.error("Session replay encoder failed.",UU.candidate.config,jU),this.active===UU&&(this.active=null,"closed"!==UU.encoder.state&&UU.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(UU,jU,eU){var nU;let FU=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const OU=null===(nU=UU[jU])||void 0===nU?void 0:nU.config.hardwareAcceleration;if(!("prefer-hardware"===OU&&eU||"no-preference"!==OU&&FU))return jU+1;for(let pU=jU+1;pU<UU.length;pU++)if(UU[pU].config.hardwareAcceleration!==OU)return pU;return UU.length}(UU.candidates,UU.candidateIndex,UU.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${jU}`))}stopVideo(UU){if(this.unavailable)return;const jU=this.active;this.active=null,null!==jU&&"closed"!==jU.encoder.state&&jU.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(UU)}markUnavailable(UU){console.warn(`Session replay video stopped: ${UU}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:UU})}))}maybePostStats(UU){var jU,eU,nU,FU;const OU=UU-this.statsWindowStartMs;if(OU<5e3)return;const pU=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:OU,qualityLevel:this.quality.getLevelIndex(),codec:null!==(jU=null===pU||void 0===pU?void 0:pU.candidate.config.codec)&&void 0!==jU?jU:null,hardwareAcceleration:null!==(eU=null===pU||void 0===pU?void 0:pU.candidate.config.hardwareAcceleration)&&void 0!==eU?eU:null,encodeWidth:null!==(nU=null===pU||void 0===pU?void 0:pU.size.width)&&void 0!==nU?nU:0,encodeHeight:null!==(FU=null===pU||void 0===pU?void 0:pU.size.height)&&void 0!==FU?FU:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=UU}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let VO=null,yO=null,iO=0;function gO(UU){let jU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(UU,{transfer:jU})}self.onmessage=UU=>{const jU=UU.data;if("stillsInit"!==jU.type)if(null===yO)switch(jU.type){case"init":VO=new hO(jU.videoConfig,jU.partPlan,jU.cssSize,gO,jU.encoderPreference,jU.journalRecordingId&&RU.supported?{recordingId:jU.journalRecordingId,journal:new RU}:null);break;case"frame":if(null===VO){console.warn("Session replay video worker got a frame before its pipeline started"),jU.image.close();break}!function(UU,jU,eU,nU,FU){if(jU instanceof VideoFrame)return void UU.handleFrame(jU,nU,FU);let OU;try{OU=new VideoFrame(jU,{timestamp:eU})}catch(pU){return 0===iO++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",pU),void(30===iO&&UU.stopVideo(`Bitmap frames keep failing: ${pU instanceof Error?pU.message:String(pU)}`))}finally{jU.close()}iO=0,UU.handleFrame(OU,nU,FU)}(VO,jU.image,jU.timestampUs,jU.TO,jU.captureFps);break;case"resize":VO.resize(jU.cssSize);break;case"health":VO.updateHealth(jU.gameFps,jU.pingMs);break;case"hidden":VO.setHidden(jU.hidden);break;case"flush":VO.flushSegment();break;case"cut":VO.cutAtNextFrame();break;case"gameJoined":VO.gameJoined()}else!function(UU,jU){switch(jU.type){case"frame":jU.image instanceof ImageBitmap?UU.handleFrame(jU.image,jU.timestampUs,jU.captureFps):jU.image.close();break;case"hidden":UU.setHidden(jU.hidden);break;case"flush":case"cut":case"gameJoined":UU.flush()}}(yO,jU);else yO=new WU(jU.plan,gO)}})();', "Worker", void 0, eU.p + "sessionReplayVideo.worker.a7bbef9d.worker.js")
    }

    function qj(UU) {
      return Math.max(2, 2 * Math.floor(UU / 2))
    }

    function uj(UU) {
      return Math.ceil(UU.width / 16) * Math.ceil(UU.height / 16)
    }
    class Aj {
      constructor(UU) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / UU
      }
      setMaxFps(UU) {
        const jU = 1e3 / UU;
        this.nextDueMs += jU - this.intervalMs, this.intervalMs = jU
      }
      shouldKeep(UU) {
        return !(UU < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = UU - this.nextDueMs > this.intervalMs ? UU + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class lj {
      constructor(UU, jU, eU) {
        this.budgetMsPerSecond = UU, this.minFps = jU, this.smoothedCostMs = eU
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(UU) {
        const jU = this.paused ? .5 : .05;
        this.smoothedCostMs += (UU - this.smoothedCostMs) * jU
      }
      maxFps(UU) {
        return this.paused ? .1 : Math.min(UU, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class Jj {
      static isSupported() {
        const UU = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== UU && "requestFrame" in UU.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(UU, jU, eU) {
        this.onFrame = jU, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = UU.captureStream(0);
        const nU = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in nU ? nU : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(eU), this.video.requestVideoFrameCallback(this.onVideoFrame)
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
    class Wj {
      constructor(UU, jU, eU, nU, FU) {
        this.worker = UU, this.grab = nU, this.events = FU, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = eU.msPerSecond, this.frameCostFloorMs = eU.frameCostFloorMs, this.budget = new lj(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = jU, this.captureFps = this.budgetedFps(), this.frameLimiter = new Aj(this.captureFps)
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
          const jU = new Jj(UU.canvas, (UU => {
            this.onStreamFrame(UU)
          }), (UU => {
            this.stream === jU && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${UU instanceof Error?UU.message:String(UU)}`))
          }));
          this.stream = jU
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
          jU = this.render;
        if (null === jU) return;
        const eU = performance.now();
        if (null !== this.pendingGrab) {
          if (eU - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(UU)) return;
        const nU = {
          startMs: eU,
          timestampUs: Math.round(1e3 * UU),
          TO: {
            width: jU.canvas.width,
            height: jU.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, nU) : "bitmap" === this.grab.path ? this.grabBitmap(jU.canvas, nU) : this.grabVideoFrame(jU.canvas, nU)
      }
      requestStreamFrame(UU, jU) {
        this.pendingGrab = jU;
        try {
          UU.request()
        } catch (eU) {
          return this.pendingGrab = null, void this.grabFailed(eU)
        }
        jU.syncMs = performance.now() - jU.startMs
      }
      grabVideoFrame(UU, jU) {
        let eU;
        try {
          eU = new VideoFrame(UU, {
            timestamp: jU.timestampUs
          })
        } catch (nU) {
          return void this.grabFailed(nU)
        }
        this.deliver(eU, jU), this.recordCost(Math.max(2 * (performance.now() - jU.startMs), this.frameCostFloorMs))
      }
      grabBitmap(UU, jU) {
        const eU = this.grab.cssSize(),
          nU = function(UU, jU, eU) {
            const nU = jU.width * jU.height < UU.width * UU.height ? jU : UU;
            let FU = qj(Math.max(nU.width, 64)),
              OU = qj(Math.max(nU.height, 64));
            if (uj({
                width: FU,
                height: OU
              }) > eU) {
              const UU = FU,
                jU = OU;
              for (FU = qj(FU * Math.sqrt(16 * eU * 16 / (FU * OU))), OU = qj(FU * jU / UU); uj({
                  width: FU,
                  height: OU
                }) > eU;) FU -= 2, OU = qj(FU * jU / UU)
            }
            return {
              width: FU,
              height: OU
            }
          }(0 === eU.width ? jU.TO : eU, jU.TO, this.grab.maxMacroblocks);
        this.pendingGrab = jU, createImageBitmap(UU, {
          resizeWidth: nU.width,
          resizeHeight: nU.height,
          resizeQuality: "low"
        }).then((UU => {
          this.pendingGrab === jU ? (this.pendingGrab = null, this.deliverMeasured(UU, jU)) : UU.close()
        }), (UU => {
          this.pendingGrab === jU && (this.pendingGrab = null, this.grabFailed(UU))
        })), jU.syncMs = performance.now() - jU.startMs
      }
      onStreamFrame(UU) {
        const jU = this.pendingGrab;
        if (null === jU) return;
        this.pendingGrab = null;
        const eU = performance.now();
        let nU;
        try {
          nU = new VideoFrame(UU, {
            timestamp: jU.timestampUs
          })
        } catch (FU) {
          return void this.grabFailed(FU)
        }
        jU.syncMs += performance.now() - eU, this.deliverMeasured(nU, jU)
      }
      deliverMeasured(UU, jU) {
        const eU = performance.now();
        this.deliver(UU, jU), this.recordCost(Math.max(jU.syncMs + performance.now() - eU, this.frameCostFloorMs))
      }
      deliver(UU, jU) {
        const eU = {
          type: "frame",
          image: UU,
          timestampUs: jU.timestampUs,
          TO: jU.TO,
          captureFps: jU.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(eU, [UU])
        } catch (nU) {
          return UU.close(), void this.grabFailed(nU)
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
        const jU = this.budgetMsPerSecond > 0 && this.budget.paused;
        jU !== this.paused && (this.paused = jU, this.events.pausedChanged(jU, this.budget.averageCostMs), jU && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var aj = eU(1679);
    class zj {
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
        const jU = (0, aj._)().gameRender();
        if (null === jU || jU.canvas === this.canvas) return jU;
        const eU = null !== this.canvas;
        return this.canvas = jU.canvas, this.observe(jU.canvas, null !== (UU = jU.contextEvents) && void 0 !== UU ? UU : jU.canvas), eU ? this.events.onCanvasSwapped(jU) : this.events.onFirstCanvas(jU), jU
      }
      stop() {
        var UU, jU;
        null === (UU = this.resizeObserver) || void 0 === UU || UU.disconnect(), null === (jU = this.listeners) || void 0 === jU || jU.abort()
      }
      observe(UU, jU) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: eU
        } = this.listeners;
        jU.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: eU
        }), jU.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: eU
        });
        const nU = UU.getBoundingClientRect();
        this.size = {
          width: Math.round(nU.width),
          height: Math.round(nU.height)
        }, this.resizeObserver = new ResizeObserver((UU => {
          const jU = UU[UU.length - 1].contentRect,
            eU = {
              width: Math.round(jU.width),
              height: Math.round(jU.height)
            };
          0 !== eU.width && 0 !== eU.height && (this.size = eU, this.events.onResized(eU))
        })), this.resizeObserver.observe(UU)
      }
    }
    const fj = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      tj = 12e4;
    class Hj extends Error {
      constructor(UU, jU) {
        super(jU), this.reason = UU
      }
    }
    class Dj {
      constructor(UU, jU, eU, nU, FU) {
        this.access = UU, this.uploadToken = jU, this.transport = eU, this.callbacks = nU, this.options = FU, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      open(UU, jU) {
        this.segments.set(UU, {
          journalId: UU,
          sequence: jU,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(UU, jU) {
        const eU = this.segments.get(UU);
        if (void 0 !== eU) {
          eU.parts.push(jU), eU.bytes += jU.bytes.byteLength, !eU.cut && null === eU.totalParts && eU.bytes > this.options.maxHeldBytes / 2 && (eU.cut = !0, this.callbacks.cut());
          for (const UU of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(UU, "byteCap"), this.downUntilMs = this.options.nowMs() + tj
          }
          this.pump()
        }
      }
      close(UU, jU) {
        const eU = this.segments.get(UU);
        void 0 !== eU && (eU.totalParts = jU, this.pump())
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
        for (const jU of this.segments.values()) UU += jU.bytes;
        return UU
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let jU = this.nextWork(); null !== jU; jU = this.nextWork()) try {
            await this.advance(jU)
          } catch (UU) {
            const eU = UU instanceof Hj ? UU.reason : "unreachable",
              nU = "unreachable" === eU || "refused" === eU;
            console.warn(`Session replay part joiner failed on video segment ${jU.sequence}; uploading ${nU?"every held segment":"it"} straight to storage.`, UU), "unreachable" === eU && (this.downUntilMs = this.options.nowMs() + tj);
            for (const FU of nU ? [...this.segments.values()] : [jU]) this.handBack(FU, eU)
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
        for (let jU = 0; this.owns(UU.journalId); jU++) {
          const eU = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: UU.sequence,
            parts: UU.parts.length
          })));
          if (!this.owns(UU.journalId)) return;
          if ("stored" === eU.outcome && eU.stored.parts === UU.parts.length) return this.segments.delete(UU.journalId), void this.callbacks.stored(UU.journalId, UU.sequence, eU.stored);
          if ("missing" !== eU.outcome || jU >= 2) throw this.failure(eU);
          for (const jU of eU.parts) {
            if (!this.owns(UU.journalId)) return;
            const eU = UU.parts[jU];
            if (void 0 === eU) throw new Hj("missing", `the joiner asked for part ${jU} of ${UU.parts.length}`);
            this.expectHeld(await this.sendPart(UU, eU))
          }
        }
      }
      sendPart(UU, jU) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: UU.sequence,
          index: jU.index,
          meta: {
            ...jU.meta,
            startMs: Math.round(jU.meta.startMs),
            endMs: Math.round(jU.meta.endMs)
          },
          completeUntilUs: jU.completeUntilUs
        }, jU.bytes)))
      }
      expectHeld(UU) {
        if ("buffered" !== UU.outcome) throw this.failure(UU)
      }
      failure(UU) {
        if ("refused" === UU.outcome) return this.refused = !0, new Hj("refused", `refused: ${UU.reason}`);
        const jU = "stored" === UU.outcome ? "shortStored" : "missing" === UU.outcome ? "missing" : "closed";
        return new Hj(jU, `answered ${UU.outcome}`)
      }
      async request(UU) {
        for (let eU = 1;; eU++) {
          try {
            return await UU()
          } catch (jU) {
            if (eU >= 3) throw jU
          }
          await this.options.wait(1e3 * 2 ** (eU - 1))
        }
      }
      handBack(UU, jU) {
        this.segments.delete(UU.journalId) && (this.stats.handBacks[jU]++, this.callbacks.handBack(UU.journalId, UU.sequence, UU.parts, UU.totalParts))
      }
    }
    const Rj = ZU.b;
    class Lj {
      constructor(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = UU, this.uploadToken = jU, this.nextTelemetrySequence = eU, this.queuedDomAfter = nU, this.nowMs = FU, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(UU, jU, eU, nU, FU) {
        const OU = this.segment(UU, jU, eU, nU);
        if (void 0 === FU) return void this.request(OU, 0);
        const pU = FU.then((() => {
          this.stopped || this.segments.get(cj(UU, jU)) !== OU || OU.requested || this.request(OU, 0), this.videoDue === pU && (this.videoDue = null)
        }));
        this.videoDue = pU
      }
      async takeDom(UU) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, UU);
        const jU = this.dom;
        if ((null === jU || void 0 === jU ? void 0 : jU.sequence) !== UU) return;
        this.dom = null;
        const eU = await jU.upload;
        return void 0 !== eU && Sj(eU, this.nowMs()) ? eU.upload : void 0
      }
      async get(UU, jU, eU, nU, FU) {
        const OU = this.segment(UU, jU, eU, FU),
          pU = OU.requests.find((UU => nU >= UU.first && nU < UU.end));
        if (void 0 === this.valid(OU, nU) && void 0 !== pU) {
          const UU = await pU.answer.catch((() => null));
          if (null !== UU && "rejected" in UU) return UU
        }
        let KU = this.valid(OU, nU);
        if (void 0 === KU) {
          const UU = await this.request(OU, nU).answer;
          if ("rejected" in UU) return UU;
          KU = UU[0]
        }
        return KU
      }
      takeTelemetry(UU) {
        const jU = this.telemetry;
        if ((null === jU || void 0 === jU ? void 0 : jU.sequence) === UU) return this.telemetry = null, Sj(jU.held, this.nowMs()) ? jU.held.target : void 0
      }
      peek(UU, jU, eU) {
        const nU = this.segments.get(cj(UU, jU));
        return void 0 === nU ? void 0 : this.valid(nU, eU)
      }
      expire(UU, jU, eU) {
        const nU = this.segments.get(cj(UU, jU)),
          FU = null === nU || void 0 === nU ? void 0 : nU.held.get(eU);
        if (void 0 !== nU && void 0 !== FU)
          for (const [OU, pU] of nU.held) pU.expiresAtMs <= FU.expiresAtMs && nU.held.delete(OU)
      }
      stop() {
        this.stopped = !0
      }
      forget(UU, jU) {
        this.segments.delete(cj(UU, jU))
      }
      segment(UU, jU, eU, nU) {
        const FU = cj(UU, jU);
        let OU = this.segments.get(FU);
        return void 0 === OU && (OU = {
          kind: UU,
          sequence: jU,
          contentType: eU,
          slots: nU,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(FU, OU)), OU
      }
      valid(UU, jU) {
        const eU = UU.held.get(jU);
        return void 0 !== eU && Sj(eU, this.nowMs()) ? eU.target : void 0
      }
      telemetryToAskFor() {
        const UU = this.nextTelemetrySequence(),
          jU = this.telemetry;
        return this.telemetryAsked === UU || null !== jU && jU.sequence === UU && Sj(jU.held, this.nowMs()) ? null : UU
      }
      domToAskFor() {
        var UU;
        const jU = this.queuedDomAfter(this.domTaken);
        return null === jU || jU.sequence === (null === (UU = this.dom) || void 0 === UU ? void 0 : UU.sequence) ? null : jU
      }
      request(UU, jU) {
        const eU = jU < UU.slots.count ? UU.slots.count : jU + 1,
          nU = this.nowMs();
        UU.requested = !0;
        const FU = "video" === UU.kind ? this.telemetryToAskFor() : null;
        null !== FU && (this.telemetryAsked = FU);
        const OU = "video" === UU.kind ? this.domToAskFor() : null,
          pU = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: UU.kind,
            sequence: UU.sequence,
            contentType: UU.contentType,
            parts: {
              first: jU,
              count: eU - jU,
              maxBytes: UU.slots.maxBytes
            },
            ...null === FU ? {} : {
              nextTelemetry: {
                sequence: FU,
                maxBytes: Rj
              }
            },
            ...null === OU ? {} : {
              dom: OU
            }
          });
        if (null !== OU) {
          const UU = pU.then((UU => {
            if ("rejected" in UU || void 0 === UU.domUpload) return;
            const {
              expiresInSecs: jU,
              ...eU
            } = UU.domUpload;
            return {
              upload: eU,
              expiresAtMs: nU + 1e3 * jU
            }
          }), (() => {
            var UU;
            (null === (UU = this.dom) || void 0 === UU ? void 0 : UU.sequence) === OU.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: OU.sequence,
            upload: UU
          }
        }
        const KU = pU.then((eU => {
            var OU, pU;
            if ("rejected" in eU) return eU;
            const KU = nU + 1e3 * eU.expiresInSecs;
            eU.targets.forEach(((eU, nU) => {
              UU.held.set(jU + nU, {
                target: eU,
                expiresAtMs: KU
              })
            }));
            return null !== FU && FU >= this.nextTelemetrySequence() && (null !== (OU = null === (pU = this.telemetry) || void 0 === pU ? void 0 : pU.sequence) && void 0 !== OU ? OU : -1) <= FU && void 0 !== eU.telemetryTarget && (this.telemetry = {
              sequence: FU,
              held: {
                target: eU.telemetryTarget,
                expiresAtMs: KU
              }
            }), eU.targets
          })),
          TU = {
            first: jU,
            end: eU,
            answer: KU
          };
        UU.requests.push(TU);
        const wU = () => {
          UU.requests.splice(UU.requests.indexOf(TU), 1), null !== FU && this.telemetryAsked === FU && (this.telemetryAsked = null)
        };
        return KU.then(wU, wU), TU
      }
    }

    function Sj(UU, jU) {
      return UU.expiresAtMs - 6e4 > jU
    }

    function cj(UU, jU) {
      return `${UU}:${jU}`
    }
    const Nj = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function Xj(UU) {
      return new Promise((jU => {
        const eU = () => {
            clearTimeout(nU), window.removeEventListener("online", eU), jU()
          },
          nU = setTimeout(eU, UU);
        window.addEventListener("online", eU)
      }))
    }
    const oj = ["video", "dom"],
      Ej = "video",
      Bj = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Zj = "an earlier part of its segment was dropped",
      rj = new Set([403, 408, 409, 429]),
      Yj = new Set(["RequestTimeout", "IncompleteBody"]);
    class Ij {
      constructor(UU, jU, eU, nU) {
        this.transport = UU, this.uploadToken = jU, this.options = eU, this.callbacks = nU, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new Lj(UU, jU, (() => {
          var UU;
          return null !== (UU = this.nextSequence.get("telemetry")) && void 0 !== UU ? UU : 0
        }), (UU => {
          const jU = this.queue.find((jU => "dom" === jU.kind && jU.sequence > UU));
          return void 0 === jU ? null : {
            sequence: jU.sequence,
            byteLength: jU.bytes.byteLength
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
            kind: jU,
            sequence: eU,
            meta: nU
          } = UU;
          return {
            kind: jU,
            sequence: eU,
            meta: nU
          }
        }))
      }
      openSegment(UU, jU, eU, nU) {
        const FU = this.takeSequence(UU);
        return this.prefetchTargets(UU, FU, jU, eU, nU), FU
      }
      prefetchTargets(UU, jU, eU, nU, FU) {
        this.stopped || this.targets.prefetch(UU, jU, eU, nU, FU)
      }
      peekTarget(UU, jU, eU) {
        return this.targets.peek(UU, jU, eU)
      }
      closeSegment(UU, jU) {
        this.targets.forget(UU, jU), UU === Ej && this.brokenSegments.delete(jU)
      }
      enqueue(UU) {
        var jU, eU, nU;
        const FU = null !== (jU = null !== (eU = null === (nU = UU.part) || void 0 === nU ? void 0 : nU.sequence) && void 0 !== eU ? eU : UU.sequence) && void 0 !== jU ? jU : null;
        if (this.stopped) return this.callbacks.onDropped(UU, "uploader stopped", FU), null;
        if (null !== FU && UU.kind === Ej && this.brokenSegments.has(FU)) return this.callbacks.onDropped(UU, Zj, FU), null;
        "still" === UU.kind && this.removeQueued(UU.kind);
        const OU = {
            ...UU,
            sequence: null !== FU && void 0 !== FU ? FU : this.takeSequence(UU.kind)
          },
          pU = this.queue.findIndex(((jU, eU) => (eU > 0 || !this.uploadInFlight) && Bj[jU.kind] > Bj[UU.kind]));
        return this.queue.splice(-1 === pU ? this.queue.length : pU, 0, OU), this.queuedBytes += UU.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(OU) ? OU.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const UU of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= UU.bytes.byteLength, this.callbacks.onDropped(UU, "uploader stopped", UU.sequence)
      }
      takeSequence(UU) {
        var jU;
        const eU = null !== (jU = this.nextSequence.get(UU)) && void 0 !== jU ? jU : 0;
        return this.nextSequence.set(UU, eU + 1), eU
      }
      removeQueued(UU) {
        for (let jU = this.queue.length - 1; jU >= (this.uploadInFlight ? 1 : 0); jU--)
          if (this.queue[jU].kind === UU) {
            const [UU] = this.queue.splice(jU, 1);
            this.queuedBytes -= UU.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const UU of oj)
          for (const jU of [!1, !0])
            for (let eU = this.uploadInFlight ? 1 : 0; eU < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const nU = this.queue[eU];
              if (nU.kind !== UU || !0 === nU.dropLast && !jU) {
                eU++;
                continue
              }
              const [FU] = this.queue.splice(eU, 1);
              this.queuedBytes -= FU.bytes.byteLength, this.callbacks.onDropped(FU, "backlog over cap", FU.sequence), this.segmentBroken(FU)
            }
      }
      segmentBroken(UU) {
        if (void 0 !== UU.part && UU.kind === Ej) {
          this.brokenSegments.add(UU.sequence);
          for (let jU = this.queue.length - 1; jU >= (this.uploadInFlight ? 1 : 0); jU--) {
            const eU = this.queue[jU];
            eU.kind === Ej && void 0 !== eU.part && eU.sequence === UU.sequence && (this.queue.splice(jU, 1), this.queuedBytes -= eU.bytes.byteLength, this.callbacks.onDropped(eU, Zj, eU.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const UU = this.queue[0];
            this.uploadInFlight = !0;
            const jU = await this.upload(UU);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= UU.bytes.byteLength, "uploaded" !== jU.type ? (this.callbacks.onDropped(UU, jU.reason, UU.sequence), this.segmentBroken(UU), "refused" !== jU.type || this.stopped || "telemetry" !== UU.kind || (console.warn(`Session replay uploads refused (${jU.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(jU.reason))) : this.callbacks.onUploaded(UU, UU.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(UU) {
        let jU = null,
          eU = 0;
        for (let FU = 1;; FU++) {
          try {
            if (null === jU) {
              const eU = await this.requestTarget(UU);
              if ("rejected" in eU) {
                if (!eU.retryable) return {
                  type: "refused",
                  reason: eU.reason
                };
                throw new Error(`rejected for now: ${eU.reason}`)
              }
              jU = eU
            }
            try {
              "put" === jU.type ? await this.transport.put(jU.url, UU.bytes, UU.contentType, jU.ifNoneMatch) : await this.transport.post(jU.target, UU.bytes, UU.contentType)
            } catch (nU) {
              if (nU instanceof dU.e && null !== nU.status && nU.status < 500 && !rj.has(nU.status) && (null === nU.storageCode || !Yj.has(nU.storageCode))) return console.warn(`Session replay ${UU.kind} segment ${UU.sequence} refused by storage:`, nU), {
                type: "dropped",
                reason: nU.message
              };
              throw nU
            }
            return {
              type: "uploaded"
            }
          } catch (nU) {
            const FU = nU instanceof Error ? nU.message : String(nU),
              OU = void 0 === UU.part ? "" : ` part ${UU.part.index}`;
            if (console.warn(`Session replay ${UU.kind} segment ${UU.sequence}${OU} upload failed:`, nU), nU instanceof dU.e && (403 === nU.status && (jU = null, void 0 !== UU.part && this.targets.expire(UU.kind, UU.sequence, UU.part.index)), ++eU >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: FU
            }
          }
          const OU = Math.min(3e4, this.options.baseBackoffMs * 2 ** (FU - 1));
          if (await this.options.wait(OU * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(UU) {
        const {
          part: jU
        } = UU;
        if (void 0 !== jU) {
          const eU = await this.targets.get(UU.kind, UU.sequence, UU.contentType, jU.index, jU.slots);
          return "rejected" in eU ? eU : {
            type: "post",
            target: eU
          }
        }
        const eU = "dom" === UU.kind ? await this.targets.takeDom(UU.sequence) : void 0;
        if (void 0 !== eU) return {
          type: "put",
          url: eU.uploadUrl,
          ifNoneMatch: eU.ifNoneMatch
        };
        const nU = "telemetry" === UU.kind && UU.bytes.byteLength <= Rj ? this.targets.takeTelemetry(UU.sequence) : void 0;
        if (void 0 !== nU) return {
          type: "post",
          target: nU
        };
        const FU = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: UU.kind,
          sequence: UU.sequence,
          contentType: UU.contentType,
          byteLength: UU.bytes.byteLength
        });
        return "rejected" in FU ? FU : {
          type: "put",
          url: FU.uploadUrl,
          ifNoneMatch: FU.ifNoneMatch
        }
      }
    }

    function Gj(UU) {
      return 8 + UU
    }
    class hj {
      constructor(UU, jU, eU, nU, FU) {
        let OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = UU, this.slots = jU, this.manifest = eU, this.journal = nU, this.cut = FU, this.joiner = OU, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(UU, jU) {
        switch (UU.type) {
          case "videoSegmentOpened": {
            var eU, nU;
            if (null !== (eU = this.joiner) && void 0 !== eU && eU.accepting) {
              var FU;
              const jU = this.uploader.takeSequence("video");
              this.joiner.open(UU.journalId, jU), this.openJournalId = UU.journalId, null === (FU = this.journal) || void 0 === FU || FU.videoQueued(UU.journalId, jU);
              break
            }
            const OU = this.uploader.openSegment("video", "video/mp4", this.slots, jU);
            this.segments.set(UU.journalId, {
              sequence: OU,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = UU.journalId, null === (nU = this.journal) || void 0 === nU || nU.videoQueued(UU.journalId, OU);
            break
          }
          case "videoPart": {
            var OU;
            if (null !== (OU = this.joiner) && void 0 !== OU && OU.owns(UU.journalId)) {
              const {
                index: jU,
                bytes: eU,
                meta: nU,
                completeUntilUs: FU,
                completeUntilIndex: OU
              } = UU;
              this.joiner.addPart(UU.journalId, {
                index: jU,
                bytes: eU,
                meta: nU,
                completeUntilUs: FU,
                completeUntilIndex: OU
              });
              break
            }
            const jU = this.segments.get(UU.journalId);
            void 0 !== jU && this.enqueuePart(UU.journalId, jU.sequence, UU);
            break
          }
          case "videoSegmentClosed": {
            var pU;
            if (null !== (pU = this.joiner) && void 0 !== pU && pU.owns(UU.journalId)) {
              var KU;
              if (this.openJournalId === UU.journalId && (this.openJournalId = null), UU.parts > 0) this.joiner.close(UU.journalId, UU.parts);
              else this.joiner.forget(UU.journalId), null === (KU = this.journal) || void 0 === KU || KU.videoSettled(UU.journalId);
              break
            }
            const jU = this.segments.get(UU.journalId);
            if (void 0 === jU) break;
            jU.totalParts = UU.parts, this.openJournalId === UU.journalId && (this.openJournalId = null), this.maybeDone(UU.journalId, jU);
            break
          }
        }
      }
      joinedStored(UU, jU, eU) {
        this.manifest.setVideoSegment(jU, eU.meta, null), this.storedWhole.set(jU, UU)
      }
      joinedHandedBack(UU, jU, eU, nU) {
        const FU = {
          sequence: jU,
          settledParts: 0,
          totalParts: nU,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(UU, FU), this.uploader.prefetchTargets("video", jU, "video/mp4", this.slots);
        for (const OU of eU) this.enqueuePart(UU, jU, OU)
      }
      enqueuePart(UU, jU, eU) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: eU.bytes,
          meta: {
            type: "video",
            meta: eU.meta,
            journalId: UU,
            index: eU.index,
            completeUntilUs: eU.completeUntilUs,
            completeUntilIndex: eU.completeUntilIndex
          },
          part: {
            sequence: jU,
            index: eU.index,
            slots: this.slots
          }
        })
      }
      landed(UU, jU) {
        if (null !== UU.completeUntilUs && UU.meta.endMs > UU.meta.startMs) {
          var eU, nU;
          const FU = this.segments.get(UU.journalId);
          void 0 !== FU && (FU.landedParts = UU.index + 1), this.manifest.setVideoSegment(jU, UU.meta, UU.index + 1), null === (eU = this.journal) || void 0 === eU || eU.videoPartLanded(UU.journalId, {
            partsLanded: UU.index + 1,
            completeUntilUs: UU.completeUntilUs,
            meta: UU.meta
          }, null !== (nU = UU.completeUntilIndex) && void 0 !== nU ? nU : 0)
        }
        this.settled(UU)
      }
      dropped(UU) {
        this.settled(UU), UU.journalId === this.openJournalId && UU.journalId !== this.cutJournalId && (this.cutJournalId = UU.journalId, this.cut())
      }
      listed(UU, jU) {
        if (null !== jU)
          for (const [nU, FU] of this.segments) FU.sequence === UU && (FU.listedParts = Math.max(FU.listedParts, jU), this.maybeDone(nU, FU));
        else {
          const jU = this.storedWhole.get(UU);
          var eU;
          void 0 !== jU && (this.storedWhole.delete(UU), null === (eU = this.journal) || void 0 === eU || eU.videoSettled(jU))
        }
      }
      settled(UU) {
        const jU = this.segments.get(UU.journalId);
        void 0 !== jU && (jU.settledParts++, this.maybeDone(UU.journalId, jU))
      }
      maybeDone(UU, jU) {
        if (null === jU.totalParts || jU.settledParts < jU.totalParts) return;
        const eU = jU.listedParts >= jU.landedParts;
        var nU, FU;
        jU.uploaded || (jU.uploaded = !0, this.uploader.closeSegment("video", jU.sequence), eU || null === (nU = this.journal) || void 0 === nU || nU.videoUploaded(UU));
        eU && (this.segments.delete(UU), null === (FU = this.journal) || void 0 === FU || FU.videoSettled(UU))
      }
    }
    var Vj = eU(6155),
      yj = eU(7456),
      ij = eU(7431);
    const gj = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (Qj = 64, Cj = NU.k, 9 + Qj * Gj(Cj))
    };
    var Qj, Cj;
    const mj = {
        msPerSecond: OU.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: OU.desktop.captureFrameCostFloorMs
      },
      kj = {
        count: 1,
        maxBytes: gj.maxBytes
      };
    class sj {
      constructor(UU, jU) {
        this.deps = UU, this.videoStatus = jU, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new zj({
          onFirstCanvas: UU => {
            void 0 === UU.noVideo ? this.attachToCanvas(UU) : (0, yj.p)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = UU.noVideo, this.setVideoStatus("unsupported", null))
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
        const jU = this.deps.videoConfig;
        let eU = null,
          nU = "video";
        if ("recorded_stills" === this.videoStatus ? (eU = () => {
            this.startStills(UU)
          }, nU = "stills") : "no_game" === this.videoStatus && null !== jU && (eU = () => {
            this.startVideo(UU, jU), this.setVideoStatus("not_filmed", null)
          }), null !== eU) try {
          eU()
        } catch (FU) {
          console.warn(`Session replay couldn't start its ${nU}; recording DOM and events without it.`, FU), this.videoUnavailable(`${nU} couldn't start: ${FU instanceof Error?FU.message:String(FU)}`)
        }
      }
      startVideo(UU, jU) {
        var eU, nU, FU;
        const OU = new wj,
          pU = (0, NU.r)(jU),
          KU = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          TU = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => wU), KU),
          wU = new hj(this.deps.uploader, pU, this.deps.manifest, this.deps.journal, KU, TU);
        this.beginCapture(OU, wU), this.joiner = TU, this.deps.debug.joiner = null !== (eU = null === TU || void 0 === TU ? void 0 : TU.stats) && void 0 !== eU ? eU : null;
        const qU = (0, gU.getOperatingSystem)(),
          uU = (0, iU.c)();
        this.postToWorker({
          type: "init",
          videoConfig: jU,
          partPlan: {
            ...pU,
            partDurationMs: jU.partDurationMs,
            keyframeIntervalMs: jU.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: jU.softwareEncoderPlatforms.includes(qU),
            preferQualityLatency: "ios" === qU
          },
          journalRecordingId: null !== (nU = null === (FU = this.deps.journal) || void 0 === FU ? void 0 : FU.recordingId) && void 0 !== nU ? nU : null
        });
        const AU = function(UU, jU, eU, nU) {
          const FU = nU && UU.streamGrabEngines.includes(eU) ? "stream" : UU.videoFrameGrabPlatforms.includes(jU) ? "videoFrame" : "bitmap";
          return {
            path: FU,
            frameCostFloorMs: Math.max(UU.captureFrameCostFloorMs, "stream" === FU ? 2.5 : 0, "ios" === jU ? 3.5 : 0)
          }
        }(jU, qU, uU, Jj.isSupported() && !UU.renderer.endsWith("webgpu"));
        this.capture = new Wj(OU, jU.maxFps, {
          msPerSecond: jU.captureBudgetMsPerSecond,
          frameCostFloorMs: AU.frameCostFloorMs
        }, {
          path: AU.path,
          maxMacroblocks: jU.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: UU => {
            this.endVideo(), this.videoStopped("stopped_error", UU)
          },
          pausedChanged: ij.j
        }), this.capture.start(UU)
      }
      startStills(UU) {
        const jU = new wj,
          eU = new hj(this.deps.uploader, kj, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(jU, eU), this.postToWorker({
          type: "stillsInit",
          plan: gj
        }), this.capture = new Wj(jU, 2, mj, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: UU => {
            this.endVideo(), this.videoStopped("stopped_error", UU)
          },
          pausedChanged: ij.j
        }), this.capture.start(UU)
      }
      beginCapture(UU, jU) {
        UU.onmessage = UU => {
          this.onWorkerMessage(UU.data, jU)
        }, UU.onerror = jU => {
          console.error("Session replay video worker error.", jU.message), this.worker === UU && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${jU.message||"it didn't load"}`))
        }, this.worker = UU, this.uploads = jU, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(UU, jU, eU) {
        return new Dj(UU, this.deps.recording.uploadToken, new jj(UU.url), {
          stored: (UU, eU, nU) => {
            jU().joinedStored(UU, eU, nU), this.deps.pageExit.segmentLanded()
          },
          handBack: (UU, eU, nU, FU) => {
            jU().joinedHandedBack(UU, eU, nU, FU)
          },
          cut: eU
        }, {
          wait: Xj,
          nowMs: Date.now,
          maxHeldBytes: fj[this.deps.platformType]
        })
      }
      onWorkerMessage(UU, jU) {
        var eU, nU, FU, OU;
        switch (UU.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), jU.onWorkerMessage(UU, "videoSegmentOpened" === UU.type ? null === (eU = this.deps.dom()) || void 0 === eU ? void 0 : eU.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(UU, document.hidden);
            break;
          case "stats":
            FU = this.deps.debug, OU = UU.stats, FU.workerStats.push(OU), FU.workerStats.length > 120 && FU.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(UU.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = UU.level, null === (nU = this.capture) || void 0 === nU || nU.setMaxFps(UU.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, oU.b)(),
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
        var jU, eU;
        null === (jU = this.capture) || void 0 === jU || jU.stop(), this.capture = null, null === (eU = this.worker) || void 0 === eU || eU.terminate(), this.worker = null, this.videoStopped("stopped_error", UU)
      }
      videoStopped(UU, jU) {
        (0, yj.p)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = jU, "stopped_error" === UU && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(UU, jU))
      }
      setVideoStatus(UU, jU) {
        this.videoStatus = UU, (0, yj.p)(UU) || (0, Vj.o)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, ij.n)(UU, jU)
      }
      maybeLogStats(UU) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const jU = Math.round(1e3 * UU.encodedFrames / UU.windowMs);
        console.warn(`Session replay stats: ${jU} fps encoded, ${UU.encodeWidth}x${UU.encodeHeight} ${UU.hardwareAcceleration}`)
      }
      onCellular() {
        (0, yj.p)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var UU;
        null === (UU = this.capture) || void 0 === UU || UU.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const jU = this.worker;
        this.worker = null, setTimeout((() => {
          null === jU || void 0 === jU || jU.terminate()
        }), 15e3)
      }
      postToWorker(UU) {
        var jU;
        null === (jU = this.worker) || void 0 === jU || jU.postMessage(UU)
      }
    }
    const bj = 3 * ZU.b / 4,
      Mj = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var xj = eU(42883);
    const vj = {
        count: 1,
        maxBytes: NU.k
      },
      Pj = "image/jpeg";
    class dj {
      constructor(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZU.e;
        this.uploader = UU, this.manifest = jU, this.relay = eU, this.keepalive = nU, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(UU, jU) {
        let {
          bytes: eU,
          small: nU,
          atMs: FU
        } = UU;
        const OU = eU.byteLength <= vj.maxBytes ? eU : nU;
        null !== OU && (this.latest = {
          bytes: OU,
          small: nU,
          atMs: FU
        }, jU && this.upload())
      }
      upload() {
        var UU, jU;
        const eU = this.latest;
        if (this.stopped || null === eU || eU.atMs <= (null !== (UU = null === (jU = this.queued) || void 0 === jU ? void 0 : jU.atMs) && void 0 !== UU ? UU : -1 / 0)) return;
        const nU = this.takeSequence();
        this.queued = {
          atMs: eU.atMs,
          sequence: nU
        }, this.uploader.enqueue({
          kind: "still",
          contentType: Pj,
          bytes: eU.bytes,
          meta: {
            type: "still",
            atMs: eU.atMs,
            sequence: nU
          },
          part: {
            sequence: nU,
            index: 0,
            slots: vj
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
        var UU, jU, eU, nU;
        const FU = this.latest;
        if (this.stopped || null === FU || FU.atMs <= (null !== (UU = null === (jU = this.manifest.contents.still) || void 0 === jU ? void 0 : jU.atMs) && void 0 !== UU ? UU : -1 / 0)) return;
        const OU = (null === (eU = this.queued) || void 0 === eU ? void 0 : eU.atMs) === FU.atMs ? this.queued : null;
        if (null !== OU && this.keepalive.isInFlight(Pj)) return void this.manifest.setStill(FU.atMs, OU.sequence);
        const pU = null !== (nU = null === OU || void 0 === OU ? void 0 : OU.sequence) && void 0 !== nU ? nU : this.nextSequence,
          KU = this.uploader.peekTarget("still", pU, 0);
        if (void 0 !== KU)
          for (const TU of [FU.bytes, FU.small])
            if (null !== TU && this.sendBeacon(KU, TU)) return null === OU && this.takeSequence(), void this.manifest.setStill(FU.atMs, pU)
      }
      sendBeacon(UU, jU) {
        var eU, nU;
        const FU = null !== (eU = null === (nU = this.relay) || void 0 === nU ? void 0 : nU.beacon({
          method: "POST",
          url: UU.url,
          fields: UU.fields
        }, jU, Pj, this.keepalive)) && void 0 !== eU ? eU : null;
        if (null !== FU) return FU;
        const {
          form: OU,
          byteLength: pU
        } = (0, xj.i)(UU, jU, Pj);
        return this.keepalive.sendUploadBeacon(UU.url, OU, pU)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const UU = this.nextSequence++;
        return this.prefetchNext(), UU
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, Pj, vj)
      }
    }
    var Ue = eU(7443),
      je = eU(42889),
      ee = eU(42895),
      ne = eU(42915),
      Fe = eU(9861),
      Oe = eU(9865);

    function pe(UU) {
      return 50 * Math.floor(UU / 50)
    }
    class Ke {
      constructor() {
        this.writer = new Fe.c((0, oU.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(UU, jU, eU) {
        null !== UU && (this.setActionBits(UU.getActionBits(), (0, oU.b)()), this.setPointerLocked(UU.isPointerLocked(), (0, oU.b)()), this.unsubscribers.push(UU.onKey(((UU, jU, nU, FU, OU, pU) => {
          const KU = (0, Oe.e)(UU);
          OU || !eU ? this.writer.writeKey(pe(pU), KU, jU, nU, FU) : 0 !== KU && null === (0, Oe.f)(UU) && this.writer.writeKey(pe(pU), 0, jU, nU, FU)
        })), UU.onActions(((UU, jU) => {
          this.setActionBits(UU, jU)
        })), UU.onPointerLock(((UU, jU) => {
          this.setPointerLocked(UU, jU)
        })))), this.unsubscribers.push((0, aj.O)((() => {
          const UU = (0, aj.f)();
          this.writer.writeFrame((0, oU.b)() - UU, UU), this.framesSinceFpsSample++, jU()
        })))
      }
      writeState(UU, jU) {
        this.writer.writeState((0, oU.b)(), {
          backingWidth: UU.canvas.width,
          backingHeight: UU.canvas.height,
          cssWidth: UU.cssWidth,
          cssHeight: UU.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: UU.renderer,
          pingMs: UU.pingMs,
          hidden: jU,
          qualityLevel: UU.qualityLevel
        })
      }
      writeEvent(UU) {
        this.writer.writeEvent((0, oU.b)(), UU)
      }
      sampleFps() {
        const UU = performance.now(),
          jU = UU - this.lastFpsSampleMs,
          eU = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = UU, this.framesSinceFpsSample = 0, 0 === eU || jU <= 0 ? null : 1e3 * eU / jU
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const UU = this.writer.chunkStartMs,
          jU = (0, oU.b)(),
          eU = this.writer.takeChunk(jU);
        return 0 !== this.actionBits && this.writer.writeActions(jU, this.actionBits), this.pointerLocked && this.writer.writeEvent(jU, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: eU,
          startMs: UU,
          endMs: jU
        }
      }
      stop() {
        for (const UU of this.unsubscribers) UU();
        this.unsubscribers = []
      }
      setPointerLocked(UU, jU) {
        UU !== this.pointerLocked && (this.pointerLocked = UU, this.writer.writeEvent(jU, UU ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(UU, jU) {
        UU !== this.actionBits && (this.actionBits = UU, this.writer.writeActions(pe(jU), UU))
      }
    }
    var Te = eU(42921);
    class we {
      constructor(UU, jU) {
        var eU;
        this.recording = UU, this.telemetry = new Ke, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const nU = jU.dryRun ? null : null !== (eU = UU.partJoiner) && void 0 !== eU ? eU : null,
          FU = null === nU ? null : (0, PU.k)(ej(nU)),
          pU = jU.dryRun ? new xj.c : new xj.g((0, BU.d)().segmentUploadUrl, {
            relay: FU
          }),
          KU = jU.dryRun ? function(UU) {
            var jU, eU, nU, FU;
            const pU = OU[UU],
              KU = sU("replayLowMemoryFps");
            return {
              ...pU,
              maxFps: null !== (jU = sU("replayMaxFps")) && void 0 !== jU ? jU : pU.maxFps,
              maxMacroblocks: null !== (eU = sU("replayMaxMacroblocks")) && void 0 !== eU ? eU : pU.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (nU = sU("replayCaptureBudgetMs")) && void 0 !== nU ? nU : pU.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (FU = sU("replayCaptureCostFloorMs")) && void 0 !== FU ? FU : pU.captureFrameCostFloorMs,
              softwareEncoderPlatforms: bU("replayEncoder", "software", "hardware", pU.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: bU("replayGrab", "videoFrame", "bitmap", pU.videoFrameGrabPlatforms),
              streamGrabEngines: MU(pU.streamGrabEngines),
              lowMemoryVideo: null === KU ? pU.lowMemoryVideo : {
                ...pU.lowMemoryVideo,
                maxFps: KU
              }
            }
          }(jU.platformType) : UU.videoConfig && (wU = UU.videoConfig, qU = jU.platformType, {
            ...OU[qU],
            ...wU
          });
        var wU, qU;
        const uU = (0, yj.e)(KU);
        this.videoConfig = KU && (0, yj.m)(KU), (0, Vj.o)((0, yj.p)(uU) ? "video" : "dom_only", UU), this.manifest = new hU(UU.recordingId, UU.uploadToken, !jU.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: UU.expiresAtMs - 6e4,
          onSend: UU => {
            var jU;
            null === (jU = this.journal) || void 0 === jU || jU.manifestSent(UU)
          },
          onListed: UU => {
            let {
              list: jU,
              value: eU
            } = UU;
            var nU, FU;
            if ("videoSegments" === jU) null === (nU = this.video.uploads) || void 0 === nU || nU.listed(eU.sequence, null !== (FU = eU.parts) && void 0 !== FU ? FU : null);
            else if ("telemetrySegments" === jU) {
              var OU;
              null === (OU = this.journal) || void 0 === OU || OU.telemetrySettled(eU.sequence)
            } else {
              var pU;
              null === (pU = this.journal) || void 0 === pU || pU.domSettled(eU.sequence)
            }
          }
        }), !jU.dryRun && ne.d.supported && (this.journal = new Oj(new ne.d, UU, this.manifest.contents, (0, BU.d)())), this.debug = function() {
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
        }(), this.uploader = new Ij(pU, UU.uploadToken, {
          ...Nj,
          maxBacklogBytes: Mj[jU.platformType],
          wait: Xj
        }, {
          onUploaded: (UU, jU) => {
            var eU;
            this.debug.uploadedBytesByKind[UU.kind] = (null !== (eU = this.debug.uploadedBytesByKind[UU.kind]) && void 0 !== eU ? eU : 0) + UU.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(UU.meta, jU, UU.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (UU, jU, eU) => {
            var nU;
            if (console.warn(`Session replay dropped a ${UU.kind} segment: ${jU}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === UU.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (nU = this.video.uploads) || void 0 === nU || nU.dropped(UU.meta);
            else if ("still" === UU.meta.type) this.stills.dropped(UU.meta);
            else if ("telemetry" === UU.meta.type && null !== eU) {
              var FU;
              null === (FU = this.journal) || void 0 === FU || FU.telemetrySettled(eU)
            } else if ("dom" === UU.meta.type && null !== eU) {
              var OU;
              null === (OU = this.journal) || void 0 === OU || OU.domSettled(eU)
            }
          },
          onStopped: UU => {
            this.stop(`uploads refused: ${UU}`)
          }
        }), this.stills = new dj(this.uploader, this.manifest, FU), this.pageExit = new pj({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var UU, jU;
            null === (UU = this.dom) || void 0 === UU || UU.cut(), null === (jU = this.dom) || void 0 === jU || jU.cutAfterNextBatch()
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
        }), this.video = new sj({
          recording: UU,
          videoConfig: this.videoConfig,
          joinerAccess: nU,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: jU.dryRun ? {
            logStats: !0 === CU.g.getItem("replayLogStats")
          } : kU,
          platformType: jU.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, uU);
        const AU = jU.dryRun ? function() {
          var UU;
          const jU = null !== (UU = (0, mU.e)() ? QU.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== UU ? UU : CU.g.getItem("replayPostHogHost");
          return "string" === typeof jU && jU.length > 0 ? {
            apiHost: jU,
            projectApiKey: "dry-run"
          } : null
        }() : UU.posthog;
        if (this.ownFpsMonitor = null === AU ? new Te.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, TU.m.subscribe("sessionReplayLowFps", (UU => {
            let {
              low: jU
            } = UU;
            this.isStopped || this.onLowFps(jU)
          })), TU.m.subscribe("sessionReplayStayProgress", (UU => {
            !this.isStopped && this.manifest.updateCurrentStay(UU) && this.manifest.sendSoon()
          })), TU.m.subscribe("sessionReplayGameQuit", (UU => {
            let {
              reasons: jU,
              gameName: eU
            } = UU;
            jU.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(eU) && this.pageExit.sendManifest()
          })), null !== jU.currentGame && (this.listStay(jU.currentGame), TU.m.Au("sessionReplayStayOpened", jU.currentGame.gameNameWithVariation)), this.start(UU.expiresAtMs), this.dom = null, null !== AU) {
          const eU = new SU(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: UU => this.isStopped || this.pageExit.isHiding || document.hidden && !UU
          }, this.journal, new cU.d, jU.dryRun ? null : new yU(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = eU, (0, ij.e)({
            recording: UU,
            posthog: AU,
            videoStatus: this.video.videoStatus,
            dryRun: jU.dryRun,
            timelineJournal: this.journal,
            onDomBatch: UU => {
              eU.add(UU)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var UU, jU;
        return null !== (UU = null === (jU = this.videoConfig) || void 0 === jU ? void 0 : jU.manifestIntervalMs) && void 0 !== UU ? UU : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(UU) {
        const {
          lobbyName: jU,
          ...eU
        } = UU;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === jU ? eU : {
          ...eU,
          lobbyName: jU
        })
      }
      gameJoined(UU) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(UU), TU.m.Au("sessionReplayStayOpened", UU.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(UU, jU) {
        this.isStopped || (this.manifest.addCreatorGrant(UU, jU), this.manifest.send())
      }
      onLowFps(UU) {
        this.lowFpsOpen = UU, UU && this.manifest.flagCurrentGame("lowFps")
      }
      start(UU) {
        const jU = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var UU;
          this.flushTelemetry(), null === (UU = this.dom) || void 0 === UU || UU.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, UU - Date.now() - 6e4))), this.pageExit.listen(jU), this.telemetry.attach((0, ee.e)(), (() => {
          var UU;
          null === (UU = this.video.capture) || void 0 === UU || UU.onAfterRender()
        }), (0, pU.y)(this.recording));
        for (const eU of ["error", "unhandledrejection"]) window.addEventListener(eU, (UU => {
          (0, je.e)(UU) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: jU
        });
        (0, yj.i)((() => {
          this.video.onCellular()
        }), jU), null !== this.journal && (0, Ue.b)(jU)
      }
      stop(UU) {
        var jU, eU;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${UU}`), this.debug.stoppedReason = UU, this.lifetime.abort();
          for (const UU of this.timers) clearTimeout(UU);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, ij.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (jU = this.dom) || void 0 === jU || jU.cut(), null === (eU = this.dom) || void 0 === eU || eU.close(), this.video.endVideo(), this.manifest.send(), (0, Vj.o)("events_only", this.recording)
        }
      }
      onStateTick() {
        var UU, jU;
        const eU = this.video.canvasWatch.check();
        if (null === eU) return;
        const {
          cssSize: nU
        } = this.video.canvasWatch, FU = (0, KU.h)();
        this.telemetry.writeState({
          canvas: null !== (UU = eU.backing) && void 0 !== UU ? UU : eU.canvas,
          cssWidth: nU.width,
          cssHeight: nU.height,
          renderer: eU.renderer,
          pingMs: FU,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= bj && this.flushTelemetry();
        const OU = this.telemetry.sampleFps(),
          pU = document.hidden ? null : OU;
        if (null === (jU = this.ownFpsMonitor) || void 0 === jU || jU.addSample(pU, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: pU,
            pingMs: FU
          }), null !== this.video.capture) {
          const {
            averageMs: UU,
            fps: jU,
            grabPath: eU
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: UU,
            budgetFps: jU,
            grabPath: eU
          }
        }
      }
      onSegmentUploaded(UU, jU, eU) {
        var nU;
        if ("video" === UU.type) null === (nU = this.video.uploads) || void 0 === nU || nU.landed(UU, jU);
        else if ("still" === UU.type) this.stills.landed(UU);
        else if ("dom" === UU.type) {
          var FU;
          null === (FU = this.journal) || void 0 === FU || FU.domLanded(jU, UU.chunk), this.manifest.addDomSegment({
            sequence: jU,
            ...UU.chunk
          })
        } else {
          var OU;
          null === (OU = this.journal) || void 0 === OU || OU.telemetryLanded(jU, eU, UU.startMs, UU.endMs), this.manifest.addTelemetrySegment(jU, UU.startMs, UU.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: UU,
          startMs: jU,
          endMs: eU
        } = this.telemetry.takeChunk(), nU = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: UU,
          meta: {
            type: "telemetry",
            startMs: jU,
            endMs: eU
          }
        });
        var FU;
        null !== nU && (null === (FU = this.journal) || void 0 === FU || FU.telemetryQueued(nU, UU, jU, eU));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  39148: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU,
      f: () => FU,
      j: () => KU,
      k: () => OU,
      o: () => pU
    });
    const nU = 4194304,
      FU = 16777216,
      OU = 25,
      pU = 4096,
      KU = 8192
  },
  39143: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      h: () => TU,
      k: () => FU,
      m: () => KU,
      o: () => pU,
      p: () => qU,
      r: () => wU,
      s: () => uU
    });
    var nU = eU(39148);
    const FU = "/v1/part",
      OU = "/v1/finish",
      pU = "/v1/release",
      KU = "/v1/relay",
      TU = nU.e,
      wU = 6e4,
      qU = 15e3;

    function uU(UU) {
      return Math.ceil(UU / 16384 * 1e3)
    }
  },
  9861: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => NU,
      g: () => XU
    });
    var nU = eU(9865);
    const FU = 827609666,
      OU = 2,
      pU = 1,
      KU = 13,
      TU = 1,
      wU = 2,
      qU = 3,
      uU = 4,
      AU = 5,
      lU = 7,
      JU = 19,
      WU = 6,
      aU = 7,
      zU = 7,
      fU = 1,
      tU = 2,
      HU = 4,
      DU = 65535,
      RU = 10,
      LU = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      SU = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function cU(UU) {
      return Math.max(0, Math.min(DU, Math.round(UU)))
    }
    class NU {
      constructor(UU) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(UU)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - KU
      }
      writeFrame(UU, jU) {
        this.reserve(lU);
        const eU = this.view,
          nU = this.length;
        eU.setUint8(nU, TU), eU.setUint32(nU + 1, this.timeUnits(UU), !0), eU.setUint16(nU + 5, cU(100 * jU), !0), this.length += lU
      }
      writeState(UU, jU) {
        this.reserve(JU);
        const eU = this.view,
          nU = this.length;
        eU.setUint8(nU, wU), eU.setUint32(nU + 1, this.timeUnits(UU), !0), eU.setUint16(nU + 5, cU(jU.backingWidth), !0), eU.setUint16(nU + 7, cU(jU.backingHeight), !0), eU.setUint16(nU + 9, cU(jU.cssWidth), !0), eU.setUint16(nU + 11, cU(jU.cssHeight), !0), eU.setUint16(nU + 13, cU(100 * jU.devicePixelRatio), !0), eU.setUint8(nU + 15, LU.indexOf(jU.renderer)), eU.setUint16(nU + 16, null === jU.pingMs ? DU : cU(Math.min(jU.pingMs, DU - 1)), !0), eU.setUint8(nU + 18, (jU.hidden ? 1 : 0) | (7 & jU.qualityLevel) << 1), this.length += JU
      }
      writeEvent(UU, jU) {
        this.reserve(WU);
        const eU = this.length;
        this.view.setUint8(eU, qU), this.view.setUint32(eU + 1, this.timeUnits(UU), !0), this.view.setUint8(eU + 5, SU.indexOf(jU)), this.length += WU
      }
      writeActions(UU, jU) {
        this.reserve(aU);
        const eU = this.length;
        this.view.setUint8(eU, uU), this.view.setUint32(eU + 1, this.timeUnits(UU), !0), this.view.setUint16(eU + 5, jU, !0), this.length += aU
      }
      writeKey(UU, jU, eU, nU, FU) {
        this.reserve(zU);
        const OU = this.length;
        this.view.setUint8(OU, AU), this.view.setUint32(OU + 1, this.timeUnits(UU), !0), this.view.setUint8(OU + 5, jU), this.view.setUint8(OU + 6, (eU ? fU : 0) | (nU ? tU : 0) | (FU ? HU : 0)), this.length += zU
      }
      takeChunk(UU) {
        const jU = this.buffer.slice(0, this.length);
        return this.startChunk(UU), jU
      }
      startChunk(UU) {
        this.baseEpochMs = UU, this.view.setUint32(0, FU, !0), this.view.setUint8(4, OU), this.view.setFloat64(5, UU, !0), this.length = KU
      }
      timeUnits(UU) {
        return Math.max(0, Math.round((UU - this.baseEpochMs) * RU))
      }
      reserve(UU) {
        if (this.length + UU <= this.buffer.byteLength) return;
        const jU = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(jU).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = jU, this.view = new DataView(jU)
      }
    }

    function XU(UU) {
      const jU = new DataView(UU),
        eU = UU.byteLength < KU ? 0 : jU.getUint8(4);
      if (eU < pU || eU > OU || jU.getUint32(0, !0) !== FU) throw new Error(`Not a version ${pU}-${OU} replay telemetry chunk`);
      const cU = jU.getFloat64(5, !0),
        NU = {
          baseEpochMs: cU,
          inputRecorded: eU >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        XU = UU => cU + jU.getUint32(UU, !0) / RU;
      let oU = KU;
      for (; oU < UU.byteLength;) {
        const UU = jU.getUint8(oU);
        if (UU === TU) NU.frames.push({
          atMs: XU(oU + 1),
          cpuFrameMs: jU.getUint16(oU + 5, !0) / 100
        }), oU += lU;
        else if (UU === wU) {
          var EU;
          const UU = jU.getUint16(oU + 16, !0),
            eU = jU.getUint8(oU + 18);
          NU.states.push({
            atMs: XU(oU + 1),
            backingWidth: jU.getUint16(oU + 5, !0),
            backingHeight: jU.getUint16(oU + 7, !0),
            cssWidth: jU.getUint16(oU + 9, !0),
            cssHeight: jU.getUint16(oU + 11, !0),
            devicePixelRatio: jU.getUint16(oU + 13, !0) / 100,
            renderer: null !== (EU = LU[jU.getUint8(oU + 15)]) && void 0 !== EU ? EU : "unknown",
            pingMs: UU === DU ? null : UU,
            hidden: 1 === (1 & eU),
            qualityLevel: eU >> 1 & 7
          }), oU += JU
        } else if (UU === qU) {
          var BU;
          NU.events.push({
            atMs: XU(oU + 1),
            event: null !== (BU = SU[jU.getUint8(oU + 5)]) && void 0 !== BU ? BU : "none"
          }), oU += WU
        } else if (UU === uU && NU.inputRecorded) NU.actions.push({
          atMs: XU(oU + 1),
          bits: jU.getUint16(oU + 5, !0)
        }), oU += aU;
        else {
          if (UU !== AU || !NU.inputRecorded) throw new Error(`Unknown replay telemetry record type ${UU} at byte ${oU}`);
          {
            var ZU;
            const UU = jU.getUint8(oU + 6);
            NU.keys.push({
              atMs: XU(oU + 1),
              code: null !== (ZU = nU.b[jU.getUint8(oU + 5)]) && void 0 !== ZU ? ZU : nU.b[0],
              down: 0 !== (UU & fU),
              bound: 0 !== (UU & tU),
              inPlay: 0 !== (UU & HU)
            }), oU += zU
          }
        }
      }
      return NU
    }
  },
  41584: UU => {
    UU.exports = function(UU, jU, eU, nU) {
      var FU = self || window;
      try {
        try {
          var OU;
          try {
            OU = new FU.Blob([UU])
          } catch (wU) {
            (OU = new(FU.BlobBuilder || FU.WebKitBlobBuilder || FU.MozBlobBuilder || FU.MSBlobBuilder)).append(UU), OU = OU.getBlob()
          }
          var pU = FU.URL || FU.webkitURL,
            KU = pU.createObjectURL(OU),
            TU = new FU[jU](KU, eU);
          return pU.revokeObjectURL(KU), TU
        } catch (wU) {
          return new FU[jU]("data:application/javascript,".concat(encodeURIComponent(UU)), eU)
        }
      } catch (wU) {
        if (!nU) throw Error("Inline worker is not supported");
        return new FU[jU](nU, eU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);