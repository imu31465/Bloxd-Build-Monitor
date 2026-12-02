export const id = 67;
export const ids = [67];
export const modules = {
  42779: (VV, XV, PV) => {
    function tV() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function pV(VV) {
      return VV instanceof Uint8Array && (!tV() || !Buffer.isBuffer(VV))
    }

    function fV(VV) {
      return VV instanceof ArrayBuffer
    }

    function IV(VV) {
      return !!tV() && Buffer.isBuffer(VV)
    }
    var SV = PV(42784).d,
      gV = PV(42786).c,
      jV = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    XV.e = function(VV) {
      if (!pV(VV) && !fV(VV) && !IV(VV)) throw new TypeError(jV);
      var XV = !1,
        PV = !1;
      pV(VV) ? XV = !0 : fV(VV) && (PV = !0, VV = new Uint8Array(VV));
      var tV, SV, ZV, cV = new gV(VV),
        bV = cV.maxCompressedLength();
      if (XV ? (tV = new Uint8Array(bV), ZV = cV.compressToBuffer(tV)) : PV ? (tV = new ArrayBuffer(bV), SV = new Uint8Array(tV), ZV = cV.compressToBuffer(SV)) : (tV = Buffer.alloc(bV), ZV = cV.compressToBuffer(tV)), !tV.slice) {
        var kV = new Uint8Array(Array.prototype.slice.call(tV, 0, ZV));
        if (XV) return kV;
        if (PV) return kV.buffer;
        throw new Error("Not implemented")
      }
      return tV.slice(0, ZV)
    }
  },
  42786: (VV, XV) => {
    var PV = new Array(15);

    function tV(VV, XV) {
      return 506832829 * VV >>> XV
    }

    function pV(VV, XV) {
      return VV[XV] + (VV[XV + 1] << 8) + (VV[XV + 2] << 16) + (VV[XV + 3] << 24)
    }

    function fV(VV, XV, PV) {
      return VV[XV] === VV[PV] && VV[XV + 1] === VV[PV + 1] && VV[XV + 2] === VV[PV + 2] && VV[XV + 3] === VV[PV + 3]
    }

    function IV(VV, XV, PV, tV, pV) {
      return PV <= 60 ? (tV[pV] = PV - 1 << 2, pV += 1) : PV < 256 ? (tV[pV] = 240, tV[pV + 1] = PV - 1, pV += 2) : (tV[pV] = 244, tV[pV + 1] = PV - 1 & 255, tV[pV + 2] = PV - 1 >>> 8, pV += 3),
        function(VV, XV, PV, tV, pV) {
          var fV;
          for (fV = 0; fV < pV; fV++) PV[tV + fV] = VV[XV + fV]
        }(VV, XV, tV, pV, PV), pV + PV
    }

    function SV(VV, XV, PV, tV) {
      return tV < 12 && PV < 2048 ? (VV[XV] = 1 + (tV - 4 << 2) + (PV >>> 8 << 5), VV[XV + 1] = 255 & PV, XV + 2) : (VV[XV] = 2 + (tV - 1 << 2), VV[XV + 1] = 255 & PV, VV[XV + 2] = PV >>> 8, XV + 3)
    }

    function gV(VV, XV, PV, tV) {
      for (; tV >= 68;) XV = SV(VV, XV, PV, 64), tV -= 64;
      return tV > 64 && (XV = SV(VV, XV, PV, 60), tV -= 60), SV(VV, XV, PV, tV)
    }

    function jV(VV, XV, SV, jV, ZV) {
      for (var cV = 1; 1 << cV <= SV && cV <= 14;) cV += 1;
      var bV = 32 - (cV -= 1);
      "undefined" === typeof PV[cV] && (PV[cV] = new Uint16Array(1 << cV));
      var kV, LV = PV[cV];
      for (kV = 0; kV < LV.length; kV++) LV[kV] = 0;
      var TV, wV, nV, eV, sV, YV, UV, CV, lV, EV, OV = XV + SV,
        FV = XV,
        KV = XV,
        rV = !0;
      if (SV >= 15)
        for (TV = OV - 15, nV = tV(pV(VV, XV += 1), bV); rV;) {
          YV = 32, eV = XV;
          do {
            if (wV = nV, UV = YV >>> 5, YV += 1, eV = (XV = eV) + UV, XV > TV) {
              rV = !1;
              break
            }
            nV = tV(pV(VV, eV), bV), sV = FV + LV[wV], LV[wV] = XV - FV
          } while (!fV(VV, XV, sV));
          if (!rV) break;
          ZV = IV(VV, KV, XV - KV, jV, ZV);
          do {
            for (CV = XV, lV = 4; XV + lV < OV && VV[XV + lV] === VV[sV + lV];) lV += 1;
            if (XV += lV, ZV = gV(jV, ZV, CV - sV, lV), KV = XV, XV >= TV) {
              rV = !1;
              break
            }
            LV[tV(pV(VV, XV - 1), bV)] = XV - 1 - FV, sV = FV + LV[EV = tV(pV(VV, XV), bV)], LV[EV] = XV - FV
          } while (fV(VV, XV, sV));
          if (!rV) break;
          nV = tV(pV(VV, XV += 1), bV)
        }
      return KV < OV && (ZV = IV(VV, KV, OV - KV, jV, ZV)), ZV
    }

    function ZV(VV) {
      this.array = VV
    }
    ZV.prototype.maxCompressedLength = function() {
      var VV = this.array.length;
      return 32 + VV + Math.floor(VV / 6)
    }, ZV.prototype.compressToBuffer = function(VV) {
      var XV, PV = this.array,
        tV = PV.length,
        pV = 0,
        fV = 0;
      for (fV = function(VV, XV, PV) {
          do {
            XV[PV] = 127 & VV, (VV >>>= 7) > 0 && (XV[PV] += 128), PV += 1
          } while (VV > 0);
          return PV
        }(tV, VV, fV); pV < tV;) fV = jV(PV, pV, XV = Math.min(tV - pV, 65536), VV, fV), pV += XV;
      return fV
    }, XV.c = ZV
  },
  42784: (VV, XV) => {
    var PV = [0, 255, 65535, 16777215, 4294967295];

    function tV(VV, XV, PV, tV, pV) {
      var fV;
      for (fV = 0; fV < pV; fV++) PV[tV + fV] = VV[XV + fV]
    }

    function pV(VV, XV, PV, tV) {
      var pV;
      for (pV = 0; pV < tV; pV++) VV[XV + pV] = VV[XV - PV + pV]
    }

    function fV(VV) {
      this.array = VV, this.pos = 0
    }
    fV.prototype.readUncompressedLength = function() {
      for (var VV, XV, PV = 0, tV = 0; tV < 32 && this.pos < this.array.length;) {
        if (VV = this.array[this.pos], this.pos += 1, (XV = 127 & VV) << tV >>> tV !== XV) return -1;
        if (PV |= XV << tV, VV < 128) return PV;
        tV += 7
      }
      return -1
    }, fV.prototype.uncompressToBuffer = function(VV) {
      for (var XV, fV, IV, SV, gV = this.array, jV = gV.length, ZV = this.pos, cV = 0; ZV < gV.length;)
        if (XV = gV[ZV], ZV += 1, 0 === (3 & XV)) {
          if ((fV = 1 + (XV >>> 2)) > 60) {
            if (ZV + 3 >= jV) return !1;
            IV = fV - 60, fV = 1 + ((fV = gV[ZV] + (gV[ZV + 1] << 8) + (gV[ZV + 2] << 16) + (gV[ZV + 3] << 24)) & PV[IV]), ZV += IV
          }
          if (ZV + fV > jV) return !1;
          tV(gV, ZV, VV, cV, fV), ZV += fV, cV += fV
        } else {
          switch (3 & XV) {
            case 1:
              fV = 4 + (XV >>> 2 & 7), SV = gV[ZV] + (XV >>> 5 << 8), ZV += 1;
              break;
            case 2:
              if (ZV + 1 >= jV) return !1;
              fV = 1 + (XV >>> 2), SV = gV[ZV] + (gV[ZV + 1] << 8), ZV += 2;
              break;
            case 3:
              if (ZV + 3 >= jV) return !1;
              fV = 1 + (XV >>> 2), SV = gV[ZV] + (gV[ZV + 1] << 8) + (gV[ZV + 2] << 16) + (gV[ZV + 3] << 24), ZV += 4
          }
          if (0 === SV || SV > cV) return !1;
          pV(VV, cV, SV, fV), cV += fV
        } return !0
    }, XV.d = fV
  },
  42773: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      SessionReplayRecorder: () => tP
    });
    const tV = {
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
      pV = {
        ...tV,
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
      fV = {
        desktop: tV,
        mobile: pV,
        tablet: pV
      };
    var IV = PV(4370),
      SV = PV(32),
      gV = PV(36427),
      jV = PV(4342);
    const ZV = [2, 4, 9, 3],
      cV = jV.c,
      bV = [cV.MouseInteraction, cV.MouseMove, cV.TouchMove],
      kV = [cV.MouseMove, cV.MouseInteraction, cV.Scroll, cV.ViewportResize, cV.Input, cV.TouchMove, cV.MediaInteraction, cV.Drag],
      LV = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function TV(VV) {
      if ("object" !== typeof VV || null === VV || Array.isArray(VV)) return !1;
      const XV = VV.timestamp;
      return "number" === typeof XV && XV > 0 && XV <= 864e13
    }

    function wV(VV) {
      var XV;
      return VV.type === jV.b.IncrementalSnapshot ? null === (XV = VV.data) || void 0 === XV ? void 0 : XV.source : void 0
    }
    class nV {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(VV) {
        this.eventCount++;
        const XV = wV(VV);
        this.timestamps.push(VV.timestamp), this.active.push(function(VV) {
          var XV;
          return kV.includes(wV(VV)) || VV.type === jV.b.Custom && (null === (XV = VV.data) || void 0 === XV ? void 0 : XV.tag) === jV.l.active
        }(VV));
        const PV = function(VV) {
          var XV;
          const PV = VV.data;
          if (VV.type === jV.b.Custom && "$json_ld" === (null === PV || void 0 === PV ? void 0 : PV.tag)) return;
          const tV = "string" === typeof(null === PV || void 0 === PV ? void 0 : PV.href) ? PV.href.trim() : void 0,
            pV = "string" === typeof(null === PV || void 0 === PV || null === (XV = PV.payload) || void 0 === XV ? void 0 : XV.href) ? PV.payload.href.trim() : void 0;
          return tV || pV || void 0
        }(VV);
        PV && this.addUrl(PV), XV === cV.MouseInteraction && ZV.includes(VV.data.type) && this.clickCount++, XV === cV.Input && this.keypressCount++, bV.includes(XV) && this.mouseActivityCount++;
        const tV = VV.data;
        if (VV.type === jV.b.Plugin && "rrweb/console@1" === (null === tV || void 0 === tV ? void 0 : tV.plugin)) {
          var pV;
          const VV = LV.get(null === (pV = tV.payload) || void 0 === pV ? void 0 : pV.level);
          "warn" === VV ? this.consoleWarnCount++ : "error" === VV ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(VV) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: VV,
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
      addUrl(VV) {
        const XV = VV.slice(0, gV.j);
        this.firstUrl ??= XV, this.urls.size < gV.i && !this.urls.has(XV) && this.urlsLength + XV.length <= gV.e && (this.urls.add(XV), this.urlsLength += XV.length)
      }
      activeMs() {
        var VV;
        const XV = this.timestamps.map(((VV, XV) => XV)).sort(((VV, XV) => this.timestamps[VV] - this.timestamps[XV]));
        let PV = 0,
          tV = null,
          pV = 0;
        for (const IV of XV) {
          const VV = this.timestamps[IV],
            XV = this.active[IV],
            SV = !tV || XV && !tV.isActive || tV.isActive && pV + 5e3 < VV;
          var fV;
          if (pV = XV ? VV : pV, SV) null !== (fV = tV) && void 0 !== fV && fV.isActive && (PV += Math.max(1, tV.end - tV.start)), tV = {
            start: VV,
            end: VV,
            isActive: XV
          };
          else tV.end = VV
        }
        return null !== (VV = tV) && void 0 !== VV && VV.isActive && (PV += Math.max(1, tV.end - tV.start)), Math.floor(PV)
      }
    }
    const eV = gV.c / 3;
    class sV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = VV, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new nV, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get Yc() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(VV) {
        const XV = VV.events.filter(TV),
          PV = XV.map((XV => JSON.stringify([VV.windowId, XV]) + "\n"));
        if (0 === PV.length) return [];
        const tV = [],
          pV = PV.reduce(((VV, XV) => VV + XV.length), 0);
        !this.Yc && this.chars + pV > this.chunkChars && tV.push(this.finish());
        let fV = !1;
        return XV.forEach(((VV, XV) => {
          const pV = PV[XV];
          !this.Yc && this.chars + pV.length > this.chunkChars && (tV.push(this.finish()), fV = !1), fV || (this.counter.addMessage(), fV = !0), this.counter.addEvent(VV), this.lines.push(pV), this.chars += pV.length, this.startMs = Math.min(this.startMs, VV.timestamp), this.endMs = Math.max(this.endMs, VV.timestamp), this.holdsSnapshot ||= VV.type === jV.b.FullSnapshot || VV.type === jV.b.Meta
        })), tV.filter((VV => null !== VV))
      }
      finish() {
        if (this.Yc) return null;
        const {
          startMs: VV,
          endMs: XV,
          counter: PV,
          holdsSnapshot: tV,
          chunkIndex: pV,
          tailedChars: fV
        } = this, IV = {
          text: this.lines.join(""),
          startMs: VV,
          endMs: XV,
          counter: PV,
          holdsSnapshot: tV,
          chunkIndex: pV,
          tailedChars: fV
        };
        return this.reset(), IV
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > eV) return null;
        const VV = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, VV
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new nV, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function YV(VV) {
      let {
        text: XV
      } = VV;
      return XV.length <= eV
    }

    function UV(VV) {
      const {
        text: XV,
        startMs: PV,
        endMs: tV,
        counter: pV,
        chunkIndex: fV,
        tailedChars: IV
      } = VV;
      return IV !== XV.length && YV(VV) ? {
        chunkIndex: fV,
        fromChar: IV,
        text: XV.slice(IV),
        startMs: PV,
        endMs: tV,
        summary: pV.finish(0)
      } : null
    }

    function CV(VV, XV) {
      let {
        startMs: PV,
        endMs: tV,
        counter: pV,
        holdsSnapshot: fV
      } = VV, {
        bytes: IV,
        inflatedBytes: SV
      } = XV;
      return IV.byteLength > gV.b || SV > gV.c ? (console.warn(`Session replay: dropped a ${SV}-byte page recording chunk, over the size limits`), null) : {
        bytes: IV,
        startMs: PV,
        endMs: tV,
        summary: pV.finish(SV),
        holdsSnapshot: fV
      }
    }
    var lV = PV(42775);
    class EV {
      constructor(VV, XV, PV, tV, pV) {
        this.uploader = VV, this.timing = XV, this.journal = PV, this.packer = tV, this.exit = pV, this.writer = new sV, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(VV) {
        this.pack(this.writer.add(VV)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const XV = this.journal;
        null === XV || null !== this.tailTimer || this.writer.Yc || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const VV = this.writer.takeTail();
          null !== VV && XV.domTail(VV)
        }), 3e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const VV = this.writer.finish();
        this.pack(null === VV ? [] : [VV])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.Yc) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const VV = this.packing[this.packing.length - 1];
        return void 0 !== VV ? new Promise((XV => {
          const PV = VV.onQueued;
          VV.onQueued = () => {
            null === PV || void 0 === PV || PV(), XV()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(VV) {
        const XV = VV.filter((VV => {
            const XV = function(VV) {
              let {
                text: XV
              } = VV;
              return XV.length <= gV.c || (console.warn(`Session replay: dropped a page recording chunk of ${XV.length} characters, over the size limits`), !1)
            }(VV);
            var PV;
            XV || (null === (PV = this.journal) || void 0 === PV || PV.domTailDropped(VV.chunkIndex));
            return XV
          })),
          PV = this.journalWorks() && XV.every((VV => YV(VV))) && this.packing.every((VV => VV.journalled));
        if (this.timing.packsNow(PV)) {
          for (const VV of XV) this.packing.push({
            text: VV,
            packed: null,
            journalled: this.tailHolds(VV)
          });
          for (const VV of [...this.packing]) this.packHere(VV);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const tV of XV) {
          const VV = null === this.journal ? null : UV(tV);
          null !== VV && this.journal.domTail(VV);
          const XV = {
            text: tV,
            packed: null,
            journalled: this.tailHolds(tV)
          };
          this.packing.push(XV), this.packer.pack(tV.text).then((VV => {
            XV.packed = VV, this.queuePacked()
          }), (() => {
            this.packHere(XV), this.queuePacked()
          }))
        }
      }
      packHere(VV) {
        const XV = this.packing.indexOf(VV);
        if (!(XV < 0)) try {
          VV.packed ??= (0, lV.c)(VV.text.text)
        } catch (pV) {
          var PV, tV;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", pV), this.packing.splice(XV, 1), null === (PV = this.journal) || void 0 === PV || PV.domTailDropped(VV.text.chunkIndex), null === (tV = VV.onQueued) || void 0 === tV || tV.call(VV)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(VV) {
        return this.journalWorks() && YV(VV)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: VV,
            packed: XV,
            onQueued: PV
          } = this.packing.shift();
          this.enqueue(VV.chunkIndex, CV(VV, XV)), null === PV || void 0 === PV || PV()
        }
      }
      enqueue(VV, XV) {
        var PV, tV;
        if (null === XV) return void(null === (tV = this.journal) || void 0 === tV || tV.domTailDropped(VV));
        const {
          startMs: pV,
          endMs: fV,
          summary: IV,
          holdsSnapshot: SV
        } = XV, gV = XV.bytes.buffer, jV = {
          startMs: pV,
          endMs: fV,
          byteLength: gV.byteLength,
          summary: IV
        }, ZV = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: gV,
          meta: {
            type: "dom",
            chunk: jV
          },
          dropLast: SV
        };
        if (null !== (PV = this.exit) && void 0 !== PV && PV.takes(gV.byteLength)) return void this.exit.send(ZV, VV);
        const cV = this.uploader.enqueue(ZV);
        var bV, kV;
        null === cV ? null === (bV = this.journal) || void 0 === bV || bV.domTailDropped(VV) : null === (kV = this.journal) || void 0 === kV || kV.domQueued(cV, gV, jV, VV)
      }
    }
    var OV = PV(42790),
      FV = PV(42803),
      KV = PV(5034),
      rV = PV(42796),
      WV = PV(7988),
      dV = PV(42798),
      aV = PV(42810),
      iV = PV(42815),
      zV = PV(42819);

    function uV() {
      return (0, dV.b)().manifestUrl
    }
    const vV = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class DV {
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = XV, this.sendEnabled = PV, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...vV,
          ...tV
        };
        const pV = Math.round((0, rV.d)());
        this.manifest = {
          recordingId: VV,
          startedAtMs: pV,
          endedAtMs: pV,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(VV, XV, PV) {
        const tV = {
            sequence: VV,
            ...XV,
            startMs: Math.round(XV.startMs),
            endMs: Math.round(XV.endMs),
            ...null === PV ? {} : {
              parts: PV
            }
          },
          pV = this.manifest.videoSegments.findIndex((XV => XV.sequence === VV)); - 1 === pV ? this.manifest.videoSegments.push(tV) : this.manifest.videoSegments[pV] = tV, this.sendSoon()
      }
      setStill(VV, XV) {
        var PV, tV;
        VV > (null !== (PV = null === (tV = this.manifest.still) || void 0 === tV ? void 0 : tV.atMs) && void 0 !== PV ? PV : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(VV),
          sequence: XV
        }, this.sendSoon())
      }
      addTelemetrySegment(VV, XV, PV) {
        this.manifest.telemetrySegments.push({
          sequence: VV,
          startMs: Math.round(XV),
          endMs: Math.round(PV)
        }), this.sendSoon()
      }
      addDomSegment(VV) {
        this.pendingDom.add(VV), this.sendSoon(2e3)
      }
      addCreatorGrant(VV, XV) {
        this.creatorGrants.set(VV, XV)
      }
      gameJoined(VV) {
        this.gameLeft(), this.manifest.games.push({
          ...VV,
          joinedAtMs: Math.round((0, rV.d)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(VV) {
        const XV = this.manifest.games.at(-1);
        return !(!XV || (null === VV ? null !== XV.leftAtMs : XV.gameNameWithVariation !== VV)) && (XV.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(VV) {
        const XV = this.manifest.games.at(-1);
        XV && null === XV.leftAtMs && (XV[VV] = !0)
      }
      updateCurrentStay(VV) {
        var XV, PV, tV;
        const pV = this.manifest.games.at(-1);
        if (!pV || null !== pV.leftAtMs) return !1;
        const fV = (0, WV.n)(pV.furthestStep, VV.furthestStep),
          IV = Math.max(null !== (XV = pV.unboundKeyPresses) && void 0 !== XV ? XV : 0, null !== (PV = VV.unboundKeyPresses) && void 0 !== PV ? PV : 0);
        return (fV !== pV.furthestStep || IV !== (null !== (tV = pV.unboundKeyPresses) && void 0 !== tV ? tV : 0)) && (void 0 !== fV && (pV.furthestStep = fV), IV > 0 && (pV.unboundKeyPresses = IV), !0)
      }
      gameLeft() {
        const VV = this.manifest.games.at(-1);
        VV && null === VV.leftAtMs && (VV.leftAtMs = Math.round((0, rV.d)()))
      }
      sendSoon() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(VV, (() => []))
      }
      sendShortly(VV) {
        this.schedule(1e3, VV)
      }
      send() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var XV;
        if (this.sending) return void(this.queuedSend = BV(null !== (XV = this.queuedSend) && void 0 !== XV ? XV : [], VV));
        const PV = this.prepareSend(VV);
        null !== PV && (this.sending = !0, this.postInTurn(PV).then((VV => {
          this.sending = !1, this.retries = "retryLater" === VV ? this.retries + 1 : 0;
          const XV = this.queuedSend;
          null !== XV ? (this.queuedSend = null, this.send(XV)) : "retryLater" === VV && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: PV
          }
          of null !== (XV = this.prepareSend(VV)) && void 0 !== XV ? XV : []) {
          var XV;
          aV.g.sendBeacon(uV(), JSON.stringify(PV)) || (0, iV.d)(uV(), PV)
        }
      }
      async postInTurn(VV) {
        for (const {
            request: XV,
            items: PV
          }
          of VV) {
          const VV = await (0, iV.d)(uV(), XV);
          if ("retryLater" === VV) return VV;
          for (const XV of PV) XV.ack("uploaded" === VV);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(VV, XV) {
        const PV = Date.now() + VV;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= PV) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const tV = setTimeout((() => {
          this.send(XV())
        }), VV);
        this.sendTimer = {
          timer: tV,
          dueMs: PV
        }
      }
      prepareSend(VV) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, rV.d)());
        const XV = this.pendingItems(VV);
        return this.options.onSend({
          ...this.manifest,
          games: XV.flatMap((VV => "games" === VV.list ? [VV.value] : []))
        }), (0, zV.e)(this.requestBase(this.manifest.endedAtMs), XV)
      }
      requestBase(VV) {
        const {
          recordingId: XV,
          startedAtMs: PV,
          still: tV
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: XV,
            startedAtMs: PV,
            endedAtMs: VV,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === tV ? {} : {
              still: tV
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(VV) {
        const XV = [];
        for (const tV of this.creatorGrants.values()) this.ackedGrants.has(tV) || XV.push({
          list: "creatorGrants",
          value: tV,
          ack: () => {
            this.ackedGrants.add(tV)
          }
        });
        for (const tV of this.manifest.games) {
          const VV = JSON.stringify(tV);
          this.ackedGames.get(tV) !== VV && XV.push({
            list: "games",
            value: {
              ...tV
            },
            ack: () => {
              this.ackedGames.set(tV, VV)
            }
          })
        }
        for (const tV of this.manifest.videoSegments) this.ackedVideo.get(tV.sequence) !== tV && XV.push({
          list: "videoSegments",
          value: tV,
          ack: VV => {
            this.ackedVideo.set(tV.sequence, tV), VV && this.options.onListed({
              list: "videoSegments",
              value: tV
            })
          }
        });
        const PV = new Set;
        for (const tV of this.manifest.telemetrySegments) PV.add(tV.sequence), this.ackedTelemetry.has(tV) || XV.push({
          list: "telemetrySegments",
          value: tV,
          ack: VV => {
            this.ackedTelemetry.add(tV), VV && this.options.onListed({
              list: "telemetrySegments",
              value: tV
            })
          }
        });
        for (const tV of this.pendingDom) XV.push({
          list: "domSegments",
          value: tV,
          ack: VV => {
            this.pendingDom.delete(tV), VV && this.options.onListed({
              list: "domSegments",
              value: tV
            })
          }
        });
        for (const tV of BV([], VV)) PV.has(tV.sequence) || XV.push({
          list: "telemetrySegments",
          value: tV,
          ack: () => {}
        });
        return XV
      }
    }

    function BV(VV, XV) {
      const PV = [...VV];
      for (const tV of XV) PV.some((VV => VV.sequence === tV.sequence)) || PV.push({
        sequence: tV.sequence,
        startMs: Math.round(tV.startMs),
        endMs: Math.round(tV.endMs)
      });
      return PV
    }
    class QV {
      constructor(VV, XV, PV, tV) {
        this.manifest = VV, this.uploader = XV, this.journal = PV, this.leaving = tV
      }
      takes(VV) {
        return this.leaving() && VV <= FV.b
      }
      send(VV, XV) {
        var PV;
        const tV = this.uploader.takeSequence("dom"),
          {
            chunk: pV
          } = VV.meta;
        null === (PV = this.journal) || void 0 === PV || PV.domQueued(tV, VV.bytes, pV, XV);
        const fV = this.manifest.requestBase(Math.max(Math.round((0, rV.d)()), pV.endMs)),
          IV = {
            ...fV,
            manifest: {
              ...fV.manifest,
              domSegments: [{
                sequence: tV,
                ...pV
              }]
            },
            domChunks: [(0, KV.j)(new Uint8Array(VV.bytes))]
          };
        (0, iV.d)(uV(), IV).then((XV => {
          var PV;
          "uploaded" === XV ? null === (PV = this.journal) || void 0 === PV || PV.domSettled(tV) : this.uploader.enqueue({
            ...VV,
            sequence: tV
          })
        }))
      }
    }
    var oV = PV(4670),
      hV = PV(112),
      qV = PV(121),
      GV = PV(42),
      JV = PV(6028);
    const NV = {
      logStats: !1
    };

    function RV(VV) {
      const XV = GV.l.getItem(VV);
      return "number" === typeof XV && Number.isFinite(XV) ? XV : null
    }

    function MV(VV, XV, PV, tV) {
      const pV = GV.l.getItem(VV);
      return pV === XV ? [(0, hV.getOperatingSystem)()] : pV === PV ? [] : tV
    }

    function AV(VV) {
      const XV = GV.l.getItem("replayGrab");
      return "stream" === XV ? [(0, oV.d)()] : "videoFrame" === XV || "bitmap" === XV ? [] : VV
    }
    var yV = PV(36418),
      xV = PV(1360),
      HV = PV(42825),
      mV = PV(42829);

    function VX(VV) {
      return `replayJoiner/${VV}`
    }
    class XX {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aV.g;
        this.baseUrl = VV, this.keepalive = XV
      }
      postPart(VV, XV) {
        const PV = (0, HV.d)(VV, XV),
          tV = yV.o + (0, yV.s)(PV.size);
        return this.post(yV.g, PV, PV.size, tV, VV.sequence)
      }
      finish(VV) {
        const XV = JSON.stringify(VV);
        return this.post(yV.b, XV, (0, aV.j)(XV), 2 * yV.o, VV.sequence)
      }
      release(VV) {
        return !this.keepalive.isInFlight(VX(VV.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${yV.k}`, JSON.stringify(VV))
      }
      async post(VV, XV, PV, tV, pV) {
        const fV = `${this.baseUrl}${VV}`,
          IV = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: XV,
            signal: (0, xV.z)(tV)
          },
          SV = PV <= aV.c ? await this.keepalive.fetch(fV, IV, PV, VX(pV)) : await fetch(fV, IV);
        if (!SV.ok) throw new mV.b(`Part joiner ${VV} failed with ${SV.status}`, SV.status);
        return await SV.json()
      }
    }

    function PX(VV) {
      return {
        releaseUrl: `${VV.url}${yV.k}`,
        token: VV.token,
        relay: {
          url: `${VV.url}${yV.j}`,
          maxBytes: yV.c
        }
      }
    }
    var tX = PV(6045);

    function pX(VV) {
      return {
        ...VV,
        videoSegments: [],
        telemetrySegments: [],
        games: VV.games.map((VV => ({
          ...VV
        })))
      }
    }
    class fX {
      constructor(VV, XV, PV, tV) {
        var pV;
        this.journal = VV, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: XV.recordingId,
          uploadToken: XV.uploadToken,
          expiresAtMs: XV.expiresAtMs,
          nextVideoSequence: 0,
          manifest: pX(PV),
          endpoints: tV,
          lateUploadUntilMs: XV.expiresAtMs + FV.f,
          ...void 0 === XV.partJoiner ? {} : {
            partJoiner: PX(XV.partJoiner)
          }
        }, null === (pV = navigator.locks) || void 0 === pV || pV.request((0, tX.w)(XV.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(VV) {
        this.record.manifest = pX(VV), this.putRecording()
      }
      videoQueued(VV, XV) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, XV + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), VV, XV)
      }
      videoPartLanded(VV, XV, PV) {
        this.landedVideo.set(VV, {
          segmentId: VV,
          ...XV
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: VV,
          ...XV
        }, PV)
      }
      telemetryQueued(VV, XV, PV, tV) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: VV,
          startMs: PV,
          endMs: tV,
          bytes: XV
        })
      }
      videoUploaded(VV) {
        this.journal.removeVideoChunks(this.record.recordingId, VV)
      }
      videoSettled(VV) {
        this.landedVideo.delete(VV), this.journal.removeVideo(this.record.recordingId, VV)
      }
      telemetryLanded(VV, XV, PV, tV) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: VV,
          startMs: PV,
          endMs: tV,
          bytes: XV,
          landed: !0
        })
      }
      telemetrySettled(VV) {
        this.journal.removeTelemetry(this.record.recordingId, VV)
      }
      domQueued(VV, XV, PV, tV) {
        var pV;
        this.record.nextDomSequence = Math.max(null !== (pV = this.record.nextDomSequence) && void 0 !== pV ? pV : 0, VV + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: VV,
          chunk: PV,
          bytes: XV
        }, tV)
      }
      domTail(VV) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...VV
        })
      }
      domTailDropped(VV) {
        this.journal.removeDomTail(this.record.recordingId, VV)
      }
      domLanded(VV, XV) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: VV,
          chunk: XV,
          bytes: null
        })
      }
      domSettled(VV) {
        this.journal.removeDom(this.record.recordingId, VV)
      }
      setMarker() {
        GV.l.setItem(tX.n, !0)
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
    class IX {
      constructor(VV) {
        this.deps = VV, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(VV) {
        document.addEventListener("visibilitychange", (() => {
          const VV = document.hidden;
          this.deps.writeEvent(VV ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: VV
          }), VV ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: VV
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: VV
        }), window.addEventListener("pagehide", (VV => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), VV.persisted || this.deps.releaseJoined()
        }), {
          signal: VV
        })
      }
      flushTelemetryOnExit() {
        const VV = performance.now();
        VV - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = VV)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((VV => {
          let {
            sequence: XV,
            meta: PV
          } = VV;
          return "telemetry" === PV.type ? [{
            sequence: XV,
            startMs: PV.startMs,
            endMs: PV.endMs
          }] : []
        }))
      }
    }
    var SX = PV(38690),
      gX = PV.n(SX);

    function jX() {
      return gX()('/*! For license information please see sessionReplayVideo.worker.af89ca1c.worker.js.LICENSE.txt */\n(()=>{var VV={10:()=>{}},XV={};function PV(tV){var pV=XV[tV];if(void 0!==pV)return pV.exports;var fV=XV[tV]={exports:{}};return VV[tV](fV,fV.exports,PV),fV.exports}(()=>{var VV,XV=Object.getPrototypeOf?VV=>Object.getPrototypeOf(VV):VV=>VV.__proto__;PV.t=function(tV,pV){if(1&pV&&(tV=this(tV)),8&pV)return tV;if("object"===typeof tV&&tV){if(4&pV&&tV.__esModule)return tV;if(16&pV&&"function"===typeof tV.then)return tV}var fV=Object.create(null);PV.r(fV);var IV={};VV=VV||[null,XV({}),XV([]),XV(XV)];for(var SV=2&pV&&tV;"object"==typeof SV&&!~VV.indexOf(SV);SV=XV(SV))Object.getOwnPropertyNames(SV).forEach((VV=>IV[VV]=()=>tV[VV]));return IV.default=()=>tV,PV.d(fV,IV),fV}})(),PV.d=(VV,XV)=>{for(var tV in XV)PV.o(XV,tV)&&!PV.o(VV,tV)&&Object.defineProperty(VV,tV,{enumerable:!0,get:XV[tV]})},PV.o=(VV,XV)=>Object.prototype.hasOwnProperty.call(VV,XV),PV.r=VV=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(VV,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(VV,"__esModule",{value:!0})};const tV="bloxdSessionReplayTails";const pV=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function fV(VV){return new Promise(((XV,PV)=>{VV.onsuccess=()=>{XV(VV.result)},VV.onerror=()=>{PV(VV.error)}}))}function IV(VV){return new Promise(((XV,PV)=>{VV.oncomplete=()=>{XV()},VV.onerror=()=>{PV(VV.error)},VV.onabort=()=>{var XV;PV(null!==(XV=VV.error)&&void 0!==XV?XV:new Error("IndexedDB transaction aborted"))}}))}function SV(VV){return IDBKeyRange.bound([VV],[VV,[]])}function gV(VV,XV){return IDBKeyRange.bound([VV,XV],[VV,XV,[]])}class jV{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(VV){this.write(["recordings"],(XV=>{XV.objectStore("recordings").put(VV)}))}putVideoSequence(VV,XV,PV){this.write(["recordings","videoSequences"],(tV=>{tV.objectStore("recordings").put(VV),tV.objectStore("videoSequences").put({recordingId:VV.recordingId,segmentId:XV,sequence:PV})}))}appendVideo(VV,XV){this.write(["videoHeaders","videoChunks"],(PV=>{PV.objectStore("videoHeaders").put(VV);const tV=PV.objectStore("videoChunks");for(const VV of XV)tV.put(VV)}))}putVideoProgress(VV,XV){this.write(["videoProgress","videoChunks"],(PV=>{if(PV.objectStore("videoProgress").put(VV),XV>0){const{recordingId:tV,segmentId:pV}=VV;PV.objectStore("videoChunks").delete(IDBKeyRange.bound([tV,pV,0],[tV,pV,XV],!1,!0))}}))}removeVideoChunks(VV,XV){this.write(["videoChunks"],(PV=>{PV.objectStore("videoChunks").delete(gV(VV,XV))}))}removeVideo(VV,XV){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(PV=>{PV.objectStore("videoHeaders").delete([VV,XV]),PV.objectStore("videoChunks").delete(gV(VV,XV)),PV.objectStore("videoSequences").delete([VV,XV]),PV.objectStore("videoProgress").delete([VV,XV])}))}putTelemetry(VV){this.write(["telemetry"],(XV=>{XV.objectStore("telemetry").put(VV)}))}removeTelemetry(VV,XV){this.write(["telemetry"],(PV=>{PV.objectStore("telemetry").delete([VV,XV])}))}putDom(VV){this.write(["dom"],(XV=>{XV.objectStore("dom").put(VV)}))}queueDom(VV,XV,PV){this.write(["recordings","dom","domTail"],(tV=>{tV.objectStore("recordings").put(VV),tV.objectStore("dom").put(XV),tV.objectStore("domTail").delete(gV(XV.recordingId,PV))}),(tV=>{console.warn(`Session replay couldn\'t journal page recording chunk ${XV.sequence}; a closing tab may lose it.`,tV),this.write(["recordings","domTail"],(tV=>{tV.objectStore("recordings").put(VV),tV.objectStore("domTail").delete(gV(XV.recordingId,PV))}))}))}putDomTail(VV){this.tailRecordings.add(VV.recordingId),this.write(["domTail"],(XV=>{XV.objectStore("domTail").put(VV)}))}removeDomTail(VV,XV){this.write(["domTail"],(PV=>{PV.objectStore("domTail").delete(gV(VV,XV))}))}removeDom(VV,XV){this.write(["dom"],(PV=>{PV.objectStore("dom").delete([VV,XV])}))}async listRecordings(){const VV=await this.open();return await fV(VV.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(VV){const XV=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),PV=SV(VV.recordingId),tV=VV=>fV(XV.objectStore(VV).getAll(PV)),[pV,IV,gV,jV,ZV,cV,bV]=await Promise.all([tV("videoHeaders"),tV("videoChunks"),tV("videoSequences"),tV("videoProgress"),tV("telemetry"),tV("dom"),tV("domTail")]);return{recording:VV,telemetry:ZV,dom:cV,domTails:bV,video:pV.map((VV=>{var XV,PV,tV;return{header:VV,sequence:null!==(XV=null===(PV=gV.find((XV=>XV.segmentId===VV.segmentId)))||void 0===PV?void 0:PV.sequence)&&void 0!==XV?XV:null,progress:null!==(tV=jV.find((XV=>XV.segmentId===VV.segmentId)))&&void 0!==tV?tV:null,chunks:IV.filter((XV=>XV.segmentId===VV.segmentId))}}))}}async deleteRecording(VV){const XV=(await this.open()).transaction([...pV],"readwrite");XV.objectStore("recordings").delete(VV);for(const PV of pV.slice(1))XV.objectStore(PV).delete(SV(VV));await IV(XV)}async forgetSent(VV,XV){const PV=(await this.open()).transaction([...pV],"readwrite"),{recordingId:tV}=VV;PV.objectStore("recordings").put(VV);for(const pV of XV.videoSegmentIds)PV.objectStore("videoHeaders").delete([tV,pV]),PV.objectStore("videoChunks").delete(gV(tV,pV)),PV.objectStore("videoSequences").delete([tV,pV]),PV.objectStore("videoProgress").delete([tV,pV]);for(const pV of XV.telemetrySequences)PV.objectStore("telemetry").delete([tV,pV]);for(const pV of XV.domSequences)PV.objectStore("dom").delete([tV,pV]);for(const pV of XV.domTailChunks)PV.objectStore("domTail").delete(gV(tV,pV));await IV(PV)}write(VV,XV){let PV=arguments.length>2&&void 0!==arguments[2]?arguments[2]:VV=>{this.fail(VV)};if(this.failed)return;const tV=tV=>{try{var pV;const fV=tV.transaction(VV,"readwrite");XV(fV),null===(pV=fV.commit)||void 0===pV||pV.call(fV),IV(fV).catch(PV)}catch(fV){PV(fV)}};null===this.db?this.open().then(tV,(VV=>{this.fail(VV)})):tV(this.db)}fail(VV){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",VV),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const VV=VV=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",VV)};try{const XV=this.db.transaction(["domTail"],"readwrite");for(const VV of this.tailRecordings)XV.objectStore("domTail").delete(SV(VV));IV(XV).catch(VV)}catch(XV){VV(XV)}}open(){return this.opening??=new Promise(((VV,XV)=>{const PV=indexedDB.open(tV,4);PV.onupgradeneeded=VV=>{const XV=PV.result;VV.oldVersion<1&&(XV.createObjectStore("recordings",{keyPath:"recordingId"}),XV.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),XV.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),XV.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),XV.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),VV.oldVersion<2&&XV.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),VV.oldVersion<3&&XV.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),XV.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let pV=!1;PV.onblocked=()=>{pV=!0,XV(new Error("An older tab holds the upload journal at an earlier version"))},PV.onsuccess=()=>{pV?PV.result.close():(this.db=PV.result,this.db.onversionchange=()=>{var VV;this.dropTails(),null===(VV=this.db)||void 0===VV||VV.close(),this.db=null,this.opening=null},VV(PV.result))},PV.onerror=()=>{XV(PV.error)}})),this.opening}}const ZV=.56,cV=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:ZV},{fpsScale:.5,areaScale:ZV},{fpsScale:1/3,areaScale:ZV},{fpsScale:1/6,areaScale:ZV},{fpsScale:0,areaScale:ZV}];function bV(VV,XV){const{maxFps:PV,maxMacroblocks:tV}=VV;return{maxFps:Math.max(Math.min(2,PV),Math.round(PV*XV.fpsScale)),maxMacroblocks:Math.max(Math.min(510,tV),Math.floor(tV*XV.areaScale))}}class kV{constructor(){let VV=arguments.length>0&&void 0!==arguments[0]?arguments[0]:cV.length-1;this.lowestLevel=VV,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return cV[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(VV){this.firstSampleMs??=VV.nowMs;const XV=null!==VV.pingMs&&VV.pingMs>300,PV=VV.nowMs-this.firstSampleMs>=3e4;PV&&(null!==VV.gameFps&&VV.gameFps<24||XV)?this.gameStrugglingSinceMs??=VV.nowMs:this.gameStrugglingSinceMs=null,PV&&VV.encoderBackpressureDrops>0?this.backpressureSinceMs??=VV.nowMs:this.backpressureSinceMs=null;const tV=null!==this.backpressureSinceMs&&VV.nowMs-this.backpressureSinceMs>=3e3,pV=tV||null!==this.gameStrugglingSinceMs&&VV.nowMs-this.gameStrugglingSinceMs>=1e4,fV=this.steppedDownForGameFps?45:24,IV=0===VV.encoderBackpressureDrops&&!XV&&(null===VV.gameFps||VV.gameFps>=fV);return pV?(this.healthySinceMs=null,this.level<this.lowestLevel&&VV.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=VV.nowMs,this.lastChangeReason=tV?"encoderBackpressure":XV?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):IV&&0!==this.level?(this.healthySinceMs??=VV.nowMs,VV.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=VV.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function LV(VV,XV){return VV.width===XV.width&&VV.height===XV.height}function TV(VV){return Math.max(2,2*Math.floor(VV/2))}function wV(VV){return Math.ceil(VV.width/16)*Math.ceil(VV.height/16)}function nV(VV,XV,PV){const tV=VV.bitrate*wV(XV)/VV.maxMacroblocks;return PV*Math.min(VV.bitrate,Math.max(VV.minBitrate,tV/PV))}class eV{constructor(VV){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/VV}setMaxFps(VV){const XV=1e3/VV;this.nextDueMs+=XV-this.intervalMs,this.intervalMs=XV}shouldKeep(VV){return!(VV<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=VV-this.nextDueMs>this.intervalMs?VV+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const sV=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],YV=["variable","constant"],UV=["realtime","quality"],CV=["quality","realtime"];class lV{constructor(){this.canvas=null,this.context=null}scale(VV,XV){if(VV.displayWidth===XV.width&&VV.displayHeight===XV.height)return VV;return this.contextFor(XV).drawImage(VV,0,0,XV.width,XV.height),new VideoFrame(this.canvas,{timestamp:VV.timestamp,alpha:"discard"})}contextFor(VV){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(VV.width,VV.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===VV.width&&this.canvas.height===VV.height||(this.canvas.width=VV.width,this.canvas.height=VV.height),this.context}}const EV=[...[.7,.6,.5,.42,.35].map((VV=>({width:640,quality:VV}))),{width:480,quality:.35},{width:360,quality:.35}],OV=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class FV{constructor(VV,XV){this.steps=VV,this.targetBytes=XV,this.index=0}get step(){return this.steps[this.index]}record(VV){VV>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):VV<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class KV{constructor(VV){this.post=VV,this.full=new FV(EV,28e3),this.small=new FV(OV,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(VV,XV){if(!(this.failed||this.encoding||VV.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=VV.timestamp;try{const PV=rV(VV,VV.displayWidth,VV.displayHeight,this.full.step.width),tV=rV(PV,PV.width,PV.height,this.small.step.width);this.encoding=!0,this.encode(PV,tV,XV).finally((()=>{this.encoding=!1}))}catch(PV){this.fail(PV)}}}async encode(VV,XV,PV){try{const[tV,pV]=await Promise.all([VV.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),XV.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(tV.size),this.small.record(pV.size);const fV=await tV.arrayBuffer(),IV=pV.size<=8192?await pV.arrayBuffer():null;this.post({type:"still",bytes:fV,small:IV,atMs:PV},null===IV?[fV]:[fV,IV])}catch(tV){this.fail(tV)}}fail(VV){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",VV)}}function rV(VV,XV,PV,tV){const pV=Math.min(tV,XV),fV=Math.max(1,Math.round(PV*pV/XV)),IV=new OffscreenCanvas(pV,fV),SV=IV.getContext("2d");if(null===SV)throw new Error("no 2D context");return SV.drawImage(VV,0,0,pV,fV),IV}let WV=Date.now()-performance.now();function dV(){const VV=performance.now(),XV=Date.now();return Math.abs(XV-(VV+WV))>20&&(WV=XV-VV),VV+WV}function aV(VV){if(!VV)throw new Error("Assertion failed.")}const iV=Math.PI/180,zV=(Math.PI,[1,0,0,0,1,0,0,0,1]),uV=VV=>{const XV=VV*iV,PV=Math.round(Math.cos(XV)),tV=Math.round(Math.sin(XV));return[PV,tV,0,-tV,PV,0,0,0,1]},vV=(VV,XV)=>[1,0,0,0,1,0,VV,XV,1],DV=(VV,XV)=>{const PV=new Array(9);for(let tV=0;tV<3;tV++)for(let pV=0;pV<3;pV++)PV[3*tV+pV]=VV[3*tV]*XV[pV]+VV[3*tV+1]*XV[3+pV]+VV[3*tV+2]*XV[6+pV];return PV},BV=VV=>VV&&VV[VV.length-1],QV=VV=>VV>=0&&VV<2**32,oV=VV=>{let XV=0;for(;0===VV.readBits(1)&&XV<32;)XV++;if(XV>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<XV)-1+VV.readBits(XV)},hV=VV=>{const XV=oV(VV);return 0===(1&XV)?-(XV>>1):XV+1>>1},qV=VV=>VV.constructor===Uint8Array?VV:ArrayBuffer.isView(VV)?new Uint8Array(VV.buffer,VV.byteOffset,VV.byteLength):new Uint8Array(VV),GV=VV=>VV.constructor===DataView?VV:ArrayBuffer.isView(VV)?new DataView(VV.buffer,VV.byteOffset,VV.byteLength):new DataView(VV),JV="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let VV=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const XV=new Uint8Array(3*VV.length);let PV=0;for(let tV=0;tV<VV.length;tV++){let pV=VV.charCodeAt(tV);if(pV<128)XV[PV++]=pV;else if(pV<2048)XV[PV++]=192|pV>>6,XV[PV++]=128|63&pV;else if(pV<55296||pV>57343)XV[PV++]=224|pV>>12,XV[PV++]=128|pV>>6&63,XV[PV++]=128|63&pV;else{const fV=tV+1<VV.length?VV.charCodeAt(tV+1):0;pV<56320&&fV>=56320&&fV<=57343?(pV=65536+(pV-55296<<10)+(fV-56320),tV++,XV[PV++]=240|pV>>18,XV[PV++]=128|pV>>12&63,XV[PV++]=128|pV>>6&63,XV[PV++]=128|63&pV):(XV[PV++]=239,XV[PV++]=191,XV[PV++]=189)}}return XV.slice(0,PV)}},NV=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new JV),RV={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},MV={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},AV={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},yV=VV=>!VV||null==VV.primaries&&null==VV.transfer&&null==VV.matrix&&null==VV.fullRange,xV=VV=>VV instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&VV instanceof SharedArrayBuffer||ArrayBuffer.isView(VV);class HV{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let VV;const XV=new Promise((XV=>{let PV=!1;VV=()=>{PV||(XV(),this.pending--,PV=!0)}})),PV=this.currentPromise;return this.currentPromise=XV,this.pending++,await PV,VV}}const mV=()=>{let VV,XV;return{promise:new Promise(((PV,tV)=>{VV=PV,XV=tV})),resolve:VV,reject:XV}},VX=VV=>{throw new Error(`Unexpected value: ${VV}`)},XX=(VV,XV,PV,tV)=>{PV>>>=0,PV&=16777215,tV?(VV.setUint8(XV,255&PV),VV.setUint8(XV+1,PV>>>8&255),VV.setUint8(XV+2,PV>>>16&255)):(VV.setUint8(XV,PV>>>16&255),VV.setUint8(XV+1,PV>>>8&255),VV.setUint8(XV+2,255&PV))},PX="und",tX=VV=>{let XV=0;for(;0!==VV;)VV&=VV-1,XV++;return XV},pX=/^[a-z]{3}$/,fX=1e6*(1+Number.EPSILON);const IX=(async()=>{})().constructor,SX=VV=>VV instanceof IX||VV instanceof Promise||"function"===typeof VV?.then,gX=function*(VV){for(const XV in VV){const PV=VV[XV];void 0!==PV&&(yield{key:XV,value:PV})}},jX=VV=>"number"===typeof VV&&!Number.isNaN(VV),ZX=VV=>{aV(Number.isInteger(VV.num)),aV(Number.isInteger(VV.den)),aV(0!==VV.den);let XV=Math.abs(VV.num),PV=Math.abs(VV.den);for(;0!==PV;){const VV=XV%PV;XV=PV,PV=VV}const tV=XV||1;return{num:VV.num/tV,den:VV.den/tV}};new Map,new Map;const cX=VV=>Array.isArray(VV)?VV:[VV];class bX{constructor(){this._listeners=new Map}on(VV,XV,PV){this._listeners.has(VV)||this._listeners.set(VV,new Set);const tV={Sc:XV,once:PV?.once??!1};return this._listeners.get(VV).add(tV),()=>{this._listeners.get(VV)?.delete(tV)}}_emit(){for(var VV=arguments.length,XV=new Array(VV),PV=0;PV<VV;PV++)XV[PV]=arguments[PV];const[tV,pV]=XV,fV=this._listeners.get(tV);if(fV)for(const SV of fV){try{SV.Sc(pV)}catch(IV){console.error(IV)}SV.once&&fV.delete(SV)}}}const kX=VV=>null!==VV&&"object"===typeof VV&&Object.getPrototypeOf(VV)===Object.prototype&&Object.values(VV).every((VV=>"string"===typeof VV));class LX{constructor(VV,XV){if(this.data=VV,this.mimeType=XV,!(VV instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof XV)throw new TypeError("mimeType must be a string.")}}class TX{constructor(VV,XV,PV,tV){if(this.data=VV,this.mimeType=XV,this.name=PV,this.description=tV,!(VV instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==XV&&"string"!==typeof XV)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==PV&&"string"!==typeof PV)throw new TypeError("name, when provided, must be a string.");if(void 0!==tV&&"string"!==typeof tV)throw new TypeError("description, when provided, must be a string.")}}class wX{constructor(VV){this.bytes=VV,this.pos=0}seekToByte(VV){this.pos=8*VV}readBit(){const VV=Math.floor(this.pos/8),XV=this.bytes[VV]??0,PV=7-(7&this.pos),tV=(XV&1<<PV)>>PV;return this.pos++,tV}readBits(VV){if(1===VV)return this.readBit();let XV=0;for(let PV=0;PV<VV;PV++)XV<<=1,XV|=this.readBit();return XV}writeBits(VV,XV){const PV=this.pos+VV;for(let tV=this.pos;tV<PV;tV++){const VV=Math.floor(tV/8);let pV=this.bytes[VV];const fV=7-(7&tV);pV&=~(1<<fV),pV|=(XV&1<<PV-tV-1)>>PV-tV-1<<fV,this.bytes[VV]=pV}this.pos=PV}copyBits(VV,XV){let PV=0;for(;PV<VV-7;PV+=8)this.writeBits(8,XV.readBits(8));const tV=VV-PV;tV>0&&this.writeBits(tV,XV.readBits(tV))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const VV=this.pos/8,XV=this.bytes[VV]??0;return this.pos+=8,XV}skipBits(VV){this.pos+=VV}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const VV=new wX(this.bytes);return VV.pos=this.pos,VV}}const nX=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],eX=[-1,1,2,3,4,5,6,8],sX=VV=>{const XV=5===VV.objectType||29===VV.objectType,PV=29===VV.objectType,tV=XV?VV.outputSampleRate/2:VV.outputSampleRate,pV=PV?1:VV.outputNumberOfChannels,fV=eX.indexOf(pV);if(-1===fV)throw new TypeError(`Unsupported number of channels: ${VV.outputNumberOfChannels}`);let IV=16;VV.objectType>=32&&(IV+=6),15===CX(tV)&&(IV+=24),XV&&(IV+=9,15===CX(VV.outputSampleRate)&&(IV+=24));const SV=Math.ceil(IV/8),gV=new Uint8Array(SV),jV=new wX(gV);return YX(jV,VV.objectType),UX(jV,tV),jV.writeBits(4,fV),XV&&(UX(jV,VV.outputSampleRate),YX(jV,2)),jV.writeBits(3,0),gV},YX=(VV,XV)=>{XV<32?VV.writeBits(5,XV):(VV.writeBits(5,31),VV.writeBits(6,XV-32))},UX=(VV,XV)=>{const PV=CX(XV);VV.writeBits(4,PV),15===PV&&VV.writeBits(24,XV)},CX=VV=>{const XV=nX.indexOf(VV);return-1===XV?15:XV};var lX;!function(VV){VV[VV.Silent=0]="Silent",VV[VV.Errors=1]="Errors",VV[VV.Warnings=2]="Warnings",VV[VV.Info=3]="Info"}(lX||(lX={}));class EX{constructor(){}static get level(){return EX._level}static set level(VV){if(VV!==lX.Silent&&VV!==lX.Errors&&VV!==lX.Warnings&&VV!==lX.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");EX._level=VV}static get _emitter(){return EX._emitterInstance??=new bX}static on(VV,XV,PV){return EX._emitter.on(VV,XV,PV)}static _error(){for(var VV=arguments.length,XV=new Array(VV),PV=0;PV<VV;PV++)XV[PV]=arguments[PV];EX._emitter._emit("error",XV),EX._level>=lX.Errors&&console.error(...XV)}static _warn(){for(var VV=arguments.length,XV=new Array(VV),PV=0;PV<VV;PV++)XV[PV]=arguments[PV];EX._emitter._emit("warn",XV),EX._level>=lX.Warnings&&console.warn(...XV)}static _info(){for(var VV=arguments.length,XV=new Array(VV),PV=0;PV<VV;PV++)XV[PV]=arguments[PV];EX._emitter._emit("info",XV),EX._level>=lX.Info&&console.info(...XV)}}EX._level=lX.Info,EX._emitterInstance=null;const OX=[48e3,44100,32e3],FX=[24e3,22050,16e3],KX="Mediabunny v1.61.3";var rX,WX;!function(VV){VV[VV.NON_IDR_SLICE=1]="NON_IDR_SLICE",VV[VV.SLICE_DPA=2]="SLICE_DPA",VV[VV.SLICE_DPB=3]="SLICE_DPB",VV[VV.SLICE_DPC=4]="SLICE_DPC",VV[VV.IDR=5]="IDR",VV[VV.SEI=6]="SEI",VV[VV.SPS=7]="SPS",VV[VV.PPS=8]="PPS",VV[VV.AUD=9]="AUD",VV[VV.SPS_EXT=13]="SPS_EXT"}(rX||(rX={})),function(VV){VV[VV.RASL_N=8]="RASL_N",VV[VV.RASL_R=9]="RASL_R",VV[VV.BLA_W_LP=16]="BLA_W_LP",VV[VV.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",VV[VV.VPS_NUT=32]="VPS_NUT",VV[VV.SPS_NUT=33]="SPS_NUT",VV[VV.PPS_NUT=34]="PPS_NUT",VV[VV.AUD_NUT=35]="AUD_NUT",VV[VV.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",VV[VV.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(WX||(WX={}));const dX=function*(VV){let XV=0,PV=-1;for(;XV<VV.length-2;){const tV=VV.indexOf(0,XV);if(-1===tV||tV>=VV.length-2)break;XV=tV;let pV=0;XV+3<VV.length&&0===VV[XV+1]&&0===VV[XV+2]&&1===VV[XV+3]?pV=4:0===VV[XV+1]&&1===VV[XV+2]&&(pV=3),0!==pV?(-1!==PV&&XV>PV&&(yield{offset:PV,length:XV-PV}),PV=XV+pV,XV=PV):XV++}-1!==PV&&PV<VV.length&&(yield{offset:PV,length:VV.length-PV})},aX=VV=>31&VV,iX=VV=>{const XV=[],PV=VV.length;for(let tV=0;tV<PV;tV++)tV+2<PV&&0===VV[tV]&&0===VV[tV+1]&&3===VV[tV+2]?(XV.push(0,0),tV+=2):XV.push(VV[tV]);return new Uint8Array(XV)},zX=(new Uint8Array([0,0,0,1]),(VV,XV)=>{const PV=VV.reduce(((VV,PV)=>VV+XV+PV.byteLength),0),tV=new Uint8Array(PV);let pV=0;for(const fV of VV){const VV=new DataView(tV.buffer,tV.byteOffset,tV.byteLength);switch(XV){case 1:VV.setUint8(pV,fV.byteLength);break;case 2:VV.setUint16(pV,fV.byteLength,!1);break;case 3:XX(VV,pV,fV.byteLength,!1);break;case 4:VV.setUint32(pV,fV.byteLength,!1)}pV+=XV,tV.set(fV,pV),pV+=fV.byteLength}return tV}),uX=VV=>{try{const XV=[],PV=[],tV=[];for(const SV of dX(VV)){const pV=VV.subarray(SV.offset,SV.offset+SV.length),fV=aX(pV[0]);fV===rX.SPS?XV.push(pV):fV===rX.PPS?PV.push(pV):fV===rX.SPS_EXT&&tV.push(pV)}if(0===XV.length)return null;if(0===PV.length)return null;const pV=XV[0],fV=DX(pV);aV(null!==fV);const IV=100===fV.profileIdc||110===fV.profileIdc||122===fV.profileIdc||144===fV.profileIdc;return{configurationVersion:1,avcProfileIndication:fV.profileIdc,profileCompatibility:fV.constraintFlags,avcLevelIndication:fV.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:XV,pictureParameterSets:PV,chromaFormat:IV?fV.chromaFormatIdc:null,bitDepthLumaMinus8:IV?fV.bitDepthLumaMinus8:null,bitDepthChromaMinus8:IV?fV.bitDepthChromaMinus8:null,sequenceParameterSetExt:IV?tV:null}}catch(XV){return EX._error("Error building AVC Decoder Configuration Record:",XV),null}},vX={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},DX=VV=>{try{const XV=iX(VV),PV=new wX(XV);PV.skipBits(1),PV.skipBits(2);if(7!==PV.readBits(5))return null;const tV=PV.readAlignedByte(),pV=PV.readAlignedByte(),fV=PV.readAlignedByte();oV(PV);let IV=1,SV=0,gV=0,jV=0;if(100===tV||110===tV||122===tV||244===tV||44===tV||83===tV||86===tV||118===tV||128===tV){IV=oV(PV),3===IV&&(jV=PV.readBits(1)),SV=oV(PV),gV=oV(PV),PV.skipBits(1);if(PV.readBits(1))for(let VV=0;VV<(3!==IV?8:12);VV++){if(PV.readBits(1)){const XV=VV<6?16:64;let tV=8,pV=8;for(let VV=0;VV<XV;VV++){if(0!==pV){pV=(tV+hV(PV)+256)%256}tV=0===pV?tV:pV}}}}oV(PV);const ZV=oV(PV);if(0===ZV)oV(PV);else if(1===ZV){PV.skipBits(1),hV(PV),hV(PV);const VV=oV(PV);for(let XV=0;XV<VV;XV++)hV(PV)}oV(PV),PV.skipBits(1);const cV=oV(PV),bV=oV(PV),kV=16*(cV+1),LV=16*(bV+1);let TV=kV,wV=LV;const nV=PV.readBits(1);nV||PV.skipBits(1),PV.skipBits(1);if(PV.readBits(1)){const VV=oV(PV),XV=oV(PV),tV=oV(PV),pV=oV(PV);let fV,SV;if(0===(0===jV?IV:0))fV=1,SV=2-nV;else{fV=3===IV?1:2,SV=(1===IV?2:1)*(2-nV)}TV-=fV*(VV+XV),wV-=SV*(tV+pV)}let eV=2,sV=2,YV=2,UV=0,CV={num:1,den:1},lV=null,EV=null,OV=null,FV=null;const KV=PV.pos;if(PV.readBits(1)){if(PV.readBits(1)){const VV=PV.readBits(8);if(255===VV)CV={num:PV.readBits(16),den:PV.readBits(16)};else{const XV=vX[VV];XV&&(CV=XV)}}PV.readBits(1)&&PV.skipBits(1);if(PV.readBits(1)){PV.skipBits(3),UV=PV.readBits(1);PV.readBits(1)&&(eV=PV.readBits(8),sV=PV.readBits(8),YV=PV.readBits(8))}PV.readBits(1)&&(oV(PV),oV(PV));PV.readBits(1)&&(PV.skipBits(32),PV.skipBits(32),PV.skipBits(1));const VV=PV.readBits(1);VV&&BX(PV);const XV=PV.readBits(1);XV&&BX(PV),(VV||XV)&&PV.skipBits(1),PV.skipBits(1),OV=PV.pos,FV=PV.readBits(1),FV&&(PV.skipBits(1),oV(PV),oV(PV),oV(PV),oV(PV),lV=oV(PV),EV=oV(PV))}if(null===lV){aV(null===EV);if(44!==tV&&86!==tV&&100!==tV&&110!==tV&&122!==tV&&244!==tV||!(16&pV)){const VV=cV+1,XV=(2-nV)*(bV+1),PV=wP.find((VV=>VV.level>=fV))??BV(wP),tV=Math.min(Math.floor(PV.maxDpbMbs/(VV*XV)),16);lV=tV,EV=tV}else lV=0,EV=0}return aV(null!==EV),{emulationUnpreventedBytes:XV,profileIdc:tV,constraintFlags:pV,levelIdc:fV,frameMbsOnlyFlag:nV,chromaFormatIdc:IV,bitDepthLumaMinus8:SV,bitDepthChromaMinus8:gV,codedWidth:kV,codedHeight:LV,displayWidth:TV,displayHeight:wV,pixelAspectRatio:CV,colourPrimaries:eV,matrixCoefficients:YV,transferCharacteristics:sV,fullRangeFlag:UV,numReorderFrames:lV,maxDecFrameBuffering:EV,vuiParametersFlagBitOffset:KV,bitstreamRestrictionFlagBitOffset:OV,bitstreamRestrictionFlag:FV}}catch(XV){return EX._error("Error parsing AVC SPS:",XV),null}},BX=VV=>{const XV=oV(VV);VV.skipBits(4),VV.skipBits(4);for(let PV=0;PV<=XV;PV++)oV(VV),oV(VV),VV.skipBits(1);VV.skipBits(5),VV.skipBits(5),VV.skipBits(5),VV.skipBits(5)},QX=VV=>VV>>1&63,oX=VV=>{try{const XV=[],PV=[],tV=[],pV=[];for(const gV of dX(VV)){const fV=VV.subarray(gV.offset,gV.offset+gV.length),IV=QX(fV[0]);IV===WX.VPS_NUT?XV.push(fV):IV===WX.SPS_NUT?PV.push(fV):IV===WX.PPS_NUT?tV.push(fV):IV!==WX.PREFIX_SEI_NUT&&IV!==WX.SUFFIX_SEI_NUT||pV.push(fV)}if(0===PV.length||0===tV.length)return null;const fV=(VV=>{try{const XV=new wX(iX(VV));XV.skipBits(16),XV.readBits(4);const PV=XV.readBits(3),tV=XV.readBits(1),{general_profile_space:pV,general_tier_flag:fV,general_profile_idc:IV,general_profile_compatibility_flags:SV,general_constraint_indicator_flags:gV,general_level_idc:jV}=hX(XV,PV);oV(XV);const ZV=oV(XV);let cV=0;3===ZV&&(cV=XV.readBits(1));const bV=oV(XV),kV=oV(XV);let LV=bV,TV=kV;if(XV.readBits(1)){const VV=oV(XV),PV=oV(XV),tV=oV(XV),pV=oV(XV);let fV=1,IV=1;const SV=0===cV?ZV:0;1===SV?(fV=2,IV=2):2===SV&&(fV=2,IV=1),LV-=(VV+PV)*fV,TV-=(tV+pV)*IV}const wV=oV(XV),nV=oV(XV);oV(XV);const eV=XV.readBits(1);let sV=0;for(let VV=eV?0:PV;VV<=PV;VV++)oV(XV),sV=oV(XV),oV(XV);oV(XV),oV(XV),oV(XV),oV(XV),oV(XV),oV(XV),XV.readBits(1)&&XV.readBits(1)&&qX(XV),XV.skipBits(1),XV.skipBits(1),XV.readBits(1)&&(XV.skipBits(4),XV.skipBits(4),oV(XV),oV(XV),XV.skipBits(1));const YV=oV(XV);if(GX(XV,YV),XV.readBits(1)){const VV=oV(XV);for(let PV=0;PV<VV;PV++)oV(XV),XV.skipBits(1)}XV.skipBits(1),XV.skipBits(1);let UV=2,CV=2,lV=2,EV=0,OV=0,FV={num:1,den:1};if(XV.readBits(1)){const VV=NX(XV,PV);FV=VV.pixelAspectRatio,UV=VV.colourPrimaries,CV=VV.transferCharacteristics,lV=VV.matrixCoefficients,EV=VV.fullRangeFlag,OV=VV.minSpatialSegmentationIdc}return{displayWidth:LV,displayHeight:TV,pixelAspectRatio:FV,colourPrimaries:UV,transferCharacteristics:CV,matrixCoefficients:lV,fullRangeFlag:EV,maxDecFrameBuffering:sV+1,spsMaxSubLayersMinus1:PV,spsTemporalIdNestingFlag:tV,generalProfileSpace:pV,generalTierFlag:fV,generalProfileIdc:IV,generalProfileCompatibilityFlags:SV,generalConstraintIndicatorFlags:gV,generalLevelIdc:jV,chromaFormatIdc:ZV,bitDepthLumaMinus8:wV,bitDepthChromaMinus8:nV,minSpatialSegmentationIdc:OV}}catch(XV){return EX._error("Error parsing HEVC SPS:",XV),null}})(PV[0]);if(!fV)return null;let IV=0;if(tV.length>0){const VV=tV[0],XV=new wX(iX(VV));XV.skipBits(16),oV(XV),oV(XV),XV.skipBits(1),XV.skipBits(1),XV.skipBits(3),XV.skipBits(1),XV.skipBits(1),oV(XV),oV(XV),hV(XV),XV.skipBits(1),XV.skipBits(1),XV.readBits(1)&&oV(XV),hV(XV),hV(XV),XV.skipBits(1),XV.skipBits(1),XV.skipBits(1),XV.skipBits(1);const PV=XV.readBits(1),pV=XV.readBits(1);IV=PV||pV?PV&&!pV?2:!PV&&pV?3:0:0}const SV=[...XV.length?[{arrayCompleteness:1,nalUnitType:WX.VPS_NUT,nalUnits:XV}]:[],...PV.length?[{arrayCompleteness:1,nalUnitType:WX.SPS_NUT,nalUnits:PV}]:[],...tV.length?[{arrayCompleteness:1,nalUnitType:WX.PPS_NUT,nalUnits:tV}]:[],...pV.length?[{arrayCompleteness:1,nalUnitType:QX(pV[0][0]),nalUnits:pV}]:[]];return{configurationVersion:1,generalProfileSpace:fV.generalProfileSpace,generalTierFlag:fV.generalTierFlag,generalProfileIdc:fV.generalProfileIdc,generalProfileCompatibilityFlags:fV.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:fV.generalConstraintIndicatorFlags,generalLevelIdc:fV.generalLevelIdc,minSpatialSegmentationIdc:fV.minSpatialSegmentationIdc,parallelismType:IV,chromaFormatIdc:fV.chromaFormatIdc,bitDepthLumaMinus8:fV.bitDepthLumaMinus8,bitDepthChromaMinus8:fV.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:fV.spsMaxSubLayersMinus1+1,temporalIdNested:fV.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:SV}}catch(XV){return EX._error("Error building HEVC Decoder Configuration Record:",XV),null}},hX=(VV,XV)=>{const PV=VV.readBits(2),tV=VV.readBits(1),pV=VV.readBits(5);let fV=0;for(let ZV=0;ZV<32;ZV++)fV=fV<<1|VV.readBits(1);const IV=new Uint8Array(6);for(let ZV=0;ZV<6;ZV++)IV[ZV]=VV.readBits(8);const SV=VV.readBits(8),gV=[],jV=[];for(let ZV=0;ZV<XV;ZV++)gV.push(VV.readBits(1)),jV.push(VV.readBits(1));if(XV>0)for(let ZV=XV;ZV<8;ZV++)VV.skipBits(2);for(let ZV=0;ZV<XV;ZV++)gV[ZV]&&VV.skipBits(88),jV[ZV]&&VV.skipBits(8);return{general_profile_space:PV,general_tier_flag:tV,general_profile_idc:pV,general_profile_compatibility_flags:fV,general_constraint_indicator_flags:IV,general_level_idc:SV}},qX=VV=>{for(let XV=0;XV<4;XV++)for(let PV=0;PV<(3===XV?2:6);PV++){if(VV.readBits(1)){const PV=Math.min(64,1<<4+(XV<<1));XV>1&&hV(VV);for(let XV=0;XV<PV;XV++)hV(VV)}else oV(VV)}},GX=(VV,XV)=>{const PV=[];for(let tV=0;tV<XV;tV++)PV[tV]=JX(VV,tV,XV,PV)},JX=(VV,XV,PV,tV)=>{let pV=0,fV=0,IV=0;if(0!==XV&&(fV=VV.readBits(1)),fV){if(XV===PV){IV=XV-(oV(VV)+1)}else IV=XV-1;VV.readBits(1),oV(VV);const fV=tV[IV]??0;for(let XV=0;XV<=fV;XV++){VV.readBits(1)||VV.readBits(1)}pV=tV[IV]}else{const XV=oV(VV),PV=oV(VV);for(let tV=0;tV<XV;tV++)oV(VV),VV.readBits(1);for(let tV=0;tV<PV;tV++)oV(VV),VV.readBits(1);pV=XV+PV}return pV},NX=(VV,XV)=>{let PV=2,tV=2,pV=2,fV=0,IV=0,SV={num:1,den:1};if(VV.readBits(1)){const XV=VV.readBits(8);if(255===XV)SV={num:VV.readBits(16),den:VV.readBits(16)};else{const VV=vX[XV];VV&&(SV=VV)}}return VV.readBits(1)&&VV.readBits(1),VV.readBits(1)&&(VV.readBits(3),fV=VV.readBits(1),VV.readBits(1)&&(PV=VV.readBits(8),tV=VV.readBits(8),pV=VV.readBits(8))),VV.readBits(1)&&(oV(VV),oV(VV)),VV.readBits(1),VV.readBits(1),VV.readBits(1),VV.readBits(1)&&(oV(VV),oV(VV),oV(VV),oV(VV)),VV.readBits(1)&&(VV.readBits(32),VV.readBits(32),VV.readBits(1)&&oV(VV),VV.readBits(1)&&RX(VV,!0,XV)),VV.readBits(1)&&(VV.readBits(1),VV.readBits(1),VV.readBits(1),IV=oV(VV),oV(VV),oV(VV),oV(VV),oV(VV)),{pixelAspectRatio:SV,colourPrimaries:PV,transferCharacteristics:tV,matrixCoefficients:pV,fullRangeFlag:fV,minSpatialSegmentationIdc:IV}},RX=(VV,XV,PV)=>{let tV=!1,pV=!1,fV=!1;XV&&(tV=1===VV.readBits(1),pV=1===VV.readBits(1),(tV||pV)&&(fV=1===VV.readBits(1),fV&&(VV.readBits(8),VV.readBits(5),VV.readBits(1),VV.readBits(5)),VV.readBits(4),VV.readBits(4),fV&&VV.readBits(4),VV.readBits(5),VV.readBits(5),VV.readBits(5)));for(let IV=0;IV<=PV;IV++){let XV=!0;1===VV.readBits(1)||(XV=1===VV.readBits(1));let PV=!1;XV?oV(VV):PV=1===VV.readBits(1);let IV=1;if(!PV){IV=oV(VV)+1}tV&&MX(VV,IV,fV),pV&&MX(VV,IV,fV)}},MX=(VV,XV,PV)=>{for(let tV=0;tV<XV;tV++)oV(VV),oV(VV),PV&&(oV(VV),oV(VV)),VV.readBits(1)};var AX;!function(VV){VV[VV.audAllowed=0]="audAllowed",VV[VV.beforeFirstVcl=1]="beforeFirstVcl",VV[VV.afterFirstVcl=2]="afterFirstVcl",VV[VV.eoBitstreamAllowed=3]="eoBitstreamAllowed",VV[VV.noMoreDataAllowed=4]="noMoreDataAllowed"}(AX||(AX={}));const yX=VV=>{const XV=GV(VV),PV=XV.getUint8(9),tV=XV.getUint16(10,!0),pV=XV.getUint32(12,!0),fV=XV.getInt16(16,!0),IV=XV.getUint8(18);let SV=null;return IV&&(SV=VV.subarray(19,21+PV)),{outputChannelCount:PV,preSkip:tV,inputSampleRate:pV,outputGain:fV,channelMappingFamily:IV,channelMappingTable:SV}};var xX;!function(VV){VV[VV.STREAMINFO=0]="STREAMINFO",VV[VV.VORBIS_COMMENT=4]="VORBIS_COMMENT",VV[VV.PICTURE=6]="PICTURE"}(xX||(xX={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const HX=[1,2,3,6],mX=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],VP=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],XP=[16,16,20,20,0,24,24,0],PP=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],tP=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],pP=[32e3,44100,48e3,0],fP=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],IP=[512,1024,2048,4096],SP=VV=>{const XV=gP(VV),PV=GV(VV);let tV=XV?4*Math.ceil(XV.frameSize/4):0,pV=null;for(;tV+4<=VV.length&&1683496997===PV.getUint32(tV);){const XV=jP(VV.subarray(tV));if(!XV)break;pV??=XV,tV+=XV.frameSize}if(XV)return{frameSize:pV?tV:XV.frameSize,sampleRate:XV.sampleRate,numberOfChannels:XV.numberOfChannels,sampleCount:XV.sampleCount,channelLayout:XV.channelLayout,pcmResolution:XV.pcmResolution,bitRate:XV.bitRate,core:XV,hasExtensions:null!==pV};if(!pV?.asset)return null;const{asset:fV}=pV;return{frameSize:tV,sampleRate:fV.sampleRate,numberOfChannels:fV.numberOfChannels,sampleCount:fV.sampleCount,channelLayout:fV.channelLayout,pcmResolution:fV.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},gP=VV=>{if(VV.length<18)return null;if(127!==VV[0]||254!==VV[1]||128!==VV[2]||1!==VV[3])return null;const XV=new wX(VV);if(XV.skipBits(32),XV.skipBits(1),31!==XV.readBits(5))return null;const PV=XV.readBits(1),tV=XV.readBits(7)+1;if(tV%8!==0)return null;const pV=XV.readBits(14)+1;if(pV<96)return null;const fV=XV.readBits(6);if(fV>=PP.length)return null;const IV=mX[XV.readBits(4)];if(0===IV)return null;const SV=VP[XV.readBits(5)];if(0!==XV.readBits(1))return null;XV.skipBits(4),XV.skipBits(5);const gV=XV.readBits(2);if(3===gV)return null;XV.skipBits(1),PV&&XV.skipBits(16),XV.skipBits(7);const jV=XP[XV.readBits(3)];if(0===jV)return null;const ZV=0!==gV;return{frameSize:pV,sampleRate:IV,numberOfChannels:PP[fV]+(ZV?1:0),sampleCount:32*tV,channelLayout:tP[fV]|(ZV?8:0),amode:fV,lfePresent:ZV,bitRate:SV,pcmResolution:jV}},jP=VV=>{if(VV.length<10)return null;if(100!==VV[0]||88!==VV[1]||32!==VV[2]||37!==VV[3])return null;const XV=new wX(VV);XV.skipBits(32),XV.skipBits(8);const PV=XV.readBits(2),tV=XV.readBits(1),pV=8+4*tV,fV=16+4*tV;XV.skipBits(pV);const IV=XV.readBits(fV)+1,SV={frameSize:IV,asset:null};if(!XV.readBits(1))return SV;const gV=pP[XV.readBits(2)],jV=512*(XV.readBits(3)+1);XV.readBits(1)&&XV.skipBits(36);const ZV=XV.readBits(3)+1,cV=XV.readBits(3)+1,bV=[];for(let nV=0;nV<ZV;nV++)bV.push(XV.readBits(PV+1));for(const nV of bV)XV.skipBits(8*tX(nV));if(XV.readBits(1)){XV.skipBits(2);const VV=XV.readBits(2)+1<<2,PV=XV.readBits(2)+1;XV.skipBits(PV*VV)}for(let nV=0;nV<cV;nV++)XV.skipBits(fV);XV.skipBits(9),XV.skipBits(3),XV.readBits(1)&&XV.skipBits(4),XV.readBits(1)&&XV.skipBits(24),XV.readBits(1)&&XV.skipBits(8*(XV.readBits(10)+1));const kV=XV.readBits(5)+1,LV=fP[XV.readBits(4)],TV=XV.readBits(8)+1;let wV=0;if(XV.readBits(1)&&(TV>2&&XV.skipBits(1),TV>6&&XV.skipBits(1),XV.readBits(1))){const VV=XV.readBits(2)+1<<2;wV=XV.readBits(VV)}return 0===gV||XV.getBitsLeft()<0?SV:{frameSize:IV,asset:{sampleRate:LV,numberOfChannels:TV,sampleCount:Math.round(jV*LV/gV),channelLayout:wV,pcmResolution:kV}}},ZP=VV=>{const XV=new Uint8Array(20),PV=GV(XV);PV.setUint32(0,VV.sampleRate),PV.setUint32(4,VV.bitRate),PV.setUint32(8,VV.bitRate),XV[12]=VV.pcmResolution;const tV=VV.core&&!VV.hasExtensions?1:0,pV=new wX(XV);return pV.seekToByte(13),pV.writeBits(2,Math.max(IP.indexOf(VV.sampleCount),0)),pV.writeBits(5,tV),pV.writeBits(1,VV.core?.lfePresent?1:0),pV.writeBits(6,VV.core?.amode??0),pV.writeBits(14,VV.core?VV.core.frameSize-1:0),pV.writeBits(1,0),pV.writeBits(3,0),pV.writeBits(16,VV.channelLayout),pV.writeBits(1,0),pV.writeBits(1,0),pV.writeBits(1,0),pV.writeBits(5,0),XV},cP=["avc","hevc","vp9","av1","vp8","prores"],bP=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],kP=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],LP=[...kP,...bP],TP=["webvtt"],wP=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],nP=["ap4x","ap4h","apch","apcn","apcs","apco"],eP=["dtsc","dtsh","dtsl","dtse"],sP=VV=>{const XV=VV.split("."),PV=Number(XV[1]),tV=XV[2],pV=(PV<<5)+Number(tV.slice(0,-1)),fV="H"===tV.slice(-1)?1:0,IV=Number(XV[3]);return[129,pV,(fV<<7)+((8===IV?0:1)<<6)+((12===IV?1:0)<<5)+((XV[4]?Number(XV[4]):0)<<4)+((XV[5]?Number(XV[5][0]):1)<<3)+((XV[5]?Number(XV[5][1]):1)<<2)+(XV[5]?Number(XV[5][2]):0),0]},YP=/^pcm-([usf])(\\d+)(be)?$/,UP=VV=>{if(aV(bP.includes(VV)),"ulaw"===VV)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===VV)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const XV=YP.exec(VV);let PV;aV(XV),PV="u"===XV[1]?"unsigned":"s"===XV[1]?"signed":"float";return{dataType:PV,sampleSize:Number(XV[2])/8,littleEndian:"be"!==XV[3],silentValue:"pcm-u8"===VV?128:0}},CP=VV=>VV.startsWith("avc1")||VV.startsWith("avc3")?"avc":VV.startsWith("hev1")||VV.startsWith("hvc1")?"hevc":"vp8"===VV?"vp8":VV.startsWith("vp09")?"vp9":VV.startsWith("av01")?"av1":nP.includes(VV)?"prores":"mp3"===VV||"mp4a.69"===VV||"mp4a.6B"===VV||"mp4a.6b"===VV||"mp4a.40.34"===VV?"mp3":VV.startsWith("mp4a.40.")||"mp4a.67"===VV?"aac":"opus"===VV||"Opus"===VV?"opus":"vorbis"===VV?"vorbis":"flac"===VV?"flac":"ac-3"===VV||"ac3"===VV?"ac3":"ec-3"===VV||"eac3"===VV?"eac3":eP.includes(VV)?"dts":"ulaw"===VV?"ulaw":"alaw"===VV?"alaw":YP.test(VV)?VV:"webvtt"===VV?"webvtt":null,lP=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...nP],EP=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,OP=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,FP=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,KP=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,rP=(VV,XV)=>{if(!VV)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof VV)throw new TypeError("Video chunk metadata must be an object.");if(!VV.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof VV.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof VV.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!lP.some((XV=>VV.decoderConfig.codec.startsWith(XV))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(VV.decoderConfig.codedWidth)||VV.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(VV.decoderConfig.codedHeight)||VV.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==VV.decoderConfig.displayAspectWidth&&(!Number.isInteger(VV.decoderConfig.displayAspectWidth)||VV.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==VV.decoderConfig.displayAspectHeight&&(!Number.isInteger(VV.decoderConfig.displayAspectHeight)||VV.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==VV.decoderConfig.displayAspectWidth!==(void 0!==VV.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==VV.decoderConfig.description&&!xV(VV.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==VV.decoderConfig.colorSpace){const{colorSpace:XV}=VV.decoderConfig;if("object"!==typeof XV)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const PV=Object.keys(RV);if(null!=XV.primaries&&!PV.includes(XV.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${PV.join(", ")}.`);const tV=Object.keys(MV);if(null!=XV.transfer&&!tV.includes(XV.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${tV.join(", ")}.`);const pV=Object.keys(AV);if(null!=XV.matrix&&!pV.includes(XV.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${pV.join(", ")}.`);if(null!=XV.fullRange&&"boolean"!==typeof XV.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(VV.decoderConfig.codec.startsWith("avc1")||VV.decoderConfig.codec.startsWith("avc3")){if(!EP.test(VV.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(VV.decoderConfig.codec.startsWith("hev1")||VV.decoderConfig.codec.startsWith("hvc1")){if(!OP.test(VV.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(VV.decoderConfig.codec.startsWith("vp8")){if("vp8"!==VV.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(VV.decoderConfig.codec.startsWith("vp09")){if(!FP.test(VV.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(VV.decoderConfig.codec.startsWith("av01")){if(!KP.test(VV.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(nP.some((XV=>VV.decoderConfig.codec.startsWith(XV)))&&!nP.some((XV=>VV.decoderConfig.codec===XV)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${nP.join(", ")}.`);if(null!==XV&&CP(VV.decoderConfig.codec)!==XV)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${VV.decoderConfig.codec}\' does not fit to the track codec \'${XV}\'.`)},WP=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],dP=(VV,XV)=>{if(!VV)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof VV)throw new TypeError("Audio chunk metadata must be an object.");if(!VV.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof VV.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof VV.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!WP.some((XV=>VV.decoderConfig.codec.startsWith(XV))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(VV.decoderConfig.sampleRate)||VV.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(VV.decoderConfig.numberOfChannels)||VV.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==VV.decoderConfig.description&&!xV(VV.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(VV.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==VV.decoderConfig.codec&&"mp4a.6B"!==VV.decoderConfig.codec&&"mp4a.6b"!==VV.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(VV.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(VV.decoderConfig.codec.startsWith("mp3")||VV.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==VV.decoderConfig.codec&&"mp4a.69"!==VV.decoderConfig.codec&&"mp4a.6B"!==VV.decoderConfig.codec&&"mp4a.6b"!==VV.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(VV.decoderConfig.codec.startsWith("opus")){if("opus"!==VV.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(VV.decoderConfig.description&&VV.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(VV.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==VV.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!VV.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(VV.decoderConfig.codec.startsWith("flac")){if("flac"!==VV.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const XV=42;if(!VV.decoderConfig.description||VV.decoderConfig.description.byteLength<XV)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(VV.decoderConfig.codec.startsWith("ac-3")||VV.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==VV.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(VV.decoderConfig.codec.startsWith("ec-3")||VV.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==VV.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(VV.decoderConfig.codec.startsWith("dts")){if(!eP.includes(VV.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${eP.join(", ")}.`)}else if((VV.decoderConfig.codec.startsWith("pcm")||VV.decoderConfig.codec.startsWith("ulaw")||VV.decoderConfig.codec.startsWith("alaw"))&&!bP.includes(VV.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${bP.join(", ")}).`);if(null!==XV&&CP(VV.decoderConfig.codec)!==XV)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${VV.decoderConfig.codec}\' does not fit to the track codec \'${XV}\'.`)},aP=VV=>{if(!VV)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof VV)throw new TypeError("Subtitle metadata must be an object.");if(!VV.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof VV.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof VV.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var iP;!function(VV){VV[VV.FrameCount=1]="FrameCount",VV[VV.FileSize=2]="FileSize",VV[VV.Toc=4]="Toc"}(iP||(iP={}));class zP{constructor(VV,XV,PV,tV,pV){this.bytes=VV,this.view=XV,this.offset=PV,this.start=tV,this.end=pV,this.bufferPos=tV-PV}static tempFromBytes(VV){return new zP(VV,GV(VV),0,0,VV.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(VV){this.bufferPos=VV-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(VV){this.bufferPos+=VV}slice(VV){let XV=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-VV;if(VV<this.start||VV+XV>this.end)throw new RangeError("Slicing outside of original slice.");return new zP(this.bytes,this.view,this.offset,VV,VV+XV)}}const uP=(VV,XV)=>{if(VV.filePos<VV.start||VV.filePos+XV>VV.end)throw new RangeError(`Tried reading [${VV.filePos}, ${VV.filePos+XV}), but slice is [${VV.start}, ${VV.end}). This is likely an internal error, please report it alongside the file that caused it.`)},vP=(VV,XV)=>{uP(VV,XV);const PV=VV.bytes.subarray(VV.bufferPos,VV.bufferPos+XV);return VV.bufferPos+=XV,PV};var DP,BP;!function(VV){VV[VV.Unsynchronisation=128]="Unsynchronisation",VV[VV.ExtendedHeader=64]="ExtendedHeader",VV[VV.ExperimentalIndicator=32]="ExperimentalIndicator",VV[VV.Footer=16]="Footer"}(DP||(DP={})),function(VV){VV[VV.ISO_8859_1=0]="ISO_8859_1",VV[VV.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",VV[VV.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",VV[VV.UTF_8=3]="UTF_8"}(BP||(BP={}));class QP{constructor(VV){this.mutex=new HV,this.trackTimestampInfo=new WeakMap,this.output=VV}onTrackClose(VV){}validateTimestamp(VV,XV,PV){let tV=this.trackTimestampInfo.get(VV);if(tV){if(PV&&(tV.maxTimestampBeforeLastKeyPacket=tV.maxTimestamp),null!==tV.maxTimestampBeforeLastKeyPacket&&XV<tV.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${XV}s, but largest timestamp is ${tV.maxTimestampBeforeLastKeyPacket}s.`);tV.maxTimestamp=Math.max(tV.maxTimestamp,XV)}else{if(!PV)throw new Error("First packet must be a key packet.");tV={maxTimestamp:XV,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(VV,tV)}}}const oP=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const hP=VV=>{const XV=Math.floor(VV/36e5),PV=Math.floor(VV%36e5/6e4),tV=Math.floor(VV%6e4/1e3),pV=VV%1e3;return XV.toString().padStart(2,"0")+":"+PV.toString().padStart(2,"0")+":"+tV.toString().padStart(2,"0")+"."+pV.toString().padStart(3,"0")};class qP{constructor(VV){this.writer=VV,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(VV){this.helperView.setUint32(0,VV,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(VV){this.helperView.setUint32(0,Math.floor(VV/2**32),!1),this.helperView.setUint32(4,VV,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(VV){for(let XV=0;XV<VV.length;XV++)this.helperView.setUint8(XV%8,VV.charCodeAt(XV)),XV%8===7&&this.writer.write(this.helper);VV.length%8!==0&&this.writer.write(this.helper.subarray(0,VV.length%8))}writeBox(VV){if(this.offsets.set(VV,this.writer.getPos()),VV.contents&&!VV.children)this.writeBoxHeader(VV,VV.size??VV.contents.byteLength+8),this.writer.write(VV.contents);else{const XV=this.writer.getPos();if(this.writeBoxHeader(VV,0),VV.contents&&this.writer.write(VV.contents),VV.children)for(const pV of VV.children)pV&&this.writeBox(pV);const PV=this.writer.getPos(),tV=VV.size??PV-XV;this.writer.seek(XV),this.writeBoxHeader(VV,tV),this.writer.seek(PV)}}writeBoxHeader(VV,XV){this.writeU32(VV.largeSize?1:XV),this.writeAscii(VV.type),VV.largeSize&&this.writeU64(XV)}measureBoxHeader(VV){return 8+(VV.largeSize?8:0)}patchBox(VV){const XV=this.offsets.get(VV);aV(void 0!==XV);const PV=this.writer.getPos();this.writer.seek(XV),this.writeBox(VV),this.writer.seek(PV)}measureBox(VV){if(VV.contents&&!VV.children){return this.measureBoxHeader(VV)+VV.contents.byteLength}{let XV=this.measureBoxHeader(VV);if(VV.contents&&(XV+=VV.contents.byteLength),VV.children)for(const PV of VV.children)PV&&(XV+=this.measureBox(PV));return XV}}}const GP=new Uint8Array(8),JP=new DataView(GP.buffer),NP=VV=>[(VV%256+256)%256],RP=VV=>(JP.setUint16(0,VV,!1),[GP[0],GP[1]]),MP=VV=>(JP.setInt16(0,VV,!1),[GP[0],GP[1]]),AP=VV=>(JP.setUint32(0,VV,!1),[GP[1],GP[2],GP[3]]),yP=VV=>(JP.setUint32(0,VV,!1),[GP[0],GP[1],GP[2],GP[3]]),xP=VV=>(JP.setInt32(0,VV,!1),[GP[0],GP[1],GP[2],GP[3]]),HP=VV=>(JP.setUint32(0,Math.floor(VV/2**32),!1),JP.setUint32(4,VV,!1),[GP[0],GP[1],GP[2],GP[3],GP[4],GP[5],GP[6],GP[7]]),mP=VV=>(JP.setInt32(0,Math.floor(VV/2**32),!1),JP.setUint32(4,VV,!1),[GP[0],GP[1],GP[2],GP[3],GP[4],GP[5],GP[6],GP[7]]),Vt=VV=>(JP.setInt16(0,256*VV,!1),[GP[0],GP[1]]),Xt=VV=>(JP.setInt32(0,65536*VV,!1),[GP[0],GP[1],GP[2],GP[3]]),Pt=VV=>(JP.setInt32(0,2**30*VV,!1),[GP[0],GP[1],GP[2],GP[3]]),tt=(VV,XV)=>{const PV=[];let tV=VV;do{let VV=127&tV;tV>>=7,PV.length>0&&(VV|=128),PV.push(VV),void 0!==XV&&XV--}while(tV>0||XV);return PV.reverse()},pt=function(VV){let XV=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const PV=Array(VV.length).fill(null).map(((XV,PV)=>VV.charCodeAt(PV)));return XV&&PV.push(0),PV},ft=VV=>[Xt(VV[0]),Xt(VV[1]),Pt(VV[2]),Xt(VV[3]),Xt(VV[4]),Pt(VV[5]),Xt(VV[6]),Xt(VV[7]),Pt(VV[8])],It=(VV,XV,PV)=>({type:VV,contents:XV&&new Uint8Array(XV.flat(10)),children:PV}),St=(VV,XV,PV,tV,pV)=>It(VV,[NP(XV),AP(PV),tV??[]],pV),gt=()=>It("styp",[pt("iso5"),yP(0),pt("iso5"),pt("iso6"),pt("mp41"),pt("cmfc"),pt("dash")]),jt=(VV,XV)=>{const PV=Math.max(0,VV.minWrittenTimestamp);let tV=Math.max(0,VV.maxWrittenEndTimestamp-PV);return Number.isFinite(tV)||(tV=0),St("sidx",1,0,[yP(1),yP(hp),HP(Gp(PV,hp)),HP(0),RP(0),RP(1),yP(2147483647&XV),yP(Gp(tV,hp)),yP(0)])},Zt=VV=>({type:"mdat",largeSize:VV}),ct=VV=>It("moov",void 0,[bt(VV.creationTime,VV.trackDatas),...VV.trackDatas.map((XV=>kt(XV,VV.creationTime))),VV.isFragmented?Xp(VV.trackDatas):null,Tp(VV)]),bt=(VV,XV)=>{const PV=Math.max(0,...XV.map((VV=>Math.max(0,Gp(Jp(VV),hp)+Gp(VV.startTimestampOffset??0,hp))))),tV=Math.max(0,...XV.map((VV=>VV.track.id)))+1,pV=!QV(VV)||!QV(PV),fV=pV?HP:yP;return St("mvhd",+pV,0,[fV(VV),fV(VV),yP(hp),fV(PV),Xt(1),Vt(1),Array(10).fill(0),ft(zV),Array(24).fill(0),yP(tV)])},kt=(VV,XV)=>{const PV=qp(VV),tV=null!==VV.startTimestampOffset&&0!==VV.startTimestampOffset;return It("trak",void 0,[Lt(VV,XV),tV?Tt(VV):null,wt(VV,XV),void 0!==PV.name?It("udta",void 0,[It("name",[...NV.encode(PV.name)])]):null])},Lt=(VV,XV)=>{const PV=Math.max(0,Gp(Jp(VV),hp)+Gp(VV.startTimestampOffset??0,hp)),tV=!QV(XV)||!QV(PV),pV=tV?HP:yP;let fV;if("video"===VV.type&&VV.track.metadata.transformationMatrix)fV=VV.track.metadata.transformationMatrix;else if("video"===VV.type){const{rotation:XV,flip:PV}=VV.track.metadata;fV=((VV,XV,PV)=>{const[tV,pV,,fV,IV]=VV,SV=Math.abs(tV)*XV+Math.abs(fV)*PV,gV=Math.abs(pV)*XV+Math.abs(IV)*PV;return DV(DV(vV(-XV/2,-PV/2),VV),vV(SV/2,gV/2))})(DV(uV(XV??0),[PV?-1:1,0,0,0,1,0,0,0,1]),VV.info.width,VV.info.height)}else fV=zV;let IV=2;!1!==VV.track.metadata.disposition?.default&&(IV|=1);const SV="video"===VV.type?0:"audio"===VV.type?1:"subtitle"===VV.type?2:VX(VV);return St("tkhd",+tV,IV,[pV(XV),pV(XV),yP(VV.track.id),yP(0),pV(PV),Array(8).fill(0),RP(0),RP(SV),Vt("audio"===VV.type?1:0),RP(0),ft(fV),Xt("video"===VV.type?VV.info.width:0),Xt("video"===VV.type?VV.info.height:0)])},Tt=VV=>{const XV=VV.startTimestampOffset;if(aV(null!==XV),XV>0){const PV=Gp(XV,hp),tV=Gp(Jp(VV),hp),pV=!QV(PV)||!QV(tV),fV=pV?HP:yP,IV=pV?mP:xP;return It("edts",void 0,[St("elst",pV?1:0,0,[yP(2),fV(PV),IV(-1),Xt(1),fV(tV),IV(0),Xt(1)])])}{const tV=Gp(-XV,VV.timescale),pV=Math.max(0,Gp(Jp(VV),hp)+Gp(XV,hp)),fV=!((PV=tV)>=-(2**31)&&PV<2**31)||!QV(pV),IV=fV?HP:yP,SV=fV?mP:xP;return It("edts",void 0,[St("elst",fV?1:0,0,[yP(1),IV(pV),SV(tV),Xt(1)])])}var PV},wt=(VV,XV)=>It("mdia",void 0,[nt(VV,XV),Yt(!0,et[VV.type],st[VV.type]),Ut(VV)]),nt=(VV,XV)=>{const PV=Gp(Jp(VV),VV.timescale),tV=!QV(XV)||!QV(PV),pV=tV?HP:yP;return St("mdhd",+tV,0,[pV(XV),pV(XV),yP(VV.timescale),pV(PV),RP(Wp(VV.track.metadata.languageCode??PX)),RP(0)])},et={video:"vide",audio:"soun",subtitle:"text"},st={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Yt=function(VV,XV,PV){let tV=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return St("hdlr",0,0,[VV?pt("mhlr"):yP(0),pt(XV),pt(tV),yP(0),yP(0),pt(PV,!0)])},Ut=VV=>It("minf",void 0,[Ct[VV.type](),lt(),Ft(VV)]),Ct={video:()=>St("vmhd",0,1,[RP(0),RP(0),RP(0),RP(0)]),audio:()=>St("smhd",0,0,[RP(0),RP(0)]),subtitle:()=>St("nmhd",0,0)},lt=()=>It("dinf",void 0,[Et()]),Et=()=>St("dref",0,0,[yP(1)],[Ot()]),Ot=()=>St("url ",0,1),Ft=VV=>{const XV=VV.compositionTimeOffsetTable.length>1||VV.compositionTimeOffsetTable.some((VV=>0!==VV.sampleCompositionTimeOffset));return It("stbl",void 0,[Kt(VV),Mt(VV),XV?mt(VV):null,XV?Vp(VV):null,yt(VV),xt(VV),Ht(VV),At(VV)])},Kt=VV=>{let XV;if("video"===VV.type)XV=rt(lp(VV.track.source._codec,VV.info.decoderConfig.codec),VV);else if("audio"===VV.type){const PV=Op(VV.track.source._codec,VV.info.decoderConfig.codec,VV.muxer.isQuickTime);aV(PV),XV=ut(PV,VV)}else"subtitle"===VV.type&&(XV=Rt(Kp[VV.track.source._codec],VV));return aV(XV),St("stsd",0,0,[yP(1)],[XV])},rt=(VV,XV)=>It(VV,[Array(6).fill(0),RP(1),RP(0),RP(0),Array(12).fill(0),RP(XV.info.width),RP(XV.info.height),yP(4718592),yP(4718592),yP(0),RP(1),NP(18),pt(KX),Array(13).fill(0),RP(XV.info.hasAlphaChannel?32:24),MP(65535)],[Ep[XV.track.source._codec]?.(XV)??null,dt(XV),yV(XV.info.decoderConfig.colorSpace)?null:it(XV),Wt(XV)]),Wt=VV=>0===VV.avgBitrate&&0===VV.maxBitrate?null:It("btrt",[yP(0),yP(VV.maxBitrate),yP(VV.avgBitrate)]),dt=VV=>VV.info.pixelAspectRatio.num===VV.info.pixelAspectRatio.den?null:It("pasp",[yP(VV.info.pixelAspectRatio.num),yP(VV.info.pixelAspectRatio.den)]),it=VV=>{const XV=VV.info.decoderConfig.colorSpace;return It("colr",[pt(VV.muxer.isQuickTime?"nclc":"nclx"),RP(null!=XV?.primaries?RV[XV.primaries]:2),RP(null!=XV?.transfer?MV[XV.transfer]:2),RP(null!=XV?.matrix?AV[XV.matrix]:2),VV.muxer.isQuickTime?[]:NP((XV?.fullRange?1:0)<<7)])},zt=VV=>{if(!VV.info.decoderConfig)return null;const XV=VV.info.decoderConfig,PV=XV.codec.split("."),tV=Number(PV[1]),pV=Number(PV[2]),fV=(Number(PV[3])<<4)+((PV[4]?Number(PV[4]):1)<<1)+(PV[8]?Number(PV[8]):Number(XV.colorSpace?.fullRange??0)),IV=PV[5]?Number(PV[5]):XV.colorSpace?.primaries?RV[XV.colorSpace.primaries]:1,SV=PV[6]?Number(PV[6]):XV.colorSpace?.transfer?MV[XV.colorSpace.transfer]:1,gV=PV[7]?Number(PV[7]):XV.colorSpace?.matrix?AV[XV.colorSpace.matrix]:1;return St("vpcC",1,0,[NP(tV),NP(pV),NP(fV),NP(IV),NP(SV),NP(gV),RP(0)])},ut=(VV,XV)=>{let PV,tV=0,pV=16;const fV=bP.includes(XV.track.source._codec);if(fV){const VV=XV.track.source._codec,{sampleSize:PV}=UP(VV);pV=8*PV,pV>16&&(tV=1)}if(XV.muxer.isQuickTime&&(tV=1),0===tV)PV=[Array(6).fill(0),RP(1),RP(tV),RP(0),yP(0),RP(XV.info.numberOfChannels),RP(pV),RP(0),RP(0),RP(XV.info.sampleRate<65536?XV.info.sampleRate:0),RP(0)];else{const VV=fV?0:-2;PV=[Array(6).fill(0),RP(1),RP(tV),RP(0),yP(0),RP(XV.info.numberOfChannels),RP(Math.min(pV,16)),MP(VV),RP(0),RP(XV.info.sampleRate<65536?XV.info.sampleRate:0),RP(0),fV?[yP(1),yP(pV/8),yP(XV.info.numberOfChannels*pV/8)]:[yP(0),yP(0),yP(0)],yP(2)]}return It(VV,PV,[Fp(XV.track.source._codec,XV.muxer.isQuickTime)?.(XV)??null,Wt(XV)])},vt=VV=>{let XV;switch(VV.track.source._codec){case"aac":XV=64;break;case"mp3":XV=107;break;case"vorbis":XV=221;break;default:throw new Error(`Unhandled audio codec: ${VV.track.source._codec}`)}let PV=[...NP(XV),...NP(21),...AP(0),...yP(VV.maxBitrate),...yP(VV.avgBitrate)];if(VV.info.decoderConfig.description){const XV=qV(VV.info.decoderConfig.description);PV=[...PV,...NP(5),...tt(XV.byteLength),...XV]}return PV=[...RP(1),...NP(0),...NP(4),...tt(PV.length),...PV,...NP(6),...NP(1),...NP(2)],PV=[...NP(3),...tt(PV.length),...PV],St("esds",0,0,PV)},Dt=VV=>It("wave",void 0,[Bt(VV),Qt(VV),It("\\0\\0\\0\\0")]),Bt=VV=>It("frma",[pt(Op(VV.track.source._codec,VV.info.decoderConfig.codec,VV.muxer.isQuickTime))]),Qt=VV=>{const{littleEndian:XV}=UP(VV.track.source._codec);return It("enda",[RP(+XV)])},ot=VV=>{let XV=VV.info.numberOfChannels,PV=3840,tV=VV.info.sampleRate,pV=0,fV=0,IV=new Uint8Array(0);const SV=VV.info.decoderConfig?.description;if(SV){aV(SV.byteLength>=18);const VV=qV(SV),gV=yX(VV);XV=gV.outputChannelCount,PV=gV.preSkip,tV=gV.inputSampleRate,pV=gV.outputGain,fV=gV.channelMappingFamily,gV.channelMappingTable&&(IV=gV.channelMappingTable)}return It("dOps",[NP(0),NP(XV),RP(PV),yP(tV),MP(pV),NP(fV),...IV])},ht=VV=>{const XV=VV.info.decoderConfig?.description;aV(XV);const PV=qV(XV);return St("dfLa",0,0,[...PV.subarray(4)])},qt=VV=>{const{littleEndian:XV,sampleSize:PV}=UP(VV.track.source._codec);return St("pcmC",0,0,[NP(+XV),NP(8*PV)])},Gt=VV=>{aV(VV.info.primingPacket);const XV=(VV=>{if(VV.length<7)return null;if(11!==VV[0]||119!==VV[1])return null;const XV=new wX(VV);XV.skipBits(16),XV.skipBits(16);const PV=XV.readBits(2);if(3===PV)return null;const tV=XV.readBits(6),pV=XV.readBits(5);if(pV>8)return null;const fV=XV.readBits(3),IV=XV.readBits(3);return 0!==(1&IV)&&1!==IV&&XV.skipBits(2),0!==(4&IV)&&XV.skipBits(2),2===IV&&XV.skipBits(2),{fscod:PV,bsid:pV,bsmod:fV,acmod:IV,lfeon:XV.readBits(1),bitRateCode:Math.floor(tV/2)}})(VV.info.primingPacket.data);if(!XV)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const PV=new Uint8Array(3),tV=new wX(PV);return tV.writeBits(2,XV.fscod),tV.writeBits(5,XV.bsid),tV.writeBits(3,XV.bsmod),tV.writeBits(3,XV.acmod),tV.writeBits(1,XV.lfeon),tV.writeBits(5,XV.bitRateCode),tV.writeBits(5,0),It("dac3",[...PV])},Jt=VV=>{aV(VV.info.primingPacket);const XV=(VV=>{if(VV.length<6)return null;if(11!==VV[0]||119!==VV[1])return null;const XV=new wX(VV);XV.skipBits(16);const PV=XV.readBits(2);if(XV.skipBits(3),0!==PV&&2!==PV)return null;const tV=XV.readBits(11),pV=XV.readBits(2);let fV,IV=0;3===pV?(IV=XV.readBits(2),fV=3):fV=XV.readBits(2);const SV=XV.readBits(3),gV=XV.readBits(1),jV=XV.readBits(5);if(jV<11||jV>16)return null;const ZV=HX[fV];let cV;return cV=pV<3?OX[pV]/1e3:FX[IV]/1e3,{dataRate:Math.round((tV+1)*cV/(16*ZV)),substreams:[{fscod:pV,fscod2:IV,bsid:jV,bsmod:0,acmod:SV,lfeon:gV,numDepSub:0,chanLoc:0}]}})(VV.info.primingPacket.data);if(!XV)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let PV=16;for(const IV of XV.substreams)PV+=23,IV.numDepSub>0?PV+=9:PV+=1;const tV=Math.ceil(PV/8),pV=new Uint8Array(tV),fV=new wX(pV);fV.writeBits(13,XV.dataRate),fV.writeBits(3,XV.substreams.length-1);for(const IV of XV.substreams)fV.writeBits(2,IV.fscod),fV.writeBits(5,IV.bsid),fV.writeBits(1,0),fV.writeBits(1,0),fV.writeBits(3,IV.bsmod),fV.writeBits(3,IV.acmod),fV.writeBits(1,IV.lfeon),fV.writeBits(3,0),fV.writeBits(4,IV.numDepSub),IV.numDepSub>0?fV.writeBits(9,IV.chanLoc):fV.writeBits(1,0);return It("dec3",[...pV])},Nt=VV=>{aV(VV.info.primingPacket);const XV=SP(VV.info.primingPacket.data);if(!XV)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return It("ddts",[...ZP(XV)])},Rt=(VV,XV)=>It(VV,[Array(6).fill(0),RP(1)],[rp[XV.track.source._codec](XV),Wt(XV)]),Mt=VV=>St("stts",0,0,[yP(VV.timeToSampleTable.length),VV.timeToSampleTable.map((VV=>[yP(VV.sampleCount),yP(VV.sampleDelta)]))]),At=VV=>{if(VV.samples.every((VV=>"key"===VV.type)))return null;const XV=[...VV.samples.entries()].filter((VV=>{let[,XV]=VV;return"key"===XV.type}));return St("stss",0,0,[yP(XV.length),XV.map((VV=>{let[XV]=VV;return yP(XV+1)}))])},yt=VV=>St("stsc",0,0,[yP(VV.compactlyCodedChunkTable.length),VV.compactlyCodedChunkTable.map((VV=>[yP(VV.firstChunk),yP(VV.samplesPerChunk),yP(1)]))]),xt=VV=>{if("audio"===VV.type&&VV.info.requiresPcmTransformation){const{sampleSize:XV}=UP(VV.track.source._codec);return St("stsz",0,0,[yP(XV*VV.info.numberOfChannels),yP(VV.samples.reduce(((XV,PV)=>XV+Gp(PV.duration,VV.timescale)),0))])}return St("stsz",0,0,[yP(0),yP(VV.samples.length),VV.samples.map((VV=>yP(VV.size)))])},Ht=VV=>VV.finalizedChunks.length>0&&BV(VV.finalizedChunks).offset>=2**32?St("co64",0,0,[yP(VV.finalizedChunks.length),VV.finalizedChunks.map((VV=>HP(VV.offset)))]):St("stco",0,0,[yP(VV.finalizedChunks.length),VV.finalizedChunks.map((VV=>yP(VV.offset)))]),mt=VV=>St("ctts",1,0,[yP(VV.compositionTimeOffsetTable.length),VV.compositionTimeOffsetTable.map((VV=>[yP(VV.sampleCount),xP(VV.sampleCompositionTimeOffset)]))]),Vp=VV=>{let XV=1/0,PV=-1/0,tV=1/0,pV=-1/0;aV(VV.compositionTimeOffsetTable.length>0),aV(VV.samples.length>0);for(let IV=0;IV<VV.compositionTimeOffsetTable.length;IV++){const tV=VV.compositionTimeOffsetTable[IV];XV=Math.min(XV,tV.sampleCompositionTimeOffset),PV=Math.max(PV,tV.sampleCompositionTimeOffset)}for(let IV=0;IV<VV.samples.length;IV++){const XV=VV.samples[IV];tV=Math.min(tV,Gp(XV.timestamp,VV.timescale)),pV=Math.max(pV,Gp(XV.timestamp+XV.duration,VV.timescale))}const fV=Math.max(-XV,0);return pV>=2**31?null:St("cslg",0,0,[xP(fV),xP(XV),xP(PV),xP(tV),xP(pV)])},Xp=VV=>It("mvex",void 0,VV.map(Pp)),Pp=VV=>St("trex",0,0,[yP(VV.track.id),yP(1),yP(0),yP(0),yP(0)]),tp=(VV,XV)=>It("moof",void 0,[pp(VV),...XV.map(Ip)]),pp=VV=>St("mfhd",0,0,[yP(VV)]),fp=VV=>{let XV=0,PV=0;const tV="delta"===VV.type;return PV|=+tV,XV|=tV?1:2,XV<<24|PV<<16},Ip=VV=>It("traf",void 0,[Sp(VV),gp(VV),jp(VV)]),Sp=VV=>{aV(VV.currentChunk);let XV=0;XV|=8,XV|=16,XV|=32,XV|=131072;const PV=VV.currentChunk.samples[1]??VV.currentChunk.samples[0],tV={duration:PV.timescaleUnitsToNextSample,size:PV.size,flags:fp(PV)};return St("tfhd",0,131128,[yP(VV.track.id),yP(tV.duration),yP(tV.size),yP(tV.flags)])},gp=VV=>(aV(VV.currentChunk),St("tfdt",1,0,[HP(Gp(VV.currentChunk.startTimestamp,VV.timescale))])),jp=VV=>{aV(VV.currentChunk);const XV=VV.currentChunk.samples.map((VV=>VV.timescaleUnitsToNextSample)),PV=VV.currentChunk.samples.map((VV=>VV.size)),tV=VV.currentChunk.samples.map(fp),pV=VV.currentChunk.samples.map((XV=>Gp(XV.timestamp-XV.decodeTimestamp,VV.timescale))),fV=new Set(XV),IV=new Set(PV),SV=new Set(tV),gV=new Set(pV),jV=2===SV.size&&tV[0]!==tV[1],ZV=fV.size>1,cV=IV.size>1,bV=!jV&&SV.size>1,kV=gV.size>1||[...gV].some((VV=>0!==VV));let LV=0;return LV|=1,LV|=4*+jV,LV|=256*+ZV,LV|=512*+cV,LV|=1024*+bV,LV|=2048*+kV,St("trun",1,LV,[yP(VV.currentChunk.samples.length),yP(VV.currentChunk.offset-VV.currentChunk.moofOffset||0),jV?yP(tV[0]):[],VV.currentChunk.samples.map(((VV,fV)=>[ZV?yP(XV[fV]):[],cV?yP(PV[fV]):[],bV?yP(tV[fV]):[],kV?xP(pV[fV]):[]]))])},Zp=VV=>St("tfra",1,0,[yP(VV.track.id),yP(63),yP(VV.finalizedChunks.length),VV.finalizedChunks.map((XV=>[HP(Gp(XV.samples[0].timestamp,VV.timescale)),HP(XV.moofOffset),yP(XV.trafIndex+1),yP(1),yP(1)]))]),cp=()=>St("mfro",0,0,[yP(0)]),bp=()=>It("vtte"),kp=(VV,XV,PV,tV,pV)=>It("vttc",void 0,[null!==pV?It("vsid",[xP(pV)]):null,null!==PV?It("iden",[...NV.encode(PV)]):null,null!==XV?It("ctim",[...NV.encode(hP(XV))]):null,null!==tV?It("sttg",[...NV.encode(tV)]):null,It("payl",[...NV.encode(VV)])]),Lp=VV=>It("vtta",[...NV.encode(VV)]),Tp=VV=>{const XV=[],PV=VV.format._options.metadataFormat??"auto",tV=VV.output._metadataTags;if("mdir"===PV||"auto"===PV&&!VV.isQuickTime){const VV=Yp(tV);VV&&XV.push(VV)}else if("mdta"===PV){const VV=Up(tV);VV&&XV.push(VV)}else("udta"===PV||"auto"===PV&&VV.isQuickTime)&&wp(XV,VV.output._metadataTags);return 0===XV.length?null:It("udta",void 0,XV)},wp=(VV,XV)=>{for(const{key:PV,value:tV}of gX(XV))switch(PV){case"title":VV.push(np("\\xa9nam",tV));break;case"description":VV.push(np("\\xa9des",tV));break;case"artist":VV.push(np("\\xa9ART",tV));break;case"album":VV.push(np("\\xa9alb",tV));break;case"albumArtist":VV.push(np("albr",tV));break;case"genre":VV.push(np("\\xa9gen",tV));break;case"date":VV.push(np("\\xa9day",tV.toISOString().slice(0,10)));break;case"comment":VV.push(np("\\xa9cmt",tV));break;case"lyrics":VV.push(np("\\xa9lyr",tV));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:VX(PV)}if(XV.raw)for(const PV in XV.raw){const tV=XV.raw[PV];null==tV||4!==PV.length||VV.some((VV=>VV.type===PV))||("string"===typeof tV?VV.push(np(PV,tV)):tV instanceof Uint8Array&&VV.push(It(PV,Array.from(tV))))}},np=(VV,XV)=>{const PV=NV.encode(XV);return It(VV,[RP(PV.length),RP(Wp("und")),Array.from(PV)])},ep={"image/jpeg":13,"image/png":14,"image/bmp":27},sp=(VV,XV)=>{const PV=[];for(const{key:tV,value:pV}of gX(VV))switch(tV){case"title":PV.push({key:XV?"title":"\\xa9nam",value:Cp(pV)});break;case"description":PV.push({key:XV?"description":"\\xa9des",value:Cp(pV)});break;case"artist":PV.push({key:XV?"artist":"\\xa9ART",value:Cp(pV)});break;case"album":PV.push({key:XV?"album":"\\xa9alb",value:Cp(pV)});break;case"albumArtist":PV.push({key:XV?"album_artist":"aART",value:Cp(pV)});break;case"comment":PV.push({key:XV?"comment":"\\xa9cmt",value:Cp(pV)});break;case"genre":PV.push({key:XV?"genre":"\\xa9gen",value:Cp(pV)});break;case"beatsPerMinute":XV||PV.push({key:"tmpo",value:It("data",[yP(21),yP(0),RP(pV)])});break;case"lyrics":PV.push({key:XV?"lyrics":"\\xa9lyr",value:Cp(pV)});break;case"date":PV.push({key:XV?"date":"\\xa9day",value:Cp(pV.toISOString().slice(0,10))});break;case"images":for(const VV of pV)"coverFront"===VV.kind&&PV.push({key:"covr",value:It("data",[yP(ep[VV.mimeType]??0),yP(0),Array.from(VV.data)])});break;case"trackNumber":if(XV){const XV=void 0!==VV.tracksTotal?`${pV}/${VV.tracksTotal}`:pV.toString();PV.push({key:"track",value:Cp(XV)})}else PV.push({key:"trkn",value:It("data",[yP(0),yP(0),RP(0),RP(pV),RP(VV.tracksTotal??0),RP(0)])});break;case"discNumber":XV||PV.push({key:"disc",value:It("data",[yP(0),yP(0),RP(0),RP(pV),RP(VV.discsTotal??0),RP(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:VX(tV)}if(VV.raw)for(const tV in VV.raw){const pV=VV.raw[tV];null==pV||!XV&&4!==tV.length||PV.some((VV=>VV.key===tV))||("string"===typeof pV?PV.push({key:tV,value:Cp(pV)}):pV instanceof Uint8Array?PV.push({key:tV,value:It("data",[yP(0),yP(0),Array.from(pV)])}):pV instanceof LX&&PV.push({key:tV,value:It("data",[yP(ep[pV.mimeType]??0),yP(0),Array.from(pV.data)])}))}return PV},Yp=VV=>{const XV=sp(VV,!1);return 0===XV.length?null:St("meta",0,0,void 0,[Yt(!1,"mdir","","appl"),It("ilst",void 0,XV.map((VV=>It(VV.key,void 0,[VV.value]))))])},Up=VV=>{const XV=sp(VV,!0);return 0===XV.length?null:It("meta",void 0,[Yt(!1,"mdta",""),St("keys",0,0,[yP(XV.length)],XV.map((VV=>It("mdta",[...NV.encode(VV.key)])))),It("ilst",void 0,XV.map(((VV,XV)=>{const PV=String.fromCharCode(...yP(XV+1));return It(PV,void 0,[VV.value])})))])},Cp=VV=>It("data",[yP(1),yP(0),...NV.encode(VV)]),lp=(VV,XV)=>{switch(VV){case"avc":return XV.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return XV}},Ep={avc:VV=>VV.info.decoderConfig&&It("avcC",[...qV(VV.info.decoderConfig.description)]),hevc:VV=>VV.info.decoderConfig&&It("hvcC",[...qV(VV.info.decoderConfig.description)]),vp8:zt,vp9:zt,av1:VV=>It("av1C",sP(VV.info.decoderConfig.codec)),prores:null},Op=(VV,XV,PV)=>{switch(VV){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return XV}if(PV)switch(VV){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(VV){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Fp=(VV,XV)=>{switch(VV){case"aac":case"mp3":case"vorbis":return vt;case"opus":return ot;case"flac":return ht;case"ac3":return Gt;case"eac3":return Jt;case"dts":return Nt}if(XV)switch(VV){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Dt}else switch(VV){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return qt}return null},Kp={webvtt:"wvtt"},rp={webvtt:VV=>It("vttC",[...NV.encode(VV.info.config.description)])},Wp=VV=>{aV(3===VV.length);let XV=0;for(let PV=0;PV<3;PV++)XV<<=5,XV+=VV.charCodeAt(PV)-96;return XV};class dp{constructor(VV,XV){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,VV._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=VV,VV._setMonotonicity(XV),VV._writerAcquired=!0}start(){aV(!this.started),this.target._start(),this.started=!0}write(VV){aV(this.started&&!this.finalized),this.maybeTrackWrites(VV),this.target._write(VV,this.pos),this.pos+=VV.byteLength}seek(VV){this.pos=VV}getPos(){return this.pos}async flush(){return aV(this.started&&!this.finalized),this.target._flush()}async finalize(){aV(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(VV){if(!this.trackedWrites)return;let XV=this.getPos();if(XV<this.trackedStart){if(XV+VV.byteLength<=this.trackedStart)return;VV=VV.subarray(this.trackedStart-XV),XV=0}const PV=XV+VV.byteLength-this.trackedStart;let tV=this.trackedWrites.byteLength;for(;tV<PV;)tV*=2;if(tV!==this.trackedWrites.byteLength){const VV=new Uint8Array(tV);VV.set(this.trackedWrites,0),this.trackedWrites=VV}this.trackedWrites.set(VV,XV-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,XV+VV.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const VV={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,VV}}PV(10);class ap extends bX{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(VV){!1!==this._monotonicity&&(this._monotonicity=VV)}_dispatchWrite(VV,XV){this.onwrite?.(VV,XV),this._emit("write",{start:VV,end:XV})}slice(VV){if(!Number.isInteger(VV)||VV<0)throw new TypeError("offset must be a non-negative integer.");return new Bp(this,VV)}}const ip=65536,zp=2**32;class vp extends ap{constructor(){let VV=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!VV||"object"!==typeof VV)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==VV.onFinalize&&"function"!==typeof VV.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=VV,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(ip,{maxByteLength:zp})}catch{this._buffer=new ArrayBuffer(ip),this._supportsResize=!1}else this._buffer=new ArrayBuffer(ip);this._bytes=new Uint8Array(this._buffer)}_ensureSize(VV){let XV=this._buffer.byteLength;for(;XV<VV;)XV*=2;if(XV!==this._buffer.byteLength){if(XV>zp)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(XV);else{const VV=new ArrayBuffer(XV),PV=new Uint8Array(VV);PV.set(this._bytes,0),this._buffer=VV,this._bytes=PV}}}_start(){}_write(VV,XV){this._ensureSize(XV+VV.byteLength),this._bytes.set(VV,XV),this._maxPos=Math.max(this._maxPos,XV+VV.byteLength),this._dispatchWrite(XV,XV+VV.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(VV,XV){return this._bytes.slice(VV,XV)}}class Dp extends ap{_start(){}_write(VV,XV){this._dispatchWrite(XV,XV+VV.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Bp extends ap{constructor(VV,XV){super(),this._baseTarget=VV,this._offset=XV}_start(){}_write(VV,XV){this._baseTarget._write(VV,this._offset+XV),this._dispatchWrite(XV,XV+VV.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(VV){super._setMonotonicity(VV),this._baseTarget._setMonotonicity(VV)}}class Qp{constructor(VV,XV){if(this.rootPath=VV,this.getTarget=XV,"string"!==typeof VV)throw new TypeError("rootPath must be a string.");if("function"!==typeof XV)throw new TypeError("getTarget must be a function.")}}const op=VV=>{const XV=VV.filePos,PV=vP(VV,9),tV=new wX(PV);if(4095!==tV.readBits(12))return null;tV.skipBits(1);if(0!==tV.readBits(2))return null;const pV=tV.readBits(1),fV=tV.readBits(2)+1,IV=tV.readBits(4);if(15===IV)return null;tV.skipBits(1);const SV=tV.readBits(3);if(0===SV)throw new Error("ADTS frames with channel configuration 0 are not supported.");tV.skipBits(1),tV.skipBits(1),tV.skipBits(1),tV.skipBits(1);const gV=tV.readBits(13);tV.skipBits(11);const jV=tV.readBits(2)+1;if(1!==jV)throw new Error("ADTS frames with more than one AAC frame are not supported.");let ZV=null;return 1===pV?VV.filePos-=2:ZV=tV.readBits(16),{objectType:fV,samplingFrequencyIndex:IV,channelConfiguration:SV,frameLength:gV,numberOfAacFrames:jV,crcCheck:ZV,startPos:XV}},hp=57600,qp=VV=>{const XV={},PV=VV.track;return void 0!==PV.metadata.name&&(XV.name=PV.metadata.name),XV},Gp=function(VV,XV){const PV=VV*XV;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(PV):PV},Jp=VV=>{if(0===VV.samples.length)return 0;let XV=1/0,PV=-1/0;for(let tV=0;tV<VV.samples.length;tV++){const pV=VV.samples[tV];pV.timestamp<XV&&(XV=pV.timestamp),pV.timestamp+pV.duration>PV&&(PV=pV.timestamp+pV.duration)}return XV===1/0?0:PV-XV};class Np extends QP{constructor(VV,XV){super(VV),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new vp,this.auxWriter=new dp(this.auxTarget,!1),this.auxBoxWriter=new qP(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=mV(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=XV,this.formatOptions={...XV._options},this.isQuickTime=XV instanceof wf,this.isCmaf=XV instanceof Tf,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(XV instanceof Tf?1/0:1),this.auxWriter.start()}async start(){const VV=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((VV=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:VV instanceof vp)),this.boxWriter=new qP(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof vp&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const VV=await this.output._getInitTarget(),XV=new dp(VV,!0);XV.start(),this.initWriter=XV,this.initBoxWriter=new qP(XV)}const XV=this.output.tracks.some((VV=>VV.isVideoTrack()&&"avc"===VV.source._codec));{const VV=this.initBoxWriter??this.boxWriter;if(aV(VV),this.formatOptions.onFtyp&&VV.writer.startTrackingWrites(),VV.writeBox((VV=>{const XV=512;return VV.isQuickTime?It("ftyp",[pt("qt  "),yP(XV),pt("qt  ")]):VV.fragmented?VV.cmaf?It("ftyp",[pt("iso5"),yP(XV),pt("iso5"),pt("iso6"),pt("mp41"),pt("cmfc"),pt("dash")]):It("ftyp",[pt("iso5"),yP(XV),pt("iso5"),pt("iso6"),pt("mp41")]):It("ftyp",[pt("isom"),yP(XV),pt("isom"),VV.holdsAvc?pt("avc1"):[],pt("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:XV,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:XV,start:PV}=VV.writer.stopTrackingWrites();this.formatOptions.onFtyp(XV,PV)}this.ftypSize=VV.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const PV of this.output.tracks)if(void 0===PV.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(aV(this.writer),aV(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Zt(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const PV of this.output.tracks)PV.isVideoTrack()&&PV.metadata.decoderConfig?this.getVideoTrackData(PV,PV.metadata.primingPacket??null,{decoderConfig:PV.metadata.decoderConfig}):PV.isAudioTrack()&&PV.metadata.decoderConfig&&this.getAudioTrackData(PV,PV.metadata.primingPacket??null,{decoderConfig:PV.metadata.decoderConfig});VV()}allTracksAreKnown(){for(const VV of this.output.tracks)if(!VV.source._closed&&!this.trackDatas.some((XV=>XV.track===VV)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const VV=this.trackDatas.map((VV=>{if("video"===VV.type)return VV.info.decoderConfig.codec;if("audio"===VV.type)return VV.info.decoderConfig.codec;return{webvtt:"wvtt"}[VV.track.source._codec]}));return(VV=>{let XV=(VV.hasVideo?"video/":VV.hasAudio?"audio/":"application/")+(VV.isQuickTime?"quicktime":"mp4");VV.codecStrings.length>0&&(XV+=`; codecs="${[...new Set(VV.codecStrings)].join(", ")}"`);return XV})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((VV=>"video"===VV.type)),hasAudio:this.trackDatas.some((VV=>"audio"===VV.type)),codecStrings:VV})}getVideoTrackData(VV,XV,PV){const tV=this.trackDatas.find((XV=>XV.track===VV));if(tV)return tV;rP(PV,VV.source._codec),aV(PV),aV(PV.decoderConfig);const pV={...PV.decoderConfig};aV(void 0!==pV.codedWidth),aV(void 0!==pV.codedHeight);let fV=!1;if("avc"!==VV.source._codec||pV.description){if("hevc"===VV.source._codec&&!pV.description){if(!XV)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const VV=oX(XV.data);if(!VV)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");pV.description=(VV=>{const XV=[];XV.push(VV.configurationVersion),XV.push((3&VV.generalProfileSpace)<<6|(1&VV.generalTierFlag)<<5|31&VV.generalProfileIdc),XV.push(VV.generalProfileCompatibilityFlags>>>24&255),XV.push(VV.generalProfileCompatibilityFlags>>>16&255),XV.push(VV.generalProfileCompatibilityFlags>>>8&255),XV.push(255&VV.generalProfileCompatibilityFlags),XV.push(...VV.generalConstraintIndicatorFlags),XV.push(255&VV.generalLevelIdc),XV.push(240|VV.minSpatialSegmentationIdc>>8&15),XV.push(255&VV.minSpatialSegmentationIdc),XV.push(252|3&VV.parallelismType),XV.push(252|3&VV.chromaFormatIdc),XV.push(248|7&VV.bitDepthLumaMinus8),XV.push(248|7&VV.bitDepthChromaMinus8),XV.push(VV.avgFrameRate>>8&255),XV.push(255&VV.avgFrameRate),XV.push((3&VV.constantFrameRate)<<6|(7&VV.numTemporalLayers)<<3|(1&VV.temporalIdNested)<<2|3&VV.lengthSizeMinusOne),XV.push(255&VV.arrays.length);for(const PV of VV.arrays){XV.push((1&PV.arrayCompleteness)<<7|63&PV.nalUnitType),XV.push(PV.nalUnits.length>>8&255),XV.push(255&PV.nalUnits.length);for(const VV of PV.nalUnits){XV.push(VV.length>>8&255),XV.push(255&VV.length);for(let PV=0;PV<VV.length;PV++)XV.push(VV[PV])}}return new Uint8Array(XV)})(VV),fV=!0}}else{if(!XV)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const VV=uX(XV.data);if(!VV)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");pV.description=(VV=>{const XV=[];XV.push(VV.configurationVersion),XV.push(VV.avcProfileIndication),XV.push(VV.profileCompatibility),XV.push(VV.avcLevelIndication),XV.push(252|3&VV.lengthSizeMinusOne),XV.push(224|31&VV.sequenceParameterSets.length);for(const PV of VV.sequenceParameterSets){const VV=PV.byteLength;XV.push(VV>>8),XV.push(255&VV);for(let tV=0;tV<VV;tV++)XV.push(PV[tV])}XV.push(VV.pictureParameterSets.length);for(const PV of VV.pictureParameterSets){const VV=PV.byteLength;XV.push(VV>>8),XV.push(255&VV);for(let tV=0;tV<VV;tV++)XV.push(PV[tV])}if((100===VV.avcProfileIndication||110===VV.avcProfileIndication||122===VV.avcProfileIndication||144===VV.avcProfileIndication)&&null!==VV.chromaFormat){aV(null!==VV.bitDepthLumaMinus8),aV(null!==VV.bitDepthChromaMinus8),aV(null!==VV.sequenceParameterSetExt),XV.push(252|3&VV.chromaFormat),XV.push(248|7&VV.bitDepthLumaMinus8),XV.push(248|7&VV.bitDepthChromaMinus8),XV.push(VV.sequenceParameterSetExt.length);for(const PV of VV.sequenceParameterSetExt){const VV=PV.byteLength;XV.push(VV>>8),XV.push(255&VV);for(let tV=0;tV<VV;tV++)XV.push(PV[tV])}}return new Uint8Array(XV)})(VV),fV=!0}const IV=((VV,XV)=>{const PV=VV<0?-1:1;let tV=0,pV=1,fV=1,IV=0,SV=VV=Math.abs(VV);for(;;){const VV=Math.floor(SV),gV=VV*fV+tV,jV=VV*IV+pV;if(jV>XV)return{num:PV*fV,den:IV};if(tV=fV,pV=IV,fV=gV,IV=jV,SV=1/(SV-VV),!isFinite(SV))break}return{num:PV*fV,den:IV}})(1/(VV.metadata.frameRate??hp),1e6).den,SV=pV.displayAspectWidth,gV=pV.displayAspectHeight,jV=void 0===SV||void 0===gV?{num:1,den:1}:ZX({num:SV*pV.codedHeight,den:gV*pV.codedWidth}),ZV="ap4h"===pV.codec||"ap4x"===pV.codec,cV={muxer:this,track:VV,type:"video",info:{width:pV.codedWidth,height:pV.codedHeight,pixelAspectRatio:jV,decoderConfig:pV,requiresAnnexBTransformation:fV,hasAlphaChannel:ZV},timescale:IV,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:VV.source._nominalBitrate??VV.metadata.averageBitrate??0,maxBitrate:VV.source._nominalBitrate??VV.metadata.bitrate??0};return this.trackDatas.push(cV),this.trackDatas.sort(((VV,XV)=>VV.track.id-XV.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),cV}getAudioTrackData(VV,XV,PV){const tV=this.trackDatas.find((XV=>XV.track===VV));if(tV)return tV;dP(PV,VV.source._codec),aV(PV),aV(PV.decoderConfig);const pV={...PV.decoderConfig};let fV=!1;if("aac"===VV.source._codec&&!pV.description){if(!XV)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const VV=op(zP.tempFromBytes(XV.data));if(!VV)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const PV=nX[VV.samplingFrequencyIndex],tV=eX[VV.channelConfiguration];if(void 0===PV||void 0===tV)throw new Error("Invalid ADTS frame header.");pV.description=sX({objectType:VV.objectType,outputSampleRate:PV,outputNumberOfChannels:tV}),fV=!0}if(!XV){if("ac3"===VV.source._codec||"eac3"===VV.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===VV.source._codec)throw new Error("DTS requires a priming packet.")}const IV={muxer:this,track:VV,type:"audio",info:{numberOfChannels:PV.decoderConfig.numberOfChannels,sampleRate:PV.decoderConfig.sampleRate,decoderConfig:pV,requiresPcmTransformation:!this.isFragmented&&bP.includes(VV.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:fV,primingPacket:XV},timescale:pV.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:VV.source._nominalBitrate??VV.metadata.averageBitrate??0,maxBitrate:VV.source._nominalBitrate??VV.metadata.bitrate??0};return this.trackDatas.push(IV),this.trackDatas.sort(((VV,XV)=>VV.track.id-XV.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),IV}getSubtitleTrackData(VV,XV){const PV=this.trackDatas.find((XV=>XV.track===VV));if(PV)return PV;aP(XV),aV(XV),aV(XV.config);const tV={muxer:this,track:VV,type:"subtitle",info:{config:XV.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:VV.source._nominalBitrate??VV.metadata.averageBitrate??0,maxBitrate:VV.source._nominalBitrate??VV.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(tV),this.trackDatas.sort(((VV,XV)=>VV.track.id-XV.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),tV}async addEncodedVideoPacket(VV,XV,PV){const tV=await this.mutex.acquire();try{const tV=this.getVideoTrackData(VV,XV,PV);let pV=XV.data;if(tV.info.requiresAnnexBTransformation){const VV=[...dX(pV)].map((VV=>pV.subarray(VV.offset,VV.offset+VV.length)));if(0===VV.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");pV=zX(VV,4)}this.validateTimestamp(tV.track,XV.timestamp,"key"===XV.type);const fV=this.createSampleForTrack(tV,pV,XV.timestamp,XV.duration,XV.type);await this.registerSample(tV,fV)}finally{tV()}}async addEncodedAudioPacket(VV,XV,PV){const tV=await this.mutex.acquire();try{const tV=this.getAudioTrackData(VV,XV,PV);let pV=XV.data;if(tV.info.requiresAdtsStripping){const VV=op(zP.tempFromBytes(pV));if(!VV)throw new Error("Expected ADTS frame, didn\'t get one.");const XV=null===VV.crcCheck?7:9;pV=pV.subarray(XV)}this.validateTimestamp(tV.track,XV.timestamp,"key"===XV.type);let fV=XV.timestamp,IV=XV.duration;if(tV.info.requiresPcmTransformation){const VV=UP(tV.info.decoderConfig.codec).sampleSize*tV.info.numberOfChannels;if(IV=pV.byteLength/VV/tV.info.sampleRate,null!==tV.info.expectedNextPcmPacketTimestamp){const VV=fV-tV.info.expectedNextPcmPacketTimestamp;if(VV<.01)fV=tV.info.expectedNextPcmPacketTimestamp;else{const XV=await this.padWithSilence(tV,tV.info.expectedNextPcmPacketTimestamp,VV);fV=tV.info.expectedNextPcmPacketTimestamp+XV}}tV.info.expectedNextPcmPacketTimestamp=fV+IV}const SV=this.createSampleForTrack(tV,pV,fV,IV,XV.type);await this.registerSample(tV,SV)}finally{tV()}}async padWithSilence(VV,XV,PV){const tV=Gp(PV,VV.timescale);if(PV=tV/VV.timescale,tV>0){const{sampleSize:pV,silentValue:fV}=UP(VV.info.decoderConfig.codec),IV=tV*VV.info.numberOfChannels,SV=new Uint8Array(pV*IV).fill(fV),gV=this.createSampleForTrack(VV,new Uint8Array(SV.buffer),XV,PV,"key");await this.registerSample(VV,gV)}return PV}async addSubtitleCue(VV,XV,PV){const tV=await this.mutex.acquire();try{const tV=this.getSubtitleTrackData(VV,PV);this.validateTimestamp(tV.track,XV.timestamp,!0),"webvtt"===VV.source._codec&&(tV.cueQueue.push(XV),await this.processWebVTTCues(tV,XV.timestamp))}finally{tV()}}async processWebVTTCues(VV,XV){for(;VV.cueQueue.length>0;){VV.lastCueEndTimestamp??=Math.min(0,VV.cueQueue[0].timestamp);const PV=new Set([]);for(const gV of VV.cueQueue)aV(gV.timestamp<=XV),aV(VV.lastCueEndTimestamp<=gV.timestamp+gV.duration),PV.add(Math.max(gV.timestamp,VV.lastCueEndTimestamp)),PV.add(gV.timestamp+gV.duration);const tV=[...PV].sort(((VV,XV)=>VV-XV)),pV=tV[0],fV=tV[1]??pV;if(XV<fV)break;if(VV.lastCueEndTimestamp<pV){this.auxWriter.seek(0);const XV=bp();this.auxBoxWriter.writeBox(XV);const PV=this.auxTarget._getSlice(0,this.auxWriter.getPos()),tV=this.createSampleForTrack(VV,PV,VV.lastCueEndTimestamp,pV-VV.lastCueEndTimestamp,"key");await this.registerSample(VV,tV),VV.lastCueEndTimestamp=pV}this.auxWriter.seek(0);for(let XV=0;XV<VV.cueQueue.length;XV++){const PV=VV.cueQueue[XV];if(PV.timestamp>=fV)break;oP.lastIndex=0;const tV=oP.test(PV.text),IV=PV.timestamp+PV.duration;let SV=VV.cueToSourceId.get(PV);if(void 0===SV&&fV<IV&&(SV=VV.nextSourceId++,VV.cueToSourceId.set(PV,SV)),PV.notes){const VV=Lp(PV.notes);this.auxBoxWriter.writeBox(VV)}const gV=kp(PV.text,tV?pV:null,PV.identifier??null,PV.settings??null,SV??null);this.auxBoxWriter.writeBox(gV),IV===fV&&VV.cueQueue.splice(XV--,1)}const IV=this.auxTarget._getSlice(0,this.auxWriter.getPos()),SV=this.createSampleForTrack(VV,IV,pV,fV-pV,"key");await this.registerSample(VV,SV),VV.lastCueEndTimestamp=fV}}createSampleForTrack(VV,XV,PV,tV,pV){return{timestamp:PV,decodeTimestamp:PV,duration:tV,data:XV,size:XV.byteLength,type:pV,timescaleUnitsToNextSample:Gp(tV,VV.timescale)}}processTimestamps(VV,XV){if(0===VV.timestampProcessingQueue.length)return;if("audio"===VV.type&&VV.info.requiresPcmTransformation){aV(!this.isFragmented),VV.startTimestampOffset??=VV.timestampProcessingQueue[0].timestamp;let XV=0;for(let PV=0;PV<VV.timestampProcessingQueue.length;PV++){const tV=VV.timestampProcessingQueue[PV];XV+=Gp(tV.duration,VV.timescale)}if(0===VV.timeToSampleTable.length)VV.timeToSampleTable.push({sampleCount:XV,sampleDelta:1});else{BV(VV.timeToSampleTable).sampleCount+=XV}return void(VV.timestampProcessingQueue.length=0)}const PV=VV.timestampProcessingQueue.map((VV=>VV.timestamp)).sort(((VV,XV)=>VV-XV));this.isFragmented?VV.startTimestampOffset??=Math.min(PV[0],0):VV.startTimestampOffset??=PV[0];for(let tV=0;tV<VV.timestampProcessingQueue.length;tV++){const XV=VV.timestampProcessingQueue[tV];XV.decodeTimestamp=PV[tV];const pV=Gp(XV.timestamp-XV.decodeTimestamp,VV.timescale),fV=Gp(XV.duration,VV.timescale);if(null!==VV.lastTimescaleUnits){aV(VV.lastSample);const PV=Gp(XV.decodeTimestamp,VV.timescale,!1),tV=Math.round(PV-VV.lastTimescaleUnits);if(aV(tV>=0),VV.lastTimescaleUnits+=tV,VV.lastSample.timescaleUnitsToNextSample=tV,!this.isFragmented){let XV=BV(VV.timeToSampleTable);if(aV(XV),1===XV.sampleCount){XV.sampleDelta=tV;const PV=VV.timeToSampleTable[VV.timeToSampleTable.length-2];PV&&PV.sampleDelta===tV&&(PV.sampleCount++,VV.timeToSampleTable.pop(),XV=PV)}else XV.sampleDelta!==tV&&(XV.sampleCount--,VV.timeToSampleTable.push(XV={sampleCount:1,sampleDelta:tV}));XV.sampleDelta===fV?XV.sampleCount++:VV.timeToSampleTable.push({sampleCount:1,sampleDelta:fV});const PV=BV(VV.compositionTimeOffsetTable);aV(PV),PV.sampleCompositionTimeOffset===pV?PV.sampleCount++:VV.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:pV})}}else VV.lastTimescaleUnits=Gp(XV.decodeTimestamp,VV.timescale,!1),this.isFragmented||(VV.timeToSampleTable.push({sampleCount:1,sampleDelta:fV}),VV.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:pV}));VV.lastSample=XV}if(VV.timestampProcessingQueue.length=0,aV(VV.lastSample),aV(null!==VV.lastTimescaleUnits),void 0!==XV&&0===VV.lastSample.timescaleUnitsToNextSample){aV("key"===XV.type);const PV=Gp(XV.timestamp,VV.timescale,!1),tV=Math.round(PV-VV.lastTimescaleUnits);VV.lastSample.timescaleUnitsToNextSample=tV}}async registerSample(VV,XV){"key"===XV.type&&this.processTimestamps(VV,XV),VV.timestampProcessingQueue.push(XV),this.isFragmented?(VV.sampleQueue.push(XV),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(VV,XV):await this.addSampleToTrack(VV,XV)}async addSampleToTrack(VV,XV){if(!this.isFragmented&&(VV.samples.push(XV),"reserve"===this.fastStart)){const XV=VV.track.metadata.maximumPacketCount;if(aV(void 0!==XV),VV.samples.length>XV)throw new Error(`Track #${VV.track.id} has already reached the maximum packet count (${XV}). Either add less packets or increase the maximum packet count.`)}let PV=!1;if(VV.currentChunk){VV.currentChunk.startTimestamp=Math.min(VV.currentChunk.startTimestamp,XV.timestamp);const tV=XV.timestamp-VV.currentChunk.startTimestamp;if(this.isFragmented){const pV=this.trackDatas.every((PV=>{if(VV===PV)return"key"===XV.type;const tV=PV.sampleQueue[0];return tV?"key"===tV.type:PV.closed}));tV>=this.minimumFragmentDuration&&pV&&XV.timestamp>this.maxWrittenTimestamp&&(PV=!0,await this.finalizeFragment())}else PV=tV>=.5}else PV=!0;PV&&(VV.currentChunk&&await this.finalizeCurrentChunk(VV),VV.currentChunk={startTimestamp:XV.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),aV(VV.currentChunk),VV.currentChunk.samples.push(XV),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,XV.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,XV.timestamp+XV.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,XV.timestamp))}async finalizeCurrentChunk(VV){if(aV(!this.isFragmented),aV(this.writer),!VV.currentChunk)return;VV.finalizedChunks.push(VV.currentChunk),this.finalizedChunks.push(VV.currentChunk);let XV=VV.currentChunk.samples.length;if("audio"===VV.type&&VV.info.requiresPcmTransformation&&(XV=VV.currentChunk.samples.reduce(((XV,PV)=>XV+Gp(PV.duration,VV.timescale)),0)),0!==VV.compactlyCodedChunkTable.length&&BV(VV.compactlyCodedChunkTable).samplesPerChunk===XV||VV.compactlyCodedChunkTable.push({firstChunk:VV.finalizedChunks.length,samplesPerChunk:XV}),"in-memory"!==this.fastStart){VV.currentChunk.offset=this.writer.getPos();for(const XV of VV.currentChunk.samples)aV(XV.data),this.writer.write(XV.data),XV.data=null;await this.writer.flush()}else VV.currentChunk.offset=0}async interleaveSamples(){let VV=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(aV(this.isFragmented),VV||this.allTracksAreKnown())VV:for(;;){let XV=null,PV=1/0;for(const pV of this.trackDatas){if(!VV&&0===pV.sampleQueue.length&&!pV.closed)break VV;pV.sampleQueue.length>0&&pV.sampleQueue[0].timestamp<PV&&(XV=pV,PV=pV.sampleQueue[0].timestamp)}if(!XV)break;const tV=XV.sampleQueue.shift();await this.addSampleToTrack(XV,tV)}}async finalizeFragment(){let VV=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(aV(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const VV=this.initBoxWriter??this.boxWriter;aV(VV),this.formatOptions.onMoov&&VV.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const XV=ct(this);if(VV.writeBox(XV),this.formatOptions.onMoov){const{data:XV,start:PV}=VV.writer.stopTrackingWrites();this.formatOptions.onMoov(XV,PV)}if(this.isCmaf){aV(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new qP(this.writer);const VV=this.boxWriter.measureBox(gt()),XV=this.boxWriter.measureBox(jt(this,0));this.segmentHeaderSize=VV+XV,this.writer.seek(this.segmentHeaderSize)}}aV(this.writer),aV(this.boxWriter);const XV=this.trackDatas.filter((VV=>VV.currentChunk));if(0===XV.length)return void(VV&&await this.writer.flush());const PV=this.nextFragmentNumber++,tV=tp(PV,XV),pV=this.writer.getPos(),fV=pV+this.boxWriter.measureBox(tV);let IV=fV+8,SV=1/0;for(let bV=0;bV<XV.length;bV++){const VV=XV[bV];aV(VV.currentChunk),aV(null!==VV.startTimestampOffset),VV.currentChunk.offset=IV,VV.currentChunk.moofOffset=pV,VV.currentChunk.trafIndex=bV,VV.currentChunk.startTimestamp-=VV.startTimestampOffset;for(const XV of VV.currentChunk.samples)IV+=XV.size,XV.timestamp-=VV.startTimestampOffset,XV.decodeTimestamp-=VV.startTimestampOffset;SV=Math.min(SV,VV.currentChunk.startTimestamp)}const gV=IV-fV,jV=gV>=2**32;if(jV)for(const bV of XV)bV.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const ZV=tp(PV,XV);if(this.boxWriter.writeBox(ZV),this.formatOptions.onMoof){const{data:VV,start:XV}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(VV,XV,SV)}aV(this.writer.getPos()===fV),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const cV=Zt(jV);cV.size=gV,this.boxWriter.writeBox(cV),this.writer.seek(fV+(jV?16:8));for(const bV of XV)for(const VV of bV.currentChunk.samples)this.writer.write(VV.data),VV.data=null;if(this.formatOptions.onMdat){const{data:VV,start:XV}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(VV,XV)}for(const bV of XV)bV.finalizedChunks.push(bV.currentChunk),this.finalizedChunks.push(bV.currentChunk),bV.currentChunk=null;VV&&await this.writer.flush()}async registerSampleFastStartReserve(VV,XV){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(VV,XV)):VV.sampleQueue.push(XV)}async createFastStartReserveMdat(){aV(this.writer),aV(this.boxWriter),this.ensureOneEnabledTrack();const VV=ct(this),XV=this.boxWriter.measureBox(VV)+this.computeSampleTableSizeUpperBound()+4096;aV(null!==this.ftypSize),this.writer.seek(this.ftypSize+XV),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Zt(!0),this.boxWriter.writeBox(this.mdat);for(const PV of this.trackDatas){for(const VV of PV.sampleQueue)await this.addSampleToTrack(PV,VV);PV.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){aV("reserve"===this.fastStart);let VV=0;for(const XV of this.trackDatas){const PV=XV.track.metadata.maximumPacketCount;aV(void 0!==PV),VV+=8*Math.ceil(2/3*PV),VV+=4*PV,VV+=8*Math.ceil(2/3*PV),VV+=12*Math.ceil(2/3*PV),VV+=4*PV,VV+=8*PV}return VV}async onTrackClose(VV){const XV=await this.mutex.acquire(),PV=this.trackDatas.find((XV=>XV.track===VV));PV&&(PV.closed=!0,"subtitle"===PV.type&&"webvtt"===VV.source._codec&&await this.processWebVTTCues(PV,1/0),this.processTimestamps(PV)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),XV()}ensureOneEnabledTrack(){for(const VV of["video","audio","subtitle"]){const XV=this.trackDatas.filter((XV=>XV.type===VV));if(0===XV.length)continue;if(!XV.some((VV=>!1!==VV.track.metadata.disposition?.default))){const VV=XV[0];VV.track.metadata.disposition={...VV.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){aV(this.isFragmented);const VV=await this.mutex.acquire();try{for(const VV of this.trackDatas)"subtitle"===VV.type&&"webvtt"===VV.track.source._codec&&await this.processWebVTTCues(VV,1/0),this.processTimestamps(VV);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{VV()}}async finalize(){const VV=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const PV of this.trackDatas)PV.closed=!0,"subtitle"===PV.type&&"webvtt"===PV.track.source._codec&&await this.processWebVTTCues(PV,1/0),this.processTimestamps(PV);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const PV of this.trackDatas){await this.finalizeCurrentChunk(PV);const VV=Jp(PV);if(VV>0){let XV=0;for(const VV of PV.samples)XV+=VV.size;PV.avgBitrate=Math.round(8*XV/VV)}else PV.avgBitrate=0;let XV=0,tV=0,pV=0;for(let fV=0;fV<PV.samples.length;fV++){const VV=PV.samples[fV];for(tV+=VV.size;VV.decodeTimestamp-PV.samples[XV].decodeTimestamp>=1;)tV-=PV.samples[XV].size,XV++;pV=Math.max(pV,tV)}if(PV.maxBitrate=8*pV,null!==PV.startTimestampOffset)for(let fV=0;fV<PV.samples.length;fV++){const VV=PV.samples[fV];VV.timestamp-=PV.startTimestampOffset,VV.decodeTimestamp-=PV.startTimestampOffset}}if(aV(this.writer),aV(this.boxWriter),"in-memory"===this.fastStart){let VV;this.mdat=Zt(!1);for(let PV=0;PV<2;PV++){const XV=ct(this),PV=this.boxWriter.measureBox(XV);VV=this.boxWriter.measureBox(this.mdat);let tV=this.writer.getPos()+PV+VV;for(const pV of this.finalizedChunks){pV.offset=tV;for(const{data:XV}of pV.samples)aV(XV),tV+=XV.byteLength,VV+=XV.byteLength}if(tV<2**32)break;VV>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const XV=ct(this);if(this.boxWriter.writeBox(XV),this.formatOptions.onMoov){const{data:VV,start:XV}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(VV,XV)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=VV,this.boxWriter.writeBox(this.mdat);for(const PV of this.finalizedChunks)for(const VV of PV.samples)aV(VV.data),this.writer.write(VV.data),VV.data=null;if(this.formatOptions.onMdat){const{data:VV,start:XV}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(VV,XV)}}else if(this.isFragmented)if(this.isCmaf){const VV=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(gt()),this.boxWriter.writeBox(jt(this,VV))}else{const VV=this.writer.getPos(),PV=(XV=this.trackDatas,It("mfra",void 0,[...XV.map(Zp),cp()]));this.boxWriter.writeBox(PV);const tV=this.writer.getPos()-VV;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(tV)}else{aV(this.mdat);const VV=this.boxWriter.offsets.get(this.mdat);aV(void 0!==VV);const XV=this.writer.getPos()-VV;if(this.mdat.size=XV,this.mdat.largeSize=XV>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:VV,start:XV}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(VV,XV)}const PV=ct(this);if("reserve"===this.fastStart){aV(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(PV);const VV=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:VV})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(PV);if(this.formatOptions.onMoov){const{data:VV,start:XV}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(VV,XV)}}var XV;VV()}}var Rp;!function(VV){VV[VV.EBML=440786851]="EBML",VV[VV.EBMLVersion=17030]="EBMLVersion",VV[VV.EBMLReadVersion=17143]="EBMLReadVersion",VV[VV.EBMLMaxIDLength=17138]="EBMLMaxIDLength",VV[VV.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",VV[VV.DocType=17026]="DocType",VV[VV.DocTypeVersion=17031]="DocTypeVersion",VV[VV.DocTypeReadVersion=17029]="DocTypeReadVersion",VV[VV.Void=236]="Void",VV[VV.Segment=408125543]="Segment",VV[VV.SeekHead=290298740]="SeekHead",VV[VV.Seek=19899]="Seek",VV[VV.SeekID=21419]="SeekID",VV[VV.SeekPosition=21420]="SeekPosition",VV[VV.Duration=17545]="Duration",VV[VV.Info=357149030]="Info",VV[VV.TimestampScale=2807729]="TimestampScale",VV[VV.MuxingApp=19840]="MuxingApp",VV[VV.WritingApp=22337]="WritingApp",VV[VV.Tracks=374648427]="Tracks",VV[VV.TrackEntry=174]="TrackEntry",VV[VV.TrackNumber=215]="TrackNumber",VV[VV.TrackUID=29637]="TrackUID",VV[VV.TrackType=131]="TrackType",VV[VV.FlagEnabled=185]="FlagEnabled",VV[VV.FlagDefault=136]="FlagDefault",VV[VV.FlagForced=21930]="FlagForced",VV[VV.FlagOriginal=21934]="FlagOriginal",VV[VV.FlagHearingImpaired=21931]="FlagHearingImpaired",VV[VV.FlagVisualImpaired=21932]="FlagVisualImpaired",VV[VV.FlagCommentary=21935]="FlagCommentary",VV[VV.FlagLacing=156]="FlagLacing",VV[VV.Name=21358]="Name",VV[VV.Language=2274716]="Language",VV[VV.LanguageBCP47=2274717]="LanguageBCP47",VV[VV.CodecID=134]="CodecID",VV[VV.CodecPrivate=25506]="CodecPrivate",VV[VV.CodecDelay=22186]="CodecDelay",VV[VV.SeekPreRoll=22203]="SeekPreRoll",VV[VV.DefaultDuration=2352003]="DefaultDuration",VV[VV.Video=224]="Video",VV[VV.PixelWidth=176]="PixelWidth",VV[VV.PixelHeight=186]="PixelHeight",VV[VV.DisplayWidth=21680]="DisplayWidth",VV[VV.DisplayHeight=21690]="DisplayHeight",VV[VV.DisplayUnit=21682]="DisplayUnit",VV[VV.AlphaMode=21440]="AlphaMode",VV[VV.Audio=225]="Audio",VV[VV.SamplingFrequency=181]="SamplingFrequency",VV[VV.Channels=159]="Channels",VV[VV.BitDepth=25188]="BitDepth",VV[VV.SimpleBlock=163]="SimpleBlock",VV[VV.BlockGroup=160]="BlockGroup",VV[VV.Block=161]="Block",VV[VV.BlockAdditions=30113]="BlockAdditions",VV[VV.BlockMore=166]="BlockMore",VV[VV.BlockAdditional=165]="BlockAdditional",VV[VV.BlockAddID=238]="BlockAddID",VV[VV.BlockDuration=155]="BlockDuration",VV[VV.ReferenceBlock=251]="ReferenceBlock",VV[VV.Cluster=524531317]="Cluster",VV[VV.Timestamp=231]="Timestamp",VV[VV.Cues=475249515]="Cues",VV[VV.CuePoint=187]="CuePoint",VV[VV.CueTime=179]="CueTime",VV[VV.CueTrackPositions=183]="CueTrackPositions",VV[VV.CueTrack=247]="CueTrack",VV[VV.CueClusterPosition=241]="CueClusterPosition",VV[VV.Colour=21936]="Colour",VV[VV.MatrixCoefficients=21937]="MatrixCoefficients",VV[VV.TransferCharacteristics=21946]="TransferCharacteristics",VV[VV.Primaries=21947]="Primaries",VV[VV.Range=21945]="Range",VV[VV.Projection=30320]="Projection",VV[VV.ProjectionType=30321]="ProjectionType",VV[VV.ProjectionPoseYaw=30323]="ProjectionPoseYaw",VV[VV.ProjectionPosePitch=30324]="ProjectionPosePitch",VV[VV.ProjectionPoseRoll=30325]="ProjectionPoseRoll",VV[VV.Attachments=423732329]="Attachments",VV[VV.AttachedFile=24999]="AttachedFile",VV[VV.FileDescription=18046]="FileDescription",VV[VV.FileName=18030]="FileName",VV[VV.FileMediaType=18016]="FileMediaType",VV[VV.FileData=18012]="FileData",VV[VV.FileUID=18094]="FileUID",VV[VV.Chapters=272869232]="Chapters",VV[VV.Tags=307544935]="Tags",VV[VV.Tag=29555]="Tag",VV[VV.Targets=25536]="Targets",VV[VV.TargetTypeValue=26826]="TargetTypeValue",VV[VV.TargetType=25546]="TargetType",VV[VV.TagTrackUID=25541]="TagTrackUID",VV[VV.TagEditionUID=25545]="TagEditionUID",VV[VV.TagChapterUID=25540]="TagChapterUID",VV[VV.TagAttachmentUID=25542]="TagAttachmentUID",VV[VV.SimpleTag=26568]="SimpleTag",VV[VV.TagName=17827]="TagName",VV[VV.TagLanguage=17530]="TagLanguage",VV[VV.TagString=17543]="TagString",VV[VV.TagBinary=17541]="TagBinary",VV[VV.ContentEncodings=28032]="ContentEncodings",VV[VV.ContentEncoding=25152]="ContentEncoding",VV[VV.ContentEncodingOrder=20529]="ContentEncodingOrder",VV[VV.ContentEncodingScope=20530]="ContentEncodingScope",VV[VV.ContentCompression=20532]="ContentCompression",VV[VV.ContentCompAlgo=16980]="ContentCompAlgo",VV[VV.ContentCompSettings=16981]="ContentCompSettings",VV[VV.ContentEncryption=20533]="ContentEncryption"}(Rp||(Rp={}));Rp.EBML,Rp.Segment,Rp.SeekHead,Rp.Info,Rp.Cluster,Rp.Tracks,Rp.Cues,Rp.Attachments,Rp.Chapters,Rp.Tags;const Mp=new Uint32Array(256);for(let vf=0;vf<256;vf++){let VV=vf<<24;for(let XV=0;XV<8;XV++)VV=2147483648&VV?VV<<1^79764919:VV<<1;Mp[vf]=VV>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const Ap=new Uint32Array(256);for(let vf=0;vf<256;vf++){let VV=vf<<24;for(let XV=0;XV<8;XV++)VV=2147483648&VV?VV<<1^79764919:VV<<1;Ap[vf]=VV>>>0&4294967295}const yp=VV=>{let XV=4294967295;for(let PV=0;PV<VV.length;PV++){const tV=VV[PV];XV=(XV<<8^Ap[XV>>>24^tV])>>>0}return XV},xp=new Uint8Array(16);{const VV=GV(xp);xp[0]=0,VV.setUint16(1,45069,!1),VV.setUint16(3,1,!1),xp[5]=193,xp[6]=0,xp[7]=0,VV.setUint16(8,1,!1),VV.setUint16(10,61440,!1),VV.setUint32(12,yp(xp.subarray(0,12)),!1)}const Hp=new Uint8Array(0);class mp{constructor(VV,XV,PV,tV){let pV=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,fV=arguments.length>5?arguments[5]:void 0,IV=arguments.length>6?arguments[6]:void 0;if(this.data=VV,this.type=XV,this.timestamp=PV,this.duration=tV,this.sequenceNumber=pV,VV===Hp&&void 0===fV)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===fV&&(fV=VV.byteLength),!(VV instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==XV&&"delta"!==XV)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(PV))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(tV)||tV<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(pV))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(fV)||fV<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==IV&&("object"!==typeof IV||!IV))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==IV?.alpha&&!(IV.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==IV?.alphaByteLength&&(!Number.isInteger(IV.alphaByteLength)||IV.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=fV,this.sideData=IV??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Hp}get microsecondTimestamp(){return Math.trunc(fX*this.timestamp)}get microsecondDuration(){return Math.trunc(fX*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let VV=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:VV,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(VV,XV){if(!(VV instanceof EncodedVideoChunk||VV instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const PV=new Uint8Array(VV.byteLength);return VV.copyTo(PV),new mp(PV,VV.type,VV.timestamp/1e6,(VV.duration??0)/1e6,void 0,void 0,XV)}clone(VV){if(void 0!==VV&&("object"!==typeof VV||null===VV))throw new TypeError("options, when provided, must be an object.");if(void 0!==VV?.data&&!(VV.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==VV?.type&&"key"!==VV.type&&"delta"!==VV.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==VV?.timestamp&&!Number.isFinite(VV.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==VV?.duration&&!Number.isFinite(VV.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==VV?.sequenceNumber&&!Number.isFinite(VV.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==VV?.sideData&&("object"!==typeof VV.sideData||null===VV.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new mp(VV?.data??this.data,VV?.type??this.type,VV?.timestamp??this.timestamp,VV?.duration??this.duration,VV?.sequenceNumber??this.sequenceNumber,this.byteLength,VV?.sideData??this.sideData)}}var Vf;!function(VV){VV[VV.PCM=1]="PCM",VV[VV.IEEE_FLOAT=3]="IEEE_FLOAT",VV[VV.ALAW=6]="ALAW",VV[VV.MULAW=7]="MULAW",VV[VV.EXTENSIBLE=65534]="EXTENSIBLE"}(Vf||(Vf={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let Xf=-1/0,Pf=-1/0,tf=null;"undefined"!==typeof FinalizationRegistry&&(tf=new FinalizationRegistry((VV=>{const XV=performance.now();"video"===VV.type?(XV-Xf>=1e3&&(EX._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),Xf=XV),"undefined"!==typeof VideoFrame&&VV.data instanceof VideoFrame&&VV.data.close()):(XV-Pf>=1e3&&(EX._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Pf=XV),"undefined"!==typeof AudioData&&VV.data instanceof AudioData&&VV.data.close())})));const pf=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(pf);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class ff{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(VV){}close(){if(this._closingPromise)return;const VV=this._connectedTrack;if(!VV)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===VV.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==VV.output.state&&"finalized"!==VV.output.state&&VV.output._muxer.onTrackClose(VV)})()}async _flushOrWaitForOngoingClose(VV){return this._closingPromise??=(async()=>{await this._flushAndClose(VV),this._closed=!0})()}}class If extends ff{constructor(VV){if(super(),!cP.includes(VV))throw new TypeError(`Invalid video codec \'${VV}\'. Must be one of: ${cP.join(", ")}.`);this._codec=VV}}const Sf=(VV,XV)=>{if(VV.metadata.hasOnlyKeyPackets&&"key"!==XV.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class gf extends If{constructor(VV){super(VV)}add(VV,XV){if(!(VV instanceof mp))throw new TypeError("packet must be an EncodedPacket.");if(VV.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==XV&&(!XV||"object"!==typeof XV))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),Sf(this._connectedTrack,VV),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,VV,XV)}}class jf extends ff{constructor(VV){if(super(),!LP.includes(VV))throw new TypeError(`Invalid audio codec \'${VV}\'. Must be one of: ${LP.join(", ")}.`);this._codec=VV}}class Zf extends ff{constructor(VV){if(super(),!TP.includes(VV))throw new TypeError(`Invalid subtitle codec \'${VV}\'. Must be one of: ${TP.join(", ")}.`);this._codec=VV}}class bf{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((VV=>cP.includes(VV)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((VV=>LP.includes(VV)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((VV=>TP.includes(VV)))}_codecUnsupportedHint(VV){return""}_isFragmentedIsobmff(){return!1}}class kf extends bf{constructor(){let VV=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!VV||"object"!==typeof VV)throw new TypeError("options must be an object.");if(void 0!==VV.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(VV.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==VV.minimumFragmentDuration&&(!jX(VV.minimumFragmentDuration)||VV.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==VV.onFtyp&&"function"!==typeof VV.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==VV.onMoov&&"function"!==typeof VV.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==VV.onMdat&&"function"!==typeof VV.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==VV.onMoof&&"function"!==typeof VV.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==VV.metadataFormat&&!["mdir","mdta","udta","auto"].includes(VV.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=VV}getSupportedTrackCounts(){const VV=2**32-1;return{video:{min:0,max:VV},audio:{min:0,max:VV},subtitle:{min:0,max:VV},total:{min:0,max:VV}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(VV){return new Np(VV,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Lf extends kf{constructor(VV){super(VV)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...cP,...kP,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...TP]}_codecUnsupportedHint(VV){return(new wf).getSupportedCodecs().includes(VV)?" Switching to MOV will grant support for this codec.":""}}class Tf extends kf{constructor(VV){super(VV)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...cP,...kP,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...TP]}}class wf extends kf{constructor(VV){super(VV)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...cP,...LP]}_codecUnsupportedHint(VV){return(new Lf).getSupportedCodecs().includes(VV)?" Switching to MP4 will grant support for this codec.":""}}const nf=["video","audio","subtitle"];class ef{constructor(VV,XV,PV,tV,pV){this.id=VV,this.output=XV,this.type=PV,this.source=tV,this.metadata=pV}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(VV){if(!(VV instanceof ef))throw new TypeError("other must be an OutputTrack.");if(this===VV)return!1;const XV=cX(this.metadata.group),PV=cX(VV.metadata.group);for(const tV of XV){if(this.type!==VV.type&&PV.some((VV=>tV===VV)))return!0;if(PV.some((VV=>tV._pairedGroups.has(VV))))return!0}return!1}}class sf extends ef{constructor(VV,XV,PV,tV){super(VV,XV,"video",PV,tV)}}class Yf extends ef{constructor(VV,XV,PV,tV){super(VV,XV,"audio",PV,tV)}}class Uf extends ef{constructor(VV,XV,PV,tV){super(VV,XV,"subtitle",PV,tV)}}class Cf{constructor(){this._pairedGroups=new Set}pairWith(VV){if(!(VV instanceof Cf))throw new TypeError("other must be an OutputTrackGroup.");if(this===VV)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(VV),VV._pairedGroups.add(this)}}const lf=VV=>{if(!VV||"object"!==typeof VV)throw new TypeError("metadata must be an object.");if(void 0!==VV.languageCode&&(XV=VV.languageCode,!pX.test(XV)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var XV;if(void 0!==VV.name&&"string"!==typeof VV.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==VV.disposition&&(VV=>{if(!VV||"object"!==typeof VV)throw new TypeError("disposition must be an object.");if(void 0!==VV.default&&"boolean"!==typeof VV.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==VV.primary&&"boolean"!==typeof VV.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==VV.forced&&"boolean"!==typeof VV.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==VV.original&&"boolean"!==typeof VV.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==VV.commentary&&"boolean"!==typeof VV.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==VV.hearingImpaired&&"boolean"!==typeof VV.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==VV.visuallyImpaired&&"boolean"!==typeof VV.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(VV.disposition),void 0!==VV.maximumPacketCount&&(!Number.isInteger(VV.maximumPacketCount)||VV.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==VV.bitrate&&(!Number.isFinite(VV.bitrate)||VV.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==VV.averageBitrate&&(!Number.isFinite(VV.averageBitrate)||VV.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==VV.group&&!(VV.group instanceof Cf)&&(!Array.isArray(VV.group)||VV.group.some((VV=>!(VV instanceof Cf)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class Ef extends bX{get target(){const VV="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(VV);const XV=this._getRootTarget();if(SX(XV))throw new TypeError(VV);return XV}constructor(VV){if(super(),this.state="pending",this.defaultTrackGroup=new Cf,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new HV,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!VV||"object"!==typeof VV)throw new TypeError("options must be an object.");if(!(VV.format instanceof bf))throw new TypeError("options.format must be an OutputFormat.");if(!(VV.target instanceof ap||VV.target instanceof Qp))throw new TypeError("options.target must be a Target or a PathedTarget.");if(VV.target instanceof ap&&this._rememberTarget(VV.target),void 0!==VV.initTarget&&!(VV.initTarget instanceof ap)&&"function"!==typeof VV.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==VV.onFinalize&&"function"!==typeof VV.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=VV.format,this.Wc=VV.target,this._onFinalize=VV.onFinalize??null,this._initTarget=VV.initTarget??null,this._initTarget instanceof ap&&this._rememberTarget(this._initTarget),this._muxer=VV.format._createMuxer(this)}_getTargetValidated(VV){aV(this.Wc instanceof Qp);const XV=this.Wc.getTarget(VV),PV=VV=>{if(!(VV instanceof ap))throw new TypeError("getTarget must return a Target.");return VV};return SX(XV)?XV.then(PV):PV(XV)}async _getTarget(VV){aV(this.Wc instanceof Qp);const XV=await this._getTargetValidated(VV);return this._emit("target",{target:XV,request:VV,isRoot:VV.isRoot}),"canceled"===this.state?await XV._close():this._rememberTarget(XV),XV}_rememberTarget(VV){this._unfinalizedTargets.add(VV),VV.on("finalized",(()=>this._unfinalizedTargets.delete(VV)),{once:!0})}async _getInitTarget(){if(aV(null!==this._initTarget),this._initTarget instanceof ap)return this._initTarget;const VV=await this._initTarget();return"canceled"===this.state?await VV._close():this._rememberTarget(VV),VV}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Wc instanceof ap)return this._emit("target",{target:this.Wc,request:null,isRoot:!0}),this._rootTarget=this.Wc,this.Wc;const VV={path:this.Wc.rootPath,isRoot:!0,mimeType:this.format.mimeType},XV=this._getTargetValidated(VV),PV=XV=>("canceled"===this.state?XV._close():this._rememberTarget(XV),this._emit("target",{target:XV,request:VV,isRoot:!0}),this._rootTarget=XV,XV);return SX(XV)?this._rootTargetPromise=XV.then(PV):PV(XV)}_getRootWriter(VV){return this._rootWriterPromise??=(async()=>{const XV=await this._getRootTarget(),PV=new dp(XV,"boolean"===typeof VV?VV:VV(XV));return PV.start(),PV})()}addVideoTrack(VV){let XV=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(VV instanceof If))throw new TypeError("source must be a VideoSource.");if(lf(XV),void 0!==XV.rotation&&![0,90,180,270].includes(XV.rotation))throw new TypeError(`Invalid video rotation: ${XV.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==XV.flip&&"boolean"!==typeof XV.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==XV.transformationMatrix&&(!Array.isArray(XV.transformationMatrix)||9!==XV.transformationMatrix.length||!XV.transformationMatrix.every((VV=>Number.isFinite(VV)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==XV.frameRate&&(!Number.isFinite(XV.frameRate)||XV.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${XV.frameRate}. Must be a positive number.`);if(void 0!==XV.hasOnlyKeyPackets&&"boolean"!==typeof XV.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==XV.canBeTransparent&&"boolean"!==typeof XV.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==XV.decoderConfig&&rP({decoderConfig:XV.decoderConfig},VV._codec),void 0!==XV.primingPacket){if(!(XV.primingPacket instanceof mp))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===XV.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const PV={...XV};return PV.group??=this.defaultTrackGroup,this._addTrack(new sf(this.tracks.length+1,this,VV,PV))}addAudioTrack(VV){let XV=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(VV instanceof jf))throw new TypeError("source must be an AudioSource.");if(lf(XV),void 0!==XV.decoderConfig&&dP({decoderConfig:XV.decoderConfig},VV._codec),void 0!==XV.primingPacket){if(!(XV.primingPacket instanceof mp))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===XV.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const PV={...XV};return PV.group??=this.defaultTrackGroup,this._addTrack(new Yf(this.tracks.length+1,this,VV,PV))}addSubtitleTrack(VV){let XV=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(VV instanceof Zf))throw new TypeError("source must be a SubtitleSource.");lf(XV);const PV={...XV};return PV.group??=this.defaultTrackGroup,this._addTrack(new Uf(this.tracks.length+1,this,VV,PV))}setMetadataTags(VV){if((VV=>{if(!VV||"object"!==typeof VV)throw new TypeError("tags must be an object.");if(void 0!==VV.title&&"string"!==typeof VV.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==VV.description&&"string"!==typeof VV.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==VV.artist&&"string"!==typeof VV.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==VV.album&&"string"!==typeof VV.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==VV.albumArtist&&"string"!==typeof VV.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==VV.trackNumber&&(!Number.isInteger(VV.trackNumber)||VV.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==VV.tracksTotal&&(!Number.isInteger(VV.tracksTotal)||VV.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==VV.discNumber&&(!Number.isInteger(VV.discNumber)||VV.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==VV.discsTotal&&(!Number.isInteger(VV.discsTotal)||VV.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==VV.genre&&"string"!==typeof VV.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==VV.date&&(!(VV.date instanceof Date)||Number.isNaN(VV.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==VV.beatsPerMinute&&(!Number.isInteger(VV.beatsPerMinute)||VV.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==VV.lyrics&&"string"!==typeof VV.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==VV.images){if(!Array.isArray(VV.images))throw new TypeError("tags.images, when provided, must be an array.");for(const XV of VV.images){if(!XV||"object"!==typeof XV)throw new TypeError("Each image in tags.images must be an object.");if(!(XV.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof XV.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(XV.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==VV.comment&&"string"!==typeof VV.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==VV.raw){if(!VV.raw||"object"!==typeof VV.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const XV of Object.values(VV.raw))if(null!==XV&&"string"!==typeof XV&&(!Array.isArray(XV)||!XV.every((VV=>"string"===typeof VV)))&&!(XV instanceof Uint8Array)&&!(XV instanceof LX)&&!(XV instanceof TX)&&!kX(XV))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(VV),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=VV}_addTrack(VV){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(VV.source._connectedTrack)throw new Error("Source is already used for a track.");const XV=this.format.getSupportedTrackCounts(),PV=this.tracks.reduce(((XV,PV)=>XV+(PV.type===VV.type?1:0)),0),tV=XV[VV.type].max;if(PV===tV)throw new Error(0===tV?`${this.format._name} does not support ${VV.type} tracks.`:`${this.format._name} does not support more than ${tV} ${VV.type} track`+(1===tV?"":"s")+".");const pV=XV.total.max;if(this.tracks.length===pV)throw new Error(`${this.format._name} does not support more than ${pV} tracks`+(1===pV?"":"s")+" in total.");if(VV.isVideoTrack()){const XV=this.format.getSupportedVideoCodecs();if(0===XV.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(VV.source._codec));if(!XV.includes(VV.source._codec))throw new Error(`Codec \'${VV.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${XV.map((VV=>`\'${VV}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(VV.source._codec))}else if(VV.isAudioTrack()){const XV=this.format.getSupportedAudioCodecs();if(0===XV.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(VV.source._codec));if(!XV.includes(VV.source._codec))throw new Error(`Codec \'${VV.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${XV.map((VV=>`\'${VV}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(VV.source._codec))}else if(VV.isSubtitleTrack()){const XV=this.format.getSupportedSubtitleCodecs();if(0===XV.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(VV.source._codec));if(!XV.includes(VV.source._codec))throw new Error(`Codec \'${VV.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${XV.map((VV=>`\'${VV}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(VV.source._codec))}return this.tracks.push(VV),VV.source._connectedTrack=VV,VV}hasEnoughTracks(){const VV=this.format.getSupportedTrackCounts();for(const PV of nf){if(this.tracks.reduce(((VV,XV)=>VV+(XV.type===PV?1:0)),0)<VV[PV].min)return!1}const XV=VV.total.min;return!(this.tracks.length<XV)}async start(){const VV=this.format.getSupportedTrackCounts();for(const PV of nf){const XV=this.tracks.reduce(((VV,XV)=>VV+(XV.type===PV?1:0)),0),tV=VV[PV].min;if(XV<tV)throw new Error(tV===VV[PV].max?`${this.format._name} requires exactly ${tV} ${PV} track${1===tV?"":"s"}.`:`${this.format._name} requires at least ${tV} ${PV} track${1===tV?"":"s"}.`)}const XV=VV.total.min;if(this.tracks.length<XV)throw new Error(XV===VV.total.max?`${this.format._name} requires exactly ${XV} track`+(1===XV?"":"s")+".":`${this.format._name} requires at least ${XV} track`+(1===XV?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(EX._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const VV=this._mutex.acquire();try{await this._muxer.start();const VV=this.tracks.map((VV=>VV.source._start()));await Promise.all(VV)}finally{(await VV)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const VV=await this._mutex.acquire();try{const VV=this.tracks.map((VV=>VV.source._flushOrWaitForOngoingClose(!0)));await Promise.all(VV),await Promise.all([...this._unfinalizedTargets].map((VV=>VV._close()))),this._unfinalizedTargets.clear()}finally{VV()}})():void("finalized"===this.state&&EX._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(EX._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const VV=await this._mutex.acquire();try{const VV=this.tracks.map((VV=>VV.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(VV),await this._muxer.finalize(),this._rootWriterPromise){const VV=await this._rootWriterPromise;VV.finalized||(await VV.flush(),await VV.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(XV){throw this.state="canceled",XV}finally{await Promise.all([...this._unfinalizedTargets].map((VV=>VV._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),VV()}})()}}class Of{constructor(VV,XV,PV,tV,pV){this.frameDurationS=PV,this.onFragment=pV,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=XV,this.lastTimestampUs=XV;const fV=VV=>{this.boxes.push(VV)};this.output=new Ef({format:new Lf({fastStart:"fragmented",minimumFragmentDuration:tV,onFtyp:fV,onMoov:fV,onMoof:fV,onMdat:VV=>{fV(VV),this.fragmentDone()}}),target:new Dp}),this.source=new gf(VV),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(VV,XV){const PV=new Uint8Array(VV.byteLength);VV.copyTo(PV),this.addData(PV,VV.type,VV.timestamp,XV)}addData(VV,XV,PV,tV){const pV=new mp(VV,XV,(PV-this.firstTimestampUs)/1e6,this.frameDurationS),fV=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,PV),this.pending=this.pending.then((()=>(this.addingTimestampUs=PV,this.source.add(pV,fV?{decoderConfig:tV}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var VV;const XV=Ff(this.boxes);this.boxes=[],this.onFragment({bytes:XV,endUs:null!==(VV=this.addingTimestampUs)&&void 0!==VV?VV:this.lastTimestampUs+1e6*this.frameDurationS})}}function Ff(VV){const XV=new Uint8Array(VV.reduce(((VV,XV)=>VV+XV.byteLength),0));let PV=0;for(const tV of VV)XV.set(tV,PV),PV+=tV.byteLength;return XV}class Kf{constructor(VV,XV,PV,tV){this.plan=VV,this.emit=PV,this.onSlotsLow=tV,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=XV}get partCount(){return this.nextIndex}addFragment(VV){let{bytes:XV,endUs:PV}=VV;this.pendingBytes>0&&this.pendingBytes+XV.byteLength>this.plan.maxBytes&&this.emitPending();let tV=0;for(;XV.byteLength-tV>this.plan.maxBytes-this.pendingBytes;){const VV=this.plan.maxBytes-this.pendingBytes;this.hold(XV.subarray(tV,tV+VV)),tV+=VV,this.emitPending()}this.hold(XV.subarray(tV)),this.completeUntilUs=PV,PV-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(VV){this.pending.push(VV),this.pendingBytes+=VV.byteLength}emitPending(){var VV;const XV=Ff(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(VV=this.completeUntilUs)&&void 0!==VV?VV:this.partStartUs,this.emit({index:this.nextIndex++,bytes:XV,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class rf{constructor(VV,XV,PV,tV){let pV=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,fV=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=VV,this.partPlan=XV,this.post=PV,this.onSegmentEncoded=tV,this.journal=pV,this.onMuxFailed=fV,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(VV){const XV=dV()-VV;(XV<this.epochOffsetMs||XV-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=XV)}recordingMs(VV){return VV/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(VV){const XV=null===this.segment?0:(VV-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||XV>=this.segmentDurationMs))&&(this.pendingCutUs=VV);const PV=this.keyFrameMissed||this.pendingCutUs===VV;return this.cutRequested=!1,this.keyFrameMissed=!1,PV}onChunk(VV,XV,PV){if(null!==XV&&void 0!==XV&&XV.decoderConfig&&(this.decoderConfig=XV.decoderConfig),null!==this.pendingCutUs&&VV.timestamp>=this.pendingCutUs){if("key"!==VV.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(VV.timestamp,PV),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const tV=this.segment;if(null===tV.journalHeader)return tV.mp4.add(VV,this.decoderConfig),VV.byteLength;const pV=new Uint8Array(VV.byteLength);return VV.copyTo(pV),tV.mp4.addData(pV,VV.type,VV.timestamp,this.decoderConfig),tV.chunkTimestampsUs.push(VV.timestamp),tV.unjournaled.push({recordingId:tV.journalHeader.recordingId,segmentId:tV.journalId,index:tV.chunkCount++,timestampUs:VV.timestamp,key:"key"===VV.type,data:pV}),performance.now()-tV.lastJournalMs>=250&&this.journalChunks(tV),VV.byteLength}openSegment(VV,XV){const PV=this.nextJournalId++,tV=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:PV,containerCodec:XV.containerCodec,codec:XV.codec,width:XV.width,height:XV.height,fps:XV.fps,decoderConfig:this.decoderConfig,firstTimestampUs:VV,epochOffsetMs:this.epochOffsetMs}:null,pV=[],fV=new Kf(this.partPlan,VV,(fV=>{this.postPart(PV,XV,VV,fV,null===tV?null:pV)}),(()=>{var VV;(null===(VV=this.segment)||void 0===VV?void 0:VV.journalId)===PV&&this.requestCut()})),IV=this.partPlan.keyframeIntervalMs/1e3*.9,SV=new Of(XV.containerCodec,VV,1/XV.fps,IV,(VV=>{fV.addFragment(VV)}));return this.post({type:"videoSegmentOpened",journalId:PV}),{mp4:SV,parts:fV,format:XV,journalId:PV,journalHeader:tV,unjournaled:[],chunkTimestampsUs:pV,chunkCount:0,lastJournalMs:performance.now()}}postPart(VV,XV,PV,tV,pV){const{width:fV,height:IV,codec:SV,fps:gV}=XV,{startMs:jV}=function(VV,XV,PV,tV){const pV=VV/1e3+PV;return{startMs:pV,endMs:pV+XV/1e3+1e3/tV}}(PV,0,this.epochOffsetMs,gV),{completeUntilUs:ZV}=tV,cV=null===ZV?jV:this.recordingMs(ZV),bV=tV.bytes.buffer,kV=null===pV||null===ZV?null:function(VV,XV){let PV=0,tV=VV.length;for(;PV<tV;){const pV=PV+tV>>1;VV[pV]<XV?PV=pV+1:tV=pV}return PV}(pV,ZV);this.post({type:"videoPart",journalId:VV,index:tV.index,bytes:bV,meta:{startMs:jV,endMs:cV,width:fV,height:IV,codec:SV},completeUntilUs:ZV,completeUntilIndex:kV},[bV])}journalChunks(VV){const XV=VV.journalHeader;null!==this.journal&&null!==XV&&0!==VV.unjournaled.length&&(XV.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...XV},VV.unjournaled),VV.unjournaled=[],VV.lastJournalMs=performance.now())}closeSegment(VV){const XV=this.segment;this.segment=null,this.pendingCutUs=null,null!==XV&&(VV&&this.onSegmentEncoded(),this.journalChunks(XV),this.finishing=this.finishing.then((async()=>{let VV=null;try{await XV.mp4.finish()}catch(PV){VV=PV}XV.parts.finish(),this.post({type:"videoSegmentClosed",journalId:XV.journalId,parts:XV.parts.partCount}),null!==VV&&(console.error("Failed to finish a session replay video segment.",VV),this.onMuxFailed(VV instanceof Error?VV.message:String(VV)))})).catch((VV=>{console.error("Failed to close a session replay video segment.",VV)})))}whenFinished(){return this.finishing}}function Wf(VV,XV){return null!==VV&&XV>=VV}class df{constructor(VV,XV,PV,tV,pV){let fV=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=VV,this.cssSize=PV,this.post=tV,this.encoderPreference=pV,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new lV,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new kV(function(VV){const XV=cV.map((XV=>bV(VV,XV)));let PV=XV.length-1;for(;PV>0&&XV[PV].maxFps===XV[PV-1].maxFps&&XV[PV].maxMacroblocks===XV[PV-1].maxMacroblocks;)PV--;return PV}(VV)),this.limiter=new eV(VV.maxFps),this.captureFps=VV.maxFps,this.segmenter=new rf(VV.segmentDurationMs,XV,tV,(()=>{this.encoderFailures=0}),fV,(VV=>{this.stopVideo(`Muxer failed: ${VV}`)})),this.still=new KV(tV),this.stats=this.emptyStats()}handleFrame(VV,XV,PV){const tV=performance.now();try{this.stats.deliveredFrames++;const pV=VV.timestamp/1e3;if(this.segmenter.noteFrameArrival(pV),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(pV))return void this.stats.droppedForFpsCap++;if(this.still.offer(VV,this.segmenter.recordingMs(VV.timestamp)),null===PV)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(XV),this.noteCaptureFps(PV,tV),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Wf(this.rebuildDueMs,tV)||Wf(this.fpsRebuildDueMs,tV)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=Wf(this.rebuildDueMs,tV)?null:this.rebuildDueMs,this.fpsRebuildDueMs=Wf(this.fpsRebuildDueMs,tV)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,VV)}finally{VV.close();const XV=performance.now()-tV;this.stats.workerBusyMs+=XV,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,XV),this.maybePostStats(tV)}}resize(VV){0!==VV.width&&0!==VV.height&&(this.cssSize=VV,this.scheduleRebuildIfSizeChanged())}updateHealth(VV,XV){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const PV=this.quality.getLevelIndex(),tV=this.levelLimits().maxMacroblocks,pV=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:VV,pingMs:XV});if(this.backpressureDropsSinceHealth=0,pV){const{maxFps:VV,maxMacroblocks:XV}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:VV,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(VV),this.quality.getLevelIndex()<PV?this.rebuildDueMs=performance.now()+2e3:(null===this.active||XV!==tV||VV<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(VV){return this.hidden=VV,VV?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(VV){this.suspended=!0;const XV=this.operations.then(VV).catch((VV=>{console.error("Session replay encoder operation failed.",VV)})).finally((()=>{this.operations===XV&&(this.suspended=!1)}));return this.operations=XV,XV}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var VV;null===(VV=this.active)||void 0===VV||VV.encoder.close(),this.active=null}async drainAndCloseSegment(){const VV=this.active;null===VV||await async function(VV,XV){let PV;const tV=new Promise((VV=>{PV=setTimeout((()=>{VV(!1)}),XV)}));try{return await Promise.race([VV.then((()=>!0)),tV])}finally{clearTimeout(PV)}}(VV.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(VV,"flush timed out")}encode(VV,XV){const PV=this.segmenter.needsKeyFrame(XV.timestamp)||XV.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;PV&&(this.lastKeyframeUs=XV.timestamp);const tV=this.scaleToEncoder(VV,XV);try{VV.encoder.encode(tV,{keyFrame:PV})}catch(pV){return void(pV instanceof DOMException&&("InvalidStateError"===pV.name||"EncodingError"===pV.name)?this.failEncoder(VV,pV.message):++this.refusedFrames>=30?this.failEncoder(VV,`refused 30 frames in a row: ${String(pV)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",pV))}finally{tV!==XV&&tV.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(VV,XV){let PV=XV;if(!this.scalerFailed)try{PV=this.scaler.scale(XV,VV.size)}catch(tV){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",tV)}return PV.displayWidth===VV.size.width&&PV.displayHeight===VV.size.height||(VV.sentMismatchedFrame=!0),PV}onEncoderOutput(VV,XV,PV){const tV=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(VV,XV,{containerCodec:PV.candidate.containerCodec,codec:PV.candidate.config.codec,width:PV.size.width,height:PV.size.height,fps:PV.fps}),this.stats.workerBusyMs+=performance.now()-tV}noteBackingSize(VV){null!==this.backingSize&&LV(this.backingSize,VV)||(this.backingSize=VV,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(VV,XV){this.captureFps=VV,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=XV+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(VV){return!LV(VV.size,this.targetSize())||VV.maxMacroblocks!==this.levelLimits().maxMacroblocks||VV.fps!==this.encodeFps()}targetSize(){var VV;return function(VV,XV,PV){const tV=XV.width*XV.height<VV.width*VV.height?XV:VV;let pV=TV(Math.max(tV.width,64)),fV=TV(Math.max(tV.height,64));if(wV({width:pV,height:fV})>PV){const VV=pV,XV=fV;for(pV=TV(pV*Math.sqrt(16*PV*16/(pV*fV))),fV=TV(pV*XV/VV);wV({width:pV,height:fV})>PV;)pV-=2,fV=TV(pV*XV/VV)}return{width:pV,height:fV}}(this.cssSize,null!==(VV=this.backingSize)&&void 0!==VV?VV:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||LV(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const VV=performance.now(),XV=this.encodeFps(),PV=this.targetSize(),{maxMacroblocks:tV}=this.levelLimits(),pV=tV/this.config.maxMacroblocks,fV=function(VV){const XV={width:VV.width,height:VV.height,bitrate:VV.bitrate,framerate:VV.maxFps},PV=[],tV=[VV.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],pV=VV.preferQualityLatency?CV:UV;for(const fV of tV)for(const VV of sV)for(const tV of YV)for(const IV of pV)PV.push({config:{...XV,codec:VV,hardwareAcceleration:fV,bitrateMode:tV,latencyMode:IV,avc:{format:"avc"}},containerCodec:"avc"});return PV.push({config:{...XV,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),PV}({...PV,bitrate:Math.round(nV(this.config,PV,pV)*XV/this.config.maxFps),maxFps:XV,...this.encoderPreference});let IV=null,SV=0;for(let cV=this.firstViableCandidate;cV<fV.length&&null===IV;cV++){const VV=await VideoEncoder.isConfigSupported(fV[cV].config).catch((VV=>(console.warn("VideoEncoder.isConfigSupported threw.",fV[cV].config,VV),null)));null!==VV&&void 0!==VV&&VV.supported&&(IV=fV[cV],SV=cV,this.firstViableCandidate=cV)}if(null===IV)return void this.markUnavailable(`No supported encoder config at ${PV.width}x${PV.height}`);const gV=new VideoEncoder({output:(VV,XV)=>{this.onEncoderOutput(VV,XV,jV)},error:VV=>{this.failEncoder(jV,VV.message)}}),jV={encoder:gV,candidates:fV,candidateIndex:SV,candidate:IV,size:PV,fps:XV,maxMacroblocks:tV,sentMismatchedFrame:!1};this.active=jV,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=Wf(this.rebuildDueMs,VV)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{gV.configure(IV.config)}catch(ZV){return void this.failEncoder(jV,ZV instanceof Error?ZV.message:String(ZV))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return bV(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(VV,XV){console.error("Session replay encoder failed.",VV.candidate.config,XV),this.active===VV&&(this.active=null,"closed"!==VV.encoder.state&&VV.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(VV,XV,PV){var tV;let pV=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const fV=null===(tV=VV[XV])||void 0===tV?void 0:tV.config.hardwareAcceleration;if(!("prefer-hardware"===fV&&PV||"no-preference"!==fV&&pV))return XV+1;for(let IV=XV+1;IV<VV.length;IV++)if(VV[IV].config.hardwareAcceleration!==fV)return IV;return VV.length}(VV.candidates,VV.candidateIndex,VV.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${XV}`))}stopVideo(VV){if(this.unavailable)return;const XV=this.active;this.active=null,null!==XV&&"closed"!==XV.encoder.state&&XV.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(VV)}markUnavailable(VV){console.warn(`Session replay video stopped: ${VV}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:VV})}))}maybePostStats(VV){var XV,PV,tV,pV;const fV=VV-this.statsWindowStartMs;if(fV<5e3)return;const IV=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:fV,qualityLevel:this.quality.getLevelIndex(),codec:null!==(XV=null===IV||void 0===IV?void 0:IV.candidate.config.codec)&&void 0!==XV?XV:null,hardwareAcceleration:null!==(PV=null===IV||void 0===IV?void 0:IV.candidate.config.hardwareAcceleration)&&void 0!==PV?PV:null,encodeWidth:null!==(tV=null===IV||void 0===IV?void 0:IV.size.width)&&void 0!==tV?tV:0,encodeHeight:null!==(pV=null===IV||void 0===IV?void 0:IV.size.height)&&void 0!==pV?pV:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=VV}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let af=null,zf=0;function uf(VV){let XV=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(VV,{transfer:XV})}self.onmessage=VV=>{const XV=VV.data;switch(XV.type){case"init":af=new df(XV.videoConfig,XV.partPlan,XV.cssSize,uf,XV.encoderPreference,XV.journalRecordingId&&jV.supported?{recordingId:XV.journalRecordingId,journal:new jV}:null);break;case"frame":if(null===af){console.warn("Session replay video worker got a frame before its pipeline started"),XV.image.close();break}!function(VV,XV,PV,tV,pV){if(XV instanceof VideoFrame)return void VV.handleFrame(XV,tV,pV);let fV;try{fV=new VideoFrame(XV,{timestamp:PV})}catch(IV){return 0===zf++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",IV),void(30===zf&&VV.stopVideo(`Bitmap frames keep failing: ${IV instanceof Error?IV.message:String(IV)}`))}finally{XV.close()}zf=0,VV.handleFrame(fV,tV,pV)}(af,XV.image,XV.timestampUs,XV.wb,XV.captureFps);break;case"resize":af.resize(XV.cssSize);break;case"health":af.updateHealth(XV.gameFps,XV.pingMs);break;case"hidden":af.setHidden(XV.hidden);break;case"flush":af.flushSegment();break;case"cut":af.cutAtNextFrame();break;case"gameJoined":af.gameJoined()}}})();', "Worker", void 0, PV.p + "sessionReplayVideo.worker.af89ca1c.worker.js")
    }

    function ZX(VV) {
      return Math.max(2, 2 * Math.floor(VV / 2))
    }

    function cX(VV) {
      return Math.ceil(VV.width / 16) * Math.ceil(VV.height / 16)
    }
    class bX {
      constructor(VV) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / VV
      }
      setMaxFps(VV) {
        const XV = 1e3 / VV;
        this.nextDueMs += XV - this.intervalMs, this.intervalMs = XV
      }
      shouldKeep(VV) {
        return !(VV < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = VV - this.nextDueMs > this.intervalMs ? VV + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class kX {
      constructor(VV, XV, PV) {
        this.budgetMsPerSecond = VV, this.minFps = XV, this.smoothedCostMs = PV
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(VV) {
        const XV = this.paused ? .5 : .05;
        this.smoothedCostMs += (VV - this.smoothedCostMs) * XV
      }
      maxFps(VV) {
        return this.paused ? .1 : Math.min(VV, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class LX {
      static isSupported() {
        const VV = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== VV && "requestFrame" in VV.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(VV, XV, PV) {
        this.onFrame = XV, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = VV.captureStream(0);
        const tV = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in tV ? tV : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(PV), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const VV of this.stream.getTracks()) VV.stop();
        this.video.srcObject = null
      }
    }
    class TX {
      constructor(VV, XV, PV, tV, pV) {
        this.worker = VV, this.grab = tV, this.events = pV, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = PV.msPerSecond, this.frameCostFloorMs = PV.frameCostFloorMs, this.budget = new kX(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = XV, this.captureFps = this.budgetedFps(), this.frameLimiter = new bX(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(VV) {
        if (this.stop(), this.render = VV, "stream" === this.grab.path) {
          const XV = new LX(VV.canvas, (VV => {
            this.onStreamFrame(VV)
          }), (VV => {
            this.stream === XV && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${VV instanceof Error?VV.message:String(VV)}`))
          }));
          this.stream = XV
        }
      }
      stop() {
        var VV;
        this.render = null, this.pendingGrab = null, null === (VV = this.stream) || void 0 === VV || VV.close(), this.stream = null
      }
      setMaxFps(VV) {
        this.wantedFps = VV, this.applyFps()
      }
      onAfterRender() {
        const VV = performance.timeOrigin + performance.now(),
          XV = this.render;
        if (null === XV) return;
        const PV = performance.now();
        if (null !== this.pendingGrab) {
          if (PV - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(VV)) return;
        const tV = {
          startMs: PV,
          timestampUs: Math.round(1e3 * VV),
          wb: {
            width: XV.canvas.width,
            height: XV.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, tV) : "bitmap" === this.grab.path ? this.grabBitmap(XV.canvas, tV) : this.grabVideoFrame(XV.canvas, tV)
      }
      requestStreamFrame(VV, XV) {
        this.pendingGrab = XV;
        try {
          VV.request()
        } catch (PV) {
          return this.pendingGrab = null, void this.grabFailed(PV)
        }
        XV.syncMs = performance.now() - XV.startMs
      }
      grabVideoFrame(VV, XV) {
        let PV;
        try {
          PV = new VideoFrame(VV, {
            timestamp: XV.timestampUs
          })
        } catch (tV) {
          return void this.grabFailed(tV)
        }
        this.deliver(PV, XV), this.recordCost(Math.max(2 * (performance.now() - XV.startMs), this.frameCostFloorMs))
      }
      grabBitmap(VV, XV) {
        const PV = this.grab.cssSize(),
          tV = function(VV, XV, PV) {
            const tV = XV.width * XV.height < VV.width * VV.height ? XV : VV;
            let pV = ZX(Math.max(tV.width, 64)),
              fV = ZX(Math.max(tV.height, 64));
            if (cX({
                width: pV,
                height: fV
              }) > PV) {
              const VV = pV,
                XV = fV;
              for (pV = ZX(pV * Math.sqrt(16 * PV * 16 / (pV * fV))), fV = ZX(pV * XV / VV); cX({
                  width: pV,
                  height: fV
                }) > PV;) pV -= 2, fV = ZX(pV * XV / VV)
            }
            return {
              width: pV,
              height: fV
            }
          }(0 === PV.width ? XV.wb : PV, XV.wb, this.grab.maxMacroblocks);
        this.pendingGrab = XV, createImageBitmap(VV, {
          resizeWidth: tV.width,
          resizeHeight: tV.height,
          resizeQuality: "low"
        }).then((VV => {
          this.pendingGrab === XV ? (this.pendingGrab = null, this.deliverMeasured(VV, XV)) : VV.close()
        }), (VV => {
          this.pendingGrab === XV && (this.pendingGrab = null, this.grabFailed(VV))
        })), XV.syncMs = performance.now() - XV.startMs
      }
      onStreamFrame(VV) {
        const XV = this.pendingGrab;
        if (null === XV) return;
        this.pendingGrab = null;
        const PV = performance.now();
        let tV;
        try {
          tV = new VideoFrame(VV, {
            timestamp: XV.timestampUs
          })
        } catch (pV) {
          return void this.grabFailed(pV)
        }
        XV.syncMs += performance.now() - PV, this.deliverMeasured(tV, XV)
      }
      deliverMeasured(VV, XV) {
        const PV = performance.now();
        this.deliver(VV, XV), this.recordCost(Math.max(XV.syncMs + performance.now() - PV, this.frameCostFloorMs))
      }
      deliver(VV, XV) {
        const PV = {
          type: "frame",
          image: VV,
          timestampUs: XV.timestampUs,
          wb: XV.wb,
          captureFps: XV.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(PV, [VV])
        } catch (tV) {
          return VV.close(), void this.grabFailed(tV)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(VV) {
        this.budget.record(VV), this.applyFps()
      }
      grabFailed(VV) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", VV);
        !(VV instanceof DOMException && "InvalidStateError" === VV.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${VV instanceof Error?VV.message:String(VV)}`))
      }
      applyFps() {
        const VV = this.budgetedFps();
        if (VV === this.captureFps) return;
        this.captureFps = VV, this.frameLimiter.setMaxFps(VV);
        const XV = this.budgetMsPerSecond > 0 && this.budget.paused;
        XV !== this.paused && (this.paused = XV, this.events.pausedChanged(XV, this.budget.averageCostMs), XV && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var wX = PV(1470);
    class nX {
      constructor(VV) {
        this.events = VV, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var VV;
        const XV = (0, wX.O)().gameRender();
        if (null === XV || XV.canvas === this.canvas) return XV;
        const PV = null !== this.canvas;
        return this.canvas = XV.canvas, this.observe(XV.canvas, null !== (VV = XV.contextEvents) && void 0 !== VV ? VV : XV.canvas), PV ? this.events.onCanvasSwapped(XV) : this.events.onFirstCanvas(XV), XV
      }
      stop() {
        var VV, XV;
        null === (VV = this.resizeObserver) || void 0 === VV || VV.disconnect(), null === (XV = this.listeners) || void 0 === XV || XV.abort()
      }
      observe(VV, XV) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: PV
        } = this.listeners;
        XV.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: PV
        }), XV.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: PV
        });
        const tV = VV.getBoundingClientRect();
        this.size = {
          width: Math.round(tV.width),
          height: Math.round(tV.height)
        }, this.resizeObserver = new ResizeObserver((VV => {
          const XV = VV[VV.length - 1].contentRect,
            PV = {
              width: Math.round(XV.width),
              height: Math.round(XV.height)
            };
          0 !== PV.width && 0 !== PV.height && (this.size = PV, this.events.onResized(PV))
        })), this.resizeObserver.observe(VV)
      }
    }
    const eX = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      sX = 12e4;
    class YX extends Error {
      constructor(VV, XV) {
        super(XV), this.reason = VV
      }
    }
    class UX {
      constructor(VV, XV, PV, tV, pV) {
        this.access = VV, this.uploadToken = XV, this.transport = PV, this.callbacks = tV, this.options = pV, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(VV) {
        return this.segments.has(VV)
      }
      open(VV, XV) {
        this.segments.set(VV, {
          journalId: VV,
          sequence: XV,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(VV, XV) {
        const PV = this.segments.get(VV);
        if (void 0 !== PV) {
          PV.parts.push(XV), PV.bytes += XV.bytes.byteLength, !PV.cut && null === PV.totalParts && PV.bytes > this.options.maxHeldBytes / 2 && (PV.cut = !0, this.callbacks.cut());
          for (const VV of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(VV, "byteCap"), this.downUntilMs = this.options.nowMs() + sX
          }
          this.pump()
        }
      }
      close(VV, XV) {
        const PV = this.segments.get(VV);
        void 0 !== PV && (PV.totalParts = XV, this.pump())
      }
      forget(VV) {
        this.segments.delete(VV)
      }
      releaseAll() {
        for (const VV of this.segments.values()) VV.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: VV.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let VV = 0;
        for (const XV of this.segments.values()) VV += XV.bytes;
        return VV
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let XV = this.nextWork(); null !== XV; XV = this.nextWork()) try {
            await this.advance(XV)
          } catch (VV) {
            const PV = VV instanceof YX ? VV.reason : "unreachable",
              tV = "unreachable" === PV || "refused" === PV;
            console.warn(`Session replay part joiner failed on video segment ${XV.sequence}; uploading ${tV?"every held segment":"it"} straight to storage.`, VV), "unreachable" === PV && (this.downUntilMs = this.options.nowMs() + sX);
            for (const pV of tV ? [...this.segments.values()] : [XV]) this.handBack(pV, PV)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const VV of this.segments.values())
          if (VV.sentParts < VV.parts.length || VV.totalParts === VV.parts.length) return VV;
        return null
      }
      async advance(VV) {
        if (VV.sentParts < VV.parts.length) return this.expectHeld(await this.sendPart(VV, VV.parts[VV.sentParts])), void VV.sentParts++;
        for (let XV = 0; this.owns(VV.journalId); XV++) {
          const PV = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: VV.sequence,
            parts: VV.parts.length
          })));
          if (!this.owns(VV.journalId)) return;
          if ("stored" === PV.outcome && PV.stored.parts === VV.parts.length) return this.segments.delete(VV.journalId), void this.callbacks.stored(VV.journalId, VV.sequence, PV.stored);
          if ("missing" !== PV.outcome || XV >= 2) throw this.failure(PV);
          for (const XV of PV.parts) {
            if (!this.owns(VV.journalId)) return;
            const PV = VV.parts[XV];
            if (void 0 === PV) throw new YX("missing", `the joiner asked for part ${XV} of ${VV.parts.length}`);
            this.expectHeld(await this.sendPart(VV, PV))
          }
        }
      }
      sendPart(VV, XV) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: VV.sequence,
          index: XV.index,
          meta: {
            ...XV.meta,
            startMs: Math.round(XV.meta.startMs),
            endMs: Math.round(XV.meta.endMs)
          },
          completeUntilUs: XV.completeUntilUs
        }, XV.bytes)))
      }
      expectHeld(VV) {
        if ("buffered" !== VV.outcome) throw this.failure(VV)
      }
      failure(VV) {
        if ("refused" === VV.outcome) return this.refused = !0, new YX("refused", `refused: ${VV.reason}`);
        const XV = "stored" === VV.outcome ? "shortStored" : "missing" === VV.outcome ? "missing" : "closed";
        return new YX(XV, `answered ${VV.outcome}`)
      }
      async request(VV) {
        for (let PV = 1;; PV++) {
          try {
            return await VV()
          } catch (XV) {
            if (PV >= 3) throw XV
          }
          await this.options.wait(1e3 * 2 ** (PV - 1))
        }
      }
      handBack(VV, XV) {
        this.segments.delete(VV.journalId) && (this.stats.handBacks[XV]++, this.callbacks.handBack(VV.journalId, VV.sequence, VV.parts, VV.totalParts))
      }
    }
    const CX = aV.c;
    class lX {
      constructor(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = VV, this.uploadToken = XV, this.nextTelemetrySequence = PV, this.queuedDomAfter = tV, this.nowMs = pV, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(VV, XV, PV, tV, pV) {
        const fV = this.segment(VV, XV, PV, tV);
        if (void 0 === pV) return void this.request(fV, 0);
        const IV = pV.then((() => {
          this.stopped || this.segments.get(OX(VV, XV)) !== fV || fV.requested || this.request(fV, 0), this.videoDue === IV && (this.videoDue = null)
        }));
        this.videoDue = IV
      }
      async takeDom(VV) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, VV);
        const XV = this.dom;
        if ((null === XV || void 0 === XV ? void 0 : XV.sequence) !== VV) return;
        this.dom = null;
        const PV = await XV.upload;
        return void 0 !== PV && EX(PV, this.nowMs()) ? PV.upload : void 0
      }
      async get(VV, XV, PV, tV, pV) {
        const fV = this.segment(VV, XV, PV, pV),
          IV = fV.requests.find((VV => tV >= VV.first && tV < VV.end));
        if (void 0 === this.valid(fV, tV) && void 0 !== IV) {
          const VV = await IV.answer.catch((() => null));
          if (null !== VV && "rejected" in VV) return VV
        }
        let SV = this.valid(fV, tV);
        if (void 0 === SV) {
          const VV = await this.request(fV, tV).answer;
          if ("rejected" in VV) return VV;
          SV = VV[0]
        }
        return SV
      }
      takeTelemetry(VV) {
        const XV = this.telemetry;
        if ((null === XV || void 0 === XV ? void 0 : XV.sequence) === VV) return this.telemetry = null, EX(XV.Zg, this.nowMs()) ? XV.Zg.target : void 0
      }
      peek(VV, XV, PV) {
        const tV = this.segments.get(OX(VV, XV));
        return void 0 === tV ? void 0 : this.valid(tV, PV)
      }
      expire(VV, XV, PV) {
        const tV = this.segments.get(OX(VV, XV)),
          pV = null === tV || void 0 === tV ? void 0 : tV.Zg.get(PV);
        if (void 0 !== tV && void 0 !== pV)
          for (const [fV, IV] of tV.Zg) IV.expiresAtMs <= pV.expiresAtMs && tV.Zg.delete(fV)
      }
      stop() {
        this.stopped = !0
      }
      forget(VV, XV) {
        this.segments.delete(OX(VV, XV))
      }
      segment(VV, XV, PV, tV) {
        const pV = OX(VV, XV);
        let fV = this.segments.get(pV);
        return void 0 === fV && (fV = {
          kind: VV,
          sequence: XV,
          contentType: PV,
          slots: tV,
          Zg: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(pV, fV)), fV
      }
      valid(VV, XV) {
        const PV = VV.Zg.get(XV);
        return void 0 !== PV && EX(PV, this.nowMs()) ? PV.target : void 0
      }
      telemetryToAskFor() {
        const VV = this.nextTelemetrySequence(),
          XV = this.telemetry;
        return this.telemetryAsked === VV || null !== XV && XV.sequence === VV && EX(XV.Zg, this.nowMs()) ? null : VV
      }
      domToAskFor() {
        var VV;
        const XV = this.queuedDomAfter(this.domTaken);
        return null === XV || XV.sequence === (null === (VV = this.dom) || void 0 === VV ? void 0 : VV.sequence) ? null : XV
      }
      request(VV, XV) {
        const PV = XV < VV.slots.count ? VV.slots.count : XV + 1,
          tV = this.nowMs();
        VV.requested = !0;
        const pV = "video" === VV.kind ? this.telemetryToAskFor() : null;
        null !== pV && (this.telemetryAsked = pV);
        const fV = "video" === VV.kind ? this.domToAskFor() : null,
          IV = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: VV.kind,
            sequence: VV.sequence,
            contentType: VV.contentType,
            parts: {
              first: XV,
              count: PV - XV,
              maxBytes: VV.slots.maxBytes
            },
            ...null === pV ? {} : {
              nextTelemetry: {
                sequence: pV,
                maxBytes: CX
              }
            },
            ...null === fV ? {} : {
              dom: fV
            }
          });
        if (null !== fV) {
          const VV = IV.then((VV => {
            if ("rejected" in VV || void 0 === VV.domUpload) return;
            const {
              expiresInSecs: XV,
              ...PV
            } = VV.domUpload;
            return {
              upload: PV,
              expiresAtMs: tV + 1e3 * XV
            }
          }), (() => {
            var VV;
            (null === (VV = this.dom) || void 0 === VV ? void 0 : VV.sequence) === fV.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: fV.sequence,
            upload: VV
          }
        }
        const SV = IV.then((PV => {
            var fV, IV;
            if ("rejected" in PV) return PV;
            const SV = tV + 1e3 * PV.expiresInSecs;
            PV.targets.forEach(((PV, tV) => {
              VV.Zg.set(XV + tV, {
                target: PV,
                expiresAtMs: SV
              })
            }));
            return null !== pV && pV >= this.nextTelemetrySequence() && (null !== (fV = null === (IV = this.telemetry) || void 0 === IV ? void 0 : IV.sequence) && void 0 !== fV ? fV : -1) <= pV && void 0 !== PV.telemetryTarget && (this.telemetry = {
              sequence: pV,
              Zg: {
                target: PV.telemetryTarget,
                expiresAtMs: SV
              }
            }), PV.targets
          })),
          gV = {
            first: XV,
            end: PV,
            answer: SV
          };
        VV.requests.push(gV);
        const jV = () => {
          VV.requests.splice(VV.requests.indexOf(gV), 1), null !== pV && this.telemetryAsked === pV && (this.telemetryAsked = null)
        };
        return SV.then(jV, jV), gV
      }
    }

    function EX(VV, XV) {
      return VV.expiresAtMs - 6e4 > XV
    }

    function OX(VV, XV) {
      return `${VV}:${XV}`
    }
    const FX = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function KX(VV) {
      return new Promise((XV => {
        const PV = () => {
            clearTimeout(tV), window.removeEventListener("online", PV), XV()
          },
          tV = setTimeout(PV, VV);
        window.addEventListener("online", PV)
      }))
    }
    const rX = ["video", "dom"],
      WX = "video",
      dX = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      aX = "an earlier part of its segment was dropped",
      iX = new Set([403, 408, 409, 429]),
      zX = new Set(["RequestTimeout", "IncompleteBody"]);
    class uX {
      constructor(VV, XV, PV, tV) {
        this.transport = VV, this.uploadToken = XV, this.options = PV, this.callbacks = tV, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new lX(VV, XV, (() => {
          var VV;
          return null !== (VV = this.nextSequence.get("telemetry")) && void 0 !== VV ? VV : 0
        }), (VV => {
          const XV = this.queue.find((XV => "dom" === XV.kind && XV.sequence > VV));
          return void 0 === XV ? null : {
            sequence: XV.sequence,
            byteLength: XV.bytes.byteLength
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
        return this.queue.map((VV => {
          let {
            kind: XV,
            sequence: PV,
            meta: tV
          } = VV;
          return {
            kind: XV,
            sequence: PV,
            meta: tV
          }
        }))
      }
      openSegment(VV, XV, PV, tV) {
        const pV = this.takeSequence(VV);
        return this.prefetchTargets(VV, pV, XV, PV, tV), pV
      }
      prefetchTargets(VV, XV, PV, tV, pV) {
        this.stopped || this.targets.prefetch(VV, XV, PV, tV, pV)
      }
      peekTarget(VV, XV, PV) {
        return this.targets.peek(VV, XV, PV)
      }
      closeSegment(VV, XV) {
        this.targets.forget(VV, XV), VV === WX && this.brokenSegments.delete(XV)
      }
      enqueue(VV) {
        var XV, PV, tV;
        const pV = null !== (XV = null !== (PV = null === (tV = VV.part) || void 0 === tV ? void 0 : tV.sequence) && void 0 !== PV ? PV : VV.sequence) && void 0 !== XV ? XV : null;
        if (this.stopped) return this.callbacks.onDropped(VV, "uploader stopped", pV), null;
        if (null !== pV && VV.kind === WX && this.brokenSegments.has(pV)) return this.callbacks.onDropped(VV, aX, pV), null;
        "still" === VV.kind && this.removeQueued(VV.kind);
        const fV = {
            ...VV,
            sequence: null !== pV && void 0 !== pV ? pV : this.takeSequence(VV.kind)
          },
          IV = this.queue.findIndex(((XV, PV) => (PV > 0 || !this.uploadInFlight) && dX[XV.kind] > dX[VV.kind]));
        return this.queue.splice(-1 === IV ? this.queue.length : IV, 0, fV), this.queuedBytes += VV.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(fV) ? fV.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const VV of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= VV.bytes.byteLength, this.callbacks.onDropped(VV, "uploader stopped", VV.sequence)
      }
      takeSequence(VV) {
        var XV;
        const PV = null !== (XV = this.nextSequence.get(VV)) && void 0 !== XV ? XV : 0;
        return this.nextSequence.set(VV, PV + 1), PV
      }
      removeQueued(VV) {
        for (let XV = this.queue.length - 1; XV >= (this.uploadInFlight ? 1 : 0); XV--)
          if (this.queue[XV].kind === VV) {
            const [VV] = this.queue.splice(XV, 1);
            this.queuedBytes -= VV.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const VV of rX)
          for (const XV of [!1, !0])
            for (let PV = this.uploadInFlight ? 1 : 0; PV < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const tV = this.queue[PV];
              if (tV.kind !== VV || !0 === tV.dropLast && !XV) {
                PV++;
                continue
              }
              const [pV] = this.queue.splice(PV, 1);
              this.queuedBytes -= pV.bytes.byteLength, this.callbacks.onDropped(pV, "backlog over cap", pV.sequence), this.segmentBroken(pV)
            }
      }
      segmentBroken(VV) {
        if (void 0 !== VV.part && VV.kind === WX) {
          this.brokenSegments.add(VV.sequence);
          for (let XV = this.queue.length - 1; XV >= (this.uploadInFlight ? 1 : 0); XV--) {
            const PV = this.queue[XV];
            PV.kind === WX && void 0 !== PV.part && PV.sequence === VV.sequence && (this.queue.splice(XV, 1), this.queuedBytes -= PV.bytes.byteLength, this.callbacks.onDropped(PV, aX, PV.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const VV = this.queue[0];
            this.uploadInFlight = !0;
            const XV = await this.upload(VV);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= VV.bytes.byteLength, "uploaded" !== XV.type ? (this.callbacks.onDropped(VV, XV.reason, VV.sequence), this.segmentBroken(VV), "refused" !== XV.type || this.stopped || "telemetry" !== VV.kind || (console.warn(`Session replay uploads refused (${XV.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(XV.reason))) : this.callbacks.onUploaded(VV, VV.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(VV) {
        let XV = null,
          PV = 0;
        for (let pV = 1;; pV++) {
          try {
            if (null === XV) {
              const PV = await this.requestTarget(VV);
              if ("rejected" in PV) {
                if (!PV.retryable) return {
                  type: "refused",
                  reason: PV.reason
                };
                throw new Error(`rejected for now: ${PV.reason}`)
              }
              XV = PV
            }
            try {
              "put" === XV.type ? await this.transport.put(XV.url, VV.bytes, VV.contentType, XV.ifNoneMatch) : await this.transport.post(XV.target, VV.bytes, VV.contentType)
            } catch (tV) {
              if (tV instanceof mV.b && null !== tV.status && tV.status < 500 && !iX.has(tV.status) && (null === tV.storageCode || !zX.has(tV.storageCode))) return console.warn(`Session replay ${VV.kind} segment ${VV.sequence} refused by storage:`, tV), {
                type: "dropped",
                reason: tV.message
              };
              throw tV
            }
            return {
              type: "uploaded"
            }
          } catch (tV) {
            const pV = tV instanceof Error ? tV.message : String(tV),
              fV = void 0 === VV.part ? "" : ` part ${VV.part.index}`;
            if (console.warn(`Session replay ${VV.kind} segment ${VV.sequence}${fV} upload failed:`, tV), tV instanceof mV.b && (403 === tV.status && (XV = null, void 0 !== VV.part && this.targets.expire(VV.kind, VV.sequence, VV.part.index)), ++PV >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: pV
            }
          }
          const fV = Math.min(3e4, this.options.baseBackoffMs * 2 ** (pV - 1));
          if (await this.options.wait(fV * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(VV) {
        const {
          part: XV
        } = VV;
        if (void 0 !== XV) {
          const PV = await this.targets.get(VV.kind, VV.sequence, VV.contentType, XV.index, XV.slots);
          return "rejected" in PV ? PV : {
            type: "post",
            target: PV
          }
        }
        const PV = "dom" === VV.kind ? await this.targets.takeDom(VV.sequence) : void 0;
        if (void 0 !== PV) return {
          type: "put",
          url: PV.uploadUrl,
          ifNoneMatch: PV.ifNoneMatch
        };
        const tV = "telemetry" === VV.kind && VV.bytes.byteLength <= CX ? this.targets.takeTelemetry(VV.sequence) : void 0;
        if (void 0 !== tV) return {
          type: "post",
          target: tV
        };
        const pV = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: VV.kind,
          sequence: VV.sequence,
          contentType: VV.contentType,
          byteLength: VV.bytes.byteLength
        });
        return "rejected" in pV ? pV : {
          type: "put",
          url: pV.uploadUrl,
          ifNoneMatch: pV.ifNoneMatch
        }
      }
    }
    class vX {
      constructor(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = VV, this.slots = XV, this.manifest = PV, this.journal = tV, this.cut = pV, this.joiner = fV, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(VV, XV) {
        switch (VV.type) {
          case "videoSegmentOpened": {
            var PV, tV;
            if (null !== (PV = this.joiner) && void 0 !== PV && PV.accepting) {
              var pV;
              const XV = this.uploader.takeSequence("video");
              this.joiner.open(VV.journalId, XV), this.openJournalId = VV.journalId, null === (pV = this.journal) || void 0 === pV || pV.videoQueued(VV.journalId, XV);
              break
            }
            const fV = this.uploader.openSegment("video", "video/mp4", this.slots, XV);
            this.segments.set(VV.journalId, {
              sequence: fV,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = VV.journalId, null === (tV = this.journal) || void 0 === tV || tV.videoQueued(VV.journalId, fV);
            break
          }
          case "videoPart": {
            var fV;
            if (null !== (fV = this.joiner) && void 0 !== fV && fV.owns(VV.journalId)) {
              const {
                index: XV,
                bytes: PV,
                meta: tV,
                completeUntilUs: pV,
                completeUntilIndex: fV
              } = VV;
              this.joiner.addPart(VV.journalId, {
                index: XV,
                bytes: PV,
                meta: tV,
                completeUntilUs: pV,
                completeUntilIndex: fV
              });
              break
            }
            const XV = this.segments.get(VV.journalId);
            void 0 !== XV && this.enqueuePart(VV.journalId, XV.sequence, VV);
            break
          }
          case "videoSegmentClosed": {
            var IV;
            if (null !== (IV = this.joiner) && void 0 !== IV && IV.owns(VV.journalId)) {
              var SV;
              if (this.openJournalId === VV.journalId && (this.openJournalId = null), VV.parts > 0) this.joiner.close(VV.journalId, VV.parts);
              else this.joiner.forget(VV.journalId), null === (SV = this.journal) || void 0 === SV || SV.videoSettled(VV.journalId);
              break
            }
            const XV = this.segments.get(VV.journalId);
            if (void 0 === XV) break;
            XV.totalParts = VV.parts, this.openJournalId === VV.journalId && (this.openJournalId = null), this.maybeDone(VV.journalId, XV);
            break
          }
        }
      }
      joinedStored(VV, XV, PV) {
        this.manifest.setVideoSegment(XV, PV.meta, null), this.storedWhole.set(XV, VV)
      }
      joinedHandedBack(VV, XV, PV, tV) {
        const pV = {
          sequence: XV,
          settledParts: 0,
          totalParts: tV,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(VV, pV), this.uploader.prefetchTargets("video", XV, "video/mp4", this.slots);
        for (const fV of PV) this.enqueuePart(VV, XV, fV)
      }
      enqueuePart(VV, XV, PV) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: PV.bytes,
          meta: {
            type: "video",
            meta: PV.meta,
            journalId: VV,
            index: PV.index,
            completeUntilUs: PV.completeUntilUs,
            completeUntilIndex: PV.completeUntilIndex
          },
          part: {
            sequence: XV,
            index: PV.index,
            slots: this.slots
          }
        })
      }
      landed(VV, XV) {
        if (null !== VV.completeUntilUs && VV.meta.endMs > VV.meta.startMs) {
          var PV, tV;
          const pV = this.segments.get(VV.journalId);
          void 0 !== pV && (pV.landedParts = VV.index + 1), this.manifest.setVideoSegment(XV, VV.meta, VV.index + 1), null === (PV = this.journal) || void 0 === PV || PV.videoPartLanded(VV.journalId, {
            partsLanded: VV.index + 1,
            completeUntilUs: VV.completeUntilUs,
            meta: VV.meta
          }, null !== (tV = VV.completeUntilIndex) && void 0 !== tV ? tV : 0)
        }
        this.settled(VV)
      }
      dropped(VV) {
        this.settled(VV), VV.journalId === this.openJournalId && VV.journalId !== this.cutJournalId && (this.cutJournalId = VV.journalId, this.cut())
      }
      listed(VV, XV) {
        if (null !== XV)
          for (const [tV, pV] of this.segments) pV.sequence === VV && (pV.listedParts = Math.max(pV.listedParts, XV), this.maybeDone(tV, pV));
        else {
          const XV = this.storedWhole.get(VV);
          var PV;
          void 0 !== XV && (this.storedWhole.delete(VV), null === (PV = this.journal) || void 0 === PV || PV.videoSettled(XV))
        }
      }
      settled(VV) {
        const XV = this.segments.get(VV.journalId);
        void 0 !== XV && (XV.settledParts++, this.maybeDone(VV.journalId, XV))
      }
      maybeDone(VV, XV) {
        if (null === XV.totalParts || XV.settledParts < XV.totalParts) return;
        const PV = XV.listedParts >= XV.landedParts;
        var tV, pV;
        XV.uploaded || (XV.uploaded = !0, this.uploader.closeSegment("video", XV.sequence), PV || null === (tV = this.journal) || void 0 === tV || tV.videoUploaded(VV));
        PV && (this.segments.delete(VV), null === (pV = this.journal) || void 0 === pV || pV.videoSettled(VV))
      }
    }
    var DX = PV(4663),
      BX = PV(6026);
    class QX {
      constructor(VV, XV) {
        this.deps = VV, this.videoStatus = XV, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new nX({
          onFirstCanvas: VV => {
            void 0 === VV.noVideo ? this.attachToCanvas(VV) : "recorded" === this.videoStatus && (this.deps.debug.videoUnavailableReason = VV.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: VV => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== VV.noVideo ? this.videoUnavailable(VV.noVideo) : null !== this.capture && (this.capture.start(VV), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: VV => {
            this.postToWorker({
              type: "resize",
              cssSize: VV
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
      attachToCanvas(VV) {
        if (null !== this.deps.videoConfig && "recorded" === this.videoStatus) try {
          this.startVideo(VV, this.deps.videoConfig)
        } catch (XV) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", XV), this.videoUnavailable(`video couldn't start: ${XV instanceof Error?XV.message:String(XV)}`)
        }
      }
      startVideo(VV, XV) {
        var PV, tV, pV;
        const fV = new jX,
          IV = (0, FV.p)(XV),
          SV = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          gV = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => jV), SV),
          jV = new vX(this.deps.uploader, IV, this.deps.manifest, this.deps.journal, SV, gV);
        fV.onmessage = VV => {
          this.onWorkerMessage(VV.data, jV)
        }, fV.onerror = VV => {
          console.error("Session replay video worker error.", VV.message), this.worker === fV && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${VV.message||"it didn't load"}`))
        }, this.worker = fV, this.uploads = jV, this.joiner = gV, this.deps.debug.joiner = null !== (PV = null === gV || void 0 === gV ? void 0 : gV.stats) && void 0 !== PV ? PV : null, this.videoStarted = !0, this.deps.stills.start();
        const ZV = (0, hV.getOperatingSystem)(),
          cV = (0, oV.d)();
        this.postToWorker({
          type: "init",
          videoConfig: XV,
          partPlan: {
            ...IV,
            partDurationMs: XV.partDurationMs,
            keyframeIntervalMs: XV.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: XV.softwareEncoderPlatforms.includes(ZV),
            preferQualityLatency: "ios" === ZV
          },
          journalRecordingId: null !== (tV = null === (pV = this.deps.journal) || void 0 === pV ? void 0 : pV.recordingId) && void 0 !== tV ? tV : null
        });
        const bV = function(VV, XV, PV, tV) {
          const pV = tV && VV.streamGrabEngines.includes(PV) ? "stream" : VV.videoFrameGrabPlatforms.includes(XV) ? "videoFrame" : "bitmap";
          return {
            path: pV,
            frameCostFloorMs: Math.max(VV.captureFrameCostFloorMs, "stream" === pV ? 2.5 : 0, "ios" === XV ? 3.5 : 0)
          }
        }(XV, ZV, cV, LX.isSupported() && !VV.renderer.endsWith("webgpu"));
        this.capture = new TX(fV, XV.maxFps, {
          msPerSecond: XV.captureBudgetMsPerSecond,
          frameCostFloorMs: bV.frameCostFloorMs
        }, {
          path: bV.path,
          maxMacroblocks: XV.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: VV => {
            this.endVideo(), this.videoStopped("stopped_error", VV)
          },
          pausedChanged: BX.h
        }), this.capture.start(VV)
      }
      createJoiner(VV, XV, PV) {
        return new UX(VV, this.deps.recording.uploadToken, new XX(VV.url), {
          stored: (VV, PV, tV) => {
            XV().joinedStored(VV, PV, tV), this.deps.pageExit.segmentLanded()
          },
          handBack: (VV, PV, tV, pV) => {
            XV().joinedHandedBack(VV, PV, tV, pV)
          },
          cut: PV
        }, {
          wait: KX,
          nowMs: Date.now,
          maxHeldBytes: eX[this.deps.platformType]
        })
      }
      onWorkerMessage(VV, XV) {
        var PV, tV, pV, fV;
        switch (VV.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            XV.onWorkerMessage(VV, "videoSegmentOpened" === VV.type ? null === (PV = this.deps.dom()) || void 0 === PV ? void 0 : PV.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(VV, document.hidden);
            break;
          case "stats":
            pV = this.deps.debug, fV = VV.stats, pV.workerStats.push(fV), pV.workerStats.length > 120 && pV.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(VV.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = VV.level, null === (tV = this.capture) || void 0 === tV || tV.setMaxFps(VV.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, rV.d)(),
              level: VV.level,
              maxFps: VV.maxFps,
              reason: VV.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${VV.level} (${VV.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(VV.reason)
        }
      }
      videoUnavailable(VV) {
        var XV, PV;
        null === (XV = this.capture) || void 0 === XV || XV.stop(), this.capture = null, null === (PV = this.worker) || void 0 === PV || PV.terminate(), this.worker = null, this.videoStopped("stopped_error", VV)
      }
      videoStopped(VV, XV) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = XV, "stopped_error" === VV && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(VV, XV))
      }
      setVideoStatus(VV, XV) {
        this.videoStatus = VV, (0, DX.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, BX.j)(VV, XV)
      }
      maybeLogStats(VV) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const XV = Math.round(1e3 * VV.encodedFrames / VV.windowMs);
        console.warn(`Session replay stats: ${XV} fps encoded, ${VV.encodeWidth}x${VV.encodeHeight} ${VV.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var VV;
        null === (VV = this.capture) || void 0 === VV || VV.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const XV = this.worker;
        this.worker = null, setTimeout((() => {
          null === XV || void 0 === XV || XV.terminate()
        }), 15e3)
      }
      postToWorker(VV) {
        var XV;
        null === (XV = this.worker) || void 0 === XV || XV.postMessage(VV)
      }
    }
    const oX = 3 * aV.c / 4,
      hX = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var qX = PV(42834);
    const GX = {
        count: 1,
        maxBytes: FV.k
      },
      JX = "image/jpeg";
    class NX {
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aV.g;
        this.uploader = VV, this.manifest = XV, this.relay = PV, this.keepalive = tV, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(VV, XV) {
        let {
          bytes: PV,
          small: tV,
          atMs: pV
        } = VV;
        const fV = PV.byteLength <= GX.maxBytes ? PV : tV;
        null !== fV && (this.latest = {
          bytes: fV,
          small: tV,
          atMs: pV
        }, XV && this.upload())
      }
      upload() {
        var VV, XV;
        const PV = this.latest;
        if (this.stopped || null === PV || PV.atMs <= (null !== (VV = null === (XV = this.queued) || void 0 === XV ? void 0 : XV.atMs) && void 0 !== VV ? VV : -1 / 0)) return;
        const tV = this.takeSequence();
        this.queued = {
          atMs: PV.atMs,
          sequence: tV
        }, this.uploader.enqueue({
          kind: "still",
          contentType: JX,
          bytes: PV.bytes,
          meta: {
            type: "still",
            atMs: PV.atMs,
            sequence: tV
          },
          part: {
            sequence: tV,
            index: 0,
            slots: GX
          }
        })
      }
      landed(VV) {
        this.manifest.setStill(VV.atMs, VV.sequence), this.uploader.closeSegment("still", VV.sequence)
      }
      dropped(VV) {
        this.uploader.closeSegment("still", VV.sequence)
      }
      beacon() {
        var VV, XV, PV, tV;
        const pV = this.latest;
        if (this.stopped || null === pV || pV.atMs <= (null !== (VV = null === (XV = this.manifest.contents.still) || void 0 === XV ? void 0 : XV.atMs) && void 0 !== VV ? VV : -1 / 0)) return;
        const fV = (null === (PV = this.queued) || void 0 === PV ? void 0 : PV.atMs) === pV.atMs ? this.queued : null;
        if (null !== fV && this.keepalive.isInFlight(JX)) return void this.manifest.setStill(pV.atMs, fV.sequence);
        const IV = null !== (tV = null === fV || void 0 === fV ? void 0 : fV.sequence) && void 0 !== tV ? tV : this.nextSequence,
          SV = this.uploader.peekTarget("still", IV, 0);
        if (void 0 !== SV)
          for (const gV of [pV.bytes, pV.small])
            if (null !== gV && this.sendBeacon(SV, gV)) return null === fV && this.takeSequence(), void this.manifest.setStill(pV.atMs, IV)
      }
      sendBeacon(VV, XV) {
        var PV, tV;
        const pV = null !== (PV = null === (tV = this.relay) || void 0 === tV ? void 0 : tV.beacon({
          method: "POST",
          url: VV.url,
          fields: VV.fields
        }, XV, JX, this.keepalive)) && void 0 !== PV ? PV : null;
        if (null !== pV) return pV;
        const {
          form: fV,
          byteLength: IV
        } = (0, qX.k)(VV, XV, JX);
        return this.keepalive.sendUploadBeacon(VV.url, fV, IV)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const VV = this.nextSequence++;
        return this.prefetchNext(), VV
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, JX, GX)
      }
    }
    var RX = PV(6036),
      MX = PV(42842),
      AX = PV(42845),
      yX = PV(42849),
      xX = PV(7996),
      HX = PV(8003);

    function mX(VV) {
      return 50 * Math.floor(VV / 50)
    }
    class VP {
      constructor() {
        this.writer = new xX.c((0, rV.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(VV, XV) {
        null !== VV && (this.setActionBits(VV.getActionBits(), (0, rV.d)()), this.setPointerLocked(VV.isPointerLocked(), (0, rV.d)()), this.unsubscribers.push(VV.onKey(((VV, XV, PV, tV, pV, fV) => {
          const IV = (0, HX.h)(VV);
          pV ? this.writer.writeKey(mX(fV), IV, XV, PV, tV) : 0 !== IV && null === (0, HX.l)(VV) && this.writer.writeKey(mX(fV), 0, XV, PV, tV)
        })), VV.onActions(((VV, XV) => {
          this.setActionBits(VV, XV)
        })), VV.onPointerLock(((VV, XV) => {
          this.setPointerLocked(VV, XV)
        })))), this.unsubscribers.push((0, wX.H)((() => {
          const VV = (0, wX.i)();
          this.writer.writeFrame((0, rV.d)() - VV, VV), this.framesSinceFpsSample++, XV()
        })))
      }
      writeState(VV, XV) {
        this.writer.writeState((0, rV.d)(), {
          backingWidth: VV.canvas.width,
          backingHeight: VV.canvas.height,
          cssWidth: VV.cssWidth,
          cssHeight: VV.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: VV.renderer,
          pingMs: VV.pingMs,
          hidden: XV,
          qualityLevel: VV.qualityLevel
        })
      }
      writeEvent(VV) {
        this.writer.writeEvent((0, rV.d)(), VV)
      }
      sampleFps() {
        const VV = performance.now(),
          XV = VV - this.lastFpsSampleMs,
          PV = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = VV, this.framesSinceFpsSample = 0, 0 === PV || XV <= 0 ? null : 1e3 * PV / XV
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const VV = this.writer.chunkStartMs,
          XV = (0, rV.d)(),
          PV = this.writer.takeChunk(XV);
        return 0 !== this.actionBits && this.writer.writeActions(XV, this.actionBits), this.pointerLocked && this.writer.writeEvent(XV, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: PV,
          startMs: VV,
          endMs: XV
        }
      }
      stop() {
        for (const VV of this.unsubscribers) VV();
        this.unsubscribers = []
      }
      setPointerLocked(VV, XV) {
        VV !== this.pointerLocked && (this.pointerLocked = VV, this.writer.writeEvent(XV, VV ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(VV, XV) {
        VV !== this.actionBits && (this.actionBits = VV, this.writer.writeActions(mX(XV), VV))
      }
    }
    var XP = PV(6047),
      PP = PV(42853);
    class tP {
      constructor(VV, XV) {
        var PV;
        this.recording = VV, this.telemetry = new VP, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const tV = XV.dryRun ? null : null !== (PV = VV.partJoiner) && void 0 !== PV ? PV : null,
          pV = null === tV ? null : (0, HV.g)(PX(tV)),
          IV = XV.dryRun ? new qX.e : new qX.g((0, dV.b)().segmentUploadUrl, {
            relay: pV
          }),
          gV = XV.dryRun ? function(VV) {
            var XV, PV, tV, pV;
            const IV = fV[VV],
              SV = RV("replayLowMemoryFps");
            return {
              ...IV,
              maxFps: null !== (XV = RV("replayMaxFps")) && void 0 !== XV ? XV : IV.maxFps,
              maxMacroblocks: null !== (PV = RV("replayMaxMacroblocks")) && void 0 !== PV ? PV : IV.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (tV = RV("replayCaptureBudgetMs")) && void 0 !== tV ? tV : IV.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (pV = RV("replayCaptureCostFloorMs")) && void 0 !== pV ? pV : IV.captureFrameCostFloorMs,
              softwareEncoderPlatforms: MV("replayEncoder", "software", "hardware", IV.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: MV("replayGrab", "videoFrame", "bitmap", IV.videoFrameGrabPlatforms),
              streamGrabEngines: AV(IV.streamGrabEngines),
              lowMemoryVideo: null === SV ? IV.lowMemoryVideo : {
                ...IV.lowMemoryVideo,
                maxFps: SV
              }
            }
          }(XV.platformType) : VV.videoConfig && (jV = VV.videoConfig, ZV = XV.platformType, {
            ...fV[ZV],
            ...jV
          });
        var jV, ZV;
        const cV = (0, XP.e)(gV);
        this.videoConfig = gV && (0, XP.i)(gV), (0, DX.k)("recorded" === cV ? "video" : "dom_only", VV), this.manifest = new DV(VV.recordingId, VV.uploadToken, !XV.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: VV.expiresAtMs - 6e4,
          onSend: VV => {
            var XV;
            null === (XV = this.journal) || void 0 === XV || XV.manifestSent(VV)
          },
          onListed: VV => {
            let {
              list: XV,
              value: PV
            } = VV;
            var tV, pV;
            if ("videoSegments" === XV) null === (tV = this.video.uploads) || void 0 === tV || tV.listed(PV.sequence, null !== (pV = PV.parts) && void 0 !== pV ? pV : null);
            else if ("telemetrySegments" === XV) {
              var fV;
              null === (fV = this.journal) || void 0 === fV || fV.telemetrySettled(PV.sequence)
            } else {
              var IV;
              null === (IV = this.journal) || void 0 === IV || IV.domSettled(PV.sequence)
            }
          }
        }), !XV.dryRun && yX.c.supported && (this.journal = new fX(new yX.c, VV, this.manifest.contents, (0, dV.b)())), this.debug = function() {
          const VV = {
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
          return window.sessionReplayDebug = VV, VV
        }(), this.uploader = new uX(IV, VV.uploadToken, {
          ...FX,
          maxBacklogBytes: hX[XV.platformType],
          wait: KX
        }, {
          onUploaded: (VV, XV) => {
            var PV;
            this.debug.uploadedBytesByKind[VV.kind] = (null !== (PV = this.debug.uploadedBytesByKind[VV.kind]) && void 0 !== PV ? PV : 0) + VV.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(VV.meta, XV, VV.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (VV, XV, PV) => {
            var tV;
            if (console.warn(`Session replay dropped a ${VV.kind} segment: ${XV}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === VV.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (tV = this.video.uploads) || void 0 === tV || tV.dropped(VV.meta);
            else if ("still" === VV.meta.type) this.stills.dropped(VV.meta);
            else if ("telemetry" === VV.meta.type && null !== PV) {
              var pV;
              null === (pV = this.journal) || void 0 === pV || pV.telemetrySettled(PV)
            } else if ("dom" === VV.meta.type && null !== PV) {
              var fV;
              null === (fV = this.journal) || void 0 === fV || fV.domSettled(PV)
            }
          },
          onStopped: VV => {
            this.stop(`uploads refused: ${VV}`)
          }
        }), this.stills = new NX(this.uploader, this.manifest, pV), this.pageExit = new IX({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var VV, XV;
            null === (VV = this.dom) || void 0 === VV || VV.cut(), null === (XV = this.dom) || void 0 === XV || XV.cutAfterNextBatch()
          },
          postToWorker: VV => {
            this.video.postToWorker(VV)
          },
          writeEvent: VV => {
            this.telemetry.writeEvent(VV)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var VV;
            null === (VV = this.video.joiner) || void 0 === VV || VV.releaseAll()
          }
        }), this.video = new QX({
          recording: VV,
          videoConfig: this.videoConfig,
          joinerAccess: tV,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: XV.dryRun ? {
            logStats: !0 === GV.l.getItem("replayLogStats")
          } : NV,
          platformType: XV.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, cV);
        const bV = XV.dryRun ? function() {
          var VV;
          const XV = null !== (VV = (0, JV.d)() ? qV.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== VV ? VV : GV.l.getItem("replayPostHogHost");
          return "string" === typeof XV && XV.length > 0 ? {
            apiHost: XV,
            projectApiKey: "dry-run"
          } : null
        }() : VV.posthog;
        if (this.ownFpsMonitor = null === bV ? new PP.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, SV.j.subscribe("sessionReplayLowFps", (VV => {
            let {
              low: XV
            } = VV;
            this.isStopped || this.onLowFps(XV)
          })), SV.j.subscribe("sessionReplayStayProgress", (VV => {
            !this.isStopped && this.manifest.updateCurrentStay(VV) && this.manifest.sendSoon()
          })), SV.j.subscribe("sessionReplayGameQuit", (VV => {
            let {
              reasons: XV,
              gameName: PV
            } = VV;
            XV.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(PV) && this.pageExit.sendManifest()
          })), null !== XV.currentGame && (this.listStay(XV.currentGame), SV.j.mZ("sessionReplayStayOpened", XV.currentGame.gameNameWithVariation)), this.start(VV.expiresAtMs), this.dom = null, null !== bV) {
          const PV = new EV(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: VV => this.isStopped || this.pageExit.isHiding || document.hidden && !VV
          }, this.journal, new OV.e, XV.dryRun ? null : new QV(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = PV, (0, BX.c)({
            recording: VV,
            posthog: bV,
            videoStatus: this.video.videoStatus,
            dryRun: XV.dryRun,
            onDomBatch: VV => {
              PV.add(VV)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var VV, XV;
        return null !== (VV = null === (XV = this.videoConfig) || void 0 === XV ? void 0 : XV.manifestIntervalMs) && void 0 !== VV ? VV : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(VV) {
        const {
          lobbyName: XV,
          ...PV
        } = VV;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === XV ? PV : {
          ...PV,
          lobbyName: XV
        })
      }
      gameJoined(VV) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(VV), SV.j.mZ("sessionReplayStayOpened", VV.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(VV, XV) {
        this.isStopped || (this.manifest.addCreatorGrant(VV, XV), this.manifest.send())
      }
      onLowFps(VV) {
        this.lowFpsOpen = VV, VV && this.manifest.flagCurrentGame("lowFps")
      }
      start(VV) {
        const XV = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var VV;
          this.flushTelemetry(), null === (VV = this.dom) || void 0 === VV || VV.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, VV - Date.now() - 6e4))), this.pageExit.listen(XV), this.telemetry.attach((0, AX.e)(), (() => {
          var VV;
          null === (VV = this.video.capture) || void 0 === VV || VV.onAfterRender()
        }));
        for (const PV of ["error", "unhandledrejection"]) window.addEventListener(PV, (VV => {
          (0, MX.e)(VV) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: XV
        });
        (0, XP.h)((() => {
          this.video.onCellular()
        }), XV), null !== this.journal && (0, RX.b)(XV)
      }
      stop(VV) {
        var XV, PV;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${VV}`), this.debug.stoppedReason = VV, this.lifetime.abort();
          for (const VV of this.timers) clearTimeout(VV);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, BX.l)(), this.telemetry.stop(), this.flushTelemetry(), null === (XV = this.dom) || void 0 === XV || XV.cut(), null === (PV = this.dom) || void 0 === PV || PV.close(), this.video.endVideo(), this.manifest.send(), (0, DX.k)("events_only", this.recording)
        }
      }
      onStateTick() {
        var VV, XV;
        const PV = this.video.canvasWatch.check();
        if (null === PV) return;
        const {
          cssSize: tV
        } = this.video.canvasWatch, pV = IV.b.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (VV = PV.backing) && void 0 !== VV ? VV : PV.canvas,
          cssWidth: tV.width,
          cssHeight: tV.height,
          renderer: PV.renderer,
          pingMs: pV,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= oX && this.flushTelemetry();
        const fV = this.telemetry.sampleFps(),
          SV = document.hidden ? null : fV;
        if (null === (XV = this.ownFpsMonitor) || void 0 === XV || XV.addSample(SV, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: SV,
            pingMs: pV
          }), null !== this.video.capture) {
          const {
            averageMs: VV,
            fps: XV,
            grabPath: PV
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: VV,
            budgetFps: XV,
            grabPath: PV
          }
        }
      }
      onSegmentUploaded(VV, XV, PV) {
        var tV;
        if ("video" === VV.type) null === (tV = this.video.uploads) || void 0 === tV || tV.landed(VV, XV);
        else if ("still" === VV.type) this.stills.landed(VV);
        else if ("dom" === VV.type) {
          var pV;
          null === (pV = this.journal) || void 0 === pV || pV.domLanded(XV, VV.chunk), this.manifest.addDomSegment({
            sequence: XV,
            ...VV.chunk
          })
        } else {
          var fV;
          null === (fV = this.journal) || void 0 === fV || fV.telemetryLanded(XV, PV, VV.startMs, VV.endMs), this.manifest.addTelemetrySegment(XV, VV.startMs, VV.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: VV,
          startMs: XV,
          endMs: PV
        } = this.telemetry.takeChunk(), tV = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: VV,
          meta: {
            type: "telemetry",
            startMs: XV,
            endMs: PV
          }
        });
        var pV;
        null !== tV && (null === (pV = this.journal) || void 0 === pV || pV.telemetryQueued(tV, VV, XV, PV));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  36427: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV,
      c: () => pV,
      e: () => SV,
      i: () => fV,
      j: () => IV
    });
    const tV = 4194304,
      pV = 16777216,
      fV = 25,
      IV = 4096,
      SV = 8192
  },
  36418: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      c: () => gV,
      g: () => pV,
      j: () => SV,
      k: () => IV,
      o: () => ZV,
      p: () => jV,
      s: () => cV
    });
    var tV = PV(36427);
    const pV = "/v1/part",
      fV = "/v1/finish",
      IV = "/v1/release",
      SV = "/v1/relay",
      gV = tV.b,
      jV = 6e4,
      ZV = 15e3;

    function cV(VV) {
      return Math.ceil(VV / 16384 * 1e3)
    }
  },
  7996: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => FV,
      e: () => KV
    });
    var tV = PV(8003);
    const pV = 827609666,
      fV = 2,
      IV = 1,
      SV = 13,
      gV = 1,
      jV = 2,
      ZV = 3,
      cV = 4,
      bV = 5,
      kV = 7,
      LV = 19,
      TV = 6,
      wV = 7,
      nV = 7,
      eV = 1,
      sV = 2,
      YV = 4,
      UV = 65535,
      CV = 10,
      lV = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      EV = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function OV(VV) {
      return Math.max(0, Math.min(UV, Math.round(VV)))
    }
    class FV {
      constructor(VV) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(VV)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - SV
      }
      writeFrame(VV, XV) {
        this.reserve(kV);
        const PV = this.view,
          tV = this.length;
        PV.setUint8(tV, gV), PV.setUint32(tV + 1, this.timeUnits(VV), !0), PV.setUint16(tV + 5, OV(100 * XV), !0), this.length += kV
      }
      writeState(VV, XV) {
        this.reserve(LV);
        const PV = this.view,
          tV = this.length;
        PV.setUint8(tV, jV), PV.setUint32(tV + 1, this.timeUnits(VV), !0), PV.setUint16(tV + 5, OV(XV.backingWidth), !0), PV.setUint16(tV + 7, OV(XV.backingHeight), !0), PV.setUint16(tV + 9, OV(XV.cssWidth), !0), PV.setUint16(tV + 11, OV(XV.cssHeight), !0), PV.setUint16(tV + 13, OV(100 * XV.devicePixelRatio), !0), PV.setUint8(tV + 15, lV.indexOf(XV.renderer)), PV.setUint16(tV + 16, null === XV.pingMs ? UV : OV(Math.min(XV.pingMs, UV - 1)), !0), PV.setUint8(tV + 18, (XV.hidden ? 1 : 0) | (7 & XV.qualityLevel) << 1), this.length += LV
      }
      writeEvent(VV, XV) {
        this.reserve(TV);
        const PV = this.length;
        this.view.setUint8(PV, ZV), this.view.setUint32(PV + 1, this.timeUnits(VV), !0), this.view.setUint8(PV + 5, EV.indexOf(XV)), this.length += TV
      }
      writeActions(VV, XV) {
        this.reserve(wV);
        const PV = this.length;
        this.view.setUint8(PV, cV), this.view.setUint32(PV + 1, this.timeUnits(VV), !0), this.view.setUint16(PV + 5, XV, !0), this.length += wV
      }
      writeKey(VV, XV, PV, tV, pV) {
        this.reserve(nV);
        const fV = this.length;
        this.view.setUint8(fV, bV), this.view.setUint32(fV + 1, this.timeUnits(VV), !0), this.view.setUint8(fV + 5, XV), this.view.setUint8(fV + 6, (PV ? eV : 0) | (tV ? sV : 0) | (pV ? YV : 0)), this.length += nV
      }
      takeChunk(VV) {
        const XV = this.buffer.slice(0, this.length);
        return this.startChunk(VV), XV
      }
      startChunk(VV) {
        this.baseEpochMs = VV, this.view.setUint32(0, pV, !0), this.view.setUint8(4, fV), this.view.setFloat64(5, VV, !0), this.length = SV
      }
      timeUnits(VV) {
        return Math.max(0, Math.round((VV - this.baseEpochMs) * CV))
      }
      reserve(VV) {
        if (this.length + VV <= this.buffer.byteLength) return;
        const XV = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(XV).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = XV, this.view = new DataView(XV)
      }
    }

    function KV(VV) {
      const XV = new DataView(VV),
        PV = VV.byteLength < SV ? 0 : XV.getUint8(4);
      if (PV < IV || PV > fV || XV.getUint32(0, !0) !== pV) throw new Error(`Not a version ${IV}-${fV} replay telemetry chunk`);
      const OV = XV.getFloat64(5, !0),
        FV = {
          baseEpochMs: OV,
          inputRecorded: PV >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        KV = VV => OV + XV.getUint32(VV, !0) / CV;
      let rV = SV;
      for (; rV < VV.byteLength;) {
        const VV = XV.getUint8(rV);
        if (VV === gV) FV.frames.push({
          atMs: KV(rV + 1),
          cpuFrameMs: XV.getUint16(rV + 5, !0) / 100
        }), rV += kV;
        else if (VV === jV) {
          var WV;
          const VV = XV.getUint16(rV + 16, !0),
            PV = XV.getUint8(rV + 18);
          FV.states.push({
            atMs: KV(rV + 1),
            backingWidth: XV.getUint16(rV + 5, !0),
            backingHeight: XV.getUint16(rV + 7, !0),
            cssWidth: XV.getUint16(rV + 9, !0),
            cssHeight: XV.getUint16(rV + 11, !0),
            devicePixelRatio: XV.getUint16(rV + 13, !0) / 100,
            renderer: null !== (WV = lV[XV.getUint8(rV + 15)]) && void 0 !== WV ? WV : "unknown",
            pingMs: VV === UV ? null : VV,
            hidden: 1 === (1 & PV),
            qualityLevel: PV >> 1 & 7
          }), rV += LV
        } else if (VV === ZV) {
          var dV;
          FV.events.push({
            atMs: KV(rV + 1),
            event: null !== (dV = EV[XV.getUint8(rV + 5)]) && void 0 !== dV ? dV : "none"
          }), rV += TV
        } else if (VV === cV && FV.inputRecorded) FV.actions.push({
          atMs: KV(rV + 1),
          bits: XV.getUint16(rV + 5, !0)
        }), rV += wV;
        else {
          if (VV !== bV || !FV.inputRecorded) throw new Error(`Unknown replay telemetry record type ${VV} at byte ${rV}`);
          {
            var aV;
            const VV = XV.getUint8(rV + 6);
            FV.keys.push({
              atMs: KV(rV + 1),
              code: null !== (aV = tV.d[XV.getUint8(rV + 5)]) && void 0 !== aV ? aV : tV.d[0],
              down: 0 !== (VV & eV),
              bound: 0 !== (VV & sV),
              inPlay: 0 !== (VV & YV)
            }), rV += nV
          }
        }
      }
      return FV
    }
  },
  38690: VV => {
    VV.exports = function(VV, XV, PV, tV) {
      var pV = self || window;
      try {
        try {
          var fV;
          try {
            fV = new pV.Blob([VV])
          } catch (jV) {
            (fV = new(pV.BlobBuilder || pV.WebKitBlobBuilder || pV.MozBlobBuilder || pV.MSBlobBuilder)).append(VV), fV = fV.getBlob()
          }
          var IV = pV.URL || pV.webkitURL,
            SV = IV.createObjectURL(fV),
            gV = new pV[XV](SV, PV);
          return IV.revokeObjectURL(SV), gV
        } catch (jV) {
          return new pV[XV]("data:application/javascript,".concat(encodeURIComponent(VV)), PV)
        }
      } catch (jV) {
        if (!tV) throw Error("Inline worker is not supported");
        return new pV[XV](tV, PV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);