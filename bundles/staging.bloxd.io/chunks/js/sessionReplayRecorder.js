export const id = 71;
export const ids = [71];
export const modules = {
  41718: (OO, yO, EO) => {
    function kO() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function LO(OO) {
      return OO instanceof Uint8Array && (!kO() || !Buffer.isBuffer(OO))
    }

    function zO(OO) {
      return OO instanceof ArrayBuffer
    }

    function nO(OO) {
      return !!kO() && Buffer.isBuffer(OO)
    }
    var dO = EO(41723).e,
      BO = EO(41728).c,
      HO = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    yO.e = function(OO) {
      if (!LO(OO) && !zO(OO) && !nO(OO)) throw new TypeError(HO);
      var yO = !1,
        EO = !1;
      LO(OO) ? yO = !0 : zO(OO) && (EO = !0, OO = new Uint8Array(OO));
      var kO, dO, QO, hO = new BO(OO),
        VO = hO.maxCompressedLength();
      if (yO ? (kO = new Uint8Array(VO), QO = hO.compressToBuffer(kO)) : EO ? (kO = new ArrayBuffer(VO), dO = new Uint8Array(kO), QO = hO.compressToBuffer(dO)) : (kO = Buffer.alloc(VO), QO = hO.compressToBuffer(kO)), !kO.slice) {
        var tO = new Uint8Array(Array.prototype.slice.call(kO, 0, QO));
        if (yO) return tO;
        if (EO) return tO.buffer;
        throw new Error("Not implemented")
      }
      return kO.slice(0, QO)
    }
  },
  41728: (OO, yO) => {
    var EO = new Array(15);

    function kO(OO, yO) {
      return 506832829 * OO >>> yO
    }

    function LO(OO, yO) {
      return OO[yO] + (OO[yO + 1] << 8) + (OO[yO + 2] << 16) + (OO[yO + 3] << 24)
    }

    function zO(OO, yO, EO) {
      return OO[yO] === OO[EO] && OO[yO + 1] === OO[EO + 1] && OO[yO + 2] === OO[EO + 2] && OO[yO + 3] === OO[EO + 3]
    }

    function nO(OO, yO, EO, kO, LO) {
      return EO <= 60 ? (kO[LO] = EO - 1 << 2, LO += 1) : EO < 256 ? (kO[LO] = 240, kO[LO + 1] = EO - 1, LO += 2) : (kO[LO] = 244, kO[LO + 1] = EO - 1 & 255, kO[LO + 2] = EO - 1 >>> 8, LO += 3),
        function(OO, yO, EO, kO, LO) {
          var zO;
          for (zO = 0; zO < LO; zO++) EO[kO + zO] = OO[yO + zO]
        }(OO, yO, kO, LO, EO), LO + EO
    }

    function dO(OO, yO, EO, kO) {
      return kO < 12 && EO < 2048 ? (OO[yO] = 1 + (kO - 4 << 2) + (EO >>> 8 << 5), OO[yO + 1] = 255 & EO, yO + 2) : (OO[yO] = 2 + (kO - 1 << 2), OO[yO + 1] = 255 & EO, OO[yO + 2] = EO >>> 8, yO + 3)
    }

    function BO(OO, yO, EO, kO) {
      for (; kO >= 68;) yO = dO(OO, yO, EO, 64), kO -= 64;
      return kO > 64 && (yO = dO(OO, yO, EO, 60), kO -= 60), dO(OO, yO, EO, kO)
    }

    function HO(OO, yO, dO, HO, QO) {
      for (var hO = 1; 1 << hO <= dO && hO <= 14;) hO += 1;
      var VO = 32 - (hO -= 1);
      "undefined" === typeof EO[hO] && (EO[hO] = new Uint16Array(1 << hO));
      var tO, gO = EO[hO];
      for (tO = 0; tO < gO.length; tO++) gO[tO] = 0;
      var wO, bO, DO, UO, RO, KO, cO, FO, fO, GO, ZO = yO + dO,
        vO = yO,
        JO = yO,
        pO = !0;
      if (dO >= 15)
        for (wO = ZO - 15, DO = kO(LO(OO, yO += 1), VO); pO;) {
          KO = 32, UO = yO;
          do {
            if (bO = DO, cO = KO >>> 5, KO += 1, UO = (yO = UO) + cO, yO > wO) {
              pO = !1;
              break
            }
            DO = kO(LO(OO, UO), VO), RO = vO + gO[bO], gO[bO] = yO - vO
          } while (!zO(OO, yO, RO));
          if (!pO) break;
          QO = nO(OO, JO, yO - JO, HO, QO);
          do {
            for (FO = yO, fO = 4; yO + fO < ZO && OO[yO + fO] === OO[RO + fO];) fO += 1;
            if (yO += fO, QO = BO(HO, QO, FO - RO, fO), JO = yO, yO >= wO) {
              pO = !1;
              break
            }
            gO[kO(LO(OO, yO - 1), VO)] = yO - 1 - vO, RO = vO + gO[GO = kO(LO(OO, yO), VO)], gO[GO] = yO - vO
          } while (zO(OO, yO, RO));
          if (!pO) break;
          DO = kO(LO(OO, yO += 1), VO)
        }
      return JO < ZO && (QO = nO(OO, JO, ZO - JO, HO, QO)), QO
    }

    function QO(OO) {
      this.array = OO
    }
    QO.prototype.maxCompressedLength = function() {
      var OO = this.array.length;
      return 32 + OO + Math.floor(OO / 6)
    }, QO.prototype.compressToBuffer = function(OO) {
      var yO, EO = this.array,
        kO = EO.length,
        LO = 0,
        zO = 0;
      for (zO = function(OO, yO, EO) {
          do {
            yO[EO] = 127 & OO, (OO >>>= 7) > 0 && (yO[EO] += 128), EO += 1
          } while (OO > 0);
          return EO
        }(kO, OO, zO); LO < kO;) zO = HO(EO, LO, yO = Math.min(kO - LO, 65536), OO, zO), LO += yO;
      return zO
    }, yO.c = QO
  },
  41723: (OO, yO) => {
    var EO = [0, 255, 65535, 16777215, 4294967295];

    function kO(OO, yO, EO, kO, LO) {
      var zO;
      for (zO = 0; zO < LO; zO++) EO[kO + zO] = OO[yO + zO]
    }

    function LO(OO, yO, EO, kO) {
      var LO;
      for (LO = 0; LO < kO; LO++) OO[yO + LO] = OO[yO - EO + LO]
    }

    function zO(OO) {
      this.array = OO, this.pos = 0
    }
    zO.prototype.readUncompressedLength = function() {
      for (var OO, yO, EO = 0, kO = 0; kO < 32 && this.pos < this.array.length;) {
        if (OO = this.array[this.pos], this.pos += 1, (yO = 127 & OO) << kO >>> kO !== yO) return -1;
        if (EO |= yO << kO, OO < 128) return EO;
        kO += 7
      }
      return -1
    }, zO.prototype.uncompressToBuffer = function(OO) {
      for (var yO, zO, nO, dO, BO = this.array, HO = BO.length, QO = this.pos, hO = 0; QO < BO.length;)
        if (yO = BO[QO], QO += 1, 0 === (3 & yO)) {
          if ((zO = 1 + (yO >>> 2)) > 60) {
            if (QO + 3 >= HO) return !1;
            nO = zO - 60, zO = 1 + ((zO = BO[QO] + (BO[QO + 1] << 8) + (BO[QO + 2] << 16) + (BO[QO + 3] << 24)) & EO[nO]), QO += nO
          }
          if (QO + zO > HO) return !1;
          kO(BO, QO, OO, hO, zO), QO += zO, hO += zO
        } else {
          switch (3 & yO) {
            case 1:
              zO = 4 + (yO >>> 2 & 7), dO = BO[QO] + (yO >>> 5 << 8), QO += 1;
              break;
            case 2:
              if (QO + 1 >= HO) return !1;
              zO = 1 + (yO >>> 2), dO = BO[QO] + (BO[QO + 1] << 8), QO += 2;
              break;
            case 3:
              if (QO + 3 >= HO) return !1;
              zO = 1 + (yO >>> 2), dO = BO[QO] + (BO[QO + 1] << 8) + (BO[QO + 2] << 16) + (BO[QO + 3] << 24), QO += 4
          }
          if (0 === dO || dO > hO) return !1;
          LO(OO, hO, dO, zO), hO += zO
        } return !0
    }, yO.e = zO
  },
  41706: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      SessionReplayRecorder: () => HE
    });
    const kO = {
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
      LO = {
        ...kO,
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
      zO = {
        desktop: kO,
        mobile: {
          ...LO,
          maxFps: 5
        },
        tablet: LO
      };
    var nO = EO(5292),
      dO = EO(1618),
      BO = EO(24),
      HO = EO(37710);
    const QO = [2, 4, 9, 3],
      hO = nO.f,
      VO = [hO.MouseInteraction, hO.MouseMove, hO.TouchMove],
      tO = [hO.MouseMove, hO.MouseInteraction, hO.Scroll, hO.ViewportResize, hO.Input, hO.TouchMove, hO.MediaInteraction, hO.Drag],
      gO = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function wO(OO) {
      if ("object" !== typeof OO || null === OO || Array.isArray(OO)) return !1;
      const yO = OO.timestamp;
      return "number" === typeof yO && yO > 0 && yO <= 864e13
    }

    function bO(OO) {
      var yO;
      return OO.type === nO.e.IncrementalSnapshot ? null === (yO = OO.data) || void 0 === yO ? void 0 : yO.source : void 0
    }
    class DO {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(OO) {
        this.eventCount++;
        const yO = bO(OO);
        this.timestamps.push(OO.timestamp), this.active.push(function(OO) {
          var yO;
          return tO.includes(bO(OO)) || OO.type === nO.e.Custom && (null === (yO = OO.data) || void 0 === yO ? void 0 : yO.tag) === nO.p.active
        }(OO));
        const EO = function(OO) {
          var yO;
          const EO = OO.data;
          if (OO.type === nO.e.Custom && "$json_ld" === (null === EO || void 0 === EO ? void 0 : EO.tag)) return;
          const kO = "string" === typeof(null === EO || void 0 === EO ? void 0 : EO.href) ? EO.href.trim() : void 0,
            LO = "string" === typeof(null === EO || void 0 === EO || null === (yO = EO.payload) || void 0 === yO ? void 0 : yO.href) ? EO.payload.href.trim() : void 0;
          return kO || LO || void 0
        }(OO);
        EO && this.addUrl(EO), yO === hO.MouseInteraction && QO.includes(OO.data.type) && this.clickCount++, yO === hO.Input && this.keypressCount++, VO.includes(yO) && this.mouseActivityCount++;
        const kO = OO.data;
        if (OO.type === nO.e.Plugin && "rrweb/console@1" === (null === kO || void 0 === kO ? void 0 : kO.plugin)) {
          var LO;
          const OO = gO.get(null === (LO = kO.payload) || void 0 === LO ? void 0 : LO.level);
          "warn" === OO ? this.consoleWarnCount++ : "error" === OO ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(OO) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: OO,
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
      addUrl(OO) {
        const yO = OO.slice(0, HO.j);
        this.firstUrl ??= yO, this.urls.size < HO.i && !this.urls.has(yO) && this.urlsLength + yO.length <= HO.h && (this.urls.add(yO), this.urlsLength += yO.length)
      }
      activeMs() {
        var OO;
        const yO = this.timestamps.map(((OO, yO) => yO)).sort(((OO, yO) => this.timestamps[OO] - this.timestamps[yO]));
        let EO = 0,
          kO = null,
          LO = 0;
        for (const nO of yO) {
          const OO = this.timestamps[nO],
            yO = this.active[nO],
            dO = !kO || yO && !kO.isActive || kO.isActive && LO + 5e3 < OO;
          var zO;
          if (LO = yO ? OO : LO, dO) null !== (zO = kO) && void 0 !== zO && zO.isActive && (EO += Math.max(1, kO.end - kO.start)), kO = {
            start: OO,
            end: OO,
            isActive: yO
          };
          else kO.end = OO
        }
        return null !== (OO = kO) && void 0 !== OO && OO.isActive && (EO += Math.max(1, kO.end - kO.start)), Math.floor(EO)
      }
    }
    const UO = HO.f / 3;
    class RO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = OO, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new DO, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(OO) {
        const yO = OO.events.filter(wO),
          EO = yO.map((yO => JSON.stringify([OO.windowId, yO]) + "\n"));
        if (0 === EO.length) return [];
        const kO = [],
          LO = EO.reduce(((OO, yO) => OO + yO.length), 0);
        !this.isEmpty && this.chars + LO > this.chunkChars && kO.push(this.finish());
        let zO = !1;
        return yO.forEach(((OO, yO) => {
          const LO = EO[yO];
          !this.isEmpty && this.chars + LO.length > this.chunkChars && (kO.push(this.finish()), zO = !1), zO || (this.counter.addMessage(), zO = !0), this.counter.addEvent(OO), this.lines.push(LO), this.chars += LO.length, this.startMs = Math.min(this.startMs, OO.timestamp), this.endMs = Math.max(this.endMs, OO.timestamp), this.holdsSnapshot ||= OO.type === nO.e.FullSnapshot || OO.type === nO.e.Meta
        })), kO.filter((OO => null !== OO))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: OO,
          endMs: yO,
          counter: EO,
          holdsSnapshot: kO,
          chunkIndex: LO,
          tailedChars: zO
        } = this, nO = {
          text: this.lines.join(""),
          startMs: OO,
          endMs: yO,
          counter: EO,
          holdsSnapshot: kO,
          chunkIndex: LO,
          tailedChars: zO
        };
        return this.reset(), nO
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > UO) return null;
        const OO = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, OO
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new DO, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function KO(OO) {
      let {
        text: yO
      } = OO;
      return yO.length <= UO
    }

    function cO(OO) {
      const {
        text: yO,
        startMs: EO,
        endMs: kO,
        counter: LO,
        chunkIndex: zO,
        tailedChars: nO
      } = OO;
      return nO !== yO.length && KO(OO) ? {
        chunkIndex: zO,
        fromChar: nO,
        text: yO.slice(nO),
        startMs: EO,
        endMs: kO,
        summary: LO.finish(0)
      } : null
    }

    function FO(OO, yO) {
      let {
        startMs: EO,
        endMs: kO,
        counter: LO,
        holdsSnapshot: zO
      } = OO, {
        bytes: nO,
        inflatedBytes: dO
      } = yO;
      return nO.byteLength > HO.c || dO > HO.f ? (console.warn(`Session replay: dropped a ${dO}-byte page recording chunk, over the size limits`), null) : {
        bytes: nO,
        startMs: EO,
        endMs: kO,
        summary: LO.finish(dO),
        holdsSnapshot: zO
      }
    }
    var fO = EO(41713);
    class GO {
      constructor(OO, yO, EO, kO, LO) {
        this.uploader = OO, this.timing = yO, this.journal = EO, this.packer = kO, this.exit = LO, this.writer = new RO, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(OO) {
        this.pack(this.writer.add(OO)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const yO = this.journal;
        null === yO || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const OO = this.writer.takeTail();
          null !== OO && yO.domTail(OO)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const OO = this.writer.finish();
        this.pack(null === OO ? [] : [OO])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const OO = this.packing[this.packing.length - 1];
        return void 0 !== OO ? new Promise((yO => {
          const EO = OO.onQueued;
          OO.onQueued = () => {
            null === EO || void 0 === EO || EO(), yO()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(OO) {
        const yO = OO.filter((OO => {
            const yO = function(OO) {
              let {
                text: yO
              } = OO;
              return yO.length <= HO.f || (console.warn(`Session replay: dropped a page recording chunk of ${yO.length} characters, over the size limits`), !1)
            }(OO);
            var EO;
            yO || (null === (EO = this.journal) || void 0 === EO || EO.domTailDropped(OO.chunkIndex));
            return yO
          })),
          EO = this.journalWorks() && yO.every((OO => KO(OO))) && this.packing.every((OO => OO.journalled));
        if (this.timing.packsNow(EO)) {
          for (const OO of yO) this.packing.push({
            text: OO,
            packed: null,
            journalled: this.tailHolds(OO)
          });
          for (const OO of [...this.packing]) this.packHere(OO);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const kO of yO) {
          const OO = null === this.journal ? null : cO(kO);
          null !== OO && this.journal.domTail(OO);
          const yO = {
            text: kO,
            packed: null,
            journalled: this.tailHolds(kO)
          };
          this.packing.push(yO), this.packer.pack(kO.text).then((OO => {
            yO.packed = OO, this.queuePacked()
          }), (() => {
            this.packHere(yO), this.queuePacked()
          }))
        }
      }
      packHere(OO) {
        const yO = this.packing.indexOf(OO);
        if (!(yO < 0)) try {
          OO.packed ??= (0, fO.c)(OO.text.text)
        } catch (LO) {
          var EO, kO;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", LO), this.packing.splice(yO, 1), null === (EO = this.journal) || void 0 === EO || EO.domTailDropped(OO.text.chunkIndex), null === (kO = OO.onQueued) || void 0 === kO || kO.call(OO)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(OO) {
        return this.journalWorks() && KO(OO)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: OO,
            packed: yO,
            onQueued: EO
          } = this.packing.shift();
          this.enqueue(OO.chunkIndex, FO(OO, yO)), null === EO || void 0 === EO || EO()
        }
      }
      enqueue(OO, yO) {
        var EO, kO;
        if (null === yO) return void(null === (kO = this.journal) || void 0 === kO || kO.domTailDropped(OO));
        const {
          startMs: LO,
          endMs: zO,
          summary: nO,
          holdsSnapshot: dO
        } = yO, BO = yO.bytes.buffer, HO = {
          startMs: LO,
          endMs: zO,
          byteLength: BO.byteLength,
          summary: nO
        }, QO = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: BO,
          meta: {
            type: "dom",
            chunk: HO
          },
          dropLast: dO
        };
        if (null !== (EO = this.exit) && void 0 !== EO && EO.takes(BO.byteLength)) return void this.exit.send(QO, OO);
        const hO = this.uploader.enqueue(QO);
        var VO, tO;
        null === hO ? null === (VO = this.journal) || void 0 === VO || VO.domTailDropped(OO) : null === (tO = this.journal) || void 0 === tO || tO.domQueued(hO, BO, HO, OO)
      }
    }
    var ZO = EO(41732),
      vO = EO(41746),
      JO = EO(5745),
      pO = EO(41735),
      mO = EO(9006),
      jO = EO(41744),
      sO = EO(41755),
      oO = EO(41757),
      iO = EO(41763);

    function lO() {
      return (0, jO.d)().manifestUrl
    }
    const TO = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class uO {
      constructor(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = yO, this.sendEnabled = EO, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...TO,
          ...kO
        };
        const LO = Math.round((0, pO.c)());
        this.manifest = {
          recordingId: OO,
          startedAtMs: LO,
          endedAtMs: LO,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(OO, yO, EO) {
        const kO = {
            sequence: OO,
            ...yO,
            startMs: Math.round(yO.startMs),
            endMs: Math.round(yO.endMs),
            ...null === EO ? {} : {
              parts: EO
            }
          },
          LO = this.manifest.videoSegments.findIndex((yO => yO.sequence === OO)); - 1 === LO ? this.manifest.videoSegments.push(kO) : this.manifest.videoSegments[LO] = kO, this.sendSoon()
      }
      setStill(OO, yO) {
        var EO, kO;
        OO > (null !== (EO = null === (kO = this.manifest.still) || void 0 === kO ? void 0 : kO.atMs) && void 0 !== EO ? EO : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(OO),
          sequence: yO
        }, this.sendSoon())
      }
      addTelemetrySegment(OO, yO, EO) {
        this.manifest.telemetrySegments.push({
          sequence: OO,
          startMs: Math.round(yO),
          endMs: Math.round(EO)
        }), this.sendSoon()
      }
      addDomSegment(OO) {
        this.pendingDom.add(OO), this.sendSoon(2e3)
      }
      addCreatorGrant(OO, yO) {
        this.creatorGrants.set(OO, yO)
      }
      gameJoined(OO) {
        this.gameLeft(), this.manifest.games.push({
          ...OO,
          joinedAtMs: Math.round((0, pO.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(OO) {
        const yO = this.manifest.games.at(-1);
        return !(!yO || (null === OO ? null !== yO.leftAtMs : yO.gameNameWithVariation !== OO)) && (yO.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(OO) {
        const yO = this.manifest.games.at(-1);
        yO && null === yO.leftAtMs && (yO[OO] = !0)
      }
      updateCurrentStay(OO) {
        var yO, EO, kO;
        const LO = this.manifest.games.at(-1);
        if (!LO || null !== LO.leftAtMs) return !1;
        const zO = (0, mO.p)(LO.furthestStep, OO.furthestStep),
          nO = Math.max(null !== (yO = LO.unboundKeyPresses) && void 0 !== yO ? yO : 0, null !== (EO = OO.unboundKeyPresses) && void 0 !== EO ? EO : 0);
        return (zO !== LO.furthestStep || nO !== (null !== (kO = LO.unboundKeyPresses) && void 0 !== kO ? kO : 0)) && (void 0 !== zO && (LO.furthestStep = zO), nO > 0 && (LO.unboundKeyPresses = nO), !0)
      }
      gameLeft() {
        const OO = this.manifest.games.at(-1);
        OO && null === OO.leftAtMs && (OO.leftAtMs = Math.round((0, pO.c)()))
      }
      sendSoon() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(OO, (() => []))
      }
      sendShortly(OO) {
        this.schedule(1e3, OO)
      }
      send() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var yO;
        if (this.sending) return void(this.queuedSend = qO(null !== (yO = this.queuedSend) && void 0 !== yO ? yO : [], OO));
        const EO = this.prepareSend(OO);
        null !== EO && (this.sending = !0, this.postInTurn(EO).then((OO => {
          this.sending = !1, this.retries = "retryLater" === OO ? this.retries + 1 : 0;
          const yO = this.queuedSend;
          null !== yO ? (this.queuedSend = null, this.send(yO)) : "retryLater" === OO && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: EO
          }
          of null !== (yO = this.prepareSend(OO)) && void 0 !== yO ? yO : []) {
          var yO;
          sO.f.sendBeacon(lO(), JSON.stringify(EO)) || (0, oO.c)(lO(), EO)
        }
      }
      async postInTurn(OO) {
        for (const {
            request: yO,
            items: EO
          }
          of OO) {
          const OO = await (0, oO.c)(lO(), yO);
          if ("retryLater" === OO) return OO;
          for (const yO of EO) yO.ack("uploaded" === OO);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(OO, yO) {
        const EO = Date.now() + OO;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= EO) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const kO = setTimeout((() => {
          this.send(yO())
        }), OO);
        this.sendTimer = {
          timer: kO,
          dueMs: EO
        }
      }
      prepareSend(OO) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, pO.c)());
        const yO = this.pendingItems(OO);
        return this.options.onSend({
          ...this.manifest,
          games: yO.flatMap((OO => "games" === OO.list ? [OO.value] : []))
        }), (0, iO.c)(this.requestBase(this.manifest.endedAtMs), yO)
      }
      requestBase(OO) {
        const {
          recordingId: yO,
          startedAtMs: EO,
          still: kO
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: yO,
            startedAtMs: EO,
            endedAtMs: OO,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === kO ? {} : {
              still: kO
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(OO) {
        const yO = [];
        for (const kO of this.creatorGrants.values()) this.ackedGrants.has(kO) || yO.push({
          list: "creatorGrants",
          value: kO,
          ack: () => {
            this.ackedGrants.add(kO)
          }
        });
        for (const kO of this.manifest.games) {
          const OO = JSON.stringify(kO);
          this.ackedGames.get(kO) !== OO && yO.push({
            list: "games",
            value: {
              ...kO
            },
            ack: () => {
              this.ackedGames.set(kO, OO)
            }
          })
        }
        for (const kO of this.manifest.videoSegments) this.ackedVideo.get(kO.sequence) !== kO && yO.push({
          list: "videoSegments",
          value: kO,
          ack: OO => {
            this.ackedVideo.set(kO.sequence, kO), OO && this.options.onListed({
              list: "videoSegments",
              value: kO
            })
          }
        });
        const EO = new Set;
        for (const kO of this.manifest.telemetrySegments) EO.add(kO.sequence), this.ackedTelemetry.has(kO) || yO.push({
          list: "telemetrySegments",
          value: kO,
          ack: OO => {
            this.ackedTelemetry.add(kO), OO && this.options.onListed({
              list: "telemetrySegments",
              value: kO
            })
          }
        });
        for (const kO of this.pendingDom) yO.push({
          list: "domSegments",
          value: kO,
          ack: OO => {
            this.pendingDom.delete(kO), OO && this.options.onListed({
              list: "domSegments",
              value: kO
            })
          }
        });
        for (const kO of qO([], OO)) EO.has(kO.sequence) || yO.push({
          list: "telemetrySegments",
          value: kO,
          ack: () => {}
        });
        return yO
      }
    }

    function qO(OO, yO) {
      const EO = [...OO];
      for (const kO of yO) EO.some((OO => OO.sequence === kO.sequence)) || EO.push({
        sequence: kO.sequence,
        startMs: Math.round(kO.startMs),
        endMs: Math.round(kO.endMs)
      });
      return EO
    }
    class xO {
      constructor(OO, yO, EO, kO) {
        this.manifest = OO, this.uploader = yO, this.journal = EO, this.leaving = kO
      }
      takes(OO) {
        return this.leaving() && OO <= vO.c
      }
      send(OO, yO) {
        var EO;
        const kO = this.uploader.takeSequence("dom"),
          {
            chunk: LO
          } = OO.meta;
        null === (EO = this.journal) || void 0 === EO || EO.domQueued(kO, OO.bytes, LO, yO);
        const zO = this.manifest.requestBase(Math.max(Math.round((0, pO.c)()), LO.endMs)),
          nO = {
            ...zO,
            manifest: {
              ...zO.manifest,
              domSegments: [{
                sequence: kO,
                ...LO
              }]
            },
            domChunks: [(0, JO.j)(new Uint8Array(OO.bytes))]
          };
        (0, oO.c)(lO(), nO).then((yO => {
          var EO;
          "uploaded" === yO ? null === (EO = this.journal) || void 0 === EO || EO.domSettled(kO) : this.uploader.enqueue({
            ...OO,
            sequence: kO
          })
        }))
      }
    }
    var NO = EO(5361),
      IO = EO(92),
      YO = EO(104),
      XO = EO(32),
      aO = EO(6770);
    const CO = {
      logStats: !1
    };

    function PO(OO) {
      const yO = XO.i.getItem(OO);
      return "number" === typeof yO && Number.isFinite(yO) ? yO : null
    }

    function rO(OO, yO, EO, kO) {
      const LO = XO.i.getItem(OO);
      return LO === yO ? [(0, IO.getOperatingSystem)()] : LO === EO ? [] : kO
    }

    function WO(OO) {
      const yO = XO.i.getItem("replayGrab");
      return "stream" === yO ? [(0, NO.c)()] : "videoFrame" === yO || "bitmap" === yO ? [] : OO
    }
    var AO = EO(37704),
      eO = EO(1378),
      SO = EO(41770),
      MO = EO(41775);

    function Oy(OO) {
      return `replayJoiner/${OO}`
    }
    class yy {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sO.f;
        this.baseUrl = OO, this.keepalive = yO
      }
      postPart(OO, yO) {
        const EO = (0, SO.f)(OO, yO),
          kO = AO.t + (0, AO.z)(EO.size);
        return this.post(AO.j, EO, EO.size, kO, OO.sequence)
      }
      finish(OO) {
        const yO = JSON.stringify(OO);
        return this.post(AO.d, yO, (0, sO.h)(yO), 2 * AO.t, OO.sequence)
      }
      release(OO) {
        return !this.keepalive.isInFlight(Oy(OO.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${AO.q}`, JSON.stringify(OO))
      }
      async post(OO, yO, EO, kO, LO) {
        const zO = `${this.baseUrl}${OO}`,
          nO = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: yO,
            signal: (0, eO.B)(kO)
          },
          dO = EO <= sO.b ? await this.keepalive.fetch(zO, nO, EO, Oy(LO)) : await fetch(zO, nO);
        if (!dO.ok) throw new MO.b(`Part joiner ${OO} failed with ${dO.status}`, dO.status);
        return await dO.json()
      }
    }

    function Ey(OO) {
      return {
        releaseUrl: `${OO.url}${AO.q}`,
        token: OO.token,
        relay: {
          url: `${OO.url}${AO.m}`,
          maxBytes: AO.f
        }
      }
    }
    var ky = EO(6780);

    function Ly(OO) {
      return {
        ...OO,
        videoSegments: [],
        telemetrySegments: [],
        games: OO.games.map((OO => ({
          ...OO
        })))
      }
    }
    class zy {
      constructor(OO, yO, EO, kO) {
        var LO;
        this.journal = OO, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: yO.recordingId,
          uploadToken: yO.uploadToken,
          expiresAtMs: yO.expiresAtMs,
          nextVideoSequence: 0,
          manifest: Ly(EO),
          endpoints: kO,
          lateUploadUntilMs: yO.expiresAtMs + vO.f,
          ...void 0 === yO.partJoiner ? {} : {
            partJoiner: Ey(yO.partJoiner)
          }
        }, null === (LO = navigator.locks) || void 0 === LO || LO.request((0, ky.x)(yO.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(OO) {
        this.record.manifest = Ly(OO), this.putRecording()
      }
      videoQueued(OO, yO) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, yO + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), OO, yO)
      }
      videoPartLanded(OO, yO, EO) {
        this.landedVideo.set(OO, {
          segmentId: OO,
          ...yO
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: OO,
          ...yO
        }, EO)
      }
      telemetryQueued(OO, yO, EO, kO) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: OO,
          startMs: EO,
          endMs: kO,
          bytes: yO
        })
      }
      videoUploaded(OO) {
        this.journal.removeVideoChunks(this.record.recordingId, OO)
      }
      videoSettled(OO) {
        this.landedVideo.delete(OO), this.journal.removeVideo(this.record.recordingId, OO)
      }
      telemetryLanded(OO, yO, EO, kO) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: OO,
          startMs: EO,
          endMs: kO,
          bytes: yO,
          landed: !0
        })
      }
      telemetrySettled(OO) {
        this.journal.removeTelemetry(this.record.recordingId, OO)
      }
      domQueued(OO, yO, EO, kO) {
        var LO;
        this.record.nextDomSequence = Math.max(null !== (LO = this.record.nextDomSequence) && void 0 !== LO ? LO : 0, OO + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: OO,
          chunk: EO,
          bytes: yO
        }, kO)
      }
      domTail(OO) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...OO
        })
      }
      domTailDropped(OO) {
        this.journal.removeDomTail(this.record.recordingId, OO)
      }
      domLanded(OO, yO) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: OO,
          chunk: yO,
          bytes: null
        })
      }
      domSettled(OO) {
        this.journal.removeDom(this.record.recordingId, OO)
      }
      timelineQueued(OO) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: OO.uuid,
          event: OO
        })
      }
      timelineSettled(OO) {
        this.journal.removeTimeline(this.record.recordingId, OO)
      }
      setMarker() {
        XO.i.setItem(ky.q, !0)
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
    class ny {
      constructor(OO) {
        this.deps = OO, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(OO) {
        document.addEventListener("visibilitychange", (() => {
          const OO = document.hidden;
          this.deps.writeEvent(OO ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: OO
          }), OO ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: OO
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: OO
        }), window.addEventListener("pagehide", (OO => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), OO.persisted || this.deps.releaseJoined()
        }), {
          signal: OO
        })
      }
      flushTelemetryOnExit() {
        const OO = performance.now();
        OO - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = OO)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((OO => {
          let {
            sequence: yO,
            meta: EO
          } = OO;
          return "telemetry" === EO.type ? [{
            sequence: yO,
            startMs: EO.startMs,
            endMs: EO.endMs
          }] : []
        }))
      }
    }
    var dy = EO(40432),
      By = EO.n(dy);

    function Hy() {
      return By()('/*! For license information please see sessionReplayVideo.worker.1e3c9671.worker.js.LICENSE.txt */\n(()=>{var OO={12:()=>{}},yO={};function EO(kO){var LO=yO[kO];if(void 0!==LO)return LO.exports;var zO=yO[kO]={exports:{}};return OO[kO](zO,zO.exports,EO),zO.exports}(()=>{var OO,yO=Object.getPrototypeOf?OO=>Object.getPrototypeOf(OO):OO=>OO.__proto__;EO.t=function(kO,LO){if(1&LO&&(kO=this(kO)),8&LO)return kO;if("object"===typeof kO&&kO){if(4&LO&&kO.__esModule)return kO;if(16&LO&&"function"===typeof kO.then)return kO}var zO=Object.create(null);EO.r(zO);var nO={};OO=OO||[null,yO({}),yO([]),yO(yO)];for(var dO=2&LO&&kO;"object"==typeof dO&&!~OO.indexOf(dO);dO=yO(dO))Object.getOwnPropertyNames(dO).forEach((OO=>nO[OO]=()=>kO[OO]));return nO.default=()=>kO,EO.d(zO,nO),zO}})(),EO.d=(OO,yO)=>{for(var kO in yO)EO.o(yO,kO)&&!EO.o(OO,kO)&&Object.defineProperty(OO,kO,{enumerable:!0,get:yO[kO]})},EO.o=(OO,yO)=>Object.prototype.hasOwnProperty.call(OO,yO),EO.r=OO=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(OO,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(OO,"__esModule",{value:!0})};let kO=Date.now()-performance.now();function LO(){const OO=performance.now(),yO=Date.now();return Math.abs(yO-(OO+kO))>20&&(kO=yO-OO),OO+kO}class zO{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(OO){const yO=LO()-OO;(yO<this.offsetMs||yO-this.offsetMs>1e3)&&(this.offsetMs=yO)}recordingMs(OO){return OO/1e3+this.offsetMs}}const nO=[66,88,70,80];function dO(OO){return 8+OO}function BO(OO){const yO=new Uint8Array(function(OO){return OO.reduce(((OO,yO)=>OO+dO(yO.bytes.byteLength)),9)}(OO)),EO=new DataView(yO.buffer);yO.set(nO,0),EO.setUint8(4,1),EO.setUint32(5,OO.length,!0);let kO=9,LO=9+8*OO.length;for(const zO of OO)EO.setUint32(kO,Math.max(0,Math.round(zO.offsetMs)),!0),EO.setUint32(kO+4,zO.bytes.byteLength,!0),yO.set(new Uint8Array(zO.bytes),LO),kO+=8,LO+=zO.bytes.byteLength;return yO.buffer}const HO=[...[.7,.6,.5,.42,.35].map((OO=>({width:640,quality:OO}))),{width:480,quality:.35},{width:360,quality:.35}],QO=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function hO(){return new VO(HO,28e3)}class VO{constructor(OO,yO){this.steps=OO,this.targetBytes=yO,this.index=0}get step(){return this.steps[this.index]}record(OO){OO>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):OO<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class tO{constructor(OO){this.post=OO,this.full=hO(),this.small=new VO(QO,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(OO,yO){if(this.due(OO.timestamp))try{this.start(gO(OO,OO.displayWidth,OO.displayHeight,this.full.step.width),null,yO)}catch(EO){this.fail(EO)}}offerEncoded(OO,yO,EO,kO){if(this.due(EO))try{this.start(OO,yO.slice(0),kO)}catch(LO){this.fail(LO)}}due(OO){return!(this.failed||this.encoding||OO-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=OO,!0)}start(OO,yO,EO){const kO=gO(OO,OO.width,OO.height,this.small.step.width);this.encoding=!0,this.encode(OO,yO,kO,EO).finally((()=>{this.encoding=!1}))}async encode(OO,yO,EO,kO){try{const[LO,zO]=await Promise.all([null!==yO&&void 0!==yO?yO:this.encodeFull(OO),EO.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(zO.size);const nO=zO.size<=8192?await zO.arrayBuffer():null;this.post({type:"still",bytes:LO,small:nO,atMs:kO},null===nO?[LO]:[LO,nO])}catch(LO){this.fail(LO)}}async encodeFull(OO){const yO=await OO.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(yO.size),yO.arrayBuffer()}fail(OO){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",OO)}}function gO(OO,yO,EO,kO){const LO=Math.min(kO,yO),zO=Math.max(1,Math.round(EO*LO/yO)),nO=new OffscreenCanvas(LO,zO),dO=nO.getContext("2d");if(null===dO)throw new Error("no 2D context");return dO.drawImage(OO,0,0,LO,zO),nO}class wO{constructor(OO,yO){this.plan=OO,this.post=yO,this.ladder=hO(),this.clock=new zO,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new tO(yO)}handleFrame(OO,yO,EO){if(this.clock.noteArrival(yO/1e3),this.stopped||this.encoding||this.hidden)return void OO.close();const kO=this.clock.recordingMs(yO),LO=this.pack,zO=null===LO||this.endsPack(LO,kO)?this.ladder.step.width:LO.maxWidth;let nO;try{if(nO=gO(OO,OO.width,OO.height,zO),function(OO){const yO=gO(OO,OO.width,OO.height,16),EO=yO.getContext("2d");if(null===EO)return!1;const{data:kO}=EO.getImageData(0,0,yO.width,yO.height);for(let LO=0;LO<kO.length;LO+=4)if(0!==kO[LO]||0!==kO[LO+1]||0!==kO[LO+2])return!1;return!0}(nO))return void(null!==LO&&this.endsPack(LO,kO)&&this.flush())}catch(dO){return void this.fail(dO)}finally{OO.close()}this.encoding=!0,this.encode(nO,{atMs:kO,timestampUs:yO,maxWidth:zO,generation:this.generation},EO).finally((()=>{this.encoding=!1}))}setHidden(OO){this.hidden=OO,OO&&this.flush()}flush(){this.generation++;const OO=this.pack;if(this.pack=null,null===OO||0===OO.frames.length)return;const yO=this.nextJournalId++,EO=BO(OO.frames);this.post({type:"videoSegmentOpened",journalId:yO}),this.post({type:"videoPart",journalId:yO,index:0,bytes:EO,meta:{startMs:OO.startMs,endMs:OO.lastMs+OO.frameMs,width:OO.width,height:OO.height,codec:"jpeg"},completeUntilUs:OO.lastUs,completeUntilIndex:null},[EO]),this.post({type:"videoSegmentClosed",journalId:yO,parts:1})}endsPack(OO,yO){return yO-OO.startMs>=this.plan.segmentDurationMs||OO.frames.length>=this.plan.maxFrames}async encode(OO,yO,EO){try{const kO=await OO.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});yO.maxWidth===this.ladder.step.width&&this.ladder.record(kO.size);const LO=await kO.arrayBuffer();if(this.stopped)return;null===EO||this.hidden||yO.generation!==this.generation?null===EO&&null!==this.pack&&this.endsPack(this.pack,yO.atMs)&&this.flush():this.add(LO,yO,EO,OO),this.still.offerEncoded(OO,LO,yO.timestampUs,yO.atMs)}catch(kO){this.fail(kO)}}add(OO,yO,EO,kO){var LO;let{atMs:zO,timestampUs:nO,maxWidth:BO}=yO;const HO=dO(OO.byteLength),QO=this.pack;if(null!==QO&&(QO.width!==kO.width||QO.height!==kO.height||this.endsPack(QO,zO)||QO.bytes+HO>this.plan.maxBytes)&&this.flush(),9+HO>this.plan.maxBytes)return;const hO=null!==(LO=this.pack)&&void 0!==LO?LO:{startMs:zO,lastMs:zO,lastUs:nO,frameMs:0,maxWidth:BO,width:kO.width,height:kO.height,bytes:9,frames:[]};hO.frames.push({offsetMs:zO-hO.startMs,bytes:OO}),hO.bytes+=HO,hO.lastMs=zO,hO.lastUs=nO,hO.frameMs=1e3/EO,this.pack=hO}fail(OO){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${OO instanceof Error?OO.message:String(OO)}`}))}}const bO="bloxdSessionReplayTails";const DO=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function UO(OO){return new Promise(((yO,EO)=>{OO.onsuccess=()=>{yO(OO.result)},OO.onerror=()=>{EO(OO.error)}}))}function RO(OO){return new Promise(((yO,EO)=>{OO.oncomplete=()=>{yO()},OO.onerror=()=>{EO(OO.error)},OO.onabort=()=>{var yO;EO(null!==(yO=OO.error)&&void 0!==yO?yO:new Error("IndexedDB transaction aborted"))}}))}function KO(OO){return IDBKeyRange.bound([OO],[OO,[]])}function cO(OO,yO){return IDBKeyRange.bound([OO,yO],[OO,yO,[]])}class FO{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(OO){this.write(["recordings"],(yO=>{yO.objectStore("recordings").put(OO)}))}putVideoSequence(OO,yO,EO){this.write(["recordings","videoSequences"],(kO=>{kO.objectStore("recordings").put(OO),kO.objectStore("videoSequences").put({recordingId:OO.recordingId,segmentId:yO,sequence:EO})}))}appendVideo(OO,yO){this.write(["videoHeaders","videoChunks"],(EO=>{EO.objectStore("videoHeaders").put(OO);const kO=EO.objectStore("videoChunks");for(const OO of yO)kO.put(OO)}))}putVideoProgress(OO,yO){this.write(["videoProgress","videoChunks"],(EO=>{if(EO.objectStore("videoProgress").put(OO),yO>0){const{recordingId:kO,segmentId:LO}=OO;EO.objectStore("videoChunks").delete(IDBKeyRange.bound([kO,LO,0],[kO,LO,yO],!1,!0))}}))}removeVideoChunks(OO,yO){this.write(["videoChunks"],(EO=>{EO.objectStore("videoChunks").delete(cO(OO,yO))}))}removeVideo(OO,yO){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(EO=>{EO.objectStore("videoHeaders").delete([OO,yO]),EO.objectStore("videoChunks").delete(cO(OO,yO)),EO.objectStore("videoSequences").delete([OO,yO]),EO.objectStore("videoProgress").delete([OO,yO])}))}putTelemetry(OO){this.write(["telemetry"],(yO=>{yO.objectStore("telemetry").put(OO)}))}removeTelemetry(OO,yO){this.write(["telemetry"],(EO=>{EO.objectStore("telemetry").delete([OO,yO])}))}putDom(OO){this.write(["dom"],(yO=>{yO.objectStore("dom").put(OO)}))}queueDom(OO,yO,EO){this.write(["recordings","dom","domTail"],(kO=>{kO.objectStore("recordings").put(OO),kO.objectStore("dom").put(yO),kO.objectStore("domTail").delete(cO(yO.recordingId,EO))}),(kO=>{console.warn(`Session replay couldn\'t journal page recording chunk ${yO.sequence}; a closing tab may lose it.`,kO),this.write(["recordings","domTail"],(kO=>{kO.objectStore("recordings").put(OO),kO.objectStore("domTail").delete(cO(yO.recordingId,EO))}))}))}putDomTail(OO){this.tailRecordings.add(OO.recordingId),this.write(["domTail"],(yO=>{yO.objectStore("domTail").put(OO)}))}removeDomTail(OO,yO){this.write(["domTail"],(EO=>{EO.objectStore("domTail").delete(cO(OO,yO))}))}removeDom(OO,yO){this.write(["dom"],(EO=>{EO.objectStore("dom").delete([OO,yO])}))}putTimeline(OO){this.write(["timeline"],(yO=>{yO.objectStore("timeline").put(OO)}))}removeTimeline(OO,yO){0!==yO.length&&this.write(["timeline"],(EO=>{const kO=EO.objectStore("timeline");for(const LO of yO)kO.delete([OO,LO])}))}async listRecordings(){const OO=await this.open();return await UO(OO.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(OO){const yO=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),EO=KO(OO.recordingId),kO=OO=>UO(yO.objectStore(OO).getAll(EO)),[LO,zO,nO,dO,BO,HO,QO,hO]=await Promise.all([kO("videoHeaders"),kO("videoChunks"),kO("videoSequences"),kO("videoProgress"),kO("telemetry"),kO("dom"),kO("domTail"),kO("timeline")]);return{recording:OO,telemetry:BO,dom:HO,domTails:QO,timeline:hO,video:LO.map((OO=>{var yO,EO,kO;return{header:OO,sequence:null!==(yO=null===(EO=nO.find((yO=>yO.segmentId===OO.segmentId)))||void 0===EO?void 0:EO.sequence)&&void 0!==yO?yO:null,progress:null!==(kO=dO.find((yO=>yO.segmentId===OO.segmentId)))&&void 0!==kO?kO:null,chunks:zO.filter((yO=>yO.segmentId===OO.segmentId))}}))}}async deleteRecording(OO){const yO=(await this.open()).transaction([...DO],"readwrite");yO.objectStore("recordings").delete(OO);for(const EO of DO.slice(1))yO.objectStore(EO).delete(KO(OO));await RO(yO)}async forgetSent(OO,yO){const EO=(await this.open()).transaction([...DO],"readwrite"),{recordingId:kO}=OO;EO.objectStore("recordings").put(OO);for(const LO of yO.videoSegmentIds)EO.objectStore("videoHeaders").delete([kO,LO]),EO.objectStore("videoChunks").delete(cO(kO,LO)),EO.objectStore("videoSequences").delete([kO,LO]),EO.objectStore("videoProgress").delete([kO,LO]);for(const LO of yO.telemetrySequences)EO.objectStore("telemetry").delete([kO,LO]);for(const LO of yO.domSequences)EO.objectStore("dom").delete([kO,LO]);for(const LO of yO.domTailChunks)EO.objectStore("domTail").delete(cO(kO,LO));for(const LO of yO.timelineUuids)EO.objectStore("timeline").delete([kO,LO]);await RO(EO)}write(OO,yO){let EO=arguments.length>2&&void 0!==arguments[2]?arguments[2]:OO=>{this.fail(OO)};if(this.failed)return;const kO=kO=>{try{var LO;const zO=kO.transaction(OO,"readwrite");yO(zO),null===(LO=zO.commit)||void 0===LO||LO.call(zO),RO(zO).catch(EO)}catch(zO){EO(zO)}};null===this.db?this.open().then(kO,(OO=>{this.fail(OO)})):kO(this.db)}fail(OO){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",OO),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const OO=OO=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",OO)};try{const yO=this.db.transaction(["domTail"],"readwrite");for(const OO of this.tailRecordings)yO.objectStore("domTail").delete(KO(OO));RO(yO).catch(OO)}catch(yO){OO(yO)}}open(){return this.opening??=new Promise(((OO,yO)=>{const EO=indexedDB.open(bO,5);EO.onupgradeneeded=OO=>{const yO=EO.result;OO.oldVersion<1&&(yO.createObjectStore("recordings",{keyPath:"recordingId"}),yO.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),yO.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),yO.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),yO.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),OO.oldVersion<2&&yO.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),OO.oldVersion<3&&yO.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),OO.oldVersion<4&&yO.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),yO.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let kO=!1;EO.onblocked=()=>{kO=!0,yO(new Error("An older tab holds the upload journal at an earlier version"))},EO.onsuccess=()=>{kO?EO.result.close():(this.db=EO.result,this.db.onversionchange=()=>{var OO;this.dropTails(),null===(OO=this.db)||void 0===OO||OO.close(),this.db=null,this.opening=null},OO(EO.result))},EO.onerror=()=>{yO(EO.error)}})),this.opening}}const fO=.56,GO=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:fO},{fpsScale:.5,areaScale:fO},{fpsScale:1/3,areaScale:fO},{fpsScale:1/6,areaScale:fO},{fpsScale:0,areaScale:fO}];function ZO(OO,yO){const{maxFps:EO,maxMacroblocks:kO}=OO;return{maxFps:Math.max(Math.min(2,EO),Math.round(EO*yO.fpsScale)),maxMacroblocks:Math.max(Math.min(510,kO),Math.floor(kO*yO.areaScale))}}class vO{constructor(){let OO=arguments.length>0&&void 0!==arguments[0]?arguments[0]:GO.length-1;this.lowestLevel=OO,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return GO[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(OO){this.firstSampleMs??=OO.nowMs;const yO=null!==OO.pingMs&&OO.pingMs>300,EO=OO.nowMs-this.firstSampleMs>=3e4;EO&&(null!==OO.gameFps&&OO.gameFps<24||yO)?this.gameStrugglingSinceMs??=OO.nowMs:this.gameStrugglingSinceMs=null,EO&&OO.encoderBackpressureDrops>0?this.backpressureSinceMs??=OO.nowMs:this.backpressureSinceMs=null;const kO=null!==this.backpressureSinceMs&&OO.nowMs-this.backpressureSinceMs>=3e3,LO=kO||null!==this.gameStrugglingSinceMs&&OO.nowMs-this.gameStrugglingSinceMs>=1e4,zO=this.steppedDownForGameFps?45:24,nO=0===OO.encoderBackpressureDrops&&!yO&&(null===OO.gameFps||OO.gameFps>=zO);return LO?(this.healthySinceMs=null,this.level<this.lowestLevel&&OO.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=OO.nowMs,this.lastChangeReason=kO?"encoderBackpressure":yO?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):nO&&0!==this.level?(this.healthySinceMs??=OO.nowMs,OO.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=OO.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function JO(OO,yO){return OO.width===yO.width&&OO.height===yO.height}function pO(OO){return Math.max(2,2*Math.floor(OO/2))}function mO(OO){return Math.ceil(OO.width/16)*Math.ceil(OO.height/16)}function jO(OO,yO,EO){const kO=OO.bitrate*mO(yO)/OO.maxMacroblocks;return EO*Math.min(OO.bitrate,Math.max(OO.minBitrate,kO/EO))}class sO{constructor(OO){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/OO}setMaxFps(OO){const yO=1e3/OO;this.nextDueMs+=yO-this.intervalMs,this.intervalMs=yO}shouldKeep(OO){return!(OO<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=OO-this.nextDueMs>this.intervalMs?OO+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const oO=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],iO=["variable","constant"],lO=["realtime","quality"],TO=["quality","realtime"];class uO{constructor(){this.canvas=null,this.context=null}scale(OO,yO){if(OO.displayWidth===yO.width&&OO.displayHeight===yO.height)return OO;return this.contextFor(yO).drawImage(OO,0,0,yO.width,yO.height),new VideoFrame(this.canvas,{timestamp:OO.timestamp,alpha:"discard"})}contextFor(OO){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(OO.width,OO.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===OO.width&&this.canvas.height===OO.height||(this.canvas.width=OO.width,this.canvas.height=OO.height),this.context}}function qO(OO){if(!OO)throw new Error("Assertion failed.")}const xO=Math.PI/180,NO=(Math.PI,[1,0,0,0,1,0,0,0,1]),IO=OO=>{const yO=OO*xO,EO=Math.round(Math.cos(yO)),kO=Math.round(Math.sin(yO));return[EO,kO,0,-kO,EO,0,0,0,1]},YO=(OO,yO)=>[1,0,0,0,1,0,OO,yO,1],XO=(OO,yO)=>{const EO=new Array(9);for(let kO=0;kO<3;kO++)for(let LO=0;LO<3;LO++)EO[3*kO+LO]=OO[3*kO]*yO[LO]+OO[3*kO+1]*yO[3+LO]+OO[3*kO+2]*yO[6+LO];return EO},aO=OO=>OO&&OO[OO.length-1],CO=OO=>OO>=0&&OO<2**32,PO=OO=>{let yO=0;for(;0===OO.readBits(1)&&yO<32;)yO++;if(yO>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<yO)-1+OO.readBits(yO)},rO=OO=>{const yO=PO(OO);return 0===(1&yO)?-(yO>>1):yO+1>>1},WO=OO=>OO.constructor===Uint8Array?OO:ArrayBuffer.isView(OO)?new Uint8Array(OO.buffer,OO.byteOffset,OO.byteLength):new Uint8Array(OO),AO=OO=>OO.constructor===DataView?OO:ArrayBuffer.isView(OO)?new DataView(OO.buffer,OO.byteOffset,OO.byteLength):new DataView(OO),eO="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let OO=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const yO=new Uint8Array(3*OO.length);let EO=0;for(let kO=0;kO<OO.length;kO++){let LO=OO.charCodeAt(kO);if(LO<128)yO[EO++]=LO;else if(LO<2048)yO[EO++]=192|LO>>6,yO[EO++]=128|63&LO;else if(LO<55296||LO>57343)yO[EO++]=224|LO>>12,yO[EO++]=128|LO>>6&63,yO[EO++]=128|63&LO;else{const zO=kO+1<OO.length?OO.charCodeAt(kO+1):0;LO<56320&&zO>=56320&&zO<=57343?(LO=65536+(LO-55296<<10)+(zO-56320),kO++,yO[EO++]=240|LO>>18,yO[EO++]=128|LO>>12&63,yO[EO++]=128|LO>>6&63,yO[EO++]=128|63&LO):(yO[EO++]=239,yO[EO++]=191,yO[EO++]=189)}}return yO.slice(0,EO)}},SO=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new eO),MO={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},Oy={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},yy={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Ey=OO=>!OO||null==OO.primaries&&null==OO.transfer&&null==OO.matrix&&null==OO.fullRange,ky=OO=>OO instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&OO instanceof SharedArrayBuffer||ArrayBuffer.isView(OO);class Ly{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let OO;const yO=new Promise((yO=>{let EO=!1;OO=()=>{EO||(yO(),this.pending--,EO=!0)}})),EO=this.currentPromise;return this.currentPromise=yO,this.pending++,await EO,OO}}const zy=()=>{let OO,yO;return{promise:new Promise(((EO,kO)=>{OO=EO,yO=kO})),resolve:OO,reject:yO}},ny=OO=>{throw new Error(`Unexpected value: ${OO}`)},dy=(OO,yO,EO,kO)=>{EO>>>=0,EO&=16777215,kO?(OO.setUint8(yO,255&EO),OO.setUint8(yO+1,EO>>>8&255),OO.setUint8(yO+2,EO>>>16&255)):(OO.setUint8(yO,EO>>>16&255),OO.setUint8(yO+1,EO>>>8&255),OO.setUint8(yO+2,255&EO))},By="und",Hy=OO=>{let yO=0;for(;0!==OO;)OO&=OO-1,yO++;return yO},Qy=/^[a-z]{3}$/,hy=1e6*(1+Number.EPSILON);const Vy=(async()=>{})().constructor,ty=OO=>OO instanceof Vy||OO instanceof Promise||"function"===typeof OO?.then,gy=function*(OO){for(const yO in OO){const EO=OO[yO];void 0!==EO&&(yield{key:yO,value:EO})}},wy=OO=>"number"===typeof OO&&!Number.isNaN(OO),by=OO=>{qO(Number.isInteger(OO.num)),qO(Number.isInteger(OO.den)),qO(0!==OO.den);let yO=Math.abs(OO.num),EO=Math.abs(OO.den);for(;0!==EO;){const OO=yO%EO;yO=EO,EO=OO}const kO=yO||1;return{num:OO.num/kO,den:OO.den/kO}};new Map,new Map;const Dy=OO=>Array.isArray(OO)?OO:[OO];class Uy{constructor(){this._listeners=new Map}on(OO,yO,EO){this._listeners.has(OO)||this._listeners.set(OO,new Set);const kO={bh:yO,once:EO?.once??!1};return this._listeners.get(OO).add(kO),()=>{this._listeners.get(OO)?.delete(kO)}}_emit(){for(var OO=arguments.length,yO=new Array(OO),EO=0;EO<OO;EO++)yO[EO]=arguments[EO];const[kO,LO]=yO,zO=this._listeners.get(kO);if(zO)for(const dO of zO){try{dO.bh(LO)}catch(nO){console.error(nO)}dO.once&&zO.delete(dO)}}}const Ry=OO=>null!==OO&&"object"===typeof OO&&Object.getPrototypeOf(OO)===Object.prototype&&Object.values(OO).every((OO=>"string"===typeof OO));class Ky{constructor(OO,yO){if(this.data=OO,this.mimeType=yO,!(OO instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof yO)throw new TypeError("mimeType must be a string.")}}class cy{constructor(OO,yO,EO,kO){if(this.data=OO,this.mimeType=yO,this.name=EO,this.description=kO,!(OO instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==yO&&"string"!==typeof yO)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==EO&&"string"!==typeof EO)throw new TypeError("name, when provided, must be a string.");if(void 0!==kO&&"string"!==typeof kO)throw new TypeError("description, when provided, must be a string.")}}class Fy{constructor(OO){this.bytes=OO,this.pos=0}seekToByte(OO){this.pos=8*OO}readBit(){const OO=Math.floor(this.pos/8),yO=this.bytes[OO]??0,EO=7-(7&this.pos),kO=(yO&1<<EO)>>EO;return this.pos++,kO}readBits(OO){if(1===OO)return this.readBit();let yO=0;for(let EO=0;EO<OO;EO++)yO<<=1,yO|=this.readBit();return yO}writeBits(OO,yO){const EO=this.pos+OO;for(let kO=this.pos;kO<EO;kO++){const OO=Math.floor(kO/8);let LO=this.bytes[OO];const zO=7-(7&kO);LO&=~(1<<zO),LO|=(yO&1<<EO-kO-1)>>EO-kO-1<<zO,this.bytes[OO]=LO}this.pos=EO}copyBits(OO,yO){let EO=0;for(;EO<OO-7;EO+=8)this.writeBits(8,yO.readBits(8));const kO=OO-EO;kO>0&&this.writeBits(kO,yO.readBits(kO))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const OO=this.pos/8,yO=this.bytes[OO]??0;return this.pos+=8,yO}skipBits(OO){this.pos+=OO}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const OO=new Fy(this.bytes);return OO.pos=this.pos,OO}}const fy=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Gy=[-1,1,2,3,4,5,6,8],Zy=OO=>{const yO=5===OO.objectType||29===OO.objectType,EO=29===OO.objectType,kO=yO?OO.outputSampleRate/2:OO.outputSampleRate,LO=EO?1:OO.outputNumberOfChannels,zO=Gy.indexOf(LO);if(-1===zO)throw new TypeError(`Unsupported number of channels: ${OO.outputNumberOfChannels}`);let nO=16;OO.objectType>=32&&(nO+=6),15===py(kO)&&(nO+=24),yO&&(nO+=9,15===py(OO.outputSampleRate)&&(nO+=24));const dO=Math.ceil(nO/8),BO=new Uint8Array(dO),HO=new Fy(BO);return vy(HO,OO.objectType),Jy(HO,kO),HO.writeBits(4,zO),yO&&(Jy(HO,OO.outputSampleRate),vy(HO,2)),HO.writeBits(3,0),BO},vy=(OO,yO)=>{yO<32?OO.writeBits(5,yO):(OO.writeBits(5,31),OO.writeBits(6,yO-32))},Jy=(OO,yO)=>{const EO=py(yO);OO.writeBits(4,EO),15===EO&&OO.writeBits(24,yO)},py=OO=>{const yO=fy.indexOf(OO);return-1===yO?15:yO};var my;!function(OO){OO[OO.Silent=0]="Silent",OO[OO.Errors=1]="Errors",OO[OO.Warnings=2]="Warnings",OO[OO.Info=3]="Info"}(my||(my={}));class jy{constructor(){}static get level(){return jy._level}static set level(OO){if(OO!==my.Silent&&OO!==my.Errors&&OO!==my.Warnings&&OO!==my.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");jy._level=OO}static get _emitter(){return jy._emitterInstance??=new Uy}static on(OO,yO,EO){return jy._emitter.on(OO,yO,EO)}static _error(){for(var OO=arguments.length,yO=new Array(OO),EO=0;EO<OO;EO++)yO[EO]=arguments[EO];jy._emitter._emit("error",yO),jy._level>=my.Errors&&console.error(...yO)}static _warn(){for(var OO=arguments.length,yO=new Array(OO),EO=0;EO<OO;EO++)yO[EO]=arguments[EO];jy._emitter._emit("warn",yO),jy._level>=my.Warnings&&console.warn(...yO)}static _info(){for(var OO=arguments.length,yO=new Array(OO),EO=0;EO<OO;EO++)yO[EO]=arguments[EO];jy._emitter._emit("info",yO),jy._level>=my.Info&&console.info(...yO)}}jy._level=my.Info,jy._emitterInstance=null;const sy=[48e3,44100,32e3],oy=[24e3,22050,16e3],iy="Mediabunny v1.61.3";var ly,Ty;!function(OO){OO[OO.NON_IDR_SLICE=1]="NON_IDR_SLICE",OO[OO.SLICE_DPA=2]="SLICE_DPA",OO[OO.SLICE_DPB=3]="SLICE_DPB",OO[OO.SLICE_DPC=4]="SLICE_DPC",OO[OO.IDR=5]="IDR",OO[OO.SEI=6]="SEI",OO[OO.SPS=7]="SPS",OO[OO.PPS=8]="PPS",OO[OO.AUD=9]="AUD",OO[OO.SPS_EXT=13]="SPS_EXT"}(ly||(ly={})),function(OO){OO[OO.RASL_N=8]="RASL_N",OO[OO.RASL_R=9]="RASL_R",OO[OO.BLA_W_LP=16]="BLA_W_LP",OO[OO.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",OO[OO.VPS_NUT=32]="VPS_NUT",OO[OO.SPS_NUT=33]="SPS_NUT",OO[OO.PPS_NUT=34]="PPS_NUT",OO[OO.AUD_NUT=35]="AUD_NUT",OO[OO.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",OO[OO.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(Ty||(Ty={}));const uy=function*(OO){let yO=0,EO=-1;for(;yO<OO.length-2;){const kO=OO.indexOf(0,yO);if(-1===kO||kO>=OO.length-2)break;yO=kO;let LO=0;yO+3<OO.length&&0===OO[yO+1]&&0===OO[yO+2]&&1===OO[yO+3]?LO=4:0===OO[yO+1]&&1===OO[yO+2]&&(LO=3),0!==LO?(-1!==EO&&yO>EO&&(yield{offset:EO,length:yO-EO}),EO=yO+LO,yO=EO):yO++}-1!==EO&&EO<OO.length&&(yield{offset:EO,length:OO.length-EO})},qy=OO=>31&OO,xy=OO=>{const yO=[],EO=OO.length;for(let kO=0;kO<EO;kO++)kO+2<EO&&0===OO[kO]&&0===OO[kO+1]&&3===OO[kO+2]?(yO.push(0,0),kO+=2):yO.push(OO[kO]);return new Uint8Array(yO)},Ny=(new Uint8Array([0,0,0,1]),(OO,yO)=>{const EO=OO.reduce(((OO,EO)=>OO+yO+EO.byteLength),0),kO=new Uint8Array(EO);let LO=0;for(const zO of OO){const OO=new DataView(kO.buffer,kO.byteOffset,kO.byteLength);switch(yO){case 1:OO.setUint8(LO,zO.byteLength);break;case 2:OO.setUint16(LO,zO.byteLength,!1);break;case 3:dy(OO,LO,zO.byteLength,!1);break;case 4:OO.setUint32(LO,zO.byteLength,!1)}LO+=yO,kO.set(zO,LO),LO+=zO.byteLength}return kO}),Iy=OO=>{try{const yO=[],EO=[],kO=[];for(const dO of uy(OO)){const LO=OO.subarray(dO.offset,dO.offset+dO.length),zO=qy(LO[0]);zO===ly.SPS?yO.push(LO):zO===ly.PPS?EO.push(LO):zO===ly.SPS_EXT&&kO.push(LO)}if(0===yO.length)return null;if(0===EO.length)return null;const LO=yO[0],zO=Xy(LO);qO(null!==zO);const nO=100===zO.profileIdc||110===zO.profileIdc||122===zO.profileIdc||144===zO.profileIdc;return{configurationVersion:1,avcProfileIndication:zO.profileIdc,profileCompatibility:zO.constraintFlags,avcLevelIndication:zO.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:yO,pictureParameterSets:EO,chromaFormat:nO?zO.chromaFormatIdc:null,bitDepthLumaMinus8:nO?zO.bitDepthLumaMinus8:null,bitDepthChromaMinus8:nO?zO.bitDepthChromaMinus8:null,sequenceParameterSetExt:nO?kO:null}}catch(yO){return jy._error("Error building AVC Decoder Configuration Record:",yO),null}},Yy={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Xy=OO=>{try{const yO=xy(OO),EO=new Fy(yO);EO.skipBits(1),EO.skipBits(2);if(7!==EO.readBits(5))return null;const kO=EO.readAlignedByte(),LO=EO.readAlignedByte(),zO=EO.readAlignedByte();PO(EO);let nO=1,dO=0,BO=0,HO=0;if(100===kO||110===kO||122===kO||244===kO||44===kO||83===kO||86===kO||118===kO||128===kO){nO=PO(EO),3===nO&&(HO=EO.readBits(1)),dO=PO(EO),BO=PO(EO),EO.skipBits(1);if(EO.readBits(1))for(let OO=0;OO<(3!==nO?8:12);OO++){if(EO.readBits(1)){const yO=OO<6?16:64;let kO=8,LO=8;for(let OO=0;OO<yO;OO++){if(0!==LO){LO=(kO+rO(EO)+256)%256}kO=0===LO?kO:LO}}}}PO(EO);const QO=PO(EO);if(0===QO)PO(EO);else if(1===QO){EO.skipBits(1),rO(EO),rO(EO);const OO=PO(EO);for(let yO=0;yO<OO;yO++)rO(EO)}PO(EO),EO.skipBits(1);const hO=PO(EO),VO=PO(EO),tO=16*(hO+1),gO=16*(VO+1);let wO=tO,bO=gO;const DO=EO.readBits(1);DO||EO.skipBits(1),EO.skipBits(1);if(EO.readBits(1)){const OO=PO(EO),yO=PO(EO),kO=PO(EO),LO=PO(EO);let zO,dO;if(0===(0===HO?nO:0))zO=1,dO=2-DO;else{zO=3===nO?1:2,dO=(1===nO?2:1)*(2-DO)}wO-=zO*(OO+yO),bO-=dO*(kO+LO)}let UO=2,RO=2,KO=2,cO=0,FO={num:1,den:1},fO=null,GO=null,ZO=null,vO=null;const JO=EO.pos;if(EO.readBits(1)){if(EO.readBits(1)){const OO=EO.readBits(8);if(255===OO)FO={num:EO.readBits(16),den:EO.readBits(16)};else{const yO=Yy[OO];yO&&(FO=yO)}}EO.readBits(1)&&EO.skipBits(1);if(EO.readBits(1)){EO.skipBits(3),cO=EO.readBits(1);EO.readBits(1)&&(UO=EO.readBits(8),RO=EO.readBits(8),KO=EO.readBits(8))}EO.readBits(1)&&(PO(EO),PO(EO));EO.readBits(1)&&(EO.skipBits(32),EO.skipBits(32),EO.skipBits(1));const OO=EO.readBits(1);OO&&ay(EO);const yO=EO.readBits(1);yO&&ay(EO),(OO||yO)&&EO.skipBits(1),EO.skipBits(1),ZO=EO.pos,vO=EO.readBits(1),vO&&(EO.skipBits(1),PO(EO),PO(EO),PO(EO),PO(EO),fO=PO(EO),GO=PO(EO))}if(null===fO){qO(null===GO);if(44!==kO&&86!==kO&&100!==kO&&110!==kO&&122!==kO&&244!==kO||!(16&LO)){const OO=hO+1,yO=(2-DO)*(VO+1),EO=FE.find((OO=>OO.level>=zO))??aO(FE),kO=Math.min(Math.floor(EO.maxDpbMbs/(OO*yO)),16);fO=kO,GO=kO}else fO=0,GO=0}return qO(null!==GO),{emulationUnpreventedBytes:yO,profileIdc:kO,constraintFlags:LO,levelIdc:zO,frameMbsOnlyFlag:DO,chromaFormatIdc:nO,bitDepthLumaMinus8:dO,bitDepthChromaMinus8:BO,codedWidth:tO,codedHeight:gO,displayWidth:wO,displayHeight:bO,pixelAspectRatio:FO,colourPrimaries:UO,matrixCoefficients:KO,transferCharacteristics:RO,fullRangeFlag:cO,numReorderFrames:fO,maxDecFrameBuffering:GO,vuiParametersFlagBitOffset:JO,bitstreamRestrictionFlagBitOffset:ZO,bitstreamRestrictionFlag:vO}}catch(yO){return jy._error("Error parsing AVC SPS:",yO),null}},ay=OO=>{const yO=PO(OO);OO.skipBits(4),OO.skipBits(4);for(let EO=0;EO<=yO;EO++)PO(OO),PO(OO),OO.skipBits(1);OO.skipBits(5),OO.skipBits(5),OO.skipBits(5),OO.skipBits(5)},Cy=OO=>OO>>1&63,Py=OO=>{try{const yO=[],EO=[],kO=[],LO=[];for(const BO of uy(OO)){const zO=OO.subarray(BO.offset,BO.offset+BO.length),nO=Cy(zO[0]);nO===Ty.VPS_NUT?yO.push(zO):nO===Ty.SPS_NUT?EO.push(zO):nO===Ty.PPS_NUT?kO.push(zO):nO!==Ty.PREFIX_SEI_NUT&&nO!==Ty.SUFFIX_SEI_NUT||LO.push(zO)}if(0===EO.length||0===kO.length)return null;const zO=(OO=>{try{const yO=new Fy(xy(OO));yO.skipBits(16),yO.readBits(4);const EO=yO.readBits(3),kO=yO.readBits(1),{general_profile_space:LO,general_tier_flag:zO,general_profile_idc:nO,general_profile_compatibility_flags:dO,general_constraint_indicator_flags:BO,general_level_idc:HO}=ry(yO,EO);PO(yO);const QO=PO(yO);let hO=0;3===QO&&(hO=yO.readBits(1));const VO=PO(yO),tO=PO(yO);let gO=VO,wO=tO;if(yO.readBits(1)){const OO=PO(yO),EO=PO(yO),kO=PO(yO),LO=PO(yO);let zO=1,nO=1;const dO=0===hO?QO:0;1===dO?(zO=2,nO=2):2===dO&&(zO=2,nO=1),gO-=(OO+EO)*zO,wO-=(kO+LO)*nO}const bO=PO(yO),DO=PO(yO);PO(yO);const UO=yO.readBits(1);let RO=0;for(let OO=UO?0:EO;OO<=EO;OO++)PO(yO),RO=PO(yO),PO(yO);PO(yO),PO(yO),PO(yO),PO(yO),PO(yO),PO(yO),yO.readBits(1)&&yO.readBits(1)&&Wy(yO),yO.skipBits(1),yO.skipBits(1),yO.readBits(1)&&(yO.skipBits(4),yO.skipBits(4),PO(yO),PO(yO),yO.skipBits(1));const KO=PO(yO);if(Ay(yO,KO),yO.readBits(1)){const OO=PO(yO);for(let EO=0;EO<OO;EO++)PO(yO),yO.skipBits(1)}yO.skipBits(1),yO.skipBits(1);let cO=2,FO=2,fO=2,GO=0,ZO=0,vO={num:1,den:1};if(yO.readBits(1)){const OO=Sy(yO,EO);vO=OO.pixelAspectRatio,cO=OO.colourPrimaries,FO=OO.transferCharacteristics,fO=OO.matrixCoefficients,GO=OO.fullRangeFlag,ZO=OO.minSpatialSegmentationIdc}return{displayWidth:gO,displayHeight:wO,pixelAspectRatio:vO,colourPrimaries:cO,transferCharacteristics:FO,matrixCoefficients:fO,fullRangeFlag:GO,maxDecFrameBuffering:RO+1,spsMaxSubLayersMinus1:EO,spsTemporalIdNestingFlag:kO,generalProfileSpace:LO,generalTierFlag:zO,generalProfileIdc:nO,generalProfileCompatibilityFlags:dO,generalConstraintIndicatorFlags:BO,generalLevelIdc:HO,chromaFormatIdc:QO,bitDepthLumaMinus8:bO,bitDepthChromaMinus8:DO,minSpatialSegmentationIdc:ZO}}catch(yO){return jy._error("Error parsing HEVC SPS:",yO),null}})(EO[0]);if(!zO)return null;let nO=0;if(kO.length>0){const OO=kO[0],yO=new Fy(xy(OO));yO.skipBits(16),PO(yO),PO(yO),yO.skipBits(1),yO.skipBits(1),yO.skipBits(3),yO.skipBits(1),yO.skipBits(1),PO(yO),PO(yO),rO(yO),yO.skipBits(1),yO.skipBits(1),yO.readBits(1)&&PO(yO),rO(yO),rO(yO),yO.skipBits(1),yO.skipBits(1),yO.skipBits(1),yO.skipBits(1);const EO=yO.readBits(1),LO=yO.readBits(1);nO=EO||LO?EO&&!LO?2:!EO&&LO?3:0:0}const dO=[...yO.length?[{arrayCompleteness:1,nalUnitType:Ty.VPS_NUT,nalUnits:yO}]:[],...EO.length?[{arrayCompleteness:1,nalUnitType:Ty.SPS_NUT,nalUnits:EO}]:[],...kO.length?[{arrayCompleteness:1,nalUnitType:Ty.PPS_NUT,nalUnits:kO}]:[],...LO.length?[{arrayCompleteness:1,nalUnitType:Cy(LO[0][0]),nalUnits:LO}]:[]];return{configurationVersion:1,generalProfileSpace:zO.generalProfileSpace,generalTierFlag:zO.generalTierFlag,generalProfileIdc:zO.generalProfileIdc,generalProfileCompatibilityFlags:zO.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:zO.generalConstraintIndicatorFlags,generalLevelIdc:zO.generalLevelIdc,minSpatialSegmentationIdc:zO.minSpatialSegmentationIdc,parallelismType:nO,chromaFormatIdc:zO.chromaFormatIdc,bitDepthLumaMinus8:zO.bitDepthLumaMinus8,bitDepthChromaMinus8:zO.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:zO.spsMaxSubLayersMinus1+1,temporalIdNested:zO.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:dO}}catch(yO){return jy._error("Error building HEVC Decoder Configuration Record:",yO),null}},ry=(OO,yO)=>{const EO=OO.readBits(2),kO=OO.readBits(1),LO=OO.readBits(5);let zO=0;for(let QO=0;QO<32;QO++)zO=zO<<1|OO.readBits(1);const nO=new Uint8Array(6);for(let QO=0;QO<6;QO++)nO[QO]=OO.readBits(8);const dO=OO.readBits(8),BO=[],HO=[];for(let QO=0;QO<yO;QO++)BO.push(OO.readBits(1)),HO.push(OO.readBits(1));if(yO>0)for(let QO=yO;QO<8;QO++)OO.skipBits(2);for(let QO=0;QO<yO;QO++)BO[QO]&&OO.skipBits(88),HO[QO]&&OO.skipBits(8);return{general_profile_space:EO,general_tier_flag:kO,general_profile_idc:LO,general_profile_compatibility_flags:zO,general_constraint_indicator_flags:nO,general_level_idc:dO}},Wy=OO=>{for(let yO=0;yO<4;yO++)for(let EO=0;EO<(3===yO?2:6);EO++){if(OO.readBits(1)){const EO=Math.min(64,1<<4+(yO<<1));yO>1&&rO(OO);for(let yO=0;yO<EO;yO++)rO(OO)}else PO(OO)}},Ay=(OO,yO)=>{const EO=[];for(let kO=0;kO<yO;kO++)EO[kO]=ey(OO,kO,yO,EO)},ey=(OO,yO,EO,kO)=>{let LO=0,zO=0,nO=0;if(0!==yO&&(zO=OO.readBits(1)),zO){if(yO===EO){nO=yO-(PO(OO)+1)}else nO=yO-1;OO.readBits(1),PO(OO);const zO=kO[nO]??0;for(let yO=0;yO<=zO;yO++){OO.readBits(1)||OO.readBits(1)}LO=kO[nO]}else{const yO=PO(OO),EO=PO(OO);for(let kO=0;kO<yO;kO++)PO(OO),OO.readBits(1);for(let kO=0;kO<EO;kO++)PO(OO),OO.readBits(1);LO=yO+EO}return LO},Sy=(OO,yO)=>{let EO=2,kO=2,LO=2,zO=0,nO=0,dO={num:1,den:1};if(OO.readBits(1)){const yO=OO.readBits(8);if(255===yO)dO={num:OO.readBits(16),den:OO.readBits(16)};else{const OO=Yy[yO];OO&&(dO=OO)}}return OO.readBits(1)&&OO.readBits(1),OO.readBits(1)&&(OO.readBits(3),zO=OO.readBits(1),OO.readBits(1)&&(EO=OO.readBits(8),kO=OO.readBits(8),LO=OO.readBits(8))),OO.readBits(1)&&(PO(OO),PO(OO)),OO.readBits(1),OO.readBits(1),OO.readBits(1),OO.readBits(1)&&(PO(OO),PO(OO),PO(OO),PO(OO)),OO.readBits(1)&&(OO.readBits(32),OO.readBits(32),OO.readBits(1)&&PO(OO),OO.readBits(1)&&My(OO,!0,yO)),OO.readBits(1)&&(OO.readBits(1),OO.readBits(1),OO.readBits(1),nO=PO(OO),PO(OO),PO(OO),PO(OO),PO(OO)),{pixelAspectRatio:dO,colourPrimaries:EO,transferCharacteristics:kO,matrixCoefficients:LO,fullRangeFlag:zO,minSpatialSegmentationIdc:nO}},My=(OO,yO,EO)=>{let kO=!1,LO=!1,zO=!1;yO&&(kO=1===OO.readBits(1),LO=1===OO.readBits(1),(kO||LO)&&(zO=1===OO.readBits(1),zO&&(OO.readBits(8),OO.readBits(5),OO.readBits(1),OO.readBits(5)),OO.readBits(4),OO.readBits(4),zO&&OO.readBits(4),OO.readBits(5),OO.readBits(5),OO.readBits(5)));for(let nO=0;nO<=EO;nO++){let yO=!0;1===OO.readBits(1)||(yO=1===OO.readBits(1));let EO=!1;yO?PO(OO):EO=1===OO.readBits(1);let nO=1;if(!EO){nO=PO(OO)+1}kO&&OE(OO,nO,zO),LO&&OE(OO,nO,zO)}},OE=(OO,yO,EO)=>{for(let kO=0;kO<yO;kO++)PO(OO),PO(OO),EO&&(PO(OO),PO(OO)),OO.readBits(1)};var yE;!function(OO){OO[OO.audAllowed=0]="audAllowed",OO[OO.beforeFirstVcl=1]="beforeFirstVcl",OO[OO.afterFirstVcl=2]="afterFirstVcl",OO[OO.eoBitstreamAllowed=3]="eoBitstreamAllowed",OO[OO.noMoreDataAllowed=4]="noMoreDataAllowed"}(yE||(yE={}));const EE=OO=>{const yO=AO(OO),EO=yO.getUint8(9),kO=yO.getUint16(10,!0),LO=yO.getUint32(12,!0),zO=yO.getInt16(16,!0),nO=yO.getUint8(18);let dO=null;return nO&&(dO=OO.subarray(19,21+EO)),{outputChannelCount:EO,preSkip:kO,inputSampleRate:LO,outputGain:zO,channelMappingFamily:nO,channelMappingTable:dO}};var kE;!function(OO){OO[OO.STREAMINFO=0]="STREAMINFO",OO[OO.VORBIS_COMMENT=4]="VORBIS_COMMENT",OO[OO.PICTURE=6]="PICTURE"}(kE||(kE={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const LE=[1,2,3,6],zE=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],nE=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],dE=[16,16,20,20,0,24,24,0],BE=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],HE=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],QE=[32e3,44100,48e3,0],hE=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],VE=[512,1024,2048,4096],tE=OO=>{const yO=gE(OO),EO=AO(OO);let kO=yO?4*Math.ceil(yO.frameSize/4):0,LO=null;for(;kO+4<=OO.length&&1683496997===EO.getUint32(kO);){const yO=wE(OO.subarray(kO));if(!yO)break;LO??=yO,kO+=yO.frameSize}if(yO)return{frameSize:LO?kO:yO.frameSize,sampleRate:yO.sampleRate,numberOfChannels:yO.numberOfChannels,sampleCount:yO.sampleCount,channelLayout:yO.channelLayout,pcmResolution:yO.pcmResolution,bitRate:yO.bitRate,core:yO,hasExtensions:null!==LO};if(!LO?.asset)return null;const{asset:zO}=LO;return{frameSize:kO,sampleRate:zO.sampleRate,numberOfChannels:zO.numberOfChannels,sampleCount:zO.sampleCount,channelLayout:zO.channelLayout,pcmResolution:zO.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},gE=OO=>{if(OO.length<18)return null;if(127!==OO[0]||254!==OO[1]||128!==OO[2]||1!==OO[3])return null;const yO=new Fy(OO);if(yO.skipBits(32),yO.skipBits(1),31!==yO.readBits(5))return null;const EO=yO.readBits(1),kO=yO.readBits(7)+1;if(kO%8!==0)return null;const LO=yO.readBits(14)+1;if(LO<96)return null;const zO=yO.readBits(6);if(zO>=BE.length)return null;const nO=zE[yO.readBits(4)];if(0===nO)return null;const dO=nE[yO.readBits(5)];if(0!==yO.readBits(1))return null;yO.skipBits(4),yO.skipBits(5);const BO=yO.readBits(2);if(3===BO)return null;yO.skipBits(1),EO&&yO.skipBits(16),yO.skipBits(7);const HO=dE[yO.readBits(3)];if(0===HO)return null;const QO=0!==BO;return{frameSize:LO,sampleRate:nO,numberOfChannels:BE[zO]+(QO?1:0),sampleCount:32*kO,channelLayout:HE[zO]|(QO?8:0),amode:zO,lfePresent:QO,bitRate:dO,pcmResolution:HO}},wE=OO=>{if(OO.length<10)return null;if(100!==OO[0]||88!==OO[1]||32!==OO[2]||37!==OO[3])return null;const yO=new Fy(OO);yO.skipBits(32),yO.skipBits(8);const EO=yO.readBits(2),kO=yO.readBits(1),LO=8+4*kO,zO=16+4*kO;yO.skipBits(LO);const nO=yO.readBits(zO)+1,dO={frameSize:nO,asset:null};if(!yO.readBits(1))return dO;const BO=QE[yO.readBits(2)],HO=512*(yO.readBits(3)+1);yO.readBits(1)&&yO.skipBits(36);const QO=yO.readBits(3)+1,hO=yO.readBits(3)+1,VO=[];for(let DO=0;DO<QO;DO++)VO.push(yO.readBits(EO+1));for(const DO of VO)yO.skipBits(8*Hy(DO));if(yO.readBits(1)){yO.skipBits(2);const OO=yO.readBits(2)+1<<2,EO=yO.readBits(2)+1;yO.skipBits(EO*OO)}for(let DO=0;DO<hO;DO++)yO.skipBits(zO);yO.skipBits(9),yO.skipBits(3),yO.readBits(1)&&yO.skipBits(4),yO.readBits(1)&&yO.skipBits(24),yO.readBits(1)&&yO.skipBits(8*(yO.readBits(10)+1));const tO=yO.readBits(5)+1,gO=hE[yO.readBits(4)],wO=yO.readBits(8)+1;let bO=0;if(yO.readBits(1)&&(wO>2&&yO.skipBits(1),wO>6&&yO.skipBits(1),yO.readBits(1))){const OO=yO.readBits(2)+1<<2;bO=yO.readBits(OO)}return 0===BO||yO.getBitsLeft()<0?dO:{frameSize:nO,asset:{sampleRate:gO,numberOfChannels:wO,sampleCount:Math.round(HO*gO/BO),channelLayout:bO,pcmResolution:tO}}},bE=OO=>{const yO=new Uint8Array(20),EO=AO(yO);EO.setUint32(0,OO.sampleRate),EO.setUint32(4,OO.bitRate),EO.setUint32(8,OO.bitRate),yO[12]=OO.pcmResolution;const kO=OO.core&&!OO.hasExtensions?1:0,LO=new Fy(yO);return LO.seekToByte(13),LO.writeBits(2,Math.max(VE.indexOf(OO.sampleCount),0)),LO.writeBits(5,kO),LO.writeBits(1,OO.core?.lfePresent?1:0),LO.writeBits(6,OO.core?.amode??0),LO.writeBits(14,OO.core?OO.core.frameSize-1:0),LO.writeBits(1,0),LO.writeBits(3,0),LO.writeBits(16,OO.channelLayout),LO.writeBits(1,0),LO.writeBits(1,0),LO.writeBits(1,0),LO.writeBits(5,0),yO},DE=["avc","hevc","vp9","av1","vp8","prores"],UE=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],RE=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],KE=[...RE,...UE],cE=["webvtt"],FE=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],fE=["ap4x","ap4h","apch","apcn","apcs","apco"],GE=["dtsc","dtsh","dtsl","dtse"],ZE=OO=>{const yO=OO.split("."),EO=Number(yO[1]),kO=yO[2],LO=(EO<<5)+Number(kO.slice(0,-1)),zO="H"===kO.slice(-1)?1:0,nO=Number(yO[3]);return[129,LO,(zO<<7)+((8===nO?0:1)<<6)+((12===nO?1:0)<<5)+((yO[4]?Number(yO[4]):0)<<4)+((yO[5]?Number(yO[5][0]):1)<<3)+((yO[5]?Number(yO[5][1]):1)<<2)+(yO[5]?Number(yO[5][2]):0),0]},vE=/^pcm-([usf])(\\d+)(be)?$/,JE=OO=>{if(qO(UE.includes(OO)),"ulaw"===OO)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===OO)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const yO=vE.exec(OO);let EO;qO(yO),EO="u"===yO[1]?"unsigned":"s"===yO[1]?"signed":"float";return{dataType:EO,sampleSize:Number(yO[2])/8,littleEndian:"be"!==yO[3],silentValue:"pcm-u8"===OO?128:0}},pE=OO=>OO.startsWith("avc1")||OO.startsWith("avc3")?"avc":OO.startsWith("hev1")||OO.startsWith("hvc1")?"hevc":"vp8"===OO?"vp8":OO.startsWith("vp09")?"vp9":OO.startsWith("av01")?"av1":fE.includes(OO)?"prores":"mp3"===OO||"mp4a.69"===OO||"mp4a.6B"===OO||"mp4a.6b"===OO||"mp4a.40.34"===OO?"mp3":OO.startsWith("mp4a.40.")||"mp4a.67"===OO?"aac":"opus"===OO||"Opus"===OO?"opus":"vorbis"===OO?"vorbis":"flac"===OO?"flac":"ac-3"===OO||"ac3"===OO?"ac3":"ec-3"===OO||"eac3"===OO?"eac3":GE.includes(OO)?"dts":"ulaw"===OO?"ulaw":"alaw"===OO?"alaw":vE.test(OO)?OO:"webvtt"===OO?"webvtt":null,mE=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...fE],jE=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,sE=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,oE=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,iE=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,lE=(OO,yO)=>{if(!OO)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof OO)throw new TypeError("Video chunk metadata must be an object.");if(!OO.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof OO.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof OO.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!mE.some((yO=>OO.decoderConfig.codec.startsWith(yO))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(OO.decoderConfig.codedWidth)||OO.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(OO.decoderConfig.codedHeight)||OO.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==OO.decoderConfig.displayAspectWidth&&(!Number.isInteger(OO.decoderConfig.displayAspectWidth)||OO.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==OO.decoderConfig.displayAspectHeight&&(!Number.isInteger(OO.decoderConfig.displayAspectHeight)||OO.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==OO.decoderConfig.displayAspectWidth!==(void 0!==OO.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==OO.decoderConfig.description&&!ky(OO.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==OO.decoderConfig.colorSpace){const{colorSpace:yO}=OO.decoderConfig;if("object"!==typeof yO)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const EO=Object.keys(MO);if(null!=yO.primaries&&!EO.includes(yO.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${EO.join(", ")}.`);const kO=Object.keys(Oy);if(null!=yO.transfer&&!kO.includes(yO.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${kO.join(", ")}.`);const LO=Object.keys(yy);if(null!=yO.matrix&&!LO.includes(yO.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${LO.join(", ")}.`);if(null!=yO.fullRange&&"boolean"!==typeof yO.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(OO.decoderConfig.codec.startsWith("avc1")||OO.decoderConfig.codec.startsWith("avc3")){if(!jE.test(OO.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(OO.decoderConfig.codec.startsWith("hev1")||OO.decoderConfig.codec.startsWith("hvc1")){if(!sE.test(OO.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(OO.decoderConfig.codec.startsWith("vp8")){if("vp8"!==OO.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(OO.decoderConfig.codec.startsWith("vp09")){if(!oE.test(OO.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(OO.decoderConfig.codec.startsWith("av01")){if(!iE.test(OO.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(fE.some((yO=>OO.decoderConfig.codec.startsWith(yO)))&&!fE.some((yO=>OO.decoderConfig.codec===yO)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${fE.join(", ")}.`);if(null!==yO&&pE(OO.decoderConfig.codec)!==yO)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${OO.decoderConfig.codec}\' does not fit to the track codec \'${yO}\'.`)},TE=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],uE=(OO,yO)=>{if(!OO)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof OO)throw new TypeError("Audio chunk metadata must be an object.");if(!OO.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof OO.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof OO.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!TE.some((yO=>OO.decoderConfig.codec.startsWith(yO))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(OO.decoderConfig.sampleRate)||OO.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(OO.decoderConfig.numberOfChannels)||OO.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==OO.decoderConfig.description&&!ky(OO.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(OO.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==OO.decoderConfig.codec&&"mp4a.6B"!==OO.decoderConfig.codec&&"mp4a.6b"!==OO.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(OO.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(OO.decoderConfig.codec.startsWith("mp3")||OO.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==OO.decoderConfig.codec&&"mp4a.69"!==OO.decoderConfig.codec&&"mp4a.6B"!==OO.decoderConfig.codec&&"mp4a.6b"!==OO.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(OO.decoderConfig.codec.startsWith("opus")){if("opus"!==OO.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(OO.decoderConfig.description&&OO.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(OO.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==OO.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!OO.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(OO.decoderConfig.codec.startsWith("flac")){if("flac"!==OO.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const yO=42;if(!OO.decoderConfig.description||OO.decoderConfig.description.byteLength<yO)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(OO.decoderConfig.codec.startsWith("ac-3")||OO.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==OO.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(OO.decoderConfig.codec.startsWith("ec-3")||OO.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==OO.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(OO.decoderConfig.codec.startsWith("dts")){if(!GE.includes(OO.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${GE.join(", ")}.`)}else if((OO.decoderConfig.codec.startsWith("pcm")||OO.decoderConfig.codec.startsWith("ulaw")||OO.decoderConfig.codec.startsWith("alaw"))&&!UE.includes(OO.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${UE.join(", ")}).`);if(null!==yO&&pE(OO.decoderConfig.codec)!==yO)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${OO.decoderConfig.codec}\' does not fit to the track codec \'${yO}\'.`)},qE=OO=>{if(!OO)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof OO)throw new TypeError("Subtitle metadata must be an object.");if(!OO.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof OO.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof OO.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var xE;!function(OO){OO[OO.FrameCount=1]="FrameCount",OO[OO.FileSize=2]="FileSize",OO[OO.Toc=4]="Toc"}(xE||(xE={}));class NE{constructor(OO,yO,EO,kO,LO){this.bytes=OO,this.view=yO,this.offset=EO,this.start=kO,this.end=LO,this.bufferPos=kO-EO}static tempFromBytes(OO){return new NE(OO,AO(OO),0,0,OO.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(OO){this.bufferPos=OO-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(OO){this.bufferPos+=OO}slice(OO){let yO=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-OO;if(OO<this.start||OO+yO>this.end)throw new RangeError("Slicing outside of original slice.");return new NE(this.bytes,this.view,this.offset,OO,OO+yO)}}const IE=(OO,yO)=>{if(OO.filePos<OO.start||OO.filePos+yO>OO.end)throw new RangeError(`Tried reading [${OO.filePos}, ${OO.filePos+yO}), but slice is [${OO.start}, ${OO.end}). This is likely an internal error, please report it alongside the file that caused it.`)},YE=(OO,yO)=>{IE(OO,yO);const EO=OO.bytes.subarray(OO.bufferPos,OO.bufferPos+yO);return OO.bufferPos+=yO,EO};var XE,aE;!function(OO){OO[OO.Unsynchronisation=128]="Unsynchronisation",OO[OO.ExtendedHeader=64]="ExtendedHeader",OO[OO.ExperimentalIndicator=32]="ExperimentalIndicator",OO[OO.Footer=16]="Footer"}(XE||(XE={})),function(OO){OO[OO.ISO_8859_1=0]="ISO_8859_1",OO[OO.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",OO[OO.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",OO[OO.UTF_8=3]="UTF_8"}(aE||(aE={}));class CE{constructor(OO){this.mutex=new Ly,this.trackTimestampInfo=new WeakMap,this.output=OO}onTrackClose(OO){}validateTimestamp(OO,yO,EO){let kO=this.trackTimestampInfo.get(OO);if(kO){if(EO&&(kO.maxTimestampBeforeLastKeyPacket=kO.maxTimestamp),null!==kO.maxTimestampBeforeLastKeyPacket&&yO<kO.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${yO}s, but largest timestamp is ${kO.maxTimestampBeforeLastKeyPacket}s.`);kO.maxTimestamp=Math.max(kO.maxTimestamp,yO)}else{if(!EO)throw new Error("First packet must be a key packet.");kO={maxTimestamp:yO,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(OO,kO)}}}const PE=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const rE=OO=>{const yO=Math.floor(OO/36e5),EO=Math.floor(OO%36e5/6e4),kO=Math.floor(OO%6e4/1e3),LO=OO%1e3;return yO.toString().padStart(2,"0")+":"+EO.toString().padStart(2,"0")+":"+kO.toString().padStart(2,"0")+"."+LO.toString().padStart(3,"0")};class WE{constructor(OO){this.writer=OO,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(OO){this.helperView.setUint32(0,OO,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(OO){this.helperView.setUint32(0,Math.floor(OO/2**32),!1),this.helperView.setUint32(4,OO,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(OO){for(let yO=0;yO<OO.length;yO++)this.helperView.setUint8(yO%8,OO.charCodeAt(yO)),yO%8===7&&this.writer.write(this.helper);OO.length%8!==0&&this.writer.write(this.helper.subarray(0,OO.length%8))}writeBox(OO){if(this.offsets.set(OO,this.writer.getPos()),OO.contents&&!OO.children)this.writeBoxHeader(OO,OO.size??OO.contents.byteLength+8),this.writer.write(OO.contents);else{const yO=this.writer.getPos();if(this.writeBoxHeader(OO,0),OO.contents&&this.writer.write(OO.contents),OO.children)for(const LO of OO.children)LO&&this.writeBox(LO);const EO=this.writer.getPos(),kO=OO.size??EO-yO;this.writer.seek(yO),this.writeBoxHeader(OO,kO),this.writer.seek(EO)}}writeBoxHeader(OO,yO){this.writeU32(OO.largeSize?1:yO),this.writeAscii(OO.type),OO.largeSize&&this.writeU64(yO)}measureBoxHeader(OO){return 8+(OO.largeSize?8:0)}patchBox(OO){const yO=this.offsets.get(OO);qO(void 0!==yO);const EO=this.writer.getPos();this.writer.seek(yO),this.writeBox(OO),this.writer.seek(EO)}measureBox(OO){if(OO.contents&&!OO.children){return this.measureBoxHeader(OO)+OO.contents.byteLength}{let yO=this.measureBoxHeader(OO);if(OO.contents&&(yO+=OO.contents.byteLength),OO.children)for(const EO of OO.children)EO&&(yO+=this.measureBox(EO));return yO}}}const AE=new Uint8Array(8),eE=new DataView(AE.buffer),SE=OO=>[(OO%256+256)%256],ME=OO=>(eE.setUint16(0,OO,!1),[AE[0],AE[1]]),Ok=OO=>(eE.setInt16(0,OO,!1),[AE[0],AE[1]]),yk=OO=>(eE.setUint32(0,OO,!1),[AE[1],AE[2],AE[3]]),Ek=OO=>(eE.setUint32(0,OO,!1),[AE[0],AE[1],AE[2],AE[3]]),kk=OO=>(eE.setInt32(0,OO,!1),[AE[0],AE[1],AE[2],AE[3]]),Lk=OO=>(eE.setUint32(0,Math.floor(OO/2**32),!1),eE.setUint32(4,OO,!1),[AE[0],AE[1],AE[2],AE[3],AE[4],AE[5],AE[6],AE[7]]),zk=OO=>(eE.setInt32(0,Math.floor(OO/2**32),!1),eE.setUint32(4,OO,!1),[AE[0],AE[1],AE[2],AE[3],AE[4],AE[5],AE[6],AE[7]]),nk=OO=>(eE.setInt16(0,256*OO,!1),[AE[0],AE[1]]),dk=OO=>(eE.setInt32(0,65536*OO,!1),[AE[0],AE[1],AE[2],AE[3]]),Bk=OO=>(eE.setInt32(0,2**30*OO,!1),[AE[0],AE[1],AE[2],AE[3]]),Hk=(OO,yO)=>{const EO=[];let kO=OO;do{let OO=127&kO;kO>>=7,EO.length>0&&(OO|=128),EO.push(OO),void 0!==yO&&yO--}while(kO>0||yO);return EO.reverse()},Qk=function(OO){let yO=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const EO=Array(OO.length).fill(null).map(((yO,EO)=>OO.charCodeAt(EO)));return yO&&EO.push(0),EO},hk=OO=>[dk(OO[0]),dk(OO[1]),Bk(OO[2]),dk(OO[3]),dk(OO[4]),Bk(OO[5]),dk(OO[6]),dk(OO[7]),Bk(OO[8])],Vk=(OO,yO,EO)=>({type:OO,contents:yO&&new Uint8Array(yO.flat(10)),children:EO}),tk=(OO,yO,EO,kO,LO)=>Vk(OO,[SE(yO),yk(EO),kO??[]],LO),gk=()=>Vk("styp",[Qk("iso5"),Ek(0),Qk("iso5"),Qk("iso6"),Qk("mp41"),Qk("cmfc"),Qk("dash")]),wk=(OO,yO)=>{const EO=Math.max(0,OO.minWrittenTimestamp);let kO=Math.max(0,OO.maxWrittenEndTimestamp-EO);return Number.isFinite(kO)||(kO=0),tk("sidx",1,0,[Ek(1),Ek(PL),Lk(WL(EO,PL)),Lk(0),ME(0),ME(1),Ek(2147483647&yO),Ek(WL(kO,PL)),Ek(0)])},bk=OO=>({type:"mdat",largeSize:OO}),Dk=OO=>Vk("moov",void 0,[Uk(OO.creationTime,OO.trackDatas),...OO.trackDatas.map((yO=>Rk(yO,OO.creationTime))),OO.isFragmented?dL(OO.trackDatas):null,cL(OO)]),Uk=(OO,yO)=>{const EO=Math.max(0,...yO.map((OO=>Math.max(0,WL(AL(OO),PL)+WL(OO.startTimestampOffset??0,PL))))),kO=Math.max(0,...yO.map((OO=>OO.track.id)))+1,LO=!CO(OO)||!CO(EO),zO=LO?Lk:Ek;return tk("mvhd",+LO,0,[zO(OO),zO(OO),Ek(PL),zO(EO),dk(1),nk(1),Array(10).fill(0),hk(NO),Array(24).fill(0),Ek(kO)])},Rk=(OO,yO)=>{const EO=rL(OO),kO=null!==OO.startTimestampOffset&&0!==OO.startTimestampOffset;return Vk("trak",void 0,[Kk(OO,yO),kO?ck(OO):null,Fk(OO,yO),void 0!==EO.name?Vk("udta",void 0,[Vk("name",[...SO.encode(EO.name)])]):null])},Kk=(OO,yO)=>{const EO=Math.max(0,WL(AL(OO),PL)+WL(OO.startTimestampOffset??0,PL)),kO=!CO(yO)||!CO(EO),LO=kO?Lk:Ek;let zO;if("video"===OO.type&&OO.track.metadata.transformationMatrix)zO=OO.track.metadata.transformationMatrix;else if("video"===OO.type){const{rotation:yO,flip:EO}=OO.track.metadata;zO=((OO,yO,EO)=>{const[kO,LO,,zO,nO]=OO,dO=Math.abs(kO)*yO+Math.abs(zO)*EO,BO=Math.abs(LO)*yO+Math.abs(nO)*EO;return XO(XO(YO(-yO/2,-EO/2),OO),YO(dO/2,BO/2))})(XO(IO(yO??0),[EO?-1:1,0,0,0,1,0,0,0,1]),OO.info.width,OO.info.height)}else zO=NO;let nO=2;!1!==OO.track.metadata.disposition?.default&&(nO|=1);const dO="video"===OO.type?0:"audio"===OO.type?1:"subtitle"===OO.type?2:ny(OO);return tk("tkhd",+kO,nO,[LO(yO),LO(yO),Ek(OO.track.id),Ek(0),LO(EO),Array(8).fill(0),ME(0),ME(dO),nk("audio"===OO.type?1:0),ME(0),hk(zO),dk("video"===OO.type?OO.info.width:0),dk("video"===OO.type?OO.info.height:0)])},ck=OO=>{const yO=OO.startTimestampOffset;if(qO(null!==yO),yO>0){const EO=WL(yO,PL),kO=WL(AL(OO),PL),LO=!CO(EO)||!CO(kO),zO=LO?Lk:Ek,nO=LO?zk:kk;return Vk("edts",void 0,[tk("elst",LO?1:0,0,[Ek(2),zO(EO),nO(-1),dk(1),zO(kO),nO(0),dk(1)])])}{const kO=WL(-yO,OO.timescale),LO=Math.max(0,WL(AL(OO),PL)+WL(yO,PL)),zO=!((EO=kO)>=-(2**31)&&EO<2**31)||!CO(LO),nO=zO?Lk:Ek,dO=zO?zk:kk;return Vk("edts",void 0,[tk("elst",zO?1:0,0,[Ek(1),nO(LO),dO(kO),dk(1)])])}var EO},Fk=(OO,yO)=>Vk("mdia",void 0,[fk(OO,yO),vk(!0,Gk[OO.type],Zk[OO.type]),Jk(OO)]),fk=(OO,yO)=>{const EO=WL(AL(OO),OO.timescale),kO=!CO(yO)||!CO(EO),LO=kO?Lk:Ek;return tk("mdhd",+kO,0,[LO(yO),LO(yO),Ek(OO.timescale),LO(EO),ME(TL(OO.track.metadata.languageCode??By)),ME(0)])},Gk={video:"vide",audio:"soun",subtitle:"text"},Zk={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},vk=function(OO,yO,EO){let kO=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return tk("hdlr",0,0,[OO?Qk("mhlr"):Ek(0),Qk(yO),Qk(kO),Ek(0),Ek(0),Qk(EO,!0)])},Jk=OO=>Vk("minf",void 0,[pk[OO.type](),mk(),ik(OO)]),pk={video:()=>tk("vmhd",0,1,[ME(0),ME(0),ME(0),ME(0)]),audio:()=>tk("smhd",0,0,[ME(0),ME(0)]),subtitle:()=>tk("nmhd",0,0)},mk=()=>Vk("dinf",void 0,[jk()]),jk=()=>tk("dref",0,0,[Ek(1)],[sk()]),sk=()=>tk("url ",0,1),ik=OO=>{const yO=OO.compositionTimeOffsetTable.length>1||OO.compositionTimeOffsetTable.some((OO=>0!==OO.sampleCompositionTimeOffset));return Vk("stbl",void 0,[lk(OO),OL(OO),yO?zL(OO):null,yO?nL(OO):null,EL(OO),kL(OO),LL(OO),yL(OO)])},lk=OO=>{let yO;if("video"===OO.type)yO=Tk(mL(OO.track.source._codec,OO.info.decoderConfig.codec),OO);else if("audio"===OO.type){const EO=sL(OO.track.source._codec,OO.info.decoderConfig.codec,OO.muxer.isQuickTime);qO(EO),yO=Ik(EO,OO)}else"subtitle"===OO.type&&(yO=Mk(iL[OO.track.source._codec],OO));return qO(yO),tk("stsd",0,0,[Ek(1)],[yO])},Tk=(OO,yO)=>Vk(OO,[Array(6).fill(0),ME(1),ME(0),ME(0),Array(12).fill(0),ME(yO.info.width),ME(yO.info.height),Ek(4718592),Ek(4718592),Ek(0),ME(1),SE(18),Qk(iy),Array(13).fill(0),ME(yO.info.hasAlphaChannel?32:24),Ok(65535)],[jL[yO.track.source._codec]?.(yO)??null,qk(yO),Ey(yO.info.decoderConfig.colorSpace)?null:xk(yO),uk(yO)]),uk=OO=>0===OO.avgBitrate&&0===OO.maxBitrate?null:Vk("btrt",[Ek(0),Ek(OO.maxBitrate),Ek(OO.avgBitrate)]),qk=OO=>OO.info.pixelAspectRatio.num===OO.info.pixelAspectRatio.den?null:Vk("pasp",[Ek(OO.info.pixelAspectRatio.num),Ek(OO.info.pixelAspectRatio.den)]),xk=OO=>{const yO=OO.info.decoderConfig.colorSpace;return Vk("colr",[Qk(OO.muxer.isQuickTime?"nclc":"nclx"),ME(null!=yO?.primaries?MO[yO.primaries]:2),ME(null!=yO?.transfer?Oy[yO.transfer]:2),ME(null!=yO?.matrix?yy[yO.matrix]:2),OO.muxer.isQuickTime?[]:SE((yO?.fullRange?1:0)<<7)])},Nk=OO=>{if(!OO.info.decoderConfig)return null;const yO=OO.info.decoderConfig,EO=yO.codec.split("."),kO=Number(EO[1]),LO=Number(EO[2]),zO=(Number(EO[3])<<4)+((EO[4]?Number(EO[4]):1)<<1)+(EO[8]?Number(EO[8]):Number(yO.colorSpace?.fullRange??0)),nO=EO[5]?Number(EO[5]):yO.colorSpace?.primaries?MO[yO.colorSpace.primaries]:1,dO=EO[6]?Number(EO[6]):yO.colorSpace?.transfer?Oy[yO.colorSpace.transfer]:1,BO=EO[7]?Number(EO[7]):yO.colorSpace?.matrix?yy[yO.colorSpace.matrix]:1;return tk("vpcC",1,0,[SE(kO),SE(LO),SE(zO),SE(nO),SE(dO),SE(BO),ME(0)])},Ik=(OO,yO)=>{let EO,kO=0,LO=16;const zO=UE.includes(yO.track.source._codec);if(zO){const OO=yO.track.source._codec,{sampleSize:EO}=JE(OO);LO=8*EO,LO>16&&(kO=1)}if(yO.muxer.isQuickTime&&(kO=1),0===kO)EO=[Array(6).fill(0),ME(1),ME(kO),ME(0),Ek(0),ME(yO.info.numberOfChannels),ME(LO),ME(0),ME(0),ME(yO.info.sampleRate<65536?yO.info.sampleRate:0),ME(0)];else{const OO=zO?0:-2;EO=[Array(6).fill(0),ME(1),ME(kO),ME(0),Ek(0),ME(yO.info.numberOfChannels),ME(Math.min(LO,16)),Ok(OO),ME(0),ME(yO.info.sampleRate<65536?yO.info.sampleRate:0),ME(0),zO?[Ek(1),Ek(LO/8),Ek(yO.info.numberOfChannels*LO/8)]:[Ek(0),Ek(0),Ek(0)],Ek(2)]}return Vk(OO,EO,[oL(yO.track.source._codec,yO.muxer.isQuickTime)?.(yO)??null,uk(yO)])},Yk=OO=>{let yO;switch(OO.track.source._codec){case"aac":yO=64;break;case"mp3":yO=107;break;case"vorbis":yO=221;break;default:throw new Error(`Unhandled audio codec: ${OO.track.source._codec}`)}let EO=[...SE(yO),...SE(21),...yk(0),...Ek(OO.maxBitrate),...Ek(OO.avgBitrate)];if(OO.info.decoderConfig.description){const yO=WO(OO.info.decoderConfig.description);EO=[...EO,...SE(5),...Hk(yO.byteLength),...yO]}return EO=[...ME(1),...SE(0),...SE(4),...Hk(EO.length),...EO,...SE(6),...SE(1),...SE(2)],EO=[...SE(3),...Hk(EO.length),...EO],tk("esds",0,0,EO)},Xk=OO=>Vk("wave",void 0,[ak(OO),Ck(OO),Vk("\\0\\0\\0\\0")]),ak=OO=>Vk("frma",[Qk(sL(OO.track.source._codec,OO.info.decoderConfig.codec,OO.muxer.isQuickTime))]),Ck=OO=>{const{littleEndian:yO}=JE(OO.track.source._codec);return Vk("enda",[ME(+yO)])},Pk=OO=>{let yO=OO.info.numberOfChannels,EO=3840,kO=OO.info.sampleRate,LO=0,zO=0,nO=new Uint8Array(0);const dO=OO.info.decoderConfig?.description;if(dO){qO(dO.byteLength>=18);const OO=WO(dO),BO=EE(OO);yO=BO.outputChannelCount,EO=BO.preSkip,kO=BO.inputSampleRate,LO=BO.outputGain,zO=BO.channelMappingFamily,BO.channelMappingTable&&(nO=BO.channelMappingTable)}return Vk("dOps",[SE(0),SE(yO),ME(EO),Ek(kO),Ok(LO),SE(zO),...nO])},rk=OO=>{const yO=OO.info.decoderConfig?.description;qO(yO);const EO=WO(yO);return tk("dfLa",0,0,[...EO.subarray(4)])},Wk=OO=>{const{littleEndian:yO,sampleSize:EO}=JE(OO.track.source._codec);return tk("pcmC",0,0,[SE(+yO),SE(8*EO)])},Ak=OO=>{qO(OO.info.primingPacket);const yO=(OO=>{if(OO.length<7)return null;if(11!==OO[0]||119!==OO[1])return null;const yO=new Fy(OO);yO.skipBits(16),yO.skipBits(16);const EO=yO.readBits(2);if(3===EO)return null;const kO=yO.readBits(6),LO=yO.readBits(5);if(LO>8)return null;const zO=yO.readBits(3),nO=yO.readBits(3);return 0!==(1&nO)&&1!==nO&&yO.skipBits(2),0!==(4&nO)&&yO.skipBits(2),2===nO&&yO.skipBits(2),{fscod:EO,bsid:LO,bsmod:zO,acmod:nO,lfeon:yO.readBits(1),bitRateCode:Math.floor(kO/2)}})(OO.info.primingPacket.data);if(!yO)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const EO=new Uint8Array(3),kO=new Fy(EO);return kO.writeBits(2,yO.fscod),kO.writeBits(5,yO.bsid),kO.writeBits(3,yO.bsmod),kO.writeBits(3,yO.acmod),kO.writeBits(1,yO.lfeon),kO.writeBits(5,yO.bitRateCode),kO.writeBits(5,0),Vk("dac3",[...EO])},ek=OO=>{qO(OO.info.primingPacket);const yO=(OO=>{if(OO.length<6)return null;if(11!==OO[0]||119!==OO[1])return null;const yO=new Fy(OO);yO.skipBits(16);const EO=yO.readBits(2);if(yO.skipBits(3),0!==EO&&2!==EO)return null;const kO=yO.readBits(11),LO=yO.readBits(2);let zO,nO=0;3===LO?(nO=yO.readBits(2),zO=3):zO=yO.readBits(2);const dO=yO.readBits(3),BO=yO.readBits(1),HO=yO.readBits(5);if(HO<11||HO>16)return null;const QO=LE[zO];let hO;return hO=LO<3?sy[LO]/1e3:oy[nO]/1e3,{dataRate:Math.round((kO+1)*hO/(16*QO)),substreams:[{fscod:LO,fscod2:nO,bsid:HO,bsmod:0,acmod:dO,lfeon:BO,numDepSub:0,chanLoc:0}]}})(OO.info.primingPacket.data);if(!yO)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let EO=16;for(const nO of yO.substreams)EO+=23,nO.numDepSub>0?EO+=9:EO+=1;const kO=Math.ceil(EO/8),LO=new Uint8Array(kO),zO=new Fy(LO);zO.writeBits(13,yO.dataRate),zO.writeBits(3,yO.substreams.length-1);for(const nO of yO.substreams)zO.writeBits(2,nO.fscod),zO.writeBits(5,nO.bsid),zO.writeBits(1,0),zO.writeBits(1,0),zO.writeBits(3,nO.bsmod),zO.writeBits(3,nO.acmod),zO.writeBits(1,nO.lfeon),zO.writeBits(3,0),zO.writeBits(4,nO.numDepSub),nO.numDepSub>0?zO.writeBits(9,nO.chanLoc):zO.writeBits(1,0);return Vk("dec3",[...LO])},Sk=OO=>{qO(OO.info.primingPacket);const yO=tE(OO.info.primingPacket.data);if(!yO)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Vk("ddts",[...bE(yO)])},Mk=(OO,yO)=>Vk(OO,[Array(6).fill(0),ME(1)],[lL[yO.track.source._codec](yO),uk(yO)]),OL=OO=>tk("stts",0,0,[Ek(OO.timeToSampleTable.length),OO.timeToSampleTable.map((OO=>[Ek(OO.sampleCount),Ek(OO.sampleDelta)]))]),yL=OO=>{if(OO.samples.every((OO=>"key"===OO.type)))return null;const yO=[...OO.samples.entries()].filter((OO=>{let[,yO]=OO;return"key"===yO.type}));return tk("stss",0,0,[Ek(yO.length),yO.map((OO=>{let[yO]=OO;return Ek(yO+1)}))])},EL=OO=>tk("stsc",0,0,[Ek(OO.compactlyCodedChunkTable.length),OO.compactlyCodedChunkTable.map((OO=>[Ek(OO.firstChunk),Ek(OO.samplesPerChunk),Ek(1)]))]),kL=OO=>{if("audio"===OO.type&&OO.info.requiresPcmTransformation){const{sampleSize:yO}=JE(OO.track.source._codec);return tk("stsz",0,0,[Ek(yO*OO.info.numberOfChannels),Ek(OO.samples.reduce(((yO,EO)=>yO+WL(EO.duration,OO.timescale)),0))])}return tk("stsz",0,0,[Ek(0),Ek(OO.samples.length),OO.samples.map((OO=>Ek(OO.size)))])},LL=OO=>OO.finalizedChunks.length>0&&aO(OO.finalizedChunks).offset>=2**32?tk("co64",0,0,[Ek(OO.finalizedChunks.length),OO.finalizedChunks.map((OO=>Lk(OO.offset)))]):tk("stco",0,0,[Ek(OO.finalizedChunks.length),OO.finalizedChunks.map((OO=>Ek(OO.offset)))]),zL=OO=>tk("ctts",1,0,[Ek(OO.compositionTimeOffsetTable.length),OO.compositionTimeOffsetTable.map((OO=>[Ek(OO.sampleCount),kk(OO.sampleCompositionTimeOffset)]))]),nL=OO=>{let yO=1/0,EO=-1/0,kO=1/0,LO=-1/0;qO(OO.compositionTimeOffsetTable.length>0),qO(OO.samples.length>0);for(let nO=0;nO<OO.compositionTimeOffsetTable.length;nO++){const kO=OO.compositionTimeOffsetTable[nO];yO=Math.min(yO,kO.sampleCompositionTimeOffset),EO=Math.max(EO,kO.sampleCompositionTimeOffset)}for(let nO=0;nO<OO.samples.length;nO++){const yO=OO.samples[nO];kO=Math.min(kO,WL(yO.timestamp,OO.timescale)),LO=Math.max(LO,WL(yO.timestamp+yO.duration,OO.timescale))}const zO=Math.max(-yO,0);return LO>=2**31?null:tk("cslg",0,0,[kk(zO),kk(yO),kk(EO),kk(kO),kk(LO)])},dL=OO=>Vk("mvex",void 0,OO.map(BL)),BL=OO=>tk("trex",0,0,[Ek(OO.track.id),Ek(1),Ek(0),Ek(0),Ek(0)]),HL=(OO,yO)=>Vk("moof",void 0,[QL(OO),...yO.map(VL)]),QL=OO=>tk("mfhd",0,0,[Ek(OO)]),hL=OO=>{let yO=0,EO=0;const kO="delta"===OO.type;return EO|=+kO,yO|=kO?1:2,yO<<24|EO<<16},VL=OO=>Vk("traf",void 0,[tL(OO),gL(OO),wL(OO)]),tL=OO=>{qO(OO.currentChunk);let yO=0;yO|=8,yO|=16,yO|=32,yO|=131072;const EO=OO.currentChunk.samples[1]??OO.currentChunk.samples[0],kO={duration:EO.timescaleUnitsToNextSample,size:EO.size,flags:hL(EO)};return tk("tfhd",0,131128,[Ek(OO.track.id),Ek(kO.duration),Ek(kO.size),Ek(kO.flags)])},gL=OO=>(qO(OO.currentChunk),tk("tfdt",1,0,[Lk(WL(OO.currentChunk.startTimestamp,OO.timescale))])),wL=OO=>{qO(OO.currentChunk);const yO=OO.currentChunk.samples.map((OO=>OO.timescaleUnitsToNextSample)),EO=OO.currentChunk.samples.map((OO=>OO.size)),kO=OO.currentChunk.samples.map(hL),LO=OO.currentChunk.samples.map((yO=>WL(yO.timestamp-yO.decodeTimestamp,OO.timescale))),zO=new Set(yO),nO=new Set(EO),dO=new Set(kO),BO=new Set(LO),HO=2===dO.size&&kO[0]!==kO[1],QO=zO.size>1,hO=nO.size>1,VO=!HO&&dO.size>1,tO=BO.size>1||[...BO].some((OO=>0!==OO));let gO=0;return gO|=1,gO|=4*+HO,gO|=256*+QO,gO|=512*+hO,gO|=1024*+VO,gO|=2048*+tO,tk("trun",1,gO,[Ek(OO.currentChunk.samples.length),Ek(OO.currentChunk.offset-OO.currentChunk.moofOffset||0),HO?Ek(kO[0]):[],OO.currentChunk.samples.map(((OO,zO)=>[QO?Ek(yO[zO]):[],hO?Ek(EO[zO]):[],VO?Ek(kO[zO]):[],tO?kk(LO[zO]):[]]))])},bL=OO=>tk("tfra",1,0,[Ek(OO.track.id),Ek(63),Ek(OO.finalizedChunks.length),OO.finalizedChunks.map((yO=>[Lk(WL(yO.samples[0].timestamp,OO.timescale)),Lk(yO.moofOffset),Ek(yO.trafIndex+1),Ek(1),Ek(1)]))]),DL=()=>tk("mfro",0,0,[Ek(0)]),UL=()=>Vk("vtte"),RL=(OO,yO,EO,kO,LO)=>Vk("vttc",void 0,[null!==LO?Vk("vsid",[kk(LO)]):null,null!==EO?Vk("iden",[...SO.encode(EO)]):null,null!==yO?Vk("ctim",[...SO.encode(rE(yO))]):null,null!==kO?Vk("sttg",[...SO.encode(kO)]):null,Vk("payl",[...SO.encode(OO)])]),KL=OO=>Vk("vtta",[...SO.encode(OO)]),cL=OO=>{const yO=[],EO=OO.format._options.metadataFormat??"auto",kO=OO.output._metadataTags;if("mdir"===EO||"auto"===EO&&!OO.isQuickTime){const OO=vL(kO);OO&&yO.push(OO)}else if("mdta"===EO){const OO=JL(kO);OO&&yO.push(OO)}else("udta"===EO||"auto"===EO&&OO.isQuickTime)&&FL(yO,OO.output._metadataTags);return 0===yO.length?null:Vk("udta",void 0,yO)},FL=(OO,yO)=>{for(const{key:EO,value:kO}of gy(yO))switch(EO){case"title":OO.push(fL("\\xa9nam",kO));break;case"description":OO.push(fL("\\xa9des",kO));break;case"artist":OO.push(fL("\\xa9ART",kO));break;case"album":OO.push(fL("\\xa9alb",kO));break;case"albumArtist":OO.push(fL("albr",kO));break;case"genre":OO.push(fL("\\xa9gen",kO));break;case"date":OO.push(fL("\\xa9day",kO.toISOString().slice(0,10)));break;case"comment":OO.push(fL("\\xa9cmt",kO));break;case"lyrics":OO.push(fL("\\xa9lyr",kO));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:ny(EO)}if(yO.raw)for(const EO in yO.raw){const kO=yO.raw[EO];null==kO||4!==EO.length||OO.some((OO=>OO.type===EO))||("string"===typeof kO?OO.push(fL(EO,kO)):kO instanceof Uint8Array&&OO.push(Vk(EO,Array.from(kO))))}},fL=(OO,yO)=>{const EO=SO.encode(yO);return Vk(OO,[ME(EO.length),ME(TL("und")),Array.from(EO)])},GL={"image/jpeg":13,"image/png":14,"image/bmp":27},ZL=(OO,yO)=>{const EO=[];for(const{key:kO,value:LO}of gy(OO))switch(kO){case"title":EO.push({key:yO?"title":"\\xa9nam",value:pL(LO)});break;case"description":EO.push({key:yO?"description":"\\xa9des",value:pL(LO)});break;case"artist":EO.push({key:yO?"artist":"\\xa9ART",value:pL(LO)});break;case"album":EO.push({key:yO?"album":"\\xa9alb",value:pL(LO)});break;case"albumArtist":EO.push({key:yO?"album_artist":"aART",value:pL(LO)});break;case"comment":EO.push({key:yO?"comment":"\\xa9cmt",value:pL(LO)});break;case"genre":EO.push({key:yO?"genre":"\\xa9gen",value:pL(LO)});break;case"beatsPerMinute":yO||EO.push({key:"tmpo",value:Vk("data",[Ek(21),Ek(0),ME(LO)])});break;case"lyrics":EO.push({key:yO?"lyrics":"\\xa9lyr",value:pL(LO)});break;case"date":EO.push({key:yO?"date":"\\xa9day",value:pL(LO.toISOString().slice(0,10))});break;case"images":for(const OO of LO)"coverFront"===OO.kind&&EO.push({key:"covr",value:Vk("data",[Ek(GL[OO.mimeType]??0),Ek(0),Array.from(OO.data)])});break;case"trackNumber":if(yO){const yO=void 0!==OO.tracksTotal?`${LO}/${OO.tracksTotal}`:LO.toString();EO.push({key:"track",value:pL(yO)})}else EO.push({key:"trkn",value:Vk("data",[Ek(0),Ek(0),ME(0),ME(LO),ME(OO.tracksTotal??0),ME(0)])});break;case"discNumber":yO||EO.push({key:"disc",value:Vk("data",[Ek(0),Ek(0),ME(0),ME(LO),ME(OO.discsTotal??0),ME(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:ny(kO)}if(OO.raw)for(const kO in OO.raw){const LO=OO.raw[kO];null==LO||!yO&&4!==kO.length||EO.some((OO=>OO.key===kO))||("string"===typeof LO?EO.push({key:kO,value:pL(LO)}):LO instanceof Uint8Array?EO.push({key:kO,value:Vk("data",[Ek(0),Ek(0),Array.from(LO)])}):LO instanceof Ky&&EO.push({key:kO,value:Vk("data",[Ek(GL[LO.mimeType]??0),Ek(0),Array.from(LO.data)])}))}return EO},vL=OO=>{const yO=ZL(OO,!1);return 0===yO.length?null:tk("meta",0,0,void 0,[vk(!1,"mdir","","appl"),Vk("ilst",void 0,yO.map((OO=>Vk(OO.key,void 0,[OO.value]))))])},JL=OO=>{const yO=ZL(OO,!0);return 0===yO.length?null:Vk("meta",void 0,[vk(!1,"mdta",""),tk("keys",0,0,[Ek(yO.length)],yO.map((OO=>Vk("mdta",[...SO.encode(OO.key)])))),Vk("ilst",void 0,yO.map(((OO,yO)=>{const EO=String.fromCharCode(...Ek(yO+1));return Vk(EO,void 0,[OO.value])})))])},pL=OO=>Vk("data",[Ek(1),Ek(0),...SO.encode(OO)]),mL=(OO,yO)=>{switch(OO){case"avc":return yO.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return yO}},jL={avc:OO=>OO.info.decoderConfig&&Vk("avcC",[...WO(OO.info.decoderConfig.description)]),hevc:OO=>OO.info.decoderConfig&&Vk("hvcC",[...WO(OO.info.decoderConfig.description)]),vp8:Nk,vp9:Nk,av1:OO=>Vk("av1C",ZE(OO.info.decoderConfig.codec)),prores:null},sL=(OO,yO,EO)=>{switch(OO){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return yO}if(EO)switch(OO){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(OO){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},oL=(OO,yO)=>{switch(OO){case"aac":case"mp3":case"vorbis":return Yk;case"opus":return Pk;case"flac":return rk;case"ac3":return Ak;case"eac3":return ek;case"dts":return Sk}if(yO)switch(OO){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Xk}else switch(OO){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Wk}return null},iL={webvtt:"wvtt"},lL={webvtt:OO=>Vk("vttC",[...SO.encode(OO.info.config.description)])},TL=OO=>{qO(3===OO.length);let yO=0;for(let EO=0;EO<3;EO++)yO<<=5,yO+=OO.charCodeAt(EO)-96;return yO};class uL{constructor(OO,yO){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,OO._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=OO,OO._setMonotonicity(yO),OO._writerAcquired=!0}start(){qO(!this.started),this.target._start(),this.started=!0}write(OO){qO(this.started&&!this.finalized),this.maybeTrackWrites(OO),this.target._write(OO,this.pos),this.pos+=OO.byteLength}seek(OO){this.pos=OO}getPos(){return this.pos}async flush(){return qO(this.started&&!this.finalized),this.target._flush()}async finalize(){qO(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(OO){if(!this.trackedWrites)return;let yO=this.getPos();if(yO<this.trackedStart){if(yO+OO.byteLength<=this.trackedStart)return;OO=OO.subarray(this.trackedStart-yO),yO=0}const EO=yO+OO.byteLength-this.trackedStart;let kO=this.trackedWrites.byteLength;for(;kO<EO;)kO*=2;if(kO!==this.trackedWrites.byteLength){const OO=new Uint8Array(kO);OO.set(this.trackedWrites,0),this.trackedWrites=OO}this.trackedWrites.set(OO,yO-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,yO+OO.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const OO={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,OO}}EO(12);class qL extends Uy{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(OO){!1!==this._monotonicity&&(this._monotonicity=OO)}_dispatchWrite(OO,yO){this.onwrite?.(OO,yO),this._emit("write",{start:OO,end:yO})}slice(OO){if(!Number.isInteger(OO)||OO<0)throw new TypeError("offset must be a non-negative integer.");return new XL(this,OO)}}const xL=65536,NL=2**32;class IL extends qL{constructor(){let OO=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!OO||"object"!==typeof OO)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==OO.onFinalize&&"function"!==typeof OO.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=OO,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(xL,{maxByteLength:NL})}catch{this._buffer=new ArrayBuffer(xL),this._supportsResize=!1}else this._buffer=new ArrayBuffer(xL);this._bytes=new Uint8Array(this._buffer)}_ensureSize(OO){let yO=this._buffer.byteLength;for(;yO<OO;)yO*=2;if(yO!==this._buffer.byteLength){if(yO>NL)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(yO);else{const OO=new ArrayBuffer(yO),EO=new Uint8Array(OO);EO.set(this._bytes,0),this._buffer=OO,this._bytes=EO}}}_start(){}_write(OO,yO){this._ensureSize(yO+OO.byteLength),this._bytes.set(OO,yO),this._maxPos=Math.max(this._maxPos,yO+OO.byteLength),this._dispatchWrite(yO,yO+OO.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(OO,yO){return this._bytes.slice(OO,yO)}}class YL extends qL{_start(){}_write(OO,yO){this._dispatchWrite(yO,yO+OO.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class XL extends qL{constructor(OO,yO){super(),this._baseTarget=OO,this._offset=yO}_start(){}_write(OO,yO){this._baseTarget._write(OO,this._offset+yO),this._dispatchWrite(yO,yO+OO.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(OO){super._setMonotonicity(OO),this._baseTarget._setMonotonicity(OO)}}class aL{constructor(OO,yO){if(this.rootPath=OO,this.getTarget=yO,"string"!==typeof OO)throw new TypeError("rootPath must be a string.");if("function"!==typeof yO)throw new TypeError("getTarget must be a function.")}}const CL=OO=>{const yO=OO.filePos,EO=YE(OO,9),kO=new Fy(EO);if(4095!==kO.readBits(12))return null;kO.skipBits(1);if(0!==kO.readBits(2))return null;const LO=kO.readBits(1),zO=kO.readBits(2)+1,nO=kO.readBits(4);if(15===nO)return null;kO.skipBits(1);const dO=kO.readBits(3);if(0===dO)throw new Error("ADTS frames with channel configuration 0 are not supported.");kO.skipBits(1),kO.skipBits(1),kO.skipBits(1),kO.skipBits(1);const BO=kO.readBits(13);kO.skipBits(11);const HO=kO.readBits(2)+1;if(1!==HO)throw new Error("ADTS frames with more than one AAC frame are not supported.");let QO=null;return 1===LO?OO.filePos-=2:QO=kO.readBits(16),{objectType:zO,samplingFrequencyIndex:nO,channelConfiguration:dO,frameLength:BO,numberOfAacFrames:HO,crcCheck:QO,startPos:yO}},PL=57600,rL=OO=>{const yO={},EO=OO.track;return void 0!==EO.metadata.name&&(yO.name=EO.metadata.name),yO},WL=function(OO,yO){const EO=OO*yO;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(EO):EO},AL=OO=>{if(0===OO.samples.length)return 0;let yO=1/0,EO=-1/0;for(let kO=0;kO<OO.samples.length;kO++){const LO=OO.samples[kO];LO.timestamp<yO&&(yO=LO.timestamp),LO.timestamp+LO.duration>EO&&(EO=LO.timestamp+LO.duration)}return yO===1/0?0:EO-yO};class eL extends CE{constructor(OO,yO){super(OO),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new IL,this.auxWriter=new uL(this.auxTarget,!1),this.auxBoxWriter=new WE(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=zy(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=yO,this.formatOptions={...yO._options},this.isQuickTime=yO instanceof Kz,this.isCmaf=yO instanceof Rz,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(yO instanceof Rz?1/0:1),this.auxWriter.start()}async start(){const OO=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((OO=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:OO instanceof IL)),this.boxWriter=new WE(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof IL&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const OO=await this.output._getInitTarget(),yO=new uL(OO,!0);yO.start(),this.initWriter=yO,this.initBoxWriter=new WE(yO)}const yO=this.output.tracks.some((OO=>OO.isVideoTrack()&&"avc"===OO.source._codec));{const OO=this.initBoxWriter??this.boxWriter;if(qO(OO),this.formatOptions.onFtyp&&OO.writer.startTrackingWrites(),OO.writeBox((OO=>{const yO=512;return OO.isQuickTime?Vk("ftyp",[Qk("qt  "),Ek(yO),Qk("qt  ")]):OO.fragmented?OO.cmaf?Vk("ftyp",[Qk("iso5"),Ek(yO),Qk("iso5"),Qk("iso6"),Qk("mp41"),Qk("cmfc"),Qk("dash")]):Vk("ftyp",[Qk("iso5"),Ek(yO),Qk("iso5"),Qk("iso6"),Qk("mp41")]):Vk("ftyp",[Qk("isom"),Ek(yO),Qk("isom"),OO.holdsAvc?Qk("avc1"):[],Qk("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:yO,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:yO,start:EO}=OO.writer.stopTrackingWrites();this.formatOptions.onFtyp(yO,EO)}this.ftypSize=OO.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const EO of this.output.tracks)if(void 0===EO.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(qO(this.writer),qO(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=bk(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const EO of this.output.tracks)EO.isVideoTrack()&&EO.metadata.decoderConfig?this.getVideoTrackData(EO,EO.metadata.primingPacket??null,{decoderConfig:EO.metadata.decoderConfig}):EO.isAudioTrack()&&EO.metadata.decoderConfig&&this.getAudioTrackData(EO,EO.metadata.primingPacket??null,{decoderConfig:EO.metadata.decoderConfig});OO()}allTracksAreKnown(){for(const OO of this.output.tracks)if(!OO.source._closed&&!this.trackDatas.some((yO=>yO.track===OO)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const OO=this.trackDatas.map((OO=>{if("video"===OO.type)return OO.info.decoderConfig.codec;if("audio"===OO.type)return OO.info.decoderConfig.codec;return{webvtt:"wvtt"}[OO.track.source._codec]}));return(OO=>{let yO=(OO.hasVideo?"video/":OO.hasAudio?"audio/":"application/")+(OO.isQuickTime?"quicktime":"mp4");OO.codecStrings.length>0&&(yO+=`; codecs="${[...new Set(OO.codecStrings)].join(", ")}"`);return yO})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((OO=>"video"===OO.type)),hasAudio:this.trackDatas.some((OO=>"audio"===OO.type)),codecStrings:OO})}getVideoTrackData(OO,yO,EO){const kO=this.trackDatas.find((yO=>yO.track===OO));if(kO)return kO;lE(EO,OO.source._codec),qO(EO),qO(EO.decoderConfig);const LO={...EO.decoderConfig};qO(void 0!==LO.codedWidth),qO(void 0!==LO.codedHeight);let zO=!1;if("avc"!==OO.source._codec||LO.description){if("hevc"===OO.source._codec&&!LO.description){if(!yO)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const OO=Py(yO.data);if(!OO)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");LO.description=(OO=>{const yO=[];yO.push(OO.configurationVersion),yO.push((3&OO.generalProfileSpace)<<6|(1&OO.generalTierFlag)<<5|31&OO.generalProfileIdc),yO.push(OO.generalProfileCompatibilityFlags>>>24&255),yO.push(OO.generalProfileCompatibilityFlags>>>16&255),yO.push(OO.generalProfileCompatibilityFlags>>>8&255),yO.push(255&OO.generalProfileCompatibilityFlags),yO.push(...OO.generalConstraintIndicatorFlags),yO.push(255&OO.generalLevelIdc),yO.push(240|OO.minSpatialSegmentationIdc>>8&15),yO.push(255&OO.minSpatialSegmentationIdc),yO.push(252|3&OO.parallelismType),yO.push(252|3&OO.chromaFormatIdc),yO.push(248|7&OO.bitDepthLumaMinus8),yO.push(248|7&OO.bitDepthChromaMinus8),yO.push(OO.avgFrameRate>>8&255),yO.push(255&OO.avgFrameRate),yO.push((3&OO.constantFrameRate)<<6|(7&OO.numTemporalLayers)<<3|(1&OO.temporalIdNested)<<2|3&OO.lengthSizeMinusOne),yO.push(255&OO.arrays.length);for(const EO of OO.arrays){yO.push((1&EO.arrayCompleteness)<<7|63&EO.nalUnitType),yO.push(EO.nalUnits.length>>8&255),yO.push(255&EO.nalUnits.length);for(const OO of EO.nalUnits){yO.push(OO.length>>8&255),yO.push(255&OO.length);for(let EO=0;EO<OO.length;EO++)yO.push(OO[EO])}}return new Uint8Array(yO)})(OO),zO=!0}}else{if(!yO)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const OO=Iy(yO.data);if(!OO)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");LO.description=(OO=>{const yO=[];yO.push(OO.configurationVersion),yO.push(OO.avcProfileIndication),yO.push(OO.profileCompatibility),yO.push(OO.avcLevelIndication),yO.push(252|3&OO.lengthSizeMinusOne),yO.push(224|31&OO.sequenceParameterSets.length);for(const EO of OO.sequenceParameterSets){const OO=EO.byteLength;yO.push(OO>>8),yO.push(255&OO);for(let kO=0;kO<OO;kO++)yO.push(EO[kO])}yO.push(OO.pictureParameterSets.length);for(const EO of OO.pictureParameterSets){const OO=EO.byteLength;yO.push(OO>>8),yO.push(255&OO);for(let kO=0;kO<OO;kO++)yO.push(EO[kO])}if((100===OO.avcProfileIndication||110===OO.avcProfileIndication||122===OO.avcProfileIndication||144===OO.avcProfileIndication)&&null!==OO.chromaFormat){qO(null!==OO.bitDepthLumaMinus8),qO(null!==OO.bitDepthChromaMinus8),qO(null!==OO.sequenceParameterSetExt),yO.push(252|3&OO.chromaFormat),yO.push(248|7&OO.bitDepthLumaMinus8),yO.push(248|7&OO.bitDepthChromaMinus8),yO.push(OO.sequenceParameterSetExt.length);for(const EO of OO.sequenceParameterSetExt){const OO=EO.byteLength;yO.push(OO>>8),yO.push(255&OO);for(let kO=0;kO<OO;kO++)yO.push(EO[kO])}}return new Uint8Array(yO)})(OO),zO=!0}const nO=((OO,yO)=>{const EO=OO<0?-1:1;let kO=0,LO=1,zO=1,nO=0,dO=OO=Math.abs(OO);for(;;){const OO=Math.floor(dO),BO=OO*zO+kO,HO=OO*nO+LO;if(HO>yO)return{num:EO*zO,den:nO};if(kO=zO,LO=nO,zO=BO,nO=HO,dO=1/(dO-OO),!isFinite(dO))break}return{num:EO*zO,den:nO}})(1/(OO.metadata.frameRate??PL),1e6).den,dO=LO.displayAspectWidth,BO=LO.displayAspectHeight,HO=void 0===dO||void 0===BO?{num:1,den:1}:by({num:dO*LO.codedHeight,den:BO*LO.codedWidth}),QO="ap4h"===LO.codec||"ap4x"===LO.codec,hO={muxer:this,track:OO,type:"video",info:{width:LO.codedWidth,height:LO.codedHeight,pixelAspectRatio:HO,decoderConfig:LO,requiresAnnexBTransformation:zO,hasAlphaChannel:QO},timescale:nO,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:OO.source._nominalBitrate??OO.metadata.averageBitrate??0,maxBitrate:OO.source._nominalBitrate??OO.metadata.bitrate??0};return this.trackDatas.push(hO),this.trackDatas.sort(((OO,yO)=>OO.track.id-yO.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),hO}getAudioTrackData(OO,yO,EO){const kO=this.trackDatas.find((yO=>yO.track===OO));if(kO)return kO;uE(EO,OO.source._codec),qO(EO),qO(EO.decoderConfig);const LO={...EO.decoderConfig};let zO=!1;if("aac"===OO.source._codec&&!LO.description){if(!yO)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const OO=CL(NE.tempFromBytes(yO.data));if(!OO)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const EO=fy[OO.samplingFrequencyIndex],kO=Gy[OO.channelConfiguration];if(void 0===EO||void 0===kO)throw new Error("Invalid ADTS frame header.");LO.description=Zy({objectType:OO.objectType,outputSampleRate:EO,outputNumberOfChannels:kO}),zO=!0}if(!yO){if("ac3"===OO.source._codec||"eac3"===OO.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===OO.source._codec)throw new Error("DTS requires a priming packet.")}const nO={muxer:this,track:OO,type:"audio",info:{numberOfChannels:EO.decoderConfig.numberOfChannels,sampleRate:EO.decoderConfig.sampleRate,decoderConfig:LO,requiresPcmTransformation:!this.isFragmented&&UE.includes(OO.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:zO,primingPacket:yO},timescale:LO.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:OO.source._nominalBitrate??OO.metadata.averageBitrate??0,maxBitrate:OO.source._nominalBitrate??OO.metadata.bitrate??0};return this.trackDatas.push(nO),this.trackDatas.sort(((OO,yO)=>OO.track.id-yO.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),nO}getSubtitleTrackData(OO,yO){const EO=this.trackDatas.find((yO=>yO.track===OO));if(EO)return EO;qE(yO),qO(yO),qO(yO.config);const kO={muxer:this,track:OO,type:"subtitle",info:{config:yO.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:OO.source._nominalBitrate??OO.metadata.averageBitrate??0,maxBitrate:OO.source._nominalBitrate??OO.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(kO),this.trackDatas.sort(((OO,yO)=>OO.track.id-yO.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),kO}async addEncodedVideoPacket(OO,yO,EO){const kO=await this.mutex.acquire();try{const kO=this.getVideoTrackData(OO,yO,EO);let LO=yO.data;if(kO.info.requiresAnnexBTransformation){const OO=[...uy(LO)].map((OO=>LO.subarray(OO.offset,OO.offset+OO.length)));if(0===OO.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");LO=Ny(OO,4)}this.validateTimestamp(kO.track,yO.timestamp,"key"===yO.type);const zO=this.createSampleForTrack(kO,LO,yO.timestamp,yO.duration,yO.type);await this.registerSample(kO,zO)}finally{kO()}}async addEncodedAudioPacket(OO,yO,EO){const kO=await this.mutex.acquire();try{const kO=this.getAudioTrackData(OO,yO,EO);let LO=yO.data;if(kO.info.requiresAdtsStripping){const OO=CL(NE.tempFromBytes(LO));if(!OO)throw new Error("Expected ADTS frame, didn\'t get one.");const yO=null===OO.crcCheck?7:9;LO=LO.subarray(yO)}this.validateTimestamp(kO.track,yO.timestamp,"key"===yO.type);let zO=yO.timestamp,nO=yO.duration;if(kO.info.requiresPcmTransformation){const OO=JE(kO.info.decoderConfig.codec).sampleSize*kO.info.numberOfChannels;if(nO=LO.byteLength/OO/kO.info.sampleRate,null!==kO.info.expectedNextPcmPacketTimestamp){const OO=zO-kO.info.expectedNextPcmPacketTimestamp;if(OO<.01)zO=kO.info.expectedNextPcmPacketTimestamp;else{const yO=await this.padWithSilence(kO,kO.info.expectedNextPcmPacketTimestamp,OO);zO=kO.info.expectedNextPcmPacketTimestamp+yO}}kO.info.expectedNextPcmPacketTimestamp=zO+nO}const dO=this.createSampleForTrack(kO,LO,zO,nO,yO.type);await this.registerSample(kO,dO)}finally{kO()}}async padWithSilence(OO,yO,EO){const kO=WL(EO,OO.timescale);if(EO=kO/OO.timescale,kO>0){const{sampleSize:LO,silentValue:zO}=JE(OO.info.decoderConfig.codec),nO=kO*OO.info.numberOfChannels,dO=new Uint8Array(LO*nO).fill(zO),BO=this.createSampleForTrack(OO,new Uint8Array(dO.buffer),yO,EO,"key");await this.registerSample(OO,BO)}return EO}async addSubtitleCue(OO,yO,EO){const kO=await this.mutex.acquire();try{const kO=this.getSubtitleTrackData(OO,EO);this.validateTimestamp(kO.track,yO.timestamp,!0),"webvtt"===OO.source._codec&&(kO.cueQueue.push(yO),await this.processWebVTTCues(kO,yO.timestamp))}finally{kO()}}async processWebVTTCues(OO,yO){for(;OO.cueQueue.length>0;){OO.lastCueEndTimestamp??=Math.min(0,OO.cueQueue[0].timestamp);const EO=new Set([]);for(const BO of OO.cueQueue)qO(BO.timestamp<=yO),qO(OO.lastCueEndTimestamp<=BO.timestamp+BO.duration),EO.add(Math.max(BO.timestamp,OO.lastCueEndTimestamp)),EO.add(BO.timestamp+BO.duration);const kO=[...EO].sort(((OO,yO)=>OO-yO)),LO=kO[0],zO=kO[1]??LO;if(yO<zO)break;if(OO.lastCueEndTimestamp<LO){this.auxWriter.seek(0);const yO=UL();this.auxBoxWriter.writeBox(yO);const EO=this.auxTarget._getSlice(0,this.auxWriter.getPos()),kO=this.createSampleForTrack(OO,EO,OO.lastCueEndTimestamp,LO-OO.lastCueEndTimestamp,"key");await this.registerSample(OO,kO),OO.lastCueEndTimestamp=LO}this.auxWriter.seek(0);for(let yO=0;yO<OO.cueQueue.length;yO++){const EO=OO.cueQueue[yO];if(EO.timestamp>=zO)break;PE.lastIndex=0;const kO=PE.test(EO.text),nO=EO.timestamp+EO.duration;let dO=OO.cueToSourceId.get(EO);if(void 0===dO&&zO<nO&&(dO=OO.nextSourceId++,OO.cueToSourceId.set(EO,dO)),EO.notes){const OO=KL(EO.notes);this.auxBoxWriter.writeBox(OO)}const BO=RL(EO.text,kO?LO:null,EO.identifier??null,EO.settings??null,dO??null);this.auxBoxWriter.writeBox(BO),nO===zO&&OO.cueQueue.splice(yO--,1)}const nO=this.auxTarget._getSlice(0,this.auxWriter.getPos()),dO=this.createSampleForTrack(OO,nO,LO,zO-LO,"key");await this.registerSample(OO,dO),OO.lastCueEndTimestamp=zO}}createSampleForTrack(OO,yO,EO,kO,LO){return{timestamp:EO,decodeTimestamp:EO,duration:kO,data:yO,size:yO.byteLength,type:LO,timescaleUnitsToNextSample:WL(kO,OO.timescale)}}processTimestamps(OO,yO){if(0===OO.timestampProcessingQueue.length)return;if("audio"===OO.type&&OO.info.requiresPcmTransformation){qO(!this.isFragmented),OO.startTimestampOffset??=OO.timestampProcessingQueue[0].timestamp;let yO=0;for(let EO=0;EO<OO.timestampProcessingQueue.length;EO++){const kO=OO.timestampProcessingQueue[EO];yO+=WL(kO.duration,OO.timescale)}if(0===OO.timeToSampleTable.length)OO.timeToSampleTable.push({sampleCount:yO,sampleDelta:1});else{aO(OO.timeToSampleTable).sampleCount+=yO}return void(OO.timestampProcessingQueue.length=0)}const EO=OO.timestampProcessingQueue.map((OO=>OO.timestamp)).sort(((OO,yO)=>OO-yO));this.isFragmented?OO.startTimestampOffset??=Math.min(EO[0],0):OO.startTimestampOffset??=EO[0];for(let kO=0;kO<OO.timestampProcessingQueue.length;kO++){const yO=OO.timestampProcessingQueue[kO];yO.decodeTimestamp=EO[kO];const LO=WL(yO.timestamp-yO.decodeTimestamp,OO.timescale),zO=WL(yO.duration,OO.timescale);if(null!==OO.lastTimescaleUnits){qO(OO.lastSample);const EO=WL(yO.decodeTimestamp,OO.timescale,!1),kO=Math.round(EO-OO.lastTimescaleUnits);if(qO(kO>=0),OO.lastTimescaleUnits+=kO,OO.lastSample.timescaleUnitsToNextSample=kO,!this.isFragmented){let yO=aO(OO.timeToSampleTable);if(qO(yO),1===yO.sampleCount){yO.sampleDelta=kO;const EO=OO.timeToSampleTable[OO.timeToSampleTable.length-2];EO&&EO.sampleDelta===kO&&(EO.sampleCount++,OO.timeToSampleTable.pop(),yO=EO)}else yO.sampleDelta!==kO&&(yO.sampleCount--,OO.timeToSampleTable.push(yO={sampleCount:1,sampleDelta:kO}));yO.sampleDelta===zO?yO.sampleCount++:OO.timeToSampleTable.push({sampleCount:1,sampleDelta:zO});const EO=aO(OO.compositionTimeOffsetTable);qO(EO),EO.sampleCompositionTimeOffset===LO?EO.sampleCount++:OO.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:LO})}}else OO.lastTimescaleUnits=WL(yO.decodeTimestamp,OO.timescale,!1),this.isFragmented||(OO.timeToSampleTable.push({sampleCount:1,sampleDelta:zO}),OO.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:LO}));OO.lastSample=yO}if(OO.timestampProcessingQueue.length=0,qO(OO.lastSample),qO(null!==OO.lastTimescaleUnits),void 0!==yO&&0===OO.lastSample.timescaleUnitsToNextSample){qO("key"===yO.type);const EO=WL(yO.timestamp,OO.timescale,!1),kO=Math.round(EO-OO.lastTimescaleUnits);OO.lastSample.timescaleUnitsToNextSample=kO}}async registerSample(OO,yO){"key"===yO.type&&this.processTimestamps(OO,yO),OO.timestampProcessingQueue.push(yO),this.isFragmented?(OO.sampleQueue.push(yO),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(OO,yO):await this.addSampleToTrack(OO,yO)}async addSampleToTrack(OO,yO){if(!this.isFragmented&&(OO.samples.push(yO),"reserve"===this.fastStart)){const yO=OO.track.metadata.maximumPacketCount;if(qO(void 0!==yO),OO.samples.length>yO)throw new Error(`Track #${OO.track.id} has already reached the maximum packet count (${yO}). Either add less packets or increase the maximum packet count.`)}let EO=!1;if(OO.currentChunk){OO.currentChunk.startTimestamp=Math.min(OO.currentChunk.startTimestamp,yO.timestamp);const kO=yO.timestamp-OO.currentChunk.startTimestamp;if(this.isFragmented){const LO=this.trackDatas.every((EO=>{if(OO===EO)return"key"===yO.type;const kO=EO.sampleQueue[0];return kO?"key"===kO.type:EO.closed}));kO>=this.minimumFragmentDuration&&LO&&yO.timestamp>this.maxWrittenTimestamp&&(EO=!0,await this.finalizeFragment())}else EO=kO>=.5}else EO=!0;EO&&(OO.currentChunk&&await this.finalizeCurrentChunk(OO),OO.currentChunk={startTimestamp:yO.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),qO(OO.currentChunk),OO.currentChunk.samples.push(yO),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,yO.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,yO.timestamp+yO.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,yO.timestamp))}async finalizeCurrentChunk(OO){if(qO(!this.isFragmented),qO(this.writer),!OO.currentChunk)return;OO.finalizedChunks.push(OO.currentChunk),this.finalizedChunks.push(OO.currentChunk);let yO=OO.currentChunk.samples.length;if("audio"===OO.type&&OO.info.requiresPcmTransformation&&(yO=OO.currentChunk.samples.reduce(((yO,EO)=>yO+WL(EO.duration,OO.timescale)),0)),0!==OO.compactlyCodedChunkTable.length&&aO(OO.compactlyCodedChunkTable).samplesPerChunk===yO||OO.compactlyCodedChunkTable.push({firstChunk:OO.finalizedChunks.length,samplesPerChunk:yO}),"in-memory"!==this.fastStart){OO.currentChunk.offset=this.writer.getPos();for(const yO of OO.currentChunk.samples)qO(yO.data),this.writer.write(yO.data),yO.data=null;await this.writer.flush()}else OO.currentChunk.offset=0}async interleaveSamples(){let OO=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(qO(this.isFragmented),OO||this.allTracksAreKnown())OO:for(;;){let yO=null,EO=1/0;for(const LO of this.trackDatas){if(!OO&&0===LO.sampleQueue.length&&!LO.closed)break OO;LO.sampleQueue.length>0&&LO.sampleQueue[0].timestamp<EO&&(yO=LO,EO=LO.sampleQueue[0].timestamp)}if(!yO)break;const kO=yO.sampleQueue.shift();await this.addSampleToTrack(yO,kO)}}async finalizeFragment(){let OO=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(qO(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const OO=this.initBoxWriter??this.boxWriter;qO(OO),this.formatOptions.onMoov&&OO.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const yO=Dk(this);if(OO.writeBox(yO),this.formatOptions.onMoov){const{data:yO,start:EO}=OO.writer.stopTrackingWrites();this.formatOptions.onMoov(yO,EO)}if(this.isCmaf){qO(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new WE(this.writer);const OO=this.boxWriter.measureBox(gk()),yO=this.boxWriter.measureBox(wk(this,0));this.segmentHeaderSize=OO+yO,this.writer.seek(this.segmentHeaderSize)}}qO(this.writer),qO(this.boxWriter);const yO=this.trackDatas.filter((OO=>OO.currentChunk));if(0===yO.length)return void(OO&&await this.writer.flush());const EO=this.nextFragmentNumber++,kO=HL(EO,yO),LO=this.writer.getPos(),zO=LO+this.boxWriter.measureBox(kO);let nO=zO+8,dO=1/0;for(let VO=0;VO<yO.length;VO++){const OO=yO[VO];qO(OO.currentChunk),qO(null!==OO.startTimestampOffset),OO.currentChunk.offset=nO,OO.currentChunk.moofOffset=LO,OO.currentChunk.trafIndex=VO,OO.currentChunk.startTimestamp-=OO.startTimestampOffset;for(const yO of OO.currentChunk.samples)nO+=yO.size,yO.timestamp-=OO.startTimestampOffset,yO.decodeTimestamp-=OO.startTimestampOffset;dO=Math.min(dO,OO.currentChunk.startTimestamp)}const BO=nO-zO,HO=BO>=2**32;if(HO)for(const VO of yO)VO.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const QO=HL(EO,yO);if(this.boxWriter.writeBox(QO),this.formatOptions.onMoof){const{data:OO,start:yO}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(OO,yO,dO)}qO(this.writer.getPos()===zO),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const hO=bk(HO);hO.size=BO,this.boxWriter.writeBox(hO),this.writer.seek(zO+(HO?16:8));for(const VO of yO)for(const OO of VO.currentChunk.samples)this.writer.write(OO.data),OO.data=null;if(this.formatOptions.onMdat){const{data:OO,start:yO}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(OO,yO)}for(const VO of yO)VO.finalizedChunks.push(VO.currentChunk),this.finalizedChunks.push(VO.currentChunk),VO.currentChunk=null;OO&&await this.writer.flush()}async registerSampleFastStartReserve(OO,yO){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(OO,yO)):OO.sampleQueue.push(yO)}async createFastStartReserveMdat(){qO(this.writer),qO(this.boxWriter),this.ensureOneEnabledTrack();const OO=Dk(this),yO=this.boxWriter.measureBox(OO)+this.computeSampleTableSizeUpperBound()+4096;qO(null!==this.ftypSize),this.writer.seek(this.ftypSize+yO),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=bk(!0),this.boxWriter.writeBox(this.mdat);for(const EO of this.trackDatas){for(const OO of EO.sampleQueue)await this.addSampleToTrack(EO,OO);EO.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){qO("reserve"===this.fastStart);let OO=0;for(const yO of this.trackDatas){const EO=yO.track.metadata.maximumPacketCount;qO(void 0!==EO),OO+=8*Math.ceil(2/3*EO),OO+=4*EO,OO+=8*Math.ceil(2/3*EO),OO+=12*Math.ceil(2/3*EO),OO+=4*EO,OO+=8*EO}return OO}async onTrackClose(OO){const yO=await this.mutex.acquire(),EO=this.trackDatas.find((yO=>yO.track===OO));EO&&(EO.closed=!0,"subtitle"===EO.type&&"webvtt"===OO.source._codec&&await this.processWebVTTCues(EO,1/0),this.processTimestamps(EO)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),yO()}ensureOneEnabledTrack(){for(const OO of["video","audio","subtitle"]){const yO=this.trackDatas.filter((yO=>yO.type===OO));if(0===yO.length)continue;if(!yO.some((OO=>!1!==OO.track.metadata.disposition?.default))){const OO=yO[0];OO.track.metadata.disposition={...OO.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){qO(this.isFragmented);const OO=await this.mutex.acquire();try{for(const OO of this.trackDatas)"subtitle"===OO.type&&"webvtt"===OO.track.source._codec&&await this.processWebVTTCues(OO,1/0),this.processTimestamps(OO);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{OO()}}async finalize(){const OO=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const EO of this.trackDatas)EO.closed=!0,"subtitle"===EO.type&&"webvtt"===EO.track.source._codec&&await this.processWebVTTCues(EO,1/0),this.processTimestamps(EO);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const EO of this.trackDatas){await this.finalizeCurrentChunk(EO);const OO=AL(EO);if(OO>0){let yO=0;for(const OO of EO.samples)yO+=OO.size;EO.avgBitrate=Math.round(8*yO/OO)}else EO.avgBitrate=0;let yO=0,kO=0,LO=0;for(let zO=0;zO<EO.samples.length;zO++){const OO=EO.samples[zO];for(kO+=OO.size;OO.decodeTimestamp-EO.samples[yO].decodeTimestamp>=1;)kO-=EO.samples[yO].size,yO++;LO=Math.max(LO,kO)}if(EO.maxBitrate=8*LO,null!==EO.startTimestampOffset)for(let zO=0;zO<EO.samples.length;zO++){const OO=EO.samples[zO];OO.timestamp-=EO.startTimestampOffset,OO.decodeTimestamp-=EO.startTimestampOffset}}if(qO(this.writer),qO(this.boxWriter),"in-memory"===this.fastStart){let OO;this.mdat=bk(!1);for(let EO=0;EO<2;EO++){const yO=Dk(this),EO=this.boxWriter.measureBox(yO);OO=this.boxWriter.measureBox(this.mdat);let kO=this.writer.getPos()+EO+OO;for(const LO of this.finalizedChunks){LO.offset=kO;for(const{data:yO}of LO.samples)qO(yO),kO+=yO.byteLength,OO+=yO.byteLength}if(kO<2**32)break;OO>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const yO=Dk(this);if(this.boxWriter.writeBox(yO),this.formatOptions.onMoov){const{data:OO,start:yO}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(OO,yO)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=OO,this.boxWriter.writeBox(this.mdat);for(const EO of this.finalizedChunks)for(const OO of EO.samples)qO(OO.data),this.writer.write(OO.data),OO.data=null;if(this.formatOptions.onMdat){const{data:OO,start:yO}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(OO,yO)}}else if(this.isFragmented)if(this.isCmaf){const OO=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(gk()),this.boxWriter.writeBox(wk(this,OO))}else{const OO=this.writer.getPos(),EO=(yO=this.trackDatas,Vk("mfra",void 0,[...yO.map(bL),DL()]));this.boxWriter.writeBox(EO);const kO=this.writer.getPos()-OO;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(kO)}else{qO(this.mdat);const OO=this.boxWriter.offsets.get(this.mdat);qO(void 0!==OO);const yO=this.writer.getPos()-OO;if(this.mdat.size=yO,this.mdat.largeSize=yO>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:OO,start:yO}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(OO,yO)}const EO=Dk(this);if("reserve"===this.fastStart){qO(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(EO);const OO=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:OO})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(EO);if(this.formatOptions.onMoov){const{data:OO,start:yO}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(OO,yO)}}var yO;OO()}}var SL;!function(OO){OO[OO.EBML=440786851]="EBML",OO[OO.EBMLVersion=17030]="EBMLVersion",OO[OO.EBMLReadVersion=17143]="EBMLReadVersion",OO[OO.EBMLMaxIDLength=17138]="EBMLMaxIDLength",OO[OO.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",OO[OO.DocType=17026]="DocType",OO[OO.DocTypeVersion=17031]="DocTypeVersion",OO[OO.DocTypeReadVersion=17029]="DocTypeReadVersion",OO[OO.Void=236]="Void",OO[OO.Segment=408125543]="Segment",OO[OO.SeekHead=290298740]="SeekHead",OO[OO.Seek=19899]="Seek",OO[OO.SeekID=21419]="SeekID",OO[OO.SeekPosition=21420]="SeekPosition",OO[OO.Duration=17545]="Duration",OO[OO.Info=357149030]="Info",OO[OO.TimestampScale=2807729]="TimestampScale",OO[OO.MuxingApp=19840]="MuxingApp",OO[OO.WritingApp=22337]="WritingApp",OO[OO.Tracks=374648427]="Tracks",OO[OO.TrackEntry=174]="TrackEntry",OO[OO.TrackNumber=215]="TrackNumber",OO[OO.TrackUID=29637]="TrackUID",OO[OO.TrackType=131]="TrackType",OO[OO.FlagEnabled=185]="FlagEnabled",OO[OO.FlagDefault=136]="FlagDefault",OO[OO.FlagForced=21930]="FlagForced",OO[OO.FlagOriginal=21934]="FlagOriginal",OO[OO.FlagHearingImpaired=21931]="FlagHearingImpaired",OO[OO.FlagVisualImpaired=21932]="FlagVisualImpaired",OO[OO.FlagCommentary=21935]="FlagCommentary",OO[OO.FlagLacing=156]="FlagLacing",OO[OO.Name=21358]="Name",OO[OO.Language=2274716]="Language",OO[OO.LanguageBCP47=2274717]="LanguageBCP47",OO[OO.CodecID=134]="CodecID",OO[OO.CodecPrivate=25506]="CodecPrivate",OO[OO.CodecDelay=22186]="CodecDelay",OO[OO.SeekPreRoll=22203]="SeekPreRoll",OO[OO.DefaultDuration=2352003]="DefaultDuration",OO[OO.Video=224]="Video",OO[OO.PixelWidth=176]="PixelWidth",OO[OO.PixelHeight=186]="PixelHeight",OO[OO.DisplayWidth=21680]="DisplayWidth",OO[OO.DisplayHeight=21690]="DisplayHeight",OO[OO.DisplayUnit=21682]="DisplayUnit",OO[OO.AlphaMode=21440]="AlphaMode",OO[OO.Audio=225]="Audio",OO[OO.SamplingFrequency=181]="SamplingFrequency",OO[OO.Channels=159]="Channels",OO[OO.BitDepth=25188]="BitDepth",OO[OO.SimpleBlock=163]="SimpleBlock",OO[OO.BlockGroup=160]="BlockGroup",OO[OO.Block=161]="Block",OO[OO.BlockAdditions=30113]="BlockAdditions",OO[OO.BlockMore=166]="BlockMore",OO[OO.BlockAdditional=165]="BlockAdditional",OO[OO.BlockAddID=238]="BlockAddID",OO[OO.BlockDuration=155]="BlockDuration",OO[OO.ReferenceBlock=251]="ReferenceBlock",OO[OO.Cluster=524531317]="Cluster",OO[OO.Timestamp=231]="Timestamp",OO[OO.Cues=475249515]="Cues",OO[OO.CuePoint=187]="CuePoint",OO[OO.CueTime=179]="CueTime",OO[OO.CueTrackPositions=183]="CueTrackPositions",OO[OO.CueTrack=247]="CueTrack",OO[OO.CueClusterPosition=241]="CueClusterPosition",OO[OO.Colour=21936]="Colour",OO[OO.MatrixCoefficients=21937]="MatrixCoefficients",OO[OO.TransferCharacteristics=21946]="TransferCharacteristics",OO[OO.Primaries=21947]="Primaries",OO[OO.Range=21945]="Range",OO[OO.Projection=30320]="Projection",OO[OO.ProjectionType=30321]="ProjectionType",OO[OO.ProjectionPoseYaw=30323]="ProjectionPoseYaw",OO[OO.ProjectionPosePitch=30324]="ProjectionPosePitch",OO[OO.ProjectionPoseRoll=30325]="ProjectionPoseRoll",OO[OO.Attachments=423732329]="Attachments",OO[OO.AttachedFile=24999]="AttachedFile",OO[OO.FileDescription=18046]="FileDescription",OO[OO.FileName=18030]="FileName",OO[OO.FileMediaType=18016]="FileMediaType",OO[OO.FileData=18012]="FileData",OO[OO.FileUID=18094]="FileUID",OO[OO.Chapters=272869232]="Chapters",OO[OO.Tags=307544935]="Tags",OO[OO.Tag=29555]="Tag",OO[OO.Targets=25536]="Targets",OO[OO.TargetTypeValue=26826]="TargetTypeValue",OO[OO.TargetType=25546]="TargetType",OO[OO.TagTrackUID=25541]="TagTrackUID",OO[OO.TagEditionUID=25545]="TagEditionUID",OO[OO.TagChapterUID=25540]="TagChapterUID",OO[OO.TagAttachmentUID=25542]="TagAttachmentUID",OO[OO.SimpleTag=26568]="SimpleTag",OO[OO.TagName=17827]="TagName",OO[OO.TagLanguage=17530]="TagLanguage",OO[OO.TagString=17543]="TagString",OO[OO.TagBinary=17541]="TagBinary",OO[OO.ContentEncodings=28032]="ContentEncodings",OO[OO.ContentEncoding=25152]="ContentEncoding",OO[OO.ContentEncodingOrder=20529]="ContentEncodingOrder",OO[OO.ContentEncodingScope=20530]="ContentEncodingScope",OO[OO.ContentCompression=20532]="ContentCompression",OO[OO.ContentCompAlgo=16980]="ContentCompAlgo",OO[OO.ContentCompSettings=16981]="ContentCompSettings",OO[OO.ContentEncryption=20533]="ContentEncryption"}(SL||(SL={}));SL.EBML,SL.Segment,SL.SeekHead,SL.Info,SL.Cluster,SL.Tracks,SL.Cues,SL.Attachments,SL.Chapters,SL.Tags;const ML=new Uint32Array(256);for(let Nz=0;Nz<256;Nz++){let OO=Nz<<24;for(let yO=0;yO<8;yO++)OO=2147483648&OO?OO<<1^79764919:OO<<1;ML[Nz]=OO>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const Oz=new Uint32Array(256);for(let Nz=0;Nz<256;Nz++){let OO=Nz<<24;for(let yO=0;yO<8;yO++)OO=2147483648&OO?OO<<1^79764919:OO<<1;Oz[Nz]=OO>>>0&4294967295}const yz=OO=>{let yO=4294967295;for(let EO=0;EO<OO.length;EO++){const kO=OO[EO];yO=(yO<<8^Oz[yO>>>24^kO])>>>0}return yO},Ez=new Uint8Array(16);{const OO=AO(Ez);Ez[0]=0,OO.setUint16(1,45069,!1),OO.setUint16(3,1,!1),Ez[5]=193,Ez[6]=0,Ez[7]=0,OO.setUint16(8,1,!1),OO.setUint16(10,61440,!1),OO.setUint32(12,yz(Ez.subarray(0,12)),!1)}const kz=new Uint8Array(0);class Lz{constructor(OO,yO,EO,kO){let LO=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,zO=arguments.length>5?arguments[5]:void 0,nO=arguments.length>6?arguments[6]:void 0;if(this.data=OO,this.type=yO,this.timestamp=EO,this.duration=kO,this.sequenceNumber=LO,OO===kz&&void 0===zO)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===zO&&(zO=OO.byteLength),!(OO instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==yO&&"delta"!==yO)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(EO))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(kO)||kO<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(LO))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(zO)||zO<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==nO&&("object"!==typeof nO||!nO))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==nO?.alpha&&!(nO.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==nO?.alphaByteLength&&(!Number.isInteger(nO.alphaByteLength)||nO.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=zO,this.sideData=nO??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===kz}get microsecondTimestamp(){return Math.trunc(hy*this.timestamp)}get microsecondDuration(){return Math.trunc(hy*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let OO=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:OO,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(OO,yO){if(!(OO instanceof EncodedVideoChunk||OO instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const EO=new Uint8Array(OO.byteLength);return OO.copyTo(EO),new Lz(EO,OO.type,OO.timestamp/1e6,(OO.duration??0)/1e6,void 0,void 0,yO)}clone(OO){if(void 0!==OO&&("object"!==typeof OO||null===OO))throw new TypeError("options, when provided, must be an object.");if(void 0!==OO?.data&&!(OO.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==OO?.type&&"key"!==OO.type&&"delta"!==OO.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==OO?.timestamp&&!Number.isFinite(OO.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==OO?.duration&&!Number.isFinite(OO.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==OO?.sequenceNumber&&!Number.isFinite(OO.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==OO?.sideData&&("object"!==typeof OO.sideData||null===OO.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new Lz(OO?.data??this.data,OO?.type??this.type,OO?.timestamp??this.timestamp,OO?.duration??this.duration,OO?.sequenceNumber??this.sequenceNumber,this.byteLength,OO?.sideData??this.sideData)}}var zz;!function(OO){OO[OO.PCM=1]="PCM",OO[OO.IEEE_FLOAT=3]="IEEE_FLOAT",OO[OO.ALAW=6]="ALAW",OO[OO.MULAW=7]="MULAW",OO[OO.EXTENSIBLE=65534]="EXTENSIBLE"}(zz||(zz={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let nz=-1/0,dz=-1/0,Bz=null;"undefined"!==typeof FinalizationRegistry&&(Bz=new FinalizationRegistry((OO=>{const yO=performance.now();"video"===OO.type?(yO-nz>=1e3&&(jy._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),nz=yO),"undefined"!==typeof VideoFrame&&OO.data instanceof VideoFrame&&OO.data.close()):(yO-dz>=1e3&&(jy._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),dz=yO),"undefined"!==typeof AudioData&&OO.data instanceof AudioData&&OO.data.close())})));const Hz=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(Hz);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class Qz{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(OO){}close(){if(this._closingPromise)return;const OO=this._connectedTrack;if(!OO)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===OO.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==OO.output.state&&"finalized"!==OO.output.state&&OO.output._muxer.onTrackClose(OO)})()}async _flushOrWaitForOngoingClose(OO){return this._closingPromise??=(async()=>{await this._flushAndClose(OO),this._closed=!0})()}}class hz extends Qz{constructor(OO){if(super(),!DE.includes(OO))throw new TypeError(`Invalid video codec \'${OO}\'. Must be one of: ${DE.join(", ")}.`);this._codec=OO}}const Vz=(OO,yO)=>{if(OO.metadata.hasOnlyKeyPackets&&"key"!==yO.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class tz extends hz{constructor(OO){super(OO)}add(OO,yO){if(!(OO instanceof Lz))throw new TypeError("packet must be an EncodedPacket.");if(OO.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==yO&&(!yO||"object"!==typeof yO))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),Vz(this._connectedTrack,OO),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,OO,yO)}}class gz extends Qz{constructor(OO){if(super(),!KE.includes(OO))throw new TypeError(`Invalid audio codec \'${OO}\'. Must be one of: ${KE.join(", ")}.`);this._codec=OO}}class wz extends Qz{constructor(OO){if(super(),!cE.includes(OO))throw new TypeError(`Invalid subtitle codec \'${OO}\'. Must be one of: ${cE.join(", ")}.`);this._codec=OO}}class bz{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((OO=>DE.includes(OO)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((OO=>KE.includes(OO)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((OO=>cE.includes(OO)))}_codecUnsupportedHint(OO){return""}_isFragmentedIsobmff(){return!1}}class Dz extends bz{constructor(){let OO=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!OO||"object"!==typeof OO)throw new TypeError("options must be an object.");if(void 0!==OO.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(OO.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==OO.minimumFragmentDuration&&(!wy(OO.minimumFragmentDuration)||OO.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==OO.onFtyp&&"function"!==typeof OO.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==OO.onMoov&&"function"!==typeof OO.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==OO.onMdat&&"function"!==typeof OO.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==OO.onMoof&&"function"!==typeof OO.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==OO.metadataFormat&&!["mdir","mdta","udta","auto"].includes(OO.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=OO}getSupportedTrackCounts(){const OO=2**32-1;return{video:{min:0,max:OO},audio:{min:0,max:OO},subtitle:{min:0,max:OO},total:{min:0,max:OO}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(OO){return new eL(OO,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Uz extends Dz{constructor(OO){super(OO)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...DE,...RE,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...cE]}_codecUnsupportedHint(OO){return(new Kz).getSupportedCodecs().includes(OO)?" Switching to MOV will grant support for this codec.":""}}class Rz extends Dz{constructor(OO){super(OO)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...DE,...RE,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...cE]}}class Kz extends Dz{constructor(OO){super(OO)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...DE,...KE]}_codecUnsupportedHint(OO){return(new Uz).getSupportedCodecs().includes(OO)?" Switching to MP4 will grant support for this codec.":""}}const cz=["video","audio","subtitle"];class Fz{constructor(OO,yO,EO,kO,LO){this.id=OO,this.output=yO,this.type=EO,this.source=kO,this.metadata=LO}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(OO){if(!(OO instanceof Fz))throw new TypeError("other must be an OutputTrack.");if(this===OO)return!1;const yO=Dy(this.metadata.group),EO=Dy(OO.metadata.group);for(const kO of yO){if(this.type!==OO.type&&EO.some((OO=>kO===OO)))return!0;if(EO.some((OO=>kO._pairedGroups.has(OO))))return!0}return!1}}class fz extends Fz{constructor(OO,yO,EO,kO){super(OO,yO,"video",EO,kO)}}class Gz extends Fz{constructor(OO,yO,EO,kO){super(OO,yO,"audio",EO,kO)}}class Zz extends Fz{constructor(OO,yO,EO,kO){super(OO,yO,"subtitle",EO,kO)}}class vz{constructor(){this._pairedGroups=new Set}pairWith(OO){if(!(OO instanceof vz))throw new TypeError("other must be an OutputTrackGroup.");if(this===OO)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(OO),OO._pairedGroups.add(this)}}const Jz=OO=>{if(!OO||"object"!==typeof OO)throw new TypeError("metadata must be an object.");if(void 0!==OO.languageCode&&(yO=OO.languageCode,!Qy.test(yO)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var yO;if(void 0!==OO.name&&"string"!==typeof OO.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==OO.disposition&&(OO=>{if(!OO||"object"!==typeof OO)throw new TypeError("disposition must be an object.");if(void 0!==OO.default&&"boolean"!==typeof OO.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==OO.primary&&"boolean"!==typeof OO.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==OO.forced&&"boolean"!==typeof OO.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==OO.original&&"boolean"!==typeof OO.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==OO.commentary&&"boolean"!==typeof OO.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==OO.hearingImpaired&&"boolean"!==typeof OO.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==OO.visuallyImpaired&&"boolean"!==typeof OO.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(OO.disposition),void 0!==OO.maximumPacketCount&&(!Number.isInteger(OO.maximumPacketCount)||OO.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==OO.bitrate&&(!Number.isFinite(OO.bitrate)||OO.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==OO.averageBitrate&&(!Number.isFinite(OO.averageBitrate)||OO.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==OO.group&&!(OO.group instanceof vz)&&(!Array.isArray(OO.group)||OO.group.some((OO=>!(OO instanceof vz)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class pz extends Uy{get target(){const OO="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(OO);const yO=this._getRootTarget();if(ty(yO))throw new TypeError(OO);return yO}constructor(OO){if(super(),this.state="pending",this.defaultTrackGroup=new vz,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new Ly,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!OO||"object"!==typeof OO)throw new TypeError("options must be an object.");if(!(OO.format instanceof bz))throw new TypeError("options.format must be an OutputFormat.");if(!(OO.target instanceof qL||OO.target instanceof aL))throw new TypeError("options.target must be a Target or a PathedTarget.");if(OO.target instanceof qL&&this._rememberTarget(OO.target),void 0!==OO.initTarget&&!(OO.initTarget instanceof qL)&&"function"!==typeof OO.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==OO.onFinalize&&"function"!==typeof OO.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=OO.format,this.Nh=OO.target,this._onFinalize=OO.onFinalize??null,this._initTarget=OO.initTarget??null,this._initTarget instanceof qL&&this._rememberTarget(this._initTarget),this._muxer=OO.format._createMuxer(this)}_getTargetValidated(OO){qO(this.Nh instanceof aL);const yO=this.Nh.getTarget(OO),EO=OO=>{if(!(OO instanceof qL))throw new TypeError("getTarget must return a Target.");return OO};return ty(yO)?yO.then(EO):EO(yO)}async _getTarget(OO){qO(this.Nh instanceof aL);const yO=await this._getTargetValidated(OO);return this._emit("target",{target:yO,request:OO,isRoot:OO.isRoot}),"canceled"===this.state?await yO._close():this._rememberTarget(yO),yO}_rememberTarget(OO){this._unfinalizedTargets.add(OO),OO.on("finalized",(()=>this._unfinalizedTargets.delete(OO)),{once:!0})}async _getInitTarget(){if(qO(null!==this._initTarget),this._initTarget instanceof qL)return this._initTarget;const OO=await this._initTarget();return"canceled"===this.state?await OO._close():this._rememberTarget(OO),OO}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Nh instanceof qL)return this._emit("target",{target:this.Nh,request:null,isRoot:!0}),this._rootTarget=this.Nh,this.Nh;const OO={path:this.Nh.rootPath,isRoot:!0,mimeType:this.format.mimeType},yO=this._getTargetValidated(OO),EO=yO=>("canceled"===this.state?yO._close():this._rememberTarget(yO),this._emit("target",{target:yO,request:OO,isRoot:!0}),this._rootTarget=yO,yO);return ty(yO)?this._rootTargetPromise=yO.then(EO):EO(yO)}_getRootWriter(OO){return this._rootWriterPromise??=(async()=>{const yO=await this._getRootTarget(),EO=new uL(yO,"boolean"===typeof OO?OO:OO(yO));return EO.start(),EO})()}addVideoTrack(OO){let yO=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(OO instanceof hz))throw new TypeError("source must be a VideoSource.");if(Jz(yO),void 0!==yO.rotation&&![0,90,180,270].includes(yO.rotation))throw new TypeError(`Invalid video rotation: ${yO.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==yO.flip&&"boolean"!==typeof yO.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==yO.transformationMatrix&&(!Array.isArray(yO.transformationMatrix)||9!==yO.transformationMatrix.length||!yO.transformationMatrix.every((OO=>Number.isFinite(OO)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==yO.frameRate&&(!Number.isFinite(yO.frameRate)||yO.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${yO.frameRate}. Must be a positive number.`);if(void 0!==yO.hasOnlyKeyPackets&&"boolean"!==typeof yO.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==yO.canBeTransparent&&"boolean"!==typeof yO.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==yO.decoderConfig&&lE({decoderConfig:yO.decoderConfig},OO._codec),void 0!==yO.primingPacket){if(!(yO.primingPacket instanceof Lz))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===yO.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const EO={...yO};return EO.group??=this.defaultTrackGroup,this._addTrack(new fz(this.tracks.length+1,this,OO,EO))}addAudioTrack(OO){let yO=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(OO instanceof gz))throw new TypeError("source must be an AudioSource.");if(Jz(yO),void 0!==yO.decoderConfig&&uE({decoderConfig:yO.decoderConfig},OO._codec),void 0!==yO.primingPacket){if(!(yO.primingPacket instanceof Lz))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===yO.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const EO={...yO};return EO.group??=this.defaultTrackGroup,this._addTrack(new Gz(this.tracks.length+1,this,OO,EO))}addSubtitleTrack(OO){let yO=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(OO instanceof wz))throw new TypeError("source must be a SubtitleSource.");Jz(yO);const EO={...yO};return EO.group??=this.defaultTrackGroup,this._addTrack(new Zz(this.tracks.length+1,this,OO,EO))}setMetadataTags(OO){if((OO=>{if(!OO||"object"!==typeof OO)throw new TypeError("tags must be an object.");if(void 0!==OO.title&&"string"!==typeof OO.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==OO.description&&"string"!==typeof OO.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==OO.artist&&"string"!==typeof OO.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==OO.album&&"string"!==typeof OO.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==OO.albumArtist&&"string"!==typeof OO.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==OO.trackNumber&&(!Number.isInteger(OO.trackNumber)||OO.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==OO.tracksTotal&&(!Number.isInteger(OO.tracksTotal)||OO.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==OO.discNumber&&(!Number.isInteger(OO.discNumber)||OO.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==OO.discsTotal&&(!Number.isInteger(OO.discsTotal)||OO.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==OO.genre&&"string"!==typeof OO.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==OO.date&&(!(OO.date instanceof Date)||Number.isNaN(OO.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==OO.beatsPerMinute&&(!Number.isInteger(OO.beatsPerMinute)||OO.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==OO.lyrics&&"string"!==typeof OO.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==OO.images){if(!Array.isArray(OO.images))throw new TypeError("tags.images, when provided, must be an array.");for(const yO of OO.images){if(!yO||"object"!==typeof yO)throw new TypeError("Each image in tags.images must be an object.");if(!(yO.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof yO.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(yO.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==OO.comment&&"string"!==typeof OO.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==OO.raw){if(!OO.raw||"object"!==typeof OO.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const yO of Object.values(OO.raw))if(null!==yO&&"string"!==typeof yO&&(!Array.isArray(yO)||!yO.every((OO=>"string"===typeof OO)))&&!(yO instanceof Uint8Array)&&!(yO instanceof Ky)&&!(yO instanceof cy)&&!Ry(yO))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(OO),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=OO}_addTrack(OO){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(OO.source._connectedTrack)throw new Error("Source is already used for a track.");const yO=this.format.getSupportedTrackCounts(),EO=this.tracks.reduce(((yO,EO)=>yO+(EO.type===OO.type?1:0)),0),kO=yO[OO.type].max;if(EO===kO)throw new Error(0===kO?`${this.format._name} does not support ${OO.type} tracks.`:`${this.format._name} does not support more than ${kO} ${OO.type} track`+(1===kO?"":"s")+".");const LO=yO.total.max;if(this.tracks.length===LO)throw new Error(`${this.format._name} does not support more than ${LO} tracks`+(1===LO?"":"s")+" in total.");if(OO.isVideoTrack()){const yO=this.format.getSupportedVideoCodecs();if(0===yO.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(OO.source._codec));if(!yO.includes(OO.source._codec))throw new Error(`Codec \'${OO.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${yO.map((OO=>`\'${OO}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(OO.source._codec))}else if(OO.isAudioTrack()){const yO=this.format.getSupportedAudioCodecs();if(0===yO.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(OO.source._codec));if(!yO.includes(OO.source._codec))throw new Error(`Codec \'${OO.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${yO.map((OO=>`\'${OO}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(OO.source._codec))}else if(OO.isSubtitleTrack()){const yO=this.format.getSupportedSubtitleCodecs();if(0===yO.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(OO.source._codec));if(!yO.includes(OO.source._codec))throw new Error(`Codec \'${OO.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${yO.map((OO=>`\'${OO}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(OO.source._codec))}return this.tracks.push(OO),OO.source._connectedTrack=OO,OO}hasEnoughTracks(){const OO=this.format.getSupportedTrackCounts();for(const EO of cz){if(this.tracks.reduce(((OO,yO)=>OO+(yO.type===EO?1:0)),0)<OO[EO].min)return!1}const yO=OO.total.min;return!(this.tracks.length<yO)}async start(){const OO=this.format.getSupportedTrackCounts();for(const EO of cz){const yO=this.tracks.reduce(((OO,yO)=>OO+(yO.type===EO?1:0)),0),kO=OO[EO].min;if(yO<kO)throw new Error(kO===OO[EO].max?`${this.format._name} requires exactly ${kO} ${EO} track${1===kO?"":"s"}.`:`${this.format._name} requires at least ${kO} ${EO} track${1===kO?"":"s"}.`)}const yO=OO.total.min;if(this.tracks.length<yO)throw new Error(yO===OO.total.max?`${this.format._name} requires exactly ${yO} track`+(1===yO?"":"s")+".":`${this.format._name} requires at least ${yO} track`+(1===yO?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(jy._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const OO=this._mutex.acquire();try{await this._muxer.start();const OO=this.tracks.map((OO=>OO.source._start()));await Promise.all(OO)}finally{(await OO)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const OO=await this._mutex.acquire();try{const OO=this.tracks.map((OO=>OO.source._flushOrWaitForOngoingClose(!0)));await Promise.all(OO),await Promise.all([...this._unfinalizedTargets].map((OO=>OO._close()))),this._unfinalizedTargets.clear()}finally{OO()}})():void("finalized"===this.state&&jy._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(jy._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const OO=await this._mutex.acquire();try{const OO=this.tracks.map((OO=>OO.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(OO),await this._muxer.finalize(),this._rootWriterPromise){const OO=await this._rootWriterPromise;OO.finalized||(await OO.flush(),await OO.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(yO){throw this.state="canceled",yO}finally{await Promise.all([...this._unfinalizedTargets].map((OO=>OO._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),OO()}})()}}class mz{constructor(OO,yO,EO,kO,LO){this.frameDurationS=EO,this.onFragment=LO,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=yO,this.lastTimestampUs=yO;const zO=OO=>{this.boxes.push(OO)};this.output=new pz({format:new Uz({fastStart:"fragmented",minimumFragmentDuration:kO,onFtyp:zO,onMoov:zO,onMoof:zO,onMdat:OO=>{zO(OO),this.fragmentDone()}}),target:new YL}),this.source=new tz(OO),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(OO,yO){const EO=new Uint8Array(OO.byteLength);OO.copyTo(EO),this.addData(EO,OO.type,OO.timestamp,yO)}addData(OO,yO,EO,kO){const LO=new Lz(OO,yO,(EO-this.firstTimestampUs)/1e6,this.frameDurationS),zO=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,EO),this.pending=this.pending.then((()=>(this.addingTimestampUs=EO,this.source.add(LO,zO?{decoderConfig:kO}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var OO;const yO=jz(this.boxes);this.boxes=[],this.onFragment({bytes:yO,endUs:null!==(OO=this.addingTimestampUs)&&void 0!==OO?OO:this.lastTimestampUs+1e6*this.frameDurationS})}}function jz(OO){const yO=new Uint8Array(OO.reduce(((OO,yO)=>OO+yO.byteLength),0));let EO=0;for(const kO of OO)yO.set(kO,EO),EO+=kO.byteLength;return yO}class sz{constructor(OO,yO,EO,kO){this.plan=OO,this.emit=EO,this.onSlotsLow=kO,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=yO}get partCount(){return this.nextIndex}addFragment(OO){let{bytes:yO,endUs:EO}=OO;this.pendingBytes>0&&this.pendingBytes+yO.byteLength>this.plan.maxBytes&&this.emitPending();let kO=0;for(;yO.byteLength-kO>this.plan.maxBytes-this.pendingBytes;){const OO=this.plan.maxBytes-this.pendingBytes;this.hold(yO.subarray(kO,kO+OO)),kO+=OO,this.emitPending()}this.hold(yO.subarray(kO)),this.completeUntilUs=EO,EO-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(OO){this.pending.push(OO),this.pendingBytes+=OO.byteLength}emitPending(){var OO;const yO=jz(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(OO=this.completeUntilUs)&&void 0!==OO?OO:this.partStartUs,this.emit({index:this.nextIndex++,bytes:yO,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class oz{constructor(OO,yO,EO,kO){let LO=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,nO=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=OO,this.partPlan=yO,this.post=EO,this.onSegmentEncoded=kO,this.journal=LO,this.onMuxFailed=nO,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new zO,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(OO){this.clock.noteArrival(OO)}recordingMs(OO){return this.clock.recordingMs(OO)}requestCut(){this.cutRequested=!0}needsKeyFrame(OO){const yO=null===this.segment?0:(OO-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||yO>=this.segmentDurationMs))&&(this.pendingCutUs=OO);const EO=this.keyFrameMissed||this.pendingCutUs===OO;return this.cutRequested=!1,this.keyFrameMissed=!1,EO}onChunk(OO,yO,EO){if(null!==yO&&void 0!==yO&&yO.decoderConfig&&(this.decoderConfig=yO.decoderConfig),null!==this.pendingCutUs&&OO.timestamp>=this.pendingCutUs){if("key"!==OO.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(OO.timestamp,EO),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const kO=this.segment;if(null===kO.journalHeader)return kO.mp4.add(OO,this.decoderConfig),OO.byteLength;const LO=new Uint8Array(OO.byteLength);return OO.copyTo(LO),kO.mp4.addData(LO,OO.type,OO.timestamp,this.decoderConfig),kO.chunkTimestampsUs.push(OO.timestamp),kO.unjournaled.push({recordingId:kO.journalHeader.recordingId,segmentId:kO.journalId,index:kO.chunkCount++,timestampUs:OO.timestamp,key:"key"===OO.type,data:LO}),performance.now()-kO.lastJournalMs>=250&&this.journalChunks(kO),OO.byteLength}openSegment(OO,yO){const EO=this.nextJournalId++,kO=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:EO,containerCodec:yO.containerCodec,codec:yO.codec,width:yO.width,height:yO.height,fps:yO.fps,decoderConfig:this.decoderConfig,firstTimestampUs:OO,epochOffsetMs:this.clock.epochOffsetMs}:null,LO=[],zO=new sz(this.partPlan,OO,(zO=>{this.postPart(EO,yO,OO,zO,null===kO?null:LO)}),(()=>{var OO;(null===(OO=this.segment)||void 0===OO?void 0:OO.journalId)===EO&&this.requestCut()})),nO=this.partPlan.keyframeIntervalMs/1e3*.9,dO=new mz(yO.containerCodec,OO,1/yO.fps,nO,(OO=>{zO.addFragment(OO)}));return this.post({type:"videoSegmentOpened",journalId:EO}),{mp4:dO,parts:zO,format:yO,journalId:EO,journalHeader:kO,unjournaled:[],chunkTimestampsUs:LO,chunkCount:0,lastJournalMs:performance.now()}}postPart(OO,yO,EO,kO,LO){const{width:zO,height:nO,codec:dO,fps:BO}=yO,{startMs:HO}=function(OO,yO,EO,kO){const LO=OO/1e3+EO;return{startMs:LO,endMs:LO+yO/1e3+1e3/kO}}(EO,0,this.clock.epochOffsetMs,BO),{completeUntilUs:QO}=kO,hO=null===QO?HO:this.recordingMs(QO),VO=kO.bytes.buffer,tO=null===LO||null===QO?null:function(OO,yO){let EO=0,kO=OO.length;for(;EO<kO;){const LO=EO+kO>>1;OO[LO]<yO?EO=LO+1:kO=LO}return EO}(LO,QO);this.post({type:"videoPart",journalId:OO,index:kO.index,bytes:VO,meta:{startMs:HO,endMs:hO,width:zO,height:nO,codec:dO},completeUntilUs:QO,completeUntilIndex:tO},[VO])}journalChunks(OO){const yO=OO.journalHeader;null!==this.journal&&null!==yO&&0!==OO.unjournaled.length&&(yO.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...yO},OO.unjournaled),OO.unjournaled=[],OO.lastJournalMs=performance.now())}closeSegment(OO){const yO=this.segment;this.segment=null,this.pendingCutUs=null,null!==yO&&(OO&&this.onSegmentEncoded(),this.journalChunks(yO),this.finishing=this.finishing.then((async()=>{let OO=null;try{await yO.mp4.finish()}catch(EO){OO=EO}yO.parts.finish(),this.post({type:"videoSegmentClosed",journalId:yO.journalId,parts:yO.parts.partCount}),null!==OO&&(console.error("Failed to finish a session replay video segment.",OO),this.onMuxFailed(OO instanceof Error?OO.message:String(OO)))})).catch((OO=>{console.error("Failed to close a session replay video segment.",OO)})))}whenFinished(){return this.finishing}}function iz(OO,yO){return null!==OO&&yO>=OO}class lz{constructor(OO,yO,EO,kO,LO){let zO=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=OO,this.cssSize=EO,this.post=kO,this.encoderPreference=LO,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new uO,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new vO(function(OO){const yO=GO.map((yO=>ZO(OO,yO)));let EO=yO.length-1;for(;EO>0&&yO[EO].maxFps===yO[EO-1].maxFps&&yO[EO].maxMacroblocks===yO[EO-1].maxMacroblocks;)EO--;return EO}(OO)),this.limiter=new sO(OO.maxFps),this.captureFps=OO.maxFps,this.segmenter=new oz(OO.segmentDurationMs,yO,kO,(()=>{this.encoderFailures=0}),zO,(OO=>{this.stopVideo(`Muxer failed: ${OO}`)})),this.still=new tO(kO),this.stats=this.emptyStats()}handleFrame(OO,yO,EO){const kO=performance.now();try{this.stats.deliveredFrames++;const LO=OO.timestamp/1e3;if(this.segmenter.noteFrameArrival(LO),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(LO))return void this.stats.droppedForFpsCap++;if(this.still.offer(OO,this.segmenter.recordingMs(OO.timestamp)),null===EO)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(yO),this.noteCaptureFps(EO,kO),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(iz(this.rebuildDueMs,kO)||iz(this.fpsRebuildDueMs,kO)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=iz(this.rebuildDueMs,kO)?null:this.rebuildDueMs,this.fpsRebuildDueMs=iz(this.fpsRebuildDueMs,kO)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,OO)}finally{OO.close();const yO=performance.now()-kO;this.stats.workerBusyMs+=yO,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,yO),this.maybePostStats(kO)}}resize(OO){0!==OO.width&&0!==OO.height&&(this.cssSize=OO,this.scheduleRebuildIfSizeChanged())}updateHealth(OO,yO){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const EO=this.quality.getLevelIndex(),kO=this.levelLimits().maxMacroblocks,LO=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:OO,pingMs:yO});if(this.backpressureDropsSinceHealth=0,LO){const{maxFps:OO,maxMacroblocks:yO}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:OO,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(OO),this.quality.getLevelIndex()<EO?this.rebuildDueMs=performance.now()+2e3:(null===this.active||yO!==kO||OO<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(OO){return this.hidden=OO,OO?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(OO){this.suspended=!0;const yO=this.operations.then(OO).catch((OO=>{console.error("Session replay encoder operation failed.",OO)})).finally((()=>{this.operations===yO&&(this.suspended=!1)}));return this.operations=yO,yO}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var OO;null===(OO=this.active)||void 0===OO||OO.encoder.close(),this.active=null}async drainAndCloseSegment(){const OO=this.active;null===OO||await async function(OO,yO){let EO;const kO=new Promise((OO=>{EO=setTimeout((()=>{OO(!1)}),yO)}));try{return await Promise.race([OO.then((()=>!0)),kO])}finally{clearTimeout(EO)}}(OO.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(OO,"flush timed out")}encode(OO,yO){const EO=this.segmenter.needsKeyFrame(yO.timestamp)||yO.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;EO&&(this.lastKeyframeUs=yO.timestamp);const kO=this.scaleToEncoder(OO,yO);try{OO.encoder.encode(kO,{keyFrame:EO})}catch(LO){return void(LO instanceof DOMException&&("InvalidStateError"===LO.name||"EncodingError"===LO.name)?this.failEncoder(OO,LO.message):++this.refusedFrames>=30?this.failEncoder(OO,`refused 30 frames in a row: ${String(LO)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",LO))}finally{kO!==yO&&kO.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(OO,yO){let EO=yO;if(!this.scalerFailed)try{EO=this.scaler.scale(yO,OO.size)}catch(kO){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",kO)}return EO.displayWidth===OO.size.width&&EO.displayHeight===OO.size.height||(OO.sentMismatchedFrame=!0),EO}onEncoderOutput(OO,yO,EO){const kO=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(OO,yO,{containerCodec:EO.candidate.containerCodec,codec:EO.candidate.config.codec,width:EO.size.width,height:EO.size.height,fps:EO.fps}),this.stats.workerBusyMs+=performance.now()-kO}noteBackingSize(OO){null!==this.backingSize&&JO(this.backingSize,OO)||(this.backingSize=OO,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(OO,yO){this.captureFps=OO,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=yO+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(OO){return!JO(OO.size,this.targetSize())||OO.maxMacroblocks!==this.levelLimits().maxMacroblocks||OO.fps!==this.encodeFps()}targetSize(){var OO;return function(OO,yO,EO){const kO=yO.width*yO.height<OO.width*OO.height?yO:OO;let LO=pO(Math.max(kO.width,64)),zO=pO(Math.max(kO.height,64));if(mO({width:LO,height:zO})>EO){const OO=LO,yO=zO;for(LO=pO(LO*Math.sqrt(16*EO*16/(LO*zO))),zO=pO(LO*yO/OO);mO({width:LO,height:zO})>EO;)LO-=2,zO=pO(LO*yO/OO)}return{width:LO,height:zO}}(this.cssSize,null!==(OO=this.backingSize)&&void 0!==OO?OO:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||JO(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const OO=performance.now(),yO=this.encodeFps(),EO=this.targetSize(),{maxMacroblocks:kO}=this.levelLimits(),LO=kO/this.config.maxMacroblocks,zO=function(OO){const yO={width:OO.width,height:OO.height,bitrate:OO.bitrate,framerate:OO.maxFps},EO=[],kO=[OO.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],LO=OO.preferQualityLatency?TO:lO;for(const zO of kO)for(const OO of oO)for(const kO of iO)for(const nO of LO)EO.push({config:{...yO,codec:OO,hardwareAcceleration:zO,bitrateMode:kO,latencyMode:nO,avc:{format:"avc"}},containerCodec:"avc"});return EO.push({config:{...yO,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),EO}({...EO,bitrate:Math.round(jO(this.config,EO,LO)*yO/this.config.maxFps),maxFps:yO,...this.encoderPreference});let nO=null,dO=0;for(let hO=this.firstViableCandidate;hO<zO.length&&null===nO;hO++){const OO=await VideoEncoder.isConfigSupported(zO[hO].config).catch((OO=>(console.warn("VideoEncoder.isConfigSupported threw.",zO[hO].config,OO),null)));null!==OO&&void 0!==OO&&OO.supported&&(nO=zO[hO],dO=hO,this.firstViableCandidate=hO)}if(null===nO)return void this.markUnavailable(`No supported encoder config at ${EO.width}x${EO.height}`);const BO=new VideoEncoder({output:(OO,yO)=>{this.onEncoderOutput(OO,yO,HO)},error:OO=>{this.failEncoder(HO,OO.message)}}),HO={encoder:BO,candidates:zO,candidateIndex:dO,candidate:nO,size:EO,fps:yO,maxMacroblocks:kO,sentMismatchedFrame:!1};this.active=HO,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=iz(this.rebuildDueMs,OO)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{BO.configure(nO.config)}catch(QO){return void this.failEncoder(HO,QO instanceof Error?QO.message:String(QO))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return ZO(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(OO,yO){console.error("Session replay encoder failed.",OO.candidate.config,yO),this.active===OO&&(this.active=null,"closed"!==OO.encoder.state&&OO.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(OO,yO,EO){var kO;let LO=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const zO=null===(kO=OO[yO])||void 0===kO?void 0:kO.config.hardwareAcceleration;if(!("prefer-hardware"===zO&&EO||"no-preference"!==zO&&LO))return yO+1;for(let nO=yO+1;nO<OO.length;nO++)if(OO[nO].config.hardwareAcceleration!==zO)return nO;return OO.length}(OO.candidates,OO.candidateIndex,OO.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${yO}`))}stopVideo(OO){if(this.unavailable)return;const yO=this.active;this.active=null,null!==yO&&"closed"!==yO.encoder.state&&yO.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(OO)}markUnavailable(OO){console.warn(`Session replay video stopped: ${OO}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:OO})}))}maybePostStats(OO){var yO,EO,kO,LO;const zO=OO-this.statsWindowStartMs;if(zO<5e3)return;const nO=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:zO,qualityLevel:this.quality.getLevelIndex(),codec:null!==(yO=null===nO||void 0===nO?void 0:nO.candidate.config.codec)&&void 0!==yO?yO:null,hardwareAcceleration:null!==(EO=null===nO||void 0===nO?void 0:nO.candidate.config.hardwareAcceleration)&&void 0!==EO?EO:null,encodeWidth:null!==(kO=null===nO||void 0===nO?void 0:nO.size.width)&&void 0!==kO?kO:0,encodeHeight:null!==(LO=null===nO||void 0===nO?void 0:nO.size.height)&&void 0!==LO?LO:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=OO}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Tz=null,uz=null,qz=0;function xz(OO){let yO=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(OO,{transfer:yO})}self.onmessage=OO=>{const yO=OO.data;if("stillsInit"!==yO.type)if(null===uz)switch(yO.type){case"init":Tz=new lz(yO.videoConfig,yO.partPlan,yO.cssSize,xz,yO.encoderPreference,yO.journalRecordingId&&FO.supported?{recordingId:yO.journalRecordingId,journal:new FO}:null);break;case"frame":if(null===Tz){console.warn("Session replay video worker got a frame before its pipeline started"),yO.image.close();break}!function(OO,yO,EO,kO,LO){if(yO instanceof VideoFrame)return void OO.handleFrame(yO,kO,LO);let zO;try{zO=new VideoFrame(yO,{timestamp:EO})}catch(nO){return 0===qz++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",nO),void(30===qz&&OO.stopVideo(`Bitmap frames keep failing: ${nO instanceof Error?nO.message:String(nO)}`))}finally{yO.close()}qz=0,OO.handleFrame(zO,kO,LO)}(Tz,yO.image,yO.timestampUs,yO.NO,yO.captureFps);break;case"resize":Tz.resize(yO.cssSize);break;case"health":Tz.updateHealth(yO.gameFps,yO.pingMs);break;case"hidden":Tz.setHidden(yO.hidden);break;case"flush":Tz.flushSegment();break;case"cut":Tz.cutAtNextFrame();break;case"gameJoined":Tz.gameJoined()}else!function(OO,yO){switch(yO.type){case"frame":yO.image instanceof ImageBitmap?OO.handleFrame(yO.image,yO.timestampUs,yO.captureFps):yO.image.close();break;case"hidden":OO.setHidden(yO.hidden);break;case"flush":case"cut":case"gameJoined":OO.flush()}}(uz,yO);else uz=new wO(yO.plan,xz)}})();', "Worker", void 0, EO.p + "sessionReplayVideo.worker.1e3c9671.worker.js")
    }

    function Qy(OO) {
      return Math.max(2, 2 * Math.floor(OO / 2))
    }

    function hy(OO) {
      return Math.ceil(OO.width / 16) * Math.ceil(OO.height / 16)
    }
    class Vy {
      constructor(OO) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / OO
      }
      setMaxFps(OO) {
        const yO = 1e3 / OO;
        this.nextDueMs += yO - this.intervalMs, this.intervalMs = yO
      }
      shouldKeep(OO) {
        return !(OO < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = OO - this.nextDueMs > this.intervalMs ? OO + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class ty {
      constructor(OO, yO, EO) {
        this.budgetMsPerSecond = OO, this.minFps = yO, this.smoothedCostMs = EO
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(OO) {
        const yO = this.paused ? .5 : .05;
        this.smoothedCostMs += (OO - this.smoothedCostMs) * yO
      }
      maxFps(OO) {
        return this.paused ? .1 : Math.min(OO, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class gy {
      static isSupported() {
        const OO = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== OO && "requestFrame" in OO.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(OO, yO, EO) {
        this.onFrame = yO, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = OO.captureStream(0);
        const kO = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in kO ? kO : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(EO), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const OO of this.stream.getTracks()) OO.stop();
        this.video.srcObject = null
      }
    }
    class wy {
      constructor(OO, yO, EO, kO, LO) {
        this.worker = OO, this.grab = kO, this.events = LO, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = EO.msPerSecond, this.frameCostFloorMs = EO.frameCostFloorMs, this.budget = new ty(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = yO, this.captureFps = this.budgetedFps(), this.frameLimiter = new Vy(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(OO) {
        if (this.stop(), this.render = OO, "stream" === this.grab.path) {
          const yO = new gy(OO.canvas, (OO => {
            this.onStreamFrame(OO)
          }), (OO => {
            this.stream === yO && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${OO instanceof Error?OO.message:String(OO)}`))
          }));
          this.stream = yO
        }
      }
      stop() {
        var OO;
        this.render = null, this.pendingGrab = null, null === (OO = this.stream) || void 0 === OO || OO.close(), this.stream = null
      }
      setMaxFps(OO) {
        this.wantedFps = OO, this.applyFps()
      }
      onAfterRender() {
        const OO = performance.timeOrigin + performance.now(),
          yO = this.render;
        if (null === yO) return;
        const EO = performance.now();
        if (null !== this.pendingGrab) {
          if (EO - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(OO)) return;
        const kO = {
          startMs: EO,
          timestampUs: Math.round(1e3 * OO),
          NO: {
            width: yO.canvas.width,
            height: yO.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, kO) : "bitmap" === this.grab.path ? this.grabBitmap(yO.canvas, kO) : this.grabVideoFrame(yO.canvas, kO)
      }
      requestStreamFrame(OO, yO) {
        this.pendingGrab = yO;
        try {
          OO.request()
        } catch (EO) {
          return this.pendingGrab = null, void this.grabFailed(EO)
        }
        yO.syncMs = performance.now() - yO.startMs
      }
      grabVideoFrame(OO, yO) {
        let EO;
        try {
          EO = new VideoFrame(OO, {
            timestamp: yO.timestampUs
          })
        } catch (kO) {
          return void this.grabFailed(kO)
        }
        this.deliver(EO, yO), this.recordCost(Math.max(2 * (performance.now() - yO.startMs), this.frameCostFloorMs))
      }
      grabBitmap(OO, yO) {
        const EO = this.grab.cssSize(),
          kO = function(OO, yO, EO) {
            const kO = yO.width * yO.height < OO.width * OO.height ? yO : OO;
            let LO = Qy(Math.max(kO.width, 64)),
              zO = Qy(Math.max(kO.height, 64));
            if (hy({
                width: LO,
                height: zO
              }) > EO) {
              const OO = LO,
                yO = zO;
              for (LO = Qy(LO * Math.sqrt(16 * EO * 16 / (LO * zO))), zO = Qy(LO * yO / OO); hy({
                  width: LO,
                  height: zO
                }) > EO;) LO -= 2, zO = Qy(LO * yO / OO)
            }
            return {
              width: LO,
              height: zO
            }
          }(0 === EO.width ? yO.NO : EO, yO.NO, this.grab.maxMacroblocks);
        this.pendingGrab = yO, createImageBitmap(OO, {
          resizeWidth: kO.width,
          resizeHeight: kO.height,
          resizeQuality: "low"
        }).then((OO => {
          this.pendingGrab === yO ? (this.pendingGrab = null, this.deliverMeasured(OO, yO)) : OO.close()
        }), (OO => {
          this.pendingGrab === yO && (this.pendingGrab = null, this.grabFailed(OO))
        })), yO.syncMs = performance.now() - yO.startMs
      }
      onStreamFrame(OO) {
        const yO = this.pendingGrab;
        if (null === yO) return;
        this.pendingGrab = null;
        const EO = performance.now();
        let kO;
        try {
          kO = new VideoFrame(OO, {
            timestamp: yO.timestampUs
          })
        } catch (LO) {
          return void this.grabFailed(LO)
        }
        yO.syncMs += performance.now() - EO, this.deliverMeasured(kO, yO)
      }
      deliverMeasured(OO, yO) {
        const EO = performance.now();
        this.deliver(OO, yO), this.recordCost(Math.max(yO.syncMs + performance.now() - EO, this.frameCostFloorMs))
      }
      deliver(OO, yO) {
        const EO = {
          type: "frame",
          image: OO,
          timestampUs: yO.timestampUs,
          NO: yO.NO,
          captureFps: yO.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(EO, [OO])
        } catch (kO) {
          return OO.close(), void this.grabFailed(kO)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(OO) {
        this.budget.record(OO), this.applyFps()
      }
      grabFailed(OO) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", OO);
        !(OO instanceof DOMException && "InvalidStateError" === OO.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${OO instanceof Error?OO.message:String(OO)}`))
      }
      applyFps() {
        const OO = this.budgetedFps();
        if (OO === this.captureFps) return;
        this.captureFps = OO, this.frameLimiter.setMaxFps(OO);
        const yO = this.budgetMsPerSecond > 0 && this.budget.paused;
        yO !== this.paused && (this.paused = yO, this.events.pausedChanged(yO, this.budget.averageCostMs), yO && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var by = EO(1478);
    class Dy {
      constructor(OO) {
        this.events = OO, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var OO;
        const yO = (0, by.T)().gameRender();
        if (null === yO || yO.canvas === this.canvas) return yO;
        const EO = null !== this.canvas;
        return this.canvas = yO.canvas, this.observe(yO.canvas, null !== (OO = yO.contextEvents) && void 0 !== OO ? OO : yO.canvas), EO ? this.events.onCanvasSwapped(yO) : this.events.onFirstCanvas(yO), yO
      }
      stop() {
        var OO, yO;
        null === (OO = this.resizeObserver) || void 0 === OO || OO.disconnect(), null === (yO = this.listeners) || void 0 === yO || yO.abort()
      }
      observe(OO, yO) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: EO
        } = this.listeners;
        yO.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: EO
        }), yO.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: EO
        });
        const kO = OO.getBoundingClientRect();
        this.size = {
          width: Math.round(kO.width),
          height: Math.round(kO.height)
        }, this.resizeObserver = new ResizeObserver((OO => {
          const yO = OO[OO.length - 1].contentRect,
            EO = {
              width: Math.round(yO.width),
              height: Math.round(yO.height)
            };
          0 !== EO.width && 0 !== EO.height && (this.size = EO, this.events.onResized(EO))
        })), this.resizeObserver.observe(OO)
      }
    }
    const Uy = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Ry = 12e4;
    class Ky extends Error {
      constructor(OO, yO) {
        super(yO), this.reason = OO
      }
    }
    class cy {
      constructor(OO, yO, EO, kO, LO) {
        this.access = OO, this.uploadToken = yO, this.transport = EO, this.callbacks = kO, this.options = LO, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(OO) {
        return this.segments.has(OO)
      }
      open(OO, yO) {
        this.segments.set(OO, {
          journalId: OO,
          sequence: yO,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(OO, yO) {
        const EO = this.segments.get(OO);
        if (void 0 !== EO) {
          EO.parts.push(yO), EO.bytes += yO.bytes.byteLength, !EO.cut && null === EO.totalParts && EO.bytes > this.options.maxHeldBytes / 2 && (EO.cut = !0, this.callbacks.cut());
          for (const OO of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(OO, "byteCap"), this.downUntilMs = this.options.nowMs() + Ry
          }
          this.pump()
        }
      }
      close(OO, yO) {
        const EO = this.segments.get(OO);
        void 0 !== EO && (EO.totalParts = yO, this.pump())
      }
      forget(OO) {
        this.segments.delete(OO)
      }
      releaseAll() {
        for (const OO of this.segments.values()) OO.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: OO.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let OO = 0;
        for (const yO of this.segments.values()) OO += yO.bytes;
        return OO
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let yO = this.nextWork(); null !== yO; yO = this.nextWork()) try {
            await this.advance(yO)
          } catch (OO) {
            const EO = OO instanceof Ky ? OO.reason : "unreachable",
              kO = "unreachable" === EO || "refused" === EO;
            console.warn(`Session replay part joiner failed on video segment ${yO.sequence}; uploading ${kO?"every held segment":"it"} straight to storage.`, OO), "unreachable" === EO && (this.downUntilMs = this.options.nowMs() + Ry);
            for (const LO of kO ? [...this.segments.values()] : [yO]) this.handBack(LO, EO)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const OO of this.segments.values())
          if (OO.sentParts < OO.parts.length || OO.totalParts === OO.parts.length) return OO;
        return null
      }
      async advance(OO) {
        if (OO.sentParts < OO.parts.length) return this.expectHeld(await this.sendPart(OO, OO.parts[OO.sentParts])), void OO.sentParts++;
        for (let yO = 0; this.owns(OO.journalId); yO++) {
          const EO = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: OO.sequence,
            parts: OO.parts.length
          })));
          if (!this.owns(OO.journalId)) return;
          if ("stored" === EO.outcome && EO.stored.parts === OO.parts.length) return this.segments.delete(OO.journalId), void this.callbacks.stored(OO.journalId, OO.sequence, EO.stored);
          if ("missing" !== EO.outcome || yO >= 2) throw this.failure(EO);
          for (const yO of EO.parts) {
            if (!this.owns(OO.journalId)) return;
            const EO = OO.parts[yO];
            if (void 0 === EO) throw new Ky("missing", `the joiner asked for part ${yO} of ${OO.parts.length}`);
            this.expectHeld(await this.sendPart(OO, EO))
          }
        }
      }
      sendPart(OO, yO) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: OO.sequence,
          index: yO.index,
          meta: {
            ...yO.meta,
            startMs: Math.round(yO.meta.startMs),
            endMs: Math.round(yO.meta.endMs)
          },
          completeUntilUs: yO.completeUntilUs
        }, yO.bytes)))
      }
      expectHeld(OO) {
        if ("buffered" !== OO.outcome) throw this.failure(OO)
      }
      failure(OO) {
        if ("refused" === OO.outcome) return this.refused = !0, new Ky("refused", `refused: ${OO.reason}`);
        const yO = "stored" === OO.outcome ? "shortStored" : "missing" === OO.outcome ? "missing" : "closed";
        return new Ky(yO, `answered ${OO.outcome}`)
      }
      async request(OO) {
        for (let EO = 1;; EO++) {
          try {
            return await OO()
          } catch (yO) {
            if (EO >= 3) throw yO
          }
          await this.options.wait(1e3 * 2 ** (EO - 1))
        }
      }
      handBack(OO, yO) {
        this.segments.delete(OO.journalId) && (this.stats.handBacks[yO]++, this.callbacks.handBack(OO.journalId, OO.sequence, OO.parts, OO.totalParts))
      }
    }
    const Fy = sO.b;
    class fy {
      constructor(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = OO, this.uploadToken = yO, this.nextTelemetrySequence = EO, this.queuedDomAfter = kO, this.nowMs = LO, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(OO, yO, EO, kO, LO) {
        const zO = this.segment(OO, yO, EO, kO);
        if (void 0 === LO) return void this.request(zO, 0);
        const nO = LO.then((() => {
          this.stopped || this.segments.get(Zy(OO, yO)) !== zO || zO.requested || this.request(zO, 0), this.videoDue === nO && (this.videoDue = null)
        }));
        this.videoDue = nO
      }
      async takeDom(OO) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, OO);
        const yO = this.dom;
        if ((null === yO || void 0 === yO ? void 0 : yO.sequence) !== OO) return;
        this.dom = null;
        const EO = await yO.upload;
        return void 0 !== EO && Gy(EO, this.nowMs()) ? EO.upload : void 0
      }
      async get(OO, yO, EO, kO, LO) {
        const zO = this.segment(OO, yO, EO, LO),
          nO = zO.requests.find((OO => kO >= OO.first && kO < OO.end));
        if (void 0 === this.valid(zO, kO) && void 0 !== nO) {
          const OO = await nO.answer.catch((() => null));
          if (null !== OO && "rejected" in OO) return OO
        }
        let dO = this.valid(zO, kO);
        if (void 0 === dO) {
          const OO = await this.request(zO, kO).answer;
          if ("rejected" in OO) return OO;
          dO = OO[0]
        }
        return dO
      }
      takeTelemetry(OO) {
        const yO = this.telemetry;
        if ((null === yO || void 0 === yO ? void 0 : yO.sequence) === OO) return this.telemetry = null, Gy(yO.held, this.nowMs()) ? yO.held.target : void 0
      }
      peek(OO, yO, EO) {
        const kO = this.segments.get(Zy(OO, yO));
        return void 0 === kO ? void 0 : this.valid(kO, EO)
      }
      expire(OO, yO, EO) {
        const kO = this.segments.get(Zy(OO, yO)),
          LO = null === kO || void 0 === kO ? void 0 : kO.held.get(EO);
        if (void 0 !== kO && void 0 !== LO)
          for (const [zO, nO] of kO.held) nO.expiresAtMs <= LO.expiresAtMs && kO.held.delete(zO)
      }
      stop() {
        this.stopped = !0
      }
      forget(OO, yO) {
        this.segments.delete(Zy(OO, yO))
      }
      segment(OO, yO, EO, kO) {
        const LO = Zy(OO, yO);
        let zO = this.segments.get(LO);
        return void 0 === zO && (zO = {
          kind: OO,
          sequence: yO,
          contentType: EO,
          slots: kO,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(LO, zO)), zO
      }
      valid(OO, yO) {
        const EO = OO.held.get(yO);
        return void 0 !== EO && Gy(EO, this.nowMs()) ? EO.target : void 0
      }
      telemetryToAskFor() {
        const OO = this.nextTelemetrySequence(),
          yO = this.telemetry;
        return this.telemetryAsked === OO || null !== yO && yO.sequence === OO && Gy(yO.held, this.nowMs()) ? null : OO
      }
      domToAskFor() {
        var OO;
        const yO = this.queuedDomAfter(this.domTaken);
        return null === yO || yO.sequence === (null === (OO = this.dom) || void 0 === OO ? void 0 : OO.sequence) ? null : yO
      }
      request(OO, yO) {
        const EO = yO < OO.slots.count ? OO.slots.count : yO + 1,
          kO = this.nowMs();
        OO.requested = !0;
        const LO = "video" === OO.kind ? this.telemetryToAskFor() : null;
        null !== LO && (this.telemetryAsked = LO);
        const zO = "video" === OO.kind ? this.domToAskFor() : null,
          nO = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: OO.kind,
            sequence: OO.sequence,
            contentType: OO.contentType,
            parts: {
              first: yO,
              count: EO - yO,
              maxBytes: OO.slots.maxBytes
            },
            ...null === LO ? {} : {
              nextTelemetry: {
                sequence: LO,
                maxBytes: Fy
              }
            },
            ...null === zO ? {} : {
              dom: zO
            }
          });
        if (null !== zO) {
          const OO = nO.then((OO => {
            if ("rejected" in OO || void 0 === OO.domUpload) return;
            const {
              expiresInSecs: yO,
              ...EO
            } = OO.domUpload;
            return {
              upload: EO,
              expiresAtMs: kO + 1e3 * yO
            }
          }), (() => {
            var OO;
            (null === (OO = this.dom) || void 0 === OO ? void 0 : OO.sequence) === zO.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: zO.sequence,
            upload: OO
          }
        }
        const dO = nO.then((EO => {
            var zO, nO;
            if ("rejected" in EO) return EO;
            const dO = kO + 1e3 * EO.expiresInSecs;
            EO.targets.forEach(((EO, kO) => {
              OO.held.set(yO + kO, {
                target: EO,
                expiresAtMs: dO
              })
            }));
            return null !== LO && LO >= this.nextTelemetrySequence() && (null !== (zO = null === (nO = this.telemetry) || void 0 === nO ? void 0 : nO.sequence) && void 0 !== zO ? zO : -1) <= LO && void 0 !== EO.telemetryTarget && (this.telemetry = {
              sequence: LO,
              held: {
                target: EO.telemetryTarget,
                expiresAtMs: dO
              }
            }), EO.targets
          })),
          BO = {
            first: yO,
            end: EO,
            answer: dO
          };
        OO.requests.push(BO);
        const HO = () => {
          OO.requests.splice(OO.requests.indexOf(BO), 1), null !== LO && this.telemetryAsked === LO && (this.telemetryAsked = null)
        };
        return dO.then(HO, HO), BO
      }
    }

    function Gy(OO, yO) {
      return OO.expiresAtMs - 6e4 > yO
    }

    function Zy(OO, yO) {
      return `${OO}:${yO}`
    }
    const vy = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function Jy(OO) {
      return new Promise((yO => {
        const EO = () => {
            clearTimeout(kO), window.removeEventListener("online", EO), yO()
          },
          kO = setTimeout(EO, OO);
        window.addEventListener("online", EO)
      }))
    }
    const py = ["video", "dom"],
      my = "video",
      jy = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      sy = "an earlier part of its segment was dropped",
      oy = new Set([403, 408, 409, 429]),
      iy = new Set(["RequestTimeout", "IncompleteBody"]);
    class ly {
      constructor(OO, yO, EO, kO) {
        this.transport = OO, this.uploadToken = yO, this.options = EO, this.callbacks = kO, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new fy(OO, yO, (() => {
          var OO;
          return null !== (OO = this.nextSequence.get("telemetry")) && void 0 !== OO ? OO : 0
        }), (OO => {
          const yO = this.queue.find((yO => "dom" === yO.kind && yO.sequence > OO));
          return void 0 === yO ? null : {
            sequence: yO.sequence,
            byteLength: yO.bytes.byteLength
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
        return this.queue.map((OO => {
          let {
            kind: yO,
            sequence: EO,
            meta: kO
          } = OO;
          return {
            kind: yO,
            sequence: EO,
            meta: kO
          }
        }))
      }
      openSegment(OO, yO, EO, kO) {
        const LO = this.takeSequence(OO);
        return this.prefetchTargets(OO, LO, yO, EO, kO), LO
      }
      prefetchTargets(OO, yO, EO, kO, LO) {
        this.stopped || this.targets.prefetch(OO, yO, EO, kO, LO)
      }
      peekTarget(OO, yO, EO) {
        return this.targets.peek(OO, yO, EO)
      }
      closeSegment(OO, yO) {
        this.targets.forget(OO, yO), OO === my && this.brokenSegments.delete(yO)
      }
      enqueue(OO) {
        var yO, EO, kO;
        const LO = null !== (yO = null !== (EO = null === (kO = OO.part) || void 0 === kO ? void 0 : kO.sequence) && void 0 !== EO ? EO : OO.sequence) && void 0 !== yO ? yO : null;
        if (this.stopped) return this.callbacks.onDropped(OO, "uploader stopped", LO), null;
        if (null !== LO && OO.kind === my && this.brokenSegments.has(LO)) return this.callbacks.onDropped(OO, sy, LO), null;
        "still" === OO.kind && this.removeQueued(OO.kind);
        const zO = {
            ...OO,
            sequence: null !== LO && void 0 !== LO ? LO : this.takeSequence(OO.kind)
          },
          nO = this.queue.findIndex(((yO, EO) => (EO > 0 || !this.uploadInFlight) && jy[yO.kind] > jy[OO.kind]));
        return this.queue.splice(-1 === nO ? this.queue.length : nO, 0, zO), this.queuedBytes += OO.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(zO) ? zO.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const OO of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= OO.bytes.byteLength, this.callbacks.onDropped(OO, "uploader stopped", OO.sequence)
      }
      takeSequence(OO) {
        var yO;
        const EO = null !== (yO = this.nextSequence.get(OO)) && void 0 !== yO ? yO : 0;
        return this.nextSequence.set(OO, EO + 1), EO
      }
      removeQueued(OO) {
        for (let yO = this.queue.length - 1; yO >= (this.uploadInFlight ? 1 : 0); yO--)
          if (this.queue[yO].kind === OO) {
            const [OO] = this.queue.splice(yO, 1);
            this.queuedBytes -= OO.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const OO of py)
          for (const yO of [!1, !0])
            for (let EO = this.uploadInFlight ? 1 : 0; EO < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const kO = this.queue[EO];
              if (kO.kind !== OO || !0 === kO.dropLast && !yO) {
                EO++;
                continue
              }
              const [LO] = this.queue.splice(EO, 1);
              this.queuedBytes -= LO.bytes.byteLength, this.callbacks.onDropped(LO, "backlog over cap", LO.sequence), this.segmentBroken(LO)
            }
      }
      segmentBroken(OO) {
        if (void 0 !== OO.part && OO.kind === my) {
          this.brokenSegments.add(OO.sequence);
          for (let yO = this.queue.length - 1; yO >= (this.uploadInFlight ? 1 : 0); yO--) {
            const EO = this.queue[yO];
            EO.kind === my && void 0 !== EO.part && EO.sequence === OO.sequence && (this.queue.splice(yO, 1), this.queuedBytes -= EO.bytes.byteLength, this.callbacks.onDropped(EO, sy, EO.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const OO = this.queue[0];
            this.uploadInFlight = !0;
            const yO = await this.upload(OO);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= OO.bytes.byteLength, "uploaded" !== yO.type ? (this.callbacks.onDropped(OO, yO.reason, OO.sequence), this.segmentBroken(OO), "refused" !== yO.type || this.stopped || "telemetry" !== OO.kind || (console.warn(`Session replay uploads refused (${yO.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(yO.reason))) : this.callbacks.onUploaded(OO, OO.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(OO) {
        let yO = null,
          EO = 0;
        for (let LO = 1;; LO++) {
          try {
            if (null === yO) {
              const EO = await this.requestTarget(OO);
              if ("rejected" in EO) {
                if (!EO.retryable) return {
                  type: "refused",
                  reason: EO.reason
                };
                throw new Error(`rejected for now: ${EO.reason}`)
              }
              yO = EO
            }
            try {
              "put" === yO.type ? await this.transport.put(yO.url, OO.bytes, OO.contentType, yO.ifNoneMatch) : await this.transport.post(yO.target, OO.bytes, OO.contentType)
            } catch (kO) {
              if (kO instanceof MO.b && null !== kO.status && kO.status < 500 && !oy.has(kO.status) && (null === kO.storageCode || !iy.has(kO.storageCode))) return console.warn(`Session replay ${OO.kind} segment ${OO.sequence} refused by storage:`, kO), {
                type: "dropped",
                reason: kO.message
              };
              throw kO
            }
            return {
              type: "uploaded"
            }
          } catch (kO) {
            const LO = kO instanceof Error ? kO.message : String(kO),
              zO = void 0 === OO.part ? "" : ` part ${OO.part.index}`;
            if (console.warn(`Session replay ${OO.kind} segment ${OO.sequence}${zO} upload failed:`, kO), kO instanceof MO.b && (403 === kO.status && (yO = null, void 0 !== OO.part && this.targets.expire(OO.kind, OO.sequence, OO.part.index)), ++EO >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: LO
            }
          }
          const zO = Math.min(3e4, this.options.baseBackoffMs * 2 ** (LO - 1));
          if (await this.options.wait(zO * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(OO) {
        const {
          part: yO
        } = OO;
        if (void 0 !== yO) {
          const EO = await this.targets.get(OO.kind, OO.sequence, OO.contentType, yO.index, yO.slots);
          return "rejected" in EO ? EO : {
            type: "post",
            target: EO
          }
        }
        const EO = "dom" === OO.kind ? await this.targets.takeDom(OO.sequence) : void 0;
        if (void 0 !== EO) return {
          type: "put",
          url: EO.uploadUrl,
          ifNoneMatch: EO.ifNoneMatch
        };
        const kO = "telemetry" === OO.kind && OO.bytes.byteLength <= Fy ? this.targets.takeTelemetry(OO.sequence) : void 0;
        if (void 0 !== kO) return {
          type: "post",
          target: kO
        };
        const LO = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: OO.kind,
          sequence: OO.sequence,
          contentType: OO.contentType,
          byteLength: OO.bytes.byteLength
        });
        return "rejected" in LO ? LO : {
          type: "put",
          url: LO.uploadUrl,
          ifNoneMatch: LO.ifNoneMatch
        }
      }
    }

    function Ty(OO) {
      return 8 + OO
    }
    class uy {
      constructor(OO, yO, EO, kO, LO) {
        let zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = OO, this.slots = yO, this.manifest = EO, this.journal = kO, this.cut = LO, this.joiner = zO, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(OO, yO) {
        switch (OO.type) {
          case "videoSegmentOpened": {
            var EO, kO;
            if (null !== (EO = this.joiner) && void 0 !== EO && EO.accepting) {
              var LO;
              const yO = this.uploader.takeSequence("video");
              this.joiner.open(OO.journalId, yO), this.openJournalId = OO.journalId, null === (LO = this.journal) || void 0 === LO || LO.videoQueued(OO.journalId, yO);
              break
            }
            const zO = this.uploader.openSegment("video", "video/mp4", this.slots, yO);
            this.segments.set(OO.journalId, {
              sequence: zO,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = OO.journalId, null === (kO = this.journal) || void 0 === kO || kO.videoQueued(OO.journalId, zO);
            break
          }
          case "videoPart": {
            var zO;
            if (null !== (zO = this.joiner) && void 0 !== zO && zO.owns(OO.journalId)) {
              const {
                index: yO,
                bytes: EO,
                meta: kO,
                completeUntilUs: LO,
                completeUntilIndex: zO
              } = OO;
              this.joiner.addPart(OO.journalId, {
                index: yO,
                bytes: EO,
                meta: kO,
                completeUntilUs: LO,
                completeUntilIndex: zO
              });
              break
            }
            const yO = this.segments.get(OO.journalId);
            void 0 !== yO && this.enqueuePart(OO.journalId, yO.sequence, OO);
            break
          }
          case "videoSegmentClosed": {
            var nO;
            if (null !== (nO = this.joiner) && void 0 !== nO && nO.owns(OO.journalId)) {
              var dO;
              if (this.openJournalId === OO.journalId && (this.openJournalId = null), OO.parts > 0) this.joiner.close(OO.journalId, OO.parts);
              else this.joiner.forget(OO.journalId), null === (dO = this.journal) || void 0 === dO || dO.videoSettled(OO.journalId);
              break
            }
            const yO = this.segments.get(OO.journalId);
            if (void 0 === yO) break;
            yO.totalParts = OO.parts, this.openJournalId === OO.journalId && (this.openJournalId = null), this.maybeDone(OO.journalId, yO);
            break
          }
        }
      }
      joinedStored(OO, yO, EO) {
        this.manifest.setVideoSegment(yO, EO.meta, null), this.storedWhole.set(yO, OO)
      }
      joinedHandedBack(OO, yO, EO, kO) {
        const LO = {
          sequence: yO,
          settledParts: 0,
          totalParts: kO,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(OO, LO), this.uploader.prefetchTargets("video", yO, "video/mp4", this.slots);
        for (const zO of EO) this.enqueuePart(OO, yO, zO)
      }
      enqueuePart(OO, yO, EO) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: EO.bytes,
          meta: {
            type: "video",
            meta: EO.meta,
            journalId: OO,
            index: EO.index,
            completeUntilUs: EO.completeUntilUs,
            completeUntilIndex: EO.completeUntilIndex
          },
          part: {
            sequence: yO,
            index: EO.index,
            slots: this.slots
          }
        })
      }
      landed(OO, yO) {
        if (null !== OO.completeUntilUs && OO.meta.endMs > OO.meta.startMs) {
          var EO, kO;
          const LO = this.segments.get(OO.journalId);
          void 0 !== LO && (LO.landedParts = OO.index + 1), this.manifest.setVideoSegment(yO, OO.meta, OO.index + 1), null === (EO = this.journal) || void 0 === EO || EO.videoPartLanded(OO.journalId, {
            partsLanded: OO.index + 1,
            completeUntilUs: OO.completeUntilUs,
            meta: OO.meta
          }, null !== (kO = OO.completeUntilIndex) && void 0 !== kO ? kO : 0)
        }
        this.settled(OO)
      }
      dropped(OO) {
        this.settled(OO), OO.journalId === this.openJournalId && OO.journalId !== this.cutJournalId && (this.cutJournalId = OO.journalId, this.cut())
      }
      listed(OO, yO) {
        if (null !== yO)
          for (const [kO, LO] of this.segments) LO.sequence === OO && (LO.listedParts = Math.max(LO.listedParts, yO), this.maybeDone(kO, LO));
        else {
          const yO = this.storedWhole.get(OO);
          var EO;
          void 0 !== yO && (this.storedWhole.delete(OO), null === (EO = this.journal) || void 0 === EO || EO.videoSettled(yO))
        }
      }
      settled(OO) {
        const yO = this.segments.get(OO.journalId);
        void 0 !== yO && (yO.settledParts++, this.maybeDone(OO.journalId, yO))
      }
      maybeDone(OO, yO) {
        if (null === yO.totalParts || yO.settledParts < yO.totalParts) return;
        const EO = yO.listedParts >= yO.landedParts;
        var kO, LO;
        yO.uploaded || (yO.uploaded = !0, this.uploader.closeSegment("video", yO.sequence), EO || null === (kO = this.journal) || void 0 === kO || kO.videoUploaded(OO));
        EO && (this.segments.delete(OO), null === (LO = this.journal) || void 0 === LO || LO.videoSettled(OO))
      }
    }
    var qy = EO(5619),
      xy = EO(6783),
      Ny = EO(6763);
    const Iy = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (Yy = 64, Xy = vO.k, 9 + Yy * Ty(Xy))
    };
    var Yy, Xy;
    const ay = {
        msPerSecond: zO.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: zO.desktop.captureFrameCostFloorMs
      },
      Cy = {
        count: 1,
        maxBytes: Iy.maxBytes
      };
    class Py {
      constructor(OO, yO) {
        this.deps = OO, this.videoStatus = yO, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new Dy({
          onFirstCanvas: OO => {
            void 0 === OO.noVideo ? this.attachToCanvas(OO) : (0, xy.k)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = OO.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: OO => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== OO.noVideo ? this.videoUnavailable(OO.noVideo) : null !== this.capture && (this.capture.start(OO), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: OO => {
            this.postToWorker({
              type: "resize",
              cssSize: OO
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
      attachToCanvas(OO) {
        const yO = this.deps.videoConfig;
        let EO = null,
          kO = "video";
        if ("recorded_stills" === this.videoStatus ? (EO = () => {
            this.startStills(OO)
          }, kO = "stills") : "no_game" === this.videoStatus && null !== yO && (EO = () => {
            this.startVideo(OO, yO), this.setVideoStatus("not_filmed", null)
          }), null !== EO) try {
          EO()
        } catch (LO) {
          console.warn(`Session replay couldn't start its ${kO}; recording DOM and events without it.`, LO), this.videoUnavailable(`${kO} couldn't start: ${LO instanceof Error?LO.message:String(LO)}`)
        }
      }
      startVideo(OO, yO) {
        var EO, kO, LO;
        const zO = new Hy,
          nO = (0, vO.s)(yO),
          dO = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          BO = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => HO), dO),
          HO = new uy(this.deps.uploader, nO, this.deps.manifest, this.deps.journal, dO, BO);
        this.beginCapture(zO, HO), this.joiner = BO, this.deps.debug.joiner = null !== (EO = null === BO || void 0 === BO ? void 0 : BO.stats) && void 0 !== EO ? EO : null;
        const QO = (0, IO.getOperatingSystem)(),
          hO = (0, NO.c)();
        this.postToWorker({
          type: "init",
          videoConfig: yO,
          partPlan: {
            ...nO,
            partDurationMs: yO.partDurationMs,
            keyframeIntervalMs: yO.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: yO.softwareEncoderPlatforms.includes(QO),
            preferQualityLatency: "ios" === QO
          },
          journalRecordingId: null !== (kO = null === (LO = this.deps.journal) || void 0 === LO ? void 0 : LO.recordingId) && void 0 !== kO ? kO : null
        });
        const VO = function(OO, yO, EO, kO) {
          const LO = kO && OO.streamGrabEngines.includes(EO) ? "stream" : OO.videoFrameGrabPlatforms.includes(yO) ? "videoFrame" : "bitmap";
          return {
            path: LO,
            frameCostFloorMs: Math.max(OO.captureFrameCostFloorMs, "stream" === LO ? 2.5 : 0, "ios" === yO ? 3.5 : 0)
          }
        }(yO, QO, hO, gy.isSupported() && !OO.renderer.endsWith("webgpu"));
        this.capture = new wy(zO, yO.maxFps, {
          msPerSecond: yO.captureBudgetMsPerSecond,
          frameCostFloorMs: VO.frameCostFloorMs
        }, {
          path: VO.path,
          maxMacroblocks: yO.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: OO => {
            this.endVideo(), this.videoStopped("stopped_error", OO)
          },
          pausedChanged: Ny.k
        }), this.capture.start(OO)
      }
      startStills(OO) {
        const yO = new Hy,
          EO = new uy(this.deps.uploader, Cy, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(yO, EO), this.postToWorker({
          type: "stillsInit",
          plan: Iy
        }), this.capture = new wy(yO, 2, ay, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: OO => {
            this.endVideo(), this.videoStopped("stopped_error", OO)
          },
          pausedChanged: Ny.k
        }), this.capture.start(OO)
      }
      beginCapture(OO, yO) {
        OO.onmessage = OO => {
          this.onWorkerMessage(OO.data, yO)
        }, OO.onerror = yO => {
          console.error("Session replay video worker error.", yO.message), this.worker === OO && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${yO.message||"it didn't load"}`))
        }, this.worker = OO, this.uploads = yO, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(OO, yO, EO) {
        return new cy(OO, this.deps.recording.uploadToken, new yy(OO.url), {
          stored: (OO, EO, kO) => {
            yO().joinedStored(OO, EO, kO), this.deps.pageExit.segmentLanded()
          },
          handBack: (OO, EO, kO, LO) => {
            yO().joinedHandedBack(OO, EO, kO, LO)
          },
          cut: EO
        }, {
          wait: Jy,
          nowMs: Date.now,
          maxHeldBytes: Uy[this.deps.platformType]
        })
      }
      onWorkerMessage(OO, yO) {
        var EO, kO, LO, zO;
        switch (OO.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), yO.onWorkerMessage(OO, "videoSegmentOpened" === OO.type ? null === (EO = this.deps.dom()) || void 0 === EO ? void 0 : EO.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(OO, document.hidden);
            break;
          case "stats":
            LO = this.deps.debug, zO = OO.stats, LO.workerStats.push(zO), LO.workerStats.length > 120 && LO.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(OO.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = OO.level, null === (kO = this.capture) || void 0 === kO || kO.setMaxFps(OO.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, pO.c)(),
              level: OO.level,
              maxFps: OO.maxFps,
              reason: OO.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${OO.level} (${OO.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(OO.reason)
        }
      }
      videoUnavailable(OO) {
        var yO, EO;
        null === (yO = this.capture) || void 0 === yO || yO.stop(), this.capture = null, null === (EO = this.worker) || void 0 === EO || EO.terminate(), this.worker = null, this.videoStopped("stopped_error", OO)
      }
      videoStopped(OO, yO) {
        (0, xy.k)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = yO, "stopped_error" === OO && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(OO, yO))
      }
      setVideoStatus(OO, yO) {
        this.videoStatus = OO, (0, xy.k)(OO) || (0, qy.o)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, Ny.l)(OO, yO)
      }
      maybeLogStats(OO) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const yO = Math.round(1e3 * OO.encodedFrames / OO.windowMs);
        console.warn(`Session replay stats: ${yO} fps encoded, ${OO.encodeWidth}x${OO.encodeHeight} ${OO.hardwareAcceleration}`)
      }
      onCellular() {
        (0, xy.k)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var OO;
        null === (OO = this.capture) || void 0 === OO || OO.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const yO = this.worker;
        this.worker = null, setTimeout((() => {
          null === yO || void 0 === yO || yO.terminate()
        }), 15e3)
      }
      postToWorker(OO) {
        var yO;
        null === (yO = this.worker) || void 0 === yO || yO.postMessage(OO)
      }
    }
    const ry = 3 * sO.b / 4,
      Wy = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var Ay = EO(41777);
    const ey = {
        count: 1,
        maxBytes: vO.k
      },
      Sy = "image/jpeg";
    class My {
      constructor(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sO.f;
        this.uploader = OO, this.manifest = yO, this.relay = EO, this.keepalive = kO, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(OO, yO) {
        let {
          bytes: EO,
          small: kO,
          atMs: LO
        } = OO;
        const zO = EO.byteLength <= ey.maxBytes ? EO : kO;
        null !== zO && (this.latest = {
          bytes: zO,
          small: kO,
          atMs: LO
        }, yO && this.upload())
      }
      upload() {
        var OO, yO;
        const EO = this.latest;
        if (this.stopped || null === EO || EO.atMs <= (null !== (OO = null === (yO = this.queued) || void 0 === yO ? void 0 : yO.atMs) && void 0 !== OO ? OO : -1 / 0)) return;
        const kO = this.takeSequence();
        this.queued = {
          atMs: EO.atMs,
          sequence: kO
        }, this.uploader.enqueue({
          kind: "still",
          contentType: Sy,
          bytes: EO.bytes,
          meta: {
            type: "still",
            atMs: EO.atMs,
            sequence: kO
          },
          part: {
            sequence: kO,
            index: 0,
            slots: ey
          }
        })
      }
      landed(OO) {
        this.manifest.setStill(OO.atMs, OO.sequence), this.uploader.closeSegment("still", OO.sequence)
      }
      dropped(OO) {
        this.uploader.closeSegment("still", OO.sequence)
      }
      beacon() {
        var OO, yO, EO, kO;
        const LO = this.latest;
        if (this.stopped || null === LO || LO.atMs <= (null !== (OO = null === (yO = this.manifest.contents.still) || void 0 === yO ? void 0 : yO.atMs) && void 0 !== OO ? OO : -1 / 0)) return;
        const zO = (null === (EO = this.queued) || void 0 === EO ? void 0 : EO.atMs) === LO.atMs ? this.queued : null;
        if (null !== zO && this.keepalive.isInFlight(Sy)) return void this.manifest.setStill(LO.atMs, zO.sequence);
        const nO = null !== (kO = null === zO || void 0 === zO ? void 0 : zO.sequence) && void 0 !== kO ? kO : this.nextSequence,
          dO = this.uploader.peekTarget("still", nO, 0);
        if (void 0 !== dO)
          for (const BO of [LO.bytes, LO.small])
            if (null !== BO && this.sendBeacon(dO, BO)) return null === zO && this.takeSequence(), void this.manifest.setStill(LO.atMs, nO)
      }
      sendBeacon(OO, yO) {
        var EO, kO;
        const LO = null !== (EO = null === (kO = this.relay) || void 0 === kO ? void 0 : kO.beacon({
          method: "POST",
          url: OO.url,
          fields: OO.fields
        }, yO, Sy, this.keepalive)) && void 0 !== EO ? EO : null;
        if (null !== LO) return LO;
        const {
          form: zO,
          byteLength: nO
        } = (0, Ay.g)(OO, yO, Sy);
        return this.keepalive.sendUploadBeacon(OO.url, zO, nO)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const OO = this.nextSequence++;
        return this.prefetchNext(), OO
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, Sy, ey)
      }
    }
    var OE = EO(6774),
      yE = EO(41781),
      EE = EO(41790),
      kE = EO(41809),
      LE = EO(9013),
      zE = EO(9021);

    function nE(OO) {
      return 50 * Math.floor(OO / 50)
    }
    class dE {
      constructor() {
        this.writer = new LE.d((0, pO.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(OO, yO, EO) {
        null !== OO && (this.setActionBits(OO.getActionBits(), (0, pO.c)()), this.setPointerLocked(OO.isPointerLocked(), (0, pO.c)()), this.unsubscribers.push(OO.onKey(((OO, yO, kO, LO, zO, nO) => {
          const dO = (0, zE.f)(OO);
          zO || !EO ? this.writer.writeKey(nE(nO), dO, yO, kO, LO) : 0 !== dO && null === (0, zE.h)(OO) && this.writer.writeKey(nE(nO), 0, yO, kO, LO)
        })), OO.onActions(((OO, yO) => {
          this.setActionBits(OO, yO)
        })), OO.onPointerLock(((OO, yO) => {
          this.setPointerLocked(OO, yO)
        })))), this.unsubscribers.push((0, by.M)((() => {
          const OO = (0, by.i)();
          this.writer.writeFrame((0, pO.c)() - OO, OO), this.framesSinceFpsSample++, yO()
        })))
      }
      writeState(OO, yO) {
        this.writer.writeState((0, pO.c)(), {
          backingWidth: OO.canvas.width,
          backingHeight: OO.canvas.height,
          cssWidth: OO.cssWidth,
          cssHeight: OO.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: OO.renderer,
          pingMs: OO.pingMs,
          hidden: yO,
          qualityLevel: OO.qualityLevel
        })
      }
      writeEvent(OO) {
        this.writer.writeEvent((0, pO.c)(), OO)
      }
      sampleFps() {
        const OO = performance.now(),
          yO = OO - this.lastFpsSampleMs,
          EO = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = OO, this.framesSinceFpsSample = 0, 0 === EO || yO <= 0 ? null : 1e3 * EO / yO
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const OO = this.writer.chunkStartMs,
          yO = (0, pO.c)(),
          EO = this.writer.takeChunk(yO);
        return 0 !== this.actionBits && this.writer.writeActions(yO, this.actionBits), this.pointerLocked && this.writer.writeEvent(yO, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: EO,
          startMs: OO,
          endMs: yO
        }
      }
      stop() {
        for (const OO of this.unsubscribers) OO();
        this.unsubscribers = []
      }
      setPointerLocked(OO, yO) {
        OO !== this.pointerLocked && (this.pointerLocked = OO, this.writer.writeEvent(yO, OO ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(OO, yO) {
        OO !== this.actionBits && (this.actionBits = OO, this.writer.writeActions(nE(yO), OO))
      }
    }
    var BE = EO(41814);
    class HE {
      constructor(OO, yO) {
        var EO;
        this.recording = OO, this.telemetry = new dE, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const kO = yO.dryRun ? null : null !== (EO = OO.partJoiner) && void 0 !== EO ? EO : null,
          LO = null === kO ? null : (0, SO.g)(Ey(kO)),
          nO = yO.dryRun ? new Ay.c : new Ay.e((0, jO.d)().segmentUploadUrl, {
            relay: LO
          }),
          dO = yO.dryRun ? function(OO) {
            var yO, EO, kO, LO;
            const nO = zO[OO],
              dO = PO("replayLowMemoryFps");
            return {
              ...nO,
              maxFps: null !== (yO = PO("replayMaxFps")) && void 0 !== yO ? yO : nO.maxFps,
              maxMacroblocks: null !== (EO = PO("replayMaxMacroblocks")) && void 0 !== EO ? EO : nO.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (kO = PO("replayCaptureBudgetMs")) && void 0 !== kO ? kO : nO.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (LO = PO("replayCaptureCostFloorMs")) && void 0 !== LO ? LO : nO.captureFrameCostFloorMs,
              softwareEncoderPlatforms: rO("replayEncoder", "software", "hardware", nO.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: rO("replayGrab", "videoFrame", "bitmap", nO.videoFrameGrabPlatforms),
              streamGrabEngines: WO(nO.streamGrabEngines),
              lowMemoryVideo: null === dO ? nO.lowMemoryVideo : {
                ...nO.lowMemoryVideo,
                maxFps: dO
              }
            }
          }(yO.platformType) : OO.videoConfig && (HO = OO.videoConfig, QO = yO.platformType, {
            ...zO[QO],
            ...HO
          });
        var HO, QO;
        const hO = (0, xy.c)(dO);
        this.videoConfig = dO && (0, xy.h)(dO), (0, qy.o)((0, xy.k)(hO) ? "video" : "dom_only", OO), this.manifest = new uO(OO.recordingId, OO.uploadToken, !yO.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: OO.expiresAtMs - 6e4,
          onSend: OO => {
            var yO;
            null === (yO = this.journal) || void 0 === yO || yO.manifestSent(OO)
          },
          onListed: OO => {
            let {
              list: yO,
              value: EO
            } = OO;
            var kO, LO;
            if ("videoSegments" === yO) null === (kO = this.video.uploads) || void 0 === kO || kO.listed(EO.sequence, null !== (LO = EO.parts) && void 0 !== LO ? LO : null);
            else if ("telemetrySegments" === yO) {
              var zO;
              null === (zO = this.journal) || void 0 === zO || zO.telemetrySettled(EO.sequence)
            } else {
              var nO;
              null === (nO = this.journal) || void 0 === nO || nO.domSettled(EO.sequence)
            }
          }
        }), !yO.dryRun && kE.d.supported && (this.journal = new zy(new kE.d, OO, this.manifest.contents, (0, jO.d)())), this.debug = function() {
          const OO = {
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
          return window.sessionReplayDebug = OO, OO
        }(), this.uploader = new ly(nO, OO.uploadToken, {
          ...vy,
          maxBacklogBytes: Wy[yO.platformType],
          wait: Jy
        }, {
          onUploaded: (OO, yO) => {
            var EO;
            this.debug.uploadedBytesByKind[OO.kind] = (null !== (EO = this.debug.uploadedBytesByKind[OO.kind]) && void 0 !== EO ? EO : 0) + OO.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(OO.meta, yO, OO.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (OO, yO, EO) => {
            var kO;
            if (console.warn(`Session replay dropped a ${OO.kind} segment: ${yO}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === OO.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (kO = this.video.uploads) || void 0 === kO || kO.dropped(OO.meta);
            else if ("still" === OO.meta.type) this.stills.dropped(OO.meta);
            else if ("telemetry" === OO.meta.type && null !== EO) {
              var LO;
              null === (LO = this.journal) || void 0 === LO || LO.telemetrySettled(EO)
            } else if ("dom" === OO.meta.type && null !== EO) {
              var zO;
              null === (zO = this.journal) || void 0 === zO || zO.domSettled(EO)
            }
          },
          onStopped: OO => {
            this.stop(`uploads refused: ${OO}`)
          }
        }), this.stills = new My(this.uploader, this.manifest, LO), this.pageExit = new ny({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var OO, yO;
            null === (OO = this.dom) || void 0 === OO || OO.cut(), null === (yO = this.dom) || void 0 === yO || yO.cutAfterNextBatch()
          },
          postToWorker: OO => {
            this.video.postToWorker(OO)
          },
          writeEvent: OO => {
            this.telemetry.writeEvent(OO)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var OO;
            null === (OO = this.video.joiner) || void 0 === OO || OO.releaseAll()
          }
        }), this.video = new Py({
          recording: OO,
          videoConfig: this.videoConfig,
          joinerAccess: kO,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: yO.dryRun ? {
            logStats: !0 === XO.i.getItem("replayLogStats")
          } : CO,
          platformType: yO.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, hO);
        const VO = yO.dryRun ? function() {
          var OO;
          const yO = null !== (OO = (0, aO.g)() ? YO.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== OO ? OO : XO.i.getItem("replayPostHogHost");
          return "string" === typeof yO && yO.length > 0 ? {
            apiHost: yO,
            projectApiKey: "dry-run"
          } : null
        }() : OO.posthog;
        if (this.ownFpsMonitor = null === VO ? new BE.d({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, BO.l.subscribe("sessionReplayLowFps", (OO => {
            let {
              low: yO
            } = OO;
            this.isStopped || this.onLowFps(yO)
          })), BO.l.subscribe("sessionReplayStayProgress", (OO => {
            !this.isStopped && this.manifest.updateCurrentStay(OO) && this.manifest.sendSoon()
          })), BO.l.subscribe("sessionReplayGameQuit", (OO => {
            let {
              reasons: yO,
              gameName: EO
            } = OO;
            yO.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(EO) && this.pageExit.sendManifest()
          })), null !== yO.currentGame && (this.listStay(yO.currentGame), BO.l.Bh("sessionReplayStayOpened", yO.currentGame.gameNameWithVariation)), this.start(OO.expiresAtMs), this.dom = null, null !== VO) {
          const EO = new GO(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: OO => this.isStopped || this.pageExit.isHiding || document.hidden && !OO
          }, this.journal, new ZO.d, yO.dryRun ? null : new xO(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = EO, (0, Ny.c)({
            recording: OO,
            posthog: VO,
            videoStatus: this.video.videoStatus,
            dryRun: yO.dryRun,
            timelineJournal: this.journal,
            onDomBatch: OO => {
              EO.add(OO)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var OO, yO;
        return null !== (OO = null === (yO = this.videoConfig) || void 0 === yO ? void 0 : yO.manifestIntervalMs) && void 0 !== OO ? OO : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(OO) {
        const {
          lobbyName: yO,
          ...EO
        } = OO;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === yO ? EO : {
          ...EO,
          lobbyName: yO
        })
      }
      gameJoined(OO) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(OO), BO.l.Bh("sessionReplayStayOpened", OO.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(OO, yO) {
        this.isStopped || (this.manifest.addCreatorGrant(OO, yO), this.manifest.send())
      }
      onLowFps(OO) {
        this.lowFpsOpen = OO, OO && this.manifest.flagCurrentGame("lowFps")
      }
      start(OO) {
        const yO = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var OO;
          this.flushTelemetry(), null === (OO = this.dom) || void 0 === OO || OO.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, OO - Date.now() - 6e4))), this.pageExit.listen(yO), this.telemetry.attach((0, EE.c)(), (() => {
          var OO;
          null === (OO = this.video.capture) || void 0 === OO || OO.onAfterRender()
        }), (0, nO.x)(this.recording));
        for (const EO of ["error", "unhandledrejection"]) window.addEventListener(EO, (OO => {
          (0, yE.b)(OO) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: yO
        });
        (0, xy.f)((() => {
          this.video.onCellular()
        }), yO), null !== this.journal && (0, OE.d)(yO)
      }
      stop(OO) {
        var yO, EO;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${OO}`), this.debug.stoppedReason = OO, this.lifetime.abort();
          for (const OO of this.timers) clearTimeout(OO);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, Ny.n)(), this.telemetry.stop(), this.flushTelemetry(), null === (yO = this.dom) || void 0 === yO || yO.cut(), null === (EO = this.dom) || void 0 === EO || EO.close(), this.video.endVideo(), this.manifest.send(), (0, qy.o)("events_only", this.recording)
        }
      }
      onStateTick() {
        var OO, yO;
        const EO = this.video.canvasWatch.check();
        if (null === EO) return;
        const {
          cssSize: kO
        } = this.video.canvasWatch, LO = (0, dO.g)();
        this.telemetry.writeState({
          canvas: null !== (OO = EO.backing) && void 0 !== OO ? OO : EO.canvas,
          cssWidth: kO.width,
          cssHeight: kO.height,
          renderer: EO.renderer,
          pingMs: LO,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= ry && this.flushTelemetry();
        const zO = this.telemetry.sampleFps(),
          nO = document.hidden ? null : zO;
        if (null === (yO = this.ownFpsMonitor) || void 0 === yO || yO.addSample(nO, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: nO,
            pingMs: LO
          }), null !== this.video.capture) {
          const {
            averageMs: OO,
            fps: yO,
            grabPath: EO
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: OO,
            budgetFps: yO,
            grabPath: EO
          }
        }
      }
      onSegmentUploaded(OO, yO, EO) {
        var kO;
        if ("video" === OO.type) null === (kO = this.video.uploads) || void 0 === kO || kO.landed(OO, yO);
        else if ("still" === OO.type) this.stills.landed(OO);
        else if ("dom" === OO.type) {
          var LO;
          null === (LO = this.journal) || void 0 === LO || LO.domLanded(yO, OO.chunk), this.manifest.addDomSegment({
            sequence: yO,
            ...OO.chunk
          })
        } else {
          var zO;
          null === (zO = this.journal) || void 0 === zO || zO.telemetryLanded(yO, EO, OO.startMs, OO.endMs), this.manifest.addTelemetrySegment(yO, OO.startMs, OO.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: OO,
          startMs: yO,
          endMs: EO
        } = this.telemetry.takeChunk(), kO = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: OO,
          meta: {
            type: "telemetry",
            startMs: yO,
            endMs: EO
          }
        });
        var LO;
        null !== kO && (null === (LO = this.journal) || void 0 === LO || LO.telemetryQueued(kO, OO, yO, EO));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  37710: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO,
      f: () => LO,
      h: () => dO,
      i: () => zO,
      j: () => nO
    });
    const kO = 4194304,
      LO = 16777216,
      zO = 25,
      nO = 4096,
      dO = 8192
  },
  37704: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      f: () => BO,
      j: () => LO,
      m: () => dO,
      q: () => nO,
      t: () => QO,
      v: () => HO,
      z: () => hO
    });
    var kO = EO(37710);
    const LO = "/v1/part",
      zO = "/v1/finish",
      nO = "/v1/release",
      dO = "/v1/relay",
      BO = kO.c,
      HO = 6e4,
      QO = 15e3;

    function hO(OO) {
      return Math.ceil(OO / 16384 * 1e3)
    }
  },
  9013: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => vO,
      f: () => JO
    });
    var kO = EO(9021);
    const LO = 827609666,
      zO = 2,
      nO = 1,
      dO = 13,
      BO = 1,
      HO = 2,
      QO = 3,
      hO = 4,
      VO = 5,
      tO = 7,
      gO = 19,
      wO = 6,
      bO = 7,
      DO = 7,
      UO = 1,
      RO = 2,
      KO = 4,
      cO = 65535,
      FO = 10,
      fO = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      GO = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function ZO(OO) {
      return Math.max(0, Math.min(cO, Math.round(OO)))
    }
    class vO {
      constructor(OO) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(OO)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - dO
      }
      writeFrame(OO, yO) {
        this.reserve(tO);
        const EO = this.view,
          kO = this.length;
        EO.setUint8(kO, BO), EO.setUint32(kO + 1, this.timeUnits(OO), !0), EO.setUint16(kO + 5, ZO(100 * yO), !0), this.length += tO
      }
      writeState(OO, yO) {
        this.reserve(gO);
        const EO = this.view,
          kO = this.length;
        EO.setUint8(kO, HO), EO.setUint32(kO + 1, this.timeUnits(OO), !0), EO.setUint16(kO + 5, ZO(yO.backingWidth), !0), EO.setUint16(kO + 7, ZO(yO.backingHeight), !0), EO.setUint16(kO + 9, ZO(yO.cssWidth), !0), EO.setUint16(kO + 11, ZO(yO.cssHeight), !0), EO.setUint16(kO + 13, ZO(100 * yO.devicePixelRatio), !0), EO.setUint8(kO + 15, fO.indexOf(yO.renderer)), EO.setUint16(kO + 16, null === yO.pingMs ? cO : ZO(Math.min(yO.pingMs, cO - 1)), !0), EO.setUint8(kO + 18, (yO.hidden ? 1 : 0) | (7 & yO.qualityLevel) << 1), this.length += gO
      }
      writeEvent(OO, yO) {
        this.reserve(wO);
        const EO = this.length;
        this.view.setUint8(EO, QO), this.view.setUint32(EO + 1, this.timeUnits(OO), !0), this.view.setUint8(EO + 5, GO.indexOf(yO)), this.length += wO
      }
      writeActions(OO, yO) {
        this.reserve(bO);
        const EO = this.length;
        this.view.setUint8(EO, hO), this.view.setUint32(EO + 1, this.timeUnits(OO), !0), this.view.setUint16(EO + 5, yO, !0), this.length += bO
      }
      writeKey(OO, yO, EO, kO, LO) {
        this.reserve(DO);
        const zO = this.length;
        this.view.setUint8(zO, VO), this.view.setUint32(zO + 1, this.timeUnits(OO), !0), this.view.setUint8(zO + 5, yO), this.view.setUint8(zO + 6, (EO ? UO : 0) | (kO ? RO : 0) | (LO ? KO : 0)), this.length += DO
      }
      takeChunk(OO) {
        const yO = this.buffer.slice(0, this.length);
        return this.startChunk(OO), yO
      }
      startChunk(OO) {
        this.baseEpochMs = OO, this.view.setUint32(0, LO, !0), this.view.setUint8(4, zO), this.view.setFloat64(5, OO, !0), this.length = dO
      }
      timeUnits(OO) {
        return Math.max(0, Math.round((OO - this.baseEpochMs) * FO))
      }
      reserve(OO) {
        if (this.length + OO <= this.buffer.byteLength) return;
        const yO = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(yO).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = yO, this.view = new DataView(yO)
      }
    }

    function JO(OO) {
      const yO = new DataView(OO),
        EO = OO.byteLength < dO ? 0 : yO.getUint8(4);
      if (EO < nO || EO > zO || yO.getUint32(0, !0) !== LO) throw new Error(`Not a version ${nO}-${zO} replay telemetry chunk`);
      const ZO = yO.getFloat64(5, !0),
        vO = {
          baseEpochMs: ZO,
          inputRecorded: EO >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        JO = OO => ZO + yO.getUint32(OO, !0) / FO;
      let pO = dO;
      for (; pO < OO.byteLength;) {
        const OO = yO.getUint8(pO);
        if (OO === BO) vO.frames.push({
          atMs: JO(pO + 1),
          cpuFrameMs: yO.getUint16(pO + 5, !0) / 100
        }), pO += tO;
        else if (OO === HO) {
          var mO;
          const OO = yO.getUint16(pO + 16, !0),
            EO = yO.getUint8(pO + 18);
          vO.states.push({
            atMs: JO(pO + 1),
            backingWidth: yO.getUint16(pO + 5, !0),
            backingHeight: yO.getUint16(pO + 7, !0),
            cssWidth: yO.getUint16(pO + 9, !0),
            cssHeight: yO.getUint16(pO + 11, !0),
            devicePixelRatio: yO.getUint16(pO + 13, !0) / 100,
            renderer: null !== (mO = fO[yO.getUint8(pO + 15)]) && void 0 !== mO ? mO : "unknown",
            pingMs: OO === cO ? null : OO,
            hidden: 1 === (1 & EO),
            qualityLevel: EO >> 1 & 7
          }), pO += gO
        } else if (OO === QO) {
          var jO;
          vO.events.push({
            atMs: JO(pO + 1),
            event: null !== (jO = GO[yO.getUint8(pO + 5)]) && void 0 !== jO ? jO : "none"
          }), pO += wO
        } else if (OO === hO && vO.inputRecorded) vO.actions.push({
          atMs: JO(pO + 1),
          bits: yO.getUint16(pO + 5, !0)
        }), pO += bO;
        else {
          if (OO !== VO || !vO.inputRecorded) throw new Error(`Unknown replay telemetry record type ${OO} at byte ${pO}`);
          {
            var sO;
            const OO = yO.getUint8(pO + 6);
            vO.keys.push({
              atMs: JO(pO + 1),
              code: null !== (sO = kO.c[yO.getUint8(pO + 5)]) && void 0 !== sO ? sO : kO.c[0],
              down: 0 !== (OO & UO),
              bound: 0 !== (OO & RO),
              inPlay: 0 !== (OO & KO)
            }), pO += DO
          }
        }
      }
      return vO
    }
  },
  40432: OO => {
    OO.exports = function(OO, yO, EO, kO) {
      var LO = self || window;
      try {
        try {
          var zO;
          try {
            zO = new LO.Blob([OO])
          } catch (HO) {
            (zO = new(LO.BlobBuilder || LO.WebKitBlobBuilder || LO.MozBlobBuilder || LO.MSBlobBuilder)).append(OO), zO = zO.getBlob()
          }
          var nO = LO.URL || LO.webkitURL,
            dO = nO.createObjectURL(zO),
            BO = new LO[yO](dO, EO);
          return nO.revokeObjectURL(dO), BO
        } catch (HO) {
          return new LO[yO]("data:application/javascript,".concat(encodeURIComponent(OO)), EO)
        }
      } catch (HO) {
        if (!kO) throw Error("Inline worker is not supported");
        return new LO[yO](kO, EO)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);