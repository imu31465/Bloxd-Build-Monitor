export const id = 67;
export const ids = [67];
export const modules = {
  42247: (FF, jF, pF) => {
    function HF() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function oF(FF) {
      return FF instanceof Uint8Array && (!HF() || !Buffer.isBuffer(FF))
    }

    function vF(FF) {
      return FF instanceof ArrayBuffer
    }

    function WF(FF) {
      return !!HF() && Buffer.isBuffer(FF)
    }
    var tF = pF(42251).b,
      KF = pF(42257).d,
      zF = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    jF.d = function(FF) {
      if (!oF(FF) && !vF(FF) && !WF(FF)) throw new TypeError(zF);
      var jF = !1,
        pF = !1;
      oF(FF) ? jF = !0 : vF(FF) && (pF = !0, FF = new Uint8Array(FF));
      var HF, tF, CF, qF = new KF(FF),
        gF = qF.maxCompressedLength();
      if (jF ? (HF = new Uint8Array(gF), CF = qF.compressToBuffer(HF)) : pF ? (HF = new ArrayBuffer(gF), tF = new Uint8Array(HF), CF = qF.compressToBuffer(tF)) : (HF = Buffer.alloc(gF), CF = qF.compressToBuffer(HF)), !HF.slice) {
        var iF = new Uint8Array(Array.prototype.slice.call(HF, 0, CF));
        if (jF) return iF;
        if (pF) return iF.buffer;
        throw new Error("Not implemented")
      }
      return HF.slice(0, CF)
    }
  },
  42257: (FF, jF) => {
    var pF = new Array(15);

    function HF(FF, jF) {
      return 506832829 * FF >>> jF
    }

    function oF(FF, jF) {
      return FF[jF] + (FF[jF + 1] << 8) + (FF[jF + 2] << 16) + (FF[jF + 3] << 24)
    }

    function vF(FF, jF, pF) {
      return FF[jF] === FF[pF] && FF[jF + 1] === FF[pF + 1] && FF[jF + 2] === FF[pF + 2] && FF[jF + 3] === FF[pF + 3]
    }

    function WF(FF, jF, pF, HF, oF) {
      return pF <= 60 ? (HF[oF] = pF - 1 << 2, oF += 1) : pF < 256 ? (HF[oF] = 240, HF[oF + 1] = pF - 1, oF += 2) : (HF[oF] = 244, HF[oF + 1] = pF - 1 & 255, HF[oF + 2] = pF - 1 >>> 8, oF += 3),
        function(FF, jF, pF, HF, oF) {
          var vF;
          for (vF = 0; vF < oF; vF++) pF[HF + vF] = FF[jF + vF]
        }(FF, jF, HF, oF, pF), oF + pF
    }

    function tF(FF, jF, pF, HF) {
      return HF < 12 && pF < 2048 ? (FF[jF] = 1 + (HF - 4 << 2) + (pF >>> 8 << 5), FF[jF + 1] = 255 & pF, jF + 2) : (FF[jF] = 2 + (HF - 1 << 2), FF[jF + 1] = 255 & pF, FF[jF + 2] = pF >>> 8, jF + 3)
    }

    function KF(FF, jF, pF, HF) {
      for (; HF >= 68;) jF = tF(FF, jF, pF, 64), HF -= 64;
      return HF > 64 && (jF = tF(FF, jF, pF, 60), HF -= 60), tF(FF, jF, pF, HF)
    }

    function zF(FF, jF, tF, zF, CF) {
      for (var qF = 1; 1 << qF <= tF && qF <= 14;) qF += 1;
      var gF = 32 - (qF -= 1);
      "undefined" === typeof pF[qF] && (pF[qF] = new Uint16Array(1 << qF));
      var iF, lF = pF[qF];
      for (iF = 0; iF < lF.length; iF++) lF[iF] = 0;
      var sF, ZF, yF, JF, RF, DF, hF, bF, OF, YF, XF = jF + tF,
        QF = jF,
        mF = jF,
        IF = !0;
      if (tF >= 15)
        for (sF = XF - 15, yF = HF(oF(FF, jF += 1), gF); IF;) {
          DF = 32, JF = jF;
          do {
            if (ZF = yF, hF = DF >>> 5, DF += 1, JF = (jF = JF) + hF, jF > sF) {
              IF = !1;
              break
            }
            yF = HF(oF(FF, JF), gF), RF = QF + lF[ZF], lF[ZF] = jF - QF
          } while (!vF(FF, jF, RF));
          if (!IF) break;
          CF = WF(FF, mF, jF - mF, zF, CF);
          do {
            for (bF = jF, OF = 4; jF + OF < XF && FF[jF + OF] === FF[RF + OF];) OF += 1;
            if (jF += OF, CF = KF(zF, CF, bF - RF, OF), mF = jF, jF >= sF) {
              IF = !1;
              break
            }
            lF[HF(oF(FF, jF - 1), gF)] = jF - 1 - QF, RF = QF + lF[YF = HF(oF(FF, jF), gF)], lF[YF] = jF - QF
          } while (vF(FF, jF, RF));
          if (!IF) break;
          yF = HF(oF(FF, jF += 1), gF)
        }
      return mF < XF && (CF = WF(FF, mF, XF - mF, zF, CF)), CF
    }

    function CF(FF) {
      this.array = FF
    }
    CF.prototype.maxCompressedLength = function() {
      var FF = this.array.length;
      return 32 + FF + Math.floor(FF / 6)
    }, CF.prototype.compressToBuffer = function(FF) {
      var jF, pF = this.array,
        HF = pF.length,
        oF = 0,
        vF = 0;
      for (vF = function(FF, jF, pF) {
          do {
            jF[pF] = 127 & FF, (FF >>>= 7) > 0 && (jF[pF] += 128), pF += 1
          } while (FF > 0);
          return pF
        }(HF, FF, vF); oF < HF;) vF = zF(pF, oF, jF = Math.min(HF - oF, 65536), FF, vF), oF += jF;
      return vF
    }, jF.d = CF
  },
  42251: (FF, jF) => {
    var pF = [0, 255, 65535, 16777215, 4294967295];

    function HF(FF, jF, pF, HF, oF) {
      var vF;
      for (vF = 0; vF < oF; vF++) pF[HF + vF] = FF[jF + vF]
    }

    function oF(FF, jF, pF, HF) {
      var oF;
      for (oF = 0; oF < HF; oF++) FF[jF + oF] = FF[jF - pF + oF]
    }

    function vF(FF) {
      this.array = FF, this.pos = 0
    }
    vF.prototype.readUncompressedLength = function() {
      for (var FF, jF, pF = 0, HF = 0; HF < 32 && this.pos < this.array.length;) {
        if (FF = this.array[this.pos], this.pos += 1, (jF = 127 & FF) << HF >>> HF !== jF) return -1;
        if (pF |= jF << HF, FF < 128) return pF;
        HF += 7
      }
      return -1
    }, vF.prototype.uncompressToBuffer = function(FF) {
      for (var jF, vF, WF, tF, KF = this.array, zF = KF.length, CF = this.pos, qF = 0; CF < KF.length;)
        if (jF = KF[CF], CF += 1, 0 === (3 & jF)) {
          if ((vF = 1 + (jF >>> 2)) > 60) {
            if (CF + 3 >= zF) return !1;
            WF = vF - 60, vF = 1 + ((vF = KF[CF] + (KF[CF + 1] << 8) + (KF[CF + 2] << 16) + (KF[CF + 3] << 24)) & pF[WF]), CF += WF
          }
          if (CF + vF > zF) return !1;
          HF(KF, CF, FF, qF, vF), CF += vF, qF += vF
        } else {
          switch (3 & jF) {
            case 1:
              vF = 4 + (jF >>> 2 & 7), tF = KF[CF] + (jF >>> 5 << 8), CF += 1;
              break;
            case 2:
              if (CF + 1 >= zF) return !1;
              vF = 1 + (jF >>> 2), tF = KF[CF] + (KF[CF + 1] << 8), CF += 2;
              break;
            case 3:
              if (CF + 3 >= zF) return !1;
              vF = 1 + (jF >>> 2), tF = KF[CF] + (KF[CF + 1] << 8) + (KF[CF + 2] << 16) + (KF[CF + 3] << 24), CF += 4
          }
          if (0 === tF || tF > qF) return !1;
          oF(FF, qF, tF, vF), qF += vF
        } return !0
    }, jF.b = vF
  },
  42236: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      SessionReplayRecorder: () => Hp
    });
    const HF = {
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
      oF = {
        ...HF,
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
      vF = {
        desktop: HF,
        mobile: oF,
        tablet: oF
      };
    var WF = pF(4060),
      tF = pF(23),
      KF = pF(36026),
      zF = pF(4985);
    const CF = [2, 4, 9, 3],
      qF = zF.h,
      gF = [qF.MouseInteraction, qF.MouseMove, qF.TouchMove],
      iF = [qF.MouseMove, qF.MouseInteraction, qF.Scroll, qF.ViewportResize, qF.Input, qF.TouchMove, qF.MediaInteraction, qF.Drag],
      lF = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function sF(FF) {
      if ("object" !== typeof FF || null === FF || Array.isArray(FF)) return !1;
      const jF = FF.timestamp;
      return "number" === typeof jF && jF > 0 && jF <= 864e13
    }

    function ZF(FF) {
      var jF;
      return FF.type === zF.d.IncrementalSnapshot ? null === (jF = FF.data) || void 0 === jF ? void 0 : jF.source : void 0
    }
    class yF {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(FF) {
        this.eventCount++;
        const jF = ZF(FF);
        this.timestamps.push(FF.timestamp), this.active.push(function(FF) {
          var jF;
          return iF.includes(ZF(FF)) || FF.type === zF.d.Custom && (null === (jF = FF.data) || void 0 === jF ? void 0 : jF.tag) === zF.r.active
        }(FF));
        const pF = function(FF) {
          var jF;
          const pF = FF.data;
          if (FF.type === zF.d.Custom && "$json_ld" === (null === pF || void 0 === pF ? void 0 : pF.tag)) return;
          const HF = "string" === typeof(null === pF || void 0 === pF ? void 0 : pF.href) ? pF.href.trim() : void 0,
            oF = "string" === typeof(null === pF || void 0 === pF || null === (jF = pF.payload) || void 0 === jF ? void 0 : jF.href) ? pF.payload.href.trim() : void 0;
          return HF || oF || void 0
        }(FF);
        pF && this.addUrl(pF), jF === qF.MouseInteraction && CF.includes(FF.data.type) && this.clickCount++, jF === qF.Input && this.keypressCount++, gF.includes(jF) && this.mouseActivityCount++;
        const HF = FF.data;
        if (FF.type === zF.d.Plugin && "rrweb/console@1" === (null === HF || void 0 === HF ? void 0 : HF.plugin)) {
          var oF;
          const FF = lF.get(null === (oF = HF.payload) || void 0 === oF ? void 0 : oF.level);
          "warn" === FF ? this.consoleWarnCount++ : "error" === FF ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(FF) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: FF,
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
      addUrl(FF) {
        const jF = FF.slice(0, KF.k);
        this.firstUrl ??= jF, this.urls.size < KF.j && !this.urls.has(jF) && this.urlsLength + jF.length <= KF.g && (this.urls.add(jF), this.urlsLength += jF.length)
      }
      activeMs() {
        var FF;
        const jF = this.timestamps.map(((FF, jF) => jF)).sort(((FF, jF) => this.timestamps[FF] - this.timestamps[jF]));
        let pF = 0,
          HF = null,
          oF = 0;
        for (const WF of jF) {
          const FF = this.timestamps[WF],
            jF = this.active[WF],
            tF = !HF || jF && !HF.isActive || HF.isActive && oF + 5e3 < FF;
          var vF;
          if (oF = jF ? FF : oF, tF) null !== (vF = HF) && void 0 !== vF && vF.isActive && (pF += Math.max(1, HF.end - HF.start)), HF = {
            start: FF,
            end: FF,
            isActive: jF
          };
          else HF.end = FF
        }
        return null !== (FF = HF) && void 0 !== FF && FF.isActive && (pF += Math.max(1, HF.end - HF.start)), Math.floor(pF)
      }
    }
    const JF = KF.f / 3;
    class RF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = FF, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new yF, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get hq() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(FF) {
        const jF = FF.events.filter(sF),
          pF = jF.map((jF => JSON.stringify([FF.windowId, jF]) + "\n"));
        if (0 === pF.length) return [];
        const HF = [],
          oF = pF.reduce(((FF, jF) => FF + jF.length), 0);
        !this.hq && this.chars + oF > this.chunkChars && HF.push(this.finish());
        let vF = !1;
        return jF.forEach(((FF, jF) => {
          const oF = pF[jF];
          !this.hq && this.chars + oF.length > this.chunkChars && (HF.push(this.finish()), vF = !1), vF || (this.counter.addMessage(), vF = !0), this.counter.addEvent(FF), this.lines.push(oF), this.chars += oF.length, this.startMs = Math.min(this.startMs, FF.timestamp), this.endMs = Math.max(this.endMs, FF.timestamp), this.holdsSnapshot ||= FF.type === zF.d.FullSnapshot || FF.type === zF.d.Meta
        })), HF.filter((FF => null !== FF))
      }
      finish() {
        if (this.hq) return null;
        const {
          startMs: FF,
          endMs: jF,
          counter: pF,
          holdsSnapshot: HF,
          chunkIndex: oF,
          tailedChars: vF
        } = this, WF = {
          text: this.lines.join(""),
          startMs: FF,
          endMs: jF,
          counter: pF,
          holdsSnapshot: HF,
          chunkIndex: oF,
          tailedChars: vF
        };
        return this.reset(), WF
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > JF) return null;
        const FF = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, FF
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new yF, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function DF(FF) {
      let {
        text: jF
      } = FF;
      return jF.length <= JF
    }

    function hF(FF) {
      const {
        text: jF,
        startMs: pF,
        endMs: HF,
        counter: oF,
        chunkIndex: vF,
        tailedChars: WF
      } = FF;
      return WF !== jF.length && DF(FF) ? {
        chunkIndex: vF,
        fromChar: WF,
        text: jF.slice(WF),
        startMs: pF,
        endMs: HF,
        summary: oF.finish(0)
      } : null
    }

    function bF(FF, jF) {
      let {
        startMs: pF,
        endMs: HF,
        counter: oF,
        holdsSnapshot: vF
      } = FF, {
        bytes: WF,
        inflatedBytes: tF
      } = jF;
      return WF.byteLength > KF.d || tF > KF.f ? (console.warn(`Session replay: dropped a ${tF}-byte page recording chunk, over the size limits`), null) : {
        bytes: WF,
        startMs: pF,
        endMs: HF,
        summary: oF.finish(tF),
        holdsSnapshot: vF
      }
    }
    var OF = pF(42238);
    class YF {
      constructor(FF, jF, pF, HF, oF) {
        this.uploader = FF, this.timing = jF, this.journal = pF, this.packer = HF, this.exit = oF, this.writer = new RF, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(FF) {
        this.pack(this.writer.add(FF)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const jF = this.journal;
        null === jF || null !== this.tailTimer || this.writer.hq || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const FF = this.writer.takeTail();
          null !== FF && jF.domTail(FF)
        }), 3e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const FF = this.writer.finish();
        this.pack(null === FF ? [] : [FF])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.hq) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const FF = this.packing[this.packing.length - 1];
        return void 0 !== FF ? new Promise((jF => {
          const pF = FF.onQueued;
          FF.onQueued = () => {
            null === pF || void 0 === pF || pF(), jF()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(FF) {
        const jF = FF.filter((FF => {
            const jF = function(FF) {
              let {
                text: jF
              } = FF;
              return jF.length <= KF.f || (console.warn(`Session replay: dropped a page recording chunk of ${jF.length} characters, over the size limits`), !1)
            }(FF);
            var pF;
            jF || (null === (pF = this.journal) || void 0 === pF || pF.domTailDropped(FF.chunkIndex));
            return jF
          })),
          pF = this.journalWorks() && jF.every((FF => DF(FF))) && this.packing.every((FF => FF.journalled));
        if (this.timing.packsNow(pF)) {
          for (const FF of jF) this.packing.push({
            text: FF,
            packed: null,
            journalled: this.tailHolds(FF)
          });
          for (const FF of [...this.packing]) this.packHere(FF);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const HF of jF) {
          const FF = null === this.journal ? null : hF(HF);
          null !== FF && this.journal.domTail(FF);
          const jF = {
            text: HF,
            packed: null,
            journalled: this.tailHolds(HF)
          };
          this.packing.push(jF), this.packer.pack(HF.text).then((FF => {
            jF.packed = FF, this.queuePacked()
          }), (() => {
            this.packHere(jF), this.queuePacked()
          }))
        }
      }
      packHere(FF) {
        const jF = this.packing.indexOf(FF);
        if (!(jF < 0)) try {
          FF.packed ??= (0, OF.c)(FF.text.text)
        } catch (oF) {
          var pF, HF;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", oF), this.packing.splice(jF, 1), null === (pF = this.journal) || void 0 === pF || pF.domTailDropped(FF.text.chunkIndex), null === (HF = FF.onQueued) || void 0 === HF || HF.call(FF)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(FF) {
        return this.journalWorks() && DF(FF)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: FF,
            packed: jF,
            onQueued: pF
          } = this.packing.shift();
          this.enqueue(FF.chunkIndex, bF(FF, jF)), null === pF || void 0 === pF || pF()
        }
      }
      enqueue(FF, jF) {
        var pF, HF;
        if (null === jF) return void(null === (HF = this.journal) || void 0 === HF || HF.domTailDropped(FF));
        const {
          startMs: oF,
          endMs: vF,
          summary: WF,
          holdsSnapshot: tF
        } = jF, KF = jF.bytes.buffer, zF = {
          startMs: oF,
          endMs: vF,
          byteLength: KF.byteLength,
          summary: WF
        }, CF = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: KF,
          meta: {
            type: "dom",
            chunk: zF
          },
          dropLast: tF
        };
        if (null !== (pF = this.exit) && void 0 !== pF && pF.takes(KF.byteLength)) return void this.exit.send(CF, FF);
        const qF = this.uploader.enqueue(CF);
        var gF, iF;
        null === qF ? null === (gF = this.journal) || void 0 === gF || gF.domTailDropped(FF) : null === (iF = this.journal) || void 0 === iF || iF.domQueued(qF, KF, zF, FF)
      }
    }
    var XF = pF(42262),
      QF = pF(42280),
      mF = pF(4744),
      IF = pF(42271),
      MF = pF(7817),
      TF = pF(42273),
      LF = pF(42286),
      xF = pF(42295),
      fF = pF(42304);

    function aF() {
      return (0, TF.b)().manifestUrl
    }
    const VF = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class EF {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = jF, this.sendEnabled = pF, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...VF,
          ...HF
        };
        const oF = Math.round((0, IF.b)());
        this.manifest = {
          recordingId: FF,
          startedAtMs: oF,
          endedAtMs: oF,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(FF, jF, pF) {
        const HF = {
            sequence: FF,
            ...jF,
            startMs: Math.round(jF.startMs),
            endMs: Math.round(jF.endMs),
            ...null === pF ? {} : {
              parts: pF
            }
          },
          oF = this.manifest.videoSegments.findIndex((jF => jF.sequence === FF)); - 1 === oF ? this.manifest.videoSegments.push(HF) : this.manifest.videoSegments[oF] = HF, this.sendSoon()
      }
      setStill(FF, jF) {
        var pF, HF;
        FF > (null !== (pF = null === (HF = this.manifest.still) || void 0 === HF ? void 0 : HF.atMs) && void 0 !== pF ? pF : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(FF),
          sequence: jF
        }, this.sendSoon())
      }
      addTelemetrySegment(FF, jF, pF) {
        this.manifest.telemetrySegments.push({
          sequence: FF,
          startMs: Math.round(jF),
          endMs: Math.round(pF)
        }), this.sendSoon()
      }
      addDomSegment(FF) {
        this.pendingDom.add(FF), this.sendSoon(2e3)
      }
      addCreatorGrant(FF, jF) {
        this.creatorGrants.set(FF, jF)
      }
      gameJoined(FF) {
        this.gameLeft(), this.manifest.games.push({
          ...FF,
          joinedAtMs: Math.round((0, IF.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(FF) {
        const jF = this.manifest.games.at(-1);
        return !(!jF || (null === FF ? null !== jF.leftAtMs : jF.gameNameWithVariation !== FF)) && (jF.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(FF) {
        const jF = this.manifest.games.at(-1);
        jF && null === jF.leftAtMs && (jF[FF] = !0)
      }
      updateCurrentStay(FF) {
        var jF, pF, HF;
        const oF = this.manifest.games.at(-1);
        if (!oF || null !== oF.leftAtMs) return !1;
        const vF = (0, MF.p)(oF.furthestStep, FF.furthestStep),
          WF = Math.max(null !== (jF = oF.unboundKeyPresses) && void 0 !== jF ? jF : 0, null !== (pF = FF.unboundKeyPresses) && void 0 !== pF ? pF : 0);
        return (vF !== oF.furthestStep || WF !== (null !== (HF = oF.unboundKeyPresses) && void 0 !== HF ? HF : 0)) && (void 0 !== vF && (oF.furthestStep = vF), WF > 0 && (oF.unboundKeyPresses = WF), !0)
      }
      gameLeft() {
        const FF = this.manifest.games.at(-1);
        FF && null === FF.leftAtMs && (FF.leftAtMs = Math.round((0, IF.b)()))
      }
      sendSoon() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(FF, (() => []))
      }
      sendShortly(FF) {
        this.schedule(1e3, FF)
      }
      send() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var jF;
        if (this.sending) return void(this.queuedSend = dF(null !== (jF = this.queuedSend) && void 0 !== jF ? jF : [], FF));
        const pF = this.prepareSend(FF);
        null !== pF && (this.sending = !0, this.postInTurn(pF).then((FF => {
          this.sending = !1, this.retries = "retryLater" === FF ? this.retries + 1 : 0;
          const jF = this.queuedSend;
          null !== jF ? (this.queuedSend = null, this.send(jF)) : "retryLater" === FF && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: pF
          }
          of null !== (jF = this.prepareSend(FF)) && void 0 !== jF ? jF : []) {
          var jF;
          LF.f.sendBeacon(aF(), JSON.stringify(pF)) || (0, xF.e)(aF(), pF)
        }
      }
      async postInTurn(FF) {
        for (const {
            request: jF,
            items: pF
          }
          of FF) {
          const FF = await (0, xF.e)(aF(), jF);
          if ("retryLater" === FF) return FF;
          for (const jF of pF) jF.ack("uploaded" === FF);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(FF, jF) {
        const pF = Date.now() + FF;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= pF) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const HF = setTimeout((() => {
          this.send(jF())
        }), FF);
        this.sendTimer = {
          timer: HF,
          dueMs: pF
        }
      }
      prepareSend(FF) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, IF.b)());
        const jF = this.pendingItems(FF);
        return this.options.onSend({
          ...this.manifest,
          games: jF.flatMap((FF => "games" === FF.list ? [FF.value] : []))
        }), (0, fF.d)(this.requestBase(this.manifest.endedAtMs), jF)
      }
      requestBase(FF) {
        const {
          recordingId: jF,
          startedAtMs: pF,
          still: HF
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: jF,
            startedAtMs: pF,
            endedAtMs: FF,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === HF ? {} : {
              still: HF
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(FF) {
        const jF = [];
        for (const HF of this.creatorGrants.values()) this.ackedGrants.has(HF) || jF.push({
          list: "creatorGrants",
          value: HF,
          ack: () => {
            this.ackedGrants.add(HF)
          }
        });
        for (const HF of this.manifest.games) {
          const FF = JSON.stringify(HF);
          this.ackedGames.get(HF) !== FF && jF.push({
            list: "games",
            value: {
              ...HF
            },
            ack: () => {
              this.ackedGames.set(HF, FF)
            }
          })
        }
        for (const HF of this.manifest.videoSegments) this.ackedVideo.get(HF.sequence) !== HF && jF.push({
          list: "videoSegments",
          value: HF,
          ack: FF => {
            this.ackedVideo.set(HF.sequence, HF), FF && this.options.onListed({
              list: "videoSegments",
              value: HF
            })
          }
        });
        const pF = new Set;
        for (const HF of this.manifest.telemetrySegments) pF.add(HF.sequence), this.ackedTelemetry.has(HF) || jF.push({
          list: "telemetrySegments",
          value: HF,
          ack: FF => {
            this.ackedTelemetry.add(HF), FF && this.options.onListed({
              list: "telemetrySegments",
              value: HF
            })
          }
        });
        for (const HF of this.pendingDom) jF.push({
          list: "domSegments",
          value: HF,
          ack: FF => {
            this.pendingDom.delete(HF), FF && this.options.onListed({
              list: "domSegments",
              value: HF
            })
          }
        });
        for (const HF of dF([], FF)) pF.has(HF.sequence) || jF.push({
          list: "telemetrySegments",
          value: HF,
          ack: () => {}
        });
        return jF
      }
    }

    function dF(FF, jF) {
      const pF = [...FF];
      for (const HF of jF) pF.some((FF => FF.sequence === HF.sequence)) || pF.push({
        sequence: HF.sequence,
        startMs: Math.round(HF.startMs),
        endMs: Math.round(HF.endMs)
      });
      return pF
    }
    class nF {
      constructor(FF, jF, pF, HF) {
        this.manifest = FF, this.uploader = jF, this.journal = pF, this.leaving = HF
      }
      takes(FF) {
        return this.leaving() && FF <= QF.c
      }
      send(FF, jF) {
        var pF;
        const HF = this.uploader.takeSequence("dom"),
          {
            chunk: oF
          } = FF.meta;
        null === (pF = this.journal) || void 0 === pF || pF.domQueued(HF, FF.bytes, oF, jF);
        const vF = this.manifest.requestBase(Math.max(Math.round((0, IF.b)()), oF.endMs)),
          WF = {
            ...vF,
            manifest: {
              ...vF.manifest,
              domSegments: [{
                sequence: HF,
                ...oF
              }]
            },
            domChunks: [(0, mF.g)(new Uint8Array(FF.bytes))]
          };
        (0, xF.e)(aF(), WF).then((jF => {
          var pF;
          "uploaded" === jF ? null === (pF = this.journal) || void 0 === pF || pF.domSettled(HF) : this.uploader.enqueue({
            ...FF,
            sequence: HF
          })
        }))
      }
    }
    var BF = pF(4356),
      AF = pF(84),
      UF = pF(95),
      eF = pF(29),
      GF = pF(5868);
    const SF = {
      logStats: !1
    };

    function wF(FF) {
      const jF = eF.j.getItem(FF);
      return "number" === typeof jF && Number.isFinite(jF) ? jF : null
    }

    function cF(FF, jF, pF, HF) {
      const oF = eF.j.getItem(FF);
      return oF === jF ? [(0, AF.getOperatingSystem)()] : oF === pF ? [] : HF
    }

    function uF(FF) {
      const jF = eF.j.getItem("replayGrab");
      return "stream" === jF ? [(0, BF.c)()] : "videoFrame" === jF || "bitmap" === jF ? [] : FF
    }
    var rF = pF(36023),
      kF = pF(1335),
      PF = pF(42308),
      NF = pF(42310);

    function Fj(FF) {
      return `replayJoiner/${FF}`
    }
    class jj {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LF.f;
        this.baseUrl = FF, this.keepalive = jF
      }
      postPart(FF, jF) {
        const pF = (0, PF.h)(FF, jF),
          HF = rF.o + (0, rF.t)(pF.size);
        return this.post(rF.h, pF, pF.size, HF, FF.sequence)
      }
      finish(FF) {
        const jF = JSON.stringify(FF);
        return this.post(rF.d, jF, (0, LF.g)(jF), 2 * rF.o, FF.sequence)
      }
      release(FF) {
        return !this.keepalive.isInFlight(Fj(FF.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${rF.m}`, JSON.stringify(FF))
      }
      async post(FF, jF, pF, HF, oF) {
        const vF = `${this.baseUrl}${FF}`,
          WF = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: jF,
            signal: (0, kF.y)(HF)
          },
          tF = pF <= LF.b ? await this.keepalive.fetch(vF, WF, pF, Fj(oF)) : await fetch(vF, WF);
        if (!tF.ok) throw new NF.e(`Part joiner ${FF} failed with ${tF.status}`, tF.status);
        return await tF.json()
      }
    }

    function pj(FF) {
      return {
        releaseUrl: `${FF.url}${rF.m}`,
        token: FF.token,
        relay: {
          url: `${FF.url}${rF.i}`,
          maxBytes: rF.g
        }
      }
    }
    var Hj = pF(5883);

    function oj(FF) {
      return {
        ...FF,
        videoSegments: [],
        telemetrySegments: [],
        games: FF.games.map((FF => ({
          ...FF
        })))
      }
    }
    class vj {
      constructor(FF, jF, pF, HF) {
        var oF;
        this.journal = FF, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: jF.recordingId,
          uploadToken: jF.uploadToken,
          expiresAtMs: jF.expiresAtMs,
          nextVideoSequence: 0,
          manifest: oj(pF),
          endpoints: HF,
          lateUploadUntilMs: jF.expiresAtMs + QF.e,
          ...void 0 === jF.partJoiner ? {} : {
            partJoiner: pj(jF.partJoiner)
          }
        }, null === (oF = navigator.locks) || void 0 === oF || oF.request((0, Hj.u)(jF.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(FF) {
        this.record.manifest = oj(FF), this.putRecording()
      }
      videoQueued(FF, jF) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, jF + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), FF, jF)
      }
      videoPartLanded(FF, jF, pF) {
        this.landedVideo.set(FF, {
          segmentId: FF,
          ...jF
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: FF,
          ...jF
        }, pF)
      }
      telemetryQueued(FF, jF, pF, HF) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: FF,
          startMs: pF,
          endMs: HF,
          bytes: jF
        })
      }
      videoUploaded(FF) {
        this.journal.removeVideoChunks(this.record.recordingId, FF)
      }
      videoSettled(FF) {
        this.landedVideo.delete(FF), this.journal.removeVideo(this.record.recordingId, FF)
      }
      telemetryLanded(FF, jF, pF, HF) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: FF,
          startMs: pF,
          endMs: HF,
          bytes: jF,
          landed: !0
        })
      }
      telemetrySettled(FF) {
        this.journal.removeTelemetry(this.record.recordingId, FF)
      }
      domQueued(FF, jF, pF, HF) {
        var oF;
        this.record.nextDomSequence = Math.max(null !== (oF = this.record.nextDomSequence) && void 0 !== oF ? oF : 0, FF + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: FF,
          chunk: pF,
          bytes: jF
        }, HF)
      }
      domTail(FF) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...FF
        })
      }
      domTailDropped(FF) {
        this.journal.removeDomTail(this.record.recordingId, FF)
      }
      domLanded(FF, jF) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: FF,
          chunk: jF,
          bytes: null
        })
      }
      domSettled(FF) {
        this.journal.removeDom(this.record.recordingId, FF)
      }
      setMarker() {
        eF.j.setItem(Hj.n, !0)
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
    class Wj {
      constructor(FF) {
        this.deps = FF, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(FF) {
        document.addEventListener("visibilitychange", (() => {
          const FF = document.hidden;
          this.deps.writeEvent(FF ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: FF
          }), FF ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: FF
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: FF
        }), window.addEventListener("pagehide", (FF => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), FF.persisted || this.deps.releaseJoined()
        }), {
          signal: FF
        })
      }
      flushTelemetryOnExit() {
        const FF = performance.now();
        FF - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = FF)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((FF => {
          let {
            sequence: jF,
            meta: pF
          } = FF;
          return "telemetry" === pF.type ? [{
            sequence: jF,
            startMs: pF.startMs,
            endMs: pF.endMs
          }] : []
        }))
      }
    }
    var tj = pF(38235),
      Kj = pF.n(tj);

    function zj() {
      return Kj()('/*! For license information please see sessionReplayVideo.worker.f694cd32.worker.js.LICENSE.txt */\n(()=>{var FF={14:()=>{}},jF={};function pF(HF){var oF=jF[HF];if(void 0!==oF)return oF.exports;var vF=jF[HF]={exports:{}};return FF[HF](vF,vF.exports,pF),vF.exports}(()=>{var FF,jF=Object.getPrototypeOf?FF=>Object.getPrototypeOf(FF):FF=>FF.__proto__;pF.t=function(HF,oF){if(1&oF&&(HF=this(HF)),8&oF)return HF;if("object"===typeof HF&&HF){if(4&oF&&HF.__esModule)return HF;if(16&oF&&"function"===typeof HF.then)return HF}var vF=Object.create(null);pF.r(vF);var WF={};FF=FF||[null,jF({}),jF([]),jF(jF)];for(var tF=2&oF&&HF;"object"==typeof tF&&!~FF.indexOf(tF);tF=jF(tF))Object.getOwnPropertyNames(tF).forEach((FF=>WF[FF]=()=>HF[FF]));return WF.default=()=>HF,pF.d(vF,WF),vF}})(),pF.d=(FF,jF)=>{for(var HF in jF)pF.o(jF,HF)&&!pF.o(FF,HF)&&Object.defineProperty(FF,HF,{enumerable:!0,get:jF[HF]})},pF.o=(FF,jF)=>Object.prototype.hasOwnProperty.call(FF,jF),pF.r=FF=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(FF,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(FF,"__esModule",{value:!0})};const HF="bloxdSessionReplayTails";const oF=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function vF(FF){return new Promise(((jF,pF)=>{FF.onsuccess=()=>{jF(FF.result)},FF.onerror=()=>{pF(FF.error)}}))}function WF(FF){return new Promise(((jF,pF)=>{FF.oncomplete=()=>{jF()},FF.onerror=()=>{pF(FF.error)},FF.onabort=()=>{var jF;pF(null!==(jF=FF.error)&&void 0!==jF?jF:new Error("IndexedDB transaction aborted"))}}))}function tF(FF){return IDBKeyRange.bound([FF],[FF,[]])}function KF(FF,jF){return IDBKeyRange.bound([FF,jF],[FF,jF,[]])}class zF{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(FF){this.write(["recordings"],(jF=>{jF.objectStore("recordings").put(FF)}))}putVideoSequence(FF,jF,pF){this.write(["recordings","videoSequences"],(HF=>{HF.objectStore("recordings").put(FF),HF.objectStore("videoSequences").put({recordingId:FF.recordingId,segmentId:jF,sequence:pF})}))}appendVideo(FF,jF){this.write(["videoHeaders","videoChunks"],(pF=>{pF.objectStore("videoHeaders").put(FF);const HF=pF.objectStore("videoChunks");for(const FF of jF)HF.put(FF)}))}putVideoProgress(FF,jF){this.write(["videoProgress","videoChunks"],(pF=>{if(pF.objectStore("videoProgress").put(FF),jF>0){const{recordingId:HF,segmentId:oF}=FF;pF.objectStore("videoChunks").delete(IDBKeyRange.bound([HF,oF,0],[HF,oF,jF],!1,!0))}}))}removeVideoChunks(FF,jF){this.write(["videoChunks"],(pF=>{pF.objectStore("videoChunks").delete(KF(FF,jF))}))}removeVideo(FF,jF){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(pF=>{pF.objectStore("videoHeaders").delete([FF,jF]),pF.objectStore("videoChunks").delete(KF(FF,jF)),pF.objectStore("videoSequences").delete([FF,jF]),pF.objectStore("videoProgress").delete([FF,jF])}))}putTelemetry(FF){this.write(["telemetry"],(jF=>{jF.objectStore("telemetry").put(FF)}))}removeTelemetry(FF,jF){this.write(["telemetry"],(pF=>{pF.objectStore("telemetry").delete([FF,jF])}))}putDom(FF){this.write(["dom"],(jF=>{jF.objectStore("dom").put(FF)}))}queueDom(FF,jF,pF){this.write(["recordings","dom","domTail"],(HF=>{HF.objectStore("recordings").put(FF),HF.objectStore("dom").put(jF),HF.objectStore("domTail").delete(KF(jF.recordingId,pF))}),(HF=>{console.warn(`Session replay couldn\'t journal page recording chunk ${jF.sequence}; a closing tab may lose it.`,HF),this.write(["recordings","domTail"],(HF=>{HF.objectStore("recordings").put(FF),HF.objectStore("domTail").delete(KF(jF.recordingId,pF))}))}))}putDomTail(FF){this.tailRecordings.add(FF.recordingId),this.write(["domTail"],(jF=>{jF.objectStore("domTail").put(FF)}))}removeDomTail(FF,jF){this.write(["domTail"],(pF=>{pF.objectStore("domTail").delete(KF(FF,jF))}))}removeDom(FF,jF){this.write(["dom"],(pF=>{pF.objectStore("dom").delete([FF,jF])}))}async listRecordings(){const FF=await this.open();return await vF(FF.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(FF){const jF=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),pF=tF(FF.recordingId),HF=FF=>vF(jF.objectStore(FF).getAll(pF)),[oF,WF,KF,zF,CF,qF,gF]=await Promise.all([HF("videoHeaders"),HF("videoChunks"),HF("videoSequences"),HF("videoProgress"),HF("telemetry"),HF("dom"),HF("domTail")]);return{recording:FF,telemetry:CF,dom:qF,domTails:gF,video:oF.map((FF=>{var jF,pF,HF;return{header:FF,sequence:null!==(jF=null===(pF=KF.find((jF=>jF.segmentId===FF.segmentId)))||void 0===pF?void 0:pF.sequence)&&void 0!==jF?jF:null,progress:null!==(HF=zF.find((jF=>jF.segmentId===FF.segmentId)))&&void 0!==HF?HF:null,chunks:WF.filter((jF=>jF.segmentId===FF.segmentId))}}))}}async deleteRecording(FF){const jF=(await this.open()).transaction([...oF],"readwrite");jF.objectStore("recordings").delete(FF);for(const pF of oF.slice(1))jF.objectStore(pF).delete(tF(FF));await WF(jF)}async forgetSent(FF,jF){const pF=(await this.open()).transaction([...oF],"readwrite"),{recordingId:HF}=FF;pF.objectStore("recordings").put(FF);for(const oF of jF.videoSegmentIds)pF.objectStore("videoHeaders").delete([HF,oF]),pF.objectStore("videoChunks").delete(KF(HF,oF)),pF.objectStore("videoSequences").delete([HF,oF]),pF.objectStore("videoProgress").delete([HF,oF]);for(const oF of jF.telemetrySequences)pF.objectStore("telemetry").delete([HF,oF]);for(const oF of jF.domSequences)pF.objectStore("dom").delete([HF,oF]);for(const oF of jF.domTailChunks)pF.objectStore("domTail").delete(KF(HF,oF));await WF(pF)}write(FF,jF){let pF=arguments.length>2&&void 0!==arguments[2]?arguments[2]:FF=>{this.fail(FF)};if(this.failed)return;const HF=HF=>{try{var oF;const vF=HF.transaction(FF,"readwrite");jF(vF),null===(oF=vF.commit)||void 0===oF||oF.call(vF),WF(vF).catch(pF)}catch(vF){pF(vF)}};null===this.db?this.open().then(HF,(FF=>{this.fail(FF)})):HF(this.db)}fail(FF){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",FF),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const FF=FF=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",FF)};try{const jF=this.db.transaction(["domTail"],"readwrite");for(const FF of this.tailRecordings)jF.objectStore("domTail").delete(tF(FF));WF(jF).catch(FF)}catch(jF){FF(jF)}}open(){return this.opening??=new Promise(((FF,jF)=>{const pF=indexedDB.open(HF,4);pF.onupgradeneeded=FF=>{const jF=pF.result;FF.oldVersion<1&&(jF.createObjectStore("recordings",{keyPath:"recordingId"}),jF.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),jF.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),jF.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),jF.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),FF.oldVersion<2&&jF.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),FF.oldVersion<3&&jF.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),jF.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let oF=!1;pF.onblocked=()=>{oF=!0,jF(new Error("An older tab holds the upload journal at an earlier version"))},pF.onsuccess=()=>{oF?pF.result.close():(this.db=pF.result,this.db.onversionchange=()=>{var FF;this.dropTails(),null===(FF=this.db)||void 0===FF||FF.close(),this.db=null,this.opening=null},FF(pF.result))},pF.onerror=()=>{jF(pF.error)}})),this.opening}}const CF=.56,qF=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:CF},{fpsScale:.5,areaScale:CF},{fpsScale:1/3,areaScale:CF},{fpsScale:1/6,areaScale:CF},{fpsScale:0,areaScale:CF}];function gF(FF,jF){const{maxFps:pF,maxMacroblocks:HF}=FF;return{maxFps:Math.max(Math.min(2,pF),Math.round(pF*jF.fpsScale)),maxMacroblocks:Math.max(Math.min(510,HF),Math.floor(HF*jF.areaScale))}}class iF{constructor(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:qF.length-1;this.lowestLevel=FF,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return qF[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(FF){this.firstSampleMs??=FF.nowMs;const jF=null!==FF.pingMs&&FF.pingMs>300,pF=FF.nowMs-this.firstSampleMs>=3e4;pF&&(null!==FF.gameFps&&FF.gameFps<24||jF)?this.gameStrugglingSinceMs??=FF.nowMs:this.gameStrugglingSinceMs=null,pF&&FF.encoderBackpressureDrops>0?this.backpressureSinceMs??=FF.nowMs:this.backpressureSinceMs=null;const HF=null!==this.backpressureSinceMs&&FF.nowMs-this.backpressureSinceMs>=3e3,oF=HF||null!==this.gameStrugglingSinceMs&&FF.nowMs-this.gameStrugglingSinceMs>=1e4,vF=this.steppedDownForGameFps?45:24,WF=0===FF.encoderBackpressureDrops&&!jF&&(null===FF.gameFps||FF.gameFps>=vF);return oF?(this.healthySinceMs=null,this.level<this.lowestLevel&&FF.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=FF.nowMs,this.lastChangeReason=HF?"encoderBackpressure":jF?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):WF&&0!==this.level?(this.healthySinceMs??=FF.nowMs,FF.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=FF.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function lF(FF,jF){return FF.width===jF.width&&FF.height===jF.height}function sF(FF){return Math.max(2,2*Math.floor(FF/2))}function ZF(FF){return Math.ceil(FF.width/16)*Math.ceil(FF.height/16)}function yF(FF,jF,pF){const HF=FF.bitrate*ZF(jF)/FF.maxMacroblocks;return pF*Math.min(FF.bitrate,Math.max(FF.minBitrate,HF/pF))}class JF{constructor(FF){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/FF}setMaxFps(FF){const jF=1e3/FF;this.nextDueMs+=jF-this.intervalMs,this.intervalMs=jF}shouldKeep(FF){return!(FF<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=FF-this.nextDueMs>this.intervalMs?FF+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const RF=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],DF=["variable","constant"],hF=["realtime","quality"],bF=["quality","realtime"];class OF{constructor(){this.canvas=null,this.context=null}scale(FF,jF){if(FF.displayWidth===jF.width&&FF.displayHeight===jF.height)return FF;return this.contextFor(jF).drawImage(FF,0,0,jF.width,jF.height),new VideoFrame(this.canvas,{timestamp:FF.timestamp,alpha:"discard"})}contextFor(FF){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(FF.width,FF.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===FF.width&&this.canvas.height===FF.height||(this.canvas.width=FF.width,this.canvas.height=FF.height),this.context}}const YF=[...[.7,.6,.5,.42,.35].map((FF=>({width:640,quality:FF}))),{width:480,quality:.35},{width:360,quality:.35}],XF=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class QF{constructor(FF,jF){this.steps=FF,this.targetBytes=jF,this.index=0}get step(){return this.steps[this.index]}record(FF){FF>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):FF<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class mF{constructor(FF){this.post=FF,this.full=new QF(YF,28e3),this.small=new QF(XF,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(FF,jF){if(!(this.failed||this.encoding||FF.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=FF.timestamp;try{const pF=IF(FF,FF.displayWidth,FF.displayHeight,this.full.step.width),HF=IF(pF,pF.width,pF.height,this.small.step.width);this.encoding=!0,this.encode(pF,HF,jF).finally((()=>{this.encoding=!1}))}catch(pF){this.fail(pF)}}}async encode(FF,jF,pF){try{const[HF,oF]=await Promise.all([FF.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),jF.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(HF.size),this.small.record(oF.size);const vF=await HF.arrayBuffer(),WF=oF.size<=8192?await oF.arrayBuffer():null;this.post({type:"still",bytes:vF,small:WF,atMs:pF},null===WF?[vF]:[vF,WF])}catch(HF){this.fail(HF)}}fail(FF){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",FF)}}function IF(FF,jF,pF,HF){const oF=Math.min(HF,jF),vF=Math.max(1,Math.round(pF*oF/jF)),WF=new OffscreenCanvas(oF,vF),tF=WF.getContext("2d");if(null===tF)throw new Error("no 2D context");return tF.drawImage(FF,0,0,oF,vF),WF}let MF=Date.now()-performance.now();function TF(){const FF=performance.now(),jF=Date.now();return Math.abs(jF-(FF+MF))>20&&(MF=jF-FF),FF+MF}function LF(FF){if(!FF)throw new Error("Assertion failed.")}const xF=Math.PI/180,fF=(Math.PI,[1,0,0,0,1,0,0,0,1]),aF=FF=>{const jF=FF*xF,pF=Math.round(Math.cos(jF)),HF=Math.round(Math.sin(jF));return[pF,HF,0,-HF,pF,0,0,0,1]},VF=(FF,jF)=>[1,0,0,0,1,0,FF,jF,1],EF=(FF,jF)=>{const pF=new Array(9);for(let HF=0;HF<3;HF++)for(let oF=0;oF<3;oF++)pF[3*HF+oF]=FF[3*HF]*jF[oF]+FF[3*HF+1]*jF[3+oF]+FF[3*HF+2]*jF[6+oF];return pF},dF=FF=>FF&&FF[FF.length-1],nF=FF=>FF>=0&&FF<2**32,BF=FF=>{let jF=0;for(;0===FF.readBits(1)&&jF<32;)jF++;if(jF>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<jF)-1+FF.readBits(jF)},AF=FF=>{const jF=BF(FF);return 0===(1&jF)?-(jF>>1):jF+1>>1},UF=FF=>FF.constructor===Uint8Array?FF:ArrayBuffer.isView(FF)?new Uint8Array(FF.buffer,FF.byteOffset,FF.byteLength):new Uint8Array(FF),eF=FF=>FF.constructor===DataView?FF:ArrayBuffer.isView(FF)?new DataView(FF.buffer,FF.byteOffset,FF.byteLength):new DataView(FF),GF="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const jF=new Uint8Array(3*FF.length);let pF=0;for(let HF=0;HF<FF.length;HF++){let oF=FF.charCodeAt(HF);if(oF<128)jF[pF++]=oF;else if(oF<2048)jF[pF++]=192|oF>>6,jF[pF++]=128|63&oF;else if(oF<55296||oF>57343)jF[pF++]=224|oF>>12,jF[pF++]=128|oF>>6&63,jF[pF++]=128|63&oF;else{const vF=HF+1<FF.length?FF.charCodeAt(HF+1):0;oF<56320&&vF>=56320&&vF<=57343?(oF=65536+(oF-55296<<10)+(vF-56320),HF++,jF[pF++]=240|oF>>18,jF[pF++]=128|oF>>12&63,jF[pF++]=128|oF>>6&63,jF[pF++]=128|63&oF):(jF[pF++]=239,jF[pF++]=191,jF[pF++]=189)}}return jF.slice(0,pF)}},SF=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new GF),wF={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},cF={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},uF={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},rF=FF=>!FF||null==FF.primaries&&null==FF.transfer&&null==FF.matrix&&null==FF.fullRange,kF=FF=>FF instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&FF instanceof SharedArrayBuffer||ArrayBuffer.isView(FF);class PF{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let FF;const jF=new Promise((jF=>{let pF=!1;FF=()=>{pF||(jF(),this.pending--,pF=!0)}})),pF=this.currentPromise;return this.currentPromise=jF,this.pending++,await pF,FF}}const NF=()=>{let FF,jF;return{promise:new Promise(((pF,HF)=>{FF=pF,jF=HF})),resolve:FF,reject:jF}},Fj=FF=>{throw new Error(`Unexpected value: ${FF}`)},jj=(FF,jF,pF,HF)=>{pF>>>=0,pF&=16777215,HF?(FF.setUint8(jF,255&pF),FF.setUint8(jF+1,pF>>>8&255),FF.setUint8(jF+2,pF>>>16&255)):(FF.setUint8(jF,pF>>>16&255),FF.setUint8(jF+1,pF>>>8&255),FF.setUint8(jF+2,255&pF))},pj="und",Hj=FF=>{let jF=0;for(;0!==FF;)FF&=FF-1,jF++;return jF},oj=/^[a-z]{3}$/,vj=1e6*(1+Number.EPSILON);const Wj=(async()=>{})().constructor,tj=FF=>FF instanceof Wj||FF instanceof Promise||"function"===typeof FF?.then,Kj=function*(FF){for(const jF in FF){const pF=FF[jF];void 0!==pF&&(yield{key:jF,value:pF})}},zj=FF=>"number"===typeof FF&&!Number.isNaN(FF),Cj=FF=>{LF(Number.isInteger(FF.num)),LF(Number.isInteger(FF.den)),LF(0!==FF.den);let jF=Math.abs(FF.num),pF=Math.abs(FF.den);for(;0!==pF;){const FF=jF%pF;jF=pF,pF=FF}const HF=jF||1;return{num:FF.num/HF,den:FF.den/HF}};new Map,new Map;const qj=FF=>Array.isArray(FF)?FF:[FF];class gj{constructor(){this._listeners=new Map}on(FF,jF,pF){this._listeners.has(FF)||this._listeners.set(FF,new Set);const HF={Cq:jF,once:pF?.once??!1};return this._listeners.get(FF).add(HF),()=>{this._listeners.get(FF)?.delete(HF)}}_emit(){for(var FF=arguments.length,jF=new Array(FF),pF=0;pF<FF;pF++)jF[pF]=arguments[pF];const[HF,oF]=jF,vF=this._listeners.get(HF);if(vF)for(const tF of vF){try{tF.Cq(oF)}catch(WF){console.error(WF)}tF.once&&vF.delete(tF)}}}const ij=FF=>null!==FF&&"object"===typeof FF&&Object.getPrototypeOf(FF)===Object.prototype&&Object.values(FF).every((FF=>"string"===typeof FF));class lj{constructor(FF,jF){if(this.data=FF,this.mimeType=jF,!(FF instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof jF)throw new TypeError("mimeType must be a string.")}}class sj{constructor(FF,jF,pF,HF){if(this.data=FF,this.mimeType=jF,this.name=pF,this.description=HF,!(FF instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==jF&&"string"!==typeof jF)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==pF&&"string"!==typeof pF)throw new TypeError("name, when provided, must be a string.");if(void 0!==HF&&"string"!==typeof HF)throw new TypeError("description, when provided, must be a string.")}}class Zj{constructor(FF){this.bytes=FF,this.pos=0}seekToByte(FF){this.pos=8*FF}readBit(){const FF=Math.floor(this.pos/8),jF=this.bytes[FF]??0,pF=7-(7&this.pos),HF=(jF&1<<pF)>>pF;return this.pos++,HF}readBits(FF){if(1===FF)return this.readBit();let jF=0;for(let pF=0;pF<FF;pF++)jF<<=1,jF|=this.readBit();return jF}writeBits(FF,jF){const pF=this.pos+FF;for(let HF=this.pos;HF<pF;HF++){const FF=Math.floor(HF/8);let oF=this.bytes[FF];const vF=7-(7&HF);oF&=~(1<<vF),oF|=(jF&1<<pF-HF-1)>>pF-HF-1<<vF,this.bytes[FF]=oF}this.pos=pF}copyBits(FF,jF){let pF=0;for(;pF<FF-7;pF+=8)this.writeBits(8,jF.readBits(8));const HF=FF-pF;HF>0&&this.writeBits(HF,jF.readBits(HF))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const FF=this.pos/8,jF=this.bytes[FF]??0;return this.pos+=8,jF}skipBits(FF){this.pos+=FF}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const FF=new Zj(this.bytes);return FF.pos=this.pos,FF}}const yj=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Jj=[-1,1,2,3,4,5,6,8],Rj=FF=>{const jF=5===FF.objectType||29===FF.objectType,pF=29===FF.objectType,HF=jF?FF.outputSampleRate/2:FF.outputSampleRate,oF=pF?1:FF.outputNumberOfChannels,vF=Jj.indexOf(oF);if(-1===vF)throw new TypeError(`Unsupported number of channels: ${FF.outputNumberOfChannels}`);let WF=16;FF.objectType>=32&&(WF+=6),15===bj(HF)&&(WF+=24),jF&&(WF+=9,15===bj(FF.outputSampleRate)&&(WF+=24));const tF=Math.ceil(WF/8),KF=new Uint8Array(tF),zF=new Zj(KF);return Dj(zF,FF.objectType),hj(zF,HF),zF.writeBits(4,vF),jF&&(hj(zF,FF.outputSampleRate),Dj(zF,2)),zF.writeBits(3,0),KF},Dj=(FF,jF)=>{jF<32?FF.writeBits(5,jF):(FF.writeBits(5,31),FF.writeBits(6,jF-32))},hj=(FF,jF)=>{const pF=bj(jF);FF.writeBits(4,pF),15===pF&&FF.writeBits(24,jF)},bj=FF=>{const jF=yj.indexOf(FF);return-1===jF?15:jF};var Oj;!function(FF){FF[FF.Silent=0]="Silent",FF[FF.Errors=1]="Errors",FF[FF.Warnings=2]="Warnings",FF[FF.Info=3]="Info"}(Oj||(Oj={}));class Yj{constructor(){}static get level(){return Yj._level}static set level(FF){if(FF!==Oj.Silent&&FF!==Oj.Errors&&FF!==Oj.Warnings&&FF!==Oj.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Yj._level=FF}static get _emitter(){return Yj._emitterInstance??=new gj}static on(FF,jF,pF){return Yj._emitter.on(FF,jF,pF)}static _error(){for(var FF=arguments.length,jF=new Array(FF),pF=0;pF<FF;pF++)jF[pF]=arguments[pF];Yj._emitter._emit("error",jF),Yj._level>=Oj.Errors&&console.error(...jF)}static _warn(){for(var FF=arguments.length,jF=new Array(FF),pF=0;pF<FF;pF++)jF[pF]=arguments[pF];Yj._emitter._emit("warn",jF),Yj._level>=Oj.Warnings&&console.warn(...jF)}static _info(){for(var FF=arguments.length,jF=new Array(FF),pF=0;pF<FF;pF++)jF[pF]=arguments[pF];Yj._emitter._emit("info",jF),Yj._level>=Oj.Info&&console.info(...jF)}}Yj._level=Oj.Info,Yj._emitterInstance=null;const Xj=[48e3,44100,32e3],Qj=[24e3,22050,16e3],mj="Mediabunny v1.61.3";var Ij,Mj;!function(FF){FF[FF.NON_IDR_SLICE=1]="NON_IDR_SLICE",FF[FF.SLICE_DPA=2]="SLICE_DPA",FF[FF.SLICE_DPB=3]="SLICE_DPB",FF[FF.SLICE_DPC=4]="SLICE_DPC",FF[FF.IDR=5]="IDR",FF[FF.SEI=6]="SEI",FF[FF.SPS=7]="SPS",FF[FF.PPS=8]="PPS",FF[FF.AUD=9]="AUD",FF[FF.SPS_EXT=13]="SPS_EXT"}(Ij||(Ij={})),function(FF){FF[FF.RASL_N=8]="RASL_N",FF[FF.RASL_R=9]="RASL_R",FF[FF.BLA_W_LP=16]="BLA_W_LP",FF[FF.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",FF[FF.VPS_NUT=32]="VPS_NUT",FF[FF.SPS_NUT=33]="SPS_NUT",FF[FF.PPS_NUT=34]="PPS_NUT",FF[FF.AUD_NUT=35]="AUD_NUT",FF[FF.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",FF[FF.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(Mj||(Mj={}));const Tj=function*(FF){let jF=0,pF=-1;for(;jF<FF.length-2;){const HF=FF.indexOf(0,jF);if(-1===HF||HF>=FF.length-2)break;jF=HF;let oF=0;jF+3<FF.length&&0===FF[jF+1]&&0===FF[jF+2]&&1===FF[jF+3]?oF=4:0===FF[jF+1]&&1===FF[jF+2]&&(oF=3),0!==oF?(-1!==pF&&jF>pF&&(yield{offset:pF,length:jF-pF}),pF=jF+oF,jF=pF):jF++}-1!==pF&&pF<FF.length&&(yield{offset:pF,length:FF.length-pF})},Lj=FF=>31&FF,xj=FF=>{const jF=[],pF=FF.length;for(let HF=0;HF<pF;HF++)HF+2<pF&&0===FF[HF]&&0===FF[HF+1]&&3===FF[HF+2]?(jF.push(0,0),HF+=2):jF.push(FF[HF]);return new Uint8Array(jF)},fj=(new Uint8Array([0,0,0,1]),(FF,jF)=>{const pF=FF.reduce(((FF,pF)=>FF+jF+pF.byteLength),0),HF=new Uint8Array(pF);let oF=0;for(const vF of FF){const FF=new DataView(HF.buffer,HF.byteOffset,HF.byteLength);switch(jF){case 1:FF.setUint8(oF,vF.byteLength);break;case 2:FF.setUint16(oF,vF.byteLength,!1);break;case 3:jj(FF,oF,vF.byteLength,!1);break;case 4:FF.setUint32(oF,vF.byteLength,!1)}oF+=jF,HF.set(vF,oF),oF+=vF.byteLength}return HF}),aj=FF=>{try{const jF=[],pF=[],HF=[];for(const tF of Tj(FF)){const oF=FF.subarray(tF.offset,tF.offset+tF.length),vF=Lj(oF[0]);vF===Ij.SPS?jF.push(oF):vF===Ij.PPS?pF.push(oF):vF===Ij.SPS_EXT&&HF.push(oF)}if(0===jF.length)return null;if(0===pF.length)return null;const oF=jF[0],vF=Ej(oF);LF(null!==vF);const WF=100===vF.profileIdc||110===vF.profileIdc||122===vF.profileIdc||144===vF.profileIdc;return{configurationVersion:1,avcProfileIndication:vF.profileIdc,profileCompatibility:vF.constraintFlags,avcLevelIndication:vF.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:jF,pictureParameterSets:pF,chromaFormat:WF?vF.chromaFormatIdc:null,bitDepthLumaMinus8:WF?vF.bitDepthLumaMinus8:null,bitDepthChromaMinus8:WF?vF.bitDepthChromaMinus8:null,sequenceParameterSetExt:WF?HF:null}}catch(jF){return Yj._error("Error building AVC Decoder Configuration Record:",jF),null}},Vj={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Ej=FF=>{try{const jF=xj(FF),pF=new Zj(jF);pF.skipBits(1),pF.skipBits(2);if(7!==pF.readBits(5))return null;const HF=pF.readAlignedByte(),oF=pF.readAlignedByte(),vF=pF.readAlignedByte();BF(pF);let WF=1,tF=0,KF=0,zF=0;if(100===HF||110===HF||122===HF||244===HF||44===HF||83===HF||86===HF||118===HF||128===HF){WF=BF(pF),3===WF&&(zF=pF.readBits(1)),tF=BF(pF),KF=BF(pF),pF.skipBits(1);if(pF.readBits(1))for(let FF=0;FF<(3!==WF?8:12);FF++){if(pF.readBits(1)){const jF=FF<6?16:64;let HF=8,oF=8;for(let FF=0;FF<jF;FF++){if(0!==oF){oF=(HF+AF(pF)+256)%256}HF=0===oF?HF:oF}}}}BF(pF);const CF=BF(pF);if(0===CF)BF(pF);else if(1===CF){pF.skipBits(1),AF(pF),AF(pF);const FF=BF(pF);for(let jF=0;jF<FF;jF++)AF(pF)}BF(pF),pF.skipBits(1);const qF=BF(pF),gF=BF(pF),iF=16*(qF+1),lF=16*(gF+1);let sF=iF,ZF=lF;const yF=pF.readBits(1);yF||pF.skipBits(1),pF.skipBits(1);if(pF.readBits(1)){const FF=BF(pF),jF=BF(pF),HF=BF(pF),oF=BF(pF);let vF,tF;if(0===(0===zF?WF:0))vF=1,tF=2-yF;else{vF=3===WF?1:2,tF=(1===WF?2:1)*(2-yF)}sF-=vF*(FF+jF),ZF-=tF*(HF+oF)}let JF=2,RF=2,DF=2,hF=0,bF={num:1,den:1},OF=null,YF=null,XF=null,QF=null;const mF=pF.pos;if(pF.readBits(1)){if(pF.readBits(1)){const FF=pF.readBits(8);if(255===FF)bF={num:pF.readBits(16),den:pF.readBits(16)};else{const jF=Vj[FF];jF&&(bF=jF)}}pF.readBits(1)&&pF.skipBits(1);if(pF.readBits(1)){pF.skipBits(3),hF=pF.readBits(1);pF.readBits(1)&&(JF=pF.readBits(8),RF=pF.readBits(8),DF=pF.readBits(8))}pF.readBits(1)&&(BF(pF),BF(pF));pF.readBits(1)&&(pF.skipBits(32),pF.skipBits(32),pF.skipBits(1));const FF=pF.readBits(1);FF&&dj(pF);const jF=pF.readBits(1);jF&&dj(pF),(FF||jF)&&pF.skipBits(1),pF.skipBits(1),XF=pF.pos,QF=pF.readBits(1),QF&&(pF.skipBits(1),BF(pF),BF(pF),BF(pF),BF(pF),OF=BF(pF),YF=BF(pF))}if(null===OF){LF(null===YF);if(44!==HF&&86!==HF&&100!==HF&&110!==HF&&122!==HF&&244!==HF||!(16&oF)){const FF=qF+1,jF=(2-yF)*(gF+1),pF=Zp.find((FF=>FF.level>=vF))??dF(Zp),HF=Math.min(Math.floor(pF.maxDpbMbs/(FF*jF)),16);OF=HF,YF=HF}else OF=0,YF=0}return LF(null!==YF),{emulationUnpreventedBytes:jF,profileIdc:HF,constraintFlags:oF,levelIdc:vF,frameMbsOnlyFlag:yF,chromaFormatIdc:WF,bitDepthLumaMinus8:tF,bitDepthChromaMinus8:KF,codedWidth:iF,codedHeight:lF,displayWidth:sF,displayHeight:ZF,pixelAspectRatio:bF,colourPrimaries:JF,matrixCoefficients:DF,transferCharacteristics:RF,fullRangeFlag:hF,numReorderFrames:OF,maxDecFrameBuffering:YF,vuiParametersFlagBitOffset:mF,bitstreamRestrictionFlagBitOffset:XF,bitstreamRestrictionFlag:QF}}catch(jF){return Yj._error("Error parsing AVC SPS:",jF),null}},dj=FF=>{const jF=BF(FF);FF.skipBits(4),FF.skipBits(4);for(let pF=0;pF<=jF;pF++)BF(FF),BF(FF),FF.skipBits(1);FF.skipBits(5),FF.skipBits(5),FF.skipBits(5),FF.skipBits(5)},nj=FF=>FF>>1&63,Bj=FF=>{try{const jF=[],pF=[],HF=[],oF=[];for(const KF of Tj(FF)){const vF=FF.subarray(KF.offset,KF.offset+KF.length),WF=nj(vF[0]);WF===Mj.VPS_NUT?jF.push(vF):WF===Mj.SPS_NUT?pF.push(vF):WF===Mj.PPS_NUT?HF.push(vF):WF!==Mj.PREFIX_SEI_NUT&&WF!==Mj.SUFFIX_SEI_NUT||oF.push(vF)}if(0===pF.length||0===HF.length)return null;const vF=(FF=>{try{const jF=new Zj(xj(FF));jF.skipBits(16),jF.readBits(4);const pF=jF.readBits(3),HF=jF.readBits(1),{general_profile_space:oF,general_tier_flag:vF,general_profile_idc:WF,general_profile_compatibility_flags:tF,general_constraint_indicator_flags:KF,general_level_idc:zF}=Aj(jF,pF);BF(jF);const CF=BF(jF);let qF=0;3===CF&&(qF=jF.readBits(1));const gF=BF(jF),iF=BF(jF);let lF=gF,sF=iF;if(jF.readBits(1)){const FF=BF(jF),pF=BF(jF),HF=BF(jF),oF=BF(jF);let vF=1,WF=1;const tF=0===qF?CF:0;1===tF?(vF=2,WF=2):2===tF&&(vF=2,WF=1),lF-=(FF+pF)*vF,sF-=(HF+oF)*WF}const ZF=BF(jF),yF=BF(jF);BF(jF);const JF=jF.readBits(1);let RF=0;for(let FF=JF?0:pF;FF<=pF;FF++)BF(jF),RF=BF(jF),BF(jF);BF(jF),BF(jF),BF(jF),BF(jF),BF(jF),BF(jF),jF.readBits(1)&&jF.readBits(1)&&Uj(jF),jF.skipBits(1),jF.skipBits(1),jF.readBits(1)&&(jF.skipBits(4),jF.skipBits(4),BF(jF),BF(jF),jF.skipBits(1));const DF=BF(jF);if(ej(jF,DF),jF.readBits(1)){const FF=BF(jF);for(let pF=0;pF<FF;pF++)BF(jF),jF.skipBits(1)}jF.skipBits(1),jF.skipBits(1);let hF=2,bF=2,OF=2,YF=0,XF=0,QF={num:1,den:1};if(jF.readBits(1)){const FF=Sj(jF,pF);QF=FF.pixelAspectRatio,hF=FF.colourPrimaries,bF=FF.transferCharacteristics,OF=FF.matrixCoefficients,YF=FF.fullRangeFlag,XF=FF.minSpatialSegmentationIdc}return{displayWidth:lF,displayHeight:sF,pixelAspectRatio:QF,colourPrimaries:hF,transferCharacteristics:bF,matrixCoefficients:OF,fullRangeFlag:YF,maxDecFrameBuffering:RF+1,spsMaxSubLayersMinus1:pF,spsTemporalIdNestingFlag:HF,generalProfileSpace:oF,generalTierFlag:vF,generalProfileIdc:WF,generalProfileCompatibilityFlags:tF,generalConstraintIndicatorFlags:KF,generalLevelIdc:zF,chromaFormatIdc:CF,bitDepthLumaMinus8:ZF,bitDepthChromaMinus8:yF,minSpatialSegmentationIdc:XF}}catch(jF){return Yj._error("Error parsing HEVC SPS:",jF),null}})(pF[0]);if(!vF)return null;let WF=0;if(HF.length>0){const FF=HF[0],jF=new Zj(xj(FF));jF.skipBits(16),BF(jF),BF(jF),jF.skipBits(1),jF.skipBits(1),jF.skipBits(3),jF.skipBits(1),jF.skipBits(1),BF(jF),BF(jF),AF(jF),jF.skipBits(1),jF.skipBits(1),jF.readBits(1)&&BF(jF),AF(jF),AF(jF),jF.skipBits(1),jF.skipBits(1),jF.skipBits(1),jF.skipBits(1);const pF=jF.readBits(1),oF=jF.readBits(1);WF=pF||oF?pF&&!oF?2:!pF&&oF?3:0:0}const tF=[...jF.length?[{arrayCompleteness:1,nalUnitType:Mj.VPS_NUT,nalUnits:jF}]:[],...pF.length?[{arrayCompleteness:1,nalUnitType:Mj.SPS_NUT,nalUnits:pF}]:[],...HF.length?[{arrayCompleteness:1,nalUnitType:Mj.PPS_NUT,nalUnits:HF}]:[],...oF.length?[{arrayCompleteness:1,nalUnitType:nj(oF[0][0]),nalUnits:oF}]:[]];return{configurationVersion:1,generalProfileSpace:vF.generalProfileSpace,generalTierFlag:vF.generalTierFlag,generalProfileIdc:vF.generalProfileIdc,generalProfileCompatibilityFlags:vF.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:vF.generalConstraintIndicatorFlags,generalLevelIdc:vF.generalLevelIdc,minSpatialSegmentationIdc:vF.minSpatialSegmentationIdc,parallelismType:WF,chromaFormatIdc:vF.chromaFormatIdc,bitDepthLumaMinus8:vF.bitDepthLumaMinus8,bitDepthChromaMinus8:vF.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:vF.spsMaxSubLayersMinus1+1,temporalIdNested:vF.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:tF}}catch(jF){return Yj._error("Error building HEVC Decoder Configuration Record:",jF),null}},Aj=(FF,jF)=>{const pF=FF.readBits(2),HF=FF.readBits(1),oF=FF.readBits(5);let vF=0;for(let CF=0;CF<32;CF++)vF=vF<<1|FF.readBits(1);const WF=new Uint8Array(6);for(let CF=0;CF<6;CF++)WF[CF]=FF.readBits(8);const tF=FF.readBits(8),KF=[],zF=[];for(let CF=0;CF<jF;CF++)KF.push(FF.readBits(1)),zF.push(FF.readBits(1));if(jF>0)for(let CF=jF;CF<8;CF++)FF.skipBits(2);for(let CF=0;CF<jF;CF++)KF[CF]&&FF.skipBits(88),zF[CF]&&FF.skipBits(8);return{general_profile_space:pF,general_tier_flag:HF,general_profile_idc:oF,general_profile_compatibility_flags:vF,general_constraint_indicator_flags:WF,general_level_idc:tF}},Uj=FF=>{for(let jF=0;jF<4;jF++)for(let pF=0;pF<(3===jF?2:6);pF++){if(FF.readBits(1)){const pF=Math.min(64,1<<4+(jF<<1));jF>1&&AF(FF);for(let jF=0;jF<pF;jF++)AF(FF)}else BF(FF)}},ej=(FF,jF)=>{const pF=[];for(let HF=0;HF<jF;HF++)pF[HF]=Gj(FF,HF,jF,pF)},Gj=(FF,jF,pF,HF)=>{let oF=0,vF=0,WF=0;if(0!==jF&&(vF=FF.readBits(1)),vF){if(jF===pF){WF=jF-(BF(FF)+1)}else WF=jF-1;FF.readBits(1),BF(FF);const vF=HF[WF]??0;for(let jF=0;jF<=vF;jF++){FF.readBits(1)||FF.readBits(1)}oF=HF[WF]}else{const jF=BF(FF),pF=BF(FF);for(let HF=0;HF<jF;HF++)BF(FF),FF.readBits(1);for(let HF=0;HF<pF;HF++)BF(FF),FF.readBits(1);oF=jF+pF}return oF},Sj=(FF,jF)=>{let pF=2,HF=2,oF=2,vF=0,WF=0,tF={num:1,den:1};if(FF.readBits(1)){const jF=FF.readBits(8);if(255===jF)tF={num:FF.readBits(16),den:FF.readBits(16)};else{const FF=Vj[jF];FF&&(tF=FF)}}return FF.readBits(1)&&FF.readBits(1),FF.readBits(1)&&(FF.readBits(3),vF=FF.readBits(1),FF.readBits(1)&&(pF=FF.readBits(8),HF=FF.readBits(8),oF=FF.readBits(8))),FF.readBits(1)&&(BF(FF),BF(FF)),FF.readBits(1),FF.readBits(1),FF.readBits(1),FF.readBits(1)&&(BF(FF),BF(FF),BF(FF),BF(FF)),FF.readBits(1)&&(FF.readBits(32),FF.readBits(32),FF.readBits(1)&&BF(FF),FF.readBits(1)&&wj(FF,!0,jF)),FF.readBits(1)&&(FF.readBits(1),FF.readBits(1),FF.readBits(1),WF=BF(FF),BF(FF),BF(FF),BF(FF),BF(FF)),{pixelAspectRatio:tF,colourPrimaries:pF,transferCharacteristics:HF,matrixCoefficients:oF,fullRangeFlag:vF,minSpatialSegmentationIdc:WF}},wj=(FF,jF,pF)=>{let HF=!1,oF=!1,vF=!1;jF&&(HF=1===FF.readBits(1),oF=1===FF.readBits(1),(HF||oF)&&(vF=1===FF.readBits(1),vF&&(FF.readBits(8),FF.readBits(5),FF.readBits(1),FF.readBits(5)),FF.readBits(4),FF.readBits(4),vF&&FF.readBits(4),FF.readBits(5),FF.readBits(5),FF.readBits(5)));for(let WF=0;WF<=pF;WF++){let jF=!0;1===FF.readBits(1)||(jF=1===FF.readBits(1));let pF=!1;jF?BF(FF):pF=1===FF.readBits(1);let WF=1;if(!pF){WF=BF(FF)+1}HF&&cj(FF,WF,vF),oF&&cj(FF,WF,vF)}},cj=(FF,jF,pF)=>{for(let HF=0;HF<jF;HF++)BF(FF),BF(FF),pF&&(BF(FF),BF(FF)),FF.readBits(1)};var uj;!function(FF){FF[FF.audAllowed=0]="audAllowed",FF[FF.beforeFirstVcl=1]="beforeFirstVcl",FF[FF.afterFirstVcl=2]="afterFirstVcl",FF[FF.eoBitstreamAllowed=3]="eoBitstreamAllowed",FF[FF.noMoreDataAllowed=4]="noMoreDataAllowed"}(uj||(uj={}));const rj=FF=>{const jF=eF(FF),pF=jF.getUint8(9),HF=jF.getUint16(10,!0),oF=jF.getUint32(12,!0),vF=jF.getInt16(16,!0),WF=jF.getUint8(18);let tF=null;return WF&&(tF=FF.subarray(19,21+pF)),{outputChannelCount:pF,preSkip:HF,inputSampleRate:oF,outputGain:vF,channelMappingFamily:WF,channelMappingTable:tF}};var kj;!function(FF){FF[FF.STREAMINFO=0]="STREAMINFO",FF[FF.VORBIS_COMMENT=4]="VORBIS_COMMENT",FF[FF.PICTURE=6]="PICTURE"}(kj||(kj={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const Pj=[1,2,3,6],Nj=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],Fp=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],jp=[16,16,20,20,0,24,24,0],pp=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Hp=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],op=[32e3,44100,48e3,0],vp=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Wp=[512,1024,2048,4096],tp=FF=>{const jF=Kp(FF),pF=eF(FF);let HF=jF?4*Math.ceil(jF.frameSize/4):0,oF=null;for(;HF+4<=FF.length&&1683496997===pF.getUint32(HF);){const jF=zp(FF.subarray(HF));if(!jF)break;oF??=jF,HF+=jF.frameSize}if(jF)return{frameSize:oF?HF:jF.frameSize,sampleRate:jF.sampleRate,numberOfChannels:jF.numberOfChannels,sampleCount:jF.sampleCount,channelLayout:jF.channelLayout,pcmResolution:jF.pcmResolution,bitRate:jF.bitRate,core:jF,hasExtensions:null!==oF};if(!oF?.asset)return null;const{asset:vF}=oF;return{frameSize:HF,sampleRate:vF.sampleRate,numberOfChannels:vF.numberOfChannels,sampleCount:vF.sampleCount,channelLayout:vF.channelLayout,pcmResolution:vF.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Kp=FF=>{if(FF.length<18)return null;if(127!==FF[0]||254!==FF[1]||128!==FF[2]||1!==FF[3])return null;const jF=new Zj(FF);if(jF.skipBits(32),jF.skipBits(1),31!==jF.readBits(5))return null;const pF=jF.readBits(1),HF=jF.readBits(7)+1;if(HF%8!==0)return null;const oF=jF.readBits(14)+1;if(oF<96)return null;const vF=jF.readBits(6);if(vF>=pp.length)return null;const WF=Nj[jF.readBits(4)];if(0===WF)return null;const tF=Fp[jF.readBits(5)];if(0!==jF.readBits(1))return null;jF.skipBits(4),jF.skipBits(5);const KF=jF.readBits(2);if(3===KF)return null;jF.skipBits(1),pF&&jF.skipBits(16),jF.skipBits(7);const zF=jp[jF.readBits(3)];if(0===zF)return null;const CF=0!==KF;return{frameSize:oF,sampleRate:WF,numberOfChannels:pp[vF]+(CF?1:0),sampleCount:32*HF,channelLayout:Hp[vF]|(CF?8:0),amode:vF,lfePresent:CF,bitRate:tF,pcmResolution:zF}},zp=FF=>{if(FF.length<10)return null;if(100!==FF[0]||88!==FF[1]||32!==FF[2]||37!==FF[3])return null;const jF=new Zj(FF);jF.skipBits(32),jF.skipBits(8);const pF=jF.readBits(2),HF=jF.readBits(1),oF=8+4*HF,vF=16+4*HF;jF.skipBits(oF);const WF=jF.readBits(vF)+1,tF={frameSize:WF,asset:null};if(!jF.readBits(1))return tF;const KF=op[jF.readBits(2)],zF=512*(jF.readBits(3)+1);jF.readBits(1)&&jF.skipBits(36);const CF=jF.readBits(3)+1,qF=jF.readBits(3)+1,gF=[];for(let yF=0;yF<CF;yF++)gF.push(jF.readBits(pF+1));for(const yF of gF)jF.skipBits(8*Hj(yF));if(jF.readBits(1)){jF.skipBits(2);const FF=jF.readBits(2)+1<<2,pF=jF.readBits(2)+1;jF.skipBits(pF*FF)}for(let yF=0;yF<qF;yF++)jF.skipBits(vF);jF.skipBits(9),jF.skipBits(3),jF.readBits(1)&&jF.skipBits(4),jF.readBits(1)&&jF.skipBits(24),jF.readBits(1)&&jF.skipBits(8*(jF.readBits(10)+1));const iF=jF.readBits(5)+1,lF=vp[jF.readBits(4)],sF=jF.readBits(8)+1;let ZF=0;if(jF.readBits(1)&&(sF>2&&jF.skipBits(1),sF>6&&jF.skipBits(1),jF.readBits(1))){const FF=jF.readBits(2)+1<<2;ZF=jF.readBits(FF)}return 0===KF||jF.getBitsLeft()<0?tF:{frameSize:WF,asset:{sampleRate:lF,numberOfChannels:sF,sampleCount:Math.round(zF*lF/KF),channelLayout:ZF,pcmResolution:iF}}},Cp=FF=>{const jF=new Uint8Array(20),pF=eF(jF);pF.setUint32(0,FF.sampleRate),pF.setUint32(4,FF.bitRate),pF.setUint32(8,FF.bitRate),jF[12]=FF.pcmResolution;const HF=FF.core&&!FF.hasExtensions?1:0,oF=new Zj(jF);return oF.seekToByte(13),oF.writeBits(2,Math.max(Wp.indexOf(FF.sampleCount),0)),oF.writeBits(5,HF),oF.writeBits(1,FF.core?.lfePresent?1:0),oF.writeBits(6,FF.core?.amode??0),oF.writeBits(14,FF.core?FF.core.frameSize-1:0),oF.writeBits(1,0),oF.writeBits(3,0),oF.writeBits(16,FF.channelLayout),oF.writeBits(1,0),oF.writeBits(1,0),oF.writeBits(1,0),oF.writeBits(5,0),jF},qp=["avc","hevc","vp9","av1","vp8","prores"],gp=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],ip=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],lp=[...ip,...gp],sp=["webvtt"],Zp=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],yp=["ap4x","ap4h","apch","apcn","apcs","apco"],Jp=["dtsc","dtsh","dtsl","dtse"],Rp=FF=>{const jF=FF.split("."),pF=Number(jF[1]),HF=jF[2],oF=(pF<<5)+Number(HF.slice(0,-1)),vF="H"===HF.slice(-1)?1:0,WF=Number(jF[3]);return[129,oF,(vF<<7)+((8===WF?0:1)<<6)+((12===WF?1:0)<<5)+((jF[4]?Number(jF[4]):0)<<4)+((jF[5]?Number(jF[5][0]):1)<<3)+((jF[5]?Number(jF[5][1]):1)<<2)+(jF[5]?Number(jF[5][2]):0),0]},Dp=/^pcm-([usf])(\\d+)(be)?$/,hp=FF=>{if(LF(gp.includes(FF)),"ulaw"===FF)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===FF)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const jF=Dp.exec(FF);let pF;LF(jF),pF="u"===jF[1]?"unsigned":"s"===jF[1]?"signed":"float";return{dataType:pF,sampleSize:Number(jF[2])/8,littleEndian:"be"!==jF[3],silentValue:"pcm-u8"===FF?128:0}},bp=FF=>FF.startsWith("avc1")||FF.startsWith("avc3")?"avc":FF.startsWith("hev1")||FF.startsWith("hvc1")?"hevc":"vp8"===FF?"vp8":FF.startsWith("vp09")?"vp9":FF.startsWith("av01")?"av1":yp.includes(FF)?"prores":"mp3"===FF||"mp4a.69"===FF||"mp4a.6B"===FF||"mp4a.6b"===FF||"mp4a.40.34"===FF?"mp3":FF.startsWith("mp4a.40.")||"mp4a.67"===FF?"aac":"opus"===FF||"Opus"===FF?"opus":"vorbis"===FF?"vorbis":"flac"===FF?"flac":"ac-3"===FF||"ac3"===FF?"ac3":"ec-3"===FF||"eac3"===FF?"eac3":Jp.includes(FF)?"dts":"ulaw"===FF?"ulaw":"alaw"===FF?"alaw":Dp.test(FF)?FF:"webvtt"===FF?"webvtt":null,Op=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...yp],Yp=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,Xp=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,Qp=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,mp=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Ip=(FF,jF)=>{if(!FF)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof FF)throw new TypeError("Video chunk metadata must be an object.");if(!FF.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof FF.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof FF.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!Op.some((jF=>FF.decoderConfig.codec.startsWith(jF))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(FF.decoderConfig.codedWidth)||FF.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(FF.decoderConfig.codedHeight)||FF.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==FF.decoderConfig.displayAspectWidth&&(!Number.isInteger(FF.decoderConfig.displayAspectWidth)||FF.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==FF.decoderConfig.displayAspectHeight&&(!Number.isInteger(FF.decoderConfig.displayAspectHeight)||FF.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==FF.decoderConfig.displayAspectWidth!==(void 0!==FF.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==FF.decoderConfig.description&&!kF(FF.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==FF.decoderConfig.colorSpace){const{colorSpace:jF}=FF.decoderConfig;if("object"!==typeof jF)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const pF=Object.keys(wF);if(null!=jF.primaries&&!pF.includes(jF.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${pF.join(", ")}.`);const HF=Object.keys(cF);if(null!=jF.transfer&&!HF.includes(jF.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${HF.join(", ")}.`);const oF=Object.keys(uF);if(null!=jF.matrix&&!oF.includes(jF.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${oF.join(", ")}.`);if(null!=jF.fullRange&&"boolean"!==typeof jF.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(FF.decoderConfig.codec.startsWith("avc1")||FF.decoderConfig.codec.startsWith("avc3")){if(!Yp.test(FF.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(FF.decoderConfig.codec.startsWith("hev1")||FF.decoderConfig.codec.startsWith("hvc1")){if(!Xp.test(FF.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(FF.decoderConfig.codec.startsWith("vp8")){if("vp8"!==FF.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(FF.decoderConfig.codec.startsWith("vp09")){if(!Qp.test(FF.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(FF.decoderConfig.codec.startsWith("av01")){if(!mp.test(FF.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(yp.some((jF=>FF.decoderConfig.codec.startsWith(jF)))&&!yp.some((jF=>FF.decoderConfig.codec===jF)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${yp.join(", ")}.`);if(null!==jF&&bp(FF.decoderConfig.codec)!==jF)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${FF.decoderConfig.codec}\' does not fit to the track codec \'${jF}\'.`)},Mp=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Tp=(FF,jF)=>{if(!FF)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof FF)throw new TypeError("Audio chunk metadata must be an object.");if(!FF.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof FF.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof FF.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!Mp.some((jF=>FF.decoderConfig.codec.startsWith(jF))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(FF.decoderConfig.sampleRate)||FF.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(FF.decoderConfig.numberOfChannels)||FF.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==FF.decoderConfig.description&&!kF(FF.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(FF.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==FF.decoderConfig.codec&&"mp4a.6B"!==FF.decoderConfig.codec&&"mp4a.6b"!==FF.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(FF.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(FF.decoderConfig.codec.startsWith("mp3")||FF.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==FF.decoderConfig.codec&&"mp4a.69"!==FF.decoderConfig.codec&&"mp4a.6B"!==FF.decoderConfig.codec&&"mp4a.6b"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(FF.decoderConfig.codec.startsWith("opus")){if("opus"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(FF.decoderConfig.description&&FF.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(FF.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!FF.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(FF.decoderConfig.codec.startsWith("flac")){if("flac"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const jF=42;if(!FF.decoderConfig.description||FF.decoderConfig.description.byteLength<jF)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(FF.decoderConfig.codec.startsWith("ac-3")||FF.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(FF.decoderConfig.codec.startsWith("ec-3")||FF.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(FF.decoderConfig.codec.startsWith("dts")){if(!Jp.includes(FF.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Jp.join(", ")}.`)}else if((FF.decoderConfig.codec.startsWith("pcm")||FF.decoderConfig.codec.startsWith("ulaw")||FF.decoderConfig.codec.startsWith("alaw"))&&!gp.includes(FF.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${gp.join(", ")}).`);if(null!==jF&&bp(FF.decoderConfig.codec)!==jF)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${FF.decoderConfig.codec}\' does not fit to the track codec \'${jF}\'.`)},Lp=FF=>{if(!FF)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof FF)throw new TypeError("Subtitle metadata must be an object.");if(!FF.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof FF.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof FF.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var xp;!function(FF){FF[FF.FrameCount=1]="FrameCount",FF[FF.FileSize=2]="FileSize",FF[FF.Toc=4]="Toc"}(xp||(xp={}));class fp{constructor(FF,jF,pF,HF,oF){this.bytes=FF,this.view=jF,this.offset=pF,this.start=HF,this.end=oF,this.bufferPos=HF-pF}static tempFromBytes(FF){return new fp(FF,eF(FF),0,0,FF.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(FF){this.bufferPos=FF-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(FF){this.bufferPos+=FF}slice(FF){let jF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-FF;if(FF<this.start||FF+jF>this.end)throw new RangeError("Slicing outside of original slice.");return new fp(this.bytes,this.view,this.offset,FF,FF+jF)}}const ap=(FF,jF)=>{if(FF.filePos<FF.start||FF.filePos+jF>FF.end)throw new RangeError(`Tried reading [${FF.filePos}, ${FF.filePos+jF}), but slice is [${FF.start}, ${FF.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Vp=(FF,jF)=>{ap(FF,jF);const pF=FF.bytes.subarray(FF.bufferPos,FF.bufferPos+jF);return FF.bufferPos+=jF,pF};var Ep,dp;!function(FF){FF[FF.Unsynchronisation=128]="Unsynchronisation",FF[FF.ExtendedHeader=64]="ExtendedHeader",FF[FF.ExperimentalIndicator=32]="ExperimentalIndicator",FF[FF.Footer=16]="Footer"}(Ep||(Ep={})),function(FF){FF[FF.ISO_8859_1=0]="ISO_8859_1",FF[FF.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",FF[FF.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",FF[FF.UTF_8=3]="UTF_8"}(dp||(dp={}));class np{constructor(FF){this.mutex=new PF,this.trackTimestampInfo=new WeakMap,this.output=FF}onTrackClose(FF){}validateTimestamp(FF,jF,pF){let HF=this.trackTimestampInfo.get(FF);if(HF){if(pF&&(HF.maxTimestampBeforeLastKeyPacket=HF.maxTimestamp),null!==HF.maxTimestampBeforeLastKeyPacket&&jF<HF.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${jF}s, but largest timestamp is ${HF.maxTimestampBeforeLastKeyPacket}s.`);HF.maxTimestamp=Math.max(HF.maxTimestamp,jF)}else{if(!pF)throw new Error("First packet must be a key packet.");HF={maxTimestamp:jF,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(FF,HF)}}}const Bp=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const Ap=FF=>{const jF=Math.floor(FF/36e5),pF=Math.floor(FF%36e5/6e4),HF=Math.floor(FF%6e4/1e3),oF=FF%1e3;return jF.toString().padStart(2,"0")+":"+pF.toString().padStart(2,"0")+":"+HF.toString().padStart(2,"0")+"."+oF.toString().padStart(3,"0")};class Up{constructor(FF){this.writer=FF,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(FF){this.helperView.setUint32(0,FF,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(FF){this.helperView.setUint32(0,Math.floor(FF/2**32),!1),this.helperView.setUint32(4,FF,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(FF){for(let jF=0;jF<FF.length;jF++)this.helperView.setUint8(jF%8,FF.charCodeAt(jF)),jF%8===7&&this.writer.write(this.helper);FF.length%8!==0&&this.writer.write(this.helper.subarray(0,FF.length%8))}writeBox(FF){if(this.offsets.set(FF,this.writer.getPos()),FF.contents&&!FF.children)this.writeBoxHeader(FF,FF.size??FF.contents.byteLength+8),this.writer.write(FF.contents);else{const jF=this.writer.getPos();if(this.writeBoxHeader(FF,0),FF.contents&&this.writer.write(FF.contents),FF.children)for(const oF of FF.children)oF&&this.writeBox(oF);const pF=this.writer.getPos(),HF=FF.size??pF-jF;this.writer.seek(jF),this.writeBoxHeader(FF,HF),this.writer.seek(pF)}}writeBoxHeader(FF,jF){this.writeU32(FF.largeSize?1:jF),this.writeAscii(FF.type),FF.largeSize&&this.writeU64(jF)}measureBoxHeader(FF){return 8+(FF.largeSize?8:0)}patchBox(FF){const jF=this.offsets.get(FF);LF(void 0!==jF);const pF=this.writer.getPos();this.writer.seek(jF),this.writeBox(FF),this.writer.seek(pF)}measureBox(FF){if(FF.contents&&!FF.children){return this.measureBoxHeader(FF)+FF.contents.byteLength}{let jF=this.measureBoxHeader(FF);if(FF.contents&&(jF+=FF.contents.byteLength),FF.children)for(const pF of FF.children)pF&&(jF+=this.measureBox(pF));return jF}}}const ep=new Uint8Array(8),Gp=new DataView(ep.buffer),Sp=FF=>[(FF%256+256)%256],wp=FF=>(Gp.setUint16(0,FF,!1),[ep[0],ep[1]]),cp=FF=>(Gp.setInt16(0,FF,!1),[ep[0],ep[1]]),rp=FF=>(Gp.setUint32(0,FF,!1),[ep[1],ep[2],ep[3]]),kp=FF=>(Gp.setUint32(0,FF,!1),[ep[0],ep[1],ep[2],ep[3]]),Pp=FF=>(Gp.setInt32(0,FF,!1),[ep[0],ep[1],ep[2],ep[3]]),Np=FF=>(Gp.setUint32(0,Math.floor(FF/2**32),!1),Gp.setUint32(4,FF,!1),[ep[0],ep[1],ep[2],ep[3],ep[4],ep[5],ep[6],ep[7]]),FH=FF=>(Gp.setInt32(0,Math.floor(FF/2**32),!1),Gp.setUint32(4,FF,!1),[ep[0],ep[1],ep[2],ep[3],ep[4],ep[5],ep[6],ep[7]]),jH=FF=>(Gp.setInt16(0,256*FF,!1),[ep[0],ep[1]]),pH=FF=>(Gp.setInt32(0,65536*FF,!1),[ep[0],ep[1],ep[2],ep[3]]),HH=FF=>(Gp.setInt32(0,2**30*FF,!1),[ep[0],ep[1],ep[2],ep[3]]),oH=(FF,jF)=>{const pF=[];let HF=FF;do{let FF=127&HF;HF>>=7,pF.length>0&&(FF|=128),pF.push(FF),void 0!==jF&&jF--}while(HF>0||jF);return pF.reverse()},vH=function(FF){let jF=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const pF=Array(FF.length).fill(null).map(((jF,pF)=>FF.charCodeAt(pF)));return jF&&pF.push(0),pF},WH=FF=>[pH(FF[0]),pH(FF[1]),HH(FF[2]),pH(FF[3]),pH(FF[4]),HH(FF[5]),pH(FF[6]),pH(FF[7]),HH(FF[8])],tH=(FF,jF,pF)=>({type:FF,contents:jF&&new Uint8Array(jF.flat(10)),children:pF}),KH=(FF,jF,pF,HF,oF)=>tH(FF,[Sp(jF),rp(pF),HF??[]],oF),zH=()=>tH("styp",[vH("iso5"),kp(0),vH("iso5"),vH("iso6"),vH("mp41"),vH("cmfc"),vH("dash")]),CH=(FF,jF)=>{const pF=Math.max(0,FF.minWrittenTimestamp);let HF=Math.max(0,FF.maxWrittenEndTimestamp-pF);return Number.isFinite(HF)||(HF=0),KH("sidx",1,0,[kp(1),kp(Uo),Np(Go(pF,Uo)),Np(0),wp(0),wp(1),kp(2147483647&jF),kp(Go(HF,Uo)),kp(0)])},qH=FF=>({type:"mdat",largeSize:FF}),gH=FF=>tH("moov",void 0,[iH(FF.creationTime,FF.trackDatas),...FF.trackDatas.map((jF=>lH(jF,FF.creationTime))),FF.isFragmented?jo(FF.trackDatas):null,Zo(FF)]),iH=(FF,jF)=>{const pF=Math.max(0,...jF.map((FF=>Math.max(0,Go(So(FF),Uo)+Go(FF.startTimestampOffset??0,Uo))))),HF=Math.max(0,...jF.map((FF=>FF.track.id)))+1,oF=!nF(FF)||!nF(pF),vF=oF?Np:kp;return KH("mvhd",+oF,0,[vF(FF),vF(FF),kp(Uo),vF(pF),pH(1),jH(1),Array(10).fill(0),WH(fF),Array(24).fill(0),kp(HF)])},lH=(FF,jF)=>{const pF=eo(FF),HF=null!==FF.startTimestampOffset&&0!==FF.startTimestampOffset;return tH("trak",void 0,[sH(FF,jF),HF?ZH(FF):null,yH(FF,jF),void 0!==pF.name?tH("udta",void 0,[tH("name",[...SF.encode(pF.name)])]):null])},sH=(FF,jF)=>{const pF=Math.max(0,Go(So(FF),Uo)+Go(FF.startTimestampOffset??0,Uo)),HF=!nF(jF)||!nF(pF),oF=HF?Np:kp;let vF;if("video"===FF.type&&FF.track.metadata.transformationMatrix)vF=FF.track.metadata.transformationMatrix;else if("video"===FF.type){const{rotation:jF,flip:pF}=FF.track.metadata;vF=((FF,jF,pF)=>{const[HF,oF,,vF,WF]=FF,tF=Math.abs(HF)*jF+Math.abs(vF)*pF,KF=Math.abs(oF)*jF+Math.abs(WF)*pF;return EF(EF(VF(-jF/2,-pF/2),FF),VF(tF/2,KF/2))})(EF(aF(jF??0),[pF?-1:1,0,0,0,1,0,0,0,1]),FF.info.width,FF.info.height)}else vF=fF;let WF=2;!1!==FF.track.metadata.disposition?.default&&(WF|=1);const tF="video"===FF.type?0:"audio"===FF.type?1:"subtitle"===FF.type?2:Fj(FF);return KH("tkhd",+HF,WF,[oF(jF),oF(jF),kp(FF.track.id),kp(0),oF(pF),Array(8).fill(0),wp(0),wp(tF),jH("audio"===FF.type?1:0),wp(0),WH(vF),pH("video"===FF.type?FF.info.width:0),pH("video"===FF.type?FF.info.height:0)])},ZH=FF=>{const jF=FF.startTimestampOffset;if(LF(null!==jF),jF>0){const pF=Go(jF,Uo),HF=Go(So(FF),Uo),oF=!nF(pF)||!nF(HF),vF=oF?Np:kp,WF=oF?FH:Pp;return tH("edts",void 0,[KH("elst",oF?1:0,0,[kp(2),vF(pF),WF(-1),pH(1),vF(HF),WF(0),pH(1)])])}{const HF=Go(-jF,FF.timescale),oF=Math.max(0,Go(So(FF),Uo)+Go(jF,Uo)),vF=!((pF=HF)>=-(2**31)&&pF<2**31)||!nF(oF),WF=vF?Np:kp,tF=vF?FH:Pp;return tH("edts",void 0,[KH("elst",vF?1:0,0,[kp(1),WF(oF),tF(HF),pH(1)])])}var pF},yH=(FF,jF)=>tH("mdia",void 0,[JH(FF,jF),hH(!0,RH[FF.type],DH[FF.type]),bH(FF)]),JH=(FF,jF)=>{const pF=Go(So(FF),FF.timescale),HF=!nF(jF)||!nF(pF),oF=HF?Np:kp;return KH("mdhd",+HF,0,[oF(jF),oF(jF),kp(FF.timescale),oF(pF),wp(To(FF.track.metadata.languageCode??pj)),wp(0)])},RH={video:"vide",audio:"soun",subtitle:"text"},DH={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},hH=function(FF,jF,pF){let HF=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return KH("hdlr",0,0,[FF?vH("mhlr"):kp(0),vH(jF),vH(HF),kp(0),kp(0),vH(pF,!0)])},bH=FF=>tH("minf",void 0,[OH[FF.type](),YH(),mH(FF)]),OH={video:()=>KH("vmhd",0,1,[wp(0),wp(0),wp(0),wp(0)]),audio:()=>KH("smhd",0,0,[wp(0),wp(0)]),subtitle:()=>KH("nmhd",0,0)},YH=()=>tH("dinf",void 0,[XH()]),XH=()=>KH("dref",0,0,[kp(1)],[QH()]),QH=()=>KH("url ",0,1),mH=FF=>{const jF=FF.compositionTimeOffsetTable.length>1||FF.compositionTimeOffsetTable.some((FF=>0!==FF.sampleCompositionTimeOffset));return tH("stbl",void 0,[IH(FF),cH(FF),jF?NH(FF):null,jF?Fo(FF):null,rH(FF),kH(FF),PH(FF),uH(FF)])},IH=FF=>{let jF;if("video"===FF.type)jF=MH(Yo(FF.track.source._codec,FF.info.decoderConfig.codec),FF);else if("audio"===FF.type){const pF=Qo(FF.track.source._codec,FF.info.decoderConfig.codec,FF.muxer.isQuickTime);LF(pF),jF=aH(pF,FF)}else"subtitle"===FF.type&&(jF=wH(Io[FF.track.source._codec],FF));return LF(jF),KH("stsd",0,0,[kp(1)],[jF])},MH=(FF,jF)=>tH(FF,[Array(6).fill(0),wp(1),wp(0),wp(0),Array(12).fill(0),wp(jF.info.width),wp(jF.info.height),kp(4718592),kp(4718592),kp(0),wp(1),Sp(18),vH(mj),Array(13).fill(0),wp(jF.info.hasAlphaChannel?32:24),cp(65535)],[Xo[jF.track.source._codec]?.(jF)??null,LH(jF),rF(jF.info.decoderConfig.colorSpace)?null:xH(jF),TH(jF)]),TH=FF=>0===FF.avgBitrate&&0===FF.maxBitrate?null:tH("btrt",[kp(0),kp(FF.maxBitrate),kp(FF.avgBitrate)]),LH=FF=>FF.info.pixelAspectRatio.num===FF.info.pixelAspectRatio.den?null:tH("pasp",[kp(FF.info.pixelAspectRatio.num),kp(FF.info.pixelAspectRatio.den)]),xH=FF=>{const jF=FF.info.decoderConfig.colorSpace;return tH("colr",[vH(FF.muxer.isQuickTime?"nclc":"nclx"),wp(null!=jF?.primaries?wF[jF.primaries]:2),wp(null!=jF?.transfer?cF[jF.transfer]:2),wp(null!=jF?.matrix?uF[jF.matrix]:2),FF.muxer.isQuickTime?[]:Sp((jF?.fullRange?1:0)<<7)])},fH=FF=>{if(!FF.info.decoderConfig)return null;const jF=FF.info.decoderConfig,pF=jF.codec.split("."),HF=Number(pF[1]),oF=Number(pF[2]),vF=(Number(pF[3])<<4)+((pF[4]?Number(pF[4]):1)<<1)+(pF[8]?Number(pF[8]):Number(jF.colorSpace?.fullRange??0)),WF=pF[5]?Number(pF[5]):jF.colorSpace?.primaries?wF[jF.colorSpace.primaries]:1,tF=pF[6]?Number(pF[6]):jF.colorSpace?.transfer?cF[jF.colorSpace.transfer]:1,KF=pF[7]?Number(pF[7]):jF.colorSpace?.matrix?uF[jF.colorSpace.matrix]:1;return KH("vpcC",1,0,[Sp(HF),Sp(oF),Sp(vF),Sp(WF),Sp(tF),Sp(KF),wp(0)])},aH=(FF,jF)=>{let pF,HF=0,oF=16;const vF=gp.includes(jF.track.source._codec);if(vF){const FF=jF.track.source._codec,{sampleSize:pF}=hp(FF);oF=8*pF,oF>16&&(HF=1)}if(jF.muxer.isQuickTime&&(HF=1),0===HF)pF=[Array(6).fill(0),wp(1),wp(HF),wp(0),kp(0),wp(jF.info.numberOfChannels),wp(oF),wp(0),wp(0),wp(jF.info.sampleRate<65536?jF.info.sampleRate:0),wp(0)];else{const FF=vF?0:-2;pF=[Array(6).fill(0),wp(1),wp(HF),wp(0),kp(0),wp(jF.info.numberOfChannels),wp(Math.min(oF,16)),cp(FF),wp(0),wp(jF.info.sampleRate<65536?jF.info.sampleRate:0),wp(0),vF?[kp(1),kp(oF/8),kp(jF.info.numberOfChannels*oF/8)]:[kp(0),kp(0),kp(0)],kp(2)]}return tH(FF,pF,[mo(jF.track.source._codec,jF.muxer.isQuickTime)?.(jF)??null,TH(jF)])},VH=FF=>{let jF;switch(FF.track.source._codec){case"aac":jF=64;break;case"mp3":jF=107;break;case"vorbis":jF=221;break;default:throw new Error(`Unhandled audio codec: ${FF.track.source._codec}`)}let pF=[...Sp(jF),...Sp(21),...rp(0),...kp(FF.maxBitrate),...kp(FF.avgBitrate)];if(FF.info.decoderConfig.description){const jF=UF(FF.info.decoderConfig.description);pF=[...pF,...Sp(5),...oH(jF.byteLength),...jF]}return pF=[...wp(1),...Sp(0),...Sp(4),...oH(pF.length),...pF,...Sp(6),...Sp(1),...Sp(2)],pF=[...Sp(3),...oH(pF.length),...pF],KH("esds",0,0,pF)},EH=FF=>tH("wave",void 0,[dH(FF),nH(FF),tH("\\0\\0\\0\\0")]),dH=FF=>tH("frma",[vH(Qo(FF.track.source._codec,FF.info.decoderConfig.codec,FF.muxer.isQuickTime))]),nH=FF=>{const{littleEndian:jF}=hp(FF.track.source._codec);return tH("enda",[wp(+jF)])},BH=FF=>{let jF=FF.info.numberOfChannels,pF=3840,HF=FF.info.sampleRate,oF=0,vF=0,WF=new Uint8Array(0);const tF=FF.info.decoderConfig?.description;if(tF){LF(tF.byteLength>=18);const FF=UF(tF),KF=rj(FF);jF=KF.outputChannelCount,pF=KF.preSkip,HF=KF.inputSampleRate,oF=KF.outputGain,vF=KF.channelMappingFamily,KF.channelMappingTable&&(WF=KF.channelMappingTable)}return tH("dOps",[Sp(0),Sp(jF),wp(pF),kp(HF),cp(oF),Sp(vF),...WF])},AH=FF=>{const jF=FF.info.decoderConfig?.description;LF(jF);const pF=UF(jF);return KH("dfLa",0,0,[...pF.subarray(4)])},UH=FF=>{const{littleEndian:jF,sampleSize:pF}=hp(FF.track.source._codec);return KH("pcmC",0,0,[Sp(+jF),Sp(8*pF)])},eH=FF=>{LF(FF.info.primingPacket);const jF=(FF=>{if(FF.length<7)return null;if(11!==FF[0]||119!==FF[1])return null;const jF=new Zj(FF);jF.skipBits(16),jF.skipBits(16);const pF=jF.readBits(2);if(3===pF)return null;const HF=jF.readBits(6),oF=jF.readBits(5);if(oF>8)return null;const vF=jF.readBits(3),WF=jF.readBits(3);return 0!==(1&WF)&&1!==WF&&jF.skipBits(2),0!==(4&WF)&&jF.skipBits(2),2===WF&&jF.skipBits(2),{fscod:pF,bsid:oF,bsmod:vF,acmod:WF,lfeon:jF.readBits(1),bitRateCode:Math.floor(HF/2)}})(FF.info.primingPacket.data);if(!jF)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const pF=new Uint8Array(3),HF=new Zj(pF);return HF.writeBits(2,jF.fscod),HF.writeBits(5,jF.bsid),HF.writeBits(3,jF.bsmod),HF.writeBits(3,jF.acmod),HF.writeBits(1,jF.lfeon),HF.writeBits(5,jF.bitRateCode),HF.writeBits(5,0),tH("dac3",[...pF])},GH=FF=>{LF(FF.info.primingPacket);const jF=(FF=>{if(FF.length<6)return null;if(11!==FF[0]||119!==FF[1])return null;const jF=new Zj(FF);jF.skipBits(16);const pF=jF.readBits(2);if(jF.skipBits(3),0!==pF&&2!==pF)return null;const HF=jF.readBits(11),oF=jF.readBits(2);let vF,WF=0;3===oF?(WF=jF.readBits(2),vF=3):vF=jF.readBits(2);const tF=jF.readBits(3),KF=jF.readBits(1),zF=jF.readBits(5);if(zF<11||zF>16)return null;const CF=Pj[vF];let qF;return qF=oF<3?Xj[oF]/1e3:Qj[WF]/1e3,{dataRate:Math.round((HF+1)*qF/(16*CF)),substreams:[{fscod:oF,fscod2:WF,bsid:zF,bsmod:0,acmod:tF,lfeon:KF,numDepSub:0,chanLoc:0}]}})(FF.info.primingPacket.data);if(!jF)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let pF=16;for(const WF of jF.substreams)pF+=23,WF.numDepSub>0?pF+=9:pF+=1;const HF=Math.ceil(pF/8),oF=new Uint8Array(HF),vF=new Zj(oF);vF.writeBits(13,jF.dataRate),vF.writeBits(3,jF.substreams.length-1);for(const WF of jF.substreams)vF.writeBits(2,WF.fscod),vF.writeBits(5,WF.bsid),vF.writeBits(1,0),vF.writeBits(1,0),vF.writeBits(3,WF.bsmod),vF.writeBits(3,WF.acmod),vF.writeBits(1,WF.lfeon),vF.writeBits(3,0),vF.writeBits(4,WF.numDepSub),WF.numDepSub>0?vF.writeBits(9,WF.chanLoc):vF.writeBits(1,0);return tH("dec3",[...oF])},SH=FF=>{LF(FF.info.primingPacket);const jF=tp(FF.info.primingPacket.data);if(!jF)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return tH("ddts",[...Cp(jF)])},wH=(FF,jF)=>tH(FF,[Array(6).fill(0),wp(1)],[Mo[jF.track.source._codec](jF),TH(jF)]),cH=FF=>KH("stts",0,0,[kp(FF.timeToSampleTable.length),FF.timeToSampleTable.map((FF=>[kp(FF.sampleCount),kp(FF.sampleDelta)]))]),uH=FF=>{if(FF.samples.every((FF=>"key"===FF.type)))return null;const jF=[...FF.samples.entries()].filter((FF=>{let[,jF]=FF;return"key"===jF.type}));return KH("stss",0,0,[kp(jF.length),jF.map((FF=>{let[jF]=FF;return kp(jF+1)}))])},rH=FF=>KH("stsc",0,0,[kp(FF.compactlyCodedChunkTable.length),FF.compactlyCodedChunkTable.map((FF=>[kp(FF.firstChunk),kp(FF.samplesPerChunk),kp(1)]))]),kH=FF=>{if("audio"===FF.type&&FF.info.requiresPcmTransformation){const{sampleSize:jF}=hp(FF.track.source._codec);return KH("stsz",0,0,[kp(jF*FF.info.numberOfChannels),kp(FF.samples.reduce(((jF,pF)=>jF+Go(pF.duration,FF.timescale)),0))])}return KH("stsz",0,0,[kp(0),kp(FF.samples.length),FF.samples.map((FF=>kp(FF.size)))])},PH=FF=>FF.finalizedChunks.length>0&&dF(FF.finalizedChunks).offset>=2**32?KH("co64",0,0,[kp(FF.finalizedChunks.length),FF.finalizedChunks.map((FF=>Np(FF.offset)))]):KH("stco",0,0,[kp(FF.finalizedChunks.length),FF.finalizedChunks.map((FF=>kp(FF.offset)))]),NH=FF=>KH("ctts",1,0,[kp(FF.compositionTimeOffsetTable.length),FF.compositionTimeOffsetTable.map((FF=>[kp(FF.sampleCount),Pp(FF.sampleCompositionTimeOffset)]))]),Fo=FF=>{let jF=1/0,pF=-1/0,HF=1/0,oF=-1/0;LF(FF.compositionTimeOffsetTable.length>0),LF(FF.samples.length>0);for(let WF=0;WF<FF.compositionTimeOffsetTable.length;WF++){const HF=FF.compositionTimeOffsetTable[WF];jF=Math.min(jF,HF.sampleCompositionTimeOffset),pF=Math.max(pF,HF.sampleCompositionTimeOffset)}for(let WF=0;WF<FF.samples.length;WF++){const jF=FF.samples[WF];HF=Math.min(HF,Go(jF.timestamp,FF.timescale)),oF=Math.max(oF,Go(jF.timestamp+jF.duration,FF.timescale))}const vF=Math.max(-jF,0);return oF>=2**31?null:KH("cslg",0,0,[Pp(vF),Pp(jF),Pp(pF),Pp(HF),Pp(oF)])},jo=FF=>tH("mvex",void 0,FF.map(po)),po=FF=>KH("trex",0,0,[kp(FF.track.id),kp(1),kp(0),kp(0),kp(0)]),Ho=(FF,jF)=>tH("moof",void 0,[oo(FF),...jF.map(Wo)]),oo=FF=>KH("mfhd",0,0,[kp(FF)]),vo=FF=>{let jF=0,pF=0;const HF="delta"===FF.type;return pF|=+HF,jF|=HF?1:2,jF<<24|pF<<16},Wo=FF=>tH("traf",void 0,[to(FF),Ko(FF),zo(FF)]),to=FF=>{LF(FF.currentChunk);let jF=0;jF|=8,jF|=16,jF|=32,jF|=131072;const pF=FF.currentChunk.samples[1]??FF.currentChunk.samples[0],HF={duration:pF.timescaleUnitsToNextSample,size:pF.size,flags:vo(pF)};return KH("tfhd",0,131128,[kp(FF.track.id),kp(HF.duration),kp(HF.size),kp(HF.flags)])},Ko=FF=>(LF(FF.currentChunk),KH("tfdt",1,0,[Np(Go(FF.currentChunk.startTimestamp,FF.timescale))])),zo=FF=>{LF(FF.currentChunk);const jF=FF.currentChunk.samples.map((FF=>FF.timescaleUnitsToNextSample)),pF=FF.currentChunk.samples.map((FF=>FF.size)),HF=FF.currentChunk.samples.map(vo),oF=FF.currentChunk.samples.map((jF=>Go(jF.timestamp-jF.decodeTimestamp,FF.timescale))),vF=new Set(jF),WF=new Set(pF),tF=new Set(HF),KF=new Set(oF),zF=2===tF.size&&HF[0]!==HF[1],CF=vF.size>1,qF=WF.size>1,gF=!zF&&tF.size>1,iF=KF.size>1||[...KF].some((FF=>0!==FF));let lF=0;return lF|=1,lF|=4*+zF,lF|=256*+CF,lF|=512*+qF,lF|=1024*+gF,lF|=2048*+iF,KH("trun",1,lF,[kp(FF.currentChunk.samples.length),kp(FF.currentChunk.offset-FF.currentChunk.moofOffset||0),zF?kp(HF[0]):[],FF.currentChunk.samples.map(((FF,vF)=>[CF?kp(jF[vF]):[],qF?kp(pF[vF]):[],gF?kp(HF[vF]):[],iF?Pp(oF[vF]):[]]))])},Co=FF=>KH("tfra",1,0,[kp(FF.track.id),kp(63),kp(FF.finalizedChunks.length),FF.finalizedChunks.map((jF=>[Np(Go(jF.samples[0].timestamp,FF.timescale)),Np(jF.moofOffset),kp(jF.trafIndex+1),kp(1),kp(1)]))]),qo=()=>KH("mfro",0,0,[kp(0)]),go=()=>tH("vtte"),io=(FF,jF,pF,HF,oF)=>tH("vttc",void 0,[null!==oF?tH("vsid",[Pp(oF)]):null,null!==pF?tH("iden",[...SF.encode(pF)]):null,null!==jF?tH("ctim",[...SF.encode(Ap(jF))]):null,null!==HF?tH("sttg",[...SF.encode(HF)]):null,tH("payl",[...SF.encode(FF)])]),so=FF=>tH("vtta",[...SF.encode(FF)]),Zo=FF=>{const jF=[],pF=FF.format._options.metadataFormat??"auto",HF=FF.output._metadataTags;if("mdir"===pF||"auto"===pF&&!FF.isQuickTime){const FF=ho(HF);FF&&jF.push(FF)}else if("mdta"===pF){const FF=bo(HF);FF&&jF.push(FF)}else("udta"===pF||"auto"===pF&&FF.isQuickTime)&&yo(jF,FF.output._metadataTags);return 0===jF.length?null:tH("udta",void 0,jF)},yo=(FF,jF)=>{for(const{key:pF,value:HF}of Kj(jF))switch(pF){case"title":FF.push(Jo("\\xa9nam",HF));break;case"description":FF.push(Jo("\\xa9des",HF));break;case"artist":FF.push(Jo("\\xa9ART",HF));break;case"album":FF.push(Jo("\\xa9alb",HF));break;case"albumArtist":FF.push(Jo("albr",HF));break;case"genre":FF.push(Jo("\\xa9gen",HF));break;case"date":FF.push(Jo("\\xa9day",HF.toISOString().slice(0,10)));break;case"comment":FF.push(Jo("\\xa9cmt",HF));break;case"lyrics":FF.push(Jo("\\xa9lyr",HF));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Fj(pF)}if(jF.raw)for(const pF in jF.raw){const HF=jF.raw[pF];null==HF||4!==pF.length||FF.some((FF=>FF.type===pF))||("string"===typeof HF?FF.push(Jo(pF,HF)):HF instanceof Uint8Array&&FF.push(tH(pF,Array.from(HF))))}},Jo=(FF,jF)=>{const pF=SF.encode(jF);return tH(FF,[wp(pF.length),wp(To("und")),Array.from(pF)])},Ro={"image/jpeg":13,"image/png":14,"image/bmp":27},Do=(FF,jF)=>{const pF=[];for(const{key:HF,value:oF}of Kj(FF))switch(HF){case"title":pF.push({key:jF?"title":"\\xa9nam",value:Oo(oF)});break;case"description":pF.push({key:jF?"description":"\\xa9des",value:Oo(oF)});break;case"artist":pF.push({key:jF?"artist":"\\xa9ART",value:Oo(oF)});break;case"album":pF.push({key:jF?"album":"\\xa9alb",value:Oo(oF)});break;case"albumArtist":pF.push({key:jF?"album_artist":"aART",value:Oo(oF)});break;case"comment":pF.push({key:jF?"comment":"\\xa9cmt",value:Oo(oF)});break;case"genre":pF.push({key:jF?"genre":"\\xa9gen",value:Oo(oF)});break;case"beatsPerMinute":jF||pF.push({key:"tmpo",value:tH("data",[kp(21),kp(0),wp(oF)])});break;case"lyrics":pF.push({key:jF?"lyrics":"\\xa9lyr",value:Oo(oF)});break;case"date":pF.push({key:jF?"date":"\\xa9day",value:Oo(oF.toISOString().slice(0,10))});break;case"images":for(const FF of oF)"coverFront"===FF.kind&&pF.push({key:"covr",value:tH("data",[kp(Ro[FF.mimeType]??0),kp(0),Array.from(FF.data)])});break;case"trackNumber":if(jF){const jF=void 0!==FF.tracksTotal?`${oF}/${FF.tracksTotal}`:oF.toString();pF.push({key:"track",value:Oo(jF)})}else pF.push({key:"trkn",value:tH("data",[kp(0),kp(0),wp(0),wp(oF),wp(FF.tracksTotal??0),wp(0)])});break;case"discNumber":jF||pF.push({key:"disc",value:tH("data",[kp(0),kp(0),wp(0),wp(oF),wp(FF.discsTotal??0),wp(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:Fj(HF)}if(FF.raw)for(const HF in FF.raw){const oF=FF.raw[HF];null==oF||!jF&&4!==HF.length||pF.some((FF=>FF.key===HF))||("string"===typeof oF?pF.push({key:HF,value:Oo(oF)}):oF instanceof Uint8Array?pF.push({key:HF,value:tH("data",[kp(0),kp(0),Array.from(oF)])}):oF instanceof lj&&pF.push({key:HF,value:tH("data",[kp(Ro[oF.mimeType]??0),kp(0),Array.from(oF.data)])}))}return pF},ho=FF=>{const jF=Do(FF,!1);return 0===jF.length?null:KH("meta",0,0,void 0,[hH(!1,"mdir","","appl"),tH("ilst",void 0,jF.map((FF=>tH(FF.key,void 0,[FF.value]))))])},bo=FF=>{const jF=Do(FF,!0);return 0===jF.length?null:tH("meta",void 0,[hH(!1,"mdta",""),KH("keys",0,0,[kp(jF.length)],jF.map((FF=>tH("mdta",[...SF.encode(FF.key)])))),tH("ilst",void 0,jF.map(((FF,jF)=>{const pF=String.fromCharCode(...kp(jF+1));return tH(pF,void 0,[FF.value])})))])},Oo=FF=>tH("data",[kp(1),kp(0),...SF.encode(FF)]),Yo=(FF,jF)=>{switch(FF){case"avc":return jF.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return jF}},Xo={avc:FF=>FF.info.decoderConfig&&tH("avcC",[...UF(FF.info.decoderConfig.description)]),hevc:FF=>FF.info.decoderConfig&&tH("hvcC",[...UF(FF.info.decoderConfig.description)]),vp8:fH,vp9:fH,av1:FF=>tH("av1C",Rp(FF.info.decoderConfig.codec)),prores:null},Qo=(FF,jF,pF)=>{switch(FF){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return jF}if(pF)switch(FF){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(FF){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},mo=(FF,jF)=>{switch(FF){case"aac":case"mp3":case"vorbis":return VH;case"opus":return BH;case"flac":return AH;case"ac3":return eH;case"eac3":return GH;case"dts":return SH}if(jF)switch(FF){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return EH}else switch(FF){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return UH}return null},Io={webvtt:"wvtt"},Mo={webvtt:FF=>tH("vttC",[...SF.encode(FF.info.config.description)])},To=FF=>{LF(3===FF.length);let jF=0;for(let pF=0;pF<3;pF++)jF<<=5,jF+=FF.charCodeAt(pF)-96;return jF};class Lo{constructor(FF,jF){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,FF._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=FF,FF._setMonotonicity(jF),FF._writerAcquired=!0}start(){LF(!this.started),this.target._start(),this.started=!0}write(FF){LF(this.started&&!this.finalized),this.maybeTrackWrites(FF),this.target._write(FF,this.pos),this.pos+=FF.byteLength}seek(FF){this.pos=FF}getPos(){return this.pos}async flush(){return LF(this.started&&!this.finalized),this.target._flush()}async finalize(){LF(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(FF){if(!this.trackedWrites)return;let jF=this.getPos();if(jF<this.trackedStart){if(jF+FF.byteLength<=this.trackedStart)return;FF=FF.subarray(this.trackedStart-jF),jF=0}const pF=jF+FF.byteLength-this.trackedStart;let HF=this.trackedWrites.byteLength;for(;HF<pF;)HF*=2;if(HF!==this.trackedWrites.byteLength){const FF=new Uint8Array(HF);FF.set(this.trackedWrites,0),this.trackedWrites=FF}this.trackedWrites.set(FF,jF-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,jF+FF.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const FF={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,FF}}pF(14);class xo extends gj{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(FF){!1!==this._monotonicity&&(this._monotonicity=FF)}_dispatchWrite(FF,jF){this.onwrite?.(FF,jF),this._emit("write",{start:FF,end:jF})}slice(FF){if(!Number.isInteger(FF)||FF<0)throw new TypeError("offset must be a non-negative integer.");return new no(this,FF)}}const fo=65536,ao=2**32;class Vo extends xo{constructor(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!FF||"object"!==typeof FF)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==FF.onFinalize&&"function"!==typeof FF.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=FF,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(fo,{maxByteLength:ao})}catch{this._buffer=new ArrayBuffer(fo),this._supportsResize=!1}else this._buffer=new ArrayBuffer(fo);this._bytes=new Uint8Array(this._buffer)}_ensureSize(FF){let jF=this._buffer.byteLength;for(;jF<FF;)jF*=2;if(jF!==this._buffer.byteLength){if(jF>ao)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(jF);else{const FF=new ArrayBuffer(jF),pF=new Uint8Array(FF);pF.set(this._bytes,0),this._buffer=FF,this._bytes=pF}}}_start(){}_write(FF,jF){this._ensureSize(jF+FF.byteLength),this._bytes.set(FF,jF),this._maxPos=Math.max(this._maxPos,jF+FF.byteLength),this._dispatchWrite(jF,jF+FF.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(FF,jF){return this._bytes.slice(FF,jF)}}class Eo extends xo{_start(){}_write(FF,jF){this._dispatchWrite(jF,jF+FF.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class no extends xo{constructor(FF,jF){super(),this._baseTarget=FF,this._offset=jF}_start(){}_write(FF,jF){this._baseTarget._write(FF,this._offset+jF),this._dispatchWrite(jF,jF+FF.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(FF){super._setMonotonicity(FF),this._baseTarget._setMonotonicity(FF)}}class Bo{constructor(FF,jF){if(this.rootPath=FF,this.getTarget=jF,"string"!==typeof FF)throw new TypeError("rootPath must be a string.");if("function"!==typeof jF)throw new TypeError("getTarget must be a function.")}}const Ao=FF=>{const jF=FF.filePos,pF=Vp(FF,9),HF=new Zj(pF);if(4095!==HF.readBits(12))return null;HF.skipBits(1);if(0!==HF.readBits(2))return null;const oF=HF.readBits(1),vF=HF.readBits(2)+1,WF=HF.readBits(4);if(15===WF)return null;HF.skipBits(1);const tF=HF.readBits(3);if(0===tF)throw new Error("ADTS frames with channel configuration 0 are not supported.");HF.skipBits(1),HF.skipBits(1),HF.skipBits(1),HF.skipBits(1);const KF=HF.readBits(13);HF.skipBits(11);const zF=HF.readBits(2)+1;if(1!==zF)throw new Error("ADTS frames with more than one AAC frame are not supported.");let CF=null;return 1===oF?FF.filePos-=2:CF=HF.readBits(16),{objectType:vF,samplingFrequencyIndex:WF,channelConfiguration:tF,frameLength:KF,numberOfAacFrames:zF,crcCheck:CF,startPos:jF}},Uo=57600,eo=FF=>{const jF={},pF=FF.track;return void 0!==pF.metadata.name&&(jF.name=pF.metadata.name),jF},Go=function(FF,jF){const pF=FF*jF;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(pF):pF},So=FF=>{if(0===FF.samples.length)return 0;let jF=1/0,pF=-1/0;for(let HF=0;HF<FF.samples.length;HF++){const oF=FF.samples[HF];oF.timestamp<jF&&(jF=oF.timestamp),oF.timestamp+oF.duration>pF&&(pF=oF.timestamp+oF.duration)}return jF===1/0?0:pF-jF};class wo extends np{constructor(FF,jF){super(FF),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new Vo,this.auxWriter=new Lo(this.auxTarget,!1),this.auxBoxWriter=new Up(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=NF(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=jF,this.formatOptions={...jF._options},this.isQuickTime=jF instanceof Zv,this.isCmaf=jF instanceof sv,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(jF instanceof sv?1/0:1),this.auxWriter.start()}async start(){const FF=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((FF=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:FF instanceof Vo)),this.boxWriter=new Up(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof Vo&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const FF=await this.output._getInitTarget(),jF=new Lo(FF,!0);jF.start(),this.initWriter=jF,this.initBoxWriter=new Up(jF)}const jF=this.output.tracks.some((FF=>FF.isVideoTrack()&&"avc"===FF.source._codec));{const FF=this.initBoxWriter??this.boxWriter;if(LF(FF),this.formatOptions.onFtyp&&FF.writer.startTrackingWrites(),FF.writeBox((FF=>{const jF=512;return FF.isQuickTime?tH("ftyp",[vH("qt  "),kp(jF),vH("qt  ")]):FF.fragmented?FF.cmaf?tH("ftyp",[vH("iso5"),kp(jF),vH("iso5"),vH("iso6"),vH("mp41"),vH("cmfc"),vH("dash")]):tH("ftyp",[vH("iso5"),kp(jF),vH("iso5"),vH("iso6"),vH("mp41")]):tH("ftyp",[vH("isom"),kp(jF),vH("isom"),FF.holdsAvc?vH("avc1"):[],vH("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:jF,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:jF,start:pF}=FF.writer.stopTrackingWrites();this.formatOptions.onFtyp(jF,pF)}this.ftypSize=FF.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const pF of this.output.tracks)if(void 0===pF.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(LF(this.writer),LF(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=qH(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const pF of this.output.tracks)pF.isVideoTrack()&&pF.metadata.decoderConfig?this.getVideoTrackData(pF,pF.metadata.primingPacket??null,{decoderConfig:pF.metadata.decoderConfig}):pF.isAudioTrack()&&pF.metadata.decoderConfig&&this.getAudioTrackData(pF,pF.metadata.primingPacket??null,{decoderConfig:pF.metadata.decoderConfig});FF()}allTracksAreKnown(){for(const FF of this.output.tracks)if(!FF.source._closed&&!this.trackDatas.some((jF=>jF.track===FF)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const FF=this.trackDatas.map((FF=>{if("video"===FF.type)return FF.info.decoderConfig.codec;if("audio"===FF.type)return FF.info.decoderConfig.codec;return{webvtt:"wvtt"}[FF.track.source._codec]}));return(FF=>{let jF=(FF.hasVideo?"video/":FF.hasAudio?"audio/":"application/")+(FF.isQuickTime?"quicktime":"mp4");FF.codecStrings.length>0&&(jF+=`; codecs="${[...new Set(FF.codecStrings)].join(", ")}"`);return jF})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((FF=>"video"===FF.type)),hasAudio:this.trackDatas.some((FF=>"audio"===FF.type)),codecStrings:FF})}getVideoTrackData(FF,jF,pF){const HF=this.trackDatas.find((jF=>jF.track===FF));if(HF)return HF;Ip(pF,FF.source._codec),LF(pF),LF(pF.decoderConfig);const oF={...pF.decoderConfig};LF(void 0!==oF.codedWidth),LF(void 0!==oF.codedHeight);let vF=!1;if("avc"!==FF.source._codec||oF.description){if("hevc"===FF.source._codec&&!oF.description){if(!jF)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const FF=Bj(jF.data);if(!FF)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");oF.description=(FF=>{const jF=[];jF.push(FF.configurationVersion),jF.push((3&FF.generalProfileSpace)<<6|(1&FF.generalTierFlag)<<5|31&FF.generalProfileIdc),jF.push(FF.generalProfileCompatibilityFlags>>>24&255),jF.push(FF.generalProfileCompatibilityFlags>>>16&255),jF.push(FF.generalProfileCompatibilityFlags>>>8&255),jF.push(255&FF.generalProfileCompatibilityFlags),jF.push(...FF.generalConstraintIndicatorFlags),jF.push(255&FF.generalLevelIdc),jF.push(240|FF.minSpatialSegmentationIdc>>8&15),jF.push(255&FF.minSpatialSegmentationIdc),jF.push(252|3&FF.parallelismType),jF.push(252|3&FF.chromaFormatIdc),jF.push(248|7&FF.bitDepthLumaMinus8),jF.push(248|7&FF.bitDepthChromaMinus8),jF.push(FF.avgFrameRate>>8&255),jF.push(255&FF.avgFrameRate),jF.push((3&FF.constantFrameRate)<<6|(7&FF.numTemporalLayers)<<3|(1&FF.temporalIdNested)<<2|3&FF.lengthSizeMinusOne),jF.push(255&FF.arrays.length);for(const pF of FF.arrays){jF.push((1&pF.arrayCompleteness)<<7|63&pF.nalUnitType),jF.push(pF.nalUnits.length>>8&255),jF.push(255&pF.nalUnits.length);for(const FF of pF.nalUnits){jF.push(FF.length>>8&255),jF.push(255&FF.length);for(let pF=0;pF<FF.length;pF++)jF.push(FF[pF])}}return new Uint8Array(jF)})(FF),vF=!0}}else{if(!jF)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const FF=aj(jF.data);if(!FF)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");oF.description=(FF=>{const jF=[];jF.push(FF.configurationVersion),jF.push(FF.avcProfileIndication),jF.push(FF.profileCompatibility),jF.push(FF.avcLevelIndication),jF.push(252|3&FF.lengthSizeMinusOne),jF.push(224|31&FF.sequenceParameterSets.length);for(const pF of FF.sequenceParameterSets){const FF=pF.byteLength;jF.push(FF>>8),jF.push(255&FF);for(let HF=0;HF<FF;HF++)jF.push(pF[HF])}jF.push(FF.pictureParameterSets.length);for(const pF of FF.pictureParameterSets){const FF=pF.byteLength;jF.push(FF>>8),jF.push(255&FF);for(let HF=0;HF<FF;HF++)jF.push(pF[HF])}if((100===FF.avcProfileIndication||110===FF.avcProfileIndication||122===FF.avcProfileIndication||144===FF.avcProfileIndication)&&null!==FF.chromaFormat){LF(null!==FF.bitDepthLumaMinus8),LF(null!==FF.bitDepthChromaMinus8),LF(null!==FF.sequenceParameterSetExt),jF.push(252|3&FF.chromaFormat),jF.push(248|7&FF.bitDepthLumaMinus8),jF.push(248|7&FF.bitDepthChromaMinus8),jF.push(FF.sequenceParameterSetExt.length);for(const pF of FF.sequenceParameterSetExt){const FF=pF.byteLength;jF.push(FF>>8),jF.push(255&FF);for(let HF=0;HF<FF;HF++)jF.push(pF[HF])}}return new Uint8Array(jF)})(FF),vF=!0}const WF=((FF,jF)=>{const pF=FF<0?-1:1;let HF=0,oF=1,vF=1,WF=0,tF=FF=Math.abs(FF);for(;;){const FF=Math.floor(tF),KF=FF*vF+HF,zF=FF*WF+oF;if(zF>jF)return{num:pF*vF,den:WF};if(HF=vF,oF=WF,vF=KF,WF=zF,tF=1/(tF-FF),!isFinite(tF))break}return{num:pF*vF,den:WF}})(1/(FF.metadata.frameRate??Uo),1e6).den,tF=oF.displayAspectWidth,KF=oF.displayAspectHeight,zF=void 0===tF||void 0===KF?{num:1,den:1}:Cj({num:tF*oF.codedHeight,den:KF*oF.codedWidth}),CF="ap4h"===oF.codec||"ap4x"===oF.codec,qF={muxer:this,track:FF,type:"video",info:{width:oF.codedWidth,height:oF.codedHeight,pixelAspectRatio:zF,decoderConfig:oF,requiresAnnexBTransformation:vF,hasAlphaChannel:CF},timescale:WF,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:FF.source._nominalBitrate??FF.metadata.averageBitrate??0,maxBitrate:FF.source._nominalBitrate??FF.metadata.bitrate??0};return this.trackDatas.push(qF),this.trackDatas.sort(((FF,jF)=>FF.track.id-jF.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),qF}getAudioTrackData(FF,jF,pF){const HF=this.trackDatas.find((jF=>jF.track===FF));if(HF)return HF;Tp(pF,FF.source._codec),LF(pF),LF(pF.decoderConfig);const oF={...pF.decoderConfig};let vF=!1;if("aac"===FF.source._codec&&!oF.description){if(!jF)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const FF=Ao(fp.tempFromBytes(jF.data));if(!FF)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const pF=yj[FF.samplingFrequencyIndex],HF=Jj[FF.channelConfiguration];if(void 0===pF||void 0===HF)throw new Error("Invalid ADTS frame header.");oF.description=Rj({objectType:FF.objectType,outputSampleRate:pF,outputNumberOfChannels:HF}),vF=!0}if(!jF){if("ac3"===FF.source._codec||"eac3"===FF.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===FF.source._codec)throw new Error("DTS requires a priming packet.")}const WF={muxer:this,track:FF,type:"audio",info:{numberOfChannels:pF.decoderConfig.numberOfChannels,sampleRate:pF.decoderConfig.sampleRate,decoderConfig:oF,requiresPcmTransformation:!this.isFragmented&&gp.includes(FF.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:vF,primingPacket:jF},timescale:oF.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:FF.source._nominalBitrate??FF.metadata.averageBitrate??0,maxBitrate:FF.source._nominalBitrate??FF.metadata.bitrate??0};return this.trackDatas.push(WF),this.trackDatas.sort(((FF,jF)=>FF.track.id-jF.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),WF}getSubtitleTrackData(FF,jF){const pF=this.trackDatas.find((jF=>jF.track===FF));if(pF)return pF;Lp(jF),LF(jF),LF(jF.config);const HF={muxer:this,track:FF,type:"subtitle",info:{config:jF.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:FF.source._nominalBitrate??FF.metadata.averageBitrate??0,maxBitrate:FF.source._nominalBitrate??FF.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(HF),this.trackDatas.sort(((FF,jF)=>FF.track.id-jF.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),HF}async addEncodedVideoPacket(FF,jF,pF){const HF=await this.mutex.acquire();try{const HF=this.getVideoTrackData(FF,jF,pF);let oF=jF.data;if(HF.info.requiresAnnexBTransformation){const FF=[...Tj(oF)].map((FF=>oF.subarray(FF.offset,FF.offset+FF.length)));if(0===FF.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");oF=fj(FF,4)}this.validateTimestamp(HF.track,jF.timestamp,"key"===jF.type);const vF=this.createSampleForTrack(HF,oF,jF.timestamp,jF.duration,jF.type);await this.registerSample(HF,vF)}finally{HF()}}async addEncodedAudioPacket(FF,jF,pF){const HF=await this.mutex.acquire();try{const HF=this.getAudioTrackData(FF,jF,pF);let oF=jF.data;if(HF.info.requiresAdtsStripping){const FF=Ao(fp.tempFromBytes(oF));if(!FF)throw new Error("Expected ADTS frame, didn\'t get one.");const jF=null===FF.crcCheck?7:9;oF=oF.subarray(jF)}this.validateTimestamp(HF.track,jF.timestamp,"key"===jF.type);let vF=jF.timestamp,WF=jF.duration;if(HF.info.requiresPcmTransformation){const FF=hp(HF.info.decoderConfig.codec).sampleSize*HF.info.numberOfChannels;if(WF=oF.byteLength/FF/HF.info.sampleRate,null!==HF.info.expectedNextPcmPacketTimestamp){const FF=vF-HF.info.expectedNextPcmPacketTimestamp;if(FF<.01)vF=HF.info.expectedNextPcmPacketTimestamp;else{const jF=await this.padWithSilence(HF,HF.info.expectedNextPcmPacketTimestamp,FF);vF=HF.info.expectedNextPcmPacketTimestamp+jF}}HF.info.expectedNextPcmPacketTimestamp=vF+WF}const tF=this.createSampleForTrack(HF,oF,vF,WF,jF.type);await this.registerSample(HF,tF)}finally{HF()}}async padWithSilence(FF,jF,pF){const HF=Go(pF,FF.timescale);if(pF=HF/FF.timescale,HF>0){const{sampleSize:oF,silentValue:vF}=hp(FF.info.decoderConfig.codec),WF=HF*FF.info.numberOfChannels,tF=new Uint8Array(oF*WF).fill(vF),KF=this.createSampleForTrack(FF,new Uint8Array(tF.buffer),jF,pF,"key");await this.registerSample(FF,KF)}return pF}async addSubtitleCue(FF,jF,pF){const HF=await this.mutex.acquire();try{const HF=this.getSubtitleTrackData(FF,pF);this.validateTimestamp(HF.track,jF.timestamp,!0),"webvtt"===FF.source._codec&&(HF.cueQueue.push(jF),await this.processWebVTTCues(HF,jF.timestamp))}finally{HF()}}async processWebVTTCues(FF,jF){for(;FF.cueQueue.length>0;){FF.lastCueEndTimestamp??=Math.min(0,FF.cueQueue[0].timestamp);const pF=new Set([]);for(const KF of FF.cueQueue)LF(KF.timestamp<=jF),LF(FF.lastCueEndTimestamp<=KF.timestamp+KF.duration),pF.add(Math.max(KF.timestamp,FF.lastCueEndTimestamp)),pF.add(KF.timestamp+KF.duration);const HF=[...pF].sort(((FF,jF)=>FF-jF)),oF=HF[0],vF=HF[1]??oF;if(jF<vF)break;if(FF.lastCueEndTimestamp<oF){this.auxWriter.seek(0);const jF=go();this.auxBoxWriter.writeBox(jF);const pF=this.auxTarget._getSlice(0,this.auxWriter.getPos()),HF=this.createSampleForTrack(FF,pF,FF.lastCueEndTimestamp,oF-FF.lastCueEndTimestamp,"key");await this.registerSample(FF,HF),FF.lastCueEndTimestamp=oF}this.auxWriter.seek(0);for(let jF=0;jF<FF.cueQueue.length;jF++){const pF=FF.cueQueue[jF];if(pF.timestamp>=vF)break;Bp.lastIndex=0;const HF=Bp.test(pF.text),WF=pF.timestamp+pF.duration;let tF=FF.cueToSourceId.get(pF);if(void 0===tF&&vF<WF&&(tF=FF.nextSourceId++,FF.cueToSourceId.set(pF,tF)),pF.notes){const FF=so(pF.notes);this.auxBoxWriter.writeBox(FF)}const KF=io(pF.text,HF?oF:null,pF.identifier??null,pF.settings??null,tF??null);this.auxBoxWriter.writeBox(KF),WF===vF&&FF.cueQueue.splice(jF--,1)}const WF=this.auxTarget._getSlice(0,this.auxWriter.getPos()),tF=this.createSampleForTrack(FF,WF,oF,vF-oF,"key");await this.registerSample(FF,tF),FF.lastCueEndTimestamp=vF}}createSampleForTrack(FF,jF,pF,HF,oF){return{timestamp:pF,decodeTimestamp:pF,duration:HF,data:jF,size:jF.byteLength,type:oF,timescaleUnitsToNextSample:Go(HF,FF.timescale)}}processTimestamps(FF,jF){if(0===FF.timestampProcessingQueue.length)return;if("audio"===FF.type&&FF.info.requiresPcmTransformation){LF(!this.isFragmented),FF.startTimestampOffset??=FF.timestampProcessingQueue[0].timestamp;let jF=0;for(let pF=0;pF<FF.timestampProcessingQueue.length;pF++){const HF=FF.timestampProcessingQueue[pF];jF+=Go(HF.duration,FF.timescale)}if(0===FF.timeToSampleTable.length)FF.timeToSampleTable.push({sampleCount:jF,sampleDelta:1});else{dF(FF.timeToSampleTable).sampleCount+=jF}return void(FF.timestampProcessingQueue.length=0)}const pF=FF.timestampProcessingQueue.map((FF=>FF.timestamp)).sort(((FF,jF)=>FF-jF));this.isFragmented?FF.startTimestampOffset??=Math.min(pF[0],0):FF.startTimestampOffset??=pF[0];for(let HF=0;HF<FF.timestampProcessingQueue.length;HF++){const jF=FF.timestampProcessingQueue[HF];jF.decodeTimestamp=pF[HF];const oF=Go(jF.timestamp-jF.decodeTimestamp,FF.timescale),vF=Go(jF.duration,FF.timescale);if(null!==FF.lastTimescaleUnits){LF(FF.lastSample);const pF=Go(jF.decodeTimestamp,FF.timescale,!1),HF=Math.round(pF-FF.lastTimescaleUnits);if(LF(HF>=0),FF.lastTimescaleUnits+=HF,FF.lastSample.timescaleUnitsToNextSample=HF,!this.isFragmented){let jF=dF(FF.timeToSampleTable);if(LF(jF),1===jF.sampleCount){jF.sampleDelta=HF;const pF=FF.timeToSampleTable[FF.timeToSampleTable.length-2];pF&&pF.sampleDelta===HF&&(pF.sampleCount++,FF.timeToSampleTable.pop(),jF=pF)}else jF.sampleDelta!==HF&&(jF.sampleCount--,FF.timeToSampleTable.push(jF={sampleCount:1,sampleDelta:HF}));jF.sampleDelta===vF?jF.sampleCount++:FF.timeToSampleTable.push({sampleCount:1,sampleDelta:vF});const pF=dF(FF.compositionTimeOffsetTable);LF(pF),pF.sampleCompositionTimeOffset===oF?pF.sampleCount++:FF.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:oF})}}else FF.lastTimescaleUnits=Go(jF.decodeTimestamp,FF.timescale,!1),this.isFragmented||(FF.timeToSampleTable.push({sampleCount:1,sampleDelta:vF}),FF.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:oF}));FF.lastSample=jF}if(FF.timestampProcessingQueue.length=0,LF(FF.lastSample),LF(null!==FF.lastTimescaleUnits),void 0!==jF&&0===FF.lastSample.timescaleUnitsToNextSample){LF("key"===jF.type);const pF=Go(jF.timestamp,FF.timescale,!1),HF=Math.round(pF-FF.lastTimescaleUnits);FF.lastSample.timescaleUnitsToNextSample=HF}}async registerSample(FF,jF){"key"===jF.type&&this.processTimestamps(FF,jF),FF.timestampProcessingQueue.push(jF),this.isFragmented?(FF.sampleQueue.push(jF),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(FF,jF):await this.addSampleToTrack(FF,jF)}async addSampleToTrack(FF,jF){if(!this.isFragmented&&(FF.samples.push(jF),"reserve"===this.fastStart)){const jF=FF.track.metadata.maximumPacketCount;if(LF(void 0!==jF),FF.samples.length>jF)throw new Error(`Track #${FF.track.id} has already reached the maximum packet count (${jF}). Either add less packets or increase the maximum packet count.`)}let pF=!1;if(FF.currentChunk){FF.currentChunk.startTimestamp=Math.min(FF.currentChunk.startTimestamp,jF.timestamp);const HF=jF.timestamp-FF.currentChunk.startTimestamp;if(this.isFragmented){const oF=this.trackDatas.every((pF=>{if(FF===pF)return"key"===jF.type;const HF=pF.sampleQueue[0];return HF?"key"===HF.type:pF.closed}));HF>=this.minimumFragmentDuration&&oF&&jF.timestamp>this.maxWrittenTimestamp&&(pF=!0,await this.finalizeFragment())}else pF=HF>=.5}else pF=!0;pF&&(FF.currentChunk&&await this.finalizeCurrentChunk(FF),FF.currentChunk={startTimestamp:jF.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),LF(FF.currentChunk),FF.currentChunk.samples.push(jF),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,jF.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,jF.timestamp+jF.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,jF.timestamp))}async finalizeCurrentChunk(FF){if(LF(!this.isFragmented),LF(this.writer),!FF.currentChunk)return;FF.finalizedChunks.push(FF.currentChunk),this.finalizedChunks.push(FF.currentChunk);let jF=FF.currentChunk.samples.length;if("audio"===FF.type&&FF.info.requiresPcmTransformation&&(jF=FF.currentChunk.samples.reduce(((jF,pF)=>jF+Go(pF.duration,FF.timescale)),0)),0!==FF.compactlyCodedChunkTable.length&&dF(FF.compactlyCodedChunkTable).samplesPerChunk===jF||FF.compactlyCodedChunkTable.push({firstChunk:FF.finalizedChunks.length,samplesPerChunk:jF}),"in-memory"!==this.fastStart){FF.currentChunk.offset=this.writer.getPos();for(const jF of FF.currentChunk.samples)LF(jF.data),this.writer.write(jF.data),jF.data=null;await this.writer.flush()}else FF.currentChunk.offset=0}async interleaveSamples(){let FF=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(LF(this.isFragmented),FF||this.allTracksAreKnown())FF:for(;;){let jF=null,pF=1/0;for(const oF of this.trackDatas){if(!FF&&0===oF.sampleQueue.length&&!oF.closed)break FF;oF.sampleQueue.length>0&&oF.sampleQueue[0].timestamp<pF&&(jF=oF,pF=oF.sampleQueue[0].timestamp)}if(!jF)break;const HF=jF.sampleQueue.shift();await this.addSampleToTrack(jF,HF)}}async finalizeFragment(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(LF(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const FF=this.initBoxWriter??this.boxWriter;LF(FF),this.formatOptions.onMoov&&FF.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const jF=gH(this);if(FF.writeBox(jF),this.formatOptions.onMoov){const{data:jF,start:pF}=FF.writer.stopTrackingWrites();this.formatOptions.onMoov(jF,pF)}if(this.isCmaf){LF(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Up(this.writer);const FF=this.boxWriter.measureBox(zH()),jF=this.boxWriter.measureBox(CH(this,0));this.segmentHeaderSize=FF+jF,this.writer.seek(this.segmentHeaderSize)}}LF(this.writer),LF(this.boxWriter);const jF=this.trackDatas.filter((FF=>FF.currentChunk));if(0===jF.length)return void(FF&&await this.writer.flush());const pF=this.nextFragmentNumber++,HF=Ho(pF,jF),oF=this.writer.getPos(),vF=oF+this.boxWriter.measureBox(HF);let WF=vF+8,tF=1/0;for(let gF=0;gF<jF.length;gF++){const FF=jF[gF];LF(FF.currentChunk),LF(null!==FF.startTimestampOffset),FF.currentChunk.offset=WF,FF.currentChunk.moofOffset=oF,FF.currentChunk.trafIndex=gF,FF.currentChunk.startTimestamp-=FF.startTimestampOffset;for(const jF of FF.currentChunk.samples)WF+=jF.size,jF.timestamp-=FF.startTimestampOffset,jF.decodeTimestamp-=FF.startTimestampOffset;tF=Math.min(tF,FF.currentChunk.startTimestamp)}const KF=WF-vF,zF=KF>=2**32;if(zF)for(const gF of jF)gF.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const CF=Ho(pF,jF);if(this.boxWriter.writeBox(CF),this.formatOptions.onMoof){const{data:FF,start:jF}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(FF,jF,tF)}LF(this.writer.getPos()===vF),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const qF=qH(zF);qF.size=KF,this.boxWriter.writeBox(qF),this.writer.seek(vF+(zF?16:8));for(const gF of jF)for(const FF of gF.currentChunk.samples)this.writer.write(FF.data),FF.data=null;if(this.formatOptions.onMdat){const{data:FF,start:jF}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(FF,jF)}for(const gF of jF)gF.finalizedChunks.push(gF.currentChunk),this.finalizedChunks.push(gF.currentChunk),gF.currentChunk=null;FF&&await this.writer.flush()}async registerSampleFastStartReserve(FF,jF){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(FF,jF)):FF.sampleQueue.push(jF)}async createFastStartReserveMdat(){LF(this.writer),LF(this.boxWriter),this.ensureOneEnabledTrack();const FF=gH(this),jF=this.boxWriter.measureBox(FF)+this.computeSampleTableSizeUpperBound()+4096;LF(null!==this.ftypSize),this.writer.seek(this.ftypSize+jF),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=qH(!0),this.boxWriter.writeBox(this.mdat);for(const pF of this.trackDatas){for(const FF of pF.sampleQueue)await this.addSampleToTrack(pF,FF);pF.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){LF("reserve"===this.fastStart);let FF=0;for(const jF of this.trackDatas){const pF=jF.track.metadata.maximumPacketCount;LF(void 0!==pF),FF+=8*Math.ceil(2/3*pF),FF+=4*pF,FF+=8*Math.ceil(2/3*pF),FF+=12*Math.ceil(2/3*pF),FF+=4*pF,FF+=8*pF}return FF}async onTrackClose(FF){const jF=await this.mutex.acquire(),pF=this.trackDatas.find((jF=>jF.track===FF));pF&&(pF.closed=!0,"subtitle"===pF.type&&"webvtt"===FF.source._codec&&await this.processWebVTTCues(pF,1/0),this.processTimestamps(pF)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),jF()}ensureOneEnabledTrack(){for(const FF of["video","audio","subtitle"]){const jF=this.trackDatas.filter((jF=>jF.type===FF));if(0===jF.length)continue;if(!jF.some((FF=>!1!==FF.track.metadata.disposition?.default))){const FF=jF[0];FF.track.metadata.disposition={...FF.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){LF(this.isFragmented);const FF=await this.mutex.acquire();try{for(const FF of this.trackDatas)"subtitle"===FF.type&&"webvtt"===FF.track.source._codec&&await this.processWebVTTCues(FF,1/0),this.processTimestamps(FF);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{FF()}}async finalize(){const FF=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const pF of this.trackDatas)pF.closed=!0,"subtitle"===pF.type&&"webvtt"===pF.track.source._codec&&await this.processWebVTTCues(pF,1/0),this.processTimestamps(pF);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const pF of this.trackDatas){await this.finalizeCurrentChunk(pF);const FF=So(pF);if(FF>0){let jF=0;for(const FF of pF.samples)jF+=FF.size;pF.avgBitrate=Math.round(8*jF/FF)}else pF.avgBitrate=0;let jF=0,HF=0,oF=0;for(let vF=0;vF<pF.samples.length;vF++){const FF=pF.samples[vF];for(HF+=FF.size;FF.decodeTimestamp-pF.samples[jF].decodeTimestamp>=1;)HF-=pF.samples[jF].size,jF++;oF=Math.max(oF,HF)}if(pF.maxBitrate=8*oF,null!==pF.startTimestampOffset)for(let vF=0;vF<pF.samples.length;vF++){const FF=pF.samples[vF];FF.timestamp-=pF.startTimestampOffset,FF.decodeTimestamp-=pF.startTimestampOffset}}if(LF(this.writer),LF(this.boxWriter),"in-memory"===this.fastStart){let FF;this.mdat=qH(!1);for(let pF=0;pF<2;pF++){const jF=gH(this),pF=this.boxWriter.measureBox(jF);FF=this.boxWriter.measureBox(this.mdat);let HF=this.writer.getPos()+pF+FF;for(const oF of this.finalizedChunks){oF.offset=HF;for(const{data:jF}of oF.samples)LF(jF),HF+=jF.byteLength,FF+=jF.byteLength}if(HF<2**32)break;FF>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const jF=gH(this);if(this.boxWriter.writeBox(jF),this.formatOptions.onMoov){const{data:FF,start:jF}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(FF,jF)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=FF,this.boxWriter.writeBox(this.mdat);for(const pF of this.finalizedChunks)for(const FF of pF.samples)LF(FF.data),this.writer.write(FF.data),FF.data=null;if(this.formatOptions.onMdat){const{data:FF,start:jF}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(FF,jF)}}else if(this.isFragmented)if(this.isCmaf){const FF=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(zH()),this.boxWriter.writeBox(CH(this,FF))}else{const FF=this.writer.getPos(),pF=(jF=this.trackDatas,tH("mfra",void 0,[...jF.map(Co),qo()]));this.boxWriter.writeBox(pF);const HF=this.writer.getPos()-FF;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(HF)}else{LF(this.mdat);const FF=this.boxWriter.offsets.get(this.mdat);LF(void 0!==FF);const jF=this.writer.getPos()-FF;if(this.mdat.size=jF,this.mdat.largeSize=jF>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:FF,start:jF}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(FF,jF)}const pF=gH(this);if("reserve"===this.fastStart){LF(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(pF);const FF=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:FF})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(pF);if(this.formatOptions.onMoov){const{data:FF,start:jF}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(FF,jF)}}var jF;FF()}}var co;!function(FF){FF[FF.EBML=440786851]="EBML",FF[FF.EBMLVersion=17030]="EBMLVersion",FF[FF.EBMLReadVersion=17143]="EBMLReadVersion",FF[FF.EBMLMaxIDLength=17138]="EBMLMaxIDLength",FF[FF.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",FF[FF.DocType=17026]="DocType",FF[FF.DocTypeVersion=17031]="DocTypeVersion",FF[FF.DocTypeReadVersion=17029]="DocTypeReadVersion",FF[FF.Void=236]="Void",FF[FF.Segment=408125543]="Segment",FF[FF.SeekHead=290298740]="SeekHead",FF[FF.Seek=19899]="Seek",FF[FF.SeekID=21419]="SeekID",FF[FF.SeekPosition=21420]="SeekPosition",FF[FF.Duration=17545]="Duration",FF[FF.Info=357149030]="Info",FF[FF.TimestampScale=2807729]="TimestampScale",FF[FF.MuxingApp=19840]="MuxingApp",FF[FF.WritingApp=22337]="WritingApp",FF[FF.Tracks=374648427]="Tracks",FF[FF.TrackEntry=174]="TrackEntry",FF[FF.TrackNumber=215]="TrackNumber",FF[FF.TrackUID=29637]="TrackUID",FF[FF.TrackType=131]="TrackType",FF[FF.FlagEnabled=185]="FlagEnabled",FF[FF.FlagDefault=136]="FlagDefault",FF[FF.FlagForced=21930]="FlagForced",FF[FF.FlagOriginal=21934]="FlagOriginal",FF[FF.FlagHearingImpaired=21931]="FlagHearingImpaired",FF[FF.FlagVisualImpaired=21932]="FlagVisualImpaired",FF[FF.FlagCommentary=21935]="FlagCommentary",FF[FF.FlagLacing=156]="FlagLacing",FF[FF.Name=21358]="Name",FF[FF.Language=2274716]="Language",FF[FF.LanguageBCP47=2274717]="LanguageBCP47",FF[FF.CodecID=134]="CodecID",FF[FF.CodecPrivate=25506]="CodecPrivate",FF[FF.CodecDelay=22186]="CodecDelay",FF[FF.SeekPreRoll=22203]="SeekPreRoll",FF[FF.DefaultDuration=2352003]="DefaultDuration",FF[FF.Video=224]="Video",FF[FF.PixelWidth=176]="PixelWidth",FF[FF.PixelHeight=186]="PixelHeight",FF[FF.DisplayWidth=21680]="DisplayWidth",FF[FF.DisplayHeight=21690]="DisplayHeight",FF[FF.DisplayUnit=21682]="DisplayUnit",FF[FF.AlphaMode=21440]="AlphaMode",FF[FF.Audio=225]="Audio",FF[FF.SamplingFrequency=181]="SamplingFrequency",FF[FF.Channels=159]="Channels",FF[FF.BitDepth=25188]="BitDepth",FF[FF.SimpleBlock=163]="SimpleBlock",FF[FF.BlockGroup=160]="BlockGroup",FF[FF.Block=161]="Block",FF[FF.BlockAdditions=30113]="BlockAdditions",FF[FF.BlockMore=166]="BlockMore",FF[FF.BlockAdditional=165]="BlockAdditional",FF[FF.BlockAddID=238]="BlockAddID",FF[FF.BlockDuration=155]="BlockDuration",FF[FF.ReferenceBlock=251]="ReferenceBlock",FF[FF.Cluster=524531317]="Cluster",FF[FF.Timestamp=231]="Timestamp",FF[FF.Cues=475249515]="Cues",FF[FF.CuePoint=187]="CuePoint",FF[FF.CueTime=179]="CueTime",FF[FF.CueTrackPositions=183]="CueTrackPositions",FF[FF.CueTrack=247]="CueTrack",FF[FF.CueClusterPosition=241]="CueClusterPosition",FF[FF.Colour=21936]="Colour",FF[FF.MatrixCoefficients=21937]="MatrixCoefficients",FF[FF.TransferCharacteristics=21946]="TransferCharacteristics",FF[FF.Primaries=21947]="Primaries",FF[FF.Range=21945]="Range",FF[FF.Projection=30320]="Projection",FF[FF.ProjectionType=30321]="ProjectionType",FF[FF.ProjectionPoseYaw=30323]="ProjectionPoseYaw",FF[FF.ProjectionPosePitch=30324]="ProjectionPosePitch",FF[FF.ProjectionPoseRoll=30325]="ProjectionPoseRoll",FF[FF.Attachments=423732329]="Attachments",FF[FF.AttachedFile=24999]="AttachedFile",FF[FF.FileDescription=18046]="FileDescription",FF[FF.FileName=18030]="FileName",FF[FF.FileMediaType=18016]="FileMediaType",FF[FF.FileData=18012]="FileData",FF[FF.FileUID=18094]="FileUID",FF[FF.Chapters=272869232]="Chapters",FF[FF.Tags=307544935]="Tags",FF[FF.Tag=29555]="Tag",FF[FF.Targets=25536]="Targets",FF[FF.TargetTypeValue=26826]="TargetTypeValue",FF[FF.TargetType=25546]="TargetType",FF[FF.TagTrackUID=25541]="TagTrackUID",FF[FF.TagEditionUID=25545]="TagEditionUID",FF[FF.TagChapterUID=25540]="TagChapterUID",FF[FF.TagAttachmentUID=25542]="TagAttachmentUID",FF[FF.SimpleTag=26568]="SimpleTag",FF[FF.TagName=17827]="TagName",FF[FF.TagLanguage=17530]="TagLanguage",FF[FF.TagString=17543]="TagString",FF[FF.TagBinary=17541]="TagBinary",FF[FF.ContentEncodings=28032]="ContentEncodings",FF[FF.ContentEncoding=25152]="ContentEncoding",FF[FF.ContentEncodingOrder=20529]="ContentEncodingOrder",FF[FF.ContentEncodingScope=20530]="ContentEncodingScope",FF[FF.ContentCompression=20532]="ContentCompression",FF[FF.ContentCompAlgo=16980]="ContentCompAlgo",FF[FF.ContentCompSettings=16981]="ContentCompSettings",FF[FF.ContentEncryption=20533]="ContentEncryption"}(co||(co={}));co.EBML,co.Segment,co.SeekHead,co.Info,co.Cluster,co.Tracks,co.Cues,co.Attachments,co.Chapters,co.Tags;const uo=new Uint32Array(256);for(let av=0;av<256;av++){let FF=av<<24;for(let jF=0;jF<8;jF++)FF=2147483648&FF?FF<<1^79764919:FF<<1;uo[av]=FF>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const ro=new Uint32Array(256);for(let av=0;av<256;av++){let FF=av<<24;for(let jF=0;jF<8;jF++)FF=2147483648&FF?FF<<1^79764919:FF<<1;ro[av]=FF>>>0&4294967295}const ko=FF=>{let jF=4294967295;for(let pF=0;pF<FF.length;pF++){const HF=FF[pF];jF=(jF<<8^ro[jF>>>24^HF])>>>0}return jF},Po=new Uint8Array(16);{const FF=eF(Po);Po[0]=0,FF.setUint16(1,45069,!1),FF.setUint16(3,1,!1),Po[5]=193,Po[6]=0,Po[7]=0,FF.setUint16(8,1,!1),FF.setUint16(10,61440,!1),FF.setUint32(12,ko(Po.subarray(0,12)),!1)}const No=new Uint8Array(0);class Fv{constructor(FF,jF,pF,HF){let oF=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,vF=arguments.length>5?arguments[5]:void 0,WF=arguments.length>6?arguments[6]:void 0;if(this.data=FF,this.type=jF,this.timestamp=pF,this.duration=HF,this.sequenceNumber=oF,FF===No&&void 0===vF)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===vF&&(vF=FF.byteLength),!(FF instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==jF&&"delta"!==jF)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(pF))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(HF)||HF<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(oF))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(vF)||vF<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==WF&&("object"!==typeof WF||!WF))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==WF?.alpha&&!(WF.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==WF?.alphaByteLength&&(!Number.isInteger(WF.alphaByteLength)||WF.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=vF,this.sideData=WF??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===No}get microsecondTimestamp(){return Math.trunc(vj*this.timestamp)}get microsecondDuration(){return Math.trunc(vj*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:FF,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(FF,jF){if(!(FF instanceof EncodedVideoChunk||FF instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const pF=new Uint8Array(FF.byteLength);return FF.copyTo(pF),new Fv(pF,FF.type,FF.timestamp/1e6,(FF.duration??0)/1e6,void 0,void 0,jF)}clone(FF){if(void 0!==FF&&("object"!==typeof FF||null===FF))throw new TypeError("options, when provided, must be an object.");if(void 0!==FF?.data&&!(FF.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==FF?.type&&"key"!==FF.type&&"delta"!==FF.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==FF?.timestamp&&!Number.isFinite(FF.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==FF?.duration&&!Number.isFinite(FF.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==FF?.sequenceNumber&&!Number.isFinite(FF.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==FF?.sideData&&("object"!==typeof FF.sideData||null===FF.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new Fv(FF?.data??this.data,FF?.type??this.type,FF?.timestamp??this.timestamp,FF?.duration??this.duration,FF?.sequenceNumber??this.sequenceNumber,this.byteLength,FF?.sideData??this.sideData)}}var jv;!function(FF){FF[FF.PCM=1]="PCM",FF[FF.IEEE_FLOAT=3]="IEEE_FLOAT",FF[FF.ALAW=6]="ALAW",FF[FF.MULAW=7]="MULAW",FF[FF.EXTENSIBLE=65534]="EXTENSIBLE"}(jv||(jv={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let pv=-1/0,Hv=-1/0,ov=null;"undefined"!==typeof FinalizationRegistry&&(ov=new FinalizationRegistry((FF=>{const jF=performance.now();"video"===FF.type?(jF-pv>=1e3&&(Yj._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),pv=jF),"undefined"!==typeof VideoFrame&&FF.data instanceof VideoFrame&&FF.data.close()):(jF-Hv>=1e3&&(Yj._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Hv=jF),"undefined"!==typeof AudioData&&FF.data instanceof AudioData&&FF.data.close())})));const vv=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(vv);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class Wv{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(FF){}close(){if(this._closingPromise)return;const FF=this._connectedTrack;if(!FF)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===FF.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==FF.output.state&&"finalized"!==FF.output.state&&FF.output._muxer.onTrackClose(FF)})()}async _flushOrWaitForOngoingClose(FF){return this._closingPromise??=(async()=>{await this._flushAndClose(FF),this._closed=!0})()}}class tv extends Wv{constructor(FF){if(super(),!qp.includes(FF))throw new TypeError(`Invalid video codec \'${FF}\'. Must be one of: ${qp.join(", ")}.`);this._codec=FF}}const Kv=(FF,jF)=>{if(FF.metadata.hasOnlyKeyPackets&&"key"!==jF.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class zv extends tv{constructor(FF){super(FF)}add(FF,jF){if(!(FF instanceof Fv))throw new TypeError("packet must be an EncodedPacket.");if(FF.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==jF&&(!jF||"object"!==typeof jF))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),Kv(this._connectedTrack,FF),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,FF,jF)}}class Cv extends Wv{constructor(FF){if(super(),!lp.includes(FF))throw new TypeError(`Invalid audio codec \'${FF}\'. Must be one of: ${lp.join(", ")}.`);this._codec=FF}}class qv extends Wv{constructor(FF){if(super(),!sp.includes(FF))throw new TypeError(`Invalid subtitle codec \'${FF}\'. Must be one of: ${sp.join(", ")}.`);this._codec=FF}}class gv{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((FF=>qp.includes(FF)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((FF=>lp.includes(FF)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((FF=>sp.includes(FF)))}_codecUnsupportedHint(FF){return""}_isFragmentedIsobmff(){return!1}}class iv extends gv{constructor(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!FF||"object"!==typeof FF)throw new TypeError("options must be an object.");if(void 0!==FF.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(FF.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==FF.minimumFragmentDuration&&(!zj(FF.minimumFragmentDuration)||FF.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==FF.onFtyp&&"function"!==typeof FF.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==FF.onMoov&&"function"!==typeof FF.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==FF.onMdat&&"function"!==typeof FF.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==FF.onMoof&&"function"!==typeof FF.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==FF.metadataFormat&&!["mdir","mdta","udta","auto"].includes(FF.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=FF}getSupportedTrackCounts(){const FF=2**32-1;return{video:{min:0,max:FF},audio:{min:0,max:FF},subtitle:{min:0,max:FF},total:{min:0,max:FF}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(FF){return new wo(FF,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class lv extends iv{constructor(FF){super(FF)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...qp,...ip,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...sp]}_codecUnsupportedHint(FF){return(new Zv).getSupportedCodecs().includes(FF)?" Switching to MOV will grant support for this codec.":""}}class sv extends iv{constructor(FF){super(FF)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...qp,...ip,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...sp]}}class Zv extends iv{constructor(FF){super(FF)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...qp,...lp]}_codecUnsupportedHint(FF){return(new lv).getSupportedCodecs().includes(FF)?" Switching to MP4 will grant support for this codec.":""}}const yv=["video","audio","subtitle"];class Jv{constructor(FF,jF,pF,HF,oF){this.id=FF,this.output=jF,this.type=pF,this.source=HF,this.metadata=oF}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(FF){if(!(FF instanceof Jv))throw new TypeError("other must be an OutputTrack.");if(this===FF)return!1;const jF=qj(this.metadata.group),pF=qj(FF.metadata.group);for(const HF of jF){if(this.type!==FF.type&&pF.some((FF=>HF===FF)))return!0;if(pF.some((FF=>HF._pairedGroups.has(FF))))return!0}return!1}}class Rv extends Jv{constructor(FF,jF,pF,HF){super(FF,jF,"video",pF,HF)}}class Dv extends Jv{constructor(FF,jF,pF,HF){super(FF,jF,"audio",pF,HF)}}class hv extends Jv{constructor(FF,jF,pF,HF){super(FF,jF,"subtitle",pF,HF)}}class bv{constructor(){this._pairedGroups=new Set}pairWith(FF){if(!(FF instanceof bv))throw new TypeError("other must be an OutputTrackGroup.");if(this===FF)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(FF),FF._pairedGroups.add(this)}}const Ov=FF=>{if(!FF||"object"!==typeof FF)throw new TypeError("metadata must be an object.");if(void 0!==FF.languageCode&&(jF=FF.languageCode,!oj.test(jF)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var jF;if(void 0!==FF.name&&"string"!==typeof FF.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==FF.disposition&&(FF=>{if(!FF||"object"!==typeof FF)throw new TypeError("disposition must be an object.");if(void 0!==FF.default&&"boolean"!==typeof FF.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==FF.primary&&"boolean"!==typeof FF.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==FF.forced&&"boolean"!==typeof FF.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==FF.original&&"boolean"!==typeof FF.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==FF.commentary&&"boolean"!==typeof FF.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==FF.hearingImpaired&&"boolean"!==typeof FF.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==FF.visuallyImpaired&&"boolean"!==typeof FF.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(FF.disposition),void 0!==FF.maximumPacketCount&&(!Number.isInteger(FF.maximumPacketCount)||FF.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==FF.bitrate&&(!Number.isFinite(FF.bitrate)||FF.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==FF.averageBitrate&&(!Number.isFinite(FF.averageBitrate)||FF.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==FF.group&&!(FF.group instanceof bv)&&(!Array.isArray(FF.group)||FF.group.some((FF=>!(FF instanceof bv)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class Yv extends gj{get target(){const FF="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(FF);const jF=this._getRootTarget();if(tj(jF))throw new TypeError(FF);return jF}constructor(FF){if(super(),this.state="pending",this.defaultTrackGroup=new bv,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new PF,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!FF||"object"!==typeof FF)throw new TypeError("options must be an object.");if(!(FF.format instanceof gv))throw new TypeError("options.format must be an OutputFormat.");if(!(FF.target instanceof xo||FF.target instanceof Bo))throw new TypeError("options.target must be a Target or a PathedTarget.");if(FF.target instanceof xo&&this._rememberTarget(FF.target),void 0!==FF.initTarget&&!(FF.initTarget instanceof xo)&&"function"!==typeof FF.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==FF.onFinalize&&"function"!==typeof FF.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=FF.format,this.Tq=FF.target,this._onFinalize=FF.onFinalize??null,this._initTarget=FF.initTarget??null,this._initTarget instanceof xo&&this._rememberTarget(this._initTarget),this._muxer=FF.format._createMuxer(this)}_getTargetValidated(FF){LF(this.Tq instanceof Bo);const jF=this.Tq.getTarget(FF),pF=FF=>{if(!(FF instanceof xo))throw new TypeError("getTarget must return a Target.");return FF};return tj(jF)?jF.then(pF):pF(jF)}async _getTarget(FF){LF(this.Tq instanceof Bo);const jF=await this._getTargetValidated(FF);return this._emit("target",{target:jF,request:FF,isRoot:FF.isRoot}),"canceled"===this.state?await jF._close():this._rememberTarget(jF),jF}_rememberTarget(FF){this._unfinalizedTargets.add(FF),FF.on("finalized",(()=>this._unfinalizedTargets.delete(FF)),{once:!0})}async _getInitTarget(){if(LF(null!==this._initTarget),this._initTarget instanceof xo)return this._initTarget;const FF=await this._initTarget();return"canceled"===this.state?await FF._close():this._rememberTarget(FF),FF}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Tq instanceof xo)return this._emit("target",{target:this.Tq,request:null,isRoot:!0}),this._rootTarget=this.Tq,this.Tq;const FF={path:this.Tq.rootPath,isRoot:!0,mimeType:this.format.mimeType},jF=this._getTargetValidated(FF),pF=jF=>("canceled"===this.state?jF._close():this._rememberTarget(jF),this._emit("target",{target:jF,request:FF,isRoot:!0}),this._rootTarget=jF,jF);return tj(jF)?this._rootTargetPromise=jF.then(pF):pF(jF)}_getRootWriter(FF){return this._rootWriterPromise??=(async()=>{const jF=await this._getRootTarget(),pF=new Lo(jF,"boolean"===typeof FF?FF:FF(jF));return pF.start(),pF})()}addVideoTrack(FF){let jF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(FF instanceof tv))throw new TypeError("source must be a VideoSource.");if(Ov(jF),void 0!==jF.rotation&&![0,90,180,270].includes(jF.rotation))throw new TypeError(`Invalid video rotation: ${jF.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==jF.flip&&"boolean"!==typeof jF.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==jF.transformationMatrix&&(!Array.isArray(jF.transformationMatrix)||9!==jF.transformationMatrix.length||!jF.transformationMatrix.every((FF=>Number.isFinite(FF)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==jF.frameRate&&(!Number.isFinite(jF.frameRate)||jF.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${jF.frameRate}. Must be a positive number.`);if(void 0!==jF.hasOnlyKeyPackets&&"boolean"!==typeof jF.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==jF.canBeTransparent&&"boolean"!==typeof jF.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==jF.decoderConfig&&Ip({decoderConfig:jF.decoderConfig},FF._codec),void 0!==jF.primingPacket){if(!(jF.primingPacket instanceof Fv))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===jF.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const pF={...jF};return pF.group??=this.defaultTrackGroup,this._addTrack(new Rv(this.tracks.length+1,this,FF,pF))}addAudioTrack(FF){let jF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(FF instanceof Cv))throw new TypeError("source must be an AudioSource.");if(Ov(jF),void 0!==jF.decoderConfig&&Tp({decoderConfig:jF.decoderConfig},FF._codec),void 0!==jF.primingPacket){if(!(jF.primingPacket instanceof Fv))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===jF.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const pF={...jF};return pF.group??=this.defaultTrackGroup,this._addTrack(new Dv(this.tracks.length+1,this,FF,pF))}addSubtitleTrack(FF){let jF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(FF instanceof qv))throw new TypeError("source must be a SubtitleSource.");Ov(jF);const pF={...jF};return pF.group??=this.defaultTrackGroup,this._addTrack(new hv(this.tracks.length+1,this,FF,pF))}setMetadataTags(FF){if((FF=>{if(!FF||"object"!==typeof FF)throw new TypeError("tags must be an object.");if(void 0!==FF.title&&"string"!==typeof FF.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==FF.description&&"string"!==typeof FF.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==FF.artist&&"string"!==typeof FF.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==FF.album&&"string"!==typeof FF.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==FF.albumArtist&&"string"!==typeof FF.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==FF.trackNumber&&(!Number.isInteger(FF.trackNumber)||FF.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==FF.tracksTotal&&(!Number.isInteger(FF.tracksTotal)||FF.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==FF.discNumber&&(!Number.isInteger(FF.discNumber)||FF.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==FF.discsTotal&&(!Number.isInteger(FF.discsTotal)||FF.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==FF.genre&&"string"!==typeof FF.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==FF.date&&(!(FF.date instanceof Date)||Number.isNaN(FF.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==FF.beatsPerMinute&&(!Number.isInteger(FF.beatsPerMinute)||FF.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==FF.lyrics&&"string"!==typeof FF.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==FF.images){if(!Array.isArray(FF.images))throw new TypeError("tags.images, when provided, must be an array.");for(const jF of FF.images){if(!jF||"object"!==typeof jF)throw new TypeError("Each image in tags.images must be an object.");if(!(jF.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof jF.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(jF.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==FF.comment&&"string"!==typeof FF.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==FF.raw){if(!FF.raw||"object"!==typeof FF.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const jF of Object.values(FF.raw))if(null!==jF&&"string"!==typeof jF&&(!Array.isArray(jF)||!jF.every((FF=>"string"===typeof FF)))&&!(jF instanceof Uint8Array)&&!(jF instanceof lj)&&!(jF instanceof sj)&&!ij(jF))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(FF),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=FF}_addTrack(FF){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(FF.source._connectedTrack)throw new Error("Source is already used for a track.");const jF=this.format.getSupportedTrackCounts(),pF=this.tracks.reduce(((jF,pF)=>jF+(pF.type===FF.type?1:0)),0),HF=jF[FF.type].max;if(pF===HF)throw new Error(0===HF?`${this.format._name} does not support ${FF.type} tracks.`:`${this.format._name} does not support more than ${HF} ${FF.type} track`+(1===HF?"":"s")+".");const oF=jF.total.max;if(this.tracks.length===oF)throw new Error(`${this.format._name} does not support more than ${oF} tracks`+(1===oF?"":"s")+" in total.");if(FF.isVideoTrack()){const jF=this.format.getSupportedVideoCodecs();if(0===jF.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(FF.source._codec));if(!jF.includes(FF.source._codec))throw new Error(`Codec \'${FF.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${jF.map((FF=>`\'${FF}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(FF.source._codec))}else if(FF.isAudioTrack()){const jF=this.format.getSupportedAudioCodecs();if(0===jF.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(FF.source._codec));if(!jF.includes(FF.source._codec))throw new Error(`Codec \'${FF.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${jF.map((FF=>`\'${FF}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(FF.source._codec))}else if(FF.isSubtitleTrack()){const jF=this.format.getSupportedSubtitleCodecs();if(0===jF.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(FF.source._codec));if(!jF.includes(FF.source._codec))throw new Error(`Codec \'${FF.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${jF.map((FF=>`\'${FF}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(FF.source._codec))}return this.tracks.push(FF),FF.source._connectedTrack=FF,FF}hasEnoughTracks(){const FF=this.format.getSupportedTrackCounts();for(const pF of yv){if(this.tracks.reduce(((FF,jF)=>FF+(jF.type===pF?1:0)),0)<FF[pF].min)return!1}const jF=FF.total.min;return!(this.tracks.length<jF)}async start(){const FF=this.format.getSupportedTrackCounts();for(const pF of yv){const jF=this.tracks.reduce(((FF,jF)=>FF+(jF.type===pF?1:0)),0),HF=FF[pF].min;if(jF<HF)throw new Error(HF===FF[pF].max?`${this.format._name} requires exactly ${HF} ${pF} track${1===HF?"":"s"}.`:`${this.format._name} requires at least ${HF} ${pF} track${1===HF?"":"s"}.`)}const jF=FF.total.min;if(this.tracks.length<jF)throw new Error(jF===FF.total.max?`${this.format._name} requires exactly ${jF} track`+(1===jF?"":"s")+".":`${this.format._name} requires at least ${jF} track`+(1===jF?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Yj._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const FF=this._mutex.acquire();try{await this._muxer.start();const FF=this.tracks.map((FF=>FF.source._start()));await Promise.all(FF)}finally{(await FF)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const FF=await this._mutex.acquire();try{const FF=this.tracks.map((FF=>FF.source._flushOrWaitForOngoingClose(!0)));await Promise.all(FF),await Promise.all([...this._unfinalizedTargets].map((FF=>FF._close()))),this._unfinalizedTargets.clear()}finally{FF()}})():void("finalized"===this.state&&Yj._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Yj._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const FF=await this._mutex.acquire();try{const FF=this.tracks.map((FF=>FF.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(FF),await this._muxer.finalize(),this._rootWriterPromise){const FF=await this._rootWriterPromise;FF.finalized||(await FF.flush(),await FF.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(jF){throw this.state="canceled",jF}finally{await Promise.all([...this._unfinalizedTargets].map((FF=>FF._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),FF()}})()}}class Xv{constructor(FF,jF,pF,HF,oF){this.frameDurationS=pF,this.onFragment=oF,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=jF,this.lastTimestampUs=jF;const vF=FF=>{this.boxes.push(FF)};this.output=new Yv({format:new lv({fastStart:"fragmented",minimumFragmentDuration:HF,onFtyp:vF,onMoov:vF,onMoof:vF,onMdat:FF=>{vF(FF),this.fragmentDone()}}),target:new Eo}),this.source=new zv(FF),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(FF,jF){const pF=new Uint8Array(FF.byteLength);FF.copyTo(pF),this.addData(pF,FF.type,FF.timestamp,jF)}addData(FF,jF,pF,HF){const oF=new Fv(FF,jF,(pF-this.firstTimestampUs)/1e6,this.frameDurationS),vF=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,pF),this.pending=this.pending.then((()=>(this.addingTimestampUs=pF,this.source.add(oF,vF?{decoderConfig:HF}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var FF;const jF=Qv(this.boxes);this.boxes=[],this.onFragment({bytes:jF,endUs:null!==(FF=this.addingTimestampUs)&&void 0!==FF?FF:this.lastTimestampUs+1e6*this.frameDurationS})}}function Qv(FF){const jF=new Uint8Array(FF.reduce(((FF,jF)=>FF+jF.byteLength),0));let pF=0;for(const HF of FF)jF.set(HF,pF),pF+=HF.byteLength;return jF}class mv{constructor(FF,jF,pF,HF){this.plan=FF,this.emit=pF,this.onSlotsLow=HF,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=jF}get partCount(){return this.nextIndex}addFragment(FF){let{bytes:jF,endUs:pF}=FF;this.pendingBytes>0&&this.pendingBytes+jF.byteLength>this.plan.maxBytes&&this.emitPending();let HF=0;for(;jF.byteLength-HF>this.plan.maxBytes-this.pendingBytes;){const FF=this.plan.maxBytes-this.pendingBytes;this.hold(jF.subarray(HF,HF+FF)),HF+=FF,this.emitPending()}this.hold(jF.subarray(HF)),this.completeUntilUs=pF,pF-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(FF){this.pending.push(FF),this.pendingBytes+=FF.byteLength}emitPending(){var FF;const jF=Qv(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(FF=this.completeUntilUs)&&void 0!==FF?FF:this.partStartUs,this.emit({index:this.nextIndex++,bytes:jF,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class Iv{constructor(FF,jF,pF,HF){let oF=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,vF=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=FF,this.partPlan=jF,this.post=pF,this.onSegmentEncoded=HF,this.journal=oF,this.onMuxFailed=vF,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(FF){const jF=TF()-FF;(jF<this.epochOffsetMs||jF-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=jF)}recordingMs(FF){return FF/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(FF){const jF=null===this.segment?0:(FF-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||jF>=this.segmentDurationMs))&&(this.pendingCutUs=FF);const pF=this.keyFrameMissed||this.pendingCutUs===FF;return this.cutRequested=!1,this.keyFrameMissed=!1,pF}onChunk(FF,jF,pF){if(null!==jF&&void 0!==jF&&jF.decoderConfig&&(this.decoderConfig=jF.decoderConfig),null!==this.pendingCutUs&&FF.timestamp>=this.pendingCutUs){if("key"!==FF.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(FF.timestamp,pF),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const HF=this.segment;if(null===HF.journalHeader)return HF.mp4.add(FF,this.decoderConfig),FF.byteLength;const oF=new Uint8Array(FF.byteLength);return FF.copyTo(oF),HF.mp4.addData(oF,FF.type,FF.timestamp,this.decoderConfig),HF.chunkTimestampsUs.push(FF.timestamp),HF.unjournaled.push({recordingId:HF.journalHeader.recordingId,segmentId:HF.journalId,index:HF.chunkCount++,timestampUs:FF.timestamp,key:"key"===FF.type,data:oF}),performance.now()-HF.lastJournalMs>=250&&this.journalChunks(HF),FF.byteLength}openSegment(FF,jF){const pF=this.nextJournalId++,HF=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:pF,containerCodec:jF.containerCodec,codec:jF.codec,width:jF.width,height:jF.height,fps:jF.fps,decoderConfig:this.decoderConfig,firstTimestampUs:FF,epochOffsetMs:this.epochOffsetMs}:null,oF=[],vF=new mv(this.partPlan,FF,(vF=>{this.postPart(pF,jF,FF,vF,null===HF?null:oF)}),(()=>{var FF;(null===(FF=this.segment)||void 0===FF?void 0:FF.journalId)===pF&&this.requestCut()})),WF=this.partPlan.keyframeIntervalMs/1e3*.9,tF=new Xv(jF.containerCodec,FF,1/jF.fps,WF,(FF=>{vF.addFragment(FF)}));return this.post({type:"videoSegmentOpened",journalId:pF}),{mp4:tF,parts:vF,format:jF,journalId:pF,journalHeader:HF,unjournaled:[],chunkTimestampsUs:oF,chunkCount:0,lastJournalMs:performance.now()}}postPart(FF,jF,pF,HF,oF){const{width:vF,height:WF,codec:tF,fps:KF}=jF,{startMs:zF}=function(FF,jF,pF,HF){const oF=FF/1e3+pF;return{startMs:oF,endMs:oF+jF/1e3+1e3/HF}}(pF,0,this.epochOffsetMs,KF),{completeUntilUs:CF}=HF,qF=null===CF?zF:this.recordingMs(CF),gF=HF.bytes.buffer,iF=null===oF||null===CF?null:function(FF,jF){let pF=0,HF=FF.length;for(;pF<HF;){const oF=pF+HF>>1;FF[oF]<jF?pF=oF+1:HF=oF}return pF}(oF,CF);this.post({type:"videoPart",journalId:FF,index:HF.index,bytes:gF,meta:{startMs:zF,endMs:qF,width:vF,height:WF,codec:tF},completeUntilUs:CF,completeUntilIndex:iF},[gF])}journalChunks(FF){const jF=FF.journalHeader;null!==this.journal&&null!==jF&&0!==FF.unjournaled.length&&(jF.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...jF},FF.unjournaled),FF.unjournaled=[],FF.lastJournalMs=performance.now())}closeSegment(FF){const jF=this.segment;this.segment=null,this.pendingCutUs=null,null!==jF&&(FF&&this.onSegmentEncoded(),this.journalChunks(jF),this.finishing=this.finishing.then((async()=>{let FF=null;try{await jF.mp4.finish()}catch(pF){FF=pF}jF.parts.finish(),this.post({type:"videoSegmentClosed",journalId:jF.journalId,parts:jF.parts.partCount}),null!==FF&&(console.error("Failed to finish a session replay video segment.",FF),this.onMuxFailed(FF instanceof Error?FF.message:String(FF)))})).catch((FF=>{console.error("Failed to close a session replay video segment.",FF)})))}whenFinished(){return this.finishing}}function Mv(FF,jF){return null!==FF&&jF>=FF}class Tv{constructor(FF,jF,pF,HF,oF){let vF=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=FF,this.cssSize=pF,this.post=HF,this.encoderPreference=oF,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new OF,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new iF(function(FF){const jF=qF.map((jF=>gF(FF,jF)));let pF=jF.length-1;for(;pF>0&&jF[pF].maxFps===jF[pF-1].maxFps&&jF[pF].maxMacroblocks===jF[pF-1].maxMacroblocks;)pF--;return pF}(FF)),this.limiter=new JF(FF.maxFps),this.captureFps=FF.maxFps,this.segmenter=new Iv(FF.segmentDurationMs,jF,HF,(()=>{this.encoderFailures=0}),vF,(FF=>{this.stopVideo(`Muxer failed: ${FF}`)})),this.still=new mF(HF),this.stats=this.emptyStats()}handleFrame(FF,jF,pF){const HF=performance.now();try{this.stats.deliveredFrames++;const oF=FF.timestamp/1e3;if(this.segmenter.noteFrameArrival(oF),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(oF))return void this.stats.droppedForFpsCap++;if(this.still.offer(FF,this.segmenter.recordingMs(FF.timestamp)),null===pF)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(jF),this.noteCaptureFps(pF,HF),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Mv(this.rebuildDueMs,HF)||Mv(this.fpsRebuildDueMs,HF)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=Mv(this.rebuildDueMs,HF)?null:this.rebuildDueMs,this.fpsRebuildDueMs=Mv(this.fpsRebuildDueMs,HF)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,FF)}finally{FF.close();const jF=performance.now()-HF;this.stats.workerBusyMs+=jF,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,jF),this.maybePostStats(HF)}}resize(FF){0!==FF.width&&0!==FF.height&&(this.cssSize=FF,this.scheduleRebuildIfSizeChanged())}updateHealth(FF,jF){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const pF=this.quality.getLevelIndex(),HF=this.levelLimits().maxMacroblocks,oF=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:FF,pingMs:jF});if(this.backpressureDropsSinceHealth=0,oF){const{maxFps:FF,maxMacroblocks:jF}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:FF,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(FF),this.quality.getLevelIndex()<pF?this.rebuildDueMs=performance.now()+2e3:(null===this.active||jF!==HF||FF<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(FF){return this.hidden=FF,FF?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(FF){this.suspended=!0;const jF=this.operations.then(FF).catch((FF=>{console.error("Session replay encoder operation failed.",FF)})).finally((()=>{this.operations===jF&&(this.suspended=!1)}));return this.operations=jF,jF}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var FF;null===(FF=this.active)||void 0===FF||FF.encoder.close(),this.active=null}async drainAndCloseSegment(){const FF=this.active;null===FF||await async function(FF,jF){let pF;const HF=new Promise((FF=>{pF=setTimeout((()=>{FF(!1)}),jF)}));try{return await Promise.race([FF.then((()=>!0)),HF])}finally{clearTimeout(pF)}}(FF.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(FF,"flush timed out")}encode(FF,jF){const pF=this.segmenter.needsKeyFrame(jF.timestamp)||jF.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;pF&&(this.lastKeyframeUs=jF.timestamp);const HF=this.scaleToEncoder(FF,jF);try{FF.encoder.encode(HF,{keyFrame:pF})}catch(oF){return void(oF instanceof DOMException&&("InvalidStateError"===oF.name||"EncodingError"===oF.name)?this.failEncoder(FF,oF.message):++this.refusedFrames>=30?this.failEncoder(FF,`refused 30 frames in a row: ${String(oF)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",oF))}finally{HF!==jF&&HF.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(FF,jF){let pF=jF;if(!this.scalerFailed)try{pF=this.scaler.scale(jF,FF.size)}catch(HF){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",HF)}return pF.displayWidth===FF.size.width&&pF.displayHeight===FF.size.height||(FF.sentMismatchedFrame=!0),pF}onEncoderOutput(FF,jF,pF){const HF=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(FF,jF,{containerCodec:pF.candidate.containerCodec,codec:pF.candidate.config.codec,width:pF.size.width,height:pF.size.height,fps:pF.fps}),this.stats.workerBusyMs+=performance.now()-HF}noteBackingSize(FF){null!==this.backingSize&&lF(this.backingSize,FF)||(this.backingSize=FF,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(FF,jF){this.captureFps=FF,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=jF+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(FF){return!lF(FF.size,this.targetSize())||FF.maxMacroblocks!==this.levelLimits().maxMacroblocks||FF.fps!==this.encodeFps()}targetSize(){var FF;return function(FF,jF,pF){const HF=jF.width*jF.height<FF.width*FF.height?jF:FF;let oF=sF(Math.max(HF.width,64)),vF=sF(Math.max(HF.height,64));if(ZF({width:oF,height:vF})>pF){const FF=oF,jF=vF;for(oF=sF(oF*Math.sqrt(16*pF*16/(oF*vF))),vF=sF(oF*jF/FF);ZF({width:oF,height:vF})>pF;)oF-=2,vF=sF(oF*jF/FF)}return{width:oF,height:vF}}(this.cssSize,null!==(FF=this.backingSize)&&void 0!==FF?FF:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||lF(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const FF=performance.now(),jF=this.encodeFps(),pF=this.targetSize(),{maxMacroblocks:HF}=this.levelLimits(),oF=HF/this.config.maxMacroblocks,vF=function(FF){const jF={width:FF.width,height:FF.height,bitrate:FF.bitrate,framerate:FF.maxFps},pF=[],HF=[FF.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],oF=FF.preferQualityLatency?bF:hF;for(const vF of HF)for(const FF of RF)for(const HF of DF)for(const WF of oF)pF.push({config:{...jF,codec:FF,hardwareAcceleration:vF,bitrateMode:HF,latencyMode:WF,avc:{format:"avc"}},containerCodec:"avc"});return pF.push({config:{...jF,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),pF}({...pF,bitrate:Math.round(yF(this.config,pF,oF)*jF/this.config.maxFps),maxFps:jF,...this.encoderPreference});let WF=null,tF=0;for(let qF=this.firstViableCandidate;qF<vF.length&&null===WF;qF++){const FF=await VideoEncoder.isConfigSupported(vF[qF].config).catch((FF=>(console.warn("VideoEncoder.isConfigSupported threw.",vF[qF].config,FF),null)));null!==FF&&void 0!==FF&&FF.supported&&(WF=vF[qF],tF=qF,this.firstViableCandidate=qF)}if(null===WF)return void this.markUnavailable(`No supported encoder config at ${pF.width}x${pF.height}`);const KF=new VideoEncoder({output:(FF,jF)=>{this.onEncoderOutput(FF,jF,zF)},error:FF=>{this.failEncoder(zF,FF.message)}}),zF={encoder:KF,candidates:vF,candidateIndex:tF,candidate:WF,size:pF,fps:jF,maxMacroblocks:HF,sentMismatchedFrame:!1};this.active=zF,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=Mv(this.rebuildDueMs,FF)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{KF.configure(WF.config)}catch(CF){return void this.failEncoder(zF,CF instanceof Error?CF.message:String(CF))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return gF(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(FF,jF){console.error("Session replay encoder failed.",FF.candidate.config,jF),this.active===FF&&(this.active=null,"closed"!==FF.encoder.state&&FF.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(FF,jF,pF){var HF;let oF=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const vF=null===(HF=FF[jF])||void 0===HF?void 0:HF.config.hardwareAcceleration;if(!("prefer-hardware"===vF&&pF||"no-preference"!==vF&&oF))return jF+1;for(let WF=jF+1;WF<FF.length;WF++)if(FF[WF].config.hardwareAcceleration!==vF)return WF;return FF.length}(FF.candidates,FF.candidateIndex,FF.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${jF}`))}stopVideo(FF){if(this.unavailable)return;const jF=this.active;this.active=null,null!==jF&&"closed"!==jF.encoder.state&&jF.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(FF)}markUnavailable(FF){console.warn(`Session replay video stopped: ${FF}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:FF})}))}maybePostStats(FF){var jF,pF,HF,oF;const vF=FF-this.statsWindowStartMs;if(vF<5e3)return;const WF=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:vF,qualityLevel:this.quality.getLevelIndex(),codec:null!==(jF=null===WF||void 0===WF?void 0:WF.candidate.config.codec)&&void 0!==jF?jF:null,hardwareAcceleration:null!==(pF=null===WF||void 0===WF?void 0:WF.candidate.config.hardwareAcceleration)&&void 0!==pF?pF:null,encodeWidth:null!==(HF=null===WF||void 0===WF?void 0:WF.size.width)&&void 0!==HF?HF:0,encodeHeight:null!==(oF=null===WF||void 0===WF?void 0:WF.size.height)&&void 0!==oF?oF:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=FF}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Lv=null,xv=0;function fv(FF){let jF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(FF,{transfer:jF})}self.onmessage=FF=>{const jF=FF.data;switch(jF.type){case"init":Lv=new Tv(jF.videoConfig,jF.partPlan,jF.cssSize,fv,jF.encoderPreference,jF.journalRecordingId&&zF.supported?{recordingId:jF.journalRecordingId,journal:new zF}:null);break;case"frame":if(null===Lv){console.warn("Session replay video worker got a frame before its pipeline started"),jF.image.close();break}!function(FF,jF,pF,HF,oF){if(jF instanceof VideoFrame)return void FF.handleFrame(jF,HF,oF);let vF;try{vF=new VideoFrame(jF,{timestamp:pF})}catch(WF){return 0===xv++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",WF),void(30===xv&&FF.stopVideo(`Bitmap frames keep failing: ${WF instanceof Error?WF.message:String(WF)}`))}finally{jF.close()}xv=0,FF.handleFrame(vF,HF,oF)}(Lv,jF.image,jF.timestampUs,jF.pg,jF.captureFps);break;case"resize":Lv.resize(jF.cssSize);break;case"health":Lv.updateHealth(jF.gameFps,jF.pingMs);break;case"hidden":Lv.setHidden(jF.hidden);break;case"flush":Lv.flushSegment();break;case"cut":Lv.cutAtNextFrame();break;case"gameJoined":Lv.gameJoined()}}})();', "Worker", void 0, pF.p + "sessionReplayVideo.worker.f694cd32.worker.js")
    }

    function Cj(FF) {
      return Math.max(2, 2 * Math.floor(FF / 2))
    }

    function qj(FF) {
      return Math.ceil(FF.width / 16) * Math.ceil(FF.height / 16)
    }
    class gj {
      constructor(FF) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / FF
      }
      setMaxFps(FF) {
        const jF = 1e3 / FF;
        this.nextDueMs += jF - this.intervalMs, this.intervalMs = jF
      }
      shouldKeep(FF) {
        return !(FF < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = FF - this.nextDueMs > this.intervalMs ? FF + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class ij {
      constructor(FF, jF, pF) {
        this.budgetMsPerSecond = FF, this.minFps = jF, this.smoothedCostMs = pF
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(FF) {
        const jF = this.paused ? .5 : .05;
        this.smoothedCostMs += (FF - this.smoothedCostMs) * jF
      }
      maxFps(FF) {
        return this.paused ? .1 : Math.min(FF, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class lj {
      static isSupported() {
        const FF = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== FF && "requestFrame" in FF.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(FF, jF, pF) {
        this.onFrame = jF, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = FF.captureStream(0);
        const HF = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in HF ? HF : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(pF), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const FF of this.stream.getTracks()) FF.stop();
        this.video.srcObject = null
      }
    }
    class sj {
      constructor(FF, jF, pF, HF, oF) {
        this.worker = FF, this.grab = HF, this.events = oF, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = pF.msPerSecond, this.frameCostFloorMs = pF.frameCostFloorMs, this.budget = new ij(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = jF, this.captureFps = this.budgetedFps(), this.frameLimiter = new gj(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(FF) {
        if (this.stop(), this.render = FF, "stream" === this.grab.path) {
          const jF = new lj(FF.canvas, (FF => {
            this.onStreamFrame(FF)
          }), (FF => {
            this.stream === jF && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${FF instanceof Error?FF.message:String(FF)}`))
          }));
          this.stream = jF
        }
      }
      stop() {
        var FF;
        this.render = null, this.pendingGrab = null, null === (FF = this.stream) || void 0 === FF || FF.close(), this.stream = null
      }
      setMaxFps(FF) {
        this.wantedFps = FF, this.applyFps()
      }
      onAfterRender() {
        const FF = performance.timeOrigin + performance.now(),
          jF = this.render;
        if (null === jF) return;
        const pF = performance.now();
        if (null !== this.pendingGrab) {
          if (pF - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(FF)) return;
        const HF = {
          startMs: pF,
          timestampUs: Math.round(1e3 * FF),
          pg: {
            width: jF.canvas.width,
            height: jF.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, HF) : "bitmap" === this.grab.path ? this.grabBitmap(jF.canvas, HF) : this.grabVideoFrame(jF.canvas, HF)
      }
      requestStreamFrame(FF, jF) {
        this.pendingGrab = jF;
        try {
          FF.request()
        } catch (pF) {
          return this.pendingGrab = null, void this.grabFailed(pF)
        }
        jF.syncMs = performance.now() - jF.startMs
      }
      grabVideoFrame(FF, jF) {
        let pF;
        try {
          pF = new VideoFrame(FF, {
            timestamp: jF.timestampUs
          })
        } catch (HF) {
          return void this.grabFailed(HF)
        }
        this.deliver(pF, jF), this.recordCost(Math.max(2 * (performance.now() - jF.startMs), this.frameCostFloorMs))
      }
      grabBitmap(FF, jF) {
        const pF = this.grab.cssSize(),
          HF = function(FF, jF, pF) {
            const HF = jF.width * jF.height < FF.width * FF.height ? jF : FF;
            let oF = Cj(Math.max(HF.width, 64)),
              vF = Cj(Math.max(HF.height, 64));
            if (qj({
                width: oF,
                height: vF
              }) > pF) {
              const FF = oF,
                jF = vF;
              for (oF = Cj(oF * Math.sqrt(16 * pF * 16 / (oF * vF))), vF = Cj(oF * jF / FF); qj({
                  width: oF,
                  height: vF
                }) > pF;) oF -= 2, vF = Cj(oF * jF / FF)
            }
            return {
              width: oF,
              height: vF
            }
          }(0 === pF.width ? jF.pg : pF, jF.pg, this.grab.maxMacroblocks);
        this.pendingGrab = jF, createImageBitmap(FF, {
          resizeWidth: HF.width,
          resizeHeight: HF.height,
          resizeQuality: "low"
        }).then((FF => {
          this.pendingGrab === jF ? (this.pendingGrab = null, this.deliverMeasured(FF, jF)) : FF.close()
        }), (FF => {
          this.pendingGrab === jF && (this.pendingGrab = null, this.grabFailed(FF))
        })), jF.syncMs = performance.now() - jF.startMs
      }
      onStreamFrame(FF) {
        const jF = this.pendingGrab;
        if (null === jF) return;
        this.pendingGrab = null;
        const pF = performance.now();
        let HF;
        try {
          HF = new VideoFrame(FF, {
            timestamp: jF.timestampUs
          })
        } catch (oF) {
          return void this.grabFailed(oF)
        }
        jF.syncMs += performance.now() - pF, this.deliverMeasured(HF, jF)
      }
      deliverMeasured(FF, jF) {
        const pF = performance.now();
        this.deliver(FF, jF), this.recordCost(Math.max(jF.syncMs + performance.now() - pF, this.frameCostFloorMs))
      }
      deliver(FF, jF) {
        const pF = {
          type: "frame",
          image: FF,
          timestampUs: jF.timestampUs,
          pg: jF.pg,
          captureFps: jF.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(pF, [FF])
        } catch (HF) {
          return FF.close(), void this.grabFailed(HF)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(FF) {
        this.budget.record(FF), this.applyFps()
      }
      grabFailed(FF) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", FF);
        !(FF instanceof DOMException && "InvalidStateError" === FF.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${FF instanceof Error?FF.message:String(FF)}`))
      }
      applyFps() {
        const FF = this.budgetedFps();
        if (FF === this.captureFps) return;
        this.captureFps = FF, this.frameLimiter.setMaxFps(FF);
        const jF = this.budgetMsPerSecond > 0 && this.budget.paused;
        jF !== this.paused && (this.paused = jF, this.events.pausedChanged(jF, this.budget.averageCostMs), jF && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var Zj = pF(1446);
    class yj {
      constructor(FF) {
        this.events = FF, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var FF;
        const jF = (0, Zj.U)().gameRender();
        if (null === jF || jF.canvas === this.canvas) return jF;
        const pF = null !== this.canvas;
        return this.canvas = jF.canvas, this.observe(jF.canvas, null !== (FF = jF.contextEvents) && void 0 !== FF ? FF : jF.canvas), pF ? this.events.onCanvasSwapped(jF) : this.events.onFirstCanvas(jF), jF
      }
      stop() {
        var FF, jF;
        null === (FF = this.resizeObserver) || void 0 === FF || FF.disconnect(), null === (jF = this.listeners) || void 0 === jF || jF.abort()
      }
      observe(FF, jF) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: pF
        } = this.listeners;
        jF.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: pF
        }), jF.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: pF
        });
        const HF = FF.getBoundingClientRect();
        this.size = {
          width: Math.round(HF.width),
          height: Math.round(HF.height)
        }, this.resizeObserver = new ResizeObserver((FF => {
          const jF = FF[FF.length - 1].contentRect,
            pF = {
              width: Math.round(jF.width),
              height: Math.round(jF.height)
            };
          0 !== pF.width && 0 !== pF.height && (this.size = pF, this.events.onResized(pF))
        })), this.resizeObserver.observe(FF)
      }
    }
    const Jj = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Rj = 12e4;
    class Dj extends Error {
      constructor(FF, jF) {
        super(jF), this.reason = FF
      }
    }
    class hj {
      constructor(FF, jF, pF, HF, oF) {
        this.access = FF, this.uploadToken = jF, this.transport = pF, this.callbacks = HF, this.options = oF, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(FF) {
        return this.segments.has(FF)
      }
      open(FF, jF) {
        this.segments.set(FF, {
          journalId: FF,
          sequence: jF,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(FF, jF) {
        const pF = this.segments.get(FF);
        if (void 0 !== pF) {
          pF.parts.push(jF), pF.bytes += jF.bytes.byteLength, !pF.cut && null === pF.totalParts && pF.bytes > this.options.maxHeldBytes / 2 && (pF.cut = !0, this.callbacks.cut());
          for (const FF of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(FF, "byteCap"), this.downUntilMs = this.options.nowMs() + Rj
          }
          this.pump()
        }
      }
      close(FF, jF) {
        const pF = this.segments.get(FF);
        void 0 !== pF && (pF.totalParts = jF, this.pump())
      }
      forget(FF) {
        this.segments.delete(FF)
      }
      releaseAll() {
        for (const FF of this.segments.values()) FF.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: FF.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let FF = 0;
        for (const jF of this.segments.values()) FF += jF.bytes;
        return FF
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let jF = this.nextWork(); null !== jF; jF = this.nextWork()) try {
            await this.advance(jF)
          } catch (FF) {
            const pF = FF instanceof Dj ? FF.reason : "unreachable",
              HF = "unreachable" === pF || "refused" === pF;
            console.warn(`Session replay part joiner failed on video segment ${jF.sequence}; uploading ${HF?"every held segment":"it"} straight to storage.`, FF), "unreachable" === pF && (this.downUntilMs = this.options.nowMs() + Rj);
            for (const oF of HF ? [...this.segments.values()] : [jF]) this.handBack(oF, pF)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const FF of this.segments.values())
          if (FF.sentParts < FF.parts.length || FF.totalParts === FF.parts.length) return FF;
        return null
      }
      async advance(FF) {
        if (FF.sentParts < FF.parts.length) return this.expectHeld(await this.sendPart(FF, FF.parts[FF.sentParts])), void FF.sentParts++;
        for (let jF = 0; this.owns(FF.journalId); jF++) {
          const pF = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: FF.sequence,
            parts: FF.parts.length
          })));
          if (!this.owns(FF.journalId)) return;
          if ("stored" === pF.outcome && pF.stored.parts === FF.parts.length) return this.segments.delete(FF.journalId), void this.callbacks.stored(FF.journalId, FF.sequence, pF.stored);
          if ("missing" !== pF.outcome || jF >= 2) throw this.failure(pF);
          for (const jF of pF.parts) {
            if (!this.owns(FF.journalId)) return;
            const pF = FF.parts[jF];
            if (void 0 === pF) throw new Dj("missing", `the joiner asked for part ${jF} of ${FF.parts.length}`);
            this.expectHeld(await this.sendPart(FF, pF))
          }
        }
      }
      sendPart(FF, jF) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: FF.sequence,
          index: jF.index,
          meta: {
            ...jF.meta,
            startMs: Math.round(jF.meta.startMs),
            endMs: Math.round(jF.meta.endMs)
          },
          completeUntilUs: jF.completeUntilUs
        }, jF.bytes)))
      }
      expectHeld(FF) {
        if ("buffered" !== FF.outcome) throw this.failure(FF)
      }
      failure(FF) {
        if ("refused" === FF.outcome) return this.refused = !0, new Dj("refused", `refused: ${FF.reason}`);
        const jF = "stored" === FF.outcome ? "shortStored" : "missing" === FF.outcome ? "missing" : "closed";
        return new Dj(jF, `answered ${FF.outcome}`)
      }
      async request(FF) {
        for (let pF = 1;; pF++) {
          try {
            return await FF()
          } catch (jF) {
            if (pF >= 3) throw jF
          }
          await this.options.wait(1e3 * 2 ** (pF - 1))
        }
      }
      handBack(FF, jF) {
        this.segments.delete(FF.journalId) && (this.stats.handBacks[jF]++, this.callbacks.handBack(FF.journalId, FF.sequence, FF.parts, FF.totalParts))
      }
    }
    const bj = LF.b;
    class Oj {
      constructor(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = FF, this.uploadToken = jF, this.nextTelemetrySequence = pF, this.queuedDomAfter = HF, this.nowMs = oF, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(FF, jF, pF, HF, oF) {
        const vF = this.segment(FF, jF, pF, HF);
        if (void 0 === oF) return void this.request(vF, 0);
        const WF = oF.then((() => {
          this.stopped || this.segments.get(Xj(FF, jF)) !== vF || vF.requested || this.request(vF, 0), this.videoDue === WF && (this.videoDue = null)
        }));
        this.videoDue = WF
      }
      async takeDom(FF) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, FF);
        const jF = this.dom;
        if ((null === jF || void 0 === jF ? void 0 : jF.sequence) !== FF) return;
        this.dom = null;
        const pF = await jF.upload;
        return void 0 !== pF && Yj(pF, this.nowMs()) ? pF.upload : void 0
      }
      async get(FF, jF, pF, HF, oF) {
        const vF = this.segment(FF, jF, pF, oF),
          WF = vF.requests.find((FF => HF >= FF.first && HF < FF.end));
        if (void 0 === this.valid(vF, HF) && void 0 !== WF) {
          const FF = await WF.answer.catch((() => null));
          if (null !== FF && "rejected" in FF) return FF
        }
        let tF = this.valid(vF, HF);
        if (void 0 === tF) {
          const FF = await this.request(vF, HF).answer;
          if ("rejected" in FF) return FF;
          tF = FF[0]
        }
        return tF
      }
      takeTelemetry(FF) {
        const jF = this.telemetry;
        if ((null === jF || void 0 === jF ? void 0 : jF.sequence) === FF) return this.telemetry = null, Yj(jF.dz, this.nowMs()) ? jF.dz.target : void 0
      }
      peek(FF, jF, pF) {
        const HF = this.segments.get(Xj(FF, jF));
        return void 0 === HF ? void 0 : this.valid(HF, pF)
      }
      expire(FF, jF, pF) {
        const HF = this.segments.get(Xj(FF, jF)),
          oF = null === HF || void 0 === HF ? void 0 : HF.dz.get(pF);
        if (void 0 !== HF && void 0 !== oF)
          for (const [vF, WF] of HF.dz) WF.expiresAtMs <= oF.expiresAtMs && HF.dz.delete(vF)
      }
      stop() {
        this.stopped = !0
      }
      forget(FF, jF) {
        this.segments.delete(Xj(FF, jF))
      }
      segment(FF, jF, pF, HF) {
        const oF = Xj(FF, jF);
        let vF = this.segments.get(oF);
        return void 0 === vF && (vF = {
          kind: FF,
          sequence: jF,
          contentType: pF,
          slots: HF,
          dz: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(oF, vF)), vF
      }
      valid(FF, jF) {
        const pF = FF.dz.get(jF);
        return void 0 !== pF && Yj(pF, this.nowMs()) ? pF.target : void 0
      }
      telemetryToAskFor() {
        const FF = this.nextTelemetrySequence(),
          jF = this.telemetry;
        return this.telemetryAsked === FF || null !== jF && jF.sequence === FF && Yj(jF.dz, this.nowMs()) ? null : FF
      }
      domToAskFor() {
        var FF;
        const jF = this.queuedDomAfter(this.domTaken);
        return null === jF || jF.sequence === (null === (FF = this.dom) || void 0 === FF ? void 0 : FF.sequence) ? null : jF
      }
      request(FF, jF) {
        const pF = jF < FF.slots.count ? FF.slots.count : jF + 1,
          HF = this.nowMs();
        FF.requested = !0;
        const oF = "video" === FF.kind ? this.telemetryToAskFor() : null;
        null !== oF && (this.telemetryAsked = oF);
        const vF = "video" === FF.kind ? this.domToAskFor() : null,
          WF = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: FF.kind,
            sequence: FF.sequence,
            contentType: FF.contentType,
            parts: {
              first: jF,
              count: pF - jF,
              maxBytes: FF.slots.maxBytes
            },
            ...null === oF ? {} : {
              nextTelemetry: {
                sequence: oF,
                maxBytes: bj
              }
            },
            ...null === vF ? {} : {
              dom: vF
            }
          });
        if (null !== vF) {
          const FF = WF.then((FF => {
            if ("rejected" in FF || void 0 === FF.domUpload) return;
            const {
              expiresInSecs: jF,
              ...pF
            } = FF.domUpload;
            return {
              upload: pF,
              expiresAtMs: HF + 1e3 * jF
            }
          }), (() => {
            var FF;
            (null === (FF = this.dom) || void 0 === FF ? void 0 : FF.sequence) === vF.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: vF.sequence,
            upload: FF
          }
        }
        const tF = WF.then((pF => {
            var vF, WF;
            if ("rejected" in pF) return pF;
            const tF = HF + 1e3 * pF.expiresInSecs;
            pF.targets.forEach(((pF, HF) => {
              FF.dz.set(jF + HF, {
                target: pF,
                expiresAtMs: tF
              })
            }));
            return null !== oF && oF >= this.nextTelemetrySequence() && (null !== (vF = null === (WF = this.telemetry) || void 0 === WF ? void 0 : WF.sequence) && void 0 !== vF ? vF : -1) <= oF && void 0 !== pF.telemetryTarget && (this.telemetry = {
              sequence: oF,
              dz: {
                target: pF.telemetryTarget,
                expiresAtMs: tF
              }
            }), pF.targets
          })),
          KF = {
            first: jF,
            end: pF,
            answer: tF
          };
        FF.requests.push(KF);
        const zF = () => {
          FF.requests.splice(FF.requests.indexOf(KF), 1), null !== oF && this.telemetryAsked === oF && (this.telemetryAsked = null)
        };
        return tF.then(zF, zF), KF
      }
    }

    function Yj(FF, jF) {
      return FF.expiresAtMs - 6e4 > jF
    }

    function Xj(FF, jF) {
      return `${FF}:${jF}`
    }
    const Qj = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function mj(FF) {
      return new Promise((jF => {
        const pF = () => {
            clearTimeout(HF), window.removeEventListener("online", pF), jF()
          },
          HF = setTimeout(pF, FF);
        window.addEventListener("online", pF)
      }))
    }
    const Ij = ["video", "dom"],
      Mj = "video",
      Tj = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Lj = "an earlier part of its segment was dropped",
      xj = new Set([403, 408, 409, 429]),
      fj = new Set(["RequestTimeout", "IncompleteBody"]);
    class aj {
      constructor(FF, jF, pF, HF) {
        this.transport = FF, this.uploadToken = jF, this.options = pF, this.callbacks = HF, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new Oj(FF, jF, (() => {
          var FF;
          return null !== (FF = this.nextSequence.get("telemetry")) && void 0 !== FF ? FF : 0
        }), (FF => {
          const jF = this.queue.find((jF => "dom" === jF.kind && jF.sequence > FF));
          return void 0 === jF ? null : {
            sequence: jF.sequence,
            byteLength: jF.bytes.byteLength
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
        return this.queue.map((FF => {
          let {
            kind: jF,
            sequence: pF,
            meta: HF
          } = FF;
          return {
            kind: jF,
            sequence: pF,
            meta: HF
          }
        }))
      }
      openSegment(FF, jF, pF, HF) {
        const oF = this.takeSequence(FF);
        return this.prefetchTargets(FF, oF, jF, pF, HF), oF
      }
      prefetchTargets(FF, jF, pF, HF, oF) {
        this.stopped || this.targets.prefetch(FF, jF, pF, HF, oF)
      }
      peekTarget(FF, jF, pF) {
        return this.targets.peek(FF, jF, pF)
      }
      closeSegment(FF, jF) {
        this.targets.forget(FF, jF), FF === Mj && this.brokenSegments.delete(jF)
      }
      enqueue(FF) {
        var jF, pF, HF;
        const oF = null !== (jF = null !== (pF = null === (HF = FF.part) || void 0 === HF ? void 0 : HF.sequence) && void 0 !== pF ? pF : FF.sequence) && void 0 !== jF ? jF : null;
        if (this.stopped) return this.callbacks.onDropped(FF, "uploader stopped", oF), null;
        if (null !== oF && FF.kind === Mj && this.brokenSegments.has(oF)) return this.callbacks.onDropped(FF, Lj, oF), null;
        "still" === FF.kind && this.removeQueued(FF.kind);
        const vF = {
            ...FF,
            sequence: null !== oF && void 0 !== oF ? oF : this.takeSequence(FF.kind)
          },
          WF = this.queue.findIndex(((jF, pF) => (pF > 0 || !this.uploadInFlight) && Tj[jF.kind] > Tj[FF.kind]));
        return this.queue.splice(-1 === WF ? this.queue.length : WF, 0, vF), this.queuedBytes += FF.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(vF) ? vF.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const FF of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= FF.bytes.byteLength, this.callbacks.onDropped(FF, "uploader stopped", FF.sequence)
      }
      takeSequence(FF) {
        var jF;
        const pF = null !== (jF = this.nextSequence.get(FF)) && void 0 !== jF ? jF : 0;
        return this.nextSequence.set(FF, pF + 1), pF
      }
      removeQueued(FF) {
        for (let jF = this.queue.length - 1; jF >= (this.uploadInFlight ? 1 : 0); jF--)
          if (this.queue[jF].kind === FF) {
            const [FF] = this.queue.splice(jF, 1);
            this.queuedBytes -= FF.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const FF of Ij)
          for (const jF of [!1, !0])
            for (let pF = this.uploadInFlight ? 1 : 0; pF < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const HF = this.queue[pF];
              if (HF.kind !== FF || !0 === HF.dropLast && !jF) {
                pF++;
                continue
              }
              const [oF] = this.queue.splice(pF, 1);
              this.queuedBytes -= oF.bytes.byteLength, this.callbacks.onDropped(oF, "backlog over cap", oF.sequence), this.segmentBroken(oF)
            }
      }
      segmentBroken(FF) {
        if (void 0 !== FF.part && FF.kind === Mj) {
          this.brokenSegments.add(FF.sequence);
          for (let jF = this.queue.length - 1; jF >= (this.uploadInFlight ? 1 : 0); jF--) {
            const pF = this.queue[jF];
            pF.kind === Mj && void 0 !== pF.part && pF.sequence === FF.sequence && (this.queue.splice(jF, 1), this.queuedBytes -= pF.bytes.byteLength, this.callbacks.onDropped(pF, Lj, pF.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const FF = this.queue[0];
            this.uploadInFlight = !0;
            const jF = await this.upload(FF);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= FF.bytes.byteLength, "uploaded" !== jF.type ? (this.callbacks.onDropped(FF, jF.reason, FF.sequence), this.segmentBroken(FF), "refused" !== jF.type || this.stopped || "telemetry" !== FF.kind || (console.warn(`Session replay uploads refused (${jF.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(jF.reason))) : this.callbacks.onUploaded(FF, FF.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(FF) {
        let jF = null,
          pF = 0;
        for (let oF = 1;; oF++) {
          try {
            if (null === jF) {
              const pF = await this.requestTarget(FF);
              if ("rejected" in pF) {
                if (!pF.retryable) return {
                  type: "refused",
                  reason: pF.reason
                };
                throw new Error(`rejected for now: ${pF.reason}`)
              }
              jF = pF
            }
            try {
              "put" === jF.type ? await this.transport.put(jF.url, FF.bytes, FF.contentType, jF.ifNoneMatch) : await this.transport.post(jF.target, FF.bytes, FF.contentType)
            } catch (HF) {
              if (HF instanceof NF.e && null !== HF.status && HF.status < 500 && !xj.has(HF.status) && (null === HF.storageCode || !fj.has(HF.storageCode))) return console.warn(`Session replay ${FF.kind} segment ${FF.sequence} refused by storage:`, HF), {
                type: "dropped",
                reason: HF.message
              };
              throw HF
            }
            return {
              type: "uploaded"
            }
          } catch (HF) {
            const oF = HF instanceof Error ? HF.message : String(HF),
              vF = void 0 === FF.part ? "" : ` part ${FF.part.index}`;
            if (console.warn(`Session replay ${FF.kind} segment ${FF.sequence}${vF} upload failed:`, HF), HF instanceof NF.e && (403 === HF.status && (jF = null, void 0 !== FF.part && this.targets.expire(FF.kind, FF.sequence, FF.part.index)), ++pF >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: oF
            }
          }
          const vF = Math.min(3e4, this.options.baseBackoffMs * 2 ** (oF - 1));
          if (await this.options.wait(vF * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(FF) {
        const {
          part: jF
        } = FF;
        if (void 0 !== jF) {
          const pF = await this.targets.get(FF.kind, FF.sequence, FF.contentType, jF.index, jF.slots);
          return "rejected" in pF ? pF : {
            type: "post",
            target: pF
          }
        }
        const pF = "dom" === FF.kind ? await this.targets.takeDom(FF.sequence) : void 0;
        if (void 0 !== pF) return {
          type: "put",
          url: pF.uploadUrl,
          ifNoneMatch: pF.ifNoneMatch
        };
        const HF = "telemetry" === FF.kind && FF.bytes.byteLength <= bj ? this.targets.takeTelemetry(FF.sequence) : void 0;
        if (void 0 !== HF) return {
          type: "post",
          target: HF
        };
        const oF = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: FF.kind,
          sequence: FF.sequence,
          contentType: FF.contentType,
          byteLength: FF.bytes.byteLength
        });
        return "rejected" in oF ? oF : {
          type: "put",
          url: oF.uploadUrl,
          ifNoneMatch: oF.ifNoneMatch
        }
      }
    }
    class Vj {
      constructor(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = FF, this.slots = jF, this.manifest = pF, this.journal = HF, this.cut = oF, this.joiner = vF, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(FF, jF) {
        switch (FF.type) {
          case "videoSegmentOpened": {
            var pF, HF;
            if (null !== (pF = this.joiner) && void 0 !== pF && pF.accepting) {
              var oF;
              const jF = this.uploader.takeSequence("video");
              this.joiner.open(FF.journalId, jF), this.openJournalId = FF.journalId, null === (oF = this.journal) || void 0 === oF || oF.videoQueued(FF.journalId, jF);
              break
            }
            const vF = this.uploader.openSegment("video", "video/mp4", this.slots, jF);
            this.segments.set(FF.journalId, {
              sequence: vF,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = FF.journalId, null === (HF = this.journal) || void 0 === HF || HF.videoQueued(FF.journalId, vF);
            break
          }
          case "videoPart": {
            var vF;
            if (null !== (vF = this.joiner) && void 0 !== vF && vF.owns(FF.journalId)) {
              const {
                index: jF,
                bytes: pF,
                meta: HF,
                completeUntilUs: oF,
                completeUntilIndex: vF
              } = FF;
              this.joiner.addPart(FF.journalId, {
                index: jF,
                bytes: pF,
                meta: HF,
                completeUntilUs: oF,
                completeUntilIndex: vF
              });
              break
            }
            const jF = this.segments.get(FF.journalId);
            void 0 !== jF && this.enqueuePart(FF.journalId, jF.sequence, FF);
            break
          }
          case "videoSegmentClosed": {
            var WF;
            if (null !== (WF = this.joiner) && void 0 !== WF && WF.owns(FF.journalId)) {
              var tF;
              if (this.openJournalId === FF.journalId && (this.openJournalId = null), FF.parts > 0) this.joiner.close(FF.journalId, FF.parts);
              else this.joiner.forget(FF.journalId), null === (tF = this.journal) || void 0 === tF || tF.videoSettled(FF.journalId);
              break
            }
            const jF = this.segments.get(FF.journalId);
            if (void 0 === jF) break;
            jF.totalParts = FF.parts, this.openJournalId === FF.journalId && (this.openJournalId = null), this.maybeDone(FF.journalId, jF);
            break
          }
        }
      }
      joinedStored(FF, jF, pF) {
        this.manifest.setVideoSegment(jF, pF.meta, null), this.storedWhole.set(jF, FF)
      }
      joinedHandedBack(FF, jF, pF, HF) {
        const oF = {
          sequence: jF,
          settledParts: 0,
          totalParts: HF,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(FF, oF), this.uploader.prefetchTargets("video", jF, "video/mp4", this.slots);
        for (const vF of pF) this.enqueuePart(FF, jF, vF)
      }
      enqueuePart(FF, jF, pF) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: pF.bytes,
          meta: {
            type: "video",
            meta: pF.meta,
            journalId: FF,
            index: pF.index,
            completeUntilUs: pF.completeUntilUs,
            completeUntilIndex: pF.completeUntilIndex
          },
          part: {
            sequence: jF,
            index: pF.index,
            slots: this.slots
          }
        })
      }
      landed(FF, jF) {
        if (null !== FF.completeUntilUs && FF.meta.endMs > FF.meta.startMs) {
          var pF, HF;
          const oF = this.segments.get(FF.journalId);
          void 0 !== oF && (oF.landedParts = FF.index + 1), this.manifest.setVideoSegment(jF, FF.meta, FF.index + 1), null === (pF = this.journal) || void 0 === pF || pF.videoPartLanded(FF.journalId, {
            partsLanded: FF.index + 1,
            completeUntilUs: FF.completeUntilUs,
            meta: FF.meta
          }, null !== (HF = FF.completeUntilIndex) && void 0 !== HF ? HF : 0)
        }
        this.settled(FF)
      }
      dropped(FF) {
        this.settled(FF), FF.journalId === this.openJournalId && FF.journalId !== this.cutJournalId && (this.cutJournalId = FF.journalId, this.cut())
      }
      listed(FF, jF) {
        if (null !== jF)
          for (const [HF, oF] of this.segments) oF.sequence === FF && (oF.listedParts = Math.max(oF.listedParts, jF), this.maybeDone(HF, oF));
        else {
          const jF = this.storedWhole.get(FF);
          var pF;
          void 0 !== jF && (this.storedWhole.delete(FF), null === (pF = this.journal) || void 0 === pF || pF.videoSettled(jF))
        }
      }
      settled(FF) {
        const jF = this.segments.get(FF.journalId);
        void 0 !== jF && (jF.settledParts++, this.maybeDone(FF.journalId, jF))
      }
      maybeDone(FF, jF) {
        if (null === jF.totalParts || jF.settledParts < jF.totalParts) return;
        const pF = jF.listedParts >= jF.landedParts;
        var HF, oF;
        jF.uploaded || (jF.uploaded = !0, this.uploader.closeSegment("video", jF.sequence), pF || null === (HF = this.journal) || void 0 === HF || HF.videoUploaded(FF));
        pF && (this.segments.delete(FF), null === (oF = this.journal) || void 0 === oF || oF.videoSettled(FF))
      }
    }
    var Ej = pF(4348),
      dj = pF(5865);
    class nj {
      constructor(FF, jF) {
        this.deps = FF, this.videoStatus = jF, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new yj({
          onFirstCanvas: FF => {
            void 0 === FF.noVideo ? this.attachToCanvas(FF) : "recorded" === this.videoStatus && (this.deps.debug.videoUnavailableReason = FF.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: FF => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== FF.noVideo ? this.videoUnavailable(FF.noVideo) : null !== this.capture && (this.capture.start(FF), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: FF => {
            this.postToWorker({
              type: "resize",
              cssSize: FF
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
      attachToCanvas(FF) {
        if (null !== this.deps.videoConfig && "recorded" === this.videoStatus) try {
          this.startVideo(FF, this.deps.videoConfig)
        } catch (jF) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", jF), this.videoUnavailable(`video couldn't start: ${jF instanceof Error?jF.message:String(jF)}`)
        }
      }
      startVideo(FF, jF) {
        var pF, HF, oF;
        const vF = new zj,
          WF = (0, QF.o)(jF),
          tF = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          KF = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => zF), tF),
          zF = new Vj(this.deps.uploader, WF, this.deps.manifest, this.deps.journal, tF, KF);
        vF.onmessage = FF => {
          this.onWorkerMessage(FF.data, zF)
        }, vF.onerror = FF => {
          console.error("Session replay video worker error.", FF.message), this.worker === vF && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${FF.message||"it didn't load"}`))
        }, this.worker = vF, this.uploads = zF, this.joiner = KF, this.deps.debug.joiner = null !== (pF = null === KF || void 0 === KF ? void 0 : KF.stats) && void 0 !== pF ? pF : null, this.videoStarted = !0, this.deps.stills.start();
        const CF = (0, AF.getOperatingSystem)(),
          qF = (0, BF.c)();
        this.postToWorker({
          type: "init",
          videoConfig: jF,
          partPlan: {
            ...WF,
            partDurationMs: jF.partDurationMs,
            keyframeIntervalMs: jF.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: jF.softwareEncoderPlatforms.includes(CF),
            preferQualityLatency: "ios" === CF
          },
          journalRecordingId: null !== (HF = null === (oF = this.deps.journal) || void 0 === oF ? void 0 : oF.recordingId) && void 0 !== HF ? HF : null
        });
        const gF = function(FF, jF, pF, HF) {
          const oF = HF && FF.streamGrabEngines.includes(pF) ? "stream" : FF.videoFrameGrabPlatforms.includes(jF) ? "videoFrame" : "bitmap";
          return {
            path: oF,
            frameCostFloorMs: Math.max(FF.captureFrameCostFloorMs, "stream" === oF ? 2.5 : 0, "ios" === jF ? 3.5 : 0)
          }
        }(jF, CF, qF, lj.isSupported() && !FF.renderer.endsWith("webgpu"));
        this.capture = new sj(vF, jF.maxFps, {
          msPerSecond: jF.captureBudgetMsPerSecond,
          frameCostFloorMs: gF.frameCostFloorMs
        }, {
          path: gF.path,
          maxMacroblocks: jF.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: FF => {
            this.endVideo(), this.videoStopped("stopped_error", FF)
          },
          pausedChanged: dj.i
        }), this.capture.start(FF)
      }
      createJoiner(FF, jF, pF) {
        return new hj(FF, this.deps.recording.uploadToken, new jj(FF.url), {
          stored: (FF, pF, HF) => {
            jF().joinedStored(FF, pF, HF), this.deps.pageExit.segmentLanded()
          },
          handBack: (FF, pF, HF, oF) => {
            jF().joinedHandedBack(FF, pF, HF, oF)
          },
          cut: pF
        }, {
          wait: mj,
          nowMs: Date.now,
          maxHeldBytes: Jj[this.deps.platformType]
        })
      }
      onWorkerMessage(FF, jF) {
        var pF, HF, oF, vF;
        switch (FF.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            jF.onWorkerMessage(FF, "videoSegmentOpened" === FF.type ? null === (pF = this.deps.dom()) || void 0 === pF ? void 0 : pF.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(FF, document.hidden);
            break;
          case "stats":
            oF = this.deps.debug, vF = FF.stats, oF.workerStats.push(vF), oF.workerStats.length > 120 && oF.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(FF.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = FF.level, null === (HF = this.capture) || void 0 === HF || HF.setMaxFps(FF.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, IF.b)(),
              level: FF.level,
              maxFps: FF.maxFps,
              reason: FF.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${FF.level} (${FF.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(FF.reason)
        }
      }
      videoUnavailable(FF) {
        var jF, pF;
        null === (jF = this.capture) || void 0 === jF || jF.stop(), this.capture = null, null === (pF = this.worker) || void 0 === pF || pF.terminate(), this.worker = null, this.videoStopped("stopped_error", FF)
      }
      videoStopped(FF, jF) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = jF, "stopped_error" === FF && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(FF, jF))
      }
      setVideoStatus(FF, jF) {
        this.videoStatus = FF, (0, Ej.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, dj.l)(FF, jF)
      }
      maybeLogStats(FF) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const jF = Math.round(1e3 * FF.encodedFrames / FF.windowMs);
        console.warn(`Session replay stats: ${jF} fps encoded, ${FF.encodeWidth}x${FF.encodeHeight} ${FF.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var FF;
        null === (FF = this.capture) || void 0 === FF || FF.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const jF = this.worker;
        this.worker = null, setTimeout((() => {
          null === jF || void 0 === jF || jF.terminate()
        }), 15e3)
      }
      postToWorker(FF) {
        var jF;
        null === (jF = this.worker) || void 0 === jF || jF.postMessage(FF)
      }
    }
    const Bj = 3 * LF.b / 4,
      Aj = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var Uj = pF(42314);
    const ej = {
        count: 1,
        maxBytes: QF.i
      },
      Gj = "image/jpeg";
    class Sj {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LF.f;
        this.uploader = FF, this.manifest = jF, this.relay = pF, this.keepalive = HF, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(FF, jF) {
        let {
          bytes: pF,
          small: HF,
          atMs: oF
        } = FF;
        const vF = pF.byteLength <= ej.maxBytes ? pF : HF;
        null !== vF && (this.latest = {
          bytes: vF,
          small: HF,
          atMs: oF
        }, jF && this.upload())
      }
      upload() {
        var FF, jF;
        const pF = this.latest;
        if (this.stopped || null === pF || pF.atMs <= (null !== (FF = null === (jF = this.queued) || void 0 === jF ? void 0 : jF.atMs) && void 0 !== FF ? FF : -1 / 0)) return;
        const HF = this.takeSequence();
        this.queued = {
          atMs: pF.atMs,
          sequence: HF
        }, this.uploader.enqueue({
          kind: "still",
          contentType: Gj,
          bytes: pF.bytes,
          meta: {
            type: "still",
            atMs: pF.atMs,
            sequence: HF
          },
          part: {
            sequence: HF,
            index: 0,
            slots: ej
          }
        })
      }
      landed(FF) {
        this.manifest.setStill(FF.atMs, FF.sequence), this.uploader.closeSegment("still", FF.sequence)
      }
      dropped(FF) {
        this.uploader.closeSegment("still", FF.sequence)
      }
      beacon() {
        var FF, jF, pF, HF;
        const oF = this.latest;
        if (this.stopped || null === oF || oF.atMs <= (null !== (FF = null === (jF = this.manifest.contents.still) || void 0 === jF ? void 0 : jF.atMs) && void 0 !== FF ? FF : -1 / 0)) return;
        const vF = (null === (pF = this.queued) || void 0 === pF ? void 0 : pF.atMs) === oF.atMs ? this.queued : null;
        if (null !== vF && this.keepalive.isInFlight(Gj)) return void this.manifest.setStill(oF.atMs, vF.sequence);
        const WF = null !== (HF = null === vF || void 0 === vF ? void 0 : vF.sequence) && void 0 !== HF ? HF : this.nextSequence,
          tF = this.uploader.peekTarget("still", WF, 0);
        if (void 0 !== tF)
          for (const KF of [oF.bytes, oF.small])
            if (null !== KF && this.sendBeacon(tF, KF)) return null === vF && this.takeSequence(), void this.manifest.setStill(oF.atMs, WF)
      }
      sendBeacon(FF, jF) {
        var pF, HF;
        const oF = null !== (pF = null === (HF = this.relay) || void 0 === HF ? void 0 : HF.beacon({
          method: "POST",
          url: FF.url,
          fields: FF.fields
        }, jF, Gj, this.keepalive)) && void 0 !== pF ? pF : null;
        if (null !== oF) return oF;
        const {
          form: vF,
          byteLength: WF
        } = (0, Uj.l)(FF, jF, Gj);
        return this.keepalive.sendUploadBeacon(FF.url, vF, WF)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const FF = this.nextSequence++;
        return this.prefetchNext(), FF
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, Gj, ej)
      }
    }
    var wj = pF(5874),
      cj = pF(42316),
      uj = pF(42322),
      rj = pF(42330),
      kj = pF(7820),
      Pj = pF(7829);

    function Nj(FF) {
      return 50 * Math.floor(FF / 50)
    }
    class Fp {
      constructor() {
        this.writer = new kj.c((0, IF.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(FF, jF) {
        null !== FF && (this.setActionBits(FF.getActionBits(), (0, IF.b)()), this.setPointerLocked(FF.isPointerLocked(), (0, IF.b)()), this.unsubscribers.push(FF.onKey(((FF, jF, pF, HF, oF, vF) => {
          const WF = (0, Pj.h)(FF);
          oF ? this.writer.writeKey(Nj(vF), WF, jF, pF, HF) : 0 !== WF && null === (0, Pj.k)(FF) && this.writer.writeKey(Nj(vF), 0, jF, pF, HF)
        })), FF.onActions(((FF, jF) => {
          this.setActionBits(FF, jF)
        })), FF.onPointerLock(((FF, jF) => {
          this.setPointerLocked(FF, jF)
        })))), this.unsubscribers.push((0, Zj.K)((() => {
          const FF = (0, Zj.f)();
          this.writer.writeFrame((0, IF.b)() - FF, FF), this.framesSinceFpsSample++, jF()
        })))
      }
      writeState(FF, jF) {
        this.writer.writeState((0, IF.b)(), {
          backingWidth: FF.canvas.width,
          backingHeight: FF.canvas.height,
          cssWidth: FF.cssWidth,
          cssHeight: FF.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: FF.renderer,
          pingMs: FF.pingMs,
          hidden: jF,
          qualityLevel: FF.qualityLevel
        })
      }
      writeEvent(FF) {
        this.writer.writeEvent((0, IF.b)(), FF)
      }
      sampleFps() {
        const FF = performance.now(),
          jF = FF - this.lastFpsSampleMs,
          pF = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = FF, this.framesSinceFpsSample = 0, 0 === pF || jF <= 0 ? null : 1e3 * pF / jF
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const FF = this.writer.chunkStartMs,
          jF = (0, IF.b)(),
          pF = this.writer.takeChunk(jF);
        return 0 !== this.actionBits && this.writer.writeActions(jF, this.actionBits), this.pointerLocked && this.writer.writeEvent(jF, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: pF,
          startMs: FF,
          endMs: jF
        }
      }
      stop() {
        for (const FF of this.unsubscribers) FF();
        this.unsubscribers = []
      }
      setPointerLocked(FF, jF) {
        FF !== this.pointerLocked && (this.pointerLocked = FF, this.writer.writeEvent(jF, FF ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(FF, jF) {
        FF !== this.actionBits && (this.actionBits = FF, this.writer.writeActions(Nj(jF), FF))
      }
    }
    var jp = pF(5890),
      pp = pF(42334);
    class Hp {
      constructor(FF, jF) {
        var pF;
        this.recording = FF, this.telemetry = new Fp, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const HF = jF.dryRun ? null : null !== (pF = FF.partJoiner) && void 0 !== pF ? pF : null,
          oF = null === HF ? null : (0, PF.l)(pj(HF)),
          WF = jF.dryRun ? new Uj.e : new Uj.i((0, TF.b)().segmentUploadUrl, {
            relay: oF
          }),
          KF = jF.dryRun ? function(FF) {
            var jF, pF, HF, oF;
            const WF = vF[FF],
              tF = wF("replayLowMemoryFps");
            return {
              ...WF,
              maxFps: null !== (jF = wF("replayMaxFps")) && void 0 !== jF ? jF : WF.maxFps,
              maxMacroblocks: null !== (pF = wF("replayMaxMacroblocks")) && void 0 !== pF ? pF : WF.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (HF = wF("replayCaptureBudgetMs")) && void 0 !== HF ? HF : WF.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (oF = wF("replayCaptureCostFloorMs")) && void 0 !== oF ? oF : WF.captureFrameCostFloorMs,
              softwareEncoderPlatforms: cF("replayEncoder", "software", "hardware", WF.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: cF("replayGrab", "videoFrame", "bitmap", WF.videoFrameGrabPlatforms),
              streamGrabEngines: uF(WF.streamGrabEngines),
              lowMemoryVideo: null === tF ? WF.lowMemoryVideo : {
                ...WF.lowMemoryVideo,
                maxFps: tF
              }
            }
          }(jF.platformType) : FF.videoConfig && (zF = FF.videoConfig, CF = jF.platformType, {
            ...vF[CF],
            ...zF
          });
        var zF, CF;
        const qF = (0, jp.e)(KF);
        this.videoConfig = KF && (0, jp.j)(KF), (0, Ej.k)("recorded" === qF ? "video" : "dom_only", FF), this.manifest = new EF(FF.recordingId, FF.uploadToken, !jF.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: FF.expiresAtMs - 6e4,
          onSend: FF => {
            var jF;
            null === (jF = this.journal) || void 0 === jF || jF.manifestSent(FF)
          },
          onListed: FF => {
            let {
              list: jF,
              value: pF
            } = FF;
            var HF, oF;
            if ("videoSegments" === jF) null === (HF = this.video.uploads) || void 0 === HF || HF.listed(pF.sequence, null !== (oF = pF.parts) && void 0 !== oF ? oF : null);
            else if ("telemetrySegments" === jF) {
              var vF;
              null === (vF = this.journal) || void 0 === vF || vF.telemetrySettled(pF.sequence)
            } else {
              var WF;
              null === (WF = this.journal) || void 0 === WF || WF.domSettled(pF.sequence)
            }
          }
        }), !jF.dryRun && rj.c.supported && (this.journal = new vj(new rj.c, FF, this.manifest.contents, (0, TF.b)())), this.debug = function() {
          const FF = {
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
          return window.sessionReplayDebug = FF, FF
        }(), this.uploader = new aj(WF, FF.uploadToken, {
          ...Qj,
          maxBacklogBytes: Aj[jF.platformType],
          wait: mj
        }, {
          onUploaded: (FF, jF) => {
            var pF;
            this.debug.uploadedBytesByKind[FF.kind] = (null !== (pF = this.debug.uploadedBytesByKind[FF.kind]) && void 0 !== pF ? pF : 0) + FF.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(FF.meta, jF, FF.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (FF, jF, pF) => {
            var HF;
            if (console.warn(`Session replay dropped a ${FF.kind} segment: ${jF}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === FF.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (HF = this.video.uploads) || void 0 === HF || HF.dropped(FF.meta);
            else if ("still" === FF.meta.type) this.stills.dropped(FF.meta);
            else if ("telemetry" === FF.meta.type && null !== pF) {
              var oF;
              null === (oF = this.journal) || void 0 === oF || oF.telemetrySettled(pF)
            } else if ("dom" === FF.meta.type && null !== pF) {
              var vF;
              null === (vF = this.journal) || void 0 === vF || vF.domSettled(pF)
            }
          },
          onStopped: FF => {
            this.stop(`uploads refused: ${FF}`)
          }
        }), this.stills = new Sj(this.uploader, this.manifest, oF), this.pageExit = new Wj({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var FF, jF;
            null === (FF = this.dom) || void 0 === FF || FF.cut(), null === (jF = this.dom) || void 0 === jF || jF.cutAfterNextBatch()
          },
          postToWorker: FF => {
            this.video.postToWorker(FF)
          },
          writeEvent: FF => {
            this.telemetry.writeEvent(FF)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var FF;
            null === (FF = this.video.joiner) || void 0 === FF || FF.releaseAll()
          }
        }), this.video = new nj({
          recording: FF,
          videoConfig: this.videoConfig,
          joinerAccess: HF,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: jF.dryRun ? {
            logStats: !0 === eF.j.getItem("replayLogStats")
          } : SF,
          platformType: jF.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, qF);
        const gF = jF.dryRun ? function() {
          var FF;
          const jF = null !== (FF = (0, GF.d)() ? UF.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== FF ? FF : eF.j.getItem("replayPostHogHost");
          return "string" === typeof jF && jF.length > 0 ? {
            apiHost: jF,
            projectApiKey: "dry-run"
          } : null
        }() : FF.posthog;
        if (this.ownFpsMonitor = null === gF ? new pp.d({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, tF.l.subscribe("sessionReplayLowFps", (FF => {
            let {
              low: jF
            } = FF;
            this.isStopped || this.onLowFps(jF)
          })), tF.l.subscribe("sessionReplayStayProgress", (FF => {
            !this.isStopped && this.manifest.updateCurrentStay(FF) && this.manifest.sendSoon()
          })), tF.l.subscribe("sessionReplayGameQuit", (FF => {
            let {
              reasons: jF,
              gameName: pF
            } = FF;
            jF.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(pF) && this.pageExit.sendManifest()
          })), null !== jF.currentGame && (this.listStay(jF.currentGame), tF.l.Hq("sessionReplayStayOpened", jF.currentGame.gameNameWithVariation)), this.start(FF.expiresAtMs), this.dom = null, null !== gF) {
          const pF = new YF(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: FF => this.isStopped || this.pageExit.isHiding || document.hidden && !FF
          }, this.journal, new XF.c, jF.dryRun ? null : new nF(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = pF, (0, dj.d)({
            recording: FF,
            posthog: gF,
            videoStatus: this.video.videoStatus,
            dryRun: jF.dryRun,
            onDomBatch: FF => {
              pF.add(FF)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var FF, jF;
        return null !== (FF = null === (jF = this.videoConfig) || void 0 === jF ? void 0 : jF.manifestIntervalMs) && void 0 !== FF ? FF : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(FF) {
        const {
          lobbyName: jF,
          ...pF
        } = FF;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === jF ? pF : {
          ...pF,
          lobbyName: jF
        })
      }
      gameJoined(FF) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(FF), tF.l.Hq("sessionReplayStayOpened", FF.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(FF, jF) {
        this.isStopped || (this.manifest.addCreatorGrant(FF, jF), this.manifest.send())
      }
      onLowFps(FF) {
        this.lowFpsOpen = FF, FF && this.manifest.flagCurrentGame("lowFps")
      }
      start(FF) {
        const jF = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var FF;
          this.flushTelemetry(), null === (FF = this.dom) || void 0 === FF || FF.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, FF - Date.now() - 6e4))), this.pageExit.listen(jF), this.telemetry.attach((0, uj.b)(), (() => {
          var FF;
          null === (FF = this.video.capture) || void 0 === FF || FF.onAfterRender()
        }));
        for (const pF of ["error", "unhandledrejection"]) window.addEventListener(pF, (FF => {
          (0, cj.e)(FF) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: jF
        });
        (0, jp.f)((() => {
          this.video.onCellular()
        }), jF), null !== this.journal && (0, wj.b)(jF)
      }
      stop(FF) {
        var jF, pF;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${FF}`), this.debug.stoppedReason = FF, this.lifetime.abort();
          for (const FF of this.timers) clearTimeout(FF);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, dj.n)(), this.telemetry.stop(), this.flushTelemetry(), null === (jF = this.dom) || void 0 === jF || jF.cut(), null === (pF = this.dom) || void 0 === pF || pF.close(), this.video.endVideo(), this.manifest.send(), (0, Ej.k)("events_only", this.recording)
        }
      }
      onStateTick() {
        var FF, jF;
        const pF = this.video.canvasWatch.check();
        if (null === pF) return;
        const {
          cssSize: HF
        } = this.video.canvasWatch, oF = WF.c.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (FF = pF.backing) && void 0 !== FF ? FF : pF.canvas,
          cssWidth: HF.width,
          cssHeight: HF.height,
          renderer: pF.renderer,
          pingMs: oF,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= Bj && this.flushTelemetry();
        const vF = this.telemetry.sampleFps(),
          tF = document.hidden ? null : vF;
        if (null === (jF = this.ownFpsMonitor) || void 0 === jF || jF.addSample(tF, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: tF,
            pingMs: oF
          }), null !== this.video.capture) {
          const {
            averageMs: FF,
            fps: jF,
            grabPath: pF
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: FF,
            budgetFps: jF,
            grabPath: pF
          }
        }
      }
      onSegmentUploaded(FF, jF, pF) {
        var HF;
        if ("video" === FF.type) null === (HF = this.video.uploads) || void 0 === HF || HF.landed(FF, jF);
        else if ("still" === FF.type) this.stills.landed(FF);
        else if ("dom" === FF.type) {
          var oF;
          null === (oF = this.journal) || void 0 === oF || oF.domLanded(jF, FF.chunk), this.manifest.addDomSegment({
            sequence: jF,
            ...FF.chunk
          })
        } else {
          var vF;
          null === (vF = this.journal) || void 0 === vF || vF.telemetryLanded(jF, pF, FF.startMs, FF.endMs), this.manifest.addTelemetrySegment(jF, FF.startMs, FF.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: FF,
          startMs: jF,
          endMs: pF
        } = this.telemetry.takeChunk(), HF = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: FF,
          meta: {
            type: "telemetry",
            startMs: jF,
            endMs: pF
          }
        });
        var oF;
        null !== HF && (null === (oF = this.journal) || void 0 === oF || oF.telemetryQueued(HF, FF, jF, pF));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  36026: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      f: () => oF,
      g: () => tF,
      j: () => vF,
      k: () => WF
    });
    const HF = 4194304,
      oF = 16777216,
      vF = 25,
      WF = 4096,
      tF = 8192
  },
  36023: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => KF,
      h: () => oF,
      i: () => tF,
      m: () => WF,
      o: () => CF,
      q: () => zF,
      t: () => qF
    });
    var HF = pF(36026);
    const oF = "/v1/part",
      vF = "/v1/finish",
      WF = "/v1/release",
      tF = "/v1/relay",
      KF = HF.d,
      zF = 6e4,
      CF = 15e3;

    function qF(FF) {
      return Math.ceil(FF / 16384 * 1e3)
    }
  },
  7820: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => QF,
      f: () => mF
    });
    var HF = pF(7829);
    const oF = 827609666,
      vF = 2,
      WF = 1,
      tF = 13,
      KF = 1,
      zF = 2,
      CF = 3,
      qF = 4,
      gF = 5,
      iF = 7,
      lF = 19,
      sF = 6,
      ZF = 7,
      yF = 7,
      JF = 1,
      RF = 2,
      DF = 4,
      hF = 65535,
      bF = 10,
      OF = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      YF = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function XF(FF) {
      return Math.max(0, Math.min(hF, Math.round(FF)))
    }
    class QF {
      constructor(FF) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(FF)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - tF
      }
      writeFrame(FF, jF) {
        this.reserve(iF);
        const pF = this.view,
          HF = this.length;
        pF.setUint8(HF, KF), pF.setUint32(HF + 1, this.timeUnits(FF), !0), pF.setUint16(HF + 5, XF(100 * jF), !0), this.length += iF
      }
      writeState(FF, jF) {
        this.reserve(lF);
        const pF = this.view,
          HF = this.length;
        pF.setUint8(HF, zF), pF.setUint32(HF + 1, this.timeUnits(FF), !0), pF.setUint16(HF + 5, XF(jF.backingWidth), !0), pF.setUint16(HF + 7, XF(jF.backingHeight), !0), pF.setUint16(HF + 9, XF(jF.cssWidth), !0), pF.setUint16(HF + 11, XF(jF.cssHeight), !0), pF.setUint16(HF + 13, XF(100 * jF.devicePixelRatio), !0), pF.setUint8(HF + 15, OF.indexOf(jF.renderer)), pF.setUint16(HF + 16, null === jF.pingMs ? hF : XF(Math.min(jF.pingMs, hF - 1)), !0), pF.setUint8(HF + 18, (jF.hidden ? 1 : 0) | (7 & jF.qualityLevel) << 1), this.length += lF
      }
      writeEvent(FF, jF) {
        this.reserve(sF);
        const pF = this.length;
        this.view.setUint8(pF, CF), this.view.setUint32(pF + 1, this.timeUnits(FF), !0), this.view.setUint8(pF + 5, YF.indexOf(jF)), this.length += sF
      }
      writeActions(FF, jF) {
        this.reserve(ZF);
        const pF = this.length;
        this.view.setUint8(pF, qF), this.view.setUint32(pF + 1, this.timeUnits(FF), !0), this.view.setUint16(pF + 5, jF, !0), this.length += ZF
      }
      writeKey(FF, jF, pF, HF, oF) {
        this.reserve(yF);
        const vF = this.length;
        this.view.setUint8(vF, gF), this.view.setUint32(vF + 1, this.timeUnits(FF), !0), this.view.setUint8(vF + 5, jF), this.view.setUint8(vF + 6, (pF ? JF : 0) | (HF ? RF : 0) | (oF ? DF : 0)), this.length += yF
      }
      takeChunk(FF) {
        const jF = this.buffer.slice(0, this.length);
        return this.startChunk(FF), jF
      }
      startChunk(FF) {
        this.baseEpochMs = FF, this.view.setUint32(0, oF, !0), this.view.setUint8(4, vF), this.view.setFloat64(5, FF, !0), this.length = tF
      }
      timeUnits(FF) {
        return Math.max(0, Math.round((FF - this.baseEpochMs) * bF))
      }
      reserve(FF) {
        if (this.length + FF <= this.buffer.byteLength) return;
        const jF = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(jF).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = jF, this.view = new DataView(jF)
      }
    }

    function mF(FF) {
      const jF = new DataView(FF),
        pF = FF.byteLength < tF ? 0 : jF.getUint8(4);
      if (pF < WF || pF > vF || jF.getUint32(0, !0) !== oF) throw new Error(`Not a version ${WF}-${vF} replay telemetry chunk`);
      const XF = jF.getFloat64(5, !0),
        QF = {
          baseEpochMs: XF,
          inputRecorded: pF >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        mF = FF => XF + jF.getUint32(FF, !0) / bF;
      let IF = tF;
      for (; IF < FF.byteLength;) {
        const FF = jF.getUint8(IF);
        if (FF === KF) QF.frames.push({
          atMs: mF(IF + 1),
          cpuFrameMs: jF.getUint16(IF + 5, !0) / 100
        }), IF += iF;
        else if (FF === zF) {
          var MF;
          const FF = jF.getUint16(IF + 16, !0),
            pF = jF.getUint8(IF + 18);
          QF.states.push({
            atMs: mF(IF + 1),
            backingWidth: jF.getUint16(IF + 5, !0),
            backingHeight: jF.getUint16(IF + 7, !0),
            cssWidth: jF.getUint16(IF + 9, !0),
            cssHeight: jF.getUint16(IF + 11, !0),
            devicePixelRatio: jF.getUint16(IF + 13, !0) / 100,
            renderer: null !== (MF = OF[jF.getUint8(IF + 15)]) && void 0 !== MF ? MF : "unknown",
            pingMs: FF === hF ? null : FF,
            hidden: 1 === (1 & pF),
            qualityLevel: pF >> 1 & 7
          }), IF += lF
        } else if (FF === CF) {
          var TF;
          QF.events.push({
            atMs: mF(IF + 1),
            event: null !== (TF = YF[jF.getUint8(IF + 5)]) && void 0 !== TF ? TF : "none"
          }), IF += sF
        } else if (FF === qF && QF.inputRecorded) QF.actions.push({
          atMs: mF(IF + 1),
          bits: jF.getUint16(IF + 5, !0)
        }), IF += ZF;
        else {
          if (FF !== gF || !QF.inputRecorded) throw new Error(`Unknown replay telemetry record type ${FF} at byte ${IF}`);
          {
            var LF;
            const FF = jF.getUint8(IF + 6);
            QF.keys.push({
              atMs: mF(IF + 1),
              code: null !== (LF = HF.e[jF.getUint8(IF + 5)]) && void 0 !== LF ? LF : HF.e[0],
              down: 0 !== (FF & JF),
              bound: 0 !== (FF & RF),
              inPlay: 0 !== (FF & DF)
            }), IF += yF
          }
        }
      }
      return QF
    }
  },
  38235: FF => {
    FF.exports = function(FF, jF, pF, HF) {
      var oF = self || window;
      try {
        try {
          var vF;
          try {
            vF = new oF.Blob([FF])
          } catch (zF) {
            (vF = new(oF.BlobBuilder || oF.WebKitBlobBuilder || oF.MozBlobBuilder || oF.MSBlobBuilder)).append(FF), vF = vF.getBlob()
          }
          var WF = oF.URL || oF.webkitURL,
            tF = WF.createObjectURL(vF),
            KF = new oF[jF](tF, pF);
          return WF.revokeObjectURL(tF), KF
        } catch (zF) {
          return new oF[jF]("data:application/javascript,".concat(encodeURIComponent(FF)), pF)
        }
      } catch (zF) {
        if (!HF) throw Error("Inline worker is not supported");
        return new oF[jF](HF, pF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);