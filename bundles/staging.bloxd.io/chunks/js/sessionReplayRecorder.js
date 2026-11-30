export const id = 65;
export const ids = [65];
export const modules = {
  41821: (ss, Qs, fs) => {
    function Ts() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function ws(ss) {
      return ss instanceof Uint8Array && (!Ts() || !Buffer.isBuffer(ss))
    }

    function Ds(ss) {
      return ss instanceof ArrayBuffer
    }

    function Ks(ss) {
      return !!Ts() && Buffer.isBuffer(ss)
    }
    var ls = fs(41823).d,
      Fs = fs(41832).e,
      vs = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Qs.b = function(ss) {
      if (!ws(ss) && !Ds(ss) && !Ks(ss)) throw new TypeError(vs);
      var Qs = !1,
        fs = !1;
      ws(ss) ? Qs = !0 : Ds(ss) && (fs = !0, ss = new Uint8Array(ss));
      var Ts, ls, Us, Hs = new Fs(ss),
        as = Hs.maxCompressedLength();
      if (Qs ? (Ts = new Uint8Array(as), Us = Hs.compressToBuffer(Ts)) : fs ? (Ts = new ArrayBuffer(as), ls = new Uint8Array(Ts), Us = Hs.compressToBuffer(ls)) : (Ts = Buffer.alloc(as), Us = Hs.compressToBuffer(Ts)), !Ts.slice) {
        var Bs = new Uint8Array(Array.prototype.slice.call(Ts, 0, Us));
        if (Qs) return Bs;
        if (fs) return Bs.buffer;
        throw new Error("Not implemented")
      }
      return Ts.slice(0, Us)
    }
  },
  41832: (ss, Qs) => {
    var fs = new Array(15);

    function Ts(ss, Qs) {
      return 506832829 * ss >>> Qs
    }

    function ws(ss, Qs) {
      return ss[Qs] + (ss[Qs + 1] << 8) + (ss[Qs + 2] << 16) + (ss[Qs + 3] << 24)
    }

    function Ds(ss, Qs, fs) {
      return ss[Qs] === ss[fs] && ss[Qs + 1] === ss[fs + 1] && ss[Qs + 2] === ss[fs + 2] && ss[Qs + 3] === ss[fs + 3]
    }

    function Ks(ss, Qs, fs, Ts, ws) {
      return fs <= 60 ? (Ts[ws] = fs - 1 << 2, ws += 1) : fs < 256 ? (Ts[ws] = 240, Ts[ws + 1] = fs - 1, ws += 2) : (Ts[ws] = 244, Ts[ws + 1] = fs - 1 & 255, Ts[ws + 2] = fs - 1 >>> 8, ws += 3),
        function(ss, Qs, fs, Ts, ws) {
          var Ds;
          for (Ds = 0; Ds < ws; Ds++) fs[Ts + Ds] = ss[Qs + Ds]
        }(ss, Qs, Ts, ws, fs), ws + fs
    }

    function ls(ss, Qs, fs, Ts) {
      return Ts < 12 && fs < 2048 ? (ss[Qs] = 1 + (Ts - 4 << 2) + (fs >>> 8 << 5), ss[Qs + 1] = 255 & fs, Qs + 2) : (ss[Qs] = 2 + (Ts - 1 << 2), ss[Qs + 1] = 255 & fs, ss[Qs + 2] = fs >>> 8, Qs + 3)
    }

    function Fs(ss, Qs, fs, Ts) {
      for (; Ts >= 68;) Qs = ls(ss, Qs, fs, 64), Ts -= 64;
      return Ts > 64 && (Qs = ls(ss, Qs, fs, 60), Ts -= 60), ls(ss, Qs, fs, Ts)
    }

    function vs(ss, Qs, ls, vs, Us) {
      for (var Hs = 1; 1 << Hs <= ls && Hs <= 14;) Hs += 1;
      var as = 32 - (Hs -= 1);
      "undefined" === typeof fs[Hs] && (fs[Hs] = new Uint16Array(1 << Hs));
      var Bs, Os = fs[Hs];
      for (Bs = 0; Bs < Os.length; Bs++) Os[Bs] = 0;
      var As, Ms, ys, es, ns, Ns, cs, Gs, Cs, ks, hs = Qs + ls,
        Zs = Qs,
        Ls = Qs,
        ds = !0;
      if (ls >= 15)
        for (As = hs - 15, ys = Ts(ws(ss, Qs += 1), as); ds;) {
          Ns = 32, es = Qs;
          do {
            if (Ms = ys, cs = Ns >>> 5, Ns += 1, es = (Qs = es) + cs, Qs > As) {
              ds = !1;
              break
            }
            ys = Ts(ws(ss, es), as), ns = Zs + Os[Ms], Os[Ms] = Qs - Zs
          } while (!Ds(ss, Qs, ns));
          if (!ds) break;
          Us = Ks(ss, Ls, Qs - Ls, vs, Us);
          do {
            for (Gs = Qs, Cs = 4; Qs + Cs < hs && ss[Qs + Cs] === ss[ns + Cs];) Cs += 1;
            if (Qs += Cs, Us = Fs(vs, Us, Gs - ns, Cs), Ls = Qs, Qs >= As) {
              ds = !1;
              break
            }
            Os[Ts(ws(ss, Qs - 1), as)] = Qs - 1 - Zs, ns = Zs + Os[ks = Ts(ws(ss, Qs), as)], Os[ks] = Qs - Zs
          } while (Ds(ss, Qs, ns));
          if (!ds) break;
          ys = Ts(ws(ss, Qs += 1), as)
        }
      return Ls < hs && (Us = Ks(ss, Ls, hs - Ls, vs, Us)), Us
    }

    function Us(ss) {
      this.array = ss
    }
    Us.prototype.maxCompressedLength = function() {
      var ss = this.array.length;
      return 32 + ss + Math.floor(ss / 6)
    }, Us.prototype.compressToBuffer = function(ss) {
      var Qs, fs = this.array,
        Ts = fs.length,
        ws = 0,
        Ds = 0;
      for (Ds = function(ss, Qs, fs) {
          do {
            Qs[fs] = 127 & ss, (ss >>>= 7) > 0 && (Qs[fs] += 128), fs += 1
          } while (ss > 0);
          return fs
        }(Ts, ss, Ds); ws < Ts;) Ds = vs(fs, ws, Qs = Math.min(Ts - ws, 65536), ss, Ds), ws += Qs;
      return Ds
    }, Qs.e = Us
  },
  41823: (ss, Qs) => {
    var fs = [0, 255, 65535, 16777215, 4294967295];

    function Ts(ss, Qs, fs, Ts, ws) {
      var Ds;
      for (Ds = 0; Ds < ws; Ds++) fs[Ts + Ds] = ss[Qs + Ds]
    }

    function ws(ss, Qs, fs, Ts) {
      var ws;
      for (ws = 0; ws < Ts; ws++) ss[Qs + ws] = ss[Qs - fs + ws]
    }

    function Ds(ss) {
      this.array = ss, this.pos = 0
    }
    Ds.prototype.readUncompressedLength = function() {
      for (var ss, Qs, fs = 0, Ts = 0; Ts < 32 && this.pos < this.array.length;) {
        if (ss = this.array[this.pos], this.pos += 1, (Qs = 127 & ss) << Ts >>> Ts !== Qs) return -1;
        if (fs |= Qs << Ts, ss < 128) return fs;
        Ts += 7
      }
      return -1
    }, Ds.prototype.uncompressToBuffer = function(ss) {
      for (var Qs, Ds, Ks, ls, Fs = this.array, vs = Fs.length, Us = this.pos, Hs = 0; Us < Fs.length;)
        if (Qs = Fs[Us], Us += 1, 0 === (3 & Qs)) {
          if ((Ds = 1 + (Qs >>> 2)) > 60) {
            if (Us + 3 >= vs) return !1;
            Ks = Ds - 60, Ds = 1 + ((Ds = Fs[Us] + (Fs[Us + 1] << 8) + (Fs[Us + 2] << 16) + (Fs[Us + 3] << 24)) & fs[Ks]), Us += Ks
          }
          if (Us + Ds > vs) return !1;
          Ts(Fs, Us, ss, Hs, Ds), Us += Ds, Hs += Ds
        } else {
          switch (3 & Qs) {
            case 1:
              Ds = 4 + (Qs >>> 2 & 7), ls = Fs[Us] + (Qs >>> 5 << 8), Us += 1;
              break;
            case 2:
              if (Us + 1 >= vs) return !1;
              Ds = 1 + (Qs >>> 2), ls = Fs[Us] + (Fs[Us + 1] << 8), Us += 2;
              break;
            case 3:
              if (Us + 3 >= vs) return !1;
              Ds = 1 + (Qs >>> 2), ls = Fs[Us] + (Fs[Us + 1] << 8) + (Fs[Us + 2] << 16) + (Fs[Us + 3] << 24), Us += 4
          }
          if (0 === ls || ls > Hs) return !1;
          ws(ss, Hs, ls, Ds), Hs += Ds
        } return !0
    }, Qs.d = Ds
  },
  41807: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      SessionReplayRecorder: () => Tf
    });
    const Ts = {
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
      ws = {
        ...Ts,
        maxFps: 15,
        bitrate: 5e5,
        maxMacroblocks: 2040,
        captureBudgetMsPerSecond: 60,
        skipLowMemoryDevices: !0
      },
      Ds = {
        desktop: Ts,
        mobile: ws,
        tablet: ws
      };
    var Ks = fs(4028),
      ls = fs(28),
      Fs = fs(35707),
      vs = fs(4886);
    const Us = [2, 4, 9, 3],
      Hs = vs.g,
      as = [Hs.MouseInteraction, Hs.MouseMove, Hs.TouchMove],
      Bs = [Hs.MouseMove, Hs.MouseInteraction, Hs.Scroll, Hs.ViewportResize, Hs.Input, Hs.TouchMove, Hs.MediaInteraction, Hs.Drag],
      Os = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function As(ss) {
      if ("object" !== typeof ss || null === ss || Array.isArray(ss)) return !1;
      const Qs = ss.timestamp;
      return "number" === typeof Qs && Qs > 0 && Qs <= 864e13
    }

    function Ms(ss) {
      var Qs;
      return ss.type === vs.d.IncrementalSnapshot ? null === (Qs = ss.data) || void 0 === Qs ? void 0 : Qs.source : void 0
    }
    class ys {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(ss) {
        this.eventCount++;
        const Qs = Ms(ss);
        this.timestamps.push(ss.timestamp), this.active.push(function(ss) {
          var Qs;
          return Bs.includes(Ms(ss)) || ss.type === vs.d.Custom && (null === (Qs = ss.data) || void 0 === Qs ? void 0 : Qs.tag) === vs.n.active
        }(ss));
        const fs = function(ss) {
          var Qs;
          const fs = ss.data;
          if (ss.type === vs.d.Custom && "$json_ld" === (null === fs || void 0 === fs ? void 0 : fs.tag)) return;
          const Ts = "string" === typeof(null === fs || void 0 === fs ? void 0 : fs.href) ? fs.href.trim() : void 0,
            ws = "string" === typeof(null === fs || void 0 === fs || null === (Qs = fs.payload) || void 0 === Qs ? void 0 : Qs.href) ? fs.payload.href.trim() : void 0;
          return Ts || ws || void 0
        }(ss);
        fs && this.addUrl(fs), Qs === Hs.MouseInteraction && Us.includes(ss.data.type) && this.clickCount++, Qs === Hs.Input && this.keypressCount++, as.includes(Qs) && this.mouseActivityCount++;
        const Ts = ss.data;
        if (ss.type === vs.d.Plugin && "rrweb/console@1" === (null === Ts || void 0 === Ts ? void 0 : Ts.plugin)) {
          var ws;
          const ss = Os.get(null === (ws = Ts.payload) || void 0 === ws ? void 0 : ws.level);
          "warn" === ss ? this.consoleWarnCount++ : "error" === ss ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(ss) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: ss,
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
      addUrl(ss) {
        const Qs = ss.slice(0, Fs.n);
        this.firstUrl ??= Qs, this.urls.size < Fs.j && !this.urls.has(Qs) && this.urlsLength + Qs.length <= Fs.i && (this.urls.add(Qs), this.urlsLength += Qs.length)
      }
      activeMs() {
        var ss;
        const Qs = this.timestamps.map(((ss, Qs) => Qs)).sort(((ss, Qs) => this.timestamps[ss] - this.timestamps[Qs]));
        let fs = 0,
          Ts = null,
          ws = 0;
        for (const Ks of Qs) {
          const ss = this.timestamps[Ks],
            Qs = this.active[Ks],
            ls = !Ts || Qs && !Ts.isActive || Ts.isActive && ws + 5e3 < ss;
          var Ds;
          if (ws = Qs ? ss : ws, ls) null !== (Ds = Ts) && void 0 !== Ds && Ds.isActive && (fs += Math.max(1, Ts.end - Ts.start)), Ts = {
            start: ss,
            end: ss,
            isActive: Qs
          };
          else Ts.end = ss
        }
        return null !== (ss = Ts) && void 0 !== ss && ss.isActive && (fs += Math.max(1, Ts.end - Ts.start)), Math.floor(fs)
      }
    }
    const es = Fs.e / 3;
    class ns {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = ss, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new ys, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get yH() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(ss) {
        const Qs = ss.events.filter(As),
          fs = Qs.map((Qs => JSON.stringify([ss.windowId, Qs]) + "\n"));
        if (0 === fs.length) return [];
        const Ts = [],
          ws = fs.reduce(((ss, Qs) => ss + Qs.length), 0);
        !this.yH && this.chars + ws > this.chunkChars && Ts.push(this.finish());
        let Ds = !1;
        return Qs.forEach(((ss, Qs) => {
          const ws = fs[Qs];
          !this.yH && this.chars + ws.length > this.chunkChars && (Ts.push(this.finish()), Ds = !1), Ds || (this.counter.addMessage(), Ds = !0), this.counter.addEvent(ss), this.lines.push(ws), this.chars += ws.length, this.startMs = Math.min(this.startMs, ss.timestamp), this.endMs = Math.max(this.endMs, ss.timestamp), this.holdsSnapshot ||= ss.type === vs.d.FullSnapshot || ss.type === vs.d.Meta
        })), Ts.filter((ss => null !== ss))
      }
      finish() {
        if (this.yH) return null;
        const {
          startMs: ss,
          endMs: Qs,
          counter: fs,
          holdsSnapshot: Ts,
          chunkIndex: ws,
          tailedChars: Ds
        } = this, Ks = {
          text: this.lines.join(""),
          startMs: ss,
          endMs: Qs,
          counter: fs,
          holdsSnapshot: Ts,
          chunkIndex: ws,
          tailedChars: Ds
        };
        return this.reset(), Ks
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > es) return null;
        const ss = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, ss
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new ys, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function Ns(ss) {
      let {
        text: Qs
      } = ss;
      return Qs.length <= es
    }

    function cs(ss) {
      const {
        text: Qs,
        startMs: fs,
        endMs: Ts,
        counter: ws,
        chunkIndex: Ds,
        tailedChars: Ks
      } = ss;
      return Ks !== Qs.length && Ns(ss) ? {
        chunkIndex: Ds,
        fromChar: Ks,
        text: Qs.slice(Ks),
        startMs: fs,
        endMs: Ts,
        summary: ws.finish(0)
      } : null
    }

    function Gs(ss, Qs) {
      let {
        startMs: fs,
        endMs: Ts,
        counter: ws,
        holdsSnapshot: Ds
      } = ss, {
        bytes: Ks,
        inflatedBytes: ls
      } = Qs;
      return Ks.byteLength > Fs.d || ls > Fs.e ? (console.warn(`Session replay: dropped a ${ls}-byte page recording chunk, over the size limits`), null) : {
        bytes: Ks,
        startMs: fs,
        endMs: Ts,
        summary: ws.finish(ls),
        holdsSnapshot: Ds
      }
    }
    var Cs = fs(41813);
    class ks {
      constructor(ss, Qs, fs, Ts) {
        this.uploader = ss, this.timing = Qs, this.journal = fs, this.packer = Ts, this.writer = new ns, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(ss) {
        this.pack(this.writer.add(ss)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const Qs = this.journal;
        null === Qs || null !== this.tailTimer || this.writer.yH || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const ss = this.writer.takeTail();
          null !== ss && Qs.domTail(ss)
        }), 3e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const ss = this.writer.finish();
        this.pack(null === ss ? [] : [ss])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.yH) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const ss = this.packing[this.packing.length - 1];
        return void 0 !== ss ? new Promise((Qs => {
          const fs = ss.onQueued;
          ss.onQueued = () => {
            null === fs || void 0 === fs || fs(), Qs()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(ss) {
        const Qs = ss.filter((ss => {
            const Qs = function(ss) {
              let {
                text: Qs
              } = ss;
              return Qs.length <= Fs.e || (console.warn(`Session replay: dropped a page recording chunk of ${Qs.length} characters, over the size limits`), !1)
            }(ss);
            var fs;
            Qs || (null === (fs = this.journal) || void 0 === fs || fs.domTailDropped(ss.chunkIndex));
            return Qs
          })),
          fs = this.journalWorks() && Qs.every((ss => Ns(ss))) && this.packing.every((ss => ss.journalled));
        if (this.timing.packsNow(fs)) {
          for (const ss of Qs) this.packing.push({
            text: ss,
            packed: null,
            journalled: this.tailHolds(ss)
          });
          for (const ss of [...this.packing]) this.packHere(ss);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const Ts of Qs) {
          const ss = null === this.journal ? null : cs(Ts);
          null !== ss && this.journal.domTail(ss);
          const Qs = {
            text: Ts,
            packed: null,
            journalled: this.tailHolds(Ts)
          };
          this.packing.push(Qs), this.packer.pack(Ts.text).then((ss => {
            Qs.packed = ss, this.queuePacked()
          }), (() => {
            this.packHere(Qs), this.queuePacked()
          }))
        }
      }
      packHere(ss) {
        const Qs = this.packing.indexOf(ss);
        if (!(Qs < 0)) try {
          ss.packed ??= (0, Cs.e)(ss.text.text)
        } catch (ws) {
          var fs, Ts;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", ws), this.packing.splice(Qs, 1), null === (fs = this.journal) || void 0 === fs || fs.domTailDropped(ss.text.chunkIndex), null === (Ts = ss.onQueued) || void 0 === Ts || Ts.call(ss)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(ss) {
        return this.journalWorks() && Ns(ss)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: ss,
            packed: Qs,
            onQueued: fs
          } = this.packing.shift();
          this.enqueue(ss.chunkIndex, Gs(ss, Qs)), null === fs || void 0 === fs || fs()
        }
      }
      enqueue(ss, Qs) {
        var fs;
        if (null === Qs) return void(null === (fs = this.journal) || void 0 === fs || fs.domTailDropped(ss));
        const {
          startMs: Ts,
          endMs: ws,
          summary: Ds,
          holdsSnapshot: Ks
        } = Qs, ls = Qs.bytes.buffer, Fs = {
          startMs: Ts,
          endMs: ws,
          byteLength: ls.byteLength,
          summary: Ds
        }, vs = this.uploader.enqueue({
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: ls,
          meta: {
            type: "dom",
            chunk: Fs
          },
          dropLast: Ks
        });
        var Us, Hs;
        null === vs ? null === (Us = this.journal) || void 0 === Us || Us.domTailDropped(ss) : null === (Hs = this.journal) || void 0 === Hs || Hs.domQueued(vs, ls, Fs, ss)
      }
    }
    var hs = fs(41835);
    var Zs = fs(41838),
      Ls = fs(4284),
      ds = fs(101),
      ts = fs(106),
      rs = fs(34),
      us = fs(5756);
    const Is = {
      logStats: !1
    };

    function ps(ss) {
      const Qs = rs.k.getItem(ss);
      return "number" === typeof Qs && Number.isFinite(Qs) ? Qs : null
    }

    function xs(ss, Qs, fs, Ts) {
      const ws = rs.k.getItem(ss);
      return ws === Qs ? [(0, ds.getOperatingSystem)()] : ws === fs ? [] : Ts
    }

    function qs(ss) {
      const Qs = rs.k.getItem("replayGrab");
      return "stream" === Qs ? [(0, Ls.e)()] : "videoFrame" === Qs || "bitmap" === Qs ? [] : ss
    }
    var ms = fs(35698),
      is = fs(1284),
      Vs = fs(41847),
      Es = fs(41855),
      zs = fs(41864);

    function Ys(ss) {
      return `replayJoiner/${ss}`
    }
    class gs {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vs.c;
        this.baseUrl = ss, this.keepalive = Qs
      }
      postPart(ss, Qs) {
        const fs = (0, Es.i)(ss, Qs),
          Ts = ms.n + (0, ms.q)(fs.size);
        return this.post(ms.g, fs, fs.size, Ts, ss.sequence)
      }
      finish(ss) {
        const Qs = JSON.stringify(ss);
        return this.post(ms.c, Qs, (0, Vs.d)(Qs), 2 * ms.n, ss.sequence)
      }
      release(ss) {
        return !this.keepalive.isInFlight(Ys(ss.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${ms.l}`, JSON.stringify(ss))
      }
      async post(ss, Qs, fs, Ts, ws) {
        const Ds = `${this.baseUrl}${ss}`,
          Ks = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Qs,
            signal: (0, is.r)(Ts)
          },
          ls = fs <= Vs.b ? await this.keepalive.fetch(Ds, Ks, fs, Ys(ws)) : await fetch(Ds, Ks);
        if (!ls.ok) throw new zs.b(`Part joiner ${ss} failed with ${ls.status}`, ls.status);
        return await ls.json()
      }
    }

    function bs(ss) {
      return {
        releaseUrl: `${ss.url}${ms.l}`,
        token: ss.token,
        relay: {
          url: `${ss.url}${ms.h}`,
          maxBytes: ms.d
        }
      }
    }
    var Ws = fs(7662),
      Xs = fs(41867),
      Rs = fs(41876),
      Ps = fs(41881);

    function os() {
      return (0, Zs.c)().manifestUrl
    }
    const Ss = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class sQ {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = Qs, this.sendEnabled = fs, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Ss,
          ...Ts
        };
        const ws = Math.round((0, Xs.e)());
        this.manifest = {
          recordingId: ss,
          startedAtMs: ws,
          endedAtMs: ws,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(ss, Qs, fs) {
        const Ts = {
            sequence: ss,
            ...Qs,
            startMs: Math.round(Qs.startMs),
            endMs: Math.round(Qs.endMs),
            ...null === fs ? {} : {
              parts: fs
            }
          },
          ws = this.manifest.videoSegments.findIndex((Qs => Qs.sequence === ss)); - 1 === ws ? this.manifest.videoSegments.push(Ts) : this.manifest.videoSegments[ws] = Ts, this.sendSoon()
      }
      setStill(ss, Qs) {
        var fs, Ts;
        ss > (null !== (fs = null === (Ts = this.manifest.still) || void 0 === Ts ? void 0 : Ts.atMs) && void 0 !== fs ? fs : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(ss),
          sequence: Qs
        }, this.sendSoon())
      }
      addTelemetrySegment(ss, Qs, fs) {
        this.manifest.telemetrySegments.push({
          sequence: ss,
          startMs: Math.round(Qs),
          endMs: Math.round(fs)
        }), this.sendSoon()
      }
      addDomSegment(ss) {
        this.pendingDom.add(ss), this.sendSoon()
      }
      addCreatorGrant(ss, Qs) {
        this.creatorGrants.set(ss, Qs)
      }
      gameJoined(ss) {
        this.gameLeft(), this.manifest.games.push({
          ...ss,
          joinedAtMs: Math.round((0, Xs.e)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(ss) {
        const Qs = this.manifest.games.at(-1);
        return !(!Qs || (null === ss ? null !== Qs.leftAtMs : Qs.gameNameWithVariation !== ss)) && (Qs.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(ss) {
        const Qs = this.manifest.games.at(-1);
        Qs && null === Qs.leftAtMs && (Qs[ss] = !0)
      }
      updateCurrentStay(ss) {
        var Qs, fs, Ts;
        const ws = this.manifest.games.at(-1);
        if (!ws || null !== ws.leftAtMs) return !1;
        const Ds = (0, Ws.n)(ws.furthestStep, ss.furthestStep),
          Ks = Math.max(null !== (Qs = ws.unboundKeyPresses) && void 0 !== Qs ? Qs : 0, null !== (fs = ss.unboundKeyPresses) && void 0 !== fs ? fs : 0);
        return (Ds !== ws.furthestStep || Ks !== (null !== (Ts = ws.unboundKeyPresses) && void 0 !== Ts ? Ts : 0)) && (void 0 !== Ds && (ws.furthestStep = Ds), Ks > 0 && (ws.unboundKeyPresses = Ks), !0)
      }
      gameLeft() {
        const ss = this.manifest.games.at(-1);
        ss && null === ss.leftAtMs && (ss.leftAtMs = Math.round((0, Xs.e)()))
      }
      sendSoon() {
        this.schedule(this.options.sendIntervalMs, (() => []))
      }
      sendShortly(ss) {
        this.schedule(1e3, ss)
      }
      send() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var Qs;
        if (this.sending) return void(this.queuedSend = QQ(null !== (Qs = this.queuedSend) && void 0 !== Qs ? Qs : [], ss));
        const fs = this.prepareSend(ss);
        null !== fs && (this.sending = !0, this.postInTurn(fs).then((ss => {
          this.sending = !1, this.retries = "retryLater" === ss ? this.retries + 1 : 0;
          const Qs = this.queuedSend;
          null !== Qs ? (this.queuedSend = null, this.send(Qs)) : "retryLater" === ss && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: fs
          }
          of null !== (Qs = this.prepareSend(ss)) && void 0 !== Qs ? Qs : []) {
          var Qs;
          Vs.c.sendBeacon(os(), JSON.stringify(fs)) || (0, Rs.d)(os(), fs)
        }
      }
      async postInTurn(ss) {
        for (const {
            request: Qs,
            items: fs
          }
          of ss) {
          const ss = await (0, Rs.d)(os(), Qs);
          if ("retryLater" === ss) return ss;
          for (const Qs of fs) Qs.ack("uploaded" === ss);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(ss, Qs) {
        const fs = Date.now() + ss;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= fs) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const Ts = setTimeout((() => {
          this.send(Qs())
        }), ss);
        this.sendTimer = {
          timer: Ts,
          dueMs: fs
        }
      }
      prepareSend(ss) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, Xs.e)());
        const Qs = this.pendingItems(ss);
        this.options.onSend({
          ...this.manifest,
          games: Qs.flatMap((ss => "games" === ss.list ? [ss.value] : []))
        });
        const {
          recordingId: fs,
          startedAtMs: Ts,
          endedAtMs: ws,
          still: Ds
        } = this.manifest, Ks = {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: fs,
            startedAtMs: Ts,
            endedAtMs: ws,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === Ds ? {} : {
              still: Ds
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        };
        return (0, Ps.c)(Ks, Qs)
      }
      pendingItems(ss) {
        const Qs = [];
        for (const Ts of this.creatorGrants.values()) this.ackedGrants.has(Ts) || Qs.push({
          list: "creatorGrants",
          value: Ts,
          ack: () => {
            this.ackedGrants.add(Ts)
          }
        });
        for (const Ts of this.manifest.games) {
          const ss = JSON.stringify(Ts);
          this.ackedGames.get(Ts) !== ss && Qs.push({
            list: "games",
            value: {
              ...Ts
            },
            ack: () => {
              this.ackedGames.set(Ts, ss)
            }
          })
        }
        for (const Ts of this.manifest.videoSegments) this.ackedVideo.get(Ts.sequence) !== Ts && Qs.push({
          list: "videoSegments",
          value: Ts,
          ack: ss => {
            this.ackedVideo.set(Ts.sequence, Ts), ss && this.options.onListed({
              list: "videoSegments",
              value: Ts
            })
          }
        });
        const fs = new Set;
        for (const Ts of this.manifest.telemetrySegments) fs.add(Ts.sequence), this.ackedTelemetry.has(Ts) || Qs.push({
          list: "telemetrySegments",
          value: Ts,
          ack: ss => {
            this.ackedTelemetry.add(Ts), ss && this.options.onListed({
              list: "telemetrySegments",
              value: Ts
            })
          }
        });
        for (const Ts of this.pendingDom) Qs.push({
          list: "domSegments",
          value: Ts,
          ack: ss => {
            this.pendingDom.delete(Ts), ss && this.options.onListed({
              list: "domSegments",
              value: Ts
            })
          }
        });
        for (const Ts of QQ([], ss)) fs.has(Ts.sequence) || Qs.push({
          list: "telemetrySegments",
          value: Ts,
          ack: () => {}
        });
        return Qs
      }
    }

    function QQ(ss, Qs) {
      const fs = [...ss];
      for (const Ts of Qs) fs.some((ss => ss.sequence === Ts.sequence)) || fs.push({
        sequence: Ts.sequence,
        startMs: Math.round(Ts.startMs),
        endMs: Math.round(Ts.endMs)
      });
      return fs
    }
    var fQ = fs(41845),
      TQ = fs(5763);

    function wQ(ss) {
      return {
        ...ss,
        videoSegments: [],
        telemetrySegments: [],
        games: ss.games.map((ss => ({
          ...ss
        })))
      }
    }
    class DQ {
      constructor(ss, Qs, fs, Ts) {
        var ws;
        this.journal = ss, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: Qs.recordingId,
          uploadToken: Qs.uploadToken,
          expiresAtMs: Qs.expiresAtMs,
          nextVideoSequence: 0,
          manifest: wQ(fs),
          endpoints: Ts,
          lateUploadUntilMs: Qs.expiresAtMs + fQ.c,
          ...void 0 === Qs.partJoiner ? {} : {
            partJoiner: bs(Qs.partJoiner)
          }
        }, null === (ws = navigator.locks) || void 0 === ws || ws.request((0, TQ.r)(Qs.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(ss) {
        this.record.manifest = wQ(ss), this.putRecording()
      }
      videoQueued(ss, Qs) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, Qs + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), ss, Qs)
      }
      videoPartLanded(ss, Qs, fs) {
        this.landedVideo.set(ss, {
          segmentId: ss,
          ...Qs
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: ss,
          ...Qs
        }, fs)
      }
      telemetryQueued(ss, Qs, fs, Ts) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ss,
          startMs: fs,
          endMs: Ts,
          bytes: Qs
        })
      }
      videoUploaded(ss) {
        this.journal.removeVideoChunks(this.record.recordingId, ss)
      }
      videoSettled(ss) {
        this.landedVideo.delete(ss), this.journal.removeVideo(this.record.recordingId, ss)
      }
      telemetryLanded(ss, Qs, fs, Ts) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ss,
          startMs: fs,
          endMs: Ts,
          bytes: Qs,
          landed: !0
        })
      }
      telemetrySettled(ss) {
        this.journal.removeTelemetry(this.record.recordingId, ss)
      }
      domQueued(ss, Qs, fs, Ts) {
        var ws;
        this.record.nextDomSequence = Math.max(null !== (ws = this.record.nextDomSequence) && void 0 !== ws ? ws : 0, ss + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: ss,
          chunk: fs,
          bytes: Qs
        }, Ts)
      }
      domTail(ss) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...ss
        })
      }
      domTailDropped(ss) {
        this.journal.removeDomTail(this.record.recordingId, ss)
      }
      domLanded(ss, Qs) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: ss,
          chunk: Qs,
          bytes: null
        })
      }
      domSettled(ss) {
        this.journal.removeDom(this.record.recordingId, ss)
      }
      setMarker() {
        rs.k.setItem(TQ.k, !0)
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
    class KQ {
      constructor(ss) {
        this.deps = ss, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(ss) {
        document.addEventListener("visibilitychange", (() => {
          const ss = document.hidden;
          this.deps.writeEvent(ss ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: ss
          }), ss ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: ss
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: ss
        }), window.addEventListener("pagehide", (ss => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.stills.beacon(), this.sendManifest(), ss.persisted || this.deps.releaseJoined(), this.deps.cutPageRecording()
        }), {
          signal: ss
        })
      }
      flushTelemetryOnExit() {
        const ss = performance.now();
        ss - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = ss)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((ss => {
          let {
            sequence: Qs,
            meta: fs
          } = ss;
          return "telemetry" === fs.type ? [{
            sequence: Qs,
            startMs: fs.startMs,
            endMs: fs.endMs
          }] : []
        }))
      }
    }
    var lQ = fs(37890),
      FQ = fs.n(lQ);

    function vQ() {
      return FQ()('/*! For license information please see sessionReplayVideo.worker.3e77ebe6.worker.js.LICENSE.txt */\n(()=>{var ss={10:()=>{}},Qs={};function fs(Ts){var ws=Qs[Ts];if(void 0!==ws)return ws.exports;var Ds=Qs[Ts]={exports:{}};return ss[Ts](Ds,Ds.exports,fs),Ds.exports}(()=>{var ss,Qs=Object.getPrototypeOf?ss=>Object.getPrototypeOf(ss):ss=>ss.__proto__;fs.t=function(Ts,ws){if(1&ws&&(Ts=this(Ts)),8&ws)return Ts;if("object"===typeof Ts&&Ts){if(4&ws&&Ts.__esModule)return Ts;if(16&ws&&"function"===typeof Ts.then)return Ts}var Ds=Object.create(null);fs.r(Ds);var Ks={};ss=ss||[null,Qs({}),Qs([]),Qs(Qs)];for(var ls=2&ws&&Ts;"object"==typeof ls&&!~ss.indexOf(ls);ls=Qs(ls))Object.getOwnPropertyNames(ls).forEach((ss=>Ks[ss]=()=>Ts[ss]));return Ks.default=()=>Ts,fs.d(Ds,Ks),Ds}})(),fs.d=(ss,Qs)=>{for(var Ts in Qs)fs.o(Qs,Ts)&&!fs.o(ss,Ts)&&Object.defineProperty(ss,Ts,{enumerable:!0,get:Qs[Ts]})},fs.o=(ss,Qs)=>Object.prototype.hasOwnProperty.call(ss,Qs),fs.r=ss=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ss,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ss,"__esModule",{value:!0})};const Ts="bloxdSessionReplayTails";const ws=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"];function Ds(ss){return new Promise(((Qs,fs)=>{ss.onsuccess=()=>{Qs(ss.result)},ss.onerror=()=>{fs(ss.error)}}))}function Ks(ss){return new Promise(((Qs,fs)=>{ss.oncomplete=()=>{Qs()},ss.onerror=()=>{fs(ss.error)},ss.onabort=()=>{var Qs;fs(null!==(Qs=ss.error)&&void 0!==Qs?Qs:new Error("IndexedDB transaction aborted"))}}))}function ls(ss){return IDBKeyRange.bound([ss],[ss,[]])}function Fs(ss,Qs){return IDBKeyRange.bound([ss,Qs],[ss,Qs,[]])}class vs{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(ss){this.write(["recordings"],(Qs=>{Qs.objectStore("recordings").put(ss)}))}putVideoSequence(ss,Qs,fs){this.write(["recordings","videoSequences"],(Ts=>{Ts.objectStore("recordings").put(ss),Ts.objectStore("videoSequences").put({recordingId:ss.recordingId,segmentId:Qs,sequence:fs})}))}appendVideo(ss,Qs){this.write(["videoHeaders","videoChunks"],(fs=>{fs.objectStore("videoHeaders").put(ss);const Ts=fs.objectStore("videoChunks");for(const ss of Qs)Ts.put(ss)}))}putVideoProgress(ss,Qs){this.write(["videoProgress","videoChunks"],(fs=>{if(fs.objectStore("videoProgress").put(ss),Qs>0){const{recordingId:Ts,segmentId:ws}=ss;fs.objectStore("videoChunks").delete(IDBKeyRange.bound([Ts,ws,0],[Ts,ws,Qs],!1,!0))}}))}removeVideoChunks(ss,Qs){this.write(["videoChunks"],(fs=>{fs.objectStore("videoChunks").delete(Fs(ss,Qs))}))}removeVideo(ss,Qs){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(fs=>{fs.objectStore("videoHeaders").delete([ss,Qs]),fs.objectStore("videoChunks").delete(Fs(ss,Qs)),fs.objectStore("videoSequences").delete([ss,Qs]),fs.objectStore("videoProgress").delete([ss,Qs])}))}putTelemetry(ss){this.write(["telemetry"],(Qs=>{Qs.objectStore("telemetry").put(ss)}))}removeTelemetry(ss,Qs){this.write(["telemetry"],(fs=>{fs.objectStore("telemetry").delete([ss,Qs])}))}putDom(ss){this.write(["dom"],(Qs=>{Qs.objectStore("dom").put(ss)}))}queueDom(ss,Qs,fs){this.write(["recordings","dom","domTail"],(Ts=>{Ts.objectStore("recordings").put(ss),Ts.objectStore("dom").put(Qs),Ts.objectStore("domTail").delete(Fs(Qs.recordingId,fs))}),(Ts=>{console.warn(`Session replay couldn\'t journal page recording chunk ${Qs.sequence}; a closing tab may lose it.`,Ts),this.write(["recordings","domTail"],(Ts=>{Ts.objectStore("recordings").put(ss),Ts.objectStore("domTail").delete(Fs(Qs.recordingId,fs))}))}))}putDomTail(ss){this.tailRecordings.add(ss.recordingId),this.write(["domTail"],(Qs=>{Qs.objectStore("domTail").put(ss)}))}removeDomTail(ss,Qs){this.write(["domTail"],(fs=>{fs.objectStore("domTail").delete(Fs(ss,Qs))}))}removeDom(ss,Qs){this.write(["dom"],(fs=>{fs.objectStore("dom").delete([ss,Qs])}))}async listRecordings(){const ss=await this.open();return await Ds(ss.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(ss){const Qs=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail"],"readonly"),fs=ls(ss.recordingId),Ts=ss=>Ds(Qs.objectStore(ss).getAll(fs)),[ws,Ks,Fs,vs,Us,Hs,as]=await Promise.all([Ts("videoHeaders"),Ts("videoChunks"),Ts("videoSequences"),Ts("videoProgress"),Ts("telemetry"),Ts("dom"),Ts("domTail")]);return{recording:ss,telemetry:Us,dom:Hs,domTails:as,video:ws.map((ss=>{var Qs,fs,Ts;return{header:ss,sequence:null!==(Qs=null===(fs=Fs.find((Qs=>Qs.segmentId===ss.segmentId)))||void 0===fs?void 0:fs.sequence)&&void 0!==Qs?Qs:null,progress:null!==(Ts=vs.find((Qs=>Qs.segmentId===ss.segmentId)))&&void 0!==Ts?Ts:null,chunks:Ks.filter((Qs=>Qs.segmentId===ss.segmentId))}}))}}async deleteRecording(ss){const Qs=(await this.open()).transaction([...ws],"readwrite");Qs.objectStore("recordings").delete(ss);for(const fs of ws.slice(1))Qs.objectStore(fs).delete(ls(ss));await Ks(Qs)}async forgetSent(ss,Qs){const fs=(await this.open()).transaction([...ws],"readwrite"),{recordingId:Ts}=ss;fs.objectStore("recordings").put(ss);for(const ws of Qs.videoSegmentIds)fs.objectStore("videoHeaders").delete([Ts,ws]),fs.objectStore("videoChunks").delete(Fs(Ts,ws)),fs.objectStore("videoSequences").delete([Ts,ws]),fs.objectStore("videoProgress").delete([Ts,ws]);for(const ws of Qs.telemetrySequences)fs.objectStore("telemetry").delete([Ts,ws]);for(const ws of Qs.domSequences)fs.objectStore("dom").delete([Ts,ws]);for(const ws of Qs.domTailChunks)fs.objectStore("domTail").delete(Fs(Ts,ws));await Ks(fs)}write(ss,Qs){let fs=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ss=>{this.fail(ss)};if(this.failed)return;const Ts=Ts=>{try{var ws;const Ds=Ts.transaction(ss,"readwrite");Qs(Ds),null===(ws=Ds.commit)||void 0===ws||ws.call(Ds),Ks(Ds).catch(fs)}catch(Ds){fs(Ds)}};null===this.db?this.open().then(Ts,(ss=>{this.fail(ss)})):Ts(this.db)}fail(ss){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",ss),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const ss=ss=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",ss)};try{const Qs=this.db.transaction(["domTail"],"readwrite");for(const ss of this.tailRecordings)Qs.objectStore("domTail").delete(ls(ss));Ks(Qs).catch(ss)}catch(Qs){ss(Qs)}}open(){return this.opening??=new Promise(((ss,Qs)=>{const fs=indexedDB.open(Ts,4);fs.onupgradeneeded=ss=>{const Qs=fs.result;ss.oldVersion<1&&(Qs.createObjectStore("recordings",{keyPath:"recordingId"}),Qs.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),Qs.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),Qs.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),Qs.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),ss.oldVersion<2&&Qs.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),ss.oldVersion<3&&Qs.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),Qs.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]})};let ws=!1;fs.onblocked=()=>{ws=!0,Qs(new Error("An older tab holds the upload journal at an earlier version"))},fs.onsuccess=()=>{ws?fs.result.close():(this.db=fs.result,this.db.onversionchange=()=>{var ss;this.dropTails(),null===(ss=this.db)||void 0===ss||ss.close(),this.db=null,this.opening=null},ss(fs.result))},fs.onerror=()=>{Qs(fs.error)}})),this.opening}}const Us=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:.56},{fpsScale:.5,areaScale:.36},{fpsScale:1/3,areaScale:.25}];class Hs{constructor(){this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Us[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(ss){this.firstSampleMs??=ss.nowMs;const Qs=null!==ss.pingMs&&ss.pingMs>300,fs=ss.nowMs-this.firstSampleMs>=3e4;fs&&(null!==ss.gameFps&&ss.gameFps<24||Qs)?this.gameStrugglingSinceMs??=ss.nowMs:this.gameStrugglingSinceMs=null,fs&&ss.encoderBackpressureDrops>0?this.backpressureSinceMs??=ss.nowMs:this.backpressureSinceMs=null;const Ts=null!==this.backpressureSinceMs&&ss.nowMs-this.backpressureSinceMs>=3e3,ws=Ts||null!==this.gameStrugglingSinceMs&&ss.nowMs-this.gameStrugglingSinceMs>=1e4,Ds=this.steppedDownForGameFps?45:24,Ks=0===ss.encoderBackpressureDrops&&!Qs&&(null===ss.gameFps||ss.gameFps>=Ds);return ws?(this.healthySinceMs=null,this.level<Us.length-1&&ss.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=ss.nowMs,this.lastChangeReason=Ts?"encoderBackpressure":Qs?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Ks&&0!==this.level?(this.healthySinceMs??=ss.nowMs,ss.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=ss.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function as(ss,Qs){return ss.width===Qs.width&&ss.height===Qs.height}function Bs(ss){return Math.max(2,2*Math.floor(ss/2))}function Os(ss){return Math.ceil(ss.width/16)*Math.ceil(ss.height/16)}function As(ss,Qs,fs){const Ts=ss.bitrate*Os(Qs)/ss.maxMacroblocks;return fs*Math.min(ss.bitrate,Math.max(ss.minBitrate,Ts/fs))}class Ms{constructor(ss){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/ss}setMaxFps(ss){this.intervalMs=1e3/ss}shouldKeep(ss){return!(ss<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=ss-this.nextDueMs>this.intervalMs?ss+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const ys=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],es=["variable","constant"],ns=["realtime","quality"],Ns=["quality","realtime"];class cs{constructor(){this.canvas=null,this.context=null}scale(ss,Qs){if(ss.displayWidth===Qs.width&&ss.displayHeight===Qs.height)return ss;return this.contextFor(Qs).drawImage(ss,0,0,Qs.width,Qs.height),new VideoFrame(this.canvas,{timestamp:ss.timestamp,alpha:"discard"})}contextFor(ss){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(ss.width,ss.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===ss.width&&this.canvas.height===ss.height||(this.canvas.width=ss.width,this.canvas.height=ss.height),this.context}}const Gs=[...[.7,.6,.5,.42,.35].map((ss=>({width:640,quality:ss}))),{width:480,quality:.35},{width:360,quality:.35}],Cs=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];class ks{constructor(ss,Qs){this.steps=ss,this.targetBytes=Qs,this.index=0}get step(){return this.steps[this.index]}record(ss){ss>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):ss<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class hs{constructor(ss){this.post=ss,this.full=new ks(Gs,28e3),this.small=new ks(Cs,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(ss,Qs){if(!(this.failed||this.encoding||ss.timestamp-this.lastTimestampUs<2e6)){this.lastTimestampUs=ss.timestamp;try{const fs=Zs(ss,ss.displayWidth,ss.displayHeight,this.full.step.width),Ts=Zs(fs,fs.width,fs.height,this.small.step.width);this.encoding=!0,this.encode(fs,Ts,Qs).finally((()=>{this.encoding=!1}))}catch(fs){this.fail(fs)}}}async encode(ss,Qs,fs){try{const[Ts,ws]=await Promise.all([ss.convertToBlob({type:"image/jpeg",quality:this.full.step.quality}),Qs.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.full.record(Ts.size),this.small.record(ws.size);const Ds=await Ts.arrayBuffer(),Ks=ws.size<=8192?await ws.arrayBuffer():null;this.post({type:"still",bytes:Ds,small:Ks,atMs:fs},null===Ks?[Ds]:[Ds,Ks])}catch(Ts){this.fail(Ts)}}fail(ss){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",ss)}}function Zs(ss,Qs,fs,Ts){const ws=Math.min(Ts,Qs),Ds=Math.max(1,Math.round(fs*ws/Qs)),Ks=new OffscreenCanvas(ws,Ds),ls=Ks.getContext("2d");if(null===ls)throw new Error("no 2D context");return ls.drawImage(ss,0,0,ws,Ds),Ks}let Ls=Date.now()-performance.now();function ds(){const ss=performance.now(),Qs=Date.now();return Math.abs(Qs-(ss+Ls))>20&&(Ls=Qs-ss),ss+Ls}function ts(ss){if(!ss)throw new Error("Assertion failed.")}const rs=Math.PI/180,us=(Math.PI,[1,0,0,0,1,0,0,0,1]),Is=ss=>{const Qs=ss*rs,fs=Math.round(Math.cos(Qs)),Ts=Math.round(Math.sin(Qs));return[fs,Ts,0,-Ts,fs,0,0,0,1]},ps=(ss,Qs)=>[1,0,0,0,1,0,ss,Qs,1],xs=(ss,Qs)=>{const fs=new Array(9);for(let Ts=0;Ts<3;Ts++)for(let ws=0;ws<3;ws++)fs[3*Ts+ws]=ss[3*Ts]*Qs[ws]+ss[3*Ts+1]*Qs[3+ws]+ss[3*Ts+2]*Qs[6+ws];return fs},qs=ss=>ss&&ss[ss.length-1],ms=ss=>ss>=0&&ss<2**32,is=ss=>{let Qs=0;for(;0===ss.readBits(1)&&Qs<32;)Qs++;if(Qs>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<Qs)-1+ss.readBits(Qs)},Vs=ss=>{const Qs=is(ss);return 0===(1&Qs)?-(Qs>>1):Qs+1>>1},Es=ss=>ss.constructor===Uint8Array?ss:ArrayBuffer.isView(ss)?new Uint8Array(ss.buffer,ss.byteOffset,ss.byteLength):new Uint8Array(ss),zs=ss=>ss.constructor===DataView?ss:ArrayBuffer.isView(ss)?new DataView(ss.buffer,ss.byteOffset,ss.byteLength):new DataView(ss),Ys="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const Qs=new Uint8Array(3*ss.length);let fs=0;for(let Ts=0;Ts<ss.length;Ts++){let ws=ss.charCodeAt(Ts);if(ws<128)Qs[fs++]=ws;else if(ws<2048)Qs[fs++]=192|ws>>6,Qs[fs++]=128|63&ws;else if(ws<55296||ws>57343)Qs[fs++]=224|ws>>12,Qs[fs++]=128|ws>>6&63,Qs[fs++]=128|63&ws;else{const Ds=Ts+1<ss.length?ss.charCodeAt(Ts+1):0;ws<56320&&Ds>=56320&&Ds<=57343?(ws=65536+(ws-55296<<10)+(Ds-56320),Ts++,Qs[fs++]=240|ws>>18,Qs[fs++]=128|ws>>12&63,Qs[fs++]=128|ws>>6&63,Qs[fs++]=128|63&ws):(Qs[fs++]=239,Qs[fs++]=191,Qs[fs++]=189)}}return Qs.slice(0,fs)}},gs=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Ys),bs={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},Ws={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},Xs={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Rs=ss=>!ss||null==ss.primaries&&null==ss.transfer&&null==ss.matrix&&null==ss.fullRange,Ps=ss=>ss instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&ss instanceof SharedArrayBuffer||ArrayBuffer.isView(ss);class os{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let ss;const Qs=new Promise((Qs=>{let fs=!1;ss=()=>{fs||(Qs(),this.pending--,fs=!0)}})),fs=this.currentPromise;return this.currentPromise=Qs,this.pending++,await fs,ss}}const Ss=()=>{let ss,Qs;return{promise:new Promise(((fs,Ts)=>{ss=fs,Qs=Ts})),resolve:ss,reject:Qs}},sQ=ss=>{throw new Error(`Unexpected value: ${ss}`)},QQ=(ss,Qs,fs,Ts)=>{fs>>>=0,fs&=16777215,Ts?(ss.setUint8(Qs,255&fs),ss.setUint8(Qs+1,fs>>>8&255),ss.setUint8(Qs+2,fs>>>16&255)):(ss.setUint8(Qs,fs>>>16&255),ss.setUint8(Qs+1,fs>>>8&255),ss.setUint8(Qs+2,255&fs))},fQ="und",TQ=ss=>{let Qs=0;for(;0!==ss;)ss&=ss-1,Qs++;return Qs},wQ=/^[a-z]{3}$/,DQ=1e6*(1+Number.EPSILON);const KQ=(async()=>{})().constructor,lQ=ss=>ss instanceof KQ||ss instanceof Promise||"function"===typeof ss?.then,FQ=function*(ss){for(const Qs in ss){const fs=ss[Qs];void 0!==fs&&(yield{key:Qs,value:fs})}},vQ=ss=>"number"===typeof ss&&!Number.isNaN(ss),UQ=ss=>{ts(Number.isInteger(ss.num)),ts(Number.isInteger(ss.den)),ts(0!==ss.den);let Qs=Math.abs(ss.num),fs=Math.abs(ss.den);for(;0!==fs;){const ss=Qs%fs;Qs=fs,fs=ss}const Ts=Qs||1;return{num:ss.num/Ts,den:ss.den/Ts}};new Map,new Map;const HQ=ss=>Array.isArray(ss)?ss:[ss];class aQ{constructor(){this._listeners=new Map}on(ss,Qs,fs){this._listeners.has(ss)||this._listeners.set(ss,new Set);const Ts={DH:Qs,once:fs?.once??!1};return this._listeners.get(ss).add(Ts),()=>{this._listeners.get(ss)?.delete(Ts)}}_emit(){for(var ss=arguments.length,Qs=new Array(ss),fs=0;fs<ss;fs++)Qs[fs]=arguments[fs];const[Ts,ws]=Qs,Ds=this._listeners.get(Ts);if(Ds)for(const ls of Ds){try{ls.DH(ws)}catch(Ks){console.error(Ks)}ls.once&&Ds.delete(ls)}}}const BQ=ss=>null!==ss&&"object"===typeof ss&&Object.getPrototypeOf(ss)===Object.prototype&&Object.values(ss).every((ss=>"string"===typeof ss));class OQ{constructor(ss,Qs){if(this.data=ss,this.mimeType=Qs,!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof Qs)throw new TypeError("mimeType must be a string.")}}class AQ{constructor(ss,Qs,fs,Ts){if(this.data=ss,this.mimeType=Qs,this.name=fs,this.description=Ts,!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==Qs&&"string"!==typeof Qs)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==fs&&"string"!==typeof fs)throw new TypeError("name, when provided, must be a string.");if(void 0!==Ts&&"string"!==typeof Ts)throw new TypeError("description, when provided, must be a string.")}}class MQ{constructor(ss){this.bytes=ss,this.pos=0}seekToByte(ss){this.pos=8*ss}readBit(){const ss=Math.floor(this.pos/8),Qs=this.bytes[ss]??0,fs=7-(7&this.pos),Ts=(Qs&1<<fs)>>fs;return this.pos++,Ts}readBits(ss){if(1===ss)return this.readBit();let Qs=0;for(let fs=0;fs<ss;fs++)Qs<<=1,Qs|=this.readBit();return Qs}writeBits(ss,Qs){const fs=this.pos+ss;for(let Ts=this.pos;Ts<fs;Ts++){const ss=Math.floor(Ts/8);let ws=this.bytes[ss];const Ds=7-(7&Ts);ws&=~(1<<Ds),ws|=(Qs&1<<fs-Ts-1)>>fs-Ts-1<<Ds,this.bytes[ss]=ws}this.pos=fs}copyBits(ss,Qs){let fs=0;for(;fs<ss-7;fs+=8)this.writeBits(8,Qs.readBits(8));const Ts=ss-fs;Ts>0&&this.writeBits(Ts,Qs.readBits(Ts))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const ss=this.pos/8,Qs=this.bytes[ss]??0;return this.pos+=8,Qs}skipBits(ss){this.pos+=ss}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const ss=new MQ(this.bytes);return ss.pos=this.pos,ss}}const yQ=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],eQ=[-1,1,2,3,4,5,6,8],nQ=ss=>{const Qs=5===ss.objectType||29===ss.objectType,fs=29===ss.objectType,Ts=Qs?ss.outputSampleRate/2:ss.outputSampleRate,ws=fs?1:ss.outputNumberOfChannels,Ds=eQ.indexOf(ws);if(-1===Ds)throw new TypeError(`Unsupported number of channels: ${ss.outputNumberOfChannels}`);let Ks=16;ss.objectType>=32&&(Ks+=6),15===GQ(Ts)&&(Ks+=24),Qs&&(Ks+=9,15===GQ(ss.outputSampleRate)&&(Ks+=24));const ls=Math.ceil(Ks/8),Fs=new Uint8Array(ls),vs=new MQ(Fs);return NQ(vs,ss.objectType),cQ(vs,Ts),vs.writeBits(4,Ds),Qs&&(cQ(vs,ss.outputSampleRate),NQ(vs,2)),vs.writeBits(3,0),Fs},NQ=(ss,Qs)=>{Qs<32?ss.writeBits(5,Qs):(ss.writeBits(5,31),ss.writeBits(6,Qs-32))},cQ=(ss,Qs)=>{const fs=GQ(Qs);ss.writeBits(4,fs),15===fs&&ss.writeBits(24,Qs)},GQ=ss=>{const Qs=yQ.indexOf(ss);return-1===Qs?15:Qs};var jQ;!function(ss){ss[ss.Silent=0]="Silent",ss[ss.Errors=1]="Errors",ss[ss.Warnings=2]="Warnings",ss[ss.Info=3]="Info"}(jQ||(jQ={}));class CQ{constructor(){}static get level(){return CQ._level}static set level(ss){if(ss!==jQ.Silent&&ss!==jQ.Errors&&ss!==jQ.Warnings&&ss!==jQ.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");CQ._level=ss}static get _emitter(){return CQ._emitterInstance??=new aQ}static on(ss,Qs,fs){return CQ._emitter.on(ss,Qs,fs)}static _error(){for(var ss=arguments.length,Qs=new Array(ss),fs=0;fs<ss;fs++)Qs[fs]=arguments[fs];CQ._emitter._emit("error",Qs),CQ._level>=jQ.Errors&&console.error(...Qs)}static _warn(){for(var ss=arguments.length,Qs=new Array(ss),fs=0;fs<ss;fs++)Qs[fs]=arguments[fs];CQ._emitter._emit("warn",Qs),CQ._level>=jQ.Warnings&&console.warn(...Qs)}static _info(){for(var ss=arguments.length,Qs=new Array(ss),fs=0;fs<ss;fs++)Qs[fs]=arguments[fs];CQ._emitter._emit("info",Qs),CQ._level>=jQ.Info&&console.info(...Qs)}}CQ._level=jQ.Info,CQ._emitterInstance=null;const kQ=[48e3,44100,32e3],hQ=[24e3,22050,16e3],ZQ="Mediabunny v1.61.3";var LQ,dQ;!function(ss){ss[ss.NON_IDR_SLICE=1]="NON_IDR_SLICE",ss[ss.SLICE_DPA=2]="SLICE_DPA",ss[ss.SLICE_DPB=3]="SLICE_DPB",ss[ss.SLICE_DPC=4]="SLICE_DPC",ss[ss.IDR=5]="IDR",ss[ss.SEI=6]="SEI",ss[ss.SPS=7]="SPS",ss[ss.PPS=8]="PPS",ss[ss.AUD=9]="AUD",ss[ss.SPS_EXT=13]="SPS_EXT"}(LQ||(LQ={})),function(ss){ss[ss.RASL_N=8]="RASL_N",ss[ss.RASL_R=9]="RASL_R",ss[ss.BLA_W_LP=16]="BLA_W_LP",ss[ss.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",ss[ss.VPS_NUT=32]="VPS_NUT",ss[ss.SPS_NUT=33]="SPS_NUT",ss[ss.PPS_NUT=34]="PPS_NUT",ss[ss.AUD_NUT=35]="AUD_NUT",ss[ss.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",ss[ss.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(dQ||(dQ={}));const tQ=function*(ss){let Qs=0,fs=-1;for(;Qs<ss.length-2;){const Ts=ss.indexOf(0,Qs);if(-1===Ts||Ts>=ss.length-2)break;Qs=Ts;let ws=0;Qs+3<ss.length&&0===ss[Qs+1]&&0===ss[Qs+2]&&1===ss[Qs+3]?ws=4:0===ss[Qs+1]&&1===ss[Qs+2]&&(ws=3),0!==ws?(-1!==fs&&Qs>fs&&(yield{offset:fs,length:Qs-fs}),fs=Qs+ws,Qs=fs):Qs++}-1!==fs&&fs<ss.length&&(yield{offset:fs,length:ss.length-fs})},JQ=ss=>31&ss,rQ=ss=>{const Qs=[],fs=ss.length;for(let Ts=0;Ts<fs;Ts++)Ts+2<fs&&0===ss[Ts]&&0===ss[Ts+1]&&3===ss[Ts+2]?(Qs.push(0,0),Ts+=2):Qs.push(ss[Ts]);return new Uint8Array(Qs)},uQ=(new Uint8Array([0,0,0,1]),(ss,Qs)=>{const fs=ss.reduce(((ss,fs)=>ss+Qs+fs.byteLength),0),Ts=new Uint8Array(fs);let ws=0;for(const Ds of ss){const ss=new DataView(Ts.buffer,Ts.byteOffset,Ts.byteLength);switch(Qs){case 1:ss.setUint8(ws,Ds.byteLength);break;case 2:ss.setUint16(ws,Ds.byteLength,!1);break;case 3:QQ(ss,ws,Ds.byteLength,!1);break;case 4:ss.setUint32(ws,Ds.byteLength,!1)}ws+=Qs,Ts.set(Ds,ws),ws+=Ds.byteLength}return Ts}),IQ=ss=>{try{const Qs=[],fs=[],Ts=[];for(const ls of tQ(ss)){const ws=ss.subarray(ls.offset,ls.offset+ls.length),Ds=JQ(ws[0]);Ds===LQ.SPS?Qs.push(ws):Ds===LQ.PPS?fs.push(ws):Ds===LQ.SPS_EXT&&Ts.push(ws)}if(0===Qs.length)return null;if(0===fs.length)return null;const ws=Qs[0],Ds=xQ(ws);ts(null!==Ds);const Ks=100===Ds.profileIdc||110===Ds.profileIdc||122===Ds.profileIdc||144===Ds.profileIdc;return{configurationVersion:1,avcProfileIndication:Ds.profileIdc,profileCompatibility:Ds.constraintFlags,avcLevelIndication:Ds.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:Qs,pictureParameterSets:fs,chromaFormat:Ks?Ds.chromaFormatIdc:null,bitDepthLumaMinus8:Ks?Ds.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Ks?Ds.bitDepthChromaMinus8:null,sequenceParameterSetExt:Ks?Ts:null}}catch(Qs){return CQ._error("Error building AVC Decoder Configuration Record:",Qs),null}},pQ={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},xQ=ss=>{try{const Qs=rQ(ss),fs=new MQ(Qs);fs.skipBits(1),fs.skipBits(2);if(7!==fs.readBits(5))return null;const Ts=fs.readAlignedByte(),ws=fs.readAlignedByte(),Ds=fs.readAlignedByte();is(fs);let Ks=1,ls=0,Fs=0,vs=0;if(100===Ts||110===Ts||122===Ts||244===Ts||44===Ts||83===Ts||86===Ts||118===Ts||128===Ts){Ks=is(fs),3===Ks&&(vs=fs.readBits(1)),ls=is(fs),Fs=is(fs),fs.skipBits(1);if(fs.readBits(1))for(let ss=0;ss<(3!==Ks?8:12);ss++){if(fs.readBits(1)){const Qs=ss<6?16:64;let Ts=8,ws=8;for(let ss=0;ss<Qs;ss++){if(0!==ws){ws=(Ts+Vs(fs)+256)%256}Ts=0===ws?Ts:ws}}}}is(fs);const Us=is(fs);if(0===Us)is(fs);else if(1===Us){fs.skipBits(1),Vs(fs),Vs(fs);const ss=is(fs);for(let Qs=0;Qs<ss;Qs++)Vs(fs)}is(fs),fs.skipBits(1);const Hs=is(fs),as=is(fs),Bs=16*(Hs+1),Os=16*(as+1);let As=Bs,Ms=Os;const ys=fs.readBits(1);ys||fs.skipBits(1),fs.skipBits(1);if(fs.readBits(1)){const ss=is(fs),Qs=is(fs),Ts=is(fs),ws=is(fs);let Ds,ls;if(0===(0===vs?Ks:0))Ds=1,ls=2-ys;else{Ds=3===Ks?1:2,ls=(1===Ks?2:1)*(2-ys)}As-=Ds*(ss+Qs),Ms-=ls*(Ts+ws)}let es=2,ns=2,Ns=2,cs=0,Gs={num:1,den:1},Cs=null,ks=null,hs=null,Zs=null;const Ls=fs.pos;if(fs.readBits(1)){if(fs.readBits(1)){const ss=fs.readBits(8);if(255===ss)Gs={num:fs.readBits(16),den:fs.readBits(16)};else{const Qs=pQ[ss];Qs&&(Gs=Qs)}}fs.readBits(1)&&fs.skipBits(1);if(fs.readBits(1)){fs.skipBits(3),cs=fs.readBits(1);fs.readBits(1)&&(es=fs.readBits(8),ns=fs.readBits(8),Ns=fs.readBits(8))}fs.readBits(1)&&(is(fs),is(fs));fs.readBits(1)&&(fs.skipBits(32),fs.skipBits(32),fs.skipBits(1));const ss=fs.readBits(1);ss&&qQ(fs);const Qs=fs.readBits(1);Qs&&qQ(fs),(ss||Qs)&&fs.skipBits(1),fs.skipBits(1),hs=fs.pos,Zs=fs.readBits(1),Zs&&(fs.skipBits(1),is(fs),is(fs),is(fs),is(fs),Cs=is(fs),ks=is(fs))}if(null===Cs){ts(null===ks);if(44!==Ts&&86!==Ts&&100!==Ts&&110!==Ts&&122!==Ts&&244!==Ts||!(16&ws)){const ss=Hs+1,Qs=(2-ys)*(as+1),fs=Mf.find((ss=>ss.level>=Ds))??qs(Mf),Ts=Math.min(Math.floor(fs.maxDpbMbs/(ss*Qs)),16);Cs=Ts,ks=Ts}else Cs=0,ks=0}return ts(null!==ks),{emulationUnpreventedBytes:Qs,profileIdc:Ts,constraintFlags:ws,levelIdc:Ds,frameMbsOnlyFlag:ys,chromaFormatIdc:Ks,bitDepthLumaMinus8:ls,bitDepthChromaMinus8:Fs,codedWidth:Bs,codedHeight:Os,displayWidth:As,displayHeight:Ms,pixelAspectRatio:Gs,colourPrimaries:es,matrixCoefficients:Ns,transferCharacteristics:ns,fullRangeFlag:cs,numReorderFrames:Cs,maxDecFrameBuffering:ks,vuiParametersFlagBitOffset:Ls,bitstreamRestrictionFlagBitOffset:hs,bitstreamRestrictionFlag:Zs}}catch(Qs){return CQ._error("Error parsing AVC SPS:",Qs),null}},qQ=ss=>{const Qs=is(ss);ss.skipBits(4),ss.skipBits(4);for(let fs=0;fs<=Qs;fs++)is(ss),is(ss),ss.skipBits(1);ss.skipBits(5),ss.skipBits(5),ss.skipBits(5),ss.skipBits(5)},mQ=ss=>ss>>1&63,iQ=ss=>{try{const Qs=[],fs=[],Ts=[],ws=[];for(const Fs of tQ(ss)){const Ds=ss.subarray(Fs.offset,Fs.offset+Fs.length),Ks=mQ(Ds[0]);Ks===dQ.VPS_NUT?Qs.push(Ds):Ks===dQ.SPS_NUT?fs.push(Ds):Ks===dQ.PPS_NUT?Ts.push(Ds):Ks!==dQ.PREFIX_SEI_NUT&&Ks!==dQ.SUFFIX_SEI_NUT||ws.push(Ds)}if(0===fs.length||0===Ts.length)return null;const Ds=(ss=>{try{const Qs=new MQ(rQ(ss));Qs.skipBits(16),Qs.readBits(4);const fs=Qs.readBits(3),Ts=Qs.readBits(1),{general_profile_space:ws,general_tier_flag:Ds,general_profile_idc:Ks,general_profile_compatibility_flags:ls,general_constraint_indicator_flags:Fs,general_level_idc:vs}=VQ(Qs,fs);is(Qs);const Us=is(Qs);let Hs=0;3===Us&&(Hs=Qs.readBits(1));const as=is(Qs),Bs=is(Qs);let Os=as,As=Bs;if(Qs.readBits(1)){const ss=is(Qs),fs=is(Qs),Ts=is(Qs),ws=is(Qs);let Ds=1,Ks=1;const ls=0===Hs?Us:0;1===ls?(Ds=2,Ks=2):2===ls&&(Ds=2,Ks=1),Os-=(ss+fs)*Ds,As-=(Ts+ws)*Ks}const Ms=is(Qs),ys=is(Qs);is(Qs);const es=Qs.readBits(1);let ns=0;for(let ss=es?0:fs;ss<=fs;ss++)is(Qs),ns=is(Qs),is(Qs);is(Qs),is(Qs),is(Qs),is(Qs),is(Qs),is(Qs),Qs.readBits(1)&&Qs.readBits(1)&&EQ(Qs),Qs.skipBits(1),Qs.skipBits(1),Qs.readBits(1)&&(Qs.skipBits(4),Qs.skipBits(4),is(Qs),is(Qs),Qs.skipBits(1));const Ns=is(Qs);if(zQ(Qs,Ns),Qs.readBits(1)){const ss=is(Qs);for(let fs=0;fs<ss;fs++)is(Qs),Qs.skipBits(1)}Qs.skipBits(1),Qs.skipBits(1);let cs=2,Gs=2,Cs=2,ks=0,hs=0,Zs={num:1,den:1};if(Qs.readBits(1)){const ss=gQ(Qs,fs);Zs=ss.pixelAspectRatio,cs=ss.colourPrimaries,Gs=ss.transferCharacteristics,Cs=ss.matrixCoefficients,ks=ss.fullRangeFlag,hs=ss.minSpatialSegmentationIdc}return{displayWidth:Os,displayHeight:As,pixelAspectRatio:Zs,colourPrimaries:cs,transferCharacteristics:Gs,matrixCoefficients:Cs,fullRangeFlag:ks,maxDecFrameBuffering:ns+1,spsMaxSubLayersMinus1:fs,spsTemporalIdNestingFlag:Ts,generalProfileSpace:ws,generalTierFlag:Ds,generalProfileIdc:Ks,generalProfileCompatibilityFlags:ls,generalConstraintIndicatorFlags:Fs,generalLevelIdc:vs,chromaFormatIdc:Us,bitDepthLumaMinus8:Ms,bitDepthChromaMinus8:ys,minSpatialSegmentationIdc:hs}}catch(Qs){return CQ._error("Error parsing HEVC SPS:",Qs),null}})(fs[0]);if(!Ds)return null;let Ks=0;if(Ts.length>0){const ss=Ts[0],Qs=new MQ(rQ(ss));Qs.skipBits(16),is(Qs),is(Qs),Qs.skipBits(1),Qs.skipBits(1),Qs.skipBits(3),Qs.skipBits(1),Qs.skipBits(1),is(Qs),is(Qs),Vs(Qs),Qs.skipBits(1),Qs.skipBits(1),Qs.readBits(1)&&is(Qs),Vs(Qs),Vs(Qs),Qs.skipBits(1),Qs.skipBits(1),Qs.skipBits(1),Qs.skipBits(1);const fs=Qs.readBits(1),ws=Qs.readBits(1);Ks=fs||ws?fs&&!ws?2:!fs&&ws?3:0:0}const ls=[...Qs.length?[{arrayCompleteness:1,nalUnitType:dQ.VPS_NUT,nalUnits:Qs}]:[],...fs.length?[{arrayCompleteness:1,nalUnitType:dQ.SPS_NUT,nalUnits:fs}]:[],...Ts.length?[{arrayCompleteness:1,nalUnitType:dQ.PPS_NUT,nalUnits:Ts}]:[],...ws.length?[{arrayCompleteness:1,nalUnitType:mQ(ws[0][0]),nalUnits:ws}]:[]];return{configurationVersion:1,generalProfileSpace:Ds.generalProfileSpace,generalTierFlag:Ds.generalTierFlag,generalProfileIdc:Ds.generalProfileIdc,generalProfileCompatibilityFlags:Ds.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Ds.generalConstraintIndicatorFlags,generalLevelIdc:Ds.generalLevelIdc,minSpatialSegmentationIdc:Ds.minSpatialSegmentationIdc,parallelismType:Ks,chromaFormatIdc:Ds.chromaFormatIdc,bitDepthLumaMinus8:Ds.bitDepthLumaMinus8,bitDepthChromaMinus8:Ds.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Ds.spsMaxSubLayersMinus1+1,temporalIdNested:Ds.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:ls}}catch(Qs){return CQ._error("Error building HEVC Decoder Configuration Record:",Qs),null}},VQ=(ss,Qs)=>{const fs=ss.readBits(2),Ts=ss.readBits(1),ws=ss.readBits(5);let Ds=0;for(let Us=0;Us<32;Us++)Ds=Ds<<1|ss.readBits(1);const Ks=new Uint8Array(6);for(let Us=0;Us<6;Us++)Ks[Us]=ss.readBits(8);const ls=ss.readBits(8),Fs=[],vs=[];for(let Us=0;Us<Qs;Us++)Fs.push(ss.readBits(1)),vs.push(ss.readBits(1));if(Qs>0)for(let Us=Qs;Us<8;Us++)ss.skipBits(2);for(let Us=0;Us<Qs;Us++)Fs[Us]&&ss.skipBits(88),vs[Us]&&ss.skipBits(8);return{general_profile_space:fs,general_tier_flag:Ts,general_profile_idc:ws,general_profile_compatibility_flags:Ds,general_constraint_indicator_flags:Ks,general_level_idc:ls}},EQ=ss=>{for(let Qs=0;Qs<4;Qs++)for(let fs=0;fs<(3===Qs?2:6);fs++){if(ss.readBits(1)){const fs=Math.min(64,1<<4+(Qs<<1));Qs>1&&Vs(ss);for(let Qs=0;Qs<fs;Qs++)Vs(ss)}else is(ss)}},zQ=(ss,Qs)=>{const fs=[];for(let Ts=0;Ts<Qs;Ts++)fs[Ts]=YQ(ss,Ts,Qs,fs)},YQ=(ss,Qs,fs,Ts)=>{let ws=0,Ds=0,Ks=0;if(0!==Qs&&(Ds=ss.readBits(1)),Ds){if(Qs===fs){Ks=Qs-(is(ss)+1)}else Ks=Qs-1;ss.readBits(1),is(ss);const Ds=Ts[Ks]??0;for(let Qs=0;Qs<=Ds;Qs++){ss.readBits(1)||ss.readBits(1)}ws=Ts[Ks]}else{const Qs=is(ss),fs=is(ss);for(let Ts=0;Ts<Qs;Ts++)is(ss),ss.readBits(1);for(let Ts=0;Ts<fs;Ts++)is(ss),ss.readBits(1);ws=Qs+fs}return ws},gQ=(ss,Qs)=>{let fs=2,Ts=2,ws=2,Ds=0,Ks=0,ls={num:1,den:1};if(ss.readBits(1)){const Qs=ss.readBits(8);if(255===Qs)ls={num:ss.readBits(16),den:ss.readBits(16)};else{const ss=pQ[Qs];ss&&(ls=ss)}}return ss.readBits(1)&&ss.readBits(1),ss.readBits(1)&&(ss.readBits(3),Ds=ss.readBits(1),ss.readBits(1)&&(fs=ss.readBits(8),Ts=ss.readBits(8),ws=ss.readBits(8))),ss.readBits(1)&&(is(ss),is(ss)),ss.readBits(1),ss.readBits(1),ss.readBits(1),ss.readBits(1)&&(is(ss),is(ss),is(ss),is(ss)),ss.readBits(1)&&(ss.readBits(32),ss.readBits(32),ss.readBits(1)&&is(ss),ss.readBits(1)&&bQ(ss,!0,Qs)),ss.readBits(1)&&(ss.readBits(1),ss.readBits(1),ss.readBits(1),Ks=is(ss),is(ss),is(ss),is(ss),is(ss)),{pixelAspectRatio:ls,colourPrimaries:fs,transferCharacteristics:Ts,matrixCoefficients:ws,fullRangeFlag:Ds,minSpatialSegmentationIdc:Ks}},bQ=(ss,Qs,fs)=>{let Ts=!1,ws=!1,Ds=!1;Qs&&(Ts=1===ss.readBits(1),ws=1===ss.readBits(1),(Ts||ws)&&(Ds=1===ss.readBits(1),Ds&&(ss.readBits(8),ss.readBits(5),ss.readBits(1),ss.readBits(5)),ss.readBits(4),ss.readBits(4),Ds&&ss.readBits(4),ss.readBits(5),ss.readBits(5),ss.readBits(5)));for(let Ks=0;Ks<=fs;Ks++){let Qs=!0;1===ss.readBits(1)||(Qs=1===ss.readBits(1));let fs=!1;Qs?is(ss):fs=1===ss.readBits(1);let Ks=1;if(!fs){Ks=is(ss)+1}Ts&&WQ(ss,Ks,Ds),ws&&WQ(ss,Ks,Ds)}},WQ=(ss,Qs,fs)=>{for(let Ts=0;Ts<Qs;Ts++)is(ss),is(ss),fs&&(is(ss),is(ss)),ss.readBits(1)};var XQ;!function(ss){ss[ss.audAllowed=0]="audAllowed",ss[ss.beforeFirstVcl=1]="beforeFirstVcl",ss[ss.afterFirstVcl=2]="afterFirstVcl",ss[ss.eoBitstreamAllowed=3]="eoBitstreamAllowed",ss[ss.noMoreDataAllowed=4]="noMoreDataAllowed"}(XQ||(XQ={}));const RQ=ss=>{const Qs=zs(ss),fs=Qs.getUint8(9),Ts=Qs.getUint16(10,!0),ws=Qs.getUint32(12,!0),Ds=Qs.getInt16(16,!0),Ks=Qs.getUint8(18);let ls=null;return Ks&&(ls=ss.subarray(19,21+fs)),{outputChannelCount:fs,preSkip:Ts,inputSampleRate:ws,outputGain:Ds,channelMappingFamily:Ks,channelMappingTable:ls}};var PQ;!function(ss){ss[ss.STREAMINFO=0]="STREAMINFO",ss[ss.VORBIS_COMMENT=4]="VORBIS_COMMENT",ss[ss.PICTURE=6]="PICTURE"}(PQ||(PQ={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const oQ=[1,2,3,6],SQ=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],sf=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Qf=[16,16,20,20,0,24,24,0],ff=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Tf=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],wf=[32e3,44100,48e3,0],Df=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Kf=[512,1024,2048,4096],lf=ss=>{const Qs=Ff(ss),fs=zs(ss);let Ts=Qs?4*Math.ceil(Qs.frameSize/4):0,ws=null;for(;Ts+4<=ss.length&&1683496997===fs.getUint32(Ts);){const Qs=vf(ss.subarray(Ts));if(!Qs)break;ws??=Qs,Ts+=Qs.frameSize}if(Qs)return{frameSize:ws?Ts:Qs.frameSize,sampleRate:Qs.sampleRate,numberOfChannels:Qs.numberOfChannels,sampleCount:Qs.sampleCount,channelLayout:Qs.channelLayout,pcmResolution:Qs.pcmResolution,bitRate:Qs.bitRate,core:Qs,hasExtensions:null!==ws};if(!ws?.asset)return null;const{asset:Ds}=ws;return{frameSize:Ts,sampleRate:Ds.sampleRate,numberOfChannels:Ds.numberOfChannels,sampleCount:Ds.sampleCount,channelLayout:Ds.channelLayout,pcmResolution:Ds.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Ff=ss=>{if(ss.length<18)return null;if(127!==ss[0]||254!==ss[1]||128!==ss[2]||1!==ss[3])return null;const Qs=new MQ(ss);if(Qs.skipBits(32),Qs.skipBits(1),31!==Qs.readBits(5))return null;const fs=Qs.readBits(1),Ts=Qs.readBits(7)+1;if(Ts%8!==0)return null;const ws=Qs.readBits(14)+1;if(ws<96)return null;const Ds=Qs.readBits(6);if(Ds>=ff.length)return null;const Ks=SQ[Qs.readBits(4)];if(0===Ks)return null;const ls=sf[Qs.readBits(5)];if(0!==Qs.readBits(1))return null;Qs.skipBits(4),Qs.skipBits(5);const Fs=Qs.readBits(2);if(3===Fs)return null;Qs.skipBits(1),fs&&Qs.skipBits(16),Qs.skipBits(7);const vs=Qf[Qs.readBits(3)];if(0===vs)return null;const Us=0!==Fs;return{frameSize:ws,sampleRate:Ks,numberOfChannels:ff[Ds]+(Us?1:0),sampleCount:32*Ts,channelLayout:Tf[Ds]|(Us?8:0),amode:Ds,lfePresent:Us,bitRate:ls,pcmResolution:vs}},vf=ss=>{if(ss.length<10)return null;if(100!==ss[0]||88!==ss[1]||32!==ss[2]||37!==ss[3])return null;const Qs=new MQ(ss);Qs.skipBits(32),Qs.skipBits(8);const fs=Qs.readBits(2),Ts=Qs.readBits(1),ws=8+4*Ts,Ds=16+4*Ts;Qs.skipBits(ws);const Ks=Qs.readBits(Ds)+1,ls={frameSize:Ks,asset:null};if(!Qs.readBits(1))return ls;const Fs=wf[Qs.readBits(2)],vs=512*(Qs.readBits(3)+1);Qs.readBits(1)&&Qs.skipBits(36);const Us=Qs.readBits(3)+1,Hs=Qs.readBits(3)+1,as=[];for(let ys=0;ys<Us;ys++)as.push(Qs.readBits(fs+1));for(const ys of as)Qs.skipBits(8*TQ(ys));if(Qs.readBits(1)){Qs.skipBits(2);const ss=Qs.readBits(2)+1<<2,fs=Qs.readBits(2)+1;Qs.skipBits(fs*ss)}for(let ys=0;ys<Hs;ys++)Qs.skipBits(Ds);Qs.skipBits(9),Qs.skipBits(3),Qs.readBits(1)&&Qs.skipBits(4),Qs.readBits(1)&&Qs.skipBits(24),Qs.readBits(1)&&Qs.skipBits(8*(Qs.readBits(10)+1));const Bs=Qs.readBits(5)+1,Os=Df[Qs.readBits(4)],As=Qs.readBits(8)+1;let Ms=0;if(Qs.readBits(1)&&(As>2&&Qs.skipBits(1),As>6&&Qs.skipBits(1),Qs.readBits(1))){const ss=Qs.readBits(2)+1<<2;Ms=Qs.readBits(ss)}return 0===Fs||Qs.getBitsLeft()<0?ls:{frameSize:Ks,asset:{sampleRate:Os,numberOfChannels:As,sampleCount:Math.round(vs*Os/Fs),channelLayout:Ms,pcmResolution:Bs}}},Uf=ss=>{const Qs=new Uint8Array(20),fs=zs(Qs);fs.setUint32(0,ss.sampleRate),fs.setUint32(4,ss.bitRate),fs.setUint32(8,ss.bitRate),Qs[12]=ss.pcmResolution;const Ts=ss.core&&!ss.hasExtensions?1:0,ws=new MQ(Qs);return ws.seekToByte(13),ws.writeBits(2,Math.max(Kf.indexOf(ss.sampleCount),0)),ws.writeBits(5,Ts),ws.writeBits(1,ss.core?.lfePresent?1:0),ws.writeBits(6,ss.core?.amode??0),ws.writeBits(14,ss.core?ss.core.frameSize-1:0),ws.writeBits(1,0),ws.writeBits(3,0),ws.writeBits(16,ss.channelLayout),ws.writeBits(1,0),ws.writeBits(1,0),ws.writeBits(1,0),ws.writeBits(5,0),Qs},Hf=["avc","hevc","vp9","av1","vp8","prores"],af=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Bf=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],Of=[...Bf,...af],Af=["webvtt"],Mf=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],yf=["ap4x","ap4h","apch","apcn","apcs","apco"],ef=["dtsc","dtsh","dtsl","dtse"],nf=ss=>{const Qs=ss.split("."),fs=Number(Qs[1]),Ts=Qs[2],ws=(fs<<5)+Number(Ts.slice(0,-1)),Ds="H"===Ts.slice(-1)?1:0,Ks=Number(Qs[3]);return[129,ws,(Ds<<7)+((8===Ks?0:1)<<6)+((12===Ks?1:0)<<5)+((Qs[4]?Number(Qs[4]):0)<<4)+((Qs[5]?Number(Qs[5][0]):1)<<3)+((Qs[5]?Number(Qs[5][1]):1)<<2)+(Qs[5]?Number(Qs[5][2]):0),0]},Nf=/^pcm-([usf])(\\d+)(be)?$/,Gf=ss=>{if(ts(af.includes(ss)),"ulaw"===ss)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===ss)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const Qs=Nf.exec(ss);let fs;ts(Qs),fs="u"===Qs[1]?"unsigned":"s"===Qs[1]?"signed":"float";return{dataType:fs,sampleSize:Number(Qs[2])/8,littleEndian:"be"!==Qs[3],silentValue:"pcm-u8"===ss?128:0}},jf=ss=>ss.startsWith("avc1")||ss.startsWith("avc3")?"avc":ss.startsWith("hev1")||ss.startsWith("hvc1")?"hevc":"vp8"===ss?"vp8":ss.startsWith("vp09")?"vp9":ss.startsWith("av01")?"av1":yf.includes(ss)?"prores":"mp3"===ss||"mp4a.69"===ss||"mp4a.6B"===ss||"mp4a.6b"===ss||"mp4a.40.34"===ss?"mp3":ss.startsWith("mp4a.40.")||"mp4a.67"===ss?"aac":"opus"===ss||"Opus"===ss?"opus":"vorbis"===ss?"vorbis":"flac"===ss?"flac":"ac-3"===ss||"ac3"===ss?"ac3":"ec-3"===ss||"eac3"===ss?"eac3":ef.includes(ss)?"dts":"ulaw"===ss?"ulaw":"alaw"===ss?"alaw":Nf.test(ss)?ss:"webvtt"===ss?"webvtt":null,Cf=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...yf],kf=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,hf=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,Zf=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,Lf=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,df=(ss,Qs)=>{if(!ss)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Video chunk metadata must be an object.");if(!ss.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof ss.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof ss.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!Cf.some((Qs=>ss.decoderConfig.codec.startsWith(Qs))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ss.decoderConfig.codedWidth)||ss.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(ss.decoderConfig.codedHeight)||ss.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==ss.decoderConfig.displayAspectWidth&&(!Number.isInteger(ss.decoderConfig.displayAspectWidth)||ss.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==ss.decoderConfig.displayAspectHeight&&(!Number.isInteger(ss.decoderConfig.displayAspectHeight)||ss.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==ss.decoderConfig.displayAspectWidth!==(void 0!==ss.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==ss.decoderConfig.description&&!Ps(ss.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==ss.decoderConfig.colorSpace){const{colorSpace:Qs}=ss.decoderConfig;if("object"!==typeof Qs)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const fs=Object.keys(bs);if(null!=Qs.primaries&&!fs.includes(Qs.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${fs.join(", ")}.`);const Ts=Object.keys(Ws);if(null!=Qs.transfer&&!Ts.includes(Qs.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Ts.join(", ")}.`);const ws=Object.keys(Xs);if(null!=Qs.matrix&&!ws.includes(Qs.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${ws.join(", ")}.`);if(null!=Qs.fullRange&&"boolean"!==typeof Qs.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(ss.decoderConfig.codec.startsWith("avc1")||ss.decoderConfig.codec.startsWith("avc3")){if(!kf.test(ss.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(ss.decoderConfig.codec.startsWith("hev1")||ss.decoderConfig.codec.startsWith("hvc1")){if(!hf.test(ss.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(ss.decoderConfig.codec.startsWith("vp8")){if("vp8"!==ss.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(ss.decoderConfig.codec.startsWith("vp09")){if(!Zf.test(ss.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(ss.decoderConfig.codec.startsWith("av01")){if(!Lf.test(ss.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(yf.some((Qs=>ss.decoderConfig.codec.startsWith(Qs)))&&!yf.some((Qs=>ss.decoderConfig.codec===Qs)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${yf.join(", ")}.`);if(null!==Qs&&jf(ss.decoderConfig.codec)!==Qs)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${ss.decoderConfig.codec}\' does not fit to the track codec \'${Qs}\'.`)},tf=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Jf=(ss,Qs)=>{if(!ss)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Audio chunk metadata must be an object.");if(!ss.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof ss.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof ss.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!tf.some((Qs=>ss.decoderConfig.codec.startsWith(Qs))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ss.decoderConfig.sampleRate)||ss.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(ss.decoderConfig.numberOfChannels)||ss.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==ss.decoderConfig.description&&!Ps(ss.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(ss.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==ss.decoderConfig.codec&&"mp4a.6B"!==ss.decoderConfig.codec&&"mp4a.6b"!==ss.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(ss.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("mp3")||ss.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==ss.decoderConfig.codec&&"mp4a.69"!==ss.decoderConfig.codec&&"mp4a.6B"!==ss.decoderConfig.codec&&"mp4a.6b"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(ss.decoderConfig.codec.startsWith("opus")){if("opus"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(ss.decoderConfig.description&&ss.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(ss.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!ss.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("flac")){if("flac"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const Qs=42;if(!ss.decoderConfig.description||ss.decoderConfig.description.byteLength<Qs)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(ss.decoderConfig.codec.startsWith("ac-3")||ss.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(ss.decoderConfig.codec.startsWith("ec-3")||ss.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==ss.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(ss.decoderConfig.codec.startsWith("dts")){if(!ef.includes(ss.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${ef.join(", ")}.`)}else if((ss.decoderConfig.codec.startsWith("pcm")||ss.decoderConfig.codec.startsWith("ulaw")||ss.decoderConfig.codec.startsWith("alaw"))&&!af.includes(ss.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${af.join(", ")}).`);if(null!==Qs&&jf(ss.decoderConfig.codec)!==Qs)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${ss.decoderConfig.codec}\' does not fit to the track codec \'${Qs}\'.`)},rf=ss=>{if(!ss)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof ss)throw new TypeError("Subtitle metadata must be an object.");if(!ss.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof ss.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof ss.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var uf;!function(ss){ss[ss.FrameCount=1]="FrameCount",ss[ss.FileSize=2]="FileSize",ss[ss.Toc=4]="Toc"}(uf||(uf={}));class If{constructor(ss,Qs,fs,Ts,ws){this.bytes=ss,this.view=Qs,this.offset=fs,this.start=Ts,this.end=ws,this.bufferPos=Ts-fs}static tempFromBytes(ss){return new If(ss,zs(ss),0,0,ss.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(ss){this.bufferPos=ss-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(ss){this.bufferPos+=ss}slice(ss){let Qs=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-ss;if(ss<this.start||ss+Qs>this.end)throw new RangeError("Slicing outside of original slice.");return new If(this.bytes,this.view,this.offset,ss,ss+Qs)}}const pf=(ss,Qs)=>{if(ss.filePos<ss.start||ss.filePos+Qs>ss.end)throw new RangeError(`Tried reading [${ss.filePos}, ${ss.filePos+Qs}), but slice is [${ss.start}, ${ss.end}). This is likely an internal error, please report it alongside the file that caused it.`)},xf=(ss,Qs)=>{pf(ss,Qs);const fs=ss.bytes.subarray(ss.bufferPos,ss.bufferPos+Qs);return ss.bufferPos+=Qs,fs};var qf,mf;!function(ss){ss[ss.Unsynchronisation=128]="Unsynchronisation",ss[ss.ExtendedHeader=64]="ExtendedHeader",ss[ss.ExperimentalIndicator=32]="ExperimentalIndicator",ss[ss.Footer=16]="Footer"}(qf||(qf={})),function(ss){ss[ss.ISO_8859_1=0]="ISO_8859_1",ss[ss.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",ss[ss.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",ss[ss.UTF_8=3]="UTF_8"}(mf||(mf={}));class Vf{constructor(ss){this.mutex=new os,this.trackTimestampInfo=new WeakMap,this.output=ss}onTrackClose(ss){}validateTimestamp(ss,Qs,fs){let Ts=this.trackTimestampInfo.get(ss);if(Ts){if(fs&&(Ts.maxTimestampBeforeLastKeyPacket=Ts.maxTimestamp),null!==Ts.maxTimestampBeforeLastKeyPacket&&Qs<Ts.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Qs}s, but largest timestamp is ${Ts.maxTimestampBeforeLastKeyPacket}s.`);Ts.maxTimestamp=Math.max(Ts.maxTimestamp,Qs)}else{if(!fs)throw new Error("First packet must be a key packet.");Ts={maxTimestamp:Qs,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(ss,Ts)}}}const Ef=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const zf=ss=>{const Qs=Math.floor(ss/36e5),fs=Math.floor(ss%36e5/6e4),Ts=Math.floor(ss%6e4/1e3),ws=ss%1e3;return Qs.toString().padStart(2,"0")+":"+fs.toString().padStart(2,"0")+":"+Ts.toString().padStart(2,"0")+"."+ws.toString().padStart(3,"0")};class Yf{constructor(ss){this.writer=ss,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(ss){this.helperView.setUint32(0,ss,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(ss){this.helperView.setUint32(0,Math.floor(ss/2**32),!1),this.helperView.setUint32(4,ss,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(ss){for(let Qs=0;Qs<ss.length;Qs++)this.helperView.setUint8(Qs%8,ss.charCodeAt(Qs)),Qs%8===7&&this.writer.write(this.helper);ss.length%8!==0&&this.writer.write(this.helper.subarray(0,ss.length%8))}writeBox(ss){if(this.offsets.set(ss,this.writer.getPos()),ss.contents&&!ss.children)this.writeBoxHeader(ss,ss.size??ss.contents.byteLength+8),this.writer.write(ss.contents);else{const Qs=this.writer.getPos();if(this.writeBoxHeader(ss,0),ss.contents&&this.writer.write(ss.contents),ss.children)for(const ws of ss.children)ws&&this.writeBox(ws);const fs=this.writer.getPos(),Ts=ss.size??fs-Qs;this.writer.seek(Qs),this.writeBoxHeader(ss,Ts),this.writer.seek(fs)}}writeBoxHeader(ss,Qs){this.writeU32(ss.largeSize?1:Qs),this.writeAscii(ss.type),ss.largeSize&&this.writeU64(Qs)}measureBoxHeader(ss){return 8+(ss.largeSize?8:0)}patchBox(ss){const Qs=this.offsets.get(ss);ts(void 0!==Qs);const fs=this.writer.getPos();this.writer.seek(Qs),this.writeBox(ss),this.writer.seek(fs)}measureBox(ss){if(ss.contents&&!ss.children){return this.measureBoxHeader(ss)+ss.contents.byteLength}{let Qs=this.measureBoxHeader(ss);if(ss.contents&&(Qs+=ss.contents.byteLength),ss.children)for(const fs of ss.children)fs&&(Qs+=this.measureBox(fs));return Qs}}}const gf=new Uint8Array(8),bf=new DataView(gf.buffer),Wf=ss=>[(ss%256+256)%256],Xf=ss=>(bf.setUint16(0,ss,!1),[gf[0],gf[1]]),Rf=ss=>(bf.setInt16(0,ss,!1),[gf[0],gf[1]]),Pf=ss=>(bf.setUint32(0,ss,!1),[gf[1],gf[2],gf[3]]),of=ss=>(bf.setUint32(0,ss,!1),[gf[0],gf[1],gf[2],gf[3]]),Sf=ss=>(bf.setInt32(0,ss,!1),[gf[0],gf[1],gf[2],gf[3]]),sT=ss=>(bf.setUint32(0,Math.floor(ss/2**32),!1),bf.setUint32(4,ss,!1),[gf[0],gf[1],gf[2],gf[3],gf[4],gf[5],gf[6],gf[7]]),QT=ss=>(bf.setInt32(0,Math.floor(ss/2**32),!1),bf.setUint32(4,ss,!1),[gf[0],gf[1],gf[2],gf[3],gf[4],gf[5],gf[6],gf[7]]),fT=ss=>(bf.setInt16(0,256*ss,!1),[gf[0],gf[1]]),TT=ss=>(bf.setInt32(0,65536*ss,!1),[gf[0],gf[1],gf[2],gf[3]]),wT=ss=>(bf.setInt32(0,2**30*ss,!1),[gf[0],gf[1],gf[2],gf[3]]),DT=(ss,Qs)=>{const fs=[];let Ts=ss;do{let ss=127&Ts;Ts>>=7,fs.length>0&&(ss|=128),fs.push(ss),void 0!==Qs&&Qs--}while(Ts>0||Qs);return fs.reverse()},KT=function(ss){let Qs=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const fs=Array(ss.length).fill(null).map(((Qs,fs)=>ss.charCodeAt(fs)));return Qs&&fs.push(0),fs},lT=ss=>[TT(ss[0]),TT(ss[1]),wT(ss[2]),TT(ss[3]),TT(ss[4]),wT(ss[5]),TT(ss[6]),TT(ss[7]),wT(ss[8])],FT=(ss,Qs,fs)=>({type:ss,contents:Qs&&new Uint8Array(Qs.flat(10)),children:fs}),vT=(ss,Qs,fs,Ts,ws)=>FT(ss,[Wf(Qs),Pf(fs),Ts??[]],ws),UT=()=>FT("styp",[KT("iso5"),of(0),KT("iso5"),KT("iso6"),KT("mp41"),KT("cmfc"),KT("dash")]),HT=(ss,Qs)=>{const fs=Math.max(0,ss.minWrittenTimestamp);let Ts=Math.max(0,ss.maxWrittenEndTimestamp-fs);return Number.isFinite(Ts)||(Ts=0),vT("sidx",1,0,[of(1),of(Ew),sT(Yw(fs,Ew)),sT(0),Xf(0),Xf(1),of(2147483647&Qs),of(Yw(Ts,Ew)),of(0)])},aT=ss=>({type:"mdat",largeSize:ss}),BT=ss=>FT("moov",void 0,[OT(ss.creationTime,ss.trackDatas),...ss.trackDatas.map((Qs=>AT(Qs,ss.creationTime))),ss.isFragmented?fw(ss.trackDatas):null,Mw(ss)]),OT=(ss,Qs)=>{const fs=Math.max(0,...Qs.map((ss=>Math.max(0,Yw(gw(ss),Ew)+Yw(ss.startTimestampOffset??0,Ew))))),Ts=Math.max(0,...Qs.map((ss=>ss.track.id)))+1,ws=!ms(ss)||!ms(fs),Ds=ws?sT:of;return vT("mvhd",+ws,0,[Ds(ss),Ds(ss),of(Ew),Ds(fs),TT(1),fT(1),Array(10).fill(0),lT(us),Array(24).fill(0),of(Ts)])},AT=(ss,Qs)=>{const fs=zw(ss),Ts=null!==ss.startTimestampOffset&&0!==ss.startTimestampOffset;return FT("trak",void 0,[MT(ss,Qs),Ts?yT(ss):null,eT(ss,Qs),void 0!==fs.name?FT("udta",void 0,[FT("name",[...gs.encode(fs.name)])]):null])},MT=(ss,Qs)=>{const fs=Math.max(0,Yw(gw(ss),Ew)+Yw(ss.startTimestampOffset??0,Ew)),Ts=!ms(Qs)||!ms(fs),ws=Ts?sT:of;let Ds;if("video"===ss.type&&ss.track.metadata.transformationMatrix)Ds=ss.track.metadata.transformationMatrix;else if("video"===ss.type){const{rotation:Qs,flip:fs}=ss.track.metadata;Ds=((ss,Qs,fs)=>{const[Ts,ws,,Ds,Ks]=ss,ls=Math.abs(Ts)*Qs+Math.abs(Ds)*fs,Fs=Math.abs(ws)*Qs+Math.abs(Ks)*fs;return xs(xs(ps(-Qs/2,-fs/2),ss),ps(ls/2,Fs/2))})(xs(Is(Qs??0),[fs?-1:1,0,0,0,1,0,0,0,1]),ss.info.width,ss.info.height)}else Ds=us;let Ks=2;!1!==ss.track.metadata.disposition?.default&&(Ks|=1);const ls="video"===ss.type?0:"audio"===ss.type?1:"subtitle"===ss.type?2:sQ(ss);return vT("tkhd",+Ts,Ks,[ws(Qs),ws(Qs),of(ss.track.id),of(0),ws(fs),Array(8).fill(0),Xf(0),Xf(ls),fT("audio"===ss.type?1:0),Xf(0),lT(Ds),TT("video"===ss.type?ss.info.width:0),TT("video"===ss.type?ss.info.height:0)])},yT=ss=>{const Qs=ss.startTimestampOffset;if(ts(null!==Qs),Qs>0){const fs=Yw(Qs,Ew),Ts=Yw(gw(ss),Ew),ws=!ms(fs)||!ms(Ts),Ds=ws?sT:of,Ks=ws?QT:Sf;return FT("edts",void 0,[vT("elst",ws?1:0,0,[of(2),Ds(fs),Ks(-1),TT(1),Ds(Ts),Ks(0),TT(1)])])}{const Ts=Yw(-Qs,ss.timescale),ws=Math.max(0,Yw(gw(ss),Ew)+Yw(Qs,Ew)),Ds=!((fs=Ts)>=-(2**31)&&fs<2**31)||!ms(ws),Ks=Ds?sT:of,ls=Ds?QT:Sf;return FT("edts",void 0,[vT("elst",Ds?1:0,0,[of(1),Ks(ws),ls(Ts),TT(1)])])}var fs},eT=(ss,Qs)=>FT("mdia",void 0,[nT(ss,Qs),GT(!0,NT[ss.type],cT[ss.type]),jT(ss)]),nT=(ss,Qs)=>{const fs=Yw(gw(ss),ss.timescale),Ts=!ms(Qs)||!ms(fs),ws=Ts?sT:of;return vT("mdhd",+Ts,0,[ws(Qs),ws(Qs),of(ss.timescale),ws(fs),Xf(Jw(ss.track.metadata.languageCode??fQ)),Xf(0)])},NT={video:"vide",audio:"soun",subtitle:"text"},cT={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},GT=function(ss,Qs,fs){let Ts=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return vT("hdlr",0,0,[ss?KT("mhlr"):of(0),KT(Qs),KT(Ts),of(0),of(0),KT(fs,!0)])},jT=ss=>FT("minf",void 0,[CT[ss.type](),kT(),LT(ss)]),CT={video:()=>vT("vmhd",0,1,[Xf(0),Xf(0),Xf(0),Xf(0)]),audio:()=>vT("smhd",0,0,[Xf(0),Xf(0)]),subtitle:()=>vT("nmhd",0,0)},kT=()=>FT("dinf",void 0,[hT()]),hT=()=>vT("dref",0,0,[of(1)],[ZT()]),ZT=()=>vT("url ",0,1),LT=ss=>{const Qs=ss.compositionTimeOffsetTable.length>1||ss.compositionTimeOffsetTable.some((ss=>0!==ss.sampleCompositionTimeOffset));return FT("stbl",void 0,[dT(ss),XT(ss),Qs?sw(ss):null,Qs?Qw(ss):null,PT(ss),oT(ss),ST(ss),RT(ss)])},dT=ss=>{let Qs;if("video"===ss.type)Qs=tT(kw(ss.track.source._codec,ss.info.decoderConfig.codec),ss);else if("audio"===ss.type){const fs=Zw(ss.track.source._codec,ss.info.decoderConfig.codec,ss.muxer.isQuickTime);ts(fs),Qs=pT(fs,ss)}else"subtitle"===ss.type&&(Qs=WT(dw[ss.track.source._codec],ss));return ts(Qs),vT("stsd",0,0,[of(1)],[Qs])},tT=(ss,Qs)=>FT(ss,[Array(6).fill(0),Xf(1),Xf(0),Xf(0),Array(12).fill(0),Xf(Qs.info.width),Xf(Qs.info.height),of(4718592),of(4718592),of(0),Xf(1),Wf(18),KT(ZQ),Array(13).fill(0),Xf(Qs.info.hasAlphaChannel?32:24),Rf(65535)],[hw[Qs.track.source._codec]?.(Qs)??null,rT(Qs),Rs(Qs.info.decoderConfig.colorSpace)?null:uT(Qs),JT(Qs)]),JT=ss=>0===ss.avgBitrate&&0===ss.maxBitrate?null:FT("btrt",[of(0),of(ss.maxBitrate),of(ss.avgBitrate)]),rT=ss=>ss.info.pixelAspectRatio.num===ss.info.pixelAspectRatio.den?null:FT("pasp",[of(ss.info.pixelAspectRatio.num),of(ss.info.pixelAspectRatio.den)]),uT=ss=>{const Qs=ss.info.decoderConfig.colorSpace;return FT("colr",[KT(ss.muxer.isQuickTime?"nclc":"nclx"),Xf(null!=Qs?.primaries?bs[Qs.primaries]:2),Xf(null!=Qs?.transfer?Ws[Qs.transfer]:2),Xf(null!=Qs?.matrix?Xs[Qs.matrix]:2),ss.muxer.isQuickTime?[]:Wf((Qs?.fullRange?1:0)<<7)])},IT=ss=>{if(!ss.info.decoderConfig)return null;const Qs=ss.info.decoderConfig,fs=Qs.codec.split("."),Ts=Number(fs[1]),ws=Number(fs[2]),Ds=(Number(fs[3])<<4)+((fs[4]?Number(fs[4]):1)<<1)+(fs[8]?Number(fs[8]):Number(Qs.colorSpace?.fullRange??0)),Ks=fs[5]?Number(fs[5]):Qs.colorSpace?.primaries?bs[Qs.colorSpace.primaries]:1,ls=fs[6]?Number(fs[6]):Qs.colorSpace?.transfer?Ws[Qs.colorSpace.transfer]:1,Fs=fs[7]?Number(fs[7]):Qs.colorSpace?.matrix?Xs[Qs.colorSpace.matrix]:1;return vT("vpcC",1,0,[Wf(Ts),Wf(ws),Wf(Ds),Wf(Ks),Wf(ls),Wf(Fs),Xf(0)])},pT=(ss,Qs)=>{let fs,Ts=0,ws=16;const Ds=af.includes(Qs.track.source._codec);if(Ds){const ss=Qs.track.source._codec,{sampleSize:fs}=Gf(ss);ws=8*fs,ws>16&&(Ts=1)}if(Qs.muxer.isQuickTime&&(Ts=1),0===Ts)fs=[Array(6).fill(0),Xf(1),Xf(Ts),Xf(0),of(0),Xf(Qs.info.numberOfChannels),Xf(ws),Xf(0),Xf(0),Xf(Qs.info.sampleRate<65536?Qs.info.sampleRate:0),Xf(0)];else{const ss=Ds?0:-2;fs=[Array(6).fill(0),Xf(1),Xf(Ts),Xf(0),of(0),Xf(Qs.info.numberOfChannels),Xf(Math.min(ws,16)),Rf(ss),Xf(0),Xf(Qs.info.sampleRate<65536?Qs.info.sampleRate:0),Xf(0),Ds?[of(1),of(ws/8),of(Qs.info.numberOfChannels*ws/8)]:[of(0),of(0),of(0)],of(2)]}return FT(ss,fs,[Lw(Qs.track.source._codec,Qs.muxer.isQuickTime)?.(Qs)??null,JT(Qs)])},xT=ss=>{let Qs;switch(ss.track.source._codec){case"aac":Qs=64;break;case"mp3":Qs=107;break;case"vorbis":Qs=221;break;default:throw new Error(`Unhandled audio codec: ${ss.track.source._codec}`)}let fs=[...Wf(Qs),...Wf(21),...Pf(0),...of(ss.maxBitrate),...of(ss.avgBitrate)];if(ss.info.decoderConfig.description){const Qs=Es(ss.info.decoderConfig.description);fs=[...fs,...Wf(5),...DT(Qs.byteLength),...Qs]}return fs=[...Xf(1),...Wf(0),...Wf(4),...DT(fs.length),...fs,...Wf(6),...Wf(1),...Wf(2)],fs=[...Wf(3),...DT(fs.length),...fs],vT("esds",0,0,fs)},qT=ss=>FT("wave",void 0,[mT(ss),iT(ss),FT("\\0\\0\\0\\0")]),mT=ss=>FT("frma",[KT(Zw(ss.track.source._codec,ss.info.decoderConfig.codec,ss.muxer.isQuickTime))]),iT=ss=>{const{littleEndian:Qs}=Gf(ss.track.source._codec);return FT("enda",[Xf(+Qs)])},VT=ss=>{let Qs=ss.info.numberOfChannels,fs=3840,Ts=ss.info.sampleRate,ws=0,Ds=0,Ks=new Uint8Array(0);const ls=ss.info.decoderConfig?.description;if(ls){ts(ls.byteLength>=18);const ss=Es(ls),Fs=RQ(ss);Qs=Fs.outputChannelCount,fs=Fs.preSkip,Ts=Fs.inputSampleRate,ws=Fs.outputGain,Ds=Fs.channelMappingFamily,Fs.channelMappingTable&&(Ks=Fs.channelMappingTable)}return FT("dOps",[Wf(0),Wf(Qs),Xf(fs),of(Ts),Rf(ws),Wf(Ds),...Ks])},ET=ss=>{const Qs=ss.info.decoderConfig?.description;ts(Qs);const fs=Es(Qs);return vT("dfLa",0,0,[...fs.subarray(4)])},zT=ss=>{const{littleEndian:Qs,sampleSize:fs}=Gf(ss.track.source._codec);return vT("pcmC",0,0,[Wf(+Qs),Wf(8*fs)])},YT=ss=>{ts(ss.info.primingPacket);const Qs=(ss=>{if(ss.length<7)return null;if(11!==ss[0]||119!==ss[1])return null;const Qs=new MQ(ss);Qs.skipBits(16),Qs.skipBits(16);const fs=Qs.readBits(2);if(3===fs)return null;const Ts=Qs.readBits(6),ws=Qs.readBits(5);if(ws>8)return null;const Ds=Qs.readBits(3),Ks=Qs.readBits(3);return 0!==(1&Ks)&&1!==Ks&&Qs.skipBits(2),0!==(4&Ks)&&Qs.skipBits(2),2===Ks&&Qs.skipBits(2),{fscod:fs,bsid:ws,bsmod:Ds,acmod:Ks,lfeon:Qs.readBits(1),bitRateCode:Math.floor(Ts/2)}})(ss.info.primingPacket.data);if(!Qs)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const fs=new Uint8Array(3),Ts=new MQ(fs);return Ts.writeBits(2,Qs.fscod),Ts.writeBits(5,Qs.bsid),Ts.writeBits(3,Qs.bsmod),Ts.writeBits(3,Qs.acmod),Ts.writeBits(1,Qs.lfeon),Ts.writeBits(5,Qs.bitRateCode),Ts.writeBits(5,0),FT("dac3",[...fs])},gT=ss=>{ts(ss.info.primingPacket);const Qs=(ss=>{if(ss.length<6)return null;if(11!==ss[0]||119!==ss[1])return null;const Qs=new MQ(ss);Qs.skipBits(16);const fs=Qs.readBits(2);if(Qs.skipBits(3),0!==fs&&2!==fs)return null;const Ts=Qs.readBits(11),ws=Qs.readBits(2);let Ds,Ks=0;3===ws?(Ks=Qs.readBits(2),Ds=3):Ds=Qs.readBits(2);const ls=Qs.readBits(3),Fs=Qs.readBits(1),vs=Qs.readBits(5);if(vs<11||vs>16)return null;const Us=oQ[Ds];let Hs;return Hs=ws<3?kQ[ws]/1e3:hQ[Ks]/1e3,{dataRate:Math.round((Ts+1)*Hs/(16*Us)),substreams:[{fscod:ws,fscod2:Ks,bsid:vs,bsmod:0,acmod:ls,lfeon:Fs,numDepSub:0,chanLoc:0}]}})(ss.info.primingPacket.data);if(!Qs)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let fs=16;for(const Ks of Qs.substreams)fs+=23,Ks.numDepSub>0?fs+=9:fs+=1;const Ts=Math.ceil(fs/8),ws=new Uint8Array(Ts),Ds=new MQ(ws);Ds.writeBits(13,Qs.dataRate),Ds.writeBits(3,Qs.substreams.length-1);for(const Ks of Qs.substreams)Ds.writeBits(2,Ks.fscod),Ds.writeBits(5,Ks.bsid),Ds.writeBits(1,0),Ds.writeBits(1,0),Ds.writeBits(3,Ks.bsmod),Ds.writeBits(3,Ks.acmod),Ds.writeBits(1,Ks.lfeon),Ds.writeBits(3,0),Ds.writeBits(4,Ks.numDepSub),Ks.numDepSub>0?Ds.writeBits(9,Ks.chanLoc):Ds.writeBits(1,0);return FT("dec3",[...ws])},bT=ss=>{ts(ss.info.primingPacket);const Qs=lf(ss.info.primingPacket.data);if(!Qs)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return FT("ddts",[...Uf(Qs)])},WT=(ss,Qs)=>FT(ss,[Array(6).fill(0),Xf(1)],[tw[Qs.track.source._codec](Qs),JT(Qs)]),XT=ss=>vT("stts",0,0,[of(ss.timeToSampleTable.length),ss.timeToSampleTable.map((ss=>[of(ss.sampleCount),of(ss.sampleDelta)]))]),RT=ss=>{if(ss.samples.every((ss=>"key"===ss.type)))return null;const Qs=[...ss.samples.entries()].filter((ss=>{let[,Qs]=ss;return"key"===Qs.type}));return vT("stss",0,0,[of(Qs.length),Qs.map((ss=>{let[Qs]=ss;return of(Qs+1)}))])},PT=ss=>vT("stsc",0,0,[of(ss.compactlyCodedChunkTable.length),ss.compactlyCodedChunkTable.map((ss=>[of(ss.firstChunk),of(ss.samplesPerChunk),of(1)]))]),oT=ss=>{if("audio"===ss.type&&ss.info.requiresPcmTransformation){const{sampleSize:Qs}=Gf(ss.track.source._codec);return vT("stsz",0,0,[of(Qs*ss.info.numberOfChannels),of(ss.samples.reduce(((Qs,fs)=>Qs+Yw(fs.duration,ss.timescale)),0))])}return vT("stsz",0,0,[of(0),of(ss.samples.length),ss.samples.map((ss=>of(ss.size)))])},ST=ss=>ss.finalizedChunks.length>0&&qs(ss.finalizedChunks).offset>=2**32?vT("co64",0,0,[of(ss.finalizedChunks.length),ss.finalizedChunks.map((ss=>sT(ss.offset)))]):vT("stco",0,0,[of(ss.finalizedChunks.length),ss.finalizedChunks.map((ss=>of(ss.offset)))]),sw=ss=>vT("ctts",1,0,[of(ss.compositionTimeOffsetTable.length),ss.compositionTimeOffsetTable.map((ss=>[of(ss.sampleCount),Sf(ss.sampleCompositionTimeOffset)]))]),Qw=ss=>{let Qs=1/0,fs=-1/0,Ts=1/0,ws=-1/0;ts(ss.compositionTimeOffsetTable.length>0),ts(ss.samples.length>0);for(let Ks=0;Ks<ss.compositionTimeOffsetTable.length;Ks++){const Ts=ss.compositionTimeOffsetTable[Ks];Qs=Math.min(Qs,Ts.sampleCompositionTimeOffset),fs=Math.max(fs,Ts.sampleCompositionTimeOffset)}for(let Ks=0;Ks<ss.samples.length;Ks++){const Qs=ss.samples[Ks];Ts=Math.min(Ts,Yw(Qs.timestamp,ss.timescale)),ws=Math.max(ws,Yw(Qs.timestamp+Qs.duration,ss.timescale))}const Ds=Math.max(-Qs,0);return ws>=2**31?null:vT("cslg",0,0,[Sf(Ds),Sf(Qs),Sf(fs),Sf(Ts),Sf(ws)])},fw=ss=>FT("mvex",void 0,ss.map(Tw)),Tw=ss=>vT("trex",0,0,[of(ss.track.id),of(1),of(0),of(0),of(0)]),ww=(ss,Qs)=>FT("moof",void 0,[Dw(ss),...Qs.map(lw)]),Dw=ss=>vT("mfhd",0,0,[of(ss)]),Kw=ss=>{let Qs=0,fs=0;const Ts="delta"===ss.type;return fs|=+Ts,Qs|=Ts?1:2,Qs<<24|fs<<16},lw=ss=>FT("traf",void 0,[Fw(ss),vw(ss),Uw(ss)]),Fw=ss=>{ts(ss.currentChunk);let Qs=0;Qs|=8,Qs|=16,Qs|=32,Qs|=131072;const fs=ss.currentChunk.samples[1]??ss.currentChunk.samples[0],Ts={duration:fs.timescaleUnitsToNextSample,size:fs.size,flags:Kw(fs)};return vT("tfhd",0,131128,[of(ss.track.id),of(Ts.duration),of(Ts.size),of(Ts.flags)])},vw=ss=>(ts(ss.currentChunk),vT("tfdt",1,0,[sT(Yw(ss.currentChunk.startTimestamp,ss.timescale))])),Uw=ss=>{ts(ss.currentChunk);const Qs=ss.currentChunk.samples.map((ss=>ss.timescaleUnitsToNextSample)),fs=ss.currentChunk.samples.map((ss=>ss.size)),Ts=ss.currentChunk.samples.map(Kw),ws=ss.currentChunk.samples.map((Qs=>Yw(Qs.timestamp-Qs.decodeTimestamp,ss.timescale))),Ds=new Set(Qs),Ks=new Set(fs),ls=new Set(Ts),Fs=new Set(ws),vs=2===ls.size&&Ts[0]!==Ts[1],Us=Ds.size>1,Hs=Ks.size>1,as=!vs&&ls.size>1,Bs=Fs.size>1||[...Fs].some((ss=>0!==ss));let Os=0;return Os|=1,Os|=4*+vs,Os|=256*+Us,Os|=512*+Hs,Os|=1024*+as,Os|=2048*+Bs,vT("trun",1,Os,[of(ss.currentChunk.samples.length),of(ss.currentChunk.offset-ss.currentChunk.moofOffset||0),vs?of(Ts[0]):[],ss.currentChunk.samples.map(((ss,Ds)=>[Us?of(Qs[Ds]):[],Hs?of(fs[Ds]):[],as?of(Ts[Ds]):[],Bs?Sf(ws[Ds]):[]]))])},Hw=ss=>vT("tfra",1,0,[of(ss.track.id),of(63),of(ss.finalizedChunks.length),ss.finalizedChunks.map((Qs=>[sT(Yw(Qs.samples[0].timestamp,ss.timescale)),sT(Qs.moofOffset),of(Qs.trafIndex+1),of(1),of(1)]))]),aw=()=>vT("mfro",0,0,[of(0)]),Bw=()=>FT("vtte"),Ow=(ss,Qs,fs,Ts,ws)=>FT("vttc",void 0,[null!==ws?FT("vsid",[Sf(ws)]):null,null!==fs?FT("iden",[...gs.encode(fs)]):null,null!==Qs?FT("ctim",[...gs.encode(zf(Qs))]):null,null!==Ts?FT("sttg",[...gs.encode(Ts)]):null,FT("payl",[...gs.encode(ss)])]),Aw=ss=>FT("vtta",[...gs.encode(ss)]),Mw=ss=>{const Qs=[],fs=ss.format._options.metadataFormat??"auto",Ts=ss.output._metadataTags;if("mdir"===fs||"auto"===fs&&!ss.isQuickTime){const ss=Gw(Ts);ss&&Qs.push(ss)}else if("mdta"===fs){const ss=jw(Ts);ss&&Qs.push(ss)}else("udta"===fs||"auto"===fs&&ss.isQuickTime)&&yw(Qs,ss.output._metadataTags);return 0===Qs.length?null:FT("udta",void 0,Qs)},yw=(ss,Qs)=>{for(const{key:fs,value:Ts}of FQ(Qs))switch(fs){case"title":ss.push(ew("\\xa9nam",Ts));break;case"description":ss.push(ew("\\xa9des",Ts));break;case"artist":ss.push(ew("\\xa9ART",Ts));break;case"album":ss.push(ew("\\xa9alb",Ts));break;case"albumArtist":ss.push(ew("albr",Ts));break;case"genre":ss.push(ew("\\xa9gen",Ts));break;case"date":ss.push(ew("\\xa9day",Ts.toISOString().slice(0,10)));break;case"comment":ss.push(ew("\\xa9cmt",Ts));break;case"lyrics":ss.push(ew("\\xa9lyr",Ts));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:sQ(fs)}if(Qs.raw)for(const fs in Qs.raw){const Ts=Qs.raw[fs];null==Ts||4!==fs.length||ss.some((ss=>ss.type===fs))||("string"===typeof Ts?ss.push(ew(fs,Ts)):Ts instanceof Uint8Array&&ss.push(FT(fs,Array.from(Ts))))}},ew=(ss,Qs)=>{const fs=gs.encode(Qs);return FT(ss,[Xf(fs.length),Xf(Jw("und")),Array.from(fs)])},nw={"image/jpeg":13,"image/png":14,"image/bmp":27},Nw=(ss,Qs)=>{const fs=[];for(const{key:Ts,value:ws}of FQ(ss))switch(Ts){case"title":fs.push({key:Qs?"title":"\\xa9nam",value:Cw(ws)});break;case"description":fs.push({key:Qs?"description":"\\xa9des",value:Cw(ws)});break;case"artist":fs.push({key:Qs?"artist":"\\xa9ART",value:Cw(ws)});break;case"album":fs.push({key:Qs?"album":"\\xa9alb",value:Cw(ws)});break;case"albumArtist":fs.push({key:Qs?"album_artist":"aART",value:Cw(ws)});break;case"comment":fs.push({key:Qs?"comment":"\\xa9cmt",value:Cw(ws)});break;case"genre":fs.push({key:Qs?"genre":"\\xa9gen",value:Cw(ws)});break;case"beatsPerMinute":Qs||fs.push({key:"tmpo",value:FT("data",[of(21),of(0),Xf(ws)])});break;case"lyrics":fs.push({key:Qs?"lyrics":"\\xa9lyr",value:Cw(ws)});break;case"date":fs.push({key:Qs?"date":"\\xa9day",value:Cw(ws.toISOString().slice(0,10))});break;case"images":for(const ss of ws)"coverFront"===ss.kind&&fs.push({key:"covr",value:FT("data",[of(nw[ss.mimeType]??0),of(0),Array.from(ss.data)])});break;case"trackNumber":if(Qs){const Qs=void 0!==ss.tracksTotal?`${ws}/${ss.tracksTotal}`:ws.toString();fs.push({key:"track",value:Cw(Qs)})}else fs.push({key:"trkn",value:FT("data",[of(0),of(0),Xf(0),Xf(ws),Xf(ss.tracksTotal??0),Xf(0)])});break;case"discNumber":Qs||fs.push({key:"disc",value:FT("data",[of(0),of(0),Xf(0),Xf(ws),Xf(ss.discsTotal??0),Xf(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:sQ(Ts)}if(ss.raw)for(const Ts in ss.raw){const ws=ss.raw[Ts];null==ws||!Qs&&4!==Ts.length||fs.some((ss=>ss.key===Ts))||("string"===typeof ws?fs.push({key:Ts,value:Cw(ws)}):ws instanceof Uint8Array?fs.push({key:Ts,value:FT("data",[of(0),of(0),Array.from(ws)])}):ws instanceof OQ&&fs.push({key:Ts,value:FT("data",[of(nw[ws.mimeType]??0),of(0),Array.from(ws.data)])}))}return fs},Gw=ss=>{const Qs=Nw(ss,!1);return 0===Qs.length?null:vT("meta",0,0,void 0,[GT(!1,"mdir","","appl"),FT("ilst",void 0,Qs.map((ss=>FT(ss.key,void 0,[ss.value]))))])},jw=ss=>{const Qs=Nw(ss,!0);return 0===Qs.length?null:FT("meta",void 0,[GT(!1,"mdta",""),vT("keys",0,0,[of(Qs.length)],Qs.map((ss=>FT("mdta",[...gs.encode(ss.key)])))),FT("ilst",void 0,Qs.map(((ss,Qs)=>{const fs=String.fromCharCode(...of(Qs+1));return FT(fs,void 0,[ss.value])})))])},Cw=ss=>FT("data",[of(1),of(0),...gs.encode(ss)]),kw=(ss,Qs)=>{switch(ss){case"avc":return Qs.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return Qs}},hw={avc:ss=>ss.info.decoderConfig&&FT("avcC",[...Es(ss.info.decoderConfig.description)]),hevc:ss=>ss.info.decoderConfig&&FT("hvcC",[...Es(ss.info.decoderConfig.description)]),vp8:IT,vp9:IT,av1:ss=>FT("av1C",nf(ss.info.decoderConfig.codec)),prores:null},Zw=(ss,Qs,fs)=>{switch(ss){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return Qs}if(fs)switch(ss){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(ss){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Lw=(ss,Qs)=>{switch(ss){case"aac":case"mp3":case"vorbis":return xT;case"opus":return VT;case"flac":return ET;case"ac3":return YT;case"eac3":return gT;case"dts":return bT}if(Qs)switch(ss){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return qT}else switch(ss){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return zT}return null},dw={webvtt:"wvtt"},tw={webvtt:ss=>FT("vttC",[...gs.encode(ss.info.config.description)])},Jw=ss=>{ts(3===ss.length);let Qs=0;for(let fs=0;fs<3;fs++)Qs<<=5,Qs+=ss.charCodeAt(fs)-96;return Qs};class rw{constructor(ss,Qs){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,ss._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=ss,ss._setMonotonicity(Qs),ss._writerAcquired=!0}start(){ts(!this.started),this.target._start(),this.started=!0}write(ss){ts(this.started&&!this.finalized),this.maybeTrackWrites(ss),this.target._write(ss,this.pos),this.pos+=ss.byteLength}seek(ss){this.pos=ss}getPos(){return this.pos}async flush(){return ts(this.started&&!this.finalized),this.target._flush()}async finalize(){ts(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(ss){if(!this.trackedWrites)return;let Qs=this.getPos();if(Qs<this.trackedStart){if(Qs+ss.byteLength<=this.trackedStart)return;ss=ss.subarray(this.trackedStart-Qs),Qs=0}const fs=Qs+ss.byteLength-this.trackedStart;let Ts=this.trackedWrites.byteLength;for(;Ts<fs;)Ts*=2;if(Ts!==this.trackedWrites.byteLength){const ss=new Uint8Array(Ts);ss.set(this.trackedWrites,0),this.trackedWrites=ss}this.trackedWrites.set(ss,Qs-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,Qs+ss.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const ss={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,ss}}fs(10);class uw extends aQ{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(ss){!1!==this._monotonicity&&(this._monotonicity=ss)}_dispatchWrite(ss,Qs){this.onwrite?.(ss,Qs),this._emit("write",{start:ss,end:Qs})}slice(ss){if(!Number.isInteger(ss)||ss<0)throw new TypeError("offset must be a non-negative integer.");return new mw(this,ss)}}const Iw=65536,pw=2**32;class xw extends uw{constructor(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!ss||"object"!==typeof ss)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==ss.onFinalize&&"function"!==typeof ss.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=ss,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Iw,{maxByteLength:pw})}catch{this._buffer=new ArrayBuffer(Iw),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Iw);this._bytes=new Uint8Array(this._buffer)}_ensureSize(ss){let Qs=this._buffer.byteLength;for(;Qs<ss;)Qs*=2;if(Qs!==this._buffer.byteLength){if(Qs>pw)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(Qs);else{const ss=new ArrayBuffer(Qs),fs=new Uint8Array(ss);fs.set(this._bytes,0),this._buffer=ss,this._bytes=fs}}}_start(){}_write(ss,Qs){this._ensureSize(Qs+ss.byteLength),this._bytes.set(ss,Qs),this._maxPos=Math.max(this._maxPos,Qs+ss.byteLength),this._dispatchWrite(Qs,Qs+ss.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(ss,Qs){return this._bytes.slice(ss,Qs)}}class qw extends uw{_start(){}_write(ss,Qs){this._dispatchWrite(Qs,Qs+ss.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class mw extends uw{constructor(ss,Qs){super(),this._baseTarget=ss,this._offset=Qs}_start(){}_write(ss,Qs){this._baseTarget._write(ss,this._offset+Qs),this._dispatchWrite(Qs,Qs+ss.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(ss){super._setMonotonicity(ss),this._baseTarget._setMonotonicity(ss)}}class iw{constructor(ss,Qs){if(this.rootPath=ss,this.getTarget=Qs,"string"!==typeof ss)throw new TypeError("rootPath must be a string.");if("function"!==typeof Qs)throw new TypeError("getTarget must be a function.")}}const Vw=ss=>{const Qs=ss.filePos,fs=xf(ss,9),Ts=new MQ(fs);if(4095!==Ts.readBits(12))return null;Ts.skipBits(1);if(0!==Ts.readBits(2))return null;const ws=Ts.readBits(1),Ds=Ts.readBits(2)+1,Ks=Ts.readBits(4);if(15===Ks)return null;Ts.skipBits(1);const ls=Ts.readBits(3);if(0===ls)throw new Error("ADTS frames with channel configuration 0 are not supported.");Ts.skipBits(1),Ts.skipBits(1),Ts.skipBits(1),Ts.skipBits(1);const Fs=Ts.readBits(13);Ts.skipBits(11);const vs=Ts.readBits(2)+1;if(1!==vs)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Us=null;return 1===ws?ss.filePos-=2:Us=Ts.readBits(16),{objectType:Ds,samplingFrequencyIndex:Ks,channelConfiguration:ls,frameLength:Fs,numberOfAacFrames:vs,crcCheck:Us,startPos:Qs}},Ew=57600,zw=ss=>{const Qs={},fs=ss.track;return void 0!==fs.metadata.name&&(Qs.name=fs.metadata.name),Qs},Yw=function(ss,Qs){const fs=ss*Qs;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(fs):fs},gw=ss=>{if(0===ss.samples.length)return 0;let Qs=1/0,fs=-1/0;for(let Ts=0;Ts<ss.samples.length;Ts++){const ws=ss.samples[Ts];ws.timestamp<Qs&&(Qs=ws.timestamp),ws.timestamp+ws.duration>fs&&(fs=ws.timestamp+ws.duration)}return Qs===1/0?0:fs-Qs};class bw extends Vf{constructor(ss,Qs){super(ss),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new xw,this.auxWriter=new rw(this.auxTarget,!1),this.auxBoxWriter=new Yf(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=Ss(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=Qs,this.formatOptions={...Qs._options},this.isQuickTime=Qs instanceof MD,this.isCmaf=Qs instanceof AD,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(Qs instanceof AD?1/0:1),this.auxWriter.start()}async start(){const ss=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((ss=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:ss instanceof xw)),this.boxWriter=new Yf(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof xw&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const ss=await this.output._getInitTarget(),Qs=new rw(ss,!0);Qs.start(),this.initWriter=Qs,this.initBoxWriter=new Yf(Qs)}const Qs=this.output.tracks.some((ss=>ss.isVideoTrack()&&"avc"===ss.source._codec));{const ss=this.initBoxWriter??this.boxWriter;if(ts(ss),this.formatOptions.onFtyp&&ss.writer.startTrackingWrites(),ss.writeBox((ss=>{const Qs=512;return ss.isQuickTime?FT("ftyp",[KT("qt  "),of(Qs),KT("qt  ")]):ss.fragmented?ss.cmaf?FT("ftyp",[KT("iso5"),of(Qs),KT("iso5"),KT("iso6"),KT("mp41"),KT("cmfc"),KT("dash")]):FT("ftyp",[KT("iso5"),of(Qs),KT("iso5"),KT("iso6"),KT("mp41")]):FT("ftyp",[KT("isom"),of(Qs),KT("isom"),ss.holdsAvc?KT("avc1"):[],KT("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:Qs,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:Qs,start:fs}=ss.writer.stopTrackingWrites();this.formatOptions.onFtyp(Qs,fs)}this.ftypSize=ss.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const fs of this.output.tracks)if(void 0===fs.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(ts(this.writer),ts(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=aT(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const fs of this.output.tracks)fs.isVideoTrack()&&fs.metadata.decoderConfig?this.getVideoTrackData(fs,fs.metadata.primingPacket??null,{decoderConfig:fs.metadata.decoderConfig}):fs.isAudioTrack()&&fs.metadata.decoderConfig&&this.getAudioTrackData(fs,fs.metadata.primingPacket??null,{decoderConfig:fs.metadata.decoderConfig});ss()}allTracksAreKnown(){for(const ss of this.output.tracks)if(!ss.source._closed&&!this.trackDatas.some((Qs=>Qs.track===ss)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const ss=this.trackDatas.map((ss=>{if("video"===ss.type)return ss.info.decoderConfig.codec;if("audio"===ss.type)return ss.info.decoderConfig.codec;return{webvtt:"wvtt"}[ss.track.source._codec]}));return(ss=>{let Qs=(ss.hasVideo?"video/":ss.hasAudio?"audio/":"application/")+(ss.isQuickTime?"quicktime":"mp4");ss.codecStrings.length>0&&(Qs+=`; codecs="${[...new Set(ss.codecStrings)].join(", ")}"`);return Qs})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((ss=>"video"===ss.type)),hasAudio:this.trackDatas.some((ss=>"audio"===ss.type)),codecStrings:ss})}getVideoTrackData(ss,Qs,fs){const Ts=this.trackDatas.find((Qs=>Qs.track===ss));if(Ts)return Ts;df(fs,ss.source._codec),ts(fs),ts(fs.decoderConfig);const ws={...fs.decoderConfig};ts(void 0!==ws.codedWidth),ts(void 0!==ws.codedHeight);let Ds=!1;if("avc"!==ss.source._codec||ws.description){if("hevc"===ss.source._codec&&!ws.description){if(!Qs)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const ss=iQ(Qs.data);if(!ss)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");ws.description=(ss=>{const Qs=[];Qs.push(ss.configurationVersion),Qs.push((3&ss.generalProfileSpace)<<6|(1&ss.generalTierFlag)<<5|31&ss.generalProfileIdc),Qs.push(ss.generalProfileCompatibilityFlags>>>24&255),Qs.push(ss.generalProfileCompatibilityFlags>>>16&255),Qs.push(ss.generalProfileCompatibilityFlags>>>8&255),Qs.push(255&ss.generalProfileCompatibilityFlags),Qs.push(...ss.generalConstraintIndicatorFlags),Qs.push(255&ss.generalLevelIdc),Qs.push(240|ss.minSpatialSegmentationIdc>>8&15),Qs.push(255&ss.minSpatialSegmentationIdc),Qs.push(252|3&ss.parallelismType),Qs.push(252|3&ss.chromaFormatIdc),Qs.push(248|7&ss.bitDepthLumaMinus8),Qs.push(248|7&ss.bitDepthChromaMinus8),Qs.push(ss.avgFrameRate>>8&255),Qs.push(255&ss.avgFrameRate),Qs.push((3&ss.constantFrameRate)<<6|(7&ss.numTemporalLayers)<<3|(1&ss.temporalIdNested)<<2|3&ss.lengthSizeMinusOne),Qs.push(255&ss.arrays.length);for(const fs of ss.arrays){Qs.push((1&fs.arrayCompleteness)<<7|63&fs.nalUnitType),Qs.push(fs.nalUnits.length>>8&255),Qs.push(255&fs.nalUnits.length);for(const ss of fs.nalUnits){Qs.push(ss.length>>8&255),Qs.push(255&ss.length);for(let fs=0;fs<ss.length;fs++)Qs.push(ss[fs])}}return new Uint8Array(Qs)})(ss),Ds=!0}}else{if(!Qs)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const ss=IQ(Qs.data);if(!ss)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");ws.description=(ss=>{const Qs=[];Qs.push(ss.configurationVersion),Qs.push(ss.avcProfileIndication),Qs.push(ss.profileCompatibility),Qs.push(ss.avcLevelIndication),Qs.push(252|3&ss.lengthSizeMinusOne),Qs.push(224|31&ss.sequenceParameterSets.length);for(const fs of ss.sequenceParameterSets){const ss=fs.byteLength;Qs.push(ss>>8),Qs.push(255&ss);for(let Ts=0;Ts<ss;Ts++)Qs.push(fs[Ts])}Qs.push(ss.pictureParameterSets.length);for(const fs of ss.pictureParameterSets){const ss=fs.byteLength;Qs.push(ss>>8),Qs.push(255&ss);for(let Ts=0;Ts<ss;Ts++)Qs.push(fs[Ts])}if((100===ss.avcProfileIndication||110===ss.avcProfileIndication||122===ss.avcProfileIndication||144===ss.avcProfileIndication)&&null!==ss.chromaFormat){ts(null!==ss.bitDepthLumaMinus8),ts(null!==ss.bitDepthChromaMinus8),ts(null!==ss.sequenceParameterSetExt),Qs.push(252|3&ss.chromaFormat),Qs.push(248|7&ss.bitDepthLumaMinus8),Qs.push(248|7&ss.bitDepthChromaMinus8),Qs.push(ss.sequenceParameterSetExt.length);for(const fs of ss.sequenceParameterSetExt){const ss=fs.byteLength;Qs.push(ss>>8),Qs.push(255&ss);for(let Ts=0;Ts<ss;Ts++)Qs.push(fs[Ts])}}return new Uint8Array(Qs)})(ss),Ds=!0}const Ks=((ss,Qs)=>{const fs=ss<0?-1:1;let Ts=0,ws=1,Ds=1,Ks=0,ls=ss=Math.abs(ss);for(;;){const ss=Math.floor(ls),Fs=ss*Ds+Ts,vs=ss*Ks+ws;if(vs>Qs)return{num:fs*Ds,den:Ks};if(Ts=Ds,ws=Ks,Ds=Fs,Ks=vs,ls=1/(ls-ss),!isFinite(ls))break}return{num:fs*Ds,den:Ks}})(1/(ss.metadata.frameRate??Ew),1e6).den,ls=ws.displayAspectWidth,Fs=ws.displayAspectHeight,vs=void 0===ls||void 0===Fs?{num:1,den:1}:UQ({num:ls*ws.codedHeight,den:Fs*ws.codedWidth}),Us="ap4h"===ws.codec||"ap4x"===ws.codec,Hs={muxer:this,track:ss,type:"video",info:{width:ws.codedWidth,height:ws.codedHeight,pixelAspectRatio:vs,decoderConfig:ws,requiresAnnexBTransformation:Ds,hasAlphaChannel:Us},timescale:Ks,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0};return this.trackDatas.push(Hs),this.trackDatas.sort(((ss,Qs)=>ss.track.id-Qs.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Hs}getAudioTrackData(ss,Qs,fs){const Ts=this.trackDatas.find((Qs=>Qs.track===ss));if(Ts)return Ts;Jf(fs,ss.source._codec),ts(fs),ts(fs.decoderConfig);const ws={...fs.decoderConfig};let Ds=!1;if("aac"===ss.source._codec&&!ws.description){if(!Qs)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const ss=Vw(If.tempFromBytes(Qs.data));if(!ss)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const fs=yQ[ss.samplingFrequencyIndex],Ts=eQ[ss.channelConfiguration];if(void 0===fs||void 0===Ts)throw new Error("Invalid ADTS frame header.");ws.description=nQ({objectType:ss.objectType,outputSampleRate:fs,outputNumberOfChannels:Ts}),Ds=!0}if(!Qs){if("ac3"===ss.source._codec||"eac3"===ss.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===ss.source._codec)throw new Error("DTS requires a priming packet.")}const Ks={muxer:this,track:ss,type:"audio",info:{numberOfChannels:fs.decoderConfig.numberOfChannels,sampleRate:fs.decoderConfig.sampleRate,decoderConfig:ws,requiresPcmTransformation:!this.isFragmented&&af.includes(ss.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Ds,primingPacket:Qs},timescale:ws.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0};return this.trackDatas.push(Ks),this.trackDatas.sort(((ss,Qs)=>ss.track.id-Qs.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Ks}getSubtitleTrackData(ss,Qs){const fs=this.trackDatas.find((Qs=>Qs.track===ss));if(fs)return fs;rf(Qs),ts(Qs),ts(Qs.config);const Ts={muxer:this,track:ss,type:"subtitle",info:{config:Qs.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ss.source._nominalBitrate??ss.metadata.averageBitrate??0,maxBitrate:ss.source._nominalBitrate??ss.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(Ts),this.trackDatas.sort(((ss,Qs)=>ss.track.id-Qs.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Ts}async addEncodedVideoPacket(ss,Qs,fs){const Ts=await this.mutex.acquire();try{const Ts=this.getVideoTrackData(ss,Qs,fs);let ws=Qs.data;if(Ts.info.requiresAnnexBTransformation){const ss=[...tQ(ws)].map((ss=>ws.subarray(ss.offset,ss.offset+ss.length)));if(0===ss.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");ws=uQ(ss,4)}this.validateTimestamp(Ts.track,Qs.timestamp,"key"===Qs.type);const Ds=this.createSampleForTrack(Ts,ws,Qs.timestamp,Qs.duration,Qs.type);await this.registerSample(Ts,Ds)}finally{Ts()}}async addEncodedAudioPacket(ss,Qs,fs){const Ts=await this.mutex.acquire();try{const Ts=this.getAudioTrackData(ss,Qs,fs);let ws=Qs.data;if(Ts.info.requiresAdtsStripping){const ss=Vw(If.tempFromBytes(ws));if(!ss)throw new Error("Expected ADTS frame, didn\'t get one.");const Qs=null===ss.crcCheck?7:9;ws=ws.subarray(Qs)}this.validateTimestamp(Ts.track,Qs.timestamp,"key"===Qs.type);let Ds=Qs.timestamp,Ks=Qs.duration;if(Ts.info.requiresPcmTransformation){const ss=Gf(Ts.info.decoderConfig.codec).sampleSize*Ts.info.numberOfChannels;if(Ks=ws.byteLength/ss/Ts.info.sampleRate,null!==Ts.info.expectedNextPcmPacketTimestamp){const ss=Ds-Ts.info.expectedNextPcmPacketTimestamp;if(ss<.01)Ds=Ts.info.expectedNextPcmPacketTimestamp;else{const Qs=await this.padWithSilence(Ts,Ts.info.expectedNextPcmPacketTimestamp,ss);Ds=Ts.info.expectedNextPcmPacketTimestamp+Qs}}Ts.info.expectedNextPcmPacketTimestamp=Ds+Ks}const ls=this.createSampleForTrack(Ts,ws,Ds,Ks,Qs.type);await this.registerSample(Ts,ls)}finally{Ts()}}async padWithSilence(ss,Qs,fs){const Ts=Yw(fs,ss.timescale);if(fs=Ts/ss.timescale,Ts>0){const{sampleSize:ws,silentValue:Ds}=Gf(ss.info.decoderConfig.codec),Ks=Ts*ss.info.numberOfChannels,ls=new Uint8Array(ws*Ks).fill(Ds),Fs=this.createSampleForTrack(ss,new Uint8Array(ls.buffer),Qs,fs,"key");await this.registerSample(ss,Fs)}return fs}async addSubtitleCue(ss,Qs,fs){const Ts=await this.mutex.acquire();try{const Ts=this.getSubtitleTrackData(ss,fs);this.validateTimestamp(Ts.track,Qs.timestamp,!0),"webvtt"===ss.source._codec&&(Ts.cueQueue.push(Qs),await this.processWebVTTCues(Ts,Qs.timestamp))}finally{Ts()}}async processWebVTTCues(ss,Qs){for(;ss.cueQueue.length>0;){ss.lastCueEndTimestamp??=Math.min(0,ss.cueQueue[0].timestamp);const fs=new Set([]);for(const Fs of ss.cueQueue)ts(Fs.timestamp<=Qs),ts(ss.lastCueEndTimestamp<=Fs.timestamp+Fs.duration),fs.add(Math.max(Fs.timestamp,ss.lastCueEndTimestamp)),fs.add(Fs.timestamp+Fs.duration);const Ts=[...fs].sort(((ss,Qs)=>ss-Qs)),ws=Ts[0],Ds=Ts[1]??ws;if(Qs<Ds)break;if(ss.lastCueEndTimestamp<ws){this.auxWriter.seek(0);const Qs=Bw();this.auxBoxWriter.writeBox(Qs);const fs=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Ts=this.createSampleForTrack(ss,fs,ss.lastCueEndTimestamp,ws-ss.lastCueEndTimestamp,"key");await this.registerSample(ss,Ts),ss.lastCueEndTimestamp=ws}this.auxWriter.seek(0);for(let Qs=0;Qs<ss.cueQueue.length;Qs++){const fs=ss.cueQueue[Qs];if(fs.timestamp>=Ds)break;Ef.lastIndex=0;const Ts=Ef.test(fs.text),Ks=fs.timestamp+fs.duration;let ls=ss.cueToSourceId.get(fs);if(void 0===ls&&Ds<Ks&&(ls=ss.nextSourceId++,ss.cueToSourceId.set(fs,ls)),fs.notes){const ss=Aw(fs.notes);this.auxBoxWriter.writeBox(ss)}const Fs=Ow(fs.text,Ts?ws:null,fs.identifier??null,fs.settings??null,ls??null);this.auxBoxWriter.writeBox(Fs),Ks===Ds&&ss.cueQueue.splice(Qs--,1)}const Ks=this.auxTarget._getSlice(0,this.auxWriter.getPos()),ls=this.createSampleForTrack(ss,Ks,ws,Ds-ws,"key");await this.registerSample(ss,ls),ss.lastCueEndTimestamp=Ds}}createSampleForTrack(ss,Qs,fs,Ts,ws){return{timestamp:fs,decodeTimestamp:fs,duration:Ts,data:Qs,size:Qs.byteLength,type:ws,timescaleUnitsToNextSample:Yw(Ts,ss.timescale)}}processTimestamps(ss,Qs){if(0===ss.timestampProcessingQueue.length)return;if("audio"===ss.type&&ss.info.requiresPcmTransformation){ts(!this.isFragmented),ss.startTimestampOffset??=ss.timestampProcessingQueue[0].timestamp;let Qs=0;for(let fs=0;fs<ss.timestampProcessingQueue.length;fs++){const Ts=ss.timestampProcessingQueue[fs];Qs+=Yw(Ts.duration,ss.timescale)}if(0===ss.timeToSampleTable.length)ss.timeToSampleTable.push({sampleCount:Qs,sampleDelta:1});else{qs(ss.timeToSampleTable).sampleCount+=Qs}return void(ss.timestampProcessingQueue.length=0)}const fs=ss.timestampProcessingQueue.map((ss=>ss.timestamp)).sort(((ss,Qs)=>ss-Qs));this.isFragmented?ss.startTimestampOffset??=Math.min(fs[0],0):ss.startTimestampOffset??=fs[0];for(let Ts=0;Ts<ss.timestampProcessingQueue.length;Ts++){const Qs=ss.timestampProcessingQueue[Ts];Qs.decodeTimestamp=fs[Ts];const ws=Yw(Qs.timestamp-Qs.decodeTimestamp,ss.timescale),Ds=Yw(Qs.duration,ss.timescale);if(null!==ss.lastTimescaleUnits){ts(ss.lastSample);const fs=Yw(Qs.decodeTimestamp,ss.timescale,!1),Ts=Math.round(fs-ss.lastTimescaleUnits);if(ts(Ts>=0),ss.lastTimescaleUnits+=Ts,ss.lastSample.timescaleUnitsToNextSample=Ts,!this.isFragmented){let Qs=qs(ss.timeToSampleTable);if(ts(Qs),1===Qs.sampleCount){Qs.sampleDelta=Ts;const fs=ss.timeToSampleTable[ss.timeToSampleTable.length-2];fs&&fs.sampleDelta===Ts&&(fs.sampleCount++,ss.timeToSampleTable.pop(),Qs=fs)}else Qs.sampleDelta!==Ts&&(Qs.sampleCount--,ss.timeToSampleTable.push(Qs={sampleCount:1,sampleDelta:Ts}));Qs.sampleDelta===Ds?Qs.sampleCount++:ss.timeToSampleTable.push({sampleCount:1,sampleDelta:Ds});const fs=qs(ss.compositionTimeOffsetTable);ts(fs),fs.sampleCompositionTimeOffset===ws?fs.sampleCount++:ss.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:ws})}}else ss.lastTimescaleUnits=Yw(Qs.decodeTimestamp,ss.timescale,!1),this.isFragmented||(ss.timeToSampleTable.push({sampleCount:1,sampleDelta:Ds}),ss.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:ws}));ss.lastSample=Qs}if(ss.timestampProcessingQueue.length=0,ts(ss.lastSample),ts(null!==ss.lastTimescaleUnits),void 0!==Qs&&0===ss.lastSample.timescaleUnitsToNextSample){ts("key"===Qs.type);const fs=Yw(Qs.timestamp,ss.timescale,!1),Ts=Math.round(fs-ss.lastTimescaleUnits);ss.lastSample.timescaleUnitsToNextSample=Ts}}async registerSample(ss,Qs){"key"===Qs.type&&this.processTimestamps(ss,Qs),ss.timestampProcessingQueue.push(Qs),this.isFragmented?(ss.sampleQueue.push(Qs),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(ss,Qs):await this.addSampleToTrack(ss,Qs)}async addSampleToTrack(ss,Qs){if(!this.isFragmented&&(ss.samples.push(Qs),"reserve"===this.fastStart)){const Qs=ss.track.metadata.maximumPacketCount;if(ts(void 0!==Qs),ss.samples.length>Qs)throw new Error(`Track #${ss.track.id} has already reached the maximum packet count (${Qs}). Either add less packets or increase the maximum packet count.`)}let fs=!1;if(ss.currentChunk){ss.currentChunk.startTimestamp=Math.min(ss.currentChunk.startTimestamp,Qs.timestamp);const Ts=Qs.timestamp-ss.currentChunk.startTimestamp;if(this.isFragmented){const ws=this.trackDatas.every((fs=>{if(ss===fs)return"key"===Qs.type;const Ts=fs.sampleQueue[0];return Ts?"key"===Ts.type:fs.closed}));Ts>=this.minimumFragmentDuration&&ws&&Qs.timestamp>this.maxWrittenTimestamp&&(fs=!0,await this.finalizeFragment())}else fs=Ts>=.5}else fs=!0;fs&&(ss.currentChunk&&await this.finalizeCurrentChunk(ss),ss.currentChunk={startTimestamp:Qs.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),ts(ss.currentChunk),ss.currentChunk.samples.push(Qs),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,Qs.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,Qs.timestamp+Qs.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,Qs.timestamp))}async finalizeCurrentChunk(ss){if(ts(!this.isFragmented),ts(this.writer),!ss.currentChunk)return;ss.finalizedChunks.push(ss.currentChunk),this.finalizedChunks.push(ss.currentChunk);let Qs=ss.currentChunk.samples.length;if("audio"===ss.type&&ss.info.requiresPcmTransformation&&(Qs=ss.currentChunk.samples.reduce(((Qs,fs)=>Qs+Yw(fs.duration,ss.timescale)),0)),0!==ss.compactlyCodedChunkTable.length&&qs(ss.compactlyCodedChunkTable).samplesPerChunk===Qs||ss.compactlyCodedChunkTable.push({firstChunk:ss.finalizedChunks.length,samplesPerChunk:Qs}),"in-memory"!==this.fastStart){ss.currentChunk.offset=this.writer.getPos();for(const Qs of ss.currentChunk.samples)ts(Qs.data),this.writer.write(Qs.data),Qs.data=null;await this.writer.flush()}else ss.currentChunk.offset=0}async interleaveSamples(){let ss=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(ts(this.isFragmented),ss||this.allTracksAreKnown())ss:for(;;){let Qs=null,fs=1/0;for(const ws of this.trackDatas){if(!ss&&0===ws.sampleQueue.length&&!ws.closed)break ss;ws.sampleQueue.length>0&&ws.sampleQueue[0].timestamp<fs&&(Qs=ws,fs=ws.sampleQueue[0].timestamp)}if(!Qs)break;const Ts=Qs.sampleQueue.shift();await this.addSampleToTrack(Qs,Ts)}}async finalizeFragment(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(ts(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const ss=this.initBoxWriter??this.boxWriter;ts(ss),this.formatOptions.onMoov&&ss.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const Qs=BT(this);if(ss.writeBox(Qs),this.formatOptions.onMoov){const{data:Qs,start:fs}=ss.writer.stopTrackingWrites();this.formatOptions.onMoov(Qs,fs)}if(this.isCmaf){ts(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Yf(this.writer);const ss=this.boxWriter.measureBox(UT()),Qs=this.boxWriter.measureBox(HT(this,0));this.segmentHeaderSize=ss+Qs,this.writer.seek(this.segmentHeaderSize)}}ts(this.writer),ts(this.boxWriter);const Qs=this.trackDatas.filter((ss=>ss.currentChunk));if(0===Qs.length)return void(ss&&await this.writer.flush());const fs=this.nextFragmentNumber++,Ts=ww(fs,Qs),ws=this.writer.getPos(),Ds=ws+this.boxWriter.measureBox(Ts);let Ks=Ds+8,ls=1/0;for(let as=0;as<Qs.length;as++){const ss=Qs[as];ts(ss.currentChunk),ts(null!==ss.startTimestampOffset),ss.currentChunk.offset=Ks,ss.currentChunk.moofOffset=ws,ss.currentChunk.trafIndex=as,ss.currentChunk.startTimestamp-=ss.startTimestampOffset;for(const Qs of ss.currentChunk.samples)Ks+=Qs.size,Qs.timestamp-=ss.startTimestampOffset,Qs.decodeTimestamp-=ss.startTimestampOffset;ls=Math.min(ls,ss.currentChunk.startTimestamp)}const Fs=Ks-Ds,vs=Fs>=2**32;if(vs)for(const as of Qs)as.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Us=ww(fs,Qs);if(this.boxWriter.writeBox(Us),this.formatOptions.onMoof){const{data:ss,start:Qs}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(ss,Qs,ls)}ts(this.writer.getPos()===Ds),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const Hs=aT(vs);Hs.size=Fs,this.boxWriter.writeBox(Hs),this.writer.seek(Ds+(vs?16:8));for(const as of Qs)for(const ss of as.currentChunk.samples)this.writer.write(ss.data),ss.data=null;if(this.formatOptions.onMdat){const{data:ss,start:Qs}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,Qs)}for(const as of Qs)as.finalizedChunks.push(as.currentChunk),this.finalizedChunks.push(as.currentChunk),as.currentChunk=null;ss&&await this.writer.flush()}async registerSampleFastStartReserve(ss,Qs){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(ss,Qs)):ss.sampleQueue.push(Qs)}async createFastStartReserveMdat(){ts(this.writer),ts(this.boxWriter),this.ensureOneEnabledTrack();const ss=BT(this),Qs=this.boxWriter.measureBox(ss)+this.computeSampleTableSizeUpperBound()+4096;ts(null!==this.ftypSize),this.writer.seek(this.ftypSize+Qs),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=aT(!0),this.boxWriter.writeBox(this.mdat);for(const fs of this.trackDatas){for(const ss of fs.sampleQueue)await this.addSampleToTrack(fs,ss);fs.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){ts("reserve"===this.fastStart);let ss=0;for(const Qs of this.trackDatas){const fs=Qs.track.metadata.maximumPacketCount;ts(void 0!==fs),ss+=8*Math.ceil(2/3*fs),ss+=4*fs,ss+=8*Math.ceil(2/3*fs),ss+=12*Math.ceil(2/3*fs),ss+=4*fs,ss+=8*fs}return ss}async onTrackClose(ss){const Qs=await this.mutex.acquire(),fs=this.trackDatas.find((Qs=>Qs.track===ss));fs&&(fs.closed=!0,"subtitle"===fs.type&&"webvtt"===ss.source._codec&&await this.processWebVTTCues(fs,1/0),this.processTimestamps(fs)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),Qs()}ensureOneEnabledTrack(){for(const ss of["video","audio","subtitle"]){const Qs=this.trackDatas.filter((Qs=>Qs.type===ss));if(0===Qs.length)continue;if(!Qs.some((ss=>!1!==ss.track.metadata.disposition?.default))){const ss=Qs[0];ss.track.metadata.disposition={...ss.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){ts(this.isFragmented);const ss=await this.mutex.acquire();try{for(const ss of this.trackDatas)"subtitle"===ss.type&&"webvtt"===ss.track.source._codec&&await this.processWebVTTCues(ss,1/0),this.processTimestamps(ss);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{ss()}}async finalize(){const ss=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const fs of this.trackDatas)fs.closed=!0,"subtitle"===fs.type&&"webvtt"===fs.track.source._codec&&await this.processWebVTTCues(fs,1/0),this.processTimestamps(fs);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const fs of this.trackDatas){await this.finalizeCurrentChunk(fs);const ss=gw(fs);if(ss>0){let Qs=0;for(const ss of fs.samples)Qs+=ss.size;fs.avgBitrate=Math.round(8*Qs/ss)}else fs.avgBitrate=0;let Qs=0,Ts=0,ws=0;for(let Ds=0;Ds<fs.samples.length;Ds++){const ss=fs.samples[Ds];for(Ts+=ss.size;ss.decodeTimestamp-fs.samples[Qs].decodeTimestamp>=1;)Ts-=fs.samples[Qs].size,Qs++;ws=Math.max(ws,Ts)}if(fs.maxBitrate=8*ws,null!==fs.startTimestampOffset)for(let Ds=0;Ds<fs.samples.length;Ds++){const ss=fs.samples[Ds];ss.timestamp-=fs.startTimestampOffset,ss.decodeTimestamp-=fs.startTimestampOffset}}if(ts(this.writer),ts(this.boxWriter),"in-memory"===this.fastStart){let ss;this.mdat=aT(!1);for(let fs=0;fs<2;fs++){const Qs=BT(this),fs=this.boxWriter.measureBox(Qs);ss=this.boxWriter.measureBox(this.mdat);let Ts=this.writer.getPos()+fs+ss;for(const ws of this.finalizedChunks){ws.offset=Ts;for(const{data:Qs}of ws.samples)ts(Qs),Ts+=Qs.byteLength,ss+=Qs.byteLength}if(Ts<2**32)break;ss>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const Qs=BT(this);if(this.boxWriter.writeBox(Qs),this.formatOptions.onMoov){const{data:ss,start:Qs}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ss,Qs)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=ss,this.boxWriter.writeBox(this.mdat);for(const fs of this.finalizedChunks)for(const ss of fs.samples)ts(ss.data),this.writer.write(ss.data),ss.data=null;if(this.formatOptions.onMdat){const{data:ss,start:Qs}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,Qs)}}else if(this.isFragmented)if(this.isCmaf){const ss=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(UT()),this.boxWriter.writeBox(HT(this,ss))}else{const ss=this.writer.getPos(),fs=(Qs=this.trackDatas,FT("mfra",void 0,[...Qs.map(Hw),aw()]));this.boxWriter.writeBox(fs);const Ts=this.writer.getPos()-ss;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(Ts)}else{ts(this.mdat);const ss=this.boxWriter.offsets.get(this.mdat);ts(void 0!==ss);const Qs=this.writer.getPos()-ss;if(this.mdat.size=Qs,this.mdat.largeSize=Qs>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:ss,start:Qs}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ss,Qs)}const fs=BT(this);if("reserve"===this.fastStart){ts(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(fs);const ss=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:ss})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(fs);if(this.formatOptions.onMoov){const{data:ss,start:Qs}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ss,Qs)}}var Qs;ss()}}var Ww;!function(ss){ss[ss.EBML=440786851]="EBML",ss[ss.EBMLVersion=17030]="EBMLVersion",ss[ss.EBMLReadVersion=17143]="EBMLReadVersion",ss[ss.EBMLMaxIDLength=17138]="EBMLMaxIDLength",ss[ss.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",ss[ss.DocType=17026]="DocType",ss[ss.DocTypeVersion=17031]="DocTypeVersion",ss[ss.DocTypeReadVersion=17029]="DocTypeReadVersion",ss[ss.Void=236]="Void",ss[ss.Segment=408125543]="Segment",ss[ss.SeekHead=290298740]="SeekHead",ss[ss.Seek=19899]="Seek",ss[ss.SeekID=21419]="SeekID",ss[ss.SeekPosition=21420]="SeekPosition",ss[ss.Duration=17545]="Duration",ss[ss.Info=357149030]="Info",ss[ss.TimestampScale=2807729]="TimestampScale",ss[ss.MuxingApp=19840]="MuxingApp",ss[ss.WritingApp=22337]="WritingApp",ss[ss.Tracks=374648427]="Tracks",ss[ss.TrackEntry=174]="TrackEntry",ss[ss.TrackNumber=215]="TrackNumber",ss[ss.TrackUID=29637]="TrackUID",ss[ss.TrackType=131]="TrackType",ss[ss.FlagEnabled=185]="FlagEnabled",ss[ss.FlagDefault=136]="FlagDefault",ss[ss.FlagForced=21930]="FlagForced",ss[ss.FlagOriginal=21934]="FlagOriginal",ss[ss.FlagHearingImpaired=21931]="FlagHearingImpaired",ss[ss.FlagVisualImpaired=21932]="FlagVisualImpaired",ss[ss.FlagCommentary=21935]="FlagCommentary",ss[ss.FlagLacing=156]="FlagLacing",ss[ss.Name=21358]="Name",ss[ss.Language=2274716]="Language",ss[ss.LanguageBCP47=2274717]="LanguageBCP47",ss[ss.CodecID=134]="CodecID",ss[ss.CodecPrivate=25506]="CodecPrivate",ss[ss.CodecDelay=22186]="CodecDelay",ss[ss.SeekPreRoll=22203]="SeekPreRoll",ss[ss.DefaultDuration=2352003]="DefaultDuration",ss[ss.Video=224]="Video",ss[ss.PixelWidth=176]="PixelWidth",ss[ss.PixelHeight=186]="PixelHeight",ss[ss.DisplayWidth=21680]="DisplayWidth",ss[ss.DisplayHeight=21690]="DisplayHeight",ss[ss.DisplayUnit=21682]="DisplayUnit",ss[ss.AlphaMode=21440]="AlphaMode",ss[ss.Audio=225]="Audio",ss[ss.SamplingFrequency=181]="SamplingFrequency",ss[ss.Channels=159]="Channels",ss[ss.BitDepth=25188]="BitDepth",ss[ss.SimpleBlock=163]="SimpleBlock",ss[ss.BlockGroup=160]="BlockGroup",ss[ss.Block=161]="Block",ss[ss.BlockAdditions=30113]="BlockAdditions",ss[ss.BlockMore=166]="BlockMore",ss[ss.BlockAdditional=165]="BlockAdditional",ss[ss.BlockAddID=238]="BlockAddID",ss[ss.BlockDuration=155]="BlockDuration",ss[ss.ReferenceBlock=251]="ReferenceBlock",ss[ss.Cluster=524531317]="Cluster",ss[ss.Timestamp=231]="Timestamp",ss[ss.Cues=475249515]="Cues",ss[ss.CuePoint=187]="CuePoint",ss[ss.CueTime=179]="CueTime",ss[ss.CueTrackPositions=183]="CueTrackPositions",ss[ss.CueTrack=247]="CueTrack",ss[ss.CueClusterPosition=241]="CueClusterPosition",ss[ss.Colour=21936]="Colour",ss[ss.MatrixCoefficients=21937]="MatrixCoefficients",ss[ss.TransferCharacteristics=21946]="TransferCharacteristics",ss[ss.Primaries=21947]="Primaries",ss[ss.Range=21945]="Range",ss[ss.Projection=30320]="Projection",ss[ss.ProjectionType=30321]="ProjectionType",ss[ss.ProjectionPoseYaw=30323]="ProjectionPoseYaw",ss[ss.ProjectionPosePitch=30324]="ProjectionPosePitch",ss[ss.ProjectionPoseRoll=30325]="ProjectionPoseRoll",ss[ss.Attachments=423732329]="Attachments",ss[ss.AttachedFile=24999]="AttachedFile",ss[ss.FileDescription=18046]="FileDescription",ss[ss.FileName=18030]="FileName",ss[ss.FileMediaType=18016]="FileMediaType",ss[ss.FileData=18012]="FileData",ss[ss.FileUID=18094]="FileUID",ss[ss.Chapters=272869232]="Chapters",ss[ss.Tags=307544935]="Tags",ss[ss.Tag=29555]="Tag",ss[ss.Targets=25536]="Targets",ss[ss.TargetTypeValue=26826]="TargetTypeValue",ss[ss.TargetType=25546]="TargetType",ss[ss.TagTrackUID=25541]="TagTrackUID",ss[ss.TagEditionUID=25545]="TagEditionUID",ss[ss.TagChapterUID=25540]="TagChapterUID",ss[ss.TagAttachmentUID=25542]="TagAttachmentUID",ss[ss.SimpleTag=26568]="SimpleTag",ss[ss.TagName=17827]="TagName",ss[ss.TagLanguage=17530]="TagLanguage",ss[ss.TagString=17543]="TagString",ss[ss.TagBinary=17541]="TagBinary",ss[ss.ContentEncodings=28032]="ContentEncodings",ss[ss.ContentEncoding=25152]="ContentEncoding",ss[ss.ContentEncodingOrder=20529]="ContentEncodingOrder",ss[ss.ContentEncodingScope=20530]="ContentEncodingScope",ss[ss.ContentCompression=20532]="ContentCompression",ss[ss.ContentCompAlgo=16980]="ContentCompAlgo",ss[ss.ContentCompSettings=16981]="ContentCompSettings",ss[ss.ContentEncryption=20533]="ContentEncryption"}(Ww||(Ww={}));Ww.EBML,Ww.Segment,Ww.SeekHead,Ww.Info,Ww.Cluster,Ww.Tracks,Ww.Cues,Ww.Attachments,Ww.Chapters,Ww.Tags;const Xw=new Uint32Array(256);for(let ID=0;ID<256;ID++){let ss=ID<<24;for(let Qs=0;Qs<8;Qs++)ss=2147483648&ss?ss<<1^79764919:ss<<1;Xw[ID]=ss>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const Rw=new Uint32Array(256);for(let ID=0;ID<256;ID++){let ss=ID<<24;for(let Qs=0;Qs<8;Qs++)ss=2147483648&ss?ss<<1^79764919:ss<<1;Rw[ID]=ss>>>0&4294967295}const Pw=ss=>{let Qs=4294967295;for(let fs=0;fs<ss.length;fs++){const Ts=ss[fs];Qs=(Qs<<8^Rw[Qs>>>24^Ts])>>>0}return Qs},ow=new Uint8Array(16);{const ss=zs(ow);ow[0]=0,ss.setUint16(1,45069,!1),ss.setUint16(3,1,!1),ow[5]=193,ow[6]=0,ow[7]=0,ss.setUint16(8,1,!1),ss.setUint16(10,61440,!1),ss.setUint32(12,Pw(ow.subarray(0,12)),!1)}const Sw=new Uint8Array(0);class sD{constructor(ss,Qs,fs,Ts){let ws=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Ds=arguments.length>5?arguments[5]:void 0,Ks=arguments.length>6?arguments[6]:void 0;if(this.data=ss,this.type=Qs,this.timestamp=fs,this.duration=Ts,this.sequenceNumber=ws,ss===Sw&&void 0===Ds)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Ds&&(Ds=ss.byteLength),!(ss instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==Qs&&"delta"!==Qs)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(fs))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(Ts)||Ts<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(ws))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Ds)||Ds<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Ks&&("object"!==typeof Ks||!Ks))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Ks?.alpha&&!(Ks.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Ks?.alphaByteLength&&(!Number.isInteger(Ks.alphaByteLength)||Ks.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Ds,this.sideData=Ks??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Sw}get microsecondTimestamp(){return Math.trunc(DQ*this.timestamp)}get microsecondDuration(){return Math.trunc(DQ*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:ss,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(ss,Qs){if(!(ss instanceof EncodedVideoChunk||ss instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const fs=new Uint8Array(ss.byteLength);return ss.copyTo(fs),new sD(fs,ss.type,ss.timestamp/1e6,(ss.duration??0)/1e6,void 0,void 0,Qs)}clone(ss){if(void 0!==ss&&("object"!==typeof ss||null===ss))throw new TypeError("options, when provided, must be an object.");if(void 0!==ss?.data&&!(ss.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==ss?.type&&"key"!==ss.type&&"delta"!==ss.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==ss?.timestamp&&!Number.isFinite(ss.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==ss?.duration&&!Number.isFinite(ss.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==ss?.sequenceNumber&&!Number.isFinite(ss.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==ss?.sideData&&("object"!==typeof ss.sideData||null===ss.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new sD(ss?.data??this.data,ss?.type??this.type,ss?.timestamp??this.timestamp,ss?.duration??this.duration,ss?.sequenceNumber??this.sequenceNumber,this.byteLength,ss?.sideData??this.sideData)}}var QD;!function(ss){ss[ss.PCM=1]="PCM",ss[ss.IEEE_FLOAT=3]="IEEE_FLOAT",ss[ss.ALAW=6]="ALAW",ss[ss.MULAW=7]="MULAW",ss[ss.EXTENSIBLE=65534]="EXTENSIBLE"}(QD||(QD={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let fD=-1/0,TD=-1/0,wD=null;"undefined"!==typeof FinalizationRegistry&&(wD=new FinalizationRegistry((ss=>{const Qs=performance.now();"video"===ss.type?(Qs-fD>=1e3&&(CQ._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),fD=Qs),"undefined"!==typeof VideoFrame&&ss.data instanceof VideoFrame&&ss.data.close()):(Qs-TD>=1e3&&(CQ._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),TD=Qs),"undefined"!==typeof AudioData&&ss.data instanceof AudioData&&ss.data.close())})));const DD=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(DD);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class KD{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(ss){}close(){if(this._closingPromise)return;const ss=this._connectedTrack;if(!ss)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===ss.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==ss.output.state&&"finalized"!==ss.output.state&&ss.output._muxer.onTrackClose(ss)})()}async _flushOrWaitForOngoingClose(ss){return this._closingPromise??=(async()=>{await this._flushAndClose(ss),this._closed=!0})()}}class lD extends KD{constructor(ss){if(super(),!Hf.includes(ss))throw new TypeError(`Invalid video codec \'${ss}\'. Must be one of: ${Hf.join(", ")}.`);this._codec=ss}}const FD=(ss,Qs)=>{if(ss.metadata.hasOnlyKeyPackets&&"key"!==Qs.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class vD extends lD{constructor(ss){super(ss)}add(ss,Qs){if(!(ss instanceof sD))throw new TypeError("packet must be an EncodedPacket.");if(ss.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==Qs&&(!Qs||"object"!==typeof Qs))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),FD(this._connectedTrack,ss),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,ss,Qs)}}class UD extends KD{constructor(ss){if(super(),!Of.includes(ss))throw new TypeError(`Invalid audio codec \'${ss}\'. Must be one of: ${Of.join(", ")}.`);this._codec=ss}}class HD extends KD{constructor(ss){if(super(),!Af.includes(ss))throw new TypeError(`Invalid subtitle codec \'${ss}\'. Must be one of: ${Af.join(", ")}.`);this._codec=ss}}class aD{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((ss=>Hf.includes(ss)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((ss=>Of.includes(ss)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((ss=>Af.includes(ss)))}_codecUnsupportedHint(ss){return""}_isFragmentedIsobmff(){return!1}}class BD extends aD{constructor(){let ss=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!ss||"object"!==typeof ss)throw new TypeError("options must be an object.");if(void 0!==ss.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(ss.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==ss.minimumFragmentDuration&&(!vQ(ss.minimumFragmentDuration)||ss.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==ss.onFtyp&&"function"!==typeof ss.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==ss.onMoov&&"function"!==typeof ss.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==ss.onMdat&&"function"!==typeof ss.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==ss.onMoof&&"function"!==typeof ss.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==ss.metadataFormat&&!["mdir","mdta","udta","auto"].includes(ss.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=ss}getSupportedTrackCounts(){const ss=2**32-1;return{video:{min:0,max:ss},audio:{min:0,max:ss},subtitle:{min:0,max:ss},total:{min:0,max:ss}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(ss){return new bw(ss,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class OD extends BD{constructor(ss){super(ss)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Hf,...Bf,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Af]}_codecUnsupportedHint(ss){return(new MD).getSupportedCodecs().includes(ss)?" Switching to MOV will grant support for this codec.":""}}class AD extends BD{constructor(ss){super(ss)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Hf,...Bf,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Af]}}class MD extends BD{constructor(ss){super(ss)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Hf,...Of]}_codecUnsupportedHint(ss){return(new OD).getSupportedCodecs().includes(ss)?" Switching to MP4 will grant support for this codec.":""}}const yD=["video","audio","subtitle"];class eD{constructor(ss,Qs,fs,Ts,ws){this.id=ss,this.output=Qs,this.type=fs,this.source=Ts,this.metadata=ws}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(ss){if(!(ss instanceof eD))throw new TypeError("other must be an OutputTrack.");if(this===ss)return!1;const Qs=HQ(this.metadata.group),fs=HQ(ss.metadata.group);for(const Ts of Qs){if(this.type!==ss.type&&fs.some((ss=>Ts===ss)))return!0;if(fs.some((ss=>Ts._pairedGroups.has(ss))))return!0}return!1}}class nD extends eD{constructor(ss,Qs,fs,Ts){super(ss,Qs,"video",fs,Ts)}}class ND extends eD{constructor(ss,Qs,fs,Ts){super(ss,Qs,"audio",fs,Ts)}}class cD extends eD{constructor(ss,Qs,fs,Ts){super(ss,Qs,"subtitle",fs,Ts)}}class GD{constructor(){this._pairedGroups=new Set}pairWith(ss){if(!(ss instanceof GD))throw new TypeError("other must be an OutputTrackGroup.");if(this===ss)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(ss),ss._pairedGroups.add(this)}}const jD=ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("metadata must be an object.");if(void 0!==ss.languageCode&&(Qs=ss.languageCode,!wQ.test(Qs)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var Qs;if(void 0!==ss.name&&"string"!==typeof ss.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==ss.disposition&&(ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("disposition must be an object.");if(void 0!==ss.default&&"boolean"!==typeof ss.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==ss.primary&&"boolean"!==typeof ss.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==ss.forced&&"boolean"!==typeof ss.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==ss.original&&"boolean"!==typeof ss.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==ss.commentary&&"boolean"!==typeof ss.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==ss.hearingImpaired&&"boolean"!==typeof ss.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==ss.visuallyImpaired&&"boolean"!==typeof ss.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(ss.disposition),void 0!==ss.maximumPacketCount&&(!Number.isInteger(ss.maximumPacketCount)||ss.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==ss.bitrate&&(!Number.isFinite(ss.bitrate)||ss.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==ss.averageBitrate&&(!Number.isFinite(ss.averageBitrate)||ss.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==ss.group&&!(ss.group instanceof GD)&&(!Array.isArray(ss.group)||ss.group.some((ss=>!(ss instanceof GD)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class CD extends aQ{get target(){const ss="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(ss);const Qs=this._getRootTarget();if(lQ(Qs))throw new TypeError(ss);return Qs}constructor(ss){if(super(),this.state="pending",this.defaultTrackGroup=new GD,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new os,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!ss||"object"!==typeof ss)throw new TypeError("options must be an object.");if(!(ss.format instanceof aD))throw new TypeError("options.format must be an OutputFormat.");if(!(ss.target instanceof uw||ss.target instanceof iw))throw new TypeError("options.target must be a Target or a PathedTarget.");if(ss.target instanceof uw&&this._rememberTarget(ss.target),void 0!==ss.initTarget&&!(ss.initTarget instanceof uw)&&"function"!==typeof ss.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==ss.onFinalize&&"function"!==typeof ss.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=ss.format,this.hH=ss.target,this._onFinalize=ss.onFinalize??null,this._initTarget=ss.initTarget??null,this._initTarget instanceof uw&&this._rememberTarget(this._initTarget),this._muxer=ss.format._createMuxer(this)}_getTargetValidated(ss){ts(this.hH instanceof iw);const Qs=this.hH.getTarget(ss),fs=ss=>{if(!(ss instanceof uw))throw new TypeError("getTarget must return a Target.");return ss};return lQ(Qs)?Qs.then(fs):fs(Qs)}async _getTarget(ss){ts(this.hH instanceof iw);const Qs=await this._getTargetValidated(ss);return this._emit("target",{target:Qs,request:ss,isRoot:ss.isRoot}),"canceled"===this.state?await Qs._close():this._rememberTarget(Qs),Qs}_rememberTarget(ss){this._unfinalizedTargets.add(ss),ss.on("finalized",(()=>this._unfinalizedTargets.delete(ss)),{once:!0})}async _getInitTarget(){if(ts(null!==this._initTarget),this._initTarget instanceof uw)return this._initTarget;const ss=await this._initTarget();return"canceled"===this.state?await ss._close():this._rememberTarget(ss),ss}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.hH instanceof uw)return this._emit("target",{target:this.hH,request:null,isRoot:!0}),this._rootTarget=this.hH,this.hH;const ss={path:this.hH.rootPath,isRoot:!0,mimeType:this.format.mimeType},Qs=this._getTargetValidated(ss),fs=Qs=>("canceled"===this.state?Qs._close():this._rememberTarget(Qs),this._emit("target",{target:Qs,request:ss,isRoot:!0}),this._rootTarget=Qs,Qs);return lQ(Qs)?this._rootTargetPromise=Qs.then(fs):fs(Qs)}_getRootWriter(ss){return this._rootWriterPromise??=(async()=>{const Qs=await this._getRootTarget(),fs=new rw(Qs,"boolean"===typeof ss?ss:ss(Qs));return fs.start(),fs})()}addVideoTrack(ss){let Qs=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof lD))throw new TypeError("source must be a VideoSource.");if(jD(Qs),void 0!==Qs.rotation&&![0,90,180,270].includes(Qs.rotation))throw new TypeError(`Invalid video rotation: ${Qs.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==Qs.flip&&"boolean"!==typeof Qs.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==Qs.transformationMatrix&&(!Array.isArray(Qs.transformationMatrix)||9!==Qs.transformationMatrix.length||!Qs.transformationMatrix.every((ss=>Number.isFinite(ss)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==Qs.frameRate&&(!Number.isFinite(Qs.frameRate)||Qs.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${Qs.frameRate}. Must be a positive number.`);if(void 0!==Qs.hasOnlyKeyPackets&&"boolean"!==typeof Qs.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==Qs.canBeTransparent&&"boolean"!==typeof Qs.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==Qs.decoderConfig&&df({decoderConfig:Qs.decoderConfig},ss._codec),void 0!==Qs.primingPacket){if(!(Qs.primingPacket instanceof sD))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Qs.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const fs={...Qs};return fs.group??=this.defaultTrackGroup,this._addTrack(new nD(this.tracks.length+1,this,ss,fs))}addAudioTrack(ss){let Qs=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof UD))throw new TypeError("source must be an AudioSource.");if(jD(Qs),void 0!==Qs.decoderConfig&&Jf({decoderConfig:Qs.decoderConfig},ss._codec),void 0!==Qs.primingPacket){if(!(Qs.primingPacket instanceof sD))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Qs.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const fs={...Qs};return fs.group??=this.defaultTrackGroup,this._addTrack(new ND(this.tracks.length+1,this,ss,fs))}addSubtitleTrack(ss){let Qs=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ss instanceof HD))throw new TypeError("source must be a SubtitleSource.");jD(Qs);const fs={...Qs};return fs.group??=this.defaultTrackGroup,this._addTrack(new cD(this.tracks.length+1,this,ss,fs))}setMetadataTags(ss){if((ss=>{if(!ss||"object"!==typeof ss)throw new TypeError("tags must be an object.");if(void 0!==ss.title&&"string"!==typeof ss.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==ss.description&&"string"!==typeof ss.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==ss.artist&&"string"!==typeof ss.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==ss.album&&"string"!==typeof ss.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==ss.albumArtist&&"string"!==typeof ss.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==ss.trackNumber&&(!Number.isInteger(ss.trackNumber)||ss.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==ss.tracksTotal&&(!Number.isInteger(ss.tracksTotal)||ss.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==ss.discNumber&&(!Number.isInteger(ss.discNumber)||ss.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==ss.discsTotal&&(!Number.isInteger(ss.discsTotal)||ss.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==ss.genre&&"string"!==typeof ss.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==ss.date&&(!(ss.date instanceof Date)||Number.isNaN(ss.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==ss.beatsPerMinute&&(!Number.isInteger(ss.beatsPerMinute)||ss.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==ss.lyrics&&"string"!==typeof ss.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==ss.images){if(!Array.isArray(ss.images))throw new TypeError("tags.images, when provided, must be an array.");for(const Qs of ss.images){if(!Qs||"object"!==typeof Qs)throw new TypeError("Each image in tags.images must be an object.");if(!(Qs.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof Qs.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(Qs.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==ss.comment&&"string"!==typeof ss.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==ss.raw){if(!ss.raw||"object"!==typeof ss.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const Qs of Object.values(ss.raw))if(null!==Qs&&"string"!==typeof Qs&&(!Array.isArray(Qs)||!Qs.every((ss=>"string"===typeof ss)))&&!(Qs instanceof Uint8Array)&&!(Qs instanceof OQ)&&!(Qs instanceof AQ)&&!BQ(Qs))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(ss),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=ss}_addTrack(ss){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(ss.source._connectedTrack)throw new Error("Source is already used for a track.");const Qs=this.format.getSupportedTrackCounts(),fs=this.tracks.reduce(((Qs,fs)=>Qs+(fs.type===ss.type?1:0)),0),Ts=Qs[ss.type].max;if(fs===Ts)throw new Error(0===Ts?`${this.format._name} does not support ${ss.type} tracks.`:`${this.format._name} does not support more than ${Ts} ${ss.type} track`+(1===Ts?"":"s")+".");const ws=Qs.total.max;if(this.tracks.length===ws)throw new Error(`${this.format._name} does not support more than ${ws} tracks`+(1===ws?"":"s")+" in total.");if(ss.isVideoTrack()){const Qs=this.format.getSupportedVideoCodecs();if(0===Qs.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!Qs.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${Qs.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}else if(ss.isAudioTrack()){const Qs=this.format.getSupportedAudioCodecs();if(0===Qs.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!Qs.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Qs.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}else if(ss.isSubtitleTrack()){const Qs=this.format.getSupportedSubtitleCodecs();if(0===Qs.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(ss.source._codec));if(!Qs.includes(ss.source._codec))throw new Error(`Codec \'${ss.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Qs.map((ss=>`\'${ss}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ss.source._codec))}return this.tracks.push(ss),ss.source._connectedTrack=ss,ss}hasEnoughTracks(){const ss=this.format.getSupportedTrackCounts();for(const fs of yD){if(this.tracks.reduce(((ss,Qs)=>ss+(Qs.type===fs?1:0)),0)<ss[fs].min)return!1}const Qs=ss.total.min;return!(this.tracks.length<Qs)}async start(){const ss=this.format.getSupportedTrackCounts();for(const fs of yD){const Qs=this.tracks.reduce(((ss,Qs)=>ss+(Qs.type===fs?1:0)),0),Ts=ss[fs].min;if(Qs<Ts)throw new Error(Ts===ss[fs].max?`${this.format._name} requires exactly ${Ts} ${fs} track${1===Ts?"":"s"}.`:`${this.format._name} requires at least ${Ts} ${fs} track${1===Ts?"":"s"}.`)}const Qs=ss.total.min;if(this.tracks.length<Qs)throw new Error(Qs===ss.total.max?`${this.format._name} requires exactly ${Qs} track`+(1===Qs?"":"s")+".":`${this.format._name} requires at least ${Qs} track`+(1===Qs?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(CQ._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const ss=this._mutex.acquire();try{await this._muxer.start();const ss=this.tracks.map((ss=>ss.source._start()));await Promise.all(ss)}finally{(await ss)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const ss=await this._mutex.acquire();try{const ss=this.tracks.map((ss=>ss.source._flushOrWaitForOngoingClose(!0)));await Promise.all(ss),await Promise.all([...this._unfinalizedTargets].map((ss=>ss._close()))),this._unfinalizedTargets.clear()}finally{ss()}})():void("finalized"===this.state&&CQ._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(CQ._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const ss=await this._mutex.acquire();try{const ss=this.tracks.map((ss=>ss.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(ss),await this._muxer.finalize(),this._rootWriterPromise){const ss=await this._rootWriterPromise;ss.finalized||(await ss.flush(),await ss.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(Qs){throw this.state="canceled",Qs}finally{await Promise.all([...this._unfinalizedTargets].map((ss=>ss._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),ss()}})()}}class kD{constructor(ss,Qs,fs,Ts,ws){this.frameDurationS=fs,this.onFragment=ws,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=Qs,this.lastTimestampUs=Qs;const Ds=ss=>{this.boxes.push(ss)};this.output=new CD({format:new OD({fastStart:"fragmented",minimumFragmentDuration:Ts,onFtyp:Ds,onMoov:Ds,onMoof:Ds,onMdat:ss=>{Ds(ss),this.fragmentDone()}}),target:new qw}),this.source=new vD(ss),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(ss,Qs){const fs=new Uint8Array(ss.byteLength);ss.copyTo(fs),this.addData(fs,ss.type,ss.timestamp,Qs)}addData(ss,Qs,fs,Ts){const ws=new sD(ss,Qs,(fs-this.firstTimestampUs)/1e6,this.frameDurationS),Ds=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,fs),this.pending=this.pending.then((()=>(this.addingTimestampUs=fs,this.source.add(ws,Ds?{decoderConfig:Ts}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var ss;const Qs=hD(this.boxes);this.boxes=[],this.onFragment({bytes:Qs,endUs:null!==(ss=this.addingTimestampUs)&&void 0!==ss?ss:this.lastTimestampUs+1e6*this.frameDurationS})}}function hD(ss){const Qs=new Uint8Array(ss.reduce(((ss,Qs)=>ss+Qs.byteLength),0));let fs=0;for(const Ts of ss)Qs.set(Ts,fs),fs+=Ts.byteLength;return Qs}class ZD{constructor(ss,Qs,fs,Ts){this.plan=ss,this.emit=fs,this.onSlotsLow=Ts,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=Qs}get partCount(){return this.nextIndex}addFragment(ss){let{bytes:Qs,endUs:fs}=ss;this.pendingBytes>0&&this.pendingBytes+Qs.byteLength>this.plan.maxBytes&&this.emitPending();let Ts=0;for(;Qs.byteLength-Ts>this.plan.maxBytes-this.pendingBytes;){const ss=this.plan.maxBytes-this.pendingBytes;this.hold(Qs.subarray(Ts,Ts+ss)),Ts+=ss,this.emitPending()}this.hold(Qs.subarray(Ts)),this.completeUntilUs=fs,fs-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(ss){this.pending.push(ss),this.pendingBytes+=ss.byteLength}emitPending(){var ss;const Qs=hD(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(ss=this.completeUntilUs)&&void 0!==ss?ss:this.partStartUs,this.emit({index:this.nextIndex++,bytes:Qs,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class LD{constructor(ss,Qs,fs,Ts){let ws=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Ds=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=ss,this.partPlan=Qs,this.post=fs,this.onSegmentEncoded=Ts,this.journal=ws,this.onMuxFailed=Ds,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.epochOffsetMs=1/0,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(ss){const Qs=ds()-ss;(Qs<this.epochOffsetMs||Qs-this.epochOffsetMs>1e3)&&(this.epochOffsetMs=Qs)}recordingMs(ss){return ss/1e3+this.epochOffsetMs}requestCut(){this.cutRequested=!0}needsKeyFrame(ss){const Qs=null===this.segment?0:(ss-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||Qs>=this.segmentDurationMs))&&(this.pendingCutUs=ss);const fs=this.keyFrameMissed||this.pendingCutUs===ss;return this.cutRequested=!1,this.keyFrameMissed=!1,fs}onChunk(ss,Qs,fs){if(null!==Qs&&void 0!==Qs&&Qs.decoderConfig&&(this.decoderConfig=Qs.decoderConfig),null!==this.pendingCutUs&&ss.timestamp>=this.pendingCutUs){if("key"!==ss.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(ss.timestamp,fs),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const Ts=this.segment;if(null===Ts.journalHeader)return Ts.mp4.add(ss,this.decoderConfig),ss.byteLength;const ws=new Uint8Array(ss.byteLength);return ss.copyTo(ws),Ts.mp4.addData(ws,ss.type,ss.timestamp,this.decoderConfig),Ts.chunkTimestampsUs.push(ss.timestamp),Ts.unjournaled.push({recordingId:Ts.journalHeader.recordingId,segmentId:Ts.journalId,index:Ts.chunkCount++,timestampUs:ss.timestamp,key:"key"===ss.type,data:ws}),performance.now()-Ts.lastJournalMs>=250&&this.journalChunks(Ts),ss.byteLength}openSegment(ss,Qs){const fs=this.nextJournalId++,Ts=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:fs,containerCodec:Qs.containerCodec,codec:Qs.codec,width:Qs.width,height:Qs.height,fps:Qs.fps,decoderConfig:this.decoderConfig,firstTimestampUs:ss,epochOffsetMs:this.epochOffsetMs}:null,ws=[],Ds=new ZD(this.partPlan,ss,(Ds=>{this.postPart(fs,Qs,ss,Ds,null===Ts?null:ws)}),(()=>{var ss;(null===(ss=this.segment)||void 0===ss?void 0:ss.journalId)===fs&&this.requestCut()})),Ks=this.partPlan.keyframeIntervalMs/1e3*.9,ls=new kD(Qs.containerCodec,ss,1/Qs.fps,Ks,(ss=>{Ds.addFragment(ss)}));return this.post({type:"videoSegmentOpened",journalId:fs}),{mp4:ls,parts:Ds,format:Qs,journalId:fs,journalHeader:Ts,unjournaled:[],chunkTimestampsUs:ws,chunkCount:0,lastJournalMs:performance.now()}}postPart(ss,Qs,fs,Ts,ws){const{width:Ds,height:Ks,codec:ls,fps:Fs}=Qs,{startMs:vs}=function(ss,Qs,fs,Ts){const ws=ss/1e3+fs;return{startMs:ws,endMs:ws+Qs/1e3+1e3/Ts}}(fs,0,this.epochOffsetMs,Fs),{completeUntilUs:Us}=Ts,Hs=null===Us?vs:this.recordingMs(Us),as=Ts.bytes.buffer,Bs=null===ws||null===Us?null:function(ss,Qs){let fs=0,Ts=ss.length;for(;fs<Ts;){const ws=fs+Ts>>1;ss[ws]<Qs?fs=ws+1:Ts=ws}return fs}(ws,Us);this.post({type:"videoPart",journalId:ss,index:Ts.index,bytes:as,meta:{startMs:vs,endMs:Hs,width:Ds,height:Ks,codec:ls},completeUntilUs:Us,completeUntilIndex:Bs},[as])}journalChunks(ss){const Qs=ss.journalHeader;null!==this.journal&&null!==Qs&&0!==ss.unjournaled.length&&(Qs.epochOffsetMs=this.epochOffsetMs,this.journal.journal.appendVideo({...Qs},ss.unjournaled),ss.unjournaled=[],ss.lastJournalMs=performance.now())}closeSegment(ss){const Qs=this.segment;this.segment=null,this.pendingCutUs=null,null!==Qs&&(ss&&this.onSegmentEncoded(),this.journalChunks(Qs),this.finishing=this.finishing.then((async()=>{let ss=null;try{await Qs.mp4.finish()}catch(fs){ss=fs}Qs.parts.finish(),this.post({type:"videoSegmentClosed",journalId:Qs.journalId,parts:Qs.parts.partCount}),null!==ss&&(console.error("Failed to finish a session replay video segment.",ss),this.onMuxFailed(ss instanceof Error?ss.message:String(ss)))})).catch((ss=>{console.error("Failed to close a session replay video segment.",ss)})))}whenFinished(){return this.finishing}}function dD(ss,Qs){return null!==ss&&Qs>=ss}class tD{constructor(ss,Qs,fs,Ts,ws){let Ds=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=ss,this.cssSize=fs,this.post=Ts,this.encoderPreference=ws,this.quality=new Hs,this.limiter=void 0,this.segmenter=void 0,this.scaler=new cs,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.limiter=new Ms(ss.maxFps),this.captureFps=ss.maxFps,this.segmenter=new LD(ss.segmentDurationMs,Qs,Ts,(()=>{this.encoderFailures=0}),Ds,(ss=>{this.stopVideo(`Muxer failed: ${ss}`)})),this.still=new hs(Ts),this.stats=this.emptyStats()}handleFrame(ss,Qs,fs){const Ts=performance.now();try{this.stats.deliveredFrames++;const ws=ss.timestamp/1e3;if(this.segmenter.noteFrameArrival(ws),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(ws))return void this.stats.droppedForFpsCap++;if(this.still.offer(ss,this.segmenter.recordingMs(ss.timestamp)),null===fs)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(Qs),this.noteCaptureFps(fs,Ts),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(dD(this.rebuildDueMs,Ts)||dD(this.fpsRebuildDueMs,Ts))return void this.rebuild();if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,ss)}finally{ss.close();const Qs=performance.now()-Ts;this.stats.workerBusyMs+=Qs,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,Qs),this.maybePostStats(Ts)}}resize(ss){0!==ss.width&&0!==ss.height&&(this.cssSize=ss,this.scheduleRebuildIfSizeChanged())}updateHealth(ss,Qs){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const fs=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:ss,pingMs:Qs});this.backpressureDropsSinceHealth=0,fs&&(this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:this.levelMaxFps(),reason:this.quality.getLastChangeReason()}),this.rebuildDueMs=performance.now())}setHidden(ss){return this.hidden=ss,ss?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(ss){this.suspended=!0;const Qs=this.operations.then(ss).catch((ss=>{console.error("Session replay encoder operation failed.",ss)})).finally((()=>{this.operations===Qs&&(this.suspended=!1)}));return this.operations=Qs,Qs}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var ss;null===(ss=this.active)||void 0===ss||ss.encoder.close(),this.active=null}async drainAndCloseSegment(){const ss=this.active;null===ss||await async function(ss,Qs){let fs;const Ts=new Promise((ss=>{fs=setTimeout((()=>{ss(!1)}),Qs)}));try{return await Promise.race([ss.then((()=>!0)),Ts])}finally{clearTimeout(fs)}}(ss.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(ss,"flush timed out")}encode(ss,Qs){const fs=this.segmenter.needsKeyFrame(Qs.timestamp)||Qs.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;fs&&(this.lastKeyframeUs=Qs.timestamp);const Ts=this.scaleToEncoder(ss,Qs);try{ss.encoder.encode(Ts,{keyFrame:fs})}catch(ws){return void(ws instanceof DOMException&&("InvalidStateError"===ws.name||"EncodingError"===ws.name)?this.failEncoder(ss,ws.message):++this.refusedFrames>=30?this.failEncoder(ss,`refused 30 frames in a row: ${String(ws)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",ws))}finally{Ts!==Qs&&Ts.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(ss,Qs){let fs=Qs;if(!this.scalerFailed)try{fs=this.scaler.scale(Qs,ss.size)}catch(Ts){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",Ts)}return fs.displayWidth===ss.size.width&&fs.displayHeight===ss.size.height||(ss.sentMismatchedFrame=!0),fs}onEncoderOutput(ss,Qs,fs){const Ts=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(ss,Qs,{containerCodec:fs.candidate.containerCodec,codec:fs.candidate.config.codec,width:fs.size.width,height:fs.size.height,fps:fs.fps}),this.stats.workerBusyMs+=performance.now()-Ts}noteBackingSize(ss){null!==this.backingSize&&as(this.backingSize,ss)||(this.backingSize=ss,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(ss,Qs){this.captureFps=ss,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>.3*this.active.fps?this.fpsRebuildDueMs??=Qs+2e3:this.fpsRebuildDueMs=null}targetSize(){var ss;const Qs=Math.floor(this.config.maxMacroblocks*this.quality.getLevel().areaScale);return function(ss,Qs,fs){const Ts=Qs.width*Qs.height<ss.width*ss.height?Qs:ss;let ws=Bs(Math.max(Ts.width,64)),Ds=Bs(Math.max(Ts.height,64));if(Os({width:ws,height:Ds})>fs){const ss=ws,Qs=Ds;for(ws=Bs(ws*Math.sqrt(16*fs*16/(ws*Ds))),Ds=Bs(ws*Qs/ss);Os({width:ws,height:Ds})>fs;)ws-=2,Ds=Bs(ws*Qs/ss)}return{width:ws,height:Ds}}(this.cssSize,null!==(ss=this.backingSize)&&void 0!==ss?ss:this.cssSize,Qs)}scheduleRebuildIfSizeChanged(){null===this.active||as(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const ss=this.quality.getLevel(),Qs=this.encodeFps(),fs=this.targetSize(),Ts=function(ss){const Qs={width:ss.width,height:ss.height,bitrate:ss.bitrate,framerate:ss.maxFps},fs=[],Ts=[ss.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],ws=ss.preferQualityLatency?Ns:ns;for(const Ds of Ts)for(const ss of ys)for(const Ts of es)for(const Ks of ws)fs.push({config:{...Qs,codec:ss,hardwareAcceleration:Ds,bitrateMode:Ts,latencyMode:Ks,avc:{format:"avc"}},containerCodec:"avc"});return fs.push({config:{...Qs,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),fs}({...fs,bitrate:Math.round(As(this.config,fs,ss.areaScale)*Qs/this.config.maxFps),maxFps:Qs,...this.encoderPreference});let ws=null,Ds=0;for(let vs=this.firstViableCandidate;vs<Ts.length&&null===ws;vs++){const ss=await VideoEncoder.isConfigSupported(Ts[vs].config).catch((ss=>(console.warn("VideoEncoder.isConfigSupported threw.",Ts[vs].config,ss),null)));null!==ss&&void 0!==ss&&ss.supported&&(ws=Ts[vs],Ds=vs,this.firstViableCandidate=vs)}if(null===ws)return void this.markUnavailable(`No supported encoder config at ${fs.width}x${fs.height}`);const Ks=new VideoEncoder({output:(ss,Qs)=>{this.onEncoderOutput(ss,Qs,ls)},error:ss=>{this.failEncoder(ls,ss.message)}}),ls={encoder:Ks,candidates:Ts,candidateIndex:Ds,candidate:ws,size:fs,fps:Qs,sentMismatchedFrame:!1};this.active=ls,this.refusedFrames=0,this.limiter.setMaxFps(this.levelMaxFps()),this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{Ks.configure(ws.config)}catch(Fs){return void this.failEncoder(ls,Fs instanceof Error?Fs.message:String(Fs))}this.scheduleRebuildIfSizeChanged()}levelMaxFps(){return Math.max(8,Math.round(this.config.maxFps*this.quality.getLevel().fpsScale))}encodeFps(){return Math.max(1,Math.min(this.levelMaxFps(),Math.round(this.captureFps)))}failEncoder(ss,Qs){console.error("Session replay encoder failed.",ss.candidate.config,Qs),this.active===ss&&(this.active=null,"closed"!==ss.encoder.state&&ss.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(ss,Qs,fs){var Ts;let ws=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Ds=null===(Ts=ss[Qs])||void 0===Ts?void 0:Ts.config.hardwareAcceleration;if(!("prefer-hardware"===Ds&&fs||"no-preference"!==Ds&&ws))return Qs+1;for(let Ks=Qs+1;Ks<ss.length;Ks++)if(ss[Ks].config.hardwareAcceleration!==Ds)return Ks;return ss.length}(ss.candidates,ss.candidateIndex,ss.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${Qs}`))}stopVideo(ss){if(this.unavailable)return;const Qs=this.active;this.active=null,null!==Qs&&"closed"!==Qs.encoder.state&&Qs.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(ss)}markUnavailable(ss){console.warn(`Session replay video stopped: ${ss}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:ss})}))}maybePostStats(ss){var Qs,fs,Ts,ws;const Ds=ss-this.statsWindowStartMs;if(Ds<5e3)return;const Ks=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Ds,qualityLevel:this.quality.getLevelIndex(),codec:null!==(Qs=null===Ks||void 0===Ks?void 0:Ks.candidate.config.codec)&&void 0!==Qs?Qs:null,hardwareAcceleration:null!==(fs=null===Ks||void 0===Ks?void 0:Ks.candidate.config.hardwareAcceleration)&&void 0!==fs?fs:null,encodeWidth:null!==(Ts=null===Ks||void 0===Ks?void 0:Ks.size.width)&&void 0!==Ts?Ts:0,encodeHeight:null!==(ws=null===Ks||void 0===Ks?void 0:Ks.size.height)&&void 0!==ws?ws:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=ss}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let JD=null,rD=0;function uD(ss){let Qs=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(ss,{transfer:Qs})}self.onmessage=ss=>{const Qs=ss.data;switch(Qs.type){case"init":JD=new tD(Qs.videoConfig,Qs.partPlan,Qs.cssSize,uD,Qs.encoderPreference,Qs.journalRecordingId&&vs.supported?{recordingId:Qs.journalRecordingId,journal:new vs}:null);break;case"frame":if(null===JD){console.warn("Session replay video worker got a frame before its pipeline started"),Qs.image.close();break}!function(ss,Qs,fs,Ts,ws){if(Qs instanceof VideoFrame)return void ss.handleFrame(Qs,Ts,ws);let Ds;try{Ds=new VideoFrame(Qs,{timestamp:fs})}catch(Ks){return 0===rD++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Ks),void(30===rD&&ss.stopVideo(`Bitmap frames keep failing: ${Ks instanceof Error?Ks.message:String(Ks)}`))}finally{Qs.close()}rD=0,ss.handleFrame(Ds,Ts,ws)}(JD,Qs.image,Qs.timestampUs,Qs.wa,Qs.captureFps);break;case"resize":JD.resize(Qs.cssSize);break;case"health":JD.updateHealth(Qs.gameFps,Qs.pingMs);break;case"hidden":JD.setHidden(Qs.hidden);break;case"flush":JD.flushSegment();break;case"cut":JD.cutAtNextFrame();break;case"gameJoined":JD.gameJoined()}}})();', "Worker", void 0, fs.p + "sessionReplayVideo.worker.3e77ebe6.worker.js")
    }

    function UQ(ss) {
      return Math.max(2, 2 * Math.floor(ss / 2))
    }

    function HQ(ss) {
      return Math.ceil(ss.width / 16) * Math.ceil(ss.height / 16)
    }
    class aQ {
      constructor(ss) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / ss
      }
      setMaxFps(ss) {
        this.intervalMs = 1e3 / ss
      }
      shouldKeep(ss) {
        return !(ss < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = ss - this.nextDueMs > this.intervalMs ? ss + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class BQ {
      constructor(ss, Qs, fs) {
        this.budgetMsPerSecond = ss, this.minFps = Qs, this.smoothedCostMs = fs
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.affordableFps() < this.minFps
      }
      record(ss) {
        const Qs = this.paused ? .5 : .05;
        this.smoothedCostMs += (ss - this.smoothedCostMs) * Qs
      }
      maxFps(ss) {
        return this.paused ? .1 : Math.min(ss, this.affordableFps())
      }
      affordableFps() {
        return this.budgetMsPerSecond / this.smoothedCostMs
      }
    }
    class OQ {
      static isSupported() {
        const ss = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== ss && "requestFrame" in ss.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(ss, Qs, fs) {
        this.onFrame = Qs, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = ss.captureStream(0);
        const Ts = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in Ts ? Ts : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(fs), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const ss of this.stream.getTracks()) ss.stop();
        this.video.srcObject = null
      }
    }
    class AQ {
      constructor(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.worker = ss, this.grab = Ts, this.onUnavailable = ws, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = fs.msPerSecond, this.frameCostFloorMs = fs.frameCostFloorMs, this.budget = new BQ(this.budgetMsPerSecond, 5, this.frameCostFloorMs), this.wantedFps = Qs, this.captureFps = this.budgetedFps(), this.frameLimiter = new aQ(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(ss) {
        if (this.stop(), this.render = ss, "stream" === this.grab.path) {
          const Qs = new OQ(ss.canvas, (ss => {
            this.onStreamFrame(ss)
          }), (ss => {
            this.stream === Qs && (this.stop(), this.onUnavailable(`the canvas capture stream didn't play: ${ss instanceof Error?ss.message:String(ss)}`))
          }));
          this.stream = Qs
        }
      }
      stop() {
        var ss;
        this.render = null, this.pendingGrab = null, null === (ss = this.stream) || void 0 === ss || ss.close(), this.stream = null
      }
      setMaxFps(ss) {
        this.wantedFps = ss, this.applyFps()
      }
      onAfterRender() {
        const ss = performance.timeOrigin + performance.now(),
          Qs = this.render;
        if (null === Qs) return;
        const fs = performance.now();
        if (null !== this.pendingGrab) {
          if (fs - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(ss)) return;
        const Ts = {
          startMs: fs,
          timestampUs: Math.round(1e3 * ss),
          wa: {
            width: Qs.canvas.width,
            height: Qs.canvas.height
          },
          syncMs: 0,
          paused: this.isPaused()
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, Ts) : "bitmap" === this.grab.path ? this.grabBitmap(Qs.canvas, Ts) : this.grabVideoFrame(Qs.canvas, Ts)
      }
      requestStreamFrame(ss, Qs) {
        this.pendingGrab = Qs;
        try {
          ss.request()
        } catch (fs) {
          return this.pendingGrab = null, void this.grabFailed(fs)
        }
        Qs.syncMs = performance.now() - Qs.startMs
      }
      grabVideoFrame(ss, Qs) {
        let fs;
        try {
          fs = new VideoFrame(ss, {
            timestamp: Qs.timestampUs
          })
        } catch (Ts) {
          return void this.grabFailed(Ts)
        }
        this.deliver(fs, Qs), this.recordCost(Math.max(2 * (performance.now() - Qs.startMs), this.frameCostFloorMs))
      }
      grabBitmap(ss, Qs) {
        const fs = this.grab.cssSize(),
          Ts = function(ss, Qs, fs) {
            const Ts = Qs.width * Qs.height < ss.width * ss.height ? Qs : ss;
            let ws = UQ(Math.max(Ts.width, 64)),
              Ds = UQ(Math.max(Ts.height, 64));
            if (HQ({
                width: ws,
                height: Ds
              }) > fs) {
              const ss = ws,
                Qs = Ds;
              for (ws = UQ(ws * Math.sqrt(16 * fs * 16 / (ws * Ds))), Ds = UQ(ws * Qs / ss); HQ({
                  width: ws,
                  height: Ds
                }) > fs;) ws -= 2, Ds = UQ(ws * Qs / ss)
            }
            return {
              width: ws,
              height: Ds
            }
          }(0 === fs.width ? Qs.wa : fs, Qs.wa, this.grab.maxMacroblocks);
        this.pendingGrab = Qs, createImageBitmap(ss, {
          resizeWidth: Ts.width,
          resizeHeight: Ts.height,
          resizeQuality: "low"
        }).then((ss => {
          this.pendingGrab === Qs ? (this.pendingGrab = null, this.deliverMeasured(ss, Qs)) : ss.close()
        }), (ss => {
          this.pendingGrab === Qs && (this.pendingGrab = null, this.grabFailed(ss))
        })), Qs.syncMs = performance.now() - Qs.startMs
      }
      onStreamFrame(ss) {
        const Qs = this.pendingGrab;
        if (null === Qs) return;
        this.pendingGrab = null;
        const fs = performance.now();
        let Ts;
        try {
          Ts = new VideoFrame(ss, {
            timestamp: Qs.timestampUs
          })
        } catch (ws) {
          return void this.grabFailed(ws)
        }
        Qs.syncMs += performance.now() - fs, this.deliverMeasured(Ts, Qs)
      }
      deliverMeasured(ss, Qs) {
        const fs = performance.now();
        this.deliver(ss, Qs), this.recordCost(Math.max(Qs.syncMs + performance.now() - fs, this.frameCostFloorMs))
      }
      deliver(ss, Qs) {
        const fs = {
          type: "frame",
          image: ss,
          timestampUs: Qs.timestampUs,
          wa: Qs.wa,
          captureFps: Qs.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(fs, [ss])
        } catch (Ts) {
          return ss.close(), void this.grabFailed(Ts)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(ss) {
        this.budget.record(ss), this.applyFps()
      }
      grabFailed(ss) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", ss);
        !(ss instanceof DOMException && "InvalidStateError" === ss.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.onUnavailable(`canvas grabs keep failing: ${ss instanceof Error?ss.message:String(ss)}`))
      }
      applyFps() {
        const ss = this.budgetedFps();
        ss !== this.captureFps && (this.captureFps = ss, this.frameLimiter.setMaxFps(ss), this.isPaused() && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over a budget of ${this.budgetMsPerSecond} ms/s at 5 fps.`)))
      }
      isPaused() {
        return this.budgetMsPerSecond > 0 && this.budget.paused
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var MQ = fs(1380);
    class yQ {
      constructor(ss) {
        this.events = ss, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var ss;
        const Qs = (0, MQ.V)().gameRender();
        if (null === Qs || Qs.canvas === this.canvas) return Qs;
        const fs = null !== this.canvas;
        return this.canvas = Qs.canvas, this.observe(Qs.canvas, null !== (ss = Qs.contextEvents) && void 0 !== ss ? ss : Qs.canvas), fs ? this.events.onCanvasSwapped(Qs) : this.events.onFirstCanvas(Qs), Qs
      }
      stop() {
        var ss, Qs;
        null === (ss = this.resizeObserver) || void 0 === ss || ss.disconnect(), null === (Qs = this.listeners) || void 0 === Qs || Qs.abort()
      }
      observe(ss, Qs) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: fs
        } = this.listeners;
        Qs.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: fs
        }), Qs.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: fs
        });
        const Ts = ss.getBoundingClientRect();
        this.size = {
          width: Math.round(Ts.width),
          height: Math.round(Ts.height)
        }, this.resizeObserver = new ResizeObserver((ss => {
          const Qs = ss[ss.length - 1].contentRect,
            fs = {
              width: Math.round(Qs.width),
              height: Math.round(Qs.height)
            };
          0 !== fs.width && 0 !== fs.height && (this.size = fs, this.events.onResized(fs))
        })), this.resizeObserver.observe(ss)
      }
    }
    const eQ = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      nQ = 12e4;
    class NQ extends Error {
      constructor(ss, Qs) {
        super(Qs), this.reason = ss
      }
    }
    class cQ {
      constructor(ss, Qs, fs, Ts, ws) {
        this.access = ss, this.uploadToken = Qs, this.transport = fs, this.callbacks = Ts, this.options = ws, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(ss) {
        return this.segments.has(ss)
      }
      open(ss, Qs) {
        this.segments.set(ss, {
          journalId: ss,
          sequence: Qs,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(ss, Qs) {
        const fs = this.segments.get(ss);
        if (void 0 !== fs) {
          fs.parts.push(Qs), fs.bytes += Qs.bytes.byteLength, !fs.cut && null === fs.totalParts && fs.bytes > this.options.maxHeldBytes / 2 && (fs.cut = !0, this.callbacks.cut());
          for (const ss of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(ss, "byteCap"), this.downUntilMs = this.options.nowMs() + nQ
          }
          this.pump()
        }
      }
      close(ss, Qs) {
        const fs = this.segments.get(ss);
        void 0 !== fs && (fs.totalParts = Qs, this.pump())
      }
      forget(ss) {
        this.segments.delete(ss)
      }
      releaseAll() {
        for (const ss of this.segments.values()) ss.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: ss.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let ss = 0;
        for (const Qs of this.segments.values()) ss += Qs.bytes;
        return ss
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let Qs = this.nextWork(); null !== Qs; Qs = this.nextWork()) try {
            await this.advance(Qs)
          } catch (ss) {
            console.warn(`Session replay part joiner failed on video segment ${Qs.sequence}; uploading it straight to storage.`, ss), ss instanceof NQ || (this.downUntilMs = this.options.nowMs() + nQ), this.handBack(Qs, ss instanceof NQ ? ss.reason : "unreachable")
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const ss of this.segments.values())
          if (ss.sentParts < ss.parts.length || ss.totalParts === ss.parts.length) return ss;
        return null
      }
      async advance(ss) {
        if (ss.sentParts < ss.parts.length) return this.expectHeld(await this.sendPart(ss, ss.parts[ss.sentParts])), void ss.sentParts++;
        for (let Qs = 0; this.owns(ss.journalId); Qs++) {
          const fs = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: ss.sequence,
            parts: ss.parts.length
          })));
          if (!this.owns(ss.journalId)) return;
          if ("stored" === fs.outcome && fs.stored.parts === ss.parts.length) return this.segments.delete(ss.journalId), void this.callbacks.stored(ss.journalId, ss.sequence, fs.stored);
          if ("missing" !== fs.outcome || Qs >= 2) throw this.failure(fs);
          for (const Qs of fs.parts) {
            if (!this.owns(ss.journalId)) return;
            const fs = ss.parts[Qs];
            if (void 0 === fs) throw new NQ("missing", `the joiner asked for part ${Qs} of ${ss.parts.length}`);
            this.expectHeld(await this.sendPart(ss, fs))
          }
        }
      }
      sendPart(ss, Qs) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: ss.sequence,
          index: Qs.index,
          meta: {
            ...Qs.meta,
            startMs: Math.round(Qs.meta.startMs),
            endMs: Math.round(Qs.meta.endMs)
          },
          completeUntilUs: Qs.completeUntilUs
        }, Qs.bytes)))
      }
      expectHeld(ss) {
        if ("buffered" !== ss.outcome) throw this.failure(ss)
      }
      failure(ss) {
        if ("refused" === ss.outcome) {
          this.refused = !0;
          for (const ss of [...this.segments.values()]) this.handBack(ss, "refused");
          return new NQ("refused", `refused: ${ss.reason}`)
        }
        const Qs = "stored" === ss.outcome ? "shortStored" : "missing" === ss.outcome ? "missing" : "closed";
        return new NQ(Qs, `answered ${ss.outcome}`)
      }
      async request(ss) {
        for (let fs = 1;; fs++) {
          try {
            return await ss()
          } catch (Qs) {
            if (fs >= 3) throw Qs
          }
          await this.options.wait(1e3 * 2 ** (fs - 1))
        }
      }
      handBack(ss, Qs) {
        this.segments.delete(ss.journalId) && (this.stats.handBacks[Qs]++, this.callbacks.handBack(ss.journalId, ss.sequence, ss.parts, ss.totalParts))
      }
    }
    const GQ = Vs.b;
    class jQ {
      constructor(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = ss, this.uploadToken = Qs, this.nextTelemetrySequence = fs, this.queuedDomAfter = Ts, this.nowMs = ws, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(ss, Qs, fs, Ts, ws) {
        const Ds = this.segment(ss, Qs, fs, Ts);
        if (void 0 === ws) return void this.request(Ds, 0);
        const Ks = ws.then((() => {
          this.stopped || this.segments.get(kQ(ss, Qs)) !== Ds || Ds.requested || this.request(Ds, 0), this.videoDue === Ks && (this.videoDue = null)
        }));
        this.videoDue = Ks
      }
      async takeDom(ss) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, ss);
        const Qs = this.dom;
        if ((null === Qs || void 0 === Qs ? void 0 : Qs.sequence) !== ss) return;
        this.dom = null;
        const fs = await Qs.upload;
        return void 0 !== fs && CQ(fs, this.nowMs()) ? fs.upload : void 0
      }
      async get(ss, Qs, fs, Ts, ws) {
        const Ds = this.segment(ss, Qs, fs, ws),
          Ks = Ds.requests.find((ss => Ts >= ss.first && Ts < ss.end));
        if (void 0 === this.valid(Ds, Ts) && void 0 !== Ks) {
          const ss = await Ks.answer.catch((() => null));
          if (null !== ss && "rejected" in ss) return ss
        }
        let ls = this.valid(Ds, Ts);
        if (void 0 === ls) {
          const ss = await this.request(Ds, Ts).answer;
          if ("rejected" in ss) return ss;
          ls = ss[0]
        }
        return ls
      }
      takeTelemetry(ss) {
        const Qs = this.telemetry;
        if ((null === Qs || void 0 === Qs ? void 0 : Qs.sequence) === ss) return this.telemetry = null, CQ(Qs.Vl, this.nowMs()) ? Qs.Vl.target : void 0
      }
      peek(ss, Qs, fs) {
        const Ts = this.segments.get(kQ(ss, Qs));
        return void 0 === Ts ? void 0 : this.valid(Ts, fs)
      }
      expire(ss, Qs, fs) {
        const Ts = this.segments.get(kQ(ss, Qs)),
          ws = null === Ts || void 0 === Ts ? void 0 : Ts.Vl.get(fs);
        if (void 0 !== Ts && void 0 !== ws)
          for (const [Ds, Ks] of Ts.Vl) Ks.expiresAtMs <= ws.expiresAtMs && Ts.Vl.delete(Ds)
      }
      stop() {
        this.stopped = !0
      }
      forget(ss, Qs) {
        this.segments.delete(kQ(ss, Qs))
      }
      segment(ss, Qs, fs, Ts) {
        const ws = kQ(ss, Qs);
        let Ds = this.segments.get(ws);
        return void 0 === Ds && (Ds = {
          kind: ss,
          sequence: Qs,
          contentType: fs,
          slots: Ts,
          Vl: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(ws, Ds)), Ds
      }
      valid(ss, Qs) {
        const fs = ss.Vl.get(Qs);
        return void 0 !== fs && CQ(fs, this.nowMs()) ? fs.target : void 0
      }
      telemetryToAskFor() {
        const ss = this.nextTelemetrySequence(),
          Qs = this.telemetry;
        return this.telemetryAsked === ss || null !== Qs && Qs.sequence === ss && CQ(Qs.Vl, this.nowMs()) ? null : ss
      }
      domToAskFor() {
        var ss;
        const Qs = this.queuedDomAfter(this.domTaken);
        return null === Qs || Qs.sequence === (null === (ss = this.dom) || void 0 === ss ? void 0 : ss.sequence) ? null : Qs
      }
      request(ss, Qs) {
        const fs = Qs < ss.slots.count ? ss.slots.count : Qs + 1,
          Ts = this.nowMs();
        ss.requested = !0;
        const ws = "video" === ss.kind ? this.telemetryToAskFor() : null;
        null !== ws && (this.telemetryAsked = ws);
        const Ds = "video" === ss.kind ? this.domToAskFor() : null,
          Ks = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: ss.kind,
            sequence: ss.sequence,
            contentType: ss.contentType,
            parts: {
              first: Qs,
              count: fs - Qs,
              maxBytes: ss.slots.maxBytes
            },
            ...null === ws ? {} : {
              nextTelemetry: {
                sequence: ws,
                maxBytes: GQ
              }
            },
            ...null === Ds ? {} : {
              dom: Ds
            }
          });
        if (null !== Ds) {
          const ss = Ks.then((ss => {
            if ("rejected" in ss || void 0 === ss.domUpload) return;
            const {
              expiresInSecs: Qs,
              ...fs
            } = ss.domUpload;
            return {
              upload: fs,
              expiresAtMs: Ts + 1e3 * Qs
            }
          }), (() => {
            var ss;
            (null === (ss = this.dom) || void 0 === ss ? void 0 : ss.sequence) === Ds.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Ds.sequence,
            upload: ss
          }
        }
        const ls = Ks.then((fs => {
            var Ds, Ks;
            if ("rejected" in fs) return fs;
            const ls = Ts + 1e3 * fs.expiresInSecs;
            fs.targets.forEach(((fs, Ts) => {
              ss.Vl.set(Qs + Ts, {
                target: fs,
                expiresAtMs: ls
              })
            }));
            return null !== ws && ws >= this.nextTelemetrySequence() && (null !== (Ds = null === (Ks = this.telemetry) || void 0 === Ks ? void 0 : Ks.sequence) && void 0 !== Ds ? Ds : -1) <= ws && void 0 !== fs.telemetryTarget && (this.telemetry = {
              sequence: ws,
              Vl: {
                target: fs.telemetryTarget,
                expiresAtMs: ls
              }
            }), fs.targets
          })),
          Fs = {
            first: Qs,
            end: fs,
            answer: ls
          };
        ss.requests.push(Fs);
        const vs = () => {
          ss.requests.splice(ss.requests.indexOf(Fs), 1), null !== ws && this.telemetryAsked === ws && (this.telemetryAsked = null)
        };
        return ls.then(vs, vs), Fs
      }
    }

    function CQ(ss, Qs) {
      return ss.expiresAtMs - 6e4 > Qs
    }

    function kQ(ss, Qs) {
      return `${ss}:${Qs}`
    }
    const hQ = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function ZQ(ss) {
      return new Promise((Qs => {
        const fs = () => {
            clearTimeout(Ts), window.removeEventListener("online", fs), Qs()
          },
          Ts = setTimeout(fs, ss);
        window.addEventListener("online", fs)
      }))
    }
    const LQ = ["video", "dom"],
      dQ = "video",
      tQ = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      JQ = "an earlier part of its segment was dropped",
      rQ = new Set([403, 408, 409, 429]),
      uQ = new Set(["RequestTimeout", "IncompleteBody"]);
    class IQ {
      constructor(ss, Qs, fs, Ts) {
        this.transport = ss, this.uploadToken = Qs, this.options = fs, this.callbacks = Ts, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new jQ(ss, Qs, (() => {
          var ss;
          return null !== (ss = this.nextSequence.get("telemetry")) && void 0 !== ss ? ss : 0
        }), (ss => {
          const Qs = this.queue.find((Qs => "dom" === Qs.kind && Qs.sequence > ss));
          return void 0 === Qs ? null : {
            sequence: Qs.sequence,
            byteLength: Qs.bytes.byteLength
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
        return this.queue.map((ss => {
          let {
            kind: Qs,
            sequence: fs,
            meta: Ts
          } = ss;
          return {
            kind: Qs,
            sequence: fs,
            meta: Ts
          }
        }))
      }
      openSegment(ss, Qs, fs, Ts) {
        const ws = this.takeSequence(ss);
        return this.prefetchTargets(ss, ws, Qs, fs, Ts), ws
      }
      prefetchTargets(ss, Qs, fs, Ts, ws) {
        this.stopped || this.targets.prefetch(ss, Qs, fs, Ts, ws)
      }
      peekTarget(ss, Qs, fs) {
        return this.targets.peek(ss, Qs, fs)
      }
      closeSegment(ss, Qs) {
        this.targets.forget(ss, Qs), ss === dQ && this.brokenSegments.delete(Qs)
      }
      enqueue(ss) {
        var Qs, fs;
        const Ts = null !== (Qs = null === (fs = ss.part) || void 0 === fs ? void 0 : fs.sequence) && void 0 !== Qs ? Qs : null;
        if (this.stopped) return this.callbacks.onDropped(ss, "uploader stopped", Ts), null;
        if (null !== Ts && ss.kind === dQ && this.brokenSegments.has(Ts)) return this.callbacks.onDropped(ss, JQ, Ts), null;
        "still" === ss.kind && this.removeQueued(ss.kind);
        const ws = {
            ...ss,
            sequence: null !== Ts && void 0 !== Ts ? Ts : this.takeSequence(ss.kind)
          },
          Ds = this.queue.findIndex(((Qs, fs) => (fs > 0 || !this.uploadInFlight) && tQ[Qs.kind] > tQ[ss.kind]));
        return this.queue.splice(-1 === Ds ? this.queue.length : Ds, 0, ws), this.queuedBytes += ss.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(ws) ? ws.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const ss of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= ss.bytes.byteLength, this.callbacks.onDropped(ss, "uploader stopped", ss.sequence)
      }
      takeSequence(ss) {
        var Qs;
        const fs = null !== (Qs = this.nextSequence.get(ss)) && void 0 !== Qs ? Qs : 0;
        return this.nextSequence.set(ss, fs + 1), fs
      }
      removeQueued(ss) {
        for (let Qs = this.queue.length - 1; Qs >= (this.uploadInFlight ? 1 : 0); Qs--)
          if (this.queue[Qs].kind === ss) {
            const [ss] = this.queue.splice(Qs, 1);
            this.queuedBytes -= ss.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const ss of LQ)
          for (const Qs of [!1, !0])
            for (let fs = this.uploadInFlight ? 1 : 0; fs < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const Ts = this.queue[fs];
              if (Ts.kind !== ss || !0 === Ts.dropLast && !Qs) {
                fs++;
                continue
              }
              const [ws] = this.queue.splice(fs, 1);
              this.queuedBytes -= ws.bytes.byteLength, this.callbacks.onDropped(ws, "backlog over cap", ws.sequence), this.segmentBroken(ws)
            }
      }
      segmentBroken(ss) {
        if (void 0 !== ss.part && ss.kind === dQ) {
          this.brokenSegments.add(ss.sequence);
          for (let Qs = this.queue.length - 1; Qs >= (this.uploadInFlight ? 1 : 0); Qs--) {
            const fs = this.queue[Qs];
            fs.kind === dQ && void 0 !== fs.part && fs.sequence === ss.sequence && (this.queue.splice(Qs, 1), this.queuedBytes -= fs.bytes.byteLength, this.callbacks.onDropped(fs, JQ, fs.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const ss = this.queue[0];
            this.uploadInFlight = !0;
            const Qs = await this.upload(ss);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ss.bytes.byteLength, "uploaded" !== Qs.type ? (this.callbacks.onDropped(ss, Qs.reason, ss.sequence), this.segmentBroken(ss), "refused" !== Qs.type || this.stopped || "telemetry" !== ss.kind || (console.warn(`Session replay uploads refused (${Qs.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(Qs.reason))) : this.callbacks.onUploaded(ss, ss.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(ss) {
        let Qs = null,
          fs = 0;
        for (let ws = 1;; ws++) {
          try {
            if (null === Qs) {
              const fs = await this.requestTarget(ss);
              if ("rejected" in fs) {
                if (!fs.retryable) return {
                  type: "refused",
                  reason: fs.reason
                };
                throw new Error(`rejected for now: ${fs.reason}`)
              }
              Qs = fs
            }
            try {
              "put" === Qs.type ? await this.transport.put(Qs.url, ss.bytes, ss.contentType, Qs.ifNoneMatch) : await this.transport.post(Qs.target, ss.bytes, ss.contentType)
            } catch (Ts) {
              if (Ts instanceof zs.b && null !== Ts.status && Ts.status < 500 && !rQ.has(Ts.status) && (null === Ts.storageCode || !uQ.has(Ts.storageCode))) return console.warn(`Session replay ${ss.kind} segment ${ss.sequence} refused by storage:`, Ts), {
                type: "dropped",
                reason: Ts.message
              };
              throw Ts
            }
            return {
              type: "uploaded"
            }
          } catch (Ts) {
            const ws = Ts instanceof Error ? Ts.message : String(Ts),
              Ds = void 0 === ss.part ? "" : ` part ${ss.part.index}`;
            if (console.warn(`Session replay ${ss.kind} segment ${ss.sequence}${Ds} upload failed:`, Ts), Ts instanceof zs.b && (403 === Ts.status && (Qs = null, void 0 !== ss.part && this.targets.expire(ss.kind, ss.sequence, ss.part.index)), ++fs >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: ws
            }
          }
          const Ds = Math.min(3e4, this.options.baseBackoffMs * 2 ** (ws - 1));
          if (await this.options.wait(Ds * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(ss) {
        const {
          part: Qs
        } = ss;
        if (void 0 !== Qs) {
          const fs = await this.targets.get(ss.kind, ss.sequence, ss.contentType, Qs.index, Qs.slots);
          return "rejected" in fs ? fs : {
            type: "post",
            target: fs
          }
        }
        const fs = "dom" === ss.kind ? await this.targets.takeDom(ss.sequence) : void 0;
        if (void 0 !== fs) return {
          type: "put",
          url: fs.uploadUrl,
          ifNoneMatch: fs.ifNoneMatch
        };
        const Ts = "telemetry" === ss.kind && ss.bytes.byteLength <= GQ ? this.targets.takeTelemetry(ss.sequence) : void 0;
        if (void 0 !== Ts) return {
          type: "post",
          target: Ts
        };
        const ws = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: ss.kind,
          sequence: ss.sequence,
          contentType: ss.contentType,
          byteLength: ss.bytes.byteLength
        });
        return "rejected" in ws ? ws : {
          type: "put",
          url: ws.uploadUrl,
          ifNoneMatch: ws.ifNoneMatch
        }
      }
    }
    class pQ {
      constructor(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = ss, this.slots = Qs, this.manifest = fs, this.journal = Ts, this.cut = ws, this.joiner = Ds, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(ss, Qs) {
        switch (ss.type) {
          case "videoSegmentOpened": {
            var fs, Ts;
            if (null !== (fs = this.joiner) && void 0 !== fs && fs.accepting) {
              var ws;
              const Qs = this.uploader.takeSequence("video");
              this.joiner.open(ss.journalId, Qs), this.openJournalId = ss.journalId, null === (ws = this.journal) || void 0 === ws || ws.videoQueued(ss.journalId, Qs);
              break
            }
            const Ds = this.uploader.openSegment("video", "video/mp4", this.slots, Qs);
            this.segments.set(ss.journalId, {
              sequence: Ds,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = ss.journalId, null === (Ts = this.journal) || void 0 === Ts || Ts.videoQueued(ss.journalId, Ds);
            break
          }
          case "videoPart": {
            var Ds;
            if (null !== (Ds = this.joiner) && void 0 !== Ds && Ds.owns(ss.journalId)) {
              const {
                index: Qs,
                bytes: fs,
                meta: Ts,
                completeUntilUs: ws,
                completeUntilIndex: Ds
              } = ss;
              this.joiner.addPart(ss.journalId, {
                index: Qs,
                bytes: fs,
                meta: Ts,
                completeUntilUs: ws,
                completeUntilIndex: Ds
              });
              break
            }
            const Qs = this.segments.get(ss.journalId);
            void 0 !== Qs && this.enqueuePart(ss.journalId, Qs.sequence, ss);
            break
          }
          case "videoSegmentClosed": {
            var Ks;
            if (null !== (Ks = this.joiner) && void 0 !== Ks && Ks.owns(ss.journalId)) {
              var ls;
              if (this.openJournalId === ss.journalId && (this.openJournalId = null), ss.parts > 0) this.joiner.close(ss.journalId, ss.parts);
              else this.joiner.forget(ss.journalId), null === (ls = this.journal) || void 0 === ls || ls.videoSettled(ss.journalId);
              break
            }
            const Qs = this.segments.get(ss.journalId);
            if (void 0 === Qs) break;
            Qs.totalParts = ss.parts, this.openJournalId === ss.journalId && (this.openJournalId = null), this.maybeDone(ss.journalId, Qs);
            break
          }
        }
      }
      joinedStored(ss, Qs, fs) {
        this.manifest.setVideoSegment(Qs, fs.meta, null), this.storedWhole.set(Qs, ss)
      }
      joinedHandedBack(ss, Qs, fs, Ts) {
        const ws = {
          sequence: Qs,
          settledParts: 0,
          totalParts: Ts,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(ss, ws), this.uploader.prefetchTargets("video", Qs, "video/mp4", this.slots);
        for (const Ds of fs) this.enqueuePart(ss, Qs, Ds)
      }
      enqueuePart(ss, Qs, fs) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: fs.bytes,
          meta: {
            type: "video",
            meta: fs.meta,
            journalId: ss,
            index: fs.index,
            completeUntilUs: fs.completeUntilUs,
            completeUntilIndex: fs.completeUntilIndex
          },
          part: {
            sequence: Qs,
            index: fs.index,
            slots: this.slots
          }
        })
      }
      landed(ss, Qs) {
        if (null !== ss.completeUntilUs && ss.meta.endMs > ss.meta.startMs) {
          var fs, Ts;
          const ws = this.segments.get(ss.journalId);
          void 0 !== ws && (ws.landedParts = ss.index + 1), this.manifest.setVideoSegment(Qs, ss.meta, ss.index + 1), null === (fs = this.journal) || void 0 === fs || fs.videoPartLanded(ss.journalId, {
            partsLanded: ss.index + 1,
            completeUntilUs: ss.completeUntilUs,
            meta: ss.meta
          }, null !== (Ts = ss.completeUntilIndex) && void 0 !== Ts ? Ts : 0)
        }
        this.settled(ss)
      }
      dropped(ss) {
        this.settled(ss), ss.journalId === this.openJournalId && ss.journalId !== this.cutJournalId && (this.cutJournalId = ss.journalId, this.cut())
      }
      listed(ss, Qs) {
        if (null !== Qs)
          for (const [Ts, ws] of this.segments) ws.sequence === ss && (ws.listedParts = Math.max(ws.listedParts, Qs), this.maybeDone(Ts, ws));
        else {
          const Qs = this.storedWhole.get(ss);
          var fs;
          void 0 !== Qs && (this.storedWhole.delete(ss), null === (fs = this.journal) || void 0 === fs || fs.videoSettled(Qs))
        }
      }
      settled(ss) {
        const Qs = this.segments.get(ss.journalId);
        void 0 !== Qs && (Qs.settledParts++, this.maybeDone(ss.journalId, Qs))
      }
      maybeDone(ss, Qs) {
        if (null === Qs.totalParts || Qs.settledParts < Qs.totalParts) return;
        const fs = Qs.listedParts >= Qs.landedParts;
        var Ts, ws;
        Qs.uploaded || (Qs.uploaded = !0, this.uploader.closeSegment("video", Qs.sequence), fs || null === (Ts = this.journal) || void 0 === Ts || Ts.videoUploaded(ss));
        fs && (this.segments.delete(ss), null === (ws = this.journal) || void 0 === ws || ws.videoSettled(ss))
      }
    }
    var xQ = fs(4278),
      qQ = fs(5754);
    class mQ {
      constructor(ss, Qs) {
        this.deps = ss, this.videoStatus = Qs, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new yQ({
          onFirstCanvas: ss => {
            void 0 === ss.noVideo ? this.attachToCanvas(ss) : "recorded" === this.videoStatus && (this.deps.debug.videoUnavailableReason = ss.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: ss => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== ss.noVideo ? this.videoUnavailable(ss.noVideo) : null !== this.capture && (this.capture.start(ss), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: ss => {
            this.postToWorker({
              type: "resize",
              cssSize: ss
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
      attachToCanvas(ss) {
        if (null !== this.deps.videoConfig && "recorded" === this.videoStatus) try {
          this.startVideo(ss, this.deps.videoConfig)
        } catch (Qs) {
          console.warn("Session replay couldn't start its video; recording DOM and events without it.", Qs), this.videoUnavailable(`video couldn't start: ${Qs instanceof Error?Qs.message:String(Qs)}`)
        }
      }
      startVideo(ss, Qs) {
        var fs, Ts, ws;
        const Ds = new vQ,
          Ks = (0, fQ.m)(Qs),
          ls = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          Fs = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => vs), ls),
          vs = new pQ(this.deps.uploader, Ks, this.deps.manifest, this.deps.journal, ls, Fs);
        Ds.onmessage = ss => {
          this.onWorkerMessage(ss.data, vs)
        }, Ds.onerror = ss => {
          console.error("Session replay video worker error.", ss.message), this.worker === Ds && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ss.message||"it didn't load"}`))
        }, this.worker = Ds, this.uploads = vs, this.joiner = Fs, this.deps.debug.joiner = null !== (fs = null === Fs || void 0 === Fs ? void 0 : Fs.stats) && void 0 !== fs ? fs : null, this.videoStarted = !0, this.deps.stills.start();
        const Us = (0, ds.getOperatingSystem)(),
          Hs = (0, Ls.e)();
        this.postToWorker({
          type: "init",
          videoConfig: Qs,
          partPlan: {
            ...Ks,
            partDurationMs: Qs.partDurationMs,
            keyframeIntervalMs: Qs.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: Qs.softwareEncoderPlatforms.includes(Us),
            preferQualityLatency: "ios" === Us
          },
          journalRecordingId: null !== (Ts = null === (ws = this.deps.journal) || void 0 === ws ? void 0 : ws.recordingId) && void 0 !== Ts ? Ts : null
        });
        const as = function(ss, Qs, fs, Ts) {
          const ws = Ts && ss.streamGrabEngines.includes(fs) ? "stream" : ss.videoFrameGrabPlatforms.includes(Qs) ? "videoFrame" : "bitmap";
          return {
            path: ws,
            frameCostFloorMs: Math.max(ss.captureFrameCostFloorMs, "stream" === ws ? 2.5 : 0, "ios" === Qs ? 3.5 : 0)
          }
        }(Qs, Us, Hs, OQ.isSupported() && !ss.renderer.endsWith("webgpu"));
        this.capture = new AQ(Ds, Qs.maxFps, {
          msPerSecond: Qs.captureBudgetMsPerSecond,
          frameCostFloorMs: as.frameCostFloorMs
        }, {
          path: as.path,
          maxMacroblocks: Qs.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, (ss => {
          this.endVideo(), this.videoStopped("stopped_error", ss)
        })), this.capture.start(ss)
      }
      createJoiner(ss, Qs, fs) {
        return new cQ(ss, this.deps.recording.uploadToken, new gs(ss.url), {
          stored: (ss, fs, Ts) => {
            Qs().joinedStored(ss, fs, Ts), this.deps.pageExit.segmentLanded()
          },
          handBack: (ss, fs, Ts, ws) => {
            Qs().joinedHandedBack(ss, fs, Ts, ws)
          },
          cut: fs
        }, {
          wait: ZQ,
          nowMs: Date.now,
          maxHeldBytes: eQ[this.deps.platformType]
        })
      }
      onWorkerMessage(ss, Qs) {
        var fs, Ts, ws, Ds;
        switch (ss.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            Qs.onWorkerMessage(ss, "videoSegmentOpened" === ss.type ? null === (fs = this.deps.dom()) || void 0 === fs ? void 0 : fs.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(ss, document.hidden);
            break;
          case "stats":
            ws = this.deps.debug, Ds = ss.stats, ws.workerStats.push(Ds), ws.workerStats.length > 120 && ws.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(ss.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = ss.level, null === (Ts = this.capture) || void 0 === Ts || Ts.setMaxFps(ss.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, Xs.e)(),
              level: ss.level,
              maxFps: ss.maxFps,
              reason: ss.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${ss.level} (${ss.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(ss.reason)
        }
      }
      videoUnavailable(ss) {
        var Qs, fs;
        null === (Qs = this.capture) || void 0 === Qs || Qs.stop(), this.capture = null, null === (fs = this.worker) || void 0 === fs || fs.terminate(), this.worker = null, this.videoStopped("stopped_error", ss)
      }
      videoStopped(ss, Qs) {
        "recorded" !== this.videoStatus || this.deps.isStopped() || (this.deps.debug.videoUnavailableReason = Qs, "stopped_error" === ss && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ss, Qs))
      }
      setVideoStatus(ss, Qs) {
        this.videoStatus = ss, (0, xQ.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, qQ.i)(ss, Qs)
      }
      maybeLogStats(ss) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const Qs = Math.round(1e3 * ss.encodedFrames / ss.windowMs);
        console.warn(`Session replay stats: ${Qs} fps encoded, ${ss.encodeWidth}x${ss.encodeHeight} ${ss.hardwareAcceleration}`)
      }
      onCellular() {
        "recorded" === this.videoStatus && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var ss;
        null === (ss = this.capture) || void 0 === ss || ss.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const Qs = this.worker;
        this.worker = null, setTimeout((() => {
          null === Qs || void 0 === Qs || Qs.terminate()
        }), 15e3)
      }
      postToWorker(ss) {
        var Qs;
        null === (Qs = this.worker) || void 0 === Qs || Qs.postMessage(ss)
      }
    }
    const iQ = 3 * Vs.b / 4,
      VQ = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var EQ = fs(41889);
    const zQ = {
        count: 1,
        maxBytes: fQ.h
      },
      YQ = "image/jpeg";
    class gQ {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vs.c;
        this.uploader = ss, this.manifest = Qs, this.relay = fs, this.keepalive = Ts, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(ss, Qs) {
        let {
          bytes: fs,
          small: Ts,
          atMs: ws
        } = ss;
        const Ds = fs.byteLength <= zQ.maxBytes ? fs : Ts;
        null !== Ds && (this.latest = {
          bytes: Ds,
          small: Ts,
          atMs: ws
        }, Qs && this.upload())
      }
      upload() {
        var ss, Qs;
        const fs = this.latest;
        if (this.stopped || null === fs || fs.atMs <= (null !== (ss = null === (Qs = this.queued) || void 0 === Qs ? void 0 : Qs.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
        const Ts = this.takeSequence();
        this.queued = {
          atMs: fs.atMs,
          sequence: Ts
        }, this.uploader.enqueue({
          kind: "still",
          contentType: YQ,
          bytes: fs.bytes,
          meta: {
            type: "still",
            atMs: fs.atMs,
            sequence: Ts
          },
          part: {
            sequence: Ts,
            index: 0,
            slots: zQ
          }
        })
      }
      landed(ss) {
        this.manifest.setStill(ss.atMs, ss.sequence), this.uploader.closeSegment("still", ss.sequence)
      }
      dropped(ss) {
        this.uploader.closeSegment("still", ss.sequence)
      }
      beacon() {
        var ss, Qs, fs, Ts;
        const ws = this.latest;
        if (this.stopped || null === ws || ws.atMs <= (null !== (ss = null === (Qs = this.manifest.contents.still) || void 0 === Qs ? void 0 : Qs.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
        const Ds = (null === (fs = this.queued) || void 0 === fs ? void 0 : fs.atMs) === ws.atMs ? this.queued : null;
        if (null !== Ds && this.keepalive.isInFlight(YQ)) return void this.manifest.setStill(ws.atMs, Ds.sequence);
        const Ks = null !== (Ts = null === Ds || void 0 === Ds ? void 0 : Ds.sequence) && void 0 !== Ts ? Ts : this.nextSequence,
          ls = this.uploader.peekTarget("still", Ks, 0);
        if (void 0 !== ls)
          for (const Fs of [ws.bytes, ws.small])
            if (null !== Fs && this.sendBeacon(ls, Fs)) return null === Ds && this.takeSequence(), void this.manifest.setStill(ws.atMs, Ks)
      }
      sendBeacon(ss, Qs) {
        var fs, Ts;
        const ws = null !== (fs = null === (Ts = this.relay) || void 0 === Ts ? void 0 : Ts.beacon({
          method: "POST",
          url: ss.url,
          fields: ss.fields
        }, Qs, YQ, this.keepalive)) && void 0 !== fs ? fs : null;
        if (null !== ws) return ws;
        const {
          form: Ds,
          byteLength: Ks
        } = (0, EQ.e)(ss, Qs, YQ);
        return this.keepalive.sendUploadBeacon(ss.url, Ds, Ks)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const ss = this.nextSequence++;
        return this.prefetchNext(), ss
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, YQ, zQ)
      }
    }
    var bQ = fs(5760),
      WQ = fs(41892),
      XQ = fs(41900),
      RQ = fs(41905),
      PQ = fs(7664),
      oQ = fs(7671);

    function SQ(ss) {
      return 50 * Math.floor(ss / 50)
    }
    class sf {
      constructor() {
        this.writer = new PQ.e((0, Xs.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.carriedBytes = 0
      }
      attach(ss, Qs) {
        null !== ss && (this.setActionBits(ss.getActionBits(), (0, Xs.e)()), this.unsubscribers.push(ss.onKey(((ss, Qs, fs, Ts, ws, Ds) => {
          const Ks = (0, oQ.g)(ss);
          ws ? this.writer.writeKey(SQ(Ds), Ks, Qs, fs, Ts) : 0 !== Ks && null === (0, oQ.i)(ss) && this.writer.writeKey(SQ(Ds), 0, Qs, fs, Ts)
        })), ss.onActions(((ss, Qs) => {
          this.setActionBits(ss, Qs)
        })), ss.onPointerLock(((ss, Qs) => {
          this.writer.writeEvent(Qs, ss ? "pointerLocked" : "pointerUnlocked")
        })))), this.unsubscribers.push((0, MQ.N)((() => {
          const ss = (0, MQ.h)();
          this.writer.writeFrame((0, Xs.e)() - ss, ss), this.framesSinceFpsSample++, Qs()
        })))
      }
      writeState(ss, Qs) {
        this.writer.writeState((0, Xs.e)(), {
          backingWidth: ss.canvas.width,
          backingHeight: ss.canvas.height,
          cssWidth: ss.cssWidth,
          cssHeight: ss.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: ss.renderer,
          pingMs: ss.pingMs,
          hidden: Qs,
          qualityLevel: ss.qualityLevel
        })
      }
      writeEvent(ss) {
        this.writer.writeEvent((0, Xs.e)(), ss)
      }
      sampleFps() {
        const ss = performance.now(),
          Qs = ss - this.lastFpsSampleMs,
          fs = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = ss, this.framesSinceFpsSample = 0, 0 === fs || Qs <= 0 ? null : 1e3 * fs / Qs
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const ss = this.writer.chunkStartMs,
          Qs = (0, Xs.e)(),
          fs = this.writer.takeChunk(Qs);
        return this.carriedBytes = 0, 0 !== this.actionBits && (this.writer.writeActions(Qs, this.actionBits), this.carriedBytes = this.writer.recordBytes), {
          bytes: fs,
          startMs: ss,
          endMs: Qs
        }
      }
      stop() {
        for (const ss of this.unsubscribers) ss();
        this.unsubscribers = []
      }
      setActionBits(ss, Qs) {
        ss !== this.actionBits && (this.actionBits = ss, this.writer.writeActions(SQ(Qs), ss))
      }
    }
    var Qf = fs(5770),
      ff = fs(41912);
    class Tf {
      constructor(ss, Qs) {
        var fs;
        this.recording = ss, this.telemetry = new sf, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const Ts = Qs.dryRun ? null : null !== (fs = ss.partJoiner) && void 0 !== fs ? fs : null,
          ws = null === Ts ? null : (0, Es.k)(bs(Ts)),
          Ks = Qs.dryRun ? new EQ.b : new EQ.d((0, Zs.c)().segmentUploadUrl, {
            relay: ws
          });
        var Fs, vs;
        this.videoConfig = Qs.dryRun ? function(ss) {
          var Qs, fs, Ts, ws;
          const Ks = Ds[ss],
            ls = rs.k.getItem("replaySkipLowMemory"),
            Fs = "boolean" === typeof ls ? ls : null;
          return {
            ...Ks,
            maxFps: null !== (Qs = ps("replayMaxFps")) && void 0 !== Qs ? Qs : Ks.maxFps,
            maxMacroblocks: null !== (fs = ps("replayMaxMacroblocks")) && void 0 !== fs ? fs : Ks.maxMacroblocks,
            captureBudgetMsPerSecond: null !== (Ts = ps("replayCaptureBudgetMs")) && void 0 !== Ts ? Ts : Ks.captureBudgetMsPerSecond,
            captureFrameCostFloorMs: null !== (ws = ps("replayCaptureCostFloorMs")) && void 0 !== ws ? ws : Ks.captureFrameCostFloorMs,
            softwareEncoderPlatforms: xs("replayEncoder", "software", "hardware", Ks.softwareEncoderPlatforms),
            videoFrameGrabPlatforms: xs("replayGrab", "videoFrame", "bitmap", Ks.videoFrameGrabPlatforms),
            streamGrabEngines: qs(Ks.streamGrabEngines),
            skipLowMemoryDevices: null !== Fs && void 0 !== Fs ? Fs : Ks.skipLowMemoryDevices
          }
        }(Qs.platformType) : ss.videoConfig && (Fs = ss.videoConfig, vs = Qs.platformType, {
          ...Ds[vs],
          ...Fs
        });
        const Us = (0, Qf.b)(this.videoConfig);
        (0, xQ.k)("recorded" === Us ? "video" : "dom_only", ss), this.manifest = new sQ(ss.recordingId, ss.uploadToken, !Qs.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: ss.expiresAtMs - 6e4,
          onSend: ss => {
            var Qs;
            null === (Qs = this.journal) || void 0 === Qs || Qs.manifestSent(ss)
          },
          onListed: ss => {
            let {
              list: Qs,
              value: fs
            } = ss;
            var Ts, ws;
            if ("videoSegments" === Qs) null === (Ts = this.video.uploads) || void 0 === Ts || Ts.listed(fs.sequence, null !== (ws = fs.parts) && void 0 !== ws ? ws : null);
            else if ("telemetrySegments" === Qs) {
              var Ds;
              null === (Ds = this.journal) || void 0 === Ds || Ds.telemetrySettled(fs.sequence)
            } else {
              var Ks;
              null === (Ks = this.journal) || void 0 === Ks || Ks.domSettled(fs.sequence)
            }
          }
        }), !Qs.dryRun && RQ.e.supported && (this.journal = new DQ(new RQ.e, ss, this.manifest.contents, (0, Zs.c)())), this.debug = function() {
          const ss = {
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
          return window.sessionReplayDebug = ss, ss
        }(), this.uploader = new IQ(Ks, ss.uploadToken, {
          ...hQ,
          maxBacklogBytes: VQ[Qs.platformType],
          wait: ZQ
        }, {
          onUploaded: (ss, Qs) => {
            var fs;
            this.debug.uploadedBytesByKind[ss.kind] = (null !== (fs = this.debug.uploadedBytesByKind[ss.kind]) && void 0 !== fs ? fs : 0) + ss.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ss.meta, Qs, ss.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (ss, Qs, fs) => {
            var Ts;
            if (console.warn(`Session replay dropped a ${ss.kind} segment: ${Qs}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ss.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Ts = this.video.uploads) || void 0 === Ts || Ts.dropped(ss.meta);
            else if ("still" === ss.meta.type) this.stills.dropped(ss.meta);
            else if ("telemetry" === ss.meta.type && null !== fs) {
              var ws;
              null === (ws = this.journal) || void 0 === ws || ws.telemetrySettled(fs)
            } else if ("dom" === ss.meta.type && null !== fs) {
              var Ds;
              null === (Ds = this.journal) || void 0 === Ds || Ds.domSettled(fs)
            }
          },
          onStopped: ss => {
            this.stop(`uploads refused: ${ss}`)
          }
        }), this.stills = new gQ(this.uploader, this.manifest, ws), this.pageExit = new KQ({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var ss, Qs;
            null === (ss = this.dom) || void 0 === ss || ss.cut(), null === (Qs = this.dom) || void 0 === Qs || Qs.cutAfterNextBatch()
          },
          postToWorker: ss => {
            this.video.postToWorker(ss)
          },
          writeEvent: ss => {
            this.telemetry.writeEvent(ss)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var ss;
            null === (ss = this.video.joiner) || void 0 === ss || ss.releaseAll()
          }
        }), this.video = new mQ({
          recording: ss,
          videoConfig: this.videoConfig,
          joinerAccess: Ts,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: Qs.dryRun ? {
            logStats: !0 === rs.k.getItem("replayLogStats")
          } : Is,
          platformType: Qs.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, Us);
        const Hs = Qs.dryRun ? function() {
          var ss;
          const Qs = null !== (ss = (0, us.g)() ? ts.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ss ? ss : rs.k.getItem("replayPostHogHost");
          return "string" === typeof Qs && Qs.length > 0 ? {
            apiHost: Qs,
            projectApiKey: "dry-run"
          } : null
        }() : ss.posthog;
        if (this.ownFpsMonitor = null === Hs ? new ff.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, ls.k.subscribe("sessionReplayLowFps", (ss => {
            let {
              low: Qs
            } = ss;
            this.isStopped || this.onLowFps(Qs)
          })), ls.k.subscribe("sessionReplayStayProgress", (ss => {
            !this.isStopped && this.manifest.updateCurrentStay(ss) && this.manifest.sendSoon()
          })), ls.k.subscribe("sessionReplayGameQuit", (ss => {
            let {
              reasons: Qs,
              gameName: fs
            } = ss;
            Qs.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(fs) && this.pageExit.sendManifest()
          })), null !== Qs.currentGame && (this.listStay(Qs.currentGame), ls.k.oU("sessionReplayStayOpened", Qs.currentGame.gameNameWithVariation)), this.start(ss.expiresAtMs), this.dom = null, null !== Hs) {
          const fs = new ks(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: ss => this.isStopped || this.pageExit.isHiding || document.hidden && !ss
          }, this.journal, new hs.e);
          this.dom = fs, (0, qQ.e)({
            recording: ss,
            posthog: Hs,
            videoStatus: this.video.videoStatus,
            dryRun: Qs.dryRun,
            onDomBatch: ss => {
              fs.add(ss)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.videoConfig) || void 0 === Qs ? void 0 : Qs.manifestIntervalMs) && void 0 !== ss ? ss : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(ss) {
        const {
          lobbyName: Qs,
          ...fs
        } = ss;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Qs ? fs : {
          ...fs,
          lobbyName: Qs
        })
      }
      gameJoined(ss) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(ss), ls.k.oU("sessionReplayStayOpened", ss.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(ss, Qs) {
        this.isStopped || (this.manifest.addCreatorGrant(ss, Qs), this.manifest.send())
      }
      onLowFps(ss) {
        this.lowFpsOpen = ss, ss && this.manifest.flagCurrentGame("lowFps")
      }
      start(ss) {
        const Qs = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var ss;
          this.flushTelemetry(), null === (ss = this.dom) || void 0 === ss || ss.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, ss - Date.now() - 6e4))), this.pageExit.listen(Qs), this.telemetry.attach((0, XQ.b)(), (() => {
          var ss;
          null === (ss = this.video.capture) || void 0 === ss || ss.onAfterRender()
        }));
        for (const fs of ["error", "unhandledrejection"]) window.addEventListener(fs, (ss => {
          (0, WQ.d)(ss) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: Qs
        });
        (0, Qf.c)((() => {
          this.video.onCellular()
        }), Qs), null !== this.journal && (0, bQ.c)(Qs)
      }
      stop(ss) {
        var Qs, fs;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${ss}`), this.debug.stoppedReason = ss, this.lifetime.abort();
          for (const ss of this.timers) clearTimeout(ss);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, qQ.m)(), this.telemetry.stop(), this.flushTelemetry(), null === (Qs = this.dom) || void 0 === Qs || Qs.cut(), null === (fs = this.dom) || void 0 === fs || fs.close(), this.video.endVideo(), this.manifest.send(), (0, xQ.k)("events_only", this.recording)
        }
      }
      onStateTick() {
        var ss, Qs;
        const fs = this.video.canvasWatch.check();
        if (null === fs) return;
        const {
          cssSize: Ts
        } = this.video.canvasWatch, ws = Ks.d.getLastColyseusPingMs();
        this.telemetry.writeState({
          canvas: null !== (ss = fs.backing) && void 0 !== ss ? ss : fs.canvas,
          cssWidth: Ts.width,
          cssHeight: Ts.height,
          renderer: fs.renderer,
          pingMs: ws,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= iQ && this.flushTelemetry();
        const Ds = this.telemetry.sampleFps(),
          ls = document.hidden ? null : Ds;
        if (null === (Qs = this.ownFpsMonitor) || void 0 === Qs || Qs.addSample(ls, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: ls,
            pingMs: ws
          }), null !== this.video.capture) {
          const {
            averageMs: ss,
            fps: Qs,
            grabPath: fs
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: ss,
            budgetFps: Qs,
            grabPath: fs
          }
        }
      }
      onSegmentUploaded(ss, Qs, fs) {
        var Ts;
        if ("video" === ss.type) null === (Ts = this.video.uploads) || void 0 === Ts || Ts.landed(ss, Qs);
        else if ("still" === ss.type) this.stills.landed(ss);
        else if ("dom" === ss.type) {
          var ws;
          null === (ws = this.journal) || void 0 === ws || ws.domLanded(Qs, ss.chunk), this.manifest.addDomSegment({
            sequence: Qs,
            ...ss.chunk
          })
        } else {
          var Ds;
          null === (Ds = this.journal) || void 0 === Ds || Ds.telemetryLanded(Qs, fs, ss.startMs, ss.endMs), this.manifest.addTelemetrySegment(Qs, ss.startMs, ss.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: ss,
          startMs: Qs,
          endMs: fs
        } = this.telemetry.takeChunk(), Ts = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: ss,
          meta: {
            type: "telemetry",
            startMs: Qs,
            endMs: fs
          }
        });
        var ws;
        null !== Ts && (null === (ws = this.journal) || void 0 === ws || ws.telemetryQueued(Ts, ss, Qs, fs));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  35707: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      e: () => ws,
      i: () => ls,
      j: () => Ds,
      n: () => Ks
    });
    const Ts = 4194304,
      ws = 16777216,
      Ds = 25,
      Ks = 4096,
      ls = 8192
  },
  35698: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      d: () => Fs,
      g: () => ws,
      h: () => ls,
      l: () => Ks,
      n: () => Us,
      p: () => vs,
      q: () => Hs
    });
    var Ts = fs(35707);
    const ws = "/v1/part",
      Ds = "/v1/finish",
      Ks = "/v1/release",
      ls = "/v1/relay",
      Fs = Ts.d,
      vs = 6e4,
      Us = 15e3;

    function Hs(ss) {
      return Math.ceil(ss / 16384 * 1e3)
    }
  },
  7664: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Zs,
      h: () => Ls
    });
    var Ts = fs(7671);
    const ws = 827609666,
      Ds = 2,
      Ks = 1,
      ls = 13,
      Fs = 1,
      vs = 2,
      Us = 3,
      Hs = 4,
      as = 5,
      Bs = 7,
      Os = 19,
      As = 6,
      Ms = 7,
      ys = 7,
      es = 1,
      ns = 2,
      Ns = 4,
      cs = 65535,
      Gs = 10,
      Cs = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      ks = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function hs(ss) {
      return Math.max(0, Math.min(cs, Math.round(ss)))
    }
    class Zs {
      constructor(ss) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(ss)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - ls
      }
      writeFrame(ss, Qs) {
        this.reserve(Bs);
        const fs = this.view,
          Ts = this.length;
        fs.setUint8(Ts, Fs), fs.setUint32(Ts + 1, this.timeUnits(ss), !0), fs.setUint16(Ts + 5, hs(100 * Qs), !0), this.length += Bs
      }
      writeState(ss, Qs) {
        this.reserve(Os);
        const fs = this.view,
          Ts = this.length;
        fs.setUint8(Ts, vs), fs.setUint32(Ts + 1, this.timeUnits(ss), !0), fs.setUint16(Ts + 5, hs(Qs.backingWidth), !0), fs.setUint16(Ts + 7, hs(Qs.backingHeight), !0), fs.setUint16(Ts + 9, hs(Qs.cssWidth), !0), fs.setUint16(Ts + 11, hs(Qs.cssHeight), !0), fs.setUint16(Ts + 13, hs(100 * Qs.devicePixelRatio), !0), fs.setUint8(Ts + 15, Cs.indexOf(Qs.renderer)), fs.setUint16(Ts + 16, null === Qs.pingMs ? cs : hs(Math.min(Qs.pingMs, cs - 1)), !0), fs.setUint8(Ts + 18, (Qs.hidden ? 1 : 0) | (7 & Qs.qualityLevel) << 1), this.length += Os
      }
      writeEvent(ss, Qs) {
        this.reserve(As);
        const fs = this.length;
        this.view.setUint8(fs, Us), this.view.setUint32(fs + 1, this.timeUnits(ss), !0), this.view.setUint8(fs + 5, ks.indexOf(Qs)), this.length += As
      }
      writeActions(ss, Qs) {
        this.reserve(Ms);
        const fs = this.length;
        this.view.setUint8(fs, Hs), this.view.setUint32(fs + 1, this.timeUnits(ss), !0), this.view.setUint16(fs + 5, Qs, !0), this.length += Ms
      }
      writeKey(ss, Qs, fs, Ts, ws) {
        this.reserve(ys);
        const Ds = this.length;
        this.view.setUint8(Ds, as), this.view.setUint32(Ds + 1, this.timeUnits(ss), !0), this.view.setUint8(Ds + 5, Qs), this.view.setUint8(Ds + 6, (fs ? es : 0) | (Ts ? ns : 0) | (ws ? Ns : 0)), this.length += ys
      }
      takeChunk(ss) {
        const Qs = this.buffer.slice(0, this.length);
        return this.startChunk(ss), Qs
      }
      startChunk(ss) {
        this.baseEpochMs = ss, this.view.setUint32(0, ws, !0), this.view.setUint8(4, Ds), this.view.setFloat64(5, ss, !0), this.length = ls
      }
      timeUnits(ss) {
        return Math.max(0, Math.round((ss - this.baseEpochMs) * Gs))
      }
      reserve(ss) {
        if (this.length + ss <= this.buffer.byteLength) return;
        const Qs = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(Qs).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = Qs, this.view = new DataView(Qs)
      }
    }

    function Ls(ss) {
      const Qs = new DataView(ss),
        fs = ss.byteLength < ls ? 0 : Qs.getUint8(4);
      if (fs < Ks || fs > Ds || Qs.getUint32(0, !0) !== ws) throw new Error(`Not a version ${Ks}-${Ds} replay telemetry chunk`);
      const hs = Qs.getFloat64(5, !0),
        Zs = {
          baseEpochMs: hs,
          inputRecorded: fs >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        Ls = ss => hs + Qs.getUint32(ss, !0) / Gs;
      let ds = ls;
      for (; ds < ss.byteLength;) {
        const ss = Qs.getUint8(ds);
        if (ss === Fs) Zs.frames.push({
          atMs: Ls(ds + 1),
          cpuFrameMs: Qs.getUint16(ds + 5, !0) / 100
        }), ds += Bs;
        else if (ss === vs) {
          var ts;
          const ss = Qs.getUint16(ds + 16, !0),
            fs = Qs.getUint8(ds + 18);
          Zs.states.push({
            atMs: Ls(ds + 1),
            backingWidth: Qs.getUint16(ds + 5, !0),
            backingHeight: Qs.getUint16(ds + 7, !0),
            cssWidth: Qs.getUint16(ds + 9, !0),
            cssHeight: Qs.getUint16(ds + 11, !0),
            devicePixelRatio: Qs.getUint16(ds + 13, !0) / 100,
            renderer: null !== (ts = Cs[Qs.getUint8(ds + 15)]) && void 0 !== ts ? ts : "unknown",
            pingMs: ss === cs ? null : ss,
            hidden: 1 === (1 & fs),
            qualityLevel: fs >> 1 & 7
          }), ds += Os
        } else if (ss === Us) {
          var rs;
          Zs.events.push({
            atMs: Ls(ds + 1),
            event: null !== (rs = ks[Qs.getUint8(ds + 5)]) && void 0 !== rs ? rs : "none"
          }), ds += As
        } else if (ss === Hs && Zs.inputRecorded) Zs.actions.push({
          atMs: Ls(ds + 1),
          bits: Qs.getUint16(ds + 5, !0)
        }), ds += Ms;
        else {
          if (ss !== as || !Zs.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ss} at byte ${ds}`);
          {
            var us;
            const ss = Qs.getUint8(ds + 6);
            Zs.keys.push({
              atMs: Ls(ds + 1),
              code: null !== (us = Ts.d[Qs.getUint8(ds + 5)]) && void 0 !== us ? us : Ts.d[0],
              down: 0 !== (ss & es),
              bound: 0 !== (ss & ns),
              inPlay: 0 !== (ss & Ns)
            }), ds += ys
          }
        }
      }
      return Zs
    }
  },
  37890: ss => {
    ss.exports = function(ss, Qs, fs, Ts) {
      var ws = self || window;
      try {
        try {
          var Ds;
          try {
            Ds = new ws.Blob([ss])
          } catch (vs) {
            (Ds = new(ws.BlobBuilder || ws.WebKitBlobBuilder || ws.MozBlobBuilder || ws.MSBlobBuilder)).append(ss), Ds = Ds.getBlob()
          }
          var Ks = ws.URL || ws.webkitURL,
            ls = Ks.createObjectURL(Ds),
            Fs = new ws[Qs](ls, fs);
          return Ks.revokeObjectURL(ls), Fs
        } catch (vs) {
          return new ws[Qs]("data:application/javascript,".concat(encodeURIComponent(ss)), fs)
        }
      } catch (vs) {
        if (!Ts) throw Error("Inline worker is not supported");
        return new ws[Qs](Ts, fs)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);