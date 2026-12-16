export const id = 76;
export const ids = [76];
export const modules = {
  42384: (ww, Pw, Uw) => {
    function Fw() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Dw(ww) {
      return ww instanceof Uint8Array && (!Fw() || !Buffer.isBuffer(ww))
    }

    function uw(ww) {
      return ww instanceof ArrayBuffer
    }

    function jw(ww) {
      return !!Fw() && Buffer.isBuffer(ww)
    }
    var pw = Uw(42390).c,
      ow = Uw(42394).d,
      Lw = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Pw.c = function(ww) {
      if (!Dw(ww) && !uw(ww) && !jw(ww)) throw new TypeError(Lw);
      var Pw = !1,
        Uw = !1;
      Dw(ww) ? Pw = !0 : uw(ww) && (Uw = !0, ww = new Uint8Array(ww));
      var Fw, pw, Kw, tw = new ow(ww),
        ew = tw.maxCompressedLength();
      if (Pw ? (Fw = new Uint8Array(ew), Kw = tw.compressToBuffer(Fw)) : Uw ? (Fw = new ArrayBuffer(ew), pw = new Uint8Array(Fw), Kw = tw.compressToBuffer(pw)) : (Fw = Buffer.alloc(ew), Kw = tw.compressToBuffer(Fw)), !Fw.slice) {
        var Qw = new Uint8Array(Array.prototype.slice.call(Fw, 0, Kw));
        if (Pw) return Qw;
        if (Uw) return Qw.buffer;
        throw new Error("Not implemented")
      }
      return Fw.slice(0, Kw)
    }
  },
  42394: (ww, Pw) => {
    var Uw = new Array(15);

    function Fw(ww, Pw) {
      return 506832829 * ww >>> Pw
    }

    function Dw(ww, Pw) {
      return ww[Pw] + (ww[Pw + 1] << 8) + (ww[Pw + 2] << 16) + (ww[Pw + 3] << 24)
    }

    function uw(ww, Pw, Uw) {
      return ww[Pw] === ww[Uw] && ww[Pw + 1] === ww[Uw + 1] && ww[Pw + 2] === ww[Uw + 2] && ww[Pw + 3] === ww[Uw + 3]
    }

    function jw(ww, Pw, Uw, Fw, Dw) {
      return Uw <= 60 ? (Fw[Dw] = Uw - 1 << 2, Dw += 1) : Uw < 256 ? (Fw[Dw] = 240, Fw[Dw + 1] = Uw - 1, Dw += 2) : (Fw[Dw] = 244, Fw[Dw + 1] = Uw - 1 & 255, Fw[Dw + 2] = Uw - 1 >>> 8, Dw += 3),
        function(ww, Pw, Uw, Fw, Dw) {
          var uw;
          for (uw = 0; uw < Dw; uw++) Uw[Fw + uw] = ww[Pw + uw]
        }(ww, Pw, Fw, Dw, Uw), Dw + Uw
    }

    function pw(ww, Pw, Uw, Fw) {
      return Fw < 12 && Uw < 2048 ? (ww[Pw] = 1 + (Fw - 4 << 2) + (Uw >>> 8 << 5), ww[Pw + 1] = 255 & Uw, Pw + 2) : (ww[Pw] = 2 + (Fw - 1 << 2), ww[Pw + 1] = 255 & Uw, ww[Pw + 2] = Uw >>> 8, Pw + 3)
    }

    function ow(ww, Pw, Uw, Fw) {
      for (; Fw >= 68;) Pw = pw(ww, Pw, Uw, 64), Fw -= 64;
      return Fw > 64 && (Pw = pw(ww, Pw, Uw, 60), Fw -= 60), pw(ww, Pw, Uw, Fw)
    }

    function Lw(ww, Pw, pw, Lw, Kw) {
      for (var tw = 1; 1 << tw <= pw && tw <= 14;) tw += 1;
      var ew = 32 - (tw -= 1);
      "undefined" === typeof Uw[tw] && (Uw[tw] = new Uint16Array(1 << tw));
      var Qw, hw = Uw[tw];
      for (Qw = 0; Qw < hw.length; Qw++) hw[Qw] = 0;
      var Ew, Zw, gw, Ww, nw, sw, aw, Aw, lw, dw, Hw = Pw + pw,
        qw = Pw,
        Mw = Pw,
        mw = !0;
      if (pw >= 15)
        for (Ew = Hw - 15, gw = Fw(Dw(ww, Pw += 1), ew); mw;) {
          sw = 32, Ww = Pw;
          do {
            if (Zw = gw, aw = sw >>> 5, sw += 1, Ww = (Pw = Ww) + aw, Pw > Ew) {
              mw = !1;
              break
            }
            gw = Fw(Dw(ww, Ww), ew), nw = qw + hw[Zw], hw[Zw] = Pw - qw
          } while (!uw(ww, Pw, nw));
          if (!mw) break;
          Kw = jw(ww, Mw, Pw - Mw, Lw, Kw);
          do {
            for (Aw = Pw, lw = 4; Pw + lw < Hw && ww[Pw + lw] === ww[nw + lw];) lw += 1;
            if (Pw += lw, Kw = ow(Lw, Kw, Aw - nw, lw), Mw = Pw, Pw >= Ew) {
              mw = !1;
              break
            }
            hw[Fw(Dw(ww, Pw - 1), ew)] = Pw - 1 - qw, nw = qw + hw[dw = Fw(Dw(ww, Pw), ew)], hw[dw] = Pw - qw
          } while (uw(ww, Pw, nw));
          if (!mw) break;
          gw = Fw(Dw(ww, Pw += 1), ew)
        }
      return Mw < Hw && (Kw = jw(ww, Mw, Hw - Mw, Lw, Kw)), Kw
    }

    function Kw(ww) {
      this.array = ww
    }
    Kw.prototype.maxCompressedLength = function() {
      var ww = this.array.length;
      return 32 + ww + Math.floor(ww / 6)
    }, Kw.prototype.compressToBuffer = function(ww) {
      var Pw, Uw = this.array,
        Fw = Uw.length,
        Dw = 0,
        uw = 0;
      for (uw = function(ww, Pw, Uw) {
          do {
            Pw[Uw] = 127 & ww, (ww >>>= 7) > 0 && (Pw[Uw] += 128), Uw += 1
          } while (ww > 0);
          return Uw
        }(Fw, ww, uw); Dw < Fw;) uw = Lw(Uw, Dw, Pw = Math.min(Fw - Dw, 65536), ww, uw), Dw += Pw;
      return uw
    }, Pw.d = Kw
  },
  42390: (ww, Pw) => {
    var Uw = [0, 255, 65535, 16777215, 4294967295];

    function Fw(ww, Pw, Uw, Fw, Dw) {
      var uw;
      for (uw = 0; uw < Dw; uw++) Uw[Fw + uw] = ww[Pw + uw]
    }

    function Dw(ww, Pw, Uw, Fw) {
      var Dw;
      for (Dw = 0; Dw < Fw; Dw++) ww[Pw + Dw] = ww[Pw - Uw + Dw]
    }

    function uw(ww) {
      this.array = ww, this.pos = 0
    }
    uw.prototype.readUncompressedLength = function() {
      for (var ww, Pw, Uw = 0, Fw = 0; Fw < 32 && this.pos < this.array.length;) {
        if (ww = this.array[this.pos], this.pos += 1, (Pw = 127 & ww) << Fw >>> Fw !== Pw) return -1;
        if (Uw |= Pw << Fw, ww < 128) return Uw;
        Fw += 7
      }
      return -1
    }, uw.prototype.uncompressToBuffer = function(ww) {
      for (var Pw, uw, jw, pw, ow = this.array, Lw = ow.length, Kw = this.pos, tw = 0; Kw < ow.length;)
        if (Pw = ow[Kw], Kw += 1, 0 === (3 & Pw)) {
          if ((uw = 1 + (Pw >>> 2)) > 60) {
            if (Kw + 3 >= Lw) return !1;
            jw = uw - 60, uw = 1 + ((uw = ow[Kw] + (ow[Kw + 1] << 8) + (ow[Kw + 2] << 16) + (ow[Kw + 3] << 24)) & Uw[jw]), Kw += jw
          }
          if (Kw + uw > Lw) return !1;
          Fw(ow, Kw, ww, tw, uw), Kw += uw, tw += uw
        } else {
          switch (3 & Pw) {
            case 1:
              uw = 4 + (Pw >>> 2 & 7), pw = ow[Kw] + (Pw >>> 5 << 8), Kw += 1;
              break;
            case 2:
              if (Kw + 1 >= Lw) return !1;
              uw = 1 + (Pw >>> 2), pw = ow[Kw] + (ow[Kw + 1] << 8), Kw += 2;
              break;
            case 3:
              if (Kw + 3 >= Lw) return !1;
              uw = 1 + (Pw >>> 2), pw = ow[Kw] + (ow[Kw + 1] << 8) + (ow[Kw + 2] << 16) + (ow[Kw + 3] << 24), Kw += 4
          }
          if (0 === pw || pw > tw) return !1;
          Dw(ww, tw, pw, uw), tw += uw
        } return !0
    }, Pw.c = uw
  },
  42377: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      SessionReplayRecorder: () => KU
    });
    const Fw = {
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
      Dw = {
        ...Fw,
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
      uw = {
        desktop: Fw,
        mobile: {
          ...Dw,
          maxFps: 5
        },
        tablet: Dw
      };
    var jw = Uw(5631),
      pw = Uw(1790),
      ow = Uw(25),
      Lw = Uw(38277);
    const Kw = [2, 4, 9, 3],
      tw = jw.g,
      ew = [tw.MouseInteraction, tw.MouseMove, tw.TouchMove],
      Qw = [tw.MouseMove, tw.MouseInteraction, tw.Scroll, tw.ViewportResize, tw.Input, tw.TouchMove, tw.MediaInteraction, tw.Drag],
      hw = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function Ew(ww) {
      if ("object" !== typeof ww || null === ww || Array.isArray(ww)) return !1;
      const Pw = ww.timestamp;
      return "number" === typeof Pw && Pw > 0 && Pw <= 864e13
    }

    function Zw(ww) {
      var Pw;
      return ww.type === jw.d.IncrementalSnapshot ? null === (Pw = ww.data) || void 0 === Pw ? void 0 : Pw.source : void 0
    }
    class gw {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(ww) {
        this.eventCount++;
        const Pw = Zw(ww);
        this.timestamps.push(ww.timestamp), this.active.push(function(ww) {
          var Pw;
          return Qw.includes(Zw(ww)) || ww.type === jw.d.Custom && (null === (Pw = ww.data) || void 0 === Pw ? void 0 : Pw.tag) === jw.q.active
        }(ww));
        const Uw = function(ww) {
          var Pw;
          const Uw = ww.data;
          if (ww.type === jw.d.Custom && "$json_ld" === (null === Uw || void 0 === Uw ? void 0 : Uw.tag)) return;
          const Fw = "string" === typeof(null === Uw || void 0 === Uw ? void 0 : Uw.href) ? Uw.href.trim() : void 0,
            Dw = "string" === typeof(null === Uw || void 0 === Uw || null === (Pw = Uw.payload) || void 0 === Pw ? void 0 : Pw.href) ? Uw.payload.href.trim() : void 0;
          return Fw || Dw || void 0
        }(ww);
        Uw && this.addUrl(Uw), Pw === tw.MouseInteraction && Kw.includes(ww.data.type) && this.clickCount++, Pw === tw.Input && this.keypressCount++, ew.includes(Pw) && this.mouseActivityCount++;
        const Fw = ww.data;
        if (ww.type === jw.d.Plugin && "rrweb/console@1" === (null === Fw || void 0 === Fw ? void 0 : Fw.plugin)) {
          var Dw;
          const ww = hw.get(null === (Dw = Fw.payload) || void 0 === Dw ? void 0 : Dw.level);
          "warn" === ww ? this.consoleWarnCount++ : "error" === ww ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(ww) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: ww,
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
      addUrl(ww) {
        const Pw = ww.slice(0, Lw.q);
        this.firstUrl ??= Pw, this.urls.size < Lw.n && !this.urls.has(Pw) && this.urlsLength + Pw.length <= Lw.m && (this.urls.add(Pw), this.urlsLength += Pw.length)
      }
      activeMs() {
        var ww;
        const Pw = this.timestamps.map(((ww, Pw) => Pw)).sort(((ww, Pw) => this.timestamps[ww] - this.timestamps[Pw]));
        let Uw = 0,
          Fw = null,
          Dw = 0;
        for (const jw of Pw) {
          const ww = this.timestamps[jw],
            Pw = this.active[jw],
            pw = !Fw || Pw && !Fw.isActive || Fw.isActive && Dw + 5e3 < ww;
          var uw;
          if (Dw = Pw ? ww : Dw, pw) null !== (uw = Fw) && void 0 !== uw && uw.isActive && (Uw += Math.max(1, Fw.end - Fw.start)), Fw = {
            start: ww,
            end: ww,
            isActive: Pw
          };
          else Fw.end = ww
        }
        return null !== (ww = Fw) && void 0 !== ww && ww.isActive && (Uw += Math.max(1, Fw.end - Fw.start)), Math.floor(Uw)
      }
    }
    const Ww = Lw.i / 3;
    class nw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = ww, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new gw, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(ww) {
        const Pw = ww.events.filter(Ew),
          Uw = Pw.map((Pw => JSON.stringify([ww.windowId, Pw]) + "\n"));
        if (0 === Uw.length) return [];
        const Fw = [],
          Dw = Uw.reduce(((ww, Pw) => ww + Pw.length), 0);
        !this.isEmpty && this.chars + Dw > this.chunkChars && Fw.push(this.finish());
        let uw = !1;
        return Pw.forEach(((ww, Pw) => {
          const Dw = Uw[Pw];
          !this.isEmpty && this.chars + Dw.length > this.chunkChars && (Fw.push(this.finish()), uw = !1), uw || (this.counter.addMessage(), uw = !0), this.counter.addEvent(ww), this.lines.push(Dw), this.chars += Dw.length, this.startMs = Math.min(this.startMs, ww.timestamp), this.endMs = Math.max(this.endMs, ww.timestamp), this.holdsSnapshot ||= ww.type === jw.d.FullSnapshot || ww.type === jw.d.Meta
        })), Fw.filter((ww => null !== ww))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: ww,
          endMs: Pw,
          counter: Uw,
          holdsSnapshot: Fw,
          chunkIndex: Dw,
          tailedChars: uw
        } = this, jw = {
          text: this.lines.join(""),
          startMs: ww,
          endMs: Pw,
          counter: Uw,
          holdsSnapshot: Fw,
          chunkIndex: Dw,
          tailedChars: uw
        };
        return this.reset(), jw
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > Ww) return null;
        const ww = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, ww
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new gw, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function sw(ww) {
      let {
        text: Pw
      } = ww;
      return Pw.length <= Ww
    }

    function aw(ww) {
      const {
        text: Pw,
        startMs: Uw,
        endMs: Fw,
        counter: Dw,
        chunkIndex: uw,
        tailedChars: jw
      } = ww;
      return jw !== Pw.length && sw(ww) ? {
        chunkIndex: uw,
        fromChar: jw,
        text: Pw.slice(jw),
        startMs: Uw,
        endMs: Fw,
        summary: Dw.finish(0)
      } : null
    }

    function Aw(ww, Pw) {
      let {
        startMs: Uw,
        endMs: Fw,
        counter: Dw,
        holdsSnapshot: uw
      } = ww, {
        bytes: jw,
        inflatedBytes: pw
      } = Pw;
      return jw.byteLength > Lw.e || pw > Lw.i ? (console.warn(`Session replay: dropped a ${pw}-byte page recording chunk, over the size limits`), null) : {
        bytes: jw,
        startMs: Uw,
        endMs: Fw,
        summary: Dw.finish(pw),
        holdsSnapshot: uw
      }
    }
    var lw = Uw(42382);
    class dw {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.uploader = ww, this.timing = Pw, this.journal = Uw, this.packer = Fw, this.exit = Dw, this.writer = new nw, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(ww) {
        this.pack(this.writer.add(ww)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const Pw = this.journal;
        null === Pw || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const ww = this.writer.takeTail();
          null !== ww && Pw.domTail(ww)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const ww = this.writer.finish();
        this.pack(null === ww ? [] : [ww])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const ww = this.packing[this.packing.length - 1];
        return void 0 !== ww ? new Promise((Pw => {
          const Uw = ww.onQueued;
          ww.onQueued = () => {
            null === Uw || void 0 === Uw || Uw(), Pw()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(ww) {
        const Pw = ww.filter((ww => {
            const Pw = function(ww) {
              let {
                text: Pw
              } = ww;
              return Pw.length <= Lw.i || (console.warn(`Session replay: dropped a page recording chunk of ${Pw.length} characters, over the size limits`), !1)
            }(ww);
            var Uw;
            Pw || (null === (Uw = this.journal) || void 0 === Uw || Uw.domTailDropped(ww.chunkIndex));
            return Pw
          })),
          Uw = this.journalWorks() && Pw.every((ww => sw(ww))) && this.packing.every((ww => ww.journalled));
        if (this.timing.packsNow(Uw)) {
          for (const ww of Pw) this.packing.push({
            text: ww,
            packed: null,
            journalled: this.tailHolds(ww)
          });
          for (const ww of [...this.packing]) this.packHere(ww);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const Fw of Pw) {
          const ww = null === this.journal ? null : aw(Fw);
          null !== ww && this.journal.domTail(ww);
          const Pw = {
            text: Fw,
            packed: null,
            journalled: this.tailHolds(Fw)
          };
          this.packing.push(Pw), this.packer.pack(Fw.text).then((ww => {
            Pw.packed = ww, this.queuePacked()
          }), (() => {
            this.packHere(Pw), this.queuePacked()
          }))
        }
      }
      packHere(ww) {
        const Pw = this.packing.indexOf(ww);
        if (!(Pw < 0)) try {
          ww.packed ??= (0, lw.b)(ww.text.text)
        } catch (Dw) {
          var Uw, Fw;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", Dw), this.packing.splice(Pw, 1), null === (Uw = this.journal) || void 0 === Uw || Uw.domTailDropped(ww.text.chunkIndex), null === (Fw = ww.onQueued) || void 0 === Fw || Fw.call(ww)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(ww) {
        return this.journalWorks() && sw(ww)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: ww,
            packed: Pw,
            onQueued: Uw
          } = this.packing.shift();
          this.enqueue(ww.chunkIndex, Aw(ww, Pw)), null === Uw || void 0 === Uw || Uw()
        }
      }
      enqueue(ww, Pw) {
        var Uw, Fw;
        if (null === Pw) return void(null === (Fw = this.journal) || void 0 === Fw || Fw.domTailDropped(ww));
        const {
          startMs: Dw,
          endMs: uw,
          summary: jw,
          holdsSnapshot: pw
        } = Pw, ow = Pw.bytes.buffer, Lw = {
          startMs: Dw,
          endMs: uw,
          byteLength: ow.byteLength,
          summary: jw
        }, Kw = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: ow,
          meta: {
            type: "dom",
            chunk: Lw
          },
          dropLast: pw
        };
        if (null !== (Uw = this.exit) && void 0 !== Uw && Uw.takes(ow.byteLength)) return void this.exit.send(Kw, ww);
        const tw = this.uploader.enqueue(Kw);
        var ew, Qw;
        null === tw ? null === (ew = this.journal) || void 0 === ew || ew.domTailDropped(ww) : null === (Qw = this.journal) || void 0 === Qw || Qw.domQueued(tw, ow, Lw, ww)
      }
    }
    var Hw = Uw(42396),
      qw = Uw(42414),
      Mw = Uw(6114),
      mw = Uw(42399),
      fw = Uw(9457),
      Bw = Uw(42406),
      zw = Uw(42423),
      Yw = Uw(42431),
      Sw = Uw(42434);

    function iw() {
      return (0, Bw.d)().manifestUrl
    }
    const kw = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class xw {
      constructor(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = Pw, this.sendEnabled = Uw, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...kw,
          ...Fw
        };
        const Dw = Math.round((0, mw.b)());
        this.manifest = {
          recordingId: ww,
          startedAtMs: Dw,
          endedAtMs: Dw,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(ww, Pw, Uw) {
        const Fw = {
            sequence: ww,
            ...Pw,
            startMs: Math.round(Pw.startMs),
            endMs: Math.round(Pw.endMs),
            ...null === Uw ? {} : {
              parts: Uw
            }
          },
          Dw = this.manifest.videoSegments.findIndex((Pw => Pw.sequence === ww)); - 1 === Dw ? this.manifest.videoSegments.push(Fw) : this.manifest.videoSegments[Dw] = Fw, this.sendSoon()
      }
      setStill(ww, Pw) {
        var Uw, Fw;
        ww > (null !== (Uw = null === (Fw = this.manifest.still) || void 0 === Fw ? void 0 : Fw.atMs) && void 0 !== Uw ? Uw : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(ww),
          sequence: Pw
        }, this.sendSoon())
      }
      addTelemetrySegment(ww, Pw, Uw) {
        this.manifest.telemetrySegments.push({
          sequence: ww,
          startMs: Math.round(Pw),
          endMs: Math.round(Uw)
        }), this.sendSoon()
      }
      addDomSegment(ww) {
        this.pendingDom.add(ww), this.sendSoon(2e3)
      }
      addCreatorGrant(ww, Pw) {
        this.creatorGrants.set(ww, Pw)
      }
      gameJoined(ww) {
        this.gameLeft(), this.manifest.games.push({
          ...ww,
          joinedAtMs: Math.round((0, mw.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(ww) {
        const Pw = this.manifest.games.at(-1);
        return !(!Pw || (null === ww ? null !== Pw.leftAtMs : Pw.gameNameWithVariation !== ww)) && (Pw.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(ww) {
        const Pw = this.manifest.games.at(-1);
        Pw && null === Pw.leftAtMs && (Pw[ww] = !0)
      }
      updateCurrentStay(ww) {
        var Pw, Uw, Fw;
        const Dw = this.manifest.games.at(-1);
        if (!Dw || null !== Dw.leftAtMs) return !1;
        const uw = (0, fw.l)(Dw.furthestStep, ww.furthestStep),
          jw = Math.max(null !== (Pw = Dw.unboundKeyPresses) && void 0 !== Pw ? Pw : 0, null !== (Uw = ww.unboundKeyPresses) && void 0 !== Uw ? Uw : 0);
        return (uw !== Dw.furthestStep || jw !== (null !== (Fw = Dw.unboundKeyPresses) && void 0 !== Fw ? Fw : 0)) && (void 0 !== uw && (Dw.furthestStep = uw), jw > 0 && (Dw.unboundKeyPresses = jw), !0)
      }
      gameLeft() {
        const ww = this.manifest.games.at(-1);
        ww && null === ww.leftAtMs && (ww.leftAtMs = Math.round((0, mw.b)()))
      }
      sendSoon() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(ww, (() => []))
      }
      sendShortly(ww) {
        this.schedule(1e3, ww)
      }
      send() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var Pw;
        if (this.sending) return void(this.queuedSend = Gw(null !== (Pw = this.queuedSend) && void 0 !== Pw ? Pw : [], ww));
        const Uw = this.prepareSend(ww);
        null !== Uw && (this.sending = !0, this.postInTurn(Uw).then((ww => {
          this.sending = !1, this.retries = "retryLater" === ww ? this.retries + 1 : 0;
          const Pw = this.queuedSend;
          null !== Pw ? (this.queuedSend = null, this.send(Pw)) : "retryLater" === ww && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: Uw
          }
          of null !== (Pw = this.prepareSend(ww)) && void 0 !== Pw ? Pw : []) {
          var Pw;
          zw.d.sendBeacon(iw(), JSON.stringify(Uw)) || (0, Yw.c)(iw(), Uw)
        }
      }
      async postInTurn(ww) {
        for (const {
            request: Pw,
            items: Uw
          }
          of ww) {
          const ww = await (0, Yw.c)(iw(), Pw);
          if ("retryLater" === ww) return ww;
          for (const Pw of Uw) Pw.ack("uploaded" === ww);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(ww, Pw) {
        const Uw = Date.now() + ww;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= Uw) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const Fw = setTimeout((() => {
          this.send(Pw())
        }), ww);
        this.sendTimer = {
          timer: Fw,
          dueMs: Uw
        }
      }
      prepareSend(ww) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, mw.b)());
        const Pw = this.pendingItems(ww);
        return this.options.onSend({
          ...this.manifest,
          games: Pw.flatMap((ww => "games" === ww.list ? [ww.value] : []))
        }), (0, Sw.c)(this.requestBase(this.manifest.endedAtMs), Pw)
      }
      requestBase(ww) {
        const {
          recordingId: Pw,
          startedAtMs: Uw,
          still: Fw
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: Pw,
            startedAtMs: Uw,
            endedAtMs: ww,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === Fw ? {} : {
              still: Fw
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(ww) {
        const Pw = [];
        for (const Fw of this.creatorGrants.values()) this.ackedGrants.has(Fw) || Pw.push({
          list: "creatorGrants",
          value: Fw,
          ack: () => {
            this.ackedGrants.add(Fw)
          }
        });
        for (const Fw of this.manifest.games) {
          const ww = JSON.stringify(Fw);
          this.ackedGames.get(Fw) !== ww && Pw.push({
            list: "games",
            value: {
              ...Fw
            },
            ack: () => {
              this.ackedGames.set(Fw, ww)
            }
          })
        }
        for (const Fw of this.manifest.videoSegments) this.ackedVideo.get(Fw.sequence) !== Fw && Pw.push({
          list: "videoSegments",
          value: Fw,
          ack: ww => {
            this.ackedVideo.set(Fw.sequence, Fw), ww && this.options.onListed({
              list: "videoSegments",
              value: Fw
            })
          }
        });
        const Uw = new Set;
        for (const Fw of this.manifest.telemetrySegments) Uw.add(Fw.sequence), this.ackedTelemetry.has(Fw) || Pw.push({
          list: "telemetrySegments",
          value: Fw,
          ack: ww => {
            this.ackedTelemetry.add(Fw), ww && this.options.onListed({
              list: "telemetrySegments",
              value: Fw
            })
          }
        });
        for (const Fw of this.pendingDom) Pw.push({
          list: "domSegments",
          value: Fw,
          ack: ww => {
            this.pendingDom.delete(Fw), ww && this.options.onListed({
              list: "domSegments",
              value: Fw
            })
          }
        });
        for (const Fw of Gw([], ww)) Uw.has(Fw.sequence) || Pw.push({
          list: "telemetrySegments",
          value: Fw,
          ack: () => {}
        });
        return Pw
      }
    }

    function Gw(ww, Pw) {
      const Uw = [...ww];
      for (const Fw of Pw) Uw.some((ww => ww.sequence === Fw.sequence)) || Uw.push({
        sequence: Fw.sequence,
        startMs: Math.round(Fw.startMs),
        endMs: Math.round(Fw.endMs)
      });
      return Uw
    }
    class vw {
      constructor(ww, Pw, Uw, Fw) {
        this.manifest = ww, this.uploader = Pw, this.journal = Uw, this.leaving = Fw
      }
      takes(ww) {
        return this.leaving() && ww <= qw.d
      }
      send(ww, Pw) {
        var Uw;
        const Fw = this.uploader.takeSequence("dom"),
          {
            chunk: Dw
          } = ww.meta;
        null === (Uw = this.journal) || void 0 === Uw || Uw.domQueued(Fw, ww.bytes, Dw, Pw);
        const uw = this.manifest.requestBase(Math.max(Math.round((0, mw.b)()), Dw.endMs)),
          jw = {
            ...uw,
            manifest: {
              ...uw.manifest,
              domSegments: [{
                sequence: Fw,
                ...Dw
              }]
            },
            domChunks: [(0, Mw.i)(new Uint8Array(ww.bytes))]
          };
        (0, Yw.c)(iw(), jw).then((Pw => {
          var Uw;
          "uploaded" === Pw ? null === (Uw = this.journal) || void 0 === Uw || Uw.domSettled(Fw) : this.uploader.enqueue({
            ...ww,
            sequence: Fw
          })
        }))
      }
    }
    var Cw = Uw(5703),
      yw = Uw(127),
      Rw = Uw(142),
      Ow = Uw(36),
      Tw = Uw(7260);
    const Jw = {
      logStats: !1
    };

    function Vw(ww) {
      const Pw = Ow.h.getItem(ww);
      return "number" === typeof Pw && Number.isFinite(Pw) ? Pw : null
    }

    function rw(ww, Pw, Uw, Fw) {
      const Dw = Ow.h.getItem(ww);
      return Dw === Pw ? [(0, yw.getOperatingSystem)()] : Dw === Uw ? [] : Fw
    }

    function Iw(ww) {
      const Pw = Ow.h.getItem("replayGrab");
      return "stream" === Pw ? [(0, Cw.b)()] : "videoFrame" === Pw || "bitmap" === Pw ? [] : ww
    }
    var Xw = Uw(38271),
      Nw = Uw(1555),
      bw = Uw(42442),
      wP = Uw(42448);

    function PP(ww) {
      return `replayJoiner/${ww}`
    }
    class UP {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zw.d;
        this.baseUrl = ww, this.keepalive = Pw
      }
      postPart(ww, Pw) {
        const Uw = (0, bw.g)(ww, Pw),
          Fw = Xw.r + (0, Xw.w)(Uw.size);
        return this.post(Xw.j, Uw, Uw.size, Fw, ww.sequence)
      }
      finish(ww) {
        const Pw = JSON.stringify(ww);
        return this.post(Xw.d, Pw, (0, zw.h)(Pw), 2 * Xw.r, ww.sequence)
      }
      release(ww) {
        return !this.keepalive.isInFlight(PP(ww.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Xw.o}`, JSON.stringify(ww))
      }
      async post(ww, Pw, Uw, Fw, Dw) {
        const uw = `${this.baseUrl}${ww}`,
          jw = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Pw,
            signal: (0, Nw.t)(Fw)
          },
          pw = Uw <= zw.c ? await this.keepalive.fetch(uw, jw, Uw, PP(Dw)) : await fetch(uw, jw);
        if (!pw.ok) throw new wP.e(`Part joiner ${ww} failed with ${pw.status}`, pw.status);
        return await pw.json()
      }
    }

    function FP(ww) {
      return {
        releaseUrl: `${ww.url}${Xw.o}`,
        token: ww.token,
        relay: {
          url: `${ww.url}${Xw.l}`,
          maxBytes: Xw.h
        }
      }
    }
    var DP = Uw(7274);

    function uP(ww) {
      return {
        ...ww,
        videoSegments: [],
        telemetrySegments: [],
        games: ww.games.map((ww => ({
          ...ww
        })))
      }
    }
    class jP {
      constructor(ww, Pw, Uw, Fw) {
        var Dw;
        this.journal = ww, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: Pw.recordingId,
          uploadToken: Pw.uploadToken,
          expiresAtMs: Pw.expiresAtMs,
          nextVideoSequence: 0,
          manifest: uP(Uw),
          endpoints: Fw,
          lateUploadUntilMs: Pw.expiresAtMs + qw.f,
          ...void 0 === Pw.partJoiner ? {} : {
            partJoiner: FP(Pw.partJoiner)
          }
        }, null === (Dw = navigator.locks) || void 0 === Dw || Dw.request((0, DP.r)(Pw.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(ww) {
        this.record.manifest = uP(ww), this.putRecording()
      }
      videoQueued(ww, Pw) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, Pw + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), ww, Pw)
      }
      videoPartLanded(ww, Pw, Uw) {
        this.landedVideo.set(ww, {
          segmentId: ww,
          ...Pw
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: ww,
          ...Pw
        }, Uw)
      }
      telemetryQueued(ww, Pw, Uw, Fw) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ww,
          startMs: Uw,
          endMs: Fw,
          bytes: Pw
        })
      }
      videoUploaded(ww) {
        this.journal.removeVideoChunks(this.record.recordingId, ww)
      }
      videoSettled(ww) {
        this.landedVideo.delete(ww), this.journal.removeVideo(this.record.recordingId, ww)
      }
      telemetryLanded(ww, Pw, Uw, Fw) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ww,
          startMs: Uw,
          endMs: Fw,
          bytes: Pw,
          landed: !0
        })
      }
      telemetrySettled(ww) {
        this.journal.removeTelemetry(this.record.recordingId, ww)
      }
      domQueued(ww, Pw, Uw, Fw) {
        var Dw;
        this.record.nextDomSequence = Math.max(null !== (Dw = this.record.nextDomSequence) && void 0 !== Dw ? Dw : 0, ww + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: ww,
          chunk: Uw,
          bytes: Pw
        }, Fw)
      }
      domTail(ww) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...ww
        })
      }
      domTailDropped(ww) {
        this.journal.removeDomTail(this.record.recordingId, ww)
      }
      domLanded(ww, Pw) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: ww,
          chunk: Pw,
          bytes: null
        })
      }
      domSettled(ww) {
        this.journal.removeDom(this.record.recordingId, ww)
      }
      timelineQueued(ww) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: ww.uuid,
          event: ww
        })
      }
      timelineSettled(ww) {
        this.journal.removeTimeline(this.record.recordingId, ww)
      }
      setMarker() {
        Ow.h.setItem(DP.l, !0)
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
    class pP {
      constructor(ww) {
        this.deps = ww, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(ww) {
        document.addEventListener("visibilitychange", (() => {
          const ww = document.hidden;
          this.deps.writeEvent(ww ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: ww
          }), ww ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: ww
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: ww
        }), window.addEventListener("pagehide", (ww => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), ww.persisted || this.deps.releaseJoined()
        }), {
          signal: ww
        })
      }
      flushTelemetryOnExit() {
        const ww = performance.now();
        ww - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = ww)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((ww => {
          let {
            sequence: Pw,
            meta: Uw
          } = ww;
          return "telemetry" === Uw.type ? [{
            sequence: Pw,
            startMs: Uw.startMs,
            endMs: Uw.endMs
          }] : []
        }))
      }
    }
    var oP = Uw(41109),
      LP = Uw.n(oP);

    function KP() {
      return LP()('/*! For license information please see sessionReplayVideo.worker.87e7e1a3.worker.js.LICENSE.txt */\n(()=>{var ww={3:()=>{}},Pw={};function Uw(Fw){var Dw=Pw[Fw];if(void 0!==Dw)return Dw.exports;var uw=Pw[Fw]={exports:{}};return ww[Fw](uw,uw.exports,Uw),uw.exports}(()=>{var ww,Pw=Object.getPrototypeOf?ww=>Object.getPrototypeOf(ww):ww=>ww.__proto__;Uw.t=function(Fw,Dw){if(1&Dw&&(Fw=this(Fw)),8&Dw)return Fw;if("object"===typeof Fw&&Fw){if(4&Dw&&Fw.__esModule)return Fw;if(16&Dw&&"function"===typeof Fw.then)return Fw}var uw=Object.create(null);Uw.r(uw);var jw={};ww=ww||[null,Pw({}),Pw([]),Pw(Pw)];for(var pw=2&Dw&&Fw;"object"==typeof pw&&!~ww.indexOf(pw);pw=Pw(pw))Object.getOwnPropertyNames(pw).forEach((ww=>jw[ww]=()=>Fw[ww]));return jw.default=()=>Fw,Uw.d(uw,jw),uw}})(),Uw.d=(ww,Pw)=>{for(var Fw in Pw)Uw.o(Pw,Fw)&&!Uw.o(ww,Fw)&&Object.defineProperty(ww,Fw,{enumerable:!0,get:Pw[Fw]})},Uw.o=(ww,Pw)=>Object.prototype.hasOwnProperty.call(ww,Pw),Uw.r=ww=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ww,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ww,"__esModule",{value:!0})};let Fw=Date.now()-performance.now();function Dw(){const ww=performance.now(),Pw=Date.now();return Math.abs(Pw-(ww+Fw))>20&&(Fw=Pw-ww),ww+Fw}class uw{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(ww){const Pw=Dw()-ww;(Pw<this.offsetMs||Pw-this.offsetMs>1e3)&&(this.offsetMs=Pw)}recordingMs(ww){return ww/1e3+this.offsetMs}}const jw=[66,88,70,80];function pw(ww){return 8+ww}function ow(ww){const Pw=new Uint8Array(function(ww){return ww.reduce(((ww,Pw)=>ww+pw(Pw.bytes.byteLength)),9)}(ww)),Uw=new DataView(Pw.buffer);Pw.set(jw,0),Uw.setUint8(4,1),Uw.setUint32(5,ww.length,!0);let Fw=9,Dw=9+8*ww.length;for(const uw of ww)Uw.setUint32(Fw,Math.max(0,Math.round(uw.offsetMs)),!0),Uw.setUint32(Fw+4,uw.bytes.byteLength,!0),Pw.set(new Uint8Array(uw.bytes),Dw),Fw+=8,Dw+=uw.bytes.byteLength;return Pw.buffer}const Lw=[...[.7,.6,.5,.42,.35].map((ww=>({width:640,quality:ww}))),{width:480,quality:.35},{width:360,quality:.35}],Kw=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function tw(){return new ew(Lw,28e3)}class ew{constructor(ww,Pw){this.steps=ww,this.targetBytes=Pw,this.index=0}get step(){return this.steps[this.index]}record(ww){ww>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):ww<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Qw{constructor(ww){this.post=ww,this.full=tw(),this.small=new ew(Kw,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(ww,Pw){if(this.due(ww.timestamp))try{this.start(hw(ww,ww.displayWidth,ww.displayHeight,this.full.step.width),null,Pw)}catch(Uw){this.fail(Uw)}}offerEncoded(ww,Pw,Uw,Fw){if(this.due(Uw))try{this.start(ww,Pw.slice(0),Fw)}catch(Dw){this.fail(Dw)}}due(ww){return!(this.failed||this.encoding||ww-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=ww,!0)}start(ww,Pw,Uw){const Fw=hw(ww,ww.width,ww.height,this.small.step.width);this.encoding=!0,this.encode(ww,Pw,Fw,Uw).finally((()=>{this.encoding=!1}))}async encode(ww,Pw,Uw,Fw){try{const[Dw,uw]=await Promise.all([null!==Pw&&void 0!==Pw?Pw:this.encodeFull(ww),Uw.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(uw.size);const jw=uw.size<=8192?await uw.arrayBuffer():null;this.post({type:"still",bytes:Dw,small:jw,atMs:Fw},null===jw?[Dw]:[Dw,jw])}catch(Dw){this.fail(Dw)}}async encodeFull(ww){const Pw=await ww.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(Pw.size),Pw.arrayBuffer()}fail(ww){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",ww)}}function hw(ww,Pw,Uw,Fw){const Dw=Math.min(Fw,Pw),uw=Math.max(1,Math.round(Uw*Dw/Pw)),jw=new OffscreenCanvas(Dw,uw),pw=jw.getContext("2d");if(null===pw)throw new Error("no 2D context");return pw.drawImage(ww,0,0,Dw,uw),jw}class Ew{constructor(ww,Pw){this.plan=ww,this.post=Pw,this.ladder=tw(),this.clock=new uw,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new Qw(Pw)}handleFrame(ww,Pw,Uw){if(this.clock.noteArrival(Pw/1e3),this.stopped||this.encoding||this.hidden)return void ww.close();const Fw=this.clock.recordingMs(Pw),Dw=this.pack,uw=null===Dw||this.endsPack(Dw,Fw)?this.ladder.step.width:Dw.maxWidth;let jw;try{if(jw=hw(ww,ww.width,ww.height,uw),function(ww){const Pw=hw(ww,ww.width,ww.height,16),Uw=Pw.getContext("2d");if(null===Uw)return!1;const{data:Fw}=Uw.getImageData(0,0,Pw.width,Pw.height);for(let Dw=0;Dw<Fw.length;Dw+=4)if(0!==Fw[Dw]||0!==Fw[Dw+1]||0!==Fw[Dw+2])return!1;return!0}(jw))return void(null!==Dw&&this.endsPack(Dw,Fw)&&this.flush())}catch(pw){return void this.fail(pw)}finally{ww.close()}this.encoding=!0,this.encode(jw,{atMs:Fw,timestampUs:Pw,maxWidth:uw,generation:this.generation},Uw).finally((()=>{this.encoding=!1}))}setHidden(ww){this.hidden=ww,ww&&this.flush()}flush(){this.generation++;const ww=this.pack;if(this.pack=null,null===ww||0===ww.frames.length)return;const Pw=this.nextJournalId++,Uw=ow(ww.frames);this.post({type:"videoSegmentOpened",journalId:Pw}),this.post({type:"videoPart",journalId:Pw,index:0,bytes:Uw,meta:{startMs:ww.startMs,endMs:ww.lastMs+ww.frameMs,width:ww.width,height:ww.height,codec:"jpeg"},completeUntilUs:ww.lastUs,completeUntilIndex:null},[Uw]),this.post({type:"videoSegmentClosed",journalId:Pw,parts:1})}endsPack(ww,Pw){return Pw-ww.startMs>=this.plan.segmentDurationMs||ww.frames.length>=this.plan.maxFrames}async encode(ww,Pw,Uw){try{const Fw=await ww.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});Pw.maxWidth===this.ladder.step.width&&this.ladder.record(Fw.size);const Dw=await Fw.arrayBuffer();if(this.stopped)return;null===Uw||this.hidden||Pw.generation!==this.generation?null===Uw&&null!==this.pack&&this.endsPack(this.pack,Pw.atMs)&&this.flush():this.add(Dw,Pw,Uw,ww),this.still.offerEncoded(ww,Dw,Pw.timestampUs,Pw.atMs)}catch(Fw){this.fail(Fw)}}add(ww,Pw,Uw,Fw){var Dw;let{atMs:uw,timestampUs:jw,maxWidth:ow}=Pw;const Lw=pw(ww.byteLength),Kw=this.pack;if(null!==Kw&&(Kw.width!==Fw.width||Kw.height!==Fw.height||this.endsPack(Kw,uw)||Kw.bytes+Lw>this.plan.maxBytes)&&this.flush(),9+Lw>this.plan.maxBytes)return;const tw=null!==(Dw=this.pack)&&void 0!==Dw?Dw:{startMs:uw,lastMs:uw,lastUs:jw,frameMs:0,maxWidth:ow,width:Fw.width,height:Fw.height,bytes:9,frames:[]};tw.frames.push({offsetMs:uw-tw.startMs,bytes:ww}),tw.bytes+=Lw,tw.lastMs=uw,tw.lastUs=jw,tw.frameMs=1e3/Uw,this.pack=tw}fail(ww){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${ww instanceof Error?ww.message:String(ww)}`}))}}const Zw="bloxdSessionReplayTails";const gw=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function Ww(ww){return new Promise(((Pw,Uw)=>{ww.onsuccess=()=>{Pw(ww.result)},ww.onerror=()=>{Uw(ww.error)}}))}function nw(ww){return new Promise(((Pw,Uw)=>{ww.oncomplete=()=>{Pw()},ww.onerror=()=>{Uw(ww.error)},ww.onabort=()=>{var Pw;Uw(null!==(Pw=ww.error)&&void 0!==Pw?Pw:new Error("IndexedDB transaction aborted"))}}))}function sw(ww){return IDBKeyRange.bound([ww],[ww,[]])}function aw(ww,Pw){return IDBKeyRange.bound([ww,Pw],[ww,Pw,[]])}class Aw{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(ww){this.write(["recordings"],(Pw=>{Pw.objectStore("recordings").put(ww)}))}putVideoSequence(ww,Pw,Uw){this.write(["recordings","videoSequences"],(Fw=>{Fw.objectStore("recordings").put(ww),Fw.objectStore("videoSequences").put({recordingId:ww.recordingId,segmentId:Pw,sequence:Uw})}))}appendVideo(ww,Pw){this.write(["videoHeaders","videoChunks"],(Uw=>{Uw.objectStore("videoHeaders").put(ww);const Fw=Uw.objectStore("videoChunks");for(const ww of Pw)Fw.put(ww)}))}putVideoProgress(ww,Pw){this.write(["videoProgress","videoChunks"],(Uw=>{if(Uw.objectStore("videoProgress").put(ww),Pw>0){const{recordingId:Fw,segmentId:Dw}=ww;Uw.objectStore("videoChunks").delete(IDBKeyRange.bound([Fw,Dw,0],[Fw,Dw,Pw],!1,!0))}}))}removeVideoChunks(ww,Pw){this.write(["videoChunks"],(Uw=>{Uw.objectStore("videoChunks").delete(aw(ww,Pw))}))}removeVideo(ww,Pw){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(Uw=>{Uw.objectStore("videoHeaders").delete([ww,Pw]),Uw.objectStore("videoChunks").delete(aw(ww,Pw)),Uw.objectStore("videoSequences").delete([ww,Pw]),Uw.objectStore("videoProgress").delete([ww,Pw])}))}putTelemetry(ww){this.write(["telemetry"],(Pw=>{Pw.objectStore("telemetry").put(ww)}))}removeTelemetry(ww,Pw){this.write(["telemetry"],(Uw=>{Uw.objectStore("telemetry").delete([ww,Pw])}))}putDom(ww){this.write(["dom"],(Pw=>{Pw.objectStore("dom").put(ww)}))}queueDom(ww,Pw,Uw){this.write(["recordings","dom","domTail"],(Fw=>{Fw.objectStore("recordings").put(ww),Fw.objectStore("dom").put(Pw),Fw.objectStore("domTail").delete(aw(Pw.recordingId,Uw))}),(Fw=>{console.warn(`Session replay couldn\'t journal page recording chunk ${Pw.sequence}; a closing tab may lose it.`,Fw),this.write(["recordings","domTail"],(Fw=>{Fw.objectStore("recordings").put(ww),Fw.objectStore("domTail").delete(aw(Pw.recordingId,Uw))}))}))}putDomTail(ww){this.tailRecordings.add(ww.recordingId),this.write(["domTail"],(Pw=>{Pw.objectStore("domTail").put(ww)}))}removeDomTail(ww,Pw){this.write(["domTail"],(Uw=>{Uw.objectStore("domTail").delete(aw(ww,Pw))}))}removeDom(ww,Pw){this.write(["dom"],(Uw=>{Uw.objectStore("dom").delete([ww,Pw])}))}putTimeline(ww){this.write(["timeline"],(Pw=>{Pw.objectStore("timeline").put(ww)}))}removeTimeline(ww,Pw){0!==Pw.length&&this.write(["timeline"],(Uw=>{const Fw=Uw.objectStore("timeline");for(const Dw of Pw)Fw.delete([ww,Dw])}))}async listRecordings(){const ww=await this.open();return await Ww(ww.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(ww){const Pw=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),Uw=sw(ww.recordingId),Fw=ww=>Ww(Pw.objectStore(ww).getAll(Uw)),[Dw,uw,jw,pw,ow,Lw,Kw,tw]=await Promise.all([Fw("videoHeaders"),Fw("videoChunks"),Fw("videoSequences"),Fw("videoProgress"),Fw("telemetry"),Fw("dom"),Fw("domTail"),Fw("timeline")]);return{recording:ww,telemetry:ow,dom:Lw,domTails:Kw,timeline:tw,video:Dw.map((ww=>{var Pw,Uw,Fw;return{header:ww,sequence:null!==(Pw=null===(Uw=jw.find((Pw=>Pw.segmentId===ww.segmentId)))||void 0===Uw?void 0:Uw.sequence)&&void 0!==Pw?Pw:null,progress:null!==(Fw=pw.find((Pw=>Pw.segmentId===ww.segmentId)))&&void 0!==Fw?Fw:null,chunks:uw.filter((Pw=>Pw.segmentId===ww.segmentId))}}))}}async deleteRecording(ww){const Pw=(await this.open()).transaction([...gw],"readwrite");Pw.objectStore("recordings").delete(ww);for(const Uw of gw.slice(1))Pw.objectStore(Uw).delete(sw(ww));await nw(Pw)}async forgetSent(ww,Pw){const Uw=(await this.open()).transaction([...gw],"readwrite"),{recordingId:Fw}=ww;Uw.objectStore("recordings").put(ww);for(const Dw of Pw.videoSegmentIds)Uw.objectStore("videoHeaders").delete([Fw,Dw]),Uw.objectStore("videoChunks").delete(aw(Fw,Dw)),Uw.objectStore("videoSequences").delete([Fw,Dw]),Uw.objectStore("videoProgress").delete([Fw,Dw]);for(const Dw of Pw.telemetrySequences)Uw.objectStore("telemetry").delete([Fw,Dw]);for(const Dw of Pw.domSequences)Uw.objectStore("dom").delete([Fw,Dw]);for(const Dw of Pw.domTailChunks)Uw.objectStore("domTail").delete(aw(Fw,Dw));for(const Dw of Pw.timelineUuids)Uw.objectStore("timeline").delete([Fw,Dw]);await nw(Uw)}write(ww,Pw){let Uw=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ww=>{this.fail(ww)};if(this.failed)return;const Fw=Fw=>{try{var Dw;const uw=Fw.transaction(ww,"readwrite");Pw(uw),null===(Dw=uw.commit)||void 0===Dw||Dw.call(uw),nw(uw).catch(Uw)}catch(uw){Uw(uw)}};null===this.db?this.open().then(Fw,(ww=>{this.fail(ww)})):Fw(this.db)}fail(ww){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",ww),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const ww=ww=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",ww)};try{const Pw=this.db.transaction(["domTail"],"readwrite");for(const ww of this.tailRecordings)Pw.objectStore("domTail").delete(sw(ww));nw(Pw).catch(ww)}catch(Pw){ww(Pw)}}open(){return this.opening??=new Promise(((ww,Pw)=>{const Uw=indexedDB.open(Zw,5);Uw.onupgradeneeded=ww=>{const Pw=Uw.result;ww.oldVersion<1&&(Pw.createObjectStore("recordings",{keyPath:"recordingId"}),Pw.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),Pw.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),Pw.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),Pw.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),ww.oldVersion<2&&Pw.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),ww.oldVersion<3&&Pw.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),ww.oldVersion<4&&Pw.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),Pw.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let Fw=!1;Uw.onblocked=()=>{Fw=!0,Pw(new Error("An older tab holds the upload journal at an earlier version"))},Uw.onsuccess=()=>{Fw?Uw.result.close():(this.db=Uw.result,this.db.onversionchange=()=>{var ww;this.dropTails(),null===(ww=this.db)||void 0===ww||ww.close(),this.db=null,this.opening=null},ww(Uw.result))},Uw.onerror=()=>{Pw(Uw.error)}})),this.opening}}const lw=.56,dw=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:lw},{fpsScale:.5,areaScale:lw},{fpsScale:1/3,areaScale:lw},{fpsScale:1/6,areaScale:lw},{fpsScale:0,areaScale:lw}];function Hw(ww,Pw){const{maxFps:Uw,maxMacroblocks:Fw}=ww;return{maxFps:Math.max(Math.min(2,Uw),Math.round(Uw*Pw.fpsScale)),maxMacroblocks:Math.max(Math.min(510,Fw),Math.floor(Fw*Pw.areaScale))}}class qw{constructor(){let ww=arguments.length>0&&void 0!==arguments[0]?arguments[0]:dw.length-1;this.lowestLevel=ww,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return dw[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(ww){this.firstSampleMs??=ww.nowMs;const Pw=null!==ww.pingMs&&ww.pingMs>300,Uw=ww.nowMs-this.firstSampleMs>=3e4;Uw&&(null!==ww.gameFps&&ww.gameFps<24||Pw)?this.gameStrugglingSinceMs??=ww.nowMs:this.gameStrugglingSinceMs=null,Uw&&ww.encoderBackpressureDrops>0?this.backpressureSinceMs??=ww.nowMs:this.backpressureSinceMs=null;const Fw=null!==this.backpressureSinceMs&&ww.nowMs-this.backpressureSinceMs>=3e3,Dw=Fw||null!==this.gameStrugglingSinceMs&&ww.nowMs-this.gameStrugglingSinceMs>=1e4,uw=this.steppedDownForGameFps?45:24,jw=0===ww.encoderBackpressureDrops&&!Pw&&(null===ww.gameFps||ww.gameFps>=uw);return Dw?(this.healthySinceMs=null,this.level<this.lowestLevel&&ww.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=ww.nowMs,this.lastChangeReason=Fw?"encoderBackpressure":Pw?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):jw&&0!==this.level?(this.healthySinceMs??=ww.nowMs,ww.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=ww.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function Mw(ww,Pw){return ww.width===Pw.width&&ww.height===Pw.height}function mw(ww){return Math.max(2,2*Math.floor(ww/2))}function fw(ww){return Math.ceil(ww.width/16)*Math.ceil(ww.height/16)}function Bw(ww,Pw,Uw){const Fw=ww.bitrate*fw(Pw)/ww.maxMacroblocks;return Uw*Math.min(ww.bitrate,Math.max(ww.minBitrate,Fw/Uw))}class zw{constructor(ww){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/ww}setMaxFps(ww){const Pw=1e3/ww;this.nextDueMs+=Pw-this.intervalMs,this.intervalMs=Pw}shouldKeep(ww){return!(ww<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=ww-this.nextDueMs>this.intervalMs?ww+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const Yw=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],Sw=["variable","constant"],iw=["realtime","quality"],kw=["quality","realtime"];class xw{constructor(){this.canvas=null,this.context=null}scale(ww,Pw){if(ww.displayWidth===Pw.width&&ww.displayHeight===Pw.height)return ww;return this.contextFor(Pw).drawImage(ww,0,0,Pw.width,Pw.height),new VideoFrame(this.canvas,{timestamp:ww.timestamp,alpha:"discard"})}contextFor(ww){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(ww.width,ww.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===ww.width&&this.canvas.height===ww.height||(this.canvas.width=ww.width,this.canvas.height=ww.height),this.context}}function Gw(ww){if(!ww)throw new Error("Assertion failed.")}const vw=Math.PI/180,Cw=(Math.PI,[1,0,0,0,1,0,0,0,1]),yw=ww=>{const Pw=ww*vw,Uw=Math.round(Math.cos(Pw)),Fw=Math.round(Math.sin(Pw));return[Uw,Fw,0,-Fw,Uw,0,0,0,1]},Rw=(ww,Pw)=>[1,0,0,0,1,0,ww,Pw,1],Ow=(ww,Pw)=>{const Uw=new Array(9);for(let Fw=0;Fw<3;Fw++)for(let Dw=0;Dw<3;Dw++)Uw[3*Fw+Dw]=ww[3*Fw]*Pw[Dw]+ww[3*Fw+1]*Pw[3+Dw]+ww[3*Fw+2]*Pw[6+Dw];return Uw},Tw=ww=>ww&&ww[ww.length-1],Jw=ww=>ww>=0&&ww<2**32,Vw=ww=>{let Pw=0;for(;0===ww.readBits(1)&&Pw<32;)Pw++;if(Pw>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<Pw)-1+ww.readBits(Pw)},rw=ww=>{const Pw=Vw(ww);return 0===(1&Pw)?-(Pw>>1):Pw+1>>1},Iw=ww=>ww.constructor===Uint8Array?ww:ArrayBuffer.isView(ww)?new Uint8Array(ww.buffer,ww.byteOffset,ww.byteLength):new Uint8Array(ww),Xw=ww=>ww.constructor===DataView?ww:ArrayBuffer.isView(ww)?new DataView(ww.buffer,ww.byteOffset,ww.byteLength):new DataView(ww),Nw="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let ww=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const Pw=new Uint8Array(3*ww.length);let Uw=0;for(let Fw=0;Fw<ww.length;Fw++){let Dw=ww.charCodeAt(Fw);if(Dw<128)Pw[Uw++]=Dw;else if(Dw<2048)Pw[Uw++]=192|Dw>>6,Pw[Uw++]=128|63&Dw;else if(Dw<55296||Dw>57343)Pw[Uw++]=224|Dw>>12,Pw[Uw++]=128|Dw>>6&63,Pw[Uw++]=128|63&Dw;else{const uw=Fw+1<ww.length?ww.charCodeAt(Fw+1):0;Dw<56320&&uw>=56320&&uw<=57343?(Dw=65536+(Dw-55296<<10)+(uw-56320),Fw++,Pw[Uw++]=240|Dw>>18,Pw[Uw++]=128|Dw>>12&63,Pw[Uw++]=128|Dw>>6&63,Pw[Uw++]=128|63&Dw):(Pw[Uw++]=239,Pw[Uw++]=191,Pw[Uw++]=189)}}return Pw.slice(0,Uw)}},bw=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Nw),wP={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},PP={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},UP={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},FP=ww=>!ww||null==ww.primaries&&null==ww.transfer&&null==ww.matrix&&null==ww.fullRange,DP=ww=>ww instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&ww instanceof SharedArrayBuffer||ArrayBuffer.isView(ww);class uP{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let ww;const Pw=new Promise((Pw=>{let Uw=!1;ww=()=>{Uw||(Pw(),this.pending--,Uw=!0)}})),Uw=this.currentPromise;return this.currentPromise=Pw,this.pending++,await Uw,ww}}const jP=()=>{let ww,Pw;return{promise:new Promise(((Uw,Fw)=>{ww=Uw,Pw=Fw})),resolve:ww,reject:Pw}},pP=ww=>{throw new Error(`Unexpected value: ${ww}`)},oP=(ww,Pw,Uw,Fw)=>{Uw>>>=0,Uw&=16777215,Fw?(ww.setUint8(Pw,255&Uw),ww.setUint8(Pw+1,Uw>>>8&255),ww.setUint8(Pw+2,Uw>>>16&255)):(ww.setUint8(Pw,Uw>>>16&255),ww.setUint8(Pw+1,Uw>>>8&255),ww.setUint8(Pw+2,255&Uw))},LP="und",KP=ww=>{let Pw=0;for(;0!==ww;)ww&=ww-1,Pw++;return Pw},tP=/^[a-z]{3}$/,eP=1e6*(1+Number.EPSILON);const QP=(async()=>{})().constructor,hP=ww=>ww instanceof QP||ww instanceof Promise||"function"===typeof ww?.then,EP=function*(ww){for(const Pw in ww){const Uw=ww[Pw];void 0!==Uw&&(yield{key:Pw,value:Uw})}},ZP=ww=>"number"===typeof ww&&!Number.isNaN(ww),gP=ww=>{Gw(Number.isInteger(ww.num)),Gw(Number.isInteger(ww.den)),Gw(0!==ww.den);let Pw=Math.abs(ww.num),Uw=Math.abs(ww.den);for(;0!==Uw;){const ww=Pw%Uw;Pw=Uw,Uw=ww}const Fw=Pw||1;return{num:ww.num/Fw,den:ww.den/Fw}};new Map,new Map;const WP=ww=>Array.isArray(ww)?ww:[ww];class nP{constructor(){this._listeners=new Map}on(ww,Pw,Uw){this._listeners.has(ww)||this._listeners.set(ww,new Set);const Fw={gt:Pw,once:Uw?.once??!1};return this._listeners.get(ww).add(Fw),()=>{this._listeners.get(ww)?.delete(Fw)}}_emit(){for(var ww=arguments.length,Pw=new Array(ww),Uw=0;Uw<ww;Uw++)Pw[Uw]=arguments[Uw];const[Fw,Dw]=Pw,uw=this._listeners.get(Fw);if(uw)for(const pw of uw){try{pw.gt(Dw)}catch(jw){console.error(jw)}pw.once&&uw.delete(pw)}}}const sP=ww=>null!==ww&&"object"===typeof ww&&Object.getPrototypeOf(ww)===Object.prototype&&Object.values(ww).every((ww=>"string"===typeof ww));class aP{constructor(ww,Pw){if(this.data=ww,this.mimeType=Pw,!(ww instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof Pw)throw new TypeError("mimeType must be a string.")}}class AP{constructor(ww,Pw,Uw,Fw){if(this.data=ww,this.mimeType=Pw,this.name=Uw,this.description=Fw,!(ww instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==Pw&&"string"!==typeof Pw)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==Uw&&"string"!==typeof Uw)throw new TypeError("name, when provided, must be a string.");if(void 0!==Fw&&"string"!==typeof Fw)throw new TypeError("description, when provided, must be a string.")}}class lP{constructor(ww){this.bytes=ww,this.pos=0}seekToByte(ww){this.pos=8*ww}readBit(){const ww=Math.floor(this.pos/8),Pw=this.bytes[ww]??0,Uw=7-(7&this.pos),Fw=(Pw&1<<Uw)>>Uw;return this.pos++,Fw}readBits(ww){if(1===ww)return this.readBit();let Pw=0;for(let Uw=0;Uw<ww;Uw++)Pw<<=1,Pw|=this.readBit();return Pw}writeBits(ww,Pw){const Uw=this.pos+ww;for(let Fw=this.pos;Fw<Uw;Fw++){const ww=Math.floor(Fw/8);let Dw=this.bytes[ww];const uw=7-(7&Fw);Dw&=~(1<<uw),Dw|=(Pw&1<<Uw-Fw-1)>>Uw-Fw-1<<uw,this.bytes[ww]=Dw}this.pos=Uw}copyBits(ww,Pw){let Uw=0;for(;Uw<ww-7;Uw+=8)this.writeBits(8,Pw.readBits(8));const Fw=ww-Uw;Fw>0&&this.writeBits(Fw,Pw.readBits(Fw))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const ww=this.pos/8,Pw=this.bytes[ww]??0;return this.pos+=8,Pw}skipBits(ww){this.pos+=ww}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const ww=new lP(this.bytes);return ww.pos=this.pos,ww}}const dP=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],HP=[-1,1,2,3,4,5,6,8],qP=ww=>{const Pw=5===ww.objectType||29===ww.objectType,Uw=29===ww.objectType,Fw=Pw?ww.outputSampleRate/2:ww.outputSampleRate,Dw=Uw?1:ww.outputNumberOfChannels,uw=HP.indexOf(Dw);if(-1===uw)throw new TypeError(`Unsupported number of channels: ${ww.outputNumberOfChannels}`);let jw=16;ww.objectType>=32&&(jw+=6),15===fP(Fw)&&(jw+=24),Pw&&(jw+=9,15===fP(ww.outputSampleRate)&&(jw+=24));const pw=Math.ceil(jw/8),ow=new Uint8Array(pw),Lw=new lP(ow);return MP(Lw,ww.objectType),mP(Lw,Fw),Lw.writeBits(4,uw),Pw&&(mP(Lw,ww.outputSampleRate),MP(Lw,2)),Lw.writeBits(3,0),ow},MP=(ww,Pw)=>{Pw<32?ww.writeBits(5,Pw):(ww.writeBits(5,31),ww.writeBits(6,Pw-32))},mP=(ww,Pw)=>{const Uw=fP(Pw);ww.writeBits(4,Uw),15===Uw&&ww.writeBits(24,Pw)},fP=ww=>{const Pw=dP.indexOf(ww);return-1===Pw?15:Pw};var BP;!function(ww){ww[ww.Silent=0]="Silent",ww[ww.Errors=1]="Errors",ww[ww.Warnings=2]="Warnings",ww[ww.Info=3]="Info"}(BP||(BP={}));class zP{constructor(){}static get level(){return zP._level}static set level(ww){if(ww!==BP.Silent&&ww!==BP.Errors&&ww!==BP.Warnings&&ww!==BP.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");zP._level=ww}static get _emitter(){return zP._emitterInstance??=new nP}static on(ww,Pw,Uw){return zP._emitter.on(ww,Pw,Uw)}static _error(){for(var ww=arguments.length,Pw=new Array(ww),Uw=0;Uw<ww;Uw++)Pw[Uw]=arguments[Uw];zP._emitter._emit("error",Pw),zP._level>=BP.Errors&&console.error(...Pw)}static _warn(){for(var ww=arguments.length,Pw=new Array(ww),Uw=0;Uw<ww;Uw++)Pw[Uw]=arguments[Uw];zP._emitter._emit("warn",Pw),zP._level>=BP.Warnings&&console.warn(...Pw)}static _info(){for(var ww=arguments.length,Pw=new Array(ww),Uw=0;Uw<ww;Uw++)Pw[Uw]=arguments[Uw];zP._emitter._emit("info",Pw),zP._level>=BP.Info&&console.info(...Pw)}}zP._level=BP.Info,zP._emitterInstance=null;const YP=[48e3,44100,32e3],SP=[24e3,22050,16e3],iP="Mediabunny v1.61.3";var kP,xP;!function(ww){ww[ww.NON_IDR_SLICE=1]="NON_IDR_SLICE",ww[ww.SLICE_DPA=2]="SLICE_DPA",ww[ww.SLICE_DPB=3]="SLICE_DPB",ww[ww.SLICE_DPC=4]="SLICE_DPC",ww[ww.IDR=5]="IDR",ww[ww.SEI=6]="SEI",ww[ww.SPS=7]="SPS",ww[ww.PPS=8]="PPS",ww[ww.AUD=9]="AUD",ww[ww.SPS_EXT=13]="SPS_EXT"}(kP||(kP={})),function(ww){ww[ww.RASL_N=8]="RASL_N",ww[ww.RASL_R=9]="RASL_R",ww[ww.BLA_W_LP=16]="BLA_W_LP",ww[ww.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",ww[ww.VPS_NUT=32]="VPS_NUT",ww[ww.SPS_NUT=33]="SPS_NUT",ww[ww.PPS_NUT=34]="PPS_NUT",ww[ww.AUD_NUT=35]="AUD_NUT",ww[ww.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",ww[ww.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(xP||(xP={}));const GP=function*(ww){let Pw=0,Uw=-1;for(;Pw<ww.length-2;){const Fw=ww.indexOf(0,Pw);if(-1===Fw||Fw>=ww.length-2)break;Pw=Fw;let Dw=0;Pw+3<ww.length&&0===ww[Pw+1]&&0===ww[Pw+2]&&1===ww[Pw+3]?Dw=4:0===ww[Pw+1]&&1===ww[Pw+2]&&(Dw=3),0!==Dw?(-1!==Uw&&Pw>Uw&&(yield{offset:Uw,length:Pw-Uw}),Uw=Pw+Dw,Pw=Uw):Pw++}-1!==Uw&&Uw<ww.length&&(yield{offset:Uw,length:ww.length-Uw})},vP=ww=>31&ww,CP=ww=>{const Pw=[],Uw=ww.length;for(let Fw=0;Fw<Uw;Fw++)Fw+2<Uw&&0===ww[Fw]&&0===ww[Fw+1]&&3===ww[Fw+2]?(Pw.push(0,0),Fw+=2):Pw.push(ww[Fw]);return new Uint8Array(Pw)},yP=(new Uint8Array([0,0,0,1]),(ww,Pw)=>{const Uw=ww.reduce(((ww,Uw)=>ww+Pw+Uw.byteLength),0),Fw=new Uint8Array(Uw);let Dw=0;for(const uw of ww){const ww=new DataView(Fw.buffer,Fw.byteOffset,Fw.byteLength);switch(Pw){case 1:ww.setUint8(Dw,uw.byteLength);break;case 2:ww.setUint16(Dw,uw.byteLength,!1);break;case 3:oP(ww,Dw,uw.byteLength,!1);break;case 4:ww.setUint32(Dw,uw.byteLength,!1)}Dw+=Pw,Fw.set(uw,Dw),Dw+=uw.byteLength}return Fw}),RP=ww=>{try{const Pw=[],Uw=[],Fw=[];for(const pw of GP(ww)){const Dw=ww.subarray(pw.offset,pw.offset+pw.length),uw=vP(Dw[0]);uw===kP.SPS?Pw.push(Dw):uw===kP.PPS?Uw.push(Dw):uw===kP.SPS_EXT&&Fw.push(Dw)}if(0===Pw.length)return null;if(0===Uw.length)return null;const Dw=Pw[0],uw=cP(Dw);Gw(null!==uw);const jw=100===uw.profileIdc||110===uw.profileIdc||122===uw.profileIdc||144===uw.profileIdc;return{configurationVersion:1,avcProfileIndication:uw.profileIdc,profileCompatibility:uw.constraintFlags,avcLevelIndication:uw.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:Pw,pictureParameterSets:Uw,chromaFormat:jw?uw.chromaFormatIdc:null,bitDepthLumaMinus8:jw?uw.bitDepthLumaMinus8:null,bitDepthChromaMinus8:jw?uw.bitDepthChromaMinus8:null,sequenceParameterSetExt:jw?Fw:null}}catch(Pw){return zP._error("Error building AVC Decoder Configuration Record:",Pw),null}},OP={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},cP=ww=>{try{const Pw=CP(ww),Uw=new lP(Pw);Uw.skipBits(1),Uw.skipBits(2);if(7!==Uw.readBits(5))return null;const Fw=Uw.readAlignedByte(),Dw=Uw.readAlignedByte(),uw=Uw.readAlignedByte();Vw(Uw);let jw=1,pw=0,ow=0,Lw=0;if(100===Fw||110===Fw||122===Fw||244===Fw||44===Fw||83===Fw||86===Fw||118===Fw||128===Fw){jw=Vw(Uw),3===jw&&(Lw=Uw.readBits(1)),pw=Vw(Uw),ow=Vw(Uw),Uw.skipBits(1);if(Uw.readBits(1))for(let ww=0;ww<(3!==jw?8:12);ww++){if(Uw.readBits(1)){const Pw=ww<6?16:64;let Fw=8,Dw=8;for(let ww=0;ww<Pw;ww++){if(0!==Dw){Dw=(Fw+rw(Uw)+256)%256}Fw=0===Dw?Fw:Dw}}}}Vw(Uw);const Kw=Vw(Uw);if(0===Kw)Vw(Uw);else if(1===Kw){Uw.skipBits(1),rw(Uw),rw(Uw);const ww=Vw(Uw);for(let Pw=0;Pw<ww;Pw++)rw(Uw)}Vw(Uw),Uw.skipBits(1);const tw=Vw(Uw),ew=Vw(Uw),Qw=16*(tw+1),hw=16*(ew+1);let Ew=Qw,Zw=hw;const gw=Uw.readBits(1);gw||Uw.skipBits(1),Uw.skipBits(1);if(Uw.readBits(1)){const ww=Vw(Uw),Pw=Vw(Uw),Fw=Vw(Uw),Dw=Vw(Uw);let uw,pw;if(0===(0===Lw?jw:0))uw=1,pw=2-gw;else{uw=3===jw?1:2,pw=(1===jw?2:1)*(2-gw)}Ew-=uw*(ww+Pw),Zw-=pw*(Fw+Dw)}let Ww=2,nw=2,sw=2,aw=0,Aw={num:1,den:1},lw=null,dw=null,Hw=null,qw=null;const Mw=Uw.pos;if(Uw.readBits(1)){if(Uw.readBits(1)){const ww=Uw.readBits(8);if(255===ww)Aw={num:Uw.readBits(16),den:Uw.readBits(16)};else{const Pw=OP[ww];Pw&&(Aw=Pw)}}Uw.readBits(1)&&Uw.skipBits(1);if(Uw.readBits(1)){Uw.skipBits(3),aw=Uw.readBits(1);Uw.readBits(1)&&(Ww=Uw.readBits(8),nw=Uw.readBits(8),sw=Uw.readBits(8))}Uw.readBits(1)&&(Vw(Uw),Vw(Uw));Uw.readBits(1)&&(Uw.skipBits(32),Uw.skipBits(32),Uw.skipBits(1));const ww=Uw.readBits(1);ww&&TP(Uw);const Pw=Uw.readBits(1);Pw&&TP(Uw),(ww||Pw)&&Uw.skipBits(1),Uw.skipBits(1),Hw=Uw.pos,qw=Uw.readBits(1),qw&&(Uw.skipBits(1),Vw(Uw),Vw(Uw),Vw(Uw),Vw(Uw),lw=Vw(Uw),dw=Vw(Uw))}if(null===lw){Gw(null===dw);if(44!==Fw&&86!==Fw&&100!==Fw&&110!==Fw&&122!==Fw&&244!==Fw||!(16&Dw)){const ww=tw+1,Pw=(2-gw)*(ew+1),Uw=lU.find((ww=>ww.level>=uw))??Tw(lU),Fw=Math.min(Math.floor(Uw.maxDpbMbs/(ww*Pw)),16);lw=Fw,dw=Fw}else lw=0,dw=0}return Gw(null!==dw),{emulationUnpreventedBytes:Pw,profileIdc:Fw,constraintFlags:Dw,levelIdc:uw,frameMbsOnlyFlag:gw,chromaFormatIdc:jw,bitDepthLumaMinus8:pw,bitDepthChromaMinus8:ow,codedWidth:Qw,codedHeight:hw,displayWidth:Ew,displayHeight:Zw,pixelAspectRatio:Aw,colourPrimaries:Ww,matrixCoefficients:sw,transferCharacteristics:nw,fullRangeFlag:aw,numReorderFrames:lw,maxDecFrameBuffering:dw,vuiParametersFlagBitOffset:Mw,bitstreamRestrictionFlagBitOffset:Hw,bitstreamRestrictionFlag:qw}}catch(Pw){return zP._error("Error parsing AVC SPS:",Pw),null}},TP=ww=>{const Pw=Vw(ww);ww.skipBits(4),ww.skipBits(4);for(let Uw=0;Uw<=Pw;Uw++)Vw(ww),Vw(ww),ww.skipBits(1);ww.skipBits(5),ww.skipBits(5),ww.skipBits(5),ww.skipBits(5)},JP=ww=>ww>>1&63,VP=ww=>{try{const Pw=[],Uw=[],Fw=[],Dw=[];for(const ow of GP(ww)){const uw=ww.subarray(ow.offset,ow.offset+ow.length),jw=JP(uw[0]);jw===xP.VPS_NUT?Pw.push(uw):jw===xP.SPS_NUT?Uw.push(uw):jw===xP.PPS_NUT?Fw.push(uw):jw!==xP.PREFIX_SEI_NUT&&jw!==xP.SUFFIX_SEI_NUT||Dw.push(uw)}if(0===Uw.length||0===Fw.length)return null;const uw=(ww=>{try{const Pw=new lP(CP(ww));Pw.skipBits(16),Pw.readBits(4);const Uw=Pw.readBits(3),Fw=Pw.readBits(1),{general_profile_space:Dw,general_tier_flag:uw,general_profile_idc:jw,general_profile_compatibility_flags:pw,general_constraint_indicator_flags:ow,general_level_idc:Lw}=rP(Pw,Uw);Vw(Pw);const Kw=Vw(Pw);let tw=0;3===Kw&&(tw=Pw.readBits(1));const ew=Vw(Pw),Qw=Vw(Pw);let hw=ew,Ew=Qw;if(Pw.readBits(1)){const ww=Vw(Pw),Uw=Vw(Pw),Fw=Vw(Pw),Dw=Vw(Pw);let uw=1,jw=1;const pw=0===tw?Kw:0;1===pw?(uw=2,jw=2):2===pw&&(uw=2,jw=1),hw-=(ww+Uw)*uw,Ew-=(Fw+Dw)*jw}const Zw=Vw(Pw),gw=Vw(Pw);Vw(Pw);const Ww=Pw.readBits(1);let nw=0;for(let ww=Ww?0:Uw;ww<=Uw;ww++)Vw(Pw),nw=Vw(Pw),Vw(Pw);Vw(Pw),Vw(Pw),Vw(Pw),Vw(Pw),Vw(Pw),Vw(Pw),Pw.readBits(1)&&Pw.readBits(1)&&IP(Pw),Pw.skipBits(1),Pw.skipBits(1),Pw.readBits(1)&&(Pw.skipBits(4),Pw.skipBits(4),Vw(Pw),Vw(Pw),Pw.skipBits(1));const sw=Vw(Pw);if(XP(Pw,sw),Pw.readBits(1)){const ww=Vw(Pw);for(let Uw=0;Uw<ww;Uw++)Vw(Pw),Pw.skipBits(1)}Pw.skipBits(1),Pw.skipBits(1);let aw=2,Aw=2,lw=2,dw=0,Hw=0,qw={num:1,den:1};if(Pw.readBits(1)){const ww=bP(Pw,Uw);qw=ww.pixelAspectRatio,aw=ww.colourPrimaries,Aw=ww.transferCharacteristics,lw=ww.matrixCoefficients,dw=ww.fullRangeFlag,Hw=ww.minSpatialSegmentationIdc}return{displayWidth:hw,displayHeight:Ew,pixelAspectRatio:qw,colourPrimaries:aw,transferCharacteristics:Aw,matrixCoefficients:lw,fullRangeFlag:dw,maxDecFrameBuffering:nw+1,spsMaxSubLayersMinus1:Uw,spsTemporalIdNestingFlag:Fw,generalProfileSpace:Dw,generalTierFlag:uw,generalProfileIdc:jw,generalProfileCompatibilityFlags:pw,generalConstraintIndicatorFlags:ow,generalLevelIdc:Lw,chromaFormatIdc:Kw,bitDepthLumaMinus8:Zw,bitDepthChromaMinus8:gw,minSpatialSegmentationIdc:Hw}}catch(Pw){return zP._error("Error parsing HEVC SPS:",Pw),null}})(Uw[0]);if(!uw)return null;let jw=0;if(Fw.length>0){const ww=Fw[0],Pw=new lP(CP(ww));Pw.skipBits(16),Vw(Pw),Vw(Pw),Pw.skipBits(1),Pw.skipBits(1),Pw.skipBits(3),Pw.skipBits(1),Pw.skipBits(1),Vw(Pw),Vw(Pw),rw(Pw),Pw.skipBits(1),Pw.skipBits(1),Pw.readBits(1)&&Vw(Pw),rw(Pw),rw(Pw),Pw.skipBits(1),Pw.skipBits(1),Pw.skipBits(1),Pw.skipBits(1);const Uw=Pw.readBits(1),Dw=Pw.readBits(1);jw=Uw||Dw?Uw&&!Dw?2:!Uw&&Dw?3:0:0}const pw=[...Pw.length?[{arrayCompleteness:1,nalUnitType:xP.VPS_NUT,nalUnits:Pw}]:[],...Uw.length?[{arrayCompleteness:1,nalUnitType:xP.SPS_NUT,nalUnits:Uw}]:[],...Fw.length?[{arrayCompleteness:1,nalUnitType:xP.PPS_NUT,nalUnits:Fw}]:[],...Dw.length?[{arrayCompleteness:1,nalUnitType:JP(Dw[0][0]),nalUnits:Dw}]:[]];return{configurationVersion:1,generalProfileSpace:uw.generalProfileSpace,generalTierFlag:uw.generalTierFlag,generalProfileIdc:uw.generalProfileIdc,generalProfileCompatibilityFlags:uw.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:uw.generalConstraintIndicatorFlags,generalLevelIdc:uw.generalLevelIdc,minSpatialSegmentationIdc:uw.minSpatialSegmentationIdc,parallelismType:jw,chromaFormatIdc:uw.chromaFormatIdc,bitDepthLumaMinus8:uw.bitDepthLumaMinus8,bitDepthChromaMinus8:uw.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:uw.spsMaxSubLayersMinus1+1,temporalIdNested:uw.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:pw}}catch(Pw){return zP._error("Error building HEVC Decoder Configuration Record:",Pw),null}},rP=(ww,Pw)=>{const Uw=ww.readBits(2),Fw=ww.readBits(1),Dw=ww.readBits(5);let uw=0;for(let Kw=0;Kw<32;Kw++)uw=uw<<1|ww.readBits(1);const jw=new Uint8Array(6);for(let Kw=0;Kw<6;Kw++)jw[Kw]=ww.readBits(8);const pw=ww.readBits(8),ow=[],Lw=[];for(let Kw=0;Kw<Pw;Kw++)ow.push(ww.readBits(1)),Lw.push(ww.readBits(1));if(Pw>0)for(let Kw=Pw;Kw<8;Kw++)ww.skipBits(2);for(let Kw=0;Kw<Pw;Kw++)ow[Kw]&&ww.skipBits(88),Lw[Kw]&&ww.skipBits(8);return{general_profile_space:Uw,general_tier_flag:Fw,general_profile_idc:Dw,general_profile_compatibility_flags:uw,general_constraint_indicator_flags:jw,general_level_idc:pw}},IP=ww=>{for(let Pw=0;Pw<4;Pw++)for(let Uw=0;Uw<(3===Pw?2:6);Uw++){if(ww.readBits(1)){const Uw=Math.min(64,1<<4+(Pw<<1));Pw>1&&rw(ww);for(let Pw=0;Pw<Uw;Pw++)rw(ww)}else Vw(ww)}},XP=(ww,Pw)=>{const Uw=[];for(let Fw=0;Fw<Pw;Fw++)Uw[Fw]=NP(ww,Fw,Pw,Uw)},NP=(ww,Pw,Uw,Fw)=>{let Dw=0,uw=0,jw=0;if(0!==Pw&&(uw=ww.readBits(1)),uw){if(Pw===Uw){jw=Pw-(Vw(ww)+1)}else jw=Pw-1;ww.readBits(1),Vw(ww);const uw=Fw[jw]??0;for(let Pw=0;Pw<=uw;Pw++){ww.readBits(1)||ww.readBits(1)}Dw=Fw[jw]}else{const Pw=Vw(ww),Uw=Vw(ww);for(let Fw=0;Fw<Pw;Fw++)Vw(ww),ww.readBits(1);for(let Fw=0;Fw<Uw;Fw++)Vw(ww),ww.readBits(1);Dw=Pw+Uw}return Dw},bP=(ww,Pw)=>{let Uw=2,Fw=2,Dw=2,uw=0,jw=0,pw={num:1,den:1};if(ww.readBits(1)){const Pw=ww.readBits(8);if(255===Pw)pw={num:ww.readBits(16),den:ww.readBits(16)};else{const ww=OP[Pw];ww&&(pw=ww)}}return ww.readBits(1)&&ww.readBits(1),ww.readBits(1)&&(ww.readBits(3),uw=ww.readBits(1),ww.readBits(1)&&(Uw=ww.readBits(8),Fw=ww.readBits(8),Dw=ww.readBits(8))),ww.readBits(1)&&(Vw(ww),Vw(ww)),ww.readBits(1),ww.readBits(1),ww.readBits(1),ww.readBits(1)&&(Vw(ww),Vw(ww),Vw(ww),Vw(ww)),ww.readBits(1)&&(ww.readBits(32),ww.readBits(32),ww.readBits(1)&&Vw(ww),ww.readBits(1)&&wU(ww,!0,Pw)),ww.readBits(1)&&(ww.readBits(1),ww.readBits(1),ww.readBits(1),jw=Vw(ww),Vw(ww),Vw(ww),Vw(ww),Vw(ww)),{pixelAspectRatio:pw,colourPrimaries:Uw,transferCharacteristics:Fw,matrixCoefficients:Dw,fullRangeFlag:uw,minSpatialSegmentationIdc:jw}},wU=(ww,Pw,Uw)=>{let Fw=!1,Dw=!1,uw=!1;Pw&&(Fw=1===ww.readBits(1),Dw=1===ww.readBits(1),(Fw||Dw)&&(uw=1===ww.readBits(1),uw&&(ww.readBits(8),ww.readBits(5),ww.readBits(1),ww.readBits(5)),ww.readBits(4),ww.readBits(4),uw&&ww.readBits(4),ww.readBits(5),ww.readBits(5),ww.readBits(5)));for(let jw=0;jw<=Uw;jw++){let Pw=!0;1===ww.readBits(1)||(Pw=1===ww.readBits(1));let Uw=!1;Pw?Vw(ww):Uw=1===ww.readBits(1);let jw=1;if(!Uw){jw=Vw(ww)+1}Fw&&PU(ww,jw,uw),Dw&&PU(ww,jw,uw)}},PU=(ww,Pw,Uw)=>{for(let Fw=0;Fw<Pw;Fw++)Vw(ww),Vw(ww),Uw&&(Vw(ww),Vw(ww)),ww.readBits(1)};var UU;!function(ww){ww[ww.audAllowed=0]="audAllowed",ww[ww.beforeFirstVcl=1]="beforeFirstVcl",ww[ww.afterFirstVcl=2]="afterFirstVcl",ww[ww.eoBitstreamAllowed=3]="eoBitstreamAllowed",ww[ww.noMoreDataAllowed=4]="noMoreDataAllowed"}(UU||(UU={}));const FU=ww=>{const Pw=Xw(ww),Uw=Pw.getUint8(9),Fw=Pw.getUint16(10,!0),Dw=Pw.getUint32(12,!0),uw=Pw.getInt16(16,!0),jw=Pw.getUint8(18);let pw=null;return jw&&(pw=ww.subarray(19,21+Uw)),{outputChannelCount:Uw,preSkip:Fw,inputSampleRate:Dw,outputGain:uw,channelMappingFamily:jw,channelMappingTable:pw}};var DU;!function(ww){ww[ww.STREAMINFO=0]="STREAMINFO",ww[ww.VORBIS_COMMENT=4]="VORBIS_COMMENT",ww[ww.PICTURE=6]="PICTURE"}(DU||(DU={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const uU=[1,2,3,6],jU=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],pU=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],oU=[16,16,20,20,0,24,24,0],LU=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],KU=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],tU=[32e3,44100,48e3,0],eU=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],QU=[512,1024,2048,4096],hU=ww=>{const Pw=EU(ww),Uw=Xw(ww);let Fw=Pw?4*Math.ceil(Pw.frameSize/4):0,Dw=null;for(;Fw+4<=ww.length&&1683496997===Uw.getUint32(Fw);){const Pw=ZU(ww.subarray(Fw));if(!Pw)break;Dw??=Pw,Fw+=Pw.frameSize}if(Pw)return{frameSize:Dw?Fw:Pw.frameSize,sampleRate:Pw.sampleRate,numberOfChannels:Pw.numberOfChannels,sampleCount:Pw.sampleCount,channelLayout:Pw.channelLayout,pcmResolution:Pw.pcmResolution,bitRate:Pw.bitRate,core:Pw,hasExtensions:null!==Dw};if(!Dw?.asset)return null;const{asset:uw}=Dw;return{frameSize:Fw,sampleRate:uw.sampleRate,numberOfChannels:uw.numberOfChannels,sampleCount:uw.sampleCount,channelLayout:uw.channelLayout,pcmResolution:uw.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},EU=ww=>{if(ww.length<18)return null;if(127!==ww[0]||254!==ww[1]||128!==ww[2]||1!==ww[3])return null;const Pw=new lP(ww);if(Pw.skipBits(32),Pw.skipBits(1),31!==Pw.readBits(5))return null;const Uw=Pw.readBits(1),Fw=Pw.readBits(7)+1;if(Fw%8!==0)return null;const Dw=Pw.readBits(14)+1;if(Dw<96)return null;const uw=Pw.readBits(6);if(uw>=LU.length)return null;const jw=jU[Pw.readBits(4)];if(0===jw)return null;const pw=pU[Pw.readBits(5)];if(0!==Pw.readBits(1))return null;Pw.skipBits(4),Pw.skipBits(5);const ow=Pw.readBits(2);if(3===ow)return null;Pw.skipBits(1),Uw&&Pw.skipBits(16),Pw.skipBits(7);const Lw=oU[Pw.readBits(3)];if(0===Lw)return null;const Kw=0!==ow;return{frameSize:Dw,sampleRate:jw,numberOfChannels:LU[uw]+(Kw?1:0),sampleCount:32*Fw,channelLayout:KU[uw]|(Kw?8:0),amode:uw,lfePresent:Kw,bitRate:pw,pcmResolution:Lw}},ZU=ww=>{if(ww.length<10)return null;if(100!==ww[0]||88!==ww[1]||32!==ww[2]||37!==ww[3])return null;const Pw=new lP(ww);Pw.skipBits(32),Pw.skipBits(8);const Uw=Pw.readBits(2),Fw=Pw.readBits(1),Dw=8+4*Fw,uw=16+4*Fw;Pw.skipBits(Dw);const jw=Pw.readBits(uw)+1,pw={frameSize:jw,asset:null};if(!Pw.readBits(1))return pw;const ow=tU[Pw.readBits(2)],Lw=512*(Pw.readBits(3)+1);Pw.readBits(1)&&Pw.skipBits(36);const Kw=Pw.readBits(3)+1,tw=Pw.readBits(3)+1,ew=[];for(let gw=0;gw<Kw;gw++)ew.push(Pw.readBits(Uw+1));for(const gw of ew)Pw.skipBits(8*KP(gw));if(Pw.readBits(1)){Pw.skipBits(2);const ww=Pw.readBits(2)+1<<2,Uw=Pw.readBits(2)+1;Pw.skipBits(Uw*ww)}for(let gw=0;gw<tw;gw++)Pw.skipBits(uw);Pw.skipBits(9),Pw.skipBits(3),Pw.readBits(1)&&Pw.skipBits(4),Pw.readBits(1)&&Pw.skipBits(24),Pw.readBits(1)&&Pw.skipBits(8*(Pw.readBits(10)+1));const Qw=Pw.readBits(5)+1,hw=eU[Pw.readBits(4)],Ew=Pw.readBits(8)+1;let Zw=0;if(Pw.readBits(1)&&(Ew>2&&Pw.skipBits(1),Ew>6&&Pw.skipBits(1),Pw.readBits(1))){const ww=Pw.readBits(2)+1<<2;Zw=Pw.readBits(ww)}return 0===ow||Pw.getBitsLeft()<0?pw:{frameSize:jw,asset:{sampleRate:hw,numberOfChannels:Ew,sampleCount:Math.round(Lw*hw/ow),channelLayout:Zw,pcmResolution:Qw}}},gU=ww=>{const Pw=new Uint8Array(20),Uw=Xw(Pw);Uw.setUint32(0,ww.sampleRate),Uw.setUint32(4,ww.bitRate),Uw.setUint32(8,ww.bitRate),Pw[12]=ww.pcmResolution;const Fw=ww.core&&!ww.hasExtensions?1:0,Dw=new lP(Pw);return Dw.seekToByte(13),Dw.writeBits(2,Math.max(QU.indexOf(ww.sampleCount),0)),Dw.writeBits(5,Fw),Dw.writeBits(1,ww.core?.lfePresent?1:0),Dw.writeBits(6,ww.core?.amode??0),Dw.writeBits(14,ww.core?ww.core.frameSize-1:0),Dw.writeBits(1,0),Dw.writeBits(3,0),Dw.writeBits(16,ww.channelLayout),Dw.writeBits(1,0),Dw.writeBits(1,0),Dw.writeBits(1,0),Dw.writeBits(5,0),Pw},WU=["avc","hevc","vp9","av1","vp8","prores"],nU=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],sU=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],aU=[...sU,...nU],AU=["webvtt"],lU=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],dU=["ap4x","ap4h","apch","apcn","apcs","apco"],HU=["dtsc","dtsh","dtsl","dtse"],qU=ww=>{const Pw=ww.split("."),Uw=Number(Pw[1]),Fw=Pw[2],Dw=(Uw<<5)+Number(Fw.slice(0,-1)),uw="H"===Fw.slice(-1)?1:0,jw=Number(Pw[3]);return[129,Dw,(uw<<7)+((8===jw?0:1)<<6)+((12===jw?1:0)<<5)+((Pw[4]?Number(Pw[4]):0)<<4)+((Pw[5]?Number(Pw[5][0]):1)<<3)+((Pw[5]?Number(Pw[5][1]):1)<<2)+(Pw[5]?Number(Pw[5][2]):0),0]},MU=/^pcm-([usf])(\\d+)(be)?$/,mU=ww=>{if(Gw(nU.includes(ww)),"ulaw"===ww)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===ww)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const Pw=MU.exec(ww);let Uw;Gw(Pw),Uw="u"===Pw[1]?"unsigned":"s"===Pw[1]?"signed":"float";return{dataType:Uw,sampleSize:Number(Pw[2])/8,littleEndian:"be"!==Pw[3],silentValue:"pcm-u8"===ww?128:0}},fU=ww=>ww.startsWith("avc1")||ww.startsWith("avc3")?"avc":ww.startsWith("hev1")||ww.startsWith("hvc1")?"hevc":"vp8"===ww?"vp8":ww.startsWith("vp09")?"vp9":ww.startsWith("av01")?"av1":dU.includes(ww)?"prores":"mp3"===ww||"mp4a.69"===ww||"mp4a.6B"===ww||"mp4a.6b"===ww||"mp4a.40.34"===ww?"mp3":ww.startsWith("mp4a.40.")||"mp4a.67"===ww?"aac":"opus"===ww||"Opus"===ww?"opus":"vorbis"===ww?"vorbis":"flac"===ww?"flac":"ac-3"===ww||"ac3"===ww?"ac3":"ec-3"===ww||"eac3"===ww?"eac3":HU.includes(ww)?"dts":"ulaw"===ww?"ulaw":"alaw"===ww?"alaw":MU.test(ww)?ww:"webvtt"===ww?"webvtt":null,BU=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...dU],zU=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,YU=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,SU=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,iU=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,kU=(ww,Pw)=>{if(!ww)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof ww)throw new TypeError("Video chunk metadata must be an object.");if(!ww.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof ww.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof ww.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!BU.some((Pw=>ww.decoderConfig.codec.startsWith(Pw))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ww.decoderConfig.codedWidth)||ww.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(ww.decoderConfig.codedHeight)||ww.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==ww.decoderConfig.displayAspectWidth&&(!Number.isInteger(ww.decoderConfig.displayAspectWidth)||ww.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==ww.decoderConfig.displayAspectHeight&&(!Number.isInteger(ww.decoderConfig.displayAspectHeight)||ww.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==ww.decoderConfig.displayAspectWidth!==(void 0!==ww.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==ww.decoderConfig.description&&!DP(ww.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==ww.decoderConfig.colorSpace){const{colorSpace:Pw}=ww.decoderConfig;if("object"!==typeof Pw)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const Uw=Object.keys(wP);if(null!=Pw.primaries&&!Uw.includes(Pw.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Uw.join(", ")}.`);const Fw=Object.keys(PP);if(null!=Pw.transfer&&!Fw.includes(Pw.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Fw.join(", ")}.`);const Dw=Object.keys(UP);if(null!=Pw.matrix&&!Dw.includes(Pw.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Dw.join(", ")}.`);if(null!=Pw.fullRange&&"boolean"!==typeof Pw.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(ww.decoderConfig.codec.startsWith("avc1")||ww.decoderConfig.codec.startsWith("avc3")){if(!zU.test(ww.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(ww.decoderConfig.codec.startsWith("hev1")||ww.decoderConfig.codec.startsWith("hvc1")){if(!YU.test(ww.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(ww.decoderConfig.codec.startsWith("vp8")){if("vp8"!==ww.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(ww.decoderConfig.codec.startsWith("vp09")){if(!SU.test(ww.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(ww.decoderConfig.codec.startsWith("av01")){if(!iU.test(ww.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(dU.some((Pw=>ww.decoderConfig.codec.startsWith(Pw)))&&!dU.some((Pw=>ww.decoderConfig.codec===Pw)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${dU.join(", ")}.`);if(null!==Pw&&fU(ww.decoderConfig.codec)!==Pw)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${ww.decoderConfig.codec}\' does not fit to the track codec \'${Pw}\'.`)},xU=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],GU=(ww,Pw)=>{if(!ww)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof ww)throw new TypeError("Audio chunk metadata must be an object.");if(!ww.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof ww.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof ww.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!xU.some((Pw=>ww.decoderConfig.codec.startsWith(Pw))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ww.decoderConfig.sampleRate)||ww.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(ww.decoderConfig.numberOfChannels)||ww.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==ww.decoderConfig.description&&!DP(ww.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(ww.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==ww.decoderConfig.codec&&"mp4a.6B"!==ww.decoderConfig.codec&&"mp4a.6b"!==ww.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(ww.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(ww.decoderConfig.codec.startsWith("mp3")||ww.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==ww.decoderConfig.codec&&"mp4a.69"!==ww.decoderConfig.codec&&"mp4a.6B"!==ww.decoderConfig.codec&&"mp4a.6b"!==ww.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(ww.decoderConfig.codec.startsWith("opus")){if("opus"!==ww.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(ww.decoderConfig.description&&ww.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(ww.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==ww.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!ww.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(ww.decoderConfig.codec.startsWith("flac")){if("flac"!==ww.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const Pw=42;if(!ww.decoderConfig.description||ww.decoderConfig.description.byteLength<Pw)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(ww.decoderConfig.codec.startsWith("ac-3")||ww.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==ww.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(ww.decoderConfig.codec.startsWith("ec-3")||ww.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==ww.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(ww.decoderConfig.codec.startsWith("dts")){if(!HU.includes(ww.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${HU.join(", ")}.`)}else if((ww.decoderConfig.codec.startsWith("pcm")||ww.decoderConfig.codec.startsWith("ulaw")||ww.decoderConfig.codec.startsWith("alaw"))&&!nU.includes(ww.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${nU.join(", ")}).`);if(null!==Pw&&fU(ww.decoderConfig.codec)!==Pw)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${ww.decoderConfig.codec}\' does not fit to the track codec \'${Pw}\'.`)},vU=ww=>{if(!ww)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof ww)throw new TypeError("Subtitle metadata must be an object.");if(!ww.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof ww.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof ww.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var CU;!function(ww){ww[ww.FrameCount=1]="FrameCount",ww[ww.FileSize=2]="FileSize",ww[ww.Toc=4]="Toc"}(CU||(CU={}));class yU{constructor(ww,Pw,Uw,Fw,Dw){this.bytes=ww,this.view=Pw,this.offset=Uw,this.start=Fw,this.end=Dw,this.bufferPos=Fw-Uw}static tempFromBytes(ww){return new yU(ww,Xw(ww),0,0,ww.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(ww){this.bufferPos=ww-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(ww){this.bufferPos+=ww}slice(ww){let Pw=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-ww;if(ww<this.start||ww+Pw>this.end)throw new RangeError("Slicing outside of original slice.");return new yU(this.bytes,this.view,this.offset,ww,ww+Pw)}}const RU=(ww,Pw)=>{if(ww.filePos<ww.start||ww.filePos+Pw>ww.end)throw new RangeError(`Tried reading [${ww.filePos}, ${ww.filePos+Pw}), but slice is [${ww.start}, ${ww.end}). This is likely an internal error, please report it alongside the file that caused it.`)},OU=(ww,Pw)=>{RU(ww,Pw);const Uw=ww.bytes.subarray(ww.bufferPos,ww.bufferPos+Pw);return ww.bufferPos+=Pw,Uw};var cU,TU;!function(ww){ww[ww.Unsynchronisation=128]="Unsynchronisation",ww[ww.ExtendedHeader=64]="ExtendedHeader",ww[ww.ExperimentalIndicator=32]="ExperimentalIndicator",ww[ww.Footer=16]="Footer"}(cU||(cU={})),function(ww){ww[ww.ISO_8859_1=0]="ISO_8859_1",ww[ww.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",ww[ww.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",ww[ww.UTF_8=3]="UTF_8"}(TU||(TU={}));class JU{constructor(ww){this.mutex=new uP,this.trackTimestampInfo=new WeakMap,this.output=ww}onTrackClose(ww){}validateTimestamp(ww,Pw,Uw){let Fw=this.trackTimestampInfo.get(ww);if(Fw){if(Uw&&(Fw.maxTimestampBeforeLastKeyPacket=Fw.maxTimestamp),null!==Fw.maxTimestampBeforeLastKeyPacket&&Pw<Fw.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Pw}s, but largest timestamp is ${Fw.maxTimestampBeforeLastKeyPacket}s.`);Fw.maxTimestamp=Math.max(Fw.maxTimestamp,Pw)}else{if(!Uw)throw new Error("First packet must be a key packet.");Fw={maxTimestamp:Pw,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(ww,Fw)}}}const VU=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const rU=ww=>{const Pw=Math.floor(ww/36e5),Uw=Math.floor(ww%36e5/6e4),Fw=Math.floor(ww%6e4/1e3),Dw=ww%1e3;return Pw.toString().padStart(2,"0")+":"+Uw.toString().padStart(2,"0")+":"+Fw.toString().padStart(2,"0")+"."+Dw.toString().padStart(3,"0")};class IU{constructor(ww){this.writer=ww,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(ww){this.helperView.setUint32(0,ww,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(ww){this.helperView.setUint32(0,Math.floor(ww/2**32),!1),this.helperView.setUint32(4,ww,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(ww){for(let Pw=0;Pw<ww.length;Pw++)this.helperView.setUint8(Pw%8,ww.charCodeAt(Pw)),Pw%8===7&&this.writer.write(this.helper);ww.length%8!==0&&this.writer.write(this.helper.subarray(0,ww.length%8))}writeBox(ww){if(this.offsets.set(ww,this.writer.getPos()),ww.contents&&!ww.children)this.writeBoxHeader(ww,ww.size??ww.contents.byteLength+8),this.writer.write(ww.contents);else{const Pw=this.writer.getPos();if(this.writeBoxHeader(ww,0),ww.contents&&this.writer.write(ww.contents),ww.children)for(const Dw of ww.children)Dw&&this.writeBox(Dw);const Uw=this.writer.getPos(),Fw=ww.size??Uw-Pw;this.writer.seek(Pw),this.writeBoxHeader(ww,Fw),this.writer.seek(Uw)}}writeBoxHeader(ww,Pw){this.writeU32(ww.largeSize?1:Pw),this.writeAscii(ww.type),ww.largeSize&&this.writeU64(Pw)}measureBoxHeader(ww){return 8+(ww.largeSize?8:0)}patchBox(ww){const Pw=this.offsets.get(ww);Gw(void 0!==Pw);const Uw=this.writer.getPos();this.writer.seek(Pw),this.writeBox(ww),this.writer.seek(Uw)}measureBox(ww){if(ww.contents&&!ww.children){return this.measureBoxHeader(ww)+ww.contents.byteLength}{let Pw=this.measureBoxHeader(ww);if(ww.contents&&(Pw+=ww.contents.byteLength),ww.children)for(const Uw of ww.children)Uw&&(Pw+=this.measureBox(Uw));return Pw}}}const XU=new Uint8Array(8),NU=new DataView(XU.buffer),bU=ww=>[(ww%256+256)%256],wF=ww=>(NU.setUint16(0,ww,!1),[XU[0],XU[1]]),PF=ww=>(NU.setInt16(0,ww,!1),[XU[0],XU[1]]),UF=ww=>(NU.setUint32(0,ww,!1),[XU[1],XU[2],XU[3]]),FF=ww=>(NU.setUint32(0,ww,!1),[XU[0],XU[1],XU[2],XU[3]]),DF=ww=>(NU.setInt32(0,ww,!1),[XU[0],XU[1],XU[2],XU[3]]),uF=ww=>(NU.setUint32(0,Math.floor(ww/2**32),!1),NU.setUint32(4,ww,!1),[XU[0],XU[1],XU[2],XU[3],XU[4],XU[5],XU[6],XU[7]]),jF=ww=>(NU.setInt32(0,Math.floor(ww/2**32),!1),NU.setUint32(4,ww,!1),[XU[0],XU[1],XU[2],XU[3],XU[4],XU[5],XU[6],XU[7]]),pF=ww=>(NU.setInt16(0,256*ww,!1),[XU[0],XU[1]]),oF=ww=>(NU.setInt32(0,65536*ww,!1),[XU[0],XU[1],XU[2],XU[3]]),LF=ww=>(NU.setInt32(0,2**30*ww,!1),[XU[0],XU[1],XU[2],XU[3]]),KF=(ww,Pw)=>{const Uw=[];let Fw=ww;do{let ww=127&Fw;Fw>>=7,Uw.length>0&&(ww|=128),Uw.push(ww),void 0!==Pw&&Pw--}while(Fw>0||Pw);return Uw.reverse()},tF=function(ww){let Pw=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const Uw=Array(ww.length).fill(null).map(((Pw,Uw)=>ww.charCodeAt(Uw)));return Pw&&Uw.push(0),Uw},eF=ww=>[oF(ww[0]),oF(ww[1]),LF(ww[2]),oF(ww[3]),oF(ww[4]),LF(ww[5]),oF(ww[6]),oF(ww[7]),LF(ww[8])],QF=(ww,Pw,Uw)=>({type:ww,contents:Pw&&new Uint8Array(Pw.flat(10)),children:Uw}),hF=(ww,Pw,Uw,Fw,Dw)=>QF(ww,[bU(Pw),UF(Uw),Fw??[]],Dw),EF=()=>QF("styp",[tF("iso5"),FF(0),tF("iso5"),tF("iso6"),tF("mp41"),tF("cmfc"),tF("dash")]),ZF=(ww,Pw)=>{const Uw=Math.max(0,ww.minWrittenTimestamp);let Fw=Math.max(0,ww.maxWrittenEndTimestamp-Uw);return Number.isFinite(Fw)||(Fw=0),hF("sidx",1,0,[FF(1),FF(JD),uF(rD(Uw,JD)),uF(0),wF(0),wF(1),FF(2147483647&Pw),FF(rD(Fw,JD)),FF(0)])},gF=ww=>({type:"mdat",largeSize:ww}),WF=ww=>QF("moov",void 0,[nF(ww.creationTime,ww.trackDatas),...ww.trackDatas.map((Pw=>sF(Pw,ww.creationTime))),ww.isFragmented?pD(ww.trackDatas):null,aD(ww)]),nF=(ww,Pw)=>{const Uw=Math.max(0,...Pw.map((ww=>Math.max(0,rD(ID(ww),JD)+rD(ww.startTimestampOffset??0,JD))))),Fw=Math.max(0,...Pw.map((ww=>ww.track.id)))+1,Dw=!Jw(ww)||!Jw(Uw),uw=Dw?uF:FF;return hF("mvhd",+Dw,0,[uw(ww),uw(ww),FF(JD),uw(Uw),oF(1),pF(1),Array(10).fill(0),eF(Cw),Array(24).fill(0),FF(Fw)])},sF=(ww,Pw)=>{const Uw=VD(ww),Fw=null!==ww.startTimestampOffset&&0!==ww.startTimestampOffset;return QF("trak",void 0,[aF(ww,Pw),Fw?AF(ww):null,lF(ww,Pw),void 0!==Uw.name?QF("udta",void 0,[QF("name",[...bw.encode(Uw.name)])]):null])},aF=(ww,Pw)=>{const Uw=Math.max(0,rD(ID(ww),JD)+rD(ww.startTimestampOffset??0,JD)),Fw=!Jw(Pw)||!Jw(Uw),Dw=Fw?uF:FF;let uw;if("video"===ww.type&&ww.track.metadata.transformationMatrix)uw=ww.track.metadata.transformationMatrix;else if("video"===ww.type){const{rotation:Pw,flip:Uw}=ww.track.metadata;uw=((ww,Pw,Uw)=>{const[Fw,Dw,,uw,jw]=ww,pw=Math.abs(Fw)*Pw+Math.abs(uw)*Uw,ow=Math.abs(Dw)*Pw+Math.abs(jw)*Uw;return Ow(Ow(Rw(-Pw/2,-Uw/2),ww),Rw(pw/2,ow/2))})(Ow(yw(Pw??0),[Uw?-1:1,0,0,0,1,0,0,0,1]),ww.info.width,ww.info.height)}else uw=Cw;let jw=2;!1!==ww.track.metadata.disposition?.default&&(jw|=1);const pw="video"===ww.type?0:"audio"===ww.type?1:"subtitle"===ww.type?2:pP(ww);return hF("tkhd",+Fw,jw,[Dw(Pw),Dw(Pw),FF(ww.track.id),FF(0),Dw(Uw),Array(8).fill(0),wF(0),wF(pw),pF("audio"===ww.type?1:0),wF(0),eF(uw),oF("video"===ww.type?ww.info.width:0),oF("video"===ww.type?ww.info.height:0)])},AF=ww=>{const Pw=ww.startTimestampOffset;if(Gw(null!==Pw),Pw>0){const Uw=rD(Pw,JD),Fw=rD(ID(ww),JD),Dw=!Jw(Uw)||!Jw(Fw),uw=Dw?uF:FF,jw=Dw?jF:DF;return QF("edts",void 0,[hF("elst",Dw?1:0,0,[FF(2),uw(Uw),jw(-1),oF(1),uw(Fw),jw(0),oF(1)])])}{const Fw=rD(-Pw,ww.timescale),Dw=Math.max(0,rD(ID(ww),JD)+rD(Pw,JD)),uw=!((Uw=Fw)>=-(2**31)&&Uw<2**31)||!Jw(Dw),jw=uw?uF:FF,pw=uw?jF:DF;return QF("edts",void 0,[hF("elst",uw?1:0,0,[FF(1),jw(Dw),pw(Fw),oF(1)])])}var Uw},lF=(ww,Pw)=>QF("mdia",void 0,[dF(ww,Pw),MF(!0,HF[ww.type],qF[ww.type]),mF(ww)]),dF=(ww,Pw)=>{const Uw=rD(ID(ww),ww.timescale),Fw=!Jw(Pw)||!Jw(Uw),Dw=Fw?uF:FF;return hF("mdhd",+Fw,0,[Dw(Pw),Dw(Pw),FF(ww.timescale),Dw(Uw),wF(kD(ww.track.metadata.languageCode??LP)),wF(0)])},HF={video:"vide",audio:"soun",subtitle:"text"},qF={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},MF=function(ww,Pw,Uw){let Fw=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return hF("hdlr",0,0,[ww?tF("mhlr"):FF(0),tF(Pw),tF(Fw),FF(0),FF(0),tF(Uw,!0)])},mF=ww=>QF("minf",void 0,[fF[ww.type](),BF(),SF(ww)]),fF={video:()=>hF("vmhd",0,1,[wF(0),wF(0),wF(0),wF(0)]),audio:()=>hF("smhd",0,0,[wF(0),wF(0)]),subtitle:()=>hF("nmhd",0,0)},BF=()=>QF("dinf",void 0,[zF()]),zF=()=>hF("dref",0,0,[FF(1)],[YF()]),YF=()=>hF("url ",0,1),SF=ww=>{const Pw=ww.compositionTimeOffsetTable.length>1||ww.compositionTimeOffsetTable.some((ww=>0!==ww.sampleCompositionTimeOffset));return QF("stbl",void 0,[iF(ww),wD(ww),Pw?uD(ww):null,Pw?jD(ww):null,UD(ww),FD(ww),DD(ww),PD(ww)])},iF=ww=>{let Pw;if("video"===ww.type)Pw=kF(fD(ww.track.source._codec,ww.info.decoderConfig.codec),ww);else if("audio"===ww.type){const Uw=zD(ww.track.source._codec,ww.info.decoderConfig.codec,ww.muxer.isQuickTime);Gw(Uw),Pw=yF(Uw,ww)}else"subtitle"===ww.type&&(Pw=bF(SD[ww.track.source._codec],ww));return Gw(Pw),hF("stsd",0,0,[FF(1)],[Pw])},kF=(ww,Pw)=>QF(ww,[Array(6).fill(0),wF(1),wF(0),wF(0),Array(12).fill(0),wF(Pw.info.width),wF(Pw.info.height),FF(4718592),FF(4718592),FF(0),wF(1),bU(18),tF(iP),Array(13).fill(0),wF(Pw.info.hasAlphaChannel?32:24),PF(65535)],[BD[Pw.track.source._codec]?.(Pw)??null,GF(Pw),FP(Pw.info.decoderConfig.colorSpace)?null:vF(Pw),xF(Pw)]),xF=ww=>0===ww.avgBitrate&&0===ww.maxBitrate?null:QF("btrt",[FF(0),FF(ww.maxBitrate),FF(ww.avgBitrate)]),GF=ww=>ww.info.pixelAspectRatio.num===ww.info.pixelAspectRatio.den?null:QF("pasp",[FF(ww.info.pixelAspectRatio.num),FF(ww.info.pixelAspectRatio.den)]),vF=ww=>{const Pw=ww.info.decoderConfig.colorSpace;return QF("colr",[tF(ww.muxer.isQuickTime?"nclc":"nclx"),wF(null!=Pw?.primaries?wP[Pw.primaries]:2),wF(null!=Pw?.transfer?PP[Pw.transfer]:2),wF(null!=Pw?.matrix?UP[Pw.matrix]:2),ww.muxer.isQuickTime?[]:bU((Pw?.fullRange?1:0)<<7)])},CF=ww=>{if(!ww.info.decoderConfig)return null;const Pw=ww.info.decoderConfig,Uw=Pw.codec.split("."),Fw=Number(Uw[1]),Dw=Number(Uw[2]),uw=(Number(Uw[3])<<4)+((Uw[4]?Number(Uw[4]):1)<<1)+(Uw[8]?Number(Uw[8]):Number(Pw.colorSpace?.fullRange??0)),jw=Uw[5]?Number(Uw[5]):Pw.colorSpace?.primaries?wP[Pw.colorSpace.primaries]:1,pw=Uw[6]?Number(Uw[6]):Pw.colorSpace?.transfer?PP[Pw.colorSpace.transfer]:1,ow=Uw[7]?Number(Uw[7]):Pw.colorSpace?.matrix?UP[Pw.colorSpace.matrix]:1;return hF("vpcC",1,0,[bU(Fw),bU(Dw),bU(uw),bU(jw),bU(pw),bU(ow),wF(0)])},yF=(ww,Pw)=>{let Uw,Fw=0,Dw=16;const uw=nU.includes(Pw.track.source._codec);if(uw){const ww=Pw.track.source._codec,{sampleSize:Uw}=mU(ww);Dw=8*Uw,Dw>16&&(Fw=1)}if(Pw.muxer.isQuickTime&&(Fw=1),0===Fw)Uw=[Array(6).fill(0),wF(1),wF(Fw),wF(0),FF(0),wF(Pw.info.numberOfChannels),wF(Dw),wF(0),wF(0),wF(Pw.info.sampleRate<65536?Pw.info.sampleRate:0),wF(0)];else{const ww=uw?0:-2;Uw=[Array(6).fill(0),wF(1),wF(Fw),wF(0),FF(0),wF(Pw.info.numberOfChannels),wF(Math.min(Dw,16)),PF(ww),wF(0),wF(Pw.info.sampleRate<65536?Pw.info.sampleRate:0),wF(0),uw?[FF(1),FF(Dw/8),FF(Pw.info.numberOfChannels*Dw/8)]:[FF(0),FF(0),FF(0)],FF(2)]}return QF(ww,Uw,[YD(Pw.track.source._codec,Pw.muxer.isQuickTime)?.(Pw)??null,xF(Pw)])},RF=ww=>{let Pw;switch(ww.track.source._codec){case"aac":Pw=64;break;case"mp3":Pw=107;break;case"vorbis":Pw=221;break;default:throw new Error(`Unhandled audio codec: ${ww.track.source._codec}`)}let Uw=[...bU(Pw),...bU(21),...UF(0),...FF(ww.maxBitrate),...FF(ww.avgBitrate)];if(ww.info.decoderConfig.description){const Pw=Iw(ww.info.decoderConfig.description);Uw=[...Uw,...bU(5),...KF(Pw.byteLength),...Pw]}return Uw=[...wF(1),...bU(0),...bU(4),...KF(Uw.length),...Uw,...bU(6),...bU(1),...bU(2)],Uw=[...bU(3),...KF(Uw.length),...Uw],hF("esds",0,0,Uw)},OF=ww=>QF("wave",void 0,[cF(ww),TF(ww),QF("\\0\\0\\0\\0")]),cF=ww=>QF("frma",[tF(zD(ww.track.source._codec,ww.info.decoderConfig.codec,ww.muxer.isQuickTime))]),TF=ww=>{const{littleEndian:Pw}=mU(ww.track.source._codec);return QF("enda",[wF(+Pw)])},JF=ww=>{let Pw=ww.info.numberOfChannels,Uw=3840,Fw=ww.info.sampleRate,Dw=0,uw=0,jw=new Uint8Array(0);const pw=ww.info.decoderConfig?.description;if(pw){Gw(pw.byteLength>=18);const ww=Iw(pw),ow=FU(ww);Pw=ow.outputChannelCount,Uw=ow.preSkip,Fw=ow.inputSampleRate,Dw=ow.outputGain,uw=ow.channelMappingFamily,ow.channelMappingTable&&(jw=ow.channelMappingTable)}return QF("dOps",[bU(0),bU(Pw),wF(Uw),FF(Fw),PF(Dw),bU(uw),...jw])},VF=ww=>{const Pw=ww.info.decoderConfig?.description;Gw(Pw);const Uw=Iw(Pw);return hF("dfLa",0,0,[...Uw.subarray(4)])},rF=ww=>{const{littleEndian:Pw,sampleSize:Uw}=mU(ww.track.source._codec);return hF("pcmC",0,0,[bU(+Pw),bU(8*Uw)])},IF=ww=>{Gw(ww.info.primingPacket);const Pw=(ww=>{if(ww.length<7)return null;if(11!==ww[0]||119!==ww[1])return null;const Pw=new lP(ww);Pw.skipBits(16),Pw.skipBits(16);const Uw=Pw.readBits(2);if(3===Uw)return null;const Fw=Pw.readBits(6),Dw=Pw.readBits(5);if(Dw>8)return null;const uw=Pw.readBits(3),jw=Pw.readBits(3);return 0!==(1&jw)&&1!==jw&&Pw.skipBits(2),0!==(4&jw)&&Pw.skipBits(2),2===jw&&Pw.skipBits(2),{fscod:Uw,bsid:Dw,bsmod:uw,acmod:jw,lfeon:Pw.readBits(1),bitRateCode:Math.floor(Fw/2)}})(ww.info.primingPacket.data);if(!Pw)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const Uw=new Uint8Array(3),Fw=new lP(Uw);return Fw.writeBits(2,Pw.fscod),Fw.writeBits(5,Pw.bsid),Fw.writeBits(3,Pw.bsmod),Fw.writeBits(3,Pw.acmod),Fw.writeBits(1,Pw.lfeon),Fw.writeBits(5,Pw.bitRateCode),Fw.writeBits(5,0),QF("dac3",[...Uw])},XF=ww=>{Gw(ww.info.primingPacket);const Pw=(ww=>{if(ww.length<6)return null;if(11!==ww[0]||119!==ww[1])return null;const Pw=new lP(ww);Pw.skipBits(16);const Uw=Pw.readBits(2);if(Pw.skipBits(3),0!==Uw&&2!==Uw)return null;const Fw=Pw.readBits(11),Dw=Pw.readBits(2);let uw,jw=0;3===Dw?(jw=Pw.readBits(2),uw=3):uw=Pw.readBits(2);const pw=Pw.readBits(3),ow=Pw.readBits(1),Lw=Pw.readBits(5);if(Lw<11||Lw>16)return null;const Kw=uU[uw];let tw;return tw=Dw<3?YP[Dw]/1e3:SP[jw]/1e3,{dataRate:Math.round((Fw+1)*tw/(16*Kw)),substreams:[{fscod:Dw,fscod2:jw,bsid:Lw,bsmod:0,acmod:pw,lfeon:ow,numDepSub:0,chanLoc:0}]}})(ww.info.primingPacket.data);if(!Pw)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let Uw=16;for(const jw of Pw.substreams)Uw+=23,jw.numDepSub>0?Uw+=9:Uw+=1;const Fw=Math.ceil(Uw/8),Dw=new Uint8Array(Fw),uw=new lP(Dw);uw.writeBits(13,Pw.dataRate),uw.writeBits(3,Pw.substreams.length-1);for(const jw of Pw.substreams)uw.writeBits(2,jw.fscod),uw.writeBits(5,jw.bsid),uw.writeBits(1,0),uw.writeBits(1,0),uw.writeBits(3,jw.bsmod),uw.writeBits(3,jw.acmod),uw.writeBits(1,jw.lfeon),uw.writeBits(3,0),uw.writeBits(4,jw.numDepSub),jw.numDepSub>0?uw.writeBits(9,jw.chanLoc):uw.writeBits(1,0);return QF("dec3",[...Dw])},NF=ww=>{Gw(ww.info.primingPacket);const Pw=hU(ww.info.primingPacket.data);if(!Pw)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return QF("ddts",[...gU(Pw)])},bF=(ww,Pw)=>QF(ww,[Array(6).fill(0),wF(1)],[iD[Pw.track.source._codec](Pw),xF(Pw)]),wD=ww=>hF("stts",0,0,[FF(ww.timeToSampleTable.length),ww.timeToSampleTable.map((ww=>[FF(ww.sampleCount),FF(ww.sampleDelta)]))]),PD=ww=>{if(ww.samples.every((ww=>"key"===ww.type)))return null;const Pw=[...ww.samples.entries()].filter((ww=>{let[,Pw]=ww;return"key"===Pw.type}));return hF("stss",0,0,[FF(Pw.length),Pw.map((ww=>{let[Pw]=ww;return FF(Pw+1)}))])},UD=ww=>hF("stsc",0,0,[FF(ww.compactlyCodedChunkTable.length),ww.compactlyCodedChunkTable.map((ww=>[FF(ww.firstChunk),FF(ww.samplesPerChunk),FF(1)]))]),FD=ww=>{if("audio"===ww.type&&ww.info.requiresPcmTransformation){const{sampleSize:Pw}=mU(ww.track.source._codec);return hF("stsz",0,0,[FF(Pw*ww.info.numberOfChannels),FF(ww.samples.reduce(((Pw,Uw)=>Pw+rD(Uw.duration,ww.timescale)),0))])}return hF("stsz",0,0,[FF(0),FF(ww.samples.length),ww.samples.map((ww=>FF(ww.size)))])},DD=ww=>ww.finalizedChunks.length>0&&Tw(ww.finalizedChunks).offset>=2**32?hF("co64",0,0,[FF(ww.finalizedChunks.length),ww.finalizedChunks.map((ww=>uF(ww.offset)))]):hF("stco",0,0,[FF(ww.finalizedChunks.length),ww.finalizedChunks.map((ww=>FF(ww.offset)))]),uD=ww=>hF("ctts",1,0,[FF(ww.compositionTimeOffsetTable.length),ww.compositionTimeOffsetTable.map((ww=>[FF(ww.sampleCount),DF(ww.sampleCompositionTimeOffset)]))]),jD=ww=>{let Pw=1/0,Uw=-1/0,Fw=1/0,Dw=-1/0;Gw(ww.compositionTimeOffsetTable.length>0),Gw(ww.samples.length>0);for(let jw=0;jw<ww.compositionTimeOffsetTable.length;jw++){const Fw=ww.compositionTimeOffsetTable[jw];Pw=Math.min(Pw,Fw.sampleCompositionTimeOffset),Uw=Math.max(Uw,Fw.sampleCompositionTimeOffset)}for(let jw=0;jw<ww.samples.length;jw++){const Pw=ww.samples[jw];Fw=Math.min(Fw,rD(Pw.timestamp,ww.timescale)),Dw=Math.max(Dw,rD(Pw.timestamp+Pw.duration,ww.timescale))}const uw=Math.max(-Pw,0);return Dw>=2**31?null:hF("cslg",0,0,[DF(uw),DF(Pw),DF(Uw),DF(Fw),DF(Dw)])},pD=ww=>QF("mvex",void 0,ww.map(oD)),oD=ww=>hF("trex",0,0,[FF(ww.track.id),FF(1),FF(0),FF(0),FF(0)]),LD=(ww,Pw)=>QF("moof",void 0,[KD(ww),...Pw.map(eD)]),KD=ww=>hF("mfhd",0,0,[FF(ww)]),tD=ww=>{let Pw=0,Uw=0;const Fw="delta"===ww.type;return Uw|=+Fw,Pw|=Fw?1:2,Pw<<24|Uw<<16},eD=ww=>QF("traf",void 0,[QD(ww),hD(ww),ED(ww)]),QD=ww=>{Gw(ww.currentChunk);let Pw=0;Pw|=8,Pw|=16,Pw|=32,Pw|=131072;const Uw=ww.currentChunk.samples[1]??ww.currentChunk.samples[0],Fw={duration:Uw.timescaleUnitsToNextSample,size:Uw.size,flags:tD(Uw)};return hF("tfhd",0,131128,[FF(ww.track.id),FF(Fw.duration),FF(Fw.size),FF(Fw.flags)])},hD=ww=>(Gw(ww.currentChunk),hF("tfdt",1,0,[uF(rD(ww.currentChunk.startTimestamp,ww.timescale))])),ED=ww=>{Gw(ww.currentChunk);const Pw=ww.currentChunk.samples.map((ww=>ww.timescaleUnitsToNextSample)),Uw=ww.currentChunk.samples.map((ww=>ww.size)),Fw=ww.currentChunk.samples.map(tD),Dw=ww.currentChunk.samples.map((Pw=>rD(Pw.timestamp-Pw.decodeTimestamp,ww.timescale))),uw=new Set(Pw),jw=new Set(Uw),pw=new Set(Fw),ow=new Set(Dw),Lw=2===pw.size&&Fw[0]!==Fw[1],Kw=uw.size>1,tw=jw.size>1,ew=!Lw&&pw.size>1,Qw=ow.size>1||[...ow].some((ww=>0!==ww));let hw=0;return hw|=1,hw|=4*+Lw,hw|=256*+Kw,hw|=512*+tw,hw|=1024*+ew,hw|=2048*+Qw,hF("trun",1,hw,[FF(ww.currentChunk.samples.length),FF(ww.currentChunk.offset-ww.currentChunk.moofOffset||0),Lw?FF(Fw[0]):[],ww.currentChunk.samples.map(((ww,uw)=>[Kw?FF(Pw[uw]):[],tw?FF(Uw[uw]):[],ew?FF(Fw[uw]):[],Qw?DF(Dw[uw]):[]]))])},ZD=ww=>hF("tfra",1,0,[FF(ww.track.id),FF(63),FF(ww.finalizedChunks.length),ww.finalizedChunks.map((Pw=>[uF(rD(Pw.samples[0].timestamp,ww.timescale)),uF(Pw.moofOffset),FF(Pw.trafIndex+1),FF(1),FF(1)]))]),gD=()=>hF("mfro",0,0,[FF(0)]),WD=()=>QF("vtte"),nD=(ww,Pw,Uw,Fw,Dw)=>QF("vttc",void 0,[null!==Dw?QF("vsid",[DF(Dw)]):null,null!==Uw?QF("iden",[...bw.encode(Uw)]):null,null!==Pw?QF("ctim",[...bw.encode(rU(Pw))]):null,null!==Fw?QF("sttg",[...bw.encode(Fw)]):null,QF("payl",[...bw.encode(ww)])]),sD=ww=>QF("vtta",[...bw.encode(ww)]),aD=ww=>{const Pw=[],Uw=ww.format._options.metadataFormat??"auto",Fw=ww.output._metadataTags;if("mdir"===Uw||"auto"===Uw&&!ww.isQuickTime){const ww=qD(Fw);ww&&Pw.push(ww)}else if("mdta"===Uw){const ww=MD(Fw);ww&&Pw.push(ww)}else("udta"===Uw||"auto"===Uw&&ww.isQuickTime)&&AD(Pw,ww.output._metadataTags);return 0===Pw.length?null:QF("udta",void 0,Pw)},AD=(ww,Pw)=>{for(const{key:Uw,value:Fw}of EP(Pw))switch(Uw){case"title":ww.push(lD("\\xa9nam",Fw));break;case"description":ww.push(lD("\\xa9des",Fw));break;case"artist":ww.push(lD("\\xa9ART",Fw));break;case"album":ww.push(lD("\\xa9alb",Fw));break;case"albumArtist":ww.push(lD("albr",Fw));break;case"genre":ww.push(lD("\\xa9gen",Fw));break;case"date":ww.push(lD("\\xa9day",Fw.toISOString().slice(0,10)));break;case"comment":ww.push(lD("\\xa9cmt",Fw));break;case"lyrics":ww.push(lD("\\xa9lyr",Fw));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:pP(Uw)}if(Pw.raw)for(const Uw in Pw.raw){const Fw=Pw.raw[Uw];null==Fw||4!==Uw.length||ww.some((ww=>ww.type===Uw))||("string"===typeof Fw?ww.push(lD(Uw,Fw)):Fw instanceof Uint8Array&&ww.push(QF(Uw,Array.from(Fw))))}},lD=(ww,Pw)=>{const Uw=bw.encode(Pw);return QF(ww,[wF(Uw.length),wF(kD("und")),Array.from(Uw)])},dD={"image/jpeg":13,"image/png":14,"image/bmp":27},HD=(ww,Pw)=>{const Uw=[];for(const{key:Fw,value:Dw}of EP(ww))switch(Fw){case"title":Uw.push({key:Pw?"title":"\\xa9nam",value:mD(Dw)});break;case"description":Uw.push({key:Pw?"description":"\\xa9des",value:mD(Dw)});break;case"artist":Uw.push({key:Pw?"artist":"\\xa9ART",value:mD(Dw)});break;case"album":Uw.push({key:Pw?"album":"\\xa9alb",value:mD(Dw)});break;case"albumArtist":Uw.push({key:Pw?"album_artist":"aART",value:mD(Dw)});break;case"comment":Uw.push({key:Pw?"comment":"\\xa9cmt",value:mD(Dw)});break;case"genre":Uw.push({key:Pw?"genre":"\\xa9gen",value:mD(Dw)});break;case"beatsPerMinute":Pw||Uw.push({key:"tmpo",value:QF("data",[FF(21),FF(0),wF(Dw)])});break;case"lyrics":Uw.push({key:Pw?"lyrics":"\\xa9lyr",value:mD(Dw)});break;case"date":Uw.push({key:Pw?"date":"\\xa9day",value:mD(Dw.toISOString().slice(0,10))});break;case"images":for(const ww of Dw)"coverFront"===ww.kind&&Uw.push({key:"covr",value:QF("data",[FF(dD[ww.mimeType]??0),FF(0),Array.from(ww.data)])});break;case"trackNumber":if(Pw){const Pw=void 0!==ww.tracksTotal?`${Dw}/${ww.tracksTotal}`:Dw.toString();Uw.push({key:"track",value:mD(Pw)})}else Uw.push({key:"trkn",value:QF("data",[FF(0),FF(0),wF(0),wF(Dw),wF(ww.tracksTotal??0),wF(0)])});break;case"discNumber":Pw||Uw.push({key:"disc",value:QF("data",[FF(0),FF(0),wF(0),wF(Dw),wF(ww.discsTotal??0),wF(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:pP(Fw)}if(ww.raw)for(const Fw in ww.raw){const Dw=ww.raw[Fw];null==Dw||!Pw&&4!==Fw.length||Uw.some((ww=>ww.key===Fw))||("string"===typeof Dw?Uw.push({key:Fw,value:mD(Dw)}):Dw instanceof Uint8Array?Uw.push({key:Fw,value:QF("data",[FF(0),FF(0),Array.from(Dw)])}):Dw instanceof aP&&Uw.push({key:Fw,value:QF("data",[FF(dD[Dw.mimeType]??0),FF(0),Array.from(Dw.data)])}))}return Uw},qD=ww=>{const Pw=HD(ww,!1);return 0===Pw.length?null:hF("meta",0,0,void 0,[MF(!1,"mdir","","appl"),QF("ilst",void 0,Pw.map((ww=>QF(ww.key,void 0,[ww.value]))))])},MD=ww=>{const Pw=HD(ww,!0);return 0===Pw.length?null:QF("meta",void 0,[MF(!1,"mdta",""),hF("keys",0,0,[FF(Pw.length)],Pw.map((ww=>QF("mdta",[...bw.encode(ww.key)])))),QF("ilst",void 0,Pw.map(((ww,Pw)=>{const Uw=String.fromCharCode(...FF(Pw+1));return QF(Uw,void 0,[ww.value])})))])},mD=ww=>QF("data",[FF(1),FF(0),...bw.encode(ww)]),fD=(ww,Pw)=>{switch(ww){case"avc":return Pw.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return Pw}},BD={avc:ww=>ww.info.decoderConfig&&QF("avcC",[...Iw(ww.info.decoderConfig.description)]),hevc:ww=>ww.info.decoderConfig&&QF("hvcC",[...Iw(ww.info.decoderConfig.description)]),vp8:CF,vp9:CF,av1:ww=>QF("av1C",qU(ww.info.decoderConfig.codec)),prores:null},zD=(ww,Pw,Uw)=>{switch(ww){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return Pw}if(Uw)switch(ww){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(ww){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},YD=(ww,Pw)=>{switch(ww){case"aac":case"mp3":case"vorbis":return RF;case"opus":return JF;case"flac":return VF;case"ac3":return IF;case"eac3":return XF;case"dts":return NF}if(Pw)switch(ww){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return OF}else switch(ww){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return rF}return null},SD={webvtt:"wvtt"},iD={webvtt:ww=>QF("vttC",[...bw.encode(ww.info.config.description)])},kD=ww=>{Gw(3===ww.length);let Pw=0;for(let Uw=0;Uw<3;Uw++)Pw<<=5,Pw+=ww.charCodeAt(Uw)-96;return Pw};class xD{constructor(ww,Pw){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,ww._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=ww,ww._setMonotonicity(Pw),ww._writerAcquired=!0}start(){Gw(!this.started),this.target._start(),this.started=!0}write(ww){Gw(this.started&&!this.finalized),this.maybeTrackWrites(ww),this.target._write(ww,this.pos),this.pos+=ww.byteLength}seek(ww){this.pos=ww}getPos(){return this.pos}async flush(){return Gw(this.started&&!this.finalized),this.target._flush()}async finalize(){Gw(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(ww){if(!this.trackedWrites)return;let Pw=this.getPos();if(Pw<this.trackedStart){if(Pw+ww.byteLength<=this.trackedStart)return;ww=ww.subarray(this.trackedStart-Pw),Pw=0}const Uw=Pw+ww.byteLength-this.trackedStart;let Fw=this.trackedWrites.byteLength;for(;Fw<Uw;)Fw*=2;if(Fw!==this.trackedWrites.byteLength){const ww=new Uint8Array(Fw);ww.set(this.trackedWrites,0),this.trackedWrites=ww}this.trackedWrites.set(ww,Pw-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,Pw+ww.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const ww={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,ww}}Uw(3);class GD extends nP{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(ww){!1!==this._monotonicity&&(this._monotonicity=ww)}_dispatchWrite(ww,Pw){this.onwrite?.(ww,Pw),this._emit("write",{start:ww,end:Pw})}slice(ww){if(!Number.isInteger(ww)||ww<0)throw new TypeError("offset must be a non-negative integer.");return new OD(this,ww)}}const vD=65536,CD=2**32;class yD extends GD{constructor(){let ww=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!ww||"object"!==typeof ww)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==ww.onFinalize&&"function"!==typeof ww.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=ww,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(vD,{maxByteLength:CD})}catch{this._buffer=new ArrayBuffer(vD),this._supportsResize=!1}else this._buffer=new ArrayBuffer(vD);this._bytes=new Uint8Array(this._buffer)}_ensureSize(ww){let Pw=this._buffer.byteLength;for(;Pw<ww;)Pw*=2;if(Pw!==this._buffer.byteLength){if(Pw>CD)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(Pw);else{const ww=new ArrayBuffer(Pw),Uw=new Uint8Array(ww);Uw.set(this._bytes,0),this._buffer=ww,this._bytes=Uw}}}_start(){}_write(ww,Pw){this._ensureSize(Pw+ww.byteLength),this._bytes.set(ww,Pw),this._maxPos=Math.max(this._maxPos,Pw+ww.byteLength),this._dispatchWrite(Pw,Pw+ww.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(ww,Pw){return this._bytes.slice(ww,Pw)}}class RD extends GD{_start(){}_write(ww,Pw){this._dispatchWrite(Pw,Pw+ww.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class OD extends GD{constructor(ww,Pw){super(),this._baseTarget=ww,this._offset=Pw}_start(){}_write(ww,Pw){this._baseTarget._write(ww,this._offset+Pw),this._dispatchWrite(Pw,Pw+ww.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(ww){super._setMonotonicity(ww),this._baseTarget._setMonotonicity(ww)}}class cD{constructor(ww,Pw){if(this.rootPath=ww,this.getTarget=Pw,"string"!==typeof ww)throw new TypeError("rootPath must be a string.");if("function"!==typeof Pw)throw new TypeError("getTarget must be a function.")}}const TD=ww=>{const Pw=ww.filePos,Uw=OU(ww,9),Fw=new lP(Uw);if(4095!==Fw.readBits(12))return null;Fw.skipBits(1);if(0!==Fw.readBits(2))return null;const Dw=Fw.readBits(1),uw=Fw.readBits(2)+1,jw=Fw.readBits(4);if(15===jw)return null;Fw.skipBits(1);const pw=Fw.readBits(3);if(0===pw)throw new Error("ADTS frames with channel configuration 0 are not supported.");Fw.skipBits(1),Fw.skipBits(1),Fw.skipBits(1),Fw.skipBits(1);const ow=Fw.readBits(13);Fw.skipBits(11);const Lw=Fw.readBits(2)+1;if(1!==Lw)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Kw=null;return 1===Dw?ww.filePos-=2:Kw=Fw.readBits(16),{objectType:uw,samplingFrequencyIndex:jw,channelConfiguration:pw,frameLength:ow,numberOfAacFrames:Lw,crcCheck:Kw,startPos:Pw}},JD=57600,VD=ww=>{const Pw={},Uw=ww.track;return void 0!==Uw.metadata.name&&(Pw.name=Uw.metadata.name),Pw},rD=function(ww,Pw){const Uw=ww*Pw;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(Uw):Uw},ID=ww=>{if(0===ww.samples.length)return 0;let Pw=1/0,Uw=-1/0;for(let Fw=0;Fw<ww.samples.length;Fw++){const Dw=ww.samples[Fw];Dw.timestamp<Pw&&(Pw=Dw.timestamp),Dw.timestamp+Dw.duration>Uw&&(Uw=Dw.timestamp+Dw.duration)}return Pw===1/0?0:Uw-Pw};class XD extends JU{constructor(ww,Pw){super(ww),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new yD,this.auxWriter=new xD(this.auxTarget,!1),this.auxBoxWriter=new IU(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=jP(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=Pw,this.formatOptions={...Pw._options},this.isQuickTime=Pw instanceof su,this.isCmaf=Pw instanceof nu,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(Pw instanceof nu?1/0:1),this.auxWriter.start()}async start(){const ww=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((ww=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:ww instanceof yD)),this.boxWriter=new IU(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof yD&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const ww=await this.output._getInitTarget(),Pw=new xD(ww,!0);Pw.start(),this.initWriter=Pw,this.initBoxWriter=new IU(Pw)}const Pw=this.output.tracks.some((ww=>ww.isVideoTrack()&&"avc"===ww.source._codec));{const ww=this.initBoxWriter??this.boxWriter;if(Gw(ww),this.formatOptions.onFtyp&&ww.writer.startTrackingWrites(),ww.writeBox((ww=>{const Pw=512;return ww.isQuickTime?QF("ftyp",[tF("qt  "),FF(Pw),tF("qt  ")]):ww.fragmented?ww.cmaf?QF("ftyp",[tF("iso5"),FF(Pw),tF("iso5"),tF("iso6"),tF("mp41"),tF("cmfc"),tF("dash")]):QF("ftyp",[tF("iso5"),FF(Pw),tF("iso5"),tF("iso6"),tF("mp41")]):QF("ftyp",[tF("isom"),FF(Pw),tF("isom"),ww.holdsAvc?tF("avc1"):[],tF("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:Pw,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:Pw,start:Uw}=ww.writer.stopTrackingWrites();this.formatOptions.onFtyp(Pw,Uw)}this.ftypSize=ww.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const Uw of this.output.tracks)if(void 0===Uw.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(Gw(this.writer),Gw(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=gF(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const Uw of this.output.tracks)Uw.isVideoTrack()&&Uw.metadata.decoderConfig?this.getVideoTrackData(Uw,Uw.metadata.primingPacket??null,{decoderConfig:Uw.metadata.decoderConfig}):Uw.isAudioTrack()&&Uw.metadata.decoderConfig&&this.getAudioTrackData(Uw,Uw.metadata.primingPacket??null,{decoderConfig:Uw.metadata.decoderConfig});ww()}allTracksAreKnown(){for(const ww of this.output.tracks)if(!ww.source._closed&&!this.trackDatas.some((Pw=>Pw.track===ww)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const ww=this.trackDatas.map((ww=>{if("video"===ww.type)return ww.info.decoderConfig.codec;if("audio"===ww.type)return ww.info.decoderConfig.codec;return{webvtt:"wvtt"}[ww.track.source._codec]}));return(ww=>{let Pw=(ww.hasVideo?"video/":ww.hasAudio?"audio/":"application/")+(ww.isQuickTime?"quicktime":"mp4");ww.codecStrings.length>0&&(Pw+=`; codecs="${[...new Set(ww.codecStrings)].join(", ")}"`);return Pw})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((ww=>"video"===ww.type)),hasAudio:this.trackDatas.some((ww=>"audio"===ww.type)),codecStrings:ww})}getVideoTrackData(ww,Pw,Uw){const Fw=this.trackDatas.find((Pw=>Pw.track===ww));if(Fw)return Fw;kU(Uw,ww.source._codec),Gw(Uw),Gw(Uw.decoderConfig);const Dw={...Uw.decoderConfig};Gw(void 0!==Dw.codedWidth),Gw(void 0!==Dw.codedHeight);let uw=!1;if("avc"!==ww.source._codec||Dw.description){if("hevc"===ww.source._codec&&!Dw.description){if(!Pw)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const ww=VP(Pw.data);if(!ww)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");Dw.description=(ww=>{const Pw=[];Pw.push(ww.configurationVersion),Pw.push((3&ww.generalProfileSpace)<<6|(1&ww.generalTierFlag)<<5|31&ww.generalProfileIdc),Pw.push(ww.generalProfileCompatibilityFlags>>>24&255),Pw.push(ww.generalProfileCompatibilityFlags>>>16&255),Pw.push(ww.generalProfileCompatibilityFlags>>>8&255),Pw.push(255&ww.generalProfileCompatibilityFlags),Pw.push(...ww.generalConstraintIndicatorFlags),Pw.push(255&ww.generalLevelIdc),Pw.push(240|ww.minSpatialSegmentationIdc>>8&15),Pw.push(255&ww.minSpatialSegmentationIdc),Pw.push(252|3&ww.parallelismType),Pw.push(252|3&ww.chromaFormatIdc),Pw.push(248|7&ww.bitDepthLumaMinus8),Pw.push(248|7&ww.bitDepthChromaMinus8),Pw.push(ww.avgFrameRate>>8&255),Pw.push(255&ww.avgFrameRate),Pw.push((3&ww.constantFrameRate)<<6|(7&ww.numTemporalLayers)<<3|(1&ww.temporalIdNested)<<2|3&ww.lengthSizeMinusOne),Pw.push(255&ww.arrays.length);for(const Uw of ww.arrays){Pw.push((1&Uw.arrayCompleteness)<<7|63&Uw.nalUnitType),Pw.push(Uw.nalUnits.length>>8&255),Pw.push(255&Uw.nalUnits.length);for(const ww of Uw.nalUnits){Pw.push(ww.length>>8&255),Pw.push(255&ww.length);for(let Uw=0;Uw<ww.length;Uw++)Pw.push(ww[Uw])}}return new Uint8Array(Pw)})(ww),uw=!0}}else{if(!Pw)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const ww=RP(Pw.data);if(!ww)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");Dw.description=(ww=>{const Pw=[];Pw.push(ww.configurationVersion),Pw.push(ww.avcProfileIndication),Pw.push(ww.profileCompatibility),Pw.push(ww.avcLevelIndication),Pw.push(252|3&ww.lengthSizeMinusOne),Pw.push(224|31&ww.sequenceParameterSets.length);for(const Uw of ww.sequenceParameterSets){const ww=Uw.byteLength;Pw.push(ww>>8),Pw.push(255&ww);for(let Fw=0;Fw<ww;Fw++)Pw.push(Uw[Fw])}Pw.push(ww.pictureParameterSets.length);for(const Uw of ww.pictureParameterSets){const ww=Uw.byteLength;Pw.push(ww>>8),Pw.push(255&ww);for(let Fw=0;Fw<ww;Fw++)Pw.push(Uw[Fw])}if((100===ww.avcProfileIndication||110===ww.avcProfileIndication||122===ww.avcProfileIndication||144===ww.avcProfileIndication)&&null!==ww.chromaFormat){Gw(null!==ww.bitDepthLumaMinus8),Gw(null!==ww.bitDepthChromaMinus8),Gw(null!==ww.sequenceParameterSetExt),Pw.push(252|3&ww.chromaFormat),Pw.push(248|7&ww.bitDepthLumaMinus8),Pw.push(248|7&ww.bitDepthChromaMinus8),Pw.push(ww.sequenceParameterSetExt.length);for(const Uw of ww.sequenceParameterSetExt){const ww=Uw.byteLength;Pw.push(ww>>8),Pw.push(255&ww);for(let Fw=0;Fw<ww;Fw++)Pw.push(Uw[Fw])}}return new Uint8Array(Pw)})(ww),uw=!0}const jw=((ww,Pw)=>{const Uw=ww<0?-1:1;let Fw=0,Dw=1,uw=1,jw=0,pw=ww=Math.abs(ww);for(;;){const ww=Math.floor(pw),ow=ww*uw+Fw,Lw=ww*jw+Dw;if(Lw>Pw)return{num:Uw*uw,den:jw};if(Fw=uw,Dw=jw,uw=ow,jw=Lw,pw=1/(pw-ww),!isFinite(pw))break}return{num:Uw*uw,den:jw}})(1/(ww.metadata.frameRate??JD),1e6).den,pw=Dw.displayAspectWidth,ow=Dw.displayAspectHeight,Lw=void 0===pw||void 0===ow?{num:1,den:1}:gP({num:pw*Dw.codedHeight,den:ow*Dw.codedWidth}),Kw="ap4h"===Dw.codec||"ap4x"===Dw.codec,tw={muxer:this,track:ww,type:"video",info:{width:Dw.codedWidth,height:Dw.codedHeight,pixelAspectRatio:Lw,decoderConfig:Dw,requiresAnnexBTransformation:uw,hasAlphaChannel:Kw},timescale:jw,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ww.source._nominalBitrate??ww.metadata.averageBitrate??0,maxBitrate:ww.source._nominalBitrate??ww.metadata.bitrate??0};return this.trackDatas.push(tw),this.trackDatas.sort(((ww,Pw)=>ww.track.id-Pw.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),tw}getAudioTrackData(ww,Pw,Uw){const Fw=this.trackDatas.find((Pw=>Pw.track===ww));if(Fw)return Fw;GU(Uw,ww.source._codec),Gw(Uw),Gw(Uw.decoderConfig);const Dw={...Uw.decoderConfig};let uw=!1;if("aac"===ww.source._codec&&!Dw.description){if(!Pw)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const ww=TD(yU.tempFromBytes(Pw.data));if(!ww)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const Uw=dP[ww.samplingFrequencyIndex],Fw=HP[ww.channelConfiguration];if(void 0===Uw||void 0===Fw)throw new Error("Invalid ADTS frame header.");Dw.description=qP({objectType:ww.objectType,outputSampleRate:Uw,outputNumberOfChannels:Fw}),uw=!0}if(!Pw){if("ac3"===ww.source._codec||"eac3"===ww.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===ww.source._codec)throw new Error("DTS requires a priming packet.")}const jw={muxer:this,track:ww,type:"audio",info:{numberOfChannels:Uw.decoderConfig.numberOfChannels,sampleRate:Uw.decoderConfig.sampleRate,decoderConfig:Dw,requiresPcmTransformation:!this.isFragmented&&nU.includes(ww.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:uw,primingPacket:Pw},timescale:Dw.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ww.source._nominalBitrate??ww.metadata.averageBitrate??0,maxBitrate:ww.source._nominalBitrate??ww.metadata.bitrate??0};return this.trackDatas.push(jw),this.trackDatas.sort(((ww,Pw)=>ww.track.id-Pw.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),jw}getSubtitleTrackData(ww,Pw){const Uw=this.trackDatas.find((Pw=>Pw.track===ww));if(Uw)return Uw;vU(Pw),Gw(Pw),Gw(Pw.config);const Fw={muxer:this,track:ww,type:"subtitle",info:{config:Pw.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ww.source._nominalBitrate??ww.metadata.averageBitrate??0,maxBitrate:ww.source._nominalBitrate??ww.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(Fw),this.trackDatas.sort(((ww,Pw)=>ww.track.id-Pw.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Fw}async addEncodedVideoPacket(ww,Pw,Uw){const Fw=await this.mutex.acquire();try{const Fw=this.getVideoTrackData(ww,Pw,Uw);let Dw=Pw.data;if(Fw.info.requiresAnnexBTransformation){const ww=[...GP(Dw)].map((ww=>Dw.subarray(ww.offset,ww.offset+ww.length)));if(0===ww.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");Dw=yP(ww,4)}this.validateTimestamp(Fw.track,Pw.timestamp,"key"===Pw.type);const uw=this.createSampleForTrack(Fw,Dw,Pw.timestamp,Pw.duration,Pw.type);await this.registerSample(Fw,uw)}finally{Fw()}}async addEncodedAudioPacket(ww,Pw,Uw){const Fw=await this.mutex.acquire();try{const Fw=this.getAudioTrackData(ww,Pw,Uw);let Dw=Pw.data;if(Fw.info.requiresAdtsStripping){const ww=TD(yU.tempFromBytes(Dw));if(!ww)throw new Error("Expected ADTS frame, didn\'t get one.");const Pw=null===ww.crcCheck?7:9;Dw=Dw.subarray(Pw)}this.validateTimestamp(Fw.track,Pw.timestamp,"key"===Pw.type);let uw=Pw.timestamp,jw=Pw.duration;if(Fw.info.requiresPcmTransformation){const ww=mU(Fw.info.decoderConfig.codec).sampleSize*Fw.info.numberOfChannels;if(jw=Dw.byteLength/ww/Fw.info.sampleRate,null!==Fw.info.expectedNextPcmPacketTimestamp){const ww=uw-Fw.info.expectedNextPcmPacketTimestamp;if(ww<.01)uw=Fw.info.expectedNextPcmPacketTimestamp;else{const Pw=await this.padWithSilence(Fw,Fw.info.expectedNextPcmPacketTimestamp,ww);uw=Fw.info.expectedNextPcmPacketTimestamp+Pw}}Fw.info.expectedNextPcmPacketTimestamp=uw+jw}const pw=this.createSampleForTrack(Fw,Dw,uw,jw,Pw.type);await this.registerSample(Fw,pw)}finally{Fw()}}async padWithSilence(ww,Pw,Uw){const Fw=rD(Uw,ww.timescale);if(Uw=Fw/ww.timescale,Fw>0){const{sampleSize:Dw,silentValue:uw}=mU(ww.info.decoderConfig.codec),jw=Fw*ww.info.numberOfChannels,pw=new Uint8Array(Dw*jw).fill(uw),ow=this.createSampleForTrack(ww,new Uint8Array(pw.buffer),Pw,Uw,"key");await this.registerSample(ww,ow)}return Uw}async addSubtitleCue(ww,Pw,Uw){const Fw=await this.mutex.acquire();try{const Fw=this.getSubtitleTrackData(ww,Uw);this.validateTimestamp(Fw.track,Pw.timestamp,!0),"webvtt"===ww.source._codec&&(Fw.cueQueue.push(Pw),await this.processWebVTTCues(Fw,Pw.timestamp))}finally{Fw()}}async processWebVTTCues(ww,Pw){for(;ww.cueQueue.length>0;){ww.lastCueEndTimestamp??=Math.min(0,ww.cueQueue[0].timestamp);const Uw=new Set([]);for(const ow of ww.cueQueue)Gw(ow.timestamp<=Pw),Gw(ww.lastCueEndTimestamp<=ow.timestamp+ow.duration),Uw.add(Math.max(ow.timestamp,ww.lastCueEndTimestamp)),Uw.add(ow.timestamp+ow.duration);const Fw=[...Uw].sort(((ww,Pw)=>ww-Pw)),Dw=Fw[0],uw=Fw[1]??Dw;if(Pw<uw)break;if(ww.lastCueEndTimestamp<Dw){this.auxWriter.seek(0);const Pw=WD();this.auxBoxWriter.writeBox(Pw);const Uw=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Fw=this.createSampleForTrack(ww,Uw,ww.lastCueEndTimestamp,Dw-ww.lastCueEndTimestamp,"key");await this.registerSample(ww,Fw),ww.lastCueEndTimestamp=Dw}this.auxWriter.seek(0);for(let Pw=0;Pw<ww.cueQueue.length;Pw++){const Uw=ww.cueQueue[Pw];if(Uw.timestamp>=uw)break;VU.lastIndex=0;const Fw=VU.test(Uw.text),jw=Uw.timestamp+Uw.duration;let pw=ww.cueToSourceId.get(Uw);if(void 0===pw&&uw<jw&&(pw=ww.nextSourceId++,ww.cueToSourceId.set(Uw,pw)),Uw.notes){const ww=sD(Uw.notes);this.auxBoxWriter.writeBox(ww)}const ow=nD(Uw.text,Fw?Dw:null,Uw.identifier??null,Uw.settings??null,pw??null);this.auxBoxWriter.writeBox(ow),jw===uw&&ww.cueQueue.splice(Pw--,1)}const jw=this.auxTarget._getSlice(0,this.auxWriter.getPos()),pw=this.createSampleForTrack(ww,jw,Dw,uw-Dw,"key");await this.registerSample(ww,pw),ww.lastCueEndTimestamp=uw}}createSampleForTrack(ww,Pw,Uw,Fw,Dw){return{timestamp:Uw,decodeTimestamp:Uw,duration:Fw,data:Pw,size:Pw.byteLength,type:Dw,timescaleUnitsToNextSample:rD(Fw,ww.timescale)}}processTimestamps(ww,Pw){if(0===ww.timestampProcessingQueue.length)return;if("audio"===ww.type&&ww.info.requiresPcmTransformation){Gw(!this.isFragmented),ww.startTimestampOffset??=ww.timestampProcessingQueue[0].timestamp;let Pw=0;for(let Uw=0;Uw<ww.timestampProcessingQueue.length;Uw++){const Fw=ww.timestampProcessingQueue[Uw];Pw+=rD(Fw.duration,ww.timescale)}if(0===ww.timeToSampleTable.length)ww.timeToSampleTable.push({sampleCount:Pw,sampleDelta:1});else{Tw(ww.timeToSampleTable).sampleCount+=Pw}return void(ww.timestampProcessingQueue.length=0)}const Uw=ww.timestampProcessingQueue.map((ww=>ww.timestamp)).sort(((ww,Pw)=>ww-Pw));this.isFragmented?ww.startTimestampOffset??=Math.min(Uw[0],0):ww.startTimestampOffset??=Uw[0];for(let Fw=0;Fw<ww.timestampProcessingQueue.length;Fw++){const Pw=ww.timestampProcessingQueue[Fw];Pw.decodeTimestamp=Uw[Fw];const Dw=rD(Pw.timestamp-Pw.decodeTimestamp,ww.timescale),uw=rD(Pw.duration,ww.timescale);if(null!==ww.lastTimescaleUnits){Gw(ww.lastSample);const Uw=rD(Pw.decodeTimestamp,ww.timescale,!1),Fw=Math.round(Uw-ww.lastTimescaleUnits);if(Gw(Fw>=0),ww.lastTimescaleUnits+=Fw,ww.lastSample.timescaleUnitsToNextSample=Fw,!this.isFragmented){let Pw=Tw(ww.timeToSampleTable);if(Gw(Pw),1===Pw.sampleCount){Pw.sampleDelta=Fw;const Uw=ww.timeToSampleTable[ww.timeToSampleTable.length-2];Uw&&Uw.sampleDelta===Fw&&(Uw.sampleCount++,ww.timeToSampleTable.pop(),Pw=Uw)}else Pw.sampleDelta!==Fw&&(Pw.sampleCount--,ww.timeToSampleTable.push(Pw={sampleCount:1,sampleDelta:Fw}));Pw.sampleDelta===uw?Pw.sampleCount++:ww.timeToSampleTable.push({sampleCount:1,sampleDelta:uw});const Uw=Tw(ww.compositionTimeOffsetTable);Gw(Uw),Uw.sampleCompositionTimeOffset===Dw?Uw.sampleCount++:ww.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Dw})}}else ww.lastTimescaleUnits=rD(Pw.decodeTimestamp,ww.timescale,!1),this.isFragmented||(ww.timeToSampleTable.push({sampleCount:1,sampleDelta:uw}),ww.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Dw}));ww.lastSample=Pw}if(ww.timestampProcessingQueue.length=0,Gw(ww.lastSample),Gw(null!==ww.lastTimescaleUnits),void 0!==Pw&&0===ww.lastSample.timescaleUnitsToNextSample){Gw("key"===Pw.type);const Uw=rD(Pw.timestamp,ww.timescale,!1),Fw=Math.round(Uw-ww.lastTimescaleUnits);ww.lastSample.timescaleUnitsToNextSample=Fw}}async registerSample(ww,Pw){"key"===Pw.type&&this.processTimestamps(ww,Pw),ww.timestampProcessingQueue.push(Pw),this.isFragmented?(ww.sampleQueue.push(Pw),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(ww,Pw):await this.addSampleToTrack(ww,Pw)}async addSampleToTrack(ww,Pw){if(!this.isFragmented&&(ww.samples.push(Pw),"reserve"===this.fastStart)){const Pw=ww.track.metadata.maximumPacketCount;if(Gw(void 0!==Pw),ww.samples.length>Pw)throw new Error(`Track #${ww.track.id} has already reached the maximum packet count (${Pw}). Either add less packets or increase the maximum packet count.`)}let Uw=!1;if(ww.currentChunk){ww.currentChunk.startTimestamp=Math.min(ww.currentChunk.startTimestamp,Pw.timestamp);const Fw=Pw.timestamp-ww.currentChunk.startTimestamp;if(this.isFragmented){const Dw=this.trackDatas.every((Uw=>{if(ww===Uw)return"key"===Pw.type;const Fw=Uw.sampleQueue[0];return Fw?"key"===Fw.type:Uw.closed}));Fw>=this.minimumFragmentDuration&&Dw&&Pw.timestamp>this.maxWrittenTimestamp&&(Uw=!0,await this.finalizeFragment())}else Uw=Fw>=.5}else Uw=!0;Uw&&(ww.currentChunk&&await this.finalizeCurrentChunk(ww),ww.currentChunk={startTimestamp:Pw.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),Gw(ww.currentChunk),ww.currentChunk.samples.push(Pw),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,Pw.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,Pw.timestamp+Pw.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,Pw.timestamp))}async finalizeCurrentChunk(ww){if(Gw(!this.isFragmented),Gw(this.writer),!ww.currentChunk)return;ww.finalizedChunks.push(ww.currentChunk),this.finalizedChunks.push(ww.currentChunk);let Pw=ww.currentChunk.samples.length;if("audio"===ww.type&&ww.info.requiresPcmTransformation&&(Pw=ww.currentChunk.samples.reduce(((Pw,Uw)=>Pw+rD(Uw.duration,ww.timescale)),0)),0!==ww.compactlyCodedChunkTable.length&&Tw(ww.compactlyCodedChunkTable).samplesPerChunk===Pw||ww.compactlyCodedChunkTable.push({firstChunk:ww.finalizedChunks.length,samplesPerChunk:Pw}),"in-memory"!==this.fastStart){ww.currentChunk.offset=this.writer.getPos();for(const Pw of ww.currentChunk.samples)Gw(Pw.data),this.writer.write(Pw.data),Pw.data=null;await this.writer.flush()}else ww.currentChunk.offset=0}async interleaveSamples(){let ww=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(Gw(this.isFragmented),ww||this.allTracksAreKnown())ww:for(;;){let Pw=null,Uw=1/0;for(const Dw of this.trackDatas){if(!ww&&0===Dw.sampleQueue.length&&!Dw.closed)break ww;Dw.sampleQueue.length>0&&Dw.sampleQueue[0].timestamp<Uw&&(Pw=Dw,Uw=Dw.sampleQueue[0].timestamp)}if(!Pw)break;const Fw=Pw.sampleQueue.shift();await this.addSampleToTrack(Pw,Fw)}}async finalizeFragment(){let ww=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(Gw(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const ww=this.initBoxWriter??this.boxWriter;Gw(ww),this.formatOptions.onMoov&&ww.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const Pw=WF(this);if(ww.writeBox(Pw),this.formatOptions.onMoov){const{data:Pw,start:Uw}=ww.writer.stopTrackingWrites();this.formatOptions.onMoov(Pw,Uw)}if(this.isCmaf){Gw(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new IU(this.writer);const ww=this.boxWriter.measureBox(EF()),Pw=this.boxWriter.measureBox(ZF(this,0));this.segmentHeaderSize=ww+Pw,this.writer.seek(this.segmentHeaderSize)}}Gw(this.writer),Gw(this.boxWriter);const Pw=this.trackDatas.filter((ww=>ww.currentChunk));if(0===Pw.length)return void(ww&&await this.writer.flush());const Uw=this.nextFragmentNumber++,Fw=LD(Uw,Pw),Dw=this.writer.getPos(),uw=Dw+this.boxWriter.measureBox(Fw);let jw=uw+8,pw=1/0;for(let ew=0;ew<Pw.length;ew++){const ww=Pw[ew];Gw(ww.currentChunk),Gw(null!==ww.startTimestampOffset),ww.currentChunk.offset=jw,ww.currentChunk.moofOffset=Dw,ww.currentChunk.trafIndex=ew,ww.currentChunk.startTimestamp-=ww.startTimestampOffset;for(const Pw of ww.currentChunk.samples)jw+=Pw.size,Pw.timestamp-=ww.startTimestampOffset,Pw.decodeTimestamp-=ww.startTimestampOffset;pw=Math.min(pw,ww.currentChunk.startTimestamp)}const ow=jw-uw,Lw=ow>=2**32;if(Lw)for(const ew of Pw)ew.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Kw=LD(Uw,Pw);if(this.boxWriter.writeBox(Kw),this.formatOptions.onMoof){const{data:ww,start:Pw}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(ww,Pw,pw)}Gw(this.writer.getPos()===uw),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const tw=gF(Lw);tw.size=ow,this.boxWriter.writeBox(tw),this.writer.seek(uw+(Lw?16:8));for(const ew of Pw)for(const ww of ew.currentChunk.samples)this.writer.write(ww.data),ww.data=null;if(this.formatOptions.onMdat){const{data:ww,start:Pw}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ww,Pw)}for(const ew of Pw)ew.finalizedChunks.push(ew.currentChunk),this.finalizedChunks.push(ew.currentChunk),ew.currentChunk=null;ww&&await this.writer.flush()}async registerSampleFastStartReserve(ww,Pw){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(ww,Pw)):ww.sampleQueue.push(Pw)}async createFastStartReserveMdat(){Gw(this.writer),Gw(this.boxWriter),this.ensureOneEnabledTrack();const ww=WF(this),Pw=this.boxWriter.measureBox(ww)+this.computeSampleTableSizeUpperBound()+4096;Gw(null!==this.ftypSize),this.writer.seek(this.ftypSize+Pw),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=gF(!0),this.boxWriter.writeBox(this.mdat);for(const Uw of this.trackDatas){for(const ww of Uw.sampleQueue)await this.addSampleToTrack(Uw,ww);Uw.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){Gw("reserve"===this.fastStart);let ww=0;for(const Pw of this.trackDatas){const Uw=Pw.track.metadata.maximumPacketCount;Gw(void 0!==Uw),ww+=8*Math.ceil(2/3*Uw),ww+=4*Uw,ww+=8*Math.ceil(2/3*Uw),ww+=12*Math.ceil(2/3*Uw),ww+=4*Uw,ww+=8*Uw}return ww}async onTrackClose(ww){const Pw=await this.mutex.acquire(),Uw=this.trackDatas.find((Pw=>Pw.track===ww));Uw&&(Uw.closed=!0,"subtitle"===Uw.type&&"webvtt"===ww.source._codec&&await this.processWebVTTCues(Uw,1/0),this.processTimestamps(Uw)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),Pw()}ensureOneEnabledTrack(){for(const ww of["video","audio","subtitle"]){const Pw=this.trackDatas.filter((Pw=>Pw.type===ww));if(0===Pw.length)continue;if(!Pw.some((ww=>!1!==ww.track.metadata.disposition?.default))){const ww=Pw[0];ww.track.metadata.disposition={...ww.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){Gw(this.isFragmented);const ww=await this.mutex.acquire();try{for(const ww of this.trackDatas)"subtitle"===ww.type&&"webvtt"===ww.track.source._codec&&await this.processWebVTTCues(ww,1/0),this.processTimestamps(ww);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{ww()}}async finalize(){const ww=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const Uw of this.trackDatas)Uw.closed=!0,"subtitle"===Uw.type&&"webvtt"===Uw.track.source._codec&&await this.processWebVTTCues(Uw,1/0),this.processTimestamps(Uw);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const Uw of this.trackDatas){await this.finalizeCurrentChunk(Uw);const ww=ID(Uw);if(ww>0){let Pw=0;for(const ww of Uw.samples)Pw+=ww.size;Uw.avgBitrate=Math.round(8*Pw/ww)}else Uw.avgBitrate=0;let Pw=0,Fw=0,Dw=0;for(let uw=0;uw<Uw.samples.length;uw++){const ww=Uw.samples[uw];for(Fw+=ww.size;ww.decodeTimestamp-Uw.samples[Pw].decodeTimestamp>=1;)Fw-=Uw.samples[Pw].size,Pw++;Dw=Math.max(Dw,Fw)}if(Uw.maxBitrate=8*Dw,null!==Uw.startTimestampOffset)for(let uw=0;uw<Uw.samples.length;uw++){const ww=Uw.samples[uw];ww.timestamp-=Uw.startTimestampOffset,ww.decodeTimestamp-=Uw.startTimestampOffset}}if(Gw(this.writer),Gw(this.boxWriter),"in-memory"===this.fastStart){let ww;this.mdat=gF(!1);for(let Uw=0;Uw<2;Uw++){const Pw=WF(this),Uw=this.boxWriter.measureBox(Pw);ww=this.boxWriter.measureBox(this.mdat);let Fw=this.writer.getPos()+Uw+ww;for(const Dw of this.finalizedChunks){Dw.offset=Fw;for(const{data:Pw}of Dw.samples)Gw(Pw),Fw+=Pw.byteLength,ww+=Pw.byteLength}if(Fw<2**32)break;ww>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const Pw=WF(this);if(this.boxWriter.writeBox(Pw),this.formatOptions.onMoov){const{data:ww,start:Pw}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ww,Pw)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=ww,this.boxWriter.writeBox(this.mdat);for(const Uw of this.finalizedChunks)for(const ww of Uw.samples)Gw(ww.data),this.writer.write(ww.data),ww.data=null;if(this.formatOptions.onMdat){const{data:ww,start:Pw}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ww,Pw)}}else if(this.isFragmented)if(this.isCmaf){const ww=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(EF()),this.boxWriter.writeBox(ZF(this,ww))}else{const ww=this.writer.getPos(),Uw=(Pw=this.trackDatas,QF("mfra",void 0,[...Pw.map(ZD),gD()]));this.boxWriter.writeBox(Uw);const Fw=this.writer.getPos()-ww;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(Fw)}else{Gw(this.mdat);const ww=this.boxWriter.offsets.get(this.mdat);Gw(void 0!==ww);const Pw=this.writer.getPos()-ww;if(this.mdat.size=Pw,this.mdat.largeSize=Pw>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:ww,start:Pw}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ww,Pw)}const Uw=WF(this);if("reserve"===this.fastStart){Gw(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Uw);const ww=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:ww})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Uw);if(this.formatOptions.onMoov){const{data:ww,start:Pw}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ww,Pw)}}var Pw;ww()}}var ND;!function(ww){ww[ww.EBML=440786851]="EBML",ww[ww.EBMLVersion=17030]="EBMLVersion",ww[ww.EBMLReadVersion=17143]="EBMLReadVersion",ww[ww.EBMLMaxIDLength=17138]="EBMLMaxIDLength",ww[ww.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",ww[ww.DocType=17026]="DocType",ww[ww.DocTypeVersion=17031]="DocTypeVersion",ww[ww.DocTypeReadVersion=17029]="DocTypeReadVersion",ww[ww.Void=236]="Void",ww[ww.Segment=408125543]="Segment",ww[ww.SeekHead=290298740]="SeekHead",ww[ww.Seek=19899]="Seek",ww[ww.SeekID=21419]="SeekID",ww[ww.SeekPosition=21420]="SeekPosition",ww[ww.Duration=17545]="Duration",ww[ww.Info=357149030]="Info",ww[ww.TimestampScale=2807729]="TimestampScale",ww[ww.MuxingApp=19840]="MuxingApp",ww[ww.WritingApp=22337]="WritingApp",ww[ww.Tracks=374648427]="Tracks",ww[ww.TrackEntry=174]="TrackEntry",ww[ww.TrackNumber=215]="TrackNumber",ww[ww.TrackUID=29637]="TrackUID",ww[ww.TrackType=131]="TrackType",ww[ww.FlagEnabled=185]="FlagEnabled",ww[ww.FlagDefault=136]="FlagDefault",ww[ww.FlagForced=21930]="FlagForced",ww[ww.FlagOriginal=21934]="FlagOriginal",ww[ww.FlagHearingImpaired=21931]="FlagHearingImpaired",ww[ww.FlagVisualImpaired=21932]="FlagVisualImpaired",ww[ww.FlagCommentary=21935]="FlagCommentary",ww[ww.FlagLacing=156]="FlagLacing",ww[ww.Name=21358]="Name",ww[ww.Language=2274716]="Language",ww[ww.LanguageBCP47=2274717]="LanguageBCP47",ww[ww.CodecID=134]="CodecID",ww[ww.CodecPrivate=25506]="CodecPrivate",ww[ww.CodecDelay=22186]="CodecDelay",ww[ww.SeekPreRoll=22203]="SeekPreRoll",ww[ww.DefaultDuration=2352003]="DefaultDuration",ww[ww.Video=224]="Video",ww[ww.PixelWidth=176]="PixelWidth",ww[ww.PixelHeight=186]="PixelHeight",ww[ww.DisplayWidth=21680]="DisplayWidth",ww[ww.DisplayHeight=21690]="DisplayHeight",ww[ww.DisplayUnit=21682]="DisplayUnit",ww[ww.AlphaMode=21440]="AlphaMode",ww[ww.Audio=225]="Audio",ww[ww.SamplingFrequency=181]="SamplingFrequency",ww[ww.Channels=159]="Channels",ww[ww.BitDepth=25188]="BitDepth",ww[ww.SimpleBlock=163]="SimpleBlock",ww[ww.BlockGroup=160]="BlockGroup",ww[ww.Block=161]="Block",ww[ww.BlockAdditions=30113]="BlockAdditions",ww[ww.BlockMore=166]="BlockMore",ww[ww.BlockAdditional=165]="BlockAdditional",ww[ww.BlockAddID=238]="BlockAddID",ww[ww.BlockDuration=155]="BlockDuration",ww[ww.ReferenceBlock=251]="ReferenceBlock",ww[ww.Cluster=524531317]="Cluster",ww[ww.Timestamp=231]="Timestamp",ww[ww.Cues=475249515]="Cues",ww[ww.CuePoint=187]="CuePoint",ww[ww.CueTime=179]="CueTime",ww[ww.CueTrackPositions=183]="CueTrackPositions",ww[ww.CueTrack=247]="CueTrack",ww[ww.CueClusterPosition=241]="CueClusterPosition",ww[ww.Colour=21936]="Colour",ww[ww.MatrixCoefficients=21937]="MatrixCoefficients",ww[ww.TransferCharacteristics=21946]="TransferCharacteristics",ww[ww.Primaries=21947]="Primaries",ww[ww.Range=21945]="Range",ww[ww.Projection=30320]="Projection",ww[ww.ProjectionType=30321]="ProjectionType",ww[ww.ProjectionPoseYaw=30323]="ProjectionPoseYaw",ww[ww.ProjectionPosePitch=30324]="ProjectionPosePitch",ww[ww.ProjectionPoseRoll=30325]="ProjectionPoseRoll",ww[ww.Attachments=423732329]="Attachments",ww[ww.AttachedFile=24999]="AttachedFile",ww[ww.FileDescription=18046]="FileDescription",ww[ww.FileName=18030]="FileName",ww[ww.FileMediaType=18016]="FileMediaType",ww[ww.FileData=18012]="FileData",ww[ww.FileUID=18094]="FileUID",ww[ww.Chapters=272869232]="Chapters",ww[ww.Tags=307544935]="Tags",ww[ww.Tag=29555]="Tag",ww[ww.Targets=25536]="Targets",ww[ww.TargetTypeValue=26826]="TargetTypeValue",ww[ww.TargetType=25546]="TargetType",ww[ww.TagTrackUID=25541]="TagTrackUID",ww[ww.TagEditionUID=25545]="TagEditionUID",ww[ww.TagChapterUID=25540]="TagChapterUID",ww[ww.TagAttachmentUID=25542]="TagAttachmentUID",ww[ww.SimpleTag=26568]="SimpleTag",ww[ww.TagName=17827]="TagName",ww[ww.TagLanguage=17530]="TagLanguage",ww[ww.TagString=17543]="TagString",ww[ww.TagBinary=17541]="TagBinary",ww[ww.ContentEncodings=28032]="ContentEncodings",ww[ww.ContentEncoding=25152]="ContentEncoding",ww[ww.ContentEncodingOrder=20529]="ContentEncodingOrder",ww[ww.ContentEncodingScope=20530]="ContentEncodingScope",ww[ww.ContentCompression=20532]="ContentCompression",ww[ww.ContentCompAlgo=16980]="ContentCompAlgo",ww[ww.ContentCompSettings=16981]="ContentCompSettings",ww[ww.ContentEncryption=20533]="ContentEncryption"}(ND||(ND={}));ND.EBML,ND.Segment,ND.SeekHead,ND.Info,ND.Cluster,ND.Tracks,ND.Cues,ND.Attachments,ND.Chapters,ND.Tags;const bD=new Uint32Array(256);for(let Cu=0;Cu<256;Cu++){let ww=Cu<<24;for(let Pw=0;Pw<8;Pw++)ww=2147483648&ww?ww<<1^79764919:ww<<1;bD[Cu]=ww>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const wu=new Uint32Array(256);for(let Cu=0;Cu<256;Cu++){let ww=Cu<<24;for(let Pw=0;Pw<8;Pw++)ww=2147483648&ww?ww<<1^79764919:ww<<1;wu[Cu]=ww>>>0&4294967295}const Pu=ww=>{let Pw=4294967295;for(let Uw=0;Uw<ww.length;Uw++){const Fw=ww[Uw];Pw=(Pw<<8^wu[Pw>>>24^Fw])>>>0}return Pw},Uu=new Uint8Array(16);{const ww=Xw(Uu);Uu[0]=0,ww.setUint16(1,45069,!1),ww.setUint16(3,1,!1),Uu[5]=193,Uu[6]=0,Uu[7]=0,ww.setUint16(8,1,!1),ww.setUint16(10,61440,!1),ww.setUint32(12,Pu(Uu.subarray(0,12)),!1)}const Fu=new Uint8Array(0);class Du{constructor(ww,Pw,Uw,Fw){let Dw=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,uw=arguments.length>5?arguments[5]:void 0,jw=arguments.length>6?arguments[6]:void 0;if(this.data=ww,this.type=Pw,this.timestamp=Uw,this.duration=Fw,this.sequenceNumber=Dw,ww===Fu&&void 0===uw)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===uw&&(uw=ww.byteLength),!(ww instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==Pw&&"delta"!==Pw)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(Uw))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(Fw)||Fw<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(Dw))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(uw)||uw<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==jw&&("object"!==typeof jw||!jw))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==jw?.alpha&&!(jw.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==jw?.alphaByteLength&&(!Number.isInteger(jw.alphaByteLength)||jw.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=uw,this.sideData=jw??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Fu}get microsecondTimestamp(){return Math.trunc(eP*this.timestamp)}get microsecondDuration(){return Math.trunc(eP*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let ww=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:ww,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(ww,Pw){if(!(ww instanceof EncodedVideoChunk||ww instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const Uw=new Uint8Array(ww.byteLength);return ww.copyTo(Uw),new Du(Uw,ww.type,ww.timestamp/1e6,(ww.duration??0)/1e6,void 0,void 0,Pw)}clone(ww){if(void 0!==ww&&("object"!==typeof ww||null===ww))throw new TypeError("options, when provided, must be an object.");if(void 0!==ww?.data&&!(ww.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==ww?.type&&"key"!==ww.type&&"delta"!==ww.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==ww?.timestamp&&!Number.isFinite(ww.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==ww?.duration&&!Number.isFinite(ww.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==ww?.sequenceNumber&&!Number.isFinite(ww.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==ww?.sideData&&("object"!==typeof ww.sideData||null===ww.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new Du(ww?.data??this.data,ww?.type??this.type,ww?.timestamp??this.timestamp,ww?.duration??this.duration,ww?.sequenceNumber??this.sequenceNumber,this.byteLength,ww?.sideData??this.sideData)}}var uu;!function(ww){ww[ww.PCM=1]="PCM",ww[ww.IEEE_FLOAT=3]="IEEE_FLOAT",ww[ww.ALAW=6]="ALAW",ww[ww.MULAW=7]="MULAW",ww[ww.EXTENSIBLE=65534]="EXTENSIBLE"}(uu||(uu={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let ju=-1/0,pu=-1/0,ou=null;"undefined"!==typeof FinalizationRegistry&&(ou=new FinalizationRegistry((ww=>{const Pw=performance.now();"video"===ww.type?(Pw-ju>=1e3&&(zP._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),ju=Pw),"undefined"!==typeof VideoFrame&&ww.data instanceof VideoFrame&&ww.data.close()):(Pw-pu>=1e3&&(zP._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),pu=Pw),"undefined"!==typeof AudioData&&ww.data instanceof AudioData&&ww.data.close())})));const Lu=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(Lu);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class Ku{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(ww){}close(){if(this._closingPromise)return;const ww=this._connectedTrack;if(!ww)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===ww.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==ww.output.state&&"finalized"!==ww.output.state&&ww.output._muxer.onTrackClose(ww)})()}async _flushOrWaitForOngoingClose(ww){return this._closingPromise??=(async()=>{await this._flushAndClose(ww),this._closed=!0})()}}class tu extends Ku{constructor(ww){if(super(),!WU.includes(ww))throw new TypeError(`Invalid video codec \'${ww}\'. Must be one of: ${WU.join(", ")}.`);this._codec=ww}}const eu=(ww,Pw)=>{if(ww.metadata.hasOnlyKeyPackets&&"key"!==Pw.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Qu extends tu{constructor(ww){super(ww)}add(ww,Pw){if(!(ww instanceof Du))throw new TypeError("packet must be an EncodedPacket.");if(ww.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==Pw&&(!Pw||"object"!==typeof Pw))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),eu(this._connectedTrack,ww),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,ww,Pw)}}class hu extends Ku{constructor(ww){if(super(),!aU.includes(ww))throw new TypeError(`Invalid audio codec \'${ww}\'. Must be one of: ${aU.join(", ")}.`);this._codec=ww}}class Eu extends Ku{constructor(ww){if(super(),!AU.includes(ww))throw new TypeError(`Invalid subtitle codec \'${ww}\'. Must be one of: ${AU.join(", ")}.`);this._codec=ww}}class Zu{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((ww=>WU.includes(ww)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((ww=>aU.includes(ww)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((ww=>AU.includes(ww)))}_codecUnsupportedHint(ww){return""}_isFragmentedIsobmff(){return!1}}class gu extends Zu{constructor(){let ww=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!ww||"object"!==typeof ww)throw new TypeError("options must be an object.");if(void 0!==ww.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(ww.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==ww.minimumFragmentDuration&&(!ZP(ww.minimumFragmentDuration)||ww.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==ww.onFtyp&&"function"!==typeof ww.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==ww.onMoov&&"function"!==typeof ww.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==ww.onMdat&&"function"!==typeof ww.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==ww.onMoof&&"function"!==typeof ww.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==ww.metadataFormat&&!["mdir","mdta","udta","auto"].includes(ww.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=ww}getSupportedTrackCounts(){const ww=2**32-1;return{video:{min:0,max:ww},audio:{min:0,max:ww},subtitle:{min:0,max:ww},total:{min:0,max:ww}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(ww){return new XD(ww,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Wu extends gu{constructor(ww){super(ww)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...WU,...sU,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...AU]}_codecUnsupportedHint(ww){return(new su).getSupportedCodecs().includes(ww)?" Switching to MOV will grant support for this codec.":""}}class nu extends gu{constructor(ww){super(ww)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...WU,...sU,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...AU]}}class su extends gu{constructor(ww){super(ww)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...WU,...aU]}_codecUnsupportedHint(ww){return(new Wu).getSupportedCodecs().includes(ww)?" Switching to MP4 will grant support for this codec.":""}}const au=["video","audio","subtitle"];class Au{constructor(ww,Pw,Uw,Fw,Dw){this.id=ww,this.output=Pw,this.type=Uw,this.source=Fw,this.metadata=Dw}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(ww){if(!(ww instanceof Au))throw new TypeError("other must be an OutputTrack.");if(this===ww)return!1;const Pw=WP(this.metadata.group),Uw=WP(ww.metadata.group);for(const Fw of Pw){if(this.type!==ww.type&&Uw.some((ww=>Fw===ww)))return!0;if(Uw.some((ww=>Fw._pairedGroups.has(ww))))return!0}return!1}}class lu extends Au{constructor(ww,Pw,Uw,Fw){super(ww,Pw,"video",Uw,Fw)}}class du extends Au{constructor(ww,Pw,Uw,Fw){super(ww,Pw,"audio",Uw,Fw)}}class Hu extends Au{constructor(ww,Pw,Uw,Fw){super(ww,Pw,"subtitle",Uw,Fw)}}class qu{constructor(){this._pairedGroups=new Set}pairWith(ww){if(!(ww instanceof qu))throw new TypeError("other must be an OutputTrackGroup.");if(this===ww)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(ww),ww._pairedGroups.add(this)}}const Mu=ww=>{if(!ww||"object"!==typeof ww)throw new TypeError("metadata must be an object.");if(void 0!==ww.languageCode&&(Pw=ww.languageCode,!tP.test(Pw)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var Pw;if(void 0!==ww.name&&"string"!==typeof ww.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==ww.disposition&&(ww=>{if(!ww||"object"!==typeof ww)throw new TypeError("disposition must be an object.");if(void 0!==ww.default&&"boolean"!==typeof ww.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==ww.primary&&"boolean"!==typeof ww.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==ww.forced&&"boolean"!==typeof ww.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==ww.original&&"boolean"!==typeof ww.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==ww.commentary&&"boolean"!==typeof ww.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==ww.hearingImpaired&&"boolean"!==typeof ww.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==ww.visuallyImpaired&&"boolean"!==typeof ww.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(ww.disposition),void 0!==ww.maximumPacketCount&&(!Number.isInteger(ww.maximumPacketCount)||ww.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==ww.bitrate&&(!Number.isFinite(ww.bitrate)||ww.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==ww.averageBitrate&&(!Number.isFinite(ww.averageBitrate)||ww.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==ww.group&&!(ww.group instanceof qu)&&(!Array.isArray(ww.group)||ww.group.some((ww=>!(ww instanceof qu)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class mu extends nP{get target(){const ww="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(ww);const Pw=this._getRootTarget();if(hP(Pw))throw new TypeError(ww);return Pw}constructor(ww){if(super(),this.state="pending",this.defaultTrackGroup=new qu,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new uP,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!ww||"object"!==typeof ww)throw new TypeError("options must be an object.");if(!(ww.format instanceof Zu))throw new TypeError("options.format must be an OutputFormat.");if(!(ww.target instanceof GD||ww.target instanceof cD))throw new TypeError("options.target must be a Target or a PathedTarget.");if(ww.target instanceof GD&&this._rememberTarget(ww.target),void 0!==ww.initTarget&&!(ww.initTarget instanceof GD)&&"function"!==typeof ww.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==ww.onFinalize&&"function"!==typeof ww.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=ww.format,this.Rt=ww.target,this._onFinalize=ww.onFinalize??null,this._initTarget=ww.initTarget??null,this._initTarget instanceof GD&&this._rememberTarget(this._initTarget),this._muxer=ww.format._createMuxer(this)}_getTargetValidated(ww){Gw(this.Rt instanceof cD);const Pw=this.Rt.getTarget(ww),Uw=ww=>{if(!(ww instanceof GD))throw new TypeError("getTarget must return a Target.");return ww};return hP(Pw)?Pw.then(Uw):Uw(Pw)}async _getTarget(ww){Gw(this.Rt instanceof cD);const Pw=await this._getTargetValidated(ww);return this._emit("target",{target:Pw,request:ww,isRoot:ww.isRoot}),"canceled"===this.state?await Pw._close():this._rememberTarget(Pw),Pw}_rememberTarget(ww){this._unfinalizedTargets.add(ww),ww.on("finalized",(()=>this._unfinalizedTargets.delete(ww)),{once:!0})}async _getInitTarget(){if(Gw(null!==this._initTarget),this._initTarget instanceof GD)return this._initTarget;const ww=await this._initTarget();return"canceled"===this.state?await ww._close():this._rememberTarget(ww),ww}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Rt instanceof GD)return this._emit("target",{target:this.Rt,request:null,isRoot:!0}),this._rootTarget=this.Rt,this.Rt;const ww={path:this.Rt.rootPath,isRoot:!0,mimeType:this.format.mimeType},Pw=this._getTargetValidated(ww),Uw=Pw=>("canceled"===this.state?Pw._close():this._rememberTarget(Pw),this._emit("target",{target:Pw,request:ww,isRoot:!0}),this._rootTarget=Pw,Pw);return hP(Pw)?this._rootTargetPromise=Pw.then(Uw):Uw(Pw)}_getRootWriter(ww){return this._rootWriterPromise??=(async()=>{const Pw=await this._getRootTarget(),Uw=new xD(Pw,"boolean"===typeof ww?ww:ww(Pw));return Uw.start(),Uw})()}addVideoTrack(ww){let Pw=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ww instanceof tu))throw new TypeError("source must be a VideoSource.");if(Mu(Pw),void 0!==Pw.rotation&&![0,90,180,270].includes(Pw.rotation))throw new TypeError(`Invalid video rotation: ${Pw.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==Pw.flip&&"boolean"!==typeof Pw.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==Pw.transformationMatrix&&(!Array.isArray(Pw.transformationMatrix)||9!==Pw.transformationMatrix.length||!Pw.transformationMatrix.every((ww=>Number.isFinite(ww)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==Pw.frameRate&&(!Number.isFinite(Pw.frameRate)||Pw.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${Pw.frameRate}. Must be a positive number.`);if(void 0!==Pw.hasOnlyKeyPackets&&"boolean"!==typeof Pw.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==Pw.canBeTransparent&&"boolean"!==typeof Pw.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==Pw.decoderConfig&&kU({decoderConfig:Pw.decoderConfig},ww._codec),void 0!==Pw.primingPacket){if(!(Pw.primingPacket instanceof Du))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Pw.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Uw={...Pw};return Uw.group??=this.defaultTrackGroup,this._addTrack(new lu(this.tracks.length+1,this,ww,Uw))}addAudioTrack(ww){let Pw=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ww instanceof hu))throw new TypeError("source must be an AudioSource.");if(Mu(Pw),void 0!==Pw.decoderConfig&&GU({decoderConfig:Pw.decoderConfig},ww._codec),void 0!==Pw.primingPacket){if(!(Pw.primingPacket instanceof Du))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Pw.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Uw={...Pw};return Uw.group??=this.defaultTrackGroup,this._addTrack(new du(this.tracks.length+1,this,ww,Uw))}addSubtitleTrack(ww){let Pw=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ww instanceof Eu))throw new TypeError("source must be a SubtitleSource.");Mu(Pw);const Uw={...Pw};return Uw.group??=this.defaultTrackGroup,this._addTrack(new Hu(this.tracks.length+1,this,ww,Uw))}setMetadataTags(ww){if((ww=>{if(!ww||"object"!==typeof ww)throw new TypeError("tags must be an object.");if(void 0!==ww.title&&"string"!==typeof ww.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==ww.description&&"string"!==typeof ww.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==ww.artist&&"string"!==typeof ww.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==ww.album&&"string"!==typeof ww.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==ww.albumArtist&&"string"!==typeof ww.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==ww.trackNumber&&(!Number.isInteger(ww.trackNumber)||ww.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==ww.tracksTotal&&(!Number.isInteger(ww.tracksTotal)||ww.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==ww.discNumber&&(!Number.isInteger(ww.discNumber)||ww.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==ww.discsTotal&&(!Number.isInteger(ww.discsTotal)||ww.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==ww.genre&&"string"!==typeof ww.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==ww.date&&(!(ww.date instanceof Date)||Number.isNaN(ww.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==ww.beatsPerMinute&&(!Number.isInteger(ww.beatsPerMinute)||ww.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==ww.lyrics&&"string"!==typeof ww.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==ww.images){if(!Array.isArray(ww.images))throw new TypeError("tags.images, when provided, must be an array.");for(const Pw of ww.images){if(!Pw||"object"!==typeof Pw)throw new TypeError("Each image in tags.images must be an object.");if(!(Pw.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof Pw.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(Pw.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==ww.comment&&"string"!==typeof ww.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==ww.raw){if(!ww.raw||"object"!==typeof ww.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const Pw of Object.values(ww.raw))if(null!==Pw&&"string"!==typeof Pw&&(!Array.isArray(Pw)||!Pw.every((ww=>"string"===typeof ww)))&&!(Pw instanceof Uint8Array)&&!(Pw instanceof aP)&&!(Pw instanceof AP)&&!sP(Pw))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(ww),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=ww}_addTrack(ww){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(ww.source._connectedTrack)throw new Error("Source is already used for a track.");const Pw=this.format.getSupportedTrackCounts(),Uw=this.tracks.reduce(((Pw,Uw)=>Pw+(Uw.type===ww.type?1:0)),0),Fw=Pw[ww.type].max;if(Uw===Fw)throw new Error(0===Fw?`${this.format._name} does not support ${ww.type} tracks.`:`${this.format._name} does not support more than ${Fw} ${ww.type} track`+(1===Fw?"":"s")+".");const Dw=Pw.total.max;if(this.tracks.length===Dw)throw new Error(`${this.format._name} does not support more than ${Dw} tracks`+(1===Dw?"":"s")+" in total.");if(ww.isVideoTrack()){const Pw=this.format.getSupportedVideoCodecs();if(0===Pw.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(ww.source._codec));if(!Pw.includes(ww.source._codec))throw new Error(`Codec \'${ww.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${Pw.map((ww=>`\'${ww}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ww.source._codec))}else if(ww.isAudioTrack()){const Pw=this.format.getSupportedAudioCodecs();if(0===Pw.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(ww.source._codec));if(!Pw.includes(ww.source._codec))throw new Error(`Codec \'${ww.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Pw.map((ww=>`\'${ww}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ww.source._codec))}else if(ww.isSubtitleTrack()){const Pw=this.format.getSupportedSubtitleCodecs();if(0===Pw.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(ww.source._codec));if(!Pw.includes(ww.source._codec))throw new Error(`Codec \'${ww.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Pw.map((ww=>`\'${ww}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ww.source._codec))}return this.tracks.push(ww),ww.source._connectedTrack=ww,ww}hasEnoughTracks(){const ww=this.format.getSupportedTrackCounts();for(const Uw of au){if(this.tracks.reduce(((ww,Pw)=>ww+(Pw.type===Uw?1:0)),0)<ww[Uw].min)return!1}const Pw=ww.total.min;return!(this.tracks.length<Pw)}async start(){const ww=this.format.getSupportedTrackCounts();for(const Uw of au){const Pw=this.tracks.reduce(((ww,Pw)=>ww+(Pw.type===Uw?1:0)),0),Fw=ww[Uw].min;if(Pw<Fw)throw new Error(Fw===ww[Uw].max?`${this.format._name} requires exactly ${Fw} ${Uw} track${1===Fw?"":"s"}.`:`${this.format._name} requires at least ${Fw} ${Uw} track${1===Fw?"":"s"}.`)}const Pw=ww.total.min;if(this.tracks.length<Pw)throw new Error(Pw===ww.total.max?`${this.format._name} requires exactly ${Pw} track`+(1===Pw?"":"s")+".":`${this.format._name} requires at least ${Pw} track`+(1===Pw?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(zP._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const ww=this._mutex.acquire();try{await this._muxer.start();const ww=this.tracks.map((ww=>ww.source._start()));await Promise.all(ww)}finally{(await ww)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const ww=await this._mutex.acquire();try{const ww=this.tracks.map((ww=>ww.source._flushOrWaitForOngoingClose(!0)));await Promise.all(ww),await Promise.all([...this._unfinalizedTargets].map((ww=>ww._close()))),this._unfinalizedTargets.clear()}finally{ww()}})():void("finalized"===this.state&&zP._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(zP._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const ww=await this._mutex.acquire();try{const ww=this.tracks.map((ww=>ww.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(ww),await this._muxer.finalize(),this._rootWriterPromise){const ww=await this._rootWriterPromise;ww.finalized||(await ww.flush(),await ww.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(Pw){throw this.state="canceled",Pw}finally{await Promise.all([...this._unfinalizedTargets].map((ww=>ww._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),ww()}})()}}class fu{constructor(ww,Pw,Uw,Fw,Dw){this.frameDurationS=Uw,this.onFragment=Dw,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=Pw,this.lastTimestampUs=Pw;const uw=ww=>{this.boxes.push(ww)};this.output=new mu({format:new Wu({fastStart:"fragmented",minimumFragmentDuration:Fw,onFtyp:uw,onMoov:uw,onMoof:uw,onMdat:ww=>{uw(ww),this.fragmentDone()}}),target:new RD}),this.source=new Qu(ww),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(ww,Pw){const Uw=new Uint8Array(ww.byteLength);ww.copyTo(Uw),this.addData(Uw,ww.type,ww.timestamp,Pw)}addData(ww,Pw,Uw,Fw){const Dw=new Du(ww,Pw,(Uw-this.firstTimestampUs)/1e6,this.frameDurationS),uw=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,Uw),this.pending=this.pending.then((()=>(this.addingTimestampUs=Uw,this.source.add(Dw,uw?{decoderConfig:Fw}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var ww;const Pw=Bu(this.boxes);this.boxes=[],this.onFragment({bytes:Pw,endUs:null!==(ww=this.addingTimestampUs)&&void 0!==ww?ww:this.lastTimestampUs+1e6*this.frameDurationS})}}function Bu(ww){const Pw=new Uint8Array(ww.reduce(((ww,Pw)=>ww+Pw.byteLength),0));let Uw=0;for(const Fw of ww)Pw.set(Fw,Uw),Uw+=Fw.byteLength;return Pw}class zu{constructor(ww,Pw,Uw,Fw){this.plan=ww,this.emit=Uw,this.onSlotsLow=Fw,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=Pw}get partCount(){return this.nextIndex}addFragment(ww){let{bytes:Pw,endUs:Uw}=ww;this.pendingBytes>0&&this.pendingBytes+Pw.byteLength>this.plan.maxBytes&&this.emitPending();let Fw=0;for(;Pw.byteLength-Fw>this.plan.maxBytes-this.pendingBytes;){const ww=this.plan.maxBytes-this.pendingBytes;this.hold(Pw.subarray(Fw,Fw+ww)),Fw+=ww,this.emitPending()}this.hold(Pw.subarray(Fw)),this.completeUntilUs=Uw,Uw-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(ww){this.pending.push(ww),this.pendingBytes+=ww.byteLength}emitPending(){var ww;const Pw=Bu(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(ww=this.completeUntilUs)&&void 0!==ww?ww:this.partStartUs,this.emit({index:this.nextIndex++,bytes:Pw,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class Yu{constructor(ww,Pw,Uw,Fw){let Dw=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,jw=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=ww,this.partPlan=Pw,this.post=Uw,this.onSegmentEncoded=Fw,this.journal=Dw,this.onMuxFailed=jw,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new uw,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(ww){this.clock.noteArrival(ww)}recordingMs(ww){return this.clock.recordingMs(ww)}requestCut(){this.cutRequested=!0}needsKeyFrame(ww){const Pw=null===this.segment?0:(ww-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||Pw>=this.segmentDurationMs))&&(this.pendingCutUs=ww);const Uw=this.keyFrameMissed||this.pendingCutUs===ww;return this.cutRequested=!1,this.keyFrameMissed=!1,Uw}onChunk(ww,Pw,Uw){if(null!==Pw&&void 0!==Pw&&Pw.decoderConfig&&(this.decoderConfig=Pw.decoderConfig),null!==this.pendingCutUs&&ww.timestamp>=this.pendingCutUs){if("key"!==ww.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(ww.timestamp,Uw),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const Fw=this.segment;if(null===Fw.journalHeader)return Fw.mp4.add(ww,this.decoderConfig),ww.byteLength;const Dw=new Uint8Array(ww.byteLength);return ww.copyTo(Dw),Fw.mp4.addData(Dw,ww.type,ww.timestamp,this.decoderConfig),Fw.chunkTimestampsUs.push(ww.timestamp),Fw.unjournaled.push({recordingId:Fw.journalHeader.recordingId,segmentId:Fw.journalId,index:Fw.chunkCount++,timestampUs:ww.timestamp,key:"key"===ww.type,data:Dw}),performance.now()-Fw.lastJournalMs>=250&&this.journalChunks(Fw),ww.byteLength}openSegment(ww,Pw){const Uw=this.nextJournalId++,Fw=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:Uw,containerCodec:Pw.containerCodec,codec:Pw.codec,width:Pw.width,height:Pw.height,fps:Pw.fps,decoderConfig:this.decoderConfig,firstTimestampUs:ww,epochOffsetMs:this.clock.epochOffsetMs}:null,Dw=[],uw=new zu(this.partPlan,ww,(uw=>{this.postPart(Uw,Pw,ww,uw,null===Fw?null:Dw)}),(()=>{var ww;(null===(ww=this.segment)||void 0===ww?void 0:ww.journalId)===Uw&&this.requestCut()})),jw=this.partPlan.keyframeIntervalMs/1e3*.9,pw=new fu(Pw.containerCodec,ww,1/Pw.fps,jw,(ww=>{uw.addFragment(ww)}));return this.post({type:"videoSegmentOpened",journalId:Uw}),{mp4:pw,parts:uw,format:Pw,journalId:Uw,journalHeader:Fw,unjournaled:[],chunkTimestampsUs:Dw,chunkCount:0,lastJournalMs:performance.now()}}postPart(ww,Pw,Uw,Fw,Dw){const{width:uw,height:jw,codec:pw,fps:ow}=Pw,{startMs:Lw}=function(ww,Pw,Uw,Fw){const Dw=ww/1e3+Uw;return{startMs:Dw,endMs:Dw+Pw/1e3+1e3/Fw}}(Uw,0,this.clock.epochOffsetMs,ow),{completeUntilUs:Kw}=Fw,tw=null===Kw?Lw:this.recordingMs(Kw),ew=Fw.bytes.buffer,Qw=null===Dw||null===Kw?null:function(ww,Pw){let Uw=0,Fw=ww.length;for(;Uw<Fw;){const Dw=Uw+Fw>>1;ww[Dw]<Pw?Uw=Dw+1:Fw=Dw}return Uw}(Dw,Kw);this.post({type:"videoPart",journalId:ww,index:Fw.index,bytes:ew,meta:{startMs:Lw,endMs:tw,width:uw,height:jw,codec:pw},completeUntilUs:Kw,completeUntilIndex:Qw},[ew])}journalChunks(ww){const Pw=ww.journalHeader;null!==this.journal&&null!==Pw&&0!==ww.unjournaled.length&&(Pw.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...Pw},ww.unjournaled),ww.unjournaled=[],ww.lastJournalMs=performance.now())}closeSegment(ww){const Pw=this.segment;this.segment=null,this.pendingCutUs=null,null!==Pw&&(ww&&this.onSegmentEncoded(),this.journalChunks(Pw),this.finishing=this.finishing.then((async()=>{let ww=null;try{await Pw.mp4.finish()}catch(Uw){ww=Uw}Pw.parts.finish(),this.post({type:"videoSegmentClosed",journalId:Pw.journalId,parts:Pw.parts.partCount}),null!==ww&&(console.error("Failed to finish a session replay video segment.",ww),this.onMuxFailed(ww instanceof Error?ww.message:String(ww)))})).catch((ww=>{console.error("Failed to close a session replay video segment.",ww)})))}whenFinished(){return this.finishing}}function Su(ww,Pw){return null!==ww&&Pw>=ww}class iu{constructor(ww,Pw,Uw,Fw,Dw){let uw=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=ww,this.cssSize=Uw,this.post=Fw,this.encoderPreference=Dw,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new xw,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new qw(function(ww){const Pw=dw.map((Pw=>Hw(ww,Pw)));let Uw=Pw.length-1;for(;Uw>0&&Pw[Uw].maxFps===Pw[Uw-1].maxFps&&Pw[Uw].maxMacroblocks===Pw[Uw-1].maxMacroblocks;)Uw--;return Uw}(ww)),this.limiter=new zw(ww.maxFps),this.captureFps=ww.maxFps,this.segmenter=new Yu(ww.segmentDurationMs,Pw,Fw,(()=>{this.encoderFailures=0}),uw,(ww=>{this.stopVideo(`Muxer failed: ${ww}`)})),this.still=new Qw(Fw),this.stats=this.emptyStats()}handleFrame(ww,Pw,Uw){const Fw=performance.now();try{this.stats.deliveredFrames++;const Dw=ww.timestamp/1e3;if(this.segmenter.noteFrameArrival(Dw),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(Dw))return void this.stats.droppedForFpsCap++;if(this.still.offer(ww,this.segmenter.recordingMs(ww.timestamp)),null===Uw)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(Pw),this.noteCaptureFps(Uw,Fw),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Su(this.rebuildDueMs,Fw)||Su(this.fpsRebuildDueMs,Fw)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=Su(this.rebuildDueMs,Fw)?null:this.rebuildDueMs,this.fpsRebuildDueMs=Su(this.fpsRebuildDueMs,Fw)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,ww)}finally{ww.close();const Pw=performance.now()-Fw;this.stats.workerBusyMs+=Pw,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,Pw),this.maybePostStats(Fw)}}resize(ww){0!==ww.width&&0!==ww.height&&(this.cssSize=ww,this.scheduleRebuildIfSizeChanged())}updateHealth(ww,Pw){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const Uw=this.quality.getLevelIndex(),Fw=this.levelLimits().maxMacroblocks,Dw=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:ww,pingMs:Pw});if(this.backpressureDropsSinceHealth=0,Dw){const{maxFps:ww,maxMacroblocks:Pw}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:ww,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(ww),this.quality.getLevelIndex()<Uw?this.rebuildDueMs=performance.now()+2e3:(null===this.active||Pw!==Fw||ww<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(ww){return this.hidden=ww,ww?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(ww){this.suspended=!0;const Pw=this.operations.then(ww).catch((ww=>{console.error("Session replay encoder operation failed.",ww)})).finally((()=>{this.operations===Pw&&(this.suspended=!1)}));return this.operations=Pw,Pw}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var ww;null===(ww=this.active)||void 0===ww||ww.encoder.close(),this.active=null}async drainAndCloseSegment(){const ww=this.active;null===ww||await async function(ww,Pw){let Uw;const Fw=new Promise((ww=>{Uw=setTimeout((()=>{ww(!1)}),Pw)}));try{return await Promise.race([ww.then((()=>!0)),Fw])}finally{clearTimeout(Uw)}}(ww.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(ww,"flush timed out")}encode(ww,Pw){const Uw=this.segmenter.needsKeyFrame(Pw.timestamp)||Pw.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;Uw&&(this.lastKeyframeUs=Pw.timestamp);const Fw=this.scaleToEncoder(ww,Pw);try{ww.encoder.encode(Fw,{keyFrame:Uw})}catch(Dw){return void(Dw instanceof DOMException&&("InvalidStateError"===Dw.name||"EncodingError"===Dw.name)?this.failEncoder(ww,Dw.message):++this.refusedFrames>=30?this.failEncoder(ww,`refused 30 frames in a row: ${String(Dw)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",Dw))}finally{Fw!==Pw&&Fw.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(ww,Pw){let Uw=Pw;if(!this.scalerFailed)try{Uw=this.scaler.scale(Pw,ww.size)}catch(Fw){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",Fw)}return Uw.displayWidth===ww.size.width&&Uw.displayHeight===ww.size.height||(ww.sentMismatchedFrame=!0),Uw}onEncoderOutput(ww,Pw,Uw){const Fw=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(ww,Pw,{containerCodec:Uw.candidate.containerCodec,codec:Uw.candidate.config.codec,width:Uw.size.width,height:Uw.size.height,fps:Uw.fps}),this.stats.workerBusyMs+=performance.now()-Fw}noteBackingSize(ww){null!==this.backingSize&&Mw(this.backingSize,ww)||(this.backingSize=ww,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(ww,Pw){this.captureFps=ww,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=Pw+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(ww){return!Mw(ww.size,this.targetSize())||ww.maxMacroblocks!==this.levelLimits().maxMacroblocks||ww.fps!==this.encodeFps()}targetSize(){var ww;return function(ww,Pw,Uw){const Fw=Pw.width*Pw.height<ww.width*ww.height?Pw:ww;let Dw=mw(Math.max(Fw.width,64)),uw=mw(Math.max(Fw.height,64));if(fw({width:Dw,height:uw})>Uw){const ww=Dw,Pw=uw;for(Dw=mw(Dw*Math.sqrt(16*Uw*16/(Dw*uw))),uw=mw(Dw*Pw/ww);fw({width:Dw,height:uw})>Uw;)Dw-=2,uw=mw(Dw*Pw/ww)}return{width:Dw,height:uw}}(this.cssSize,null!==(ww=this.backingSize)&&void 0!==ww?ww:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||Mw(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const ww=performance.now(),Pw=this.encodeFps(),Uw=this.targetSize(),{maxMacroblocks:Fw}=this.levelLimits(),Dw=Fw/this.config.maxMacroblocks,uw=function(ww){const Pw={width:ww.width,height:ww.height,bitrate:ww.bitrate,framerate:ww.maxFps},Uw=[],Fw=[ww.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],Dw=ww.preferQualityLatency?kw:iw;for(const uw of Fw)for(const ww of Yw)for(const Fw of Sw)for(const jw of Dw)Uw.push({config:{...Pw,codec:ww,hardwareAcceleration:uw,bitrateMode:Fw,latencyMode:jw,avc:{format:"avc"}},containerCodec:"avc"});return Uw.push({config:{...Pw,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),Uw}({...Uw,bitrate:Math.round(Bw(this.config,Uw,Dw)*Pw/this.config.maxFps),maxFps:Pw,...this.encoderPreference});let jw=null,pw=0;for(let tw=this.firstViableCandidate;tw<uw.length&&null===jw;tw++){const ww=await VideoEncoder.isConfigSupported(uw[tw].config).catch((ww=>(console.warn("VideoEncoder.isConfigSupported threw.",uw[tw].config,ww),null)));null!==ww&&void 0!==ww&&ww.supported&&(jw=uw[tw],pw=tw,this.firstViableCandidate=tw)}if(null===jw)return void this.markUnavailable(`No supported encoder config at ${Uw.width}x${Uw.height}`);const ow=new VideoEncoder({output:(ww,Pw)=>{this.onEncoderOutput(ww,Pw,Lw)},error:ww=>{this.failEncoder(Lw,ww.message)}}),Lw={encoder:ow,candidates:uw,candidateIndex:pw,candidate:jw,size:Uw,fps:Pw,maxMacroblocks:Fw,sentMismatchedFrame:!1};this.active=Lw,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=Su(this.rebuildDueMs,ww)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{ow.configure(jw.config)}catch(Kw){return void this.failEncoder(Lw,Kw instanceof Error?Kw.message:String(Kw))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return Hw(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(ww,Pw){console.error("Session replay encoder failed.",ww.candidate.config,Pw),this.active===ww&&(this.active=null,"closed"!==ww.encoder.state&&ww.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(ww,Pw,Uw){var Fw;let Dw=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const uw=null===(Fw=ww[Pw])||void 0===Fw?void 0:Fw.config.hardwareAcceleration;if(!("prefer-hardware"===uw&&Uw||"no-preference"!==uw&&Dw))return Pw+1;for(let jw=Pw+1;jw<ww.length;jw++)if(ww[jw].config.hardwareAcceleration!==uw)return jw;return ww.length}(ww.candidates,ww.candidateIndex,ww.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${Pw}`))}stopVideo(ww){if(this.unavailable)return;const Pw=this.active;this.active=null,null!==Pw&&"closed"!==Pw.encoder.state&&Pw.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(ww)}markUnavailable(ww){console.warn(`Session replay video stopped: ${ww}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:ww})}))}maybePostStats(ww){var Pw,Uw,Fw,Dw;const uw=ww-this.statsWindowStartMs;if(uw<5e3)return;const jw=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:uw,qualityLevel:this.quality.getLevelIndex(),codec:null!==(Pw=null===jw||void 0===jw?void 0:jw.candidate.config.codec)&&void 0!==Pw?Pw:null,hardwareAcceleration:null!==(Uw=null===jw||void 0===jw?void 0:jw.candidate.config.hardwareAcceleration)&&void 0!==Uw?Uw:null,encodeWidth:null!==(Fw=null===jw||void 0===jw?void 0:jw.size.width)&&void 0!==Fw?Fw:0,encodeHeight:null!==(Dw=null===jw||void 0===jw?void 0:jw.size.height)&&void 0!==Dw?Dw:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=ww}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let ku=null,xu=null,Gu=0;function vu(ww){let Pw=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(ww,{transfer:Pw})}self.onmessage=ww=>{const Pw=ww.data;if("stillsInit"!==Pw.type)if(null===xu)switch(Pw.type){case"init":ku=new iu(Pw.videoConfig,Pw.partPlan,Pw.cssSize,vu,Pw.encoderPreference,Pw.journalRecordingId&&Aw.supported?{recordingId:Pw.journalRecordingId,journal:new Aw}:null);break;case"frame":if(null===ku){console.warn("Session replay video worker got a frame before its pipeline started"),Pw.image.close();break}!function(ww,Pw,Uw,Fw,Dw){if(Pw instanceof VideoFrame)return void ww.handleFrame(Pw,Fw,Dw);let uw;try{uw=new VideoFrame(Pw,{timestamp:Uw})}catch(jw){return 0===Gu++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",jw),void(30===Gu&&ww.stopVideo(`Bitmap frames keep failing: ${jw instanceof Error?jw.message:String(jw)}`))}finally{Pw.close()}Gu=0,ww.handleFrame(uw,Fw,Dw)}(ku,Pw.image,Pw.timestampUs,Pw.ip,Pw.captureFps);break;case"resize":ku.resize(Pw.cssSize);break;case"health":ku.updateHealth(Pw.gameFps,Pw.pingMs);break;case"hidden":ku.setHidden(Pw.hidden);break;case"flush":ku.flushSegment();break;case"cut":ku.cutAtNextFrame();break;case"gameJoined":ku.gameJoined()}else!function(ww,Pw){switch(Pw.type){case"frame":Pw.image instanceof ImageBitmap?ww.handleFrame(Pw.image,Pw.timestampUs,Pw.captureFps):Pw.image.close();break;case"hidden":ww.setHidden(Pw.hidden);break;case"flush":case"cut":case"gameJoined":ww.flush()}}(xu,Pw);else xu=new Ew(Pw.plan,vu)}})();', "Worker", void 0, Uw.p + "sessionReplayVideo.worker.87e7e1a3.worker.js")
    }

    function tP(ww) {
      return Math.max(2, 2 * Math.floor(ww / 2))
    }

    function eP(ww) {
      return Math.ceil(ww.width / 16) * Math.ceil(ww.height / 16)
    }
    class QP {
      constructor(ww) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / ww
      }
      setMaxFps(ww) {
        const Pw = 1e3 / ww;
        this.nextDueMs += Pw - this.intervalMs, this.intervalMs = Pw
      }
      shouldKeep(ww) {
        return !(ww < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = ww - this.nextDueMs > this.intervalMs ? ww + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class hP {
      constructor(ww, Pw, Uw) {
        this.budgetMsPerSecond = ww, this.minFps = Pw, this.smoothedCostMs = Uw
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(ww) {
        const Pw = this.paused ? .5 : .05;
        this.smoothedCostMs += (ww - this.smoothedCostMs) * Pw
      }
      maxFps(ww) {
        return this.paused ? .1 : Math.min(ww, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class EP {
      static isSupported() {
        const ww = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== ww && "requestFrame" in ww.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(ww, Pw, Uw) {
        this.onFrame = Pw, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = ww.captureStream(0);
        const Fw = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in Fw ? Fw : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Uw), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const ww of this.stream.getTracks()) ww.stop();
        this.video.srcObject = null
      }
    }
    class ZP {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.worker = ww, this.grab = Fw, this.events = Dw, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = Uw.msPerSecond, this.frameCostFloorMs = Uw.frameCostFloorMs, this.budget = new hP(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = Pw, this.captureFps = this.budgetedFps(), this.frameLimiter = new QP(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(ww) {
        if (this.stop(), this.render = ww, "stream" === this.grab.path) {
          const Pw = new EP(ww.canvas, (ww => {
            this.onStreamFrame(ww)
          }), (ww => {
            this.stream === Pw && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ww instanceof Error?ww.message:String(ww)}`))
          }));
          this.stream = Pw
        }
      }
      stop() {
        var ww;
        this.render = null, this.pendingGrab = null, null === (ww = this.stream) || void 0 === ww || ww.close(), this.stream = null
      }
      setMaxFps(ww) {
        this.wantedFps = ww, this.applyFps()
      }
      onAfterRender() {
        const ww = performance.timeOrigin + performance.now(),
          Pw = this.render;
        if (null === Pw) return;
        const Uw = performance.now();
        if (null !== this.pendingGrab) {
          if (Uw - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(ww)) return;
        const Fw = {
          startMs: Uw,
          timestampUs: Math.round(1e3 * ww),
          ip: {
            width: Pw.canvas.width,
            height: Pw.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, Fw) : "bitmap" === this.grab.path ? this.grabBitmap(Pw.canvas, Fw) : this.grabVideoFrame(Pw.canvas, Fw)
      }
      requestStreamFrame(ww, Pw) {
        this.pendingGrab = Pw;
        try {
          ww.request()
        } catch (Uw) {
          return this.pendingGrab = null, void this.grabFailed(Uw)
        }
        Pw.syncMs = performance.now() - Pw.startMs
      }
      grabVideoFrame(ww, Pw) {
        let Uw;
        try {
          Uw = new VideoFrame(ww, {
            timestamp: Pw.timestampUs
          })
        } catch (Fw) {
          return void this.grabFailed(Fw)
        }
        this.deliver(Uw, Pw), this.recordCost(Math.max(2 * (performance.now() - Pw.startMs), this.frameCostFloorMs))
      }
      grabBitmap(ww, Pw) {
        const Uw = this.grab.cssSize(),
          Fw = function(ww, Pw, Uw) {
            const Fw = Pw.width * Pw.height < ww.width * ww.height ? Pw : ww;
            let Dw = tP(Math.max(Fw.width, 64)),
              uw = tP(Math.max(Fw.height, 64));
            if (eP({
                width: Dw,
                height: uw
              }) > Uw) {
              const ww = Dw,
                Pw = uw;
              for (Dw = tP(Dw * Math.sqrt(16 * Uw * 16 / (Dw * uw))), uw = tP(Dw * Pw / ww); eP({
                  width: Dw,
                  height: uw
                }) > Uw;) Dw -= 2, uw = tP(Dw * Pw / ww)
            }
            return {
              width: Dw,
              height: uw
            }
          }(0 === Uw.width ? Pw.ip : Uw, Pw.ip, this.grab.maxMacroblocks);
        this.pendingGrab = Pw, createImageBitmap(ww, {
          resizeWidth: Fw.width,
          resizeHeight: Fw.height,
          resizeQuality: "low"
        }).then((ww => {
          this.pendingGrab === Pw ? (this.pendingGrab = null, this.deliverMeasured(ww, Pw)) : ww.close()
        }), (ww => {
          this.pendingGrab === Pw && (this.pendingGrab = null, this.grabFailed(ww))
        })), Pw.syncMs = performance.now() - Pw.startMs
      }
      onStreamFrame(ww) {
        const Pw = this.pendingGrab;
        if (null === Pw) return;
        this.pendingGrab = null;
        const Uw = performance.now();
        let Fw;
        try {
          Fw = new VideoFrame(ww, {
            timestamp: Pw.timestampUs
          })
        } catch (Dw) {
          return void this.grabFailed(Dw)
        }
        Pw.syncMs += performance.now() - Uw, this.deliverMeasured(Fw, Pw)
      }
      deliverMeasured(ww, Pw) {
        const Uw = performance.now();
        this.deliver(ww, Pw), this.recordCost(Math.max(Pw.syncMs + performance.now() - Uw, this.frameCostFloorMs))
      }
      deliver(ww, Pw) {
        const Uw = {
          type: "frame",
          image: ww,
          timestampUs: Pw.timestampUs,
          ip: Pw.ip,
          captureFps: Pw.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(Uw, [ww])
        } catch (Fw) {
          return ww.close(), void this.grabFailed(Fw)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(ww) {
        this.budget.record(ww), this.applyFps()
      }
      grabFailed(ww) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", ww);
        !(ww instanceof DOMException && "InvalidStateError" === ww.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${ww instanceof Error?ww.message:String(ww)}`))
      }
      applyFps() {
        const ww = this.budgetedFps();
        if (ww === this.captureFps) return;
        this.captureFps = ww, this.frameLimiter.setMaxFps(ww);
        const Pw = this.budgetMsPerSecond > 0 && this.budget.paused;
        Pw !== this.paused && (this.paused = Pw, this.events.pausedChanged(Pw, this.budget.averageCostMs), Pw && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var gP = Uw(1644);
    class WP {
      constructor(ww) {
        this.events = ww, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var ww;
        const Pw = (0, gP.eb)().gameRender();
        if (null === Pw || Pw.canvas === this.canvas) return Pw;
        const Uw = null !== this.canvas;
        return this.canvas = Pw.canvas, this.observe(Pw.canvas, null !== (ww = Pw.contextEvents) && void 0 !== ww ? ww : Pw.canvas), Uw ? this.events.onCanvasSwapped(Pw) : this.events.onFirstCanvas(Pw), Pw
      }
      stop() {
        var ww, Pw;
        null === (ww = this.resizeObserver) || void 0 === ww || ww.disconnect(), null === (Pw = this.listeners) || void 0 === Pw || Pw.abort()
      }
      observe(ww, Pw) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: Uw
        } = this.listeners;
        Pw.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: Uw
        }), Pw.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: Uw
        });
        const Fw = ww.getBoundingClientRect();
        this.size = {
          width: Math.round(Fw.width),
          height: Math.round(Fw.height)
        }, this.resizeObserver = new ResizeObserver((ww => {
          const Pw = ww[ww.length - 1].contentRect,
            Uw = {
              width: Math.round(Pw.width),
              height: Math.round(Pw.height)
            };
          0 !== Uw.width && 0 !== Uw.height && (this.size = Uw, this.events.onResized(Uw))
        })), this.resizeObserver.observe(ww)
      }
    }
    const nP = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      sP = 12e4;
    class aP extends Error {
      constructor(ww, Pw) {
        super(Pw), this.reason = ww
      }
    }
    class AP {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.access = ww, this.uploadToken = Pw, this.transport = Uw, this.callbacks = Fw, this.options = Dw, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(ww) {
        return this.segments.has(ww)
      }
      open(ww, Pw) {
        this.segments.set(ww, {
          journalId: ww,
          sequence: Pw,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(ww, Pw) {
        const Uw = this.segments.get(ww);
        if (void 0 !== Uw) {
          Uw.parts.push(Pw), Uw.bytes += Pw.bytes.byteLength, !Uw.cut && null === Uw.totalParts && Uw.bytes > this.options.maxHeldBytes / 2 && (Uw.cut = !0, this.callbacks.cut());
          for (const ww of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(ww, "byteCap"), this.downUntilMs = this.options.nowMs() + sP
          }
          this.pump()
        }
      }
      close(ww, Pw) {
        const Uw = this.segments.get(ww);
        void 0 !== Uw && (Uw.totalParts = Pw, this.pump())
      }
      forget(ww) {
        this.segments.delete(ww)
      }
      releaseAll() {
        for (const ww of this.segments.values()) ww.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: ww.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let ww = 0;
        for (const Pw of this.segments.values()) ww += Pw.bytes;
        return ww
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let Pw = this.nextWork(); null !== Pw; Pw = this.nextWork()) try {
            await this.advance(Pw)
          } catch (ww) {
            const Uw = ww instanceof aP ? ww.reason : "unreachable",
              Fw = "unreachable" === Uw || "refused" === Uw;
            console.warn(`Session replay part joiner failed on video segment ${Pw.sequence}; uploading ${Fw?"every held segment":"it"} straight to storage.`, ww), "unreachable" === Uw && (this.downUntilMs = this.options.nowMs() + sP);
            for (const Dw of Fw ? [...this.segments.values()] : [Pw]) this.handBack(Dw, Uw)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const ww of this.segments.values())
          if (ww.sentParts < ww.parts.length || ww.totalParts === ww.parts.length) return ww;
        return null
      }
      async advance(ww) {
        if (ww.sentParts < ww.parts.length) return this.expectHeld(await this.sendPart(ww, ww.parts[ww.sentParts])), void ww.sentParts++;
        for (let Pw = 0; this.owns(ww.journalId); Pw++) {
          const Uw = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: ww.sequence,
            parts: ww.parts.length
          })));
          if (!this.owns(ww.journalId)) return;
          if ("stored" === Uw.outcome && Uw.stored.parts === ww.parts.length) return this.segments.delete(ww.journalId), void this.callbacks.stored(ww.journalId, ww.sequence, Uw.stored);
          if ("missing" !== Uw.outcome || Pw >= 2) throw this.failure(Uw);
          for (const Pw of Uw.parts) {
            if (!this.owns(ww.journalId)) return;
            const Uw = ww.parts[Pw];
            if (void 0 === Uw) throw new aP("missing", `the joiner asked for part ${Pw} of ${ww.parts.length}`);
            this.expectHeld(await this.sendPart(ww, Uw))
          }
        }
      }
      sendPart(ww, Pw) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: ww.sequence,
          index: Pw.index,
          meta: {
            ...Pw.meta,
            startMs: Math.round(Pw.meta.startMs),
            endMs: Math.round(Pw.meta.endMs)
          },
          completeUntilUs: Pw.completeUntilUs
        }, Pw.bytes)))
      }
      expectHeld(ww) {
        if ("buffered" !== ww.outcome) throw this.failure(ww)
      }
      failure(ww) {
        if ("refused" === ww.outcome) return this.refused = !0, new aP("refused", `refused: ${ww.reason}`);
        const Pw = "stored" === ww.outcome ? "shortStored" : "missing" === ww.outcome ? "missing" : "closed";
        return new aP(Pw, `answered ${ww.outcome}`)
      }
      async request(ww) {
        for (let Uw = 1;; Uw++) {
          try {
            return await ww()
          } catch (Pw) {
            if (Uw >= 3) throw Pw
          }
          await this.options.wait(1e3 * 2 ** (Uw - 1))
        }
      }
      handBack(ww, Pw) {
        this.segments.delete(ww.journalId) && (this.stats.handBacks[Pw]++, this.callbacks.handBack(ww.journalId, ww.sequence, ww.parts, ww.totalParts))
      }
    }
    const lP = zw.c;
    class dP {
      constructor(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = ww, this.uploadToken = Pw, this.nextTelemetrySequence = Uw, this.queuedDomAfter = Fw, this.nowMs = Dw, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(ww, Pw, Uw, Fw, Dw) {
        const uw = this.segment(ww, Pw, Uw, Fw);
        if (void 0 === Dw) return void this.request(uw, 0);
        const jw = Dw.then((() => {
          this.stopped || this.segments.get(qP(ww, Pw)) !== uw || uw.requested || this.request(uw, 0), this.videoDue === jw && (this.videoDue = null)
        }));
        this.videoDue = jw
      }
      async takeDom(ww) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, ww);
        const Pw = this.dom;
        if ((null === Pw || void 0 === Pw ? void 0 : Pw.sequence) !== ww) return;
        this.dom = null;
        const Uw = await Pw.upload;
        return void 0 !== Uw && HP(Uw, this.nowMs()) ? Uw.upload : void 0
      }
      async get(ww, Pw, Uw, Fw, Dw) {
        const uw = this.segment(ww, Pw, Uw, Dw),
          jw = uw.requests.find((ww => Fw >= ww.first && Fw < ww.end));
        if (void 0 === this.valid(uw, Fw) && void 0 !== jw) {
          const ww = await jw.answer.catch((() => null));
          if (null !== ww && "rejected" in ww) return ww
        }
        let pw = this.valid(uw, Fw);
        if (void 0 === pw) {
          const ww = await this.request(uw, Fw).answer;
          if ("rejected" in ww) return ww;
          pw = ww[0]
        }
        return pw
      }
      takeTelemetry(ww) {
        const Pw = this.telemetry;
        if ((null === Pw || void 0 === Pw ? void 0 : Pw.sequence) === ww) return this.telemetry = null, HP(Pw.held, this.nowMs()) ? Pw.held.target : void 0
      }
      peek(ww, Pw, Uw) {
        const Fw = this.segments.get(qP(ww, Pw));
        return void 0 === Fw ? void 0 : this.valid(Fw, Uw)
      }
      expire(ww, Pw, Uw) {
        const Fw = this.segments.get(qP(ww, Pw)),
          Dw = null === Fw || void 0 === Fw ? void 0 : Fw.held.get(Uw);
        if (void 0 !== Fw && void 0 !== Dw)
          for (const [uw, jw] of Fw.held) jw.expiresAtMs <= Dw.expiresAtMs && Fw.held.delete(uw)
      }
      stop() {
        this.stopped = !0
      }
      forget(ww, Pw) {
        this.segments.delete(qP(ww, Pw))
      }
      segment(ww, Pw, Uw, Fw) {
        const Dw = qP(ww, Pw);
        let uw = this.segments.get(Dw);
        return void 0 === uw && (uw = {
          kind: ww,
          sequence: Pw,
          contentType: Uw,
          slots: Fw,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(Dw, uw)), uw
      }
      valid(ww, Pw) {
        const Uw = ww.held.get(Pw);
        return void 0 !== Uw && HP(Uw, this.nowMs()) ? Uw.target : void 0
      }
      telemetryToAskFor() {
        const ww = this.nextTelemetrySequence(),
          Pw = this.telemetry;
        return this.telemetryAsked === ww || null !== Pw && Pw.sequence === ww && HP(Pw.held, this.nowMs()) ? null : ww
      }
      domToAskFor() {
        var ww;
        const Pw = this.queuedDomAfter(this.domTaken);
        return null === Pw || Pw.sequence === (null === (ww = this.dom) || void 0 === ww ? void 0 : ww.sequence) ? null : Pw
      }
      request(ww, Pw) {
        const Uw = Pw < ww.slots.count ? ww.slots.count : Pw + 1,
          Fw = this.nowMs();
        ww.requested = !0;
        const Dw = "video" === ww.kind ? this.telemetryToAskFor() : null;
        null !== Dw && (this.telemetryAsked = Dw);
        const uw = "video" === ww.kind ? this.domToAskFor() : null,
          jw = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: ww.kind,
            sequence: ww.sequence,
            contentType: ww.contentType,
            parts: {
              first: Pw,
              count: Uw - Pw,
              maxBytes: ww.slots.maxBytes
            },
            ...null === Dw ? {} : {
              nextTelemetry: {
                sequence: Dw,
                maxBytes: lP
              }
            },
            ...null === uw ? {} : {
              dom: uw
            }
          });
        if (null !== uw) {
          const ww = jw.then((ww => {
            if ("rejected" in ww || void 0 === ww.domUpload) return;
            const {
              expiresInSecs: Pw,
              ...Uw
            } = ww.domUpload;
            return {
              upload: Uw,
              expiresAtMs: Fw + 1e3 * Pw
            }
          }), (() => {
            var ww;
            (null === (ww = this.dom) || void 0 === ww ? void 0 : ww.sequence) === uw.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: uw.sequence,
            upload: ww
          }
        }
        const pw = jw.then((Uw => {
            var uw, jw;
            if ("rejected" in Uw) return Uw;
            const pw = Fw + 1e3 * Uw.expiresInSecs;
            Uw.targets.forEach(((Uw, Fw) => {
              ww.held.set(Pw + Fw, {
                target: Uw,
                expiresAtMs: pw
              })
            }));
            return null !== Dw && Dw >= this.nextTelemetrySequence() && (null !== (uw = null === (jw = this.telemetry) || void 0 === jw ? void 0 : jw.sequence) && void 0 !== uw ? uw : -1) <= Dw && void 0 !== Uw.telemetryTarget && (this.telemetry = {
              sequence: Dw,
              held: {
                target: Uw.telemetryTarget,
                expiresAtMs: pw
              }
            }), Uw.targets
          })),
          ow = {
            first: Pw,
            end: Uw,
            answer: pw
          };
        ww.requests.push(ow);
        const Lw = () => {
          ww.requests.splice(ww.requests.indexOf(ow), 1), null !== Dw && this.telemetryAsked === Dw && (this.telemetryAsked = null)
        };
        return pw.then(Lw, Lw), ow
      }
    }

    function HP(ww, Pw) {
      return ww.expiresAtMs - 6e4 > Pw
    }

    function qP(ww, Pw) {
      return `${ww}:${Pw}`
    }
    const MP = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function mP(ww) {
      return new Promise((Pw => {
        const Uw = () => {
            clearTimeout(Fw), window.removeEventListener("online", Uw), Pw()
          },
          Fw = setTimeout(Uw, ww);
        window.addEventListener("online", Uw)
      }))
    }
    const fP = ["video", "dom"],
      BP = "video",
      zP = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      YP = "an earlier part of its segment was dropped",
      SP = new Set([403, 408, 409, 429]),
      iP = new Set(["RequestTimeout", "IncompleteBody"]);
    class kP {
      constructor(ww, Pw, Uw, Fw) {
        this.transport = ww, this.uploadToken = Pw, this.options = Uw, this.callbacks = Fw, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new dP(ww, Pw, (() => {
          var ww;
          return null !== (ww = this.nextSequence.get("telemetry")) && void 0 !== ww ? ww : 0
        }), (ww => {
          const Pw = this.queue.find((Pw => "dom" === Pw.kind && Pw.sequence > ww));
          return void 0 === Pw ? null : {
            sequence: Pw.sequence,
            byteLength: Pw.bytes.byteLength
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
        return this.queue.map((ww => {
          let {
            kind: Pw,
            sequence: Uw,
            meta: Fw
          } = ww;
          return {
            kind: Pw,
            sequence: Uw,
            meta: Fw
          }
        }))
      }
      openSegment(ww, Pw, Uw, Fw) {
        const Dw = this.takeSequence(ww);
        return this.prefetchTargets(ww, Dw, Pw, Uw, Fw), Dw
      }
      prefetchTargets(ww, Pw, Uw, Fw, Dw) {
        this.stopped || this.targets.prefetch(ww, Pw, Uw, Fw, Dw)
      }
      peekTarget(ww, Pw, Uw) {
        return this.targets.peek(ww, Pw, Uw)
      }
      closeSegment(ww, Pw) {
        this.targets.forget(ww, Pw), ww === BP && this.brokenSegments.delete(Pw)
      }
      enqueue(ww) {
        var Pw, Uw, Fw;
        const Dw = null !== (Pw = null !== (Uw = null === (Fw = ww.part) || void 0 === Fw ? void 0 : Fw.sequence) && void 0 !== Uw ? Uw : ww.sequence) && void 0 !== Pw ? Pw : null;
        if (this.stopped) return this.callbacks.onDropped(ww, "uploader stopped", Dw), null;
        if (null !== Dw && ww.kind === BP && this.brokenSegments.has(Dw)) return this.callbacks.onDropped(ww, YP, Dw), null;
        "still" === ww.kind && this.removeQueued(ww.kind);
        const uw = {
            ...ww,
            sequence: null !== Dw && void 0 !== Dw ? Dw : this.takeSequence(ww.kind)
          },
          jw = this.queue.findIndex(((Pw, Uw) => (Uw > 0 || !this.uploadInFlight) && zP[Pw.kind] > zP[ww.kind]));
        return this.queue.splice(-1 === jw ? this.queue.length : jw, 0, uw), this.queuedBytes += ww.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(uw) ? uw.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const ww of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= ww.bytes.byteLength, this.callbacks.onDropped(ww, "uploader stopped", ww.sequence)
      }
      takeSequence(ww) {
        var Pw;
        const Uw = null !== (Pw = this.nextSequence.get(ww)) && void 0 !== Pw ? Pw : 0;
        return this.nextSequence.set(ww, Uw + 1), Uw
      }
      removeQueued(ww) {
        for (let Pw = this.queue.length - 1; Pw >= (this.uploadInFlight ? 1 : 0); Pw--)
          if (this.queue[Pw].kind === ww) {
            const [ww] = this.queue.splice(Pw, 1);
            this.queuedBytes -= ww.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const ww of fP)
          for (const Pw of [!1, !0])
            for (let Uw = this.uploadInFlight ? 1 : 0; Uw < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const Fw = this.queue[Uw];
              if (Fw.kind !== ww || !0 === Fw.dropLast && !Pw) {
                Uw++;
                continue
              }
              const [Dw] = this.queue.splice(Uw, 1);
              this.queuedBytes -= Dw.bytes.byteLength, this.callbacks.onDropped(Dw, "backlog over cap", Dw.sequence), this.segmentBroken(Dw)
            }
      }
      segmentBroken(ww) {
        if (void 0 !== ww.part && ww.kind === BP) {
          this.brokenSegments.add(ww.sequence);
          for (let Pw = this.queue.length - 1; Pw >= (this.uploadInFlight ? 1 : 0); Pw--) {
            const Uw = this.queue[Pw];
            Uw.kind === BP && void 0 !== Uw.part && Uw.sequence === ww.sequence && (this.queue.splice(Pw, 1), this.queuedBytes -= Uw.bytes.byteLength, this.callbacks.onDropped(Uw, YP, Uw.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const ww = this.queue[0];
            this.uploadInFlight = !0;
            const Pw = await this.upload(ww);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ww.bytes.byteLength, "uploaded" !== Pw.type ? (this.callbacks.onDropped(ww, Pw.reason, ww.sequence), this.segmentBroken(ww), "refused" !== Pw.type || this.stopped || "telemetry" !== ww.kind || (console.warn(`Session replay uploads refused (${Pw.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(Pw.reason))) : this.callbacks.onUploaded(ww, ww.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(ww) {
        let Pw = null,
          Uw = 0;
        for (let Dw = 1;; Dw++) {
          try {
            if (null === Pw) {
              const Uw = await this.requestTarget(ww);
              if ("rejected" in Uw) {
                if (!Uw.retryable) return {
                  type: "refused",
                  reason: Uw.reason
                };
                throw new Error(`rejected for now: ${Uw.reason}`)
              }
              Pw = Uw
            }
            try {
              "put" === Pw.type ? await this.transport.put(Pw.url, ww.bytes, ww.contentType, Pw.ifNoneMatch) : await this.transport.post(Pw.target, ww.bytes, ww.contentType)
            } catch (Fw) {
              if (Fw instanceof wP.e && null !== Fw.status && Fw.status < 500 && !SP.has(Fw.status) && (null === Fw.storageCode || !iP.has(Fw.storageCode))) return console.warn(`Session replay ${ww.kind} segment ${ww.sequence} refused by storage:`, Fw), {
                type: "dropped",
                reason: Fw.message
              };
              throw Fw
            }
            return {
              type: "uploaded"
            }
          } catch (Fw) {
            const Dw = Fw instanceof Error ? Fw.message : String(Fw),
              uw = void 0 === ww.part ? "" : ` part ${ww.part.index}`;
            if (console.warn(`Session replay ${ww.kind} segment ${ww.sequence}${uw} upload failed:`, Fw), Fw instanceof wP.e && (403 === Fw.status && (Pw = null, void 0 !== ww.part && this.targets.expire(ww.kind, ww.sequence, ww.part.index)), ++Uw >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: Dw
            }
          }
          const uw = Math.min(3e4, this.options.baseBackoffMs * 2 ** (Dw - 1));
          if (await this.options.wait(uw * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(ww) {
        const {
          part: Pw
        } = ww;
        if (void 0 !== Pw) {
          const Uw = await this.targets.get(ww.kind, ww.sequence, ww.contentType, Pw.index, Pw.slots);
          return "rejected" in Uw ? Uw : {
            type: "post",
            target: Uw
          }
        }
        const Uw = "dom" === ww.kind ? await this.targets.takeDom(ww.sequence) : void 0;
        if (void 0 !== Uw) return {
          type: "put",
          url: Uw.uploadUrl,
          ifNoneMatch: Uw.ifNoneMatch
        };
        const Fw = "telemetry" === ww.kind && ww.bytes.byteLength <= lP ? this.targets.takeTelemetry(ww.sequence) : void 0;
        if (void 0 !== Fw) return {
          type: "post",
          target: Fw
        };
        const Dw = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: ww.kind,
          sequence: ww.sequence,
          contentType: ww.contentType,
          byteLength: ww.bytes.byteLength
        });
        return "rejected" in Dw ? Dw : {
          type: "put",
          url: Dw.uploadUrl,
          ifNoneMatch: Dw.ifNoneMatch
        }
      }
    }

    function xP(ww) {
      return 8 + ww
    }
    class GP {
      constructor(ww, Pw, Uw, Fw, Dw) {
        let uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = ww, this.slots = Pw, this.manifest = Uw, this.journal = Fw, this.cut = Dw, this.joiner = uw, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(ww, Pw) {
        switch (ww.type) {
          case "videoSegmentOpened": {
            var Uw, Fw;
            if (null !== (Uw = this.joiner) && void 0 !== Uw && Uw.accepting) {
              var Dw;
              const Pw = this.uploader.takeSequence("video");
              this.joiner.open(ww.journalId, Pw), this.openJournalId = ww.journalId, null === (Dw = this.journal) || void 0 === Dw || Dw.videoQueued(ww.journalId, Pw);
              break
            }
            const uw = this.uploader.openSegment("video", "video/mp4", this.slots, Pw);
            this.segments.set(ww.journalId, {
              sequence: uw,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = ww.journalId, null === (Fw = this.journal) || void 0 === Fw || Fw.videoQueued(ww.journalId, uw);
            break
          }
          case "videoPart": {
            var uw;
            if (null !== (uw = this.joiner) && void 0 !== uw && uw.owns(ww.journalId)) {
              const {
                index: Pw,
                bytes: Uw,
                meta: Fw,
                completeUntilUs: Dw,
                completeUntilIndex: uw
              } = ww;
              this.joiner.addPart(ww.journalId, {
                index: Pw,
                bytes: Uw,
                meta: Fw,
                completeUntilUs: Dw,
                completeUntilIndex: uw
              });
              break
            }
            const Pw = this.segments.get(ww.journalId);
            void 0 !== Pw && this.enqueuePart(ww.journalId, Pw.sequence, ww);
            break
          }
          case "videoSegmentClosed": {
            var jw;
            if (null !== (jw = this.joiner) && void 0 !== jw && jw.owns(ww.journalId)) {
              var pw;
              if (this.openJournalId === ww.journalId && (this.openJournalId = null), ww.parts > 0) this.joiner.close(ww.journalId, ww.parts);
              else this.joiner.forget(ww.journalId), null === (pw = this.journal) || void 0 === pw || pw.videoSettled(ww.journalId);
              break
            }
            const Pw = this.segments.get(ww.journalId);
            if (void 0 === Pw) break;
            Pw.totalParts = ww.parts, this.openJournalId === ww.journalId && (this.openJournalId = null), this.maybeDone(ww.journalId, Pw);
            break
          }
        }
      }
      joinedStored(ww, Pw, Uw) {
        this.manifest.setVideoSegment(Pw, Uw.meta, null), this.storedWhole.set(Pw, ww)
      }
      joinedHandedBack(ww, Pw, Uw, Fw) {
        const Dw = {
          sequence: Pw,
          settledParts: 0,
          totalParts: Fw,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(ww, Dw), this.uploader.prefetchTargets("video", Pw, "video/mp4", this.slots);
        for (const uw of Uw) this.enqueuePart(ww, Pw, uw)
      }
      enqueuePart(ww, Pw, Uw) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: Uw.bytes,
          meta: {
            type: "video",
            meta: Uw.meta,
            journalId: ww,
            index: Uw.index,
            completeUntilUs: Uw.completeUntilUs,
            completeUntilIndex: Uw.completeUntilIndex
          },
          part: {
            sequence: Pw,
            index: Uw.index,
            slots: this.slots
          }
        })
      }
      landed(ww, Pw) {
        if (null !== ww.completeUntilUs && ww.meta.endMs > ww.meta.startMs) {
          var Uw, Fw;
          const Dw = this.segments.get(ww.journalId);
          void 0 !== Dw && (Dw.landedParts = ww.index + 1), this.manifest.setVideoSegment(Pw, ww.meta, ww.index + 1), null === (Uw = this.journal) || void 0 === Uw || Uw.videoPartLanded(ww.journalId, {
            partsLanded: ww.index + 1,
            completeUntilUs: ww.completeUntilUs,
            meta: ww.meta
          }, null !== (Fw = ww.completeUntilIndex) && void 0 !== Fw ? Fw : 0)
        }
        this.settled(ww)
      }
      dropped(ww) {
        this.settled(ww), ww.journalId === this.openJournalId && ww.journalId !== this.cutJournalId && (this.cutJournalId = ww.journalId, this.cut())
      }
      listed(ww, Pw) {
        if (null !== Pw)
          for (const [Fw, Dw] of this.segments) Dw.sequence === ww && (Dw.listedParts = Math.max(Dw.listedParts, Pw), this.maybeDone(Fw, Dw));
        else {
          const Pw = this.storedWhole.get(ww);
          var Uw;
          void 0 !== Pw && (this.storedWhole.delete(ww), null === (Uw = this.journal) || void 0 === Uw || Uw.videoSettled(Pw))
        }
      }
      settled(ww) {
        const Pw = this.segments.get(ww.journalId);
        void 0 !== Pw && (Pw.settledParts++, this.maybeDone(ww.journalId, Pw))
      }
      maybeDone(ww, Pw) {
        if (null === Pw.totalParts || Pw.settledParts < Pw.totalParts) return;
        const Uw = Pw.listedParts >= Pw.landedParts;
        var Fw, Dw;
        Pw.uploaded || (Pw.uploaded = !0, this.uploader.closeSegment("video", Pw.sequence), Uw || null === (Fw = this.journal) || void 0 === Fw || Fw.videoUploaded(ww));
        Uw && (this.segments.delete(ww), null === (Dw = this.journal) || void 0 === Dw || Dw.videoSettled(ww))
      }
    }
    var vP = Uw(5975),
      CP = Uw(7280),
      yP = Uw(7256);
    const RP = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (OP = 64, cP = qw.j, 9 + OP * xP(cP))
    };
    var OP, cP;
    const TP = {
        msPerSecond: uw.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: uw.desktop.captureFrameCostFloorMs
      },
      JP = {
        count: 1,
        maxBytes: RP.maxBytes
      };
    class VP {
      constructor(ww, Pw) {
        this.deps = ww, this.videoStatus = Pw, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new WP({
          onFirstCanvas: ww => {
            void 0 === ww.noVideo ? this.attachToCanvas(ww) : (0, CP.l)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = ww.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: ww => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== ww.noVideo ? this.videoUnavailable(ww.noVideo) : null !== this.capture && (this.capture.start(ww), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: ww => {
            this.postToWorker({
              type: "resize",
              cssSize: ww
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
      attachToCanvas(ww) {
        const Pw = this.deps.videoConfig;
        let Uw = null,
          Fw = "video";
        if ("recorded_stills" === this.videoStatus ? (Uw = () => {
            this.startStills(ww)
          }, Fw = "stills") : "no_game" === this.videoStatus && null !== Pw && (Uw = () => {
            this.startVideo(ww, Pw), this.setVideoStatus("not_filmed", null)
          }), null !== Uw) try {
          Uw()
        } catch (Dw) {
          console.warn(`Session replay couldn't start its ${Fw}; recording DOM and events without it.`, Dw), this.videoUnavailable(`${Fw} couldn't start: ${Dw instanceof Error?Dw.message:String(Dw)}`)
        }
      }
      startVideo(ww, Pw) {
        var Uw, Fw, Dw;
        const uw = new KP,
          jw = (0, qw.l)(Pw),
          pw = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          ow = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => Lw), pw),
          Lw = new GP(this.deps.uploader, jw, this.deps.manifest, this.deps.journal, pw, ow);
        this.beginCapture(uw, Lw), this.joiner = ow, this.deps.debug.joiner = null !== (Uw = null === ow || void 0 === ow ? void 0 : ow.stats) && void 0 !== Uw ? Uw : null;
        const Kw = (0, yw.getOperatingSystem)(),
          tw = (0, Cw.b)();
        this.postToWorker({
          type: "init",
          videoConfig: Pw,
          partPlan: {
            ...jw,
            partDurationMs: Pw.partDurationMs,
            keyframeIntervalMs: Pw.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: Pw.softwareEncoderPlatforms.includes(Kw),
            preferQualityLatency: "ios" === Kw
          },
          journalRecordingId: null !== (Fw = null === (Dw = this.deps.journal) || void 0 === Dw ? void 0 : Dw.recordingId) && void 0 !== Fw ? Fw : null
        });
        const ew = function(ww, Pw, Uw, Fw) {
          const Dw = Fw && ww.streamGrabEngines.includes(Uw) ? "stream" : ww.videoFrameGrabPlatforms.includes(Pw) ? "videoFrame" : "bitmap";
          return {
            path: Dw,
            frameCostFloorMs: Math.max(ww.captureFrameCostFloorMs, "stream" === Dw ? 2.5 : 0, "ios" === Pw ? 3.5 : 0)
          }
        }(Pw, Kw, tw, EP.isSupported() && !ww.renderer.endsWith("webgpu"));
        this.capture = new ZP(uw, Pw.maxFps, {
          msPerSecond: Pw.captureBudgetMsPerSecond,
          frameCostFloorMs: ew.frameCostFloorMs
        }, {
          path: ew.path,
          maxMacroblocks: Pw.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ww => {
            this.endVideo(), this.videoStopped("stopped_error", ww)
          },
          pausedChanged: yP.k
        }), this.capture.start(ww)
      }
      startStills(ww) {
        const Pw = new KP,
          Uw = new GP(this.deps.uploader, JP, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(Pw, Uw), this.postToWorker({
          type: "stillsInit",
          plan: RP
        }), this.capture = new ZP(Pw, 2, TP, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ww => {
            this.endVideo(), this.videoStopped("stopped_error", ww)
          },
          pausedChanged: yP.k
        }), this.capture.start(ww)
      }
      beginCapture(ww, Pw) {
        ww.onmessage = ww => {
          this.onWorkerMessage(ww.data, Pw)
        }, ww.onerror = Pw => {
          console.error("Session replay video worker error.", Pw.message), this.worker === ww && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${Pw.message||"it didn't load"}`))
        }, this.worker = ww, this.uploads = Pw, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(ww, Pw, Uw) {
        return new AP(ww, this.deps.recording.uploadToken, new UP(ww.url), {
          stored: (ww, Uw, Fw) => {
            Pw().joinedStored(ww, Uw, Fw), this.deps.pageExit.segmentLanded()
          },
          handBack: (ww, Uw, Fw, Dw) => {
            Pw().joinedHandedBack(ww, Uw, Fw, Dw)
          },
          cut: Uw
        }, {
          wait: mP,
          nowMs: Date.now,
          maxHeldBytes: nP[this.deps.platformType]
        })
      }
      onWorkerMessage(ww, Pw) {
        var Uw, Fw, Dw, uw;
        switch (ww.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), Pw.onWorkerMessage(ww, "videoSegmentOpened" === ww.type ? null === (Uw = this.deps.dom()) || void 0 === Uw ? void 0 : Uw.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(ww, document.hidden);
            break;
          case "stats":
            Dw = this.deps.debug, uw = ww.stats, Dw.workerStats.push(uw), Dw.workerStats.length > 120 && Dw.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(ww.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = ww.level, null === (Fw = this.capture) || void 0 === Fw || Fw.setMaxFps(ww.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, mw.b)(),
              level: ww.level,
              maxFps: ww.maxFps,
              reason: ww.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${ww.level} (${ww.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(ww.reason)
        }
      }
      videoUnavailable(ww) {
        var Pw, Uw;
        null === (Pw = this.capture) || void 0 === Pw || Pw.stop(), this.capture = null, null === (Uw = this.worker) || void 0 === Uw || Uw.terminate(), this.worker = null, this.videoStopped("stopped_error", ww)
      }
      videoStopped(ww, Pw) {
        (0, CP.l)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = Pw, "stopped_error" === ww && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ww, Pw))
      }
      setVideoStatus(ww, Pw) {
        this.videoStatus = ww, (0, CP.l)(ww) || (0, vP.l)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, yP.o)(ww, Pw)
      }
      maybeLogStats(ww) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const Pw = Math.round(1e3 * ww.encodedFrames / ww.windowMs);
        console.warn(`Session replay stats: ${Pw} fps encoded, ${ww.encodeWidth}x${ww.encodeHeight} ${ww.hardwareAcceleration}`)
      }
      onCellular() {
        (0, CP.l)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var ww;
        null === (ww = this.capture) || void 0 === ww || ww.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const Pw = this.worker;
        this.worker = null, setTimeout((() => {
          null === Pw || void 0 === Pw || Pw.terminate()
        }), 15e3)
      }
      postToWorker(ww) {
        var Pw;
        null === (Pw = this.worker) || void 0 === Pw || Pw.postMessage(ww)
      }
    }
    const rP = 3 * zw.c / 4,
      IP = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var XP = Uw(42451);
    const NP = {
        count: 1,
        maxBytes: qw.j
      },
      bP = "image/jpeg";
    class wU {
      constructor(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zw.d;
        this.uploader = ww, this.manifest = Pw, this.relay = Uw, this.keepalive = Fw, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(ww, Pw) {
        let {
          bytes: Uw,
          small: Fw,
          atMs: Dw
        } = ww;
        const uw = Uw.byteLength <= NP.maxBytes ? Uw : Fw;
        null !== uw && (this.latest = {
          bytes: uw,
          small: Fw,
          atMs: Dw
        }, Pw && this.upload())
      }
      upload() {
        var ww, Pw;
        const Uw = this.latest;
        if (this.stopped || null === Uw || Uw.atMs <= (null !== (ww = null === (Pw = this.queued) || void 0 === Pw ? void 0 : Pw.atMs) && void 0 !== ww ? ww : -1 / 0)) return;
        const Fw = this.takeSequence();
        this.queued = {
          atMs: Uw.atMs,
          sequence: Fw
        }, this.uploader.enqueue({
          kind: "still",
          contentType: bP,
          bytes: Uw.bytes,
          meta: {
            type: "still",
            atMs: Uw.atMs,
            sequence: Fw
          },
          part: {
            sequence: Fw,
            index: 0,
            slots: NP
          }
        })
      }
      landed(ww) {
        this.manifest.setStill(ww.atMs, ww.sequence), this.uploader.closeSegment("still", ww.sequence)
      }
      dropped(ww) {
        this.uploader.closeSegment("still", ww.sequence)
      }
      beacon() {
        var ww, Pw, Uw, Fw;
        const Dw = this.latest;
        if (this.stopped || null === Dw || Dw.atMs <= (null !== (ww = null === (Pw = this.manifest.contents.still) || void 0 === Pw ? void 0 : Pw.atMs) && void 0 !== ww ? ww : -1 / 0)) return;
        const uw = (null === (Uw = this.queued) || void 0 === Uw ? void 0 : Uw.atMs) === Dw.atMs ? this.queued : null;
        if (null !== uw && this.keepalive.isInFlight(bP)) return void this.manifest.setStill(Dw.atMs, uw.sequence);
        const jw = null !== (Fw = null === uw || void 0 === uw ? void 0 : uw.sequence) && void 0 !== Fw ? Fw : this.nextSequence,
          pw = this.uploader.peekTarget("still", jw, 0);
        if (void 0 !== pw)
          for (const ow of [Dw.bytes, Dw.small])
            if (null !== ow && this.sendBeacon(pw, ow)) return null === uw && this.takeSequence(), void this.manifest.setStill(Dw.atMs, jw)
      }
      sendBeacon(ww, Pw) {
        var Uw, Fw;
        const Dw = null !== (Uw = null === (Fw = this.relay) || void 0 === Fw ? void 0 : Fw.beacon({
          method: "POST",
          url: ww.url,
          fields: ww.fields
        }, Pw, bP, this.keepalive)) && void 0 !== Uw ? Uw : null;
        if (null !== Dw) return Dw;
        const {
          form: uw,
          byteLength: jw
        } = (0, XP.l)(ww, Pw, bP);
        return this.keepalive.sendUploadBeacon(ww.url, uw, jw)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const ww = this.nextSequence++;
        return this.prefetchNext(), ww
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, bP, NP)
      }
    }
    var PU = Uw(7265),
      UU = Uw(42458),
      FU = Uw(42460),
      DU = Uw(42470),
      uU = Uw(9460),
      jU = Uw(9469);

    function pU(ww) {
      return 50 * Math.floor(ww / 50)
    }
    class oU {
      constructor() {
        this.writer = new uU.b((0, mw.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(ww, Pw, Uw) {
        null !== ww && (this.setActionBits(ww.getActionBits(), (0, mw.b)()), this.setPointerLocked(ww.isPointerLocked(), (0, mw.b)()), this.unsubscribers.push(ww.onKey(((ww, Pw, Fw, Dw, uw, jw) => {
          const pw = (0, jU.i)(ww);
          uw || !Uw ? this.writer.writeKey(pU(jw), pw, Pw, Fw, Dw) : 0 !== pw && null === (0, jU.k)(ww) && this.writer.writeKey(pU(jw), 0, Pw, Fw, Dw)
        })), ww.onActions(((ww, Pw) => {
          this.setActionBits(ww, Pw)
        })), ww.onPointerLock(((ww, Pw) => {
          this.setPointerLocked(ww, Pw)
        })))), this.unsubscribers.push((0, gP.X)((() => {
          const ww = (0, gP.k)();
          this.writer.writeFrame((0, mw.b)() - ww, ww), this.framesSinceFpsSample++, Pw()
        })))
      }
      writeState(ww, Pw) {
        this.writer.writeState((0, mw.b)(), {
          backingWidth: ww.canvas.width,
          backingHeight: ww.canvas.height,
          cssWidth: ww.cssWidth,
          cssHeight: ww.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: ww.renderer,
          pingMs: ww.pingMs,
          hidden: Pw,
          qualityLevel: ww.qualityLevel
        })
      }
      writeEvent(ww) {
        this.writer.writeEvent((0, mw.b)(), ww)
      }
      sampleFps() {
        const ww = performance.now(),
          Pw = ww - this.lastFpsSampleMs,
          Uw = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = ww, this.framesSinceFpsSample = 0, 0 === Uw || Pw <= 0 ? null : 1e3 * Uw / Pw
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const ww = this.writer.chunkStartMs,
          Pw = (0, mw.b)(),
          Uw = this.writer.takeChunk(Pw);
        return 0 !== this.actionBits && this.writer.writeActions(Pw, this.actionBits), this.pointerLocked && this.writer.writeEvent(Pw, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: Uw,
          startMs: ww,
          endMs: Pw
        }
      }
      stop() {
        for (const ww of this.unsubscribers) ww();
        this.unsubscribers = []
      }
      setPointerLocked(ww, Pw) {
        ww !== this.pointerLocked && (this.pointerLocked = ww, this.writer.writeEvent(Pw, ww ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(ww, Pw) {
        ww !== this.actionBits && (this.actionBits = ww, this.writer.writeActions(pU(Pw), ww))
      }
    }
    var LU = Uw(42476);
    class KU {
      constructor(ww, Pw) {
        var Uw;
        this.recording = ww, this.telemetry = new oU, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const Fw = Pw.dryRun ? null : null !== (Uw = ww.partJoiner) && void 0 !== Uw ? Uw : null,
          Dw = null === Fw ? null : (0, bw.k)(FP(Fw)),
          jw = Pw.dryRun ? new XP.e : new XP.h((0, Bw.d)().segmentUploadUrl, {
            relay: Dw
          }),
          pw = Pw.dryRun ? function(ww) {
            var Pw, Uw, Fw, Dw;
            const jw = uw[ww],
              pw = Vw("replayLowMemoryFps");
            return {
              ...jw,
              maxFps: null !== (Pw = Vw("replayMaxFps")) && void 0 !== Pw ? Pw : jw.maxFps,
              maxMacroblocks: null !== (Uw = Vw("replayMaxMacroblocks")) && void 0 !== Uw ? Uw : jw.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (Fw = Vw("replayCaptureBudgetMs")) && void 0 !== Fw ? Fw : jw.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (Dw = Vw("replayCaptureCostFloorMs")) && void 0 !== Dw ? Dw : jw.captureFrameCostFloorMs,
              softwareEncoderPlatforms: rw("replayEncoder", "software", "hardware", jw.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: rw("replayGrab", "videoFrame", "bitmap", jw.videoFrameGrabPlatforms),
              streamGrabEngines: Iw(jw.streamGrabEngines),
              lowMemoryVideo: null === pw ? jw.lowMemoryVideo : {
                ...jw.lowMemoryVideo,
                maxFps: pw
              }
            }
          }(Pw.platformType) : ww.videoConfig && (Lw = ww.videoConfig, Kw = Pw.platformType, {
            ...uw[Kw],
            ...Lw
          });
        var Lw, Kw;
        const tw = (0, CP.b)(pw);
        this.videoConfig = pw && (0, CP.h)(pw), (0, vP.l)((0, CP.l)(tw) ? "video" : "dom_only", ww), this.manifest = new xw(ww.recordingId, ww.uploadToken, !Pw.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: ww.expiresAtMs - 6e4,
          onSend: ww => {
            var Pw;
            null === (Pw = this.journal) || void 0 === Pw || Pw.manifestSent(ww)
          },
          onListed: ww => {
            let {
              list: Pw,
              value: Uw
            } = ww;
            var Fw, Dw;
            if ("videoSegments" === Pw) null === (Fw = this.video.uploads) || void 0 === Fw || Fw.listed(Uw.sequence, null !== (Dw = Uw.parts) && void 0 !== Dw ? Dw : null);
            else if ("telemetrySegments" === Pw) {
              var uw;
              null === (uw = this.journal) || void 0 === uw || uw.telemetrySettled(Uw.sequence)
            } else {
              var jw;
              null === (jw = this.journal) || void 0 === jw || jw.domSettled(Uw.sequence)
            }
          }
        }), !Pw.dryRun && DU.b.supported && (this.journal = new jP(new DU.b, ww, this.manifest.contents, (0, Bw.d)())), this.debug = function() {
          const ww = {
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
          return window.sessionReplayDebug = ww, ww
        }(), this.uploader = new kP(jw, ww.uploadToken, {
          ...MP,
          maxBacklogBytes: IP[Pw.platformType],
          wait: mP
        }, {
          onUploaded: (ww, Pw) => {
            var Uw;
            this.debug.uploadedBytesByKind[ww.kind] = (null !== (Uw = this.debug.uploadedBytesByKind[ww.kind]) && void 0 !== Uw ? Uw : 0) + ww.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ww.meta, Pw, ww.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (ww, Pw, Uw) => {
            var Fw;
            if (console.warn(`Session replay dropped a ${ww.kind} segment: ${Pw}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ww.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Fw = this.video.uploads) || void 0 === Fw || Fw.dropped(ww.meta);
            else if ("still" === ww.meta.type) this.stills.dropped(ww.meta);
            else if ("telemetry" === ww.meta.type && null !== Uw) {
              var Dw;
              null === (Dw = this.journal) || void 0 === Dw || Dw.telemetrySettled(Uw)
            } else if ("dom" === ww.meta.type && null !== Uw) {
              var uw;
              null === (uw = this.journal) || void 0 === uw || uw.domSettled(Uw)
            }
          },
          onStopped: ww => {
            this.stop(`uploads refused: ${ww}`)
          }
        }), this.stills = new wU(this.uploader, this.manifest, Dw), this.pageExit = new pP({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var ww, Pw;
            null === (ww = this.dom) || void 0 === ww || ww.cut(), null === (Pw = this.dom) || void 0 === Pw || Pw.cutAfterNextBatch()
          },
          postToWorker: ww => {
            this.video.postToWorker(ww)
          },
          writeEvent: ww => {
            this.telemetry.writeEvent(ww)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var ww;
            null === (ww = this.video.joiner) || void 0 === ww || ww.releaseAll()
          }
        }), this.video = new VP({
          recording: ww,
          videoConfig: this.videoConfig,
          joinerAccess: Fw,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: Pw.dryRun ? {
            logStats: !0 === Ow.h.getItem("replayLogStats")
          } : Jw,
          platformType: Pw.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, tw);
        const ew = Pw.dryRun ? function() {
          var ww;
          const Pw = null !== (ww = (0, Tw.f)() ? Rw.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ww ? ww : Ow.h.getItem("replayPostHogHost");
          return "string" === typeof Pw && Pw.length > 0 ? {
            apiHost: Pw,
            projectApiKey: "dry-run"
          } : null
        }() : ww.posthog;
        if (this.ownFpsMonitor = null === ew ? new LU.d({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, ow.l.subscribe("sessionReplayLowFps", (ww => {
            let {
              low: Pw
            } = ww;
            this.isStopped || this.onLowFps(Pw)
          })), ow.l.subscribe("sessionReplayStayProgress", (ww => {
            !this.isStopped && this.manifest.updateCurrentStay(ww) && this.manifest.sendSoon()
          })), ow.l.subscribe("sessionReplayGameQuit", (ww => {
            let {
              reasons: Pw,
              gameName: Uw
            } = ww;
            Pw.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(Uw) && this.pageExit.sendManifest()
          })), null !== Pw.currentGame && (this.listStay(Pw.currentGame), ow.l.Kt("sessionReplayStayOpened", Pw.currentGame.gameNameWithVariation)), this.start(ww.expiresAtMs), this.dom = null, null !== ew) {
          const Uw = new dw(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: ww => this.isStopped || this.pageExit.isHiding || document.hidden && !ww
          }, this.journal, new Hw.c, Pw.dryRun ? null : new vw(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = Uw, (0, yP.e)({
            recording: ww,
            posthog: ew,
            videoStatus: this.video.videoStatus,
            dryRun: Pw.dryRun,
            timelineJournal: this.journal,
            onDomBatch: ww => {
              Uw.add(ww)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.videoConfig) || void 0 === Pw ? void 0 : Pw.manifestIntervalMs) && void 0 !== ww ? ww : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(ww) {
        const {
          lobbyName: Pw,
          ...Uw
        } = ww;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Pw ? Uw : {
          ...Uw,
          lobbyName: Pw
        })
      }
      gameJoined(ww) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(ww), ow.l.Kt("sessionReplayStayOpened", ww.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(ww, Pw) {
        this.isStopped || (this.manifest.addCreatorGrant(ww, Pw), this.manifest.send())
      }
      onLowFps(ww) {
        this.lowFpsOpen = ww, ww && this.manifest.flagCurrentGame("lowFps")
      }
      start(ww) {
        const Pw = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var ww;
          this.flushTelemetry(), null === (ww = this.dom) || void 0 === ww || ww.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, ww - Date.now() - 6e4))), this.pageExit.listen(Pw), this.telemetry.attach((0, FU.e)(), (() => {
          var ww;
          null === (ww = this.video.capture) || void 0 === ww || ww.onAfterRender()
        }), (0, jw.v)(this.recording));
        for (const Uw of ["error", "unhandledrejection"]) window.addEventListener(Uw, (ww => {
          (0, UU.b)(ww) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: Pw
        });
        (0, CP.d)((() => {
          this.video.onCellular()
        }), Pw), null !== this.journal && (0, PU.e)(Pw)
      }
      stop(ww) {
        var Pw, Uw;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${ww}`), this.debug.stoppedReason = ww, this.lifetime.abort();
          for (const ww of this.timers) clearTimeout(ww);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, yP.q)(), this.telemetry.stop(), this.flushTelemetry(), null === (Pw = this.dom) || void 0 === Pw || Pw.cut(), null === (Uw = this.dom) || void 0 === Uw || Uw.close(), this.video.endVideo(), this.manifest.send(), (0, vP.l)("events_only", this.recording)
        }
      }
      onStateTick() {
        var ww, Pw;
        const Uw = this.video.canvasWatch.check();
        if (null === Uw) return;
        const {
          cssSize: Fw
        } = this.video.canvasWatch, Dw = (0, pw.e)();
        this.telemetry.writeState({
          canvas: null !== (ww = Uw.backing) && void 0 !== ww ? ww : Uw.canvas,
          cssWidth: Fw.width,
          cssHeight: Fw.height,
          renderer: Uw.renderer,
          pingMs: Dw,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= rP && this.flushTelemetry();
        const uw = this.telemetry.sampleFps(),
          jw = document.hidden ? null : uw;
        if (null === (Pw = this.ownFpsMonitor) || void 0 === Pw || Pw.addSample(jw, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: jw,
            pingMs: Dw
          }), null !== this.video.capture) {
          const {
            averageMs: ww,
            fps: Pw,
            grabPath: Uw
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: ww,
            budgetFps: Pw,
            grabPath: Uw
          }
        }
      }
      onSegmentUploaded(ww, Pw, Uw) {
        var Fw;
        if ("video" === ww.type) null === (Fw = this.video.uploads) || void 0 === Fw || Fw.landed(ww, Pw);
        else if ("still" === ww.type) this.stills.landed(ww);
        else if ("dom" === ww.type) {
          var Dw;
          null === (Dw = this.journal) || void 0 === Dw || Dw.domLanded(Pw, ww.chunk), this.manifest.addDomSegment({
            sequence: Pw,
            ...ww.chunk
          })
        } else {
          var uw;
          null === (uw = this.journal) || void 0 === uw || uw.telemetryLanded(Pw, Uw, ww.startMs, ww.endMs), this.manifest.addTelemetrySegment(Pw, ww.startMs, ww.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: ww,
          startMs: Pw,
          endMs: Uw
        } = this.telemetry.takeChunk(), Fw = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: ww,
          meta: {
            type: "telemetry",
            startMs: Pw,
            endMs: Uw
          }
        });
        var Dw;
        null !== Fw && (null === (Dw = this.journal) || void 0 === Dw || Dw.telemetryQueued(Fw, ww, Pw, Uw));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  38277: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      i: () => Dw,
      m: () => pw,
      n: () => uw,
      q: () => jw
    });
    const Fw = 4194304,
      Dw = 16777216,
      uw = 25,
      jw = 4096,
      pw = 8192
  },
  38271: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      h: () => ow,
      j: () => Dw,
      l: () => pw,
      o: () => jw,
      r: () => Kw,
      t: () => Lw,
      w: () => tw
    });
    var Fw = Uw(38277);
    const Dw = "/v1/part",
      uw = "/v1/finish",
      jw = "/v1/release",
      pw = "/v1/relay",
      ow = Fw.e,
      Lw = 6e4,
      Kw = 15e3;

    function tw(ww) {
      return Math.ceil(ww / 16384 * 1e3)
    }
  },
  9460: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => qw,
      c: () => Mw
    });
    var Fw = Uw(9469);
    const Dw = 827609666,
      uw = 2,
      jw = 1,
      pw = 13,
      ow = 1,
      Lw = 2,
      Kw = 3,
      tw = 4,
      ew = 5,
      Qw = 7,
      hw = 19,
      Ew = 6,
      Zw = 7,
      gw = 7,
      Ww = 1,
      nw = 2,
      sw = 4,
      aw = 65535,
      Aw = 10,
      lw = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      dw = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function Hw(ww) {
      return Math.max(0, Math.min(aw, Math.round(ww)))
    }
    class qw {
      constructor(ww) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(ww)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - pw
      }
      writeFrame(ww, Pw) {
        this.reserve(Qw);
        const Uw = this.view,
          Fw = this.length;
        Uw.setUint8(Fw, ow), Uw.setUint32(Fw + 1, this.timeUnits(ww), !0), Uw.setUint16(Fw + 5, Hw(100 * Pw), !0), this.length += Qw
      }
      writeState(ww, Pw) {
        this.reserve(hw);
        const Uw = this.view,
          Fw = this.length;
        Uw.setUint8(Fw, Lw), Uw.setUint32(Fw + 1, this.timeUnits(ww), !0), Uw.setUint16(Fw + 5, Hw(Pw.backingWidth), !0), Uw.setUint16(Fw + 7, Hw(Pw.backingHeight), !0), Uw.setUint16(Fw + 9, Hw(Pw.cssWidth), !0), Uw.setUint16(Fw + 11, Hw(Pw.cssHeight), !0), Uw.setUint16(Fw + 13, Hw(100 * Pw.devicePixelRatio), !0), Uw.setUint8(Fw + 15, lw.indexOf(Pw.renderer)), Uw.setUint16(Fw + 16, null === Pw.pingMs ? aw : Hw(Math.min(Pw.pingMs, aw - 1)), !0), Uw.setUint8(Fw + 18, (Pw.hidden ? 1 : 0) | (7 & Pw.qualityLevel) << 1), this.length += hw
      }
      writeEvent(ww, Pw) {
        this.reserve(Ew);
        const Uw = this.length;
        this.view.setUint8(Uw, Kw), this.view.setUint32(Uw + 1, this.timeUnits(ww), !0), this.view.setUint8(Uw + 5, dw.indexOf(Pw)), this.length += Ew
      }
      writeActions(ww, Pw) {
        this.reserve(Zw);
        const Uw = this.length;
        this.view.setUint8(Uw, tw), this.view.setUint32(Uw + 1, this.timeUnits(ww), !0), this.view.setUint16(Uw + 5, Pw, !0), this.length += Zw
      }
      writeKey(ww, Pw, Uw, Fw, Dw) {
        this.reserve(gw);
        const uw = this.length;
        this.view.setUint8(uw, ew), this.view.setUint32(uw + 1, this.timeUnits(ww), !0), this.view.setUint8(uw + 5, Pw), this.view.setUint8(uw + 6, (Uw ? Ww : 0) | (Fw ? nw : 0) | (Dw ? sw : 0)), this.length += gw
      }
      takeChunk(ww) {
        const Pw = this.buffer.slice(0, this.length);
        return this.startChunk(ww), Pw
      }
      startChunk(ww) {
        this.baseEpochMs = ww, this.view.setUint32(0, Dw, !0), this.view.setUint8(4, uw), this.view.setFloat64(5, ww, !0), this.length = pw
      }
      timeUnits(ww) {
        return Math.max(0, Math.round((ww - this.baseEpochMs) * Aw))
      }
      reserve(ww) {
        if (this.length + ww <= this.buffer.byteLength) return;
        const Pw = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(Pw).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = Pw, this.view = new DataView(Pw)
      }
    }

    function Mw(ww) {
      const Pw = new DataView(ww),
        Uw = ww.byteLength < pw ? 0 : Pw.getUint8(4);
      if (Uw < jw || Uw > uw || Pw.getUint32(0, !0) !== Dw) throw new Error(`Not a version ${jw}-${uw} replay telemetry chunk`);
      const Hw = Pw.getFloat64(5, !0),
        qw = {
          baseEpochMs: Hw,
          inputRecorded: Uw >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        Mw = ww => Hw + Pw.getUint32(ww, !0) / Aw;
      let mw = pw;
      for (; mw < ww.byteLength;) {
        const ww = Pw.getUint8(mw);
        if (ww === ow) qw.frames.push({
          atMs: Mw(mw + 1),
          cpuFrameMs: Pw.getUint16(mw + 5, !0) / 100
        }), mw += Qw;
        else if (ww === Lw) {
          var fw;
          const ww = Pw.getUint16(mw + 16, !0),
            Uw = Pw.getUint8(mw + 18);
          qw.states.push({
            atMs: Mw(mw + 1),
            backingWidth: Pw.getUint16(mw + 5, !0),
            backingHeight: Pw.getUint16(mw + 7, !0),
            cssWidth: Pw.getUint16(mw + 9, !0),
            cssHeight: Pw.getUint16(mw + 11, !0),
            devicePixelRatio: Pw.getUint16(mw + 13, !0) / 100,
            renderer: null !== (fw = lw[Pw.getUint8(mw + 15)]) && void 0 !== fw ? fw : "unknown",
            pingMs: ww === aw ? null : ww,
            hidden: 1 === (1 & Uw),
            qualityLevel: Uw >> 1 & 7
          }), mw += hw
        } else if (ww === Kw) {
          var Bw;
          qw.events.push({
            atMs: Mw(mw + 1),
            event: null !== (Bw = dw[Pw.getUint8(mw + 5)]) && void 0 !== Bw ? Bw : "none"
          }), mw += Ew
        } else if (ww === tw && qw.inputRecorded) qw.actions.push({
          atMs: Mw(mw + 1),
          bits: Pw.getUint16(mw + 5, !0)
        }), mw += Zw;
        else {
          if (ww !== ew || !qw.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ww} at byte ${mw}`);
          {
            var zw;
            const ww = Pw.getUint8(mw + 6);
            qw.keys.push({
              atMs: Mw(mw + 1),
              code: null !== (zw = Fw.e[Pw.getUint8(mw + 5)]) && void 0 !== zw ? zw : Fw.e[0],
              down: 0 !== (ww & Ww),
              bound: 0 !== (ww & nw),
              inPlay: 0 !== (ww & sw)
            }), mw += gw
          }
        }
      }
      return qw
    }
  },
  41109: ww => {
    ww.exports = function(ww, Pw, Uw, Fw) {
      var Dw = self || window;
      try {
        try {
          var uw;
          try {
            uw = new Dw.Blob([ww])
          } catch (Lw) {
            (uw = new(Dw.BlobBuilder || Dw.WebKitBlobBuilder || Dw.MozBlobBuilder || Dw.MSBlobBuilder)).append(ww), uw = uw.getBlob()
          }
          var jw = Dw.URL || Dw.webkitURL,
            pw = jw.createObjectURL(uw),
            ow = new Dw[Pw](pw, Uw);
          return jw.revokeObjectURL(pw), ow
        } catch (Lw) {
          return new Dw[Pw]("data:application/javascript,".concat(encodeURIComponent(ww)), Uw)
        }
      } catch (Lw) {
        if (!Fw) throw Error("Inline worker is not supported");
        return new Dw[Pw](Fw, Uw)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);