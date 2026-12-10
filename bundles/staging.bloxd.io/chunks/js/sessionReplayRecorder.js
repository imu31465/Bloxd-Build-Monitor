export const id = 71;
export const ids = [71];
export const modules = {
  40835: (rr, Wr, or) => {
    function mr() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function xr(rr) {
      return rr instanceof Uint8Array && (!mr() || !Buffer.isBuffer(rr))
    }

    function Vr(rr) {
      return rr instanceof ArrayBuffer
    }

    function Zr(rr) {
      return !!mr() && Buffer.isBuffer(rr)
    }
    var dr = or(40844).d,
      Rr = or(40851).e,
      gr = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Wr.c = function(rr) {
      if (!xr(rr) && !Vr(rr) && !Zr(rr)) throw new TypeError(gr);
      var Wr = !1,
        or = !1;
      xr(rr) ? Wr = !0 : Vr(rr) && (or = !0, rr = new Uint8Array(rr));
      var mr, dr, Xr, nr = new Rr(rr),
        Sr = nr.maxCompressedLength();
      if (Wr ? (mr = new Uint8Array(Sr), Xr = nr.compressToBuffer(mr)) : or ? (mr = new ArrayBuffer(Sr), dr = new Uint8Array(mr), Xr = nr.compressToBuffer(dr)) : (mr = Buffer.alloc(Sr), Xr = nr.compressToBuffer(mr)), !mr.slice) {
        var Er = new Uint8Array(Array.prototype.slice.call(mr, 0, Xr));
        if (Wr) return Er;
        if (or) return Er.buffer;
        throw new Error("Not implemented")
      }
      return mr.slice(0, Xr)
    }
  },
  40851: (rr, Wr) => {
    var or = new Array(15);

    function mr(rr, Wr) {
      return 506832829 * rr >>> Wr
    }

    function xr(rr, Wr) {
      return rr[Wr] + (rr[Wr + 1] << 8) + (rr[Wr + 2] << 16) + (rr[Wr + 3] << 24)
    }

    function Vr(rr, Wr, or) {
      return rr[Wr] === rr[or] && rr[Wr + 1] === rr[or + 1] && rr[Wr + 2] === rr[or + 2] && rr[Wr + 3] === rr[or + 3]
    }

    function Zr(rr, Wr, or, mr, xr) {
      return or <= 60 ? (mr[xr] = or - 1 << 2, xr += 1) : or < 256 ? (mr[xr] = 240, mr[xr + 1] = or - 1, xr += 2) : (mr[xr] = 244, mr[xr + 1] = or - 1 & 255, mr[xr + 2] = or - 1 >>> 8, xr += 3),
        function(rr, Wr, or, mr, xr) {
          var Vr;
          for (Vr = 0; Vr < xr; Vr++) or[mr + Vr] = rr[Wr + Vr]
        }(rr, Wr, mr, xr, or), xr + or
    }

    function dr(rr, Wr, or, mr) {
      return mr < 12 && or < 2048 ? (rr[Wr] = 1 + (mr - 4 << 2) + (or >>> 8 << 5), rr[Wr + 1] = 255 & or, Wr + 2) : (rr[Wr] = 2 + (mr - 1 << 2), rr[Wr + 1] = 255 & or, rr[Wr + 2] = or >>> 8, Wr + 3)
    }

    function Rr(rr, Wr, or, mr) {
      for (; mr >= 68;) Wr = dr(rr, Wr, or, 64), mr -= 64;
      return mr > 64 && (Wr = dr(rr, Wr, or, 60), mr -= 60), dr(rr, Wr, or, mr)
    }

    function gr(rr, Wr, dr, gr, Xr) {
      for (var nr = 1; 1 << nr <= dr && nr <= 14;) nr += 1;
      var Sr = 32 - (nr -= 1);
      "undefined" === typeof or[nr] && (or[nr] = new Uint16Array(1 << nr));
      var Er, Br = or[nr];
      for (Er = 0; Er < Br.length; Er++) Br[Er] = 0;
      var Nr, Ur, zr, Dr, pr, Kr, Lr, lr, Qr, Fr, ar = Wr + dr,
        Cr = Wr,
        Ar = Wr,
        fr = !0;
      if (dr >= 15)
        for (Nr = ar - 15, zr = mr(xr(rr, Wr += 1), Sr); fr;) {
          Kr = 32, Dr = Wr;
          do {
            if (Ur = zr, Lr = Kr >>> 5, Kr += 1, Dr = (Wr = Dr) + Lr, Wr > Nr) {
              fr = !1;
              break
            }
            zr = mr(xr(rr, Dr), Sr), pr = Cr + Br[Ur], Br[Ur] = Wr - Cr
          } while (!Vr(rr, Wr, pr));
          if (!fr) break;
          Xr = Zr(rr, Ar, Wr - Ar, gr, Xr);
          do {
            for (lr = Wr, Qr = 4; Wr + Qr < ar && rr[Wr + Qr] === rr[pr + Qr];) Qr += 1;
            if (Wr += Qr, Xr = Rr(gr, Xr, lr - pr, Qr), Ar = Wr, Wr >= Nr) {
              fr = !1;
              break
            }
            Br[mr(xr(rr, Wr - 1), Sr)] = Wr - 1 - Cr, pr = Cr + Br[Fr = mr(xr(rr, Wr), Sr)], Br[Fr] = Wr - Cr
          } while (Vr(rr, Wr, pr));
          if (!fr) break;
          zr = mr(xr(rr, Wr += 1), Sr)
        }
      return Ar < ar && (Xr = Zr(rr, Ar, ar - Ar, gr, Xr)), Xr
    }

    function Xr(rr) {
      this.array = rr
    }
    Xr.prototype.maxCompressedLength = function() {
      var rr = this.array.length;
      return 32 + rr + Math.floor(rr / 6)
    }, Xr.prototype.compressToBuffer = function(rr) {
      var Wr, or = this.array,
        mr = or.length,
        xr = 0,
        Vr = 0;
      for (Vr = function(rr, Wr, or) {
          do {
            Wr[or] = 127 & rr, (rr >>>= 7) > 0 && (Wr[or] += 128), or += 1
          } while (rr > 0);
          return or
        }(mr, rr, Vr); xr < mr;) Vr = gr(or, xr, Wr = Math.min(mr - xr, 65536), rr, Vr), xr += Wr;
      return Vr
    }, Wr.e = Xr
  },
  40844: (rr, Wr) => {
    var or = [0, 255, 65535, 16777215, 4294967295];

    function mr(rr, Wr, or, mr, xr) {
      var Vr;
      for (Vr = 0; Vr < xr; Vr++) or[mr + Vr] = rr[Wr + Vr]
    }

    function xr(rr, Wr, or, mr) {
      var xr;
      for (xr = 0; xr < mr; xr++) rr[Wr + xr] = rr[Wr - or + xr]
    }

    function Vr(rr) {
      this.array = rr, this.pos = 0
    }
    Vr.prototype.readUncompressedLength = function() {
      for (var rr, Wr, or = 0, mr = 0; mr < 32 && this.pos < this.array.length;) {
        if (rr = this.array[this.pos], this.pos += 1, (Wr = 127 & rr) << mr >>> mr !== Wr) return -1;
        if (or |= Wr << mr, rr < 128) return or;
        mr += 7
      }
      return -1
    }, Vr.prototype.uncompressToBuffer = function(rr) {
      for (var Wr, Vr, Zr, dr, Rr = this.array, gr = Rr.length, Xr = this.pos, nr = 0; Xr < Rr.length;)
        if (Wr = Rr[Xr], Xr += 1, 0 === (3 & Wr)) {
          if ((Vr = 1 + (Wr >>> 2)) > 60) {
            if (Xr + 3 >= gr) return !1;
            Zr = Vr - 60, Vr = 1 + ((Vr = Rr[Xr] + (Rr[Xr + 1] << 8) + (Rr[Xr + 2] << 16) + (Rr[Xr + 3] << 24)) & or[Zr]), Xr += Zr
          }
          if (Xr + Vr > gr) return !1;
          mr(Rr, Xr, rr, nr, Vr), Xr += Vr, nr += Vr
        } else {
          switch (3 & Wr) {
            case 1:
              Vr = 4 + (Wr >>> 2 & 7), dr = Rr[Xr] + (Wr >>> 5 << 8), Xr += 1;
              break;
            case 2:
              if (Xr + 1 >= gr) return !1;
              Vr = 1 + (Wr >>> 2), dr = Rr[Xr] + (Rr[Xr + 1] << 8), Xr += 2;
              break;
            case 3:
              if (Xr + 3 >= gr) return !1;
              Vr = 1 + (Wr >>> 2), dr = Rr[Xr] + (Rr[Xr + 1] << 8) + (Rr[Xr + 2] << 16) + (Rr[Xr + 3] << 24), Xr += 4
          }
          if (0 === dr || dr > nr) return !1;
          xr(rr, nr, dr, Vr), nr += Vr
        } return !0
    }, Wr.d = Vr
  },
  40822: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      SessionReplayRecorder: () => Xo
    });
    const mr = {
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
      xr = {
        ...mr,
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
      Vr = {
        desktop: mr,
        mobile: {
          ...xr,
          maxFps: 5
        },
        tablet: xr
      };
    var Zr = or(5144),
      dr = or(5179),
      Rr = or(25),
      gr = or(37373);
    const Xr = [2, 4, 9, 3],
      nr = Zr.g,
      Sr = [nr.MouseInteraction, nr.MouseMove, nr.TouchMove],
      Er = [nr.MouseMove, nr.MouseInteraction, nr.Scroll, nr.ViewportResize, nr.Input, nr.TouchMove, nr.MediaInteraction, nr.Drag],
      Br = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function Nr(rr) {
      if ("object" !== typeof rr || null === rr || Array.isArray(rr)) return !1;
      const Wr = rr.timestamp;
      return "number" === typeof Wr && Wr > 0 && Wr <= 864e13
    }

    function Ur(rr) {
      var Wr;
      return rr.type === Zr.e.IncrementalSnapshot ? null === (Wr = rr.data) || void 0 === Wr ? void 0 : Wr.source : void 0
    }
    class zr {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(rr) {
        this.eventCount++;
        const Wr = Ur(rr);
        this.timestamps.push(rr.timestamp), this.active.push(function(rr) {
          var Wr;
          return Er.includes(Ur(rr)) || rr.type === Zr.e.Custom && (null === (Wr = rr.data) || void 0 === Wr ? void 0 : Wr.tag) === Zr.r.active
        }(rr));
        const or = function(rr) {
          var Wr;
          const or = rr.data;
          if (rr.type === Zr.e.Custom && "$json_ld" === (null === or || void 0 === or ? void 0 : or.tag)) return;
          const mr = "string" === typeof(null === or || void 0 === or ? void 0 : or.href) ? or.href.trim() : void 0,
            xr = "string" === typeof(null === or || void 0 === or || null === (Wr = or.payload) || void 0 === Wr ? void 0 : Wr.href) ? or.payload.href.trim() : void 0;
          return mr || xr || void 0
        }(rr);
        or && this.addUrl(or), Wr === nr.MouseInteraction && Xr.includes(rr.data.type) && this.clickCount++, Wr === nr.Input && this.keypressCount++, Sr.includes(Wr) && this.mouseActivityCount++;
        const mr = rr.data;
        if (rr.type === Zr.e.Plugin && "rrweb/console@1" === (null === mr || void 0 === mr ? void 0 : mr.plugin)) {
          var xr;
          const rr = Br.get(null === (xr = mr.payload) || void 0 === xr ? void 0 : xr.level);
          "warn" === rr ? this.consoleWarnCount++ : "error" === rr ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(rr) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: rr,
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
      addUrl(rr) {
        const Wr = rr.slice(0, gr.q);
        this.firstUrl ??= Wr, this.urls.size < gr.o && !this.urls.has(Wr) && this.urlsLength + Wr.length <= gr.l && (this.urls.add(Wr), this.urlsLength += Wr.length)
      }
      activeMs() {
        var rr;
        const Wr = this.timestamps.map(((rr, Wr) => Wr)).sort(((rr, Wr) => this.timestamps[rr] - this.timestamps[Wr]));
        let or = 0,
          mr = null,
          xr = 0;
        for (const Zr of Wr) {
          const rr = this.timestamps[Zr],
            Wr = this.active[Zr],
            dr = !mr || Wr && !mr.isActive || mr.isActive && xr + 5e3 < rr;
          var Vr;
          if (xr = Wr ? rr : xr, dr) null !== (Vr = mr) && void 0 !== Vr && Vr.isActive && (or += Math.max(1, mr.end - mr.start)), mr = {
            start: rr,
            end: rr,
            isActive: Wr
          };
          else mr.end = rr
        }
        return null !== (rr = mr) && void 0 !== rr && rr.isActive && (or += Math.max(1, mr.end - mr.start)), Math.floor(or)
      }
    }
    const Dr = gr.h / 3;
    class pr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = rr, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new zr, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get Mn() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(rr) {
        const Wr = rr.events.filter(Nr),
          or = Wr.map((Wr => JSON.stringify([rr.windowId, Wr]) + "\n"));
        if (0 === or.length) return [];
        const mr = [],
          xr = or.reduce(((rr, Wr) => rr + Wr.length), 0);
        !this.Mn && this.chars + xr > this.chunkChars && mr.push(this.finish());
        let Vr = !1;
        return Wr.forEach(((rr, Wr) => {
          const xr = or[Wr];
          !this.Mn && this.chars + xr.length > this.chunkChars && (mr.push(this.finish()), Vr = !1), Vr || (this.counter.addMessage(), Vr = !0), this.counter.addEvent(rr), this.lines.push(xr), this.chars += xr.length, this.startMs = Math.min(this.startMs, rr.timestamp), this.endMs = Math.max(this.endMs, rr.timestamp), this.holdsSnapshot ||= rr.type === Zr.e.FullSnapshot || rr.type === Zr.e.Meta
        })), mr.filter((rr => null !== rr))
      }
      finish() {
        if (this.Mn) return null;
        const {
          startMs: rr,
          endMs: Wr,
          counter: or,
          holdsSnapshot: mr,
          chunkIndex: xr,
          tailedChars: Vr
        } = this, Zr = {
          text: this.lines.join(""),
          startMs: rr,
          endMs: Wr,
          counter: or,
          holdsSnapshot: mr,
          chunkIndex: xr,
          tailedChars: Vr
        };
        return this.reset(), Zr
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > Dr) return null;
        const rr = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, rr
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new zr, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function Kr(rr) {
      let {
        text: Wr
      } = rr;
      return Wr.length <= Dr
    }

    function Lr(rr) {
      const {
        text: Wr,
        startMs: or,
        endMs: mr,
        counter: xr,
        chunkIndex: Vr,
        tailedChars: Zr
      } = rr;
      return Zr !== Wr.length && Kr(rr) ? {
        chunkIndex: Vr,
        fromChar: Zr,
        text: Wr.slice(Zr),
        startMs: or,
        endMs: mr,
        summary: xr.finish(0)
      } : null
    }

    function lr(rr, Wr) {
      let {
        startMs: or,
        endMs: mr,
        counter: xr,
        holdsSnapshot: Vr
      } = rr, {
        bytes: Zr,
        inflatedBytes: dr
      } = Wr;
      return Zr.byteLength > gr.e || dr > gr.h ? (console.warn(`Session replay: dropped a ${dr}-byte page recording chunk, over the size limits`), null) : {
        bytes: Zr,
        startMs: or,
        endMs: mr,
        summary: xr.finish(dr),
        holdsSnapshot: Vr
      }
    }
    var Qr = or(40827);
    class Fr {
      constructor(rr, Wr, or, mr, xr) {
        this.uploader = rr, this.timing = Wr, this.journal = or, this.packer = mr, this.exit = xr, this.writer = new pr, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(rr) {
        this.pack(this.writer.add(rr)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const Wr = this.journal;
        null === Wr || null !== this.tailTimer || this.writer.Mn || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const rr = this.writer.takeTail();
          null !== rr && Wr.domTail(rr)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const rr = this.writer.finish();
        this.pack(null === rr ? [] : [rr])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.Mn) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const rr = this.packing[this.packing.length - 1];
        return void 0 !== rr ? new Promise((Wr => {
          const or = rr.onQueued;
          rr.onQueued = () => {
            null === or || void 0 === or || or(), Wr()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(rr) {
        const Wr = rr.filter((rr => {
            const Wr = function(rr) {
              let {
                text: Wr
              } = rr;
              return Wr.length <= gr.h || (console.warn(`Session replay: dropped a page recording chunk of ${Wr.length} characters, over the size limits`), !1)
            }(rr);
            var or;
            Wr || (null === (or = this.journal) || void 0 === or || or.domTailDropped(rr.chunkIndex));
            return Wr
          })),
          or = this.journalWorks() && Wr.every((rr => Kr(rr))) && this.packing.every((rr => rr.journalled));
        if (this.timing.packsNow(or)) {
          for (const rr of Wr) this.packing.push({
            text: rr,
            packed: null,
            journalled: this.tailHolds(rr)
          });
          for (const rr of [...this.packing]) this.packHere(rr);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const mr of Wr) {
          const rr = null === this.journal ? null : Lr(mr);
          null !== rr && this.journal.domTail(rr);
          const Wr = {
            text: mr,
            packed: null,
            journalled: this.tailHolds(mr)
          };
          this.packing.push(Wr), this.packer.pack(mr.text).then((rr => {
            Wr.packed = rr, this.queuePacked()
          }), (() => {
            this.packHere(Wr), this.queuePacked()
          }))
        }
      }
      packHere(rr) {
        const Wr = this.packing.indexOf(rr);
        if (!(Wr < 0)) try {
          rr.packed ??= (0, Qr.c)(rr.text.text)
        } catch (xr) {
          var or, mr;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", xr), this.packing.splice(Wr, 1), null === (or = this.journal) || void 0 === or || or.domTailDropped(rr.text.chunkIndex), null === (mr = rr.onQueued) || void 0 === mr || mr.call(rr)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(rr) {
        return this.journalWorks() && Kr(rr)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: rr,
            packed: Wr,
            onQueued: or
          } = this.packing.shift();
          this.enqueue(rr.chunkIndex, lr(rr, Wr)), null === or || void 0 === or || or()
        }
      }
      enqueue(rr, Wr) {
        var or, mr;
        if (null === Wr) return void(null === (mr = this.journal) || void 0 === mr || mr.domTailDropped(rr));
        const {
          startMs: xr,
          endMs: Vr,
          summary: Zr,
          holdsSnapshot: dr
        } = Wr, Rr = Wr.bytes.buffer, gr = {
          startMs: xr,
          endMs: Vr,
          byteLength: Rr.byteLength,
          summary: Zr
        }, Xr = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: Rr,
          meta: {
            type: "dom",
            chunk: gr
          },
          dropLast: dr
        };
        if (null !== (or = this.exit) && void 0 !== or && or.takes(Rr.byteLength)) return void this.exit.send(Xr, rr);
        const nr = this.uploader.enqueue(Xr);
        var Sr, Er;
        null === nr ? null === (Sr = this.journal) || void 0 === Sr || Sr.domTailDropped(rr) : null === (Er = this.journal) || void 0 === Er || Er.domQueued(nr, Rr, gr, rr)
      }
    }
    var ar = or(40858),
      Cr = or(40874),
      Ar = or(5559),
      fr = or(40862),
      wr = or(8722),
      Or = or(40865),
      kr = or(40887),
      hr = or(40891),
      cr = or(40898);

    function br() {
      return (0, Or.b)().manifestUrl
    }
    const Gr = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class tr {
      constructor(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = Wr, this.sendEnabled = or, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Gr,
          ...mr
        };
        const xr = Math.round((0, fr.b)());
        this.manifest = {
          recordingId: rr,
          startedAtMs: xr,
          endedAtMs: xr,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(rr, Wr, or) {
        const mr = {
            sequence: rr,
            ...Wr,
            startMs: Math.round(Wr.startMs),
            endMs: Math.round(Wr.endMs),
            ...null === or ? {} : {
              parts: or
            }
          },
          xr = this.manifest.videoSegments.findIndex((Wr => Wr.sequence === rr)); - 1 === xr ? this.manifest.videoSegments.push(mr) : this.manifest.videoSegments[xr] = mr, this.sendSoon()
      }
      setStill(rr, Wr) {
        var or, mr;
        rr > (null !== (or = null === (mr = this.manifest.still) || void 0 === mr ? void 0 : mr.atMs) && void 0 !== or ? or : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(rr),
          sequence: Wr
        }, this.sendSoon())
      }
      addTelemetrySegment(rr, Wr, or) {
        this.manifest.telemetrySegments.push({
          sequence: rr,
          startMs: Math.round(Wr),
          endMs: Math.round(or)
        }), this.sendSoon()
      }
      addDomSegment(rr) {
        this.pendingDom.add(rr), this.sendSoon(2e3)
      }
      addCreatorGrant(rr, Wr) {
        this.creatorGrants.set(rr, Wr)
      }
      gameJoined(rr) {
        this.gameLeft(), this.manifest.games.push({
          ...rr,
          joinedAtMs: Math.round((0, fr.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(rr) {
        const Wr = this.manifest.games.at(-1);
        return !(!Wr || (null === rr ? null !== Wr.leftAtMs : Wr.gameNameWithVariation !== rr)) && (Wr.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(rr) {
        const Wr = this.manifest.games.at(-1);
        Wr && null === Wr.leftAtMs && (Wr[rr] = !0)
      }
      updateCurrentStay(rr) {
        var Wr, or, mr;
        const xr = this.manifest.games.at(-1);
        if (!xr || null !== xr.leftAtMs) return !1;
        const Vr = (0, wr.m)(xr.furthestStep, rr.furthestStep),
          Zr = Math.max(null !== (Wr = xr.unboundKeyPresses) && void 0 !== Wr ? Wr : 0, null !== (or = rr.unboundKeyPresses) && void 0 !== or ? or : 0);
        return (Vr !== xr.furthestStep || Zr !== (null !== (mr = xr.unboundKeyPresses) && void 0 !== mr ? mr : 0)) && (void 0 !== Vr && (xr.furthestStep = Vr), Zr > 0 && (xr.unboundKeyPresses = Zr), !0)
      }
      gameLeft() {
        const rr = this.manifest.games.at(-1);
        rr && null === rr.leftAtMs && (rr.leftAtMs = Math.round((0, fr.b)()))
      }
      sendSoon() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(rr, (() => []))
      }
      sendShortly(rr) {
        this.schedule(1e3, rr)
      }
      send() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var Wr;
        if (this.sending) return void(this.queuedSend = er(null !== (Wr = this.queuedSend) && void 0 !== Wr ? Wr : [], rr));
        const or = this.prepareSend(rr);
        null !== or && (this.sending = !0, this.postInTurn(or).then((rr => {
          this.sending = !1, this.retries = "retryLater" === rr ? this.retries + 1 : 0;
          const Wr = this.queuedSend;
          null !== Wr ? (this.queuedSend = null, this.send(Wr)) : "retryLater" === rr && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: or
          }
          of null !== (Wr = this.prepareSend(rr)) && void 0 !== Wr ? Wr : []) {
          var Wr;
          kr.i.sendBeacon(br(), JSON.stringify(or)) || (0, hr.b)(br(), or)
        }
      }
      async postInTurn(rr) {
        for (const {
            request: Wr,
            items: or
          }
          of rr) {
          const rr = await (0, hr.b)(br(), Wr);
          if ("retryLater" === rr) return rr;
          for (const Wr of or) Wr.ack("uploaded" === rr);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(rr, Wr) {
        const or = Date.now() + rr;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= or) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const mr = setTimeout((() => {
          this.send(Wr())
        }), rr);
        this.sendTimer = {
          timer: mr,
          dueMs: or
        }
      }
      prepareSend(rr) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, fr.b)());
        const Wr = this.pendingItems(rr);
        return this.options.onSend({
          ...this.manifest,
          games: Wr.flatMap((rr => "games" === rr.list ? [rr.value] : []))
        }), (0, cr.d)(this.requestBase(this.manifest.endedAtMs), Wr)
      }
      requestBase(rr) {
        const {
          recordingId: Wr,
          startedAtMs: or,
          still: mr
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: Wr,
            startedAtMs: or,
            endedAtMs: rr,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === mr ? {} : {
              still: mr
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(rr) {
        const Wr = [];
        for (const mr of this.creatorGrants.values()) this.ackedGrants.has(mr) || Wr.push({
          list: "creatorGrants",
          value: mr,
          ack: () => {
            this.ackedGrants.add(mr)
          }
        });
        for (const mr of this.manifest.games) {
          const rr = JSON.stringify(mr);
          this.ackedGames.get(mr) !== rr && Wr.push({
            list: "games",
            value: {
              ...mr
            },
            ack: () => {
              this.ackedGames.set(mr, rr)
            }
          })
        }
        for (const mr of this.manifest.videoSegments) this.ackedVideo.get(mr.sequence) !== mr && Wr.push({
          list: "videoSegments",
          value: mr,
          ack: rr => {
            this.ackedVideo.set(mr.sequence, mr), rr && this.options.onListed({
              list: "videoSegments",
              value: mr
            })
          }
        });
        const or = new Set;
        for (const mr of this.manifest.telemetrySegments) or.add(mr.sequence), this.ackedTelemetry.has(mr) || Wr.push({
          list: "telemetrySegments",
          value: mr,
          ack: rr => {
            this.ackedTelemetry.add(mr), rr && this.options.onListed({
              list: "telemetrySegments",
              value: mr
            })
          }
        });
        for (const mr of this.pendingDom) Wr.push({
          list: "domSegments",
          value: mr,
          ack: rr => {
            this.pendingDom.delete(mr), rr && this.options.onListed({
              list: "domSegments",
              value: mr
            })
          }
        });
        for (const mr of er([], rr)) or.has(mr.sequence) || Wr.push({
          list: "telemetrySegments",
          value: mr,
          ack: () => {}
        });
        return Wr
      }
    }

    function er(rr, Wr) {
      const or = [...rr];
      for (const mr of Wr) or.some((rr => rr.sequence === mr.sequence)) || or.push({
        sequence: mr.sequence,
        startMs: Math.round(mr.startMs),
        endMs: Math.round(mr.endMs)
      });
      return or
    }
    class Ir {
      constructor(rr, Wr, or, mr) {
        this.manifest = rr, this.uploader = Wr, this.journal = or, this.leaving = mr
      }
      takes(rr) {
        return this.leaving() && rr <= Cr.b
      }
      send(rr, Wr) {
        var or;
        const mr = this.uploader.takeSequence("dom"),
          {
            chunk: xr
          } = rr.meta;
        null === (or = this.journal) || void 0 === or || or.domQueued(mr, rr.bytes, xr, Wr);
        const Vr = this.manifest.requestBase(Math.max(Math.round((0, fr.b)()), xr.endMs)),
          Zr = {
            ...Vr,
            manifest: {
              ...Vr.manifest,
              domSegments: [{
                sequence: mr,
                ...xr
              }]
            },
            domChunks: [(0, Ar.e)(new Uint8Array(rr.bytes))]
          };
        (0, hr.b)(br(), Zr).then((Wr => {
          var or;
          "uploaded" === Wr ? null === (or = this.journal) || void 0 === or || or.domSettled(mr) : this.uploader.enqueue({
            ...rr,
            sequence: mr
          })
        }))
      }
    }
    var vr = or(5418),
      Mr = or(103),
      Jr = or(113),
      qr = or(37),
      Hr = or(6502);
    const ur = {
      logStats: !1
    };

    function Tr(rr) {
      const Wr = qr.g.getItem(rr);
      return "number" === typeof Wr && Number.isFinite(Wr) ? Wr : null
    }

    function Yr(rr, Wr, or, mr) {
      const xr = qr.g.getItem(rr);
      return xr === Wr ? [(0, Mr.getOperatingSystem)()] : xr === or ? [] : mr
    }

    function sr(rr) {
      const Wr = qr.g.getItem("replayGrab");
      return "stream" === Wr ? [(0, vr.c)()] : "videoFrame" === Wr || "bitmap" === Wr ? [] : rr
    }
    var yr = or(37367),
      ir = or(1354),
      Pr = or(40902),
      jr = or(40906);

    function rW(rr) {
      return `replayJoiner/${rr}`
    }
    class WW {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kr.i;
        this.baseUrl = rr, this.keepalive = Wr
      }
      postPart(rr, Wr) {
        const or = (0, Pr.i)(rr, Wr),
          mr = yr.o + (0, yr.s)(or.size);
        return this.post(yr.h, or, or.size, mr, rr.sequence)
      }
      finish(rr) {
        const Wr = JSON.stringify(rr);
        return this.post(yr.b, Wr, (0, kr.k)(Wr), 2 * yr.o, rr.sequence)
      }
      release(rr) {
        return !this.keepalive.isInFlight(rW(rr.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${yr.k}`, JSON.stringify(rr))
      }
      async post(rr, Wr, or, mr, xr) {
        const Vr = `${this.baseUrl}${rr}`,
          Zr = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Wr,
            signal: (0, ir.u)(mr)
          },
          dr = or <= kr.e ? await this.keepalive.fetch(Vr, Zr, or, rW(xr)) : await fetch(Vr, Zr);
        if (!dr.ok) throw new jr.e(`Part joiner ${rr} failed with ${dr.status}`, dr.status);
        return await dr.json()
      }
    }

    function oW(rr) {
      return {
        releaseUrl: `${rr.url}${yr.k}`,
        token: rr.token,
        relay: {
          url: `${rr.url}${yr.j}`,
          maxBytes: yr.d
        }
      }
    }
    var mW = or(6518);

    function xW(rr) {
      return {
        ...rr,
        videoSegments: [],
        telemetrySegments: [],
        games: rr.games.map((rr => ({
          ...rr
        })))
      }
    }
    class VW {
      constructor(rr, Wr, or, mr) {
        var xr;
        this.journal = rr, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: Wr.recordingId,
          uploadToken: Wr.uploadToken,
          expiresAtMs: Wr.expiresAtMs,
          nextVideoSequence: 0,
          manifest: xW(or),
          endpoints: mr,
          lateUploadUntilMs: Wr.expiresAtMs + Cr.e,
          ...void 0 === Wr.partJoiner ? {} : {
            partJoiner: oW(Wr.partJoiner)
          }
        }, null === (xr = navigator.locks) || void 0 === xr || xr.request((0, mW.y)(Wr.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(rr) {
        this.record.manifest = xW(rr), this.putRecording()
      }
      videoQueued(rr, Wr) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, Wr + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), rr, Wr)
      }
      videoPartLanded(rr, Wr, or) {
        this.landedVideo.set(rr, {
          segmentId: rr,
          ...Wr
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: rr,
          ...Wr
        }, or)
      }
      telemetryQueued(rr, Wr, or, mr) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: rr,
          startMs: or,
          endMs: mr,
          bytes: Wr
        })
      }
      videoUploaded(rr) {
        this.journal.removeVideoChunks(this.record.recordingId, rr)
      }
      videoSettled(rr) {
        this.landedVideo.delete(rr), this.journal.removeVideo(this.record.recordingId, rr)
      }
      telemetryLanded(rr, Wr, or, mr) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: rr,
          startMs: or,
          endMs: mr,
          bytes: Wr,
          landed: !0
        })
      }
      telemetrySettled(rr) {
        this.journal.removeTelemetry(this.record.recordingId, rr)
      }
      domQueued(rr, Wr, or, mr) {
        var xr;
        this.record.nextDomSequence = Math.max(null !== (xr = this.record.nextDomSequence) && void 0 !== xr ? xr : 0, rr + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: rr,
          chunk: or,
          bytes: Wr
        }, mr)
      }
      domTail(rr) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...rr
        })
      }
      domTailDropped(rr) {
        this.journal.removeDomTail(this.record.recordingId, rr)
      }
      domLanded(rr, Wr) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: rr,
          chunk: Wr,
          bytes: null
        })
      }
      domSettled(rr) {
        this.journal.removeDom(this.record.recordingId, rr)
      }
      timelineQueued(rr) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: rr.uuid,
          event: rr
        })
      }
      timelineSettled(rr) {
        this.journal.removeTimeline(this.record.recordingId, rr)
      }
      setMarker() {
        qr.g.setItem(mW.p, !0)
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
    class ZW {
      constructor(rr) {
        this.deps = rr, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(rr) {
        document.addEventListener("visibilitychange", (() => {
          const rr = document.hidden;
          this.deps.writeEvent(rr ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: rr
          }), rr ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: rr
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: rr
        }), window.addEventListener("pagehide", (rr => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), rr.persisted || this.deps.releaseJoined()
        }), {
          signal: rr
        })
      }
      flushTelemetryOnExit() {
        const rr = performance.now();
        rr - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = rr)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((rr => {
          let {
            sequence: Wr,
            meta: or
          } = rr;
          return "telemetry" === or.type ? [{
            sequence: Wr,
            startMs: or.startMs,
            endMs: or.endMs
          }] : []
        }))
      }
    }
    var dW = or(39525),
      RW = or.n(dW);

    function gW() {
      return RW()('/*! For license information please see sessionReplayVideo.worker.91f1b86f.worker.js.LICENSE.txt */\n(()=>{var rr={12:()=>{}},Wr={};function or(mr){var xr=Wr[mr];if(void 0!==xr)return xr.exports;var Vr=Wr[mr]={exports:{}};return rr[mr](Vr,Vr.exports,or),Vr.exports}(()=>{var rr,Wr=Object.getPrototypeOf?rr=>Object.getPrototypeOf(rr):rr=>rr.__proto__;or.t=function(mr,xr){if(1&xr&&(mr=this(mr)),8&xr)return mr;if("object"===typeof mr&&mr){if(4&xr&&mr.__esModule)return mr;if(16&xr&&"function"===typeof mr.then)return mr}var Vr=Object.create(null);or.r(Vr);var Zr={};rr=rr||[null,Wr({}),Wr([]),Wr(Wr)];for(var dr=2&xr&&mr;"object"==typeof dr&&!~rr.indexOf(dr);dr=Wr(dr))Object.getOwnPropertyNames(dr).forEach((rr=>Zr[rr]=()=>mr[rr]));return Zr.default=()=>mr,or.d(Vr,Zr),Vr}})(),or.d=(rr,Wr)=>{for(var mr in Wr)or.o(Wr,mr)&&!or.o(rr,mr)&&Object.defineProperty(rr,mr,{enumerable:!0,get:Wr[mr]})},or.o=(rr,Wr)=>Object.prototype.hasOwnProperty.call(rr,Wr),or.r=rr=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(rr,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(rr,"__esModule",{value:!0})};let mr=Date.now()-performance.now();function xr(){const rr=performance.now(),Wr=Date.now();return Math.abs(Wr-(rr+mr))>20&&(mr=Wr-rr),rr+mr}class Vr{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(rr){const Wr=xr()-rr;(Wr<this.offsetMs||Wr-this.offsetMs>1e3)&&(this.offsetMs=Wr)}recordingMs(rr){return rr/1e3+this.offsetMs}}const Zr=[66,88,70,80];function dr(rr){return 8+rr}function Rr(rr){const Wr=new Uint8Array(function(rr){return rr.reduce(((rr,Wr)=>rr+dr(Wr.bytes.byteLength)),9)}(rr)),or=new DataView(Wr.buffer);Wr.set(Zr,0),or.setUint8(4,1),or.setUint32(5,rr.length,!0);let mr=9,xr=9+8*rr.length;for(const Vr of rr)or.setUint32(mr,Math.max(0,Math.round(Vr.offsetMs)),!0),or.setUint32(mr+4,Vr.bytes.byteLength,!0),Wr.set(new Uint8Array(Vr.bytes),xr),mr+=8,xr+=Vr.bytes.byteLength;return Wr.buffer}const gr=[...[.7,.6,.5,.42,.35].map((rr=>({width:640,quality:rr}))),{width:480,quality:.35},{width:360,quality:.35}],Xr=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function nr(){return new Sr(gr,28e3)}class Sr{constructor(rr,Wr){this.steps=rr,this.targetBytes=Wr,this.index=0}get step(){return this.steps[this.index]}record(rr){rr>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):rr<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Er{constructor(rr){this.post=rr,this.full=nr(),this.small=new Sr(Xr,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(rr,Wr){if(this.due(rr.timestamp))try{this.start(Br(rr,rr.displayWidth,rr.displayHeight,this.full.step.width),null,Wr)}catch(or){this.fail(or)}}offerEncoded(rr,Wr,or,mr){if(this.due(or))try{this.start(rr,Wr.slice(0),mr)}catch(xr){this.fail(xr)}}due(rr){return!(this.failed||this.encoding||rr-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=rr,!0)}start(rr,Wr,or){const mr=Br(rr,rr.width,rr.height,this.small.step.width);this.encoding=!0,this.encode(rr,Wr,mr,or).finally((()=>{this.encoding=!1}))}async encode(rr,Wr,or,mr){try{const[xr,Vr]=await Promise.all([null!==Wr&&void 0!==Wr?Wr:this.encodeFull(rr),or.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(Vr.size);const Zr=Vr.size<=8192?await Vr.arrayBuffer():null;this.post({type:"still",bytes:xr,small:Zr,atMs:mr},null===Zr?[xr]:[xr,Zr])}catch(xr){this.fail(xr)}}async encodeFull(rr){const Wr=await rr.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(Wr.size),Wr.arrayBuffer()}fail(rr){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",rr)}}function Br(rr,Wr,or,mr){const xr=Math.min(mr,Wr),Vr=Math.max(1,Math.round(or*xr/Wr)),Zr=new OffscreenCanvas(xr,Vr),dr=Zr.getContext("2d");if(null===dr)throw new Error("no 2D context");return dr.drawImage(rr,0,0,xr,Vr),Zr}class Nr{constructor(rr,Wr){this.plan=rr,this.post=Wr,this.ladder=nr(),this.clock=new Vr,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new Er(Wr)}handleFrame(rr,Wr,or){if(this.clock.noteArrival(Wr/1e3),this.stopped||this.encoding||this.hidden)return void rr.close();const mr=this.clock.recordingMs(Wr),xr=this.pack,Vr=null===xr||this.endsPack(xr,mr)?this.ladder.step.width:xr.maxWidth;let Zr;try{if(Zr=Br(rr,rr.width,rr.height,Vr),function(rr){const Wr=Br(rr,rr.width,rr.height,16),or=Wr.getContext("2d");if(null===or)return!1;const{data:mr}=or.getImageData(0,0,Wr.width,Wr.height);for(let xr=0;xr<mr.length;xr+=4)if(0!==mr[xr]||0!==mr[xr+1]||0!==mr[xr+2])return!1;return!0}(Zr))return void(null!==xr&&this.endsPack(xr,mr)&&this.flush())}catch(dr){return void this.fail(dr)}finally{rr.close()}this.encoding=!0,this.encode(Zr,{atMs:mr,timestampUs:Wr,maxWidth:Vr,generation:this.generation},or).finally((()=>{this.encoding=!1}))}setHidden(rr){this.hidden=rr,rr&&this.flush()}flush(){this.generation++;const rr=this.pack;if(this.pack=null,null===rr||0===rr.frames.length)return;const Wr=this.nextJournalId++,or=Rr(rr.frames);this.post({type:"videoSegmentOpened",journalId:Wr}),this.post({type:"videoPart",journalId:Wr,index:0,bytes:or,meta:{startMs:rr.startMs,endMs:rr.lastMs+rr.frameMs,width:rr.width,height:rr.height,codec:"jpeg"},completeUntilUs:rr.lastUs,completeUntilIndex:null},[or]),this.post({type:"videoSegmentClosed",journalId:Wr,parts:1})}endsPack(rr,Wr){return Wr-rr.startMs>=this.plan.segmentDurationMs||rr.frames.length>=this.plan.maxFrames}async encode(rr,Wr,or){try{const mr=await rr.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});Wr.maxWidth===this.ladder.step.width&&this.ladder.record(mr.size);const xr=await mr.arrayBuffer();if(this.stopped)return;null===or||this.hidden||Wr.generation!==this.generation?null===or&&null!==this.pack&&this.endsPack(this.pack,Wr.atMs)&&this.flush():this.add(xr,Wr,or,rr),this.still.offerEncoded(rr,xr,Wr.timestampUs,Wr.atMs)}catch(mr){this.fail(mr)}}add(rr,Wr,or,mr){var xr;let{atMs:Vr,timestampUs:Zr,maxWidth:Rr}=Wr;const gr=dr(rr.byteLength),Xr=this.pack;if(null!==Xr&&(Xr.width!==mr.width||Xr.height!==mr.height||this.endsPack(Xr,Vr)||Xr.bytes+gr>this.plan.maxBytes)&&this.flush(),9+gr>this.plan.maxBytes)return;const nr=null!==(xr=this.pack)&&void 0!==xr?xr:{startMs:Vr,lastMs:Vr,lastUs:Zr,frameMs:0,maxWidth:Rr,width:mr.width,height:mr.height,bytes:9,frames:[]};nr.frames.push({offsetMs:Vr-nr.startMs,bytes:rr}),nr.bytes+=gr,nr.lastMs=Vr,nr.lastUs=Zr,nr.frameMs=1e3/or,this.pack=nr}fail(rr){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${rr instanceof Error?rr.message:String(rr)}`}))}}const Ur="bloxdSessionReplayTails";const zr=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function Dr(rr){return new Promise(((Wr,or)=>{rr.onsuccess=()=>{Wr(rr.result)},rr.onerror=()=>{or(rr.error)}}))}function pr(rr){return new Promise(((Wr,or)=>{rr.oncomplete=()=>{Wr()},rr.onerror=()=>{or(rr.error)},rr.onabort=()=>{var Wr;or(null!==(Wr=rr.error)&&void 0!==Wr?Wr:new Error("IndexedDB transaction aborted"))}}))}function Kr(rr){return IDBKeyRange.bound([rr],[rr,[]])}function Lr(rr,Wr){return IDBKeyRange.bound([rr,Wr],[rr,Wr,[]])}class lr{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(rr){this.write(["recordings"],(Wr=>{Wr.objectStore("recordings").put(rr)}))}putVideoSequence(rr,Wr,or){this.write(["recordings","videoSequences"],(mr=>{mr.objectStore("recordings").put(rr),mr.objectStore("videoSequences").put({recordingId:rr.recordingId,segmentId:Wr,sequence:or})}))}appendVideo(rr,Wr){this.write(["videoHeaders","videoChunks"],(or=>{or.objectStore("videoHeaders").put(rr);const mr=or.objectStore("videoChunks");for(const rr of Wr)mr.put(rr)}))}putVideoProgress(rr,Wr){this.write(["videoProgress","videoChunks"],(or=>{if(or.objectStore("videoProgress").put(rr),Wr>0){const{recordingId:mr,segmentId:xr}=rr;or.objectStore("videoChunks").delete(IDBKeyRange.bound([mr,xr,0],[mr,xr,Wr],!1,!0))}}))}removeVideoChunks(rr,Wr){this.write(["videoChunks"],(or=>{or.objectStore("videoChunks").delete(Lr(rr,Wr))}))}removeVideo(rr,Wr){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(or=>{or.objectStore("videoHeaders").delete([rr,Wr]),or.objectStore("videoChunks").delete(Lr(rr,Wr)),or.objectStore("videoSequences").delete([rr,Wr]),or.objectStore("videoProgress").delete([rr,Wr])}))}putTelemetry(rr){this.write(["telemetry"],(Wr=>{Wr.objectStore("telemetry").put(rr)}))}removeTelemetry(rr,Wr){this.write(["telemetry"],(or=>{or.objectStore("telemetry").delete([rr,Wr])}))}putDom(rr){this.write(["dom"],(Wr=>{Wr.objectStore("dom").put(rr)}))}queueDom(rr,Wr,or){this.write(["recordings","dom","domTail"],(mr=>{mr.objectStore("recordings").put(rr),mr.objectStore("dom").put(Wr),mr.objectStore("domTail").delete(Lr(Wr.recordingId,or))}),(mr=>{console.warn(`Session replay couldn\'t journal page recording chunk ${Wr.sequence}; a closing tab may lose it.`,mr),this.write(["recordings","domTail"],(mr=>{mr.objectStore("recordings").put(rr),mr.objectStore("domTail").delete(Lr(Wr.recordingId,or))}))}))}putDomTail(rr){this.tailRecordings.add(rr.recordingId),this.write(["domTail"],(Wr=>{Wr.objectStore("domTail").put(rr)}))}removeDomTail(rr,Wr){this.write(["domTail"],(or=>{or.objectStore("domTail").delete(Lr(rr,Wr))}))}removeDom(rr,Wr){this.write(["dom"],(or=>{or.objectStore("dom").delete([rr,Wr])}))}putTimeline(rr){this.write(["timeline"],(Wr=>{Wr.objectStore("timeline").put(rr)}))}removeTimeline(rr,Wr){0!==Wr.length&&this.write(["timeline"],(or=>{const mr=or.objectStore("timeline");for(const xr of Wr)mr.delete([rr,xr])}))}async listRecordings(){const rr=await this.open();return await Dr(rr.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(rr){const Wr=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),or=Kr(rr.recordingId),mr=rr=>Dr(Wr.objectStore(rr).getAll(or)),[xr,Vr,Zr,dr,Rr,gr,Xr,nr]=await Promise.all([mr("videoHeaders"),mr("videoChunks"),mr("videoSequences"),mr("videoProgress"),mr("telemetry"),mr("dom"),mr("domTail"),mr("timeline")]);return{recording:rr,telemetry:Rr,dom:gr,domTails:Xr,timeline:nr,video:xr.map((rr=>{var Wr,or,mr;return{header:rr,sequence:null!==(Wr=null===(or=Zr.find((Wr=>Wr.segmentId===rr.segmentId)))||void 0===or?void 0:or.sequence)&&void 0!==Wr?Wr:null,progress:null!==(mr=dr.find((Wr=>Wr.segmentId===rr.segmentId)))&&void 0!==mr?mr:null,chunks:Vr.filter((Wr=>Wr.segmentId===rr.segmentId))}}))}}async deleteRecording(rr){const Wr=(await this.open()).transaction([...zr],"readwrite");Wr.objectStore("recordings").delete(rr);for(const or of zr.slice(1))Wr.objectStore(or).delete(Kr(rr));await pr(Wr)}async forgetSent(rr,Wr){const or=(await this.open()).transaction([...zr],"readwrite"),{recordingId:mr}=rr;or.objectStore("recordings").put(rr);for(const xr of Wr.videoSegmentIds)or.objectStore("videoHeaders").delete([mr,xr]),or.objectStore("videoChunks").delete(Lr(mr,xr)),or.objectStore("videoSequences").delete([mr,xr]),or.objectStore("videoProgress").delete([mr,xr]);for(const xr of Wr.telemetrySequences)or.objectStore("telemetry").delete([mr,xr]);for(const xr of Wr.domSequences)or.objectStore("dom").delete([mr,xr]);for(const xr of Wr.domTailChunks)or.objectStore("domTail").delete(Lr(mr,xr));for(const xr of Wr.timelineUuids)or.objectStore("timeline").delete([mr,xr]);await pr(or)}write(rr,Wr){let or=arguments.length>2&&void 0!==arguments[2]?arguments[2]:rr=>{this.fail(rr)};if(this.failed)return;const mr=mr=>{try{var xr;const Vr=mr.transaction(rr,"readwrite");Wr(Vr),null===(xr=Vr.commit)||void 0===xr||xr.call(Vr),pr(Vr).catch(or)}catch(Vr){or(Vr)}};null===this.db?this.open().then(mr,(rr=>{this.fail(rr)})):mr(this.db)}fail(rr){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",rr),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const rr=rr=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",rr)};try{const Wr=this.db.transaction(["domTail"],"readwrite");for(const rr of this.tailRecordings)Wr.objectStore("domTail").delete(Kr(rr));pr(Wr).catch(rr)}catch(Wr){rr(Wr)}}open(){return this.opening??=new Promise(((rr,Wr)=>{const or=indexedDB.open(Ur,5);or.onupgradeneeded=rr=>{const Wr=or.result;rr.oldVersion<1&&(Wr.createObjectStore("recordings",{keyPath:"recordingId"}),Wr.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),Wr.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),Wr.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),Wr.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),rr.oldVersion<2&&Wr.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),rr.oldVersion<3&&Wr.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),rr.oldVersion<4&&Wr.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),Wr.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let mr=!1;or.onblocked=()=>{mr=!0,Wr(new Error("An older tab holds the upload journal at an earlier version"))},or.onsuccess=()=>{mr?or.result.close():(this.db=or.result,this.db.onversionchange=()=>{var rr;this.dropTails(),null===(rr=this.db)||void 0===rr||rr.close(),this.db=null,this.opening=null},rr(or.result))},or.onerror=()=>{Wr(or.error)}})),this.opening}}const Qr=.56,Fr=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:Qr},{fpsScale:.5,areaScale:Qr},{fpsScale:1/3,areaScale:Qr},{fpsScale:1/6,areaScale:Qr},{fpsScale:0,areaScale:Qr}];function ar(rr,Wr){const{maxFps:or,maxMacroblocks:mr}=rr;return{maxFps:Math.max(Math.min(2,or),Math.round(or*Wr.fpsScale)),maxMacroblocks:Math.max(Math.min(510,mr),Math.floor(mr*Wr.areaScale))}}class Cr{constructor(){let rr=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Fr.length-1;this.lowestLevel=rr,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Fr[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(rr){this.firstSampleMs??=rr.nowMs;const Wr=null!==rr.pingMs&&rr.pingMs>300,or=rr.nowMs-this.firstSampleMs>=3e4;or&&(null!==rr.gameFps&&rr.gameFps<24||Wr)?this.gameStrugglingSinceMs??=rr.nowMs:this.gameStrugglingSinceMs=null,or&&rr.encoderBackpressureDrops>0?this.backpressureSinceMs??=rr.nowMs:this.backpressureSinceMs=null;const mr=null!==this.backpressureSinceMs&&rr.nowMs-this.backpressureSinceMs>=3e3,xr=mr||null!==this.gameStrugglingSinceMs&&rr.nowMs-this.gameStrugglingSinceMs>=1e4,Vr=this.steppedDownForGameFps?45:24,Zr=0===rr.encoderBackpressureDrops&&!Wr&&(null===rr.gameFps||rr.gameFps>=Vr);return xr?(this.healthySinceMs=null,this.level<this.lowestLevel&&rr.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=rr.nowMs,this.lastChangeReason=mr?"encoderBackpressure":Wr?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Zr&&0!==this.level?(this.healthySinceMs??=rr.nowMs,rr.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=rr.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function Ar(rr,Wr){return rr.width===Wr.width&&rr.height===Wr.height}function fr(rr){return Math.max(2,2*Math.floor(rr/2))}function wr(rr){return Math.ceil(rr.width/16)*Math.ceil(rr.height/16)}function Or(rr,Wr,or){const mr=rr.bitrate*wr(Wr)/rr.maxMacroblocks;return or*Math.min(rr.bitrate,Math.max(rr.minBitrate,mr/or))}class kr{constructor(rr){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/rr}setMaxFps(rr){const Wr=1e3/rr;this.nextDueMs+=Wr-this.intervalMs,this.intervalMs=Wr}shouldKeep(rr){return!(rr<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=rr-this.nextDueMs>this.intervalMs?rr+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const hr=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],cr=["variable","constant"],br=["realtime","quality"],Gr=["quality","realtime"];class tr{constructor(){this.canvas=null,this.context=null}scale(rr,Wr){if(rr.displayWidth===Wr.width&&rr.displayHeight===Wr.height)return rr;return this.contextFor(Wr).drawImage(rr,0,0,Wr.width,Wr.height),new VideoFrame(this.canvas,{timestamp:rr.timestamp,alpha:"discard"})}contextFor(rr){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(rr.width,rr.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===rr.width&&this.canvas.height===rr.height||(this.canvas.width=rr.width,this.canvas.height=rr.height),this.context}}function er(rr){if(!rr)throw new Error("Assertion failed.")}const Ir=Math.PI/180,vr=(Math.PI,[1,0,0,0,1,0,0,0,1]),Mr=rr=>{const Wr=rr*Ir,or=Math.round(Math.cos(Wr)),mr=Math.round(Math.sin(Wr));return[or,mr,0,-mr,or,0,0,0,1]},Jr=(rr,Wr)=>[1,0,0,0,1,0,rr,Wr,1],qr=(rr,Wr)=>{const or=new Array(9);for(let mr=0;mr<3;mr++)for(let xr=0;xr<3;xr++)or[3*mr+xr]=rr[3*mr]*Wr[xr]+rr[3*mr+1]*Wr[3+xr]+rr[3*mr+2]*Wr[6+xr];return or},Hr=rr=>rr&&rr[rr.length-1],ur=rr=>rr>=0&&rr<2**32,Tr=rr=>{let Wr=0;for(;0===rr.readBits(1)&&Wr<32;)Wr++;if(Wr>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<Wr)-1+rr.readBits(Wr)},Yr=rr=>{const Wr=Tr(rr);return 0===(1&Wr)?-(Wr>>1):Wr+1>>1},sr=rr=>rr.constructor===Uint8Array?rr:ArrayBuffer.isView(rr)?new Uint8Array(rr.buffer,rr.byteOffset,rr.byteLength):new Uint8Array(rr),yr=rr=>rr.constructor===DataView?rr:ArrayBuffer.isView(rr)?new DataView(rr.buffer,rr.byteOffset,rr.byteLength):new DataView(rr),ir="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let rr=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const Wr=new Uint8Array(3*rr.length);let or=0;for(let mr=0;mr<rr.length;mr++){let xr=rr.charCodeAt(mr);if(xr<128)Wr[or++]=xr;else if(xr<2048)Wr[or++]=192|xr>>6,Wr[or++]=128|63&xr;else if(xr<55296||xr>57343)Wr[or++]=224|xr>>12,Wr[or++]=128|xr>>6&63,Wr[or++]=128|63&xr;else{const Vr=mr+1<rr.length?rr.charCodeAt(mr+1):0;xr<56320&&Vr>=56320&&Vr<=57343?(xr=65536+(xr-55296<<10)+(Vr-56320),mr++,Wr[or++]=240|xr>>18,Wr[or++]=128|xr>>12&63,Wr[or++]=128|xr>>6&63,Wr[or++]=128|63&xr):(Wr[or++]=239,Wr[or++]=191,Wr[or++]=189)}}return Wr.slice(0,or)}},Pr=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new ir),jr={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},rW={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},WW={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},oW=rr=>!rr||null==rr.primaries&&null==rr.transfer&&null==rr.matrix&&null==rr.fullRange,mW=rr=>rr instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&rr instanceof SharedArrayBuffer||ArrayBuffer.isView(rr);class xW{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let rr;const Wr=new Promise((Wr=>{let or=!1;rr=()=>{or||(Wr(),this.pending--,or=!0)}})),or=this.currentPromise;return this.currentPromise=Wr,this.pending++,await or,rr}}const VW=()=>{let rr,Wr;return{promise:new Promise(((or,mr)=>{rr=or,Wr=mr})),resolve:rr,reject:Wr}},ZW=rr=>{throw new Error(`Unexpected value: ${rr}`)},dW=(rr,Wr,or,mr)=>{or>>>=0,or&=16777215,mr?(rr.setUint8(Wr,255&or),rr.setUint8(Wr+1,or>>>8&255),rr.setUint8(Wr+2,or>>>16&255)):(rr.setUint8(Wr,or>>>16&255),rr.setUint8(Wr+1,or>>>8&255),rr.setUint8(Wr+2,255&or))},RW="und",gW=rr=>{let Wr=0;for(;0!==rr;)rr&=rr-1,Wr++;return Wr},XW=/^[a-z]{3}$/,nW=1e6*(1+Number.EPSILON);const SW=(async()=>{})().constructor,EW=rr=>rr instanceof SW||rr instanceof Promise||"function"===typeof rr?.then,BW=function*(rr){for(const Wr in rr){const or=rr[Wr];void 0!==or&&(yield{key:Wr,value:or})}},NW=rr=>"number"===typeof rr&&!Number.isNaN(rr),UW=rr=>{er(Number.isInteger(rr.num)),er(Number.isInteger(rr.den)),er(0!==rr.den);let Wr=Math.abs(rr.num),or=Math.abs(rr.den);for(;0!==or;){const rr=Wr%or;Wr=or,or=rr}const mr=Wr||1;return{num:rr.num/mr,den:rr.den/mr}};new Map,new Map;const zW=rr=>Array.isArray(rr)?rr:[rr];class DW{constructor(){this._listeners=new Map}on(rr,Wr,or){this._listeners.has(rr)||this._listeners.set(rr,new Set);const mr={Fn:Wr,once:or?.once??!1};return this._listeners.get(rr).add(mr),()=>{this._listeners.get(rr)?.delete(mr)}}_emit(){for(var rr=arguments.length,Wr=new Array(rr),or=0;or<rr;or++)Wr[or]=arguments[or];const[mr,xr]=Wr,Vr=this._listeners.get(mr);if(Vr)for(const dr of Vr){try{dr.Fn(xr)}catch(Zr){console.error(Zr)}dr.once&&Vr.delete(dr)}}}const pW=rr=>null!==rr&&"object"===typeof rr&&Object.getPrototypeOf(rr)===Object.prototype&&Object.values(rr).every((rr=>"string"===typeof rr));class KW{constructor(rr,Wr){if(this.data=rr,this.mimeType=Wr,!(rr instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof Wr)throw new TypeError("mimeType must be a string.")}}class LW{constructor(rr,Wr,or,mr){if(this.data=rr,this.mimeType=Wr,this.name=or,this.description=mr,!(rr instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==Wr&&"string"!==typeof Wr)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==or&&"string"!==typeof or)throw new TypeError("name, when provided, must be a string.");if(void 0!==mr&&"string"!==typeof mr)throw new TypeError("description, when provided, must be a string.")}}class lW{constructor(rr){this.bytes=rr,this.pos=0}seekToByte(rr){this.pos=8*rr}readBit(){const rr=Math.floor(this.pos/8),Wr=this.bytes[rr]??0,or=7-(7&this.pos),mr=(Wr&1<<or)>>or;return this.pos++,mr}readBits(rr){if(1===rr)return this.readBit();let Wr=0;for(let or=0;or<rr;or++)Wr<<=1,Wr|=this.readBit();return Wr}writeBits(rr,Wr){const or=this.pos+rr;for(let mr=this.pos;mr<or;mr++){const rr=Math.floor(mr/8);let xr=this.bytes[rr];const Vr=7-(7&mr);xr&=~(1<<Vr),xr|=(Wr&1<<or-mr-1)>>or-mr-1<<Vr,this.bytes[rr]=xr}this.pos=or}copyBits(rr,Wr){let or=0;for(;or<rr-7;or+=8)this.writeBits(8,Wr.readBits(8));const mr=rr-or;mr>0&&this.writeBits(mr,Wr.readBits(mr))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const rr=this.pos/8,Wr=this.bytes[rr]??0;return this.pos+=8,Wr}skipBits(rr){this.pos+=rr}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const rr=new lW(this.bytes);return rr.pos=this.pos,rr}}const QW=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],FW=[-1,1,2,3,4,5,6,8],aW=rr=>{const Wr=5===rr.objectType||29===rr.objectType,or=29===rr.objectType,mr=Wr?rr.outputSampleRate/2:rr.outputSampleRate,xr=or?1:rr.outputNumberOfChannels,Vr=FW.indexOf(xr);if(-1===Vr)throw new TypeError(`Unsupported number of channels: ${rr.outputNumberOfChannels}`);let Zr=16;rr.objectType>=32&&(Zr+=6),15===fW(mr)&&(Zr+=24),Wr&&(Zr+=9,15===fW(rr.outputSampleRate)&&(Zr+=24));const dr=Math.ceil(Zr/8),Rr=new Uint8Array(dr),gr=new lW(Rr);return CW(gr,rr.objectType),AW(gr,mr),gr.writeBits(4,Vr),Wr&&(AW(gr,rr.outputSampleRate),CW(gr,2)),gr.writeBits(3,0),Rr},CW=(rr,Wr)=>{Wr<32?rr.writeBits(5,Wr):(rr.writeBits(5,31),rr.writeBits(6,Wr-32))},AW=(rr,Wr)=>{const or=fW(Wr);rr.writeBits(4,or),15===or&&rr.writeBits(24,Wr)},fW=rr=>{const Wr=QW.indexOf(rr);return-1===Wr?15:Wr};var wW;!function(rr){rr[rr.Silent=0]="Silent",rr[rr.Errors=1]="Errors",rr[rr.Warnings=2]="Warnings",rr[rr.Info=3]="Info"}(wW||(wW={}));class OW{constructor(){}static get level(){return OW._level}static set level(rr){if(rr!==wW.Silent&&rr!==wW.Errors&&rr!==wW.Warnings&&rr!==wW.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");OW._level=rr}static get _emitter(){return OW._emitterInstance??=new DW}static on(rr,Wr,or){return OW._emitter.on(rr,Wr,or)}static _error(){for(var rr=arguments.length,Wr=new Array(rr),or=0;or<rr;or++)Wr[or]=arguments[or];OW._emitter._emit("error",Wr),OW._level>=wW.Errors&&console.error(...Wr)}static _warn(){for(var rr=arguments.length,Wr=new Array(rr),or=0;or<rr;or++)Wr[or]=arguments[or];OW._emitter._emit("warn",Wr),OW._level>=wW.Warnings&&console.warn(...Wr)}static _info(){for(var rr=arguments.length,Wr=new Array(rr),or=0;or<rr;or++)Wr[or]=arguments[or];OW._emitter._emit("info",Wr),OW._level>=wW.Info&&console.info(...Wr)}}OW._level=wW.Info,OW._emitterInstance=null;const kW=[48e3,44100,32e3],hW=[24e3,22050,16e3],cW="Mediabunny v1.61.3";var bW,GW;!function(rr){rr[rr.NON_IDR_SLICE=1]="NON_IDR_SLICE",rr[rr.SLICE_DPA=2]="SLICE_DPA",rr[rr.SLICE_DPB=3]="SLICE_DPB",rr[rr.SLICE_DPC=4]="SLICE_DPC",rr[rr.IDR=5]="IDR",rr[rr.SEI=6]="SEI",rr[rr.SPS=7]="SPS",rr[rr.PPS=8]="PPS",rr[rr.AUD=9]="AUD",rr[rr.SPS_EXT=13]="SPS_EXT"}(bW||(bW={})),function(rr){rr[rr.RASL_N=8]="RASL_N",rr[rr.RASL_R=9]="RASL_R",rr[rr.BLA_W_LP=16]="BLA_W_LP",rr[rr.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",rr[rr.VPS_NUT=32]="VPS_NUT",rr[rr.SPS_NUT=33]="SPS_NUT",rr[rr.PPS_NUT=34]="PPS_NUT",rr[rr.AUD_NUT=35]="AUD_NUT",rr[rr.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",rr[rr.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(GW||(GW={}));const tW=function*(rr){let Wr=0,or=-1;for(;Wr<rr.length-2;){const mr=rr.indexOf(0,Wr);if(-1===mr||mr>=rr.length-2)break;Wr=mr;let xr=0;Wr+3<rr.length&&0===rr[Wr+1]&&0===rr[Wr+2]&&1===rr[Wr+3]?xr=4:0===rr[Wr+1]&&1===rr[Wr+2]&&(xr=3),0!==xr?(-1!==or&&Wr>or&&(yield{offset:or,length:Wr-or}),or=Wr+xr,Wr=or):Wr++}-1!==or&&or<rr.length&&(yield{offset:or,length:rr.length-or})},eW=rr=>31&rr,IW=rr=>{const Wr=[],or=rr.length;for(let mr=0;mr<or;mr++)mr+2<or&&0===rr[mr]&&0===rr[mr+1]&&3===rr[mr+2]?(Wr.push(0,0),mr+=2):Wr.push(rr[mr]);return new Uint8Array(Wr)},vW=(new Uint8Array([0,0,0,1]),(rr,Wr)=>{const or=rr.reduce(((rr,or)=>rr+Wr+or.byteLength),0),mr=new Uint8Array(or);let xr=0;for(const Vr of rr){const rr=new DataView(mr.buffer,mr.byteOffset,mr.byteLength);switch(Wr){case 1:rr.setUint8(xr,Vr.byteLength);break;case 2:rr.setUint16(xr,Vr.byteLength,!1);break;case 3:dW(rr,xr,Vr.byteLength,!1);break;case 4:rr.setUint32(xr,Vr.byteLength,!1)}xr+=Wr,mr.set(Vr,xr),xr+=Vr.byteLength}return mr}),MW=rr=>{try{const Wr=[],or=[],mr=[];for(const dr of tW(rr)){const xr=rr.subarray(dr.offset,dr.offset+dr.length),Vr=eW(xr[0]);Vr===bW.SPS?Wr.push(xr):Vr===bW.PPS?or.push(xr):Vr===bW.SPS_EXT&&mr.push(xr)}if(0===Wr.length)return null;if(0===or.length)return null;const xr=Wr[0],Vr=qW(xr);er(null!==Vr);const Zr=100===Vr.profileIdc||110===Vr.profileIdc||122===Vr.profileIdc||144===Vr.profileIdc;return{configurationVersion:1,avcProfileIndication:Vr.profileIdc,profileCompatibility:Vr.constraintFlags,avcLevelIndication:Vr.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:Wr,pictureParameterSets:or,chromaFormat:Zr?Vr.chromaFormatIdc:null,bitDepthLumaMinus8:Zr?Vr.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Zr?Vr.bitDepthChromaMinus8:null,sequenceParameterSetExt:Zr?mr:null}}catch(Wr){return OW._error("Error building AVC Decoder Configuration Record:",Wr),null}},JW={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},qW=rr=>{try{const Wr=IW(rr),or=new lW(Wr);or.skipBits(1),or.skipBits(2);if(7!==or.readBits(5))return null;const mr=or.readAlignedByte(),xr=or.readAlignedByte(),Vr=or.readAlignedByte();Tr(or);let Zr=1,dr=0,Rr=0,gr=0;if(100===mr||110===mr||122===mr||244===mr||44===mr||83===mr||86===mr||118===mr||128===mr){Zr=Tr(or),3===Zr&&(gr=or.readBits(1)),dr=Tr(or),Rr=Tr(or),or.skipBits(1);if(or.readBits(1))for(let rr=0;rr<(3!==Zr?8:12);rr++){if(or.readBits(1)){const Wr=rr<6?16:64;let mr=8,xr=8;for(let rr=0;rr<Wr;rr++){if(0!==xr){xr=(mr+Yr(or)+256)%256}mr=0===xr?mr:xr}}}}Tr(or);const Xr=Tr(or);if(0===Xr)Tr(or);else if(1===Xr){or.skipBits(1),Yr(or),Yr(or);const rr=Tr(or);for(let Wr=0;Wr<rr;Wr++)Yr(or)}Tr(or),or.skipBits(1);const nr=Tr(or),Sr=Tr(or),Er=16*(nr+1),Br=16*(Sr+1);let Nr=Er,Ur=Br;const zr=or.readBits(1);zr||or.skipBits(1),or.skipBits(1);if(or.readBits(1)){const rr=Tr(or),Wr=Tr(or),mr=Tr(or),xr=Tr(or);let Vr,dr;if(0===(0===gr?Zr:0))Vr=1,dr=2-zr;else{Vr=3===Zr?1:2,dr=(1===Zr?2:1)*(2-zr)}Nr-=Vr*(rr+Wr),Ur-=dr*(mr+xr)}let Dr=2,pr=2,Kr=2,Lr=0,lr={num:1,den:1},Qr=null,Fr=null,ar=null,Cr=null;const Ar=or.pos;if(or.readBits(1)){if(or.readBits(1)){const rr=or.readBits(8);if(255===rr)lr={num:or.readBits(16),den:or.readBits(16)};else{const Wr=JW[rr];Wr&&(lr=Wr)}}or.readBits(1)&&or.skipBits(1);if(or.readBits(1)){or.skipBits(3),Lr=or.readBits(1);or.readBits(1)&&(Dr=or.readBits(8),pr=or.readBits(8),Kr=or.readBits(8))}or.readBits(1)&&(Tr(or),Tr(or));or.readBits(1)&&(or.skipBits(32),or.skipBits(32),or.skipBits(1));const rr=or.readBits(1);rr&&HW(or);const Wr=or.readBits(1);Wr&&HW(or),(rr||Wr)&&or.skipBits(1),or.skipBits(1),ar=or.pos,Cr=or.readBits(1),Cr&&(or.skipBits(1),Tr(or),Tr(or),Tr(or),Tr(or),Qr=Tr(or),Fr=Tr(or))}if(null===Qr){er(null===Fr);if(44!==mr&&86!==mr&&100!==mr&&110!==mr&&122!==mr&&244!==mr||!(16&xr)){const rr=nr+1,Wr=(2-zr)*(Sr+1),or=Fo.find((rr=>rr.level>=Vr))??Hr(Fo),mr=Math.min(Math.floor(or.maxDpbMbs/(rr*Wr)),16);Qr=mr,Fr=mr}else Qr=0,Fr=0}return er(null!==Fr),{emulationUnpreventedBytes:Wr,profileIdc:mr,constraintFlags:xr,levelIdc:Vr,frameMbsOnlyFlag:zr,chromaFormatIdc:Zr,bitDepthLumaMinus8:dr,bitDepthChromaMinus8:Rr,codedWidth:Er,codedHeight:Br,displayWidth:Nr,displayHeight:Ur,pixelAspectRatio:lr,colourPrimaries:Dr,matrixCoefficients:Kr,transferCharacteristics:pr,fullRangeFlag:Lr,numReorderFrames:Qr,maxDecFrameBuffering:Fr,vuiParametersFlagBitOffset:Ar,bitstreamRestrictionFlagBitOffset:ar,bitstreamRestrictionFlag:Cr}}catch(Wr){return OW._error("Error parsing AVC SPS:",Wr),null}},HW=rr=>{const Wr=Tr(rr);rr.skipBits(4),rr.skipBits(4);for(let or=0;or<=Wr;or++)Tr(rr),Tr(rr),rr.skipBits(1);rr.skipBits(5),rr.skipBits(5),rr.skipBits(5),rr.skipBits(5)},uW=rr=>rr>>1&63,TW=rr=>{try{const Wr=[],or=[],mr=[],xr=[];for(const Rr of tW(rr)){const Vr=rr.subarray(Rr.offset,Rr.offset+Rr.length),Zr=uW(Vr[0]);Zr===GW.VPS_NUT?Wr.push(Vr):Zr===GW.SPS_NUT?or.push(Vr):Zr===GW.PPS_NUT?mr.push(Vr):Zr!==GW.PREFIX_SEI_NUT&&Zr!==GW.SUFFIX_SEI_NUT||xr.push(Vr)}if(0===or.length||0===mr.length)return null;const Vr=(rr=>{try{const Wr=new lW(IW(rr));Wr.skipBits(16),Wr.readBits(4);const or=Wr.readBits(3),mr=Wr.readBits(1),{general_profile_space:xr,general_tier_flag:Vr,general_profile_idc:Zr,general_profile_compatibility_flags:dr,general_constraint_indicator_flags:Rr,general_level_idc:gr}=YW(Wr,or);Tr(Wr);const Xr=Tr(Wr);let nr=0;3===Xr&&(nr=Wr.readBits(1));const Sr=Tr(Wr),Er=Tr(Wr);let Br=Sr,Nr=Er;if(Wr.readBits(1)){const rr=Tr(Wr),or=Tr(Wr),mr=Tr(Wr),xr=Tr(Wr);let Vr=1,Zr=1;const dr=0===nr?Xr:0;1===dr?(Vr=2,Zr=2):2===dr&&(Vr=2,Zr=1),Br-=(rr+or)*Vr,Nr-=(mr+xr)*Zr}const Ur=Tr(Wr),zr=Tr(Wr);Tr(Wr);const Dr=Wr.readBits(1);let pr=0;for(let rr=Dr?0:or;rr<=or;rr++)Tr(Wr),pr=Tr(Wr),Tr(Wr);Tr(Wr),Tr(Wr),Tr(Wr),Tr(Wr),Tr(Wr),Tr(Wr),Wr.readBits(1)&&Wr.readBits(1)&&sW(Wr),Wr.skipBits(1),Wr.skipBits(1),Wr.readBits(1)&&(Wr.skipBits(4),Wr.skipBits(4),Tr(Wr),Tr(Wr),Wr.skipBits(1));const Kr=Tr(Wr);if(yW(Wr,Kr),Wr.readBits(1)){const rr=Tr(Wr);for(let or=0;or<rr;or++)Tr(Wr),Wr.skipBits(1)}Wr.skipBits(1),Wr.skipBits(1);let Lr=2,lr=2,Qr=2,Fr=0,ar=0,Cr={num:1,den:1};if(Wr.readBits(1)){const rr=PW(Wr,or);Cr=rr.pixelAspectRatio,Lr=rr.colourPrimaries,lr=rr.transferCharacteristics,Qr=rr.matrixCoefficients,Fr=rr.fullRangeFlag,ar=rr.minSpatialSegmentationIdc}return{displayWidth:Br,displayHeight:Nr,pixelAspectRatio:Cr,colourPrimaries:Lr,transferCharacteristics:lr,matrixCoefficients:Qr,fullRangeFlag:Fr,maxDecFrameBuffering:pr+1,spsMaxSubLayersMinus1:or,spsTemporalIdNestingFlag:mr,generalProfileSpace:xr,generalTierFlag:Vr,generalProfileIdc:Zr,generalProfileCompatibilityFlags:dr,generalConstraintIndicatorFlags:Rr,generalLevelIdc:gr,chromaFormatIdc:Xr,bitDepthLumaMinus8:Ur,bitDepthChromaMinus8:zr,minSpatialSegmentationIdc:ar}}catch(Wr){return OW._error("Error parsing HEVC SPS:",Wr),null}})(or[0]);if(!Vr)return null;let Zr=0;if(mr.length>0){const rr=mr[0],Wr=new lW(IW(rr));Wr.skipBits(16),Tr(Wr),Tr(Wr),Wr.skipBits(1),Wr.skipBits(1),Wr.skipBits(3),Wr.skipBits(1),Wr.skipBits(1),Tr(Wr),Tr(Wr),Yr(Wr),Wr.skipBits(1),Wr.skipBits(1),Wr.readBits(1)&&Tr(Wr),Yr(Wr),Yr(Wr),Wr.skipBits(1),Wr.skipBits(1),Wr.skipBits(1),Wr.skipBits(1);const or=Wr.readBits(1),xr=Wr.readBits(1);Zr=or||xr?or&&!xr?2:!or&&xr?3:0:0}const dr=[...Wr.length?[{arrayCompleteness:1,nalUnitType:GW.VPS_NUT,nalUnits:Wr}]:[],...or.length?[{arrayCompleteness:1,nalUnitType:GW.SPS_NUT,nalUnits:or}]:[],...mr.length?[{arrayCompleteness:1,nalUnitType:GW.PPS_NUT,nalUnits:mr}]:[],...xr.length?[{arrayCompleteness:1,nalUnitType:uW(xr[0][0]),nalUnits:xr}]:[]];return{configurationVersion:1,generalProfileSpace:Vr.generalProfileSpace,generalTierFlag:Vr.generalTierFlag,generalProfileIdc:Vr.generalProfileIdc,generalProfileCompatibilityFlags:Vr.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Vr.generalConstraintIndicatorFlags,generalLevelIdc:Vr.generalLevelIdc,minSpatialSegmentationIdc:Vr.minSpatialSegmentationIdc,parallelismType:Zr,chromaFormatIdc:Vr.chromaFormatIdc,bitDepthLumaMinus8:Vr.bitDepthLumaMinus8,bitDepthChromaMinus8:Vr.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Vr.spsMaxSubLayersMinus1+1,temporalIdNested:Vr.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:dr}}catch(Wr){return OW._error("Error building HEVC Decoder Configuration Record:",Wr),null}},YW=(rr,Wr)=>{const or=rr.readBits(2),mr=rr.readBits(1),xr=rr.readBits(5);let Vr=0;for(let Xr=0;Xr<32;Xr++)Vr=Vr<<1|rr.readBits(1);const Zr=new Uint8Array(6);for(let Xr=0;Xr<6;Xr++)Zr[Xr]=rr.readBits(8);const dr=rr.readBits(8),Rr=[],gr=[];for(let Xr=0;Xr<Wr;Xr++)Rr.push(rr.readBits(1)),gr.push(rr.readBits(1));if(Wr>0)for(let Xr=Wr;Xr<8;Xr++)rr.skipBits(2);for(let Xr=0;Xr<Wr;Xr++)Rr[Xr]&&rr.skipBits(88),gr[Xr]&&rr.skipBits(8);return{general_profile_space:or,general_tier_flag:mr,general_profile_idc:xr,general_profile_compatibility_flags:Vr,general_constraint_indicator_flags:Zr,general_level_idc:dr}},sW=rr=>{for(let Wr=0;Wr<4;Wr++)for(let or=0;or<(3===Wr?2:6);or++){if(rr.readBits(1)){const or=Math.min(64,1<<4+(Wr<<1));Wr>1&&Yr(rr);for(let Wr=0;Wr<or;Wr++)Yr(rr)}else Tr(rr)}},yW=(rr,Wr)=>{const or=[];for(let mr=0;mr<Wr;mr++)or[mr]=iW(rr,mr,Wr,or)},iW=(rr,Wr,or,mr)=>{let xr=0,Vr=0,Zr=0;if(0!==Wr&&(Vr=rr.readBits(1)),Vr){if(Wr===or){Zr=Wr-(Tr(rr)+1)}else Zr=Wr-1;rr.readBits(1),Tr(rr);const Vr=mr[Zr]??0;for(let Wr=0;Wr<=Vr;Wr++){rr.readBits(1)||rr.readBits(1)}xr=mr[Zr]}else{const Wr=Tr(rr),or=Tr(rr);for(let mr=0;mr<Wr;mr++)Tr(rr),rr.readBits(1);for(let mr=0;mr<or;mr++)Tr(rr),rr.readBits(1);xr=Wr+or}return xr},PW=(rr,Wr)=>{let or=2,mr=2,xr=2,Vr=0,Zr=0,dr={num:1,den:1};if(rr.readBits(1)){const Wr=rr.readBits(8);if(255===Wr)dr={num:rr.readBits(16),den:rr.readBits(16)};else{const rr=JW[Wr];rr&&(dr=rr)}}return rr.readBits(1)&&rr.readBits(1),rr.readBits(1)&&(rr.readBits(3),Vr=rr.readBits(1),rr.readBits(1)&&(or=rr.readBits(8),mr=rr.readBits(8),xr=rr.readBits(8))),rr.readBits(1)&&(Tr(rr),Tr(rr)),rr.readBits(1),rr.readBits(1),rr.readBits(1),rr.readBits(1)&&(Tr(rr),Tr(rr),Tr(rr),Tr(rr)),rr.readBits(1)&&(rr.readBits(32),rr.readBits(32),rr.readBits(1)&&Tr(rr),rr.readBits(1)&&jW(rr,!0,Wr)),rr.readBits(1)&&(rr.readBits(1),rr.readBits(1),rr.readBits(1),Zr=Tr(rr),Tr(rr),Tr(rr),Tr(rr),Tr(rr)),{pixelAspectRatio:dr,colourPrimaries:or,transferCharacteristics:mr,matrixCoefficients:xr,fullRangeFlag:Vr,minSpatialSegmentationIdc:Zr}},jW=(rr,Wr,or)=>{let mr=!1,xr=!1,Vr=!1;Wr&&(mr=1===rr.readBits(1),xr=1===rr.readBits(1),(mr||xr)&&(Vr=1===rr.readBits(1),Vr&&(rr.readBits(8),rr.readBits(5),rr.readBits(1),rr.readBits(5)),rr.readBits(4),rr.readBits(4),Vr&&rr.readBits(4),rr.readBits(5),rr.readBits(5),rr.readBits(5)));for(let Zr=0;Zr<=or;Zr++){let Wr=!0;1===rr.readBits(1)||(Wr=1===rr.readBits(1));let or=!1;Wr?Tr(rr):or=1===rr.readBits(1);let Zr=1;if(!or){Zr=Tr(rr)+1}mr&&ro(rr,Zr,Vr),xr&&ro(rr,Zr,Vr)}},ro=(rr,Wr,or)=>{for(let mr=0;mr<Wr;mr++)Tr(rr),Tr(rr),or&&(Tr(rr),Tr(rr)),rr.readBits(1)};var Wo;!function(rr){rr[rr.audAllowed=0]="audAllowed",rr[rr.beforeFirstVcl=1]="beforeFirstVcl",rr[rr.afterFirstVcl=2]="afterFirstVcl",rr[rr.eoBitstreamAllowed=3]="eoBitstreamAllowed",rr[rr.noMoreDataAllowed=4]="noMoreDataAllowed"}(Wo||(Wo={}));const oo=rr=>{const Wr=yr(rr),or=Wr.getUint8(9),mr=Wr.getUint16(10,!0),xr=Wr.getUint32(12,!0),Vr=Wr.getInt16(16,!0),Zr=Wr.getUint8(18);let dr=null;return Zr&&(dr=rr.subarray(19,21+or)),{outputChannelCount:or,preSkip:mr,inputSampleRate:xr,outputGain:Vr,channelMappingFamily:Zr,channelMappingTable:dr}};var mo;!function(rr){rr[rr.STREAMINFO=0]="STREAMINFO",rr[rr.VORBIS_COMMENT=4]="VORBIS_COMMENT",rr[rr.PICTURE=6]="PICTURE"}(mo||(mo={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const xo=[1,2,3,6],Vo=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],Zo=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Ro=[16,16,20,20,0,24,24,0],go=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Xo=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],no=[32e3,44100,48e3,0],So=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Eo=[512,1024,2048,4096],Bo=rr=>{const Wr=No(rr),or=yr(rr);let mr=Wr?4*Math.ceil(Wr.frameSize/4):0,xr=null;for(;mr+4<=rr.length&&1683496997===or.getUint32(mr);){const Wr=Uo(rr.subarray(mr));if(!Wr)break;xr??=Wr,mr+=Wr.frameSize}if(Wr)return{frameSize:xr?mr:Wr.frameSize,sampleRate:Wr.sampleRate,numberOfChannels:Wr.numberOfChannels,sampleCount:Wr.sampleCount,channelLayout:Wr.channelLayout,pcmResolution:Wr.pcmResolution,bitRate:Wr.bitRate,core:Wr,hasExtensions:null!==xr};if(!xr?.asset)return null;const{asset:Vr}=xr;return{frameSize:mr,sampleRate:Vr.sampleRate,numberOfChannels:Vr.numberOfChannels,sampleCount:Vr.sampleCount,channelLayout:Vr.channelLayout,pcmResolution:Vr.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},No=rr=>{if(rr.length<18)return null;if(127!==rr[0]||254!==rr[1]||128!==rr[2]||1!==rr[3])return null;const Wr=new lW(rr);if(Wr.skipBits(32),Wr.skipBits(1),31!==Wr.readBits(5))return null;const or=Wr.readBits(1),mr=Wr.readBits(7)+1;if(mr%8!==0)return null;const xr=Wr.readBits(14)+1;if(xr<96)return null;const Vr=Wr.readBits(6);if(Vr>=go.length)return null;const Zr=Vo[Wr.readBits(4)];if(0===Zr)return null;const dr=Zo[Wr.readBits(5)];if(0!==Wr.readBits(1))return null;Wr.skipBits(4),Wr.skipBits(5);const Rr=Wr.readBits(2);if(3===Rr)return null;Wr.skipBits(1),or&&Wr.skipBits(16),Wr.skipBits(7);const gr=Ro[Wr.readBits(3)];if(0===gr)return null;const Xr=0!==Rr;return{frameSize:xr,sampleRate:Zr,numberOfChannels:go[Vr]+(Xr?1:0),sampleCount:32*mr,channelLayout:Xo[Vr]|(Xr?8:0),amode:Vr,lfePresent:Xr,bitRate:dr,pcmResolution:gr}},Uo=rr=>{if(rr.length<10)return null;if(100!==rr[0]||88!==rr[1]||32!==rr[2]||37!==rr[3])return null;const Wr=new lW(rr);Wr.skipBits(32),Wr.skipBits(8);const or=Wr.readBits(2),mr=Wr.readBits(1),xr=8+4*mr,Vr=16+4*mr;Wr.skipBits(xr);const Zr=Wr.readBits(Vr)+1,dr={frameSize:Zr,asset:null};if(!Wr.readBits(1))return dr;const Rr=no[Wr.readBits(2)],gr=512*(Wr.readBits(3)+1);Wr.readBits(1)&&Wr.skipBits(36);const Xr=Wr.readBits(3)+1,nr=Wr.readBits(3)+1,Sr=[];for(let zr=0;zr<Xr;zr++)Sr.push(Wr.readBits(or+1));for(const zr of Sr)Wr.skipBits(8*gW(zr));if(Wr.readBits(1)){Wr.skipBits(2);const rr=Wr.readBits(2)+1<<2,or=Wr.readBits(2)+1;Wr.skipBits(or*rr)}for(let zr=0;zr<nr;zr++)Wr.skipBits(Vr);Wr.skipBits(9),Wr.skipBits(3),Wr.readBits(1)&&Wr.skipBits(4),Wr.readBits(1)&&Wr.skipBits(24),Wr.readBits(1)&&Wr.skipBits(8*(Wr.readBits(10)+1));const Er=Wr.readBits(5)+1,Br=So[Wr.readBits(4)],Nr=Wr.readBits(8)+1;let Ur=0;if(Wr.readBits(1)&&(Nr>2&&Wr.skipBits(1),Nr>6&&Wr.skipBits(1),Wr.readBits(1))){const rr=Wr.readBits(2)+1<<2;Ur=Wr.readBits(rr)}return 0===Rr||Wr.getBitsLeft()<0?dr:{frameSize:Zr,asset:{sampleRate:Br,numberOfChannels:Nr,sampleCount:Math.round(gr*Br/Rr),channelLayout:Ur,pcmResolution:Er}}},zo=rr=>{const Wr=new Uint8Array(20),or=yr(Wr);or.setUint32(0,rr.sampleRate),or.setUint32(4,rr.bitRate),or.setUint32(8,rr.bitRate),Wr[12]=rr.pcmResolution;const mr=rr.core&&!rr.hasExtensions?1:0,xr=new lW(Wr);return xr.seekToByte(13),xr.writeBits(2,Math.max(Eo.indexOf(rr.sampleCount),0)),xr.writeBits(5,mr),xr.writeBits(1,rr.core?.lfePresent?1:0),xr.writeBits(6,rr.core?.amode??0),xr.writeBits(14,rr.core?rr.core.frameSize-1:0),xr.writeBits(1,0),xr.writeBits(3,0),xr.writeBits(16,rr.channelLayout),xr.writeBits(1,0),xr.writeBits(1,0),xr.writeBits(1,0),xr.writeBits(5,0),Wr},Do=["avc","hevc","vp9","av1","vp8","prores"],po=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Ko=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],Lo=[...Ko,...po],Qo=["webvtt"],Fo=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],ao=["ap4x","ap4h","apch","apcn","apcs","apco"],Co=["dtsc","dtsh","dtsl","dtse"],Ao=rr=>{const Wr=rr.split("."),or=Number(Wr[1]),mr=Wr[2],xr=(or<<5)+Number(mr.slice(0,-1)),Vr="H"===mr.slice(-1)?1:0,Zr=Number(Wr[3]);return[129,xr,(Vr<<7)+((8===Zr?0:1)<<6)+((12===Zr?1:0)<<5)+((Wr[4]?Number(Wr[4]):0)<<4)+((Wr[5]?Number(Wr[5][0]):1)<<3)+((Wr[5]?Number(Wr[5][1]):1)<<2)+(Wr[5]?Number(Wr[5][2]):0),0]},fo=/^pcm-([usf])(\\d+)(be)?$/,wo=rr=>{if(er(po.includes(rr)),"ulaw"===rr)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===rr)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const Wr=fo.exec(rr);let or;er(Wr),or="u"===Wr[1]?"unsigned":"s"===Wr[1]?"signed":"float";return{dataType:or,sampleSize:Number(Wr[2])/8,littleEndian:"be"!==Wr[3],silentValue:"pcm-u8"===rr?128:0}},Oo=rr=>rr.startsWith("avc1")||rr.startsWith("avc3")?"avc":rr.startsWith("hev1")||rr.startsWith("hvc1")?"hevc":"vp8"===rr?"vp8":rr.startsWith("vp09")?"vp9":rr.startsWith("av01")?"av1":ao.includes(rr)?"prores":"mp3"===rr||"mp4a.69"===rr||"mp4a.6B"===rr||"mp4a.6b"===rr||"mp4a.40.34"===rr?"mp3":rr.startsWith("mp4a.40.")||"mp4a.67"===rr?"aac":"opus"===rr||"Opus"===rr?"opus":"vorbis"===rr?"vorbis":"flac"===rr?"flac":"ac-3"===rr||"ac3"===rr?"ac3":"ec-3"===rr||"eac3"===rr?"eac3":Co.includes(rr)?"dts":"ulaw"===rr?"ulaw":"alaw"===rr?"alaw":fo.test(rr)?rr:"webvtt"===rr?"webvtt":null,ko=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...ao],ho=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,co=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,bo=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,Go=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,to=(rr,Wr)=>{if(!rr)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof rr)throw new TypeError("Video chunk metadata must be an object.");if(!rr.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof rr.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof rr.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!ko.some((Wr=>rr.decoderConfig.codec.startsWith(Wr))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(rr.decoderConfig.codedWidth)||rr.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(rr.decoderConfig.codedHeight)||rr.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==rr.decoderConfig.displayAspectWidth&&(!Number.isInteger(rr.decoderConfig.displayAspectWidth)||rr.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==rr.decoderConfig.displayAspectHeight&&(!Number.isInteger(rr.decoderConfig.displayAspectHeight)||rr.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==rr.decoderConfig.displayAspectWidth!==(void 0!==rr.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==rr.decoderConfig.description&&!mW(rr.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==rr.decoderConfig.colorSpace){const{colorSpace:Wr}=rr.decoderConfig;if("object"!==typeof Wr)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const or=Object.keys(jr);if(null!=Wr.primaries&&!or.includes(Wr.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${or.join(", ")}.`);const mr=Object.keys(rW);if(null!=Wr.transfer&&!mr.includes(Wr.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${mr.join(", ")}.`);const xr=Object.keys(WW);if(null!=Wr.matrix&&!xr.includes(Wr.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${xr.join(", ")}.`);if(null!=Wr.fullRange&&"boolean"!==typeof Wr.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(rr.decoderConfig.codec.startsWith("avc1")||rr.decoderConfig.codec.startsWith("avc3")){if(!ho.test(rr.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(rr.decoderConfig.codec.startsWith("hev1")||rr.decoderConfig.codec.startsWith("hvc1")){if(!co.test(rr.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(rr.decoderConfig.codec.startsWith("vp8")){if("vp8"!==rr.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(rr.decoderConfig.codec.startsWith("vp09")){if(!bo.test(rr.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(rr.decoderConfig.codec.startsWith("av01")){if(!Go.test(rr.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(ao.some((Wr=>rr.decoderConfig.codec.startsWith(Wr)))&&!ao.some((Wr=>rr.decoderConfig.codec===Wr)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${ao.join(", ")}.`);if(null!==Wr&&Oo(rr.decoderConfig.codec)!==Wr)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${rr.decoderConfig.codec}\' does not fit to the track codec \'${Wr}\'.`)},eo=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Io=(rr,Wr)=>{if(!rr)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof rr)throw new TypeError("Audio chunk metadata must be an object.");if(!rr.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof rr.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof rr.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!eo.some((Wr=>rr.decoderConfig.codec.startsWith(Wr))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(rr.decoderConfig.sampleRate)||rr.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(rr.decoderConfig.numberOfChannels)||rr.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==rr.decoderConfig.description&&!mW(rr.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(rr.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==rr.decoderConfig.codec&&"mp4a.6B"!==rr.decoderConfig.codec&&"mp4a.6b"!==rr.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(rr.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(rr.decoderConfig.codec.startsWith("mp3")||rr.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==rr.decoderConfig.codec&&"mp4a.69"!==rr.decoderConfig.codec&&"mp4a.6B"!==rr.decoderConfig.codec&&"mp4a.6b"!==rr.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(rr.decoderConfig.codec.startsWith("opus")){if("opus"!==rr.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(rr.decoderConfig.description&&rr.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(rr.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==rr.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!rr.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(rr.decoderConfig.codec.startsWith("flac")){if("flac"!==rr.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const Wr=42;if(!rr.decoderConfig.description||rr.decoderConfig.description.byteLength<Wr)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(rr.decoderConfig.codec.startsWith("ac-3")||rr.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==rr.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(rr.decoderConfig.codec.startsWith("ec-3")||rr.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==rr.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(rr.decoderConfig.codec.startsWith("dts")){if(!Co.includes(rr.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Co.join(", ")}.`)}else if((rr.decoderConfig.codec.startsWith("pcm")||rr.decoderConfig.codec.startsWith("ulaw")||rr.decoderConfig.codec.startsWith("alaw"))&&!po.includes(rr.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${po.join(", ")}).`);if(null!==Wr&&Oo(rr.decoderConfig.codec)!==Wr)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${rr.decoderConfig.codec}\' does not fit to the track codec \'${Wr}\'.`)},vo=rr=>{if(!rr)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof rr)throw new TypeError("Subtitle metadata must be an object.");if(!rr.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof rr.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof rr.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var Mo;!function(rr){rr[rr.FrameCount=1]="FrameCount",rr[rr.FileSize=2]="FileSize",rr[rr.Toc=4]="Toc"}(Mo||(Mo={}));class Jo{constructor(rr,Wr,or,mr,xr){this.bytes=rr,this.view=Wr,this.offset=or,this.start=mr,this.end=xr,this.bufferPos=mr-or}static tempFromBytes(rr){return new Jo(rr,yr(rr),0,0,rr.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(rr){this.bufferPos=rr-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(rr){this.bufferPos+=rr}slice(rr){let Wr=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-rr;if(rr<this.start||rr+Wr>this.end)throw new RangeError("Slicing outside of original slice.");return new Jo(this.bytes,this.view,this.offset,rr,rr+Wr)}}const qo=(rr,Wr)=>{if(rr.filePos<rr.start||rr.filePos+Wr>rr.end)throw new RangeError(`Tried reading [${rr.filePos}, ${rr.filePos+Wr}), but slice is [${rr.start}, ${rr.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Ho=(rr,Wr)=>{qo(rr,Wr);const or=rr.bytes.subarray(rr.bufferPos,rr.bufferPos+Wr);return rr.bufferPos+=Wr,or};var uo,To;!function(rr){rr[rr.Unsynchronisation=128]="Unsynchronisation",rr[rr.ExtendedHeader=64]="ExtendedHeader",rr[rr.ExperimentalIndicator=32]="ExperimentalIndicator",rr[rr.Footer=16]="Footer"}(uo||(uo={})),function(rr){rr[rr.ISO_8859_1=0]="ISO_8859_1",rr[rr.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",rr[rr.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",rr[rr.UTF_8=3]="UTF_8"}(To||(To={}));class Yo{constructor(rr){this.mutex=new xW,this.trackTimestampInfo=new WeakMap,this.output=rr}onTrackClose(rr){}validateTimestamp(rr,Wr,or){let mr=this.trackTimestampInfo.get(rr);if(mr){if(or&&(mr.maxTimestampBeforeLastKeyPacket=mr.maxTimestamp),null!==mr.maxTimestampBeforeLastKeyPacket&&Wr<mr.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Wr}s, but largest timestamp is ${mr.maxTimestampBeforeLastKeyPacket}s.`);mr.maxTimestamp=Math.max(mr.maxTimestamp,Wr)}else{if(!or)throw new Error("First packet must be a key packet.");mr={maxTimestamp:Wr,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(rr,mr)}}}const so=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const yo=rr=>{const Wr=Math.floor(rr/36e5),or=Math.floor(rr%36e5/6e4),mr=Math.floor(rr%6e4/1e3),xr=rr%1e3;return Wr.toString().padStart(2,"0")+":"+or.toString().padStart(2,"0")+":"+mr.toString().padStart(2,"0")+"."+xr.toString().padStart(3,"0")};class io{constructor(rr){this.writer=rr,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(rr){this.helperView.setUint32(0,rr,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(rr){this.helperView.setUint32(0,Math.floor(rr/2**32),!1),this.helperView.setUint32(4,rr,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(rr){for(let Wr=0;Wr<rr.length;Wr++)this.helperView.setUint8(Wr%8,rr.charCodeAt(Wr)),Wr%8===7&&this.writer.write(this.helper);rr.length%8!==0&&this.writer.write(this.helper.subarray(0,rr.length%8))}writeBox(rr){if(this.offsets.set(rr,this.writer.getPos()),rr.contents&&!rr.children)this.writeBoxHeader(rr,rr.size??rr.contents.byteLength+8),this.writer.write(rr.contents);else{const Wr=this.writer.getPos();if(this.writeBoxHeader(rr,0),rr.contents&&this.writer.write(rr.contents),rr.children)for(const xr of rr.children)xr&&this.writeBox(xr);const or=this.writer.getPos(),mr=rr.size??or-Wr;this.writer.seek(Wr),this.writeBoxHeader(rr,mr),this.writer.seek(or)}}writeBoxHeader(rr,Wr){this.writeU32(rr.largeSize?1:Wr),this.writeAscii(rr.type),rr.largeSize&&this.writeU64(Wr)}measureBoxHeader(rr){return 8+(rr.largeSize?8:0)}patchBox(rr){const Wr=this.offsets.get(rr);er(void 0!==Wr);const or=this.writer.getPos();this.writer.seek(Wr),this.writeBox(rr),this.writer.seek(or)}measureBox(rr){if(rr.contents&&!rr.children){return this.measureBoxHeader(rr)+rr.contents.byteLength}{let Wr=this.measureBoxHeader(rr);if(rr.contents&&(Wr+=rr.contents.byteLength),rr.children)for(const or of rr.children)or&&(Wr+=this.measureBox(or));return Wr}}}const Po=new Uint8Array(8),jo=new DataView(Po.buffer),rm=rr=>[(rr%256+256)%256],Wm=rr=>(jo.setUint16(0,rr,!1),[Po[0],Po[1]]),om=rr=>(jo.setInt16(0,rr,!1),[Po[0],Po[1]]),mm=rr=>(jo.setUint32(0,rr,!1),[Po[1],Po[2],Po[3]]),xm=rr=>(jo.setUint32(0,rr,!1),[Po[0],Po[1],Po[2],Po[3]]),Vm=rr=>(jo.setInt32(0,rr,!1),[Po[0],Po[1],Po[2],Po[3]]),Zm=rr=>(jo.setUint32(0,Math.floor(rr/2**32),!1),jo.setUint32(4,rr,!1),[Po[0],Po[1],Po[2],Po[3],Po[4],Po[5],Po[6],Po[7]]),dm=rr=>(jo.setInt32(0,Math.floor(rr/2**32),!1),jo.setUint32(4,rr,!1),[Po[0],Po[1],Po[2],Po[3],Po[4],Po[5],Po[6],Po[7]]),Rm=rr=>(jo.setInt16(0,256*rr,!1),[Po[0],Po[1]]),gm=rr=>(jo.setInt32(0,65536*rr,!1),[Po[0],Po[1],Po[2],Po[3]]),Xm=rr=>(jo.setInt32(0,2**30*rr,!1),[Po[0],Po[1],Po[2],Po[3]]),nm=(rr,Wr)=>{const or=[];let mr=rr;do{let rr=127&mr;mr>>=7,or.length>0&&(rr|=128),or.push(rr),void 0!==Wr&&Wr--}while(mr>0||Wr);return or.reverse()},Sm=function(rr){let Wr=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const or=Array(rr.length).fill(null).map(((Wr,or)=>rr.charCodeAt(or)));return Wr&&or.push(0),or},Em=rr=>[gm(rr[0]),gm(rr[1]),Xm(rr[2]),gm(rr[3]),gm(rr[4]),Xm(rr[5]),gm(rr[6]),gm(rr[7]),Xm(rr[8])],Bm=(rr,Wr,or)=>({type:rr,contents:Wr&&new Uint8Array(Wr.flat(10)),children:or}),Nm=(rr,Wr,or,mr,xr)=>Bm(rr,[rm(Wr),mm(or),mr??[]],xr),Um=()=>Bm("styp",[Sm("iso5"),xm(0),Sm("iso5"),Sm("iso6"),Sm("mp41"),Sm("cmfc"),Sm("dash")]),zm=(rr,Wr)=>{const or=Math.max(0,rr.minWrittenTimestamp);let mr=Math.max(0,rr.maxWrittenEndTimestamp-or);return Number.isFinite(mr)||(mr=0),Nm("sidx",1,0,[xm(1),xm(sx),Zm(ix(or,sx)),Zm(0),Wm(0),Wm(1),xm(2147483647&Wr),xm(ix(mr,sx)),xm(0)])},Dm=rr=>({type:"mdat",largeSize:rr}),pm=rr=>Bm("moov",void 0,[Km(rr.creationTime,rr.trackDatas),...rr.trackDatas.map((Wr=>Lm(Wr,rr.creationTime))),rr.isFragmented?gx(rr.trackDatas):null,Qx(rr)]),Km=(rr,Wr)=>{const or=Math.max(0,...Wr.map((rr=>Math.max(0,ix(Px(rr),sx)+ix(rr.startTimestampOffset??0,sx))))),mr=Math.max(0,...Wr.map((rr=>rr.track.id)))+1,xr=!ur(rr)||!ur(or),Vr=xr?Zm:xm;return Nm("mvhd",+xr,0,[Vr(rr),Vr(rr),xm(sx),Vr(or),gm(1),Rm(1),Array(10).fill(0),Em(vr),Array(24).fill(0),xm(mr)])},Lm=(rr,Wr)=>{const or=yx(rr),mr=null!==rr.startTimestampOffset&&0!==rr.startTimestampOffset;return Bm("trak",void 0,[lm(rr,Wr),mr?Qm(rr):null,Fm(rr,Wr),void 0!==or.name?Bm("udta",void 0,[Bm("name",[...Pr.encode(or.name)])]):null])},lm=(rr,Wr)=>{const or=Math.max(0,ix(Px(rr),sx)+ix(rr.startTimestampOffset??0,sx)),mr=!ur(Wr)||!ur(or),xr=mr?Zm:xm;let Vr;if("video"===rr.type&&rr.track.metadata.transformationMatrix)Vr=rr.track.metadata.transformationMatrix;else if("video"===rr.type){const{rotation:Wr,flip:or}=rr.track.metadata;Vr=((rr,Wr,or)=>{const[mr,xr,,Vr,Zr]=rr,dr=Math.abs(mr)*Wr+Math.abs(Vr)*or,Rr=Math.abs(xr)*Wr+Math.abs(Zr)*or;return qr(qr(Jr(-Wr/2,-or/2),rr),Jr(dr/2,Rr/2))})(qr(Mr(Wr??0),[or?-1:1,0,0,0,1,0,0,0,1]),rr.info.width,rr.info.height)}else Vr=vr;let Zr=2;!1!==rr.track.metadata.disposition?.default&&(Zr|=1);const dr="video"===rr.type?0:"audio"===rr.type?1:"subtitle"===rr.type?2:ZW(rr);return Nm("tkhd",+mr,Zr,[xr(Wr),xr(Wr),xm(rr.track.id),xm(0),xr(or),Array(8).fill(0),Wm(0),Wm(dr),Rm("audio"===rr.type?1:0),Wm(0),Em(Vr),gm("video"===rr.type?rr.info.width:0),gm("video"===rr.type?rr.info.height:0)])},Qm=rr=>{const Wr=rr.startTimestampOffset;if(er(null!==Wr),Wr>0){const or=ix(Wr,sx),mr=ix(Px(rr),sx),xr=!ur(or)||!ur(mr),Vr=xr?Zm:xm,Zr=xr?dm:Vm;return Bm("edts",void 0,[Nm("elst",xr?1:0,0,[xm(2),Vr(or),Zr(-1),gm(1),Vr(mr),Zr(0),gm(1)])])}{const mr=ix(-Wr,rr.timescale),xr=Math.max(0,ix(Px(rr),sx)+ix(Wr,sx)),Vr=!((or=mr)>=-(2**31)&&or<2**31)||!ur(xr),Zr=Vr?Zm:xm,dr=Vr?dm:Vm;return Bm("edts",void 0,[Nm("elst",Vr?1:0,0,[xm(1),Zr(xr),dr(mr),gm(1)])])}var or},Fm=(rr,Wr)=>Bm("mdia",void 0,[am(rr,Wr),fm(!0,Cm[rr.type],Am[rr.type]),wm(rr)]),am=(rr,Wr)=>{const or=ix(Px(rr),rr.timescale),mr=!ur(Wr)||!ur(or),xr=mr?Zm:xm;return Nm("mdhd",+mr,0,[xr(Wr),xr(Wr),xm(rr.timescale),xr(or),Wm(ex(rr.track.metadata.languageCode??RW)),Wm(0)])},Cm={video:"vide",audio:"soun",subtitle:"text"},Am={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},fm=function(rr,Wr,or){let mr=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Nm("hdlr",0,0,[rr?Sm("mhlr"):xm(0),Sm(Wr),Sm(mr),xm(0),xm(0),Sm(or,!0)])},wm=rr=>Bm("minf",void 0,[Om[rr.type](),km(),bm(rr)]),Om={video:()=>Nm("vmhd",0,1,[Wm(0),Wm(0),Wm(0),Wm(0)]),audio:()=>Nm("smhd",0,0,[Wm(0),Wm(0)]),subtitle:()=>Nm("nmhd",0,0)},km=()=>Bm("dinf",void 0,[hm()]),hm=()=>Nm("dref",0,0,[xm(1)],[cm()]),cm=()=>Nm("url ",0,1),bm=rr=>{const Wr=rr.compositionTimeOffsetTable.length>1||rr.compositionTimeOffsetTable.some((rr=>0!==rr.sampleCompositionTimeOffset));return Bm("stbl",void 0,[Gm(rr),ox(rr),Wr?dx(rr):null,Wr?Rx(rr):null,xx(rr),Vx(rr),Zx(rr),mx(rr)])},Gm=rr=>{let Wr;if("video"===rr.type)Wr=tm(kx(rr.track.source._codec,rr.info.decoderConfig.codec),rr);else if("audio"===rr.type){const or=cx(rr.track.source._codec,rr.info.decoderConfig.codec,rr.muxer.isQuickTime);er(or),Wr=qm(or,rr)}else"subtitle"===rr.type&&(Wr=Wx(Gx[rr.track.source._codec],rr));return er(Wr),Nm("stsd",0,0,[xm(1)],[Wr])},tm=(rr,Wr)=>Bm(rr,[Array(6).fill(0),Wm(1),Wm(0),Wm(0),Array(12).fill(0),Wm(Wr.info.width),Wm(Wr.info.height),xm(4718592),xm(4718592),xm(0),Wm(1),rm(18),Sm(cW),Array(13).fill(0),Wm(Wr.info.hasAlphaChannel?32:24),om(65535)],[hx[Wr.track.source._codec]?.(Wr)??null,Im(Wr),oW(Wr.info.decoderConfig.colorSpace)?null:Mm(Wr),em(Wr)]),em=rr=>0===rr.avgBitrate&&0===rr.maxBitrate?null:Bm("btrt",[xm(0),xm(rr.maxBitrate),xm(rr.avgBitrate)]),Im=rr=>rr.info.pixelAspectRatio.num===rr.info.pixelAspectRatio.den?null:Bm("pasp",[xm(rr.info.pixelAspectRatio.num),xm(rr.info.pixelAspectRatio.den)]),Mm=rr=>{const Wr=rr.info.decoderConfig.colorSpace;return Bm("colr",[Sm(rr.muxer.isQuickTime?"nclc":"nclx"),Wm(null!=Wr?.primaries?jr[Wr.primaries]:2),Wm(null!=Wr?.transfer?rW[Wr.transfer]:2),Wm(null!=Wr?.matrix?WW[Wr.matrix]:2),rr.muxer.isQuickTime?[]:rm((Wr?.fullRange?1:0)<<7)])},Jm=rr=>{if(!rr.info.decoderConfig)return null;const Wr=rr.info.decoderConfig,or=Wr.codec.split("."),mr=Number(or[1]),xr=Number(or[2]),Vr=(Number(or[3])<<4)+((or[4]?Number(or[4]):1)<<1)+(or[8]?Number(or[8]):Number(Wr.colorSpace?.fullRange??0)),Zr=or[5]?Number(or[5]):Wr.colorSpace?.primaries?jr[Wr.colorSpace.primaries]:1,dr=or[6]?Number(or[6]):Wr.colorSpace?.transfer?rW[Wr.colorSpace.transfer]:1,Rr=or[7]?Number(or[7]):Wr.colorSpace?.matrix?WW[Wr.colorSpace.matrix]:1;return Nm("vpcC",1,0,[rm(mr),rm(xr),rm(Vr),rm(Zr),rm(dr),rm(Rr),Wm(0)])},qm=(rr,Wr)=>{let or,mr=0,xr=16;const Vr=po.includes(Wr.track.source._codec);if(Vr){const rr=Wr.track.source._codec,{sampleSize:or}=wo(rr);xr=8*or,xr>16&&(mr=1)}if(Wr.muxer.isQuickTime&&(mr=1),0===mr)or=[Array(6).fill(0),Wm(1),Wm(mr),Wm(0),xm(0),Wm(Wr.info.numberOfChannels),Wm(xr),Wm(0),Wm(0),Wm(Wr.info.sampleRate<65536?Wr.info.sampleRate:0),Wm(0)];else{const rr=Vr?0:-2;or=[Array(6).fill(0),Wm(1),Wm(mr),Wm(0),xm(0),Wm(Wr.info.numberOfChannels),Wm(Math.min(xr,16)),om(rr),Wm(0),Wm(Wr.info.sampleRate<65536?Wr.info.sampleRate:0),Wm(0),Vr?[xm(1),xm(xr/8),xm(Wr.info.numberOfChannels*xr/8)]:[xm(0),xm(0),xm(0)],xm(2)]}return Bm(rr,or,[bx(Wr.track.source._codec,Wr.muxer.isQuickTime)?.(Wr)??null,em(Wr)])},Hm=rr=>{let Wr;switch(rr.track.source._codec){case"aac":Wr=64;break;case"mp3":Wr=107;break;case"vorbis":Wr=221;break;default:throw new Error(`Unhandled audio codec: ${rr.track.source._codec}`)}let or=[...rm(Wr),...rm(21),...mm(0),...xm(rr.maxBitrate),...xm(rr.avgBitrate)];if(rr.info.decoderConfig.description){const Wr=sr(rr.info.decoderConfig.description);or=[...or,...rm(5),...nm(Wr.byteLength),...Wr]}return or=[...Wm(1),...rm(0),...rm(4),...nm(or.length),...or,...rm(6),...rm(1),...rm(2)],or=[...rm(3),...nm(or.length),...or],Nm("esds",0,0,or)},um=rr=>Bm("wave",void 0,[Tm(rr),Ym(rr),Bm("\\0\\0\\0\\0")]),Tm=rr=>Bm("frma",[Sm(cx(rr.track.source._codec,rr.info.decoderConfig.codec,rr.muxer.isQuickTime))]),Ym=rr=>{const{littleEndian:Wr}=wo(rr.track.source._codec);return Bm("enda",[Wm(+Wr)])},sm=rr=>{let Wr=rr.info.numberOfChannels,or=3840,mr=rr.info.sampleRate,xr=0,Vr=0,Zr=new Uint8Array(0);const dr=rr.info.decoderConfig?.description;if(dr){er(dr.byteLength>=18);const rr=sr(dr),Rr=oo(rr);Wr=Rr.outputChannelCount,or=Rr.preSkip,mr=Rr.inputSampleRate,xr=Rr.outputGain,Vr=Rr.channelMappingFamily,Rr.channelMappingTable&&(Zr=Rr.channelMappingTable)}return Bm("dOps",[rm(0),rm(Wr),Wm(or),xm(mr),om(xr),rm(Vr),...Zr])},ym=rr=>{const Wr=rr.info.decoderConfig?.description;er(Wr);const or=sr(Wr);return Nm("dfLa",0,0,[...or.subarray(4)])},im=rr=>{const{littleEndian:Wr,sampleSize:or}=wo(rr.track.source._codec);return Nm("pcmC",0,0,[rm(+Wr),rm(8*or)])},Pm=rr=>{er(rr.info.primingPacket);const Wr=(rr=>{if(rr.length<7)return null;if(11!==rr[0]||119!==rr[1])return null;const Wr=new lW(rr);Wr.skipBits(16),Wr.skipBits(16);const or=Wr.readBits(2);if(3===or)return null;const mr=Wr.readBits(6),xr=Wr.readBits(5);if(xr>8)return null;const Vr=Wr.readBits(3),Zr=Wr.readBits(3);return 0!==(1&Zr)&&1!==Zr&&Wr.skipBits(2),0!==(4&Zr)&&Wr.skipBits(2),2===Zr&&Wr.skipBits(2),{fscod:or,bsid:xr,bsmod:Vr,acmod:Zr,lfeon:Wr.readBits(1),bitRateCode:Math.floor(mr/2)}})(rr.info.primingPacket.data);if(!Wr)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const or=new Uint8Array(3),mr=new lW(or);return mr.writeBits(2,Wr.fscod),mr.writeBits(5,Wr.bsid),mr.writeBits(3,Wr.bsmod),mr.writeBits(3,Wr.acmod),mr.writeBits(1,Wr.lfeon),mr.writeBits(5,Wr.bitRateCode),mr.writeBits(5,0),Bm("dac3",[...or])},jm=rr=>{er(rr.info.primingPacket);const Wr=(rr=>{if(rr.length<6)return null;if(11!==rr[0]||119!==rr[1])return null;const Wr=new lW(rr);Wr.skipBits(16);const or=Wr.readBits(2);if(Wr.skipBits(3),0!==or&&2!==or)return null;const mr=Wr.readBits(11),xr=Wr.readBits(2);let Vr,Zr=0;3===xr?(Zr=Wr.readBits(2),Vr=3):Vr=Wr.readBits(2);const dr=Wr.readBits(3),Rr=Wr.readBits(1),gr=Wr.readBits(5);if(gr<11||gr>16)return null;const Xr=xo[Vr];let nr;return nr=xr<3?kW[xr]/1e3:hW[Zr]/1e3,{dataRate:Math.round((mr+1)*nr/(16*Xr)),substreams:[{fscod:xr,fscod2:Zr,bsid:gr,bsmod:0,acmod:dr,lfeon:Rr,numDepSub:0,chanLoc:0}]}})(rr.info.primingPacket.data);if(!Wr)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let or=16;for(const Zr of Wr.substreams)or+=23,Zr.numDepSub>0?or+=9:or+=1;const mr=Math.ceil(or/8),xr=new Uint8Array(mr),Vr=new lW(xr);Vr.writeBits(13,Wr.dataRate),Vr.writeBits(3,Wr.substreams.length-1);for(const Zr of Wr.substreams)Vr.writeBits(2,Zr.fscod),Vr.writeBits(5,Zr.bsid),Vr.writeBits(1,0),Vr.writeBits(1,0),Vr.writeBits(3,Zr.bsmod),Vr.writeBits(3,Zr.acmod),Vr.writeBits(1,Zr.lfeon),Vr.writeBits(3,0),Vr.writeBits(4,Zr.numDepSub),Zr.numDepSub>0?Vr.writeBits(9,Zr.chanLoc):Vr.writeBits(1,0);return Bm("dec3",[...xr])},rx=rr=>{er(rr.info.primingPacket);const Wr=Bo(rr.info.primingPacket.data);if(!Wr)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Bm("ddts",[...zo(Wr)])},Wx=(rr,Wr)=>Bm(rr,[Array(6).fill(0),Wm(1)],[tx[Wr.track.source._codec](Wr),em(Wr)]),ox=rr=>Nm("stts",0,0,[xm(rr.timeToSampleTable.length),rr.timeToSampleTable.map((rr=>[xm(rr.sampleCount),xm(rr.sampleDelta)]))]),mx=rr=>{if(rr.samples.every((rr=>"key"===rr.type)))return null;const Wr=[...rr.samples.entries()].filter((rr=>{let[,Wr]=rr;return"key"===Wr.type}));return Nm("stss",0,0,[xm(Wr.length),Wr.map((rr=>{let[Wr]=rr;return xm(Wr+1)}))])},xx=rr=>Nm("stsc",0,0,[xm(rr.compactlyCodedChunkTable.length),rr.compactlyCodedChunkTable.map((rr=>[xm(rr.firstChunk),xm(rr.samplesPerChunk),xm(1)]))]),Vx=rr=>{if("audio"===rr.type&&rr.info.requiresPcmTransformation){const{sampleSize:Wr}=wo(rr.track.source._codec);return Nm("stsz",0,0,[xm(Wr*rr.info.numberOfChannels),xm(rr.samples.reduce(((Wr,or)=>Wr+ix(or.duration,rr.timescale)),0))])}return Nm("stsz",0,0,[xm(0),xm(rr.samples.length),rr.samples.map((rr=>xm(rr.size)))])},Zx=rr=>rr.finalizedChunks.length>0&&Hr(rr.finalizedChunks).offset>=2**32?Nm("co64",0,0,[xm(rr.finalizedChunks.length),rr.finalizedChunks.map((rr=>Zm(rr.offset)))]):Nm("stco",0,0,[xm(rr.finalizedChunks.length),rr.finalizedChunks.map((rr=>xm(rr.offset)))]),dx=rr=>Nm("ctts",1,0,[xm(rr.compositionTimeOffsetTable.length),rr.compositionTimeOffsetTable.map((rr=>[xm(rr.sampleCount),Vm(rr.sampleCompositionTimeOffset)]))]),Rx=rr=>{let Wr=1/0,or=-1/0,mr=1/0,xr=-1/0;er(rr.compositionTimeOffsetTable.length>0),er(rr.samples.length>0);for(let Zr=0;Zr<rr.compositionTimeOffsetTable.length;Zr++){const mr=rr.compositionTimeOffsetTable[Zr];Wr=Math.min(Wr,mr.sampleCompositionTimeOffset),or=Math.max(or,mr.sampleCompositionTimeOffset)}for(let Zr=0;Zr<rr.samples.length;Zr++){const Wr=rr.samples[Zr];mr=Math.min(mr,ix(Wr.timestamp,rr.timescale)),xr=Math.max(xr,ix(Wr.timestamp+Wr.duration,rr.timescale))}const Vr=Math.max(-Wr,0);return xr>=2**31?null:Nm("cslg",0,0,[Vm(Vr),Vm(Wr),Vm(or),Vm(mr),Vm(xr)])},gx=rr=>Bm("mvex",void 0,rr.map(Xx)),Xx=rr=>Nm("trex",0,0,[xm(rr.track.id),xm(1),xm(0),xm(0),xm(0)]),nx=(rr,Wr)=>Bm("moof",void 0,[Sx(rr),...Wr.map(Bx)]),Sx=rr=>Nm("mfhd",0,0,[xm(rr)]),Ex=rr=>{let Wr=0,or=0;const mr="delta"===rr.type;return or|=+mr,Wr|=mr?1:2,Wr<<24|or<<16},Bx=rr=>Bm("traf",void 0,[Nx(rr),Ux(rr),zx(rr)]),Nx=rr=>{er(rr.currentChunk);let Wr=0;Wr|=8,Wr|=16,Wr|=32,Wr|=131072;const or=rr.currentChunk.samples[1]??rr.currentChunk.samples[0],mr={duration:or.timescaleUnitsToNextSample,size:or.size,flags:Ex(or)};return Nm("tfhd",0,131128,[xm(rr.track.id),xm(mr.duration),xm(mr.size),xm(mr.flags)])},Ux=rr=>(er(rr.currentChunk),Nm("tfdt",1,0,[Zm(ix(rr.currentChunk.startTimestamp,rr.timescale))])),zx=rr=>{er(rr.currentChunk);const Wr=rr.currentChunk.samples.map((rr=>rr.timescaleUnitsToNextSample)),or=rr.currentChunk.samples.map((rr=>rr.size)),mr=rr.currentChunk.samples.map(Ex),xr=rr.currentChunk.samples.map((Wr=>ix(Wr.timestamp-Wr.decodeTimestamp,rr.timescale))),Vr=new Set(Wr),Zr=new Set(or),dr=new Set(mr),Rr=new Set(xr),gr=2===dr.size&&mr[0]!==mr[1],Xr=Vr.size>1,nr=Zr.size>1,Sr=!gr&&dr.size>1,Er=Rr.size>1||[...Rr].some((rr=>0!==rr));let Br=0;return Br|=1,Br|=4*+gr,Br|=256*+Xr,Br|=512*+nr,Br|=1024*+Sr,Br|=2048*+Er,Nm("trun",1,Br,[xm(rr.currentChunk.samples.length),xm(rr.currentChunk.offset-rr.currentChunk.moofOffset||0),gr?xm(mr[0]):[],rr.currentChunk.samples.map(((rr,Vr)=>[Xr?xm(Wr[Vr]):[],nr?xm(or[Vr]):[],Sr?xm(mr[Vr]):[],Er?Vm(xr[Vr]):[]]))])},Dx=rr=>Nm("tfra",1,0,[xm(rr.track.id),xm(63),xm(rr.finalizedChunks.length),rr.finalizedChunks.map((Wr=>[Zm(ix(Wr.samples[0].timestamp,rr.timescale)),Zm(Wr.moofOffset),xm(Wr.trafIndex+1),xm(1),xm(1)]))]),px=()=>Nm("mfro",0,0,[xm(0)]),Kx=()=>Bm("vtte"),Lx=(rr,Wr,or,mr,xr)=>Bm("vttc",void 0,[null!==xr?Bm("vsid",[Vm(xr)]):null,null!==or?Bm("iden",[...Pr.encode(or)]):null,null!==Wr?Bm("ctim",[...Pr.encode(yo(Wr))]):null,null!==mr?Bm("sttg",[...Pr.encode(mr)]):null,Bm("payl",[...Pr.encode(rr)])]),lx=rr=>Bm("vtta",[...Pr.encode(rr)]),Qx=rr=>{const Wr=[],or=rr.format._options.metadataFormat??"auto",mr=rr.output._metadataTags;if("mdir"===or||"auto"===or&&!rr.isQuickTime){const rr=fx(mr);rr&&Wr.push(rr)}else if("mdta"===or){const rr=wx(mr);rr&&Wr.push(rr)}else("udta"===or||"auto"===or&&rr.isQuickTime)&&Fx(Wr,rr.output._metadataTags);return 0===Wr.length?null:Bm("udta",void 0,Wr)},Fx=(rr,Wr)=>{for(const{key:or,value:mr}of BW(Wr))switch(or){case"title":rr.push(ax("\\xa9nam",mr));break;case"description":rr.push(ax("\\xa9des",mr));break;case"artist":rr.push(ax("\\xa9ART",mr));break;case"album":rr.push(ax("\\xa9alb",mr));break;case"albumArtist":rr.push(ax("albr",mr));break;case"genre":rr.push(ax("\\xa9gen",mr));break;case"date":rr.push(ax("\\xa9day",mr.toISOString().slice(0,10)));break;case"comment":rr.push(ax("\\xa9cmt",mr));break;case"lyrics":rr.push(ax("\\xa9lyr",mr));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:ZW(or)}if(Wr.raw)for(const or in Wr.raw){const mr=Wr.raw[or];null==mr||4!==or.length||rr.some((rr=>rr.type===or))||("string"===typeof mr?rr.push(ax(or,mr)):mr instanceof Uint8Array&&rr.push(Bm(or,Array.from(mr))))}},ax=(rr,Wr)=>{const or=Pr.encode(Wr);return Bm(rr,[Wm(or.length),Wm(ex("und")),Array.from(or)])},Cx={"image/jpeg":13,"image/png":14,"image/bmp":27},Ax=(rr,Wr)=>{const or=[];for(const{key:mr,value:xr}of BW(rr))switch(mr){case"title":or.push({key:Wr?"title":"\\xa9nam",value:Ox(xr)});break;case"description":or.push({key:Wr?"description":"\\xa9des",value:Ox(xr)});break;case"artist":or.push({key:Wr?"artist":"\\xa9ART",value:Ox(xr)});break;case"album":or.push({key:Wr?"album":"\\xa9alb",value:Ox(xr)});break;case"albumArtist":or.push({key:Wr?"album_artist":"aART",value:Ox(xr)});break;case"comment":or.push({key:Wr?"comment":"\\xa9cmt",value:Ox(xr)});break;case"genre":or.push({key:Wr?"genre":"\\xa9gen",value:Ox(xr)});break;case"beatsPerMinute":Wr||or.push({key:"tmpo",value:Bm("data",[xm(21),xm(0),Wm(xr)])});break;case"lyrics":or.push({key:Wr?"lyrics":"\\xa9lyr",value:Ox(xr)});break;case"date":or.push({key:Wr?"date":"\\xa9day",value:Ox(xr.toISOString().slice(0,10))});break;case"images":for(const rr of xr)"coverFront"===rr.kind&&or.push({key:"covr",value:Bm("data",[xm(Cx[rr.mimeType]??0),xm(0),Array.from(rr.data)])});break;case"trackNumber":if(Wr){const Wr=void 0!==rr.tracksTotal?`${xr}/${rr.tracksTotal}`:xr.toString();or.push({key:"track",value:Ox(Wr)})}else or.push({key:"trkn",value:Bm("data",[xm(0),xm(0),Wm(0),Wm(xr),Wm(rr.tracksTotal??0),Wm(0)])});break;case"discNumber":Wr||or.push({key:"disc",value:Bm("data",[xm(0),xm(0),Wm(0),Wm(xr),Wm(rr.discsTotal??0),Wm(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:ZW(mr)}if(rr.raw)for(const mr in rr.raw){const xr=rr.raw[mr];null==xr||!Wr&&4!==mr.length||or.some((rr=>rr.key===mr))||("string"===typeof xr?or.push({key:mr,value:Ox(xr)}):xr instanceof Uint8Array?or.push({key:mr,value:Bm("data",[xm(0),xm(0),Array.from(xr)])}):xr instanceof KW&&or.push({key:mr,value:Bm("data",[xm(Cx[xr.mimeType]??0),xm(0),Array.from(xr.data)])}))}return or},fx=rr=>{const Wr=Ax(rr,!1);return 0===Wr.length?null:Nm("meta",0,0,void 0,[fm(!1,"mdir","","appl"),Bm("ilst",void 0,Wr.map((rr=>Bm(rr.key,void 0,[rr.value]))))])},wx=rr=>{const Wr=Ax(rr,!0);return 0===Wr.length?null:Bm("meta",void 0,[fm(!1,"mdta",""),Nm("keys",0,0,[xm(Wr.length)],Wr.map((rr=>Bm("mdta",[...Pr.encode(rr.key)])))),Bm("ilst",void 0,Wr.map(((rr,Wr)=>{const or=String.fromCharCode(...xm(Wr+1));return Bm(or,void 0,[rr.value])})))])},Ox=rr=>Bm("data",[xm(1),xm(0),...Pr.encode(rr)]),kx=(rr,Wr)=>{switch(rr){case"avc":return Wr.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return Wr}},hx={avc:rr=>rr.info.decoderConfig&&Bm("avcC",[...sr(rr.info.decoderConfig.description)]),hevc:rr=>rr.info.decoderConfig&&Bm("hvcC",[...sr(rr.info.decoderConfig.description)]),vp8:Jm,vp9:Jm,av1:rr=>Bm("av1C",Ao(rr.info.decoderConfig.codec)),prores:null},cx=(rr,Wr,or)=>{switch(rr){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return Wr}if(or)switch(rr){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(rr){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},bx=(rr,Wr)=>{switch(rr){case"aac":case"mp3":case"vorbis":return Hm;case"opus":return sm;case"flac":return ym;case"ac3":return Pm;case"eac3":return jm;case"dts":return rx}if(Wr)switch(rr){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return um}else switch(rr){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return im}return null},Gx={webvtt:"wvtt"},tx={webvtt:rr=>Bm("vttC",[...Pr.encode(rr.info.config.description)])},ex=rr=>{er(3===rr.length);let Wr=0;for(let or=0;or<3;or++)Wr<<=5,Wr+=rr.charCodeAt(or)-96;return Wr};class Ix{constructor(rr,Wr){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,rr._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=rr,rr._setMonotonicity(Wr),rr._writerAcquired=!0}start(){er(!this.started),this.target._start(),this.started=!0}write(rr){er(this.started&&!this.finalized),this.maybeTrackWrites(rr),this.target._write(rr,this.pos),this.pos+=rr.byteLength}seek(rr){this.pos=rr}getPos(){return this.pos}async flush(){return er(this.started&&!this.finalized),this.target._flush()}async finalize(){er(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(rr){if(!this.trackedWrites)return;let Wr=this.getPos();if(Wr<this.trackedStart){if(Wr+rr.byteLength<=this.trackedStart)return;rr=rr.subarray(this.trackedStart-Wr),Wr=0}const or=Wr+rr.byteLength-this.trackedStart;let mr=this.trackedWrites.byteLength;for(;mr<or;)mr*=2;if(mr!==this.trackedWrites.byteLength){const rr=new Uint8Array(mr);rr.set(this.trackedWrites,0),this.trackedWrites=rr}this.trackedWrites.set(rr,Wr-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,Wr+rr.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const rr={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,rr}}or(12);class vx extends DW{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(rr){!1!==this._monotonicity&&(this._monotonicity=rr)}_dispatchWrite(rr,Wr){this.onwrite?.(rr,Wr),this._emit("write",{start:rr,end:Wr})}slice(rr){if(!Number.isInteger(rr)||rr<0)throw new TypeError("offset must be a non-negative integer.");return new ux(this,rr)}}const Mx=65536,Jx=2**32;class qx extends vx{constructor(){let rr=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!rr||"object"!==typeof rr)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==rr.onFinalize&&"function"!==typeof rr.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=rr,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Mx,{maxByteLength:Jx})}catch{this._buffer=new ArrayBuffer(Mx),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Mx);this._bytes=new Uint8Array(this._buffer)}_ensureSize(rr){let Wr=this._buffer.byteLength;for(;Wr<rr;)Wr*=2;if(Wr!==this._buffer.byteLength){if(Wr>Jx)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(Wr);else{const rr=new ArrayBuffer(Wr),or=new Uint8Array(rr);or.set(this._bytes,0),this._buffer=rr,this._bytes=or}}}_start(){}_write(rr,Wr){this._ensureSize(Wr+rr.byteLength),this._bytes.set(rr,Wr),this._maxPos=Math.max(this._maxPos,Wr+rr.byteLength),this._dispatchWrite(Wr,Wr+rr.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(rr,Wr){return this._bytes.slice(rr,Wr)}}class Hx extends vx{_start(){}_write(rr,Wr){this._dispatchWrite(Wr,Wr+rr.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class ux extends vx{constructor(rr,Wr){super(),this._baseTarget=rr,this._offset=Wr}_start(){}_write(rr,Wr){this._baseTarget._write(rr,this._offset+Wr),this._dispatchWrite(Wr,Wr+rr.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(rr){super._setMonotonicity(rr),this._baseTarget._setMonotonicity(rr)}}class Tx{constructor(rr,Wr){if(this.rootPath=rr,this.getTarget=Wr,"string"!==typeof rr)throw new TypeError("rootPath must be a string.");if("function"!==typeof Wr)throw new TypeError("getTarget must be a function.")}}const Yx=rr=>{const Wr=rr.filePos,or=Ho(rr,9),mr=new lW(or);if(4095!==mr.readBits(12))return null;mr.skipBits(1);if(0!==mr.readBits(2))return null;const xr=mr.readBits(1),Vr=mr.readBits(2)+1,Zr=mr.readBits(4);if(15===Zr)return null;mr.skipBits(1);const dr=mr.readBits(3);if(0===dr)throw new Error("ADTS frames with channel configuration 0 are not supported.");mr.skipBits(1),mr.skipBits(1),mr.skipBits(1),mr.skipBits(1);const Rr=mr.readBits(13);mr.skipBits(11);const gr=mr.readBits(2)+1;if(1!==gr)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Xr=null;return 1===xr?rr.filePos-=2:Xr=mr.readBits(16),{objectType:Vr,samplingFrequencyIndex:Zr,channelConfiguration:dr,frameLength:Rr,numberOfAacFrames:gr,crcCheck:Xr,startPos:Wr}},sx=57600,yx=rr=>{const Wr={},or=rr.track;return void 0!==or.metadata.name&&(Wr.name=or.metadata.name),Wr},ix=function(rr,Wr){const or=rr*Wr;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(or):or},Px=rr=>{if(0===rr.samples.length)return 0;let Wr=1/0,or=-1/0;for(let mr=0;mr<rr.samples.length;mr++){const xr=rr.samples[mr];xr.timestamp<Wr&&(Wr=xr.timestamp),xr.timestamp+xr.duration>or&&(or=xr.timestamp+xr.duration)}return Wr===1/0?0:or-Wr};class jx extends Yo{constructor(rr,Wr){super(rr),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new qx,this.auxWriter=new Ix(this.auxTarget,!1),this.auxBoxWriter=new io(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=VW(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=Wr,this.formatOptions={...Wr._options},this.isQuickTime=Wr instanceof lV,this.isCmaf=Wr instanceof LV,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(Wr instanceof LV?1/0:1),this.auxWriter.start()}async start(){const rr=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((rr=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:rr instanceof qx)),this.boxWriter=new io(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof qx&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const rr=await this.output._getInitTarget(),Wr=new Ix(rr,!0);Wr.start(),this.initWriter=Wr,this.initBoxWriter=new io(Wr)}const Wr=this.output.tracks.some((rr=>rr.isVideoTrack()&&"avc"===rr.source._codec));{const rr=this.initBoxWriter??this.boxWriter;if(er(rr),this.formatOptions.onFtyp&&rr.writer.startTrackingWrites(),rr.writeBox((rr=>{const Wr=512;return rr.isQuickTime?Bm("ftyp",[Sm("qt  "),xm(Wr),Sm("qt  ")]):rr.fragmented?rr.cmaf?Bm("ftyp",[Sm("iso5"),xm(Wr),Sm("iso5"),Sm("iso6"),Sm("mp41"),Sm("cmfc"),Sm("dash")]):Bm("ftyp",[Sm("iso5"),xm(Wr),Sm("iso5"),Sm("iso6"),Sm("mp41")]):Bm("ftyp",[Sm("isom"),xm(Wr),Sm("isom"),rr.holdsAvc?Sm("avc1"):[],Sm("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:Wr,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:Wr,start:or}=rr.writer.stopTrackingWrites();this.formatOptions.onFtyp(Wr,or)}this.ftypSize=rr.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const or of this.output.tracks)if(void 0===or.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(er(this.writer),er(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Dm(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const or of this.output.tracks)or.isVideoTrack()&&or.metadata.decoderConfig?this.getVideoTrackData(or,or.metadata.primingPacket??null,{decoderConfig:or.metadata.decoderConfig}):or.isAudioTrack()&&or.metadata.decoderConfig&&this.getAudioTrackData(or,or.metadata.primingPacket??null,{decoderConfig:or.metadata.decoderConfig});rr()}allTracksAreKnown(){for(const rr of this.output.tracks)if(!rr.source._closed&&!this.trackDatas.some((Wr=>Wr.track===rr)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const rr=this.trackDatas.map((rr=>{if("video"===rr.type)return rr.info.decoderConfig.codec;if("audio"===rr.type)return rr.info.decoderConfig.codec;return{webvtt:"wvtt"}[rr.track.source._codec]}));return(rr=>{let Wr=(rr.hasVideo?"video/":rr.hasAudio?"audio/":"application/")+(rr.isQuickTime?"quicktime":"mp4");rr.codecStrings.length>0&&(Wr+=`; codecs="${[...new Set(rr.codecStrings)].join(", ")}"`);return Wr})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((rr=>"video"===rr.type)),hasAudio:this.trackDatas.some((rr=>"audio"===rr.type)),codecStrings:rr})}getVideoTrackData(rr,Wr,or){const mr=this.trackDatas.find((Wr=>Wr.track===rr));if(mr)return mr;to(or,rr.source._codec),er(or),er(or.decoderConfig);const xr={...or.decoderConfig};er(void 0!==xr.codedWidth),er(void 0!==xr.codedHeight);let Vr=!1;if("avc"!==rr.source._codec||xr.description){if("hevc"===rr.source._codec&&!xr.description){if(!Wr)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const rr=TW(Wr.data);if(!rr)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");xr.description=(rr=>{const Wr=[];Wr.push(rr.configurationVersion),Wr.push((3&rr.generalProfileSpace)<<6|(1&rr.generalTierFlag)<<5|31&rr.generalProfileIdc),Wr.push(rr.generalProfileCompatibilityFlags>>>24&255),Wr.push(rr.generalProfileCompatibilityFlags>>>16&255),Wr.push(rr.generalProfileCompatibilityFlags>>>8&255),Wr.push(255&rr.generalProfileCompatibilityFlags),Wr.push(...rr.generalConstraintIndicatorFlags),Wr.push(255&rr.generalLevelIdc),Wr.push(240|rr.minSpatialSegmentationIdc>>8&15),Wr.push(255&rr.minSpatialSegmentationIdc),Wr.push(252|3&rr.parallelismType),Wr.push(252|3&rr.chromaFormatIdc),Wr.push(248|7&rr.bitDepthLumaMinus8),Wr.push(248|7&rr.bitDepthChromaMinus8),Wr.push(rr.avgFrameRate>>8&255),Wr.push(255&rr.avgFrameRate),Wr.push((3&rr.constantFrameRate)<<6|(7&rr.numTemporalLayers)<<3|(1&rr.temporalIdNested)<<2|3&rr.lengthSizeMinusOne),Wr.push(255&rr.arrays.length);for(const or of rr.arrays){Wr.push((1&or.arrayCompleteness)<<7|63&or.nalUnitType),Wr.push(or.nalUnits.length>>8&255),Wr.push(255&or.nalUnits.length);for(const rr of or.nalUnits){Wr.push(rr.length>>8&255),Wr.push(255&rr.length);for(let or=0;or<rr.length;or++)Wr.push(rr[or])}}return new Uint8Array(Wr)})(rr),Vr=!0}}else{if(!Wr)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const rr=MW(Wr.data);if(!rr)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");xr.description=(rr=>{const Wr=[];Wr.push(rr.configurationVersion),Wr.push(rr.avcProfileIndication),Wr.push(rr.profileCompatibility),Wr.push(rr.avcLevelIndication),Wr.push(252|3&rr.lengthSizeMinusOne),Wr.push(224|31&rr.sequenceParameterSets.length);for(const or of rr.sequenceParameterSets){const rr=or.byteLength;Wr.push(rr>>8),Wr.push(255&rr);for(let mr=0;mr<rr;mr++)Wr.push(or[mr])}Wr.push(rr.pictureParameterSets.length);for(const or of rr.pictureParameterSets){const rr=or.byteLength;Wr.push(rr>>8),Wr.push(255&rr);for(let mr=0;mr<rr;mr++)Wr.push(or[mr])}if((100===rr.avcProfileIndication||110===rr.avcProfileIndication||122===rr.avcProfileIndication||144===rr.avcProfileIndication)&&null!==rr.chromaFormat){er(null!==rr.bitDepthLumaMinus8),er(null!==rr.bitDepthChromaMinus8),er(null!==rr.sequenceParameterSetExt),Wr.push(252|3&rr.chromaFormat),Wr.push(248|7&rr.bitDepthLumaMinus8),Wr.push(248|7&rr.bitDepthChromaMinus8),Wr.push(rr.sequenceParameterSetExt.length);for(const or of rr.sequenceParameterSetExt){const rr=or.byteLength;Wr.push(rr>>8),Wr.push(255&rr);for(let mr=0;mr<rr;mr++)Wr.push(or[mr])}}return new Uint8Array(Wr)})(rr),Vr=!0}const Zr=((rr,Wr)=>{const or=rr<0?-1:1;let mr=0,xr=1,Vr=1,Zr=0,dr=rr=Math.abs(rr);for(;;){const rr=Math.floor(dr),Rr=rr*Vr+mr,gr=rr*Zr+xr;if(gr>Wr)return{num:or*Vr,den:Zr};if(mr=Vr,xr=Zr,Vr=Rr,Zr=gr,dr=1/(dr-rr),!isFinite(dr))break}return{num:or*Vr,den:Zr}})(1/(rr.metadata.frameRate??sx),1e6).den,dr=xr.displayAspectWidth,Rr=xr.displayAspectHeight,gr=void 0===dr||void 0===Rr?{num:1,den:1}:UW({num:dr*xr.codedHeight,den:Rr*xr.codedWidth}),Xr="ap4h"===xr.codec||"ap4x"===xr.codec,nr={muxer:this,track:rr,type:"video",info:{width:xr.codedWidth,height:xr.codedHeight,pixelAspectRatio:gr,decoderConfig:xr,requiresAnnexBTransformation:Vr,hasAlphaChannel:Xr},timescale:Zr,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:rr.source._nominalBitrate??rr.metadata.averageBitrate??0,maxBitrate:rr.source._nominalBitrate??rr.metadata.bitrate??0};return this.trackDatas.push(nr),this.trackDatas.sort(((rr,Wr)=>rr.track.id-Wr.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),nr}getAudioTrackData(rr,Wr,or){const mr=this.trackDatas.find((Wr=>Wr.track===rr));if(mr)return mr;Io(or,rr.source._codec),er(or),er(or.decoderConfig);const xr={...or.decoderConfig};let Vr=!1;if("aac"===rr.source._codec&&!xr.description){if(!Wr)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const rr=Yx(Jo.tempFromBytes(Wr.data));if(!rr)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const or=QW[rr.samplingFrequencyIndex],mr=FW[rr.channelConfiguration];if(void 0===or||void 0===mr)throw new Error("Invalid ADTS frame header.");xr.description=aW({objectType:rr.objectType,outputSampleRate:or,outputNumberOfChannels:mr}),Vr=!0}if(!Wr){if("ac3"===rr.source._codec||"eac3"===rr.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===rr.source._codec)throw new Error("DTS requires a priming packet.")}const Zr={muxer:this,track:rr,type:"audio",info:{numberOfChannels:or.decoderConfig.numberOfChannels,sampleRate:or.decoderConfig.sampleRate,decoderConfig:xr,requiresPcmTransformation:!this.isFragmented&&po.includes(rr.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Vr,primingPacket:Wr},timescale:xr.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:rr.source._nominalBitrate??rr.metadata.averageBitrate??0,maxBitrate:rr.source._nominalBitrate??rr.metadata.bitrate??0};return this.trackDatas.push(Zr),this.trackDatas.sort(((rr,Wr)=>rr.track.id-Wr.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Zr}getSubtitleTrackData(rr,Wr){const or=this.trackDatas.find((Wr=>Wr.track===rr));if(or)return or;vo(Wr),er(Wr),er(Wr.config);const mr={muxer:this,track:rr,type:"subtitle",info:{config:Wr.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:rr.source._nominalBitrate??rr.metadata.averageBitrate??0,maxBitrate:rr.source._nominalBitrate??rr.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(mr),this.trackDatas.sort(((rr,Wr)=>rr.track.id-Wr.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),mr}async addEncodedVideoPacket(rr,Wr,or){const mr=await this.mutex.acquire();try{const mr=this.getVideoTrackData(rr,Wr,or);let xr=Wr.data;if(mr.info.requiresAnnexBTransformation){const rr=[...tW(xr)].map((rr=>xr.subarray(rr.offset,rr.offset+rr.length)));if(0===rr.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");xr=vW(rr,4)}this.validateTimestamp(mr.track,Wr.timestamp,"key"===Wr.type);const Vr=this.createSampleForTrack(mr,xr,Wr.timestamp,Wr.duration,Wr.type);await this.registerSample(mr,Vr)}finally{mr()}}async addEncodedAudioPacket(rr,Wr,or){const mr=await this.mutex.acquire();try{const mr=this.getAudioTrackData(rr,Wr,or);let xr=Wr.data;if(mr.info.requiresAdtsStripping){const rr=Yx(Jo.tempFromBytes(xr));if(!rr)throw new Error("Expected ADTS frame, didn\'t get one.");const Wr=null===rr.crcCheck?7:9;xr=xr.subarray(Wr)}this.validateTimestamp(mr.track,Wr.timestamp,"key"===Wr.type);let Vr=Wr.timestamp,Zr=Wr.duration;if(mr.info.requiresPcmTransformation){const rr=wo(mr.info.decoderConfig.codec).sampleSize*mr.info.numberOfChannels;if(Zr=xr.byteLength/rr/mr.info.sampleRate,null!==mr.info.expectedNextPcmPacketTimestamp){const rr=Vr-mr.info.expectedNextPcmPacketTimestamp;if(rr<.01)Vr=mr.info.expectedNextPcmPacketTimestamp;else{const Wr=await this.padWithSilence(mr,mr.info.expectedNextPcmPacketTimestamp,rr);Vr=mr.info.expectedNextPcmPacketTimestamp+Wr}}mr.info.expectedNextPcmPacketTimestamp=Vr+Zr}const dr=this.createSampleForTrack(mr,xr,Vr,Zr,Wr.type);await this.registerSample(mr,dr)}finally{mr()}}async padWithSilence(rr,Wr,or){const mr=ix(or,rr.timescale);if(or=mr/rr.timescale,mr>0){const{sampleSize:xr,silentValue:Vr}=wo(rr.info.decoderConfig.codec),Zr=mr*rr.info.numberOfChannels,dr=new Uint8Array(xr*Zr).fill(Vr),Rr=this.createSampleForTrack(rr,new Uint8Array(dr.buffer),Wr,or,"key");await this.registerSample(rr,Rr)}return or}async addSubtitleCue(rr,Wr,or){const mr=await this.mutex.acquire();try{const mr=this.getSubtitleTrackData(rr,or);this.validateTimestamp(mr.track,Wr.timestamp,!0),"webvtt"===rr.source._codec&&(mr.cueQueue.push(Wr),await this.processWebVTTCues(mr,Wr.timestamp))}finally{mr()}}async processWebVTTCues(rr,Wr){for(;rr.cueQueue.length>0;){rr.lastCueEndTimestamp??=Math.min(0,rr.cueQueue[0].timestamp);const or=new Set([]);for(const Rr of rr.cueQueue)er(Rr.timestamp<=Wr),er(rr.lastCueEndTimestamp<=Rr.timestamp+Rr.duration),or.add(Math.max(Rr.timestamp,rr.lastCueEndTimestamp)),or.add(Rr.timestamp+Rr.duration);const mr=[...or].sort(((rr,Wr)=>rr-Wr)),xr=mr[0],Vr=mr[1]??xr;if(Wr<Vr)break;if(rr.lastCueEndTimestamp<xr){this.auxWriter.seek(0);const Wr=Kx();this.auxBoxWriter.writeBox(Wr);const or=this.auxTarget._getSlice(0,this.auxWriter.getPos()),mr=this.createSampleForTrack(rr,or,rr.lastCueEndTimestamp,xr-rr.lastCueEndTimestamp,"key");await this.registerSample(rr,mr),rr.lastCueEndTimestamp=xr}this.auxWriter.seek(0);for(let Wr=0;Wr<rr.cueQueue.length;Wr++){const or=rr.cueQueue[Wr];if(or.timestamp>=Vr)break;so.lastIndex=0;const mr=so.test(or.text),Zr=or.timestamp+or.duration;let dr=rr.cueToSourceId.get(or);if(void 0===dr&&Vr<Zr&&(dr=rr.nextSourceId++,rr.cueToSourceId.set(or,dr)),or.notes){const rr=lx(or.notes);this.auxBoxWriter.writeBox(rr)}const Rr=Lx(or.text,mr?xr:null,or.identifier??null,or.settings??null,dr??null);this.auxBoxWriter.writeBox(Rr),Zr===Vr&&rr.cueQueue.splice(Wr--,1)}const Zr=this.auxTarget._getSlice(0,this.auxWriter.getPos()),dr=this.createSampleForTrack(rr,Zr,xr,Vr-xr,"key");await this.registerSample(rr,dr),rr.lastCueEndTimestamp=Vr}}createSampleForTrack(rr,Wr,or,mr,xr){return{timestamp:or,decodeTimestamp:or,duration:mr,data:Wr,size:Wr.byteLength,type:xr,timescaleUnitsToNextSample:ix(mr,rr.timescale)}}processTimestamps(rr,Wr){if(0===rr.timestampProcessingQueue.length)return;if("audio"===rr.type&&rr.info.requiresPcmTransformation){er(!this.isFragmented),rr.startTimestampOffset??=rr.timestampProcessingQueue[0].timestamp;let Wr=0;for(let or=0;or<rr.timestampProcessingQueue.length;or++){const mr=rr.timestampProcessingQueue[or];Wr+=ix(mr.duration,rr.timescale)}if(0===rr.timeToSampleTable.length)rr.timeToSampleTable.push({sampleCount:Wr,sampleDelta:1});else{Hr(rr.timeToSampleTable).sampleCount+=Wr}return void(rr.timestampProcessingQueue.length=0)}const or=rr.timestampProcessingQueue.map((rr=>rr.timestamp)).sort(((rr,Wr)=>rr-Wr));this.isFragmented?rr.startTimestampOffset??=Math.min(or[0],0):rr.startTimestampOffset??=or[0];for(let mr=0;mr<rr.timestampProcessingQueue.length;mr++){const Wr=rr.timestampProcessingQueue[mr];Wr.decodeTimestamp=or[mr];const xr=ix(Wr.timestamp-Wr.decodeTimestamp,rr.timescale),Vr=ix(Wr.duration,rr.timescale);if(null!==rr.lastTimescaleUnits){er(rr.lastSample);const or=ix(Wr.decodeTimestamp,rr.timescale,!1),mr=Math.round(or-rr.lastTimescaleUnits);if(er(mr>=0),rr.lastTimescaleUnits+=mr,rr.lastSample.timescaleUnitsToNextSample=mr,!this.isFragmented){let Wr=Hr(rr.timeToSampleTable);if(er(Wr),1===Wr.sampleCount){Wr.sampleDelta=mr;const or=rr.timeToSampleTable[rr.timeToSampleTable.length-2];or&&or.sampleDelta===mr&&(or.sampleCount++,rr.timeToSampleTable.pop(),Wr=or)}else Wr.sampleDelta!==mr&&(Wr.sampleCount--,rr.timeToSampleTable.push(Wr={sampleCount:1,sampleDelta:mr}));Wr.sampleDelta===Vr?Wr.sampleCount++:rr.timeToSampleTable.push({sampleCount:1,sampleDelta:Vr});const or=Hr(rr.compositionTimeOffsetTable);er(or),or.sampleCompositionTimeOffset===xr?or.sampleCount++:rr.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:xr})}}else rr.lastTimescaleUnits=ix(Wr.decodeTimestamp,rr.timescale,!1),this.isFragmented||(rr.timeToSampleTable.push({sampleCount:1,sampleDelta:Vr}),rr.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:xr}));rr.lastSample=Wr}if(rr.timestampProcessingQueue.length=0,er(rr.lastSample),er(null!==rr.lastTimescaleUnits),void 0!==Wr&&0===rr.lastSample.timescaleUnitsToNextSample){er("key"===Wr.type);const or=ix(Wr.timestamp,rr.timescale,!1),mr=Math.round(or-rr.lastTimescaleUnits);rr.lastSample.timescaleUnitsToNextSample=mr}}async registerSample(rr,Wr){"key"===Wr.type&&this.processTimestamps(rr,Wr),rr.timestampProcessingQueue.push(Wr),this.isFragmented?(rr.sampleQueue.push(Wr),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(rr,Wr):await this.addSampleToTrack(rr,Wr)}async addSampleToTrack(rr,Wr){if(!this.isFragmented&&(rr.samples.push(Wr),"reserve"===this.fastStart)){const Wr=rr.track.metadata.maximumPacketCount;if(er(void 0!==Wr),rr.samples.length>Wr)throw new Error(`Track #${rr.track.id} has already reached the maximum packet count (${Wr}). Either add less packets or increase the maximum packet count.`)}let or=!1;if(rr.currentChunk){rr.currentChunk.startTimestamp=Math.min(rr.currentChunk.startTimestamp,Wr.timestamp);const mr=Wr.timestamp-rr.currentChunk.startTimestamp;if(this.isFragmented){const xr=this.trackDatas.every((or=>{if(rr===or)return"key"===Wr.type;const mr=or.sampleQueue[0];return mr?"key"===mr.type:or.closed}));mr>=this.minimumFragmentDuration&&xr&&Wr.timestamp>this.maxWrittenTimestamp&&(or=!0,await this.finalizeFragment())}else or=mr>=.5}else or=!0;or&&(rr.currentChunk&&await this.finalizeCurrentChunk(rr),rr.currentChunk={startTimestamp:Wr.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),er(rr.currentChunk),rr.currentChunk.samples.push(Wr),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,Wr.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,Wr.timestamp+Wr.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,Wr.timestamp))}async finalizeCurrentChunk(rr){if(er(!this.isFragmented),er(this.writer),!rr.currentChunk)return;rr.finalizedChunks.push(rr.currentChunk),this.finalizedChunks.push(rr.currentChunk);let Wr=rr.currentChunk.samples.length;if("audio"===rr.type&&rr.info.requiresPcmTransformation&&(Wr=rr.currentChunk.samples.reduce(((Wr,or)=>Wr+ix(or.duration,rr.timescale)),0)),0!==rr.compactlyCodedChunkTable.length&&Hr(rr.compactlyCodedChunkTable).samplesPerChunk===Wr||rr.compactlyCodedChunkTable.push({firstChunk:rr.finalizedChunks.length,samplesPerChunk:Wr}),"in-memory"!==this.fastStart){rr.currentChunk.offset=this.writer.getPos();for(const Wr of rr.currentChunk.samples)er(Wr.data),this.writer.write(Wr.data),Wr.data=null;await this.writer.flush()}else rr.currentChunk.offset=0}async interleaveSamples(){let rr=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(er(this.isFragmented),rr||this.allTracksAreKnown())rr:for(;;){let Wr=null,or=1/0;for(const xr of this.trackDatas){if(!rr&&0===xr.sampleQueue.length&&!xr.closed)break rr;xr.sampleQueue.length>0&&xr.sampleQueue[0].timestamp<or&&(Wr=xr,or=xr.sampleQueue[0].timestamp)}if(!Wr)break;const mr=Wr.sampleQueue.shift();await this.addSampleToTrack(Wr,mr)}}async finalizeFragment(){let rr=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(er(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const rr=this.initBoxWriter??this.boxWriter;er(rr),this.formatOptions.onMoov&&rr.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const Wr=pm(this);if(rr.writeBox(Wr),this.formatOptions.onMoov){const{data:Wr,start:or}=rr.writer.stopTrackingWrites();this.formatOptions.onMoov(Wr,or)}if(this.isCmaf){er(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new io(this.writer);const rr=this.boxWriter.measureBox(Um()),Wr=this.boxWriter.measureBox(zm(this,0));this.segmentHeaderSize=rr+Wr,this.writer.seek(this.segmentHeaderSize)}}er(this.writer),er(this.boxWriter);const Wr=this.trackDatas.filter((rr=>rr.currentChunk));if(0===Wr.length)return void(rr&&await this.writer.flush());const or=this.nextFragmentNumber++,mr=nx(or,Wr),xr=this.writer.getPos(),Vr=xr+this.boxWriter.measureBox(mr);let Zr=Vr+8,dr=1/0;for(let Sr=0;Sr<Wr.length;Sr++){const rr=Wr[Sr];er(rr.currentChunk),er(null!==rr.startTimestampOffset),rr.currentChunk.offset=Zr,rr.currentChunk.moofOffset=xr,rr.currentChunk.trafIndex=Sr,rr.currentChunk.startTimestamp-=rr.startTimestampOffset;for(const Wr of rr.currentChunk.samples)Zr+=Wr.size,Wr.timestamp-=rr.startTimestampOffset,Wr.decodeTimestamp-=rr.startTimestampOffset;dr=Math.min(dr,rr.currentChunk.startTimestamp)}const Rr=Zr-Vr,gr=Rr>=2**32;if(gr)for(const Sr of Wr)Sr.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Xr=nx(or,Wr);if(this.boxWriter.writeBox(Xr),this.formatOptions.onMoof){const{data:rr,start:Wr}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(rr,Wr,dr)}er(this.writer.getPos()===Vr),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const nr=Dm(gr);nr.size=Rr,this.boxWriter.writeBox(nr),this.writer.seek(Vr+(gr?16:8));for(const Sr of Wr)for(const rr of Sr.currentChunk.samples)this.writer.write(rr.data),rr.data=null;if(this.formatOptions.onMdat){const{data:rr,start:Wr}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(rr,Wr)}for(const Sr of Wr)Sr.finalizedChunks.push(Sr.currentChunk),this.finalizedChunks.push(Sr.currentChunk),Sr.currentChunk=null;rr&&await this.writer.flush()}async registerSampleFastStartReserve(rr,Wr){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(rr,Wr)):rr.sampleQueue.push(Wr)}async createFastStartReserveMdat(){er(this.writer),er(this.boxWriter),this.ensureOneEnabledTrack();const rr=pm(this),Wr=this.boxWriter.measureBox(rr)+this.computeSampleTableSizeUpperBound()+4096;er(null!==this.ftypSize),this.writer.seek(this.ftypSize+Wr),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Dm(!0),this.boxWriter.writeBox(this.mdat);for(const or of this.trackDatas){for(const rr of or.sampleQueue)await this.addSampleToTrack(or,rr);or.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){er("reserve"===this.fastStart);let rr=0;for(const Wr of this.trackDatas){const or=Wr.track.metadata.maximumPacketCount;er(void 0!==or),rr+=8*Math.ceil(2/3*or),rr+=4*or,rr+=8*Math.ceil(2/3*or),rr+=12*Math.ceil(2/3*or),rr+=4*or,rr+=8*or}return rr}async onTrackClose(rr){const Wr=await this.mutex.acquire(),or=this.trackDatas.find((Wr=>Wr.track===rr));or&&(or.closed=!0,"subtitle"===or.type&&"webvtt"===rr.source._codec&&await this.processWebVTTCues(or,1/0),this.processTimestamps(or)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),Wr()}ensureOneEnabledTrack(){for(const rr of["video","audio","subtitle"]){const Wr=this.trackDatas.filter((Wr=>Wr.type===rr));if(0===Wr.length)continue;if(!Wr.some((rr=>!1!==rr.track.metadata.disposition?.default))){const rr=Wr[0];rr.track.metadata.disposition={...rr.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){er(this.isFragmented);const rr=await this.mutex.acquire();try{for(const rr of this.trackDatas)"subtitle"===rr.type&&"webvtt"===rr.track.source._codec&&await this.processWebVTTCues(rr,1/0),this.processTimestamps(rr);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{rr()}}async finalize(){const rr=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const or of this.trackDatas)or.closed=!0,"subtitle"===or.type&&"webvtt"===or.track.source._codec&&await this.processWebVTTCues(or,1/0),this.processTimestamps(or);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const or of this.trackDatas){await this.finalizeCurrentChunk(or);const rr=Px(or);if(rr>0){let Wr=0;for(const rr of or.samples)Wr+=rr.size;or.avgBitrate=Math.round(8*Wr/rr)}else or.avgBitrate=0;let Wr=0,mr=0,xr=0;for(let Vr=0;Vr<or.samples.length;Vr++){const rr=or.samples[Vr];for(mr+=rr.size;rr.decodeTimestamp-or.samples[Wr].decodeTimestamp>=1;)mr-=or.samples[Wr].size,Wr++;xr=Math.max(xr,mr)}if(or.maxBitrate=8*xr,null!==or.startTimestampOffset)for(let Vr=0;Vr<or.samples.length;Vr++){const rr=or.samples[Vr];rr.timestamp-=or.startTimestampOffset,rr.decodeTimestamp-=or.startTimestampOffset}}if(er(this.writer),er(this.boxWriter),"in-memory"===this.fastStart){let rr;this.mdat=Dm(!1);for(let or=0;or<2;or++){const Wr=pm(this),or=this.boxWriter.measureBox(Wr);rr=this.boxWriter.measureBox(this.mdat);let mr=this.writer.getPos()+or+rr;for(const xr of this.finalizedChunks){xr.offset=mr;for(const{data:Wr}of xr.samples)er(Wr),mr+=Wr.byteLength,rr+=Wr.byteLength}if(mr<2**32)break;rr>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const Wr=pm(this);if(this.boxWriter.writeBox(Wr),this.formatOptions.onMoov){const{data:rr,start:Wr}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(rr,Wr)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=rr,this.boxWriter.writeBox(this.mdat);for(const or of this.finalizedChunks)for(const rr of or.samples)er(rr.data),this.writer.write(rr.data),rr.data=null;if(this.formatOptions.onMdat){const{data:rr,start:Wr}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(rr,Wr)}}else if(this.isFragmented)if(this.isCmaf){const rr=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Um()),this.boxWriter.writeBox(zm(this,rr))}else{const rr=this.writer.getPos(),or=(Wr=this.trackDatas,Bm("mfra",void 0,[...Wr.map(Dx),px()]));this.boxWriter.writeBox(or);const mr=this.writer.getPos()-rr;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(mr)}else{er(this.mdat);const rr=this.boxWriter.offsets.get(this.mdat);er(void 0!==rr);const Wr=this.writer.getPos()-rr;if(this.mdat.size=Wr,this.mdat.largeSize=Wr>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:rr,start:Wr}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(rr,Wr)}const or=pm(this);if("reserve"===this.fastStart){er(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(or);const rr=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:rr})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(or);if(this.formatOptions.onMoov){const{data:rr,start:Wr}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(rr,Wr)}}var Wr;rr()}}var rV;!function(rr){rr[rr.EBML=440786851]="EBML",rr[rr.EBMLVersion=17030]="EBMLVersion",rr[rr.EBMLReadVersion=17143]="EBMLReadVersion",rr[rr.EBMLMaxIDLength=17138]="EBMLMaxIDLength",rr[rr.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",rr[rr.DocType=17026]="DocType",rr[rr.DocTypeVersion=17031]="DocTypeVersion",rr[rr.DocTypeReadVersion=17029]="DocTypeReadVersion",rr[rr.Void=236]="Void",rr[rr.Segment=408125543]="Segment",rr[rr.SeekHead=290298740]="SeekHead",rr[rr.Seek=19899]="Seek",rr[rr.SeekID=21419]="SeekID",rr[rr.SeekPosition=21420]="SeekPosition",rr[rr.Duration=17545]="Duration",rr[rr.Info=357149030]="Info",rr[rr.TimestampScale=2807729]="TimestampScale",rr[rr.MuxingApp=19840]="MuxingApp",rr[rr.WritingApp=22337]="WritingApp",rr[rr.Tracks=374648427]="Tracks",rr[rr.TrackEntry=174]="TrackEntry",rr[rr.TrackNumber=215]="TrackNumber",rr[rr.TrackUID=29637]="TrackUID",rr[rr.TrackType=131]="TrackType",rr[rr.FlagEnabled=185]="FlagEnabled",rr[rr.FlagDefault=136]="FlagDefault",rr[rr.FlagForced=21930]="FlagForced",rr[rr.FlagOriginal=21934]="FlagOriginal",rr[rr.FlagHearingImpaired=21931]="FlagHearingImpaired",rr[rr.FlagVisualImpaired=21932]="FlagVisualImpaired",rr[rr.FlagCommentary=21935]="FlagCommentary",rr[rr.FlagLacing=156]="FlagLacing",rr[rr.Name=21358]="Name",rr[rr.Language=2274716]="Language",rr[rr.LanguageBCP47=2274717]="LanguageBCP47",rr[rr.CodecID=134]="CodecID",rr[rr.CodecPrivate=25506]="CodecPrivate",rr[rr.CodecDelay=22186]="CodecDelay",rr[rr.SeekPreRoll=22203]="SeekPreRoll",rr[rr.DefaultDuration=2352003]="DefaultDuration",rr[rr.Video=224]="Video",rr[rr.PixelWidth=176]="PixelWidth",rr[rr.PixelHeight=186]="PixelHeight",rr[rr.DisplayWidth=21680]="DisplayWidth",rr[rr.DisplayHeight=21690]="DisplayHeight",rr[rr.DisplayUnit=21682]="DisplayUnit",rr[rr.AlphaMode=21440]="AlphaMode",rr[rr.Audio=225]="Audio",rr[rr.SamplingFrequency=181]="SamplingFrequency",rr[rr.Channels=159]="Channels",rr[rr.BitDepth=25188]="BitDepth",rr[rr.SimpleBlock=163]="SimpleBlock",rr[rr.BlockGroup=160]="BlockGroup",rr[rr.Block=161]="Block",rr[rr.BlockAdditions=30113]="BlockAdditions",rr[rr.BlockMore=166]="BlockMore",rr[rr.BlockAdditional=165]="BlockAdditional",rr[rr.BlockAddID=238]="BlockAddID",rr[rr.BlockDuration=155]="BlockDuration",rr[rr.ReferenceBlock=251]="ReferenceBlock",rr[rr.Cluster=524531317]="Cluster",rr[rr.Timestamp=231]="Timestamp",rr[rr.Cues=475249515]="Cues",rr[rr.CuePoint=187]="CuePoint",rr[rr.CueTime=179]="CueTime",rr[rr.CueTrackPositions=183]="CueTrackPositions",rr[rr.CueTrack=247]="CueTrack",rr[rr.CueClusterPosition=241]="CueClusterPosition",rr[rr.Colour=21936]="Colour",rr[rr.MatrixCoefficients=21937]="MatrixCoefficients",rr[rr.TransferCharacteristics=21946]="TransferCharacteristics",rr[rr.Primaries=21947]="Primaries",rr[rr.Range=21945]="Range",rr[rr.Projection=30320]="Projection",rr[rr.ProjectionType=30321]="ProjectionType",rr[rr.ProjectionPoseYaw=30323]="ProjectionPoseYaw",rr[rr.ProjectionPosePitch=30324]="ProjectionPosePitch",rr[rr.ProjectionPoseRoll=30325]="ProjectionPoseRoll",rr[rr.Attachments=423732329]="Attachments",rr[rr.AttachedFile=24999]="AttachedFile",rr[rr.FileDescription=18046]="FileDescription",rr[rr.FileName=18030]="FileName",rr[rr.FileMediaType=18016]="FileMediaType",rr[rr.FileData=18012]="FileData",rr[rr.FileUID=18094]="FileUID",rr[rr.Chapters=272869232]="Chapters",rr[rr.Tags=307544935]="Tags",rr[rr.Tag=29555]="Tag",rr[rr.Targets=25536]="Targets",rr[rr.TargetTypeValue=26826]="TargetTypeValue",rr[rr.TargetType=25546]="TargetType",rr[rr.TagTrackUID=25541]="TagTrackUID",rr[rr.TagEditionUID=25545]="TagEditionUID",rr[rr.TagChapterUID=25540]="TagChapterUID",rr[rr.TagAttachmentUID=25542]="TagAttachmentUID",rr[rr.SimpleTag=26568]="SimpleTag",rr[rr.TagName=17827]="TagName",rr[rr.TagLanguage=17530]="TagLanguage",rr[rr.TagString=17543]="TagString",rr[rr.TagBinary=17541]="TagBinary",rr[rr.ContentEncodings=28032]="ContentEncodings",rr[rr.ContentEncoding=25152]="ContentEncoding",rr[rr.ContentEncodingOrder=20529]="ContentEncodingOrder",rr[rr.ContentEncodingScope=20530]="ContentEncodingScope",rr[rr.ContentCompression=20532]="ContentCompression",rr[rr.ContentCompAlgo=16980]="ContentCompAlgo",rr[rr.ContentCompSettings=16981]="ContentCompSettings",rr[rr.ContentEncryption=20533]="ContentEncryption"}(rV||(rV={}));rV.EBML,rV.Segment,rV.SeekHead,rV.Info,rV.Cluster,rV.Tracks,rV.Cues,rV.Attachments,rV.Chapters,rV.Tags;const WV=new Uint32Array(256);for(let JV=0;JV<256;JV++){let rr=JV<<24;for(let Wr=0;Wr<8;Wr++)rr=2147483648&rr?rr<<1^79764919:rr<<1;WV[JV]=rr>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const oV=new Uint32Array(256);for(let JV=0;JV<256;JV++){let rr=JV<<24;for(let Wr=0;Wr<8;Wr++)rr=2147483648&rr?rr<<1^79764919:rr<<1;oV[JV]=rr>>>0&4294967295}const mV=rr=>{let Wr=4294967295;for(let or=0;or<rr.length;or++){const mr=rr[or];Wr=(Wr<<8^oV[Wr>>>24^mr])>>>0}return Wr},xV=new Uint8Array(16);{const rr=yr(xV);xV[0]=0,rr.setUint16(1,45069,!1),rr.setUint16(3,1,!1),xV[5]=193,xV[6]=0,xV[7]=0,rr.setUint16(8,1,!1),rr.setUint16(10,61440,!1),rr.setUint32(12,mV(xV.subarray(0,12)),!1)}const VV=new Uint8Array(0);class ZV{constructor(rr,Wr,or,mr){let xr=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Vr=arguments.length>5?arguments[5]:void 0,Zr=arguments.length>6?arguments[6]:void 0;if(this.data=rr,this.type=Wr,this.timestamp=or,this.duration=mr,this.sequenceNumber=xr,rr===VV&&void 0===Vr)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Vr&&(Vr=rr.byteLength),!(rr instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==Wr&&"delta"!==Wr)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(or))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(mr)||mr<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(xr))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Vr)||Vr<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Zr&&("object"!==typeof Zr||!Zr))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Zr?.alpha&&!(Zr.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Zr?.alphaByteLength&&(!Number.isInteger(Zr.alphaByteLength)||Zr.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Vr,this.sideData=Zr??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===VV}get microsecondTimestamp(){return Math.trunc(nW*this.timestamp)}get microsecondDuration(){return Math.trunc(nW*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let rr=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:rr,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(rr,Wr){if(!(rr instanceof EncodedVideoChunk||rr instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const or=new Uint8Array(rr.byteLength);return rr.copyTo(or),new ZV(or,rr.type,rr.timestamp/1e6,(rr.duration??0)/1e6,void 0,void 0,Wr)}clone(rr){if(void 0!==rr&&("object"!==typeof rr||null===rr))throw new TypeError("options, when provided, must be an object.");if(void 0!==rr?.data&&!(rr.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==rr?.type&&"key"!==rr.type&&"delta"!==rr.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==rr?.timestamp&&!Number.isFinite(rr.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==rr?.duration&&!Number.isFinite(rr.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==rr?.sequenceNumber&&!Number.isFinite(rr.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==rr?.sideData&&("object"!==typeof rr.sideData||null===rr.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new ZV(rr?.data??this.data,rr?.type??this.type,rr?.timestamp??this.timestamp,rr?.duration??this.duration,rr?.sequenceNumber??this.sequenceNumber,this.byteLength,rr?.sideData??this.sideData)}}var dV;!function(rr){rr[rr.PCM=1]="PCM",rr[rr.IEEE_FLOAT=3]="IEEE_FLOAT",rr[rr.ALAW=6]="ALAW",rr[rr.MULAW=7]="MULAW",rr[rr.EXTENSIBLE=65534]="EXTENSIBLE"}(dV||(dV={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let RV=-1/0,gV=-1/0,XV=null;"undefined"!==typeof FinalizationRegistry&&(XV=new FinalizationRegistry((rr=>{const Wr=performance.now();"video"===rr.type?(Wr-RV>=1e3&&(OW._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),RV=Wr),"undefined"!==typeof VideoFrame&&rr.data instanceof VideoFrame&&rr.data.close()):(Wr-gV>=1e3&&(OW._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),gV=Wr),"undefined"!==typeof AudioData&&rr.data instanceof AudioData&&rr.data.close())})));const nV=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(nV);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class SV{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(rr){}close(){if(this._closingPromise)return;const rr=this._connectedTrack;if(!rr)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===rr.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==rr.output.state&&"finalized"!==rr.output.state&&rr.output._muxer.onTrackClose(rr)})()}async _flushOrWaitForOngoingClose(rr){return this._closingPromise??=(async()=>{await this._flushAndClose(rr),this._closed=!0})()}}class EV extends SV{constructor(rr){if(super(),!Do.includes(rr))throw new TypeError(`Invalid video codec \'${rr}\'. Must be one of: ${Do.join(", ")}.`);this._codec=rr}}const BV=(rr,Wr)=>{if(rr.metadata.hasOnlyKeyPackets&&"key"!==Wr.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class NV extends EV{constructor(rr){super(rr)}add(rr,Wr){if(!(rr instanceof ZV))throw new TypeError("packet must be an EncodedPacket.");if(rr.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==Wr&&(!Wr||"object"!==typeof Wr))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),BV(this._connectedTrack,rr),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,rr,Wr)}}class UV extends SV{constructor(rr){if(super(),!Lo.includes(rr))throw new TypeError(`Invalid audio codec \'${rr}\'. Must be one of: ${Lo.join(", ")}.`);this._codec=rr}}class zV extends SV{constructor(rr){if(super(),!Qo.includes(rr))throw new TypeError(`Invalid subtitle codec \'${rr}\'. Must be one of: ${Qo.join(", ")}.`);this._codec=rr}}class DV{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((rr=>Do.includes(rr)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((rr=>Lo.includes(rr)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((rr=>Qo.includes(rr)))}_codecUnsupportedHint(rr){return""}_isFragmentedIsobmff(){return!1}}class pV extends DV{constructor(){let rr=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!rr||"object"!==typeof rr)throw new TypeError("options must be an object.");if(void 0!==rr.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(rr.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==rr.minimumFragmentDuration&&(!NW(rr.minimumFragmentDuration)||rr.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==rr.onFtyp&&"function"!==typeof rr.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==rr.onMoov&&"function"!==typeof rr.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==rr.onMdat&&"function"!==typeof rr.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==rr.onMoof&&"function"!==typeof rr.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==rr.metadataFormat&&!["mdir","mdta","udta","auto"].includes(rr.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=rr}getSupportedTrackCounts(){const rr=2**32-1;return{video:{min:0,max:rr},audio:{min:0,max:rr},subtitle:{min:0,max:rr},total:{min:0,max:rr}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(rr){return new jx(rr,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class KV extends pV{constructor(rr){super(rr)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Do,...Ko,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Qo]}_codecUnsupportedHint(rr){return(new lV).getSupportedCodecs().includes(rr)?" Switching to MOV will grant support for this codec.":""}}class LV extends pV{constructor(rr){super(rr)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Do,...Ko,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Qo]}}class lV extends pV{constructor(rr){super(rr)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Do,...Lo]}_codecUnsupportedHint(rr){return(new KV).getSupportedCodecs().includes(rr)?" Switching to MP4 will grant support for this codec.":""}}const QV=["video","audio","subtitle"];class FV{constructor(rr,Wr,or,mr,xr){this.id=rr,this.output=Wr,this.type=or,this.source=mr,this.metadata=xr}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(rr){if(!(rr instanceof FV))throw new TypeError("other must be an OutputTrack.");if(this===rr)return!1;const Wr=zW(this.metadata.group),or=zW(rr.metadata.group);for(const mr of Wr){if(this.type!==rr.type&&or.some((rr=>mr===rr)))return!0;if(or.some((rr=>mr._pairedGroups.has(rr))))return!0}return!1}}class aV extends FV{constructor(rr,Wr,or,mr){super(rr,Wr,"video",or,mr)}}class CV extends FV{constructor(rr,Wr,or,mr){super(rr,Wr,"audio",or,mr)}}class AV extends FV{constructor(rr,Wr,or,mr){super(rr,Wr,"subtitle",or,mr)}}class fV{constructor(){this._pairedGroups=new Set}pairWith(rr){if(!(rr instanceof fV))throw new TypeError("other must be an OutputTrackGroup.");if(this===rr)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(rr),rr._pairedGroups.add(this)}}const wV=rr=>{if(!rr||"object"!==typeof rr)throw new TypeError("metadata must be an object.");if(void 0!==rr.languageCode&&(Wr=rr.languageCode,!XW.test(Wr)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var Wr;if(void 0!==rr.name&&"string"!==typeof rr.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==rr.disposition&&(rr=>{if(!rr||"object"!==typeof rr)throw new TypeError("disposition must be an object.");if(void 0!==rr.default&&"boolean"!==typeof rr.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==rr.primary&&"boolean"!==typeof rr.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==rr.forced&&"boolean"!==typeof rr.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==rr.original&&"boolean"!==typeof rr.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==rr.commentary&&"boolean"!==typeof rr.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==rr.hearingImpaired&&"boolean"!==typeof rr.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==rr.visuallyImpaired&&"boolean"!==typeof rr.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(rr.disposition),void 0!==rr.maximumPacketCount&&(!Number.isInteger(rr.maximumPacketCount)||rr.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==rr.bitrate&&(!Number.isFinite(rr.bitrate)||rr.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==rr.averageBitrate&&(!Number.isFinite(rr.averageBitrate)||rr.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==rr.group&&!(rr.group instanceof fV)&&(!Array.isArray(rr.group)||rr.group.some((rr=>!(rr instanceof fV)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class OV extends DW{get target(){const rr="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(rr);const Wr=this._getRootTarget();if(EW(Wr))throw new TypeError(rr);return Wr}constructor(rr){if(super(),this.state="pending",this.defaultTrackGroup=new fV,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new xW,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!rr||"object"!==typeof rr)throw new TypeError("options must be an object.");if(!(rr.format instanceof DV))throw new TypeError("options.format must be an OutputFormat.");if(!(rr.target instanceof vx||rr.target instanceof Tx))throw new TypeError("options.target must be a Target or a PathedTarget.");if(rr.target instanceof vx&&this._rememberTarget(rr.target),void 0!==rr.initTarget&&!(rr.initTarget instanceof vx)&&"function"!==typeof rr.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==rr.onFinalize&&"function"!==typeof rr.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=rr.format,this.Pn=rr.target,this._onFinalize=rr.onFinalize??null,this._initTarget=rr.initTarget??null,this._initTarget instanceof vx&&this._rememberTarget(this._initTarget),this._muxer=rr.format._createMuxer(this)}_getTargetValidated(rr){er(this.Pn instanceof Tx);const Wr=this.Pn.getTarget(rr),or=rr=>{if(!(rr instanceof vx))throw new TypeError("getTarget must return a Target.");return rr};return EW(Wr)?Wr.then(or):or(Wr)}async _getTarget(rr){er(this.Pn instanceof Tx);const Wr=await this._getTargetValidated(rr);return this._emit("target",{target:Wr,request:rr,isRoot:rr.isRoot}),"canceled"===this.state?await Wr._close():this._rememberTarget(Wr),Wr}_rememberTarget(rr){this._unfinalizedTargets.add(rr),rr.on("finalized",(()=>this._unfinalizedTargets.delete(rr)),{once:!0})}async _getInitTarget(){if(er(null!==this._initTarget),this._initTarget instanceof vx)return this._initTarget;const rr=await this._initTarget();return"canceled"===this.state?await rr._close():this._rememberTarget(rr),rr}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Pn instanceof vx)return this._emit("target",{target:this.Pn,request:null,isRoot:!0}),this._rootTarget=this.Pn,this.Pn;const rr={path:this.Pn.rootPath,isRoot:!0,mimeType:this.format.mimeType},Wr=this._getTargetValidated(rr),or=Wr=>("canceled"===this.state?Wr._close():this._rememberTarget(Wr),this._emit("target",{target:Wr,request:rr,isRoot:!0}),this._rootTarget=Wr,Wr);return EW(Wr)?this._rootTargetPromise=Wr.then(or):or(Wr)}_getRootWriter(rr){return this._rootWriterPromise??=(async()=>{const Wr=await this._getRootTarget(),or=new Ix(Wr,"boolean"===typeof rr?rr:rr(Wr));return or.start(),or})()}addVideoTrack(rr){let Wr=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(rr instanceof EV))throw new TypeError("source must be a VideoSource.");if(wV(Wr),void 0!==Wr.rotation&&![0,90,180,270].includes(Wr.rotation))throw new TypeError(`Invalid video rotation: ${Wr.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==Wr.flip&&"boolean"!==typeof Wr.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==Wr.transformationMatrix&&(!Array.isArray(Wr.transformationMatrix)||9!==Wr.transformationMatrix.length||!Wr.transformationMatrix.every((rr=>Number.isFinite(rr)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==Wr.frameRate&&(!Number.isFinite(Wr.frameRate)||Wr.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${Wr.frameRate}. Must be a positive number.`);if(void 0!==Wr.hasOnlyKeyPackets&&"boolean"!==typeof Wr.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==Wr.canBeTransparent&&"boolean"!==typeof Wr.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==Wr.decoderConfig&&to({decoderConfig:Wr.decoderConfig},rr._codec),void 0!==Wr.primingPacket){if(!(Wr.primingPacket instanceof ZV))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Wr.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const or={...Wr};return or.group??=this.defaultTrackGroup,this._addTrack(new aV(this.tracks.length+1,this,rr,or))}addAudioTrack(rr){let Wr=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(rr instanceof UV))throw new TypeError("source must be an AudioSource.");if(wV(Wr),void 0!==Wr.decoderConfig&&Io({decoderConfig:Wr.decoderConfig},rr._codec),void 0!==Wr.primingPacket){if(!(Wr.primingPacket instanceof ZV))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Wr.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const or={...Wr};return or.group??=this.defaultTrackGroup,this._addTrack(new CV(this.tracks.length+1,this,rr,or))}addSubtitleTrack(rr){let Wr=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(rr instanceof zV))throw new TypeError("source must be a SubtitleSource.");wV(Wr);const or={...Wr};return or.group??=this.defaultTrackGroup,this._addTrack(new AV(this.tracks.length+1,this,rr,or))}setMetadataTags(rr){if((rr=>{if(!rr||"object"!==typeof rr)throw new TypeError("tags must be an object.");if(void 0!==rr.title&&"string"!==typeof rr.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==rr.description&&"string"!==typeof rr.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==rr.artist&&"string"!==typeof rr.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==rr.album&&"string"!==typeof rr.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==rr.albumArtist&&"string"!==typeof rr.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==rr.trackNumber&&(!Number.isInteger(rr.trackNumber)||rr.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==rr.tracksTotal&&(!Number.isInteger(rr.tracksTotal)||rr.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==rr.discNumber&&(!Number.isInteger(rr.discNumber)||rr.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==rr.discsTotal&&(!Number.isInteger(rr.discsTotal)||rr.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==rr.genre&&"string"!==typeof rr.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==rr.date&&(!(rr.date instanceof Date)||Number.isNaN(rr.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==rr.beatsPerMinute&&(!Number.isInteger(rr.beatsPerMinute)||rr.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==rr.lyrics&&"string"!==typeof rr.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==rr.images){if(!Array.isArray(rr.images))throw new TypeError("tags.images, when provided, must be an array.");for(const Wr of rr.images){if(!Wr||"object"!==typeof Wr)throw new TypeError("Each image in tags.images must be an object.");if(!(Wr.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof Wr.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(Wr.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==rr.comment&&"string"!==typeof rr.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==rr.raw){if(!rr.raw||"object"!==typeof rr.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const Wr of Object.values(rr.raw))if(null!==Wr&&"string"!==typeof Wr&&(!Array.isArray(Wr)||!Wr.every((rr=>"string"===typeof rr)))&&!(Wr instanceof Uint8Array)&&!(Wr instanceof KW)&&!(Wr instanceof LW)&&!pW(Wr))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(rr),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=rr}_addTrack(rr){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(rr.source._connectedTrack)throw new Error("Source is already used for a track.");const Wr=this.format.getSupportedTrackCounts(),or=this.tracks.reduce(((Wr,or)=>Wr+(or.type===rr.type?1:0)),0),mr=Wr[rr.type].max;if(or===mr)throw new Error(0===mr?`${this.format._name} does not support ${rr.type} tracks.`:`${this.format._name} does not support more than ${mr} ${rr.type} track`+(1===mr?"":"s")+".");const xr=Wr.total.max;if(this.tracks.length===xr)throw new Error(`${this.format._name} does not support more than ${xr} tracks`+(1===xr?"":"s")+" in total.");if(rr.isVideoTrack()){const Wr=this.format.getSupportedVideoCodecs();if(0===Wr.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(rr.source._codec));if(!Wr.includes(rr.source._codec))throw new Error(`Codec \'${rr.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${Wr.map((rr=>`\'${rr}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(rr.source._codec))}else if(rr.isAudioTrack()){const Wr=this.format.getSupportedAudioCodecs();if(0===Wr.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(rr.source._codec));if(!Wr.includes(rr.source._codec))throw new Error(`Codec \'${rr.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Wr.map((rr=>`\'${rr}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(rr.source._codec))}else if(rr.isSubtitleTrack()){const Wr=this.format.getSupportedSubtitleCodecs();if(0===Wr.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(rr.source._codec));if(!Wr.includes(rr.source._codec))throw new Error(`Codec \'${rr.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Wr.map((rr=>`\'${rr}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(rr.source._codec))}return this.tracks.push(rr),rr.source._connectedTrack=rr,rr}hasEnoughTracks(){const rr=this.format.getSupportedTrackCounts();for(const or of QV){if(this.tracks.reduce(((rr,Wr)=>rr+(Wr.type===or?1:0)),0)<rr[or].min)return!1}const Wr=rr.total.min;return!(this.tracks.length<Wr)}async start(){const rr=this.format.getSupportedTrackCounts();for(const or of QV){const Wr=this.tracks.reduce(((rr,Wr)=>rr+(Wr.type===or?1:0)),0),mr=rr[or].min;if(Wr<mr)throw new Error(mr===rr[or].max?`${this.format._name} requires exactly ${mr} ${or} track${1===mr?"":"s"}.`:`${this.format._name} requires at least ${mr} ${or} track${1===mr?"":"s"}.`)}const Wr=rr.total.min;if(this.tracks.length<Wr)throw new Error(Wr===rr.total.max?`${this.format._name} requires exactly ${Wr} track`+(1===Wr?"":"s")+".":`${this.format._name} requires at least ${Wr} track`+(1===Wr?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(OW._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const rr=this._mutex.acquire();try{await this._muxer.start();const rr=this.tracks.map((rr=>rr.source._start()));await Promise.all(rr)}finally{(await rr)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const rr=await this._mutex.acquire();try{const rr=this.tracks.map((rr=>rr.source._flushOrWaitForOngoingClose(!0)));await Promise.all(rr),await Promise.all([...this._unfinalizedTargets].map((rr=>rr._close()))),this._unfinalizedTargets.clear()}finally{rr()}})():void("finalized"===this.state&&OW._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(OW._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const rr=await this._mutex.acquire();try{const rr=this.tracks.map((rr=>rr.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(rr),await this._muxer.finalize(),this._rootWriterPromise){const rr=await this._rootWriterPromise;rr.finalized||(await rr.flush(),await rr.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(Wr){throw this.state="canceled",Wr}finally{await Promise.all([...this._unfinalizedTargets].map((rr=>rr._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),rr()}})()}}class kV{constructor(rr,Wr,or,mr,xr){this.frameDurationS=or,this.onFragment=xr,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=Wr,this.lastTimestampUs=Wr;const Vr=rr=>{this.boxes.push(rr)};this.output=new OV({format:new KV({fastStart:"fragmented",minimumFragmentDuration:mr,onFtyp:Vr,onMoov:Vr,onMoof:Vr,onMdat:rr=>{Vr(rr),this.fragmentDone()}}),target:new Hx}),this.source=new NV(rr),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(rr,Wr){const or=new Uint8Array(rr.byteLength);rr.copyTo(or),this.addData(or,rr.type,rr.timestamp,Wr)}addData(rr,Wr,or,mr){const xr=new ZV(rr,Wr,(or-this.firstTimestampUs)/1e6,this.frameDurationS),Vr=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,or),this.pending=this.pending.then((()=>(this.addingTimestampUs=or,this.source.add(xr,Vr?{decoderConfig:mr}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var rr;const Wr=hV(this.boxes);this.boxes=[],this.onFragment({bytes:Wr,endUs:null!==(rr=this.addingTimestampUs)&&void 0!==rr?rr:this.lastTimestampUs+1e6*this.frameDurationS})}}function hV(rr){const Wr=new Uint8Array(rr.reduce(((rr,Wr)=>rr+Wr.byteLength),0));let or=0;for(const mr of rr)Wr.set(mr,or),or+=mr.byteLength;return Wr}class cV{constructor(rr,Wr,or,mr){this.plan=rr,this.emit=or,this.onSlotsLow=mr,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=Wr}get partCount(){return this.nextIndex}addFragment(rr){let{bytes:Wr,endUs:or}=rr;this.pendingBytes>0&&this.pendingBytes+Wr.byteLength>this.plan.maxBytes&&this.emitPending();let mr=0;for(;Wr.byteLength-mr>this.plan.maxBytes-this.pendingBytes;){const rr=this.plan.maxBytes-this.pendingBytes;this.hold(Wr.subarray(mr,mr+rr)),mr+=rr,this.emitPending()}this.hold(Wr.subarray(mr)),this.completeUntilUs=or,or-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(rr){this.pending.push(rr),this.pendingBytes+=rr.byteLength}emitPending(){var rr;const Wr=hV(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(rr=this.completeUntilUs)&&void 0!==rr?rr:this.partStartUs,this.emit({index:this.nextIndex++,bytes:Wr,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class bV{constructor(rr,Wr,or,mr){let xr=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Zr=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=rr,this.partPlan=Wr,this.post=or,this.onSegmentEncoded=mr,this.journal=xr,this.onMuxFailed=Zr,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new Vr,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(rr){this.clock.noteArrival(rr)}recordingMs(rr){return this.clock.recordingMs(rr)}requestCut(){this.cutRequested=!0}needsKeyFrame(rr){const Wr=null===this.segment?0:(rr-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||Wr>=this.segmentDurationMs))&&(this.pendingCutUs=rr);const or=this.keyFrameMissed||this.pendingCutUs===rr;return this.cutRequested=!1,this.keyFrameMissed=!1,or}onChunk(rr,Wr,or){if(null!==Wr&&void 0!==Wr&&Wr.decoderConfig&&(this.decoderConfig=Wr.decoderConfig),null!==this.pendingCutUs&&rr.timestamp>=this.pendingCutUs){if("key"!==rr.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(rr.timestamp,or),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const mr=this.segment;if(null===mr.journalHeader)return mr.mp4.add(rr,this.decoderConfig),rr.byteLength;const xr=new Uint8Array(rr.byteLength);return rr.copyTo(xr),mr.mp4.addData(xr,rr.type,rr.timestamp,this.decoderConfig),mr.chunkTimestampsUs.push(rr.timestamp),mr.unjournaled.push({recordingId:mr.journalHeader.recordingId,segmentId:mr.journalId,index:mr.chunkCount++,timestampUs:rr.timestamp,key:"key"===rr.type,data:xr}),performance.now()-mr.lastJournalMs>=250&&this.journalChunks(mr),rr.byteLength}openSegment(rr,Wr){const or=this.nextJournalId++,mr=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:or,containerCodec:Wr.containerCodec,codec:Wr.codec,width:Wr.width,height:Wr.height,fps:Wr.fps,decoderConfig:this.decoderConfig,firstTimestampUs:rr,epochOffsetMs:this.clock.epochOffsetMs}:null,xr=[],Vr=new cV(this.partPlan,rr,(Vr=>{this.postPart(or,Wr,rr,Vr,null===mr?null:xr)}),(()=>{var rr;(null===(rr=this.segment)||void 0===rr?void 0:rr.journalId)===or&&this.requestCut()})),Zr=this.partPlan.keyframeIntervalMs/1e3*.9,dr=new kV(Wr.containerCodec,rr,1/Wr.fps,Zr,(rr=>{Vr.addFragment(rr)}));return this.post({type:"videoSegmentOpened",journalId:or}),{mp4:dr,parts:Vr,format:Wr,journalId:or,journalHeader:mr,unjournaled:[],chunkTimestampsUs:xr,chunkCount:0,lastJournalMs:performance.now()}}postPart(rr,Wr,or,mr,xr){const{width:Vr,height:Zr,codec:dr,fps:Rr}=Wr,{startMs:gr}=function(rr,Wr,or,mr){const xr=rr/1e3+or;return{startMs:xr,endMs:xr+Wr/1e3+1e3/mr}}(or,0,this.clock.epochOffsetMs,Rr),{completeUntilUs:Xr}=mr,nr=null===Xr?gr:this.recordingMs(Xr),Sr=mr.bytes.buffer,Er=null===xr||null===Xr?null:function(rr,Wr){let or=0,mr=rr.length;for(;or<mr;){const xr=or+mr>>1;rr[xr]<Wr?or=xr+1:mr=xr}return or}(xr,Xr);this.post({type:"videoPart",journalId:rr,index:mr.index,bytes:Sr,meta:{startMs:gr,endMs:nr,width:Vr,height:Zr,codec:dr},completeUntilUs:Xr,completeUntilIndex:Er},[Sr])}journalChunks(rr){const Wr=rr.journalHeader;null!==this.journal&&null!==Wr&&0!==rr.unjournaled.length&&(Wr.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...Wr},rr.unjournaled),rr.unjournaled=[],rr.lastJournalMs=performance.now())}closeSegment(rr){const Wr=this.segment;this.segment=null,this.pendingCutUs=null,null!==Wr&&(rr&&this.onSegmentEncoded(),this.journalChunks(Wr),this.finishing=this.finishing.then((async()=>{let rr=null;try{await Wr.mp4.finish()}catch(or){rr=or}Wr.parts.finish(),this.post({type:"videoSegmentClosed",journalId:Wr.journalId,parts:Wr.parts.partCount}),null!==rr&&(console.error("Failed to finish a session replay video segment.",rr),this.onMuxFailed(rr instanceof Error?rr.message:String(rr)))})).catch((rr=>{console.error("Failed to close a session replay video segment.",rr)})))}whenFinished(){return this.finishing}}function GV(rr,Wr){return null!==rr&&Wr>=rr}class tV{constructor(rr,Wr,or,mr,xr){let Vr=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=rr,this.cssSize=or,this.post=mr,this.encoderPreference=xr,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new tr,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new Cr(function(rr){const Wr=Fr.map((Wr=>ar(rr,Wr)));let or=Wr.length-1;for(;or>0&&Wr[or].maxFps===Wr[or-1].maxFps&&Wr[or].maxMacroblocks===Wr[or-1].maxMacroblocks;)or--;return or}(rr)),this.limiter=new kr(rr.maxFps),this.captureFps=rr.maxFps,this.segmenter=new bV(rr.segmentDurationMs,Wr,mr,(()=>{this.encoderFailures=0}),Vr,(rr=>{this.stopVideo(`Muxer failed: ${rr}`)})),this.still=new Er(mr),this.stats=this.emptyStats()}handleFrame(rr,Wr,or){const mr=performance.now();try{this.stats.deliveredFrames++;const xr=rr.timestamp/1e3;if(this.segmenter.noteFrameArrival(xr),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(xr))return void this.stats.droppedForFpsCap++;if(this.still.offer(rr,this.segmenter.recordingMs(rr.timestamp)),null===or)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(Wr),this.noteCaptureFps(or,mr),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(GV(this.rebuildDueMs,mr)||GV(this.fpsRebuildDueMs,mr)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=GV(this.rebuildDueMs,mr)?null:this.rebuildDueMs,this.fpsRebuildDueMs=GV(this.fpsRebuildDueMs,mr)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,rr)}finally{rr.close();const Wr=performance.now()-mr;this.stats.workerBusyMs+=Wr,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,Wr),this.maybePostStats(mr)}}resize(rr){0!==rr.width&&0!==rr.height&&(this.cssSize=rr,this.scheduleRebuildIfSizeChanged())}updateHealth(rr,Wr){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const or=this.quality.getLevelIndex(),mr=this.levelLimits().maxMacroblocks,xr=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:rr,pingMs:Wr});if(this.backpressureDropsSinceHealth=0,xr){const{maxFps:rr,maxMacroblocks:Wr}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:rr,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(rr),this.quality.getLevelIndex()<or?this.rebuildDueMs=performance.now()+2e3:(null===this.active||Wr!==mr||rr<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(rr){return this.hidden=rr,rr?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(rr){this.suspended=!0;const Wr=this.operations.then(rr).catch((rr=>{console.error("Session replay encoder operation failed.",rr)})).finally((()=>{this.operations===Wr&&(this.suspended=!1)}));return this.operations=Wr,Wr}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var rr;null===(rr=this.active)||void 0===rr||rr.encoder.close(),this.active=null}async drainAndCloseSegment(){const rr=this.active;null===rr||await async function(rr,Wr){let or;const mr=new Promise((rr=>{or=setTimeout((()=>{rr(!1)}),Wr)}));try{return await Promise.race([rr.then((()=>!0)),mr])}finally{clearTimeout(or)}}(rr.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(rr,"flush timed out")}encode(rr,Wr){const or=this.segmenter.needsKeyFrame(Wr.timestamp)||Wr.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;or&&(this.lastKeyframeUs=Wr.timestamp);const mr=this.scaleToEncoder(rr,Wr);try{rr.encoder.encode(mr,{keyFrame:or})}catch(xr){return void(xr instanceof DOMException&&("InvalidStateError"===xr.name||"EncodingError"===xr.name)?this.failEncoder(rr,xr.message):++this.refusedFrames>=30?this.failEncoder(rr,`refused 30 frames in a row: ${String(xr)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",xr))}finally{mr!==Wr&&mr.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(rr,Wr){let or=Wr;if(!this.scalerFailed)try{or=this.scaler.scale(Wr,rr.size)}catch(mr){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",mr)}return or.displayWidth===rr.size.width&&or.displayHeight===rr.size.height||(rr.sentMismatchedFrame=!0),or}onEncoderOutput(rr,Wr,or){const mr=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(rr,Wr,{containerCodec:or.candidate.containerCodec,codec:or.candidate.config.codec,width:or.size.width,height:or.size.height,fps:or.fps}),this.stats.workerBusyMs+=performance.now()-mr}noteBackingSize(rr){null!==this.backingSize&&Ar(this.backingSize,rr)||(this.backingSize=rr,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(rr,Wr){this.captureFps=rr,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=Wr+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(rr){return!Ar(rr.size,this.targetSize())||rr.maxMacroblocks!==this.levelLimits().maxMacroblocks||rr.fps!==this.encodeFps()}targetSize(){var rr;return function(rr,Wr,or){const mr=Wr.width*Wr.height<rr.width*rr.height?Wr:rr;let xr=fr(Math.max(mr.width,64)),Vr=fr(Math.max(mr.height,64));if(wr({width:xr,height:Vr})>or){const rr=xr,Wr=Vr;for(xr=fr(xr*Math.sqrt(16*or*16/(xr*Vr))),Vr=fr(xr*Wr/rr);wr({width:xr,height:Vr})>or;)xr-=2,Vr=fr(xr*Wr/rr)}return{width:xr,height:Vr}}(this.cssSize,null!==(rr=this.backingSize)&&void 0!==rr?rr:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||Ar(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const rr=performance.now(),Wr=this.encodeFps(),or=this.targetSize(),{maxMacroblocks:mr}=this.levelLimits(),xr=mr/this.config.maxMacroblocks,Vr=function(rr){const Wr={width:rr.width,height:rr.height,bitrate:rr.bitrate,framerate:rr.maxFps},or=[],mr=[rr.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],xr=rr.preferQualityLatency?Gr:br;for(const Vr of mr)for(const rr of hr)for(const mr of cr)for(const Zr of xr)or.push({config:{...Wr,codec:rr,hardwareAcceleration:Vr,bitrateMode:mr,latencyMode:Zr,avc:{format:"avc"}},containerCodec:"avc"});return or.push({config:{...Wr,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),or}({...or,bitrate:Math.round(Or(this.config,or,xr)*Wr/this.config.maxFps),maxFps:Wr,...this.encoderPreference});let Zr=null,dr=0;for(let nr=this.firstViableCandidate;nr<Vr.length&&null===Zr;nr++){const rr=await VideoEncoder.isConfigSupported(Vr[nr].config).catch((rr=>(console.warn("VideoEncoder.isConfigSupported threw.",Vr[nr].config,rr),null)));null!==rr&&void 0!==rr&&rr.supported&&(Zr=Vr[nr],dr=nr,this.firstViableCandidate=nr)}if(null===Zr)return void this.markUnavailable(`No supported encoder config at ${or.width}x${or.height}`);const Rr=new VideoEncoder({output:(rr,Wr)=>{this.onEncoderOutput(rr,Wr,gr)},error:rr=>{this.failEncoder(gr,rr.message)}}),gr={encoder:Rr,candidates:Vr,candidateIndex:dr,candidate:Zr,size:or,fps:Wr,maxMacroblocks:mr,sentMismatchedFrame:!1};this.active=gr,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=GV(this.rebuildDueMs,rr)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{Rr.configure(Zr.config)}catch(Xr){return void this.failEncoder(gr,Xr instanceof Error?Xr.message:String(Xr))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return ar(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(rr,Wr){console.error("Session replay encoder failed.",rr.candidate.config,Wr),this.active===rr&&(this.active=null,"closed"!==rr.encoder.state&&rr.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(rr,Wr,or){var mr;let xr=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Vr=null===(mr=rr[Wr])||void 0===mr?void 0:mr.config.hardwareAcceleration;if(!("prefer-hardware"===Vr&&or||"no-preference"!==Vr&&xr))return Wr+1;for(let Zr=Wr+1;Zr<rr.length;Zr++)if(rr[Zr].config.hardwareAcceleration!==Vr)return Zr;return rr.length}(rr.candidates,rr.candidateIndex,rr.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${Wr}`))}stopVideo(rr){if(this.unavailable)return;const Wr=this.active;this.active=null,null!==Wr&&"closed"!==Wr.encoder.state&&Wr.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(rr)}markUnavailable(rr){console.warn(`Session replay video stopped: ${rr}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:rr})}))}maybePostStats(rr){var Wr,or,mr,xr;const Vr=rr-this.statsWindowStartMs;if(Vr<5e3)return;const Zr=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Vr,qualityLevel:this.quality.getLevelIndex(),codec:null!==(Wr=null===Zr||void 0===Zr?void 0:Zr.candidate.config.codec)&&void 0!==Wr?Wr:null,hardwareAcceleration:null!==(or=null===Zr||void 0===Zr?void 0:Zr.candidate.config.hardwareAcceleration)&&void 0!==or?or:null,encodeWidth:null!==(mr=null===Zr||void 0===Zr?void 0:Zr.size.width)&&void 0!==mr?mr:0,encodeHeight:null!==(xr=null===Zr||void 0===Zr?void 0:Zr.size.height)&&void 0!==xr?xr:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=rr}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let eV=null,IV=null,vV=0;function MV(rr){let Wr=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(rr,{transfer:Wr})}self.onmessage=rr=>{const Wr=rr.data;if("stillsInit"!==Wr.type)if(null===IV)switch(Wr.type){case"init":eV=new tV(Wr.videoConfig,Wr.partPlan,Wr.cssSize,MV,Wr.encoderPreference,Wr.journalRecordingId&&lr.supported?{recordingId:Wr.journalRecordingId,journal:new lr}:null);break;case"frame":if(null===eV){console.warn("Session replay video worker got a frame before its pipeline started"),Wr.image.close();break}!function(rr,Wr,or,mr,xr){if(Wr instanceof VideoFrame)return void rr.handleFrame(Wr,mr,xr);let Vr;try{Vr=new VideoFrame(Wr,{timestamp:or})}catch(Zr){return 0===vV++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Zr),void(30===vV&&rr.stopVideo(`Bitmap frames keep failing: ${Zr instanceof Error?Zr.message:String(Zr)}`))}finally{Wr.close()}vV=0,rr.handleFrame(Vr,mr,xr)}(eV,Wr.image,Wr.timestampUs,Wr.OR,Wr.captureFps);break;case"resize":eV.resize(Wr.cssSize);break;case"health":eV.updateHealth(Wr.gameFps,Wr.pingMs);break;case"hidden":eV.setHidden(Wr.hidden);break;case"flush":eV.flushSegment();break;case"cut":eV.cutAtNextFrame();break;case"gameJoined":eV.gameJoined()}else!function(rr,Wr){switch(Wr.type){case"frame":Wr.image instanceof ImageBitmap?rr.handleFrame(Wr.image,Wr.timestampUs,Wr.captureFps):Wr.image.close();break;case"hidden":rr.setHidden(Wr.hidden);break;case"flush":case"cut":case"gameJoined":rr.flush()}}(IV,Wr);else IV=new Nr(Wr.plan,MV)}})();', "Worker", void 0, or.p + "sessionReplayVideo.worker.91f1b86f.worker.js")
    }

    function XW(rr) {
      return Math.max(2, 2 * Math.floor(rr / 2))
    }

    function nW(rr) {
      return Math.ceil(rr.width / 16) * Math.ceil(rr.height / 16)
    }
    class SW {
      constructor(rr) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / rr
      }
      setMaxFps(rr) {
        const Wr = 1e3 / rr;
        this.nextDueMs += Wr - this.intervalMs, this.intervalMs = Wr
      }
      shouldKeep(rr) {
        return !(rr < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = rr - this.nextDueMs > this.intervalMs ? rr + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class EW {
      constructor(rr, Wr, or) {
        this.budgetMsPerSecond = rr, this.minFps = Wr, this.smoothedCostMs = or
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(rr) {
        const Wr = this.paused ? .5 : .05;
        this.smoothedCostMs += (rr - this.smoothedCostMs) * Wr
      }
      maxFps(rr) {
        return this.paused ? .1 : Math.min(rr, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class BW {
      static isSupported() {
        const rr = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== rr && "requestFrame" in rr.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(rr, Wr, or) {
        this.onFrame = Wr, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = rr.captureStream(0);
        const mr = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in mr ? mr : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(or), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const rr of this.stream.getTracks()) rr.stop();
        this.video.srcObject = null
      }
    }
    class NW {
      constructor(rr, Wr, or, mr, xr) {
        this.worker = rr, this.grab = mr, this.events = xr, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = or.msPerSecond, this.frameCostFloorMs = or.frameCostFloorMs, this.budget = new EW(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = Wr, this.captureFps = this.budgetedFps(), this.frameLimiter = new SW(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(rr) {
        if (this.stop(), this.render = rr, "stream" === this.grab.path) {
          const Wr = new BW(rr.canvas, (rr => {
            this.onStreamFrame(rr)
          }), (rr => {
            this.stream === Wr && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${rr instanceof Error?rr.message:String(rr)}`))
          }));
          this.stream = Wr
        }
      }
      stop() {
        var rr;
        this.render = null, this.pendingGrab = null, null === (rr = this.stream) || void 0 === rr || rr.close(), this.stream = null
      }
      setMaxFps(rr) {
        this.wantedFps = rr, this.applyFps()
      }
      onAfterRender() {
        const rr = performance.timeOrigin + performance.now(),
          Wr = this.render;
        if (null === Wr) return;
        const or = performance.now();
        if (null !== this.pendingGrab) {
          if (or - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(rr)) return;
        const mr = {
          startMs: or,
          timestampUs: Math.round(1e3 * rr),
          OR: {
            width: Wr.canvas.width,
            height: Wr.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, mr) : "bitmap" === this.grab.path ? this.grabBitmap(Wr.canvas, mr) : this.grabVideoFrame(Wr.canvas, mr)
      }
      requestStreamFrame(rr, Wr) {
        this.pendingGrab = Wr;
        try {
          rr.request()
        } catch (or) {
          return this.pendingGrab = null, void this.grabFailed(or)
        }
        Wr.syncMs = performance.now() - Wr.startMs
      }
      grabVideoFrame(rr, Wr) {
        let or;
        try {
          or = new VideoFrame(rr, {
            timestamp: Wr.timestampUs
          })
        } catch (mr) {
          return void this.grabFailed(mr)
        }
        this.deliver(or, Wr), this.recordCost(Math.max(2 * (performance.now() - Wr.startMs), this.frameCostFloorMs))
      }
      grabBitmap(rr, Wr) {
        const or = this.grab.cssSize(),
          mr = function(rr, Wr, or) {
            const mr = Wr.width * Wr.height < rr.width * rr.height ? Wr : rr;
            let xr = XW(Math.max(mr.width, 64)),
              Vr = XW(Math.max(mr.height, 64));
            if (nW({
                width: xr,
                height: Vr
              }) > or) {
              const rr = xr,
                Wr = Vr;
              for (xr = XW(xr * Math.sqrt(16 * or * 16 / (xr * Vr))), Vr = XW(xr * Wr / rr); nW({
                  width: xr,
                  height: Vr
                }) > or;) xr -= 2, Vr = XW(xr * Wr / rr)
            }
            return {
              width: xr,
              height: Vr
            }
          }(0 === or.width ? Wr.OR : or, Wr.OR, this.grab.maxMacroblocks);
        this.pendingGrab = Wr, createImageBitmap(rr, {
          resizeWidth: mr.width,
          resizeHeight: mr.height,
          resizeQuality: "low"
        }).then((rr => {
          this.pendingGrab === Wr ? (this.pendingGrab = null, this.deliverMeasured(rr, Wr)) : rr.close()
        }), (rr => {
          this.pendingGrab === Wr && (this.pendingGrab = null, this.grabFailed(rr))
        })), Wr.syncMs = performance.now() - Wr.startMs
      }
      onStreamFrame(rr) {
        const Wr = this.pendingGrab;
        if (null === Wr) return;
        this.pendingGrab = null;
        const or = performance.now();
        let mr;
        try {
          mr = new VideoFrame(rr, {
            timestamp: Wr.timestampUs
          })
        } catch (xr) {
          return void this.grabFailed(xr)
        }
        Wr.syncMs += performance.now() - or, this.deliverMeasured(mr, Wr)
      }
      deliverMeasured(rr, Wr) {
        const or = performance.now();
        this.deliver(rr, Wr), this.recordCost(Math.max(Wr.syncMs + performance.now() - or, this.frameCostFloorMs))
      }
      deliver(rr, Wr) {
        const or = {
          type: "frame",
          image: rr,
          timestampUs: Wr.timestampUs,
          OR: Wr.OR,
          captureFps: Wr.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(or, [rr])
        } catch (mr) {
          return rr.close(), void this.grabFailed(mr)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(rr) {
        this.budget.record(rr), this.applyFps()
      }
      grabFailed(rr) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", rr);
        !(rr instanceof DOMException && "InvalidStateError" === rr.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${rr instanceof Error?rr.message:String(rr)}`))
      }
      applyFps() {
        const rr = this.budgetedFps();
        if (rr === this.captureFps) return;
        this.captureFps = rr, this.frameLimiter.setMaxFps(rr);
        const Wr = this.budgetMsPerSecond > 0 && this.budget.paused;
        Wr !== this.paused && (this.paused = Wr, this.events.pausedChanged(Wr, this.budget.averageCostMs), Wr && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var UW = or(1443);
    class zW {
      constructor(rr) {
        this.events = rr, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var rr;
        const Wr = (0, UW.Y)().gameRender();
        if (null === Wr || Wr.canvas === this.canvas) return Wr;
        const or = null !== this.canvas;
        return this.canvas = Wr.canvas, this.observe(Wr.canvas, null !== (rr = Wr.contextEvents) && void 0 !== rr ? rr : Wr.canvas), or ? this.events.onCanvasSwapped(Wr) : this.events.onFirstCanvas(Wr), Wr
      }
      stop() {
        var rr, Wr;
        null === (rr = this.resizeObserver) || void 0 === rr || rr.disconnect(), null === (Wr = this.listeners) || void 0 === Wr || Wr.abort()
      }
      observe(rr, Wr) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: or
        } = this.listeners;
        Wr.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: or
        }), Wr.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: or
        });
        const mr = rr.getBoundingClientRect();
        this.size = {
          width: Math.round(mr.width),
          height: Math.round(mr.height)
        }, this.resizeObserver = new ResizeObserver((rr => {
          const Wr = rr[rr.length - 1].contentRect,
            or = {
              width: Math.round(Wr.width),
              height: Math.round(Wr.height)
            };
          0 !== or.width && 0 !== or.height && (this.size = or, this.events.onResized(or))
        })), this.resizeObserver.observe(rr)
      }
    }
    const DW = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      pW = 12e4;
    class KW extends Error {
      constructor(rr, Wr) {
        super(Wr), this.reason = rr
      }
    }
    class LW {
      constructor(rr, Wr, or, mr, xr) {
        this.access = rr, this.uploadToken = Wr, this.transport = or, this.callbacks = mr, this.options = xr, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(rr) {
        return this.segments.has(rr)
      }
      open(rr, Wr) {
        this.segments.set(rr, {
          journalId: rr,
          sequence: Wr,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(rr, Wr) {
        const or = this.segments.get(rr);
        if (void 0 !== or) {
          or.parts.push(Wr), or.bytes += Wr.bytes.byteLength, !or.cut && null === or.totalParts && or.bytes > this.options.maxHeldBytes / 2 && (or.cut = !0, this.callbacks.cut());
          for (const rr of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(rr, "byteCap"), this.downUntilMs = this.options.nowMs() + pW
          }
          this.pump()
        }
      }
      close(rr, Wr) {
        const or = this.segments.get(rr);
        void 0 !== or && (or.totalParts = Wr, this.pump())
      }
      forget(rr) {
        this.segments.delete(rr)
      }
      releaseAll() {
        for (const rr of this.segments.values()) rr.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: rr.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let rr = 0;
        for (const Wr of this.segments.values()) rr += Wr.bytes;
        return rr
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let Wr = this.nextWork(); null !== Wr; Wr = this.nextWork()) try {
            await this.advance(Wr)
          } catch (rr) {
            const or = rr instanceof KW ? rr.reason : "unreachable",
              mr = "unreachable" === or || "refused" === or;
            console.warn(`Session replay part joiner failed on video segment ${Wr.sequence}; uploading ${mr?"every held segment":"it"} straight to storage.`, rr), "unreachable" === or && (this.downUntilMs = this.options.nowMs() + pW);
            for (const xr of mr ? [...this.segments.values()] : [Wr]) this.handBack(xr, or)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const rr of this.segments.values())
          if (rr.sentParts < rr.parts.length || rr.totalParts === rr.parts.length) return rr;
        return null
      }
      async advance(rr) {
        if (rr.sentParts < rr.parts.length) return this.expectHeld(await this.sendPart(rr, rr.parts[rr.sentParts])), void rr.sentParts++;
        for (let Wr = 0; this.owns(rr.journalId); Wr++) {
          const or = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: rr.sequence,
            parts: rr.parts.length
          })));
          if (!this.owns(rr.journalId)) return;
          if ("stored" === or.outcome && or.stored.parts === rr.parts.length) return this.segments.delete(rr.journalId), void this.callbacks.stored(rr.journalId, rr.sequence, or.stored);
          if ("missing" !== or.outcome || Wr >= 2) throw this.failure(or);
          for (const Wr of or.parts) {
            if (!this.owns(rr.journalId)) return;
            const or = rr.parts[Wr];
            if (void 0 === or) throw new KW("missing", `the joiner asked for part ${Wr} of ${rr.parts.length}`);
            this.expectHeld(await this.sendPart(rr, or))
          }
        }
      }
      sendPart(rr, Wr) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: rr.sequence,
          index: Wr.index,
          meta: {
            ...Wr.meta,
            startMs: Math.round(Wr.meta.startMs),
            endMs: Math.round(Wr.meta.endMs)
          },
          completeUntilUs: Wr.completeUntilUs
        }, Wr.bytes)))
      }
      expectHeld(rr) {
        if ("buffered" !== rr.outcome) throw this.failure(rr)
      }
      failure(rr) {
        if ("refused" === rr.outcome) return this.refused = !0, new KW("refused", `refused: ${rr.reason}`);
        const Wr = "stored" === rr.outcome ? "shortStored" : "missing" === rr.outcome ? "missing" : "closed";
        return new KW(Wr, `answered ${rr.outcome}`)
      }
      async request(rr) {
        for (let or = 1;; or++) {
          try {
            return await rr()
          } catch (Wr) {
            if (or >= 3) throw Wr
          }
          await this.options.wait(1e3 * 2 ** (or - 1))
        }
      }
      handBack(rr, Wr) {
        this.segments.delete(rr.journalId) && (this.stats.handBacks[Wr]++, this.callbacks.handBack(rr.journalId, rr.sequence, rr.parts, rr.totalParts))
      }
    }
    const lW = kr.e;
    class QW {
      constructor(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = rr, this.uploadToken = Wr, this.nextTelemetrySequence = or, this.queuedDomAfter = mr, this.nowMs = xr, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(rr, Wr, or, mr, xr) {
        const Vr = this.segment(rr, Wr, or, mr);
        if (void 0 === xr) return void this.request(Vr, 0);
        const Zr = xr.then((() => {
          this.stopped || this.segments.get(aW(rr, Wr)) !== Vr || Vr.requested || this.request(Vr, 0), this.videoDue === Zr && (this.videoDue = null)
        }));
        this.videoDue = Zr
      }
      async takeDom(rr) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, rr);
        const Wr = this.dom;
        if ((null === Wr || void 0 === Wr ? void 0 : Wr.sequence) !== rr) return;
        this.dom = null;
        const or = await Wr.upload;
        return void 0 !== or && FW(or, this.nowMs()) ? or.upload : void 0
      }
      async get(rr, Wr, or, mr, xr) {
        const Vr = this.segment(rr, Wr, or, xr),
          Zr = Vr.requests.find((rr => mr >= rr.first && mr < rr.end));
        if (void 0 === this.valid(Vr, mr) && void 0 !== Zr) {
          const rr = await Zr.answer.catch((() => null));
          if (null !== rr && "rejected" in rr) return rr
        }
        let dr = this.valid(Vr, mr);
        if (void 0 === dr) {
          const rr = await this.request(Vr, mr).answer;
          if ("rejected" in rr) return rr;
          dr = rr[0]
        }
        return dr
      }
      takeTelemetry(rr) {
        const Wr = this.telemetry;
        if ((null === Wr || void 0 === Wr ? void 0 : Wr.sequence) === rr) return this.telemetry = null, FW(Wr.held, this.nowMs()) ? Wr.held.target : void 0
      }
      peek(rr, Wr, or) {
        const mr = this.segments.get(aW(rr, Wr));
        return void 0 === mr ? void 0 : this.valid(mr, or)
      }
      expire(rr, Wr, or) {
        const mr = this.segments.get(aW(rr, Wr)),
          xr = null === mr || void 0 === mr ? void 0 : mr.held.get(or);
        if (void 0 !== mr && void 0 !== xr)
          for (const [Vr, Zr] of mr.held) Zr.expiresAtMs <= xr.expiresAtMs && mr.held.delete(Vr)
      }
      stop() {
        this.stopped = !0
      }
      forget(rr, Wr) {
        this.segments.delete(aW(rr, Wr))
      }
      segment(rr, Wr, or, mr) {
        const xr = aW(rr, Wr);
        let Vr = this.segments.get(xr);
        return void 0 === Vr && (Vr = {
          kind: rr,
          sequence: Wr,
          contentType: or,
          slots: mr,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(xr, Vr)), Vr
      }
      valid(rr, Wr) {
        const or = rr.held.get(Wr);
        return void 0 !== or && FW(or, this.nowMs()) ? or.target : void 0
      }
      telemetryToAskFor() {
        const rr = this.nextTelemetrySequence(),
          Wr = this.telemetry;
        return this.telemetryAsked === rr || null !== Wr && Wr.sequence === rr && FW(Wr.held, this.nowMs()) ? null : rr
      }
      domToAskFor() {
        var rr;
        const Wr = this.queuedDomAfter(this.domTaken);
        return null === Wr || Wr.sequence === (null === (rr = this.dom) || void 0 === rr ? void 0 : rr.sequence) ? null : Wr
      }
      request(rr, Wr) {
        const or = Wr < rr.slots.count ? rr.slots.count : Wr + 1,
          mr = this.nowMs();
        rr.requested = !0;
        const xr = "video" === rr.kind ? this.telemetryToAskFor() : null;
        null !== xr && (this.telemetryAsked = xr);
        const Vr = "video" === rr.kind ? this.domToAskFor() : null,
          Zr = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: rr.kind,
            sequence: rr.sequence,
            contentType: rr.contentType,
            parts: {
              first: Wr,
              count: or - Wr,
              maxBytes: rr.slots.maxBytes
            },
            ...null === xr ? {} : {
              nextTelemetry: {
                sequence: xr,
                maxBytes: lW
              }
            },
            ...null === Vr ? {} : {
              dom: Vr
            }
          });
        if (null !== Vr) {
          const rr = Zr.then((rr => {
            if ("rejected" in rr || void 0 === rr.domUpload) return;
            const {
              expiresInSecs: Wr,
              ...or
            } = rr.domUpload;
            return {
              upload: or,
              expiresAtMs: mr + 1e3 * Wr
            }
          }), (() => {
            var rr;
            (null === (rr = this.dom) || void 0 === rr ? void 0 : rr.sequence) === Vr.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Vr.sequence,
            upload: rr
          }
        }
        const dr = Zr.then((or => {
            var Vr, Zr;
            if ("rejected" in or) return or;
            const dr = mr + 1e3 * or.expiresInSecs;
            or.targets.forEach(((or, mr) => {
              rr.held.set(Wr + mr, {
                target: or,
                expiresAtMs: dr
              })
            }));
            return null !== xr && xr >= this.nextTelemetrySequence() && (null !== (Vr = null === (Zr = this.telemetry) || void 0 === Zr ? void 0 : Zr.sequence) && void 0 !== Vr ? Vr : -1) <= xr && void 0 !== or.telemetryTarget && (this.telemetry = {
              sequence: xr,
              held: {
                target: or.telemetryTarget,
                expiresAtMs: dr
              }
            }), or.targets
          })),
          Rr = {
            first: Wr,
            end: or,
            answer: dr
          };
        rr.requests.push(Rr);
        const gr = () => {
          rr.requests.splice(rr.requests.indexOf(Rr), 1), null !== xr && this.telemetryAsked === xr && (this.telemetryAsked = null)
        };
        return dr.then(gr, gr), Rr
      }
    }

    function FW(rr, Wr) {
      return rr.expiresAtMs - 6e4 > Wr
    }

    function aW(rr, Wr) {
      return `${rr}:${Wr}`
    }
    const CW = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function AW(rr) {
      return new Promise((Wr => {
        const or = () => {
            clearTimeout(mr), window.removeEventListener("online", or), Wr()
          },
          mr = setTimeout(or, rr);
        window.addEventListener("online", or)
      }))
    }
    const fW = ["video", "dom"],
      wW = "video",
      OW = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      kW = "an earlier part of its segment was dropped",
      hW = new Set([403, 408, 409, 429]),
      cW = new Set(["RequestTimeout", "IncompleteBody"]);
    class bW {
      constructor(rr, Wr, or, mr) {
        this.transport = rr, this.uploadToken = Wr, this.options = or, this.callbacks = mr, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new QW(rr, Wr, (() => {
          var rr;
          return null !== (rr = this.nextSequence.get("telemetry")) && void 0 !== rr ? rr : 0
        }), (rr => {
          const Wr = this.queue.find((Wr => "dom" === Wr.kind && Wr.sequence > rr));
          return void 0 === Wr ? null : {
            sequence: Wr.sequence,
            byteLength: Wr.bytes.byteLength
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
        return this.queue.map((rr => {
          let {
            kind: Wr,
            sequence: or,
            meta: mr
          } = rr;
          return {
            kind: Wr,
            sequence: or,
            meta: mr
          }
        }))
      }
      openSegment(rr, Wr, or, mr) {
        const xr = this.takeSequence(rr);
        return this.prefetchTargets(rr, xr, Wr, or, mr), xr
      }
      prefetchTargets(rr, Wr, or, mr, xr) {
        this.stopped || this.targets.prefetch(rr, Wr, or, mr, xr)
      }
      peekTarget(rr, Wr, or) {
        return this.targets.peek(rr, Wr, or)
      }
      closeSegment(rr, Wr) {
        this.targets.forget(rr, Wr), rr === wW && this.brokenSegments.delete(Wr)
      }
      enqueue(rr) {
        var Wr, or, mr;
        const xr = null !== (Wr = null !== (or = null === (mr = rr.part) || void 0 === mr ? void 0 : mr.sequence) && void 0 !== or ? or : rr.sequence) && void 0 !== Wr ? Wr : null;
        if (this.stopped) return this.callbacks.onDropped(rr, "uploader stopped", xr), null;
        if (null !== xr && rr.kind === wW && this.brokenSegments.has(xr)) return this.callbacks.onDropped(rr, kW, xr), null;
        "still" === rr.kind && this.removeQueued(rr.kind);
        const Vr = {
            ...rr,
            sequence: null !== xr && void 0 !== xr ? xr : this.takeSequence(rr.kind)
          },
          Zr = this.queue.findIndex(((Wr, or) => (or > 0 || !this.uploadInFlight) && OW[Wr.kind] > OW[rr.kind]));
        return this.queue.splice(-1 === Zr ? this.queue.length : Zr, 0, Vr), this.queuedBytes += rr.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Vr) ? Vr.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const rr of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= rr.bytes.byteLength, this.callbacks.onDropped(rr, "uploader stopped", rr.sequence)
      }
      takeSequence(rr) {
        var Wr;
        const or = null !== (Wr = this.nextSequence.get(rr)) && void 0 !== Wr ? Wr : 0;
        return this.nextSequence.set(rr, or + 1), or
      }
      removeQueued(rr) {
        for (let Wr = this.queue.length - 1; Wr >= (this.uploadInFlight ? 1 : 0); Wr--)
          if (this.queue[Wr].kind === rr) {
            const [rr] = this.queue.splice(Wr, 1);
            this.queuedBytes -= rr.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const rr of fW)
          for (const Wr of [!1, !0])
            for (let or = this.uploadInFlight ? 1 : 0; or < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const mr = this.queue[or];
              if (mr.kind !== rr || !0 === mr.dropLast && !Wr) {
                or++;
                continue
              }
              const [xr] = this.queue.splice(or, 1);
              this.queuedBytes -= xr.bytes.byteLength, this.callbacks.onDropped(xr, "backlog over cap", xr.sequence), this.segmentBroken(xr)
            }
      }
      segmentBroken(rr) {
        if (void 0 !== rr.part && rr.kind === wW) {
          this.brokenSegments.add(rr.sequence);
          for (let Wr = this.queue.length - 1; Wr >= (this.uploadInFlight ? 1 : 0); Wr--) {
            const or = this.queue[Wr];
            or.kind === wW && void 0 !== or.part && or.sequence === rr.sequence && (this.queue.splice(Wr, 1), this.queuedBytes -= or.bytes.byteLength, this.callbacks.onDropped(or, kW, or.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const rr = this.queue[0];
            this.uploadInFlight = !0;
            const Wr = await this.upload(rr);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= rr.bytes.byteLength, "uploaded" !== Wr.type ? (this.callbacks.onDropped(rr, Wr.reason, rr.sequence), this.segmentBroken(rr), "refused" !== Wr.type || this.stopped || "telemetry" !== rr.kind || (console.warn(`Session replay uploads refused (${Wr.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(Wr.reason))) : this.callbacks.onUploaded(rr, rr.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(rr) {
        let Wr = null,
          or = 0;
        for (let xr = 1;; xr++) {
          try {
            if (null === Wr) {
              const or = await this.requestTarget(rr);
              if ("rejected" in or) {
                if (!or.retryable) return {
                  type: "refused",
                  reason: or.reason
                };
                throw new Error(`rejected for now: ${or.reason}`)
              }
              Wr = or
            }
            try {
              "put" === Wr.type ? await this.transport.put(Wr.url, rr.bytes, rr.contentType, Wr.ifNoneMatch) : await this.transport.post(Wr.target, rr.bytes, rr.contentType)
            } catch (mr) {
              if (mr instanceof jr.e && null !== mr.status && mr.status < 500 && !hW.has(mr.status) && (null === mr.storageCode || !cW.has(mr.storageCode))) return console.warn(`Session replay ${rr.kind} segment ${rr.sequence} refused by storage:`, mr), {
                type: "dropped",
                reason: mr.message
              };
              throw mr
            }
            return {
              type: "uploaded"
            }
          } catch (mr) {
            const xr = mr instanceof Error ? mr.message : String(mr),
              Vr = void 0 === rr.part ? "" : ` part ${rr.part.index}`;
            if (console.warn(`Session replay ${rr.kind} segment ${rr.sequence}${Vr} upload failed:`, mr), mr instanceof jr.e && (403 === mr.status && (Wr = null, void 0 !== rr.part && this.targets.expire(rr.kind, rr.sequence, rr.part.index)), ++or >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: xr
            }
          }
          const Vr = Math.min(3e4, this.options.baseBackoffMs * 2 ** (xr - 1));
          if (await this.options.wait(Vr * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(rr) {
        const {
          part: Wr
        } = rr;
        if (void 0 !== Wr) {
          const or = await this.targets.get(rr.kind, rr.sequence, rr.contentType, Wr.index, Wr.slots);
          return "rejected" in or ? or : {
            type: "post",
            target: or
          }
        }
        const or = "dom" === rr.kind ? await this.targets.takeDom(rr.sequence) : void 0;
        if (void 0 !== or) return {
          type: "put",
          url: or.uploadUrl,
          ifNoneMatch: or.ifNoneMatch
        };
        const mr = "telemetry" === rr.kind && rr.bytes.byteLength <= lW ? this.targets.takeTelemetry(rr.sequence) : void 0;
        if (void 0 !== mr) return {
          type: "post",
          target: mr
        };
        const xr = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: rr.kind,
          sequence: rr.sequence,
          contentType: rr.contentType,
          byteLength: rr.bytes.byteLength
        });
        return "rejected" in xr ? xr : {
          type: "put",
          url: xr.uploadUrl,
          ifNoneMatch: xr.ifNoneMatch
        }
      }
    }

    function GW(rr) {
      return 8 + rr
    }
    class tW {
      constructor(rr, Wr, or, mr, xr) {
        let Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = rr, this.slots = Wr, this.manifest = or, this.journal = mr, this.cut = xr, this.joiner = Vr, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(rr, Wr) {
        switch (rr.type) {
          case "videoSegmentOpened": {
            var or, mr;
            if (null !== (or = this.joiner) && void 0 !== or && or.accepting) {
              var xr;
              const Wr = this.uploader.takeSequence("video");
              this.joiner.open(rr.journalId, Wr), this.openJournalId = rr.journalId, null === (xr = this.journal) || void 0 === xr || xr.videoQueued(rr.journalId, Wr);
              break
            }
            const Vr = this.uploader.openSegment("video", "video/mp4", this.slots, Wr);
            this.segments.set(rr.journalId, {
              sequence: Vr,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = rr.journalId, null === (mr = this.journal) || void 0 === mr || mr.videoQueued(rr.journalId, Vr);
            break
          }
          case "videoPart": {
            var Vr;
            if (null !== (Vr = this.joiner) && void 0 !== Vr && Vr.owns(rr.journalId)) {
              const {
                index: Wr,
                bytes: or,
                meta: mr,
                completeUntilUs: xr,
                completeUntilIndex: Vr
              } = rr;
              this.joiner.addPart(rr.journalId, {
                index: Wr,
                bytes: or,
                meta: mr,
                completeUntilUs: xr,
                completeUntilIndex: Vr
              });
              break
            }
            const Wr = this.segments.get(rr.journalId);
            void 0 !== Wr && this.enqueuePart(rr.journalId, Wr.sequence, rr);
            break
          }
          case "videoSegmentClosed": {
            var Zr;
            if (null !== (Zr = this.joiner) && void 0 !== Zr && Zr.owns(rr.journalId)) {
              var dr;
              if (this.openJournalId === rr.journalId && (this.openJournalId = null), rr.parts > 0) this.joiner.close(rr.journalId, rr.parts);
              else this.joiner.forget(rr.journalId), null === (dr = this.journal) || void 0 === dr || dr.videoSettled(rr.journalId);
              break
            }
            const Wr = this.segments.get(rr.journalId);
            if (void 0 === Wr) break;
            Wr.totalParts = rr.parts, this.openJournalId === rr.journalId && (this.openJournalId = null), this.maybeDone(rr.journalId, Wr);
            break
          }
        }
      }
      joinedStored(rr, Wr, or) {
        this.manifest.setVideoSegment(Wr, or.meta, null), this.storedWhole.set(Wr, rr)
      }
      joinedHandedBack(rr, Wr, or, mr) {
        const xr = {
          sequence: Wr,
          settledParts: 0,
          totalParts: mr,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(rr, xr), this.uploader.prefetchTargets("video", Wr, "video/mp4", this.slots);
        for (const Vr of or) this.enqueuePart(rr, Wr, Vr)
      }
      enqueuePart(rr, Wr, or) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: or.bytes,
          meta: {
            type: "video",
            meta: or.meta,
            journalId: rr,
            index: or.index,
            completeUntilUs: or.completeUntilUs,
            completeUntilIndex: or.completeUntilIndex
          },
          part: {
            sequence: Wr,
            index: or.index,
            slots: this.slots
          }
        })
      }
      landed(rr, Wr) {
        if (null !== rr.completeUntilUs && rr.meta.endMs > rr.meta.startMs) {
          var or, mr;
          const xr = this.segments.get(rr.journalId);
          void 0 !== xr && (xr.landedParts = rr.index + 1), this.manifest.setVideoSegment(Wr, rr.meta, rr.index + 1), null === (or = this.journal) || void 0 === or || or.videoPartLanded(rr.journalId, {
            partsLanded: rr.index + 1,
            completeUntilUs: rr.completeUntilUs,
            meta: rr.meta
          }, null !== (mr = rr.completeUntilIndex) && void 0 !== mr ? mr : 0)
        }
        this.settled(rr)
      }
      dropped(rr) {
        this.settled(rr), rr.journalId === this.openJournalId && rr.journalId !== this.cutJournalId && (this.cutJournalId = rr.journalId, this.cut())
      }
      listed(rr, Wr) {
        if (null !== Wr)
          for (const [mr, xr] of this.segments) xr.sequence === rr && (xr.listedParts = Math.max(xr.listedParts, Wr), this.maybeDone(mr, xr));
        else {
          const Wr = this.storedWhole.get(rr);
          var or;
          void 0 !== Wr && (this.storedWhole.delete(rr), null === (or = this.journal) || void 0 === or || or.videoSettled(Wr))
        }
      }
      settled(rr) {
        const Wr = this.segments.get(rr.journalId);
        void 0 !== Wr && (Wr.settledParts++, this.maybeDone(rr.journalId, Wr))
      }
      maybeDone(rr, Wr) {
        if (null === Wr.totalParts || Wr.settledParts < Wr.totalParts) return;
        const or = Wr.listedParts >= Wr.landedParts;
        var mr, xr;
        Wr.uploaded || (Wr.uploaded = !0, this.uploader.closeSegment("video", Wr.sequence), or || null === (mr = this.journal) || void 0 === mr || mr.videoUploaded(rr));
        or && (this.segments.delete(rr), null === (xr = this.journal) || void 0 === xr || xr.videoSettled(rr))
      }
    }
    var eW = or(5411),
      IW = or(6524),
      vW = or(6495);
    const MW = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (JW = 64, qW = Cr.i, 9 + JW * GW(qW))
    };
    var JW, qW;
    const HW = {
        msPerSecond: Vr.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: Vr.desktop.captureFrameCostFloorMs
      },
      uW = {
        count: 1,
        maxBytes: MW.maxBytes
      };
    class TW {
      constructor(rr, Wr) {
        this.deps = rr, this.videoStatus = Wr, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new zW({
          onFirstCanvas: rr => {
            void 0 === rr.noVideo ? this.attachToCanvas(rr) : (0, IW.k)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = rr.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: rr => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== rr.noVideo ? this.videoUnavailable(rr.noVideo) : null !== this.capture && (this.capture.start(rr), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: rr => {
            this.postToWorker({
              type: "resize",
              cssSize: rr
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
      attachToCanvas(rr) {
        const Wr = this.deps.videoConfig;
        let or = null,
          mr = "video";
        if ("recorded_stills" === this.videoStatus ? (or = () => {
            this.startStills(rr)
          }, mr = "stills") : "no_game" === this.videoStatus && null !== Wr && (or = () => {
            this.startVideo(rr, Wr), this.setVideoStatus("not_filmed", null)
          }), null !== or) try {
          or()
        } catch (xr) {
          console.warn(`Session replay couldn't start its ${mr}; recording DOM and events without it.`, xr), this.videoUnavailable(`${mr} couldn't start: ${xr instanceof Error?xr.message:String(xr)}`)
        }
      }
      startVideo(rr, Wr) {
        var or, mr, xr;
        const Vr = new gW,
          Zr = (0, Cr.n)(Wr),
          dr = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          Rr = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => gr), dr),
          gr = new tW(this.deps.uploader, Zr, this.deps.manifest, this.deps.journal, dr, Rr);
        this.beginCapture(Vr, gr), this.joiner = Rr, this.deps.debug.joiner = null !== (or = null === Rr || void 0 === Rr ? void 0 : Rr.stats) && void 0 !== or ? or : null;
        const Xr = (0, Mr.getOperatingSystem)(),
          nr = (0, vr.c)();
        this.postToWorker({
          type: "init",
          videoConfig: Wr,
          partPlan: {
            ...Zr,
            partDurationMs: Wr.partDurationMs,
            keyframeIntervalMs: Wr.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: Wr.softwareEncoderPlatforms.includes(Xr),
            preferQualityLatency: "ios" === Xr
          },
          journalRecordingId: null !== (mr = null === (xr = this.deps.journal) || void 0 === xr ? void 0 : xr.recordingId) && void 0 !== mr ? mr : null
        });
        const Sr = function(rr, Wr, or, mr) {
          const xr = mr && rr.streamGrabEngines.includes(or) ? "stream" : rr.videoFrameGrabPlatforms.includes(Wr) ? "videoFrame" : "bitmap";
          return {
            path: xr,
            frameCostFloorMs: Math.max(rr.captureFrameCostFloorMs, "stream" === xr ? 2.5 : 0, "ios" === Wr ? 3.5 : 0)
          }
        }(Wr, Xr, nr, BW.isSupported() && !rr.renderer.endsWith("webgpu"));
        this.capture = new NW(Vr, Wr.maxFps, {
          msPerSecond: Wr.captureBudgetMsPerSecond,
          frameCostFloorMs: Sr.frameCostFloorMs
        }, {
          path: Sr.path,
          maxMacroblocks: Wr.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: rr => {
            this.endVideo(), this.videoStopped("stopped_error", rr)
          },
          pausedChanged: vW.i
        }), this.capture.start(rr)
      }
      startStills(rr) {
        const Wr = new gW,
          or = new tW(this.deps.uploader, uW, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(Wr, or), this.postToWorker({
          type: "stillsInit",
          plan: MW
        }), this.capture = new NW(Wr, 2, HW, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: rr => {
            this.endVideo(), this.videoStopped("stopped_error", rr)
          },
          pausedChanged: vW.i
        }), this.capture.start(rr)
      }
      beginCapture(rr, Wr) {
        rr.onmessage = rr => {
          this.onWorkerMessage(rr.data, Wr)
        }, rr.onerror = Wr => {
          console.error("Session replay video worker error.", Wr.message), this.worker === rr && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${Wr.message||"it didn't load"}`))
        }, this.worker = rr, this.uploads = Wr, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(rr, Wr, or) {
        return new LW(rr, this.deps.recording.uploadToken, new WW(rr.url), {
          stored: (rr, or, mr) => {
            Wr().joinedStored(rr, or, mr), this.deps.pageExit.segmentLanded()
          },
          handBack: (rr, or, mr, xr) => {
            Wr().joinedHandedBack(rr, or, mr, xr)
          },
          cut: or
        }, {
          wait: AW,
          nowMs: Date.now,
          maxHeldBytes: DW[this.deps.platformType]
        })
      }
      onWorkerMessage(rr, Wr) {
        var or, mr, xr, Vr;
        switch (rr.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), Wr.onWorkerMessage(rr, "videoSegmentOpened" === rr.type ? null === (or = this.deps.dom()) || void 0 === or ? void 0 : or.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(rr, document.hidden);
            break;
          case "stats":
            xr = this.deps.debug, Vr = rr.stats, xr.workerStats.push(Vr), xr.workerStats.length > 120 && xr.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(rr.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = rr.level, null === (mr = this.capture) || void 0 === mr || mr.setMaxFps(rr.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, fr.b)(),
              level: rr.level,
              maxFps: rr.maxFps,
              reason: rr.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${rr.level} (${rr.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(rr.reason)
        }
      }
      videoUnavailable(rr) {
        var Wr, or;
        null === (Wr = this.capture) || void 0 === Wr || Wr.stop(), this.capture = null, null === (or = this.worker) || void 0 === or || or.terminate(), this.worker = null, this.videoStopped("stopped_error", rr)
      }
      videoStopped(rr, Wr) {
        (0, IW.k)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = Wr, "stopped_error" === rr && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(rr, Wr))
      }
      setVideoStatus(rr, Wr) {
        this.videoStatus = rr, (0, IW.k)(rr) || (0, eW.j)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, vW.k)(rr, Wr)
      }
      maybeLogStats(rr) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const Wr = Math.round(1e3 * rr.encodedFrames / rr.windowMs);
        console.warn(`Session replay stats: ${Wr} fps encoded, ${rr.encodeWidth}x${rr.encodeHeight} ${rr.hardwareAcceleration}`)
      }
      onCellular() {
        (0, IW.k)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var rr;
        null === (rr = this.capture) || void 0 === rr || rr.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const Wr = this.worker;
        this.worker = null, setTimeout((() => {
          null === Wr || void 0 === Wr || Wr.terminate()
        }), 15e3)
      }
      postToWorker(rr) {
        var Wr;
        null === (Wr = this.worker) || void 0 === Wr || Wr.postMessage(rr)
      }
    }
    const YW = 3 * kr.e / 4,
      sW = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var yW = or(40913);
    const iW = {
        count: 1,
        maxBytes: Cr.i
      },
      PW = "image/jpeg";
    class jW {
      constructor(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kr.i;
        this.uploader = rr, this.manifest = Wr, this.relay = or, this.keepalive = mr, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(rr, Wr) {
        let {
          bytes: or,
          small: mr,
          atMs: xr
        } = rr;
        const Vr = or.byteLength <= iW.maxBytes ? or : mr;
        null !== Vr && (this.latest = {
          bytes: Vr,
          small: mr,
          atMs: xr
        }, Wr && this.upload())
      }
      upload() {
        var rr, Wr;
        const or = this.latest;
        if (this.stopped || null === or || or.atMs <= (null !== (rr = null === (Wr = this.queued) || void 0 === Wr ? void 0 : Wr.atMs) && void 0 !== rr ? rr : -1 / 0)) return;
        const mr = this.takeSequence();
        this.queued = {
          atMs: or.atMs,
          sequence: mr
        }, this.uploader.enqueue({
          kind: "still",
          contentType: PW,
          bytes: or.bytes,
          meta: {
            type: "still",
            atMs: or.atMs,
            sequence: mr
          },
          part: {
            sequence: mr,
            index: 0,
            slots: iW
          }
        })
      }
      landed(rr) {
        this.manifest.setStill(rr.atMs, rr.sequence), this.uploader.closeSegment("still", rr.sequence)
      }
      dropped(rr) {
        this.uploader.closeSegment("still", rr.sequence)
      }
      beacon() {
        var rr, Wr, or, mr;
        const xr = this.latest;
        if (this.stopped || null === xr || xr.atMs <= (null !== (rr = null === (Wr = this.manifest.contents.still) || void 0 === Wr ? void 0 : Wr.atMs) && void 0 !== rr ? rr : -1 / 0)) return;
        const Vr = (null === (or = this.queued) || void 0 === or ? void 0 : or.atMs) === xr.atMs ? this.queued : null;
        if (null !== Vr && this.keepalive.isInFlight(PW)) return void this.manifest.setStill(xr.atMs, Vr.sequence);
        const Zr = null !== (mr = null === Vr || void 0 === Vr ? void 0 : Vr.sequence) && void 0 !== mr ? mr : this.nextSequence,
          dr = this.uploader.peekTarget("still", Zr, 0);
        if (void 0 !== dr)
          for (const Rr of [xr.bytes, xr.small])
            if (null !== Rr && this.sendBeacon(dr, Rr)) return null === Vr && this.takeSequence(), void this.manifest.setStill(xr.atMs, Zr)
      }
      sendBeacon(rr, Wr) {
        var or, mr;
        const xr = null !== (or = null === (mr = this.relay) || void 0 === mr ? void 0 : mr.beacon({
          method: "POST",
          url: rr.url,
          fields: rr.fields
        }, Wr, PW, this.keepalive)) && void 0 !== or ? or : null;
        if (null !== xr) return xr;
        const {
          form: Vr,
          byteLength: Zr
        } = (0, yW.g)(rr, Wr, PW);
        return this.keepalive.sendUploadBeacon(rr.url, Vr, Zr)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const rr = this.nextSequence++;
        return this.prefetchNext(), rr
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, PW, iW)
      }
    }
    var ro = or(6510),
      Wo = or(40922),
      oo = or(40927),
      mo = or(40945),
      xo = or(8731),
      Vo = or(8738);

    function Zo(rr) {
      return 50 * Math.floor(rr / 50)
    }
    class Ro {
      constructor() {
        this.writer = new xo.b((0, fr.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(rr, Wr, or) {
        null !== rr && (this.setActionBits(rr.getActionBits(), (0, fr.b)()), this.setPointerLocked(rr.isPointerLocked(), (0, fr.b)()), this.unsubscribers.push(rr.onKey(((rr, Wr, mr, xr, Vr, Zr) => {
          const dr = (0, Vo.c)(rr);
          Vr || !or ? this.writer.writeKey(Zo(Zr), dr, Wr, mr, xr) : 0 !== dr && null === (0, Vo.d)(rr) && this.writer.writeKey(Zo(Zr), 0, Wr, mr, xr)
        })), rr.onActions(((rr, Wr) => {
          this.setActionBits(rr, Wr)
        })), rr.onPointerLock(((rr, Wr) => {
          this.setPointerLocked(rr, Wr)
        })))), this.unsubscribers.push((0, UW.S)((() => {
          const rr = (0, UW.i)();
          this.writer.writeFrame((0, fr.b)() - rr, rr), this.framesSinceFpsSample++, Wr()
        })))
      }
      writeState(rr, Wr) {
        this.writer.writeState((0, fr.b)(), {
          backingWidth: rr.canvas.width,
          backingHeight: rr.canvas.height,
          cssWidth: rr.cssWidth,
          cssHeight: rr.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: rr.renderer,
          pingMs: rr.pingMs,
          hidden: Wr,
          qualityLevel: rr.qualityLevel
        })
      }
      writeEvent(rr) {
        this.writer.writeEvent((0, fr.b)(), rr)
      }
      sampleFps() {
        const rr = performance.now(),
          Wr = rr - this.lastFpsSampleMs,
          or = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = rr, this.framesSinceFpsSample = 0, 0 === or || Wr <= 0 ? null : 1e3 * or / Wr
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const rr = this.writer.chunkStartMs,
          Wr = (0, fr.b)(),
          or = this.writer.takeChunk(Wr);
        return 0 !== this.actionBits && this.writer.writeActions(Wr, this.actionBits), this.pointerLocked && this.writer.writeEvent(Wr, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: or,
          startMs: rr,
          endMs: Wr
        }
      }
      stop() {
        for (const rr of this.unsubscribers) rr();
        this.unsubscribers = []
      }
      setPointerLocked(rr, Wr) {
        rr !== this.pointerLocked && (this.pointerLocked = rr, this.writer.writeEvent(Wr, rr ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(rr, Wr) {
        rr !== this.actionBits && (this.actionBits = rr, this.writer.writeActions(Zo(Wr), rr))
      }
    }
    var go = or(40950);
    class Xo {
      constructor(rr, Wr) {
        var or;
        this.recording = rr, this.telemetry = new Ro, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const mr = Wr.dryRun ? null : null !== (or = rr.partJoiner) && void 0 !== or ? or : null,
          xr = null === mr ? null : (0, Pr.k)(oW(mr)),
          Zr = Wr.dryRun ? new yW.d : new yW.e((0, Or.b)().segmentUploadUrl, {
            relay: xr
          }),
          dr = Wr.dryRun ? function(rr) {
            var Wr, or, mr, xr;
            const Zr = Vr[rr],
              dr = Tr("replayLowMemoryFps");
            return {
              ...Zr,
              maxFps: null !== (Wr = Tr("replayMaxFps")) && void 0 !== Wr ? Wr : Zr.maxFps,
              maxMacroblocks: null !== (or = Tr("replayMaxMacroblocks")) && void 0 !== or ? or : Zr.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (mr = Tr("replayCaptureBudgetMs")) && void 0 !== mr ? mr : Zr.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (xr = Tr("replayCaptureCostFloorMs")) && void 0 !== xr ? xr : Zr.captureFrameCostFloorMs,
              softwareEncoderPlatforms: Yr("replayEncoder", "software", "hardware", Zr.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: Yr("replayGrab", "videoFrame", "bitmap", Zr.videoFrameGrabPlatforms),
              streamGrabEngines: sr(Zr.streamGrabEngines),
              lowMemoryVideo: null === dr ? Zr.lowMemoryVideo : {
                ...Zr.lowMemoryVideo,
                maxFps: dr
              }
            }
          }(Wr.platformType) : rr.videoConfig && (gr = rr.videoConfig, Xr = Wr.platformType, {
            ...Vr[Xr],
            ...gr
          });
        var gr, Xr;
        const nr = (0, IW.e)(dr);
        this.videoConfig = dr && (0, IW.h)(dr), (0, eW.j)((0, IW.k)(nr) ? "video" : "dom_only", rr), this.manifest = new tr(rr.recordingId, rr.uploadToken, !Wr.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: rr.expiresAtMs - 6e4,
          onSend: rr => {
            var Wr;
            null === (Wr = this.journal) || void 0 === Wr || Wr.manifestSent(rr)
          },
          onListed: rr => {
            let {
              list: Wr,
              value: or
            } = rr;
            var mr, xr;
            if ("videoSegments" === Wr) null === (mr = this.video.uploads) || void 0 === mr || mr.listed(or.sequence, null !== (xr = or.parts) && void 0 !== xr ? xr : null);
            else if ("telemetrySegments" === Wr) {
              var Vr;
              null === (Vr = this.journal) || void 0 === Vr || Vr.telemetrySettled(or.sequence)
            } else {
              var Zr;
              null === (Zr = this.journal) || void 0 === Zr || Zr.domSettled(or.sequence)
            }
          }
        }), !Wr.dryRun && mo.e.supported && (this.journal = new VW(new mo.e, rr, this.manifest.contents, (0, Or.b)())), this.debug = function() {
          const rr = {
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
          return window.sessionReplayDebug = rr, rr
        }(), this.uploader = new bW(Zr, rr.uploadToken, {
          ...CW,
          maxBacklogBytes: sW[Wr.platformType],
          wait: AW
        }, {
          onUploaded: (rr, Wr) => {
            var or;
            this.debug.uploadedBytesByKind[rr.kind] = (null !== (or = this.debug.uploadedBytesByKind[rr.kind]) && void 0 !== or ? or : 0) + rr.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(rr.meta, Wr, rr.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (rr, Wr, or) => {
            var mr;
            if (console.warn(`Session replay dropped a ${rr.kind} segment: ${Wr}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === rr.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (mr = this.video.uploads) || void 0 === mr || mr.dropped(rr.meta);
            else if ("still" === rr.meta.type) this.stills.dropped(rr.meta);
            else if ("telemetry" === rr.meta.type && null !== or) {
              var xr;
              null === (xr = this.journal) || void 0 === xr || xr.telemetrySettled(or)
            } else if ("dom" === rr.meta.type && null !== or) {
              var Vr;
              null === (Vr = this.journal) || void 0 === Vr || Vr.domSettled(or)
            }
          },
          onStopped: rr => {
            this.stop(`uploads refused: ${rr}`)
          }
        }), this.stills = new jW(this.uploader, this.manifest, xr), this.pageExit = new ZW({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var rr, Wr;
            null === (rr = this.dom) || void 0 === rr || rr.cut(), null === (Wr = this.dom) || void 0 === Wr || Wr.cutAfterNextBatch()
          },
          postToWorker: rr => {
            this.video.postToWorker(rr)
          },
          writeEvent: rr => {
            this.telemetry.writeEvent(rr)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var rr;
            null === (rr = this.video.joiner) || void 0 === rr || rr.releaseAll()
          }
        }), this.video = new TW({
          recording: rr,
          videoConfig: this.videoConfig,
          joinerAccess: mr,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: Wr.dryRun ? {
            logStats: !0 === qr.g.getItem("replayLogStats")
          } : ur,
          platformType: Wr.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, nr);
        const Sr = Wr.dryRun ? function() {
          var rr;
          const Wr = null !== (rr = (0, Hr.i)() ? Jr.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== rr ? rr : qr.g.getItem("replayPostHogHost");
          return "string" === typeof Wr && Wr.length > 0 ? {
            apiHost: Wr,
            projectApiKey: "dry-run"
          } : null
        }() : rr.posthog;
        if (this.ownFpsMonitor = null === Sr ? new go.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, Rr.l.subscribe("sessionReplayLowFps", (rr => {
            let {
              low: Wr
            } = rr;
            this.isStopped || this.onLowFps(Wr)
          })), Rr.l.subscribe("sessionReplayStayProgress", (rr => {
            !this.isStopped && this.manifest.updateCurrentStay(rr) && this.manifest.sendSoon()
          })), Rr.l.subscribe("sessionReplayGameQuit", (rr => {
            let {
              reasons: Wr,
              gameName: or
            } = rr;
            Wr.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(or) && this.pageExit.sendManifest()
          })), null !== Wr.currentGame && (this.listStay(Wr.currentGame), Rr.l.Un("sessionReplayStayOpened", Wr.currentGame.gameNameWithVariation)), this.start(rr.expiresAtMs), this.dom = null, null !== Sr) {
          const or = new Fr(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: rr => this.isStopped || this.pageExit.isHiding || document.hidden && !rr
          }, this.journal, new ar.b, Wr.dryRun ? null : new Ir(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = or, (0, vW.c)({
            recording: rr,
            posthog: Sr,
            videoStatus: this.video.videoStatus,
            dryRun: Wr.dryRun,
            timelineJournal: this.journal,
            onDomBatch: rr => {
              or.add(rr)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.videoConfig) || void 0 === Wr ? void 0 : Wr.manifestIntervalMs) && void 0 !== rr ? rr : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(rr) {
        const {
          lobbyName: Wr,
          ...or
        } = rr;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Wr ? or : {
          ...or,
          lobbyName: Wr
        })
      }
      gameJoined(rr) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(rr), Rr.l.Un("sessionReplayStayOpened", rr.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(rr, Wr) {
        this.isStopped || (this.manifest.addCreatorGrant(rr, Wr), this.manifest.send())
      }
      onLowFps(rr) {
        this.lowFpsOpen = rr, rr && this.manifest.flagCurrentGame("lowFps")
      }
      start(rr) {
        const Wr = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var rr;
          this.flushTelemetry(), null === (rr = this.dom) || void 0 === rr || rr.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, rr - Date.now() - 6e4))), this.pageExit.listen(Wr), this.telemetry.attach((0, oo.e)(), (() => {
          var rr;
          null === (rr = this.video.capture) || void 0 === rr || rr.onAfterRender()
        }), (0, Zr.B)(this.recording));
        for (const or of ["error", "unhandledrejection"]) window.addEventListener(or, (rr => {
          (0, Wo.c)(rr) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: Wr
        });
        (0, IW.g)((() => {
          this.video.onCellular()
        }), Wr), null !== this.journal && (0, ro.c)(Wr)
      }
      stop(rr) {
        var Wr, or;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${rr}`), this.debug.stoppedReason = rr, this.lifetime.abort();
          for (const rr of this.timers) clearTimeout(rr);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, vW.l)(), this.telemetry.stop(), this.flushTelemetry(), null === (Wr = this.dom) || void 0 === Wr || Wr.cut(), null === (or = this.dom) || void 0 === or || or.close(), this.video.endVideo(), this.manifest.send(), (0, eW.j)("events_only", this.recording)
        }
      }
      onStateTick() {
        var rr, Wr;
        const or = this.video.canvasWatch.check();
        if (null === or) return;
        const {
          cssSize: mr
        } = this.video.canvasWatch, xr = dr.d.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (rr = or.backing) && void 0 !== rr ? rr : or.canvas,
          cssWidth: mr.width,
          cssHeight: mr.height,
          renderer: or.renderer,
          pingMs: xr,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= YW && this.flushTelemetry();
        const Vr = this.telemetry.sampleFps(),
          Zr = document.hidden ? null : Vr;
        if (null === (Wr = this.ownFpsMonitor) || void 0 === Wr || Wr.addSample(Zr, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: Zr,
            pingMs: xr
          }), null !== this.video.capture) {
          const {
            averageMs: rr,
            fps: Wr,
            grabPath: or
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: rr,
            budgetFps: Wr,
            grabPath: or
          }
        }
      }
      onSegmentUploaded(rr, Wr, or) {
        var mr;
        if ("video" === rr.type) null === (mr = this.video.uploads) || void 0 === mr || mr.landed(rr, Wr);
        else if ("still" === rr.type) this.stills.landed(rr);
        else if ("dom" === rr.type) {
          var xr;
          null === (xr = this.journal) || void 0 === xr || xr.domLanded(Wr, rr.chunk), this.manifest.addDomSegment({
            sequence: Wr,
            ...rr.chunk
          })
        } else {
          var Vr;
          null === (Vr = this.journal) || void 0 === Vr || Vr.telemetryLanded(Wr, or, rr.startMs, rr.endMs), this.manifest.addTelemetrySegment(Wr, rr.startMs, rr.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: rr,
          startMs: Wr,
          endMs: or
        } = this.telemetry.takeChunk(), mr = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: rr,
          meta: {
            type: "telemetry",
            startMs: Wr,
            endMs: or
          }
        });
        var xr;
        null !== mr && (null === (xr = this.journal) || void 0 === xr || xr.telemetryQueued(mr, rr, Wr, or));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  37373: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      h: () => xr,
      l: () => dr,
      o: () => Vr,
      q: () => Zr
    });
    const mr = 4194304,
      xr = 16777216,
      Vr = 25,
      Zr = 4096,
      dr = 8192
  },
  37367: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      d: () => Rr,
      h: () => xr,
      j: () => dr,
      k: () => Zr,
      o: () => Xr,
      q: () => gr,
      s: () => nr
    });
    var mr = or(37373);
    const xr = "/v1/part",
      Vr = "/v1/finish",
      Zr = "/v1/release",
      dr = "/v1/relay",
      Rr = mr.e,
      gr = 6e4,
      Xr = 15e3;

    function nr(rr) {
      return Math.ceil(rr / 16384 * 1e3)
    }
  },
  8731: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Cr,
      e: () => Ar
    });
    var mr = or(8738);
    const xr = 827609666,
      Vr = 2,
      Zr = 1,
      dr = 13,
      Rr = 1,
      gr = 2,
      Xr = 3,
      nr = 4,
      Sr = 5,
      Er = 7,
      Br = 19,
      Nr = 6,
      Ur = 7,
      zr = 7,
      Dr = 1,
      pr = 2,
      Kr = 4,
      Lr = 65535,
      lr = 10,
      Qr = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Fr = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function ar(rr) {
      return Math.max(0, Math.min(Lr, Math.round(rr)))
    }
    class Cr {
      constructor(rr) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(rr)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - dr
      }
      writeFrame(rr, Wr) {
        this.reserve(Er);
        const or = this.view,
          mr = this.length;
        or.setUint8(mr, Rr), or.setUint32(mr + 1, this.timeUnits(rr), !0), or.setUint16(mr + 5, ar(100 * Wr), !0), this.length += Er
      }
      writeState(rr, Wr) {
        this.reserve(Br);
        const or = this.view,
          mr = this.length;
        or.setUint8(mr, gr), or.setUint32(mr + 1, this.timeUnits(rr), !0), or.setUint16(mr + 5, ar(Wr.backingWidth), !0), or.setUint16(mr + 7, ar(Wr.backingHeight), !0), or.setUint16(mr + 9, ar(Wr.cssWidth), !0), or.setUint16(mr + 11, ar(Wr.cssHeight), !0), or.setUint16(mr + 13, ar(100 * Wr.devicePixelRatio), !0), or.setUint8(mr + 15, Qr.indexOf(Wr.renderer)), or.setUint16(mr + 16, null === Wr.pingMs ? Lr : ar(Math.min(Wr.pingMs, Lr - 1)), !0), or.setUint8(mr + 18, (Wr.hidden ? 1 : 0) | (7 & Wr.qualityLevel) << 1), this.length += Br
      }
      writeEvent(rr, Wr) {
        this.reserve(Nr);
        const or = this.length;
        this.view.setUint8(or, Xr), this.view.setUint32(or + 1, this.timeUnits(rr), !0), this.view.setUint8(or + 5, Fr.indexOf(Wr)), this.length += Nr
      }
      writeActions(rr, Wr) {
        this.reserve(Ur);
        const or = this.length;
        this.view.setUint8(or, nr), this.view.setUint32(or + 1, this.timeUnits(rr), !0), this.view.setUint16(or + 5, Wr, !0), this.length += Ur
      }
      writeKey(rr, Wr, or, mr, xr) {
        this.reserve(zr);
        const Vr = this.length;
        this.view.setUint8(Vr, Sr), this.view.setUint32(Vr + 1, this.timeUnits(rr), !0), this.view.setUint8(Vr + 5, Wr), this.view.setUint8(Vr + 6, (or ? Dr : 0) | (mr ? pr : 0) | (xr ? Kr : 0)), this.length += zr
      }
      takeChunk(rr) {
        const Wr = this.buffer.slice(0, this.length);
        return this.startChunk(rr), Wr
      }
      startChunk(rr) {
        this.baseEpochMs = rr, this.view.setUint32(0, xr, !0), this.view.setUint8(4, Vr), this.view.setFloat64(5, rr, !0), this.length = dr
      }
      timeUnits(rr) {
        return Math.max(0, Math.round((rr - this.baseEpochMs) * lr))
      }
      reserve(rr) {
        if (this.length + rr <= this.buffer.byteLength) return;
        const Wr = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(Wr).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = Wr, this.view = new DataView(Wr)
      }
    }

    function Ar(rr) {
      const Wr = new DataView(rr),
        or = rr.byteLength < dr ? 0 : Wr.getUint8(4);
      if (or < Zr || or > Vr || Wr.getUint32(0, !0) !== xr) throw new Error(`Not a version ${Zr}-${Vr} replay telemetry chunk`);
      const ar = Wr.getFloat64(5, !0),
        Cr = {
          baseEpochMs: ar,
          inputRecorded: or >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        Ar = rr => ar + Wr.getUint32(rr, !0) / lr;
      let fr = dr;
      for (; fr < rr.byteLength;) {
        const rr = Wr.getUint8(fr);
        if (rr === Rr) Cr.frames.push({
          atMs: Ar(fr + 1),
          cpuFrameMs: Wr.getUint16(fr + 5, !0) / 100
        }), fr += Er;
        else if (rr === gr) {
          var wr;
          const rr = Wr.getUint16(fr + 16, !0),
            or = Wr.getUint8(fr + 18);
          Cr.states.push({
            atMs: Ar(fr + 1),
            backingWidth: Wr.getUint16(fr + 5, !0),
            backingHeight: Wr.getUint16(fr + 7, !0),
            cssWidth: Wr.getUint16(fr + 9, !0),
            cssHeight: Wr.getUint16(fr + 11, !0),
            devicePixelRatio: Wr.getUint16(fr + 13, !0) / 100,
            renderer: null !== (wr = Qr[Wr.getUint8(fr + 15)]) && void 0 !== wr ? wr : "unknown",
            pingMs: rr === Lr ? null : rr,
            hidden: 1 === (1 & or),
            qualityLevel: or >> 1 & 7
          }), fr += Br
        } else if (rr === Xr) {
          var Or;
          Cr.events.push({
            atMs: Ar(fr + 1),
            event: null !== (Or = Fr[Wr.getUint8(fr + 5)]) && void 0 !== Or ? Or : "none"
          }), fr += Nr
        } else if (rr === nr && Cr.inputRecorded) Cr.actions.push({
          atMs: Ar(fr + 1),
          bits: Wr.getUint16(fr + 5, !0)
        }), fr += Ur;
        else {
          if (rr !== Sr || !Cr.inputRecorded) throw new Error(`Unknown replay telemetry record type ${rr} at byte ${fr}`);
          {
            var kr;
            const rr = Wr.getUint8(fr + 6);
            Cr.keys.push({
              atMs: Ar(fr + 1),
              code: null !== (kr = mr.b[Wr.getUint8(fr + 5)]) && void 0 !== kr ? kr : mr.b[0],
              down: 0 !== (rr & Dr),
              bound: 0 !== (rr & pr),
              inPlay: 0 !== (rr & Kr)
            }), fr += zr
          }
        }
      }
      return Cr
    }
  },
  39525: rr => {
    rr.exports = function(rr, Wr, or, mr) {
      var xr = self || window;
      try {
        try {
          var Vr;
          try {
            Vr = new xr.Blob([rr])
          } catch (gr) {
            (Vr = new(xr.BlobBuilder || xr.WebKitBlobBuilder || xr.MozBlobBuilder || xr.MSBlobBuilder)).append(rr), Vr = Vr.getBlob()
          }
          var Zr = xr.URL || xr.webkitURL,
            dr = Zr.createObjectURL(Vr),
            Rr = new xr[Wr](dr, or);
          return Zr.revokeObjectURL(dr), Rr
        } catch (gr) {
          return new xr[Wr]("data:application/javascript,".concat(encodeURIComponent(rr)), or)
        }
      } catch (gr) {
        if (!mr) throw Error("Inline worker is not supported");
        return new xr[Wr](mr, or)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);