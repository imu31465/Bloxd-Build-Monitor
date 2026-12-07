export const id = 70;
export const ids = [70];
export const modules = {
  43566: (bb, Lb, Qb) => {
    function Yb() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Vb(bb) {
      return bb instanceof Uint8Array && (!Yb() || !Buffer.isBuffer(bb))
    }

    function Hb(bb) {
      return bb instanceof ArrayBuffer
    }

    function Sb(bb) {
      return !!Yb() && Buffer.isBuffer(bb)
    }
    var rb = Qb(43569).b,
      fb = Qb(43577).c,
      mb = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Lb.b = function(bb) {
      if (!Vb(bb) && !Hb(bb) && !Sb(bb)) throw new TypeError(mb);
      var Lb = !1,
        Qb = !1;
      Vb(bb) ? Lb = !0 : Hb(bb) && (Qb = !0, bb = new Uint8Array(bb));
      var Yb, rb, Ab, Fb = new fb(bb),
        wb = Fb.maxCompressedLength();
      if (Lb ? (Yb = new Uint8Array(wb), Ab = Fb.compressToBuffer(Yb)) : Qb ? (Yb = new ArrayBuffer(wb), rb = new Uint8Array(Yb), Ab = Fb.compressToBuffer(rb)) : (Yb = Buffer.alloc(wb), Ab = Fb.compressToBuffer(Yb)), !Yb.slice) {
        var Xb = new Uint8Array(Array.prototype.slice.call(Yb, 0, Ab));
        if (Lb) return Xb;
        if (Qb) return Xb.buffer;
        throw new Error("Not implemented")
      }
      return Yb.slice(0, Ab)
    }
  },
  43577: (bb, Lb) => {
    var Qb = new Array(15);

    function Yb(bb, Lb) {
      return 506832829 * bb >>> Lb
    }

    function Vb(bb, Lb) {
      return bb[Lb] + (bb[Lb + 1] << 8) + (bb[Lb + 2] << 16) + (bb[Lb + 3] << 24)
    }

    function Hb(bb, Lb, Qb) {
      return bb[Lb] === bb[Qb] && bb[Lb + 1] === bb[Qb + 1] && bb[Lb + 2] === bb[Qb + 2] && bb[Lb + 3] === bb[Qb + 3]
    }

    function Sb(bb, Lb, Qb, Yb, Vb) {
      return Qb <= 60 ? (Yb[Vb] = Qb - 1 << 2, Vb += 1) : Qb < 256 ? (Yb[Vb] = 240, Yb[Vb + 1] = Qb - 1, Vb += 2) : (Yb[Vb] = 244, Yb[Vb + 1] = Qb - 1 & 255, Yb[Vb + 2] = Qb - 1 >>> 8, Vb += 3),
        function(bb, Lb, Qb, Yb, Vb) {
          var Hb;
          for (Hb = 0; Hb < Vb; Hb++) Qb[Yb + Hb] = bb[Lb + Hb]
        }(bb, Lb, Yb, Vb, Qb), Vb + Qb
    }

    function rb(bb, Lb, Qb, Yb) {
      return Yb < 12 && Qb < 2048 ? (bb[Lb] = 1 + (Yb - 4 << 2) + (Qb >>> 8 << 5), bb[Lb + 1] = 255 & Qb, Lb + 2) : (bb[Lb] = 2 + (Yb - 1 << 2), bb[Lb + 1] = 255 & Qb, bb[Lb + 2] = Qb >>> 8, Lb + 3)
    }

    function fb(bb, Lb, Qb, Yb) {
      for (; Yb >= 68;) Lb = rb(bb, Lb, Qb, 64), Yb -= 64;
      return Yb > 64 && (Lb = rb(bb, Lb, Qb, 60), Yb -= 60), rb(bb, Lb, Qb, Yb)
    }

    function mb(bb, Lb, rb, mb, Ab) {
      for (var Fb = 1; 1 << Fb <= rb && Fb <= 14;) Fb += 1;
      var wb = 32 - (Fb -= 1);
      "undefined" === typeof Qb[Fb] && (Qb[Fb] = new Uint16Array(1 << Fb));
      var Xb, Gb = Qb[Fb];
      for (Xb = 0; Xb < Gb.length; Xb++) Gb[Xb] = 0;
      var Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb = Lb + rb,
        Jb = Lb,
        eb = Lb,
        Kb = !0;
      if (rb >= 15)
        for (Tb = gb - 15, ib = Yb(Vb(bb, Lb += 1), wb); Kb;) {
          Nb = 32, ab = Lb;
          do {
            if (kb = ib, sb = Nb >>> 5, Nb += 1, ab = (Lb = ab) + sb, Lb > Tb) {
              Kb = !1;
              break
            }
            ib = Yb(Vb(bb, ab), wb), lb = Jb + Gb[kb], Gb[kb] = Lb - Jb
          } while (!Hb(bb, Lb, lb));
          if (!Kb) break;
          Ab = Sb(bb, eb, Lb - eb, mb, Ab);
          do {
            for (xb = Lb, zb = 4; Lb + zb < gb && bb[Lb + zb] === bb[lb + zb];) zb += 1;
            if (Lb += zb, Ab = fb(mb, Ab, xb - lb, zb), eb = Lb, Lb >= Tb) {
              Kb = !1;
              break
            }
            Gb[Yb(Vb(bb, Lb - 1), wb)] = Lb - 1 - Jb, lb = Jb + Gb[Pb = Yb(Vb(bb, Lb), wb)], Gb[Pb] = Lb - Jb
          } while (Hb(bb, Lb, lb));
          if (!Kb) break;
          ib = Yb(Vb(bb, Lb += 1), wb)
        }
      return eb < gb && (Ab = Sb(bb, eb, gb - eb, mb, Ab)), Ab
    }

    function Ab(bb) {
      this.array = bb
    }
    Ab.prototype.maxCompressedLength = function() {
      var bb = this.array.length;
      return 32 + bb + Math.floor(bb / 6)
    }, Ab.prototype.compressToBuffer = function(bb) {
      var Lb, Qb = this.array,
        Yb = Qb.length,
        Vb = 0,
        Hb = 0;
      for (Hb = function(bb, Lb, Qb) {
          do {
            Lb[Qb] = 127 & bb, (bb >>>= 7) > 0 && (Lb[Qb] += 128), Qb += 1
          } while (bb > 0);
          return Qb
        }(Yb, bb, Hb); Vb < Yb;) Hb = mb(Qb, Vb, Lb = Math.min(Yb - Vb, 65536), bb, Hb), Vb += Lb;
      return Hb
    }, Lb.c = Ab
  },
  43569: (bb, Lb) => {
    var Qb = [0, 255, 65535, 16777215, 4294967295];

    function Yb(bb, Lb, Qb, Yb, Vb) {
      var Hb;
      for (Hb = 0; Hb < Vb; Hb++) Qb[Yb + Hb] = bb[Lb + Hb]
    }

    function Vb(bb, Lb, Qb, Yb) {
      var Vb;
      for (Vb = 0; Vb < Yb; Vb++) bb[Lb + Vb] = bb[Lb - Qb + Vb]
    }

    function Hb(bb) {
      this.array = bb, this.pos = 0
    }
    Hb.prototype.readUncompressedLength = function() {
      for (var bb, Lb, Qb = 0, Yb = 0; Yb < 32 && this.pos < this.array.length;) {
        if (bb = this.array[this.pos], this.pos += 1, (Lb = 127 & bb) << Yb >>> Yb !== Lb) return -1;
        if (Qb |= Lb << Yb, bb < 128) return Qb;
        Yb += 7
      }
      return -1
    }, Hb.prototype.uncompressToBuffer = function(bb) {
      for (var Lb, Hb, Sb, rb, fb = this.array, mb = fb.length, Ab = this.pos, Fb = 0; Ab < fb.length;)
        if (Lb = fb[Ab], Ab += 1, 0 === (3 & Lb)) {
          if ((Hb = 1 + (Lb >>> 2)) > 60) {
            if (Ab + 3 >= mb) return !1;
            Sb = Hb - 60, Hb = 1 + ((Hb = fb[Ab] + (fb[Ab + 1] << 8) + (fb[Ab + 2] << 16) + (fb[Ab + 3] << 24)) & Qb[Sb]), Ab += Sb
          }
          if (Ab + Hb > mb) return !1;
          Yb(fb, Ab, bb, Fb, Hb), Ab += Hb, Fb += Hb
        } else {
          switch (3 & Lb) {
            case 1:
              Hb = 4 + (Lb >>> 2 & 7), rb = fb[Ab] + (Lb >>> 5 << 8), Ab += 1;
              break;
            case 2:
              if (Ab + 1 >= mb) return !1;
              Hb = 1 + (Lb >>> 2), rb = fb[Ab] + (fb[Ab + 1] << 8), Ab += 2;
              break;
            case 3:
              if (Ab + 3 >= mb) return !1;
              Hb = 1 + (Lb >>> 2), rb = fb[Ab] + (fb[Ab + 1] << 8) + (fb[Ab + 2] << 16) + (fb[Ab + 3] << 24), Ab += 4
          }
          if (0 === rb || rb > Fb) return !1;
          Vb(bb, Fb, rb, Hb), Fb += Hb
        } return !0
    }, Lb.b = Hb
  },
  43548: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      SessionReplayRecorder: () => YQ
    });
    const Yb = {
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
      Vb = {
        ...Yb,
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
      Hb = {
        desktop: Yb,
        mobile: Vb,
        tablet: Vb
      };
    var Sb = Qb(4793),
      rb = Qb(4819),
      fb = Qb(30),
      mb = Qb(36793);
    const Ab = [2, 4, 9, 3],
      Fb = Sb.d,
      wb = [Fb.MouseInteraction, Fb.MouseMove, Fb.TouchMove],
      Xb = [Fb.MouseMove, Fb.MouseInteraction, Fb.Scroll, Fb.ViewportResize, Fb.Input, Fb.TouchMove, Fb.MediaInteraction, Fb.Drag],
      Gb = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function Tb(bb) {
      if ("object" !== typeof bb || null === bb || Array.isArray(bb)) return !1;
      const Lb = bb.timestamp;
      return "number" === typeof Lb && Lb > 0 && Lb <= 864e13
    }

    function kb(bb) {
      var Lb;
      return bb.type === Sb.b.IncrementalSnapshot ? null === (Lb = bb.data) || void 0 === Lb ? void 0 : Lb.source : void 0
    }
    class ib {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(bb) {
        this.eventCount++;
        const Lb = kb(bb);
        this.timestamps.push(bb.timestamp), this.active.push(function(bb) {
          var Lb;
          return Xb.includes(kb(bb)) || bb.type === Sb.b.Custom && (null === (Lb = bb.data) || void 0 === Lb ? void 0 : Lb.tag) === Sb.l.active
        }(bb));
        const Qb = function(bb) {
          var Lb;
          const Qb = bb.data;
          if (bb.type === Sb.b.Custom && "$json_ld" === (null === Qb || void 0 === Qb ? void 0 : Qb.tag)) return;
          const Yb = "string" === typeof(null === Qb || void 0 === Qb ? void 0 : Qb.href) ? Qb.href.trim() : void 0,
            Vb = "string" === typeof(null === Qb || void 0 === Qb || null === (Lb = Qb.payload) || void 0 === Lb ? void 0 : Lb.href) ? Qb.payload.href.trim() : void 0;
          return Yb || Vb || void 0
        }(bb);
        Qb && this.addUrl(Qb), Lb === Fb.MouseInteraction && Ab.includes(bb.data.type) && this.clickCount++, Lb === Fb.Input && this.keypressCount++, wb.includes(Lb) && this.mouseActivityCount++;
        const Yb = bb.data;
        if (bb.type === Sb.b.Plugin && "rrweb/console@1" === (null === Yb || void 0 === Yb ? void 0 : Yb.plugin)) {
          var Vb;
          const bb = Gb.get(null === (Vb = Yb.payload) || void 0 === Vb ? void 0 : Vb.level);
          "warn" === bb ? this.consoleWarnCount++ : "error" === bb ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(bb) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: bb,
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
      addUrl(bb) {
        const Lb = bb.slice(0, mb.p);
        this.firstUrl ??= Lb, this.urls.size < mb.l && !this.urls.has(Lb) && this.urlsLength + Lb.length <= mb.j && (this.urls.add(Lb), this.urlsLength += Lb.length)
      }
      activeMs() {
        var bb;
        const Lb = this.timestamps.map(((bb, Lb) => Lb)).sort(((bb, Lb) => this.timestamps[bb] - this.timestamps[Lb]));
        let Qb = 0,
          Yb = null,
          Vb = 0;
        for (const Sb of Lb) {
          const bb = this.timestamps[Sb],
            Lb = this.active[Sb],
            rb = !Yb || Lb && !Yb.isActive || Yb.isActive && Vb + 5e3 < bb;
          var Hb;
          if (Vb = Lb ? bb : Vb, rb) null !== (Hb = Yb) && void 0 !== Hb && Hb.isActive && (Qb += Math.max(1, Yb.end - Yb.start)), Yb = {
            start: bb,
            end: bb,
            isActive: Lb
          };
          else Yb.end = bb
        }
        return null !== (bb = Yb) && void 0 !== bb && bb.isActive && (Qb += Math.max(1, Yb.end - Yb.start)), Math.floor(Qb)
      }
    }
    const ab = mb.h / 3;
    class lb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = bb, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new ib, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get sF() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(bb) {
        const Lb = bb.events.filter(Tb),
          Qb = Lb.map((Lb => JSON.stringify([bb.windowId, Lb]) + "\n"));
        if (0 === Qb.length) return [];
        const Yb = [],
          Vb = Qb.reduce(((bb, Lb) => bb + Lb.length), 0);
        !this.sF && this.chars + Vb > this.chunkChars && Yb.push(this.finish());
        let Hb = !1;
        return Lb.forEach(((bb, Lb) => {
          const Vb = Qb[Lb];
          !this.sF && this.chars + Vb.length > this.chunkChars && (Yb.push(this.finish()), Hb = !1), Hb || (this.counter.addMessage(), Hb = !0), this.counter.addEvent(bb), this.lines.push(Vb), this.chars += Vb.length, this.startMs = Math.min(this.startMs, bb.timestamp), this.endMs = Math.max(this.endMs, bb.timestamp), this.holdsSnapshot ||= bb.type === Sb.b.FullSnapshot || bb.type === Sb.b.Meta
        })), Yb.filter((bb => null !== bb))
      }
      finish() {
        if (this.sF) return null;
        const {
          startMs: bb,
          endMs: Lb,
          counter: Qb,
          holdsSnapshot: Yb,
          chunkIndex: Vb,
          tailedChars: Hb
        } = this, Sb = {
          text: this.lines.join(""),
          startMs: bb,
          endMs: Lb,
          counter: Qb,
          holdsSnapshot: Yb,
          chunkIndex: Vb,
          tailedChars: Hb
        };
        return this.reset(), Sb
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > ab) return null;
        const bb = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, bb
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new ib, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function Nb(bb) {
      let {
        text: Lb
      } = bb;
      return Lb.length <= ab
    }

    function sb(bb) {
      const {
        text: Lb,
        startMs: Qb,
        endMs: Yb,
        counter: Vb,
        chunkIndex: Hb,
        tailedChars: Sb
      } = bb;
      return Sb !== Lb.length && Nb(bb) ? {
        chunkIndex: Hb,
        fromChar: Sb,
        text: Lb.slice(Sb),
        startMs: Qb,
        endMs: Yb,
        summary: Vb.finish(0)
      } : null
    }

    function xb(bb, Lb) {
      let {
        startMs: Qb,
        endMs: Yb,
        counter: Vb,
        holdsSnapshot: Hb
      } = bb, {
        bytes: Sb,
        inflatedBytes: rb
      } = Lb;
      return Sb.byteLength > mb.e || rb > mb.h ? (console.warn(`Session replay: dropped a ${rb}-byte page recording chunk, over the size limits`), null) : {
        bytes: Sb,
        startMs: Qb,
        endMs: Yb,
        summary: Vb.finish(rb),
        holdsSnapshot: Hb
      }
    }
    var zb = Qb(43557);
    class Pb {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.uploader = bb, this.timing = Lb, this.journal = Qb, this.packer = Yb, this.exit = Vb, this.writer = new lb, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(bb) {
        this.pack(this.writer.add(bb)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const Lb = this.journal;
        null === Lb || null !== this.tailTimer || this.writer.sF || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const bb = this.writer.takeTail();
          null !== bb && Lb.domTail(bb)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const bb = this.writer.finish();
        this.pack(null === bb ? [] : [bb])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.sF) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const bb = this.packing[this.packing.length - 1];
        return void 0 !== bb ? new Promise((Lb => {
          const Qb = bb.onQueued;
          bb.onQueued = () => {
            null === Qb || void 0 === Qb || Qb(), Lb()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(bb) {
        const Lb = bb.filter((bb => {
            const Lb = function(bb) {
              let {
                text: Lb
              } = bb;
              return Lb.length <= mb.h || (console.warn(`Session replay: dropped a page recording chunk of ${Lb.length} characters, over the size limits`), !1)
            }(bb);
            var Qb;
            Lb || (null === (Qb = this.journal) || void 0 === Qb || Qb.domTailDropped(bb.chunkIndex));
            return Lb
          })),
          Qb = this.journalWorks() && Lb.every((bb => Nb(bb))) && this.packing.every((bb => bb.journalled));
        if (this.timing.packsNow(Qb)) {
          for (const bb of Lb) this.packing.push({
            text: bb,
            packed: null,
            journalled: this.tailHolds(bb)
          });
          for (const bb of [...this.packing]) this.packHere(bb);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const Yb of Lb) {
          const bb = null === this.journal ? null : sb(Yb);
          null !== bb && this.journal.domTail(bb);
          const Lb = {
            text: Yb,
            packed: null,
            journalled: this.tailHolds(Yb)
          };
          this.packing.push(Lb), this.packer.pack(Yb.text).then((bb => {
            Lb.packed = bb, this.queuePacked()
          }), (() => {
            this.packHere(Lb), this.queuePacked()
          }))
        }
      }
      packHere(bb) {
        const Lb = this.packing.indexOf(bb);
        if (!(Lb < 0)) try {
          bb.packed ??= (0, zb.d)(bb.text.text)
        } catch (Vb) {
          var Qb, Yb;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", Vb), this.packing.splice(Lb, 1), null === (Qb = this.journal) || void 0 === Qb || Qb.domTailDropped(bb.text.chunkIndex), null === (Yb = bb.onQueued) || void 0 === Yb || Yb.call(bb)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(bb) {
        return this.journalWorks() && Nb(bb)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: bb,
            packed: Lb,
            onQueued: Qb
          } = this.packing.shift();
          this.enqueue(bb.chunkIndex, xb(bb, Lb)), null === Qb || void 0 === Qb || Qb()
        }
      }
      enqueue(bb, Lb) {
        var Qb, Yb;
        if (null === Lb) return void(null === (Yb = this.journal) || void 0 === Yb || Yb.domTailDropped(bb));
        const {
          startMs: Vb,
          endMs: Hb,
          summary: Sb,
          holdsSnapshot: rb
        } = Lb, fb = Lb.bytes.buffer, mb = {
          startMs: Vb,
          endMs: Hb,
          byteLength: fb.byteLength,
          summary: Sb
        }, Ab = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: fb,
          meta: {
            type: "dom",
            chunk: mb
          },
          dropLast: rb
        };
        if (null !== (Qb = this.exit) && void 0 !== Qb && Qb.takes(fb.byteLength)) return void this.exit.send(Ab, bb);
        const Fb = this.uploader.enqueue(Ab);
        var wb, Xb;
        null === Fb ? null === (wb = this.journal) || void 0 === wb || wb.domTailDropped(bb) : null === (Xb = this.journal) || void 0 === Xb || Xb.domQueued(Fb, fb, mb, bb)
      }
    }
    var gb = Qb(43584),
      Jb = Qb(43597),
      eb = Qb(5281),
      Kb = Qb(43589),
      pb = Qb(8512),
      Mb = Qb(43593),
      ob = Qb(43608),
      jb = Qb(43617),
      Ib = Qb(43626);

    function Eb() {
      return (0, Mb.d)().manifestUrl
    }
    const Ob = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class Bb {
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = Lb, this.sendEnabled = Qb, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Ob,
          ...Yb
        };
        const Vb = Math.round((0, Kb.b)());
        this.manifest = {
          recordingId: bb,
          startedAtMs: Vb,
          endedAtMs: Vb,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(bb, Lb, Qb) {
        const Yb = {
            sequence: bb,
            ...Lb,
            startMs: Math.round(Lb.startMs),
            endMs: Math.round(Lb.endMs),
            ...null === Qb ? {} : {
              parts: Qb
            }
          },
          Vb = this.manifest.videoSegments.findIndex((Lb => Lb.sequence === bb)); - 1 === Vb ? this.manifest.videoSegments.push(Yb) : this.manifest.videoSegments[Vb] = Yb, this.sendSoon()
      }
      setStill(bb, Lb) {
        var Qb, Yb;
        bb > (null !== (Qb = null === (Yb = this.manifest.still) || void 0 === Yb ? void 0 : Yb.atMs) && void 0 !== Qb ? Qb : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(bb),
          sequence: Lb
        }, this.sendSoon())
      }
      addTelemetrySegment(bb, Lb, Qb) {
        this.manifest.telemetrySegments.push({
          sequence: bb,
          startMs: Math.round(Lb),
          endMs: Math.round(Qb)
        }), this.sendSoon()
      }
      addDomSegment(bb) {
        this.pendingDom.add(bb), this.sendSoon(2e3)
      }
      addCreatorGrant(bb, Lb) {
        this.creatorGrants.set(bb, Lb)
      }
      gameJoined(bb) {
        this.gameLeft(), this.manifest.games.push({
          ...bb,
          joinedAtMs: Math.round((0, Kb.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(bb) {
        const Lb = this.manifest.games.at(-1);
        return !(!Lb || (null === bb ? null !== Lb.leftAtMs : Lb.gameNameWithVariation !== bb)) && (Lb.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(bb) {
        const Lb = this.manifest.games.at(-1);
        Lb && null === Lb.leftAtMs && (Lb[bb] = !0)
      }
      updateCurrentStay(bb) {
        var Lb, Qb, Yb;
        const Vb = this.manifest.games.at(-1);
        if (!Vb || null !== Vb.leftAtMs) return !1;
        const Hb = (0, pb.o)(Vb.furthestStep, bb.furthestStep),
          Sb = Math.max(null !== (Lb = Vb.unboundKeyPresses) && void 0 !== Lb ? Lb : 0, null !== (Qb = bb.unboundKeyPresses) && void 0 !== Qb ? Qb : 0);
        return (Hb !== Vb.furthestStep || Sb !== (null !== (Yb = Vb.unboundKeyPresses) && void 0 !== Yb ? Yb : 0)) && (void 0 !== Hb && (Vb.furthestStep = Hb), Sb > 0 && (Vb.unboundKeyPresses = Sb), !0)
      }
      gameLeft() {
        const bb = this.manifest.games.at(-1);
        bb && null === bb.leftAtMs && (bb.leftAtMs = Math.round((0, Kb.b)()))
      }
      sendSoon() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(bb, (() => []))
      }
      sendShortly(bb) {
        this.schedule(1e3, bb)
      }
      send() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var Lb;
        if (this.sending) return void(this.queuedSend = hb(null !== (Lb = this.queuedSend) && void 0 !== Lb ? Lb : [], bb));
        const Qb = this.prepareSend(bb);
        null !== Qb && (this.sending = !0, this.postInTurn(Qb).then((bb => {
          this.sending = !1, this.retries = "retryLater" === bb ? this.retries + 1 : 0;
          const Lb = this.queuedSend;
          null !== Lb ? (this.queuedSend = null, this.send(Lb)) : "retryLater" === bb && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: Qb
          }
          of null !== (Lb = this.prepareSend(bb)) && void 0 !== Lb ? Lb : []) {
          var Lb;
          ob.i.sendBeacon(Eb(), JSON.stringify(Qb)) || (0, jb.e)(Eb(), Qb)
        }
      }
      async postInTurn(bb) {
        for (const {
            request: Lb,
            items: Qb
          }
          of bb) {
          const bb = await (0, jb.e)(Eb(), Lb);
          if ("retryLater" === bb) return bb;
          for (const Lb of Qb) Lb.ack("uploaded" === bb);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(bb, Lb) {
        const Qb = Date.now() + bb;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= Qb) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const Yb = setTimeout((() => {
          this.send(Lb())
        }), bb);
        this.sendTimer = {
          timer: Yb,
          dueMs: Qb
        }
      }
      prepareSend(bb) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, Kb.b)());
        const Lb = this.pendingItems(bb);
        return this.options.onSend({
          ...this.manifest,
          games: Lb.flatMap((bb => "games" === bb.list ? [bb.value] : []))
        }), (0, Ib.e)(this.requestBase(this.manifest.endedAtMs), Lb)
      }
      requestBase(bb) {
        const {
          recordingId: Lb,
          startedAtMs: Qb,
          still: Yb
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: Lb,
            startedAtMs: Qb,
            endedAtMs: bb,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === Yb ? {} : {
              still: Yb
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(bb) {
        const Lb = [];
        for (const Yb of this.creatorGrants.values()) this.ackedGrants.has(Yb) || Lb.push({
          list: "creatorGrants",
          value: Yb,
          ack: () => {
            this.ackedGrants.add(Yb)
          }
        });
        for (const Yb of this.manifest.games) {
          const bb = JSON.stringify(Yb);
          this.ackedGames.get(Yb) !== bb && Lb.push({
            list: "games",
            value: {
              ...Yb
            },
            ack: () => {
              this.ackedGames.set(Yb, bb)
            }
          })
        }
        for (const Yb of this.manifest.videoSegments) this.ackedVideo.get(Yb.sequence) !== Yb && Lb.push({
          list: "videoSegments",
          value: Yb,
          ack: bb => {
            this.ackedVideo.set(Yb.sequence, Yb), bb && this.options.onListed({
              list: "videoSegments",
              value: Yb
            })
          }
        });
        const Qb = new Set;
        for (const Yb of this.manifest.telemetrySegments) Qb.add(Yb.sequence), this.ackedTelemetry.has(Yb) || Lb.push({
          list: "telemetrySegments",
          value: Yb,
          ack: bb => {
            this.ackedTelemetry.add(Yb), bb && this.options.onListed({
              list: "telemetrySegments",
              value: Yb
            })
          }
        });
        for (const Yb of this.pendingDom) Lb.push({
          list: "domSegments",
          value: Yb,
          ack: bb => {
            this.pendingDom.delete(Yb), bb && this.options.onListed({
              list: "domSegments",
              value: Yb
            })
          }
        });
        for (const Yb of hb([], bb)) Qb.has(Yb.sequence) || Lb.push({
          list: "telemetrySegments",
          value: Yb,
          ack: () => {}
        });
        return Lb
      }
    }

    function hb(bb, Lb) {
      const Qb = [...bb];
      for (const Yb of Lb) Qb.some((bb => bb.sequence === Yb.sequence)) || Qb.push({
        sequence: Yb.sequence,
        startMs: Math.round(Yb.startMs),
        endMs: Math.round(Yb.endMs)
      });
      return Qb
    }
    class tb {
      constructor(bb, Lb, Qb, Yb) {
        this.manifest = bb, this.uploader = Lb, this.journal = Qb, this.leaving = Yb
      }
      takes(bb) {
        return this.leaving() && bb <= Jb.d
      }
      send(bb, Lb) {
        var Qb;
        const Yb = this.uploader.takeSequence("dom"),
          {
            chunk: Vb
          } = bb.meta;
        null === (Qb = this.journal) || void 0 === Qb || Qb.domQueued(Yb, bb.bytes, Vb, Lb);
        const Hb = this.manifest.requestBase(Math.max(Math.round((0, Kb.b)()), Vb.endMs)),
          Sb = {
            ...Hb,
            manifest: {
              ...Hb.manifest,
              domSegments: [{
                sequence: Yb,
                ...Vb
              }]
            },
            domChunks: [(0, eb.e)(new Uint8Array(bb.bytes))]
          };
        (0, jb.e)(Eb(), Sb).then((Lb => {
          var Qb;
          "uploaded" === Lb ? null === (Qb = this.journal) || void 0 === Qb || Qb.domSettled(Yb) : this.uploader.enqueue({
            ...bb,
            sequence: Yb
          })
        }))
      }
    }
    var Cb = Qb(5125),
      qb = Qb(111),
      ub = Qb(116),
      cb = Qb(40),
      yb = Qb(6322);
    const Wb = {
      logStats: !1
    };

    function Db(bb) {
      const Lb = cb.j.getItem(bb);
      return "number" === typeof Lb && Number.isFinite(Lb) ? Lb : null
    }

    function Ub(bb, Lb, Qb, Yb) {
      const Vb = cb.j.getItem(bb);
      return Vb === Lb ? [(0, qb.getOperatingSystem)()] : Vb === Qb ? [] : Yb
    }

    function Zb(bb) {
      const Lb = cb.j.getItem("replayGrab");
      return "stream" === Lb ? [(0, Cb.b)()] : "videoFrame" === Lb || "bitmap" === Lb ? [] : bb
    }
    var nb = Qb(36791),
      vb = Qb(1497),
      Rb = Qb(43633),
      db = Qb(43642);

    function bL(bb) {
      return `replayJoiner/${bb}`
    }
    class LL {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ob.i;
        this.baseUrl = bb, this.keepalive = Lb
      }
      postPart(bb, Lb) {
        const Qb = (0, Rb.g)(bb, Lb),
          Yb = nb.q + (0, nb.v)(Qb.size);
        return this.post(nb.i, Qb, Qb.size, Yb, bb.sequence)
      }
      finish(bb) {
        const Lb = JSON.stringify(bb);
        return this.post(nb.c, Lb, (0, ob.k)(Lb), 2 * nb.q, bb.sequence)
      }
      release(bb) {
        return !this.keepalive.isInFlight(bL(bb.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${nb.o}`, JSON.stringify(bb))
      }
      async post(bb, Lb, Qb, Yb, Vb) {
        const Hb = `${this.baseUrl}${bb}`,
          Sb = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Lb,
            signal: (0, vb.w)(Yb)
          },
          rb = Qb <= ob.e ? await this.keepalive.fetch(Hb, Sb, Qb, bL(Vb)) : await fetch(Hb, Sb);
        if (!rb.ok) throw new db.d(`Part joiner ${bb} failed with ${rb.status}`, rb.status);
        return await rb.json()
      }
    }

    function QL(bb) {
      return {
        releaseUrl: `${bb.url}${nb.o}`,
        token: bb.token,
        relay: {
          url: `${bb.url}${nb.k}`,
          maxBytes: nb.f
        }
      }
    }
    var YL = Qb(6334);

    function VL(bb) {
      return {
        ...bb,
        videoSegments: [],
        telemetrySegments: [],
        games: bb.games.map((bb => ({
          ...bb
        })))
      }
    }
    class HL {
      constructor(bb, Lb, Qb, Yb) {
        var Vb;
        this.journal = bb, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: Lb.recordingId,
          uploadToken: Lb.uploadToken,
          expiresAtMs: Lb.expiresAtMs,
          nextVideoSequence: 0,
          manifest: VL(Qb),
          endpoints: Yb,
          lateUploadUntilMs: Lb.expiresAtMs + Jb.g,
          ...void 0 === Lb.partJoiner ? {} : {
            partJoiner: QL(Lb.partJoiner)
          }
        }, null === (Vb = navigator.locks) || void 0 === Vb || Vb.request((0, YL.v)(Lb.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(bb) {
        this.record.manifest = VL(bb), this.putRecording()
      }
      videoQueued(bb, Lb) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, Lb + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), bb, Lb)
      }
      videoPartLanded(bb, Lb, Qb) {
        this.landedVideo.set(bb, {
          segmentId: bb,
          ...Lb
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: bb,
          ...Lb
        }, Qb)
      }
      telemetryQueued(bb, Lb, Qb, Yb) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: bb,
          startMs: Qb,
          endMs: Yb,
          bytes: Lb
        })
      }
      videoUploaded(bb) {
        this.journal.removeVideoChunks(this.record.recordingId, bb)
      }
      videoSettled(bb) {
        this.landedVideo.delete(bb), this.journal.removeVideo(this.record.recordingId, bb)
      }
      telemetryLanded(bb, Lb, Qb, Yb) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: bb,
          startMs: Qb,
          endMs: Yb,
          bytes: Lb,
          landed: !0
        })
      }
      telemetrySettled(bb) {
        this.journal.removeTelemetry(this.record.recordingId, bb)
      }
      domQueued(bb, Lb, Qb, Yb) {
        var Vb;
        this.record.nextDomSequence = Math.max(null !== (Vb = this.record.nextDomSequence) && void 0 !== Vb ? Vb : 0, bb + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: bb,
          chunk: Qb,
          bytes: Lb
        }, Yb)
      }
      domTail(bb) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...bb
        })
      }
      domTailDropped(bb) {
        this.journal.removeDomTail(this.record.recordingId, bb)
      }
      domLanded(bb, Lb) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: bb,
          chunk: Lb,
          bytes: null
        })
      }
      domSettled(bb) {
        this.journal.removeDom(this.record.recordingId, bb)
      }
      timelineQueued(bb) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: bb.uuid,
          event: bb
        })
      }
      timelineSettled(bb) {
        this.journal.removeTimeline(this.record.recordingId, bb)
      }
      setMarker() {
        cb.j.setItem(YL.l, !0)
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
    class SL {
      constructor(bb) {
        this.deps = bb, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(bb) {
        document.addEventListener("visibilitychange", (() => {
          const bb = document.hidden;
          this.deps.writeEvent(bb ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: bb
          }), bb ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: bb
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: bb
        }), window.addEventListener("pagehide", (bb => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), bb.persisted || this.deps.releaseJoined()
        }), {
          signal: bb
        })
      }
      flushTelemetryOnExit() {
        const bb = performance.now();
        bb - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = bb)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((bb => {
          let {
            sequence: Lb,
            meta: Qb
          } = bb;
          return "telemetry" === Qb.type ? [{
            sequence: Lb,
            startMs: Qb.startMs,
            endMs: Qb.endMs
          }] : []
        }))
      }
    }
    var rL = Qb(39088),
      fL = Qb.n(rL);

    function mL() {
      return fL()('/*! For license information please see sessionReplayVideo.worker.767f08fd.worker.js.LICENSE.txt */\n(()=>{var bb={13:()=>{}},Lb={};function Qb(Yb){var Vb=Lb[Yb];if(void 0!==Vb)return Vb.exports;var Hb=Lb[Yb]={exports:{}};return bb[Yb](Hb,Hb.exports,Qb),Hb.exports}(()=>{var bb,Lb=Object.getPrototypeOf?bb=>Object.getPrototypeOf(bb):bb=>bb.__proto__;Qb.t=function(Yb,Vb){if(1&Vb&&(Yb=this(Yb)),8&Vb)return Yb;if("object"===typeof Yb&&Yb){if(4&Vb&&Yb.__esModule)return Yb;if(16&Vb&&"function"===typeof Yb.then)return Yb}var Hb=Object.create(null);Qb.r(Hb);var Sb={};bb=bb||[null,Lb({}),Lb([]),Lb(Lb)];for(var rb=2&Vb&&Yb;"object"==typeof rb&&!~bb.indexOf(rb);rb=Lb(rb))Object.getOwnPropertyNames(rb).forEach((bb=>Sb[bb]=()=>Yb[bb]));return Sb.default=()=>Yb,Qb.d(Hb,Sb),Hb}})(),Qb.d=(bb,Lb)=>{for(var Yb in Lb)Qb.o(Lb,Yb)&&!Qb.o(bb,Yb)&&Object.defineProperty(bb,Yb,{enumerable:!0,get:Lb[Yb]})},Qb.o=(bb,Lb)=>Object.prototype.hasOwnProperty.call(bb,Lb),Qb.r=bb=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(bb,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(bb,"__esModule",{value:!0})};const Yb="bloxdSessionReplayTails";const Vb=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function Hb(bb){return new Promise(((Lb,Qb)=>{bb.onsuccess=()=>{Lb(bb.result)},bb.onerror=()=>{Qb(bb.error)}}))}function Sb(bb){return new Promise(((Lb,Qb)=>{bb.oncomplete=()=>{Lb()},bb.onerror=()=>{Qb(bb.error)},bb.onabort=()=>{var Lb;Qb(null!==(Lb=bb.error)&&void 0!==Lb?Lb:new Error("IndexedDB transaction aborted"))}}))}function rb(bb){return IDBKeyRange.bound([bb],[bb,[]])}function fb(bb,Lb){return IDBKeyRange.bound([bb,Lb],[bb,Lb,[]])}class mb{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(bb){this.write(["recordings"],(Lb=>{Lb.objectStore("recordings").put(bb)}))}putVideoSequence(bb,Lb,Qb){this.write(["recordings","videoSequences"],(Yb=>{Yb.objectStore("recordings").put(bb),Yb.objectStore("videoSequences").put({recordingId:bb.recordingId,segmentId:Lb,sequence:Qb})}))}appendVideo(bb,Lb){this.write(["videoHeaders","videoChunks"],(Qb=>{Qb.objectStore("videoHeaders").put(bb);const Yb=Qb.objectStore("videoChunks");for(const bb of Lb)Yb.put(bb)}))}putVideoProgress(bb,Lb){this.write(["videoProgress","videoChunks"],(Qb=>{if(Qb.objectStore("videoProgress").put(bb),Lb>0){const{recordingId:Yb,segmentId:Vb}=bb;Qb.objectStore("videoChunks").delete(IDBKeyRange.bound([Yb,Vb,0],[Yb,Vb,Lb],!1,!0))}}))}removeVideoChunks(bb,Lb){this.write(["videoChunks"],(Qb=>{Qb.objectStore("videoChunks").delete(fb(bb,Lb))}))}removeVideo(bb,Lb){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(Qb=>{Qb.objectStore("videoHeaders").delete([bb,Lb]),Qb.objectStore("videoChunks").delete(fb(bb,Lb)),Qb.objectStore("videoSequences").delete([bb,Lb]),Qb.objectStore("videoProgress").delete([bb,Lb])}))}putTelemetry(bb){this.write(["telemetry"],(Lb=>{Lb.objectStore("telemetry").put(bb)}))}removeTelemetry(bb,Lb){this.write(["telemetry"],(Qb=>{Qb.objectStore("telemetry").delete([bb,Lb])}))}putDom(bb){this.write(["dom"],(Lb=>{Lb.objectStore("dom").put(bb)}))}queueDom(bb,Lb,Qb){this.write(["recordings","dom","domTail"],(Yb=>{Yb.objectStore("recordings").put(bb),Yb.objectStore("dom").put(Lb),Yb.objectStore("domTail").delete(fb(Lb.recordingId,Qb))}),(Yb=>{console.warn(`Session replay couldn\'t journal page recording chunk ${Lb.sequence}; a closing tab may lose it.`,Yb),this.write(["recordings","domTail"],(Yb=>{Yb.objectStore("recordings").put(bb),Yb.objectStore("domTail").delete(fb(Lb.recordingId,Qb))}))}))}putDomTail(bb){this.tailRecordings.add(bb.recordingId),this.write(["domTail"],(Lb=>{Lb.objectStore("domTail").put(bb)}))}removeDomTail(bb,Lb){this.write(["domTail"],(Qb=>{Qb.objectStore("domTail").delete(fb(bb,Lb))}))}removeDom(bb,Lb){this.write(["dom"],(Qb=>{Qb.objectStore("dom").delete([bb,Lb])}))}putTimeline(bb){this.write(["timeline"],(Lb=>{Lb.objectStore("timeline").put(bb)}))}removeTimeline(bb,Lb){0!==Lb.length&&this.write(["timeline"],(Qb=>{const Yb=Qb.objectStore("timeline");for(const Vb of Lb)Yb.delete([bb,Vb])}))}async listRecordings(){const bb=await this.open();return await Hb(bb.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(bb){const Lb=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),Qb=rb(bb.recordingId),Yb=bb=>Hb(Lb.objectStore(bb).getAll(Qb)),[Vb,Sb,fb,mb,Ab,Fb,wb,Xb]=await Promise.all([Yb("videoHeaders"),Yb("videoChunks"),Yb("videoSequences"),Yb("videoProgress"),Yb("telemetry"),Yb("dom"),Yb("domTail"),Yb("timeline")]);return{recording:bb,telemetry:Ab,dom:Fb,domTails:wb,timeline:Xb,video:Vb.map((bb=>{var Lb,Qb,Yb;return{header:bb,sequence:null!==(Lb=null===(Qb=fb.find((Lb=>Lb.segmentId===bb.segmentId)))||void 0===Qb?void 0:Qb.sequence)&&void 0!==Lb?Lb:null,progress:null!==(Yb=mb.find((Lb=>Lb.segmentId===bb.segmentId)))&&void 0!==Yb?Yb:null,chunks:Sb.filter((Lb=>Lb.segmentId===bb.segmentId))}}))}}async deleteRecording(bb){const Lb=(await this.open()).transaction([...Vb],"readwrite");Lb.objectStore("recordings").delete(bb);for(const Qb of Vb.slice(1))Lb.objectStore(Qb).delete(rb(bb));await Sb(Lb)}async forgetSent(bb,Lb){const Qb=(await this.open()).transaction([...Vb],"readwrite"),{recordingId:Yb}=bb;Qb.objectStore("recordings").put(bb);for(const Vb of Lb.videoSegmentIds)Qb.objectStore("videoHeaders").delete([Yb,Vb]),Qb.objectStore("videoChunks").delete(fb(Yb,Vb)),Qb.objectStore("videoSequences").delete([Yb,Vb]),Qb.objectStore("videoProgress").delete([Yb,Vb]);for(const Vb of Lb.telemetrySequences)Qb.objectStore("telemetry").delete([Yb,Vb]);for(const Vb of Lb.domSequences)Qb.objectStore("dom").delete([Yb,Vb]);for(const Vb of Lb.domTailChunks)Qb.objectStore("domTail").delete(fb(Yb,Vb));for(const Vb of Lb.timelineUuids)Qb.objectStore("timeline").delete([Yb,Vb]);await Sb(Qb)}write(bb,Lb){let Qb=arguments.length>2&&void 0!==arguments[2]?arguments[2]:bb=>{this.fail(bb)};if(this.failed)return;const Yb=Yb=>{try{var Vb;const Hb=Yb.transaction(bb,"readwrite");Lb(Hb),null===(Vb=Hb.commit)||void 0===Vb||Vb.call(Hb),Sb(Hb).catch(Qb)}catch(Hb){Qb(Hb)}};null===this.db?this.open().then(Yb,(bb=>{this.fail(bb)})):Yb(this.db)}fail(bb){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",bb),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const bb=bb=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",bb)};try{const Lb=this.db.transaction(["domTail"],"readwrite");for(const bb of this.tailRecordings)Lb.objectStore("domTail").delete(rb(bb));Sb(Lb).catch(bb)}catch(Lb){bb(Lb)}}open(){return this.opening??=new Promise(((bb,Lb)=>{const Qb=indexedDB.open(Yb,5);Qb.onupgradeneeded=bb=>{const Lb=Qb.result;bb.oldVersion<1&&(Lb.createObjectStore("recordings",{keyPath:"recordingId"}),Lb.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),Lb.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),Lb.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),Lb.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),bb.oldVersion<2&&Lb.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),bb.oldVersion<3&&Lb.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),bb.oldVersion<4&&Lb.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),Lb.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let Vb=!1;Qb.onblocked=()=>{Vb=!0,Lb(new Error("An older tab holds the upload journal at an earlier version"))},Qb.onsuccess=()=>{Vb?Qb.result.close():(this.db=Qb.result,this.db.onversionchange=()=>{var bb;this.dropTails(),null===(bb=this.db)||void 0===bb||bb.close(),this.db=null,this.opening=null},bb(Qb.result))},Qb.onerror=()=>{Lb(Qb.error)}})),this.opening}}const Ab=.56,Fb=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:Ab},{fpsScale:.5,areaScale:Ab},{fpsScale:1/3,areaScale:Ab},{fpsScale:1/6,areaScale:Ab},{fpsScale:0,areaScale:Ab}];function wb(bb,Lb){const{maxFps:Qb,maxMacroblocks:Yb}=bb;return{maxFps:Math.max(Math.min(2,Qb),Math.round(Qb*Lb.fpsScale)),maxMacroblocks:Math.max(Math.min(510,Yb),Math.floor(Yb*Lb.areaScale))}}class Xb{constructor(){let bb=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Fb.length-1;this.lowestLevel=bb,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Fb[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(bb){this.firstSampleMs??=bb.nowMs;const Lb=null!==bb.pingMs&&bb.pingMs>300,Qb=bb.nowMs-this.firstSampleMs>=3e4;Qb&&(null!==bb.gameFps&&bb.gameFps<24||Lb)?this.gameStrugglingSinceMs??=bb.nowMs:this.gameStrugglingSinceMs=null,Qb&&bb.encoderBackpressureDrops>0?this.backpressureSinceMs??=bb.nowMs:this.backpressureSinceMs=null;const Yb=null!==this.backpressureSinceMs&&bb.nowMs-this.backpressureSinceMs>=3e3,Vb=Yb||null!==this.gameStrugglingSinceMs&&bb.nowMs-this.gameStrugglingSinceMs>=1e4,Hb=this.steppedDownForGameFps?45:24,Sb=0===bb.encoderBackpressureDrops&&!Lb&&(null===bb.gameFps||bb.gameFps>=Hb);return Vb?(this.healthySinceMs=null,this.level<this.lowestLevel&&bb.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=bb.nowMs,this.lastChangeReason=Yb?"encoderBackpressure":Lb?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Sb&&0!==this.level?(this.healthySinceMs??=bb.nowMs,bb.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=bb.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function Gb(bb,Lb){return bb.width===Lb.width&&bb.height===Lb.height}function Tb(bb){return Math.max(2,2*Math.floor(bb/2))}function kb(bb){return Math.ceil(bb.width/16)*Math.ceil(bb.height/16)}function ib(bb,Lb,Qb){const Yb=bb.bitrate*kb(Lb)/bb.maxMacroblocks;return Qb*Math.min(bb.bitrate,Math.max(bb.minBitrate,Yb/Qb))}class ab{constructor(bb){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/bb}setMaxFps(bb){const Lb=1e3/bb;this.nextDueMs+=Lb-this.intervalMs,this.intervalMs=Lb}shouldKeep(bb){return!(bb<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=bb-this.nextDueMs>this.intervalMs?bb+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const lb=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],Nb=["variable","constant"],sb=["realtime","quality"],xb=["quality","realtime"];class zb{constructor(){this.canvas=null,this.context=null}scale(bb,Lb){if(bb.displayWidth===Lb.width&&bb.displayHeight===Lb.height)return bb;return this.contextFor(Lb).drawImage(bb,0,0,Lb.width,Lb.height),new VideoFrame(this.canvas,{timestamp:bb.timestamp,alpha:"discard"})}contextFor(bb){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(bb.width,bb.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===bb.width&&this.canvas.height===bb.height||(this.canvas.width=bb.width,this.canvas.height=bb.height),this.context}}const Pb=[...[.7,.6,.5,.42,.35].map((bb=>({width:640,quality:bb}))),{width:480,quality:.35},{width:360,quality:.35}],gb=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class Jb{constructor(bb,Lb){this.steps=bb,this.targetBytes=Lb,this.index=0}get step(){return this.steps[this.index]}record(bb){bb>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):bb<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class eb{constructor(bb){this.post=bb,this.full=new Jb(Pb,28e3),this.small=new Jb(gb,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(bb,Lb){if(!(this.failed||this.encoding||bb.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=bb.timestamp;try{const Qb=Kb(bb,bb.displayWidth,bb.displayHeight,this.full.step.width),Yb=Kb(Qb,Qb.width,Qb.height,this.small.step.width);this.encoding=!0,this.encode(Qb,Yb,Lb).finally((()=>{this.encoding=!1}))}catch(Qb){this.fail(Qb)}}}async encode(bb,Lb,Qb){try{const[Yb,Vb]=await Promise.all([bb.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),Lb.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(Yb.size),this.small.record(Vb.size);const Hb=await Yb.arrayBuffer(),Sb=Vb.size<=8192?await Vb.arrayBuffer():null;this.post({type:"still",bytes:Hb,small:Sb,atMs:Qb},null===Sb?[Hb]:[Hb,Sb])}catch(Yb){this.fail(Yb)}}fail(bb){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",bb)}}function Kb(bb,Lb,Qb,Yb){const Vb=Math.min(Yb,Lb),Hb=Math.max(1,Math.round(Qb*Vb/Lb)),Sb=new OffscreenCanvas(Vb,Hb),rb=Sb.getContext("2d");if(null===rb)throw new Error("no 2D context");return rb.drawImage(bb,0,0,Vb,Hb),Sb}let pb=Date.now()-performance.now();function Mb(){const bb=performance.now(),Lb=Date.now();return Math.abs(Lb-(bb+pb))>20&&(pb=Lb-bb),bb+pb}function ob(bb){if(!bb)throw new Error("Assertion failed.")}const jb=Math.PI/180,Ib=(Math.PI,[1,0,0,0,1,0,0,0,1]),Eb=bb=>{const Lb=bb*jb,Qb=Math.round(Math.cos(Lb)),Yb=Math.round(Math.sin(Lb));return[Qb,Yb,0,-Yb,Qb,0,0,0,1]},Ob=(bb,Lb)=>[1,0,0,0,1,0,bb,Lb,1],Bb=(bb,Lb)=>{const Qb=new Array(9);for(let Yb=0;Yb<3;Yb++)for(let Vb=0;Vb<3;Vb++)Qb[3*Yb+Vb]=bb[3*Yb]*Lb[Vb]+bb[3*Yb+1]*Lb[3+Vb]+bb[3*Yb+2]*Lb[6+Vb];return Qb},hb=bb=>bb&&bb[bb.length-1],tb=bb=>bb>=0&&bb<2**32,Cb=bb=>{let Lb=0;for(;0===bb.readBits(1)&&Lb<32;)Lb++;if(Lb>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<Lb)-1+bb.readBits(Lb)},qb=bb=>{const Lb=Cb(bb);return 0===(1&Lb)?-(Lb>>1):Lb+1>>1},ub=bb=>bb.constructor===Uint8Array?bb:ArrayBuffer.isView(bb)?new Uint8Array(bb.buffer,bb.byteOffset,bb.byteLength):new Uint8Array(bb),cb=bb=>bb.constructor===DataView?bb:ArrayBuffer.isView(bb)?new DataView(bb.buffer,bb.byteOffset,bb.byteLength):new DataView(bb),yb="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let bb=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const Lb=new Uint8Array(3*bb.length);let Qb=0;for(let Yb=0;Yb<bb.length;Yb++){let Vb=bb.charCodeAt(Yb);if(Vb<128)Lb[Qb++]=Vb;else if(Vb<2048)Lb[Qb++]=192|Vb>>6,Lb[Qb++]=128|63&Vb;else if(Vb<55296||Vb>57343)Lb[Qb++]=224|Vb>>12,Lb[Qb++]=128|Vb>>6&63,Lb[Qb++]=128|63&Vb;else{const Hb=Yb+1<bb.length?bb.charCodeAt(Yb+1):0;Vb<56320&&Hb>=56320&&Hb<=57343?(Vb=65536+(Vb-55296<<10)+(Hb-56320),Yb++,Lb[Qb++]=240|Vb>>18,Lb[Qb++]=128|Vb>>12&63,Lb[Qb++]=128|Vb>>6&63,Lb[Qb++]=128|63&Vb):(Lb[Qb++]=239,Lb[Qb++]=191,Lb[Qb++]=189)}}return Lb.slice(0,Qb)}},Wb=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new yb),Db={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},Ub={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},Zb={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},nb=bb=>!bb||null==bb.primaries&&null==bb.transfer&&null==bb.matrix&&null==bb.fullRange,vb=bb=>bb instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&bb instanceof SharedArrayBuffer||ArrayBuffer.isView(bb);class Rb{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let bb;const Lb=new Promise((Lb=>{let Qb=!1;bb=()=>{Qb||(Lb(),this.pending--,Qb=!0)}})),Qb=this.currentPromise;return this.currentPromise=Lb,this.pending++,await Qb,bb}}const db=()=>{let bb,Lb;return{promise:new Promise(((Qb,Yb)=>{bb=Qb,Lb=Yb})),resolve:bb,reject:Lb}},bL=bb=>{throw new Error(`Unexpected value: ${bb}`)},LL=(bb,Lb,Qb,Yb)=>{Qb>>>=0,Qb&=16777215,Yb?(bb.setUint8(Lb,255&Qb),bb.setUint8(Lb+1,Qb>>>8&255),bb.setUint8(Lb+2,Qb>>>16&255)):(bb.setUint8(Lb,Qb>>>16&255),bb.setUint8(Lb+1,Qb>>>8&255),bb.setUint8(Lb+2,255&Qb))},QL="und",YL=bb=>{let Lb=0;for(;0!==bb;)bb&=bb-1,Lb++;return Lb},VL=/^[a-z]{3}$/,HL=1e6*(1+Number.EPSILON);const SL=(async()=>{})().constructor,rL=bb=>bb instanceof SL||bb instanceof Promise||"function"===typeof bb?.then,fL=function*(bb){for(const Lb in bb){const Qb=bb[Lb];void 0!==Qb&&(yield{key:Lb,value:Qb})}},mL=bb=>"number"===typeof bb&&!Number.isNaN(bb),AL=bb=>{ob(Number.isInteger(bb.num)),ob(Number.isInteger(bb.den)),ob(0!==bb.den);let Lb=Math.abs(bb.num),Qb=Math.abs(bb.den);for(;0!==Qb;){const bb=Lb%Qb;Lb=Qb,Qb=bb}const Yb=Lb||1;return{num:bb.num/Yb,den:bb.den/Yb}};new Map,new Map;const FL=bb=>Array.isArray(bb)?bb:[bb];class wL{constructor(){this._listeners=new Map}on(bb,Lb,Qb){this._listeners.has(bb)||this._listeners.set(bb,new Set);const Yb={AF:Lb,once:Qb?.once??!1};return this._listeners.get(bb).add(Yb),()=>{this._listeners.get(bb)?.delete(Yb)}}_emit(){for(var bb=arguments.length,Lb=new Array(bb),Qb=0;Qb<bb;Qb++)Lb[Qb]=arguments[Qb];const[Yb,Vb]=Lb,Hb=this._listeners.get(Yb);if(Hb)for(const rb of Hb){try{rb.AF(Vb)}catch(Sb){console.error(Sb)}rb.once&&Hb.delete(rb)}}}const XL=bb=>null!==bb&&"object"===typeof bb&&Object.getPrototypeOf(bb)===Object.prototype&&Object.values(bb).every((bb=>"string"===typeof bb));class GL{constructor(bb,Lb){if(this.data=bb,this.mimeType=Lb,!(bb instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof Lb)throw new TypeError("mimeType must be a string.")}}class TL{constructor(bb,Lb,Qb,Yb){if(this.data=bb,this.mimeType=Lb,this.name=Qb,this.description=Yb,!(bb instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==Lb&&"string"!==typeof Lb)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==Qb&&"string"!==typeof Qb)throw new TypeError("name, when provided, must be a string.");if(void 0!==Yb&&"string"!==typeof Yb)throw new TypeError("description, when provided, must be a string.")}}class kL{constructor(bb){this.bytes=bb,this.pos=0}seekToByte(bb){this.pos=8*bb}readBit(){const bb=Math.floor(this.pos/8),Lb=this.bytes[bb]??0,Qb=7-(7&this.pos),Yb=(Lb&1<<Qb)>>Qb;return this.pos++,Yb}readBits(bb){if(1===bb)return this.readBit();let Lb=0;for(let Qb=0;Qb<bb;Qb++)Lb<<=1,Lb|=this.readBit();return Lb}writeBits(bb,Lb){const Qb=this.pos+bb;for(let Yb=this.pos;Yb<Qb;Yb++){const bb=Math.floor(Yb/8);let Vb=this.bytes[bb];const Hb=7-(7&Yb);Vb&=~(1<<Hb),Vb|=(Lb&1<<Qb-Yb-1)>>Qb-Yb-1<<Hb,this.bytes[bb]=Vb}this.pos=Qb}copyBits(bb,Lb){let Qb=0;for(;Qb<bb-7;Qb+=8)this.writeBits(8,Lb.readBits(8));const Yb=bb-Qb;Yb>0&&this.writeBits(Yb,Lb.readBits(Yb))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const bb=this.pos/8,Lb=this.bytes[bb]??0;return this.pos+=8,Lb}skipBits(bb){this.pos+=bb}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const bb=new kL(this.bytes);return bb.pos=this.pos,bb}}const iL=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],aL=[-1,1,2,3,4,5,6,8],lL=bb=>{const Lb=5===bb.objectType||29===bb.objectType,Qb=29===bb.objectType,Yb=Lb?bb.outputSampleRate/2:bb.outputSampleRate,Vb=Qb?1:bb.outputNumberOfChannels,Hb=aL.indexOf(Vb);if(-1===Hb)throw new TypeError(`Unsupported number of channels: ${bb.outputNumberOfChannels}`);let Sb=16;bb.objectType>=32&&(Sb+=6),15===xL(Yb)&&(Sb+=24),Lb&&(Sb+=9,15===xL(bb.outputSampleRate)&&(Sb+=24));const rb=Math.ceil(Sb/8),fb=new Uint8Array(rb),mb=new kL(fb);return NL(mb,bb.objectType),sL(mb,Yb),mb.writeBits(4,Hb),Lb&&(sL(mb,bb.outputSampleRate),NL(mb,2)),mb.writeBits(3,0),fb},NL=(bb,Lb)=>{Lb<32?bb.writeBits(5,Lb):(bb.writeBits(5,31),bb.writeBits(6,Lb-32))},sL=(bb,Lb)=>{const Qb=xL(Lb);bb.writeBits(4,Qb),15===Qb&&bb.writeBits(24,Lb)},xL=bb=>{const Lb=iL.indexOf(bb);return-1===Lb?15:Lb};var zL;!function(bb){bb[bb.Silent=0]="Silent",bb[bb.Errors=1]="Errors",bb[bb.Warnings=2]="Warnings",bb[bb.Info=3]="Info"}(zL||(zL={}));class PL{constructor(){}static get level(){return PL._level}static set level(bb){if(bb!==zL.Silent&&bb!==zL.Errors&&bb!==zL.Warnings&&bb!==zL.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");PL._level=bb}static get _emitter(){return PL._emitterInstance??=new wL}static on(bb,Lb,Qb){return PL._emitter.on(bb,Lb,Qb)}static _error(){for(var bb=arguments.length,Lb=new Array(bb),Qb=0;Qb<bb;Qb++)Lb[Qb]=arguments[Qb];PL._emitter._emit("error",Lb),PL._level>=zL.Errors&&console.error(...Lb)}static _warn(){for(var bb=arguments.length,Lb=new Array(bb),Qb=0;Qb<bb;Qb++)Lb[Qb]=arguments[Qb];PL._emitter._emit("warn",Lb),PL._level>=zL.Warnings&&console.warn(...Lb)}static _info(){for(var bb=arguments.length,Lb=new Array(bb),Qb=0;Qb<bb;Qb++)Lb[Qb]=arguments[Qb];PL._emitter._emit("info",Lb),PL._level>=zL.Info&&console.info(...Lb)}}PL._level=zL.Info,PL._emitterInstance=null;const gL=[48e3,44100,32e3],JL=[24e3,22050,16e3],eL="Mediabunny v1.61.3";var KL,pL;!function(bb){bb[bb.NON_IDR_SLICE=1]="NON_IDR_SLICE",bb[bb.SLICE_DPA=2]="SLICE_DPA",bb[bb.SLICE_DPB=3]="SLICE_DPB",bb[bb.SLICE_DPC=4]="SLICE_DPC",bb[bb.IDR=5]="IDR",bb[bb.SEI=6]="SEI",bb[bb.SPS=7]="SPS",bb[bb.PPS=8]="PPS",bb[bb.AUD=9]="AUD",bb[bb.SPS_EXT=13]="SPS_EXT"}(KL||(KL={})),function(bb){bb[bb.RASL_N=8]="RASL_N",bb[bb.RASL_R=9]="RASL_R",bb[bb.BLA_W_LP=16]="BLA_W_LP",bb[bb.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",bb[bb.VPS_NUT=32]="VPS_NUT",bb[bb.SPS_NUT=33]="SPS_NUT",bb[bb.PPS_NUT=34]="PPS_NUT",bb[bb.AUD_NUT=35]="AUD_NUT",bb[bb.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",bb[bb.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(pL||(pL={}));const ML=function*(bb){let Lb=0,Qb=-1;for(;Lb<bb.length-2;){const Yb=bb.indexOf(0,Lb);if(-1===Yb||Yb>=bb.length-2)break;Lb=Yb;let Vb=0;Lb+3<bb.length&&0===bb[Lb+1]&&0===bb[Lb+2]&&1===bb[Lb+3]?Vb=4:0===bb[Lb+1]&&1===bb[Lb+2]&&(Vb=3),0!==Vb?(-1!==Qb&&Lb>Qb&&(yield{offset:Qb,length:Lb-Qb}),Qb=Lb+Vb,Lb=Qb):Lb++}-1!==Qb&&Qb<bb.length&&(yield{offset:Qb,length:bb.length-Qb})},oL=bb=>31&bb,jL=bb=>{const Lb=[],Qb=bb.length;for(let Yb=0;Yb<Qb;Yb++)Yb+2<Qb&&0===bb[Yb]&&0===bb[Yb+1]&&3===bb[Yb+2]?(Lb.push(0,0),Yb+=2):Lb.push(bb[Yb]);return new Uint8Array(Lb)},IL=(new Uint8Array([0,0,0,1]),(bb,Lb)=>{const Qb=bb.reduce(((bb,Qb)=>bb+Lb+Qb.byteLength),0),Yb=new Uint8Array(Qb);let Vb=0;for(const Hb of bb){const bb=new DataView(Yb.buffer,Yb.byteOffset,Yb.byteLength);switch(Lb){case 1:bb.setUint8(Vb,Hb.byteLength);break;case 2:bb.setUint16(Vb,Hb.byteLength,!1);break;case 3:LL(bb,Vb,Hb.byteLength,!1);break;case 4:bb.setUint32(Vb,Hb.byteLength,!1)}Vb+=Lb,Yb.set(Hb,Vb),Vb+=Hb.byteLength}return Yb}),EL=bb=>{try{const Lb=[],Qb=[],Yb=[];for(const rb of ML(bb)){const Vb=bb.subarray(rb.offset,rb.offset+rb.length),Hb=oL(Vb[0]);Hb===KL.SPS?Lb.push(Vb):Hb===KL.PPS?Qb.push(Vb):Hb===KL.SPS_EXT&&Yb.push(Vb)}if(0===Lb.length)return null;if(0===Qb.length)return null;const Vb=Lb[0],Hb=BL(Vb);ob(null!==Hb);const Sb=100===Hb.profileIdc||110===Hb.profileIdc||122===Hb.profileIdc||144===Hb.profileIdc;return{configurationVersion:1,avcProfileIndication:Hb.profileIdc,profileCompatibility:Hb.constraintFlags,avcLevelIndication:Hb.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:Lb,pictureParameterSets:Qb,chromaFormat:Sb?Hb.chromaFormatIdc:null,bitDepthLumaMinus8:Sb?Hb.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Sb?Hb.bitDepthChromaMinus8:null,sequenceParameterSetExt:Sb?Yb:null}}catch(Lb){return PL._error("Error building AVC Decoder Configuration Record:",Lb),null}},OL={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},BL=bb=>{try{const Lb=jL(bb),Qb=new kL(Lb);Qb.skipBits(1),Qb.skipBits(2);if(7!==Qb.readBits(5))return null;const Yb=Qb.readAlignedByte(),Vb=Qb.readAlignedByte(),Hb=Qb.readAlignedByte();Cb(Qb);let Sb=1,rb=0,fb=0,mb=0;if(100===Yb||110===Yb||122===Yb||244===Yb||44===Yb||83===Yb||86===Yb||118===Yb||128===Yb){Sb=Cb(Qb),3===Sb&&(mb=Qb.readBits(1)),rb=Cb(Qb),fb=Cb(Qb),Qb.skipBits(1);if(Qb.readBits(1))for(let bb=0;bb<(3!==Sb?8:12);bb++){if(Qb.readBits(1)){const Lb=bb<6?16:64;let Yb=8,Vb=8;for(let bb=0;bb<Lb;bb++){if(0!==Vb){Vb=(Yb+qb(Qb)+256)%256}Yb=0===Vb?Yb:Vb}}}}Cb(Qb);const Ab=Cb(Qb);if(0===Ab)Cb(Qb);else if(1===Ab){Qb.skipBits(1),qb(Qb),qb(Qb);const bb=Cb(Qb);for(let Lb=0;Lb<bb;Lb++)qb(Qb)}Cb(Qb),Qb.skipBits(1);const Fb=Cb(Qb),wb=Cb(Qb),Xb=16*(Fb+1),Gb=16*(wb+1);let Tb=Xb,kb=Gb;const ib=Qb.readBits(1);ib||Qb.skipBits(1),Qb.skipBits(1);if(Qb.readBits(1)){const bb=Cb(Qb),Lb=Cb(Qb),Yb=Cb(Qb),Vb=Cb(Qb);let Hb,rb;if(0===(0===mb?Sb:0))Hb=1,rb=2-ib;else{Hb=3===Sb?1:2,rb=(1===Sb?2:1)*(2-ib)}Tb-=Hb*(bb+Lb),kb-=rb*(Yb+Vb)}let ab=2,lb=2,Nb=2,sb=0,xb={num:1,den:1},zb=null,Pb=null,gb=null,Jb=null;const eb=Qb.pos;if(Qb.readBits(1)){if(Qb.readBits(1)){const bb=Qb.readBits(8);if(255===bb)xb={num:Qb.readBits(16),den:Qb.readBits(16)};else{const Lb=OL[bb];Lb&&(xb=Lb)}}Qb.readBits(1)&&Qb.skipBits(1);if(Qb.readBits(1)){Qb.skipBits(3),sb=Qb.readBits(1);Qb.readBits(1)&&(ab=Qb.readBits(8),lb=Qb.readBits(8),Nb=Qb.readBits(8))}Qb.readBits(1)&&(Cb(Qb),Cb(Qb));Qb.readBits(1)&&(Qb.skipBits(32),Qb.skipBits(32),Qb.skipBits(1));const bb=Qb.readBits(1);bb&&hL(Qb);const Lb=Qb.readBits(1);Lb&&hL(Qb),(bb||Lb)&&Qb.skipBits(1),Qb.skipBits(1),gb=Qb.pos,Jb=Qb.readBits(1),Jb&&(Qb.skipBits(1),Cb(Qb),Cb(Qb),Cb(Qb),Cb(Qb),zb=Cb(Qb),Pb=Cb(Qb))}if(null===zb){ob(null===Pb);if(44!==Yb&&86!==Yb&&100!==Yb&&110!==Yb&&122!==Yb&&244!==Yb||!(16&Vb)){const bb=Fb+1,Lb=(2-ib)*(wb+1),Qb=kQ.find((bb=>bb.level>=Hb))??hb(kQ),Yb=Math.min(Math.floor(Qb.maxDpbMbs/(bb*Lb)),16);zb=Yb,Pb=Yb}else zb=0,Pb=0}return ob(null!==Pb),{emulationUnpreventedBytes:Lb,profileIdc:Yb,constraintFlags:Vb,levelIdc:Hb,frameMbsOnlyFlag:ib,chromaFormatIdc:Sb,bitDepthLumaMinus8:rb,bitDepthChromaMinus8:fb,codedWidth:Xb,codedHeight:Gb,displayWidth:Tb,displayHeight:kb,pixelAspectRatio:xb,colourPrimaries:ab,matrixCoefficients:Nb,transferCharacteristics:lb,fullRangeFlag:sb,numReorderFrames:zb,maxDecFrameBuffering:Pb,vuiParametersFlagBitOffset:eb,bitstreamRestrictionFlagBitOffset:gb,bitstreamRestrictionFlag:Jb}}catch(Lb){return PL._error("Error parsing AVC SPS:",Lb),null}},hL=bb=>{const Lb=Cb(bb);bb.skipBits(4),bb.skipBits(4);for(let Qb=0;Qb<=Lb;Qb++)Cb(bb),Cb(bb),bb.skipBits(1);bb.skipBits(5),bb.skipBits(5),bb.skipBits(5),bb.skipBits(5)},tL=bb=>bb>>1&63,CL=bb=>{try{const Lb=[],Qb=[],Yb=[],Vb=[];for(const fb of ML(bb)){const Hb=bb.subarray(fb.offset,fb.offset+fb.length),Sb=tL(Hb[0]);Sb===pL.VPS_NUT?Lb.push(Hb):Sb===pL.SPS_NUT?Qb.push(Hb):Sb===pL.PPS_NUT?Yb.push(Hb):Sb!==pL.PREFIX_SEI_NUT&&Sb!==pL.SUFFIX_SEI_NUT||Vb.push(Hb)}if(0===Qb.length||0===Yb.length)return null;const Hb=(bb=>{try{const Lb=new kL(jL(bb));Lb.skipBits(16),Lb.readBits(4);const Qb=Lb.readBits(3),Yb=Lb.readBits(1),{general_profile_space:Vb,general_tier_flag:Hb,general_profile_idc:Sb,general_profile_compatibility_flags:rb,general_constraint_indicator_flags:fb,general_level_idc:mb}=qL(Lb,Qb);Cb(Lb);const Ab=Cb(Lb);let Fb=0;3===Ab&&(Fb=Lb.readBits(1));const wb=Cb(Lb),Xb=Cb(Lb);let Gb=wb,Tb=Xb;if(Lb.readBits(1)){const bb=Cb(Lb),Qb=Cb(Lb),Yb=Cb(Lb),Vb=Cb(Lb);let Hb=1,Sb=1;const rb=0===Fb?Ab:0;1===rb?(Hb=2,Sb=2):2===rb&&(Hb=2,Sb=1),Gb-=(bb+Qb)*Hb,Tb-=(Yb+Vb)*Sb}const kb=Cb(Lb),ib=Cb(Lb);Cb(Lb);const ab=Lb.readBits(1);let lb=0;for(let bb=ab?0:Qb;bb<=Qb;bb++)Cb(Lb),lb=Cb(Lb),Cb(Lb);Cb(Lb),Cb(Lb),Cb(Lb),Cb(Lb),Cb(Lb),Cb(Lb),Lb.readBits(1)&&Lb.readBits(1)&&uL(Lb),Lb.skipBits(1),Lb.skipBits(1),Lb.readBits(1)&&(Lb.skipBits(4),Lb.skipBits(4),Cb(Lb),Cb(Lb),Lb.skipBits(1));const Nb=Cb(Lb);if(cL(Lb,Nb),Lb.readBits(1)){const bb=Cb(Lb);for(let Qb=0;Qb<bb;Qb++)Cb(Lb),Lb.skipBits(1)}Lb.skipBits(1),Lb.skipBits(1);let sb=2,xb=2,zb=2,Pb=0,gb=0,Jb={num:1,den:1};if(Lb.readBits(1)){const bb=WL(Lb,Qb);Jb=bb.pixelAspectRatio,sb=bb.colourPrimaries,xb=bb.transferCharacteristics,zb=bb.matrixCoefficients,Pb=bb.fullRangeFlag,gb=bb.minSpatialSegmentationIdc}return{displayWidth:Gb,displayHeight:Tb,pixelAspectRatio:Jb,colourPrimaries:sb,transferCharacteristics:xb,matrixCoefficients:zb,fullRangeFlag:Pb,maxDecFrameBuffering:lb+1,spsMaxSubLayersMinus1:Qb,spsTemporalIdNestingFlag:Yb,generalProfileSpace:Vb,generalTierFlag:Hb,generalProfileIdc:Sb,generalProfileCompatibilityFlags:rb,generalConstraintIndicatorFlags:fb,generalLevelIdc:mb,chromaFormatIdc:Ab,bitDepthLumaMinus8:kb,bitDepthChromaMinus8:ib,minSpatialSegmentationIdc:gb}}catch(Lb){return PL._error("Error parsing HEVC SPS:",Lb),null}})(Qb[0]);if(!Hb)return null;let Sb=0;if(Yb.length>0){const bb=Yb[0],Lb=new kL(jL(bb));Lb.skipBits(16),Cb(Lb),Cb(Lb),Lb.skipBits(1),Lb.skipBits(1),Lb.skipBits(3),Lb.skipBits(1),Lb.skipBits(1),Cb(Lb),Cb(Lb),qb(Lb),Lb.skipBits(1),Lb.skipBits(1),Lb.readBits(1)&&Cb(Lb),qb(Lb),qb(Lb),Lb.skipBits(1),Lb.skipBits(1),Lb.skipBits(1),Lb.skipBits(1);const Qb=Lb.readBits(1),Vb=Lb.readBits(1);Sb=Qb||Vb?Qb&&!Vb?2:!Qb&&Vb?3:0:0}const rb=[...Lb.length?[{arrayCompleteness:1,nalUnitType:pL.VPS_NUT,nalUnits:Lb}]:[],...Qb.length?[{arrayCompleteness:1,nalUnitType:pL.SPS_NUT,nalUnits:Qb}]:[],...Yb.length?[{arrayCompleteness:1,nalUnitType:pL.PPS_NUT,nalUnits:Yb}]:[],...Vb.length?[{arrayCompleteness:1,nalUnitType:tL(Vb[0][0]),nalUnits:Vb}]:[]];return{configurationVersion:1,generalProfileSpace:Hb.generalProfileSpace,generalTierFlag:Hb.generalTierFlag,generalProfileIdc:Hb.generalProfileIdc,generalProfileCompatibilityFlags:Hb.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Hb.generalConstraintIndicatorFlags,generalLevelIdc:Hb.generalLevelIdc,minSpatialSegmentationIdc:Hb.minSpatialSegmentationIdc,parallelismType:Sb,chromaFormatIdc:Hb.chromaFormatIdc,bitDepthLumaMinus8:Hb.bitDepthLumaMinus8,bitDepthChromaMinus8:Hb.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Hb.spsMaxSubLayersMinus1+1,temporalIdNested:Hb.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:rb}}catch(Lb){return PL._error("Error building HEVC Decoder Configuration Record:",Lb),null}},qL=(bb,Lb)=>{const Qb=bb.readBits(2),Yb=bb.readBits(1),Vb=bb.readBits(5);let Hb=0;for(let Ab=0;Ab<32;Ab++)Hb=Hb<<1|bb.readBits(1);const Sb=new Uint8Array(6);for(let Ab=0;Ab<6;Ab++)Sb[Ab]=bb.readBits(8);const rb=bb.readBits(8),fb=[],mb=[];for(let Ab=0;Ab<Lb;Ab++)fb.push(bb.readBits(1)),mb.push(bb.readBits(1));if(Lb>0)for(let Ab=Lb;Ab<8;Ab++)bb.skipBits(2);for(let Ab=0;Ab<Lb;Ab++)fb[Ab]&&bb.skipBits(88),mb[Ab]&&bb.skipBits(8);return{general_profile_space:Qb,general_tier_flag:Yb,general_profile_idc:Vb,general_profile_compatibility_flags:Hb,general_constraint_indicator_flags:Sb,general_level_idc:rb}},uL=bb=>{for(let Lb=0;Lb<4;Lb++)for(let Qb=0;Qb<(3===Lb?2:6);Qb++){if(bb.readBits(1)){const Qb=Math.min(64,1<<4+(Lb<<1));Lb>1&&qb(bb);for(let Lb=0;Lb<Qb;Lb++)qb(bb)}else Cb(bb)}},cL=(bb,Lb)=>{const Qb=[];for(let Yb=0;Yb<Lb;Yb++)Qb[Yb]=yL(bb,Yb,Lb,Qb)},yL=(bb,Lb,Qb,Yb)=>{let Vb=0,Hb=0,Sb=0;if(0!==Lb&&(Hb=bb.readBits(1)),Hb){if(Lb===Qb){Sb=Lb-(Cb(bb)+1)}else Sb=Lb-1;bb.readBits(1),Cb(bb);const Hb=Yb[Sb]??0;for(let Lb=0;Lb<=Hb;Lb++){bb.readBits(1)||bb.readBits(1)}Vb=Yb[Sb]}else{const Lb=Cb(bb),Qb=Cb(bb);for(let Yb=0;Yb<Lb;Yb++)Cb(bb),bb.readBits(1);for(let Yb=0;Yb<Qb;Yb++)Cb(bb),bb.readBits(1);Vb=Lb+Qb}return Vb},WL=(bb,Lb)=>{let Qb=2,Yb=2,Vb=2,Hb=0,Sb=0,rb={num:1,den:1};if(bb.readBits(1)){const Lb=bb.readBits(8);if(255===Lb)rb={num:bb.readBits(16),den:bb.readBits(16)};else{const bb=OL[Lb];bb&&(rb=bb)}}return bb.readBits(1)&&bb.readBits(1),bb.readBits(1)&&(bb.readBits(3),Hb=bb.readBits(1),bb.readBits(1)&&(Qb=bb.readBits(8),Yb=bb.readBits(8),Vb=bb.readBits(8))),bb.readBits(1)&&(Cb(bb),Cb(bb)),bb.readBits(1),bb.readBits(1),bb.readBits(1),bb.readBits(1)&&(Cb(bb),Cb(bb),Cb(bb),Cb(bb)),bb.readBits(1)&&(bb.readBits(32),bb.readBits(32),bb.readBits(1)&&Cb(bb),bb.readBits(1)&&DL(bb,!0,Lb)),bb.readBits(1)&&(bb.readBits(1),bb.readBits(1),bb.readBits(1),Sb=Cb(bb),Cb(bb),Cb(bb),Cb(bb),Cb(bb)),{pixelAspectRatio:rb,colourPrimaries:Qb,transferCharacteristics:Yb,matrixCoefficients:Vb,fullRangeFlag:Hb,minSpatialSegmentationIdc:Sb}},DL=(bb,Lb,Qb)=>{let Yb=!1,Vb=!1,Hb=!1;Lb&&(Yb=1===bb.readBits(1),Vb=1===bb.readBits(1),(Yb||Vb)&&(Hb=1===bb.readBits(1),Hb&&(bb.readBits(8),bb.readBits(5),bb.readBits(1),bb.readBits(5)),bb.readBits(4),bb.readBits(4),Hb&&bb.readBits(4),bb.readBits(5),bb.readBits(5),bb.readBits(5)));for(let Sb=0;Sb<=Qb;Sb++){let Lb=!0;1===bb.readBits(1)||(Lb=1===bb.readBits(1));let Qb=!1;Lb?Cb(bb):Qb=1===bb.readBits(1);let Sb=1;if(!Qb){Sb=Cb(bb)+1}Yb&&UL(bb,Sb,Hb),Vb&&UL(bb,Sb,Hb)}},UL=(bb,Lb,Qb)=>{for(let Yb=0;Yb<Lb;Yb++)Cb(bb),Cb(bb),Qb&&(Cb(bb),Cb(bb)),bb.readBits(1)};var ZL;!function(bb){bb[bb.audAllowed=0]="audAllowed",bb[bb.beforeFirstVcl=1]="beforeFirstVcl",bb[bb.afterFirstVcl=2]="afterFirstVcl",bb[bb.eoBitstreamAllowed=3]="eoBitstreamAllowed",bb[bb.noMoreDataAllowed=4]="noMoreDataAllowed"}(ZL||(ZL={}));const nL=bb=>{const Lb=cb(bb),Qb=Lb.getUint8(9),Yb=Lb.getUint16(10,!0),Vb=Lb.getUint32(12,!0),Hb=Lb.getInt16(16,!0),Sb=Lb.getUint8(18);let rb=null;return Sb&&(rb=bb.subarray(19,21+Qb)),{outputChannelCount:Qb,preSkip:Yb,inputSampleRate:Vb,outputGain:Hb,channelMappingFamily:Sb,channelMappingTable:rb}};var vL;!function(bb){bb[bb.STREAMINFO=0]="STREAMINFO",bb[bb.VORBIS_COMMENT=4]="VORBIS_COMMENT",bb[bb.PICTURE=6]="PICTURE"}(vL||(vL={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const RL=[1,2,3,6],dL=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],bQ=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],LQ=[16,16,20,20,0,24,24,0],QQ=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],YQ=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],VQ=[32e3,44100,48e3,0],HQ=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],SQ=[512,1024,2048,4096],rQ=bb=>{const Lb=fQ(bb),Qb=cb(bb);let Yb=Lb?4*Math.ceil(Lb.frameSize/4):0,Vb=null;for(;Yb+4<=bb.length&&1683496997===Qb.getUint32(Yb);){const Lb=mQ(bb.subarray(Yb));if(!Lb)break;Vb??=Lb,Yb+=Lb.frameSize}if(Lb)return{frameSize:Vb?Yb:Lb.frameSize,sampleRate:Lb.sampleRate,numberOfChannels:Lb.numberOfChannels,sampleCount:Lb.sampleCount,channelLayout:Lb.channelLayout,pcmResolution:Lb.pcmResolution,bitRate:Lb.bitRate,core:Lb,hasExtensions:null!==Vb};if(!Vb?.asset)return null;const{asset:Hb}=Vb;return{frameSize:Yb,sampleRate:Hb.sampleRate,numberOfChannels:Hb.numberOfChannels,sampleCount:Hb.sampleCount,channelLayout:Hb.channelLayout,pcmResolution:Hb.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},fQ=bb=>{if(bb.length<18)return null;if(127!==bb[0]||254!==bb[1]||128!==bb[2]||1!==bb[3])return null;const Lb=new kL(bb);if(Lb.skipBits(32),Lb.skipBits(1),31!==Lb.readBits(5))return null;const Qb=Lb.readBits(1),Yb=Lb.readBits(7)+1;if(Yb%8!==0)return null;const Vb=Lb.readBits(14)+1;if(Vb<96)return null;const Hb=Lb.readBits(6);if(Hb>=QQ.length)return null;const Sb=dL[Lb.readBits(4)];if(0===Sb)return null;const rb=bQ[Lb.readBits(5)];if(0!==Lb.readBits(1))return null;Lb.skipBits(4),Lb.skipBits(5);const fb=Lb.readBits(2);if(3===fb)return null;Lb.skipBits(1),Qb&&Lb.skipBits(16),Lb.skipBits(7);const mb=LQ[Lb.readBits(3)];if(0===mb)return null;const Ab=0!==fb;return{frameSize:Vb,sampleRate:Sb,numberOfChannels:QQ[Hb]+(Ab?1:0),sampleCount:32*Yb,channelLayout:YQ[Hb]|(Ab?8:0),amode:Hb,lfePresent:Ab,bitRate:rb,pcmResolution:mb}},mQ=bb=>{if(bb.length<10)return null;if(100!==bb[0]||88!==bb[1]||32!==bb[2]||37!==bb[3])return null;const Lb=new kL(bb);Lb.skipBits(32),Lb.skipBits(8);const Qb=Lb.readBits(2),Yb=Lb.readBits(1),Vb=8+4*Yb,Hb=16+4*Yb;Lb.skipBits(Vb);const Sb=Lb.readBits(Hb)+1,rb={frameSize:Sb,asset:null};if(!Lb.readBits(1))return rb;const fb=VQ[Lb.readBits(2)],mb=512*(Lb.readBits(3)+1);Lb.readBits(1)&&Lb.skipBits(36);const Ab=Lb.readBits(3)+1,Fb=Lb.readBits(3)+1,wb=[];for(let ib=0;ib<Ab;ib++)wb.push(Lb.readBits(Qb+1));for(const ib of wb)Lb.skipBits(8*YL(ib));if(Lb.readBits(1)){Lb.skipBits(2);const bb=Lb.readBits(2)+1<<2,Qb=Lb.readBits(2)+1;Lb.skipBits(Qb*bb)}for(let ib=0;ib<Fb;ib++)Lb.skipBits(Hb);Lb.skipBits(9),Lb.skipBits(3),Lb.readBits(1)&&Lb.skipBits(4),Lb.readBits(1)&&Lb.skipBits(24),Lb.readBits(1)&&Lb.skipBits(8*(Lb.readBits(10)+1));const Xb=Lb.readBits(5)+1,Gb=HQ[Lb.readBits(4)],Tb=Lb.readBits(8)+1;let kb=0;if(Lb.readBits(1)&&(Tb>2&&Lb.skipBits(1),Tb>6&&Lb.skipBits(1),Lb.readBits(1))){const bb=Lb.readBits(2)+1<<2;kb=Lb.readBits(bb)}return 0===fb||Lb.getBitsLeft()<0?rb:{frameSize:Sb,asset:{sampleRate:Gb,numberOfChannels:Tb,sampleCount:Math.round(mb*Gb/fb),channelLayout:kb,pcmResolution:Xb}}},AQ=bb=>{const Lb=new Uint8Array(20),Qb=cb(Lb);Qb.setUint32(0,bb.sampleRate),Qb.setUint32(4,bb.bitRate),Qb.setUint32(8,bb.bitRate),Lb[12]=bb.pcmResolution;const Yb=bb.core&&!bb.hasExtensions?1:0,Vb=new kL(Lb);return Vb.seekToByte(13),Vb.writeBits(2,Math.max(SQ.indexOf(bb.sampleCount),0)),Vb.writeBits(5,Yb),Vb.writeBits(1,bb.core?.lfePresent?1:0),Vb.writeBits(6,bb.core?.amode??0),Vb.writeBits(14,bb.core?bb.core.frameSize-1:0),Vb.writeBits(1,0),Vb.writeBits(3,0),Vb.writeBits(16,bb.channelLayout),Vb.writeBits(1,0),Vb.writeBits(1,0),Vb.writeBits(1,0),Vb.writeBits(5,0),Lb},FQ=["avc","hevc","vp9","av1","vp8","prores"],wQ=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],XQ=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],GQ=[...XQ,...wQ],TQ=["webvtt"],kQ=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],iQ=["ap4x","ap4h","apch","apcn","apcs","apco"],aQ=["dtsc","dtsh","dtsl","dtse"],lQ=bb=>{const Lb=bb.split("."),Qb=Number(Lb[1]),Yb=Lb[2],Vb=(Qb<<5)+Number(Yb.slice(0,-1)),Hb="H"===Yb.slice(-1)?1:0,Sb=Number(Lb[3]);return[129,Vb,(Hb<<7)+((8===Sb?0:1)<<6)+((12===Sb?1:0)<<5)+((Lb[4]?Number(Lb[4]):0)<<4)+((Lb[5]?Number(Lb[5][0]):1)<<3)+((Lb[5]?Number(Lb[5][1]):1)<<2)+(Lb[5]?Number(Lb[5][2]):0),0]},NQ=/^pcm-([usf])(\\d+)(be)?$/,sQ=bb=>{if(ob(wQ.includes(bb)),"ulaw"===bb)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===bb)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const Lb=NQ.exec(bb);let Qb;ob(Lb),Qb="u"===Lb[1]?"unsigned":"s"===Lb[1]?"signed":"float";return{dataType:Qb,sampleSize:Number(Lb[2])/8,littleEndian:"be"!==Lb[3],silentValue:"pcm-u8"===bb?128:0}},xQ=bb=>bb.startsWith("avc1")||bb.startsWith("avc3")?"avc":bb.startsWith("hev1")||bb.startsWith("hvc1")?"hevc":"vp8"===bb?"vp8":bb.startsWith("vp09")?"vp9":bb.startsWith("av01")?"av1":iQ.includes(bb)?"prores":"mp3"===bb||"mp4a.69"===bb||"mp4a.6B"===bb||"mp4a.6b"===bb||"mp4a.40.34"===bb?"mp3":bb.startsWith("mp4a.40.")||"mp4a.67"===bb?"aac":"opus"===bb||"Opus"===bb?"opus":"vorbis"===bb?"vorbis":"flac"===bb?"flac":"ac-3"===bb||"ac3"===bb?"ac3":"ec-3"===bb||"eac3"===bb?"eac3":aQ.includes(bb)?"dts":"ulaw"===bb?"ulaw":"alaw"===bb?"alaw":NQ.test(bb)?bb:"webvtt"===bb?"webvtt":null,zQ=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...iQ],PQ=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,gQ=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,JQ=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,eQ=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,KQ=(bb,Lb)=>{if(!bb)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof bb)throw new TypeError("Video chunk metadata must be an object.");if(!bb.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof bb.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof bb.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!zQ.some((Lb=>bb.decoderConfig.codec.startsWith(Lb))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(bb.decoderConfig.codedWidth)||bb.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(bb.decoderConfig.codedHeight)||bb.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==bb.decoderConfig.displayAspectWidth&&(!Number.isInteger(bb.decoderConfig.displayAspectWidth)||bb.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==bb.decoderConfig.displayAspectHeight&&(!Number.isInteger(bb.decoderConfig.displayAspectHeight)||bb.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==bb.decoderConfig.displayAspectWidth!==(void 0!==bb.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==bb.decoderConfig.description&&!vb(bb.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==bb.decoderConfig.colorSpace){const{colorSpace:Lb}=bb.decoderConfig;if("object"!==typeof Lb)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const Qb=Object.keys(Db);if(null!=Lb.primaries&&!Qb.includes(Lb.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Qb.join(", ")}.`);const Yb=Object.keys(Ub);if(null!=Lb.transfer&&!Yb.includes(Lb.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Yb.join(", ")}.`);const Vb=Object.keys(Zb);if(null!=Lb.matrix&&!Vb.includes(Lb.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Vb.join(", ")}.`);if(null!=Lb.fullRange&&"boolean"!==typeof Lb.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(bb.decoderConfig.codec.startsWith("avc1")||bb.decoderConfig.codec.startsWith("avc3")){if(!PQ.test(bb.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(bb.decoderConfig.codec.startsWith("hev1")||bb.decoderConfig.codec.startsWith("hvc1")){if(!gQ.test(bb.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(bb.decoderConfig.codec.startsWith("vp8")){if("vp8"!==bb.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(bb.decoderConfig.codec.startsWith("vp09")){if(!JQ.test(bb.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(bb.decoderConfig.codec.startsWith("av01")){if(!eQ.test(bb.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(iQ.some((Lb=>bb.decoderConfig.codec.startsWith(Lb)))&&!iQ.some((Lb=>bb.decoderConfig.codec===Lb)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${iQ.join(", ")}.`);if(null!==Lb&&xQ(bb.decoderConfig.codec)!==Lb)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${bb.decoderConfig.codec}\' does not fit to the track codec \'${Lb}\'.`)},pQ=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],MQ=(bb,Lb)=>{if(!bb)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof bb)throw new TypeError("Audio chunk metadata must be an object.");if(!bb.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof bb.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof bb.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!pQ.some((Lb=>bb.decoderConfig.codec.startsWith(Lb))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(bb.decoderConfig.sampleRate)||bb.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(bb.decoderConfig.numberOfChannels)||bb.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==bb.decoderConfig.description&&!vb(bb.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(bb.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==bb.decoderConfig.codec&&"mp4a.6B"!==bb.decoderConfig.codec&&"mp4a.6b"!==bb.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(bb.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(bb.decoderConfig.codec.startsWith("mp3")||bb.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==bb.decoderConfig.codec&&"mp4a.69"!==bb.decoderConfig.codec&&"mp4a.6B"!==bb.decoderConfig.codec&&"mp4a.6b"!==bb.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(bb.decoderConfig.codec.startsWith("opus")){if("opus"!==bb.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(bb.decoderConfig.description&&bb.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(bb.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==bb.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!bb.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(bb.decoderConfig.codec.startsWith("flac")){if("flac"!==bb.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const Lb=42;if(!bb.decoderConfig.description||bb.decoderConfig.description.byteLength<Lb)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(bb.decoderConfig.codec.startsWith("ac-3")||bb.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==bb.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(bb.decoderConfig.codec.startsWith("ec-3")||bb.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==bb.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(bb.decoderConfig.codec.startsWith("dts")){if(!aQ.includes(bb.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${aQ.join(", ")}.`)}else if((bb.decoderConfig.codec.startsWith("pcm")||bb.decoderConfig.codec.startsWith("ulaw")||bb.decoderConfig.codec.startsWith("alaw"))&&!wQ.includes(bb.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${wQ.join(", ")}).`);if(null!==Lb&&xQ(bb.decoderConfig.codec)!==Lb)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${bb.decoderConfig.codec}\' does not fit to the track codec \'${Lb}\'.`)},oQ=bb=>{if(!bb)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof bb)throw new TypeError("Subtitle metadata must be an object.");if(!bb.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof bb.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof bb.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var jQ;!function(bb){bb[bb.FrameCount=1]="FrameCount",bb[bb.FileSize=2]="FileSize",bb[bb.Toc=4]="Toc"}(jQ||(jQ={}));class IQ{constructor(bb,Lb,Qb,Yb,Vb){this.bytes=bb,this.view=Lb,this.offset=Qb,this.start=Yb,this.end=Vb,this.bufferPos=Yb-Qb}static tempFromBytes(bb){return new IQ(bb,cb(bb),0,0,bb.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(bb){this.bufferPos=bb-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(bb){this.bufferPos+=bb}slice(bb){let Lb=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-bb;if(bb<this.start||bb+Lb>this.end)throw new RangeError("Slicing outside of original slice.");return new IQ(this.bytes,this.view,this.offset,bb,bb+Lb)}}const EQ=(bb,Lb)=>{if(bb.filePos<bb.start||bb.filePos+Lb>bb.end)throw new RangeError(`Tried reading [${bb.filePos}, ${bb.filePos+Lb}), but slice is [${bb.start}, ${bb.end}). This is likely an internal error, please report it alongside the file that caused it.`)},OQ=(bb,Lb)=>{EQ(bb,Lb);const Qb=bb.bytes.subarray(bb.bufferPos,bb.bufferPos+Lb);return bb.bufferPos+=Lb,Qb};var BQ,hQ;!function(bb){bb[bb.Unsynchronisation=128]="Unsynchronisation",bb[bb.ExtendedHeader=64]="ExtendedHeader",bb[bb.ExperimentalIndicator=32]="ExperimentalIndicator",bb[bb.Footer=16]="Footer"}(BQ||(BQ={})),function(bb){bb[bb.ISO_8859_1=0]="ISO_8859_1",bb[bb.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",bb[bb.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",bb[bb.UTF_8=3]="UTF_8"}(hQ||(hQ={}));class tQ{constructor(bb){this.mutex=new Rb,this.trackTimestampInfo=new WeakMap,this.output=bb}onTrackClose(bb){}validateTimestamp(bb,Lb,Qb){let Yb=this.trackTimestampInfo.get(bb);if(Yb){if(Qb&&(Yb.maxTimestampBeforeLastKeyPacket=Yb.maxTimestamp),null!==Yb.maxTimestampBeforeLastKeyPacket&&Lb<Yb.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Lb}s, but largest timestamp is ${Yb.maxTimestampBeforeLastKeyPacket}s.`);Yb.maxTimestamp=Math.max(Yb.maxTimestamp,Lb)}else{if(!Qb)throw new Error("First packet must be a key packet.");Yb={maxTimestamp:Lb,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(bb,Yb)}}}const CQ=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const qQ=bb=>{const Lb=Math.floor(bb/36e5),Qb=Math.floor(bb%36e5/6e4),Yb=Math.floor(bb%6e4/1e3),Vb=bb%1e3;return Lb.toString().padStart(2,"0")+":"+Qb.toString().padStart(2,"0")+":"+Yb.toString().padStart(2,"0")+"."+Vb.toString().padStart(3,"0")};class uQ{constructor(bb){this.writer=bb,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(bb){this.helperView.setUint32(0,bb,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(bb){this.helperView.setUint32(0,Math.floor(bb/2**32),!1),this.helperView.setUint32(4,bb,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(bb){for(let Lb=0;Lb<bb.length;Lb++)this.helperView.setUint8(Lb%8,bb.charCodeAt(Lb)),Lb%8===7&&this.writer.write(this.helper);bb.length%8!==0&&this.writer.write(this.helper.subarray(0,bb.length%8))}writeBox(bb){if(this.offsets.set(bb,this.writer.getPos()),bb.contents&&!bb.children)this.writeBoxHeader(bb,bb.size??bb.contents.byteLength+8),this.writer.write(bb.contents);else{const Lb=this.writer.getPos();if(this.writeBoxHeader(bb,0),bb.contents&&this.writer.write(bb.contents),bb.children)for(const Vb of bb.children)Vb&&this.writeBox(Vb);const Qb=this.writer.getPos(),Yb=bb.size??Qb-Lb;this.writer.seek(Lb),this.writeBoxHeader(bb,Yb),this.writer.seek(Qb)}}writeBoxHeader(bb,Lb){this.writeU32(bb.largeSize?1:Lb),this.writeAscii(bb.type),bb.largeSize&&this.writeU64(Lb)}measureBoxHeader(bb){return 8+(bb.largeSize?8:0)}patchBox(bb){const Lb=this.offsets.get(bb);ob(void 0!==Lb);const Qb=this.writer.getPos();this.writer.seek(Lb),this.writeBox(bb),this.writer.seek(Qb)}measureBox(bb){if(bb.contents&&!bb.children){return this.measureBoxHeader(bb)+bb.contents.byteLength}{let Lb=this.measureBoxHeader(bb);if(bb.contents&&(Lb+=bb.contents.byteLength),bb.children)for(const Qb of bb.children)Qb&&(Lb+=this.measureBox(Qb));return Lb}}}const cQ=new Uint8Array(8),yQ=new DataView(cQ.buffer),WQ=bb=>[(bb%256+256)%256],DQ=bb=>(yQ.setUint16(0,bb,!1),[cQ[0],cQ[1]]),UQ=bb=>(yQ.setInt16(0,bb,!1),[cQ[0],cQ[1]]),ZQ=bb=>(yQ.setUint32(0,bb,!1),[cQ[1],cQ[2],cQ[3]]),nQ=bb=>(yQ.setUint32(0,bb,!1),[cQ[0],cQ[1],cQ[2],cQ[3]]),vQ=bb=>(yQ.setInt32(0,bb,!1),[cQ[0],cQ[1],cQ[2],cQ[3]]),RQ=bb=>(yQ.setUint32(0,Math.floor(bb/2**32),!1),yQ.setUint32(4,bb,!1),[cQ[0],cQ[1],cQ[2],cQ[3],cQ[4],cQ[5],cQ[6],cQ[7]]),dQ=bb=>(yQ.setInt32(0,Math.floor(bb/2**32),!1),yQ.setUint32(4,bb,!1),[cQ[0],cQ[1],cQ[2],cQ[3],cQ[4],cQ[5],cQ[6],cQ[7]]),bY=bb=>(yQ.setInt16(0,256*bb,!1),[cQ[0],cQ[1]]),LY=bb=>(yQ.setInt32(0,65536*bb,!1),[cQ[0],cQ[1],cQ[2],cQ[3]]),QY=bb=>(yQ.setInt32(0,2**30*bb,!1),[cQ[0],cQ[1],cQ[2],cQ[3]]),YY=(bb,Lb)=>{const Qb=[];let Yb=bb;do{let bb=127&Yb;Yb>>=7,Qb.length>0&&(bb|=128),Qb.push(bb),void 0!==Lb&&Lb--}while(Yb>0||Lb);return Qb.reverse()},VY=function(bb){let Lb=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const Qb=Array(bb.length).fill(null).map(((Lb,Qb)=>bb.charCodeAt(Qb)));return Lb&&Qb.push(0),Qb},HY=bb=>[LY(bb[0]),LY(bb[1]),QY(bb[2]),LY(bb[3]),LY(bb[4]),QY(bb[5]),LY(bb[6]),LY(bb[7]),QY(bb[8])],SY=(bb,Lb,Qb)=>({type:bb,contents:Lb&&new Uint8Array(Lb.flat(10)),children:Qb}),rY=(bb,Lb,Qb,Yb,Vb)=>SY(bb,[WQ(Lb),ZQ(Qb),Yb??[]],Vb),fY=()=>SY("styp",[VY("iso5"),nQ(0),VY("iso5"),VY("iso6"),VY("mp41"),VY("cmfc"),VY("dash")]),mY=(bb,Lb)=>{const Qb=Math.max(0,bb.minWrittenTimestamp);let Yb=Math.max(0,bb.maxWrittenEndTimestamp-Qb);return Number.isFinite(Yb)||(Yb=0),rY("sidx",1,0,[nQ(1),nQ(tV),RQ(qV(Qb,tV)),RQ(0),DQ(0),DQ(1),nQ(2147483647&Lb),nQ(qV(Yb,tV)),nQ(0)])},AY=bb=>({type:"mdat",largeSize:bb}),FY=bb=>SY("moov",void 0,[wY(bb.creationTime,bb.trackDatas),...bb.trackDatas.map((Lb=>XY(Lb,bb.creationTime))),bb.isFragmented?bV(bb.trackDatas):null,GV(bb)]),wY=(bb,Lb)=>{const Qb=Math.max(0,...Lb.map((bb=>Math.max(0,qV(uV(bb),tV)+qV(bb.startTimestampOffset??0,tV))))),Yb=Math.max(0,...Lb.map((bb=>bb.track.id)))+1,Vb=!tb(bb)||!tb(Qb),Hb=Vb?RQ:nQ;return rY("mvhd",+Vb,0,[Hb(bb),Hb(bb),nQ(tV),Hb(Qb),LY(1),bY(1),Array(10).fill(0),HY(Ib),Array(24).fill(0),nQ(Yb)])},XY=(bb,Lb)=>{const Qb=CV(bb),Yb=null!==bb.startTimestampOffset&&0!==bb.startTimestampOffset;return SY("trak",void 0,[GY(bb,Lb),Yb?TY(bb):null,kY(bb,Lb),void 0!==Qb.name?SY("udta",void 0,[SY("name",[...Wb.encode(Qb.name)])]):null])},GY=(bb,Lb)=>{const Qb=Math.max(0,qV(uV(bb),tV)+qV(bb.startTimestampOffset??0,tV)),Yb=!tb(Lb)||!tb(Qb),Vb=Yb?RQ:nQ;let Hb;if("video"===bb.type&&bb.track.metadata.transformationMatrix)Hb=bb.track.metadata.transformationMatrix;else if("video"===bb.type){const{rotation:Lb,flip:Qb}=bb.track.metadata;Hb=((bb,Lb,Qb)=>{const[Yb,Vb,,Hb,Sb]=bb,rb=Math.abs(Yb)*Lb+Math.abs(Hb)*Qb,fb=Math.abs(Vb)*Lb+Math.abs(Sb)*Qb;return Bb(Bb(Ob(-Lb/2,-Qb/2),bb),Ob(rb/2,fb/2))})(Bb(Eb(Lb??0),[Qb?-1:1,0,0,0,1,0,0,0,1]),bb.info.width,bb.info.height)}else Hb=Ib;let Sb=2;!1!==bb.track.metadata.disposition?.default&&(Sb|=1);const rb="video"===bb.type?0:"audio"===bb.type?1:"subtitle"===bb.type?2:bL(bb);return rY("tkhd",+Yb,Sb,[Vb(Lb),Vb(Lb),nQ(bb.track.id),nQ(0),Vb(Qb),Array(8).fill(0),DQ(0),DQ(rb),bY("audio"===bb.type?1:0),DQ(0),HY(Hb),LY("video"===bb.type?bb.info.width:0),LY("video"===bb.type?bb.info.height:0)])},TY=bb=>{const Lb=bb.startTimestampOffset;if(ob(null!==Lb),Lb>0){const Qb=qV(Lb,tV),Yb=qV(uV(bb),tV),Vb=!tb(Qb)||!tb(Yb),Hb=Vb?RQ:nQ,Sb=Vb?dQ:vQ;return SY("edts",void 0,[rY("elst",Vb?1:0,0,[nQ(2),Hb(Qb),Sb(-1),LY(1),Hb(Yb),Sb(0),LY(1)])])}{const Yb=qV(-Lb,bb.timescale),Vb=Math.max(0,qV(uV(bb),tV)+qV(Lb,tV)),Hb=!((Qb=Yb)>=-(2**31)&&Qb<2**31)||!tb(Vb),Sb=Hb?RQ:nQ,rb=Hb?dQ:vQ;return SY("edts",void 0,[rY("elst",Hb?1:0,0,[nQ(1),Sb(Vb),rb(Yb),LY(1)])])}var Qb},kY=(bb,Lb)=>SY("mdia",void 0,[iY(bb,Lb),NY(!0,aY[bb.type],lY[bb.type]),sY(bb)]),iY=(bb,Lb)=>{const Qb=qV(uV(bb),bb.timescale),Yb=!tb(Lb)||!tb(Qb),Vb=Yb?RQ:nQ;return rY("mdhd",+Yb,0,[Vb(Lb),Vb(Lb),nQ(bb.timescale),Vb(Qb),DQ(KV(bb.track.metadata.languageCode??QL)),DQ(0)])},aY={video:"vide",audio:"soun",subtitle:"text"},lY={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},NY=function(bb,Lb,Qb){let Yb=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return rY("hdlr",0,0,[bb?VY("mhlr"):nQ(0),VY(Lb),VY(Yb),nQ(0),nQ(0),VY(Qb,!0)])},sY=bb=>SY("minf",void 0,[xY[bb.type](),zY(),JY(bb)]),xY={video:()=>rY("vmhd",0,1,[DQ(0),DQ(0),DQ(0),DQ(0)]),audio:()=>rY("smhd",0,0,[DQ(0),DQ(0)]),subtitle:()=>rY("nmhd",0,0)},zY=()=>SY("dinf",void 0,[PY()]),PY=()=>rY("dref",0,0,[nQ(1)],[gY()]),gY=()=>rY("url ",0,1),JY=bb=>{const Lb=bb.compositionTimeOffsetTable.length>1||bb.compositionTimeOffsetTable.some((bb=>0!==bb.sampleCompositionTimeOffset));return SY("stbl",void 0,[eY(bb),DY(bb),Lb?RY(bb):null,Lb?dY(bb):null,ZY(bb),nY(bb),vY(bb),UY(bb)])},eY=bb=>{let Lb;if("video"===bb.type)Lb=KY(xV(bb.track.source._codec,bb.info.decoderConfig.codec),bb);else if("audio"===bb.type){const Qb=PV(bb.track.source._codec,bb.info.decoderConfig.codec,bb.muxer.isQuickTime);ob(Qb),Lb=IY(Qb,bb)}else"subtitle"===bb.type&&(Lb=WY(JV[bb.track.source._codec],bb));return ob(Lb),rY("stsd",0,0,[nQ(1)],[Lb])},KY=(bb,Lb)=>SY(bb,[Array(6).fill(0),DQ(1),DQ(0),DQ(0),Array(12).fill(0),DQ(Lb.info.width),DQ(Lb.info.height),nQ(4718592),nQ(4718592),nQ(0),DQ(1),WQ(18),VY(eL),Array(13).fill(0),DQ(Lb.info.hasAlphaChannel?32:24),UQ(65535)],[zV[Lb.track.source._codec]?.(Lb)??null,MY(Lb),nb(Lb.info.decoderConfig.colorSpace)?null:oY(Lb),pY(Lb)]),pY=bb=>0===bb.avgBitrate&&0===bb.maxBitrate?null:SY("btrt",[nQ(0),nQ(bb.maxBitrate),nQ(bb.avgBitrate)]),MY=bb=>bb.info.pixelAspectRatio.num===bb.info.pixelAspectRatio.den?null:SY("pasp",[nQ(bb.info.pixelAspectRatio.num),nQ(bb.info.pixelAspectRatio.den)]),oY=bb=>{const Lb=bb.info.decoderConfig.colorSpace;return SY("colr",[VY(bb.muxer.isQuickTime?"nclc":"nclx"),DQ(null!=Lb?.primaries?Db[Lb.primaries]:2),DQ(null!=Lb?.transfer?Ub[Lb.transfer]:2),DQ(null!=Lb?.matrix?Zb[Lb.matrix]:2),bb.muxer.isQuickTime?[]:WQ((Lb?.fullRange?1:0)<<7)])},jY=bb=>{if(!bb.info.decoderConfig)return null;const Lb=bb.info.decoderConfig,Qb=Lb.codec.split("."),Yb=Number(Qb[1]),Vb=Number(Qb[2]),Hb=(Number(Qb[3])<<4)+((Qb[4]?Number(Qb[4]):1)<<1)+(Qb[8]?Number(Qb[8]):Number(Lb.colorSpace?.fullRange??0)),Sb=Qb[5]?Number(Qb[5]):Lb.colorSpace?.primaries?Db[Lb.colorSpace.primaries]:1,rb=Qb[6]?Number(Qb[6]):Lb.colorSpace?.transfer?Ub[Lb.colorSpace.transfer]:1,fb=Qb[7]?Number(Qb[7]):Lb.colorSpace?.matrix?Zb[Lb.colorSpace.matrix]:1;return rY("vpcC",1,0,[WQ(Yb),WQ(Vb),WQ(Hb),WQ(Sb),WQ(rb),WQ(fb),DQ(0)])},IY=(bb,Lb)=>{let Qb,Yb=0,Vb=16;const Hb=wQ.includes(Lb.track.source._codec);if(Hb){const bb=Lb.track.source._codec,{sampleSize:Qb}=sQ(bb);Vb=8*Qb,Vb>16&&(Yb=1)}if(Lb.muxer.isQuickTime&&(Yb=1),0===Yb)Qb=[Array(6).fill(0),DQ(1),DQ(Yb),DQ(0),nQ(0),DQ(Lb.info.numberOfChannels),DQ(Vb),DQ(0),DQ(0),DQ(Lb.info.sampleRate<65536?Lb.info.sampleRate:0),DQ(0)];else{const bb=Hb?0:-2;Qb=[Array(6).fill(0),DQ(1),DQ(Yb),DQ(0),nQ(0),DQ(Lb.info.numberOfChannels),DQ(Math.min(Vb,16)),UQ(bb),DQ(0),DQ(Lb.info.sampleRate<65536?Lb.info.sampleRate:0),DQ(0),Hb?[nQ(1),nQ(Vb/8),nQ(Lb.info.numberOfChannels*Vb/8)]:[nQ(0),nQ(0),nQ(0)],nQ(2)]}return SY(bb,Qb,[gV(Lb.track.source._codec,Lb.muxer.isQuickTime)?.(Lb)??null,pY(Lb)])},EY=bb=>{let Lb;switch(bb.track.source._codec){case"aac":Lb=64;break;case"mp3":Lb=107;break;case"vorbis":Lb=221;break;default:throw new Error(`Unhandled audio codec: ${bb.track.source._codec}`)}let Qb=[...WQ(Lb),...WQ(21),...ZQ(0),...nQ(bb.maxBitrate),...nQ(bb.avgBitrate)];if(bb.info.decoderConfig.description){const Lb=ub(bb.info.decoderConfig.description);Qb=[...Qb,...WQ(5),...YY(Lb.byteLength),...Lb]}return Qb=[...DQ(1),...WQ(0),...WQ(4),...YY(Qb.length),...Qb,...WQ(6),...WQ(1),...WQ(2)],Qb=[...WQ(3),...YY(Qb.length),...Qb],rY("esds",0,0,Qb)},OY=bb=>SY("wave",void 0,[BY(bb),hY(bb),SY("\\0\\0\\0\\0")]),BY=bb=>SY("frma",[VY(PV(bb.track.source._codec,bb.info.decoderConfig.codec,bb.muxer.isQuickTime))]),hY=bb=>{const{littleEndian:Lb}=sQ(bb.track.source._codec);return SY("enda",[DQ(+Lb)])},tY=bb=>{let Lb=bb.info.numberOfChannels,Qb=3840,Yb=bb.info.sampleRate,Vb=0,Hb=0,Sb=new Uint8Array(0);const rb=bb.info.decoderConfig?.description;if(rb){ob(rb.byteLength>=18);const bb=ub(rb),fb=nL(bb);Lb=fb.outputChannelCount,Qb=fb.preSkip,Yb=fb.inputSampleRate,Vb=fb.outputGain,Hb=fb.channelMappingFamily,fb.channelMappingTable&&(Sb=fb.channelMappingTable)}return SY("dOps",[WQ(0),WQ(Lb),DQ(Qb),nQ(Yb),UQ(Vb),WQ(Hb),...Sb])},CY=bb=>{const Lb=bb.info.decoderConfig?.description;ob(Lb);const Qb=ub(Lb);return rY("dfLa",0,0,[...Qb.subarray(4)])},qY=bb=>{const{littleEndian:Lb,sampleSize:Qb}=sQ(bb.track.source._codec);return rY("pcmC",0,0,[WQ(+Lb),WQ(8*Qb)])},uY=bb=>{ob(bb.info.primingPacket);const Lb=(bb=>{if(bb.length<7)return null;if(11!==bb[0]||119!==bb[1])return null;const Lb=new kL(bb);Lb.skipBits(16),Lb.skipBits(16);const Qb=Lb.readBits(2);if(3===Qb)return null;const Yb=Lb.readBits(6),Vb=Lb.readBits(5);if(Vb>8)return null;const Hb=Lb.readBits(3),Sb=Lb.readBits(3);return 0!==(1&Sb)&&1!==Sb&&Lb.skipBits(2),0!==(4&Sb)&&Lb.skipBits(2),2===Sb&&Lb.skipBits(2),{fscod:Qb,bsid:Vb,bsmod:Hb,acmod:Sb,lfeon:Lb.readBits(1),bitRateCode:Math.floor(Yb/2)}})(bb.info.primingPacket.data);if(!Lb)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const Qb=new Uint8Array(3),Yb=new kL(Qb);return Yb.writeBits(2,Lb.fscod),Yb.writeBits(5,Lb.bsid),Yb.writeBits(3,Lb.bsmod),Yb.writeBits(3,Lb.acmod),Yb.writeBits(1,Lb.lfeon),Yb.writeBits(5,Lb.bitRateCode),Yb.writeBits(5,0),SY("dac3",[...Qb])},cY=bb=>{ob(bb.info.primingPacket);const Lb=(bb=>{if(bb.length<6)return null;if(11!==bb[0]||119!==bb[1])return null;const Lb=new kL(bb);Lb.skipBits(16);const Qb=Lb.readBits(2);if(Lb.skipBits(3),0!==Qb&&2!==Qb)return null;const Yb=Lb.readBits(11),Vb=Lb.readBits(2);let Hb,Sb=0;3===Vb?(Sb=Lb.readBits(2),Hb=3):Hb=Lb.readBits(2);const rb=Lb.readBits(3),fb=Lb.readBits(1),mb=Lb.readBits(5);if(mb<11||mb>16)return null;const Ab=RL[Hb];let Fb;return Fb=Vb<3?gL[Vb]/1e3:JL[Sb]/1e3,{dataRate:Math.round((Yb+1)*Fb/(16*Ab)),substreams:[{fscod:Vb,fscod2:Sb,bsid:mb,bsmod:0,acmod:rb,lfeon:fb,numDepSub:0,chanLoc:0}]}})(bb.info.primingPacket.data);if(!Lb)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let Qb=16;for(const Sb of Lb.substreams)Qb+=23,Sb.numDepSub>0?Qb+=9:Qb+=1;const Yb=Math.ceil(Qb/8),Vb=new Uint8Array(Yb),Hb=new kL(Vb);Hb.writeBits(13,Lb.dataRate),Hb.writeBits(3,Lb.substreams.length-1);for(const Sb of Lb.substreams)Hb.writeBits(2,Sb.fscod),Hb.writeBits(5,Sb.bsid),Hb.writeBits(1,0),Hb.writeBits(1,0),Hb.writeBits(3,Sb.bsmod),Hb.writeBits(3,Sb.acmod),Hb.writeBits(1,Sb.lfeon),Hb.writeBits(3,0),Hb.writeBits(4,Sb.numDepSub),Sb.numDepSub>0?Hb.writeBits(9,Sb.chanLoc):Hb.writeBits(1,0);return SY("dec3",[...Vb])},yY=bb=>{ob(bb.info.primingPacket);const Lb=rQ(bb.info.primingPacket.data);if(!Lb)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return SY("ddts",[...AQ(Lb)])},WY=(bb,Lb)=>SY(bb,[Array(6).fill(0),DQ(1)],[eV[Lb.track.source._codec](Lb),pY(Lb)]),DY=bb=>rY("stts",0,0,[nQ(bb.timeToSampleTable.length),bb.timeToSampleTable.map((bb=>[nQ(bb.sampleCount),nQ(bb.sampleDelta)]))]),UY=bb=>{if(bb.samples.every((bb=>"key"===bb.type)))return null;const Lb=[...bb.samples.entries()].filter((bb=>{let[,Lb]=bb;return"key"===Lb.type}));return rY("stss",0,0,[nQ(Lb.length),Lb.map((bb=>{let[Lb]=bb;return nQ(Lb+1)}))])},ZY=bb=>rY("stsc",0,0,[nQ(bb.compactlyCodedChunkTable.length),bb.compactlyCodedChunkTable.map((bb=>[nQ(bb.firstChunk),nQ(bb.samplesPerChunk),nQ(1)]))]),nY=bb=>{if("audio"===bb.type&&bb.info.requiresPcmTransformation){const{sampleSize:Lb}=sQ(bb.track.source._codec);return rY("stsz",0,0,[nQ(Lb*bb.info.numberOfChannels),nQ(bb.samples.reduce(((Lb,Qb)=>Lb+qV(Qb.duration,bb.timescale)),0))])}return rY("stsz",0,0,[nQ(0),nQ(bb.samples.length),bb.samples.map((bb=>nQ(bb.size)))])},vY=bb=>bb.finalizedChunks.length>0&&hb(bb.finalizedChunks).offset>=2**32?rY("co64",0,0,[nQ(bb.finalizedChunks.length),bb.finalizedChunks.map((bb=>RQ(bb.offset)))]):rY("stco",0,0,[nQ(bb.finalizedChunks.length),bb.finalizedChunks.map((bb=>nQ(bb.offset)))]),RY=bb=>rY("ctts",1,0,[nQ(bb.compositionTimeOffsetTable.length),bb.compositionTimeOffsetTable.map((bb=>[nQ(bb.sampleCount),vQ(bb.sampleCompositionTimeOffset)]))]),dY=bb=>{let Lb=1/0,Qb=-1/0,Yb=1/0,Vb=-1/0;ob(bb.compositionTimeOffsetTable.length>0),ob(bb.samples.length>0);for(let Sb=0;Sb<bb.compositionTimeOffsetTable.length;Sb++){const Yb=bb.compositionTimeOffsetTable[Sb];Lb=Math.min(Lb,Yb.sampleCompositionTimeOffset),Qb=Math.max(Qb,Yb.sampleCompositionTimeOffset)}for(let Sb=0;Sb<bb.samples.length;Sb++){const Lb=bb.samples[Sb];Yb=Math.min(Yb,qV(Lb.timestamp,bb.timescale)),Vb=Math.max(Vb,qV(Lb.timestamp+Lb.duration,bb.timescale))}const Hb=Math.max(-Lb,0);return Vb>=2**31?null:rY("cslg",0,0,[vQ(Hb),vQ(Lb),vQ(Qb),vQ(Yb),vQ(Vb)])},bV=bb=>SY("mvex",void 0,bb.map(LV)),LV=bb=>rY("trex",0,0,[nQ(bb.track.id),nQ(1),nQ(0),nQ(0),nQ(0)]),QV=(bb,Lb)=>SY("moof",void 0,[YV(bb),...Lb.map(HV)]),YV=bb=>rY("mfhd",0,0,[nQ(bb)]),VV=bb=>{let Lb=0,Qb=0;const Yb="delta"===bb.type;return Qb|=+Yb,Lb|=Yb?1:2,Lb<<24|Qb<<16},HV=bb=>SY("traf",void 0,[SV(bb),rV(bb),fV(bb)]),SV=bb=>{ob(bb.currentChunk);let Lb=0;Lb|=8,Lb|=16,Lb|=32,Lb|=131072;const Qb=bb.currentChunk.samples[1]??bb.currentChunk.samples[0],Yb={duration:Qb.timescaleUnitsToNextSample,size:Qb.size,flags:VV(Qb)};return rY("tfhd",0,131128,[nQ(bb.track.id),nQ(Yb.duration),nQ(Yb.size),nQ(Yb.flags)])},rV=bb=>(ob(bb.currentChunk),rY("tfdt",1,0,[RQ(qV(bb.currentChunk.startTimestamp,bb.timescale))])),fV=bb=>{ob(bb.currentChunk);const Lb=bb.currentChunk.samples.map((bb=>bb.timescaleUnitsToNextSample)),Qb=bb.currentChunk.samples.map((bb=>bb.size)),Yb=bb.currentChunk.samples.map(VV),Vb=bb.currentChunk.samples.map((Lb=>qV(Lb.timestamp-Lb.decodeTimestamp,bb.timescale))),Hb=new Set(Lb),Sb=new Set(Qb),rb=new Set(Yb),fb=new Set(Vb),mb=2===rb.size&&Yb[0]!==Yb[1],Ab=Hb.size>1,Fb=Sb.size>1,wb=!mb&&rb.size>1,Xb=fb.size>1||[...fb].some((bb=>0!==bb));let Gb=0;return Gb|=1,Gb|=4*+mb,Gb|=256*+Ab,Gb|=512*+Fb,Gb|=1024*+wb,Gb|=2048*+Xb,rY("trun",1,Gb,[nQ(bb.currentChunk.samples.length),nQ(bb.currentChunk.offset-bb.currentChunk.moofOffset||0),mb?nQ(Yb[0]):[],bb.currentChunk.samples.map(((bb,Hb)=>[Ab?nQ(Lb[Hb]):[],Fb?nQ(Qb[Hb]):[],wb?nQ(Yb[Hb]):[],Xb?vQ(Vb[Hb]):[]]))])},mV=bb=>rY("tfra",1,0,[nQ(bb.track.id),nQ(63),nQ(bb.finalizedChunks.length),bb.finalizedChunks.map((Lb=>[RQ(qV(Lb.samples[0].timestamp,bb.timescale)),RQ(Lb.moofOffset),nQ(Lb.trafIndex+1),nQ(1),nQ(1)]))]),AV=()=>rY("mfro",0,0,[nQ(0)]),FV=()=>SY("vtte"),wV=(bb,Lb,Qb,Yb,Vb)=>SY("vttc",void 0,[null!==Vb?SY("vsid",[vQ(Vb)]):null,null!==Qb?SY("iden",[...Wb.encode(Qb)]):null,null!==Lb?SY("ctim",[...Wb.encode(qQ(Lb))]):null,null!==Yb?SY("sttg",[...Wb.encode(Yb)]):null,SY("payl",[...Wb.encode(bb)])]),XV=bb=>SY("vtta",[...Wb.encode(bb)]),GV=bb=>{const Lb=[],Qb=bb.format._options.metadataFormat??"auto",Yb=bb.output._metadataTags;if("mdir"===Qb||"auto"===Qb&&!bb.isQuickTime){const bb=lV(Yb);bb&&Lb.push(bb)}else if("mdta"===Qb){const bb=NV(Yb);bb&&Lb.push(bb)}else("udta"===Qb||"auto"===Qb&&bb.isQuickTime)&&TV(Lb,bb.output._metadataTags);return 0===Lb.length?null:SY("udta",void 0,Lb)},TV=(bb,Lb)=>{for(const{key:Qb,value:Yb}of fL(Lb))switch(Qb){case"title":bb.push(kV("\\xa9nam",Yb));break;case"description":bb.push(kV("\\xa9des",Yb));break;case"artist":bb.push(kV("\\xa9ART",Yb));break;case"album":bb.push(kV("\\xa9alb",Yb));break;case"albumArtist":bb.push(kV("albr",Yb));break;case"genre":bb.push(kV("\\xa9gen",Yb));break;case"date":bb.push(kV("\\xa9day",Yb.toISOString().slice(0,10)));break;case"comment":bb.push(kV("\\xa9cmt",Yb));break;case"lyrics":bb.push(kV("\\xa9lyr",Yb));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:bL(Qb)}if(Lb.raw)for(const Qb in Lb.raw){const Yb=Lb.raw[Qb];null==Yb||4!==Qb.length||bb.some((bb=>bb.type===Qb))||("string"===typeof Yb?bb.push(kV(Qb,Yb)):Yb instanceof Uint8Array&&bb.push(SY(Qb,Array.from(Yb))))}},kV=(bb,Lb)=>{const Qb=Wb.encode(Lb);return SY(bb,[DQ(Qb.length),DQ(KV("und")),Array.from(Qb)])},iV={"image/jpeg":13,"image/png":14,"image/bmp":27},aV=(bb,Lb)=>{const Qb=[];for(const{key:Yb,value:Vb}of fL(bb))switch(Yb){case"title":Qb.push({key:Lb?"title":"\\xa9nam",value:sV(Vb)});break;case"description":Qb.push({key:Lb?"description":"\\xa9des",value:sV(Vb)});break;case"artist":Qb.push({key:Lb?"artist":"\\xa9ART",value:sV(Vb)});break;case"album":Qb.push({key:Lb?"album":"\\xa9alb",value:sV(Vb)});break;case"albumArtist":Qb.push({key:Lb?"album_artist":"aART",value:sV(Vb)});break;case"comment":Qb.push({key:Lb?"comment":"\\xa9cmt",value:sV(Vb)});break;case"genre":Qb.push({key:Lb?"genre":"\\xa9gen",value:sV(Vb)});break;case"beatsPerMinute":Lb||Qb.push({key:"tmpo",value:SY("data",[nQ(21),nQ(0),DQ(Vb)])});break;case"lyrics":Qb.push({key:Lb?"lyrics":"\\xa9lyr",value:sV(Vb)});break;case"date":Qb.push({key:Lb?"date":"\\xa9day",value:sV(Vb.toISOString().slice(0,10))});break;case"images":for(const bb of Vb)"coverFront"===bb.kind&&Qb.push({key:"covr",value:SY("data",[nQ(iV[bb.mimeType]??0),nQ(0),Array.from(bb.data)])});break;case"trackNumber":if(Lb){const Lb=void 0!==bb.tracksTotal?`${Vb}/${bb.tracksTotal}`:Vb.toString();Qb.push({key:"track",value:sV(Lb)})}else Qb.push({key:"trkn",value:SY("data",[nQ(0),nQ(0),DQ(0),DQ(Vb),DQ(bb.tracksTotal??0),DQ(0)])});break;case"discNumber":Lb||Qb.push({key:"disc",value:SY("data",[nQ(0),nQ(0),DQ(0),DQ(Vb),DQ(bb.discsTotal??0),DQ(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:bL(Yb)}if(bb.raw)for(const Yb in bb.raw){const Vb=bb.raw[Yb];null==Vb||!Lb&&4!==Yb.length||Qb.some((bb=>bb.key===Yb))||("string"===typeof Vb?Qb.push({key:Yb,value:sV(Vb)}):Vb instanceof Uint8Array?Qb.push({key:Yb,value:SY("data",[nQ(0),nQ(0),Array.from(Vb)])}):Vb instanceof GL&&Qb.push({key:Yb,value:SY("data",[nQ(iV[Vb.mimeType]??0),nQ(0),Array.from(Vb.data)])}))}return Qb},lV=bb=>{const Lb=aV(bb,!1);return 0===Lb.length?null:rY("meta",0,0,void 0,[NY(!1,"mdir","","appl"),SY("ilst",void 0,Lb.map((bb=>SY(bb.key,void 0,[bb.value]))))])},NV=bb=>{const Lb=aV(bb,!0);return 0===Lb.length?null:SY("meta",void 0,[NY(!1,"mdta",""),rY("keys",0,0,[nQ(Lb.length)],Lb.map((bb=>SY("mdta",[...Wb.encode(bb.key)])))),SY("ilst",void 0,Lb.map(((bb,Lb)=>{const Qb=String.fromCharCode(...nQ(Lb+1));return SY(Qb,void 0,[bb.value])})))])},sV=bb=>SY("data",[nQ(1),nQ(0),...Wb.encode(bb)]),xV=(bb,Lb)=>{switch(bb){case"avc":return Lb.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return Lb}},zV={avc:bb=>bb.info.decoderConfig&&SY("avcC",[...ub(bb.info.decoderConfig.description)]),hevc:bb=>bb.info.decoderConfig&&SY("hvcC",[...ub(bb.info.decoderConfig.description)]),vp8:jY,vp9:jY,av1:bb=>SY("av1C",lQ(bb.info.decoderConfig.codec)),prores:null},PV=(bb,Lb,Qb)=>{switch(bb){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return Lb}if(Qb)switch(bb){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(bb){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},gV=(bb,Lb)=>{switch(bb){case"aac":case"mp3":case"vorbis":return EY;case"opus":return tY;case"flac":return CY;case"ac3":return uY;case"eac3":return cY;case"dts":return yY}if(Lb)switch(bb){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return OY}else switch(bb){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return qY}return null},JV={webvtt:"wvtt"},eV={webvtt:bb=>SY("vttC",[...Wb.encode(bb.info.config.description)])},KV=bb=>{ob(3===bb.length);let Lb=0;for(let Qb=0;Qb<3;Qb++)Lb<<=5,Lb+=bb.charCodeAt(Qb)-96;return Lb};class pV{constructor(bb,Lb){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,bb._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=bb,bb._setMonotonicity(Lb),bb._writerAcquired=!0}start(){ob(!this.started),this.target._start(),this.started=!0}write(bb){ob(this.started&&!this.finalized),this.maybeTrackWrites(bb),this.target._write(bb,this.pos),this.pos+=bb.byteLength}seek(bb){this.pos=bb}getPos(){return this.pos}async flush(){return ob(this.started&&!this.finalized),this.target._flush()}async finalize(){ob(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(bb){if(!this.trackedWrites)return;let Lb=this.getPos();if(Lb<this.trackedStart){if(Lb+bb.byteLength<=this.trackedStart)return;bb=bb.subarray(this.trackedStart-Lb),Lb=0}const Qb=Lb+bb.byteLength-this.trackedStart;let Yb=this.trackedWrites.byteLength;for(;Yb<Qb;)Yb*=2;if(Yb!==this.trackedWrites.byteLength){const bb=new Uint8Array(Yb);bb.set(this.trackedWrites,0),this.trackedWrites=bb}this.trackedWrites.set(bb,Lb-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,Lb+bb.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const bb={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,bb}}Qb(13);class MV extends wL{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(bb){!1!==this._monotonicity&&(this._monotonicity=bb)}_dispatchWrite(bb,Lb){this.onwrite?.(bb,Lb),this._emit("write",{start:bb,end:Lb})}slice(bb){if(!Number.isInteger(bb)||bb<0)throw new TypeError("offset must be a non-negative integer.");return new OV(this,bb)}}const oV=65536,jV=2**32;class IV extends MV{constructor(){let bb=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!bb||"object"!==typeof bb)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==bb.onFinalize&&"function"!==typeof bb.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=bb,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(oV,{maxByteLength:jV})}catch{this._buffer=new ArrayBuffer(oV),this._supportsResize=!1}else this._buffer=new ArrayBuffer(oV);this._bytes=new Uint8Array(this._buffer)}_ensureSize(bb){let Lb=this._buffer.byteLength;for(;Lb<bb;)Lb*=2;if(Lb!==this._buffer.byteLength){if(Lb>jV)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(Lb);else{const bb=new ArrayBuffer(Lb),Qb=new Uint8Array(bb);Qb.set(this._bytes,0),this._buffer=bb,this._bytes=Qb}}}_start(){}_write(bb,Lb){this._ensureSize(Lb+bb.byteLength),this._bytes.set(bb,Lb),this._maxPos=Math.max(this._maxPos,Lb+bb.byteLength),this._dispatchWrite(Lb,Lb+bb.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(bb,Lb){return this._bytes.slice(bb,Lb)}}class EV extends MV{_start(){}_write(bb,Lb){this._dispatchWrite(Lb,Lb+bb.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class OV extends MV{constructor(bb,Lb){super(),this._baseTarget=bb,this._offset=Lb}_start(){}_write(bb,Lb){this._baseTarget._write(bb,this._offset+Lb),this._dispatchWrite(Lb,Lb+bb.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(bb){super._setMonotonicity(bb),this._baseTarget._setMonotonicity(bb)}}class BV{constructor(bb,Lb){if(this.rootPath=bb,this.getTarget=Lb,"string"!==typeof bb)throw new TypeError("rootPath must be a string.");if("function"!==typeof Lb)throw new TypeError("getTarget must be a function.")}}const hV=bb=>{const Lb=bb.filePos,Qb=OQ(bb,9),Yb=new kL(Qb);if(4095!==Yb.readBits(12))return null;Yb.skipBits(1);if(0!==Yb.readBits(2))return null;const Vb=Yb.readBits(1),Hb=Yb.readBits(2)+1,Sb=Yb.readBits(4);if(15===Sb)return null;Yb.skipBits(1);const rb=Yb.readBits(3);if(0===rb)throw new Error("ADTS frames with channel configuration 0 are not supported.");Yb.skipBits(1),Yb.skipBits(1),Yb.skipBits(1),Yb.skipBits(1);const fb=Yb.readBits(13);Yb.skipBits(11);const mb=Yb.readBits(2)+1;if(1!==mb)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Ab=null;return 1===Vb?bb.filePos-=2:Ab=Yb.readBits(16),{objectType:Hb,samplingFrequencyIndex:Sb,channelConfiguration:rb,frameLength:fb,numberOfAacFrames:mb,crcCheck:Ab,startPos:Lb}},tV=57600,CV=bb=>{const Lb={},Qb=bb.track;return void 0!==Qb.metadata.name&&(Lb.name=Qb.metadata.name),Lb},qV=function(bb,Lb){const Qb=bb*Lb;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(Qb):Qb},uV=bb=>{if(0===bb.samples.length)return 0;let Lb=1/0,Qb=-1/0;for(let Yb=0;Yb<bb.samples.length;Yb++){const Vb=bb.samples[Yb];Vb.timestamp<Lb&&(Lb=Vb.timestamp),Vb.timestamp+Vb.duration>Qb&&(Qb=Vb.timestamp+Vb.duration)}return Lb===1/0?0:Qb-Lb};class cV extends tQ{constructor(bb,Lb){super(bb),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new IV,this.auxWriter=new pV(this.auxTarget,!1),this.auxBoxWriter=new uQ(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=db(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=Lb,this.formatOptions={...Lb._options},this.isQuickTime=Lb instanceof XH,this.isCmaf=Lb instanceof wH,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(Lb instanceof wH?1/0:1),this.auxWriter.start()}async start(){const bb=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((bb=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:bb instanceof IV)),this.boxWriter=new uQ(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof IV&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const bb=await this.output._getInitTarget(),Lb=new pV(bb,!0);Lb.start(),this.initWriter=Lb,this.initBoxWriter=new uQ(Lb)}const Lb=this.output.tracks.some((bb=>bb.isVideoTrack()&&"avc"===bb.source._codec));{const bb=this.initBoxWriter??this.boxWriter;if(ob(bb),this.formatOptions.onFtyp&&bb.writer.startTrackingWrites(),bb.writeBox((bb=>{const Lb=512;return bb.isQuickTime?SY("ftyp",[VY("qt  "),nQ(Lb),VY("qt  ")]):bb.fragmented?bb.cmaf?SY("ftyp",[VY("iso5"),nQ(Lb),VY("iso5"),VY("iso6"),VY("mp41"),VY("cmfc"),VY("dash")]):SY("ftyp",[VY("iso5"),nQ(Lb),VY("iso5"),VY("iso6"),VY("mp41")]):SY("ftyp",[VY("isom"),nQ(Lb),VY("isom"),bb.holdsAvc?VY("avc1"):[],VY("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:Lb,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:Lb,start:Qb}=bb.writer.stopTrackingWrites();this.formatOptions.onFtyp(Lb,Qb)}this.ftypSize=bb.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const Qb of this.output.tracks)if(void 0===Qb.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(ob(this.writer),ob(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=AY(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const Qb of this.output.tracks)Qb.isVideoTrack()&&Qb.metadata.decoderConfig?this.getVideoTrackData(Qb,Qb.metadata.primingPacket??null,{decoderConfig:Qb.metadata.decoderConfig}):Qb.isAudioTrack()&&Qb.metadata.decoderConfig&&this.getAudioTrackData(Qb,Qb.metadata.primingPacket??null,{decoderConfig:Qb.metadata.decoderConfig});bb()}allTracksAreKnown(){for(const bb of this.output.tracks)if(!bb.source._closed&&!this.trackDatas.some((Lb=>Lb.track===bb)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const bb=this.trackDatas.map((bb=>{if("video"===bb.type)return bb.info.decoderConfig.codec;if("audio"===bb.type)return bb.info.decoderConfig.codec;return{webvtt:"wvtt"}[bb.track.source._codec]}));return(bb=>{let Lb=(bb.hasVideo?"video/":bb.hasAudio?"audio/":"application/")+(bb.isQuickTime?"quicktime":"mp4");bb.codecStrings.length>0&&(Lb+=`; codecs="${[...new Set(bb.codecStrings)].join(", ")}"`);return Lb})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((bb=>"video"===bb.type)),hasAudio:this.trackDatas.some((bb=>"audio"===bb.type)),codecStrings:bb})}getVideoTrackData(bb,Lb,Qb){const Yb=this.trackDatas.find((Lb=>Lb.track===bb));if(Yb)return Yb;KQ(Qb,bb.source._codec),ob(Qb),ob(Qb.decoderConfig);const Vb={...Qb.decoderConfig};ob(void 0!==Vb.codedWidth),ob(void 0!==Vb.codedHeight);let Hb=!1;if("avc"!==bb.source._codec||Vb.description){if("hevc"===bb.source._codec&&!Vb.description){if(!Lb)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const bb=CL(Lb.data);if(!bb)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");Vb.description=(bb=>{const Lb=[];Lb.push(bb.configurationVersion),Lb.push((3&bb.generalProfileSpace)<<6|(1&bb.generalTierFlag)<<5|31&bb.generalProfileIdc),Lb.push(bb.generalProfileCompatibilityFlags>>>24&255),Lb.push(bb.generalProfileCompatibilityFlags>>>16&255),Lb.push(bb.generalProfileCompatibilityFlags>>>8&255),Lb.push(255&bb.generalProfileCompatibilityFlags),Lb.push(...bb.generalConstraintIndicatorFlags),Lb.push(255&bb.generalLevelIdc),Lb.push(240|bb.minSpatialSegmentationIdc>>8&15),Lb.push(255&bb.minSpatialSegmentationIdc),Lb.push(252|3&bb.parallelismType),Lb.push(252|3&bb.chromaFormatIdc),Lb.push(248|7&bb.bitDepthLumaMinus8),Lb.push(248|7&bb.bitDepthChromaMinus8),Lb.push(bb.avgFrameRate>>8&255),Lb.push(255&bb.avgFrameRate),Lb.push((3&bb.constantFrameRate)<<6|(7&bb.numTemporalLayers)<<3|(1&bb.temporalIdNested)<<2|3&bb.lengthSizeMinusOne),Lb.push(255&bb.arrays.length);for(const Qb of bb.arrays){Lb.push((1&Qb.arrayCompleteness)<<7|63&Qb.nalUnitType),Lb.push(Qb.nalUnits.length>>8&255),Lb.push(255&Qb.nalUnits.length);for(const bb of Qb.nalUnits){Lb.push(bb.length>>8&255),Lb.push(255&bb.length);for(let Qb=0;Qb<bb.length;Qb++)Lb.push(bb[Qb])}}return new Uint8Array(Lb)})(bb),Hb=!0}}else{if(!Lb)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const bb=EL(Lb.data);if(!bb)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");Vb.description=(bb=>{const Lb=[];Lb.push(bb.configurationVersion),Lb.push(bb.avcProfileIndication),Lb.push(bb.profileCompatibility),Lb.push(bb.avcLevelIndication),Lb.push(252|3&bb.lengthSizeMinusOne),Lb.push(224|31&bb.sequenceParameterSets.length);for(const Qb of bb.sequenceParameterSets){const bb=Qb.byteLength;Lb.push(bb>>8),Lb.push(255&bb);for(let Yb=0;Yb<bb;Yb++)Lb.push(Qb[Yb])}Lb.push(bb.pictureParameterSets.length);for(const Qb of bb.pictureParameterSets){const bb=Qb.byteLength;Lb.push(bb>>8),Lb.push(255&bb);for(let Yb=0;Yb<bb;Yb++)Lb.push(Qb[Yb])}if((100===bb.avcProfileIndication||110===bb.avcProfileIndication||122===bb.avcProfileIndication||144===bb.avcProfileIndication)&&null!==bb.chromaFormat){ob(null!==bb.bitDepthLumaMinus8),ob(null!==bb.bitDepthChromaMinus8),ob(null!==bb.sequenceParameterSetExt),Lb.push(252|3&bb.chromaFormat),Lb.push(248|7&bb.bitDepthLumaMinus8),Lb.push(248|7&bb.bitDepthChromaMinus8),Lb.push(bb.sequenceParameterSetExt.length);for(const Qb of bb.sequenceParameterSetExt){const bb=Qb.byteLength;Lb.push(bb>>8),Lb.push(255&bb);for(let Yb=0;Yb<bb;Yb++)Lb.push(Qb[Yb])}}return new Uint8Array(Lb)})(bb),Hb=!0}const Sb=((bb,Lb)=>{const Qb=bb<0?-1:1;let Yb=0,Vb=1,Hb=1,Sb=0,rb=bb=Math.abs(bb);for(;;){const bb=Math.floor(rb),fb=bb*Hb+Yb,mb=bb*Sb+Vb;if(mb>Lb)return{num:Qb*Hb,den:Sb};if(Yb=Hb,Vb=Sb,Hb=fb,Sb=mb,rb=1/(rb-bb),!isFinite(rb))break}return{num:Qb*Hb,den:Sb}})(1/(bb.metadata.frameRate??tV),1e6).den,rb=Vb.displayAspectWidth,fb=Vb.displayAspectHeight,mb=void 0===rb||void 0===fb?{num:1,den:1}:AL({num:rb*Vb.codedHeight,den:fb*Vb.codedWidth}),Ab="ap4h"===Vb.codec||"ap4x"===Vb.codec,Fb={muxer:this,track:bb,type:"video",info:{width:Vb.codedWidth,height:Vb.codedHeight,pixelAspectRatio:mb,decoderConfig:Vb,requiresAnnexBTransformation:Hb,hasAlphaChannel:Ab},timescale:Sb,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:bb.source._nominalBitrate??bb.metadata.averageBitrate??0,maxBitrate:bb.source._nominalBitrate??bb.metadata.bitrate??0};return this.trackDatas.push(Fb),this.trackDatas.sort(((bb,Lb)=>bb.track.id-Lb.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Fb}getAudioTrackData(bb,Lb,Qb){const Yb=this.trackDatas.find((Lb=>Lb.track===bb));if(Yb)return Yb;MQ(Qb,bb.source._codec),ob(Qb),ob(Qb.decoderConfig);const Vb={...Qb.decoderConfig};let Hb=!1;if("aac"===bb.source._codec&&!Vb.description){if(!Lb)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const bb=hV(IQ.tempFromBytes(Lb.data));if(!bb)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const Qb=iL[bb.samplingFrequencyIndex],Yb=aL[bb.channelConfiguration];if(void 0===Qb||void 0===Yb)throw new Error("Invalid ADTS frame header.");Vb.description=lL({objectType:bb.objectType,outputSampleRate:Qb,outputNumberOfChannels:Yb}),Hb=!0}if(!Lb){if("ac3"===bb.source._codec||"eac3"===bb.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===bb.source._codec)throw new Error("DTS requires a priming packet.")}const Sb={muxer:this,track:bb,type:"audio",info:{numberOfChannels:Qb.decoderConfig.numberOfChannels,sampleRate:Qb.decoderConfig.sampleRate,decoderConfig:Vb,requiresPcmTransformation:!this.isFragmented&&wQ.includes(bb.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Hb,primingPacket:Lb},timescale:Vb.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:bb.source._nominalBitrate??bb.metadata.averageBitrate??0,maxBitrate:bb.source._nominalBitrate??bb.metadata.bitrate??0};return this.trackDatas.push(Sb),this.trackDatas.sort(((bb,Lb)=>bb.track.id-Lb.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Sb}getSubtitleTrackData(bb,Lb){const Qb=this.trackDatas.find((Lb=>Lb.track===bb));if(Qb)return Qb;oQ(Lb),ob(Lb),ob(Lb.config);const Yb={muxer:this,track:bb,type:"subtitle",info:{config:Lb.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:bb.source._nominalBitrate??bb.metadata.averageBitrate??0,maxBitrate:bb.source._nominalBitrate??bb.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(Yb),this.trackDatas.sort(((bb,Lb)=>bb.track.id-Lb.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Yb}async addEncodedVideoPacket(bb,Lb,Qb){const Yb=await this.mutex.acquire();try{const Yb=this.getVideoTrackData(bb,Lb,Qb);let Vb=Lb.data;if(Yb.info.requiresAnnexBTransformation){const bb=[...ML(Vb)].map((bb=>Vb.subarray(bb.offset,bb.offset+bb.length)));if(0===bb.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");Vb=IL(bb,4)}this.validateTimestamp(Yb.track,Lb.timestamp,"key"===Lb.type);const Hb=this.createSampleForTrack(Yb,Vb,Lb.timestamp,Lb.duration,Lb.type);await this.registerSample(Yb,Hb)}finally{Yb()}}async addEncodedAudioPacket(bb,Lb,Qb){const Yb=await this.mutex.acquire();try{const Yb=this.getAudioTrackData(bb,Lb,Qb);let Vb=Lb.data;if(Yb.info.requiresAdtsStripping){const bb=hV(IQ.tempFromBytes(Vb));if(!bb)throw new Error("Expected ADTS frame, didn\'t get one.");const Lb=null===bb.crcCheck?7:9;Vb=Vb.subarray(Lb)}this.validateTimestamp(Yb.track,Lb.timestamp,"key"===Lb.type);let Hb=Lb.timestamp,Sb=Lb.duration;if(Yb.info.requiresPcmTransformation){const bb=sQ(Yb.info.decoderConfig.codec).sampleSize*Yb.info.numberOfChannels;if(Sb=Vb.byteLength/bb/Yb.info.sampleRate,null!==Yb.info.expectedNextPcmPacketTimestamp){const bb=Hb-Yb.info.expectedNextPcmPacketTimestamp;if(bb<.01)Hb=Yb.info.expectedNextPcmPacketTimestamp;else{const Lb=await this.padWithSilence(Yb,Yb.info.expectedNextPcmPacketTimestamp,bb);Hb=Yb.info.expectedNextPcmPacketTimestamp+Lb}}Yb.info.expectedNextPcmPacketTimestamp=Hb+Sb}const rb=this.createSampleForTrack(Yb,Vb,Hb,Sb,Lb.type);await this.registerSample(Yb,rb)}finally{Yb()}}async padWithSilence(bb,Lb,Qb){const Yb=qV(Qb,bb.timescale);if(Qb=Yb/bb.timescale,Yb>0){const{sampleSize:Vb,silentValue:Hb}=sQ(bb.info.decoderConfig.codec),Sb=Yb*bb.info.numberOfChannels,rb=new Uint8Array(Vb*Sb).fill(Hb),fb=this.createSampleForTrack(bb,new Uint8Array(rb.buffer),Lb,Qb,"key");await this.registerSample(bb,fb)}return Qb}async addSubtitleCue(bb,Lb,Qb){const Yb=await this.mutex.acquire();try{const Yb=this.getSubtitleTrackData(bb,Qb);this.validateTimestamp(Yb.track,Lb.timestamp,!0),"webvtt"===bb.source._codec&&(Yb.cueQueue.push(Lb),await this.processWebVTTCues(Yb,Lb.timestamp))}finally{Yb()}}async processWebVTTCues(bb,Lb){for(;bb.cueQueue.length>0;){bb.lastCueEndTimestamp??=Math.min(0,bb.cueQueue[0].timestamp);const Qb=new Set([]);for(const fb of bb.cueQueue)ob(fb.timestamp<=Lb),ob(bb.lastCueEndTimestamp<=fb.timestamp+fb.duration),Qb.add(Math.max(fb.timestamp,bb.lastCueEndTimestamp)),Qb.add(fb.timestamp+fb.duration);const Yb=[...Qb].sort(((bb,Lb)=>bb-Lb)),Vb=Yb[0],Hb=Yb[1]??Vb;if(Lb<Hb)break;if(bb.lastCueEndTimestamp<Vb){this.auxWriter.seek(0);const Lb=FV();this.auxBoxWriter.writeBox(Lb);const Qb=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Yb=this.createSampleForTrack(bb,Qb,bb.lastCueEndTimestamp,Vb-bb.lastCueEndTimestamp,"key");await this.registerSample(bb,Yb),bb.lastCueEndTimestamp=Vb}this.auxWriter.seek(0);for(let Lb=0;Lb<bb.cueQueue.length;Lb++){const Qb=bb.cueQueue[Lb];if(Qb.timestamp>=Hb)break;CQ.lastIndex=0;const Yb=CQ.test(Qb.text),Sb=Qb.timestamp+Qb.duration;let rb=bb.cueToSourceId.get(Qb);if(void 0===rb&&Hb<Sb&&(rb=bb.nextSourceId++,bb.cueToSourceId.set(Qb,rb)),Qb.notes){const bb=XV(Qb.notes);this.auxBoxWriter.writeBox(bb)}const fb=wV(Qb.text,Yb?Vb:null,Qb.identifier??null,Qb.settings??null,rb??null);this.auxBoxWriter.writeBox(fb),Sb===Hb&&bb.cueQueue.splice(Lb--,1)}const Sb=this.auxTarget._getSlice(0,this.auxWriter.getPos()),rb=this.createSampleForTrack(bb,Sb,Vb,Hb-Vb,"key");await this.registerSample(bb,rb),bb.lastCueEndTimestamp=Hb}}createSampleForTrack(bb,Lb,Qb,Yb,Vb){return{timestamp:Qb,decodeTimestamp:Qb,duration:Yb,data:Lb,size:Lb.byteLength,type:Vb,timescaleUnitsToNextSample:qV(Yb,bb.timescale)}}processTimestamps(bb,Lb){if(0===bb.timestampProcessingQueue.length)return;if("audio"===bb.type&&bb.info.requiresPcmTransformation){ob(!this.isFragmented),bb.startTimestampOffset??=bb.timestampProcessingQueue[0].timestamp;let Lb=0;for(let Qb=0;Qb<bb.timestampProcessingQueue.length;Qb++){const Yb=bb.timestampProcessingQueue[Qb];Lb+=qV(Yb.duration,bb.timescale)}if(0===bb.timeToSampleTable.length)bb.timeToSampleTable.push({sampleCount:Lb,sampleDelta:1});else{hb(bb.timeToSampleTable).sampleCount+=Lb}return void(bb.timestampProcessingQueue.length=0)}const Qb=bb.timestampProcessingQueue.map((bb=>bb.timestamp)).sort(((bb,Lb)=>bb-Lb));this.isFragmented?bb.startTimestampOffset??=Math.min(Qb[0],0):bb.startTimestampOffset??=Qb[0];for(let Yb=0;Yb<bb.timestampProcessingQueue.length;Yb++){const Lb=bb.timestampProcessingQueue[Yb];Lb.decodeTimestamp=Qb[Yb];const Vb=qV(Lb.timestamp-Lb.decodeTimestamp,bb.timescale),Hb=qV(Lb.duration,bb.timescale);if(null!==bb.lastTimescaleUnits){ob(bb.lastSample);const Qb=qV(Lb.decodeTimestamp,bb.timescale,!1),Yb=Math.round(Qb-bb.lastTimescaleUnits);if(ob(Yb>=0),bb.lastTimescaleUnits+=Yb,bb.lastSample.timescaleUnitsToNextSample=Yb,!this.isFragmented){let Lb=hb(bb.timeToSampleTable);if(ob(Lb),1===Lb.sampleCount){Lb.sampleDelta=Yb;const Qb=bb.timeToSampleTable[bb.timeToSampleTable.length-2];Qb&&Qb.sampleDelta===Yb&&(Qb.sampleCount++,bb.timeToSampleTable.pop(),Lb=Qb)}else Lb.sampleDelta!==Yb&&(Lb.sampleCount--,bb.timeToSampleTable.push(Lb={sampleCount:1,sampleDelta:Yb}));Lb.sampleDelta===Hb?Lb.sampleCount++:bb.timeToSampleTable.push({sampleCount:1,sampleDelta:Hb});const Qb=hb(bb.compositionTimeOffsetTable);ob(Qb),Qb.sampleCompositionTimeOffset===Vb?Qb.sampleCount++:bb.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Vb})}}else bb.lastTimescaleUnits=qV(Lb.decodeTimestamp,bb.timescale,!1),this.isFragmented||(bb.timeToSampleTable.push({sampleCount:1,sampleDelta:Hb}),bb.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Vb}));bb.lastSample=Lb}if(bb.timestampProcessingQueue.length=0,ob(bb.lastSample),ob(null!==bb.lastTimescaleUnits),void 0!==Lb&&0===bb.lastSample.timescaleUnitsToNextSample){ob("key"===Lb.type);const Qb=qV(Lb.timestamp,bb.timescale,!1),Yb=Math.round(Qb-bb.lastTimescaleUnits);bb.lastSample.timescaleUnitsToNextSample=Yb}}async registerSample(bb,Lb){"key"===Lb.type&&this.processTimestamps(bb,Lb),bb.timestampProcessingQueue.push(Lb),this.isFragmented?(bb.sampleQueue.push(Lb),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(bb,Lb):await this.addSampleToTrack(bb,Lb)}async addSampleToTrack(bb,Lb){if(!this.isFragmented&&(bb.samples.push(Lb),"reserve"===this.fastStart)){const Lb=bb.track.metadata.maximumPacketCount;if(ob(void 0!==Lb),bb.samples.length>Lb)throw new Error(`Track #${bb.track.id} has already reached the maximum packet count (${Lb}). Either add less packets or increase the maximum packet count.`)}let Qb=!1;if(bb.currentChunk){bb.currentChunk.startTimestamp=Math.min(bb.currentChunk.startTimestamp,Lb.timestamp);const Yb=Lb.timestamp-bb.currentChunk.startTimestamp;if(this.isFragmented){const Vb=this.trackDatas.every((Qb=>{if(bb===Qb)return"key"===Lb.type;const Yb=Qb.sampleQueue[0];return Yb?"key"===Yb.type:Qb.closed}));Yb>=this.minimumFragmentDuration&&Vb&&Lb.timestamp>this.maxWrittenTimestamp&&(Qb=!0,await this.finalizeFragment())}else Qb=Yb>=.5}else Qb=!0;Qb&&(bb.currentChunk&&await this.finalizeCurrentChunk(bb),bb.currentChunk={startTimestamp:Lb.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),ob(bb.currentChunk),bb.currentChunk.samples.push(Lb),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,Lb.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,Lb.timestamp+Lb.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,Lb.timestamp))}async finalizeCurrentChunk(bb){if(ob(!this.isFragmented),ob(this.writer),!bb.currentChunk)return;bb.finalizedChunks.push(bb.currentChunk),this.finalizedChunks.push(bb.currentChunk);let Lb=bb.currentChunk.samples.length;if("audio"===bb.type&&bb.info.requiresPcmTransformation&&(Lb=bb.currentChunk.samples.reduce(((Lb,Qb)=>Lb+qV(Qb.duration,bb.timescale)),0)),0!==bb.compactlyCodedChunkTable.length&&hb(bb.compactlyCodedChunkTable).samplesPerChunk===Lb||bb.compactlyCodedChunkTable.push({firstChunk:bb.finalizedChunks.length,samplesPerChunk:Lb}),"in-memory"!==this.fastStart){bb.currentChunk.offset=this.writer.getPos();for(const Lb of bb.currentChunk.samples)ob(Lb.data),this.writer.write(Lb.data),Lb.data=null;await this.writer.flush()}else bb.currentChunk.offset=0}async interleaveSamples(){let bb=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(ob(this.isFragmented),bb||this.allTracksAreKnown())bb:for(;;){let Lb=null,Qb=1/0;for(const Vb of this.trackDatas){if(!bb&&0===Vb.sampleQueue.length&&!Vb.closed)break bb;Vb.sampleQueue.length>0&&Vb.sampleQueue[0].timestamp<Qb&&(Lb=Vb,Qb=Vb.sampleQueue[0].timestamp)}if(!Lb)break;const Yb=Lb.sampleQueue.shift();await this.addSampleToTrack(Lb,Yb)}}async finalizeFragment(){let bb=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(ob(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const bb=this.initBoxWriter??this.boxWriter;ob(bb),this.formatOptions.onMoov&&bb.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const Lb=FY(this);if(bb.writeBox(Lb),this.formatOptions.onMoov){const{data:Lb,start:Qb}=bb.writer.stopTrackingWrites();this.formatOptions.onMoov(Lb,Qb)}if(this.isCmaf){ob(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new uQ(this.writer);const bb=this.boxWriter.measureBox(fY()),Lb=this.boxWriter.measureBox(mY(this,0));this.segmentHeaderSize=bb+Lb,this.writer.seek(this.segmentHeaderSize)}}ob(this.writer),ob(this.boxWriter);const Lb=this.trackDatas.filter((bb=>bb.currentChunk));if(0===Lb.length)return void(bb&&await this.writer.flush());const Qb=this.nextFragmentNumber++,Yb=QV(Qb,Lb),Vb=this.writer.getPos(),Hb=Vb+this.boxWriter.measureBox(Yb);let Sb=Hb+8,rb=1/0;for(let wb=0;wb<Lb.length;wb++){const bb=Lb[wb];ob(bb.currentChunk),ob(null!==bb.startTimestampOffset),bb.currentChunk.offset=Sb,bb.currentChunk.moofOffset=Vb,bb.currentChunk.trafIndex=wb,bb.currentChunk.startTimestamp-=bb.startTimestampOffset;for(const Lb of bb.currentChunk.samples)Sb+=Lb.size,Lb.timestamp-=bb.startTimestampOffset,Lb.decodeTimestamp-=bb.startTimestampOffset;rb=Math.min(rb,bb.currentChunk.startTimestamp)}const fb=Sb-Hb,mb=fb>=2**32;if(mb)for(const wb of Lb)wb.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Ab=QV(Qb,Lb);if(this.boxWriter.writeBox(Ab),this.formatOptions.onMoof){const{data:bb,start:Lb}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(bb,Lb,rb)}ob(this.writer.getPos()===Hb),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const Fb=AY(mb);Fb.size=fb,this.boxWriter.writeBox(Fb),this.writer.seek(Hb+(mb?16:8));for(const wb of Lb)for(const bb of wb.currentChunk.samples)this.writer.write(bb.data),bb.data=null;if(this.formatOptions.onMdat){const{data:bb,start:Lb}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(bb,Lb)}for(const wb of Lb)wb.finalizedChunks.push(wb.currentChunk),this.finalizedChunks.push(wb.currentChunk),wb.currentChunk=null;bb&&await this.writer.flush()}async registerSampleFastStartReserve(bb,Lb){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(bb,Lb)):bb.sampleQueue.push(Lb)}async createFastStartReserveMdat(){ob(this.writer),ob(this.boxWriter),this.ensureOneEnabledTrack();const bb=FY(this),Lb=this.boxWriter.measureBox(bb)+this.computeSampleTableSizeUpperBound()+4096;ob(null!==this.ftypSize),this.writer.seek(this.ftypSize+Lb),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=AY(!0),this.boxWriter.writeBox(this.mdat);for(const Qb of this.trackDatas){for(const bb of Qb.sampleQueue)await this.addSampleToTrack(Qb,bb);Qb.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){ob("reserve"===this.fastStart);let bb=0;for(const Lb of this.trackDatas){const Qb=Lb.track.metadata.maximumPacketCount;ob(void 0!==Qb),bb+=8*Math.ceil(2/3*Qb),bb+=4*Qb,bb+=8*Math.ceil(2/3*Qb),bb+=12*Math.ceil(2/3*Qb),bb+=4*Qb,bb+=8*Qb}return bb}async onTrackClose(bb){const Lb=await this.mutex.acquire(),Qb=this.trackDatas.find((Lb=>Lb.track===bb));Qb&&(Qb.closed=!0,"subtitle"===Qb.type&&"webvtt"===bb.source._codec&&await this.processWebVTTCues(Qb,1/0),this.processTimestamps(Qb)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),Lb()}ensureOneEnabledTrack(){for(const bb of["video","audio","subtitle"]){const Lb=this.trackDatas.filter((Lb=>Lb.type===bb));if(0===Lb.length)continue;if(!Lb.some((bb=>!1!==bb.track.metadata.disposition?.default))){const bb=Lb[0];bb.track.metadata.disposition={...bb.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){ob(this.isFragmented);const bb=await this.mutex.acquire();try{for(const bb of this.trackDatas)"subtitle"===bb.type&&"webvtt"===bb.track.source._codec&&await this.processWebVTTCues(bb,1/0),this.processTimestamps(bb);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{bb()}}async finalize(){const bb=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const Qb of this.trackDatas)Qb.closed=!0,"subtitle"===Qb.type&&"webvtt"===Qb.track.source._codec&&await this.processWebVTTCues(Qb,1/0),this.processTimestamps(Qb);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const Qb of this.trackDatas){await this.finalizeCurrentChunk(Qb);const bb=uV(Qb);if(bb>0){let Lb=0;for(const bb of Qb.samples)Lb+=bb.size;Qb.avgBitrate=Math.round(8*Lb/bb)}else Qb.avgBitrate=0;let Lb=0,Yb=0,Vb=0;for(let Hb=0;Hb<Qb.samples.length;Hb++){const bb=Qb.samples[Hb];for(Yb+=bb.size;bb.decodeTimestamp-Qb.samples[Lb].decodeTimestamp>=1;)Yb-=Qb.samples[Lb].size,Lb++;Vb=Math.max(Vb,Yb)}if(Qb.maxBitrate=8*Vb,null!==Qb.startTimestampOffset)for(let Hb=0;Hb<Qb.samples.length;Hb++){const bb=Qb.samples[Hb];bb.timestamp-=Qb.startTimestampOffset,bb.decodeTimestamp-=Qb.startTimestampOffset}}if(ob(this.writer),ob(this.boxWriter),"in-memory"===this.fastStart){let bb;this.mdat=AY(!1);for(let Qb=0;Qb<2;Qb++){const Lb=FY(this),Qb=this.boxWriter.measureBox(Lb);bb=this.boxWriter.measureBox(this.mdat);let Yb=this.writer.getPos()+Qb+bb;for(const Vb of this.finalizedChunks){Vb.offset=Yb;for(const{data:Lb}of Vb.samples)ob(Lb),Yb+=Lb.byteLength,bb+=Lb.byteLength}if(Yb<2**32)break;bb>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const Lb=FY(this);if(this.boxWriter.writeBox(Lb),this.formatOptions.onMoov){const{data:bb,start:Lb}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(bb,Lb)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=bb,this.boxWriter.writeBox(this.mdat);for(const Qb of this.finalizedChunks)for(const bb of Qb.samples)ob(bb.data),this.writer.write(bb.data),bb.data=null;if(this.formatOptions.onMdat){const{data:bb,start:Lb}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(bb,Lb)}}else if(this.isFragmented)if(this.isCmaf){const bb=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(fY()),this.boxWriter.writeBox(mY(this,bb))}else{const bb=this.writer.getPos(),Qb=(Lb=this.trackDatas,SY("mfra",void 0,[...Lb.map(mV),AV()]));this.boxWriter.writeBox(Qb);const Yb=this.writer.getPos()-bb;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(Yb)}else{ob(this.mdat);const bb=this.boxWriter.offsets.get(this.mdat);ob(void 0!==bb);const Lb=this.writer.getPos()-bb;if(this.mdat.size=Lb,this.mdat.largeSize=Lb>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:bb,start:Lb}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(bb,Lb)}const Qb=FY(this);if("reserve"===this.fastStart){ob(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Qb);const bb=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:bb})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Qb);if(this.formatOptions.onMoov){const{data:bb,start:Lb}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(bb,Lb)}}var Lb;bb()}}var yV;!function(bb){bb[bb.EBML=440786851]="EBML",bb[bb.EBMLVersion=17030]="EBMLVersion",bb[bb.EBMLReadVersion=17143]="EBMLReadVersion",bb[bb.EBMLMaxIDLength=17138]="EBMLMaxIDLength",bb[bb.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",bb[bb.DocType=17026]="DocType",bb[bb.DocTypeVersion=17031]="DocTypeVersion",bb[bb.DocTypeReadVersion=17029]="DocTypeReadVersion",bb[bb.Void=236]="Void",bb[bb.Segment=408125543]="Segment",bb[bb.SeekHead=290298740]="SeekHead",bb[bb.Seek=19899]="Seek",bb[bb.SeekID=21419]="SeekID",bb[bb.SeekPosition=21420]="SeekPosition",bb[bb.Duration=17545]="Duration",bb[bb.Info=357149030]="Info",bb[bb.TimestampScale=2807729]="TimestampScale",bb[bb.MuxingApp=19840]="MuxingApp",bb[bb.WritingApp=22337]="WritingApp",bb[bb.Tracks=374648427]="Tracks",bb[bb.TrackEntry=174]="TrackEntry",bb[bb.TrackNumber=215]="TrackNumber",bb[bb.TrackUID=29637]="TrackUID",bb[bb.TrackType=131]="TrackType",bb[bb.FlagEnabled=185]="FlagEnabled",bb[bb.FlagDefault=136]="FlagDefault",bb[bb.FlagForced=21930]="FlagForced",bb[bb.FlagOriginal=21934]="FlagOriginal",bb[bb.FlagHearingImpaired=21931]="FlagHearingImpaired",bb[bb.FlagVisualImpaired=21932]="FlagVisualImpaired",bb[bb.FlagCommentary=21935]="FlagCommentary",bb[bb.FlagLacing=156]="FlagLacing",bb[bb.Name=21358]="Name",bb[bb.Language=2274716]="Language",bb[bb.LanguageBCP47=2274717]="LanguageBCP47",bb[bb.CodecID=134]="CodecID",bb[bb.CodecPrivate=25506]="CodecPrivate",bb[bb.CodecDelay=22186]="CodecDelay",bb[bb.SeekPreRoll=22203]="SeekPreRoll",bb[bb.DefaultDuration=2352003]="DefaultDuration",bb[bb.Video=224]="Video",bb[bb.PixelWidth=176]="PixelWidth",bb[bb.PixelHeight=186]="PixelHeight",bb[bb.DisplayWidth=21680]="DisplayWidth",bb[bb.DisplayHeight=21690]="DisplayHeight",bb[bb.DisplayUnit=21682]="DisplayUnit",bb[bb.AlphaMode=21440]="AlphaMode",bb[bb.Audio=225]="Audio",bb[bb.SamplingFrequency=181]="SamplingFrequency",bb[bb.Channels=159]="Channels",bb[bb.BitDepth=25188]="BitDepth",bb[bb.SimpleBlock=163]="SimpleBlock",bb[bb.BlockGroup=160]="BlockGroup",bb[bb.Block=161]="Block",bb[bb.BlockAdditions=30113]="BlockAdditions",bb[bb.BlockMore=166]="BlockMore",bb[bb.BlockAdditional=165]="BlockAdditional",bb[bb.BlockAddID=238]="BlockAddID",bb[bb.BlockDuration=155]="BlockDuration",bb[bb.ReferenceBlock=251]="ReferenceBlock",bb[bb.Cluster=524531317]="Cluster",bb[bb.Timestamp=231]="Timestamp",bb[bb.Cues=475249515]="Cues",bb[bb.CuePoint=187]="CuePoint",bb[bb.CueTime=179]="CueTime",bb[bb.CueTrackPositions=183]="CueTrackPositions",bb[bb.CueTrack=247]="CueTrack",bb[bb.CueClusterPosition=241]="CueClusterPosition",bb[bb.Colour=21936]="Colour",bb[bb.MatrixCoefficients=21937]="MatrixCoefficients",bb[bb.TransferCharacteristics=21946]="TransferCharacteristics",bb[bb.Primaries=21947]="Primaries",bb[bb.Range=21945]="Range",bb[bb.Projection=30320]="Projection",bb[bb.ProjectionType=30321]="ProjectionType",bb[bb.ProjectionPoseYaw=30323]="ProjectionPoseYaw",bb[bb.ProjectionPosePitch=30324]="ProjectionPosePitch",bb[bb.ProjectionPoseRoll=30325]="ProjectionPoseRoll",bb[bb.Attachments=423732329]="Attachments",bb[bb.AttachedFile=24999]="AttachedFile",bb[bb.FileDescription=18046]="FileDescription",bb[bb.FileName=18030]="FileName",bb[bb.FileMediaType=18016]="FileMediaType",bb[bb.FileData=18012]="FileData",bb[bb.FileUID=18094]="FileUID",bb[bb.Chapters=272869232]="Chapters",bb[bb.Tags=307544935]="Tags",bb[bb.Tag=29555]="Tag",bb[bb.Targets=25536]="Targets",bb[bb.TargetTypeValue=26826]="TargetTypeValue",bb[bb.TargetType=25546]="TargetType",bb[bb.TagTrackUID=25541]="TagTrackUID",bb[bb.TagEditionUID=25545]="TagEditionUID",bb[bb.TagChapterUID=25540]="TagChapterUID",bb[bb.TagAttachmentUID=25542]="TagAttachmentUID",bb[bb.SimpleTag=26568]="SimpleTag",bb[bb.TagName=17827]="TagName",bb[bb.TagLanguage=17530]="TagLanguage",bb[bb.TagString=17543]="TagString",bb[bb.TagBinary=17541]="TagBinary",bb[bb.ContentEncodings=28032]="ContentEncodings",bb[bb.ContentEncoding=25152]="ContentEncoding",bb[bb.ContentEncodingOrder=20529]="ContentEncodingOrder",bb[bb.ContentEncodingScope=20530]="ContentEncodingScope",bb[bb.ContentCompression=20532]="ContentCompression",bb[bb.ContentCompAlgo=16980]="ContentCompAlgo",bb[bb.ContentCompSettings=16981]="ContentCompSettings",bb[bb.ContentEncryption=20533]="ContentEncryption"}(yV||(yV={}));yV.EBML,yV.Segment,yV.SeekHead,yV.Info,yV.Cluster,yV.Tracks,yV.Cues,yV.Attachments,yV.Chapters,yV.Tags;const WV=new Uint32Array(256);for(let oH=0;oH<256;oH++){let bb=oH<<24;for(let Lb=0;Lb<8;Lb++)bb=2147483648&bb?bb<<1^79764919:bb<<1;WV[oH]=bb>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const DV=new Uint32Array(256);for(let oH=0;oH<256;oH++){let bb=oH<<24;for(let Lb=0;Lb<8;Lb++)bb=2147483648&bb?bb<<1^79764919:bb<<1;DV[oH]=bb>>>0&4294967295}const UV=bb=>{let Lb=4294967295;for(let Qb=0;Qb<bb.length;Qb++){const Yb=bb[Qb];Lb=(Lb<<8^DV[Lb>>>24^Yb])>>>0}return Lb},ZV=new Uint8Array(16);{const bb=cb(ZV);ZV[0]=0,bb.setUint16(1,45069,!1),bb.setUint16(3,1,!1),ZV[5]=193,ZV[6]=0,ZV[7]=0,bb.setUint16(8,1,!1),bb.setUint16(10,61440,!1),bb.setUint32(12,UV(ZV.subarray(0,12)),!1)}const nV=new Uint8Array(0);class vV{constructor(bb,Lb,Qb,Yb){let Vb=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Hb=arguments.length>5?arguments[5]:void 0,Sb=arguments.length>6?arguments[6]:void 0;if(this.data=bb,this.type=Lb,this.timestamp=Qb,this.duration=Yb,this.sequenceNumber=Vb,bb===nV&&void 0===Hb)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Hb&&(Hb=bb.byteLength),!(bb instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==Lb&&"delta"!==Lb)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(Qb))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(Yb)||Yb<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(Vb))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Hb)||Hb<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Sb&&("object"!==typeof Sb||!Sb))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Sb?.alpha&&!(Sb.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Sb?.alphaByteLength&&(!Number.isInteger(Sb.alphaByteLength)||Sb.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Hb,this.sideData=Sb??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===nV}get microsecondTimestamp(){return Math.trunc(HL*this.timestamp)}get microsecondDuration(){return Math.trunc(HL*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let bb=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:bb,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(bb,Lb){if(!(bb instanceof EncodedVideoChunk||bb instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const Qb=new Uint8Array(bb.byteLength);return bb.copyTo(Qb),new vV(Qb,bb.type,bb.timestamp/1e6,(bb.duration??0)/1e6,void 0,void 0,Lb)}clone(bb){if(void 0!==bb&&("object"!==typeof bb||null===bb))throw new TypeError("options, when provided, must be an object.");if(void 0!==bb?.data&&!(bb.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==bb?.type&&"key"!==bb.type&&"delta"!==bb.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==bb?.timestamp&&!Number.isFinite(bb.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==bb?.duration&&!Number.isFinite(bb.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==bb?.sequenceNumber&&!Number.isFinite(bb.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==bb?.sideData&&("object"!==typeof bb.sideData||null===bb.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new vV(bb?.data??this.data,bb?.type??this.type,bb?.timestamp??this.timestamp,bb?.duration??this.duration,bb?.sequenceNumber??this.sequenceNumber,this.byteLength,bb?.sideData??this.sideData)}}var RV;!function(bb){bb[bb.PCM=1]="PCM",bb[bb.IEEE_FLOAT=3]="IEEE_FLOAT",bb[bb.ALAW=6]="ALAW",bb[bb.MULAW=7]="MULAW",bb[bb.EXTENSIBLE=65534]="EXTENSIBLE"}(RV||(RV={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let dV=-1/0,bH=-1/0,LH=null;"undefined"!==typeof FinalizationRegistry&&(LH=new FinalizationRegistry((bb=>{const Lb=performance.now();"video"===bb.type?(Lb-dV>=1e3&&(PL._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),dV=Lb),"undefined"!==typeof VideoFrame&&bb.data instanceof VideoFrame&&bb.data.close()):(Lb-bH>=1e3&&(PL._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),bH=Lb),"undefined"!==typeof AudioData&&bb.data instanceof AudioData&&bb.data.close())})));const QH=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(QH);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class YH{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(bb){}close(){if(this._closingPromise)return;const bb=this._connectedTrack;if(!bb)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===bb.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==bb.output.state&&"finalized"!==bb.output.state&&bb.output._muxer.onTrackClose(bb)})()}async _flushOrWaitForOngoingClose(bb){return this._closingPromise??=(async()=>{await this._flushAndClose(bb),this._closed=!0})()}}class VH extends YH{constructor(bb){if(super(),!FQ.includes(bb))throw new TypeError(`Invalid video codec \'${bb}\'. Must be one of: ${FQ.join(", ")}.`);this._codec=bb}}const HH=(bb,Lb)=>{if(bb.metadata.hasOnlyKeyPackets&&"key"!==Lb.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class SH extends VH{constructor(bb){super(bb)}add(bb,Lb){if(!(bb instanceof vV))throw new TypeError("packet must be an EncodedPacket.");if(bb.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==Lb&&(!Lb||"object"!==typeof Lb))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),HH(this._connectedTrack,bb),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,bb,Lb)}}class rH extends YH{constructor(bb){if(super(),!GQ.includes(bb))throw new TypeError(`Invalid audio codec \'${bb}\'. Must be one of: ${GQ.join(", ")}.`);this._codec=bb}}class fH extends YH{constructor(bb){if(super(),!TQ.includes(bb))throw new TypeError(`Invalid subtitle codec \'${bb}\'. Must be one of: ${TQ.join(", ")}.`);this._codec=bb}}class mH{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((bb=>FQ.includes(bb)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((bb=>GQ.includes(bb)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((bb=>TQ.includes(bb)))}_codecUnsupportedHint(bb){return""}_isFragmentedIsobmff(){return!1}}class AH extends mH{constructor(){let bb=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!bb||"object"!==typeof bb)throw new TypeError("options must be an object.");if(void 0!==bb.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(bb.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==bb.minimumFragmentDuration&&(!mL(bb.minimumFragmentDuration)||bb.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==bb.onFtyp&&"function"!==typeof bb.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==bb.onMoov&&"function"!==typeof bb.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==bb.onMdat&&"function"!==typeof bb.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==bb.onMoof&&"function"!==typeof bb.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==bb.metadataFormat&&!["mdir","mdta","udta","auto"].includes(bb.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=bb}getSupportedTrackCounts(){const bb=2**32-1;return{video:{min:0,max:bb},audio:{min:0,max:bb},subtitle:{min:0,max:bb},total:{min:0,max:bb}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(bb){return new cV(bb,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class FH extends AH{constructor(bb){super(bb)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...FQ,...XQ,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...TQ]}_codecUnsupportedHint(bb){return(new XH).getSupportedCodecs().includes(bb)?" Switching to MOV will grant support for this codec.":""}}class wH extends AH{constructor(bb){super(bb)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...FQ,...XQ,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...TQ]}}class XH extends AH{constructor(bb){super(bb)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...FQ,...GQ]}_codecUnsupportedHint(bb){return(new FH).getSupportedCodecs().includes(bb)?" Switching to MP4 will grant support for this codec.":""}}const GH=["video","audio","subtitle"];class TH{constructor(bb,Lb,Qb,Yb,Vb){this.id=bb,this.output=Lb,this.type=Qb,this.source=Yb,this.metadata=Vb}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(bb){if(!(bb instanceof TH))throw new TypeError("other must be an OutputTrack.");if(this===bb)return!1;const Lb=FL(this.metadata.group),Qb=FL(bb.metadata.group);for(const Yb of Lb){if(this.type!==bb.type&&Qb.some((bb=>Yb===bb)))return!0;if(Qb.some((bb=>Yb._pairedGroups.has(bb))))return!0}return!1}}class kH extends TH{constructor(bb,Lb,Qb,Yb){super(bb,Lb,"video",Qb,Yb)}}class iH extends TH{constructor(bb,Lb,Qb,Yb){super(bb,Lb,"audio",Qb,Yb)}}class aH extends TH{constructor(bb,Lb,Qb,Yb){super(bb,Lb,"subtitle",Qb,Yb)}}class lH{constructor(){this._pairedGroups=new Set}pairWith(bb){if(!(bb instanceof lH))throw new TypeError("other must be an OutputTrackGroup.");if(this===bb)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(bb),bb._pairedGroups.add(this)}}const NH=bb=>{if(!bb||"object"!==typeof bb)throw new TypeError("metadata must be an object.");if(void 0!==bb.languageCode&&(Lb=bb.languageCode,!VL.test(Lb)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var Lb;if(void 0!==bb.name&&"string"!==typeof bb.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==bb.disposition&&(bb=>{if(!bb||"object"!==typeof bb)throw new TypeError("disposition must be an object.");if(void 0!==bb.default&&"boolean"!==typeof bb.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==bb.primary&&"boolean"!==typeof bb.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==bb.forced&&"boolean"!==typeof bb.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==bb.original&&"boolean"!==typeof bb.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==bb.commentary&&"boolean"!==typeof bb.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==bb.hearingImpaired&&"boolean"!==typeof bb.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==bb.visuallyImpaired&&"boolean"!==typeof bb.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(bb.disposition),void 0!==bb.maximumPacketCount&&(!Number.isInteger(bb.maximumPacketCount)||bb.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==bb.bitrate&&(!Number.isFinite(bb.bitrate)||bb.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==bb.averageBitrate&&(!Number.isFinite(bb.averageBitrate)||bb.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==bb.group&&!(bb.group instanceof lH)&&(!Array.isArray(bb.group)||bb.group.some((bb=>!(bb instanceof lH)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class sH extends wL{get target(){const bb="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(bb);const Lb=this._getRootTarget();if(rL(Lb))throw new TypeError(bb);return Lb}constructor(bb){if(super(),this.state="pending",this.defaultTrackGroup=new lH,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new Rb,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!bb||"object"!==typeof bb)throw new TypeError("options must be an object.");if(!(bb.format instanceof mH))throw new TypeError("options.format must be an OutputFormat.");if(!(bb.target instanceof MV||bb.target instanceof BV))throw new TypeError("options.target must be a Target or a PathedTarget.");if(bb.target instanceof MV&&this._rememberTarget(bb.target),void 0!==bb.initTarget&&!(bb.initTarget instanceof MV)&&"function"!==typeof bb.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==bb.onFinalize&&"function"!==typeof bb.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=bb.format,this.MF=bb.target,this._onFinalize=bb.onFinalize??null,this._initTarget=bb.initTarget??null,this._initTarget instanceof MV&&this._rememberTarget(this._initTarget),this._muxer=bb.format._createMuxer(this)}_getTargetValidated(bb){ob(this.MF instanceof BV);const Lb=this.MF.getTarget(bb),Qb=bb=>{if(!(bb instanceof MV))throw new TypeError("getTarget must return a Target.");return bb};return rL(Lb)?Lb.then(Qb):Qb(Lb)}async _getTarget(bb){ob(this.MF instanceof BV);const Lb=await this._getTargetValidated(bb);return this._emit("target",{target:Lb,request:bb,isRoot:bb.isRoot}),"canceled"===this.state?await Lb._close():this._rememberTarget(Lb),Lb}_rememberTarget(bb){this._unfinalizedTargets.add(bb),bb.on("finalized",(()=>this._unfinalizedTargets.delete(bb)),{once:!0})}async _getInitTarget(){if(ob(null!==this._initTarget),this._initTarget instanceof MV)return this._initTarget;const bb=await this._initTarget();return"canceled"===this.state?await bb._close():this._rememberTarget(bb),bb}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.MF instanceof MV)return this._emit("target",{target:this.MF,request:null,isRoot:!0}),this._rootTarget=this.MF,this.MF;const bb={path:this.MF.rootPath,isRoot:!0,mimeType:this.format.mimeType},Lb=this._getTargetValidated(bb),Qb=Lb=>("canceled"===this.state?Lb._close():this._rememberTarget(Lb),this._emit("target",{target:Lb,request:bb,isRoot:!0}),this._rootTarget=Lb,Lb);return rL(Lb)?this._rootTargetPromise=Lb.then(Qb):Qb(Lb)}_getRootWriter(bb){return this._rootWriterPromise??=(async()=>{const Lb=await this._getRootTarget(),Qb=new pV(Lb,"boolean"===typeof bb?bb:bb(Lb));return Qb.start(),Qb})()}addVideoTrack(bb){let Lb=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(bb instanceof VH))throw new TypeError("source must be a VideoSource.");if(NH(Lb),void 0!==Lb.rotation&&![0,90,180,270].includes(Lb.rotation))throw new TypeError(`Invalid video rotation: ${Lb.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==Lb.flip&&"boolean"!==typeof Lb.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==Lb.transformationMatrix&&(!Array.isArray(Lb.transformationMatrix)||9!==Lb.transformationMatrix.length||!Lb.transformationMatrix.every((bb=>Number.isFinite(bb)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==Lb.frameRate&&(!Number.isFinite(Lb.frameRate)||Lb.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${Lb.frameRate}. Must be a positive number.`);if(void 0!==Lb.hasOnlyKeyPackets&&"boolean"!==typeof Lb.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==Lb.canBeTransparent&&"boolean"!==typeof Lb.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==Lb.decoderConfig&&KQ({decoderConfig:Lb.decoderConfig},bb._codec),void 0!==Lb.primingPacket){if(!(Lb.primingPacket instanceof vV))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Lb.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Qb={...Lb};return Qb.group??=this.defaultTrackGroup,this._addTrack(new kH(this.tracks.length+1,this,bb,Qb))}addAudioTrack(bb){let Lb=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(bb instanceof rH))throw new TypeError("source must be an AudioSource.");if(NH(Lb),void 0!==Lb.decoderConfig&&MQ({decoderConfig:Lb.decoderConfig},bb._codec),void 0!==Lb.primingPacket){if(!(Lb.primingPacket instanceof vV))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Lb.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Qb={...Lb};return Qb.group??=this.defaultTrackGroup,this._addTrack(new iH(this.tracks.length+1,this,bb,Qb))}addSubtitleTrack(bb){let Lb=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(bb instanceof fH))throw new TypeError("source must be a SubtitleSource.");NH(Lb);const Qb={...Lb};return Qb.group??=this.defaultTrackGroup,this._addTrack(new aH(this.tracks.length+1,this,bb,Qb))}setMetadataTags(bb){if((bb=>{if(!bb||"object"!==typeof bb)throw new TypeError("tags must be an object.");if(void 0!==bb.title&&"string"!==typeof bb.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==bb.description&&"string"!==typeof bb.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==bb.artist&&"string"!==typeof bb.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==bb.album&&"string"!==typeof bb.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==bb.albumArtist&&"string"!==typeof bb.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==bb.trackNumber&&(!Number.isInteger(bb.trackNumber)||bb.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==bb.tracksTotal&&(!Number.isInteger(bb.tracksTotal)||bb.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==bb.discNumber&&(!Number.isInteger(bb.discNumber)||bb.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==bb.discsTotal&&(!Number.isInteger(bb.discsTotal)||bb.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==bb.genre&&"string"!==typeof bb.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==bb.date&&(!(bb.date instanceof Date)||Number.isNaN(bb.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==bb.beatsPerMinute&&(!Number.isInteger(bb.beatsPerMinute)||bb.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==bb.lyrics&&"string"!==typeof bb.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==bb.images){if(!Array.isArray(bb.images))throw new TypeError("tags.images, when provided, must be an array.");for(const Lb of bb.images){if(!Lb||"object"!==typeof Lb)throw new TypeError("Each image in tags.images must be an object.");if(!(Lb.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof Lb.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(Lb.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==bb.comment&&"string"!==typeof bb.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==bb.raw){if(!bb.raw||"object"!==typeof bb.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const Lb of Object.values(bb.raw))if(null!==Lb&&"string"!==typeof Lb&&(!Array.isArray(Lb)||!Lb.every((bb=>"string"===typeof bb)))&&!(Lb instanceof Uint8Array)&&!(Lb instanceof GL)&&!(Lb instanceof TL)&&!XL(Lb))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(bb),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=bb}_addTrack(bb){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(bb.source._connectedTrack)throw new Error("Source is already used for a track.");const Lb=this.format.getSupportedTrackCounts(),Qb=this.tracks.reduce(((Lb,Qb)=>Lb+(Qb.type===bb.type?1:0)),0),Yb=Lb[bb.type].max;if(Qb===Yb)throw new Error(0===Yb?`${this.format._name} does not support ${bb.type} tracks.`:`${this.format._name} does not support more than ${Yb} ${bb.type} track`+(1===Yb?"":"s")+".");const Vb=Lb.total.max;if(this.tracks.length===Vb)throw new Error(`${this.format._name} does not support more than ${Vb} tracks`+(1===Vb?"":"s")+" in total.");if(bb.isVideoTrack()){const Lb=this.format.getSupportedVideoCodecs();if(0===Lb.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(bb.source._codec));if(!Lb.includes(bb.source._codec))throw new Error(`Codec \'${bb.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${Lb.map((bb=>`\'${bb}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(bb.source._codec))}else if(bb.isAudioTrack()){const Lb=this.format.getSupportedAudioCodecs();if(0===Lb.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(bb.source._codec));if(!Lb.includes(bb.source._codec))throw new Error(`Codec \'${bb.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Lb.map((bb=>`\'${bb}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(bb.source._codec))}else if(bb.isSubtitleTrack()){const Lb=this.format.getSupportedSubtitleCodecs();if(0===Lb.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(bb.source._codec));if(!Lb.includes(bb.source._codec))throw new Error(`Codec \'${bb.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Lb.map((bb=>`\'${bb}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(bb.source._codec))}return this.tracks.push(bb),bb.source._connectedTrack=bb,bb}hasEnoughTracks(){const bb=this.format.getSupportedTrackCounts();for(const Qb of GH){if(this.tracks.reduce(((bb,Lb)=>bb+(Lb.type===Qb?1:0)),0)<bb[Qb].min)return!1}const Lb=bb.total.min;return!(this.tracks.length<Lb)}async start(){const bb=this.format.getSupportedTrackCounts();for(const Qb of GH){const Lb=this.tracks.reduce(((bb,Lb)=>bb+(Lb.type===Qb?1:0)),0),Yb=bb[Qb].min;if(Lb<Yb)throw new Error(Yb===bb[Qb].max?`${this.format._name} requires exactly ${Yb} ${Qb} track${1===Yb?"":"s"}.`:`${this.format._name} requires at least ${Yb} ${Qb} track${1===Yb?"":"s"}.`)}const Lb=bb.total.min;if(this.tracks.length<Lb)throw new Error(Lb===bb.total.max?`${this.format._name} requires exactly ${Lb} track`+(1===Lb?"":"s")+".":`${this.format._name} requires at least ${Lb} track`+(1===Lb?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(PL._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const bb=this._mutex.acquire();try{await this._muxer.start();const bb=this.tracks.map((bb=>bb.source._start()));await Promise.all(bb)}finally{(await bb)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const bb=await this._mutex.acquire();try{const bb=this.tracks.map((bb=>bb.source._flushOrWaitForOngoingClose(!0)));await Promise.all(bb),await Promise.all([...this._unfinalizedTargets].map((bb=>bb._close()))),this._unfinalizedTargets.clear()}finally{bb()}})():void("finalized"===this.state&&PL._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(PL._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const bb=await this._mutex.acquire();try{const bb=this.tracks.map((bb=>bb.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(bb),await this._muxer.finalize(),this._rootWriterPromise){const bb=await this._rootWriterPromise;bb.finalized||(await bb.flush(),await bb.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(Lb){throw this.state="canceled",Lb}finally{await Promise.all([...this._unfinalizedTargets].map((bb=>bb._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),bb()}})()}}class xH{constructor(bb,Lb,Qb,Yb,Vb){this.frameDurationS=Qb,this.onFragment=Vb,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=Lb,this.lastTimestampUs=Lb;const Hb=bb=>{this.boxes.push(bb)};this.output=new sH({format:new FH({fastStart:"fragmented",minimumFragmentDuration:Yb,onFtyp:Hb,onMoov:Hb,onMoof:Hb,onMdat:bb=>{Hb(bb),this.fragmentDone()}}),target:new EV}),this.source=new SH(bb),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(bb,Lb){const Qb=new Uint8Array(bb.byteLength);bb.copyTo(Qb),this.addData(Qb,bb.type,bb.timestamp,Lb)}addData(bb,Lb,Qb,Yb){const Vb=new vV(bb,Lb,(Qb-this.firstTimestampUs)/1e6,this.frameDurationS),Hb=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,Qb),this.pending=this.pending.then((()=>(this.addingTimestampUs=Qb,this.source.add(Vb,Hb?{decoderConfig:Yb}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var bb;const Lb=zH(this.boxes);this.boxes=[],this.onFragment({bytes:Lb,endUs:null!==(bb=this.addingTimestampUs)&&void 0!==bb?bb:this.lastTimestampUs+1e6*this.frameDurationS})}}function zH(bb){const Lb=new Uint8Array(bb.reduce(((bb,Lb)=>bb+Lb.byteLength),0));let Qb=0;for(const Yb of bb)Lb.set(Yb,Qb),Qb+=Yb.byteLength;return Lb}class PH{constructor(bb,Lb,Qb,Yb){this.plan=bb,this.emit=Qb,this.onSlotsLow=Yb,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=Lb}get partCount(){return this.nextIndex}addFragment(bb){let{bytes:Lb,endUs:Qb}=bb;this.pendingBytes>0&&this.pendingBytes+Lb.byteLength>this.plan.maxBytes&&this.emitPending();let Yb=0;for(;Lb.byteLength-Yb>this.plan.maxBytes-this.pendingBytes;){const bb=this.plan.maxBytes-this.pendingBytes;this.hold(Lb.subarray(Yb,Yb+bb)),Yb+=bb,this.emitPending()}this.hold(Lb.subarray(Yb)),this.completeUntilUs=Qb,Qb-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(bb){this.pending.push(bb),this.pendingBytes+=bb.byteLength}emitPending(){var bb;const Lb=zH(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(bb=this.completeUntilUs)&&void 0!==bb?bb:this.partStartUs,this.emit({index:this.nextIndex++,bytes:Lb,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class gH{constructor(bb,Lb,Qb,Yb){let Vb=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Hb=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=bb,this.partPlan=Lb,this.post=Qb,this.onSegmentEncoded=Yb,this.journal=Vb,this.onMuxFailed=Hb,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(bb){const Lb=Mb()-bb;(Lb<this.epochOffsetMs||Lb-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=Lb)}recordingMs(bb){return bb/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(bb){const Lb=null===this.segment?0:(bb-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||Lb>=this.segmentDurationMs))&&(this.pendingCutUs=bb);const Qb=this.keyFrameMissed||this.pendingCutUs===bb;return this.cutRequested=!1,this.keyFrameMissed=!1,Qb}onChunk(bb,Lb,Qb){if(null!==Lb&&void 0!==Lb&&Lb.decoderConfig&&(this.decoderConfig=Lb.decoderConfig),null!==this.pendingCutUs&&bb.timestamp>=this.pendingCutUs){if("key"!==bb.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(bb.timestamp,Qb),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const Yb=this.segment;if(null===Yb.journalHeader)return Yb.mp4.add(bb,this.decoderConfig),bb.byteLength;const Vb=new Uint8Array(bb.byteLength);return bb.copyTo(Vb),Yb.mp4.addData(Vb,bb.type,bb.timestamp,this.decoderConfig),Yb.chunkTimestampsUs.push(bb.timestamp),Yb.unjournaled.push({recordingId:Yb.journalHeader.recordingId,segmentId:Yb.journalId,index:Yb.chunkCount++,timestampUs:bb.timestamp,key:"key"===bb.type,data:Vb}),performance.now()-Yb.lastJournalMs>=250&&this.journalChunks(Yb),bb.byteLength}openSegment(bb,Lb){const Qb=this.nextJournalId++,Yb=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:Qb,containerCodec:Lb.containerCodec,codec:Lb.codec,width:Lb.width,height:Lb.height,fps:Lb.fps,decoderConfig:this.decoderConfig,firstTimestampUs:bb,epochOffsetMs:this.epochOffsetMs}:null,Vb=[],Hb=new PH(this.partPlan,bb,(Hb=>{this.postPart(Qb,Lb,bb,Hb,null===Yb?null:Vb)}),(()=>{var bb;(null===(bb=this.segment)||void 0===bb?void 0:bb.journalId)===Qb&&this.requestCut()})),Sb=this.partPlan.keyframeIntervalMs/1e3*.9,rb=new xH(Lb.containerCodec,bb,1/Lb.fps,Sb,(bb=>{Hb.addFragment(bb)}));return this.post({type:"videoSegmentOpened",journalId:Qb}),{mp4:rb,parts:Hb,format:Lb,journalId:Qb,journalHeader:Yb,unjournaled:[],chunkTimestampsUs:Vb,chunkCount:0,lastJournalMs:performance.now()}}postPart(bb,Lb,Qb,Yb,Vb){const{width:Hb,height:Sb,codec:rb,fps:fb}=Lb,{startMs:mb}=function(bb,Lb,Qb,Yb){const Vb=bb/1e3+Qb;return{startMs:Vb,endMs:Vb+Lb/1e3+1e3/Yb}}(Qb,0,this.epochOffsetMs,fb),{completeUntilUs:Ab}=Yb,Fb=null===Ab?mb:this.recordingMs(Ab),wb=Yb.bytes.buffer,Xb=null===Vb||null===Ab?null:function(bb,Lb){let Qb=0,Yb=bb.length;for(;Qb<Yb;){const Vb=Qb+Yb>>1;bb[Vb]<Lb?Qb=Vb+1:Yb=Vb}return Qb}(Vb,Ab);this.post({type:"videoPart",journalId:bb,index:Yb.index,bytes:wb,meta:{startMs:mb,endMs:Fb,width:Hb,height:Sb,codec:rb},completeUntilUs:Ab,completeUntilIndex:Xb},[wb])}journalChunks(bb){const Lb=bb.journalHeader;null!==this.journal&&null!==Lb&&0!==bb.unjournaled.length&&(Lb.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...Lb},bb.unjournaled),bb.unjournaled=[],bb.lastJournalMs=performance.now())}closeSegment(bb){const Lb=this.segment;this.segment=null,this.pendingCutUs=null,null!==Lb&&(bb&&this.onSegmentEncoded(),this.journalChunks(Lb),this.finishing=this.finishing.then((async()=>{let bb=null;try{await Lb.mp4.finish()}catch(Qb){bb=Qb}Lb.parts.finish(),this.post({type:"videoSegmentClosed",journalId:Lb.journalId,parts:Lb.parts.partCount}),null!==bb&&(console.error("Failed to finish a session replay video segment.",bb),this.onMuxFailed(bb instanceof Error?bb.message:String(bb)))})).catch((bb=>{console.error("Failed to close a session replay video segment.",bb)})))}whenFinished(){return this.finishing}}function JH(bb,Lb){return null!==bb&&Lb>=bb}class eH{constructor(bb,Lb,Qb,Yb,Vb){let Hb=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=bb,this.cssSize=Qb,this.post=Yb,this.encoderPreference=Vb,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new zb,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new Xb(function(bb){const Lb=Fb.map((Lb=>wb(bb,Lb)));let Qb=Lb.length-1;for(;Qb>0&&Lb[Qb].maxFps===Lb[Qb-1].maxFps&&Lb[Qb].maxMacroblocks===Lb[Qb-1].maxMacroblocks;)Qb--;return Qb}(bb)),this.limiter=new ab(bb.maxFps),this.captureFps=bb.maxFps,this.segmenter=new gH(bb.segmentDurationMs,Lb,Yb,(()=>{this.encoderFailures=0}),Hb,(bb=>{this.stopVideo(`Muxer failed: ${bb}`)})),this.still=new eb(Yb),this.stats=this.emptyStats()}handleFrame(bb,Lb,Qb){const Yb=performance.now();try{this.stats.deliveredFrames++;const Vb=bb.timestamp/1e3;if(this.segmenter.noteFrameArrival(Vb),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(Vb))return void this.stats.droppedForFpsCap++;if(this.still.offer(bb,this.segmenter.recordingMs(bb.timestamp)),null===Qb)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(Lb),this.noteCaptureFps(Qb,Yb),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(JH(this.rebuildDueMs,Yb)||JH(this.fpsRebuildDueMs,Yb)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=JH(this.rebuildDueMs,Yb)?null:this.rebuildDueMs,this.fpsRebuildDueMs=JH(this.fpsRebuildDueMs,Yb)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,bb)}finally{bb.close();const Lb=performance.now()-Yb;this.stats.workerBusyMs+=Lb,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,Lb),this.maybePostStats(Yb)}}resize(bb){0!==bb.width&&0!==bb.height&&(this.cssSize=bb,this.scheduleRebuildIfSizeChanged())}updateHealth(bb,Lb){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const Qb=this.quality.getLevelIndex(),Yb=this.levelLimits().maxMacroblocks,Vb=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:bb,pingMs:Lb});if(this.backpressureDropsSinceHealth=0,Vb){const{maxFps:bb,maxMacroblocks:Lb}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:bb,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(bb),this.quality.getLevelIndex()<Qb?this.rebuildDueMs=performance.now()+2e3:(null===this.active||Lb!==Yb||bb<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(bb){return this.hidden=bb,bb?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(bb){this.suspended=!0;const Lb=this.operations.then(bb).catch((bb=>{console.error("Session replay encoder operation failed.",bb)})).finally((()=>{this.operations===Lb&&(this.suspended=!1)}));return this.operations=Lb,Lb}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var bb;null===(bb=this.active)||void 0===bb||bb.encoder.close(),this.active=null}async drainAndCloseSegment(){const bb=this.active;null===bb||await async function(bb,Lb){let Qb;const Yb=new Promise((bb=>{Qb=setTimeout((()=>{bb(!1)}),Lb)}));try{return await Promise.race([bb.then((()=>!0)),Yb])}finally{clearTimeout(Qb)}}(bb.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(bb,"flush timed out")}encode(bb,Lb){const Qb=this.segmenter.needsKeyFrame(Lb.timestamp)||Lb.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;Qb&&(this.lastKeyframeUs=Lb.timestamp);const Yb=this.scaleToEncoder(bb,Lb);try{bb.encoder.encode(Yb,{keyFrame:Qb})}catch(Vb){return void(Vb instanceof DOMException&&("InvalidStateError"===Vb.name||"EncodingError"===Vb.name)?this.failEncoder(bb,Vb.message):++this.refusedFrames>=30?this.failEncoder(bb,`refused 30 frames in a row: ${String(Vb)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",Vb))}finally{Yb!==Lb&&Yb.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(bb,Lb){let Qb=Lb;if(!this.scalerFailed)try{Qb=this.scaler.scale(Lb,bb.size)}catch(Yb){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",Yb)}return Qb.displayWidth===bb.size.width&&Qb.displayHeight===bb.size.height||(bb.sentMismatchedFrame=!0),Qb}onEncoderOutput(bb,Lb,Qb){const Yb=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(bb,Lb,{containerCodec:Qb.candidate.containerCodec,codec:Qb.candidate.config.codec,width:Qb.size.width,height:Qb.size.height,fps:Qb.fps}),this.stats.workerBusyMs+=performance.now()-Yb}noteBackingSize(bb){null!==this.backingSize&&Gb(this.backingSize,bb)||(this.backingSize=bb,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(bb,Lb){this.captureFps=bb,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=Lb+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(bb){return!Gb(bb.size,this.targetSize())||bb.maxMacroblocks!==this.levelLimits().maxMacroblocks||bb.fps!==this.encodeFps()}targetSize(){var bb;return function(bb,Lb,Qb){const Yb=Lb.width*Lb.height<bb.width*bb.height?Lb:bb;let Vb=Tb(Math.max(Yb.width,64)),Hb=Tb(Math.max(Yb.height,64));if(kb({width:Vb,height:Hb})>Qb){const bb=Vb,Lb=Hb;for(Vb=Tb(Vb*Math.sqrt(16*Qb*16/(Vb*Hb))),Hb=Tb(Vb*Lb/bb);kb({width:Vb,height:Hb})>Qb;)Vb-=2,Hb=Tb(Vb*Lb/bb)}return{width:Vb,height:Hb}}(this.cssSize,null!==(bb=this.backingSize)&&void 0!==bb?bb:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||Gb(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const bb=performance.now(),Lb=this.encodeFps(),Qb=this.targetSize(),{maxMacroblocks:Yb}=this.levelLimits(),Vb=Yb/this.config.maxMacroblocks,Hb=function(bb){const Lb={width:bb.width,height:bb.height,bitrate:bb.bitrate,framerate:bb.maxFps},Qb=[],Yb=[bb.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],Vb=bb.preferQualityLatency?xb:sb;for(const Hb of Yb)for(const bb of lb)for(const Yb of Nb)for(const Sb of Vb)Qb.push({config:{...Lb,codec:bb,hardwareAcceleration:Hb,bitrateMode:Yb,latencyMode:Sb,avc:{format:"avc"}},containerCodec:"avc"});return Qb.push({config:{...Lb,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),Qb}({...Qb,bitrate:Math.round(ib(this.config,Qb,Vb)*Lb/this.config.maxFps),maxFps:Lb,...this.encoderPreference});let Sb=null,rb=0;for(let Fb=this.firstViableCandidate;Fb<Hb.length&&null===Sb;Fb++){const bb=await VideoEncoder.isConfigSupported(Hb[Fb].config).catch((bb=>(console.warn("VideoEncoder.isConfigSupported threw.",Hb[Fb].config,bb),null)));null!==bb&&void 0!==bb&&bb.supported&&(Sb=Hb[Fb],rb=Fb,this.firstViableCandidate=Fb)}if(null===Sb)return void this.markUnavailable(`No supported encoder config at ${Qb.width}x${Qb.height}`);const fb=new VideoEncoder({output:(bb,Lb)=>{this.onEncoderOutput(bb,Lb,mb)},error:bb=>{this.failEncoder(mb,bb.message)}}),mb={encoder:fb,candidates:Hb,candidateIndex:rb,candidate:Sb,size:Qb,fps:Lb,maxMacroblocks:Yb,sentMismatchedFrame:!1};this.active=mb,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=JH(this.rebuildDueMs,bb)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{fb.configure(Sb.config)}catch(Ab){return void this.failEncoder(mb,Ab instanceof Error?Ab.message:String(Ab))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return wb(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(bb,Lb){console.error("Session replay encoder failed.",bb.candidate.config,Lb),this.active===bb&&(this.active=null,"closed"!==bb.encoder.state&&bb.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(bb,Lb,Qb){var Yb;let Vb=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Hb=null===(Yb=bb[Lb])||void 0===Yb?void 0:Yb.config.hardwareAcceleration;if(!("prefer-hardware"===Hb&&Qb||"no-preference"!==Hb&&Vb))return Lb+1;for(let Sb=Lb+1;Sb<bb.length;Sb++)if(bb[Sb].config.hardwareAcceleration!==Hb)return Sb;return bb.length}(bb.candidates,bb.candidateIndex,bb.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${Lb}`))}stopVideo(bb){if(this.unavailable)return;const Lb=this.active;this.active=null,null!==Lb&&"closed"!==Lb.encoder.state&&Lb.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(bb)}markUnavailable(bb){console.warn(`Session replay video stopped: ${bb}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:bb})}))}maybePostStats(bb){var Lb,Qb,Yb,Vb;const Hb=bb-this.statsWindowStartMs;if(Hb<5e3)return;const Sb=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Hb,qualityLevel:this.quality.getLevelIndex(),codec:null!==(Lb=null===Sb||void 0===Sb?void 0:Sb.candidate.config.codec)&&void 0!==Lb?Lb:null,hardwareAcceleration:null!==(Qb=null===Sb||void 0===Sb?void 0:Sb.candidate.config.hardwareAcceleration)&&void 0!==Qb?Qb:null,encodeWidth:null!==(Yb=null===Sb||void 0===Sb?void 0:Sb.size.width)&&void 0!==Yb?Yb:0,encodeHeight:null!==(Vb=null===Sb||void 0===Sb?void 0:Sb.size.height)&&void 0!==Vb?Vb:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=bb}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let KH=null,pH=0;function MH(bb){let Lb=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(bb,{transfer:Lb})}self.onmessage=bb=>{const Lb=bb.data;switch(Lb.type){case"init":KH=new eH(Lb.videoConfig,Lb.partPlan,Lb.cssSize,MH,Lb.encoderPreference,Lb.journalRecordingId&&mb.supported?{recordingId:Lb.journalRecordingId,journal:new mb}:null);break;case"frame":if(null===KH){console.warn("Session replay video worker got a frame before its pipeline started"),Lb.image.close();break}!function(bb,Lb,Qb,Yb,Vb){if(Lb instanceof VideoFrame)return void bb.handleFrame(Lb,Yb,Vb);let Hb;try{Hb=new VideoFrame(Lb,{timestamp:Qb})}catch(Sb){return 0===pH++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Sb),void(30===pH&&bb.stopVideo(`Bitmap frames keep failing: ${Sb instanceof Error?Sb.message:String(Sb)}`))}finally{Lb.close()}pH=0,bb.handleFrame(Hb,Yb,Vb)}(KH,Lb.image,Lb.timestampUs,Lb.nX,Lb.captureFps);break;case"resize":KH.resize(Lb.cssSize);break;case"health":KH.updateHealth(Lb.gameFps,Lb.pingMs);break;case"hidden":KH.setHidden(Lb.hidden);break;case"flush":KH.flushSegment();break;case"cut":KH.cutAtNextFrame();break;case"gameJoined":KH.gameJoined()}}})();', "Worker", void 0, Qb.p + "sessionReplayVideo.worker.767f08fd.worker.js")
    }

    function AL(bb) {
      return Math.max(2, 2 * Math.floor(bb / 2))
    }

    function FL(bb) {
      return Math.ceil(bb.width / 16) * Math.ceil(bb.height / 16)
    }
    class wL {
      constructor(bb) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / bb
      }
      setMaxFps(bb) {
        const Lb = 1e3 / bb;
        this.nextDueMs += Lb - this.intervalMs, this.intervalMs = Lb
      }
      shouldKeep(bb) {
        return !(bb < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = bb - this.nextDueMs > this.intervalMs ? bb + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class XL {
      constructor(bb, Lb, Qb) {
        this.budgetMsPerSecond = bb, this.minFps = Lb, this.smoothedCostMs = Qb
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(bb) {
        const Lb = this.paused ? .5 : .05;
        this.smoothedCostMs += (bb - this.smoothedCostMs) * Lb
      }
      maxFps(bb) {
        return this.paused ? .1 : Math.min(bb, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class GL {
      static isSupported() {
        const bb = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== bb && "requestFrame" in bb.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(bb, Lb, Qb) {
        this.onFrame = Lb, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = bb.captureStream(0);
        const Yb = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in Yb ? Yb : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Qb), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const bb of this.stream.getTracks()) bb.stop();
        this.video.srcObject = null
      }
    }
    class TL {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.worker = bb, this.grab = Yb, this.events = Vb, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = Qb.msPerSecond, this.frameCostFloorMs = Qb.frameCostFloorMs, this.budget = new XL(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = Lb, this.captureFps = this.budgetedFps(), this.frameLimiter = new wL(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(bb) {
        if (this.stop(), this.render = bb, "stream" === this.grab.path) {
          const Lb = new GL(bb.canvas, (bb => {
            this.onStreamFrame(bb)
          }), (bb => {
            this.stream === Lb && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${bb instanceof Error?bb.message:String(bb)}`))
          }));
          this.stream = Lb
        }
      }
      stop() {
        var bb;
        this.render = null, this.pendingGrab = null, null === (bb = this.stream) || void 0 === bb || bb.close(), this.stream = null
      }
      setMaxFps(bb) {
        this.wantedFps = bb, this.applyFps()
      }
      onAfterRender() {
        const bb = performance.timeOrigin + performance.now(),
          Lb = this.render;
        if (null === Lb) return;
        const Qb = performance.now();
        if (null !== this.pendingGrab) {
          if (Qb - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(bb)) return;
        const Yb = {
          startMs: Qb,
          timestampUs: Math.round(1e3 * bb),
          nX: {
            width: Lb.canvas.width,
            height: Lb.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, Yb) : "bitmap" === this.grab.path ? this.grabBitmap(Lb.canvas, Yb) : this.grabVideoFrame(Lb.canvas, Yb)
      }
      requestStreamFrame(bb, Lb) {
        this.pendingGrab = Lb;
        try {
          bb.request()
        } catch (Qb) {
          return this.pendingGrab = null, void this.grabFailed(Qb)
        }
        Lb.syncMs = performance.now() - Lb.startMs
      }
      grabVideoFrame(bb, Lb) {
        let Qb;
        try {
          Qb = new VideoFrame(bb, {
            timestamp: Lb.timestampUs
          })
        } catch (Yb) {
          return void this.grabFailed(Yb)
        }
        this.deliver(Qb, Lb), this.recordCost(Math.max(2 * (performance.now() - Lb.startMs), this.frameCostFloorMs))
      }
      grabBitmap(bb, Lb) {
        const Qb = this.grab.cssSize(),
          Yb = function(bb, Lb, Qb) {
            const Yb = Lb.width * Lb.height < bb.width * bb.height ? Lb : bb;
            let Vb = AL(Math.max(Yb.width, 64)),
              Hb = AL(Math.max(Yb.height, 64));
            if (FL({
                width: Vb,
                height: Hb
              }) > Qb) {
              const bb = Vb,
                Lb = Hb;
              for (Vb = AL(Vb * Math.sqrt(16 * Qb * 16 / (Vb * Hb))), Hb = AL(Vb * Lb / bb); FL({
                  width: Vb,
                  height: Hb
                }) > Qb;) Vb -= 2, Hb = AL(Vb * Lb / bb)
            }
            return {
              width: Vb,
              height: Hb
            }
          }(0 === Qb.width ? Lb.nX : Qb, Lb.nX, this.grab.maxMacroblocks);
        this.pendingGrab = Lb, createImageBitmap(bb, {
          resizeWidth: Yb.width,
          resizeHeight: Yb.height,
          resizeQuality: "low"
        }).then((bb => {
          this.pendingGrab === Lb ? (this.pendingGrab = null, this.deliverMeasured(bb, Lb)) : bb.close()
        }), (bb => {
          this.pendingGrab === Lb && (this.pendingGrab = null, this.grabFailed(bb))
        })), Lb.syncMs = performance.now() - Lb.startMs
      }
      onStreamFrame(bb) {
        const Lb = this.pendingGrab;
        if (null === Lb) return;
        this.pendingGrab = null;
        const Qb = performance.now();
        let Yb;
        try {
          Yb = new VideoFrame(bb, {
            timestamp: Lb.timestampUs
          })
        } catch (Vb) {
          return void this.grabFailed(Vb)
        }
        Lb.syncMs += performance.now() - Qb, this.deliverMeasured(Yb, Lb)
      }
      deliverMeasured(bb, Lb) {
        const Qb = performance.now();
        this.deliver(bb, Lb), this.recordCost(Math.max(Lb.syncMs + performance.now() - Qb, this.frameCostFloorMs))
      }
      deliver(bb, Lb) {
        const Qb = {
          type: "frame",
          image: bb,
          timestampUs: Lb.timestampUs,
          nX: Lb.nX,
          captureFps: Lb.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(Qb, [bb])
        } catch (Yb) {
          return bb.close(), void this.grabFailed(Yb)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(bb) {
        this.budget.record(bb), this.applyFps()
      }
      grabFailed(bb) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", bb);
        !(bb instanceof DOMException && "InvalidStateError" === bb.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${bb instanceof Error?bb.message:String(bb)}`))
      }
      applyFps() {
        const bb = this.budgetedFps();
        if (bb === this.captureFps) return;
        this.captureFps = bb, this.frameLimiter.setMaxFps(bb);
        const Lb = this.budgetMsPerSecond > 0 && this.budget.paused;
        Lb !== this.paused && (this.paused = Lb, this.events.pausedChanged(Lb, this.budget.averageCostMs), Lb && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var kL = Qb(1589);
    class iL {
      constructor(bb) {
        this.events = bb, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var bb;
        const Lb = (0, kL.ib)().gameRender();
        if (null === Lb || Lb.canvas === this.canvas) return Lb;
        const Qb = null !== this.canvas;
        return this.canvas = Lb.canvas, this.observe(Lb.canvas, null !== (bb = Lb.contextEvents) && void 0 !== bb ? bb : Lb.canvas), Qb ? this.events.onCanvasSwapped(Lb) : this.events.onFirstCanvas(Lb), Lb
      }
      stop() {
        var bb, Lb;
        null === (bb = this.resizeObserver) || void 0 === bb || bb.disconnect(), null === (Lb = this.listeners) || void 0 === Lb || Lb.abort()
      }
      observe(bb, Lb) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: Qb
        } = this.listeners;
        Lb.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: Qb
        }), Lb.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: Qb
        });
        const Yb = bb.getBoundingClientRect();
        this.size = {
          width: Math.round(Yb.width),
          height: Math.round(Yb.height)
        }, this.resizeObserver = new ResizeObserver((bb => {
          const Lb = bb[bb.length - 1].contentRect,
            Qb = {
              width: Math.round(Lb.width),
              height: Math.round(Lb.height)
            };
          0 !== Qb.width && 0 !== Qb.height && (this.size = Qb, this.events.onResized(Qb))
        })), this.resizeObserver.observe(bb)
      }
    }
    const aL = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      lL = 12e4;
    class NL extends Error {
      constructor(bb, Lb) {
        super(Lb), this.reason = bb
      }
    }
    class sL {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.access = bb, this.uploadToken = Lb, this.transport = Qb, this.callbacks = Yb, this.options = Vb, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(bb) {
        return this.segments.has(bb)
      }
      open(bb, Lb) {
        this.segments.set(bb, {
          journalId: bb,
          sequence: Lb,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(bb, Lb) {
        const Qb = this.segments.get(bb);
        if (void 0 !== Qb) {
          Qb.parts.push(Lb), Qb.bytes += Lb.bytes.byteLength, !Qb.cut && null === Qb.totalParts && Qb.bytes > this.options.maxHeldBytes / 2 && (Qb.cut = !0, this.callbacks.cut());
          for (const bb of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(bb, "byteCap"), this.downUntilMs = this.options.nowMs() + lL
          }
          this.pump()
        }
      }
      close(bb, Lb) {
        const Qb = this.segments.get(bb);
        void 0 !== Qb && (Qb.totalParts = Lb, this.pump())
      }
      forget(bb) {
        this.segments.delete(bb)
      }
      releaseAll() {
        for (const bb of this.segments.values()) bb.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: bb.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let bb = 0;
        for (const Lb of this.segments.values()) bb += Lb.bytes;
        return bb
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let Lb = this.nextWork(); null !== Lb; Lb = this.nextWork()) try {
            await this.advance(Lb)
          } catch (bb) {
            const Qb = bb instanceof NL ? bb.reason : "unreachable",
              Yb = "unreachable" === Qb || "refused" === Qb;
            console.warn(`Session replay part joiner failed on video segment ${Lb.sequence}; uploading ${Yb?"every held segment":"it"} straight to storage.`, bb), "unreachable" === Qb && (this.downUntilMs = this.options.nowMs() + lL);
            for (const Vb of Yb ? [...this.segments.values()] : [Lb]) this.handBack(Vb, Qb)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const bb of this.segments.values())
          if (bb.sentParts < bb.parts.length || bb.totalParts === bb.parts.length) return bb;
        return null
      }
      async advance(bb) {
        if (bb.sentParts < bb.parts.length) return this.expectHeld(await this.sendPart(bb, bb.parts[bb.sentParts])), void bb.sentParts++;
        for (let Lb = 0; this.owns(bb.journalId); Lb++) {
          const Qb = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: bb.sequence,
            parts: bb.parts.length
          })));
          if (!this.owns(bb.journalId)) return;
          if ("stored" === Qb.outcome && Qb.stored.parts === bb.parts.length) return this.segments.delete(bb.journalId), void this.callbacks.stored(bb.journalId, bb.sequence, Qb.stored);
          if ("missing" !== Qb.outcome || Lb >= 2) throw this.failure(Qb);
          for (const Lb of Qb.parts) {
            if (!this.owns(bb.journalId)) return;
            const Qb = bb.parts[Lb];
            if (void 0 === Qb) throw new NL("missing", `the joiner asked for part ${Lb} of ${bb.parts.length}`);
            this.expectHeld(await this.sendPart(bb, Qb))
          }
        }
      }
      sendPart(bb, Lb) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: bb.sequence,
          index: Lb.index,
          meta: {
            ...Lb.meta,
            startMs: Math.round(Lb.meta.startMs),
            endMs: Math.round(Lb.meta.endMs)
          },
          completeUntilUs: Lb.completeUntilUs
        }, Lb.bytes)))
      }
      expectHeld(bb) {
        if ("buffered" !== bb.outcome) throw this.failure(bb)
      }
      failure(bb) {
        if ("refused" === bb.outcome) return this.refused = !0, new NL("refused", `refused: ${bb.reason}`);
        const Lb = "stored" === bb.outcome ? "shortStored" : "missing" === bb.outcome ? "missing" : "closed";
        return new NL(Lb, `answered ${bb.outcome}`)
      }
      async request(bb) {
        for (let Qb = 1;; Qb++) {
          try {
            return await bb()
          } catch (Lb) {
            if (Qb >= 3) throw Lb
          }
          await this.options.wait(1e3 * 2 ** (Qb - 1))
        }
      }
      handBack(bb, Lb) {
        this.segments.delete(bb.journalId) && (this.stats.handBacks[Lb]++, this.callbacks.handBack(bb.journalId, bb.sequence, bb.parts, bb.totalParts))
      }
    }
    const xL = ob.e;
    class zL {
      constructor(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = bb, this.uploadToken = Lb, this.nextTelemetrySequence = Qb, this.queuedDomAfter = Yb, this.nowMs = Vb, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(bb, Lb, Qb, Yb, Vb) {
        const Hb = this.segment(bb, Lb, Qb, Yb);
        if (void 0 === Vb) return void this.request(Hb, 0);
        const Sb = Vb.then((() => {
          this.stopped || this.segments.get(gL(bb, Lb)) !== Hb || Hb.requested || this.request(Hb, 0), this.videoDue === Sb && (this.videoDue = null)
        }));
        this.videoDue = Sb
      }
      async takeDom(bb) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, bb);
        const Lb = this.dom;
        if ((null === Lb || void 0 === Lb ? void 0 : Lb.sequence) !== bb) return;
        this.dom = null;
        const Qb = await Lb.upload;
        return void 0 !== Qb && PL(Qb, this.nowMs()) ? Qb.upload : void 0
      }
      async get(bb, Lb, Qb, Yb, Vb) {
        const Hb = this.segment(bb, Lb, Qb, Vb),
          Sb = Hb.requests.find((bb => Yb >= bb.first && Yb < bb.end));
        if (void 0 === this.valid(Hb, Yb) && void 0 !== Sb) {
          const bb = await Sb.answer.catch((() => null));
          if (null !== bb && "rejected" in bb) return bb
        }
        let rb = this.valid(Hb, Yb);
        if (void 0 === rb) {
          const bb = await this.request(Hb, Yb).answer;
          if ("rejected" in bb) return bb;
          rb = bb[0]
        }
        return rb
      }
      takeTelemetry(bb) {
        const Lb = this.telemetry;
        if ((null === Lb || void 0 === Lb ? void 0 : Lb.sequence) === bb) return this.telemetry = null, PL(Lb.zA, this.nowMs()) ? Lb.zA.target : void 0
      }
      peek(bb, Lb, Qb) {
        const Yb = this.segments.get(gL(bb, Lb));
        return void 0 === Yb ? void 0 : this.valid(Yb, Qb)
      }
      expire(bb, Lb, Qb) {
        const Yb = this.segments.get(gL(bb, Lb)),
          Vb = null === Yb || void 0 === Yb ? void 0 : Yb.zA.get(Qb);
        if (void 0 !== Yb && void 0 !== Vb)
          for (const [Hb, Sb] of Yb.zA) Sb.expiresAtMs <= Vb.expiresAtMs && Yb.zA.delete(Hb)
      }
      stop() {
        this.stopped = !0
      }
      forget(bb, Lb) {
        this.segments.delete(gL(bb, Lb))
      }
      segment(bb, Lb, Qb, Yb) {
        const Vb = gL(bb, Lb);
        let Hb = this.segments.get(Vb);
        return void 0 === Hb && (Hb = {
          kind: bb,
          sequence: Lb,
          contentType: Qb,
          slots: Yb,
          zA: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(Vb, Hb)), Hb
      }
      valid(bb, Lb) {
        const Qb = bb.zA.get(Lb);
        return void 0 !== Qb && PL(Qb, this.nowMs()) ? Qb.target : void 0
      }
      telemetryToAskFor() {
        const bb = this.nextTelemetrySequence(),
          Lb = this.telemetry;
        return this.telemetryAsked === bb || null !== Lb && Lb.sequence === bb && PL(Lb.zA, this.nowMs()) ? null : bb
      }
      domToAskFor() {
        var bb;
        const Lb = this.queuedDomAfter(this.domTaken);
        return null === Lb || Lb.sequence === (null === (bb = this.dom) || void 0 === bb ? void 0 : bb.sequence) ? null : Lb
      }
      request(bb, Lb) {
        const Qb = Lb < bb.slots.count ? bb.slots.count : Lb + 1,
          Yb = this.nowMs();
        bb.requested = !0;
        const Vb = "video" === bb.kind ? this.telemetryToAskFor() : null;
        null !== Vb && (this.telemetryAsked = Vb);
        const Hb = "video" === bb.kind ? this.domToAskFor() : null,
          Sb = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: bb.kind,
            sequence: bb.sequence,
            contentType: bb.contentType,
            parts: {
              first: Lb,
              count: Qb - Lb,
              maxBytes: bb.slots.maxBytes
            },
            ...null === Vb ? {} : {
              nextTelemetry: {
                sequence: Vb,
                maxBytes: xL
              }
            },
            ...null === Hb ? {} : {
              dom: Hb
            }
          });
        if (null !== Hb) {
          const bb = Sb.then((bb => {
            if ("rejected" in bb || void 0 === bb.domUpload) return;
            const {
              expiresInSecs: Lb,
              ...Qb
            } = bb.domUpload;
            return {
              upload: Qb,
              expiresAtMs: Yb + 1e3 * Lb
            }
          }), (() => {
            var bb;
            (null === (bb = this.dom) || void 0 === bb ? void 0 : bb.sequence) === Hb.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Hb.sequence,
            upload: bb
          }
        }
        const rb = Sb.then((Qb => {
            var Hb, Sb;
            if ("rejected" in Qb) return Qb;
            const rb = Yb + 1e3 * Qb.expiresInSecs;
            Qb.targets.forEach(((Qb, Yb) => {
              bb.zA.set(Lb + Yb, {
                target: Qb,
                expiresAtMs: rb
              })
            }));
            return null !== Vb && Vb >= this.nextTelemetrySequence() && (null !== (Hb = null === (Sb = this.telemetry) || void 0 === Sb ? void 0 : Sb.sequence) && void 0 !== Hb ? Hb : -1) <= Vb && void 0 !== Qb.telemetryTarget && (this.telemetry = {
              sequence: Vb,
              zA: {
                target: Qb.telemetryTarget,
                expiresAtMs: rb
              }
            }), Qb.targets
          })),
          fb = {
            first: Lb,
            end: Qb,
            answer: rb
          };
        bb.requests.push(fb);
        const mb = () => {
          bb.requests.splice(bb.requests.indexOf(fb), 1), null !== Vb && this.telemetryAsked === Vb && (this.telemetryAsked = null)
        };
        return rb.then(mb, mb), fb
      }
    }

    function PL(bb, Lb) {
      return bb.expiresAtMs - 6e4 > Lb
    }

    function gL(bb, Lb) {
      return `${bb}:${Lb}`
    }
    const JL = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function eL(bb) {
      return new Promise((Lb => {
        const Qb = () => {
            clearTimeout(Yb), window.removeEventListener("online", Qb), Lb()
          },
          Yb = setTimeout(Qb, bb);
        window.addEventListener("online", Qb)
      }))
    }
    const KL = ["video", "dom"],
      pL = "video",
      ML = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      oL = "an earlier part of its segment was dropped",
      jL = new Set([403, 408, 409, 429]),
      IL = new Set(["RequestTimeout", "IncompleteBody"]);
    class EL {
      constructor(bb, Lb, Qb, Yb) {
        this.transport = bb, this.uploadToken = Lb, this.options = Qb, this.callbacks = Yb, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new zL(bb, Lb, (() => {
          var bb;
          return null !== (bb = this.nextSequence.get("telemetry")) && void 0 !== bb ? bb : 0
        }), (bb => {
          const Lb = this.queue.find((Lb => "dom" === Lb.kind && Lb.sequence > bb));
          return void 0 === Lb ? null : {
            sequence: Lb.sequence,
            byteLength: Lb.bytes.byteLength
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
        return this.queue.map((bb => {
          let {
            kind: Lb,
            sequence: Qb,
            meta: Yb
          } = bb;
          return {
            kind: Lb,
            sequence: Qb,
            meta: Yb
          }
        }))
      }
      openSegment(bb, Lb, Qb, Yb) {
        const Vb = this.takeSequence(bb);
        return this.prefetchTargets(bb, Vb, Lb, Qb, Yb), Vb
      }
      prefetchTargets(bb, Lb, Qb, Yb, Vb) {
        this.stopped || this.targets.prefetch(bb, Lb, Qb, Yb, Vb)
      }
      peekTarget(bb, Lb, Qb) {
        return this.targets.peek(bb, Lb, Qb)
      }
      closeSegment(bb, Lb) {
        this.targets.forget(bb, Lb), bb === pL && this.brokenSegments.delete(Lb)
      }
      enqueue(bb) {
        var Lb, Qb, Yb;
        const Vb = null !== (Lb = null !== (Qb = null === (Yb = bb.part) || void 0 === Yb ? void 0 : Yb.sequence) && void 0 !== Qb ? Qb : bb.sequence) && void 0 !== Lb ? Lb : null;
        if (this.stopped) return this.callbacks.onDropped(bb, "uploader stopped", Vb), null;
        if (null !== Vb && bb.kind === pL && this.brokenSegments.has(Vb)) return this.callbacks.onDropped(bb, oL, Vb), null;
        "still" === bb.kind && this.removeQueued(bb.kind);
        const Hb = {
            ...bb,
            sequence: null !== Vb && void 0 !== Vb ? Vb : this.takeSequence(bb.kind)
          },
          Sb = this.queue.findIndex(((Lb, Qb) => (Qb > 0 || !this.uploadInFlight) && ML[Lb.kind] > ML[bb.kind]));
        return this.queue.splice(-1 === Sb ? this.queue.length : Sb, 0, Hb), this.queuedBytes += bb.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Hb) ? Hb.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const bb of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= bb.bytes.byteLength, this.callbacks.onDropped(bb, "uploader stopped", bb.sequence)
      }
      takeSequence(bb) {
        var Lb;
        const Qb = null !== (Lb = this.nextSequence.get(bb)) && void 0 !== Lb ? Lb : 0;
        return this.nextSequence.set(bb, Qb + 1), Qb
      }
      removeQueued(bb) {
        for (let Lb = this.queue.length - 1; Lb >= (this.uploadInFlight ? 1 : 0); Lb--)
          if (this.queue[Lb].kind === bb) {
            const [bb] = this.queue.splice(Lb, 1);
            this.queuedBytes -= bb.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const bb of KL)
          for (const Lb of [!1, !0])
            for (let Qb = this.uploadInFlight ? 1 : 0; Qb < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const Yb = this.queue[Qb];
              if (Yb.kind !== bb || !0 === Yb.dropLast && !Lb) {
                Qb++;
                continue
              }
              const [Vb] = this.queue.splice(Qb, 1);
              this.queuedBytes -= Vb.bytes.byteLength, this.callbacks.onDropped(Vb, "backlog over cap", Vb.sequence), this.segmentBroken(Vb)
            }
      }
      segmentBroken(bb) {
        if (void 0 !== bb.part && bb.kind === pL) {
          this.brokenSegments.add(bb.sequence);
          for (let Lb = this.queue.length - 1; Lb >= (this.uploadInFlight ? 1 : 0); Lb--) {
            const Qb = this.queue[Lb];
            Qb.kind === pL && void 0 !== Qb.part && Qb.sequence === bb.sequence && (this.queue.splice(Lb, 1), this.queuedBytes -= Qb.bytes.byteLength, this.callbacks.onDropped(Qb, oL, Qb.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const bb = this.queue[0];
            this.uploadInFlight = !0;
            const Lb = await this.upload(bb);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= bb.bytes.byteLength, "uploaded" !== Lb.type ? (this.callbacks.onDropped(bb, Lb.reason, bb.sequence), this.segmentBroken(bb), "refused" !== Lb.type || this.stopped || "telemetry" !== bb.kind || (console.warn(`Session replay uploads refused (${Lb.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(Lb.reason))) : this.callbacks.onUploaded(bb, bb.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(bb) {
        let Lb = null,
          Qb = 0;
        for (let Vb = 1;; Vb++) {
          try {
            if (null === Lb) {
              const Qb = await this.requestTarget(bb);
              if ("rejected" in Qb) {
                if (!Qb.retryable) return {
                  type: "refused",
                  reason: Qb.reason
                };
                throw new Error(`rejected for now: ${Qb.reason}`)
              }
              Lb = Qb
            }
            try {
              "put" === Lb.type ? await this.transport.put(Lb.url, bb.bytes, bb.contentType, Lb.ifNoneMatch) : await this.transport.post(Lb.target, bb.bytes, bb.contentType)
            } catch (Yb) {
              if (Yb instanceof db.d && null !== Yb.status && Yb.status < 500 && !jL.has(Yb.status) && (null === Yb.storageCode || !IL.has(Yb.storageCode))) return console.warn(`Session replay ${bb.kind} segment ${bb.sequence} refused by storage:`, Yb), {
                type: "dropped",
                reason: Yb.message
              };
              throw Yb
            }
            return {
              type: "uploaded"
            }
          } catch (Yb) {
            const Vb = Yb instanceof Error ? Yb.message : String(Yb),
              Hb = void 0 === bb.part ? "" : ` part ${bb.part.index}`;
            if (console.warn(`Session replay ${bb.kind} segment ${bb.sequence}${Hb} upload failed:`, Yb), Yb instanceof db.d && (403 === Yb.status && (Lb = null, void 0 !== bb.part && this.targets.expire(bb.kind, bb.sequence, bb.part.index)), ++Qb >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: Vb
            }
          }
          const Hb = Math.min(3e4, this.options.baseBackoffMs * 2 ** (Vb - 1));
          if (await this.options.wait(Hb * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(bb) {
        const {
          part: Lb
        } = bb;
        if (void 0 !== Lb) {
          const Qb = await this.targets.get(bb.kind, bb.sequence, bb.contentType, Lb.index, Lb.slots);
          return "rejected" in Qb ? Qb : {
            type: "post",
            target: Qb
          }
        }
        const Qb = "dom" === bb.kind ? await this.targets.takeDom(bb.sequence) : void 0;
        if (void 0 !== Qb) return {
          type: "put",
          url: Qb.uploadUrl,
          ifNoneMatch: Qb.ifNoneMatch
        };
        const Yb = "telemetry" === bb.kind && bb.bytes.byteLength <= xL ? this.targets.takeTelemetry(bb.sequence) : void 0;
        if (void 0 !== Yb) return {
          type: "post",
          target: Yb
        };
        const Vb = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: bb.kind,
          sequence: bb.sequence,
          contentType: bb.contentType,
          byteLength: bb.bytes.byteLength
        });
        return "rejected" in Vb ? Vb : {
          type: "put",
          url: Vb.uploadUrl,
          ifNoneMatch: Vb.ifNoneMatch
        }
      }
    }
    class OL {
      constructor(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = bb, this.slots = Lb, this.manifest = Qb, this.journal = Yb, this.cut = Vb, this.joiner = Hb, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(bb, Lb) {
        switch (bb.type) {
          case "videoSegmentOpened": {
            var Qb, Yb;
            if (null !== (Qb = this.joiner) && void 0 !== Qb && Qb.accepting) {
              var Vb;
              const Lb = this.uploader.takeSequence("video");
              this.joiner.open(bb.journalId, Lb), this.openJournalId = bb.journalId, null === (Vb = this.journal) || void 0 === Vb || Vb.videoQueued(bb.journalId, Lb);
              break
            }
            const Hb = this.uploader.openSegment("video", "video/mp4", this.slots, Lb);
            this.segments.set(bb.journalId, {
              sequence: Hb,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = bb.journalId, null === (Yb = this.journal) || void 0 === Yb || Yb.videoQueued(bb.journalId, Hb);
            break
          }
          case "videoPart": {
            var Hb;
            if (null !== (Hb = this.joiner) && void 0 !== Hb && Hb.owns(bb.journalId)) {
              const {
                index: Lb,
                bytes: Qb,
                meta: Yb,
                completeUntilUs: Vb,
                completeUntilIndex: Hb
              } = bb;
              this.joiner.addPart(bb.journalId, {
                index: Lb,
                bytes: Qb,
                meta: Yb,
                completeUntilUs: Vb,
                completeUntilIndex: Hb
              });
              break
            }
            const Lb = this.segments.get(bb.journalId);
            void 0 !== Lb && this.enqueuePart(bb.journalId, Lb.sequence, bb);
            break
          }
          case "videoSegmentClosed": {
            var Sb;
            if (null !== (Sb = this.joiner) && void 0 !== Sb && Sb.owns(bb.journalId)) {
              var rb;
              if (this.openJournalId === bb.journalId && (this.openJournalId = null), bb.parts > 0) this.joiner.close(bb.journalId, bb.parts);
              else this.joiner.forget(bb.journalId), null === (rb = this.journal) || void 0 === rb || rb.videoSettled(bb.journalId);
              break
            }
            const Lb = this.segments.get(bb.journalId);
            if (void 0 === Lb) break;
            Lb.totalParts = bb.parts, this.openJournalId === bb.journalId && (this.openJournalId = null), this.maybeDone(bb.journalId, Lb);
            break
          }
        }
      }
      joinedStored(bb, Lb, Qb) {
        this.manifest.setVideoSegment(Lb, Qb.meta, null), this.storedWhole.set(Lb, bb)
      }
      joinedHandedBack(bb, Lb, Qb, Yb) {
        const Vb = {
          sequence: Lb,
          settledParts: 0,
          totalParts: Yb,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(bb, Vb), this.uploader.prefetchTargets("video", Lb, "video/mp4", this.slots);
        for (const Hb of Qb) this.enqueuePart(bb, Lb, Hb)
      }
      enqueuePart(bb, Lb, Qb) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: Qb.bytes,
          meta: {
            type: "video",
            meta: Qb.meta,
            journalId: bb,
            index: Qb.index,
            completeUntilUs: Qb.completeUntilUs,
            completeUntilIndex: Qb.completeUntilIndex
          },
          part: {
            sequence: Lb,
            index: Qb.index,
            slots: this.slots
          }
        })
      }
      landed(bb, Lb) {
        if (null !== bb.completeUntilUs && bb.meta.endMs > bb.meta.startMs) {
          var Qb, Yb;
          const Vb = this.segments.get(bb.journalId);
          void 0 !== Vb && (Vb.landedParts = bb.index + 1), this.manifest.setVideoSegment(Lb, bb.meta, bb.index + 1), null === (Qb = this.journal) || void 0 === Qb || Qb.videoPartLanded(bb.journalId, {
            partsLanded: bb.index + 1,
            completeUntilUs: bb.completeUntilUs,
            meta: bb.meta
          }, null !== (Yb = bb.completeUntilIndex) && void 0 !== Yb ? Yb : 0)
        }
        this.settled(bb)
      }
      dropped(bb) {
        this.settled(bb), bb.journalId === this.openJournalId && bb.journalId !== this.cutJournalId && (this.cutJournalId = bb.journalId, this.cut())
      }
      listed(bb, Lb) {
        if (null !== Lb)
          for (const [Yb, Vb] of this.segments) Vb.sequence === bb && (Vb.listedParts = Math.max(Vb.listedParts, Lb), this.maybeDone(Yb, Vb));
        else {
          const Lb = this.storedWhole.get(bb);
          var Qb;
          void 0 !== Lb && (this.storedWhole.delete(bb), null === (Qb = this.journal) || void 0 === Qb || Qb.videoSettled(Lb))
        }
      }
      settled(bb) {
        const Lb = this.segments.get(bb.journalId);
        void 0 !== Lb && (Lb.settledParts++, this.maybeDone(bb.journalId, Lb))
      }
      maybeDone(bb, Lb) {
        if (null === Lb.totalParts || Lb.settledParts < Lb.totalParts) return;
        const Qb = Lb.listedParts >= Lb.landedParts;
        var Yb, Vb;
        Lb.uploaded || (Lb.uploaded = !0, this.uploader.closeSegment("video", Lb.sequence), Qb || null === (Yb = this.journal) || void 0 === Yb || Yb.videoUploaded(bb));
        Qb && (this.segments.delete(bb), null === (Vb = this.journal) || void 0 === Vb || Vb.videoSettled(bb))
      }
    }
    var BL = Qb(5120),
      hL = Qb(6315);
    class tL {
      constructor(bb, Lb) {
        this.deps = bb, this.videoStatus = Lb, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new iL({
          onFirstCanvas: bb => {
            void 0 === bb.noVideo ? this.attachToCanvas(bb) : "recorded" === this.videoStatus && (this.deps.debug.videoUnavailableReason = bb.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: bb => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== bb.noVideo ? this.videoUnavailable(bb.noVideo) : null !== this.capture && (this.capture.start(bb), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: bb => {
            this.postToWorker({
              type: "resize",
              cssSize: bb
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
      attachToCanvas(bb) {
        if (null !== this.deps.videoConfig && "recorded" === this.videoStatus) try {
          this.startVideo(bb, this.deps.videoConfig)
        } catch (Lb) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", Lb), this.videoUnavailable(`video couldn't start: ${Lb instanceof Error?Lb.message:String(Lb)}`)
        }
      }
      startVideo(bb, Lb) {
        var Qb, Yb, Vb;
        const Hb = new mL,
          Sb = (0, Jb.p)(Lb),
          rb = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          fb = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => mb), rb),
          mb = new OL(this.deps.uploader, Sb, this.deps.manifest, this.deps.journal, rb, fb);
        Hb.onmessage = bb => {
          this.onWorkerMessage(bb.data, mb)
        }, Hb.onerror = bb => {
          console.error("Session replay video worker error.", bb.message), this.worker === Hb && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${bb.message||"it didn't load"}`))
        }, this.worker = Hb, this.uploads = mb, this.joiner = fb, this.deps.debug.joiner = null !== (Qb = null === fb || void 0 === fb ? void 0 : fb.stats) && void 0 !== Qb ? Qb : null, this.videoStarted = !0, this.deps.stills.start();
        const Ab = (0, qb.getOperatingSystem)(),
          Fb = (0, Cb.b)();
        this.postToWorker({
          type: "init",
          videoConfig: Lb,
          partPlan: {
            ...Sb,
            partDurationMs: Lb.partDurationMs,
            keyframeIntervalMs: Lb.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: Lb.softwareEncoderPlatforms.includes(Ab),
            preferQualityLatency: "ios" === Ab
          },
          journalRecordingId: null !== (Yb = null === (Vb = this.deps.journal) || void 0 === Vb ? void 0 : Vb.recordingId) && void 0 !== Yb ? Yb : null
        });
        const wb = function(bb, Lb, Qb, Yb) {
          const Vb = Yb && bb.streamGrabEngines.includes(Qb) ? "stream" : bb.videoFrameGrabPlatforms.includes(Lb) ? "videoFrame" : "bitmap";
          return {
            path: Vb,
            frameCostFloorMs: Math.max(bb.captureFrameCostFloorMs, "stream" === Vb ? 2.5 : 0, "ios" === Lb ? 3.5 : 0)
          }
        }(Lb, Ab, Fb, GL.isSupported() && !bb.renderer.endsWith("webgpu"));
        this.capture = new TL(Hb, Lb.maxFps, {
          msPerSecond: Lb.captureBudgetMsPerSecond,
          frameCostFloorMs: wb.frameCostFloorMs
        }, {
          path: wb.path,
          maxMacroblocks: Lb.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: bb => {
            this.endVideo(), this.videoStopped("stopped_error", bb)
          },
          pausedChanged: hL.o
        }), this.capture.start(bb)
      }
      createJoiner(bb, Lb, Qb) {
        return new sL(bb, this.deps.recording.uploadToken, new LL(bb.url), {
          stored: (bb, Qb, Yb) => {
            Lb().joinedStored(bb, Qb, Yb), this.deps.pageExit.segmentLanded()
          },
          handBack: (bb, Qb, Yb, Vb) => {
            Lb().joinedHandedBack(bb, Qb, Yb, Vb)
          },
          cut: Qb
        }, {
          wait: eL,
          nowMs: Date.now,
          maxHeldBytes: aL[this.deps.platformType]
        })
      }
      onWorkerMessage(bb, Lb) {
        var Qb, Yb, Vb, Hb;
        switch (bb.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            Lb.onWorkerMessage(bb, "videoSegmentOpened" === bb.type ? null === (Qb = this.deps.dom()) || void 0 === Qb ? void 0 : Qb.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(bb, document.hidden);
            break;
          case "stats":
            Vb = this.deps.debug, Hb = bb.stats, Vb.workerStats.push(Hb), Vb.workerStats.length > 120 && Vb.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(bb.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = bb.level, null === (Yb = this.capture) || void 0 === Yb || Yb.setMaxFps(bb.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, Kb.b)(),
              level: bb.level,
              maxFps: bb.maxFps,
              reason: bb.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${bb.level} (${bb.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(bb.reason)
        }
      }
      videoUnavailable(bb) {
        var Lb, Qb;
        null === (Lb = this.capture) || void 0 === Lb || Lb.stop(), this.capture = null, null === (Qb = this.worker) || void 0 === Qb || Qb.terminate(), this.worker = null, this.videoStopped("stopped_error", bb)
      }
      videoStopped(bb, Lb) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = Lb, "stopped_error" === bb && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(bb, Lb))
      }
      setVideoStatus(bb, Lb) {
        this.videoStatus = bb, (0, BL.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, hL.r)(bb, Lb)
      }
      maybeLogStats(bb) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const Lb = Math.round(1e3 * bb.encodedFrames / bb.windowMs);
        console.warn(`Session replay stats: ${Lb} fps encoded, ${bb.encodeWidth}x${bb.encodeHeight} ${bb.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var bb;
        null === (bb = this.capture) || void 0 === bb || bb.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const Lb = this.worker;
        this.worker = null, setTimeout((() => {
          null === Lb || void 0 === Lb || Lb.terminate()
        }), 15e3)
      }
      postToWorker(bb) {
        var Lb;
        null === (Lb = this.worker) || void 0 === Lb || Lb.postMessage(bb)
      }
    }
    const CL = 3 * ob.e / 4,
      qL = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var uL = Qb(43647);
    const cL = {
        count: 1,
        maxBytes: Jb.k
      },
      yL = "image/jpeg";
    class WL {
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ob.i;
        this.uploader = bb, this.manifest = Lb, this.relay = Qb, this.keepalive = Yb, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(bb, Lb) {
        let {
          bytes: Qb,
          small: Yb,
          atMs: Vb
        } = bb;
        const Hb = Qb.byteLength <= cL.maxBytes ? Qb : Yb;
        null !== Hb && (this.latest = {
          bytes: Hb,
          small: Yb,
          atMs: Vb
        }, Lb && this.upload())
      }
      upload() {
        var bb, Lb;
        const Qb = this.latest;
        if (this.stopped || null === Qb || Qb.atMs <= (null !== (bb = null === (Lb = this.queued) || void 0 === Lb ? void 0 : Lb.atMs) && void 0 !== bb ? bb : -1 / 0)) return;
        const Yb = this.takeSequence();
        this.queued = {
          atMs: Qb.atMs,
          sequence: Yb
        }, this.uploader.enqueue({
          kind: "still",
          contentType: yL,
          bytes: Qb.bytes,
          meta: {
            type: "still",
            atMs: Qb.atMs,
            sequence: Yb
          },
          part: {
            sequence: Yb,
            index: 0,
            slots: cL
          }
        })
      }
      landed(bb) {
        this.manifest.setStill(bb.atMs, bb.sequence), this.uploader.closeSegment("still", bb.sequence)
      }
      dropped(bb) {
        this.uploader.closeSegment("still", bb.sequence)
      }
      beacon() {
        var bb, Lb, Qb, Yb;
        const Vb = this.latest;
        if (this.stopped || null === Vb || Vb.atMs <= (null !== (bb = null === (Lb = this.manifest.contents.still) || void 0 === Lb ? void 0 : Lb.atMs) && void 0 !== bb ? bb : -1 / 0)) return;
        const Hb = (null === (Qb = this.queued) || void 0 === Qb ? void 0 : Qb.atMs) === Vb.atMs ? this.queued : null;
        if (null !== Hb && this.keepalive.isInFlight(yL)) return void this.manifest.setStill(Vb.atMs, Hb.sequence);
        const Sb = null !== (Yb = null === Hb || void 0 === Hb ? void 0 : Hb.sequence) && void 0 !== Yb ? Yb : this.nextSequence,
          rb = this.uploader.peekTarget("still", Sb, 0);
        if (void 0 !== rb)
          for (const fb of [Vb.bytes, Vb.small])
            if (null !== fb && this.sendBeacon(rb, fb)) return null === Hb && this.takeSequence(), void this.manifest.setStill(Vb.atMs, Sb)
      }
      sendBeacon(bb, Lb) {
        var Qb, Yb;
        const Vb = null !== (Qb = null === (Yb = this.relay) || void 0 === Yb ? void 0 : Yb.beacon({
          method: "POST",
          url: bb.url,
          fields: bb.fields
        }, Lb, yL, this.keepalive)) && void 0 !== Qb ? Qb : null;
        if (null !== Vb) return Vb;
        const {
          form: Hb,
          byteLength: Sb
        } = (0, uL.f)(bb, Lb, yL);
        return this.keepalive.sendUploadBeacon(bb.url, Hb, Sb)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const bb = this.nextSequence++;
        return this.prefetchNext(), bb
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, yL, cL)
      }
    }
    var DL = Qb(6326),
      UL = Qb(43654),
      ZL = Qb(43662),
      nL = Qb(43670),
      vL = Qb(8516),
      RL = Qb(8518);

    function dL(bb) {
      return 50 * Math.floor(bb / 50)
    }
    class bQ {
      constructor() {
        this.writer = new vL.e((0, Kb.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(bb, Lb, Qb) {
        null !== bb && (this.setActionBits(bb.getActionBits(), (0, Kb.b)()), this.setPointerLocked(bb.isPointerLocked(), (0, Kb.b)()), this.unsubscribers.push(bb.onKey(((bb, Lb, Yb, Vb, Hb, Sb) => {
          const rb = (0, RL.f)(bb);
          Hb || !Qb ? this.writer.writeKey(dL(Sb), rb, Lb, Yb, Vb) : 0 !== rb && null === (0, RL.j)(bb) && this.writer.writeKey(dL(Sb), 0, Lb, Yb, Vb)
        })), bb.onActions(((bb, Lb) => {
          this.setActionBits(bb, Lb)
        })), bb.onPointerLock(((bb, Lb) => {
          this.setPointerLocked(bb, Lb)
        })))), this.unsubscribers.push((0, kL._)((() => {
          const bb = (0, kL.l)();
          this.writer.writeFrame((0, Kb.b)() - bb, bb), this.framesSinceFpsSample++, Lb()
        })))
      }
      writeState(bb, Lb) {
        this.writer.writeState((0, Kb.b)(), {
          backingWidth: bb.canvas.width,
          backingHeight: bb.canvas.height,
          cssWidth: bb.cssWidth,
          cssHeight: bb.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: bb.renderer,
          pingMs: bb.pingMs,
          hidden: Lb,
          qualityLevel: bb.qualityLevel
        })
      }
      writeEvent(bb) {
        this.writer.writeEvent((0, Kb.b)(), bb)
      }
      sampleFps() {
        const bb = performance.now(),
          Lb = bb - this.lastFpsSampleMs,
          Qb = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = bb, this.framesSinceFpsSample = 0, 0 === Qb || Lb <= 0 ? null : 1e3 * Qb / Lb
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const bb = this.writer.chunkStartMs,
          Lb = (0, Kb.b)(),
          Qb = this.writer.takeChunk(Lb);
        return 0 !== this.actionBits && this.writer.writeActions(Lb, this.actionBits), this.pointerLocked && this.writer.writeEvent(Lb, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: Qb,
          startMs: bb,
          endMs: Lb
        }
      }
      stop() {
        for (const bb of this.unsubscribers) bb();
        this.unsubscribers = []
      }
      setPointerLocked(bb, Lb) {
        bb !== this.pointerLocked && (this.pointerLocked = bb, this.writer.writeEvent(Lb, bb ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(bb, Lb) {
        bb !== this.actionBits && (this.actionBits = bb, this.writer.writeActions(dL(Lb), bb))
      }
    }
    var LQ = Qb(6342),
      QQ = Qb(43672);
    class YQ {
      constructor(bb, Lb) {
        var Qb;
        this.recording = bb, this.telemetry = new bQ, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const Yb = Lb.dryRun ? null : null !== (Qb = bb.partJoiner) && void 0 !== Qb ? Qb : null,
          Vb = null === Yb ? null : (0, Rb.k)(QL(Yb)),
          Sb = Lb.dryRun ? new uL.c : new uL.e((0, Mb.d)().segmentUploadUrl, {
            relay: Vb
          }),
          rb = Lb.dryRun ? function(bb) {
            var Lb, Qb, Yb, Vb;
            const Sb = Hb[bb],
              rb = Db("replayLowMemoryFps");
            return {
              ...Sb,
              maxFps: null !== (Lb = Db("replayMaxFps")) && void 0 !== Lb ? Lb : Sb.maxFps,
              maxMacroblocks: null !== (Qb = Db("replayMaxMacroblocks")) && void 0 !== Qb ? Qb : Sb.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (Yb = Db("replayCaptureBudgetMs")) && void 0 !== Yb ? Yb : Sb.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (Vb = Db("replayCaptureCostFloorMs")) && void 0 !== Vb ? Vb : Sb.captureFrameCostFloorMs,
              softwareEncoderPlatforms: Ub("replayEncoder", "software", "hardware", Sb.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: Ub("replayGrab", "videoFrame", "bitmap", Sb.videoFrameGrabPlatforms),
              streamGrabEngines: Zb(Sb.streamGrabEngines),
              lowMemoryVideo: null === rb ? Sb.lowMemoryVideo : {
                ...Sb.lowMemoryVideo,
                maxFps: rb
              }
            }
          }(Lb.platformType) : bb.videoConfig && (mb = bb.videoConfig, Ab = Lb.platformType, {
            ...Hb[Ab],
            ...mb
          });
        var mb, Ab;
        const Fb = (0, LQ.d)(rb);
        this.videoConfig = rb && (0, LQ.g)(rb), (0, BL.k)("recorded" === Fb ? "video" : "dom_only", bb), this.manifest = new Bb(bb.recordingId, bb.uploadToken, !Lb.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: bb.expiresAtMs - 6e4,
          onSend: bb => {
            var Lb;
            null === (Lb = this.journal) || void 0 === Lb || Lb.manifestSent(bb)
          },
          onListed: bb => {
            let {
              list: Lb,
              value: Qb
            } = bb;
            var Yb, Vb;
            if ("videoSegments" === Lb) null === (Yb = this.video.uploads) || void 0 === Yb || Yb.listed(Qb.sequence, null !== (Vb = Qb.parts) && void 0 !== Vb ? Vb : null);
            else if ("telemetrySegments" === Lb) {
              var Hb;
              null === (Hb = this.journal) || void 0 === Hb || Hb.telemetrySettled(Qb.sequence)
            } else {
              var Sb;
              null === (Sb = this.journal) || void 0 === Sb || Sb.domSettled(Qb.sequence)
            }
          }
        }), !Lb.dryRun && nL.e.supported && (this.journal = new HL(new nL.e, bb, this.manifest.contents, (0, Mb.d)())), this.debug = function() {
          const bb = {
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
          return window.sessionReplayDebug = bb, bb
        }(), this.uploader = new EL(Sb, bb.uploadToken, {
          ...JL,
          maxBacklogBytes: qL[Lb.platformType],
          wait: eL
        }, {
          onUploaded: (bb, Lb) => {
            var Qb;
            this.debug.uploadedBytesByKind[bb.kind] = (null !== (Qb = this.debug.uploadedBytesByKind[bb.kind]) && void 0 !== Qb ? Qb : 0) + bb.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(bb.meta, Lb, bb.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (bb, Lb, Qb) => {
            var Yb;
            if (console.warn(`Session replay dropped a ${bb.kind} segment: ${Lb}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === bb.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Yb = this.video.uploads) || void 0 === Yb || Yb.dropped(bb.meta);
            else if ("still" === bb.meta.type) this.stills.dropped(bb.meta);
            else if ("telemetry" === bb.meta.type && null !== Qb) {
              var Vb;
              null === (Vb = this.journal) || void 0 === Vb || Vb.telemetrySettled(Qb)
            } else if ("dom" === bb.meta.type && null !== Qb) {
              var Hb;
              null === (Hb = this.journal) || void 0 === Hb || Hb.domSettled(Qb)
            }
          },
          onStopped: bb => {
            this.stop(`uploads refused: ${bb}`)
          }
        }), this.stills = new WL(this.uploader, this.manifest, Vb), this.pageExit = new SL({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var bb, Lb;
            null === (bb = this.dom) || void 0 === bb || bb.cut(), null === (Lb = this.dom) || void 0 === Lb || Lb.cutAfterNextBatch()
          },
          postToWorker: bb => {
            this.video.postToWorker(bb)
          },
          writeEvent: bb => {
            this.telemetry.writeEvent(bb)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var bb;
            null === (bb = this.video.joiner) || void 0 === bb || bb.releaseAll()
          }
        }), this.video = new tL({
          recording: bb,
          videoConfig: this.videoConfig,
          joinerAccess: Yb,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: Lb.dryRun ? {
            logStats: !0 === cb.j.getItem("replayLogStats")
          } : Wb,
          platformType: Lb.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, Fb);
        const wb = Lb.dryRun ? function() {
          var bb;
          const Lb = null !== (bb = (0, yb.f)() ? ub.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== bb ? bb : cb.j.getItem("replayPostHogHost");
          return "string" === typeof Lb && Lb.length > 0 ? {
            apiHost: Lb,
            projectApiKey: "dry-run"
          } : null
        }() : bb.posthog;
        if (this.ownFpsMonitor = null === wb ? new QQ.b({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, fb.i.subscribe("sessionReplayLowFps", (bb => {
            let {
              low: Lb
            } = bb;
            this.isStopped || this.onLowFps(Lb)
          })), fb.i.subscribe("sessionReplayStayProgress", (bb => {
            !this.isStopped && this.manifest.updateCurrentStay(bb) && this.manifest.sendSoon()
          })), fb.i.subscribe("sessionReplayGameQuit", (bb => {
            let {
              reasons: Lb,
              gameName: Qb
            } = bb;
            Lb.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(Qb) && this.pageExit.sendManifest()
          })), null !== Lb.currentGame && (this.listStay(Lb.currentGame), fb.i.YF("sessionReplayStayOpened", Lb.currentGame.gameNameWithVariation)), this.start(bb.expiresAtMs), this.dom = null, null !== wb) {
          const Qb = new Pb(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: bb => this.isStopped || this.pageExit.isHiding || document.hidden && !bb
          }, this.journal, new gb.c, Lb.dryRun ? null : new tb(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = Qb, (0, hL.e)({
            recording: bb,
            posthog: wb,
            videoStatus: this.video.videoStatus,
            dryRun: Lb.dryRun,
            timelineJournal: this.journal,
            onDomBatch: bb => {
              Qb.add(bb)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.videoConfig) || void 0 === Lb ? void 0 : Lb.manifestIntervalMs) && void 0 !== bb ? bb : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(bb) {
        const {
          lobbyName: Lb,
          ...Qb
        } = bb;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Lb ? Qb : {
          ...Qb,
          lobbyName: Lb
        })
      }
      gameJoined(bb) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(bb), fb.i.YF("sessionReplayStayOpened", bb.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(bb, Lb) {
        this.isStopped || (this.manifest.addCreatorGrant(bb, Lb), this.manifest.send())
      }
      onLowFps(bb) {
        this.lowFpsOpen = bb, bb && this.manifest.flagCurrentGame("lowFps")
      }
      start(bb) {
        const Lb = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var bb;
          this.flushTelemetry(), null === (bb = this.dom) || void 0 === bb || bb.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, bb - Date.now() - 6e4))), this.pageExit.listen(Lb), this.telemetry.attach((0, ZL.e)(), (() => {
          var bb;
          null === (bb = this.video.capture) || void 0 === bb || bb.onAfterRender()
        }), (0, Sb.p)(this.recording));
        for (const Qb of ["error", "unhandledrejection"]) window.addEventListener(Qb, (bb => {
          (0, UL.c)(bb) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: Lb
        });
        (0, LQ.f)((() => {
          this.video.onCellular()
        }), Lb), null !== this.journal && (0, DL.e)(Lb)
      }
      stop(bb) {
        var Lb, Qb;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${bb}`), this.debug.stoppedReason = bb, this.lifetime.abort();
          for (const bb of this.timers) clearTimeout(bb);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, hL.s)(), this.telemetry.stop(), this.flushTelemetry(), null === (Lb = this.dom) || void 0 === Lb || Lb.cut(), null === (Qb = this.dom) || void 0 === Qb || Qb.close(), this.video.endVideo(), this.manifest.send(), (0, BL.k)("events_only", this.recording)
        }
      }
      onStateTick() {
        var bb, Lb;
        const Qb = this.video.canvasWatch.check();
        if (null === Qb) return;
        const {
          cssSize: Yb
        } = this.video.canvasWatch, Vb = rb.b.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (bb = Qb.backing) && void 0 !== bb ? bb : Qb.canvas,
          cssWidth: Yb.width,
          cssHeight: Yb.height,
          renderer: Qb.renderer,
          pingMs: Vb,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= CL && this.flushTelemetry();
        const Hb = this.telemetry.sampleFps(),
          Sb = document.hidden ? null : Hb;
        if (null === (Lb = this.ownFpsMonitor) || void 0 === Lb || Lb.addSample(Sb, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: Sb,
            pingMs: Vb
          }), null !== this.video.capture) {
          const {
            averageMs: bb,
            fps: Lb,
            grabPath: Qb
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: bb,
            budgetFps: Lb,
            grabPath: Qb
          }
        }
      }
      onSegmentUploaded(bb, Lb, Qb) {
        var Yb;
        if ("video" === bb.type) null === (Yb = this.video.uploads) || void 0 === Yb || Yb.landed(bb, Lb);
        else if ("still" === bb.type) this.stills.landed(bb);
        else if ("dom" === bb.type) {
          var Vb;
          null === (Vb = this.journal) || void 0 === Vb || Vb.domLanded(Lb, bb.chunk), this.manifest.addDomSegment({
            sequence: Lb,
            ...bb.chunk
          })
        } else {
          var Hb;
          null === (Hb = this.journal) || void 0 === Hb || Hb.telemetryLanded(Lb, Qb, bb.startMs, bb.endMs), this.manifest.addTelemetrySegment(Lb, bb.startMs, bb.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: bb,
          startMs: Lb,
          endMs: Qb
        } = this.telemetry.takeChunk(), Yb = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: bb,
          meta: {
            type: "telemetry",
            startMs: Lb,
            endMs: Qb
          }
        });
        var Vb;
        null !== Yb && (null === (Vb = this.journal) || void 0 === Vb || Vb.telemetryQueued(Yb, bb, Lb, Qb));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  36793: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb,
      h: () => Vb,
      j: () => rb,
      l: () => Hb,
      p: () => Sb
    });
    const Yb = 4194304,
      Vb = 16777216,
      Hb = 25,
      Sb = 4096,
      rb = 8192
  },
  36791: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      f: () => fb,
      i: () => Vb,
      k: () => rb,
      o: () => Sb,
      q: () => Ab,
      t: () => mb,
      v: () => Fb
    });
    var Yb = Qb(36793);
    const Vb = "/v1/part",
      Hb = "/v1/finish",
      Sb = "/v1/release",
      rb = "/v1/relay",
      fb = Yb.e,
      mb = 6e4,
      Ab = 15e3;

    function Fb(bb) {
      return Math.ceil(bb / 16384 * 1e3)
    }
  },
  8516: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Jb,
      f: () => eb
    });
    var Yb = Qb(8518);
    const Vb = 827609666,
      Hb = 2,
      Sb = 1,
      rb = 13,
      fb = 1,
      mb = 2,
      Ab = 3,
      Fb = 4,
      wb = 5,
      Xb = 7,
      Gb = 19,
      Tb = 6,
      kb = 7,
      ib = 7,
      ab = 1,
      lb = 2,
      Nb = 4,
      sb = 65535,
      xb = 10,
      zb = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Pb = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function gb(bb) {
      return Math.max(0, Math.min(sb, Math.round(bb)))
    }
    class Jb {
      constructor(bb) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(bb)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - rb
      }
      writeFrame(bb, Lb) {
        this.reserve(Xb);
        const Qb = this.view,
          Yb = this.length;
        Qb.setUint8(Yb, fb), Qb.setUint32(Yb + 1, this.timeUnits(bb), !0), Qb.setUint16(Yb + 5, gb(100 * Lb), !0), this.length += Xb
      }
      writeState(bb, Lb) {
        this.reserve(Gb);
        const Qb = this.view,
          Yb = this.length;
        Qb.setUint8(Yb, mb), Qb.setUint32(Yb + 1, this.timeUnits(bb), !0), Qb.setUint16(Yb + 5, gb(Lb.backingWidth), !0), Qb.setUint16(Yb + 7, gb(Lb.backingHeight), !0), Qb.setUint16(Yb + 9, gb(Lb.cssWidth), !0), Qb.setUint16(Yb + 11, gb(Lb.cssHeight), !0), Qb.setUint16(Yb + 13, gb(100 * Lb.devicePixelRatio), !0), Qb.setUint8(Yb + 15, zb.indexOf(Lb.renderer)), Qb.setUint16(Yb + 16, null === Lb.pingMs ? sb : gb(Math.min(Lb.pingMs, sb - 1)), !0), Qb.setUint8(Yb + 18, (Lb.hidden ? 1 : 0) | (7 & Lb.qualityLevel) << 1), this.length += Gb
      }
      writeEvent(bb, Lb) {
        this.reserve(Tb);
        const Qb = this.length;
        this.view.setUint8(Qb, Ab), this.view.setUint32(Qb + 1, this.timeUnits(bb), !0), this.view.setUint8(Qb + 5, Pb.indexOf(Lb)), this.length += Tb
      }
      writeActions(bb, Lb) {
        this.reserve(kb);
        const Qb = this.length;
        this.view.setUint8(Qb, Fb), this.view.setUint32(Qb + 1, this.timeUnits(bb), !0), this.view.setUint16(Qb + 5, Lb, !0), this.length += kb
      }
      writeKey(bb, Lb, Qb, Yb, Vb) {
        this.reserve(ib);
        const Hb = this.length;
        this.view.setUint8(Hb, wb), this.view.setUint32(Hb + 1, this.timeUnits(bb), !0), this.view.setUint8(Hb + 5, Lb), this.view.setUint8(Hb + 6, (Qb ? ab : 0) | (Yb ? lb : 0) | (Vb ? Nb : 0)), this.length += ib
      }
      takeChunk(bb) {
        const Lb = this.buffer.slice(0, this.length);
        return this.startChunk(bb), Lb
      }
      startChunk(bb) {
        this.baseEpochMs = bb, this.view.setUint32(0, Vb, !0), this.view.setUint8(4, Hb), this.view.setFloat64(5, bb, !0), this.length = rb
      }
      timeUnits(bb) {
        return Math.max(0, Math.round((bb - this.baseEpochMs) * xb))
      }
      reserve(bb) {
        if (this.length + bb <= this.buffer.byteLength) return;
        const Lb = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(Lb).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = Lb, this.view = new DataView(Lb)
      }
    }

    function eb(bb) {
      const Lb = new DataView(bb),
        Qb = bb.byteLength < rb ? 0 : Lb.getUint8(4);
      if (Qb < Sb || Qb > Hb || Lb.getUint32(0, !0) !== Vb) throw new Error(`Not a version ${Sb}-${Hb} replay telemetry chunk`);
      const gb = Lb.getFloat64(5, !0),
        Jb = {
          baseEpochMs: gb,
          inputRecorded: Qb >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        eb = bb => gb + Lb.getUint32(bb, !0) / xb;
      let Kb = rb;
      for (; Kb < bb.byteLength;) {
        const bb = Lb.getUint8(Kb);
        if (bb === fb) Jb.frames.push({
          atMs: eb(Kb + 1),
          cpuFrameMs: Lb.getUint16(Kb + 5, !0) / 100
        }), Kb += Xb;
        else if (bb === mb) {
          var pb;
          const bb = Lb.getUint16(Kb + 16, !0),
            Qb = Lb.getUint8(Kb + 18);
          Jb.states.push({
            atMs: eb(Kb + 1),
            backingWidth: Lb.getUint16(Kb + 5, !0),
            backingHeight: Lb.getUint16(Kb + 7, !0),
            cssWidth: Lb.getUint16(Kb + 9, !0),
            cssHeight: Lb.getUint16(Kb + 11, !0),
            devicePixelRatio: Lb.getUint16(Kb + 13, !0) / 100,
            renderer: null !== (pb = zb[Lb.getUint8(Kb + 15)]) && void 0 !== pb ? pb : "unknown",
            pingMs: bb === sb ? null : bb,
            hidden: 1 === (1 & Qb),
            qualityLevel: Qb >> 1 & 7
          }), Kb += Gb
        } else if (bb === Ab) {
          var Mb;
          Jb.events.push({
            atMs: eb(Kb + 1),
            event: null !== (Mb = Pb[Lb.getUint8(Kb + 5)]) && void 0 !== Mb ? Mb : "none"
          }), Kb += Tb
        } else if (bb === Fb && Jb.inputRecorded) Jb.actions.push({
          atMs: eb(Kb + 1),
          bits: Lb.getUint16(Kb + 5, !0)
        }), Kb += kb;
        else {
          if (bb !== wb || !Jb.inputRecorded) throw new Error(`Unknown replay telemetry record type ${bb} at byte ${Kb}`);
          {
            var ob;
            const bb = Lb.getUint8(Kb + 6);
            Jb.keys.push({
              atMs: eb(Kb + 1),
              code: null !== (ob = Yb.d[Lb.getUint8(Kb + 5)]) && void 0 !== ob ? ob : Yb.d[0],
              down: 0 !== (bb & ab),
              bound: 0 !== (bb & lb),
              inPlay: 0 !== (bb & Nb)
            }), Kb += ib
          }
        }
      }
      return Jb
    }
  },
  39088: bb => {
    bb.exports = function(bb, Lb, Qb, Yb) {
      var Vb = self || window;
      try {
        try {
          var Hb;
          try {
            Hb = new Vb.Blob([bb])
          } catch (mb) {
            (Hb = new(Vb.BlobBuilder || Vb.WebKitBlobBuilder || Vb.MozBlobBuilder || Vb.MSBlobBuilder)).append(bb), Hb = Hb.getBlob()
          }
          var Sb = Vb.URL || Vb.webkitURL,
            rb = Sb.createObjectURL(Hb),
            fb = new Vb[Lb](rb, Qb);
          return Sb.revokeObjectURL(rb), fb
        } catch (mb) {
          return new Vb[Lb]("data:application/javascript,".concat(encodeURIComponent(bb)), Qb)
        }
      } catch (mb) {
        if (!Yb) throw Error("Inline worker is not supported");
        return new Vb[Lb](Yb, Qb)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);